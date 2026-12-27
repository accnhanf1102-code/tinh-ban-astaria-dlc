import { PROTOCOL, bridgeError, exactOrigin, normalizeContext, randomToken, sameContext, validateAction } from './protocol.js';
export { readPilotConnectionParams } from './protocol.js';

export function createPilotClient({ window: clientWindow = globalThis.window, hostWindow = clientWindow?.opener,
  hostOrigin, nonce, requestTimeoutMs = 15000, connectTimeoutMs = 15000, heartbeatTimeoutMs = 15000 } = {}) {
  const origin = exactOrigin(hostOrigin);
  if (!hostWindow || !/^[a-f0-9]{48}$/.test(nonce || '')) throw bridgeError('NO_HOST', 'Vui lòng mở Lõi Chân Vương từ cổng trong SillyTavern.');
  let port = null, context = null, state = 'connecting', closed = false, uncertain = false, lastSeen = Date.now();
  let resolveReady, rejectReady;
  const ready = new Promise((resolve, reject) => { resolveReady = resolve; rejectReady = reject; });
  // Consumers may paint their view before awaiting the handshake.
  ready.catch(() => {});
  const pending = new Map(), listeners = new Set(), eventListeners = new Set();
  const emit = (next, detail = {}) => { state = next; for (const callback of listeners) { try { callback({ state, context, ...detail }); } catch {} } };
  const finish = (code = 'DISCONNECTED', message = 'Kết nối với SillyTavern đã bị ngắt.') => {
    if (closed) return;
    closed = true;
    clearInterval(connectInterval); clearInterval(watchdog); clearTimeout(connectTimer);
    clientWindow.removeEventListener('message', onMessage); clientWindow.removeEventListener('pagehide', onUnload);
    port?.close();
    rejectReady(bridgeError(code, message));
    for (const item of pending.values()) { clearTimeout(item.timer); item.reject(bridgeError(item.mutation ? 'RESULT_UNCERTAIN' : code,
      item.mutation ? 'Kết nối gián đoạn, kết quả thao tác chưa được xác nhận. Vui lòng kiểm tra trong SillyTavern, không gửi lại.' : message, item.mutation)); }
    pending.clear();
    emit(code === 'STALE_CONTEXT' ? 'stale' : 'disconnected', { code, message });
  };
  const onPortMessage = event => {
    const message = event.data;
    if (closed || message?.protocol !== PROTOCOL || message.nonce !== nonce) return;
    lastSeen = Date.now();
    if (message.type === 'invalidated') { finish(message.error?.code, message.error?.message); return; }
    if (message.type === 'event') {
      if (!sameContext(message.context, context) || !['feature.opening', 'feature.returned', 'feature.failed'].includes(message.name)) return;
      for (const callback of eventListeners) { try { callback({ name: message.name, ...message.data }); } catch {} }
      return;
    }
    if (message.type !== 'response') return;
    const item = pending.get(message.requestId);
    if (!item) return;
    pending.delete(message.requestId); clearTimeout(item.timer);
    if (!message.ok) {
      if (message.error?.uncertain) { uncertain = true; emit('uncertain', { message: message.error.message }); }
      item.reject(bridgeError(message.error?.code || 'HOST_ERROR', message.error?.message || 'Không thể hoàn tất thao tác.', Boolean(message.error?.uncertain)));
    } else if (!sameContext(message.context, context)) {
      item.reject(bridgeError('STALE_CONTEXT', 'Kết quả trả về thuộc vị trí trò chuyện trước đó.', item.mutation)); finish('STALE_CONTEXT', 'Vị trí trò chuyện đã thay đổi.');
    } else item.resolve(message.result);
  };
  const onMessage = event => {
    const message = event.data;
    if (closed || port || event.origin !== origin || event.source !== hostWindow
      || message?.protocol !== PROTOCOL || message.nonce !== nonce) return;
    if (message.type === 'rejected') { finish(message.error?.code, message.error?.message); return; }
    if (message.type !== 'connected' || !event.ports?.[0]) return;
    try { context = normalizeContext(message.context); } catch (error) { finish(error.code, error.message); return; }
    port = event.ports[0]; port.onmessage = onPortMessage; port.start?.();
    clearInterval(connectInterval); clearTimeout(connectTimer); lastSeen = Date.now();
    emit('connected'); resolveReady({ context, capabilities: message.capabilities });
  };
  const onUnload = () => { try { port?.postMessage({ protocol: PROTOCOL, type: 'disconnect', nonce }); } catch {} finish(); };
  clientWindow.addEventListener('message', onMessage); clientWindow.addEventListener('pagehide', onUnload);
  const connect = () => { if (!closed && !port) hostWindow.postMessage({ protocol: PROTOCOL, type: 'connect', nonce }, origin); };
  const connectInterval = setInterval(connect, 250);
  const connectTimer = setTimeout(() => finish('CONNECT_TIMEOUT', 'Không thể kết nối SillyTavern, vui lòng quay lại SillyTavern và mở lại.'), connectTimeoutMs);
  const watchdog = setInterval(() => {
    if (port && (hostWindow.closed || Date.now() - lastSeen > heartbeatTimeoutMs)) finish('DISCONNECTED', 'Kết nối SillyTavern không phản hồi, vui lòng kết nối lại.');
  }, Math.max(10, Math.min(1000, heartbeatTimeoutMs / 2)));
  connect();
  const request = async (action, payload = {}, operationId, timeoutMs = requestTimeoutMs) => {
    validateAction(action, payload, operationId);
    const mutation = action === 'helper.reward';
    await ready;
    if (closed) throw bridgeError('DISCONNECTED', 'Trang hiện tại đã ngắt kết nối.');
    if (mutation && uncertain) throw bridgeError('RESULT_UNCERTAIN', 'Thao tác trước chưa được xác nhận, vui lòng kiểm tra trong SillyTavern và kết nối lại.', true);
    const requestId = randomToken(clientWindow.crypto);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(requestId);
        if (mutation) { uncertain = true; emit('uncertain', { message: 'Kết quả thao tác chưa được xác nhận, vui lòng kiểm tra trong SillyTavern.' }); }
        reject(bridgeError(mutation ? 'RESULT_UNCERTAIN' : 'REQUEST_TIMEOUT', mutation
          ? 'Kết quả thao tác chưa được xác nhận, vui lòng kiểm tra trong SillyTavern, không gửi lại.' : 'Đọc dữ liệu quá thời gian, vui lòng thử lại sau.', mutation));
      }, timeoutMs);
      pending.set(requestId, { resolve, reject, timer, mutation });
      try { port.postMessage({ protocol: PROTOCOL, type: 'request', nonce, context, requestId, action, payload, operationId }); }
      catch { clearTimeout(timer); pending.delete(requestId); reject(bridgeError('DISCONNECTED', 'Không thể gửi yêu cầu, vui lòng kết nối lại.')); finish(); }
    });
  };
  return {
    ready,
    readSnapshot: () => request('snapshot.read'),
    rewardHelper: ({ helperId, interactionId }) => request('helper.reward', { helperId, interactionId }, interactionId),
    openWarehouse: () => request('warehouse.open', {}, `warehouse:${randomToken(clientWindow.crypto)}`),
    openFeature: (feature, payload = {}) => request('feature.open', { ...payload, feature }, `feature:${randomToken(clientWindow.crypto)}`, Math.max(requestTimeoutMs, 120000)),
    setMusicEnabled: enabled => request('music.setEnabled', { enabled }, `music:${randomToken(clientWindow.crypto)}`),
    onEvent(callback) { eventListeners.add(callback); return () => eventListeners.delete(callback); },
    onStatus(callback) { listeners.add(callback); callback({ state, context }); return () => listeners.delete(callback); },
    getContext: () => context && { ...context },
    disconnect: onUnload,
  };
}

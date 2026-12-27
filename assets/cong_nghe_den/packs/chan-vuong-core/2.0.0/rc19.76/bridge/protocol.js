export const PROTOCOL = 'true-king-paper-home-pilot/1';
export const FEATURES = Object.freeze(['roster', 'wishes', 'phone', 'supply', 'warehouse', 'tarot', 'carolyn', 'person', 'formation']);
export const ACTIONS = Object.freeze(['snapshot.read', 'helper.reward', 'warehouse.open', 'feature.open', 'music.setEnabled']);
const INTERACTION = /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,159}$/;
const HELPERS = new Set(['helper-notes', 'helper-tea', 'helper-candy',
  ...['archive-room', 'reading-room', 'kitchen', 'basement', 'storeroom', 'chapel'].flatMap(room => Array.from({ length: 6 }, (_, index) => `${room}-helper-${index}`))]);
const SPIRIT = /^(?:spirit\.)?[a-z][a-z0-9-]{0,79}$/;

export function bridgeError(code, message, uncertain = false) {
  return Object.assign(new Error(message), { code, uncertain });
}

export function exactOrigin(value) {
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol) || url.origin === 'null' || url.username || url.password) {
    throw bridgeError('INVALID_ORIGIN', 'Địa chỉ kết nối phải là nguồn HTTP hoặc HTTPS hợp lệ.');
  }
  return url.origin;
}

export function randomToken(crypto = globalThis.crypto) {
  if (!crypto?.getRandomValues) throw bridgeError('CRYPTO_UNAVAILABLE', 'Không thể tạo mã nhận diện kết nối an toàn.');
  return Array.from(crypto.getRandomValues(new Uint8Array(24)), value => value.toString(16).padStart(2, '0')).join('');
}

export function normalizeContext(value) {
  if (!value || typeof value !== 'object') throw bridgeError('NO_CONTEXT', 'Chưa chọn cuộc trò chuyện để kết nối.');
  const scalar = key => {
    const field = value[key];
    if (!(typeof field === 'string' && field.length > 0 && field.length <= 512)
      && !(Number.isSafeInteger(field) && field >= 0)) throw bridgeError('NO_CONTEXT', `Không thể xác nhận vị trí trò chuyện: ${key}.`);
    return String(field);
  };
  return Object.freeze({ chatId: scalar('chatId'), messageId: scalar('messageId'),
    swipeId: scalar('swipeId'), revision: scalar('revision') });
}

export const sameContext = (left, right) => left && right
  && ['chatId', 'messageId', 'swipeId', 'revision'].every(key => left[key] === right[key]);

export function validateAction(action, payload = {}, operationId) {
  if (!ACTIONS.includes(action)) throw bridgeError('ACTION_NOT_ALLOWED', 'Kết nối này không hỗ trợ thao tác đó.');
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw bridgeError('INVALID_REQUEST', 'Tham số thao tác không hợp lệ.');
  if (action === 'helper.reward') {
    if (Object.keys(payload).some(key => !['helperId', 'interactionId'].includes(key))
      || !HELPERS.has(payload.helperId) || !INTERACTION.test(payload.interactionId || '')
      || payload.interactionId !== operationId) throw bridgeError('INVALID_REQUEST', 'Mã tương tác Tiểu Trợ Thủ không hợp lệ.');
  } else if (action === 'music.setEnabled') {
    if (Object.keys(payload).length !== 1 || typeof payload.enabled !== 'boolean') throw bridgeError('INVALID_REQUEST', 'Công tắc âm nhạc phải là bật hoặc tắt rõ ràng.');
  } else if (action === 'feature.open') {
    if (!FEATURES.includes(payload.feature)&&payload.feature!=='registered') throw bridgeError('INVALID_REQUEST', 'Cổng tính năng không xác định.');
    const allowed = payload.feature === 'person' ? ['feature', 'spiritId', 'mode']
      : payload.feature === 'formation' ? ['feature', 'spiritId', 'slot'] : payload.feature==='registered'?['feature','featureId']:['feature'];
    if(payload.feature==='registered'&&!/^[a-z][a-z0-9_.:-]{1,100}$/.test(payload.featureId||''))throw bridgeError('INVALID_REQUEST','Mã tính năng không hợp lệ.');
    if (Object.keys(payload).some(key => !allowed.includes(key))) throw bridgeError('INVALID_REQUEST', 'Cổng này không chấp nhận các tham số đó.');
    if (payload.feature === 'person' && (!SPIRIT.test(payload.spiritId || '')
      || payload.mode !== undefined && !['profile', 'authority'].includes(payload.mode))) throw bridgeError('INVALID_REQUEST', 'Cổng hồ sơ nhân vật không hợp lệ.');
    if (payload.feature === 'formation' && (payload.spiritId !== undefined && !SPIRIT.test(payload.spiritId)
      || payload.slot !== undefined && (!Number.isInteger(payload.slot) || payload.slot < 0 || payload.slot > 1)
      || payload.spiritId !== undefined && payload.slot !== undefined)) throw bridgeError('INVALID_REQUEST', 'Cổng đội hình không hợp lệ.');
  } else if (Object.keys(payload).length) throw bridgeError('INVALID_REQUEST', 'Thao tác này không chấp nhận tham số bổ sung.');
  if (action !== 'snapshot.read' && !INTERACTION.test(operationId || '')) {
    throw bridgeError('INVALID_REQUEST', 'Thiếu mã định danh duy nhất cho thao tác này.');
  }
  return action !== 'snapshot.read';
}

export function readPilotConnectionParams(location = globalThis.location) {
  const params = new URLSearchParams(String(location?.hash || '').replace(/^#/, ''));
  const hostOrigin = params.get('tkHost');
  const nonce = params.get('tkSession');
  if (!hostOrigin && !nonce) return null;
  if (!hostOrigin || !/^[a-f0-9]{48}$/.test(nonce || '')) throw bridgeError('INVALID_SESSION', 'Thông tin kết nối chưa đầy đủ, vui lòng mở lại từ SillyTavern.');
  return { hostOrigin: exactOrigin(hostOrigin), nonce };
}

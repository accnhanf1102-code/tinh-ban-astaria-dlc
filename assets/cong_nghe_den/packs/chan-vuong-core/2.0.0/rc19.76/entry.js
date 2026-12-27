(()=>{
const CACHE_NAME='true-king-paper-home-pilot-art-v1', MAX_BYTES=128*1024*1024;
const installArtCache=function installPilotAssetCache({ enabled, baseURL = location.href, fetchImpl = window.fetch.bind(window), storage = window.caches, allowedURLs = [], maxBytes = MAX_BYTES } = {}) {
  const scope = new URL('./assets/', baseURL).href;
  const allowed = new Set(allowedURLs);
  const stats = { enabled: Boolean(enabled && storage), hits: 0, downloads: 0, networkBodyBytes: 0, savedBytes: 0, warnings: [] };
  const used = new Map();
  let cachePromise;
  const warn = error => { const message = String(error?.message || error); if (!stats.warnings.includes(message)) stats.warnings.push(message); };
  const getCache = () => cachePromise ||= storage.open(CACHE_NAME).catch(error => { stats.enabled = false; warn(error); return null; });
  async function fetchAsset(input, options = {}) {
    const url = new URL(typeof input === 'string' ? input : input.url, baseURL).href;
    const method = options.method || input?.method || 'GET';
    if (method !== 'GET' || !(url.startsWith(scope) || allowed.has(url)) || !/\/[a-f0-9]{64}\.(png|webp|jpg|svg)(?:$|\?)/.test(url)) return fetchImpl(input, options);
    options.signal?.throwIfAborted();
    const cache = stats.enabled ? await getCache() : null;
    let cached;
    try { cached = await cache?.match(url); } catch (error) { warn(error); }
    options.signal?.throwIfAborted();
    if (cached?.ok && cached.headers.get('Content-Type')?.startsWith('image/')) {
      stats.hits++; used.set(url, performance.now()); return cached;
    }
    const response = await fetchImpl(input, options);
    if (!response.ok || !response.headers.get('Content-Type')?.startsWith('image/')) return response;
    stats.downloads++;
    const blob = await response.blob(); stats.networkBodyBytes += blob.size;
    const headers = new Headers(response.headers); headers.set('X-Pilot-Asset-Bytes', String(blob.size));
    const copy = new Response(blob, { status: response.status, statusText: response.statusText, headers });
    if (cache) {
      try { await cache.put(url, copy.clone()); stats.savedBytes += blob.size; used.set(url, performance.now()); }
      catch (error) { warn(error); }
    }
    if (cache && stats.downloads % 8 === 0) await trim();
    return copy;
  }
  async function trim() {
    if (!stats.enabled) return;
    const cache = await getCache(); if (!cache) return;
    try {
      const records = await Promise.all((await cache.keys()).map(async request => ({ request, size: Number((await cache.match(request))?.headers.get('X-Pilot-Asset-Bytes')) || 0, used: used.get(request.url) || 0 })));
      let bytes = records.reduce((sum, item) => sum + item.size, 0);
      for (const record of records.sort((a, b) => a.used - b.used)) { if (bytes <= maxBytes) break; await cache.delete(record.request); bytes -= record.size; }
    } catch (error) { warn(error); }
  }
  async function clear() {
    try { if (storage) await storage.delete(CACHE_NAME); cachePromise = null; used.clear(); return true; }
    catch (error) { warn(error); cachePromise = null; return false; }
  }
  return { fetch: fetchAsset, stats, trim, clear };
};
const runLocalLoader=function runLocalLoader(configuration, installArtCache) {
  const win = window, key = '__TRUE_KING_NETWORK_LOADING__';
  win[key]?.abort();
  const controller = new AbortController(); win[key] = controller;
  const timer = setTimeout(() => controller.abort(), 120000);
  let host = win;
  try { while (host.parent !== host && host.parent.document?.body) host = host.parent; } catch {}
  const resolveBase = (fallbackBase) => {
    const readRoot = () => {
      const injected = host.__tkLocalBase || win.__tkLocalBase;
      if (typeof injected === 'string' && injected.trim()) return injected.trim();
      const ctxRoot = host.__CTM_LOADER_CTX__?.assetRoot || win.__CTM_LOADER_CTX__?.assetRoot;
      if (typeof ctxRoot === 'string' && ctxRoot.trim()) return ctxRoot.trim();
      for (const storage of [host.localStorage, win.localStorage]) {
        try {
          const custom = storage?.getItem?.('destiny:chan-vuong-root') || storage?.getItem?.('destiny:ctm-root');
          if (typeof custom === 'string' && custom.trim()) return custom.trim();
        } catch {}
      }
      try {
        const scriptSrc = win.document?.currentScript?.src;
        if (scriptSrc && /\/rc19\.76\/entry\.js(?:\?|$)/.test(scriptSrc)) return new URL('./', scriptSrc).href;
      } catch {}
      return '';
    };
    const raw = readRoot();
    if (!raw) return fallbackBase;
    const trimmed = raw.replace(/\/+$/u, '');
    if (trimmed.endsWith('/rc19.76')) return trimmed + '/';
    if (trimmed.includes('/packs/chan-vuong-core/2.0.0')) return trimmed + '/rc19.76/';
    if (trimmed.includes('/packs/chan-vuong-core/')) return trimmed + '/rc19.76/';
    if (trimmed.endsWith('/assets/cong_nghe_den')) return trimmed + '/packs/chan-vuong-core/2.0.0/rc19.76/';
    return trimmed + '/assets/cong_nghe_den/packs/chan-vuong-core/2.0.0/rc19.76/';
  };
  const activeBase = resolveBase(configuration.base);
  win.__tkLocalBase = activeBase;
  win.__tkNetworkBuild = true;
  const bannerId = 'true-king-network-loading';
  const status = (message, retry = false) => {
    let bar = host.document.getElementById(bannerId);
    if (!bar) { bar = host.document.createElement('div'); bar.id = bannerId; bar.setAttribute('role', 'status'); bar.style.cssText = 'position:fixed;bottom:16px;left:16px;right:16px;z-index:2147483647;padding:14px;border:1px solid #a98b5a;border-radius:8px;background:#f6ecd7;color:#513e2b;font:15px/1.6 "Be Vietnam Pro", "Inter", system-ui, sans-serif'; host.document.body.append(bar); }
    bar.replaceChildren(host.document.createTextNode(message));
    if (retry) { const button = host.document.createElement('button'); button.textContent = 'Tải lại'; button.style.marginLeft = '16px'; button.onclick = () => runLocalLoader(configuration, installArtCache); bar.append(button); }
  };
  const read = async (path, json = false) => {
    const response = await win.fetch(new URL(path, activeBase), { signal: controller.signal, mode: 'cors', cache: 'no-cache' });
    if (!response.ok) throw Error(`${path} (${response.status})`);
    return json ? response.json() : response.text();
  };
  const leave = () => controller.abort(); win.addEventListener('pagehide', leave, { once: true });
  status('Tiểu Trợ Thủ đang chuẩn bị Lõi Chân Vương RC19.76...');
  return Promise.all([read('core-runtime.js'), read('core-seed.json', true), read('asset-pool.json', true), read('core-style.css'), read('art-list.json', true).catch(() => [])]).then(async ([code, seed, assetPool, uiStyle, artList]) => {
    if (controller.signal.aborted || win[key] !== controller) return;
    if (!seed?.catalogBundle?.packages || !Array.isArray(assetPool)) throw Error('Không đọc được đầy đủ dữ liệu nhân vật');
    const art = installArtCache({ enabled: true, baseURL: activeBase, allowedURLs: assetPool, fetchImpl: host.fetch.bind(host), storage: host.caches });
    host.__TRUE_KING_ART_FETCH__ = art.fetch;
    win.__TRUE_KING_LOCAL_CONTENT__ = { seed, assetPool, uiStyle, artList };
    const script = win.document.createElement('script');
    script.textContent = code + '\n//# sourceURL=true-king-network-runtime.js';
    let executionError;
    const watch = event => { if (String(event.filename).includes('true-king-network-runtime.js')) executionError = event.error || Error(event.message); };
    win.addEventListener('error', watch);
    try { (win.document.head || win.document.documentElement).append(script); } finally { win.removeEventListener('error', watch); }
    if (executionError) throw executionError;
    host.document.getElementById(bannerId)?.remove();
    win.__TRUE_KING_NETWORK_RESULT__ = { ok: true, buildId: configuration.buildId, base: activeBase };
  }).catch(error => {
    if (win[key] !== controller) return;
    win.__TRUE_KING_NETWORK_RESULT__ = { ok: false, message: error.message };
    status('Lõi Chân Vương chưa tải xong: ' + (error.name === 'AbortError' ? 'Hết thời gian kết nối' : error.message), true);
  }).finally(() => { clearTimeout(timer); win.removeEventListener('pagehide', leave); });
};
return runLocalLoader({"base":"http://127.0.0.1:6630/assets/cong_nghe_den/packs/chan-vuong-core/2.0.0/rc19.76/","buildId":"20261224-rc19.76-wishes-local-vi","components":false}, installArtCache);
})();

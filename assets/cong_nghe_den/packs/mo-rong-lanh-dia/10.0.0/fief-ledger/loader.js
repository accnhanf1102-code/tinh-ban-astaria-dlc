/* ==========================================================================
 * Ho So Lanh Dia · Trinh Nap Cuc Bo (Self-Hosted Loader)
 *
 * Quy trinh: tai manifest -> kiem tra SHA-256 tung module -> dat 100% moi thuc thi tuan tu
 * -> neu mat ket noi thi quay ve cache cuc bo.
 * Trang thai luu tai window.__fiefLoader.
 * ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------- Cau hinh */
  const TARGET_VERSION = '0.9.97';
  const LOADER_VERSION = '14';
  const DEFAULT_LOCAL_ROOT = 'http://127.0.0.1:6630/assets/cong_nghe_den/packs/mo-rong-lanh-dia/10.0.0/fief-ledger/';

  function buildSources() {
    const out = [];
    const pushUnique = (raw) => {
      const s = String(raw || '').trim();
      if (!s) return;
      const norm = s.endsWith('/') ? s : s + '/';
      if (out.indexOf(norm) < 0) out.push(norm);
    };

    let ls = null;
    try {
      ls = (typeof window !== 'undefined' && window.localStorage)
        || (typeof localStorage !== 'undefined' ? localStorage : null);
    } catch (e) { ls = null; }

    if (ls && typeof ls.getItem === 'function') {
      try {
        const fiefRoot = ls.getItem('destiny:fief-root');
        if (fiefRoot && String(fiefRoot).trim()) {
          pushUnique(fiefRoot);
        }
      } catch (e) { /* Bo qua */ }
      try {
        const ctmRoot = ls.getItem('destiny:ctm-root');
        if (ctmRoot && String(ctmRoot).trim()) {
          const base = String(ctmRoot).trim().replace(/\/+$/, '');
          pushUnique(base + '/packs/mo-rong-lanh-dia/10.0.0/fief-ledger/');
        }
      } catch (e) { /* Bo qua */ }
    }

    pushUnique(DEFAULT_LOCAL_ROOT);
    return out;
  }

  const SOURCES = buildSources();
  const CACHE_NAME = 'fief-ledger-vi-v1';
  const MANIFEST_KEY = TARGET_VERSION ? ('__manifest@v' + TARGET_VERSION) : '__manifest';
  const TIMEOUT = { manifest: 20000, module: 60000 };
  const INSTANCE_KEY = '__fiefLoader';

  const state = {
    disposed: false,
    phase: 'idle',        // idle | loading | ready | error
    version: null,
    source: null,
    modules: [],
    error: null,
    startedAt: 0,
    selfUpdated: false,
    loaderVersion: LOADER_VERSION,
    targetVersion: TARGET_VERSION,
    ref: TARGET_VERSION ? ('v' + TARGET_VERSION) : 'local',
  };

  // Don the hien cu neu nap lai
  const prev = window[INSTANCE_KEY];
  if (prev && typeof prev.dispose === 'function') {
    try { prev.dispose(); } catch (e) { /* Bo qua */ }
  }

  /* ------------------------------------------------------- Tien ich */
  const log = (...a) => { try { console.log('[Hồ Sơ Lãnh Địa · Trình Nạp]', ...a); } catch (e) { /* Bo qua */ } };
  const errLog = (...a) => { try { console.error('[Hồ Sơ Lãnh Địa · Trình Nạp]', ...a); } catch (e) { /* Bo qua */ } };

  function setPhase(p, detail) {
    state.phase = p;
    if (detail !== undefined) state.error = detail;
    try {
      window.dispatchEvent(new CustomEvent('fief-ledger:loader', {
        detail: { phase: p, version: state.version, error: detail || null },
      }));
    } catch (e) { /* Bo qua */ }
  }

  function hex(buf) {
    const b = new Uint8Array(buf);
    let out = '';
    for (let i = 0; i < b.length; i += 1) out += b[i].toString(16).padStart(2, '0');
    return out;
  }

  async function sha256(bytes) {
    const wc = (window && window.crypto) || (typeof crypto !== 'undefined' ? crypto : null);
    if (wc && wc.subtle) {
      return hex(await wc.subtle.digest('SHA-256', bytes));
    }
    log('Không có Web Crypto, bỏ qua bước kiểm tra SHA-256');
    return null;
  }

  /* ------------------------------------------------------- Bo nho dem */
  async function cacheOpen() {
    const cs = (window && window.caches) || (typeof caches !== 'undefined' ? caches : null);
    if (!cs || typeof cs.open !== 'function') return null;
    try { return await cs.open(CACHE_NAME); } catch (e) { return null; }
  }

  async function cacheGet(key) {
    const c = await cacheOpen();
    if (!c) return null;
    try {
      const r = await c.match(key);
      return r ? new Uint8Array(await r.arrayBuffer()) : null;
    } catch (e) { return null; }
  }

  async function cachePut(key, bytes) {
    const c = await cacheOpen();
    if (!c) return;
    try {
      const R = (typeof Response !== 'undefined') ? Response : (window.Response || null);
      if (!R) throw new Error('Không có Response constructor');
      await c.put(key, new R(bytes, { headers: { 'content-type': 'application/octet-stream' } }));
    } catch (e) { /* Bo qua: loi cache khong chan luong nap */ }
  }

  /* ------------------------------------------------------- Tai qua HTTP cuc bo */
  function baseOf(src) { return src.endsWith('/') ? src : src + '/'; }

  async function fetchWithFallback(relPath, timeoutMs) {
    const errs = [];
    for (const base of SOURCES) {
      const url = baseOf(base) + relPath;
      try {
        const ctl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = ctl ? setTimeout(() => ctl.abort(), timeoutMs) : null;
        let res;
        try {
          res = await fetch(url, Object.assign(
            { cache: 'no-store', credentials: 'omit' },
            ctl ? { signal: ctl.signal } : {},
          ));
        } finally {
          if (timer) clearTimeout(timer);
        }
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (!bytes.length) throw new Error('Tệp rỗng');
        state.source = base;
        return bytes;
      } catch (e) {
        errs.push(url + ' -> ' + (e && e.message ? e.message : String(e)));
      }
    }
    throw new Error('Mọi nguồn cục bộ đều thất bại:\n' + errs.join('\n'));
  }

  /* ------------------------------------------------------- Luong chinh */
  function validateManifest(m) {
    if (!m || typeof m !== 'object') throw new Error('manifest không phải object');
    if (!/^\d+\.\d+\.\d+/.test(String(m.version))) throw new Error('Phiên bản manifest không hợp lệ: ' + m.version);
    if (!Array.isArray(m.modules) || !m.modules.length) throw new Error('manifest không có danh sách modules');
    for (const mod of m.modules) {
      if (!mod || typeof mod.path !== 'string' || !mod.path) throw new Error('Module thiếu đường dẫn path');
      if (mod.path.indexOf('..') >= 0 || mod.path[0] === '/') throw new Error('Đường dẫn module không hợp lệ: ' + mod.path);
      if (!/^[a-f0-9]{64}$/i.test(String(mod.sha256))) throw new Error('SHA-256 của module ' + mod.path + ' không hợp lệ');
    }
    return m;
  }

  function cmpVer(a, b) {
    const pa = String(a || '0').split('.').map((x) => parseInt(x, 10) || 0);
    const pb = String(b || '0').split('.').map((x) => parseInt(x, 10) || 0);
    for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
      const d = (pa[i] || 0) - (pb[i] || 0);
      if (d) return d;
    }
    return 0;
  }

  async function loadManifest() {
    const results = await Promise.all(SOURCES.map(async (base) => {
      const url = baseOf(base) + 'manifest.json';
      try {
        const ctl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = ctl ? setTimeout(() => ctl.abort(), TIMEOUT.manifest) : null;
        let res;
        try {
          res = await fetch(url, Object.assign(
            { cache: 'no-store', credentials: 'omit' },
            ctl ? { signal: ctl.signal } : {},
          ));
        } finally {
          if (timer) clearTimeout(timer);
        }
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (!bytes.length) throw new Error('Tệp rỗng');
        const m = validateManifest(JSON.parse(new TextDecoder('utf-8').decode(bytes)));
        return { base, bytes, manifest: m, err: null };
      } catch (e) {
        return { base, bytes: null, manifest: null, err: (e && e.message) || String(e) };
      }
    }));

    const good = results.filter((r) => r.manifest);
    const usable = TARGET_VERSION
      ? good.filter((r) => r.manifest.version === TARGET_VERSION)
      : good;

    if (usable.length) {
      usable.sort((a, b) => cmpVer(b.manifest.version, a.manifest.version));
      const best = usable[0];
      state.source = best.base;
      await cachePut(MANIFEST_KEY, best.bytes);
      const others = good.filter((r) => r !== best)
        .map((r) => r.base + '=v' + r.manifest.version).join(', ');
      log('manifest v' + best.manifest.version + ' từ ' + best.base
        + (others ? ' (khác: ' + others + ')' : ''));
      return { manifest: best.manifest, fromCache: false };
    }

    if (TARGET_VERSION && good.length) {
      const seen = good.map((r) => 'v' + r.manifest.version).join(' / ');
      throw new Error('Đã khóa phiên bản ' + TARGET_VERSION + ' nhưng máy chủ trả về ' + seen + '.');
    }

    log('Không tải được manifest qua HTTP, thử bộ nhớ đệm: ' + results.map((r) => r.base + ' -> ' + r.err).join('; '));
    const cached = await cacheGet(MANIFEST_KEY);
    if (!cached) {
      throw new Error('Không lấy được manifest từ máy chủ cục bộ và không có bản lưu đệm.\n'
        + results.map((r) => r.base + ' -> ' + r.err).join('\n'));
    }
    const m = validateManifest(JSON.parse(new TextDecoder('utf-8').decode(cached)));
    log('manifest nạp từ bộ nhớ đệm v' + m.version);
    return { manifest: m, fromCache: true };
  }

  async function loadModule(mod, preferBase) {
    const key = mod.path + '@' + mod.sha256;
    const cached = await cacheGet(key);
    if (cached) {
      const got = await sha256(cached);
      if (!got || got.toLowerCase() === mod.sha256.toLowerCase()) {
        log(mod.path + ' khớp bộ nhớ đệm');
        return { bytes: cached, fromCache: true };
      }
    }

    const bases = preferBase
      ? [preferBase].concat(SOURCES.filter((s) => s !== preferBase))
      : SOURCES.slice();
    const errs = [];
    for (const base of bases) {
      const url = baseOf(base) + mod.path;
      try {
        const ctl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = ctl ? setTimeout(() => ctl.abort(), TIMEOUT.module) : null;
        let res;
        try {
          res = await fetch(url, Object.assign(
            { cache: 'no-store', credentials: 'omit' },
            ctl ? { signal: ctl.signal } : {},
          ));
        } finally {
          if (timer) clearTimeout(timer);
        }
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (!bytes.length) throw new Error('Tệp rỗng');
        const got = await sha256(bytes);
        if (got && got.toLowerCase() !== mod.sha256.toLowerCase()) {
          throw new Error('Sai mã kiểm tra SHA-256');
        }
        await cachePut(key, bytes);
        return { bytes, fromCache: false };
      } catch (e) {
        errs.push(base + ' -> ' + ((e && e.message) || String(e)));
      }
    }
    throw new Error(mod.path + ' không nạp được bản khớp từ mọi nguồn:\n  ' + errs.join('\n  '));
  }

  function execute(mod, text) {
    const blob = new Blob([text + '\n//# sourceURL=fief-ledger/' + mod.path], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = url;
      el.onload = () => { URL.revokeObjectURL(url); resolve(); };
      el.onerror = () => { URL.revokeObjectURL(url); reject(new Error(mod.path + ' thực thi thất bại')); };
      (document.head || document.documentElement).appendChild(el);
    });
  }

  /* Vo hieu hoa tu cap nhat ngoai mang: ban tu luu tru cuc bo khong fetch mang ngoai */
  async function selfUpdate() {
    return false;
  }

  async function load() {
    if (state.phase === 'loading') return;
    state.startedAt = Date.now();
    setPhase('loading', null);
    try {
      if (await selfUpdate()) {
        return;
      }
      const { manifest, fromCache } = await loadManifest();
      state.version = manifest.version;
      log('v' + manifest.version + ', tổng ' + manifest.modules.length + ' module');

      const texts = [];
      for (const mod of manifest.modules) {
        const { bytes, fromCache: cached } = await loadModule(mod, state.source);
        texts.push({ mod, text: new TextDecoder('utf-8').decode(bytes), cached });
      }

      for (const item of texts) {
        await execute(item.mod, item.text);
        state.modules.push({ path: item.mod.path, bytes: item.text.length, cached: item.cached });
      }

      setPhase('ready', null);
      log('v' + manifest.version + ' đã nạp xong trong ' + (Date.now() - state.startedAt) + 'ms'
        + (fromCache ? ' (manifest từ bộ nhớ đệm)' : ''));
    } catch (e) {
      const msg = e && e.message ? e.message : String(e);
      errLog(msg);
      setPhase('error', msg);
    }
  }

  /* ------------------------------------------------------- Giao dien ngoai */
  state.dispose = () => {
    if (state.disposed) return;
    state.disposed = true;
    const target = window.__fiefLedger;
    if (target && typeof target.dispose === 'function') {
      try { target.dispose(); } catch (e) { /* Bo qua */ }
    }
  };

  state.reload = async () => {
    try {
      const c = await cacheOpen();
      if (c) await c.delete(MANIFEST_KEY);
    } catch (e) { /* Bo qua */ }
    state.modules = [];
    state.phase = 'idle';
    await load();
  };

  state.status = () => ({
    phase: state.phase,
    version: state.version,
    source: state.source,
    sources: SOURCES.slice(),
    modules: state.modules.slice(),
    error: state.error,
    ms: state.startedAt ? Date.now() - state.startedAt : 0,
    loaderVersion: LOADER_VERSION,
    selfUpdated: state.selfUpdated,
  });

  window[INSTANCE_KEY] = state;

  load();
})();

/* Kênh AI. Sửa ở đây. */
/* ==========================================================================
 * Kênh AI -- Thông tin xác thực và gọi "API bổ sung" dùng chung
 *
 * Quy ước:
 *   - Địa chỉ chỉ cần nhập host (vd: https://proxy-cua-ban.com), đường dẫn do module tự ghép
 *   - Khóa API chỉ lưu trong localStorage, tuyệt đối không ghi vào Worldbook/chat/export
 *   - Sau khi nhập địa chỉ và khóa, nhấn "Lấy danh sách" để tải model từ /v1/models
 *   - Các module dùng chung một cấu hình chuẩn hóa về khóa 'diplomacy'
 *
 * Không phụ thuộc generateCustomRaw của TavernHelper: fetch trực tiếp, tự quản lý timeout và lỗi.
 * ========================================================================== */
(() => {
  'use strict';

  const STORE_KEY = 'fiefLedger.aichan.v1';
  const TIMEOUT = { models: 20000, chat: 120000 };

  /**
   * Bí danh module.
   * Quy mọi tên module AI ('diplomacy', 'ngoai_giao', 'policy', 'chinh_sach',
   * 'focus', 'quoc_sach', 'gov', 'chinh_the') về khóa chuẩn ASCII 'diplomacy'.
   */
  const ALIAS = {
    diplomacy: 'diplomacy',
    ngoai_giao: 'diplomacy',
    policy: 'diplomacy',
    chinh_sach: 'diplomacy',
    focus: 'diplomacy',
    quoc_sach: 'diplomacy',
    gov: 'diplomacy',
    chinh_the: 'diplomacy',
  };
  function canon(m) {
    const k = String(m == null || m === '' ? 'diplomacy' : m).trim();
    return ALIAS[k] || ALIAS[k.toLowerCase()] || 'diplomacy';
  }

  /* ------------------------------------------------------------ Lưu trữ */
  /** Cấu trúc: { modules: { diplomacy: { base, key, model } }, active: 'diplomacy' } */
  function loadAll() {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) return { modules: {}, active: 'diplomacy' };
      const obj = JSON.parse(raw);
      if (!obj || typeof obj !== 'object') return { modules: {}, active: 'diplomacy' };
      return { modules: obj.modules || {}, active: canon(obj.active || 'diplomacy') };
    } catch (e) {
      return { modules: {}, active: 'diplomacy' };
    }
  }

  function saveAll(all) {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(all)); return true; }
    catch (e) { return false; }
  }

  function getConf(module) {
    const all = loadAll();
    const k = canon(module || all.active);
    return all.modules[k] || { base: '', key: '', model: '' };
  }

  function setConf(module, conf) {
    const all = loadAll();
    const m = canon(module || all.active);
    all.modules[m] = {
      base: String(conf.base || '').trim(),
      key: String(conf.key || '').trim(),
      model: String(conf.model || '').trim(),
    };
    saveAll(all);
    return all.modules[m];
  }

  /** Báo cho người dùng biết khi không ghi được (chế độ ẩn danh / đầy bộ nhớ / bị chặn) */
  function storeOk() {
    try {
      const probe = STORE_KEY + '.probe';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ------------------------------------------------------------ Đường dẫn */
  /**
   * Ghép địa chỉ người dùng nhập thành URL hoàn chỉnh.
   * Hỗ trợ ba dạng:
   *   https://host              -> https://host/v1/xxx
   *   https://host/v1           -> https://host/v1/xxx
   *   https://host/v1/chat/...  -> giữ nguyên (đã có đường dẫn)
   */
  function endpoint(base, tail) {
    let b = String(base || '').trim().replace(/\/+$/, '');
    if (!b) return '';
    if (!/^https?:\/\//i.test(b)) b = 'https://' + b;
    if (/\/chat\/completions$/i.test(b) || /\/models$/i.test(b)) {
      return b.replace(/\/(chat\/completions|models)$/i, tail);
    }
    if (/\/v\d+$/i.test(b)) return b + tail;
    return b + '/v1' + tail;
  }

  /* ------------------------------------------------------------ Yêu cầu HTTP */
  function maskKey(k) {
    const s = String(k || '');
    if (s.length <= 8) return s ? '*'.repeat(s.length) : '';
    return s.slice(0, 3) + '*'.repeat(Math.min(24, s.length - 6)) + s.slice(-3);
  }

  async function req(url, opts, timeoutMs) {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), timeoutMs) : null;
    try {
      const res = await fetch(url, Object.assign({}, opts, ctl ? { signal: ctl.signal } : {}));
      const text = await res.text();
      if (!res.ok) {
        let msg = 'HTTP ' + res.status;
        try {
          const j = JSON.parse(text);
          if (j && j.error && (j.error.message || j.error.type)) msg += ': ' + (j.error.message || j.error.type);
          else if (j && j.message) msg += ': ' + j.message;
        } catch (e) {
          if (text) msg += ': ' + text.slice(0, 160).replace(/\s+/g, ' ');
        }
        if (res.status === 401 || res.status === 403) msg += ' (Khóa API không hợp lệ hoặc không có quyền)';
        if (res.status === 404) msg += ' (Địa chỉ hoặc đường dẫn không đúng)';
        if (res.status === 429) msg += ' (Gửi yêu cầu quá dồn dập)';
        const err = new Error(msg);
        err.status = res.status;
        throw err;
      }
      return text;
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('Yêu cầu quá thời gian (' + Math.round(timeoutMs / 1000) + ' giây)');
      if (e && e.message === 'Failed to fetch') {
        throw new Error('Không thể kết nối: có thể sai địa chỉ, dịch vụ chưa bật hoặc máy chủ chặn CORS');
      }
      throw e;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  /* ------------------------------------------------------- Lấy danh sách model */
  /**
   * Trả về mảng đối tượng model đầy đủ, sắp xếp ưu tiên model sẵn sàng:
   *   idle / normal -> đầu, unknown -> giữa, congested -> cuối
   */
  async function listModels(conf) {
    const c = conf || getConf();
    if (!c.base) throw new Error('Vui lòng nhập địa chỉ API trước');
    if (!c.key) throw new Error('Vui lòng nhập khóa API trước');
    const url = endpoint(c.base, '/models');
    const text = await req(url, {
      method: 'GET',
      headers: { Authorization: 'Bearer ' + c.key, Accept: 'application/json' },
    }, TIMEOUT.models);
    let data;
    try { data = JSON.parse(text); } catch (e) { throw new Error('Phản hồi không phải JSON: ' + text.slice(0, 80)); }
    const arr = Array.isArray(data) ? data : (data.data || data.models || []);
    const list = arr.map((x) => {
      if (typeof x === 'string') return { id: x, label: x };
      if (!x || !(x.id || x.name)) return null;
      const id = String(x.id || x.name);
      const busy = String(x.busy_level || '').toLowerCase();
      const price = (typeof x.credit_multiplier === 'number') ? x.credit_multiplier : null;
      const busyLabel = x.busy_label ? String(x.busy_label) : '';
      return {
        id,
        label: id,
        name: x.name ? String(x.name) : id,
        busy,
        busyLabel,
        price,
      };
    }).filter(Boolean);
    if (!list.length) throw new Error('Danh sách model trống hoặc không nhận dạng được định dạng');

    const rank = (m) => {
      if (m.busy === 'idle') return 0;
      if (m.busy === 'normal') return 1;
      if (m.busy === 'congested') return 3;
      return 2;
    };
    list.sort((a, b) => {
      const d = rank(a) - rank(b);
      if (d) return d;
      return a.id.localeCompare(b.id);
    });
    return list;
  }

  /* ---------------------------------------------------------- Hội thoại */
  /**
   * @param {string} prompt Tin nhắn người dùng
   * @param {object} opts { system, temperature, maxTokens, module, stream }
   * @returns {Promise<string>} Văn bản model trả về
   */
  async function chat(prompt, opts) {
    const o = opts || {};
    const c = getConf(o.module);
    if (!c.base) throw new Error('Chưa cấu hình địa chỉ API');
    if (!c.key) throw new Error('Chưa cấu hình khóa API');
    if (!c.model) throw new Error('Chưa chọn model');
    const url = endpoint(c.base, '/chat/completions');
    const messages = [];
    if (o.system) messages.push({ role: 'system', content: String(o.system) });
    messages.push({ role: 'user', content: String(prompt) });
    const body = {
      model: c.model,
      messages,
      temperature: typeof o.temperature === 'number' ? o.temperature : 0.7,
      stream: !!o.stream,
    };
    body.max_tokens = (typeof o.maxTokens === 'number' && o.maxTokens > 0) ? o.maxTokens : 4000;

    const headers = {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + c.key,
      Accept: o.stream ? 'text/event-stream' : 'application/json',
    };

    if (o.stream) return await chatStream(url, headers, body);

    const text = await req(url, {
      method: 'POST', headers, body: JSON.stringify(body),
    }, TIMEOUT.chat);
    let data;
    try { data = JSON.parse(text); } catch (e) { throw new Error('Phản hồi không phải JSON: ' + text.slice(0, 80)); }
    return pickText(data);
  }

  function pickText(data) {
    const ch = data && data.choices && data.choices[0];
    const msg = ch && (ch.message || ch.delta);
    let out = msg && (typeof msg.content === 'string' ? msg.content : '');
    if (!out) {
      if (data && typeof data.content === 'string') out = data.content;
      else if (data && typeof data.output === 'string') out = data.output;
      else if (ch && typeof ch.text === 'string') out = ch.text;
    }
    if (out && String(out).trim()) return String(out);

    const reason = (msg && (msg.reasoning_content || msg.reasoning)) || '';
    const fin = ch && ch.finish_reason;
    const used = data && data.usage && data.usage.completion_tokens;
    if (reason) {
      throw new Error('Model này đã dùng hết hạn mức cho phần suy luận nên không xuất ra nội dung chính.\n'
        + 'Nguyên nhân: ' + reason.length + ' ký tự suy luận đã chiếm hết max_tokens'
        + (used ? ' (đã dùng ' + used + ' tokens)' : '') + (fin ? ', finish_reason=' + fin : '') + '.\n'
        + 'Hãy đổi sang model không có -high / -thinking hoặc dùng bản có hỗ trợ stream.');
    }
    if (fin === 'length') {
      throw new Error('Đầu ra bị cắt bởi max_tokens (finish_reason=length), hãy tăng hạn mức hoặc rút gọn prompt.');
    }
    throw new Error('Model trả về nội dung rỗng: ' + JSON.stringify(data).slice(0, 200));
  }

  /** Stream: một số proxy lọc bỏ phần suy luận khi stream, chỉ trả về nội dung chính */
  async function chatStream(url, headers, body) {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), TIMEOUT.chat) : null;
    try {
      const res = await fetch(url, Object.assign(
        { method: 'POST', headers, body: JSON.stringify(body) },
        ctl ? { signal: ctl.signal } : {},
      ));
      if (!res.ok) {
        const t = await res.text();
        throw new Error('HTTP ' + res.status + ': ' + t.slice(0, 160).replace(/\s+/g, ' '));
      }
      if (!res.body || typeof res.body.getReader !== 'function') {
        const t = await res.text();
        try { return pickText(JSON.parse(t)); } catch (e) { throw e; }
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder('utf-8');
      let acc = '';
      let reason = '';
      let fin = null;
      let buf = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop();
        for (const line of lines) {
          const s = line.trim();
          if (!s || s[0] === ':') continue;
          if (s.indexOf('data:') !== 0) continue;
          const payload = s.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          let o;
          try { o = JSON.parse(payload); } catch (e) { continue; }
          const ch = o.choices && o.choices[0];
          if (!ch) continue;
          const d = ch.delta || ch.message || {};
          if (d.content) acc += d.content;
          if (d.reasoning_content) reason += d.reasoning_content;
          if (ch.finish_reason) fin = ch.finish_reason;
        }
      }
      if (acc.trim()) return acc;
      if (reason) {
        throw new Error('Model này đã dùng hết hạn mức cho phần suy luận nên không xuất ra nội dung chính.\n'
          + 'Nội dung suy luận ' + reason.length + ' ký tự' + (fin ? ', finish_reason=' + fin : '') + '.\n'
          + 'Hãy đổi sang model không có -high / -thinking.');
      }
      throw new Error('Luồng trả về không có nội dung chính (có thể đã bị proxy lọc)');
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('Yêu cầu quá thời gian (' + Math.round(TIMEOUT.chat / 1000) + ' giây)');
      throw e;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  /** Trích xuất JSON từ phản hồi của model (chấp nhận bọc ```json và văn bản thừa) */
  function extractJson(text) {
    let s = String(text || '').trim();
    if (!s) return null;
    s = s.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
    try { return JSON.parse(s); } catch (e) { /* tiếp tục */ }
    const a = s.indexOf('{');
    const b = s.lastIndexOf('}');
    if (a >= 0 && b > a) {
      try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { /* tiếp tục */ }
    }
    const c = s.indexOf('[');
    const d = s.lastIndexOf(']');
    if (c >= 0 && d > c) {
      try { return JSON.parse(s.slice(c, d + 1)); } catch (e) { /* tiếp tục */ }
    }
    return null;
  }

  /* ---------------------------------------------------------- Kiểm tra kết nối */
  const TEST_MAX_TOKENS = 2000;

  window.__fiefAI = {
    loadAll, getConf, setConf, endpoint, maskKey, canon, storeOk,
    listModels, chat, extractJson,
    async testWith(conf) {
      const t0 = Date.now();
      const r = await chat('Chỉ trả lời đúng hai từ: Khả dụng', Object.assign(
        { temperature: 0, maxTokens: TEST_MAX_TOKENS }, conf,
      ));
      return { ms: Date.now() - t0, echo: String(r).slice(0, 40) };
    },
    _test: { endpoint, extractJson, STORE_KEY, pickText, TEST_MAX_TOKENS },
  };
})();

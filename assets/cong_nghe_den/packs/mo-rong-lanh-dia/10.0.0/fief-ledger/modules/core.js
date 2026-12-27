/* Sổ Tay Lãnh Địa — Script chính: phân tích trạng thái, bảng điều khiển, giao diện, cơ chế đọc dự phòng. */
/* ==========================================================================
 * Sổ Tay Lãnh Địa (Fief Ledger)
 * Script Trợ Lý Tửu Quán — Chỉ đọc khung chat và biến, không sửa Lorebook hay Regex.
 *
 * Nguồn trạng thái (dự phòng 5 tầng, xem resolveState):
 *   1. Biến tin nhắn     -- Nơi lưu trữ chính thức stat_data của MVU
 *   2. Biến cuộc trò chuyện
 *   3. Giao diện tin nhắn TavernHelper
 *   4. Bản vá lịch sử    -- Phát lại JSON Patch trong <UpdateVariable>
 *   5. Ảnh chụp lưu trữ  -- Phương án cuối sau khi xóa hoặc tạo lại tin nhắn
 *
 * Kênh phát hiện: Gắn hook hàm / Đăng ký sự kiện / Dấu vân tay biến / Dấu vân tay tin nhắn
 * Khế ước dữ liệu: <fief_domain> <fief_report> <fief_build>, phân loại theo nhãn đầu dòng
 * Hằng số bậc quy mô: TIERS khớp 100% thang 8 bậc quy mô lãnh địa, trang Tự Kiểm sẽ đối chiếu
 * ========================================================================== */
(() => {
  'use strict';

  const KEY = '__fiefLedger';
  const UI_ID = 'fief-ledger-root';
  const STYLE_ID = 'fief-ledger-style';
  const VERSION = '0.9.97';

  /* ---------------------------------------------------------------- Singleton */
  const prev = window[KEY];
  if (prev && typeof prev.dispose === 'function') {
    try { prev.dispose(); } catch (e) { /* Bỏ qua */ }
  }

  /* ------------------------------------------------------------ Cửa sổ chủ */
  // Trên di động, iframe script của Trợ Lý Tửu Quán lồng rất sâu và chưa chắc tìm thấy #chat.
  // Logic cũ nếu không thấy #chat sẽ lùi về chính iframe hiện tại — nút sao vẫn thấy,
  // nhưng bảng điều khiển chỉ cao bằng iframe nên trông như "bấm không phản hồi".
  // Giải pháp: ưu tiên tìm #chat, nếu không thấy thì lấy cửa sổ trên cùng truy cập được.
  function resolveHost() {
    let cur = window, top = window, found = null;
    for (let i = 0; i < 10; i += 1) {
      try {
        const d = cur.document;
        if (d && d.body) {
          top = cur;
          if (!found && d.querySelector('#chat')) found = cur;
        }
        const p = cur.parent;
        if (!p || p === cur) break;
        cur = p;
      } catch (e) { break; }
    }
    return found || top || window;
  }

  const host = resolveHost();
  const doc = host.document || document;

  /* ------------------------------------------- Dọn dẹp xuyên cửa sổ (quan trọng trên di động) */
  try {
    const chain = [];
    let scan = window;
    for (let i = 0; i < 8; i += 1) {
      chain.push(scan);
      let up = null;
      try { up = scan.parent; } catch (e) { break; }
      if (!up || up === scan) break;
      scan = up;
    }
    for (const w of chain) {
      try {
        const p = w[KEY];
        if (p && typeof p.dispose === 'function') p.dispose();
      } catch (e) { /* Bỏ qua */ }
      try {
        const d = w.document;
        if (!d) continue;
        const g = d.getElementById(UI_ID);
        if (g && g.parentNode) g.parentNode.removeChild(g);
        const oldStyle = d.getElementById(STYLE_ID);
        if (oldStyle && oldStyle.parentNode) oldStyle.parentNode.removeChild(oldStyle);
      } catch (e) { /* Bỏ qua nếu khác miền */ }
    }
  } catch (e) { /* Bỏ qua */ }

  /* -------------------------------------------------------------- Ngữ cảnh */
  function getCtx() {
    const cands = [host.SillyTavern, window.SillyTavern, host.parent && host.parent.SillyTavern];
    for (const S of cands) {
      try { if (S && typeof S.getContext === 'function') return S.getContext(); } catch (e) { /* Bỏ qua */ }
    }
    return null;
  }

  function getMessages() {
    const ctx = getCtx();
    return ctx && Array.isArray(ctx.chat) ? ctx.chat : [];
  }

  function mesText(m) {
    if (!m) return '';
    return String(m.mes != null ? m.mes : (m.content != null ? m.content : ''));
  }

  /* ------------------------------------------------------------ Đọc/Ghi biến */
  const TH = () => host.TavernHelper || host.tavernHelper || window.TavernHelper || window.tavernHelper || null;

  function readChatVars() {
    const th = TH();
    if (th && typeof th.getVariables === 'function') {
      try {
        const v = th.getVariables({ type: 'chat' });
        if (v && typeof v === 'object') return v;
      } catch (e) { /* Bỏ qua */ }
    }
    const ctx = getCtx();
    try {
      if (ctx && ctx.chatMetadata && typeof ctx.chatMetadata.variables === 'object') return ctx.chatMetadata.variables;
    } catch (e) { /* Bỏ qua */ }
    return null;
  }

  function writeChatVars(patch) {
    const th = TH();
    if (th && typeof th.insertOrAssignVariables === 'function') {
      try { th.insertOrAssignVariables(patch, { type: 'chat' }); return true; } catch (e) { /* Bỏ qua */ }
    }
    const ctx = getCtx();
    try {
      if (ctx && ctx.chatMetadata) {
        if (!ctx.chatMetadata.variables || typeof ctx.chatMetadata.variables !== 'object') ctx.chatMetadata.variables = {};
        Object.assign(ctx.chatMetadata.variables, patch);
        if (typeof ctx.saveMetadata === 'function') ctx.saveMetadata();
        else if (host.SillyTavern && typeof host.SillyTavern.saveMetadata === 'function') host.SillyTavern.saveMetadata();
        return true;
      }
    } catch (e) { /* Bỏ qua */ }
    return false;
  }

  /* ------------------------------------------- Biến tin nhắn (Lưu trữ chính thức của MVU) */
  /** MVU gắn stat_data lên từng tin nhắn (m.variables có thể là mảng), không phải metadata cuộc trò chuyện. */
  function statFromBag(bag) {
    const list = Array.isArray(bag) ? bag : [bag];
    for (const c of list) {
      if (!c || typeof c !== 'object') continue;
      try {
        if (c.stat_data && typeof c.stat_data === 'object') return c.stat_data;
        if (c.protagonist && typeof c.protagonist === 'object') return c;
      } catch (e) { /* Bỏ qua */ }
    }
    return null;
  }

  function statFromMessage(m) {
    if (!m || typeof m !== 'object') return null;
    const bags = [];
    try { if (m.variables != null) bags.push(m.variables); } catch (e) { /* Bỏ qua */ }
    try { if (m.extra && m.extra.variables != null) bags.push(m.extra.variables); } catch (e) { /* Bỏ qua */ }
    for (const bag of bags) {
      // Mang bien xuat ra dong bo chi so voi swipes; ban luu cu khong co swipe_id van doc binh thuong
      const active = Array.isArray(bag) && Number.isInteger(m.swipe_id) && m.swipe_id >= 0;
      const st = statFromBag(active ? bag[m.swipe_id] : bag);
      if (st) return st;
    }
    return null;
  }

  function thMessageState() {
    const th = TH();
    if (!th || typeof th.getVariables !== 'function') return null;
    try { return statFromBag(th.getVariables({ type: 'message' })); } catch (e) { return null; }
  }

  /** Duyệt ngược từ tin nhắn cuối có trạng thái để lấy bản mới nhất */
  function messageState() {
    const msgs = getMessages();
    for (let i = msgs.length - 1; i >= 0; i -= 1) {
      const st = statFromMessage(msgs[i]);
      if (st) return { state: st, idx: i, via: 'message' };
    }
    return null;
  }

  function hasAssets(stat) {
    const a = stat && stat.protagonist && stat.protagonist.assets;
    return !!(a && typeof a === 'object' && Object.keys(a).length);
  }

  /* -------------------------------------------------------------- Tùy chọn */
  const PREF_KEY = 'fief-ledger-prefs-v4';

  function loadPrefs() {
    const read = (k) => { try { const r = host.localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } };
    const p = read(PREF_KEY) || read('fief-ledger-prefs-v3') || read('fief-ledger-prefs-v2') || read('fief-ledger-prefs-v1') || {};
    return {
      accent: normHex(p.accent) || '#d4af5a',
      text: normHex(p.text),
      auto: p.auto !== false,
      pos: p.pos && typeof p.pos === 'object' ? p.pos : null,
      fs: (() => { const n = Number(p.fs); return Number.isFinite(n) ? Math.max(85, Math.min(135, n)) : 100; })(),
      font: ['serif', 'hei', 'sans', 'sys'].indexOf(p.font) >= 0 ? p.font : 'serif',
      contrast: !!p.contrast,
      mode: p.mode === 'light' ? 'light' : 'dark',
      myNames: typeof p.myNames === 'string' ? p.myNames : '',
    };
  }

  function savePrefs(p) { try { host.localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch (e) { /* Bỏ qua */ } }

  /* -------------------------------------------------------------- Hiệu chỉnh hiển thị */
  /**
   * Sửa tay khi đọc nhầm. Chỉ ghi đè hiển thị, không đụng Lorebook hay biến chat.
   * Khóa chỉ mục là "Tên lãnh địa::Tên gốc mục" — đổi tên vẫn nhận ra đúng mục đó.
   * Cô lập theo từng cuộc trò chuyện.
   */
  const FIX_KEY = 'fief-ledger-fixes-v1';
  let fixes = {};
  let devOpen = false;

  function loadFixes() {
    try {
      const r = host.localStorage.getItem(FIX_KEY + ':' + currentChatId());
      const o = r ? JSON.parse(r) : null;
      return o && typeof o === 'object' ? o : {};
    } catch (e) { return {}; }
  }

  function saveFixes(o) {
    try { host.localStorage.setItem(FIX_KEY + ':' + currentChatId(), JSON.stringify(o || {})); }
    catch (e) { /* Bỏ qua */ }
  }

  /** Áp dụng hiệu chỉnh lên kết quả phân tích. Trường để trống nghĩa là giữ nguyên. */
  function applyFixes(d) {
    if (!d || !d.domains) return;
    if (!fixes || !Object.keys(fixes).length) fixes = loadFixes();
    if (!Object.keys(fixes).length) return;

    for (const dm of d.domains) {
      for (const it of dm.items || []) {
        const k = dm.name + '::' + (it.rawName || it.name);
        const f = fixes[k];
        if (!f) continue;
        if (!it.rawName) it.rawName = it.name;
        if (f.name) it.name = f.name;
        if (f.quantity != null && f.quantity !== '') it.quantity = f.quantity;
        if (f.category) it.category = f.category;
        if (f.status) it.status = f.status;
        it.fixed = true;
      }
    }
  }

  /* -------------------------------------------------------- Thuộc tính (Cấp độ / Ngũ duy) */
  /* Cấp độ -> Giai vị / Hệ số nhân theo chuẩn V4.3.4 (MVU Zod 1.2.5) */
  const LEVEL_TIERS = [
    { max: 4, name: 'Đệ Nhất Giai/Bình Thường', hp: 1, mp: 1 },
    { max: 8, name: 'Đệ Nhị Giai/Trung Kiên', hp: 2, mp: 2.5 },
    { max: 12, name: 'Đệ Tam Giai/Tinh Anh', hp: 4, mp: 6 },
    { max: 16, name: 'Đệ Tứ Giai/Sử Thi', hp: 10, mp: 15 },
    { max: 20, name: 'Đệ Ngũ Giai/Truyền Thuyết', hp: 20, mp: 35 },
    { max: 24, name: 'Đệ Lục Giai/Thần Thoại', hp: 40, mp: 80 },
    { max: 25, name: 'Đệ Thất Giai/Đăng Thần', hp: 100, mp: 160 },
  ];
  const FIVE_ATTR = [
    { key: 'strength', label: 'Sức mạnh' },
    { key: 'agility', label: 'Nhanh nhẹn' },
    { key: 'constitution', label: 'Thể chất' },
    { key: 'intelligence', label: 'Trí tuệ' },
    { key: 'spirit', label: 'Tinh thần' },
  ];

  function clampLevel(v) {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.max(1, Math.min(25, n)) : 1;
  }

  function tierOfLevel(lv) {
    const n = clampLevel(lv);
    for (const t of LEVEL_TIERS) if (n <= t.max) return t;
    return LEVEL_TIERS[LEVEL_TIERS.length - 1];
  }

  /**
   * Tính lại giới hạn theo công thức gốc:
   *   HP = Thể chất * 100 * hệ số HP + tổng ngũ duy
   *   MP = (Trí tuệ + Tinh thần) * 50 * hệ số MP
   *   SP = (Sức mạnh + Nhanh nhẹn) * 50 * hệ số MP
   */
  function capsOf(attr, lv) {
    const a = attr || {};
    const t = tierOfLevel(lv);
    const v = (k) => Number(a[k]) || 0;
    const sum = FIVE_ATTR.reduce((s, item) => s + v(item.key), 0);
    return {
      hp: Math.round(v('constitution') * 100 * t.hp + sum),
      mp: Math.round((v('intelligence') + v('spirit')) * 50 * t.mp),
      sp: Math.round((v('strength') + v('agility')) * 50 * t.mp),
    };
  }

  /**
   * Bảng kinh nghiệm chuẩn:
   *   EXP_NEED[cấp] = EXP cần để lên cấp kế tiếp
   *   EXP_NEED[cấp-1] = Tổng EXP tích lũy tối thiểu ở cấp hiện tại
   * Cấp 25 là MAX.
   */
  const EXP_NEED = {
    1: 120, 2: 360, 3: 720, 4: 1200, 5: 2400, 6: 3840, 7: 5520, 8: 7440,
    9: 11940, 10: 16940, 11: 22440, 12: 28440, 13: 38840, 14: 50040,
    15: 62040, 16: 74840, 17: 100340, 18: 127340, 19: 155840, 20: 185840,
    21: 236240, 22: 289040, 23: 344240, 24: 401840,
  };

  /** EXP cần để lên cấp tiếp theo; cấp 25 trả về 'MAX' */
  function expNeedOf(lv) {
    const n = clampLevel(lv);
    if (n >= 25) return 'MAX';
    return EXP_NEED[n] != null ? EXP_NEED[n] : 0;
  }

  /** Tổng EXP tích lũy để đạt cấp hiện tại */
  function expTotalOf(lv) {
    const n = clampLevel(lv);
    if (n <= 1) return 0;
    const v = EXP_NEED[n - 1];
    return v != null ? v : 0;
  }

  /** Đọc cấp độ / ngũ duy / giới hạn hiện tại từ tin nhắn cuối có stat_data */
  function heroStat() {
    const ms = messageState();
    if (!ms) return null;
    const hero = ms.state && ms.state.protagonist;
    if (!hero || typeof hero !== 'object') return null;
    const attr = {};
    const rawAttr = hero.attributes || {};
    for (const item of FIVE_ATTR) attr[item.key] = Number(rawAttr[item.key]) || 0;
    return {
      idx: ms.idx,
      level: clampLevel(hero.level),
      tier: hero.life_tier || '',
      attr,
      point: Number(hero.attribute_points) || 0,
      exp: Number(hero.accumulated_exp) || 0,
      need: hero.required_exp === 'MAX' ? 'MAX' : (Number(hero.required_exp) || 0),
      caps: {
        hp: Number(((hero.health || {}).limit || {})._base) || 0,
        mp: Number(((hero.mana || {}).limit || {})._base) || 0,
        sp: Number(((hero.stamina || {}).limit || {})._base) || 0,
      },
      ladder: ladderOf(hero.ascension_path),
    };
  }

  /** Tách Đăng Thần Trường Giai thành các nhóm dễ chỉnh sửa */
  function ladderOf(raw) {
    const d = (raw && typeof raw === 'object') ? raw : {};
    const realm = (d.divine_realm && typeof d.divine_realm === 'object') ? d.divine_realm : {};
    return {
      on: !!d.is_enabled,
      elements: d.elements || {},
      powers: d.authority || {},
      laws: d.law || {},
      seat: String(d.divine_status || ''),
      realmName: String(realm.name || ''),
      realmDesc: String(realm.description || ''),
    };
  }

  function cellEffectText(cell) {
    if (cell == null) return '';
    if (typeof cell === 'string') return cell;
    if (typeof cell !== 'object') return String(cell);
    if (cell.effect != null) return String(cell.effect);
    if (cell.description != null) return String(cell.description);
    for (const k of Object.keys(cell)) {
      if (cell[k] != null && typeof cell[k] !== 'object') return String(cell[k]);
    }
    return '';
  }

  /** Mỗi mục gồm 2 ô: Tên + Hiệu quả. Yếu tố 3 nhóm, Quyền năng 1 nhóm, Pháp tắc 2 nhóm */
  function ladderRowsHtml(kind, count, obj) {
    const names = Object.keys(obj || {});
    let out = '';
    for (let i = 0; i < count; i += 1) {
      const name = names[i] || '';
      const cell = name ? (obj[name] || {}) : {};
      const eff = cellEffectText(cell);
      out += '<div class="fl-lad-row">'
        + `<input id="fl-dev-${kind}-n${i}" type="text" value="${esc(name)}" placeholder="Tên">`
        + `<textarea id="fl-dev-${kind}-e${i}" rows="1" placeholder="Hiệu quả">${esc(eff)}</textarea>`
        + '</div>';
    }
    return out;
  }

  /** Đọc lại các nhóm trên giao diện thành { Ten: { effect } } */
  function readLadderRows(box, kind, count) {
    const out = {};
    if (!box) return out;
    for (let i = 0; i < count; i += 1) {
      const n = box.querySelector('#fl-dev-' + kind + '-n' + i);
      const e = box.querySelector('#fl-dev-' + kind + '-e' + i);
      const name = n ? String(n.value || '').trim() : '';
      if (!name) continue;
      const eff = e ? String(e.value || '').trim() : '';
      out[name] = eff ? { effect: eff } : {};
    }
    return out;
  }

  /** Chỉ giữ n khóa đầu tiên */
  function takeObj(obj, n) {
    const out = {};
    for (const k of Object.keys(obj || {})) {
      out[k] = obj[k];
      if (Object.keys(out).length >= n) break;
    }
    return out;
  }

  /**
   * Đăng Thần Trường Giai theo bậc: Yếu tố -> Quyền năng -> Pháp tắc.
   * Quy tắc tự động: có Pháp tắc thì xóa Yếu tố và Quyền năng, có Quyền năng thì xóa Yếu tố.
   */
  function ladderPatch(el, pw, lw, seat, realmName, realmDesc) {
    const n = realmName ? 99 : (seat ? 2 : 1);
    const laws = takeObj(lw, n);
    const hasLaw = Object.keys(laws).length > 0;
    const powers = hasLaw ? {} : takeObj(pw, 1);
    const hasPower = Object.keys(powers).length > 0;
    const elements = (hasLaw || hasPower) ? {} : takeObj(el, 3);
    const hasEl = Object.keys(elements).length > 0;
    const s = String(seat || '').trim();
    const rn = String(realmName || '').trim();
    return {
      is_enabled: !!(hasEl || hasPower || hasLaw || s || rn),
      elements,
      authority: powers,
      law: laws,
      divine_status: s,
      divine_realm: { name: rn, description: String(realmDesc || '').trim() },
    };
  }

  /** Ghi bản vá vào stat_data của tin nhắn tương ứng */
  function writeHeroStat(idx, patch) {
    const msgs = getMessages();
    const m = msgs[idx];
    if (!m || !patch || typeof patch !== 'object') return false;

    try {
      let bag = null;
      if (Array.isArray(m.variables)) {
        bag = m.variables.find((x) => x && typeof x === 'object' && x.stat_data) || null;
        if (!bag) { bag = { stat_data: {} }; m.variables.push(bag); }
      } else if (m.variables && typeof m.variables === 'object') {
        if (!m.variables.stat_data || typeof m.variables.stat_data !== 'object') {
          m.variables.stat_data = {};
        }
        bag = m.variables;
      } else {
        m.variables = { stat_data: {} };
        bag = m.variables;
      }
      if (!bag.stat_data || typeof bag.stat_data !== 'object') bag.stat_data = {};

      const hero = (bag.stat_data.protagonist && typeof bag.stat_data.protagonist === 'object')
        ? bag.stat_data.protagonist : {};
      const next = patch.protagonist || {};

      for (const k of Object.keys(next)) {
        const v = next[k];

        if (k === 'ascension_path') {
          const lad = (hero.ascension_path && typeof hero.ascension_path === 'object') ? hero.ascension_path : {};
          for (const lk of Object.keys(v || {})) {
            if (lk === 'elements' || lk === 'authority' || lk === 'law') {
              lad[lk] = (v[lk] && typeof v[lk] === 'object') ? { ...v[lk] } : {};
            } else if (lk === 'divine_realm') {
              const old = (lad.divine_realm && typeof lad.divine_realm === 'object') ? lad.divine_realm : {};
              lad.divine_realm = { ...old, ...(v[lk] || {}) };
            } else {
              lad[lk] = v[lk];
            }
          }
          hero.ascension_path = lad;
        } else if (k === 'attributes') {
          const old = (hero.attributes && typeof hero.attributes === 'object') ? hero.attributes : {};
          hero.attributes = { ...old, ...(v || {}) };
        } else if (k === 'health' || k === 'mana' || k === 'stamina') {
          const cur = (hero[k] && typeof hero[k] === 'object') ? hero[k] : {};
          const oldCap = (cur.limit && typeof cur.limit === 'object') ? cur.limit : {};
          cur.limit = { ...oldCap, ...((v && v.limit) || {}) };
          hero[k] = cur;
        } else {
          hero[k] = v;
        }
      }

      bag.stat_data.protagonist = hero;

      const S = host.SillyTavern || window.SillyTavern;
      if (S && typeof S.saveChat === 'function') S.saveChat();
      return true;
    } catch (e) { return false; }
  }

  /* ------------------------------------------------ Tinh gọn biến công trình */
  const SLIM_KEY = 'fief-ledger-slims-v1';
  let slims = {};

  function loadSlims() {
    try {
      const raw = host.localStorage.getItem(SLIM_KEY);
      const all = raw ? JSON.parse(raw) : {};
      slims = (all && all[currentChatId()]) || {};
    } catch (e) { slims = {}; }
  }

  function saveSlims() {
    try {
      const raw = host.localStorage.getItem(SLIM_KEY);
      const all = raw ? (JSON.parse(raw) || {}) : {};
      all[currentChatId()] = slims;
      host.localStorage.setItem(SLIM_KEY, JSON.stringify(all));
    } catch (e) { /* Bỏ qua */ }
  }

  /** Chuẩn hóa sản lượng: "Mỗi tháng 20 món" -> "20 món/tháng" */
  function normQty(s) {
    const t = String(s || '').trim();
    if (!t) return '';
    const m = t.match(/(?:mỗi|hàng)\s*(tháng|ngày|tuần|năm)\s*([\d.,]+\s*[^\s\d].*)/i);
    if (m) {
      return m[2].trim() + '/' + m[1].toLowerCase();
    }
    return t;
  }

  /** Nén một công trình thành effects { Sản phẩm, Sản lượng, Gia tăng } */
  function slimEffects(item) {
    const lines = effectLinesOf(item);
    const pickKey = (re) => {
      for (const l of lines) if (re.test(String(l.k || '').trim())) return String(l.v || '').trim();
      return '';
    };
    const desc = String((item && item.description) || '');
    const fromDesc = (re) => {
      const m = desc.match(re);
      return m ? String(m[1] || '').trim() : '';
    };

    const real = (v) => (v && !/luân chuyển thương mại|gộp vào.*thương mại|^gộp|^Δ$|^mặc định$/i.test(String(v).trim()) ? v : '');

    const product = real(pickKey(/^(sản vật|sản phẩm|đầu ra|sản xuất|dịch vụ|nội dung sản xuất)$/i))
      || real(fromDesc(/(?:sản vật|sản phẩm|đầu ra|nội dung sản xuất)[:：]\s*([^\n.;；]+)/i))
      || real(fromDesc(/sản xuất\s+([^\n.;；,，]{1,28})/i));

    const output = normQty(
      pickKey(/^(sản lượng|công suất|sản lượng tháng|sản lượng ngày|sản lượng năm)$/i)
      || fromDesc(/(?:sản lượng|công suất)[:：]\s*([^\n.;；]+)/i)
      || fromDesc(/(?:mỗi|hàng)\s*(?:tháng|ngày|tuần|năm)\s*(?:sản xuất|khai thác|thu hoạch|cung cấp)?\s*([\d.,]+\s*[^\s,.;；]{1,14})/i)
      || fromDesc(/([\d.,]+\s*(?:món|cái|bộ|tấn|phần|bình|tấm|con|cỗ|chiếc|viên|bao|thùng|hòm|khối|cân|tạ|xe|cây)\s*(?:[/／]\s*(?:tháng|ngày|tuần|năm))?)/i),
    );

    const blacklist = /^(sản vật|sản phẩm|đầu ra|sản xuất|dịch vụ|nội dung sản xuất|sản lượng|công suất|sản lượng tháng|sản lượng ngày|sản lượng năm|gia tăng|tăng ích|hiệu ứng|hiệu quả|chức năng)$/i;
    const bonus = pickKey(/^(gia tăng|tăng ích|hiệu ứng|hiệu quả|chức năng)$/i)
      || lines.filter((l) => l.k && !blacklist.test(String(l.k).trim()))
        .map((l) => l.k + ': ' + l.v).filter(Boolean).join('; ')
      || fromDesc(/(?:gia tăng|tăng ích|hiệu ứng)[:：]\s*([^\n.;；]+)/i);

    const out = {};
    if (product) out['Sản phẩm'] = product;
    if (output) out['Sản lượng'] = output;
    if (bonus) out['Gia tăng'] = bonus;
    return out;
  }

  /** Kiểm tra công trình còn có thể tinh gọn hay không */
  function slimmableOf(asset) {
    const out = [];
    for (const { key, item } of normalizeInner(asset && asset.internal_assets)) {
      if (isDomainAsset(item)) continue;
      const hasDesc = !!String(item.description || '').trim();
      const hasSpace = !!String(item.total_occupied_space || '').trim();
      if (!hasDesc && !hasSpace) continue;
      out.push({ key, item, hasDesc, hasSpace });
    }
    return out;
  }

  /** Thống kê số công trình có thể tinh gọn trong toàn bộ bản lưu */
  function slimStats(stat) {
    const assets = (stat && stat.protagonist && stat.protagonist.assets) || {};
    let n = 0;
    let domain = 0;
    for (const name of Object.keys(assets)) {
      const a = assets[name];
      if (!a || typeof a !== 'object') continue;
      if (!isDomainAsset(a)) continue;
      domain += 1;
      n += slimmableOf(a).length;
    }
    return { n, domain };
  }

  /**
   * Thực hiện tinh gọn: nén effects thành 3 khóa, xóa description / total_occupied_space.
   * Bản gốc được lưu cục bộ theo khóa `chatId::domain::item` để xem lại.
   */
  function slimAssets(idx) {
    const msgs = getMessages();
    const m = msgs[idx];
    if (!m) return { done: 0, saved: 0 };

    let bag = null;
    if (Array.isArray(m.variables)) {
      bag = m.variables.find((x) => x && typeof x === 'object' && x.stat_data) || null;
    } else if (m.variables && typeof m.variables === 'object' && m.variables.stat_data) {
      bag = m.variables;
    }
    if (!bag || !bag.stat_data || !bag.stat_data.protagonist) return { done: 0, saved: 0 };

    const assets = bag.stat_data.protagonist.assets;
    if (!assets || typeof assets !== 'object') return { done: 0, saved: 0 };

    const chat = currentChatId();
    loadSlims();
    let done = 0;
    let saved = 0;

    for (const name of Object.keys(assets)) {
      const a = assets[name];
      if (!a || typeof a !== 'object') continue;
      if (!isDomainAsset(a)) continue;

      const inner = a.internal_assets;
      if (!inner || typeof inner !== 'object') continue;

      for (const { key, item } of normalizeInner(inner)) {
        if (isDomainAsset(item)) continue;
        const desc = String(item.description || '').trim();
        const space = String(item.total_occupied_space || '').trim();
        if (!desc && !space) continue;

        const storeKey = chat + '::' + name + '::' + key;
        if (desc || space) {
          slims[storeKey] = { description: desc, total_occupied_space: space, at: Date.now() };
          saved += 1;
        }

        item.effects = slimEffects(item);
        delete item.description;
        delete item.total_occupied_space;
        done += 1;
      }
    }

    if (done) {
      saveSlims();
      const S = host.SillyTavern || window.SillyTavern;
      if (S && typeof S.saveChat === 'function') S.saveChat();
    }
    return { done, saved };
  }

  /** Cảnh báo tự vẽ trước khi mở trình chỉnh sửa thuộc tính (tránh confirm gốc bị chặn trong iframe) */
  function renderDevWarn(box, onOk) {
    if (!box) return;
    box.innerHTML = `
      <div class="fl-dev-warn">
        <p>Công cụ chỉnh sửa thuộc tính trực tiếp vào biến MVU. Hãy cân nhắc trước khi dùng và tự chịu trách nhiệm nếu sai lệch cân bằng.</p>
        <div class="fl-dr-act">
          <button class="fl-btn" type="button" id="fl-dev-agree">Đã hiểu</button>
          <button class="fl-btn ghost" type="button" id="fl-dev-cancel">Thôi</button>
        </div>
      </div>`;
    const agree = box.querySelector('#fl-dev-agree');
    const cancel = box.querySelector('#fl-dev-cancel');
    if (agree) agree.addEventListener('click', () => onOk && onOk());
    if (cancel) cancel.addEventListener('click', () => { box.innerHTML = ''; });
  }

  /** Khu vực "Giới Thiệu -> Gỡ Lỗi": cấp độ + ngũ duy + Đăng Thần Trường Giai + tinh gọn biến */
  function renderDev(box) {
    if (!box) return;
    if (!devOpen) { box.innerHTML = ''; return; }

    const h = heroStat();
    if (!h) {
      box.innerHTML = '<div class="fl-hint">Không đọc được trạng thái nhân vật (biến tin nhắn chưa có stat_data).'
        + ' Hãy để AI trả lời ít nhất một lượt có biến rồi quay lại.</div>';
      return;
    }

    const t = tierOfLevel(h.level);
    const cap = capsOf(h.attr, h.level);
    const L = h.ladder || {};
    const sm = slimStats((messageState() || {}).state);
    box.innerHTML = `
      <div class="fl-fix">
        <label class="fl-fix-r"><k>Cấp độ</k>
          <input id="fl-dev-lv" type="number" min="1" max="25" value="${h.level}"></label>
        ${FIVE_ATTR.map((item) => `<label class="fl-fix-r"><k>${item.label}</k>`
          + `<input id="fl-dev-a-${item.key}" type="number" min="0" value="${h.attr[item.key]}"></label>`).join('')}
        <label class="fl-fix-r"><k>Điểm TT</k>
          <input id="fl-dev-pt" type="number" min="0" value="${h.point}"></label>
        <label class="fl-fix-r"><k>EXP tích lũy</k>
          <input id="fl-dev-exp" type="number" min="0" value="${h.exp}"></label>
        <label class="fl-fix-r"><k>EXP cần</k>
          <input id="fl-dev-need" type="text" value="${esc(h.need)}"></label>
      </div>
      <div class="fl-hint">Đăng Thần Trường Giai · Cấp 12 cần Yếu tố, cấp 16 cần Quyền năng, cấp 20 cần Pháp tắc, cấp 24 cần Pháp tắc + Thần vị</div>
      <div class="fl-fix">
        <div class="fl-fix-r"><k>Yếu tố</k>
          <div class="fl-lad-col">${ladderRowsHtml('el', 3, L.elements)}</div></div>
        <div class="fl-fix-r"><k>Quyền năng</k>
          <div class="fl-lad-col">${ladderRowsHtml('pw', 1, L.powers)}</div></div>
        <div class="fl-fix-r"><k>Pháp tắc</k>
          <div class="fl-lad-col">${ladderRowsHtml('lw', 2, L.laws)}</div></div>
        <label class="fl-fix-r"><k>Thần vị</k>
          <input id="fl-dev-seat" type="text" value="${esc(L.seat)}" placeholder="VD: Chiến Tranh Chi Thần"></label>
        <label class="fl-fix-r"><k>Thần quốc</k>
          <input id="fl-dev-realm" type="text" value="${esc(L.realmName)}" placeholder="Tên Thần Quốc (để trống nếu chưa khai mở)"></label>
        <label class="fl-fix-r"><k>Mô tả</k>
          <input id="fl-dev-realmd" type="text" value="${esc(L.realmDesc)}" placeholder="Mô tả Thần Quốc"></label>
      </div>
      <div class="fl-hint">Hiện tại: ${esc(h.tier || 'Chưa ghi')} · Giới hạn HP ${h.caps.hp} / MP ${h.caps.mp} / SP ${h.caps.sp}</div>
      <div class="fl-hint">Tính lại theo công thức: ${esc(t.name)} · HP ${cap.hp} / MP ${cap.mp} / SP ${cap.sp}</div>
      <div class="fl-dr-act">
        <button class="fl-btn" type="button" id="fl-dev-save">Ghi vào biến</button>
        <button class="fl-btn ghost" type="button" id="fl-dev-expfill">Điền EXP theo cấp</button>
      </div>
      <div class="fl-hint" style="margin-top:16px">Tinh gọn biến công trình · Chỉ giữ quality / tags / quantity / effects, chuyển description & total_occupied_space sang bộ nhớ cục bộ</div>
      <div class="fl-hint">${sm.n
        ? `Hiện có ${sm.n} công trình có thể tinh gọn (${sm.domain} lãnh địa) · Bản gốc lưu cục bộ, mở chi tiết vẫn xem được`
        : 'Không còn công trình nào cần tinh gọn'}</div>
      ${sm.n ? '<div class="fl-dr-act"><button class="fl-btn" type="button" id="fl-dev-slim">Tinh gọn</button></div>' : ''}`;

    const btn = box.querySelector('#fl-dev-save');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const cur = heroStat();
      if (!cur) { toast('Không đọc được trạng thái nhân vật'); return; }

      const val = (id) => {
        const el = box.querySelector(id);
        return el ? Number(el.value) || 0 : 0;
      };

      const lv = clampLevel(val('#fl-dev-lv'));
      const attr = {};
      for (const item of FIVE_ATTR) attr[item.key] = Math.max(0, Math.round(val('#fl-dev-a-' + item.key)));
      const point = Math.max(0, Math.round(val('#fl-dev-pt')));

      const tt = tierOfLevel(lv);
      const c = capsOf(attr, lv);

      const exp = Math.max(0, Math.round(val('#fl-dev-exp')));
      const needEl = box.querySelector('#fl-dev-need');
      const needRaw = needEl ? String(needEl.value).trim() : '';
      const need = /^max$/i.test(needRaw) || lv >= 25
        ? 'MAX'
        : Math.max(0, Math.round(Number(needRaw) || 0));

      const txt = (id) => {
        const el = box.querySelector(id);
        return el ? el.value : '';
      };
      const ladder = ladderPatch(
        readLadderRows(box, 'el', 3),
        readLadderRows(box, 'pw', 1),
        readLadderRows(box, 'lw', 2),
        txt('#fl-dev-seat'), txt('#fl-dev-realm'), txt('#fl-dev-realmd'),
      );

      const ok = writeHeroStat(cur.idx, {
        protagonist: {
          level: lv,
          life_tier: tt.name,
          attribute_points: point,
          accumulated_exp: exp,
          required_exp: need,
          ascension_path: ladder,
          attributes: attr,
          health: { limit: { _base: c.hp } },
          mana: { limit: { _base: c.mp } },
          stamina: { limit: { _base: c.sp } },
        },
      });

      toast(ok ? 'Đã ghi · ' + tt.name : 'Ghi thất bại');
      if (ok) { rescan(true, 'Thuộc tính'); renderDev(box); }
    });

    const fill = box.querySelector('#fl-dev-expfill');
    if (fill) fill.addEventListener('click', () => {
      const lv = clampLevel(box.querySelector('#fl-dev-lv').value);
      const e1 = box.querySelector('#fl-dev-exp');
      const e2 = box.querySelector('#fl-dev-need');
      if (e1) e1.value = expTotalOf(lv);
      if (e2) e2.value = expNeedOf(lv);
    });

    const slimBtn = box.querySelector('#fl-dev-slim');
    if (slimBtn) slimBtn.addEventListener('click', () => {
      const ms = messageState();
      if (!ms) { toast('Không đọc được trạng thái'); return; }
      const r = slimAssets(ms.idx);
      if (!r.done) { toast('Không có công trình cần tinh gọn'); return; }
      toast(`Đã tinh gọn ${r.done} công trình, bản gốc đã lưu cục bộ`);
      rescan(true, 'Tinh gọn');
      renderDev(box);
    });
  }

  /* -------------------------------------------------------------- Giao diện chủ đề */
  const THEMES = [
    { id: 'amber', name: 'Hổ Phách', accent: '#d4af5a' },
    { id: 'jade', name: 'Thanh Ngọc', accent: '#6ec2a0' },
    { id: 'cinnabar', name: 'Chu Sa', accent: '#cf6a55' },
    { id: 'indigo', name: 'Chàm Lam', accent: '#7d9bd6' },
    { id: 'violet', name: 'Tử Đàn', accent: '#b184c9' },
    { id: 'moss', name: 'Xanh Rêu', accent: '#9cb56a' },
    { id: 'ink', name: 'Mặc Thanh', accent: '#63a8b8' },
    { id: 'silver', name: 'Sương Bạc', accent: '#c3ccd8' },
  ];

  const DEFAULT_ACCENT = THEMES[0].accent;

  const INKS = [
    { id: 'auto', name: 'Theo Chủ Đề', hex: null },
    { id: 'warm', name: 'Trắng Ấm', hex: '#ece2cc' },
    { id: 'paper', name: 'Trắng Giấy', hex: '#f4efe2' },
    { id: 'cool', name: 'Trắng Lạnh', hex: '#e3e9f1' },
    { id: 'ash', name: 'Xám Sương', hex: '#c9cdd2' },
    { id: 'moon', name: 'Trắng Trăng', hex: '#e8e6f2' },
    { id: 'sand', name: 'Vàng Cát', hex: '#e6d9b8' },
  ];

  function hexToRgb(hex) {
    let h = String(hex == null ? '' : hex).trim().replace(/^#/, '');
    if (/^[0-9a-f]{3}$/i.test(h)) h = h.split('').map((c) => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function rgbToHex(r, g, b) {
    const p = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return '#' + p(r) + p(g) + p(b);
  }

  function normHex(v) {
    const s = String(v == null ? '' : v).trim();
    if (!/^#?[0-9a-f]{6}$/i.test(s) && !/^#[0-9a-f]{3}$/i.test(s)) return null;
    const r = hexToRgb(s);
    return r ? rgbToHex(r[0], r[1], r[2]) : null;
  }

  function mixHex(col, to, t) {
    const a = hexToRgb(col), b = hexToRgb(to);
    if (!a || !b) return col;
    return rgbToHex(
      a[0] * (1 - t) + b[0] * t,
      a[1] * (1 - t) + b[1] * t,
      a[2] * (1 - t) + b[2] * t,
    );
  }

  function paletteOf(accentHex, light) {
    const accent = normHex(accentHex) || DEFAULT_ACCENT;
    const rgb = hexToRgb(accent).join(',');

    if (light) {
      return {
        accent,
        rgb,
        bg: mixHex(accent, '#fdfbf6', 0.94),
        bg2: mixHex(accent, '#f6f1e6', 0.90),
        surface: mixHex(accent, '#ffffff', 0.90),
        surface2: mixHex(accent, '#f3ede1', 0.86),
        text: mixHex('#2c2519', accent, 0.10),
        bright: mixHex('#14100a', accent, 0.08),
        star1: mixHex(accent, '#ffffff', 0.42),
        star2: accent,
        star3: mixHex(accent, '#000000', 0.34),
        star4: mixHex(accent, '#000000', 0.55),
        crest1: mixHex(accent, '#ffffff', 0.34),
        crest2: accent,
        crest3: mixHex(accent, '#000000', 0.30),
      };
    }

    return {
      accent,
      rgb,
      bg: mixHex(accent, '#0a0806', 0.80),
      bg2: mixHex(accent, '#0d0b08', 0.76),
      surface: mixHex(accent, '#120f0b', 0.70),
      surface2: mixHex(accent, '#181410', 0.65),
      text: mixHex('#ece2cc', accent, 0.13),
      bright: mixHex('#f8f1dd', accent, 0.09),
      star1: mixHex(accent, '#000000', 0.6),
      star2: mixHex(accent, '#000000', 0.78),
      star3: mixHex(accent, '#000000', 0.905),
      star4: mixHex(accent, '#000000', 0.945),
      crest1: mixHex(accent, '#ffffff', 0.28),
      crest2: mixHex(accent, '#000000', 0.06),
      crest3: mixHex(accent, '#000000', 0.34),
    };
  }

  function applyLook() {
    if (!root) return;
    const fs = Math.max(85, Math.min(135, Number(prefs && prefs.fs) || 100));
    try { root.style.setProperty('--fl-fs', String(fs / 100)); } catch (e) { /* Bỏ qua */ }
    root.classList.toggle('fl-contrast', !!(prefs && prefs.contrast));
    const font = (prefs && prefs.font) || 'serif';
    ['serif', 'hei', 'sans', 'sys'].forEach((k) => {
      root.classList.toggle('fl-font-' + k, font === k);
    });
    root.classList.toggle('fl-light', !!(prefs && prefs.mode === 'light'));
  }

  function applyAccent(accentHex) {
    const light = !!(prefs && prefs.mode === 'light');
    const p = paletteOf(accentHex, light);
    const ink = prefs ? normHex(prefs.text) : null;
    const text = ink || p.text;
    const bright = ink ? mixHex(ink, light ? '#000000' : '#ffffff', light ? 0.34 : 0.32) : p.bright;
    p.text = text;
    p.bright = bright;
    if (!root) return p;
    const set = (k, v) => { try { root.style.setProperty(k, v); } catch (e) { /* Bỏ qua */ } };
    set('--fl-accent', p.accent);
    set('--fl-accent-rgb', p.rgb);
    set('--fl-bg', p.bg);
    set('--fl-bg2', p.bg2);
    set('--fl-surface', p.surface);
    set('--fl-surface2', p.surface2);
    const contrast = !!(prefs && prefs.contrast);
    set('--fl-line', 'rgba(' + p.rgb + ','
      + (light ? (contrast ? 0.34 : 0.26) : (contrast ? 0.20 : 0.13)) + ')');
    set('--fl-line2', 'rgba(' + p.rgb + ','
      + (light ? (contrast ? 0.56 : 0.46) : (contrast ? 0.38 : 0.26)) + ')');
    set('--fl-text', text);
    set('--fl-text-rgb', hexToRgb(text).join(','));
    set('--fl-bright', bright);
    set('--fl-star1', p.star1);
    set('--fl-star2', p.star2);
    set('--fl-star3', p.star3);
    set('--fl-star4', p.star4);
    set('--fl-crest1', p.crest1);
    set('--fl-crest2', p.crest2);
    set('--fl-crest3', p.crest3);
    if (screen) { try { screen.style.backgroundColor = p.bg; } catch (e) { /* Bỏ qua */ } }
    return p;
  }

  /* ============================================================ Tầng phân tích */

  function parseTags(str) {
    const out = {};
    const re = /\[([^:\]：]{1,32})[:：]([^\]]*)\]/g;
    let m;
    const s = String(str == null ? '' : str);
    while ((m = re.exec(s))) out[m[1].trim()] = m[2].trim();
    return out;
  }

  /** Thẻ có thể là chuỗi, mảng ["Loại:Dân sinh","Vị trí:Khu trung tâm"] hoặc object */
  function tagsText(v) {
    if (v == null) return '';
    if (Array.isArray(v)) return v.map((x) => {
      const s = String(x == null ? '' : x).trim();
      return s.startsWith('[') ? s : '[' + s + ']';
    }).join('');
    if (typeof v === 'object') return Object.keys(v).map((k) => '[' + k + ':' + v[k] + ']').join('');
    return String(v);
  }

  /** Hiệu ứng có thể là chuỗi, mảng hoặc object { "Phủ Lãnh Chúa": "..." } */
  function effectText(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    if (Array.isArray(v)) return v.map(effectText).filter(Boolean).join('\n');
    if (typeof v === 'object') {
      return Object.keys(v).map((k) => {
        const val = v[k];
        return k + ': ' + (typeof val === 'object' ? JSON.stringify(val) : String(val));
      }).join('\n');
    }
    return String(v);
  }

  /** Tách effects thành các dòng { k, v } để hiển thị trên thẻ và nhận diện sản lượng */
  function effectLinesOf(item) {
    const raw = item && item.effects;
    const out = [];
    const push = (text) => {
      const t = String(text == null ? '' : text).trim();
      if (!t) return;
      const i = t.indexOf(':');
      const j = t.indexOf('：');
      const p = i >= 0 && (j < 0 || i < j) ? i : j;
      if (p > 0) out.push({ k: t.slice(0, p).trim(), v: t.slice(p + 1).trim() });
      else out.push({ k: '', v: t });
    };
    if (raw == null) return out;
    if (typeof raw === 'string') String(raw).split(/\n|<br\s*\/?>/i).forEach(push);
    else if (Array.isArray(raw)) raw.forEach((x) => effectLinesOf({ effects: x }).forEach((l) => out.push(l)));
    else if (typeof raw === 'object') {
      for (const k of Object.keys(raw)) {
        const v = raw[k];
        push(k + ': ' + (v && typeof v === 'object' ? JSON.stringify(v) : v));
      }
    }
    return out;
  }

  /** Siêu dữ liệu lãnh địa: hỗ trợ đọc từ cả tags lẫn description */
  function parseDomainMeta(asset) {
    const tags = parseTags(tagsText(asset && asset.tags));
    const desc = String((asset && asset.description) || '');
    const hit = (re) => { const m = desc.match(re); return m ? String(m[1]).trim() : ''; };
    return {
      tierText: tags['Quy mô lãnh địa'] || tags['Quy mô'] || '',
      faction: tags['Thế lực trực thuộc'] || tags['Thế lực'] || '',
      owner: tags['Người sở hữu'] || '',
      protocol: tags['Loại hình thỏa thuận'] || '',
      govMode: tags['Chế độ quản trị'] || hit(/Chế độ quản trị[:：]\s*([^\n.;；,，]+)/i),
      landState: tags['Trạng thái'] || hit(/Trạng thái lãnh địa[:：]\s*([^\n.;；,，]+)/i),
      quality: String((asset && asset.quality) || tags['Phẩm chất'] || ''),
      location: String((asset && asset.location) || tags['Vị trí'] || ''),
      totalSpace: String((asset && (asset.total_space || asset.total_occupied_space)) || ''),
      settlement: String((asset && asset.settlement) || ''),
      desc,
    };
  }

  /* ------------------------------------------- Quyền sở hữu & Phân cấp lãnh địa */
  function isDomainAsset(asset) {
    if (!asset || typeof asset !== 'object') return false;
    const tags = parseTags(tagsText(asset.tags));
    const typeText = String(asset.type == null ? (tags['Loại'] || '') : asset.type).trim();
    if (/^Lãnh địa/i.test(typeText)) return true;
    return !!tags['Quy mô lãnh địa'];
  }

  /** Lãnh địa phụ thuộc nằm trong internal_assets của cấp trên */
  function nestedDomainsOf(asset) {
    return normalizeInner(asset && asset.internal_assets).filter(({ item }) => isDomainAsset(item));
  }

  /** Tài sản chứa (Quốc gia / Vị diện / Thần quốc) có chứa nhiều lãnh địa bên trong */
  function isContainerAsset(asset) {
    if (!asset || typeof asset !== 'object') return false;
    if (isDomainAsset(asset)) return false;
    return nestedDomainsOf(asset).length > 0;
  }

  /**
   * Danh sách tên gọi của nhân vật chính để đối chiếu `[Người sở hữu:]`.
   * Hỗ trợ `identity` là cả Array<string> (MVU Zod 1.2.5) lẫn string.
   */
  function myNames(stat) {
    const out = [];
    const manual = String((prefs && prefs.myNames) || '').trim();
    if (manual) out.push(...manual.split(/[,，、;；\s]+/).filter(Boolean));
    try {
      const ctx = getCtx();
      if (ctx && ctx.name1) out.push(String(ctx.name1).trim());
    } catch (e) { /* Bỏ qua */ }
    const me = stat && stat.protagonist;
    if (me && typeof me === 'object') {
      for (const k of ['name', 'title', 'identity']) {
        const v = me[k];
        if (Array.isArray(v)) {
          for (const x of v) if (typeof x === 'string' && x.trim()) out.push(x.trim());
        } else if (typeof v === 'string' && v.trim()) {
          out.push(v.trim());
        }
      }
    }
    return Array.from(new Set(out.filter(Boolean)));
  }

  /** mine = của mình / other = của người khác / unmarked = chưa ghi Người sở hữu */
  function ownershipOf(asset, names) {
    const owner = String(parseTags(tagsText(asset && asset.tags))['Người sở hữu'] || '').trim();
    if (!owner) return 'unmarked';
    if (!names || !names.length) return 'unmarked';
    const ownerLow = owner.toLowerCase();
    for (const n of names) if (n && ownerLow.indexOf(n.toLowerCase()) >= 0) return 'mine';
    return 'other';
  }

  /**
   * Chứng Chỉ Trị Quyền:
   *   [Chứng Chỉ Trị Quyền] (effects: "Tên lãnh địa - Bậc quy mô: Thế lực trực thuộc|Nguồn gốc trị quyền|Ngày tiếp nhận|Trạng thái hiện tại")
   * Quét trong protagonist.assets, internal_assets và protagonist.inventory.
   */
  function authorityMapOf(stat) {
    const map = new Map();
    const p = stat && stat.protagonist;
    if (!p || typeof p !== 'object') return map;

    const tierNames = TIERS.map((t) => t.name).sort((a, b) => b.length - a.length);
    const stripTierTail = (s) => {
      let out = String(s || '').trim();
      for (const tn of tierNames) {
        const re = new RegExp('(?:\\s*[-–—·]\\s*|\\s+)' + tn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'i');
        if (re.test(out)) {
          out = out.replace(re, '').trim();
          break;
        }
      }
      return out.replace(/\s*[-–—]\s*$/, '').trim();
    };

    const take = (text, fallbackName) => {
      const s = String(text || '');
      if (s.indexOf('|') < 0) return;
      const parts = s.split('|').map((x) => x.trim());
      if (parts.length < 2) return;
      const head = parts[0];
      const i1 = head.indexOf(':');
      const i2 = head.indexOf('：');
      const at = i1 >= 0 && (i2 < 0 || i1 < i2) ? i1 : i2;
      const raw = (at >= 0 ? head.slice(0, at) : head).trim();
      const name = stripTierTail(raw) || String(fallbackName || '').trim();
      if (!name) return;
      map.set(name, {
        faction: at >= 0 ? head.slice(at + 1).trim() : '',
        source: parts[1] || '',
        date: parts[2] || '',
        status: parts[3] || '',
      });
    };

    const certOf = (key, item) => {
      if (!item || typeof item !== 'object') return;
      const blob = [key, item.type, tagsText(item.tags)].join(' ');
      if (!/Chứng\s*chỉ\s*trị\s*quyền|Trị\s*quyền|Chứng\s*chỉ/i.test(blob)) return;
      const values = Object.values(item.effects || {}).map((v) => String(v == null ? '' : v));
      if (typeof item.description === 'string') values.push(item.description);
      values.forEach((v) => take(v, key));
    };

    const assets = p.assets;
    if (assets && typeof assets === 'object') {
      for (const key of Object.keys(assets)) {
        const a = assets[key];
        if (!a || typeof a !== 'object') continue;
        if (!isDomainAsset(a)) certOf(key, a);
        for (const { key: ik, item } of normalizeInner(a.internal_assets)) certOf(ik, item);
      }
    }
    const inv = p.inventory;
    if (inv && typeof inv === 'object') {
      for (const key of Object.keys(inv)) certOf(key, inv[key]);
    }
    return map;
  }

  function normalizeInner(raw) {
    const list = [];
    if (!raw) return list;
    if (Array.isArray(raw)) {
      raw.forEach((it, i) => { if (it && typeof it === 'object') list.push({ key: String(it.name || ('#' + i)), item: it }); });
      return list;
    }
    if (typeof raw === 'object') {
      for (const k of Object.keys(raw)) if (raw[k] && typeof raw[k] === 'object') list.push({ key: k, item: raw[k] });
    }
    return list;
  }

  function extractPatchArrays(text) {
    const s = String(text || '');
    const found = [];
    for (let i = 0; i < s.length; i += 1) {
      if (s[i] !== '[') continue;
      let depth = 0, inStr = false, esc2 = false, end = -1;
      for (let j = i; j < s.length; j += 1) {
        const ch = s[j];
        if (inStr) {
          if (esc2) esc2 = false;
          else if (ch === '\\') esc2 = true;
          else if (ch === '"') inStr = false;
          continue;
        }
        if (ch === '"') { inStr = true; continue; }
        if (ch === '[') depth += 1;
        else if (ch === ']') { depth -= 1; if (depth === 0) { end = j; break; } }
      }
      if (end < 0) continue;
      try {
        const v = JSON.parse(s.slice(i, end + 1));
        if (Array.isArray(v) && v.length && v[0] && typeof v[0] === 'object' && typeof v[0].op === 'string') {
          found.push(v); i = end;
        }
      } catch (e) { /* Không phải JSON */ }
    }
    return found;
  }

  function pointerSegs(path) {
    return String(path || '').split('/').slice(1).map((s) => s.replace(/~1/g, '/').replace(/~0/g, '~'));
  }

  function patchesFromMessage(mes) {
    const text = String(mes || '');
    if (text.indexOf('<UpdateVariable>') < 0) return [];
    const out = [];
    for (const b of (text.match(/<UpdateVariable>([\s\S]*?)<\/UpdateVariable>/g) || [])) {
      for (const a of extractPatchArrays(b)) out.push(a);
    }
    return out;
  }

  /* ---- Phân tích dòng khế ước trong khối <fief_*> ---- */
  function bracketRows(body) {
    const rows = [];
    const s = String(body || '');
    let i = 0;
    while (i < s.length) {
      if (s.charAt(i) !== '[') { i += 1; continue; }
      const e = s.indexOf(']', i + 1);
      if (e < 0) break;
      const inner = s.slice(i + 1, e);
      i = e + 1;
      if (inner.indexOf('|') < 0) continue;
      rows.push(inner.split('|').map((x) => x.trim()));
    }
    return rows;
  }

  function blockRows(text, tag) {
    const s = String(text || '');
    const open = '<' + tag + '>';
    const close = '</' + tag + '>';
    const end = s.lastIndexOf(close);
    if (end < 0) return [];
    const at = s.lastIndexOf(open, end);
    if (at < 0) return [];
    return bracketRows(s.slice(at + open.length, end));
  }

  const VI_SCALE = {
    'tỷ': 1e9,
    'triệu': 1e6,
    'nghìn': 1e3,
    'ngàn': 1e3,
    b: 1e9,
    m: 1e6,
    k: 1e3,
  };

  function parseViNumericToken(rawNum, hasScaleUnit) {
    let s = String(rawNum || '').trim();
    if (!s) return null;
    const dotCount = (s.match(/\./g) || []).length;
    const commaCount = (s.match(/,/g) || []).length;
    if (dotCount > 1 && commaCount === 0) {
      s = s.replace(/\./g, '');
    } else if (commaCount > 1 && dotCount === 0) {
      s = s.replace(/,/g, '');
    } else if (dotCount >= 1 && commaCount >= 1) {
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
      else s = s.replace(/,/g, '');
    } else if (dotCount === 1) {
      if (!hasScaleUnit && /^\d{1,3}\.\d{3}$/.test(s)) s = s.replace('.', '');
    } else if (commaCount === 1) {
      if (!hasScaleUnit && /^\d{1,3},\d{3}$/.test(s)) s = s.replace(',', '');
      else s = s.replace(',', '.');
    }
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : null;
  }

  /**
   * Trích xuất số đầu tiên hỗ trợ định dạng tiếng Việt:
   *   "1.500", "1,5 triệu", "17,5 triệu Z", "500 nghìn", "2 tỷ", "3k", "2 tháng".
   * Trả về null nếu chỉ có từ ước lượng mơ hồ không kèm chữ số.
   */
  function numberOf(v) {
    const s = String(v == null ? '' : v).trim();
    if (!s) return null;
    if (!/\d/.test(s)) return null;
    const m = s.match(/([+\-−]?)\s*(\d[\d.,]*)(?:\s*(tỷ|triệu|nghìn|ngàn|b|m|k)(?![a-zA-Z\p{L}²³]))?/iu);
    if (!m) return null;
    const sign = (m[1] === '-' || m[1] === '−') ? -1 : 1;
    const scaleKey = m[3] ? m[3].toLowerCase() : '';
    const scale = scaleKey ? (VI_SCALE[scaleKey] || 1) : 1;
    const base = parseViNumericToken(m[2], scale > 1);
    if (base == null) return null;
    const val = sign * base * scale;
    return scale > 1 ? Math.round(val) : val;
  }

  /** "59633Z Đồng Đế Miện" hoặc "1,8 triệu Z Khiên North" -> { n, unit } */
  function moneyOf(v) {
    const s = String(v == null ? '' : v).trim();
    const n = numberOf(s);
    if (n == null) return null;
    const stripped = s
      .replace(/([+\-−]?)\s*\d[\d.,]*(?:\s*(?:tỷ|triệu|nghìn|ngàn|b|m|k)(?![a-zA-Z\p{L}²³]))?/iu, ' ')
      .replace(/(?:^|\s)[Zz](?=$|\s|[,.;；)])/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return { n, unit: stripped };
  }

  function rowsByTag(rows) {
    const map = {};
    for (const f of rows) {
      const k = f[0];
      if (!k) continue;
      if (!map[k]) map[k] = [];
      map[k].push(f);
    }
    return map;
  }

  /* -------------------------------------------------- <fief_build> Quy hoạch */
  const BUILD_TAGS = ['xây dựng', 'quy hoạch', 'phương án'];

  function parseBuildBlock(text) {
    const rows = blockRows(text, 'fief_build');
    const plans = [];
    for (const f of rows) {
      const tag = String(f[0] || '').trim().toLowerCase();
      if (BUILD_TAGS.indexOf(tag) < 0) continue;
      const long = f.length >= 8;
      const cat = f[2] || '';
      const plan = long
        ? { code: f[1] || '', category: cat, name: f[3] || '', quality: f[4] || '', cost: f[5] || '', span: f[6] || '', brief: f[7] || '', req: f[8] || '' }
        : { code: '', category: cat, name: f[1] || '', quality: f[6] || '', cost: f[3] || '', span: f[4] || '', brief: f[5] || '', req: '' };
      if (!plan.name) continue;
      const money = moneyOf(plan.cost);
      plan.amount = money ? money.n : null;
      plan.currency = money ? money.unit : '';
      plan.months = numberOf(plan.span);
      plans.push(plan);
    }
    return plans;
  }

  /** Tên công trình -> Dự toán / Thời gian / Mô tả (bổ sung cho ngăn chi tiết) */
  function buildInfoFromMessage(mes) {
    const out = {};
    for (const p of parseBuildBlock(mes)) {
      out[p.name] = { cost: p.cost, span: p.span, brief: p.brief, category: p.category };
      const bare = bareName(p.name);
      if (bare && bare !== p.name && !out[bare]) {
        out[bare] = { cost: p.cost, span: p.span, brief: p.brief, category: p.category };
      }
    }
    return out;
  }

  /** Bỏ chú thích trong ngoặc ở cuối tên công trình */
  function bareName(v) {
    return String(v == null ? '' : v)
      .replace(/[（(][^（()）]*[)）]\s*$/g, '')
      .replace(/[（(][^（()）]*[)）]/g, '')
      .trim();
  }

  /** Tra cứu dự toán / thời gian: ưu tiên tên đầy đủ, rồi tên gốc, rồi tiền tố dài nhất */
  function buildInfoOf(buildInfo, key) {
    const map = buildInfo || {};
    if (map[key]) return map[key];
    const bare = bareName(key);
    if (bare && map[bare]) return map[bare];
    let best = null;
    for (const k of Object.keys(map)) {
      const kb = bareName(k);
      if (!kb) continue;
      if (kb === bare || kb.indexOf(bare) === 0 || bare.indexOf(kb) === 0) {
        if (!best || kb.length > best.len) best = { len: kb.length, v: map[k] };
      }
    }
    return best ? best.v : null;
  }

  /* ------------------------------------------------- <fief_domain> Tổng quan */
  function looseNeighbours(text) {
    const out = [];
    const src = String(text || '');
    if (!src) return out;
    const KEY_RE = 'Lân bang|Láng giềng|Nước láng giềng|Thế lực lân cận|Thế lực tiếp giáp|Giáp ranh';

    const push = (name, tone) => {
      const nm = String(name || '').replace(/^[\s|｜:：·•\-—]+/, '')
        .replace(/[\s|｜:：·•\-—\]】)），,、;；]+$/, '').trim();
      if (!nm) return;
      if (out.some((x) => x.split('|')[0] === nm)) return;
      const tn = String(tone || '')
        .replace(/^[\s|｜:：·•\-—]+/, '')
        .replace(/[\s|｜:：·•\-—\]】)），,、;；]+$/, '').trim();
      out.push(tn ? nm + '|' + tn : nm);
    };

    function addPlain(raw) {
      const t = String(raw || '').trim();
      if (!t) return;
      const mm = t.match(/^(.+?)\s*(?:[|｜:：·•\-—]\s*|\s+|（|\()\s*(.*)$/);
      if (!mm) { push(t, ''); return; }
      push(mm[1], mm[2]);
    }

    const reBracket = new RegExp(
      '[\\[【]\\s*(?:' + KEY_RE + ')\\s*[\\]】]?\\s*([^\\]】\\n]*)', 'gi',
    );
    let m;
    while ((m = reBracket.exec(src)) !== null) {
      const chunk = String(m[1] || '').trim().replace(/^[|｜:：]\s*/, '');
      if (!chunk) continue;
      if (/[|｜]/.test(chunk)) {
        const seg = chunk.split(/[|｜]/).map((x) => x.trim()).filter(Boolean);
        if (seg.length >= 2) push(seg[0], seg[1]);
        else if (seg.length === 1) push(seg[0], '');
        continue;
      }
      for (const raw of chunk.split(/\s*[、,，;；]\s*/)) addPlain(raw);
    }

    const rePlain = new RegExp('(?:^|[\\s;；.。,，、])(' + KEY_RE + ')\\s*[:：]\\s*([^\\n]+)', 'gi');
    while ((m = rePlain.exec(src)) !== null) {
      const chunk = String(m[2] || '');
      const segs = chunk.split(/\s*[、,，;；]\s*/);
      for (const seg of segs) addPlain(seg);
    }

    return out;
  }

  function fiefBlocks(text, tag) {
    return String(text || '').match(new RegExp('<' + tag + '>[\\s\\S]*?</' + tag + '>', 'g')) || [];
  }

  function parseDomainBlock(text) {
    const rows = blockRows(text, 'fief_domain');
    if (!rows.length) return null;
    const out = {
      name: '', tierText: '', faction: '', govMode: '', status: '',
      order: '', morale: '', supplies: '', population: '', trade: '',
      treasury: '', currency: '', netMonthly: '', netCurrency: '',
      military: [], events: [], buildings: [], products: [], landmarks: [], neighbours: [], governance: null,
      rows: rowsByTag(rows),
    };
    for (const f of rows) {
      const k = String(f[0] || '').trim().toLowerCase();
      if (k === 'lãnh địa') {
        out.name = f[1] || '';
        out.tierText = f[2] || '';
        out.faction = f[3] || '';
        out.govMode = f[4] || '';
        out.status = f[5] || '';
      } else if (k === 'trạng thái' || k === 'cốt lõi') {
        out.order = out.order || f[1] || '';
        out.morale = out.morale || f[2] || '';
        out.supplies = out.supplies || f[3] || '';
        out.population = out.population || f[4] || '';
      } else if (k === 'dân số' || k === 'nhân khẩu') {
        out.population = f[1] || out.population;
      } else if (k === 'thương lộ') {
        out.trade = f[1] || '';
      } else if (k === 'tiền') {
        out.treasury = f[1] || '';
        out.netMonthly = f[2] || '';
      } else if (k === 'ngân khố' || k === 'kho bạc') {
        out.treasury = f[1] || out.treasury;
        out.currency = f[2] || out.currency;
      } else if (k === 'thu nhập ròng' || k === 'thu chi ròng' || k === 'ròng' || k === 'thu nhập') {
        out.netMonthly = (k === 'thu nhập' && f.length >= 4 ? f[2] : f[1]) || out.netMonthly;
        out.netCurrency = (k === 'thu nhập' && f.length >= 4 ? f[3] : f[2]) || out.currency;
      } else if (k === 'quân sự' || k === 'đồn trú') {
        if (f[1]) {
          const u = { unit: f[1], count: f[2] || '' };
          if (f[3]) u.tier = f[3];
          out.military.push(u);
        }
      } else if (k === 'chính vụ') {
        if (f[1]) {
          if (!out._affairs) out._affairs = [];
          out._affairs.push(f[1]);
        }
      } else if (k === 'trọng sự') {
        if (f[1]) out.events.push(f[1]);
      } else if (k === 'kiến trúc' || k === 'xây dựng') {
        if (f[1]) out.buildings.push({ name: f[1], qty: f[2] || '', status: f[3] || '' });
      } else if (k === 'điểm tài nguyên' || k === 'sản vật') {
        if (f[1]) out.products.push({ name: f[1], qty: f[2] || '', cycle: f[3] || '', status: f[4] || '' });
      } else if (k === 'thắng cảnh') {
        if (f[1]) out.landmarks.push(f[1]);
      } else if (k === 'lân bang' || k === 'láng giềng') {
        if (f[1]) out.neighbours.push(f[1]);
      } else if (k === 'trị hạ') {
        out.governance = { title: f[1] || '', lead: f[2] || '', deputy: f[3] || '', attitude: f[4] || '' };
      }
    }
    if (out._affairs && out._affairs.length) {
      out.events = out._affairs;
    }
    delete out._affairs;
    return out.name ? out : null;
  }

  function latestDomainBlocks(msgs) {
    const map = {};
    for (const m of msgs) {
      for (const block of fiefBlocks(mesText(m), 'fief_domain')) {
        const info = parseDomainBlock(block);
        if (info) map[info.name] = info;
      }
    }
    return map;
  }

  /* ------------------------------------------------ <fief_report> Sổ sách */
  function parseReportBlock(text) {
    const rows = blockRows(text, 'fief_report');
    if (!rows.length) return null;
    const out = {
      domain: '', tierText: '', period: '', valuation: null, currency: '',
      income: [], expense: [], metrics: [], events: [], verdicts: [], pending: null,
      net: null, closing: null, rows: rowsByTag(rows),
    };
    for (const f of rows) {
      const k = String(f[0] || '').trim().toLowerCase();
      if (k === 'quyết toán') {
        out.domain = f[1] || '';
        out.tierText = f[2] || '';
        out.period = f[3] || '';
      } else if (k === 'thu nhập' || k === 'chi tiêu') {
        const m = moneyOf(f[2]);
        const list = k === 'thu nhập' ? out.income : out.expense;
        list.push({ item: f[1] || '', amount: m ? m.n : null, currency: (f[3] || (m ? m.unit : '')) });
      } else if (k === 'ròng') {
        const m = moneyOf(f[1]);
        out.net = m ? m.n : null;
        if (f[2] || (m && m.unit)) out.currency = out.currency || f[2] || m.unit;
      } else if (k === 'ngân khố' || k === 'kho bạc') {
        const m = moneyOf(f[1]);
        out.closing = m ? m.n : null;
        if (f[2] || (m && m.unit)) out.currency = out.currency || f[2] || m.unit;
      } else if (k === 'định giá') {
        const m = moneyOf(f[1]);
        out.valuation = m ? m.n : null;
        if (f[2] || (m && m.unit)) out.currency = out.currency || f[2] || m.unit;
      } else if (k === 'chỉ số') {
        out.metrics.push({ name: f[1] || '', delta: f[2] || '', reason: f[3] || '' });
      } else if (k === 'sự kiện') {
        if (f[1]) out.events.push(f[1]);
      } else if (k === 'phán quyết') {
        if (f[1]) out.verdicts.push(f[1]);
      } else if (k === 'chờ quyết định') {
        out.pending = { issue: f[1] || '', cost: f[2] || '', options: (f[3] || '').split('/').map((x) => x.trim()).filter(Boolean) };
      }
    }
    if (!out.period && !out.income.length && !out.expense.length) return null;
    return out;
  }

  function latestReports(msgs) {
    const map = {};
    let any = null;
    for (const m of msgs) {
      for (const block of fiefBlocks(mesText(m), 'fief_report')) {
        const r = parseReportBlock(block);
        if (!r) continue;
        any = r;
        if (r.domain) map[r.domain] = r;
      }
    }
    return { byDomain: map, last: any };
  }

  function latestPlans(msgs) {
    let plans = [];
    for (const m of msgs) {
      const p = parseBuildBlock(mesText(m));
      if (p.length) plans = p;
    }
    return plans;
  }

  /* --------------------------------- Phân tích dòng Quản trị & Quyết toán */
  const GOV_KEYS = [
    ['order', ['Trị an']],
    ['morale', ['Dân tâm']],
    ['supplies', ['Vật tư', 'Kho dự trữ', 'Dự trữ', 'Lương thảo', 'Quân nhu']],
    ['population', ['Dân số', 'Nhân khẩu', 'Hộ khẩu', 'Dân cư']],
    ['trade', ['Thương lộ', 'Thương mại', 'Giao thương', 'Lưu thông']],
    ['treasury', ['Ngân khố', 'Kho bạc']],
  ];

  function splitBars(s) {
    const out = [];
    let cur = '';
    const str = String(s || '');
    for (let i = 0; i < str.length; i += 1) {
      const c = str.charAt(i);
      if (c === '｜' || c === '|' || c === '/') { if (cur.trim()) out.push(cur.trim()); cur = ''; continue; }
      cur += c;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function splitBy(s, marks) {
    const out = [];
    let cur = '';
    const str = String(s || '');
    for (let i = 0; i < str.length; i += 1) {
      const c = str.charAt(i);
      if (marks.indexOf(c) >= 0) { out.push(cur); cur = ''; continue; }
      cur += c;
    }
    out.push(cur);
    return out;
  }

  /** Trạng thái lãnh địa gắn sau mũi tên ở dòng đầu description (nếu có) */
  function landStateOf(asset) {
    const desc = String((asset && asset.description) || '');
    const head = splitBy(desc, ['\n'])[0] || '';
    const m = head.match(/[→⇒]|->/);
    if (!m) return '';
    const tail = head.slice(head.indexOf(m[0]) + m[0].length).trim();
    const v = tail.split(/[｜|]/)[0].trim();
    return /^(Chưa khai phá|Đang khai hoang|Hòa bình|Bất ổn|Bị vây thành)$/i.test(v) ? v : '';
  }

  /** Phân tích dòng đầu description (`Quản trị: Trị an ...｜Dân tâm ...`), `settlement` và `total_space` */
  function parseGovernance(asset) {
    const desc = String((asset && asset.description) || '');
    const head = splitBy(desc, ['\n'])[0] || '';
    const out = {
      order: '', morale: '', supplies: '', population: '', trade: '',
      treasury: null, currency: '', settleDate: '', netMonthly: null, valuation: null,
      totalSpace: 0, freeSpace: 0, descBody: '',
    };

    const parts = splitBars(head);
    for (const p of parts) {
      const i1 = p.indexOf(':');
      const i2 = p.indexOf('：');
      const cut = i1 >= 0 && (i2 < 0 || i1 < i2) ? i1 : i2;
      const body = cut >= 0 ? p.slice(cut + 1) : p;
      const text = body.trim();
      if (!text) continue;
      const textLow = text.toLowerCase();
      for (const pair of GOV_KEYS) {
        const name = pair[0];
        let matchedKw = '';
        for (const kw of pair[1]) {
          if (textLow.indexOf(kw.toLowerCase()) >= 0) { matchedKw = kw; break; }
        }
        if (!matchedKw) continue;
        if (name === 'treasury') continue;
        const reKw = new RegExp(matchedKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig');
        let val = text.replace(reKw, '').replace(/[:：]/g, '').trim();
        const arrow = val.search(/→|->|⇒/);
        if (arrow > 0) val = val.slice(0, arrow).trim();
        if (!out[name]) out[name] = val;
        break;
      }
    }

    const settle = String((asset && asset.settlement) || '');
    const fields = splitBy(settle, [';', '；']);
    for (const f of fields) {
      const raw = f.trim();
      if (!raw) continue;
      const i1 = raw.indexOf(':');
      const i2 = raw.indexOf('：');
      const cut = i1 >= 0 && (i2 < 0 || i1 < i2) ? i1 : i2;
      if (cut < 0) continue;
      const key = raw.slice(0, cut).trim().toLowerCase();
      const val = raw.slice(cut + 1).trim();
      if (key.indexOf('ngân khố') >= 0 || key.indexOf('kho bạc') >= 0) {
        const m = moneyOf(val);
        if (m) { out.treasury = m.n; out.currency = m.unit; }
      } else if (key.indexOf('quyết toán') >= 0) {
        out.settleDate = val;
      } else if (key.indexOf('thu nhập') >= 0 || key.indexOf('lợi nhuận') >= 0) {
        const m = moneyOf(val);
        if (m) { out.netMonthly = m.n; if (!out.currency) out.currency = m.unit; }
      } else if (key.indexOf('định giá') >= 0) {
        const m = moneyOf(val);
        if (m) { out.valuation = m.n; if (!out.currency) out.currency = m.unit; }
      }
    }
    if (out.treasury == null && settle) {
      const m = moneyOf(settle);
      if (m) { out.treasury = m.n; out.currency = m.unit; }
    }

    const space = String((asset && (asset.total_space || asset.total_occupied_space)) || '');
    const segs = splitBy(space, ['|', '｜']);
    for (const seg of segs) {
      const t = seg.trim();
      if (!t) continue;
      if (/trống/i.test(t)) { const n = numberOf(t); if (n != null) out.freeSpace = n; }
      else {
        const at = t.lastIndexOf(':');
        const tail = at >= 0 ? t.slice(at + 1) : '';
        if (/m²|m2|mét vuông/i.test(tail)) { const n = numberOf(tail); if (n != null) out.totalSpace = n; }
      }
    }

    const lines = splitBy(desc, ['\n']);
    out.descBody = lines.slice(1).join('\n').trim();
    return out;
  }

  /* --------------------------------------------------------- Lịch sử (Bộ nhớ đệm) */
  const msgCache = new Map();
  let cacheChatId = null;

  function currentChatId() {
    const ctx = getCtx();
    try { return (ctx && (ctx.chatId || ctx.chat_id)) || 'default'; } catch (e) { return 'default'; }
  }

  function contribute(text, idx, who) {
    const patches = patchesFromMessage(text);
    const out = {};
    const note = (name, ev) => { if (name) (out[name] || (out[name] = [])).push(ev); };
    for (const ops of patches) {
      for (const op of ops) {
        const segs = pointerSegs(op.path);
        const iInner = segs.indexOf('internal_assets');
        if (iInner < 0 || iInner + 1 >= segs.length) continue;
        const bName = segs[iInner + 1];
        const tail = segs.slice(iInner + 2).join('/');
        const at = { idx, who, kind: op.op, field: tail || '(mục)' };
        if (op.op === 'remove') { note(bName, Object.assign(at, { text: 'Đã gỡ bỏ' })); continue; }
        if (op.op === 'add' || op.op === 'insert') {
          const tags = op.value && typeof op.value === 'object' ? parseTags(tagsText(op.value.tags)) : {};
          note(bName, Object.assign(at, { text: tags['Trạng thái'] ? ('Lập hồ sơ · ' + tags['Trạng thái']) : 'Lập hồ sơ' }));
          continue;
        }
        if (tail === 'tags' || tail === 'status') {
          const tags = parseTags(tagsText(op.value));
          note(bName, Object.assign(at, { text: tags['Trạng thái'] ? ('Trạng thái → ' + tags['Trạng thái']) : (tail + ' cập nhật') }));
        } else if (tail === 'effects') note(bName, Object.assign(at, { text: 'Cập nhật hiệu ứng' }));
        else if (tail === '') note(bName, Object.assign(at, { text: 'Cập nhật mục' }));
      }
    }
    return { contrib: out, count: patches.length };
  }

  function buildHistory(msgs) {
    const cid = currentChatId();
    if (cid !== cacheChatId) { msgCache.clear(); cacheChatId = cid; }
    for (const k of msgCache.keys()) if (k >= msgs.length) msgCache.delete(k);

    const byName = {};
    let patchCount = 0;
    msgs.forEach((m, idx) => {
      const text = mesText(m);
      const who = m && m.is_user ? 'Người chơi' : 'AI';
      let rec = msgCache.get(idx);
      if (!rec || rec.text !== text || rec.who !== who) {
        rec = Object.assign({ text, who }, contribute(text, idx, who), { builds: buildInfoFromMessage(text) });
        msgCache.set(idx, rec);
      }
      patchCount += rec.count;
      for (const name of Object.keys(rec.contrib)) {
        if (!byName[name]) byName[name] = [];
        for (const ev of rec.contrib[name]) byName[name].push(ev);
      }
    });
    return { byName, count: patchCount };
  }

  function buildInfoAll() {
    const out = {};
    for (const [, rec] of msgCache) if (rec.builds) Object.assign(out, rec.builds);
    return out;
  }

  /* ------------------------------------------------ Nguồn trạng thái (Dự phòng đa tầng) */
  let lastStateSource = 'Không có';

  function findStatDataInVars() {
    const vars = readChatVars();
    const roots = [vars, vars && vars.stat_data, vars && vars['stat_data']];
    const ctx = getCtx();
    if (ctx) roots.push(ctx.chatMetadata && ctx.chatMetadata.stat_data);
    for (const r of roots) if (r && typeof r === 'object' && r.protagonist && typeof r.protagonist === 'object') return r;
    if (vars && typeof vars === 'object') {
      for (const k of Object.keys(vars)) {
        const v = vars[k];
        if (v && typeof v === 'object' && v.protagonist && v.protagonist.assets) return v;
      }
    }
    return null;
  }

  function replayState(msgs) {
    const root = {};
    const walk = (segs, create) => {
      let cur = root;
      for (let i = 0; i < segs.length - 1; i += 1) {
        const k = segs[i];
        if (cur[k] == null || typeof cur[k] !== 'object') {
          if (!create) return null;
          cur[k] = {};
        }
        cur = cur[k];
      }
      return cur;
    };
    for (const m of msgs) {
      const text = mesText(m);
      if (!text || text.indexOf('<UpdateVariable>') < 0) continue;
      for (const ops of patchesFromMessage(text)) {
        for (const op of ops) {
          const segs = pointerSegs(op.path);
          if (!segs.length) continue;
          if (op.op === 'remove') {
            const parent = walk(segs, false);
            if (parent) {
              const last = segs[segs.length - 1];
              if (Array.isArray(parent)) parent.splice(Number(last), 1);
              else delete parent[last];
            }
            continue;
          }
          const parent = walk(segs, true);
          if (!parent) continue;
          const last = segs[segs.length - 1];
          if (last === '-' && Array.isArray(parent)) parent.push(op.value);
          else parent[last] = op.value;
        }
      }
    }
    return root;
  }

  function sameMessageText(msgs, texts) {
    return msgs.length === texts.length && msgs.every((m, i) => mesText(m) === texts[i]);
  }

  let replayCache = { chatId: null, texts: [], state: null };

  function replayStateCached(msgs) {
    const chatId = currentChatId();
    if (replayCache.chatId === chatId && sameMessageText(msgs, replayCache.texts)) return replayCache.state;
    const state = replayState(msgs);
    replayCache = { chatId, texts: msgs.map(mesText), state };
    return state;
  }

  /* ------------------------------------------------------------ Nhật ký đọc */
  const LOG_KEY = 'fief-ledger-log';
  const LOG_VER = 1;
  const LOG_MAX = 80;
  let readLog = [];
  let lastTrace = [];

  function logTime(ts) {
    const d = ts ? new Date(ts) : new Date();
    const p = (n) => String(n).padStart(2, '0');
    return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  function loadLog() {
    const cid = currentChatId();
    let raw = null;
    try { raw = host.localStorage.getItem(LOG_KEY); } catch (e) { return; }
    if (!raw) return;
    let disk = [];
    try {
      const j = JSON.parse(raw);
      if (!j || !Array.isArray(j.rows)) return;
      if (j.cid && j.cid !== cid && cid !== 'default') return;
      disk = j.rows.filter((r) => r && typeof r === 'object');
    } catch (e) { return; }
    if (!disk.length) return;
    const seen = new Set();
    const merged = [];
    for (const r of readLog.concat(disk)) {
      const k = (r.t || 0) + '|' + (r.kind || '') + '|' + (r.why || '');
      if (seen.has(k)) continue;
      seen.add(k);
      merged.push(r);
    }
    merged.sort((a, b) => (a.t || 0) - (b.t || 0));
    readLog = merged.slice(-LOG_MAX);
  }

  function saveLog() {
    try {
      host.localStorage.setItem(LOG_KEY, JSON.stringify({
        v: LOG_VER, cid: currentChatId(), version: VERSION, rows: readLog.slice(-LOG_MAX),
      }));
    } catch (e) { /* Bỏ qua */ }
  }

  /** kind: read (đọc) / err (lỗi) / note (ghi chú) */
  function logPush(kind, info) {
    const row = Object.assign({ t: Date.now(), kind }, info);
    const last = readLog[readLog.length - 1];
    if (kind === 'read' && last && last.kind === 'read' && last.why === row.why
      && last.src === row.src && last.dom === row.dom && last.bld === row.bld
      && last.msgs === row.msgs && Math.abs(row.t - last.t) < 5000) {
      last.t = row.t;
      last.note = row.note;
      saveLog();
      return last;
    }
    readLog.push(row);
    if (readLog.length > LOG_MAX) readLog.splice(0, readLog.length - LOG_MAX);
    saveLog();
    return row;
  }

  function clearLog() { readLog = []; saveLog(); }

  let lastStateIdx = -1;

  function resolveState(quiet) {
    const mark = (v) => { if (!quiet) lastStateSource = v; };
    if (!quiet) lastTrace = [];
    const tr = (v) => { if (!quiet && lastTrace.length < 12) lastTrace.push(v); };

    // 1. Biến tin nhắn: nơi chính thức MVU lưu stat_data
    const ms = messageState();
    if (ms && hasAssets(ms.state)) {
      mark('Biến tin nhắn');
      lastStateIdx = ms.idx;
      tr('Biến tin nhắn #' + (ms.idx + 1) + ' khớp');
      saveSnapshot(ms.state, 'Biến tin nhắn');
      return ms.state;
    }
    tr(ms ? 'Biến tin nhắn #' + (ms.idx + 1) + ' có stat_data nhưng chưa có lãnh địa' : 'Biến tin nhắn không có stat_data');

    // 2. Biến cuộc trò chuyện
    const fromVars = findStatDataInVars();
    if (hasAssets(fromVars)) {
      mark('Biến cuộc trò chuyện');
      lastStateIdx = getMessages().length - 1;
      tr('Biến cuộc trò chuyện khớp');
      saveSnapshot(fromVars, 'Biến cuộc trò chuyện');
      return fromVars;
    }
    tr('Biến cuộc trò chuyện trống');

    // 2.5 Giao diện biến tin nhắn của TavernHelper
    const thState = thMessageState();
    if (hasAssets(thState)) {
      mark('Biến tin nhắn');
      lastStateIdx = getMessages().length - 1;
      tr('API TH khớp (ghi nhận là Biến tin nhắn)');
      saveSnapshot(thState, 'Biến tin nhắn');
      return thState;
    }
    tr('API TH trống');

    // 3. Bản vá lịch sử (<UpdateVariable>)
    const msgs = getMessages();
    if (msgs.length) {
      const fromReplay = replayStateCached(msgs);
      if (hasAssets(fromReplay)) {
        mark('Bản vá lịch sử');
        lastStateIdx = msgs.length - 1;
        tr('Bản vá lịch sử phát lại ' + msgs.length + ' tin nhắn khớp');
        saveSnapshot(fromReplay, 'Bản vá lịch sử');
        return fromReplay;
      }
      tr('Bản vá lịch sử ' + msgs.length + ' tin nhắn chưa khôi phục được lãnh địa');
    } else {
      tr('Bản vá lịch sử không có tin nhắn để phát lại');
    }

    // 4. Ảnh chụp lưu trữ
    const snap = loadSnapshot();
    if (snap && hasAssets(snap.stat)) {
      mark('Ảnh chụp lưu trữ');
      lastStateIdx = getMessages().length - 1;
      tr('Ảnh chụp lưu trữ khớp' + (snap.savedAt ? ' (' + String(snap.savedAt).slice(5, 16).replace('T', ' ') + ')' : ''));
      return snap.stat;
    }
    tr('Ảnh chụp lưu trữ trống');

    mark(ms ? 'Biến tin nhắn (chưa có tài sản)' : (fromVars ? 'Biến (chưa có tài sản)' : 'Không có'));
    lastStateIdx = ms ? ms.idx : -1;
    return fromVars || (ms && ms.state) || null;
  }

  /* ------------------------------------------------------- Kho hồ sơ công trình */
  const STORE_KEY = '_fiefLedgerBuildings';
  const STORE_VER = 1;
  const STORE_LS = 'fief-ledger-store-';
  const MISSING_KEEP = 1;

  function blankStore() { return { v: STORE_VER, chatId: '', savedAt: '', domains: {} }; }

  function normalizeStore(raw) {
    if (!raw || typeof raw !== 'object' || !raw.domains || typeof raw.domains !== 'object') return null;
    const out = blankStore();
    out.chatId = typeof raw.chatId === 'string' ? raw.chatId : '';
    out.savedAt = typeof raw.savedAt === 'string' ? raw.savedAt : '';
    for (const dn of Object.keys(raw.domains)) {
      const d = raw.domains[dn];
      if (!d || typeof d !== 'object') continue;
      const nd = {
        name: dn,
        meta: d.meta && typeof d.meta === 'object' ? d.meta : {},
        firstSeen: Number(d.firstSeen) || 0,
        lastSeen: Number(d.lastSeen) || 0,
        items: {},
      };
      const items = d.items && typeof d.items === 'object' ? d.items : {};
      for (const bn of Object.keys(items)) {
        const it = items[bn];
        if (!it || typeof it !== 'object') continue;
        nd.items[bn] = Object.assign({}, it, { name: bn, log: Array.isArray(it.log) ? it.log.slice(-40) : [] });
      }
      out.domains[dn] = nd;
    }
    return out;
  }

  let storeCache = null;
  let storeSavedSig = '';
  let muteHooks = false;

  /* ------------------------------------------------- Lưu trữ / Xóa vĩnh viễn */
  const DELETED_KEY = 'fief_deleted';

  function loadDeletedNames(domain) {
    const vars = readChatVars();
    const all = (vars && vars[DELETED_KEY]) || {};
    const list = Array.isArray(all[domain]) ? all[domain] : [];
    return new Set(list.map(String));
  }

  function saveDeletedNames(domain, set) {
    const vars = readChatVars();
    const all = Object.assign({}, (vars && vars[DELETED_KEY]) || {});
    if (set && set.size) all[domain] = Array.from(set);
    else delete all[domain];
    muteHooks = true;
    try { writeChatVars({ [DELETED_KEY]: all }); } catch (e) { /* Bỏ qua */ }
    finally { muteHooks = false; }
  }

  function hideItem(domain, name) {
    const store = loadStore();
    const sd = store.domains[domain];
    if (!sd || !sd.items[name]) return { ok: false, why: 'Không có mục này trong kho hồ sơ' };
    if (sd.items[name].hidden) return { ok: true, already: true };
    sd.items[name].hidden = true;
    sd.items[name].hiddenAt = Date.now();
    saveStore(store, true);
    return { ok: true };
  }

  function unhideItem(domain, name) {
    const store = loadStore();
    const sd = store.domains[domain];
    if (!sd || !sd.items[name]) return { ok: false, why: 'Không có mục này trong kho hồ sơ' };
    delete sd.items[name].hidden;
    delete sd.items[name].hiddenAt;
    saveStore(store, true);
    return { ok: true };
  }

  function purgeItem(domain, name) {
    const store = loadStore();
    const sd = store.domains[domain];
    if (!sd || !sd.items[name]) return { ok: false, why: 'Không có mục này trong kho hồ sơ' };
    if (!sd.items[name].hidden) return { ok: false, why: 'Cần lưu trữ trước khi xóa vĩnh viễn' };

    delete sd.items[name];
    saveStore(store, true);

    const removed = purgeFromSnapshot(domain, name);
    const set = loadDeletedNames(domain);
    set.add(name);
    saveDeletedNames(domain, set);

    return { ok: true, snapshotRemoved: removed };
  }

  function purgeFromSnapshot(domain, name) {
    const snap = loadSnapshot();
    if (!snap || !snap.stat) return 0;
    let n = 0;
    const walk = (node, depth) => {
      if (!node || typeof node !== 'object' || depth > 6) return;
      if (Object.prototype.hasOwnProperty.call(node, name)) { delete node[name]; n += 1; }
      for (const k of Object.keys(node)) {
        if (node[k] && typeof node[k] === 'object') walk(node[k], depth + 1);
      }
    };
    const assets = snap.stat.protagonist && snap.stat.protagonist.assets;
    const dom = assets && assets[domain];
    if (dom) walk(dom, 0);
    if (n) {
      snap.modifiedAt = new Date().toISOString();
      snapCache = snap;
      muteHooks = true;
      try { writeChatVars({ [SNAP_KEY]: snap }); }
      catch (e) { try { host.localStorage.setItem(SNAP_LS + currentChatId(), JSON.stringify(snap)); } catch (e2) { /* Bỏ qua */ } }
      finally { muteHooks = false; }
    }
    return n;
  }

  function archivedItems(domain) {
    const store = loadStore();
    const sd = domain ? store.domains[domain] : null;
    const out = [];
    const doms = sd ? { [domain]: sd } : store.domains;
    for (const dn of Object.keys(doms)) {
      const d = doms[dn];
      for (const bn of Object.keys(d.items)) {
        const it = d.items[bn];
        if (!it.hidden) continue;
        out.push({ domain: dn, name: bn, at: it.hiddenAt || 0, missing: !!it.missing, category: it.category || '' });
      }
    }
    return out;
  }

  function loadStore() {
    const cid = currentChatId();
    if (storeCache && storeCache.chatId === cid) return storeCache;
    let raw = null;
    const vars = readChatVars();
    if (vars && vars[STORE_KEY]) raw = vars[STORE_KEY];
    if (!raw) {
      try { const s = host.localStorage.getItem(STORE_LS + cid); if (s) raw = JSON.parse(s); } catch (e) { /* Bỏ qua */ }
    }
    const st = normalizeStore(raw);
    storeCache = (st && st.chatId && st.chatId !== cid) ? blankStore() : (st || blankStore());
    storeCache.chatId = cid;
    return storeCache;
  }

  function storeSig(store) {
    const parts = [];
    for (const dn of Object.keys(store.domains).sort()) {
      const d = store.domains[dn];
      for (const bn of Object.keys(d.items).sort()) {
        const it = d.items[bn];
        parts.push([dn, bn, it.status, it.quality, it.quantity, it.missing ? 1 : 0, it.fp].join('|'));
      }
    }
    return parts.join('||');
  }

  function saveStore(store, force) {
    if (!store) return false;
    store.chatId = currentChatId();
    const sig = storeSig(store);
    if (!force && sig === storeSavedSig) return true;
    store.savedAt = new Date().toISOString();
    let ok = false;
    muteHooks = true;
    try { ok = writeChatVars({ [STORE_KEY]: store }); } catch (e) { ok = false; }
    finally { muteHooks = false; }
    if (!ok) {
      try { host.localStorage.setItem(STORE_LS + currentChatId(), JSON.stringify(store)); ok = true; } catch (e) { /* Bỏ qua */ }
    }
    if (ok) storeSavedSig = sig;
    return ok;
  }

  function itemFp(it) {
    return [it.category, it.status, it.quality, it.quantity, it.location, it.mode, it.output, it.space, (it.effects || []).length].join('~');
  }

  function snapshotItem(it) {
    return {
      name: it.name,
      category: it.category, status: it.status, quality: it.quality, quantity: it.quantity,
      location: it.location, mode: it.mode, output: it.output, space: it.space,
      effects: (it.effects || []).map((e) => ({ k: e.k, v: e.v })),
      desc: it.desc,
    };
  }

  function diffItem(rec, it) {
    const now = snapshotItem(it);
    const out = [];
    if (rec.status !== now.status) out.push('Trạng thái ' + (rec.status || '—') + ' → ' + now.status);
    if (rec.quality && now.quality && rec.quality !== now.quality) out.push('Phẩm chất ' + rec.quality + ' → ' + now.quality);
    if (rec.quantity !== now.quantity) out.push('Số lượng ' + rec.quantity + ' → ' + now.quantity);
    if (rec.category !== now.category) out.push('Loại ' + rec.category + ' → ' + now.category);
    if (rec.output !== now.output) out.push(now.output ? ('Sản lượng → ' + now.output) : 'Xóa sản lượng');
    return out;
  }

  function storeItemView(dn, it, archived, missing) {
    return {
      name: it.name, domain: dn,
      category: it.category || 'Khác',
      status: it.status || 'Chưa rõ',
      location: it.location || 'Chưa phân khu',
      quality: it.quality || '',
      mode: it.mode || '',
      quantity: it.quantity || '',
      quant: it.output || '',
      output: it.output || '',
      effects: it.effects || [],
      space: it.space || '',
      cost: '', span: '', brief: '',
      desc: it.desc || '',
      events: (it.log || []).slice(-8).map((l) => ({ idx: l.idx, kind: l.kind, text: l.text })),
      firstSeen: it.firstSeen, archived: !!archived, missing: missing == null ? !!it.missing : missing,
    };
  }

  function mergeStore(domains, msgIdx) {
    const store = loadStore();
    let touched = false;
    const liveNames = new Set();
    const liveItemNames = new Set();

    for (const d of domains) {
      if (d.fromBlock) continue;
      liveNames.add(d.name);
      for (const it of d.items) liveItemNames.add(it.name);
    }

    for (const d of domains) {
      if (d.fromBlock) continue;
      let sd = store.domains[d.name];
      if (!sd && !d.items.length) continue;
      if (!sd) {
        sd = { name: d.name, meta: {}, items: {}, firstSeen: msgIdx, lastSeen: msgIdx };
        store.domains[d.name] = sd;
        touched = true;
      }
      if (sd.lastSeen !== msgIdx) { sd.lastSeen = msgIdx; touched = true; }
      const meta = Object.assign({}, d.meta || {});
      if (JSON.stringify(meta) !== JSON.stringify(sd.meta)) { sd.meta = meta; touched = true; }

      const live = new Set();
      const gone = loadDeletedNames(d.name);
      for (const it of d.items) {
        if (gone.has(it.name)) { it.hidden = true; continue; }
        live.add(it.name);
        const fp = itemFp(it);
        const rec = sd.items[it.name];
        if (!rec) {
          sd.items[it.name] = Object.assign({}, snapshotItem(it), {
            firstSeen: msgIdx, lastSeen: msgIdx, fp, missing: false,
            log: [{ idx: msgIdx, kind: 'add', text: 'Lập hồ sơ' }],
          });
          touched = true;
        } else {
          rec.lastSeen = msgIdx;
          const diff = diffItem(rec, it);
          if (diff.length) {
            rec.log = (rec.log || []).concat(diff.map((t) => ({ idx: msgIdx, kind: 'change', text: t }))).slice(-40);
            touched = true;
          }
          if (diff.length || rec.fp !== fp) {
            Object.assign(rec, snapshotItem(it), { fp });
            touched = true;
          }
          if (rec.missing) { rec.missing = false; rec.missingAt = null; touched = true; }
        }
        const fresh = sd.items[it.name];
        it.name = it.name || fresh.name;
        it.firstSeen = fresh.firstSeen;
        it.archived = false;
        it.missing = false;
        if (fresh.hidden) { it.hidden = true; }
      }
      for (const bn of Object.keys(sd.items)) {
        if (live.has(bn)) continue;
        const rec = sd.items[bn];
        if (rec.hidden) continue;
        if (liveItemNames.has(bn)) continue;
        if (!rec.missing) { rec.missing = true; rec.missingAt = msgIdx; touched = true; }
        else if (rec.missingAt == null) { rec.missingAt = msgIdx - MISSING_KEEP - 1; touched = true; }
        if (msgIdx - (rec.missingAt == null ? msgIdx : rec.missingAt) > MISSING_KEEP) continue;
        d.items.push(storeItemView(d.name, rec, true, true));
      }
      d.items = d.items.filter((x) => !x.hidden);
    }

    return { store, touched, liveNames, liveItemNames };
  }

  function restoreFromStore(store, liveNames, blocks) {
    const out = [];
    if (liveNames.size) return out;
    for (const dn of Object.keys(store.domains)) {
      const sd = store.domains[dn];
      const keep = Object.keys(sd.items).filter((bn) => !sd.items[bn].hidden);
      if (!keep.length) continue;
      out.push({
        name: dn,
        items: keep.map((bn) => storeItemView(dn, sd.items[bn], true)),
        info: blocks[dn] || null,
        meta: sd.meta || {},
        fromStore: true,
      });
    }
    return out;
  }

  /* --------------------------------------------------------- Ảnh chụp trạng thái */
  const SNAP_KEY = '_fiefLedgerSnapshot';
  const SNAP_VER = 1;
  const SNAP_LS = 'fief-ledger-snap-';
  let snapCache = null;
  let snapHashSaved = '';

  function snapHash(s) {
    const str = JSON.stringify(s || null);
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return str.length + ':' + (h >>> 0);
  }

  function loadSnapshot() {
    const cid = currentChatId();
    if (snapCache && snapCache.chatId === cid) return snapCache;
    let raw = null;
    const vars = readChatVars();
    if (vars && vars[SNAP_KEY]) raw = vars[SNAP_KEY];
    if (!raw) {
      try { const s = host.localStorage.getItem(SNAP_LS + cid); if (s) raw = JSON.parse(s); } catch (e) { /* Bỏ qua */ }
    }
    if (!raw || typeof raw !== 'object' || !raw.stat || typeof raw.stat !== 'object') { snapCache = null; return null; }
    if (raw.chatId && raw.chatId !== cid) { snapCache = null; return null; }
    snapCache = raw;
    return raw;
  }

  function saveSnapshot(stat, source) {
    if (!stat || !hasAssets(stat)) return;
    const h = snapHash(stat);
    if (h === snapHashSaved) return;
    const rec = {
      v: SNAP_VER,
      chatId: currentChatId(),
      savedAt: new Date().toISOString(),
      source: source || '',
      stat,
    };
    let ok = false;
    const wasMute = muteHooks;
    muteHooks = true;
    try { ok = writeChatVars({ [SNAP_KEY]: rec }); } catch (e) { ok = false; }
    finally { muteHooks = wasMute; }
    if (!ok) {
      try { host.localStorage.setItem(SNAP_LS + currentChatId(), JSON.stringify(rec)); ok = true; } catch (e) { /* Bỏ qua */ }
    }
    if (ok) { snapHashSaved = h; snapCache = rec; }
  }

  /* ---------------------------------------------------------- Lắp ráp sổ cái */
  const CATEGORIES = ['Phòng thủ', 'Kinh tế', 'Dân sinh', 'Quân sự', 'Điểm tài nguyên'];

  function statusOf(item) { return parseTags(tagsText(item.tags))['Trạng thái'] || String(item.status || 'Chưa rõ'); }

  function categoryOf(key, item) {
    const t = String(item.type || parseTags(tagsText(item.tags))['Loại'] || '');
    if (/quân sự|quân chính|quân vụ|binh chủng/i.test(t)) return 'Quân sự';
    if (/dân sinh|dân chính/i.test(t)) return 'Dân sinh';
    if (/phòng thủ|phòng ngự|thành phòng/i.test(t)) return 'Phòng thủ';
    if (/kinh tế|thương nghiệp/i.test(t)) return 'Kinh tế';
    if (/điểm tài nguyên|tài nguyên|sản vật|mỏ|rừng|ngư trường/i.test(t)) return 'Điểm tài nguyên';
    for (const c of CATEGORIES) if (t.toLowerCase().indexOf(c.toLowerCase()) >= 0) return c;
    return t || 'Khác';
  }

  function locationOf(item) { return parseTags(tagsText(item.tags))['Vị trí'] || String(item.location || 'Chưa phân khu'); }

  function quantOf(item) {
    const text = effectText(item.effects);
    const m = text.match(/(?:Sản lượng|Đầu ra)\s*[:：]\s*([^\n]+)/i);
    if (m) return m[1].trim();
    return text.split('\n').map((x) => x.trim()).filter(Boolean)[0] || '';
  }

  function collectDomains(stat) {
    const out = [];
    if (!stat || !stat.protagonist || !stat.protagonist.assets) return out;
    const assets = stat.protagonist.assets;
    if (typeof assets !== 'object') return out;

    const names = myNames(stat);
    const authMap = authorityMapOf(stat);
    const byName = new Map();
    const push = (name, asset, parent, nested, container) => {
      if (byName.has(name)) {
        const cur = byName.get(name);
        if (!cur.parentName && parent) cur.parentName = parent;
        return;
      }
      const tags = parseTags(tagsText(asset.tags));
      const proto = String(tags['Loại hình thỏa thuận'] || '').trim();
      const rec = {
        name, asset,
        container: !!container,
        nested: !!nested,
        parentName: String(tags['Tài sản cấp trên'] || '').trim() || String(parent || '').trim(),
        own: container ? 'self' : ownershipOf(asset, names),
        proto,
        auth: authMap.get(name) || null,
      };
      if (rec.own === 'other' && !/thụ phong|sắc phong|phân phong|phụ dung|phiên thuộc|thái ấp/i.test(proto) && rec.auth) {
        rec.own = 'governed';
      }
      byName.set(name, rec);
      out.push(rec);
    };

    for (const name of Object.keys(assets)) {
      const a = assets[name];
      if (!a || typeof a !== 'object') continue;
      if (isDomainAsset(a)) push(name, a, '', false, false);
      else if (isContainerAsset(a)) push(name, a, '', false, true);
    }

    for (const name of Object.keys(assets)) {
      const a = assets[name];
      if (!a || typeof a !== 'object') continue;
      for (const { key, item } of nestedDomainsOf(a)) push(key, item, name, true, false);
    }

    return out;
  }

  /** Trực thuộc / Đại quản / Cấp dưới / Phụ thuộc / Thụ phong / Ngoại lai / Vùng chứa / Chỉ khối */
  function relationOf(d) {
    if (d.fromBlock) return 'Chỉ khối';
    if (d.container) return 'Vùng chứa';
    if (d.own === 'governed') return 'Đại quản';
    if (d.nested) return d.own === 'other' ? 'Thụ phong' : 'Phụ thuộc';
    if (d.own === 'other') {
      if (d.parentName && /thụ phong|sắc phong|phân phong|phụ dung|phiên thuộc|thái ấp/i.test(String(d.proto || ''))) return 'Thụ phong';
      return d.parentName ? 'Thụ phong' : 'Ngoại lai';
    }
    return d.parentName ? 'Cấp dưới' : 'Trực thuộc';
  }

  function orderDomains(list) {
    const byName = new Map(list.map((d) => [d.name, d]));
    const kids = new Map();
    const roots = [];
    for (const d of list) {
      const p = d.parentName && byName.get(d.parentName);
      if (p && p !== d) {
        if (!kids.has(p.name)) kids.set(p.name, []);
        kids.get(p.name).push(d);
      } else {
        roots.push(d);
      }
    }
    const RANK = { 'Trực thuộc': 0, 'Đại quản': 1, 'Vùng chứa': 2, 'Cấp dưới': 3, 'Phụ thuộc': 4, 'Thụ phong': 5, 'Ngoại lai': 6, 'Chỉ khối': 7 };
    const rankOf = (d) => (RANK[d.relation] == null ? 9 : RANK[d.relation]);
    const sortKids = (arr) => arr.sort((a, b) => {
      const r = rankOf(a) - rankOf(b);
      if (r) return r;
      const t = ((b.tier && b.tier.n) || 0) - ((a.tier && a.tier.n) || 0);
      if (t) return t;
      return String(a.name).localeCompare(String(b.name), 'vi');
    });

    const ordered = [];
    const seen = new Set();
    const walk = (d, depth) => {
      if (seen.has(d.name)) return;
      seen.add(d.name);
      d.depth = depth;
      ordered.push(d);
      sortKids(kids.get(d.name) || []).forEach((k) => walk(k, depth + 1));
    };
    sortKids(roots).forEach((r) => walk(r, 0));
    for (const d of list) if (!seen.has(d.name)) { d.depth = 0; ordered.push(d); }
    return ordered;
  }

  /* ------------------------------------------- Thang 8 bậc quy mô & Chuẩn hóa chỉ số */
  const TIERS = [
    { n: 1, name: 'Thôn Trang', value: '2-5 triệu Z', slot: 6, base: '+500 nghìn Z/tháng', delta: '250 nghìn Z', lv: 'Đệ Nhị Giai Lv.5–8', alias: ['Thôn Trang', 'Thôn Làng', 'Trang Viên'] },
    { n: 2, name: 'Thôn Trấn Nhỏ', value: '15-30 triệu Z', slot: 10, base: '+2 triệu Z/tháng', delta: '1 triệu Z', lv: 'Đệ Tam Giai Lv.9–12', alias: ['Thôn Trấn Nhỏ', 'Thôn Trấn'] },
    { n: 3, name: 'Thị Trấn Trung Bình', value: '100-200 triệu Z', slot: 18, base: '+10 triệu Z/tháng', delta: '5 triệu Z', lv: 'Đệ Tam Giai Lv.9–12', alias: ['Thị Trấn Trung Bình', 'Thị Trấn'] },
    { n: 4, name: 'Thành Phố Lớn', value: '600 triệu-1,2 tỷ Z', slot: 30, base: '+35 triệu Z/tháng', delta: '17,5 triệu Z', lv: 'Đệ Tứ Giai Lv.13–16', alias: ['Thành Phố Lớn', 'Thành Phố'] },
    { n: 5, name: 'Siêu Đô Thị', value: '3,5-6 tỷ Z', slot: 45, base: '+150 triệu Z/tháng', delta: '75 triệu Z', lv: 'Đệ Tứ Giai Lv.13–16', alias: ['Siêu Đô Thị', 'Đại Đô Thị'] },
    { n: 6, name: 'Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc', value: '20-40 tỷ Z', slot: 60, slotPlus: true, base: '+1 tỷ Z/tháng', delta: '500 triệu Z', lv: 'Đệ Ngũ Giai Lv.17–20', alias: ['Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc', 'Hành Tỉnh Đế Quốc', 'Hành Tỉnh', 'Tiểu Quốc'] },
    { n: 7, name: 'Đại Quốc', value: '100-200 tỷ Z', slot: 90, slotPlus: true, base: '+6 tỷ Z/tháng', delta: '3 tỷ Z', lv: 'Đệ Lục Giai Lv.21–24', alias: ['Đại Quốc', 'Đế Quốc Bản Thổ', 'Toàn Cõi Đế Quốc'] },
    { n: 8, name: 'Vị Diện', value: '500-1.000 tỷ Z', slot: 120, slotPlus: true, base: '+30 tỷ Z/tháng', delta: '15 tỷ Z', lv: 'Đệ Thất Giai Lv.25–28', requirement: 'Có quyền bính vị diện', alias: ['Vị Diện'] },
  ];

  function tierSlots(tier) {
    return String(tier.slot) + (tier.slotPlus ? '+' : '');
  }

  function tierDetails(tier) {
    return 'Định giá ' + tier.value + ' · Khối hiệu chỉnh Δ ' + tier.delta + ' · Ngưỡng thực lực ' + tier.lv
      + (tier.requirement ? ' · ' + tier.requirement : '');
  }

  function tierOf(txt) {
    const s = String(txt || '').trim().toLowerCase();
    if (!s) return null;
    for (let i = TIERS.length - 1; i >= 0; i -= 1) {
      for (const a of TIERS[i].alias) if (s.indexOf(a.toLowerCase()) >= 0) return TIERS[i];
    }
    return null;
  }

  function aliasConflicts() {
    const out = [];
    for (let hi = TIERS.length - 1; hi >= 0; hi -= 1) {
      for (const a of TIERS[hi].alias) {
        for (let lo = 0; lo < hi; lo += 1) {
          for (const b of TIERS[lo].alias) {
            if (b !== a && b.toLowerCase().indexOf(a.toLowerCase()) >= 0) {
              out.push({ shadow: a, tier: TIERS[hi].name, swallowed: b, owner: TIERS[lo].name });
            }
          }
        }
      }
    }
    return out;
  }

  function tierAudit(msgs) {
    let text = '';
    for (let i = (msgs || []).length - 1; i >= 0 && text.length < 40000; i -= 1) {
      text += mesText(msgs[i]);
    }
    const low = text.toLowerCase();
    const names = TIERS.map((t) => t.name);
    const found = [];
    for (const t of TIERS) {
      if (low.indexOf(t.name.toLowerCase()) >= 0) found.push(t.name);
    }
    const order = found
      .map((n) => names.indexOf(n))
      .filter((i) => i >= 0)
      .sort((a, b) => a - b);
    const inOrder = order.every((v, i) => i === 0 || v > order[i - 1]);
    return {
      total: TIERS.length,
      matched: found.length,
      matchedNames: found,
      inOrder,
      slots: TIERS.map((t) => t.slot),
    };
  }

  const WORD_SCORE = [
    [['Tuyệt hảo', 'Thái bình', 'Phồn vinh', 'An định', 'An ổn', 'Yên bình'], 86],
    [['Tốt đẹp', 'Khá tốt', 'Tạm ổn', 'Bình ổn', 'Ổn định'], 68],
    [['Dao động', 'Bình thường', 'Trung bình', 'Tạm được', 'Biến động'], 48],
    [['Bất ổn', 'Hỗn loạn nhẹ', 'Căng thẳng', 'Eo hẹp', 'Sa sút'], 34],
    [['Hỗn loạn', 'Nguy cấp', 'Sụp đổ', 'Phản loạn', 'Dân biến'], 18],
  ];

  const STOCK_LEVELS = ['Dồi dào', 'Đầy đủ', 'Khẩn cấp', 'Tuyệt lương'];

  function scoreOf(v) {
    const n = numberOf(v);
    if (n != null && n > 0 && n <= 100) return Math.round(n);
    const s = String(v || '').toLowerCase();
    for (const [words, score] of WORD_SCORE) {
      for (const w of words) if (s.indexOf(w.toLowerCase()) >= 0) return score;
    }
    return null;
  }

  function stockLevel(v) {
    const s = String(v || '').trim().toLowerCase();
    if (!s) return { i: 0, name: '—' };
    if (s.indexOf('tuyệt') >= 0) return { i: 1, name: 'Tuyệt lương' };
    if (s.indexOf('khẩn') >= 0 || s.indexOf('thiếu') >= 0) return { i: 2, name: 'Khẩn cấp' };
    if (s.indexOf('đầy đủ') >= 0 || s.indexOf('ổn') >= 0) return { i: 3, name: 'Đầy đủ' };
    if (s.indexOf('dồi dào') >= 0 || s.indexOf('sung túc') >= 0) return { i: 4, name: 'Dồi dào' };
    return { i: 3, name: 'Đầy đủ' };
  }

  function stockOf(v) {
    const base = stockLevel(v);
    const n = numberOf(v);
    if (n == null || (String(v).length > 4 && /dồi|đầy|khẩn|tuyệt/i.test(String(v)))) return base;
    return {
      i: n >= 75 ? 4 : n >= 45 ? 3 : n >= 20 ? 2 : 1,
      name: n >= 75 ? 'Dồi dào' : n >= 45 ? 'Đầy đủ' : n >= 20 ? 'Khẩn cấp' : 'Tuyệt lương',
      num: n,
    };
  }

  function mergedGov(asset, block) {
    const g = parseGovernance(asset || {});
    const b = block || {};
    const pick = (a, c) => (a !== '' && a != null ? a : (c == null ? '' : c));
    const vault = b.treasury ? moneyOf(b.treasury) : null;
    const net = b.netMonthly ? moneyOf(b.netMonthly) : null;
    return {
      order: pick(g.order, b.order),
      morale: pick(g.morale, b.morale),
      supplies: pick(g.supplies, b.supplies),
      population: pick(g.population, b.population),
      trade: pick(g.trade, b.trade),
      treasury: g.treasury != null ? g.treasury : (vault ? vault.n : null),
      currency: g.currency || (vault ? vault.unit : '') || b.currency || '',
      netMonthly: g.netMonthly != null ? g.netMonthly : (net ? net.n : null),
      settleDate: g.settleDate || '',
      valuation: g.valuation,
      totalSpace: g.totalSpace || 0,
      freeSpace: g.freeSpace || 0,
      descBody: g.descBody,
      govMode: b.govMode || '',
      status: b.status || '',
    };
  }

  function buildLedger() {
    const stat = resolveState();
    const msgs = getMessages();
    const history = buildHistory(msgs);
    const buildInfo = buildInfoAll();
    const blocks = latestDomainBlocks(msgs);
    const reports = latestReports(msgs);
    const plans = latestPlans(msgs);
    const msgIdx = Math.max(lastStateIdx, msgs.length - 1, 0);

    const out = collectDomains(stat).map((d) => {
      const items = normalizeInner(d.asset.internal_assets)
        .filter(({ item }) => !isDomainAsset(item))
        .map(({ key, item }) => {
          const info = buildInfoOf(buildInfo, key) || {};
          const tags = parseTags(tagsText(item.tags));
          const effects = effectLinesOf(item);
          const outLine = effects.find((e) => /^(sản lượng|sản phẩm|đầu ra)/i.test(e.k));
          return {
            name: key, domain: d.name,
            category: categoryOf(key, item),
            status: statusOf(item),
            location: locationOf(item),
            quality: String(item.quality || tags['Phẩm chất'] || ''),
            mode: String(tags['Chế độ'] || tags['Mô thức'] || ''),
            quantity: item.quantity == null ? '' : String(item.quantity),
            quant: quantOf(item),
            output: outLine ? outLine.v : '',
            effects,
            space: String(item.total_occupied_space || item.total_space || ''),
            cost: info.cost || '', span: info.span || '', brief: info.brief || '',
            events: (history.byName[key] || []).slice(-8),
            desc: String(item.description || ''),
          };
        });
      const block = blocks[d.name] || null;
      const meta = parseDomainMeta(d.asset);
      return {
        name: d.name, items, info: block,
        report: reports.byDomain[d.name] || null,
        gov: mergedGov(d.asset, block), meta,
        tier: tierOf(meta.tierText || (block && block.tierText)),
        parentName: d.parentName || '',
        nested: !!d.nested,
        container: !!d.container,
        own: d.own || 'unmarked',
        proto: d.proto || '',
        auth: d.auth || null,
      };
    });

    const known = new Set(out.map((d) => d.name));
    let fromBlocksOnly = 0;
    for (const name of Object.keys(blocks)) {
      if (known.has(name)) continue;
      const block = blocks[name];
      out.push({
        name, items: [], info: block, fromBlock: true,
        report: reports.byDomain[name] || null,
        gov: mergedGov(null, block),
        meta: { tierText: block.tierText, faction: block.faction, owner: '', govMode: block.govMode, landState: block.status },
        tier: tierOf(block.tierText),
      });
      fromBlocksOnly += 1;
    }
    if (fromBlocksOnly && !out.some((d) => d.items.length)) lastStateSource = 'Khối tổng quan';

    const merged = mergeStore(out, msgIdx);
    const restored = restoreFromStore(merged.store, merged.liveNames, blocks);
    if (restored.length) {
      out.push(...restored);
      if (!out.some((d) => d.items.length && !d.fromStore)) lastStateSource = 'Kho hồ sơ';
    }

    const removedNames = new Set();
    for (const n of Object.keys(history.byName)) {
      if (history.byName[n].some((e) => e.kind === 'remove')) removedNames.add(n);
    }
    for (const d of out) {
      if (!d.gov) d.gov = mergedGov(null, d.info);
      if (!d.tier) d.tier = tierOf(d.meta && d.meta.tierText);
      for (const it of d.items) if (it.missing) it.removed = removedNames.has(it.name);
    }

    for (const d of out) {
      d.relation = relationOf(d);
      if (d.parentName) {
        const p = out.find((x) => x.name === d.parentName);
        if (!p || p === d) { d.orphanParent = d.parentName; d.parentName = ''; d.relation = relationOf(d); }
      }
    }
    const tree = orderDomains(out);

    const fromSnapshot = lastStateSource === 'Ảnh chụp lưu trữ';
    if (fromSnapshot) {
      for (const d of out) {
        for (const it of d.items) {
          if (!it.fromStore) { it.fromSnapshot = true; it.archived = true; }
        }
      }
    }

    return {
      domains: tree,
      plans,
      reports,
      patchCount: history.count,
      msgCount: msgs.length,
      hasStat: !!stat || out.length > 0,
      store: merged.store,
      storeTouched: merged.touched,
      stateIdx: msgIdx,
    };
  }

  /* ---------------------------------------------------------- Ghi chú */
  const NOTES_KEY = '_fiefLedgerNotes';

  function readNotes() {
    const vars = readChatVars();
    return vars && vars[NOTES_KEY] && typeof vars[NOTES_KEY] === 'object' ? vars[NOTES_KEY] : {};
  }

  function writeNote(key, text) {
    const notes = readNotes();
    if (text) notes[key] = text; else delete notes[key];
    const ok = writeChatVars({ [NOTES_KEY]: notes });
    if (!ok) { try { host.localStorage.setItem('fief-ledger-notes-' + currentChatId(), JSON.stringify(notes)); } catch (e) { /* Bỏ qua */ } }
    return ok;
  }

  function readNotesFallback() {
    if (readChatVars()) return readNotes();
    try { const raw = host.localStorage.getItem('fief-ledger-notes-' + currentChatId()); if (raw) return JSON.parse(raw); } catch (e) { /* Bỏ qua */ }
    return {};
  }

  /* ============================================================== Giao diện CSS */
  const CSS = `
  #fief-ledger-root {
    --fl-accent: #d4af5a;
    --fl-accent-rgb: 212,175,90;
    --fl-bg: #0e0c07;
    --fl-bg2: #12100a;
    --fl-surface: #17140e;
    --fl-surface2: #1d1912;
    --fl-line: rgba(var(--fl-accent-rgb),0.13);
    --fl-line2: rgba(var(--fl-accent-rgb),0.26);
    --fl-text: #ece2cc;
    --fl-text-rgb: 236,226,204;
    --fl-bright: #f6eed8;
    --fl-dim: rgba(var(--fl-text-rgb),0.56);
    --fl-dimmer: rgba(var(--fl-text-rgb),0.30);
    --fl-star1: #57482f;
    --fl-star2: #2c2318;
    --fl-star3: #171208;
    --fl-star4: #0c0a06;
    --fl-crest1: #e0c588;
    --fl-crest2: #c7a453;
    --fl-crest3: #8c733c;
    --fl-ok: #8fbf7a;
    --fl-warn: #dcbe6a;
    --fl-bad: #d47f6c;
    --fl-plan: #8fa9cf;
    --fl-serif: "Noto Serif", "Georgia", "Times New Roman", serif;
    --fl-num: "Optima", "Palatino Linotype", "Georgia", serif;
    --fl-fs: 1;
    position: fixed; inset: 0; z-index: 2147483000;
    pointer-events: none;
    isolation: isolate;
  }

  #fief-ledger-root.fl-contrast {
    --fl-dim: rgba(var(--fl-text-rgb), 0.84);
    --fl-dimmer: rgba(var(--fl-text-rgb), 0.62);
    --fl-line: rgba(var(--fl-accent-rgb), 0.20);
    --fl-line2: rgba(var(--fl-accent-rgb), 0.38);
  }
  #fief-ledger-root.fl-font-serif {
    --fl-serif: "Noto Serif", "Georgia", "Times New Roman", serif;
  }
  #fief-ledger-root.fl-font-hei {
    --fl-serif: "Noto Sans", "Segoe UI", "Roboto", sans-serif;
  }
  #fief-ledger-root.fl-font-sans {
    --fl-serif: "Inter", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  }
  #fief-ledger-root.fl-font-sys {
    --fl-serif: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  }
  #fief-ledger-root.fl-light #fief-ledger-star {
    box-shadow:
      0 10px 26px rgba(0,0,0,0.20), 0 2px 6px rgba(0,0,0,0.12),
      inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -3px 8px rgba(0,0,0,0.10),
      0 0 0 1px rgba(var(--fl-accent-rgb),0.45), 0 0 18px rgba(var(--fl-accent-rgb),0.16);
  }
  #fief-ledger-root.fl-light #fief-ledger-star:hover {
    box-shadow:
      0 14px 32px rgba(0,0,0,0.26), 0 2px 6px rgba(0,0,0,0.12),
      inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -3px 8px rgba(0,0,0,0.10),
      0 0 0 1px var(--fl-accent), 0 0 26px rgba(var(--fl-accent-rgb),0.40);
  }
  #fief-ledger-root.fl-light .fl-btn.ghost:hover,
  #fief-ledger-root.fl-light .fl-close2:hover,
  #fief-ledger-root.fl-light .fl-dr-x:hover { color: #14100a; }
  #fief-ledger-root.fl-light .fl-metric .fl-meter,
  #fief-ledger-root.fl-light .fl-pips s,
  #fief-ledger-root.fl-light .fl-space-bar { background: rgba(0,0,0,0.10); }

  /* ================= Sao nổi ================= */
  #fief-ledger-star {
    position: fixed; right: 18px; top: 32%;
    width: 58px; height: 58px; padding: 0; border: 0;
    display: flex; align-items: center; justify-content: center;
    z-index: 99998; cursor: grab; border-radius: 50%;
    background: radial-gradient(circle at 32% 26%, var(--fl-star1) 0%, var(--fl-star2) 42%, var(--fl-star3) 76%, var(--fl-star4) 100%);
    box-shadow:
      0 12px 34px rgba(0,0,0,0.74), 0 2px 8px rgba(0,0,0,0.55),
      inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -3px 8px rgba(0,0,0,0.62),
      0 0 0 1px rgba(var(--fl-accent-rgb),0.5), 0 0 20px rgba(var(--fl-accent-rgb),0.14);
    transition: transform .18s cubic-bezier(.3,1.4,.5,1), box-shadow .22s ease;
    touch-action: none; user-select: none; -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    pointer-events: auto;
  }
  #fief-ledger-star::after {
    content: ""; position: absolute; inset: 5px; border-radius: 50%;
    border: 1px solid rgba(var(--fl-accent-rgb),0.14); pointer-events: none;
  }
  #fief-ledger-star:hover {
    transform: translateY(-1px) scale(1.05);
    box-shadow: 0 16px 40px rgba(0,0,0,0.80), 0 2px 8px rgba(0,0,0,0.55),
      inset 0 1px 0 rgba(255,255,255,0.20), inset 0 -3px 8px rgba(0,0,0,0.62),
      0 0 0 1px var(--fl-accent), 0 0 30px rgba(var(--fl-accent-rgb),0.44);
  }
  #fief-ledger-star.fl-dragging { cursor: grabbing; transition: none; }
  #fief-ledger-star.fl-flash { animation: fl-flash 1s ease-out; }
  @keyframes fl-flash {
    0%   { box-shadow: 0 12px 34px rgba(0,0,0,.74), 0 0 0 1px var(--fl-accent), 0 0 52px 6px rgba(var(--fl-accent-rgb),.8); }
    100% { box-shadow: 0 12px 34px rgba(0,0,0,.74), 0 0 0 1px rgba(var(--fl-accent-rgb),.5), 0 0 20px rgba(var(--fl-accent-rgb),.14); }
  }
  #fief-ledger-star svg {
    width: 34px; height: 34px; display: block; pointer-events: none;
    filter: drop-shadow(0 2px 3px rgba(0,0,0,0.85)) drop-shadow(0 0 6px rgba(var(--fl-accent-rgb),0.26));
  }
  #fief-ledger-star .fl-star-face { fill: var(--fl-accent); }
  #fief-ledger-star .fl-star-edge { fill: none; stroke: rgba(0,0,0,0.62); stroke-width: 1.6; stroke-linejoin: round; }
  #fief-ledger-star .fl-star-hi { fill: rgba(255,255,255,0.32); }
  #fief-ledger-star.fl-dim .fl-star-face { fill: rgba(var(--fl-accent-rgb),0.28); }
  #fief-ledger-star .fl-badge {
    position: absolute; top: -5px; right: -5px; min-width: 20px; height: 20px; padding: 0 5px;
    border-radius: 10px; background: var(--fl-accent); color: rgba(0,0,0,0.82);
    font: 700 11px/20px system-ui, sans-serif; text-align: center;
    box-shadow: 0 2px 8px rgba(0,0,0,0.7), 0 0 0 1.5px rgba(12,10,6,0.9);
    display: none; pointer-events: none;
  }
  #fief-ledger-star .fl-badge.on { display: block; }

  /* ================= Toàn màn hình ================= */
  #fief-ledger-screen {
    position: fixed; inset: 0; z-index: 99999; display: none;
    flex-direction: column;
    background-color: var(--fl-bg);
    background-image:
      radial-gradient(1100px 520px at 12% -8%, rgba(var(--fl-accent-rgb),0.075), transparent 62%),
      radial-gradient(880px 460px at 104% 4%, rgba(122,96,180,0.045), transparent 60%);
    font-family: var(--fl-serif);
    color: var(--fl-text); -webkit-font-smoothing: antialiased;
    opacity: 0; transform: scale(.995);
    transition: opacity .2s ease, transform .2s ease;
    width: 100%; height: 100%;
    overflow: hidden;
    pointer-events: auto;
    isolation: isolate;
  }
  #fief-ledger-screen.on { display: flex; pointer-events: auto; }
  #fief-ledger-screen.vis { opacity: 1; transform: none; }

  /* ---- Thanh trên cùng ---- */
  .fl-top {
    flex: none; display: flex; align-items: center; gap: 18px;
    padding: 12px 26px; background: var(--fl-bg2);
    border-bottom: 1px solid var(--fl-line);
  }
  .fl-brand { display: flex; align-items: baseline; gap: 10px; }
  .fl-brand b {
    font-size: calc(16px * var(--fl-fs, 1)); letter-spacing: 3px; color: var(--fl-accent); font-weight: 700;
    text-shadow: 0 0 22px rgba(var(--fl-accent-rgb),0.28);
  }
  .fl-brand em {
    font-style: normal; font-size: calc(9px * var(--fl-fs, 1)); letter-spacing: 2.2px;
    color: var(--fl-dimmer); text-transform: uppercase;
  }
  .fl-domsel { display: flex; gap: 6px; margin-left: 6px; flex-wrap: wrap; align-content: flex-start;
    max-height: 58px; overflow-y: auto; }
  .fl-domchip {
    cursor: pointer; font-size: calc(11.5px * var(--fl-fs, 1)); letter-spacing: .5px; padding: 4px 10px;
    border-radius: 2px; color: var(--fl-dimmer); border: 1px solid transparent;
    transition: all .15s ease;
  }
  .fl-domchip:hover { color: var(--fl-text); border-color: var(--fl-line); }
  .fl-domchip.on { color: var(--fl-accent); border-color: var(--fl-line2); background: rgba(var(--fl-accent-rgb),0.08); }
  .fl-domchip.other { opacity: .62; }
  .fl-domchip.other.on { opacity: 1; }
  .fl-domchip.box { letter-spacing: 1.2px; color: rgba(var(--fl-accent-rgb),0.78); }
  .fl-domchip em {
    font-style: normal; margin-left: 5px; font-size: calc(9.5px * var(--fl-fs, 1));
    letter-spacing: .4px; color: var(--fl-dimmer);
  }
  .fl-domchip.on em { color: rgba(var(--fl-accent-rgb),0.72); }
  .fl-dombr { text-decoration: none; margin-right: 4px; color: var(--fl-line2); }
  .fl-crumb {
    display: flex; align-items: center; gap: 4px; margin-left: 8px; flex-wrap: wrap;
    font-size: calc(11.5px * var(--fl-fs, 1)); color: var(--fl-dimmer);
  }
  .fl-crumb b { cursor: pointer; font-weight: 400; letter-spacing: .4px; }
  .fl-crumb b:hover { color: var(--fl-text); }
  .fl-crumb b.on { color: var(--fl-accent); }
  .fl-crumb s { text-decoration: none; color: var(--fl-line2); }
  .fl-subrow { cursor: pointer; transition: background .15s ease; }
  .fl-subrow:hover { background: rgba(var(--fl-accent-rgb), 0.05); }
  .fl-subup {
    font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dimmer);
    padding: 5px 2px 8px; border-bottom: 1px dashed var(--fl-line); margin-bottom: 4px;
  }
  .fl-subup:hover { color: var(--fl-accent); }
  .fl-more { color: var(--fl-line2); margin-left: 3px; }
  .fl-top-r { margin-left: auto; display: flex; align-items: center; gap: 10px; }
  .fl-btn {
    cursor: pointer; border: 1px solid var(--fl-line2); background: rgba(var(--fl-accent-rgb),0.07);
    color: var(--fl-bright); font: inherit; font-size: calc(12px * var(--fl-fs, 1)); letter-spacing: 1px;
    padding: 6px 13px; border-radius: 2px; transition: all .16s ease;
  }
  .fl-btn:hover { background: rgba(var(--fl-accent-rgb),0.18); border-color: var(--fl-accent); }
  .fl-btn:active { transform: translateY(1px); }
  .fl-btn.ghost { background: transparent; border-color: var(--fl-line); color: var(--fl-dim); }
  .fl-btn.ghost:hover { color: #fff; border-color: var(--fl-line2); }
  .fl-switch {
    display: flex; align-items: center; gap: 6px; font-size: calc(11.5px * var(--fl-fs, 1));
    color: var(--fl-dim); cursor: pointer; user-select: none; letter-spacing: .4px;
  }
  .fl-switch input { accent-color: var(--fl-accent); width: 13px; height: 13px; cursor: pointer; }

  .fl-settings {
    flex: 1; min-height: 0; display: none;
    flex-direction: column; background: var(--fl-bg);
    pointer-events: auto;
  }
  .fl-settings.on { display: flex; }
  @keyframes fl-set-in {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: none; }
  }
  .fl-set-top {
    display: flex; align-items: center; gap: 14px;
    padding: 9px 16px; border-bottom: 1px solid var(--fl-line);
    background: var(--fl-bg2); flex: none;
  }
  .fl-set-title {
    font-family: var(--fl-serif); font-size: calc(14px * var(--fl-fs, 1)); letter-spacing: 2.5px;
    color: var(--fl-accent); flex: none;
  }
  .fl-set-tabs { display: flex; gap: 4px; overflow-x: auto; }
  .fl-set-tabs::-webkit-scrollbar { display: none; }
  .fl-set-tab {
    cursor: pointer; font-size: calc(12px * var(--fl-fs, 1)); letter-spacing: .8px; padding: 5px 12px;
    color: var(--fl-dimmer); border: 1px solid transparent; border-radius: 2px;
    white-space: nowrap; transition: all .15s ease;
  }
  .fl-set-tab:hover { color: var(--fl-text); border-color: var(--fl-line); }
  .fl-set-tab.on { color: var(--fl-accent); border-color: var(--fl-line2); background: rgba(var(--fl-accent-rgb),0.10); }
  .fl-set-body { flex: 1; overflow-y: auto; padding: 18px 20px 40px; }
  .fl-pane { display: none; }
  .fl-pane.on { display: block; }

  .fl-sec { margin-bottom: 22px; }
  .fl-sec-h {
    display: flex; align-items: baseline; gap: 9px; margin-bottom: 10px;
    font-size: calc(11.5px * var(--fl-fs, 1)); letter-spacing: 1.6px; color: var(--fl-dim);
  }
  .fl-sec-h em {
    font-style: normal; font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: .6px; color: var(--fl-dimmer);
  }
  .fl-sec-h span { flex: 1; height: 1px; background: var(--fl-line); }
  .fl-sec-note { font-size: calc(11px * var(--fl-fs, 1)); line-height: 1.75; color: var(--fl-dimmer); margin-top: 9px; }
  .fl-fsrow { display: flex; align-items: center; gap: 12px; padding: 2px 0; }
  .fl-fsrow input[type=range] { flex: 1; accent-color: var(--fl-accent); cursor: pointer; }
  .fl-fsrow b {
    font-size: calc(12px * var(--fl-fs, 1)); color: var(--fl-accent);
    min-width: 46px; text-align: right; font-variant-numeric: tabular-nums;
  }

/* Kho lưu trữ */
.fl-arch-dom {
  font-size: calc(11px * var(--fl-fs, 1));
  letter-spacing: .08em;
  color: var(--fl-dimmer);
  margin: 14px 0 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--fl-line);
}
.fl-arch-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 7px;
  font-size: calc(12.5px * var(--fl-fs, 1));
}
.fl-arch-row:hover { background: rgba(212, 175, 90, .05); }
.fl-arch-nm { flex: 1 1 auto; color: var(--fl-ink); }
.fl-arch-tag {
  flex: 0 0 auto;
  font-size: calc(10px * var(--fl-fs, 1));
  color: var(--fl-dimmer);
  border: 1px solid var(--fl-line);
  border-radius: 4px;
  padding: 1px 5px;
}
.fl-arch-tag.live {
  color: rgba(212, 175, 90, .9);
  border-color: rgba(212, 175, 90, .35);
}
.fl-arch-act { flex: 0 0 auto; display: flex; gap: 6px; }
.fl-mini {
  font: inherit;
  font-size: calc(11px * var(--fl-fs, 1));
  padding: 3px 9px;
  border-radius: 5px;
  cursor: pointer;
  background: transparent;
  color: var(--fl-dim);
  border: 1px solid var(--fl-line);
  transition: color .14s, border-color .14s, background .14s;
}
.fl-mini:hover { color: var(--fl-ink); border-color: rgba(212, 175, 90, .45); }
.fl-mini.danger {
  color: #e08a6a;
  border-color: rgba(224, 138, 106, .5);
  background: rgba(224, 138, 106, .1);
}

  /* ---- Nhật ký đọc ---- */
  .fl-logbar { display: flex; gap: 8px; margin-bottom: 8px; }
  .fl-logbar .fl-btn { padding: 4px 11px; font-size: calc(11px * var(--fl-fs, 1)); letter-spacing: .6px; }
  .fl-log {
    max-height: 300px; overflow-y: auto; padding: 2px;
    border: 1px solid var(--fl-line); border-radius: 2px;
    background: rgba(0,0,0,0.30);
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    -webkit-overflow-scrolling: touch;
  }
  .fl-log-row {
    font-size: calc(10.5px * var(--fl-fs, 1)); line-height: 1.6; padding: 4px 7px;
    color: var(--fl-dim); white-space: pre-wrap; word-break: break-word;
    border-bottom: 1px solid rgba(var(--fl-accent-rgb),0.07);
    user-select: text; -webkit-user-select: text;
  }
  .fl-log-row:last-child { border-bottom: 0; }
  .fl-log-row b { color: var(--fl-accent); font-weight: 600; }
  .fl-log-row i { color: var(--fl-bright); font-style: normal; }
  .fl-log-row u { color: var(--fl-text); text-decoration: none; }
  .fl-log-row em {
    display: block; margin-top: 2px; font-style: normal;
    font-size: calc(10px * var(--fl-fs, 1)); color: var(--fl-dimmer);
  }
  .fl-log-row em.fl-log-num { color: var(--fl-dim); margin-top: 1px; }
  .fl-log-row.err { color: #e8816f; border-bottom-color: rgba(232,129,111,0.22); }
  .fl-log-row.err b, .fl-log-row.err em { color: #e8816f; }
  .fl-log-empty { padding: 14px 8px; text-align: center; font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dimmer); }

  /* ---- Bảng màu ---- */
  .fl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(126px, 1fr)); gap: 9px; max-width: 660px; }
  .fl-opt {
    position: relative; display: flex; align-items: center; gap: 8px;
    padding: 7px 9px; cursor: pointer; border-radius: 2px;
    border: 1px solid var(--fl-line); background: rgba(var(--fl-text-rgb),0.025);
    transition: all .15s ease; min-width: 0;
  }
  .fl-opt:hover { border-color: var(--fl-line2); background: rgba(var(--fl-accent-rgb),0.08); }
  .fl-opt.on { border-color: var(--fl-accent); background: rgba(var(--fl-accent-rgb),0.13); }
  .fl-opt u {
    text-decoration: none; font-size: calc(11.5px * var(--fl-fs, 1)); letter-spacing: .4px;
    color: var(--fl-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .fl-opt.on u { color: var(--fl-text); }
  .fl-sw {
    position: relative; width: 20px; height: 20px; padding: 0; flex: none;
    border-radius: 50%; border: 1px solid rgba(0,0,0,0.45);
    background: var(--sw, var(--fl-accent));
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.22);
    transition: box-shadow .16s ease;
  }
  .fl-opt.on .fl-sw::after {
    content: ""; position: absolute; left: 50%; top: 50%;
    width: 3.5px; height: 7px; margin: -5.5px 0 0 -1.8px;
    border-right: 1.8px solid rgba(0,0,0,0.66);
    border-bottom: 1.8px solid rgba(0,0,0,0.66);
    transform: rotate(42deg);
    filter: drop-shadow(0 1px 0 rgba(255,255,255,0.3));
  }
  .fl-sw-custom {
    overflow: hidden; background:
      conic-gradient(#d16a5c, #d4af5a, #9cb56a, #6ec2a0, #63a8b8, #7d9bd6, #b184c9, #d16a5c);
  }
  .fl-sw-custom input {
    position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px);
    opacity: 0; cursor: pointer; border: 0; padding: 0;
  }
  .fl-sw-auto {
    background: linear-gradient(118deg, var(--fl-accent) 0 45%, var(--fl-surface2) 45% 100%);
    border-color: var(--fl-line2);
  }

  .fl-preview {
    margin-top: 12px; padding: 12px 14px; border-radius: 2px;
    border: 1px solid var(--fl-line2); background: var(--fl-surface);
    display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap;
  }
  .fl-preview b {
    font-family: var(--fl-serif); font-size: calc(15px * var(--fl-fs, 1)); letter-spacing: 1px; color: var(--fl-bright);
  }
  .fl-preview i {
    font-style: normal; font-size: calc(12px * var(--fl-fs, 1)); letter-spacing: .5px; color: var(--fl-dim);
  }
  .fl-preview u {
    text-decoration: none; font-size: calc(15px * var(--fl-fs, 1)); color: var(--fl-accent);
    font-variant-numeric: tabular-nums;
  }
  .fl-close2 {
    width: 28px; height: 28px; display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--fl-dimmer); font-size: calc(20px * var(--fl-fs, 1)); line-height: 1;
    border-radius: 50%; transition: all .16s ease; border: 1px solid transparent;
  }
  .fl-close2:hover { color: #fff; background: rgba(var(--fl-accent-rgb),0.12); border-color: var(--fl-line); }

  /* ---- Phần đầu lãnh địa ---- */
  .fl-hero {
    flex: none; display: flex; align-items: center; gap: 24px;
    padding: 24px 34px 20px; background: var(--fl-bg);
    border-bottom: 1px solid rgba(var(--fl-accent-rgb),0.06);
  }
  .fl-crest { width: 86px; height: 102px; flex: none; }
  .fl-crest svg { width: 100%; height: 100%; display: block; }
  .fl-hmain { flex: 1; min-width: 0; }
  .fl-hname {
    font-size: calc(28px * var(--fl-fs, 1)); letter-spacing: 1.5px; color: var(--fl-bright); font-weight: 700;
    line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    text-shadow: 0 2px 18px rgba(0,0,0,.6);
  }
  .fl-hsub {
    margin-top: 8px; font-size: calc(11.5px * var(--fl-fs, 1)); letter-spacing: .8px; color: var(--fl-dimmer);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .fl-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 12px; }
  .fl-chip {
    font-size: calc(11px * var(--fl-fs, 1)); letter-spacing: .5px; padding: 3px 9px; border-radius: 2px;
    color: var(--fl-dim); border: 1px solid var(--fl-line); background: rgba(255,255,255,0.012);
  }
  .fl-chip.gold { color: var(--fl-accent); border-color: rgba(var(--fl-accent-rgb),0.38); background: rgba(var(--fl-accent-rgb),0.07); }
  .fl-chip.blue { color: var(--fl-plan); border-color: rgba(143,169,207,0.28); }
  .fl-chip.green { color: var(--fl-ok); border-color: rgba(143,191,122,0.26); }

  /* ---- Thang 7 bậc quy mô ---- */
  .fl-ladder { flex: none; width: 266px; text-align: right; }
  .fl-lad-h { display: flex; align-items: baseline; gap: 8px; justify-content: flex-end; }
  .fl-lad-h i { font-style: normal; font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: 1.4px; color: var(--fl-dimmer); }
  .fl-lad-h b { font-size: calc(14px * var(--fl-fs, 1)); letter-spacing: .8px; color: var(--fl-accent); font-weight: 600; }
  .fl-segs { display: flex; gap: 3px; margin: 9px 0 8px; }
  .fl-seg {
    flex: 1; height: 4px; border-radius: 1px; background: rgba(var(--fl-accent-rgb),0.18);
    position: relative; overflow: hidden;
  }
  .fl-seg.on { background: linear-gradient(90deg, rgba(var(--fl-accent-rgb),0.55), var(--fl-accent)); }
  .fl-seg.cur { box-shadow: 0 0 10px rgba(var(--fl-accent-rgb),0.55); }
  .fl-lad-f { font-size: calc(10.5px * var(--fl-fs, 1)); letter-spacing: .4px; color: var(--fl-dim); }
  .fl-lad-n { font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: .3px; color: var(--fl-dimmer); margin-top: 4px; }

  /* ---- 6 chỉ số cốt lõi ---- */
  .fl-metrics {
    flex: none; display: grid; grid-template-columns: repeat(6, 1fr);
    gap: 1px; background: var(--fl-line);
    border-top: 1px solid var(--fl-line); border-bottom: 1px solid var(--fl-line);
  }
  .fl-metric {
    background: var(--fl-surface);
    padding: 13px 18px 12px; min-width: 0;
  }
  .fl-metric i {
    display: block; font-style: normal; font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: 1.4px;
    color: rgba(var(--fl-accent-rgb),0.6); margin-bottom: 6px;
  }
  .fl-metric b {
    display: block; font-size: calc(20px * var(--fl-fs, 1)); font-weight: 600; color: var(--fl-bright);
    letter-spacing: .3px; line-height: 1.1; font-variant-numeric: tabular-nums;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .fl-metric b u { text-decoration: none; font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dimmer); margin-left: 3px; letter-spacing: 0; }
  .fl-metric b small { font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dimmer); font-weight: 400; margin-left: 4px; letter-spacing: .5px; }
  .fl-metric .fl-meter { height: 2px; margin-top: 9px; background: rgba(255,255,255,0.06); overflow: hidden; }
  .fl-metric .fl-meter s { display: block; height: 100%; text-decoration: none; background: linear-gradient(90deg, rgba(var(--fl-accent-rgb),0.55), var(--fl-accent)); }
  .fl-metric .fl-meter.good s { background: linear-gradient(90deg, rgba(143,191,122,0.5), var(--fl-ok)); }
  .fl-metric .fl-meter.bad s { background: linear-gradient(90deg, rgba(212,127,108,0.5), var(--fl-bad)); }
  .fl-metric .fl-metric-note { margin-top: 9px; font-size: calc(10px * var(--fl-fs, 1)); line-height: 1.2; color: var(--fl-dimmer); letter-spacing: .3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .fl-pips { display: flex; gap: 4px; }
  .fl-box .fl-pips { max-width: 190px; }
  .fl-metric .fl-pips { margin-top: 9px; gap: 3px; }
  .fl-pips s { flex: 1; height: 2px; background: rgba(255,255,255,0.06); text-decoration: none; display: block; }
  .fl-pips s.on { background: var(--fl-accent); }
  .fl-pips.warn s.on { background: var(--fl-warn); }
  .fl-pips.bad s.on { background: var(--fl-bad); }

  /* ---- Thanh tab ---- */
  .fl-tabs {
    flex: none; display: flex; gap: 0; padding: 0 28px;
    border-bottom: 1px solid var(--fl-line); background: var(--fl-bg2);
  }
  .fl-tab {
    padding: 13px 16px 11px; font-size: calc(12.5px * var(--fl-fs, 1)); letter-spacing: 1.4px; color: var(--fl-dimmer);
    cursor: pointer; border-bottom: 2px solid transparent; transition: all .15s ease;
    white-space: nowrap; user-select: none;
  }
  .fl-tab:hover { color: var(--fl-text); }
  .fl-tab.on { color: var(--fl-accent); border-bottom-color: var(--fl-accent); }
  .fl-tab u {
    text-decoration: none; font-size: calc(9.5px * var(--fl-fs, 1)); letter-spacing: 0; margin-left: 5px;
    color: var(--fl-dimmer); font-variant-numeric: tabular-nums;
  }
  .fl-tab.on u { color: rgba(var(--fl-accent-rgb),0.7); }

  /* ---- Khung nội dung ---- */
  .fl-view { flex: 1; overflow-y: auto; overflow-x: hidden; padding: 22px 34px 46px; position: relative; min-width: 0; }
  .fl-view::-webkit-scrollbar { width: 8px; }
  .fl-view::-webkit-scrollbar-thumb { background: rgba(var(--fl-accent-rgb),0.16); border-radius: 4px; }
  .fl-view::-webkit-scrollbar-thumb:hover { background: rgba(var(--fl-accent-rgb),0.3); }

  .fl-sec { margin-bottom: 26px; }
  .fl-sec-h { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
  .fl-sec-h span {
    font-size: calc(11px * var(--fl-fs, 1)); letter-spacing: 2px; color: rgba(var(--fl-accent-rgb),0.82); white-space: nowrap;
  }
  .fl-sec-h s { flex: 1; height: 1px; background: linear-gradient(90deg, var(--fl-line2), transparent); }
  .fl-sec-h em {
    font-style: normal; font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: .6px; color: var(--fl-dimmer);
  }

  /* ---- Thẻ công trình ---- */
  .fl-cards {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 11px;
  }
  .fl-card {
    position: relative; padding: 14px 16px 13px 17px; border-radius: 3px;
    background: var(--fl-surface);
    border: 1px solid var(--fl-line); cursor: pointer;
    transition: border-color .16s ease, transform .16s ease, box-shadow .16s ease;
  }
  .fl-card::before {
    content: ""; position: absolute; left: 0; top: 13px; bottom: 13px; width: 2px;
    background: var(--fl-cat, rgba(var(--fl-accent-rgb),0.5)); opacity: .85;
  }
  .fl-card:hover {
    border-color: rgba(var(--fl-accent-rgb),0.3); transform: translateY(-1px);
    box-shadow: 0 10px 26px rgba(0,0,0,0.42);
  }
  .fl-card-t { display: flex; align-items: center; gap: 8px; }
  .fl-card-t .fl-ic { flex: none; width: 16px; height: 16px; color: var(--fl-cat, var(--fl-accent)); }
  .fl-card-t .fl-ic svg { width: 16px; height: 16px; display: block; }

.fl-dr-act { display: flex; gap: 8px; margin-top: 10px; }
.fl-dr-act .fl-btn { flex: 1 1 auto; }

.fl-archbar { margin: 0 0 10px; }
.fl-arch-bar {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: calc(11px * var(--fl-fs, 1));
  color: var(--fl-dimmer);
  border: 1px solid var(--fl-line);
  border-radius: 999px;
  padding: 3px 11px;
  cursor: pointer;
  transition: color .14s, border-color .14s, background .14s;
}
.fl-arch-bar b { color: var(--fl-accent); font-weight: 600; letter-spacing: .04em; }
.fl-arch-bar:hover { color: var(--fl-ink); border-color: rgba(212, 175, 90, .45); }

/* ---- Nút mở trong khung chat ---- */
.fl-entry {
  display: flex;
  justify-content: flex-end;
  margin: 6px 0 0;
}
.fl-entry-btn {
  font: inherit;
  font-size: calc(11.5px * var(--fl-fs, 1));
  letter-spacing: .04em;
  padding: 5px 13px;
  border-radius: 14px;
  cursor: pointer;
  color: var(--fl-accent);
  border: 1px solid rgba(var(--fl-accent-rgb), .45);
  background: rgba(var(--fl-accent-rgb), .10);
  transition: background .15s, border-color .15s;
}
.fl-entry-btn:hover {
  background: rgba(var(--fl-accent-rgb), .20);
  border-color: rgba(var(--fl-accent-rgb), .7);
}
.fl-entry-btn:active { transform: scale(.97); }

/* ---- Chính thể ---- */
.fl-gov-cur {
  display: flex;
  align-items: baseline;
  gap: 9px;
  margin: 0 0 12px;
  padding: 9px 13px;
  border-radius: 8px;
  border: 1px solid rgba(212, 175, 90, .38);
  background: rgba(212, 175, 90, .09);
}
.fl-gov-cur-l {
  flex: none;
  font-size: calc(10px * var(--fl-fs, 1));
  letter-spacing: .08em;
  color: var(--fl-dimmer);
}
.fl-gov-cur b { font-size: calc(14px * var(--fl-fs, 1)); color: var(--fl-accent); letter-spacing: .03em; }
.fl-gov-cur em { font-style: normal; font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dim); }
.fl-gov-cur-btns {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
}
.fl-gov-sm {
  padding: 3px 10px;
  font-size: calc(11px * var(--fl-fs, 1));
  line-height: 1.5;
}

.fl-gov-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(148px, 1fr));
  gap: 8px;
}
.fl-gov-card {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--fl-line);
  cursor: pointer;
  transition: border-color .15s, background .15s;
}
.fl-gov-card:hover { border-color: rgba(212, 175, 90, .4); background: rgba(212, 175, 90, .05); }
.fl-gov-card.on { border-color: rgba(212, 175, 90, .6); background: rgba(212, 175, 90, .11); }
.fl-gov-card.open { border-color: rgba(212, 175, 90, .55); }
.fl-gov-t { display: flex; align-items: baseline; gap: 7px; }
.fl-gov-n { font-size: calc(13px * var(--fl-fs, 1)); color: var(--fl-ink); letter-spacing: .02em; }
.fl-gov-on {
  margin-left: auto;
  font-size: calc(9.5px * var(--fl-fs, 1));
  color: var(--fl-accent);
  border: 1px solid rgba(212, 175, 90, .45);
  border-radius: 3px;
  padding: 0 4px;
}
.fl-gov-tag { font-size: calc(10px * var(--fl-fs, 1)); color: var(--fl-dimmer); margin-top: 3px; }
.fl-gov-axis { font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dim); margin-top: 5px; line-height: 1.5; }

.fl-gov-detail {
  margin-top: 10px;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px dashed rgba(212, 175, 90, .28);
  background: rgba(0, 0, 0, .14);
}
.fl-gov-dt { font-size: calc(13px * var(--fl-fs, 1)); color: var(--fl-accent); letter-spacing: .04em; }
.fl-gov-dt i {
  font-style: normal;
  font-size: calc(9.5px * var(--fl-fs, 1));
  color: var(--fl-dimmer);
  border: 1px solid var(--fl-line);
  border-radius: 3px;
  padding: 0 4px;
  margin-left: 6px;
}
.fl-gov-dd { font-size: calc(12px * var(--fl-fs, 1)); color: var(--fl-dim); line-height: 1.7; margin-top: 7px; }
.fl-gov-kv { display: flex; gap: 9px; font-size: calc(11.5px * var(--fl-fs, 1)); margin-top: 6px; line-height: 1.6; }
.fl-gov-kv span { flex: none; width: 7.2em; color: var(--fl-dimmer); }
.fl-gov-kv b { font-weight: 400; color: var(--fl-ink); }
.fl-gov-acts { margin-top: 11px; display: flex; gap: 8px; flex-wrap: wrap; }

.fl-gov-ai { margin-top: 14px; }
.fl-gov-ai-r { display: flex; gap: 8px; }
.fl-gov-in {
  flex: 1 1 auto;
  min-width: 0;
  font: inherit;
  font-size: calc(12px * var(--fl-fs, 1));
  padding: 7px 11px;
  border-radius: 7px;
  border: 1px solid var(--fl-line);
  background: #14110b;
  color: var(--fl-text);
  -webkit-text-fill-color: var(--fl-text);
  caret-color: var(--fl-text);
  outline: none;
}
.fl-gov-in:focus { border-color: rgba(212, 175, 90, .45); }
.fl-gov-in::placeholder { color: rgba(var(--fl-text-rgb), 0.28); }
.fl-gov-in:-webkit-autofill,
.fl-gov-in:-webkit-autofill:hover,
.fl-gov-in:-webkit-autofill:focus {
  -webkit-text-fill-color: var(--fl-text);
  -webkit-box-shadow: 0 0 0 1000px #14110b inset;
  transition: background-color 9999s ease-out;
}
.fl-gov-note { font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dimmer); margin-top: 7px; line-height: 1.65; }
.fl-gov-note b { color: var(--fl-dim); font-weight: 400; }
.fl-gov-note.err { color: #e08a7a; }
#fl-gov-make[aria-disabled="true"] { opacity: .45; cursor: not-allowed; }
  .fl-card-n {
    flex: 1; min-width: 0; font-size: calc(14px * var(--fl-fs, 1)); letter-spacing: .4px; color: var(--fl-bright);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .fl-card-m { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 9px; align-items: center; }
  .fl-card-d {
    margin-top: 8px; font-size: calc(11.5px * var(--fl-fs, 1)); line-height: 1.7; color: rgba(var(--fl-text-rgb),0.44);
    max-height: 3.6em; overflow: hidden;
  }
  .fl-card-o {
    margin-top: 9px; padding-top: 8px; border-top: 1px dashed rgba(var(--fl-accent-rgb),0.12);
    font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dim); display: flex; gap: 6px; align-items: baseline;
  }
  .fl-card-o b { color: var(--fl-accent); font-weight: 600; font-variant-numeric: tabular-nums; flex: none; }
  .fl-card-o span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* Màu theo loại công trình */
  [data-cat="Phòng thủ"] { --fl-cat: #c26a56; }
  [data-cat="Kinh tế"] { --fl-cat: #d3ab58; }
  [data-cat="Dân sinh"] { --fl-cat: #7fae74; }
  [data-cat="Quân sự"] { --fl-cat: #7e9cc9; }
  [data-cat="Điểm tài nguyên"] { --fl-cat: #a78fd0; }
  [data-cat="Khác"] { --fl-cat: #8d8a80; }
  .fl-ic { color: var(--fl-cat, var(--fl-accent)); }
  .fl-ic svg { width: 100%; height: 100%; display: block; }

  /* ---- Nhãn trạng thái ---- */
  .fl-pill {
    font-size: calc(10px * var(--fl-fs, 1)); padding: 2px 7px; border-radius: 2px; white-space: nowrap;
    letter-spacing: .4px; border: 1px solid currentColor; opacity: .95; flex: none;
    line-height: 1.5;
  }
  .fl-pill.st-ok { color: var(--fl-ok); }
  .fl-pill.st-build { color: var(--fl-warn); }
  .fl-pill.st-bad { color: var(--fl-bad); }
  .fl-pill.st-plan { color: var(--fl-plan); }
  .fl-pill.st-other { color: var(--fl-dimmer); }
  .fl-tag {
    font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: .3px; color: var(--fl-dimmer);
    border: 1px dashed rgba(var(--fl-text-rgb),0.18); padding: 1px 6px; border-radius: 2px;
  }
  .fl-tag.gold { color: rgba(var(--fl-accent-rgb),0.78); border-color: rgba(var(--fl-accent-rgb),0.28); }
  .fl-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--fl-accent); flex: none; box-shadow: 0 0 7px var(--fl-accent); }

  /* ---- Thanh lọc ---- */
  .fl-chipbar { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 14px; }
  .fl-fchip {
    cursor: pointer; font-size: calc(11px * var(--fl-fs, 1)); letter-spacing: .5px; padding: 4px 10px; border-radius: 2px;
    border: 1px solid var(--fl-line); color: var(--fl-dim); transition: all .15s ease;
    display: flex; align-items: center; gap: 6px;
  }
  .fl-fchip:hover { color: var(--fl-text); border-color: var(--fl-line2); }
  .fl-fchip.on { color: var(--fl-accent); border-color: rgba(var(--fl-accent-rgb),0.42); background: rgba(var(--fl-accent-rgb),0.08); }
  .fl-fchip u { text-decoration: none; font-size: calc(9.5px * var(--fl-fs, 1)); color: var(--fl-dimmer); }
  .fl-fchip i { width: 5px; height: 5px; border-radius: 50%; background: var(--fl-cat); display: block; }
  .fl-q {
    margin-left: auto; background: transparent; border: 1px solid var(--fl-line);
    border-radius: 2px; color: var(--fl-text); font: inherit; font-size: calc(11.5px * var(--fl-fs, 1));
    padding: 5px 10px; outline: none; width: 190px; transition: border-color .16s;
  }
  .fl-q::placeholder { color: rgba(var(--fl-text-rgb),0.2); }
  .fl-q:focus { border-color: var(--fl-line2); }

  /* ---- Dòng khóa-giá trị ---- */
  .fl-kvs { display: flex; flex-direction: column; }
  .fl-kv {
    display: flex; gap: 16px; padding: 8px 0; font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 1.7;
    border-bottom: 1px dashed rgba(var(--fl-accent-rgb),0.075);
  }
  .fl-kv:last-child { border-bottom: none; }
  .fl-kv k {
    flex: none; width: 88px; color: rgba(var(--fl-accent-rgb),0.62); letter-spacing: .8px;
    font-size: calc(11px * var(--fl-fs, 1)); font-family: var(--fl-serif); padding-top: 2px;
  }
  .fl-kv v { flex: 1; color: rgba(var(--fl-text-rgb),0.86); word-break: break-word; }
  .fl-kv v.mono { font-variant-numeric: tabular-nums; }

  /* ---- Khối tổng quan ---- */
  .fl-duo { display: grid; grid-template-columns: 1.25fr 1fr; gap: 18px; align-items: start; }
  .fl-box {
    border: 1px solid var(--fl-line); border-radius: 3px; padding: 14px 16px;
    background: rgba(23,20,14,0.55);
  }
  .fl-notice { display: flex; flex-direction: column; gap: 9px; }
  .fl-notice-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px 26px; }
  .fl-notice-r { display: flex; gap: 10px; align-items: flex-start; font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 1.75; }
  .fl-notice-r i {
    flex: none; width: 3px; height: 3px; border-radius: 50%; margin-top: 8px;
    background: rgba(var(--fl-accent-rgb),0.6);
  }
  .fl-notice-r b { color: rgba(var(--fl-accent-rgb),0.86); font-weight: 500; letter-spacing: .4px; }
  .fl-notice-r span { color: rgba(var(--fl-text-rgb),0.82); }

  .fl-space-h { display: flex; justify-content: space-between; align-items: baseline; font-size: calc(11px * var(--fl-fs, 1)); letter-spacing: .6px; color: var(--fl-dim); }
  .fl-space-h b { color: var(--fl-accent); font-variant-numeric: tabular-nums; letter-spacing: 0; font-size: calc(11.5px * var(--fl-fs, 1)); }
  .fl-space-bar { height: 5px; margin-top: 8px; background: rgba(255,255,255,0.05); border-radius: 1px; overflow: hidden; }
  .fl-space-bar s { display: block; height: 100%; background: linear-gradient(90deg, rgba(var(--fl-accent-rgb),0.5), var(--fl-accent)); }

  /* ---- Sổ sách ---- */
  .fl-led-h { display: flex; gap: 26px; align-items: flex-end; flex-wrap: wrap; margin-bottom: 18px; }
  .fl-led-h .fl-big { font-size: calc(30px * var(--fl-fs, 1)); letter-spacing: .5px; font-variant-numeric: tabular-nums; color: var(--fl-bright); font-weight: 600; line-height: 1; }
  .fl-led-h .fl-big.pos { color: var(--fl-ok); }
  .fl-led-h .fl-big.neg { color: var(--fl-bad); }
  .fl-led-h .fl-lbl { font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: 1.6px; color: var(--fl-dimmer); margin-bottom: 6px; }
  .fl-ledger { border: 1px solid var(--fl-line); border-radius: 3px; overflow: hidden; background: rgba(20,17,12,0.5); }
  .fl-led-row {
    display: flex; align-items: baseline; gap: 14px; padding: 9px 16px;
    border-bottom: 1px dashed rgba(var(--fl-accent-rgb),0.08); font-size: calc(12.5px * var(--fl-fs, 1));
  }
  .fl-led-row:last-child { border-bottom: none; }
  .fl-led-row.kind { background: rgba(var(--fl-accent-rgb),0.05); padding: 7px 16px; }
  .fl-led-row.kind span { font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: 1.6px; color: rgba(var(--fl-accent-rgb),0.72); }
  .fl-led-row.kind em { font-style: normal; margin-left: auto; font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dim); font-variant-numeric: tabular-nums; }
  .fl-led-row .n { flex: 1; color: rgba(var(--fl-text-rgb),0.84); }
  .fl-led-row .v { flex: none; font-variant-numeric: tabular-nums; letter-spacing: .3px; }
  .fl-led-row .v.in { color: var(--fl-ok); }
  .fl-led-row .v.out { color: var(--fl-bad); }
  .fl-led-row.total { background: rgba(var(--fl-accent-rgb),0.055); }
  .fl-led-row.total .n { color: var(--fl-accent); letter-spacing: 1px; font-size: calc(11.5px * var(--fl-fs, 1)); }
  .fl-led-row.total .v { font-size: calc(14px * var(--fl-fs, 1)); font-weight: 600; }
  .fl-led-warn {
    margin-top: 10px; padding: 9px 13px; font-size: calc(11.5px * var(--fl-fs, 1)); line-height: 1.7;
    color: var(--fl-warn); border-left: 2px solid rgba(220,190,106,0.5);
    background: rgba(220,190,106,0.05); border-radius: 0 2px 2px 0;
  }
  .fl-deltas { display: flex; flex-wrap: wrap; gap: 8px; }
  .fl-delta {
    display: flex; align-items: baseline; gap: 8px; padding: 7px 12px; border-radius: 2px;
    border: 1px solid var(--fl-line); background: rgba(23,20,14,0.5); font-size: calc(12px * var(--fl-fs, 1));
  }
  .fl-delta b { font-variant-numeric: tabular-nums; font-weight: 700; }
  .fl-delta b.up { color: var(--fl-ok); }
  .fl-delta b.down { color: var(--fl-bad); }
  .fl-delta span { color: var(--fl-dimmer); font-size: calc(11px * var(--fl-fs, 1)); }

  .fl-timeline { position: relative; padding-left: 16px; }
  .fl-timeline::before {
    content: ""; position: absolute; left: 3px; top: 6px; bottom: 6px; width: 1px;
    background: linear-gradient(180deg, rgba(var(--fl-accent-rgb),0.3), rgba(var(--fl-accent-rgb),0.04));
  }
  .fl-tl { position: relative; padding: 0 0 14px; font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 1.75; color: rgba(var(--fl-text-rgb),0.82); }
  .fl-tl:last-child { padding-bottom: 0; }
  .fl-tl::before {
    content: ""; position: absolute; left: -16px; top: 7px; width: 5px; height: 5px;
    border-radius: 50%; background: var(--fl-bg); border: 1px solid rgba(var(--fl-accent-rgb),0.55);
  }
  .fl-tl em { font-style: normal; color: rgba(var(--fl-accent-rgb),0.66); font-size: calc(11px * var(--fl-fs, 1)); margin-right: 8px; }

  .fl-verdict {
    padding: 14px 16px; border-radius: 3px; font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 1.8;
    color: rgba(var(--fl-text-rgb),0.86); background: rgba(143,169,207,0.055);
    border-left: 2px solid rgba(143,169,207,0.42);
  }
  .fl-verdict b { display: block; font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: 1.8px; color: var(--fl-plan); margin-bottom: 7px; font-weight: 500; }

  /* ---- Trạng thái trống ---- */
  .fl-empty {
    padding: 54px 26px; text-align: center; color: rgba(var(--fl-text-rgb),0.4);
    font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 2;
  }
  .fl-empty b {
    display: block; font-size: calc(26px * var(--fl-fs, 1)); color: rgba(var(--fl-accent-rgb),0.24);
    margin-bottom: 14px; letter-spacing: 6px; font-weight: 400;
  }
  .fl-empty small { display: block; font-size: calc(11px * var(--fl-fs, 1)); opacity: .8; margin-top: 6px; }

  /* ---- Ngăn chi tiết ---- */
  .fl-scrim {
    position: absolute; inset: 0; background: rgba(0,0,0,0.52); z-index: 4;
    opacity: 0; pointer-events: none; transition: opacity .22s ease;
  }
  .fl-scrim.on { opacity: 1; pointer-events: auto; }
  .fl-drawer {
    position: absolute; top: 0; right: 0; bottom: 0; width: 460px; max-width: 94vw;
    z-index: 5; display: flex; flex-direction: column;
    background: linear-gradient(180deg, var(--fl-surface), var(--fl-bg2));
    border-left: 1px solid var(--fl-line2);
    box-shadow: -26px 0 70px rgba(0,0,0,0.6);
    transform: translateX(103%); transition: transform .27s cubic-bezier(.32,.86,.28,1);
  }
  .fl-drawer.on { transform: none; }
  .fl-dr-h {
    flex: none; display: flex; gap: 14px; align-items: flex-start;
    padding: 22px 22px 18px; border-bottom: 1px solid var(--fl-line);
  }
  .fl-dr-ic {
    flex: none; width: 42px; height: 42px; border-radius: 3px; display: flex;
    align-items: center; justify-content: center;
    border: 1px solid var(--fl-line); background: rgba(var(--fl-accent-rgb),0.05);
    color: var(--fl-cat, var(--fl-accent));
  }
  .fl-dr-ic svg { width: 22px; height: 22px; }
  .fl-dr-t { flex: 1; min-width: 0; }
  .fl-dr-n { font-size: calc(19px * var(--fl-fs, 1)); letter-spacing: .8px; color: var(--fl-bright); line-height: 1.35; word-break: break-word; }
  .fl-dr-s { margin-top: 6px; font-size: calc(11px * var(--fl-fs, 1)); color: var(--fl-dimmer); letter-spacing: .5px; }
  .fl-dr-x {
    flex: none; width: 26px; height: 26px; display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--fl-dimmer); border-radius: 50%; font-size: calc(17px * var(--fl-fs, 1)); line-height: 1;
  }
  .fl-dr-x:hover { color: #fff; background: rgba(var(--fl-accent-rgb),0.1); }
  .fl-dr-b { flex: 1; overflow-y: auto; padding: 18px 22px 26px; }
  .fl-dr-b::-webkit-scrollbar { width: 7px; }
  .fl-dr-b::-webkit-scrollbar-thumb { background: rgba(var(--fl-accent-rgb),0.16); border-radius: 4px; }
  .fl-fx { display: flex; flex-direction: column; gap: 10px; }
  .fl-fx-r { display: flex; gap: 10px; font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 1.75; }
  .fl-fx-r b {
    flex: none; min-width: 76px; max-width: 40%; color: rgba(var(--fl-accent-rgb),0.82);
    font-weight: 500; letter-spacing: .4px;
  }
  .fl-fx-r span { flex: 1; color: rgba(var(--fl-text-rgb),0.8); }
  .fl-desc { font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 1.9; color: rgba(var(--fl-text-rgb),0.76); }
  .fl-note {
    width: 100%; box-sizing: border-box; min-height: 76px; resize: vertical;
    background: var(--fl-bg2); border: 1px solid var(--fl-line); border-radius: 3px;
    color: var(--fl-text); font: inherit; font-size: calc(12.5px * var(--fl-fs, 1)); padding: 10px 12px;
    outline: none; line-height: 1.75; transition: border-color .16s;
  }
  .fl-note::placeholder { color: rgba(var(--fl-text-rgb),0.2); }
  .fl-note:focus { border-color: var(--fl-line2); }

  .fl-fix { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; }
  .fl-fix-r { display: flex; align-items: center; gap: 10px; }
  .fl-fix-r k {
    flex: 0 0 74px;
    font-size: calc(11px * var(--fl-fs, 1));
    letter-spacing: .6px; color: var(--fl-dim);
  }
  .fl-fix-r input, .fl-fix-r select {
    flex: 1 1 auto; min-width: 0;
    font-family: inherit;
    font-size: calc(12px * var(--fl-fs, 1));
    color: var(--fl-text);
    background: var(--fl-bg2);
    border: 1px solid var(--fl-line2);
    border-radius: 2px;
    padding: 6px 9px;
    outline: none;
    -webkit-appearance: none;
  }
  .fl-fix-r input:focus, .fl-fix-r select:focus { border-color: var(--fl-accent); }
  .fl-fix-r input::placeholder { color: rgba(var(--fl-text-rgb), 0.2); }
  .fl-fix-r textarea {
    flex: 1 1 auto; min-width: 0;
    font-family: inherit;
    font-size: calc(12px * var(--fl-fs, 1));
    line-height: 1.6;
    color: var(--fl-text);
    background: var(--fl-bg2);
    border: 1px solid var(--fl-line2);
    border-radius: 2px;
    padding: 6px 9px;
    outline: none;
    resize: vertical;
    -webkit-appearance: none;
  }
  .fl-fix-r textarea:focus { border-color: var(--fl-accent); }
  .fl-fix-r textarea::placeholder { color: rgba(var(--fl-text-rgb), 0.2); }
  .fl-fix-r:has(textarea) { align-items: flex-start; }
  .fl-fix-r:has(textarea) k { padding-top: 7px; }

  .fl-lad-col { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .fl-lad-row { display: flex; gap: 6px; align-items: stretch; }
  .fl-lad-row input { flex: 0 0 34%; }
  .fl-lad-row textarea { flex: 1 1 auto; }
  .fl-lad-row textarea::placeholder { color: rgba(var(--fl-text-rgb), 0.18); }

  .fl-dev-link { cursor: pointer; user-select: none; letter-spacing: .8px; }
  .fl-dev-link:hover { color: var(--fl-dim); }

  .fl-dev-warn {
    margin-top: 10px;
    padding: 12px 14px;
    border: 1px solid rgba(207, 106, 85, 0.35);
    border-radius: 3px;
    background: rgba(207, 106, 85, 0.07);
  }
  .fl-dev-warn p {
    margin: 0 0 10px;
    font-size: calc(12px * var(--fl-fs, 1));
    line-height: 1.8;
    color: var(--fl-text);
  }
  .fl-dev-warn .fl-dr-act { margin-top: 0; }
  .fl-hint { font-size: calc(10px * var(--fl-fs, 1)); color: rgba(var(--fl-text-rgb),0.24); margin-top: 6px; letter-spacing: .3px; }

  /* ---- Thanh chân trang ---- */
  .fl-foot {
    flex: none; display: flex; align-items: center; gap: 14px;
    padding: 8px 26px; border-top: 1px solid var(--fl-line);
    background: var(--fl-bg2); font-size: calc(10.5px * var(--fl-fs, 1)); letter-spacing: .4px;
    color: rgba(var(--fl-text-rgb),0.34);
  }
  .fl-foot b { color: rgba(var(--fl-accent-rgb),0.75); font-weight: 500; }
  .fl-foot .fl-live { margin-left: auto; display: flex; align-items: center; gap: 6px; color: var(--fl-ok); }
  .fl-foot .fl-live::before {
    content: ""; width: 4px; height: 4px; border-radius: 50%; background: currentColor;
    box-shadow: 0 0 7px currentColor;
  }
  .fl-foot .fl-live.off { color: var(--fl-dimmer); }
  .fl-foot .fl-live.off::before { box-shadow: none; }

  /* ---- Điều hướng đáy ---- */
  .fl-nav {
    flex: none; display: flex; align-items: stretch;
    border-top: 1px solid var(--fl-line2);
    background: var(--fl-bg2);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  .fl-nav-i {
    position: relative; flex: 1 1 0; min-width: 0;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 4px; padding: 7px 2px 6px; cursor: pointer;
    color: var(--fl-dimmer); background: transparent;
    transition: color .16s ease, background .16s ease;
    -webkit-tap-highlight-color: transparent; user-select: none;
  }
  .fl-nav-i::before {
    content: ""; position: absolute; top: -1px; left: 50%; transform: translateX(-50%);
    width: 0; height: 2px; background: var(--fl-accent);
    transition: width .18s ease;
  }
  .fl-nav-i:hover { color: var(--fl-dim); background: rgba(var(--fl-accent-rgb),0.045); }
  .fl-nav-i.on {
    color: var(--fl-accent);
    background: linear-gradient(180deg, rgba(var(--fl-accent-rgb),0.13), rgba(var(--fl-accent-rgb),0.03));
  }
  .fl-nav-i.on::before { width: 58%; }
  .fl-nav-i svg { width: 19px; height: 19px; display: block; flex: none; }
  .fl-nav-i b {
    font-size: calc(11.5px * var(--fl-fs, 1)); font-weight: 400; letter-spacing: .6px; line-height: 1;
    white-space: nowrap; font-family: var(--fl-serif);
  }
  .fl-nav-lb { display: inline-flex; align-items: center; gap: 3px; }
  .fl-nav-i .fl-nav-tag {
    font-size: calc(7.5px * var(--fl-fs, 1)); letter-spacing: 0; line-height: 1; padding: 1.5px 3px;
    border-radius: 2px; color: var(--fl-warn);
    border: 1px solid rgba(220,190,106,0.4); background: rgba(220,190,106,0.10);
    transform: translateY(-3px);
  }

  /* ---- Ngoại giao ---- */
  .fl-dip-h { display: flex; align-items: baseline; gap: 10px; margin: 0 0 10px; }
  .fl-dip-h b { font-size: calc(13px * var(--fl-fs, 1)); letter-spacing: 1.5px; color: var(--fl-accent); font-weight: 400; }
  .fl-dip-h em { font-style: normal; font-size: calc(9.5px * var(--fl-fs, 1)); letter-spacing: 1.6px; color: var(--fl-dimmer); text-transform: uppercase; }
  .fl-dip-h s { flex: 1; height: 1px; background: var(--fl-line); text-decoration: none; }
  .fl-dip-row {
    display: flex; align-items: center; gap: 10px; padding: 11px 13px;
    background: var(--fl-surface); border: 1px solid var(--fl-line); border-radius: 2px;
    margin-bottom: 7px;
  }
  .fl-dip-nm { flex: 1; min-width: 0; font-size: calc(13px * var(--fl-fs, 1)); line-height: 1.5; color: var(--fl-text); overflow: hidden; text-overflow: ellipsis; }
  .fl-dip-nm small { display: block; font-size: calc(10.5px * var(--fl-fs, 1)); line-height: 1.5; color: var(--fl-dimmer); margin-top: 2px; }
  .fl-dip-at {
    flex: none; font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: .6px; padding: 3px 8px; border-radius: 2px;
    border: 1px solid currentColor;
  }
  .fl-dip-at.ok { color: var(--fl-ok); }
  .fl-dip-at.mid { color: var(--fl-warn); }
  .fl-dip-at.bad { color: var(--fl-bad); }
  .fl-dip-at.none { color: var(--fl-dimmer); }

  .fl-kv .k {
    flex: none; width: 96px; font-size: calc(11px * var(--fl-fs, 1)); letter-spacing: .8px;
    color: var(--fl-dimmer);
  }
  .fl-kv .v {
    flex: 1; min-width: 0; font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 1.6;
    color: rgba(var(--fl-text-rgb),0.9); word-break: break-word;
  }

  /* ---- Lịch sử ---- */
  .fl-tl.add::before { background: var(--fl-ok); border-color: var(--fl-ok); box-shadow: 0 0 6px rgba(143,191,122,.6); }
  .fl-tl.rm::before { background: var(--fl-bad); border-color: var(--fl-bad); }
  .fl-tl .nm { color: rgba(var(--fl-text-rgb),0.94); }
  .fl-tl .kd { color: var(--fl-dimmer); font-size: calc(9.5px * var(--fl-fs, 1)); letter-spacing: .8px; margin-left: 7px; }
  .fl-tl .tx { margin-top: 2px; font-size: calc(12px * var(--fl-fs, 1)); line-height: 1.65; color: rgba(var(--fl-text-rgb),0.62); }

  /* ---- Tự kiểm ---- */
  .fl-diag-h { font-size: calc(10.5px * var(--fl-fs, 1)); letter-spacing: 1.8px; color: rgba(var(--fl-accent-rgb),0.8); margin: 22px 0 8px; }
  .fl-diag-h:first-child { margin-top: 0; }
  .fl-diag-row {
    display: flex; gap: 14px; padding: 7px 0; font-size: calc(12.5px * var(--fl-fs, 1)); line-height: 1.65;
    border-bottom: 1px dashed rgba(var(--fl-accent-rgb),0.08);
  }
  .fl-diag-k { flex: none; width: 132px; color: rgba(var(--fl-accent-rgb),0.62); letter-spacing: .5px; font-size: calc(11.5px * var(--fl-fs, 1)); }
  .fl-diag-v { flex: 1; color: rgba(var(--fl-text-rgb),0.82); word-break: break-word; }
  .fl-diag-v code {
    font-family: ui-monospace, Consolas, monospace; font-size: calc(11px * var(--fl-fs, 1)); color: #cbdcb4;
    background: rgba(255,255,255,0.035); padding: 1px 5px; border-radius: 2px;
  }
  .fl-diag-v .dg-ok { color: var(--fl-ok); }
  .fl-diag-v .dg-bad { color: var(--fl-bad); }
  .fl-diag-v .dg-warn { color: var(--fl-warn); }
  .fl-diag-note {
    margin-top: 20px; padding: 13px 16px; font-size: calc(11.5px * var(--fl-fs, 1)); line-height: 1.9;
    color: rgba(var(--fl-text-rgb),0.6); background: rgba(var(--fl-accent-rgb),0.045);
    border-left: 2px solid rgba(var(--fl-accent-rgb),0.3); border-radius: 0 3px 3px 0;
  }

  /* ---- Thông báo nổi ---- */
  #fief-ledger-toast {
    position: fixed; left: 50%; bottom: 34px; transform: translate(-50%, 10px); z-index: 100000;
    background: var(--fl-surface2); border: 1px solid rgba(var(--fl-accent-rgb),0.34); color: var(--fl-bright);
    font: 12px/1.7 var(--fl-serif); padding: 10px 17px; border-radius: 3px; max-width: 460px;
    box-shadow: 0 16px 40px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.04);
    opacity: 0; transition: opacity .22s, transform .22s; pointer-events: none;
  }
  #fief-ledger-toast.on { opacity: 1; transform: translate(-50%, 0); }

  /* ============================ Phản hồi đa màn hình ============================ */
  @media (min-width: 1180px) {
    .fl-hero, .fl-metrics, .fl-tabs, .fl-archbar, .fl-view {
      width: 100%; max-width: 1080px;
      margin-left: auto; margin-right: auto;
    }
    .fl-top {
      padding-left: max(26px, calc((100% - 1080px) / 2));
      padding-right: max(26px, calc((100% - 1080px) / 2));
    }
    .fl-nav {
      padding-left: max(0px, calc((100% - 1080px) / 2));
      padding-right: max(0px, calc((100% - 1080px) / 2));
    }
  }

  @media (max-width: 1180px) {
    .fl-ladder { width: 210px; }
    .fl-crest { width: 72px; height: 86px; }
    .fl-hname { font-size: calc(24px * var(--fl-fs, 1)); }
    .fl-metrics { grid-template-columns: repeat(3, 1fr); }
  }

  @media (max-width: 860px) {
    .fl-hero { flex-wrap: wrap; gap: 14px 18px; padding: 18px 20px 14px; }
    .fl-crest { width: 60px; height: 72px; }
    .fl-hmain { flex: 1 1 240px; }
    .fl-hname { font-size: calc(20px * var(--fl-fs, 1)); letter-spacing: .8px; }
    .fl-ladder { width: 100%; text-align: left; }
    .fl-lad-h { justify-content: flex-start; }
    .fl-top { flex-wrap: wrap; gap: 10px; padding: 10px 16px; }
    .fl-tabs { overflow-x: auto; padding: 0 12px; }
    .fl-tabs::-webkit-scrollbar { display: none; }
    .fl-view { padding: 16px 18px 34px; }
    .fl-duo { grid-template-columns: 1fr; }
    .fl-notice-2 { grid-template-columns: 1fr; }
    .fl-q { width: 100%; margin-left: 0; }
  }

  @media (max-width: 700px) {
    .fl-top { padding: 5px 10px; gap: 5px 8px; }
    .fl-brand { gap: 5px; }
    .fl-brand b { font-size: calc(12px * var(--fl-fs, 1)); letter-spacing: 1.2px; }
    .fl-brand em { display: none; }
    .fl-top-r { gap: 5px; }
    .fl-btn { font-size: calc(10.5px * var(--fl-fs, 1)); letter-spacing: .2px; padding: 4px 7px; }
    .fl-switch { font-size: calc(10.5px * var(--fl-fs, 1)); gap: 3px; letter-spacing: 0; }
    .fl-switch input { width: 14px; height: 14px; }
    .fl-set-top { padding: 7px 10px; gap: 8px; }
    .fl-set-title { font-size: calc(12px * var(--fl-fs, 1)); letter-spacing: 1.4px; }
    .fl-set-tab { font-size: calc(11px * var(--fl-fs, 1)); padding: 4px 9px; letter-spacing: .4px; }
    .fl-set-body { padding: 13px 12px 30px; }
    .fl-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
    .fl-opt { padding: 6px 8px; gap: 7px; }
    .fl-opt u { font-size: calc(11px * var(--fl-fs, 1)); }
    .fl-sw { width: 18px; height: 18px; }
    .fl-sec { margin-bottom: 17px; }
    .fl-close2 { width: 24px; height: 24px; font-size: calc(15px * var(--fl-fs, 1)); }
    .fl-domsel {
      order: 3; width: 100%; margin-left: 0; flex-wrap: nowrap;
      overflow-x: auto; gap: 4px; -webkit-overflow-scrolling: touch;
    }
    .fl-domsel::-webkit-scrollbar { display: none; }
    .fl-domchip { flex: none; font-size: calc(10.5px * var(--fl-fs, 1)); padding: 2px 8px; }

    .fl-hero {
      display: grid; grid-template-columns: 34px 1fr;
      grid-template-areas: "crest main" "ladder ladder";
      gap: 5px 8px; padding: 8px 10px 7px; align-items: center;
    }
    .fl-crest { grid-area: crest; width: 34px; height: 40px; }
    .fl-hmain { grid-area: main; flex: none; }
    .fl-hname {
      font-size: calc(15px * var(--fl-fs, 1)); letter-spacing: .3px; line-height: 1.3;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .fl-hsub {
      font-size: calc(9px * var(--fl-fs, 1)); margin-top: 2px; letter-spacing: .2px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .fl-chips {
      flex-wrap: nowrap; overflow-x: auto; gap: 4px; margin-top: 5px;
      -webkit-overflow-scrolling: touch;
      -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 18px), transparent);
      mask-image: linear-gradient(90deg, #000 calc(100% - 18px), transparent);
    }
    .fl-chips::-webkit-scrollbar { display: none; }
    .fl-chip { flex: none; font-size: calc(9.5px * var(--fl-fs, 1)); padding: 1px 6px; letter-spacing: 0; }

    .fl-ladder {
      grid-area: ladder; display: flex; align-items: center;
      gap: 7px; width: 100%; text-align: left; padding: 0;
    }
    .fl-lad-h { flex: none; justify-content: flex-start; gap: 4px; }
    .fl-lad-h i { font-size: calc(8.5px * var(--fl-fs, 1)); letter-spacing: .4px; }
    .fl-lad-h b { font-size: calc(11.5px * var(--fl-fs, 1)); letter-spacing: .2px; }
    .fl-segs { display: none; }
    .fl-lad-f {
      flex: 1 1 auto; min-width: 0; font-size: calc(9px * var(--fl-fs, 1)); letter-spacing: 0;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: right;
    }
    .fl-lad-n { display: none; }

    .fl-metrics {
      grid-template-columns: repeat(6, minmax(0, 1fr));
      background: rgba(var(--fl-accent-rgb),0.18); gap: 1px;
    }
    .fl-metric { position: relative; padding: 5px 2px 8px; text-align: center; }
    .fl-metric i { font-size: calc(7.5px * var(--fl-fs, 1)); letter-spacing: 0; margin-bottom: 2px; }
    .fl-metric b { font-size: calc(11.5px * var(--fl-fs, 1)); letter-spacing: -.3px; }
    .fl-metric b u { display: none; }
    .fl-metric b small { font-size: calc(7.5px * var(--fl-fs, 1)); margin-left: 1px; letter-spacing: 0; }
    .fl-metric b small.fl-cur { display: none; }
    .fl-metric .fl-meter,
    .fl-metric .fl-pips {
      position: absolute; left: 6px; right: 6px; bottom: 3px;
      margin: 0; height: 2px; gap: 2px;
    }

    .fl-tabs { padding: 0 4px; box-shadow: 0 6px 12px -8px rgba(0,0,0,.9); }
    .fl-tab { padding: 7px 8px 6px; font-size: calc(11px * var(--fl-fs, 1)); letter-spacing: .4px; }
    .fl-tab u { font-size: calc(8px * var(--fl-fs, 1)); margin-left: 2px; }

    .fl-view { padding: 9px 10px 22px; }
    .fl-sec { margin-bottom: 15px; }
    .fl-sec-h { gap: 8px; margin-bottom: 7px; }
    .fl-sec-h span { font-size: calc(10px * var(--fl-fs, 1)); letter-spacing: 1px; }
    .fl-sec-h em, .fl-sec-h small, .fl-sec-h i { font-size: calc(9.5px * var(--fl-fs, 1)); }
    .fl-box { padding: 10px 11px; border-radius: 3px; }
    .fl-kv { padding: 6px 0; gap: 10px; font-size: calc(12px * var(--fl-fs, 1)); }
    .fl-kv k { width: 70px; font-size: calc(10.5px * var(--fl-fs, 1)); letter-spacing: .3px; }
    .fl-notice { gap: 7px; }
    .fl-notice-r { font-size: calc(12px * var(--fl-fs, 1)); line-height: 1.75; gap: 7px; }
    .fl-desc { font-size: calc(12px * var(--fl-fs, 1)); line-height: 1.8; }
    .fl-catnote { display: none; }

    .fl-cards { gap: 7px; }
    .fl-card { padding: 10px 11px 9px; }
    .fl-card-n { font-size: calc(13px * var(--fl-fs, 1)); letter-spacing: .3px; }
    .fl-card-m { gap: 5px; margin-top: 6px; }
    .fl-card-d { font-size: calc(11px * var(--fl-fs, 1)); margin-top: 5px; }
    .fl-card-o { font-size: calc(11px * var(--fl-fs, 1)); }
    .fl-fchip { font-size: calc(10.5px * var(--fl-fs, 1)); padding: 4px 8px; }

    .fl-led-h { gap: 12px; margin-bottom: 12px; }
    .fl-led-h .fl-big { font-size: calc(21px * var(--fl-fs, 1)); }
    .fl-led-h .fl-lbl { font-size: calc(9px * var(--fl-fs, 1)); letter-spacing: 1px; margin-bottom: 4px; }
    .fl-led-row { padding: 6px 9px; gap: 8px; font-size: calc(12px * var(--fl-fs, 1)); }
    .fl-led-row.kind { padding: 5px 9px; }
    .fl-led-row .n { word-break: break-word; }
    .fl-led-row .v { font-size: calc(11.5px * var(--fl-fs, 1)); }

    .fl-drawer { width: 100%; max-width: 100%; }
    .fl-dr-h { padding: 14px 13px 11px; gap: 9px; }
    .fl-dr-ic { width: 32px; height: 32px; }
    .fl-dr-ic svg { width: 17px; height: 17px; }
    .fl-dr-n { font-size: calc(14.5px * var(--fl-fs, 1)); letter-spacing: .3px; }
    .fl-dr-b { padding: 11px 13px 20px; }
    .fl-fx-r { font-size: calc(12px * var(--fl-fs, 1)); gap: 8px; }
    .fl-fx-r b { min-width: 58px; }

    .fl-foot { padding: 4px 10px; font-size: calc(9px * var(--fl-fs, 1)); letter-spacing: .1px; gap: 6px; }
    .fl-foot .fl-live { display: none; }

    .fl-nav-i { padding: 6px 1px 5px; gap: 3px; }
    .fl-nav-i svg { width: 18px; height: 18px; }
    .fl-nav-i b { font-size: calc(10.5px * var(--fl-fs, 1)); letter-spacing: .3px; }
    .fl-nav-i .fl-nav-tag { font-size: calc(7px * var(--fl-fs, 1)); padding: 1px 2.5px; }
    .fl-dip-row { padding: 9px 10px; gap: 8px; }
    .fl-dip-nm { font-size: calc(12px * var(--fl-fs, 1)); }
  }

  @media (max-width: 380px) {
    .fl-brand b { font-size: calc(11px * var(--fl-fs, 1)); letter-spacing: .8px; }
    .fl-btn { font-size: calc(10px * var(--fl-fs, 1)); padding: 4px 6px; }
    .fl-crest { width: 30px; height: 35px; }
    .fl-hero { grid-template-columns: 30px 1fr; }
    .fl-hname { font-size: calc(14px * var(--fl-fs, 1)); }
    .fl-metric { padding: 5px 2px 8px; }
    .fl-metric b { font-size: calc(11.5px * var(--fl-fs, 1)); }
    .fl-metric i { font-size: calc(7.5px * var(--fl-fs, 1)); }
    .fl-tab { padding: 7px 6px 6px; font-size: calc(10.5px * var(--fl-fs, 1)); letter-spacing: .3px; }
    .fl-nav-i b { font-size: calc(9.5px * var(--fl-fs, 1)); letter-spacing: .2px; }
    .fl-nav-i svg { width: 17px; height: 17px; }
    .fl-nav-i .fl-nav-tag { font-size: calc(6.5px * var(--fl-fs, 1)); padding: 1px 2px; transform: none; }
  }
  `;

  /* --- CSS của các module con: policy.css.js, ai.css.js, diplo.css.js, focus.css.js --- */
  function injectModuleCss() {
    const list = [
      ['fief-ledger-css-policy', window.__fiefCssPolicy],
      ['fief-ledger-css-ai', window.__fiefCssAi],
      ['fief-ledger-css-diplo', window.__fiefCssDiplo],
      ['fief-ledger-css-focus', window.__fiefCssFocus],
    ];
    for (const pair of list) {
      const id = pair[0], css = pair[1];
      if (!css) continue;
      let old = null;
      try { old = doc.getElementById(id); } catch (e) { old = null; }
      if (old && old.parentNode) { try { old.parentNode.removeChild(old); } catch (e) { /* Bỏ qua */ } }
      const st = doc.createElement('style');
      st.id = id;
      st.textContent = css;
      (doc.head || doc.documentElement).appendChild(st);
    }
  }

  /* ============================================================== Giao diện & Điều khiển */
  const el = (tag, cls, html) => {
    const n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /** Phân tách hàng nghìn */
  function fmtNum(n) {
    if (n == null || n === '' || isNaN(n)) return '—';
    const neg = n < 0;
    const s = String(Math.abs(Math.round(n)));
    let out = '';
    for (let i = 0; i < s.length; i += 1) {
      if (i && (s.length - i) % 3 === 0) out += ',';
      out += s.charAt(i);
    }
    return (neg ? '−' : '') + out;
  }

  /** Rút gọn số lớn cho ô chỉ số hẹp: 59.6 nghìn / 1.32 triệu / 1.32 tỷ */
  function fmtCompact(n) {
    if (n == null || n === '' || isNaN(n)) return '—';
    const abs = Math.abs(n);
    const sign = n < 0 ? '−' : '';
    const trim = (x, d) => x.toFixed(d).replace(/\.?0+$/, '');
    if (abs >= 1e9) {
      const v = abs / 1e9;
      return sign + trim(v, v >= 10 ? 2 : 3) + ' tỷ';
    }
    if (abs >= 1e6) {
      const v = abs / 1e6;
      return sign + trim(v, v >= 100 ? 1 : 2) + ' triệu';
    }
    if (abs >= 1e4) {
      const v = abs / 1e3;
      return sign + trim(v, v >= 100 ? 1 : 2) + ' nghìn';
    }
    return fmtNum(n);
  }

  function fmtArea(n) {
    if (!n) return '—';
    if (n >= 1e6) return (n / 1e6).toFixed(2) + ' triệu m²';
    if (n >= 1e4) return (n / 1e3).toFixed(1) + ' nghìn m²';
    return fmtNum(n) + ' m²';
  }

  function statusClass(st) {
    const s = String(st || '');
    if (/vận hành|hoạt động|đang khai thác|kích hoạt|đang mở/i.test(s)) return 'st-ok';
    if (/xây dựng|thi công|khai hoang|tu sửa|đang mở rộng/i.test(s)) return 'st-build';
    if (/hư hại|phá hủy|phế bỏ|tháo dỡ|cạn kiệt|phong tỏa/i.test(s)) return 'st-bad';
    if (/quy hoạch|chờ|dự kiến|đã biết|chưa khảo sát/i.test(s)) return 'st-plan';
    return 'st-other';
  }

  function bucketOf(s) {
    const c = statusClass(s);
    return c === 'st-ok' ? 'Đang vận hành' : c === 'st-build' ? 'Đang xây dựng' : c === 'st-bad' ? 'Hư hại' : 'Khác';
  }

  /* ------------------------------------------------------------ Biểu tượng SVG */
  const ICON_PATHS = {
    'Phòng thủ': '<path d="M12 3.2l7 2.6v5.4c0 4.2-2.9 7.7-7 9.1-4.1-1.4-7-4.9-7-9.1V5.8l7-2.6z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
    'Kinh tế': '<circle cx="12" cy="9" r="5.2"/><path d="M9.8 9h4.4M12 6.8v4.4"/><path d="M6.5 14.8c0 1.6 2.5 2.9 5.5 2.9s5.5-1.3 5.5-2.9"/>',
    'Dân sinh': '<path d="M4 11.2L12 5l8 6.2"/><path d="M6.4 10.2V19h11.2v-8.8"/><path d="M10 19v-4.4h4V19"/>',
    'Quân sự': '<path d="M6 3.5v17"/><path d="M6 4.6h11l-2.2 4.1L17 12.8H6"/>',
    'Điểm tài nguyên': '<path d="M12 3.4l7.2 5.1L12 20.6 4.8 8.5 12 3.4z"/><path d="M4.8 8.5h14.4M12 3.4v17.2"/>',
    'Khác': '<path d="M12 4.2l7.4 7.8L12 19.8 4.6 12z"/>',
  };

  function iconOf(cat) {
    const p = ICON_PATHS[cat] || ICON_PATHS['Khác'];
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">' + p + '</svg>';
  }

  /** Huy hiệu khiên: chữ đầu địa danh + kim cương biểu thị bậc quy mô */
  function crestSvg(name, tier) {
    let ch = '';
    const s = String(name || '').replace(/[·•\s]/g, '');
    ch = s ? s.charAt(0).toUpperCase() : 'L';
    const n = tier ? tier.n : 0;
    let pips = '';
    for (let i = 0; i < TIERS.length; i += 1) {
      const x = 43 + (i - (TIERS.length - 1) / 2) * 6;
      const on = i < n;
      pips += `<rect x="${x - 1.6}" y="71" width="3.2" height="3.2" transform="rotate(45 ${x} 72.6)" fill="${on ? 'rgba(0,0,0,0.52)' : 'rgba(0,0,0,0.14)'}"></rect>`;
    }
    return `<svg viewBox="0 0 86 102" aria-hidden="true">
      <defs>
        <linearGradient id="fl-crest-g" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stop-color="var(--fl-crest1)"/>
          <stop offset="46%" stop-color="var(--fl-crest2)"/>
          <stop offset="100%" stop-color="var(--fl-crest3)"/>
        </linearGradient>
      </defs>
      <path d="M43 5 L78 17.5 V53 C78 73.5 60 89.5 43 96 C26 89.5 8 73.5 8 53 V17.5 Z"
        fill="url(#fl-crest-g)" stroke="rgba(0,0,0,0.42)" stroke-width="1.2"/>
      <path d="M43 11.5 L72.5 22 V53 C72.5 70.5 57 85 43 90.5 C29 85 13.5 70.5 13.5 53 V22 Z"
        fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="0.9"/>
      <path d="M43 5 L78 17.5 V53 C78 73.5 60 89.5 43 96 C26 89.5 8 73.5 8 53 V17.5 Z"
        fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="0.6"/>
      <text x="43" y="57" text-anchor="middle" font-family="'Noto Serif','Georgia',serif"
        font-size="30" fill="rgba(0,0,0,0.80)" letter-spacing="0">${esc(ch)}</text>
      ${pips}
    </svg>`;
  }

  const TABS = ['Tổng Quan', 'Công Trình', 'Quân Chính', 'Tài Nguyên', 'Sổ Sách', 'Quy Hoạch'];

  const PAGES = [
    {
      k: 'Lãnh Địa', tag: '',
      p: ['M4 20.5V9l8-5 8 5v11.5', 'M9.5 20.5V14h5v6.5', 'M3 20.5h18'],
    },
    {
      k: 'Chính Sách', tag: 'Thử nghiệm',
      p: ['M6.4 3.6h7.4l4 4v12.8H6.4z', 'M13.8 3.6v4.2h4', 'M9.2 11.8h6', 'M9.2 15.2h6', 'M9.2 18.6h3.4'],
    },
    {
      k: 'Ngoại Giao', tag: '',
      p: ['M3.6 9.2h13.2l-3.1-3.1', 'M20.4 14.8H7.2l3.1 3.1'],
    },
    {
      k: 'Lịch Sử', tag: '',
      p: ['M3.6 11.9a8.4 8.4 0 1 0 2.7-6.1', 'M3.3 4.2v3.6h3.6', 'M12 7.6V12l3.1 1.8'],
    },
    {
      k: 'Cài Đặt', tag: '',
      p: [
        'M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z',
        'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
      ],
    },
  ];

  let data = { domains: [], plans: [], patchCount: 0, msgCount: 0, hasStat: false };
  let notes = {};
  let prefs = loadPrefs();
  let page = 'Lãnh Địa';
  let tab = 'Tổng Quan';
  let catFilter = 'Tất Cả';
  let keyword = '';
  let selected = null;
  let domIdx = 0;
  let domName = '';
  let root, star, screen, heroEl, tabsEl, viewEl, drawerEl, scrimEl, footEl, domselEl,
      badgeEl, toastEl, liveEl, sayEl, navEl, metricsEl, settingsEl, archListEl, archBarEl;
  let showSetPane = () => {};

  const chan = { hook: false, event: false, data: false, msg: false };
  let lastVarSig = '';
  let lastMsgSig = '';
  let lastPrint = '';
  let lastFire = '';
  let fires = 0;
  let debounce = null;
  let heartbeat = null;
  let observer = null;
  const hooks = [];

  /* ------------------------------------------------------------ Khung giao diện */
  function buildUI() {
    injectModuleCss();

    const oldStyle = doc.getElementById(STYLE_ID);
    if (oldStyle && oldStyle.parentNode) oldStyle.parentNode.removeChild(oldStyle);
    const st = doc.createElement('style');
    st.id = STYLE_ID;
    st.textContent = CSS;
    (doc.head || doc.documentElement).appendChild(st);

    const old = doc.getElementById(UI_ID);
    if (old) old.remove();

    root = el('div');
    root.id = UI_ID;
    root.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;'
      + 'width:100%;height:100%;z-index:2147483000;pointer-events:none;'
      + 'isolation:isolate;-webkit-tap-highlight-color:transparent;';
    applyAccent(prefs.accent);
    applyLook();
    (doc.body || doc.documentElement).appendChild(root);

    star = el('button', null, `
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path class="fl-star-face" d="M16 2.6l4.2 8.86 9.78 1.34-7.12 6.78 1.75 9.7L16 24.5l-8.61 4.78 1.75-9.7L2.02 12.8l9.78-1.34z"/>
        <path class="fl-star-edge" d="M16 2.6l4.2 8.86 9.78 1.34-7.12 6.78 1.75 9.7L16 24.5l-8.61 4.78 1.75-9.7L2.02 12.8l9.78-1.34z"/>
        <path class="fl-star-hi" d="M16 5.4l2.95 6.2 6.84.94-4.99 4.75-1.19-4.2L15 11.2z"/>
      </svg>
      <span class="fl-badge" id="fl-badge"></span>`);
    star.id = 'fief-ledger-star';
    star.type = 'button';
    star.title = 'Sổ Tay Lãnh Địa v' + VERSION + ' (có thể kéo thả)';
    star.style.pointerEvents = 'auto';
    if (prefs.pos && prefs.pos.left && prefs.pos.top) {
      const w = 58, h = 58;
      const vw = host.innerWidth || doc.documentElement.clientWidth || 800;
      const vh = host.innerHeight || doc.documentElement.clientHeight || 600;
      const l = Math.max(4, Math.min(vw - w - 4, parseInt(prefs.pos.left, 10) || 0));
      const t = Math.max(4, Math.min(vh - h - 4, parseInt(prefs.pos.top, 10) || 0));
      star.style.left = l + 'px'; star.style.top = t + 'px'; star.style.right = 'auto';
    }
    root.appendChild(star);
    badgeEl = star.querySelector('#fl-badge');

    screen = el('div');
    screen.id = 'fief-ledger-screen';
    screen.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;'
      + 'z-index:2147483600;display:none;flex-direction:column;'
      + 'background-color:var(--fl-bg);pointer-events:none;overflow:hidden;'
      + 'isolation:isolate;';
    screen.innerHTML = `
      <div class="fl-top">
        <div class="fl-brand"><b>SỔ TAY LÃNH ĐỊA</b><em>Fief Ledger</em></div>
        <div class="fl-domsel" id="fl-domsel"></div>
        <div class="fl-top-r">
          <div class="fl-close2" id="fl-close">✕</div>
        </div>
      </div>
      <div class="fl-hero" id="fl-hero"></div>
      <div class="fl-metrics" id="fl-metrics"></div>
      <div class="fl-tabs" id="fl-tabs"></div>
      <div class="fl-archbar" id="fl-archbar"></div>
      <div class="fl-view" id="fl-view"></div>

      <section class="fl-settings" id="fl-settings">
        <div class="fl-set-top">
          <div class="fl-set-title">CÀI ĐẶT</div>
          <div class="fl-set-tabs" id="fl-set-tabs">
            <span class="fl-set-tab" data-pane="read">Đọc Dữ Liệu</span>
            <span class="fl-set-tab on" data-pane="look">Giao Diện</span>
            <span class="fl-set-tab" data-pane="api">API</span>
            <span class="fl-set-tab" data-pane="arch">Lưu Trữ</span>
            <span class="fl-set-tab" data-pane="about">Giới Thiệu</span>
          </div>
        </div>
        <div class="fl-set-body">
          <div class="fl-pane" id="fl-pane-read">
            <div class="fl-sec">
              <div class="fl-sec-h">ĐỌC DỮ LIỆU<em>Read</em><span></span></div>
              <div class="fl-grid">
                <label class="fl-opt" id="fl-opt-auto">
                  <input type="checkbox" id="fl-auto" style="accent-color:var(--fl-accent)">
                  <u>Tự động phát hiện</u>
                </label>
                <button class="fl-btn" id="fl-scan" type="button" style="width:100%">Đọc lại</button>
                <button class="fl-btn ghost" id="fl-diag-btn" type="button" style="width:100%">Tự kiểm</button>
              </div>
              <div class="fl-sec-note" id="fl-read-note"></div>
            </div>
            <div class="fl-sec">
              <div class="fl-sec-h">QUYỀN SỞ HỮU<em>Owner</em><span></span></div>
              <div class="fl-grid" style="grid-template-columns:1fr">
                <label class="fl-opt" style="cursor:default">
                  <u style="min-width:86px">Danh xưng</u>
                  <input type="text" id="fl-myname" placeholder="Để trống sẽ dùng tên nhân vật chính" style="flex:1;min-width:0">
                </label>
              </div>
              <div class="fl-sec-note" id="fl-myname-note"></div>
            </div>
            <div class="fl-sec">
              <div class="fl-sec-h">NGUỒN DỮ LIỆU<em>Source</em><span></span></div>
              <div class="fl-grid" id="fl-src-list"></div>
              <div class="fl-sec-note">Ẩn ngữ cảnh không ảnh hưởng đến việc đọc: script đọc toàn bộ lịch sử trò chuyện.
                Chỉ khi xóa hoặc tạo lại tin nhắn mới mất trạng thái, khi đó ảnh chụp lưu trữ sẽ dự phòng.</div>
            </div>
            <div class="fl-sec">
              <div class="fl-sec-h">NHẬT KÝ ĐỌC<em>Log</em><span id="fl-log-count"></span></div>
              <div class="fl-logbar">
                <button class="fl-btn ghost" id="fl-log-copy" type="button">Sao chép nhật ký</button>
                <button class="fl-btn ghost" id="fl-log-clear" type="button">Xóa sạch</button>
              </div>
              <div class="fl-log" id="fl-log"></div>
              <div class="fl-sec-note">Mỗi lần đọc sẽ ghi một dòng: thời gian, tác nhân kích hoạt, tầng nguồn và số lượng.
                Nhật ký chỉ lưu cục bộ trên máy, đổi cuộc trò chuyện sẽ ghi mới.</div>
            </div>
          </div>

          <div class="fl-pane on" id="fl-pane-look">
            <div class="fl-sec">
              <div class="fl-sec-h">MÀU CHỦ ĐẠO<em>Accent</em><span></span></div>
              <div class="fl-grid" id="fl-palette"></div>
              <div class="fl-sec-note">Chọn một màu chủ đạo; nền, viền, huy hiệu và sao nổi sẽ tự động phối đồng bộ.</div>
            </div>
            <div class="fl-sec">
              <div class="fl-sec-h">MÀU CHỮ<em>Ink</em><span></span></div>
              <div class="fl-grid" id="fl-ink"></div>
              <div class="fl-sec-note">"Theo Chủ Đề" tự tính sắc trắng hài hòa theo màu chủ đạo; hoặc bạn có thể chọn cố định.</div>
            </div>
            <div class="fl-sec">
              <div class="fl-sec-h">CỠ CHỮ<em>Scale</em><span></span></div>
              <div class="fl-fsrow">
                <input type="range" id="fl-fs-range" min="85" max="135" step="5" value="100">
                <b id="fl-fs-num">100%</b>
              </div>
              <div class="fl-sec-note">Phóng to hoặc thu nhỏ đồng bộ văn bản, nhãn và số liệu.</div>
            </div>
            <div class="fl-sec">
              <div class="fl-sec-h">SÁNG / TỐI<em>Mode</em><span></span></div>
              <div class="fl-grid">
                <label class="fl-opt" id="fl-opt-dark">
                  <input type="radio" name="fl-mode" value="dark">
                  <u>Nền tối</u>
                </label>
                <label class="fl-opt" id="fl-opt-light">
                  <input type="radio" name="fl-mode" value="light">
                  <u>Nền sáng</u>
                </label>
              </div>
              <div class="fl-sec-note">Nền sáng chuyển nền về tông giấy ngà và tính lại toàn bộ màu chữ, viền.</div>
            </div>
            <div class="fl-sec">
              <div class="fl-sec-h">PHÔNG CHỮ<em>Typeface</em><span></span></div>
              <div class="fl-grid">
                <label class="fl-opt" id="fl-opt-serif">
                  <input type="radio" name="fl-font" value="serif">
                  <u>Có chân</u>
                </label>
                <label class="fl-opt" id="fl-opt-hei">
                  <input type="radio" name="fl-font" value="hei">
                  <u>Hiện đại</u>
                </label>
                <label class="fl-opt" id="fl-opt-sans">
                  <input type="radio" name="fl-font" value="sans">
                  <u>Không chân</u>
                </label>
                <label class="fl-opt" id="fl-opt-sys">
                  <input type="radio" name="fl-font" value="sys">
                  <u>Theo hệ thống</u>
                </label>
              </div>
              <div class="fl-sec-note">Phông có chân mang cảm giác sổ sách cổ điển; không chân rõ nét khi đọc lâu.</div>
            </div>
            <div class="fl-sec">
              <div class="fl-sec-h">ĐỘ TƯƠNG PHẢN<em>Contrast</em><span></span></div>
              <div class="fl-grid">
                <label class="fl-opt" id="fl-opt-contrast">
                  <input type="checkbox" id="fl-contrast">
                  <u>Tăng sáng chữ phụ</u>
                </label>
              </div>
              <div class="fl-sec-note">Khi bật, chữ phụ màu xám sẽ sáng hơn một bậc để dễ đọc hơn.</div>
            </div>
            <div class="fl-preview">
              <b>Thành Đồng Hồ</b>
              <i>Trị an</i><u>78</u>
              <i>Dân tâm</i><u>65</u>
              <i>Ngân khố</i><u>59,6 nghìn</u>
            </div>
          </div>

          <div class="fl-pane" id="fl-pane-api">
            <div class="fl-sec">
              <div class="fl-sec-h">THÔNG TIN AI<em>API</em><span></span></div>
              <div class="fl-sec-note" id="fl-api-note"></div>
              <div id="fl-api-mount" style="margin-top:12px"></div>
            </div>
          </div>

          <div class="fl-pane" id="fl-pane-arch">
            <div class="fl-sec">
              <div class="fl-sec-h">LƯU TRỮ<em>Archive</em><span></span></div>
              <div class="fl-sec-note">
                Mọi công trình đều có thể đưa vào lưu trữ để ẩn khỏi danh sách chính nhưng vẫn giữ dữ liệu và có thể khôi phục bất kỳ lúc nào.<br>
                Xóa vĩnh viễn yêu cầu xác nhận hai lần và sẽ gỡ khỏi cả ảnh chụp trạng thái.
              </div>
              <div id="fl-arch-list" style="margin-top:12px"></div>
            </div>
          </div>

          <div class="fl-pane" id="fl-pane-about">
            <div class="fl-sec">
              <div class="fl-sec-h">PHIÊN BẢN<em>About</em><span></span></div>
              <div class="fl-sec-note" id="fl-about-note"></div>
              <div class="fl-grid" style="margin-top:12px">
                <button class="fl-btn ghost" id="fl-reset-look" type="button" style="width:100%">Khôi phục giao diện mặc định</button>
              </div>
            </div>
            <div class="fl-sec" style="margin-top:16px">
              <div class="fl-sec-note fl-dev-link" id="fl-dev-link">Gỡ lỗi</div>
              <div id="fl-dev-body"></div>
            </div>
          </div>
        </div>
      </section>

      <div class="fl-foot">
        <span id="fl-say"></span>
        <span class="fl-live" id="fl-live">Tự động</span>
      </div>
      <nav class="fl-nav" id="fl-nav"></nav>

      <div class="fl-scrim" id="fl-scrim"></div>
      <aside class="fl-drawer" id="fl-drawer"></aside>`;
    root.appendChild(screen);
    applyAccent(prefs.accent);

    heroEl = screen.querySelector('#fl-hero');
    archBarEl = screen.querySelector('#fl-archbar');
    metricsEl = screen.querySelector('#fl-metrics');
    tabsEl = screen.querySelector('#fl-tabs');
    navEl = screen.querySelector('#fl-nav');
    settingsEl = screen.querySelector('#fl-settings');
    archListEl = screen.querySelector('#fl-arch-list');
    viewEl = screen.querySelector('#fl-view');
    drawerEl = screen.querySelector('#fl-drawer');
    scrimEl = screen.querySelector('#fl-scrim');
    footEl = screen.querySelector('.fl-foot');
    domselEl = screen.querySelector('#fl-domsel');
    liveEl = screen.querySelector('#fl-live');
    sayEl = screen.querySelector('#fl-say');

    toastEl = el('div');
    toastEl.id = 'fief-ledger-toast';
    root.appendChild(toastEl);

    bindStarDrag();
    bindArchPane();

    /* ---------------------------------------------------- Bảng cài đặt */
    let pane = 'look';

    const showPane = (name) => {
      if (name) pane = name;
      const cur = pane;
      screen.querySelectorAll('.fl-set-tab').forEach((t) => t.classList.toggle('on', t.dataset.pane === cur));
      screen.querySelectorAll('.fl-pane').forEach((p) => p.classList.toggle('on', p.id === 'fl-pane-' + cur));
      if (cur === 'read') fillReadPane();
      if (cur === 'api') fillApiPane();
      if (cur === 'arch') fillArchPane();
      if (cur === 'about') fillAboutPane();
    };

    screen.querySelector('#fl-set-tabs').addEventListener('click', (e) => {
      const t = e.target.closest('.fl-set-tab');
      if (t) showPane(t.dataset.pane);
    });
    showSetPane = showPane;

    /* ------------------------------------------------------ Điều hướng đáy */
    navEl.addEventListener('click', (e) => {
      const n = e.target.closest('.fl-nav-i');
      if (!n) return;
      goPage(n.dataset.p);
    });

    /* --------------------------------------------------------- Tab Đọc Dữ Liệu */
    const scanBtn = screen.querySelector('#fl-scan');
    scanBtn.addEventListener('click', () => {
      scanBtn.textContent = 'Đang đọc...';
      setTimeout(() => {
        try { rescan(true, 'Đọc lại'); } catch (err) { toast('Lỗi khi đọc: ' + (err && err.message ? err.message : err)); }
        scanBtn.textContent = 'Đọc lại';
        fillReadPane();
      }, 40);
    });
    screen.querySelector('#fl-diag-btn').addEventListener('click', showDiag);

    const myNameBox = screen.querySelector('#fl-myname');
    if (myNameBox) {
      myNameBox.addEventListener('input', () => {
        prefs.myNames = String(myNameBox.value || '');
        savePrefs(prefs);
        try { rescan(false, 'Danh xưng'); } catch (e) { /* Bỏ qua */ }
        fillMyNameNote();
      });
    }

    screen.querySelector('#fl-log-copy').addEventListener('click', () => {
      if (!readLog.length) { toast('Chưa có nhật ký'); return; }
      copyText(logPlain(), 'Đã sao chép nhật ký đọc');
    });
    screen.querySelector('#fl-log-clear').addEventListener('click', () => {
      clearLog();
      renderLog();
      toast('Đã xóa nhật ký');
    });

    const autoBox = screen.querySelector('#fl-auto');
    autoBox.checked = prefs.auto;
    screen.querySelector('#fl-opt-auto').classList.toggle('on', prefs.auto);
    autoBox.addEventListener('change', () => {
      prefs.auto = autoBox.checked;
      savePrefs(prefs);
      screen.querySelector('#fl-opt-auto').classList.toggle('on', prefs.auto);
      if (prefs.auto) startAuto(); else stopAuto();
      toast(prefs.auto ? 'Đã bật tự động phát hiện' : 'Đã tắt tự động phát hiện');
    });

    /* --------------------------------------------------------- Giao diện: Chủ đề */
    const paletteEl = screen.querySelector('#fl-palette');
    const inkEl = screen.querySelector('#fl-ink');
    let themeColor = null;
    let inkColor = null;

    const optHtml = (dataAttr, value, name, swStyle) => '<button type="button" class="fl-opt" '
      + dataAttr + '="' + value + '" title="' + name + '">'
      + '<span class="fl-sw" style="--sw:' + (swStyle || value) + '"></span><u>' + name + '</u></button>';

    paletteEl.innerHTML = THEMES.map((t) => optHtml('data-accent', t.accent, t.name)).join('')
      + '<label class="fl-opt" title="Tùy chỉnh màu chủ đạo"><span class="fl-sw fl-sw-custom">'
      + '<input type="color" id="fl-color" value="' + prefs.accent + '"></span><u>Tùy chỉnh</u></label>';

    inkEl.innerHTML = INKS.map((k) => (k.hex
      ? optHtml('data-ink', k.hex, k.name)
      : '<button type="button" class="fl-opt" data-ink="auto" title="Theo Chủ Đề">'
        + '<span class="fl-sw fl-sw-auto"></span><u>Theo Chủ Đề</u></button>')).join('')
      + '<label class="fl-opt" title="Tùy chỉnh màu chữ"><span class="fl-sw fl-sw-custom">'
      + '<input type="color" id="fl-ink-color" value="' + (prefs.text || '#ece2cc') + '"></span><u>Tùy chỉnh</u></label>';

    themeColor = screen.querySelector('#fl-color');
    inkColor = screen.querySelector('#fl-ink-color');

    /* ---- Cỡ chữ / Phông chữ / Tương phản ---- */
    const fsRange = screen.querySelector('#fl-fs-range');
    const fsNum = screen.querySelector('#fl-fs-num');
    const fontRadios = screen.querySelectorAll('input[name="fl-font"]');
    const contrastBox = screen.querySelector('#fl-contrast');

    const syncTypeUI = () => {
      const fs = Math.max(85, Math.min(135, Number(prefs.fs) || 100));
      if (fsRange) fsRange.value = String(fs);
      if (fsNum) fsNum.textContent = fs + '%';
      if (fontRadios && fontRadios.forEach) {
        fontRadios.forEach((r) => { r.checked = (r.value === prefs.font); });
      }
      ['serif', 'hei', 'sans', 'sys'].forEach((k) => {
        const o = screen.querySelector('#fl-opt-' + k);
        if (o) o.classList.toggle('on', prefs.font === k);
      });
      const modeRadios = screen.querySelectorAll('input[name="fl-mode"]');
      if (modeRadios && modeRadios.forEach) {
        modeRadios.forEach((r) => { r.checked = (r.value === prefs.mode); });
      }
      ['dark', 'light'].forEach((k) => {
        const o = screen.querySelector('#fl-opt-' + k);
        if (o) o.classList.toggle('on', prefs.mode === k);
      });
      if (contrastBox) contrastBox.checked = !!prefs.contrast;
      const oCon = screen.querySelector('#fl-opt-contrast');
      if (oCon) oCon.classList.toggle('on', !!prefs.contrast);
    };

    if (fsRange) fsRange.addEventListener('input', () => {
      prefs.fs = Math.max(85, Math.min(135, Number(fsRange.value) || 100));
      if (fsNum) fsNum.textContent = prefs.fs + '%';
      applyLook();
      savePrefs(prefs);
    });

    if (fontRadios && fontRadios.forEach) {
      fontRadios.forEach((r) => {
        r.addEventListener('change', () => {
          prefs.font = ['serif', 'hei', 'sans', 'sys'].indexOf(r.value) >= 0 ? r.value : 'serif';
          applyLook();
          syncTypeUI();
          savePrefs(prefs);
        });
      });
    }

    const modeRadios = screen.querySelectorAll('input[name="fl-mode"]');
    if (modeRadios && modeRadios.forEach) {
      modeRadios.forEach((r) => {
        r.addEventListener('change', () => {
          prefs.mode = r.value === 'light' ? 'light' : 'dark';
          applyAccent(prefs.accent);
          applyLook();
          syncTypeUI();
          savePrefs(prefs);
          toast(prefs.mode === 'light' ? 'Đã chuyển sang nền sáng' : 'Đã chuyển sang nền tối');
        });
      });
    }

    if (contrastBox) contrastBox.addEventListener('change', () => {
      prefs.contrast = !!contrastBox.checked;
      applyAccent(prefs.accent);
      applyLook();
      syncTypeUI();
      savePrefs(prefs);
      toast(prefs.contrast ? 'Đã tăng độ tương phản' : 'Đã khôi phục độ tương phản');
    });

    syncTypeUI();

    const syncLookUI = () => {
      const low = (v) => String(v == null ? '' : v).toLowerCase();
      const cur = low(prefs.accent || DEFAULT_ACCENT);
      if (themeColor && low(themeColor.value) !== cur) themeColor.value = cur;
      if (paletteEl && paletteEl.querySelectorAll) {
        paletteEl.querySelectorAll('.fl-opt[data-accent]').forEach((b) => {
          b.classList.toggle('on', low(b.dataset.accent) === cur);
        });
      }
      const ink = low(prefs.text || 'auto');
      if (inkColor && prefs.text && low(inkColor.value) !== ink) inkColor.value = ink;
      if (inkEl && inkEl.querySelectorAll) {
        inkEl.querySelectorAll('.fl-opt[data-ink]').forEach((b) => {
          b.classList.toggle('on', low(b.dataset.ink) === ink);
        });
      }
    };

    const pickAccent = (hex, tip) => {
      prefs.accent = hexToRgb(hex) ? hex : DEFAULT_ACCENT;
      savePrefs(prefs);
      applyAccent(prefs.accent);
      syncLookUI();
      if (tip) toast(tip);
    };
    const pickInk = (hex, tip) => {
      prefs.text = hexToRgb(hex) ? hex : null;
      savePrefs(prefs);
      applyAccent(prefs.accent);
      syncLookUI();
      if (tip) toast(tip);
    };

    paletteEl.addEventListener('click', (e) => {
      const b = e.target.closest('.fl-opt[data-accent]');
      if (!b) return;
      const t = THEMES.find((x) => x.accent === b.dataset.accent);
      pickAccent(b.dataset.accent, t ? 'Màu chủ đạo · ' + t.name : 'Đã đổi màu chủ đạo');
    });
    inkEl.addEventListener('click', (e) => {
      const b = e.target.closest('.fl-opt[data-ink]');
      if (!b) return;
      const k = INKS.find((x) => (x.hex || 'auto') === b.dataset.ink);
      pickInk(b.dataset.ink === 'auto' ? null : b.dataset.ink, k ? 'Màu chữ · ' + k.name : 'Đã đổi màu chữ');
    });
    themeColor.addEventListener('input', () => {
      prefs.accent = themeColor.value;
      applyAccent(prefs.accent);
      syncLookUI();
    });
    themeColor.addEventListener('change', () => {
      savePrefs(prefs); syncLookUI(); toast('Màu chủ đạo tùy chỉnh');
    });
    inkColor.addEventListener('input', () => {
      prefs.text = inkColor.value;
      applyAccent(prefs.accent);
      syncLookUI();
    });
    inkColor.addEventListener('change', () => {
      savePrefs(prefs); syncLookUI(); toast('Màu chữ tùy chỉnh');
    });

    screen.querySelector('#fl-reset-look').addEventListener('click', () => {
      prefs.accent = DEFAULT_ACCENT;
      prefs.text = null;
      savePrefs(prefs);
      applyAccent(prefs.accent);
      syncLookUI();
      toast('Đã khôi phục giao diện mặc định');
    });

    const devLink = screen.querySelector('#fl-dev-link');
    const devBody = screen.querySelector('#fl-dev-body');
    if (devLink && devBody) {
      devLink.addEventListener('click', () => {
        if (devOpen) { devOpen = false; renderDev(devBody); return; }
        renderDevWarn(devBody, () => { devOpen = true; renderDev(devBody); });
      });
    }

    syncLookUI();

    scrimEl.addEventListener('click', closeDrawer);
    screen.querySelector('#fl-close').addEventListener('click', close);
    doc.addEventListener('keydown', onKey);
  }

  /* ------------------------------------------------ Các tab trong bảng cài đặt */
  function fillReadPane() {
    if (!screen) return;
    loadLog();
    const note = screen.querySelector('#fl-read-note');
    if (note) {
      note.textContent = 'Nguồn hiện tại: ' + (lastStateSource || 'Chưa đọc')
        + ' · Tin nhắn: ' + getMessages().length
        + ' · Bản vá: ' + (data.patchCount || 0)
        + ' · Lãnh địa: ' + data.domains.length;
    }
    const list = screen.querySelector('#fl-src-list');
    fillMyNameNote();
    if (!list) return;
    const chips = [
      ['Biến tin nhắn', 'stat_data nằm trên biến tin nhắn (nguồn chính thức)'],
      ['Biến cuộc trò chuyện', 'Một số gói tích hợp đồng bộ vào biến chat'],
      ['Bản vá lịch sử', 'Khôi phục bằng phát lại JSON Patch'],
      ['Ảnh chụp lưu trữ', 'Dự phòng khi xóa hoặc tạo lại tin nhắn'],
      ['Kho hồ sơ', 'Lưu dấu vân tay & nhật ký riêng cho công trình'],
    ];
    list.innerHTML = chips.map(([name, desc]) => {
      const on = String(lastStateSource || '') === name;
      return '<div class="fl-opt' + (on ? ' on' : '') + '" style="cursor:default">'
        + '<span class="fl-sw" style="--sw:' + (on ? 'var(--fl-accent)' : 'var(--fl-surface2)') + '"></span>'
        + '<u title="' + esc(desc) + '">' + esc(name) + '</u></div>';
    }).join('');
    renderLog();
  }

  function fillMyNameNote() {
    const box = screen.querySelector('#fl-myname');
    const note = screen.querySelector('#fl-myname-note');
    if (box && box.value !== String(prefs.myNames || '')) box.value = String(prefs.myNames || '');
    if (!note) return;
    let names = [];
    try { names = myNames(resolveState(true)); } catch (e) { names = []; }
    const list = (data && data.domains) || [];
    const n = (k) => list.filter((d) => d.own === k).length;
    note.textContent = names.length
      ? 'Đang đối chiếu: ' + names.join(', ')
        + ' · Của mình: ' + n('mine')
        + (n('other') ? ' · Của người khác: ' + n('other') : '')
        + (n('unmarked') ? ' · Chưa rõ: ' + n('unmarked') : '')
      : 'Chưa có danh xưng khả dụng; tạm thời coi mọi lãnh địa chưa gắn thẻ là chưa rõ chủ sở hữu.';
  }

  function logBits(r) {
    const bits = [];
    if (r.idx != null && r.idx >= 0) bits.push('Tin #' + (r.idx + 1));
    if (r.msgs != null) bits.push('Tin nhắn ' + r.msgs);
    if (r.patch != null) bits.push('Bản vá ' + r.patch);
    bits.push('Lãnh địa ' + (r.dom || 0));
    bits.push('Công trình ' + (r.bld || 0));
    bits.push('Kho ' + (r.stored || 0));
    return bits;
  }

  function renderLog() {
    if (!screen) return;
    const box = screen.querySelector('#fl-log');
    const cnt = screen.querySelector('#fl-log-count');
    if (cnt) cnt.textContent = readLog.length ? readLog.length + ' dòng' : '';
    if (!box) return;
    if (!readLog.length) {
      box.innerHTML = '<div class="fl-log-empty">Chưa có nhật ký — hãy bấm "Đọc lại" hoặc chờ AI phản hồi một lượt.</div>';
      return;
    }
    box.innerHTML = readLog.slice().reverse().map((r) => {
      if (r.kind === 'err') {
        return '<div class="fl-log-row err"><b>' + logTime(r.t) + '</b> <u>Lỗi</u> '
          + esc(r.why || '') + ': ' + esc(r.err || '') + '</div>';
      }
      const head = '<b>' + logTime(r.t) + '</b> <i>' + esc(r.why || '') + '</i>'
        + (r.src ? ' <u>' + esc(r.src) + '</u>' : '');
      const nums = '<em class="fl-log-num">' + esc(logBits(r).join(' · ')) + '</em>';
      const chain = Array.isArray(r.note) && r.note.length
        ? '<em>' + esc(r.note.join('\n')) + '</em>' : '';
      return '<div class="fl-log-row">' + head + nums + chain + '</div>';
    }).join('');
  }

  function logPlain() {
    const head = 'Sổ Tay Lãnh Địa v' + VERSION + ' · Nhật ký đọc · ' + new Date().toLocaleString()
      + ' · Chat ' + currentChatId();
    const lines = readLog.map((r) => {
      if (r.kind === 'err') return logTime(r.t) + ' Lỗi ' + (r.why || '') + ': ' + (r.err || '');
      return logTime(r.t) + ' ' + (r.why || '') + (r.src ? ' | ' + r.src : '')
        + '\n            ' + logBits(r).join(' · ')
        + (Array.isArray(r.note) && r.note.length ? '\n            ' + r.note.join('\n            ') : '');
    });
    return head + '\n' + (lines.length ? lines.join('\n') : '(Chưa có bản ghi)');
  }

  function copyText(text, okTip) {
    let done = false;
    const fallback = () => {
      if (done) return;
      try {
        const ta = doc.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
        (doc.body || doc.documentElement).appendChild(ta);
        try { ta.focus(); ta.select(); if (ta.setSelectionRange) ta.setSelectionRange(0, text.length); } catch (e) { /* Bỏ qua */ }
        const ok = doc.execCommand && doc.execCommand('copy');
        if (ta.parentNode) ta.parentNode.removeChild(ta);
        done = true;
        toast(ok ? okTip : 'Trình duyệt chặn sao chép, vui lòng nhấn giữ để chọn thủ công');
      } catch (e) { toast('Trình duyệt chặn sao chép, vui lòng nhấn giữ để chọn thủ công'); }
    };
    try {
      const nav = host.navigator || window.navigator;
      if (nav && nav.clipboard && typeof nav.clipboard.writeText === 'function') {
        nav.clipboard.writeText(text).then(() => { done = true; toast(okTip); }, fallback);
        return;
      }
    } catch (e) { /* Dự phòng */ }
    fallback();
  }

  function fillAboutPane() {
    if (!screen) return;
    const note = screen.querySelector('#fl-about-note');
    if (!note) return;
    const store = countStored ? countStored() : 0;
    const chans = ['hook', 'event', 'data', 'msg'].filter((k) => chan && chan[k]);
    note.innerHTML = 'Sổ Tay Lãnh Địa <b style="color:var(--fl-accent)">v' + esc(VERSION) + '</b> · Kênh phát hiện: '
      + esc(chans.length ? chans.join(' / ') : 'Không có') + '<br>'
      + 'Kho hồ sơ công trình: ' + store + ' mục · Tùy chọn lưu trong localStorage<br>'
      + 'Ghi chú lưu tại <code>_fiefLedgerNotes</code>, ảnh chụp lưu tại <code>_fiefLedgerSnapshot</code> theo file chat.<br>'
      + 'Ẩn ngữ cảnh không ảnh hưởng việc đọc; chỉ xóa hoặc tạo lại tin nhắn mới làm mất trạng thái.';
  }

  /* ------------------------------------------------------ Bảng thông tin API */
  let apiMounted = false;
  function fillApiPane() {
    if (!screen) return;
    const mount = screen.querySelector('#fl-api-mount');
    const note = screen.querySelector('#fl-api-note');
    if (!mount) return;
    const mod = window.__fiefAISettings;
    if (!mod) {
      if (note) note.textContent = 'Module cài đặt AI chưa được tải, vui lòng nạp lại script.';
      return;
    }
    if (note) {
      note.textContent = 'Trang Ngoại Giao, Chính Sách và Chính Thể cần dùng cấu hình API tại đây. '
        + 'Địa chỉ và khóa API chỉ lưu cục bộ trên máy, không ghi vào Lorebook hay khung chat.';
    }
    if (!apiMounted) {
      try {
        mod.mount({ esc, toast: (m) => toast(m) });
      } catch (e) { reportError('Gắn bảng API', e); }
      apiMounted = true;
    }
    try {
      mod.render(mount);
    } catch (e) { reportError('Hiển thị bảng API', e); }
  }

  /* -------------------------------------------------- Bảng lưu trữ */
  let purgePending = null;   // 'domain\u0000name'

  function fillArchPane() {
    if (!screen || !archListEl) return;
    const list = archivedItems('');
    if (!list.length) {
      archListEl.innerHTML = '<div class="fl-sec-note">Chưa có mục nào được đưa vào lưu trữ.<br>'
        + 'Khi ẩn công trình cũ trong ngăn chi tiết, mục đó sẽ xuất hiện tại đây.</div>';
      return;
    }
    const byDom = {};
    for (const it of list) {
      if (!byDom[it.domain]) byDom[it.domain] = [];
      byDom[it.domain].push(it);
    }
    let out = '';
    for (const dn of Object.keys(byDom)) {
      out += '<div class="fl-arch-dom">' + esc(dn) + '</div>';
      for (const it of byDom[dn]) {
        const key = dn + '\u0000' + it.name;
        const pending = purgePending === key;
        out += '<div class="fl-arch-row" data-arch-dom="' + esc(dn) + '" data-arch-name="' + esc(it.name) + '">'
          + '<span class="fl-arch-nm">' + esc(it.name) + '</span>'
          + (it.category ? '<span class="fl-arch-tag">' + esc(it.category) + '</span>' : '')
          + (it.missing ? '<span class="fl-arch-tag">Đã ẩn khỏi biến</span>' : '<span class="fl-arch-tag live">Còn tồn tại</span>')
          + '<span class="fl-arch-act">'
          + '<button class="fl-mini" type="button" data-arch-do="unhide">Khôi phục</button>'
          + '<button class="fl-mini' + (pending ? ' danger' : '') + '" type="button" data-arch-do="purge">'
          + (pending ? 'Xác nhận xóa?' : 'Xóa hẳn') + '</button>'
          + '</span>'
          + '</div>';
      }
    }
    archListEl.innerHTML = out;
  }

  function bindArchPane() {
    if (!archListEl) return;
    archListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-arch-do]');
      if (!btn) return;
      const row = btn.closest('[data-arch-dom]');
      if (!row) return;
      const dn = row.getAttribute('data-arch-dom');
      const nm = row.getAttribute('data-arch-name');
      const act = btn.getAttribute('data-arch-do');
      const key = dn + '\u0000' + nm;

      if (act === 'unhide') {
        const r = unhideItem(dn, nm);
        toast(r.ok ? ('Đã khôi phục "' + nm + '"') : (r.why || 'Khôi phục thất bại'));
        purgePending = null;
        fillArchPane();
        render();
        return;
      }
      if (act === 'purge') {
        if (purgePending !== key) {
          purgePending = key;
          fillArchPane();
          return;
        }
        const r = purgeItem(dn, nm);
        purgePending = null;
        if (!r.ok) toast(r.why || 'Xóa thất bại');
        else {
          toast('Đã xóa "' + nm + '"'
            + (r.snapshotRemoved ? ', đã dọn ' + r.snapshotRemoved + ' mục trong ảnh chụp' : ''));
        }
        fillArchPane();
        render();
      }
    });
  }

  function onKey(e) {
    if (!screen || !screen.classList.contains('on')) return;
    if (e.key !== 'Escape') return;
    e.preventDefault();
    if (drawerEl && drawerEl.classList.contains('on')) { closeDrawer(); return; }
    if (page !== 'Lãnh Địa') { goPage('Lãnh Địa'); return; }
    close();
  }

  function bindStarDrag() {
    let drag = null;
    let dragged = false;
    let lastOpen = 0;

    const tap = (e) => {
      if (dragged) { dragged = false; return; }
      const now = Date.now();
      if (now - lastOpen < 220) return;
      lastOpen = now;
      if (e && e.cancelable) { try { e.preventDefault(); } catch (err) { /* Bỏ qua */ } }
      try {
        star.classList.remove('fl-flash');
        void star.offsetWidth;
        star.classList.add('fl-flash');
        setTimeout(() => star.classList.remove('fl-flash'), 1100);
      } catch (err) { /* Bỏ qua */ }
      open();
    };

    const onDown = (e) => {
      if (e.button != null && e.button !== 0) return;
      const r = star.getBoundingClientRect();
      drag = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, moved: false };
      dragged = false;
      try { star.setPointerCapture(e.pointerId); } catch (err) { /* Bỏ qua */ }
      star.classList.add('fl-dragging');
    };

    const onMove = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.sqrt(dx * dx + dy * dy) < 9) return;
      drag.moved = true;
      dragged = true;
      const w = star.offsetWidth || 58, h = star.offsetHeight || 58;
      const vw = host.innerWidth || doc.documentElement.clientWidth || 800;
      const vh = host.innerHeight || doc.documentElement.clientHeight || 600;
      star.style.left = Math.max(4, Math.min(vw - w - 4, drag.l + dx)) + 'px';
      star.style.top = Math.max(4, Math.min(vh - h - 4, drag.t + dy)) + 'px';
      star.style.right = 'auto';
      if (e.cancelable) e.preventDefault();
    };

    const onUp = (e) => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      star.classList.remove('fl-dragging');
      try { star.releasePointerCapture(e.pointerId); } catch (err) { /* Bỏ qua */ }
      if (moved) {
        prefs.pos = { left: star.style.left, top: star.style.top };
        savePrefs(prefs);
        setTimeout(() => { dragged = false; }, 60);
      } else tap(e);
    };

    star.addEventListener('pointerdown', onDown);
    star.addEventListener('pointermove', onMove);
    star.addEventListener('pointerup', onUp);
    star.addEventListener('pointercancel', onUp);
    star.addEventListener('click', tap);
    star.addEventListener('touchend', tap);

    doc.addEventListener('pointerup', (e) => {
      if (!star || screen.classList.contains('on')) return;
      if (drag && drag.moved) return;
      if (e.button != null && e.button !== 0) return;
      const r = star.getBoundingClientRect();
      if (r.width < 1) return;
      const pad = 8;
      if (e.clientX >= r.left - pad && e.clientX <= r.right + pad
        && e.clientY >= r.top - pad && e.clientY <= r.bottom + pad) tap(e);
    }, true);
  }

  let vpBound = false;
  function fitViewport() {
    try {
      const vv = (host && host.visualViewport) || window.visualViewport;
      const w = (vv && vv.width) || (host && host.innerWidth) || window.innerWidth || 0;
      const h = (vv && vv.height) || (host && host.innerHeight) || window.innerHeight || 0;
      if (h >= 320) screen.style.height = Math.round(h) + 'px';
      if (w >= 240) screen.style.width = Math.round(w) + 'px';
    } catch (e) { /* Bỏ qua */ }
    if (!vpBound) {
      vpBound = true;
      try {
        window.addEventListener('resize', fitViewport);
        const vv2 = (host && host.visualViewport) || window.visualViewport;
        if (vv2 && vv2.addEventListener) vv2.addEventListener('resize', fitViewport);
      } catch (e) { /* Bỏ qua */ }
    }
  }

  function open() {
    try {
      fitViewport();
      screen.classList.add('on');
      screen.classList.add('vis');
      screen.style.display = 'flex';
      screen.style.opacity = '1';
      screen.style.transform = 'none';
      screen.style.pointerEvents = 'auto';
      rescan(false, 'Mở bảng');
      scanMessages();
      setTimeout(showSelfCheck, 500);
    } catch (err) {
      reportError('open', err);
    }
  }

  function showSelfCheck() {
    try {
      if (!screen.classList.contains('on')) return;
      const r = screen.getBoundingClientRect();
      const rr = root.getBoundingClientRect();
      const cs = host.getComputedStyle ? host.getComputedStyle(screen) : null;
      if (r.width >= 80 && r.height >= 80) return;
      let box = doc.getElementById('fief-ledger-diagbox');
      if (!box) {
        box = el('div');
        box.id = 'fief-ledger-diagbox';
        box.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:2147483647;'
          + 'background:#c02020;color:#fff;font:13px/1.6 monospace;padding:10px;'
          + 'border-radius:4px;pointer-events:none;word-break:break-all;';
        root.appendChild(box);
      }
      box.textContent = 'Tự kiểm Sổ Tay Lãnh Địa · Bảng ' + Math.round(r.width) + 'x' + Math.round(r.height)
        + ' · Khung ' + Math.round(rr.width) + 'x' + Math.round(rr.height)
        + ' · ' + (cs ? cs.display + '/' + cs.opacity + '/' + cs.position : 'no-style')
        + ' · v' + VERSION;
    } catch (e) { /* Bỏ qua */ }
  }

  function close() {
    try { closeDrawer(); } catch (err) { /* Bỏ qua */ }
    page = 'Lãnh Địa';
    screen.classList.remove('vis');
    screen.style.opacity = '0';
    screen.style.pointerEvents = 'none';
    setTimeout(() => {
      if (screen.classList.contains('vis')) return;
      screen.classList.remove('on');
      screen.style.display = 'none';
      screen.style.transform = '';
    }, 200);
  }

  function requestAnimationFrameSafe(fn) {
    try {
      if (typeof host.requestAnimationFrame === 'function') {
        host.requestAnimationFrame.call(host, fn);
        return;
      }
    } catch (err) { /* Bỏ qua */ }
    try {
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(fn);
        return;
      }
    } catch (err) { /* Bỏ qua */ }
    setTimeout(fn, 16);
  }

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove('on'), 2800);
  }

  let lastError = '';
  function reportError(tag, err) {
    const msg = (err && (err.message || err.reason)) || String(err);
    lastError = tag + ': ' + msg;
    try { console.error('[Sổ Tay Lãnh Địa] ' + tag, err); } catch (e) { /* Bỏ qua */ }
    try { logPush('err', { why: tag, err: msg }); } catch (e) { /* Bỏ qua */ }
    try { toast('Đã xảy ra lỗi: ' + msg); } catch (e) { /* Bỏ qua */ }
  }

  /* ------------------------------------------------------- Lãnh địa hiện tại */
  function currentDomain() {
    if (!data.domains.length) return null;
    if (domIdx >= data.domains.length) domIdx = 0;
    const d = data.domains[domIdx];
    if (d) domName = d.name;
    return d;
  }

  function keepDomainFocus() {
    const list = (data && data.domains) || [];
    if (!list.length) { domIdx = 0; domName = ''; return; }
    const at = domName ? list.findIndex((d) => d.name === domName) : -1;
    if (at >= 0) { domIdx = at; return; }
    const first = list.findIndex((d) => d.relation === 'Trực thuộc' || d.relation === 'Đại quản'
      || d.relation === 'Cấp dưới' || d.relation === 'Phụ thuộc');
    domIdx = first >= 0 ? first : 0;
    domName = list[domIdx] ? list[domIdx].name : '';
  }

  function sumMoney(list) {
    let n = 0;
    for (const x of list || []) n += (x.amount || 0);
    return n;
  }

  /** Quân đồn trú: hợp nhất dòng [Quân sự] trong khối tổng quan với mục quân sự trong internal_assets */
  function militaryOf(d) {
    const map = new Map();
    for (const it of d.items || []) {
      const cat = String(it.category || '');
      const isTroopCat = /binh chủng|quân đoàn|bộ đội|hạm đội|quân chính/i.test(cat)
        || (cat === 'Quân sự' && (Number(it.quantity) > 1 || !it.space));
      if (!isTroopCat) continue;
      map.set(it.name, {
        name: it.name,
        n: numberOf(it.quantity) || 0,
        tier: it.quality || '',
        status: it.status || '',
        fx: it.effects || [],
        from: 'Tài sản nội bộ',
      });
    }

    const hasDetail = map.size > 0;
    for (const u of (d.info && d.info.military) || []) {
      const key = String(u.unit || '').trim();
      if (!key) continue;

      let cur = map.get(key);
      if (!cur && hasDetail) {
        for (const [k, v] of map) {
          if (k.indexOf(key) >= 0 || key.indexOf(k) >= 0) { cur = v; break; }
        }
      }

      if (cur) {
        cur.n = numberOf(u.count) || cur.n;
        cur.tier = u.tier || cur.tier;
        cur.from = 'Khối tổng quan + Tài sản nội bộ';
      } else if (!hasDetail) {
        map.set(key, {
          name: key, n: numberOf(u.count) || 0, tier: u.tier || '',
          status: '', fx: [], from: 'Khối tổng quan',
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.n - a.n);
  }

  /* ------------------------------------------------------------ Phần đầu */
  function renderTop(d) {
    const list = data.domains || [];
    if (!list.length) { domselEl.innerHTML = ''; return; }

    const realRoots = list.filter((x) => !x.parentName && x.relation !== 'Chỉ khối');
    const roots = realRoots.length ? realRoots : list.filter((x) => !x.parentName);
    const chain = [];
    let cur = d;
    for (let guard = 0; cur && guard < 12; guard += 1) {
      chain.unshift(cur);
      cur = cur.parentName ? list.find((x) => x.name === cur.parentName) : null;
    }

    let html = '';
    if (roots.length > 1) {
      html += roots.map((x) => {
        const i = list.indexOf(x);
        const cls = ['fl-domchip'];
        if (i === domIdx) cls.push('on');
        if (x.relation === 'Vùng chứa') cls.push('box');
        if (x.own === 'other') cls.push('other');
        const rel = x.relation && x.relation !== 'Trực thuộc' ? `<em>${esc(x.relation)}</em>` : '';
        return `<span class="${cls.join(' ')}" data-i="${i}">${esc(x.name)}${rel}</span>`;
      }).join('');
    }

    if (chain.length > 1) {
      html += `<span class="fl-crumb">${chain.map((x, i) => {
        const last = i === chain.length - 1;
        return `${i ? '<s>›</s>' : ''}<b data-i="${list.indexOf(x)}"${last ? ' class="on"' : ''}>${esc(x.name)}</b>`;
      }).join('')}</span>`;
    }

    domselEl.innerHTML = html;
    domselEl.querySelectorAll('[data-i]').forEach((c) => {
      c.addEventListener('click', () => {
        domIdx = Number(c.dataset.i) || 0;
        const cur2 = data.domains[domIdx];
        domName = cur2 ? cur2.name : '';
        closeDrawer();
        render();
      });
    });
  }

  function chipsOf(d) {
    const meta = d.meta || {};
    const info = d.info || {};
    const out = [];
    const tierName = (d.tier && d.tier.name) || meta.tierText || info.tierText;
    if (tierName) out.push(['Quy mô ' + tierName, 'gold']);
    const power = meta.faction || info.faction;
    if (power) out.push(['Trực thuộc ' + power, '']);
    const q = meta.quality || '';
    if (q) out.push(['Phẩm chất ' + q, '']);
    const mode = meta.govMode || info.govMode;
    if (mode) out.push(['Quản trị ' + mode, 'green']);
    const st = meta.landState || info.status || landStateOf((d && d.asset) || {});
    if (st) out.push(['Trạng thái ' + st, '']);
    if (meta.owner) out.push(['Sở hữu ' + meta.owner, '']);
    if (d.relation === 'Đại quản') out.push(['Đại quản', 'blue']);
    if (d.auth && d.auth.source) out.push(['Trị quyền ' + d.auth.source, '']);
    const kids = ((data && data.domains) || []).filter((x) => x !== d && x.parentName === d.name);
    if (kids.length) {
      const cnt = {};
      for (const k of kids) cnt[k.relation] = (cnt[k.relation] || 0) + 1;
      out.push(['Thuộc địa ' + Object.keys(cnt).map((k) => k + ' ' + cnt[k]).join(' · '), 'blue']);
    }
    if (d.parentName) out.push(['Cấp trên ' + d.parentName, '']);
    if (d.relation === 'Thụ phong' || d.relation === 'Ngoại lai') out.push([d.relation, '']);
    if (d.own === 'unmarked' && !meta.owner) out.push(['Chưa rõ chủ sở hữu', '']);
    if (info.governance && info.governance.deputy) out.push(['Phó tá ' + info.governance.deputy, '']);
    if (d.fromStore && !d.items.some((x) => !x.missing)) out.push(['Khôi phục từ kho', 'blue']);
    return out.map(([t, c]) => `<span class="fl-chip ${c}">${esc(t)}</span>`).join('');
  }

  function renderHero(d) {
    if (!d) {
      heroEl.innerHTML = '';
      return;
    }
    const meta = d.meta || {};
    const loc = meta.location || '';
    const tier = d.tier;
    const n = tier ? tier.n : 0;
    let segs = '';
    for (let i = 1; i <= TIERS.length; i += 1) {
      segs += `<div class="fl-seg${i <= n ? ' on' : ''}${i === n ? ' cur' : ''}"></div>`;
    }
    const next = tier ? TIERS[tier.n] : null;
    heroEl.innerHTML = `
      <div class="fl-crest">${crestSvg(d.name, tier)}</div>
      <div class="fl-hmain">
        <div class="fl-hname">${esc(d.name)}</div>
        <div class="fl-hsub">${esc(loc || (d.fromBlock ? 'Chỉ đọc được từ khối tổng quan' : 'Chưa ghi vị trí'))}</div>
        <div class="fl-chips">${chipsOf(d)}</div>
      </div>
      <div class="fl-ladder"${tier ? ` title="${esc(tierDetails(tier))}"` : ''}>
        <div class="fl-lad-h"><i>QUY MÔ</i><b>${tier ? esc(tier.name) : 'Chưa rõ'}</b>${tier ? `<i>${tier.n}/${TIERS.length}</i>` : ''}</div>
        <div class="fl-segs">${segs}</div>
        <div class="fl-lad-f">${tier ? `${tierSlots(tier)} ô công trình · Kết dư cơ bản ${tier.base}` : 'Chưa nhận diện được bậc quy mô'}</div>
        <div class="fl-lad-n">${next ? `Bậc kế: ${next.name} · ${tierSlots(next)} ô · ${next.base}` : (tier ? 'Đã đạt bậc cao nhất' : '')}</div>
      </div>`;
  }

  function meterHtml(score, cls) {
    if (score == null) return '';
    return `<div class="fl-meter ${cls}"><s style="width:${Math.max(4, Math.min(100, score))}%"></s></div>`;
  }

  function renderMetrics(d) {
    if (!d) { screen.querySelector('#fl-metrics').innerHTML = ''; return; }
    const g = d.gov || {};
    const q = scoreOf(g.order);
    const m = scoreOf(g.morale);
    const stock = stockOf(g.supplies);
    const units = militaryOf(d);
    const troops = units.reduce((a, u) => a + (u.n || 0), 0);

    let pips = '';
    for (let i = 1; i <= 4; i += 1) pips += `<s class="${i <= stock.i ? 'on' : ''}"></s>`;
    const pipCls = stock.i === 1 ? 'bad' : stock.i === 2 ? 'warn' : '';

    const qCls = q == null ? '' : q >= 70 ? 'good' : q < 40 ? 'bad' : '';
    const mCls = m == null ? '' : m >= 70 ? 'good' : m < 40 ? 'bad' : '';

    const cells = [
      `<div class="fl-metric"><i>TRỊ AN</i><b>${q == null ? esc(g.order || '—') : q + '<u>/100</u>'}</b>${meterHtml(q, qCls)}</div>`,
      `<div class="fl-metric"><i>DÂN TÂM</i><b>${m == null ? esc(g.morale || '—') : m + '<u>/100</u>'}</b>${meterHtml(m, mCls)}</div>`,
      `<div class="fl-metric"><i>VẬT TƯ</i><b>${esc(stock.name)}</b><div class="fl-pips ${pipCls}">${pips}</div></div>`,
      `<div class="fl-metric"><i>DÂN SỐ</i><b>${esc(g.population || '—')}</b><div class="fl-metric-note">Dân số thực tế</div></div>`,
      `<div class="fl-metric"><i>NGÂN KHỐ</i><b title="${g.treasury == null ? '' : fmtNum(g.treasury) + ' ' + esc(g.currency || '')}">${g.treasury == null ? '—' : fmtCompact(g.treasury)}<small class="fl-cur">${esc(g.currency || '')}</small></b></div>`,
      `<div class="fl-metric"><i>QUÂN SỰ</i><b title="${troops ? fmtNum(troops) + ' quân' : ''}">${troops ? fmtCompact(troops) : '—'}<small>${troops ? ' quân' : ''}</small></b></div>`,
    ];
    screen.querySelector('#fl-metrics').innerHTML = cells.join('');
  }

  /* ------------------------------------------------------ Chuyển trang */
  function applyPage() {
    const isFief = page === 'Lãnh Địa';
    if (heroEl) heroEl.style.display = isFief ? '' : 'none';
    if (metricsEl) metricsEl.style.display = isFief ? '' : 'none';
    if (tabsEl) tabsEl.style.display = isFief ? '' : 'none';
    if (viewEl) viewEl.style.display = page === 'Cài Đặt' ? 'none' : '';
    if (settingsEl) settingsEl.classList.toggle('on', page === 'Cài Đặt');
    if (page === 'Cài Đặt') { try { showSetPane(); } catch (e) { /* Bỏ qua */ } }
  }

  function goPage(k) {
    if (!k || page === k) return;
    page = k;
    if (k !== 'Lãnh Địa') selected = null;
    try { screen.scrollTop = 0; } catch (e) { /* Bỏ qua */ }
    if (viewEl) viewEl.scrollTop = 0;
    try {
      const d = currentDomain();
      applyPage();
      renderNav();
      renderView(d);
      renderFoot();
    } catch (e) {
      render();
    }
  }

  function renderNav() {
    if (!navEl) return;
    navEl.innerHTML = PAGES.map((p) => {
      const on = page === p.k;
      return '<div class="fl-nav-i' + (on ? ' on' : '') + '" data-p="' + p.k + '"'
        + ' role="tab" aria-selected="' + (on ? 'true' : 'false') + '" title="' + p.k + '">'
        + '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"'
        + ' stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
        + p.p.map((d) => '<path d="' + d + '"/>').join('') + '</svg>'
        + '<span class="fl-nav-lb"><b>' + p.k + '</b>'
        + (p.tag ? '<i class="fl-nav-tag">' + p.tag + '</i>' : '')
        + '</span>'
        + '</div>';
    }).join('');
  }

  function renderTabs(d) {
    const counts = {
      'Công Trình': d ? d.items.length : 0,
      'Quân Chính': d ? militaryOf(d).length : 0,
      'Tài Nguyên': d && d.info ? d.info.products.length : 0,
      'Sổ Sách': d && d.report ? 1 : 0,
      'Quy Hoạch': data.plans.length,
    };
    tabsEl.innerHTML = TABS.map((t) => {
      const c = counts[t];
      return `<div class="fl-tab${tab === t ? ' on' : ''}" data-t="${t}">${t}${c ? `<u>${c}</u>` : ''}</div>`;
    }).join('');
    tabsEl.querySelectorAll('.fl-tab').forEach((n) => {
      n.addEventListener('click', () => {
        tab = n.dataset.t;
        catFilter = 'Tất Cả';
        keyword = '';
        render();
      });
    });
    renderArchBar(d);
  }

  function renderArchBar(d) {
    if (!archBarEl) return;
    const dn = d ? d.name : '';
    const mine = dn ? archivedItems(dn) : [];
    const all = archivedItems('');
    if (!all.length) { archBarEl.innerHTML = ''; return; }
    const n = mine.length;
    const other = all.length - n;
    archBarEl.innerHTML = '<span class="fl-arch-bar" id="fl-arch-open">'
      + '<b>Lưu Trữ</b>'
      + (n ? 'Lãnh địa này ' + n + ' mục' : 'Lãnh địa này trống')
      + (other ? ' · Nơi khác ' + other + ' mục' : '')
      + '</span>';
    const open = archBarEl.querySelector('#fl-arch-open');
    if (open) {
      open.addEventListener('click', () => {
        goPage('Cài Đặt');
        if (showSetPane) showSetPane('arch');
      });
    }
  }

  function renderFoot() {
    if (!sayEl) return;
    const n = data.domains.reduce((a, d) => a + d.items.length, 0);
    const arch = data.domains.reduce((a, d) => a + d.items.filter((it) => it.missing).length, 0);
    sayEl.innerHTML = data.domains.length
      ? `Lãnh địa <b>${data.domains.length}</b> · Công trình <b>${n}</b>${arch ? ` · Hồ sơ <b>${arch}</b>` : ''} · Nguồn <b>${esc(lastStateSource)}</b> · ${data.msgCount} tin · ${data.patchCount} bản vá`
      : `Chưa đọc được lãnh địa · Nguồn ${esc(lastStateSource)} · ${data.msgCount} tin`;
    if (!data.domains.length) sayEl.style.color = 'rgba(212,127,108,.75)';
    else sayEl.style.color = '';
  }

  /* ------------------------------------------------------------ Tổng quan */
  function section(title, note, body) {
    return `<div class="fl-sec"><div class="fl-sec-h"><span>${title}</span><s></s>${note ? `<em>${note}</em>` : ''}</div>${body}</div>`;
  }

  function noticesOf(d) {
    const g = d.gov || {};
    const info = d.info || {};
    const out = [];
    const push = (label, text) => {
      const t = String(text || '').trim();
      if (!t) return;
      for (const x of out) if (x.text === t) return;
      out.push({ label, text: t });
    };
    for (const x of info.events || []) push('Chính vụ', x);
    for (const x of info.buildings || []) push('Kiến trúc', x.name + (x.qty && Number(x.qty) > 1 ? ' ×' + x.qty : '') + (x.status ? ' · ' + x.status : ''));
    for (const it of d.items || []) if (/xây dựng|thi công/i.test(it.status)) push('Đang xây', it.name);
    if (d.report && d.report.pending) push('Chờ duyệt', d.report.pending.issue);
    for (const x of info.neighbours || []) push('Lân bang', x);
    if (!out.length && g.status) push('Cục diện', g.status);
    return out;
  }

  function catCounts(d) {
    const map = new Map();
    for (const it of d.items || []) {
      const k = it.category || 'Khác';
      const cur = map.get(k) || { all: 0, on: 0, build: 0 };
      cur.all += 1;
      if (bucketOf(it.status) === 'Đang vận hành') cur.on += 1;
      if (bucketOf(it.status) === 'Đang xây dựng') cur.build += 1;
      map.set(k, cur);
    }
    return Array.from(map.entries()).sort((a, b) => b[1].all - a[1].all);
  }

  function overviewHtml(d) {
    const g = d.gov || {};
    const info = d.info || {};
    const notices = noticesOf(d);

    let html = '';

    const noticeBody = notices.length
      ? `<div class="fl-box fl-notice fl-notice-2">${notices.slice(0, 8).map((x) => `<div class="fl-notice-r"><i></i><span><b>${esc(x.label)}</b> ${esc(x.text)}</span></div>`).join('')}</div>`
      : `<div class="fl-box"><div class="fl-empty" style="padding:16px 8px"><small>Khối tổng quan chưa có chính vụ, công trình hay động thái lân bang</small></div></div>`;
    html += section('CHÍNH VỤ', notices.length ? 'Những việc trọng yếu hiện tại' : '', noticeBody);

    const kids = (data.domains || []).filter((x) => x !== d && x.parentName === d.name);
    if (kids.length || d.parentName) {
      const cnt = {};
      for (const k of kids) cnt[k.relation] = (cnt[k.relation] || 0) + 1;
      const sub = kids.length
        ? Object.keys(cnt).map((k) => k + ' ' + cnt[k]).join(' · ')
        : 'Không có cấp dưới';
      const upRow = d.parentName
        ? `<div class="fl-subrow fl-subup" data-dom="${esc(d.parentName)}">↑ ${esc(d.parentName)}</div>`
        : '';
      const rows = kids.map((k) => {
        const g2 = k.gov || {};
        const gi = k.info || {};
        const tierName = (k.tier && k.tier.name) || (k.meta && k.meta.tierText) || '—';
        const vault = g2.treasury;
        const money = vault == null ? '—' : fmtNum(vault) + ' ' + (g2.currency || '');
        const merged = vault === 0 ? ' (Hợp toán)' : '';
        const units2 = militaryOf(k);
        const troops = units2.reduce((a, u) => a + (u.n || 0), 0);
        const ownMark = k.own === 'unmarked' ? ' <span class="fl-tag">Chưa rõ chủ</span>' : '';
        const owner = String((k.meta && k.meta.owner) || '');
        const ownerMark = owner && k.own !== 'mine' ? ' · Sở hữu ' + esc(owner) : '';
        const more = (data.domains || []).some((x) => x.parentName === k.name)
          ? '<span class="fl-more">›</span>' : '';
        return `<div class="fl-kv fl-subrow" data-dom="${esc(k.name)}" style="display:block;padding:9px 0">
          <div style="display:flex;align-items:baseline;gap:9px">
            <span style="flex:1;color:var(--fl-bright);font-size:calc(12.5px * var(--fl-fs,1));letter-spacing:.3px">${esc(k.name)}</span>
            <span class="fl-tag">${esc(tierName)}</span>
            <span style="color:var(--fl-dimmer);font-size:calc(10.5px * var(--fl-fs,1))">${esc(k.relation || '')}${more}</span>
          </div>
          <div style="margin-top:5px;font-size:calc(11px * var(--fl-fs,1));color:rgba(var(--fl-text-rgb),.6)">
            Trị an ${esc(String(g2.order || gi.order || '—'))} · Dân tâm ${esc(String(g2.morale || gi.morale || '—'))}
            · Ngân khố ${esc(money)}${merged} · Quân đồn trú ${troops ? fmtNum(troops) + ' quân' : '—'}${ownerMark}${ownMark}
          </div>
        </div>`;
      }).join('');
      html += section('THUỘC ĐỊA', sub, `<div class="fl-box"><div class="fl-kvs">${upRow}${rows}</div></div>`);
    } else if (d.own === 'unmarked') {
      html += section('THUỘC ĐỊA', 'Chưa rõ chủ sở hữu', `<div class="fl-box"><div class="fl-notice">
        <div class="fl-notice-r"><i></i><span>Thẻ của lãnh địa này chưa có <b>[Người sở hữu:]</b> nên chưa thể xác định có thuộc về bạn hay không.
          Hãy điền vào mục "Cài Đặt → Đọc Dữ Liệu → Danh xưng" để đối chiếu chính xác.</span></div>
      </div></div>`);
    }

    html += `<div class="fl-duo"><div>`;

    const total = g.totalSpace || 0;
    const free = g.freeSpace || 0;
    const used = Math.max(0, total - free);
    if (total) {
      const pct = Math.min(100, Math.round((used / total) * 100));
      html += section('TỔNG DIỆN TÍCH', '', `<div class="fl-box">
        <div class="fl-space-h"><span>Đã dùng ${fmtArea(used)}</span><b>${pct}%</b></div>
        <div class="fl-space-bar"><s style="width:${Math.max(2, pct)}%"></s></div>
        <div class="fl-space-h" style="margin-top:8px"><span>Tổng ${fmtArea(total)}</span><span>Trống ${fmtArea(free)}</span></div>
      </div>`);
    }

    const cats = catCounts(d);
    if (cats.length) {
      html += section('CƠ CẤU CÔNG TRÌNH', d.items.length + ' hạng mục', `<div class="fl-box" style="padding:8px 14px">
        ${cats.map(([k, v]) => `<div class="fl-kv" data-cat="${esc(k)}" style="padding:7px 0">
          <k style="width:auto;display:flex;align-items:center;gap:8px;color:var(--fl-cat)">
            <span class="fl-ic" style="width:14px;height:14px;display:block;flex:none;opacity:.9">${iconOf(k)}</span>${esc(k)}</k>
          <v style="text-align:right;font-variant-numeric:tabular-nums;color:rgba(var(--fl-text-rgb),.9)">${v.all}<span class="fl-catnote" style="color:var(--fl-dimmer);font-size: calc(11px * var(--fl-fs, 1))"> · Vận hành ${v.on} · Đang xây ${v.build}</span></v>
        </div>`).join('')}
      </div>`);
    }

    html += `</div><div>`;

    if (info.governance) {
      const t = info.governance;
      html += section('TRỊ HẠ', '', `<div class="fl-box"><div class="fl-kvs">
        ${[['Chức danh', t.title], ['Lãnh chúa', t.lead], ['Phó tá', t.deputy], ['Thái độ', t.attitude]]
          .filter((x) => x[1]).map(([k, v]) => `<div class="fl-kv"><k>${k}</k><v>${esc(v)}</v></div>`).join('')}
      </div></div>`);
    }

    if ((info.landmarks || []).length) {
      html += section('THẮNG CẢNH', '', `<div class="fl-box"><div class="fl-notice">
        ${info.landmarks.map((x) => `<div class="fl-notice-r"><i></i><span>${esc(x)}</span></div>`).join('')}
      </div></div>`);
    }

    const intro = g.descBody || (d.meta && d.meta.location) || '';
    if (intro) {
      html += section('MÔ TẢ', '', `<div class="fl-box fl-desc">${esc(intro).replace(/\n/g, '<br>')}</div>`);
    }

    html += `</div></div>`;
    return html;
  }

  /* ------------------------------------------------------------ Công trình */
  function itemsOf(d) {
    const list = (d.items || []).slice();
    const cats = [];
    for (const it of list) if (cats.indexOf(it.category) < 0) cats.push(it.category);
    return { list, cats };
  }

  function buildingCardHtml(it) {
    const key = it.domain + '::' + it.name;
    const hasNote = !!(notes[key] && notes[key].trim());
    const out = it.output || (/\d/.test(it.quant || '') ? it.quant : '');
    return `<div class="fl-card" data-cat="${esc(it.category)}" data-k="${esc(key)}">
      <div class="fl-card-t">
        <span class="fl-ic">${iconOf(it.category)}</span>
        <span class="fl-card-n">${esc(it.name)}</span>
        ${hasNote ? '<span class="fl-dot" title="Có ghi chú"></span>' : ''}
      </div>
      <div class="fl-card-m">
        <span class="fl-pill ${statusClass(it.status)}">${esc(it.status || 'Chưa rõ')}</span>
        ${it.removed ? '<span class="fl-tag">Đã dỡ</span>' : (it.missing ? '<span class="fl-tag">Hồ sơ</span>' : '')}
        ${it.quality ? `<span class="fl-tag gold">${esc(it.quality)}</span>` : ''}
        ${it.location ? `<span class="fl-tag">${esc(it.location)}</span>` : ''}
        ${it.quantity && Number(it.quantity) > 1 ? `<span class="fl-tag">×${esc(it.quantity)}</span>` : ''}
      </div>
      ${it.brief || it.desc ? `<div class="fl-card-d">${esc(it.brief || it.desc)}</div>` : ''}
      ${out ? `<div class="fl-card-o"><b>${esc(out)}</b></div>` : ''}
    </div>`;
  }

  function buildingsHtml(d) {
    const { list, cats } = itemsOf(d);
    if (!list.length) {
      return `<div class="fl-empty"><b>◇</b>Chưa có hồ sơ công trình
        <small>${d.fromBlock ? 'Hiện mới đọc được khối tổng quan, chưa có chi tiết internal_assets' : 'Trong internal_assets chưa có mục nào'}</small>
        <small>Nhấn "Tự kiểm" để xem trạng thái kết nối dữ liệu</small></div>`;
    }
    const f = catFilter;
    const kw = keyword.trim().toLowerCase();
    const shown = list.filter((it) => {
      if (f !== 'Tất Cả' && it.category !== f) return false;
      if (!kw) return true;
      const hay = [it.name, it.category, it.location, it.quant, it.output, it.quality, it.desc].join(' ').toLowerCase();
      return hay.indexOf(kw) >= 0;
    });

    const chip = (label, n, on, cat) => `<span class="fl-fchip${on ? ' on' : ''}" data-f="${esc(label)}" data-cat="${esc(cat || '')}">${cat ? `<i></i>` : ''}${esc(label)}<u>${n}</u></span>`;

    let bar = `<div class="fl-chipbar">${chip('Tất Cả', list.length, f === 'Tất Cả')}`;
    for (const c of cats) bar += chip(c, list.filter((x) => x.category === c).length, f === c, c);
    bar += `<input class="fl-q" id="fl-q" type="text" placeholder="Tìm công trình / vị trí / sản lượng..." value="${esc(keyword)}"></div>`;

    if (!shown.length) return bar + '<div class="fl-empty"><b>◇</b>Không có công trình phù hợp</div>';

    const groups = new Map();
    for (const it of shown) {
      const g = it.location || 'Chưa phân khu';
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(it);
    }
    let html = bar;
    for (const [g, arr] of groups) {
      arr.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
      html += section(esc(g).toUpperCase(), `${arr.length} mục`, `<div class="fl-cards">${arr.map(buildingCardHtml).join('')}</div>`);
    }
    return html;
  }

  /* ------------------------------------------------------------ Quân chính */
  function militaryHtml(d) {
    const units = militaryOf(d);
    const max = units.reduce((a, u) => Math.max(a, u.n || 0), 0) || 1;
    const troops = units.reduce((a, u) => a + (u.n || 0), 0);
    const report = d.report;
    const FORMATION = [
      'Dân binh và đội tuần tra',
      'Dân binh và đội tuần tra',
      'Đội thủ bị, gồm một ít lính chuyên nghiệp',
      'Quân đồn trú thường trực, có thể có kỵ binh hoặc ma đạo',
      'Quân đoàn biên chế hoàn chỉnh, có thể có đơn vị bay hoặc ma vật lớn',
      'Nhiều quân đoàn và quân phòng biên',
      'Quân thường trực, cấm vệ quân và lực lượng tổng động viên dự bị',
      'Quân đoàn vị diện, thủ bị liên giới và thần quyến vệ đội',
    ];
    const formation = d.tier ? FORMATION[d.tier.n - 1] : '';
    const pay = report ? report.expense.filter((x) => /quân|lương|binh|đồn trú/i.test(x.item)) : [];
    const payer = pay.reduce((a, x) => a + (x.amount || 0), 0);

    if (!units.length) {
      const kids = ((data && data.domains) || []).filter((x) => x !== d && x.parentName === d.name);
      if (kids.length) {
        return `<div class="fl-empty"><b>◇</b>Cấp này không trực tiếp giữ quân đồn trú
          <small>Quân số nằm ở ${kids.length} lãnh địa cấp dưới (xem mục Thuộc Địa ở Tổng Quan)</small></div>`;
      }
      return `<div class="fl-empty"><b>◇</b>Chưa có hồ sơ quân đồn trú
        <small>Biên chế quân sự được ghi trong internal_assets với nhãn [Loại:Quân sự] và quantity là quân số</small></div>`;
    }

    let html = section('QUÂN SỰ', `Tổng ${fmtNum(troops)} quân · ${units.length} biên chế`, `<div class="fl-box"><div class="fl-kvs">
      ${units.map((u) => `<div class="fl-kv" style="display:block;padding:10px 0">
        <div style="display:flex;align-items:baseline;gap:10px">
          <span style="flex:1;font-size: calc(13px * var(--fl-fs, 1));color:var(--fl-bright);letter-spacing:.3px">${esc(u.name)}</span>
          ${u.tier ? `<span class="fl-tag gold">${esc(u.tier)}</span>` : ''}
          <span style="font-variant-numeric:tabular-nums;color:rgba(var(--fl-text-rgb),.9);font-size: calc(13px * var(--fl-fs, 1))">${u.n ? fmtNum(u.n) + ' quân' : '—'}</span>
        </div>
        <div class="fl-space-bar" style="margin-top:8px;height:3px"><s style="width:${Math.max(3, Math.round((u.n || 0) / max * 100))}%;background:linear-gradient(90deg,rgba(126,156,201,.28),rgba(126,156,201,.72))"></s></div>
        ${(u.fx || []).length ? `<div class="fl-fx" style="margin-top:9px;gap:5px">${u.fx.slice(0, 4).map((e) => `<div class="fl-fx-r" style="font-size: calc(11.5px * var(--fl-fs, 1))"><b style="min-width:72px;color:rgba(126,156,201,.85)">${esc(e.k)}</b><span style="color:rgba(var(--fl-text-rgb),.62)">${esc(e.v)}</span></div>`).join('')}</div>` : ''}
        ${u.status ? `<div style="margin-top:7px;font-size: calc(10.5px * var(--fl-fs, 1));color:var(--fl-dimmer);letter-spacing:.3px">${esc(u.status)} · ${esc(u.from)}</div>` : ''}
      </div>`).join('')}
    </div></div>`);

    html += section('QUÂN PHÍ', '', `<div class="fl-box"><div class="fl-kvs">
      <div class="fl-kv"><k>Quân phí định kỳ</k><v class="mono">${pay.length ? fmtNum(payer) + ' ' + esc(report.currency || '') : 'Chưa tách dòng riêng trong sổ sách'}</v></div>
      ${formation ? `<div class="fl-kv"><k>Biên chế chuẩn</k><v>${esc(formation)}<span style="color:var(--fl-dimmer);font-size: calc(11px * var(--fl-fs, 1))"> (tham chiếu bậc ${esc(d.tier.name)})</span></v></div>` : ''}
      <div class="fl-kv"><k>Quy tắc quân lương</k><v>Dân binh và đội tuần tra ở thôn trang tự túc theo khẩu phần, không trừ ngân khố; từ thị trấn trở lên quân chuyên nghiệp mới tính lương tháng</v></div>
      <div class="fl-kv"><k>Nguồn dữ liệu</k><v>${esc(units.map((u) => u.from).filter((v, i, a) => a.indexOf(v) === i).join(' / '))}</v></div>
    </div></div>`);

    return html;
  }

  /* ------------------------------------------------------------ Tài nguyên */
  function resourcesHtml(d) {
    const info = d.info || {};
    const g = d.gov || {};
    const stock = stockOf(g.supplies);
    let html = '';

    let pips = '';
    for (let i = 1; i <= 4; i += 1) pips += `<s class="${i <= stock.i ? 'on' : ''}"></s>`;
    html += section('VẬT TƯ', g.supplies ? 'Vật tư chia 4 mức chuẩn' : '', `<div class="fl-box">
      <div class="fl-space-h"><span>${esc(stock.name)}</span><b>${stock.i ? stock.i + '/4' : '—'}</b></div>
      <div class="fl-pips ${stock.i === 1 ? 'bad' : stock.i === 2 ? 'warn' : ''}" style="display:flex;gap:4px;margin-top:10px">${pips}</div>
      ${g.trade ? `<div class="fl-space-h" style="margin-top:12px"><span>Thương lộ</span><b style="color:var(--fl-ok)">${esc(g.trade)}</b></div>` : ''}
    </div>`);

    if ((info.products || []).length) {
      html += section('SẢN VẬT & TÀI NGUYÊN', `${info.products.length} mục`, `<div class="fl-box"><div class="fl-kvs">
        ${info.products.map((x) => `<div class="fl-kv">
          <k style="width:auto;min-width:88px">${esc(x.name)}</k>
          <v class="mono">${esc(x.qty)}${x.cycle ? ` / ${esc(x.cycle)}` : ''}</v>
          <v style="flex:none;text-align:right;color:var(--fl-dim);font-size: calc(11.5px * var(--fl-fs, 1))">${esc(x.status || '')}</v>
        </div>`).join('')}
      </div></div>`);
    }

    const econ = (d.items || []).filter((it) => it.output || (/điểm tài nguyên|kinh tế/i.test(it.category) && /\d/.test(it.quant || '')));
    if (econ.length) {
      html += section('SẢN LƯỢNG & HIỆU QUẢ', `${econ.length} cơ sở`, `<div class="fl-box"><div class="fl-kvs">
        ${econ.map((it) => `<div class="fl-kv" data-cat="${esc(it.category)}">
          <k style="width:auto;min-width:88px;color:var(--fl-cat)">${esc(it.name)}</k>
          <v>${esc(it.quant || it.output)}</v>
          <v style="flex:none"><span class="fl-pill ${statusClass(it.status)}">${esc(it.status)}</span></v>
        </div>`).join('')}
      </div></div>`);
    }

    if (!html) {
      return `<div class="fl-empty"><b>◇</b>Chưa có hồ sơ tài nguyên
        <small>Vật tư, sản vật và sản lượng được đọc từ khối tổng quan và hiệu quả công trình</small></div>`;
    }
    return html;
  }

  /* ------------------------------------------------------------ Sổ sách */
  function ledgerHtml(d) {
    const r = (d && d.report) || (data.reports && data.reports.last);
    if (!r) {
      return `<div class="fl-empty"><b>◇</b>Chưa có sổ sách quyết toán
        <small>Sau kỳ quyết toán tháng AI sẽ xuất &lt;fief_report&gt;, dữ liệu thu chi sẽ hiển thị tại đây</small>
        <small>Bản lưu cũ chưa từng quyết toán sẽ không ảnh hưởng đến công trình và chỉ số</small></div>`;
    }
    const unit = r.currency || (d && d.gov && d.gov.currency) || '';
    const inc = sumMoney(r.income);
    const exp = sumMoney(r.expense);
    const net = inc - exp;
    const shownNet = r.net != null ? r.net : net;
    const mismatch = r.net != null && Math.abs(r.net - net) > 0.5;

    const row = (x, cls) => `<div class="fl-led-row">
      <span class="n">${esc(x.item)}</span>
      <span class="v ${cls}">${x.amount == null ? '—' : (cls === 'in' ? '+' : '−') + fmtNum(Math.abs(x.amount))}</span>
    </div>`;

    let table = '<div class="fl-ledger">';
    table += `<div class="fl-led-row kind"><span>THU NHẬP</span><em>${fmtNum(inc)} ${esc(unit)}</em></div>`;
    table += r.income.length ? r.income.map((x) => row(x, 'in')).join('') : '<div class="fl-led-row"><span class="n" style="color:var(--fl-dimmer)">Kỳ này không có khoản thu</span></div>';
    table += `<div class="fl-led-row kind"><span>CHI TIÊU</span><em>${fmtNum(exp)} ${esc(unit)}</em></div>`;
    table += r.expense.length ? r.expense.map((x) => row(x, 'out')).join('') : '<div class="fl-led-row"><span class="n" style="color:var(--fl-dimmer)">Kỳ này không có khoản chi</span></div>';
    table += `<div class="fl-led-row total"><span class="n">RÒNG KỲ NÀY</span><span class="v" style="color:${shownNet < 0 ? 'var(--fl-bad)' : 'var(--fl-ok)'}">${shownNet < 0 ? '−' : '+'}${fmtNum(Math.abs(shownNet))}</span></div>`;
    if (r.closing != null) {
      table += `<div class="fl-led-row total"><span class="n">NGÂN KHỐ CUỐI KỲ</span><span class="v" style="color:var(--fl-accent)">${fmtNum(r.closing)} <span style="font-size: calc(10.5px * var(--fl-fs, 1));color:var(--fl-dimmer)">${esc(unit)}</span></span></div>`;
    }
    table += '</div>';

    if (mismatch) {
      table += `<div class="fl-led-warn">Tổng hợp từng dòng cho ra ${fmtNum(net)}, nhưng khối ghi ${fmtNum(r.net)} — hai số không khớp, tạm hiển thị theo khối.</div>`;
    }

    let html = `<div class="fl-led-h">
      <div><div class="fl-lbl">KỲ QUYẾT TOÁN</div><div style="font-size: calc(15px * var(--fl-fs, 1));letter-spacing:.6px;color:var(--fl-bright)">${esc(r.period || 'Chưa rõ')}</div>
        <div style="margin-top:6px;font-size: calc(10.5px * var(--fl-fs, 1));color:var(--fl-dimmer);letter-spacing:.4px">${esc(r.domain || '')}${r.tierText ? ' · ' + esc(r.tierText) : ''}${r.valuation ? ' · Định giá ' + fmtNum(r.valuation) + ' ' + esc(unit) : ''}</div></div>
      <div style="margin-left:auto;text-align:right"><div class="fl-lbl">RÒNG KỲ NÀY</div>
        <div class="fl-big ${shownNet < 0 ? 'neg' : 'pos'}">${shownNet < 0 ? '−' : '+'}${fmtNum(Math.abs(shownNet))}</div>
        <div style="margin-top:6px;font-size: calc(10.5px * var(--fl-fs, 1));color:var(--fl-dimmer);letter-spacing:.4px">${esc(unit)}</div></div>
    </div>`;

    html += table;

    if ((r.metrics || []).length) {
      html += section('BIẾN ĐỘNG CHỈ SỐ', 'Gắn với diễn biến cốt truyện', `<div class="fl-deltas">
        ${r.metrics.map((x) => {
          const raw = String(x.delta || '');
          const up = raw.indexOf('-') < 0 && raw.indexOf('−') < 0;
          return `<div class="fl-delta"><span style="color:var(--fl-dim)">${esc(x.name)}</span><b class="${up ? 'up' : 'down'}">${esc(raw)}</b>${x.reason ? `<span>${esc(x.reason)}</span>` : ''}</div>`;
        }).join('')}
      </div>`);
    }

    if ((r.events || []).length) {
      html += section('SỰ KIỆN', `${r.events.length} mục`, `<div class="fl-box"><div class="fl-timeline">
        ${r.events.map((x, i) => `<div class="fl-tl"><em>${String(i + 1).padStart(2, '0')}</em>${esc(x)}</div>`).join('')}
      </div></div>`);
    }

    if ((r.verdicts || []).length) {
      html += `<div class="fl-verdict"><b>PHÁN QUYẾT</b>${r.verdicts.map(esc).join('<br>')}</div>`;
    }
    if (r.pending) {
      html += `<div class="fl-verdict" style="border-left-color:rgba(220,190,106,.45);background:rgba(220,190,106,.05);margin-top:12px">
        <b style="color:var(--fl-warn)">CHỜ QUYẾT ĐỊNH</b>
        ${esc(r.pending.issue)}${r.pending.cost ? `<br><span style="color:var(--fl-dim);font-size: calc(11.5px * var(--fl-fs, 1))">${esc(r.pending.cost)}</span>` : ''}
        ${(r.pending.options || []).length ? `<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">${r.pending.options.map((o) => `<span class="fl-chip">${esc(o)}</span>`).join('')}</div>` : ''}
      </div>`;
    }

    return html;
  }

  /* ------------------------------------------------------------ Quy hoạch */
  function chosenPlans(d) {
    const items = (d && d.items) || [];
    if (!items.length) return [];
    const info = buildInfoAll();
    const out = [];
    for (const it of items) {
      if (!it || !it.name) continue;
      if (/điểm tài nguyên/i.test(String(it.category || ''))) continue;
      const p = info[it.name] || {};
      out.push({
        name: it.name,
        code: '',
        category: it.category || p.category || '',
        quality: it.quality || '',
        cost: p.cost || it.cost || '',
        span: p.span || it.span || '',
        brief: p.brief || it.brief || '',
        status: it.status || '',
        live: it,
      });
    }
    return out;
  }

  function plansHtml(d) {
    const plans = chosenPlans(d);
    if (!plans.length) {
      return `<div class="fl-empty"><b>◇</b>Lãnh địa này chưa có hạng mục xây dựng
        <small>Sau khi chọn công trình và bấm 【Khởi công】 trong khung chat, hạng mục sẽ xuất hiện tại đây</small>
        <small>Các mục chưa chọn trong &lt;fief_build&gt; chỉ là đề xuất, chưa tính vào công trình thực tế</small></div>`;
    }
    let html = `<div class="fl-chipbar" style="margin-bottom:16px">
      <span class="fl-tag">Đã hoàn thành / Đang thi công</span>
      <span class="fl-tag gold">Tổng ${plans.length} hạng mục</span>
    </div><div class="fl-cards">`;
    for (const p of plans) {
      const bs = bucketOf(p.status);
      const cls = bs === 'Đang vận hành' ? 'st-ok' : bs === 'Đang xây dựng' ? 'st-build' : bs === 'Hư hại' ? 'st-bad' : 'st-plan';
      html += `<div class="fl-card" data-cat="${esc(p.category)}" data-k="${esc((d && d.name) || '')}::${esc(p.name)}" style="cursor:pointer">
        <div class="fl-card-t">
          <span class="fl-ic">${iconOf(p.category)}</span>
          <span class="fl-card-n">${esc(p.name)}</span>
        </div>
        <div class="fl-card-m">
          ${p.code ? `<span class="fl-tag gold">${esc(p.code)}</span>` : ''}
          <span class="fl-tag">${esc(p.category)}</span>
          ${p.status ? `<span class="fl-pill ${cls}">${esc(bucketOf(p.status))}</span>` : ''}
        </div>
        ${p.brief ? `<div class="fl-card-d" style="max-height:5.2em">${esc(p.brief)}</div>` : ''}
        <div class="fl-card-o"><b>${esc(p.cost || '—')}</b><span>${esc(p.span || 'Chưa định kỳ hạn')}</span></div>
      </div>`;
    }
    html += '</div>';
    return html;
  }

  /* ------------------------------------------------------------ Kết xuất giao diện */
  let lastDipRows = [];
  let lastDipDomain = '';

  function renderDiplomacy(d) {
    const mod = window.__fiefDiplo;
    if (mod && typeof mod.html === 'function') {
      try {
        if (typeof mod.setNeighbours === 'function') {
          const rows = dipRows(d);
          mod.setNeighbours(rows);
          lastDipRows = rows;
          lastDipDomain = d ? d.name : '';
        }
        if (typeof mod.setOwnTier === 'function') {
          const ownTier = (d && ((d.tier && d.tier.name) || (d.meta && d.meta.tierText) || (d.info && d.info.tierText))) || '';
          mod.setOwnTier(ownTier);
        }
      } catch (e) { /* Bỏ qua */ }
      let out = '';
      try { out = mod.html(); } catch (e) {
        out = '<div class="fl-empty"><b>◇</b>Lỗi trang Ngoại Giao'
          + '<small>' + esc(String((e && e.message) || e)) + '</small></div>';
      }
      viewEl.innerHTML = '<div class="fl-diplo-root">' + out + '</div>';
      if (typeof mod.bind === 'function') {
        try { mod.bind(viewEl.querySelector('.fl-diplo-root')); } catch (e) { /* Bỏ qua */ }
      }
      return;
    }
    viewEl.innerHTML = diplomacyHtml(d);
    bindView(d);
  }

  function renderDiploOnly() {
    if (page !== 'Ngoại Giao') return;
    renderDiplomacy(currentDomain());
  }

  function renderView(d) {
    if (!viewEl) return;
    if (page === 'Cài Đặt') return;
    if (page === 'Chính Sách') { renderPolicy(); return; }
    if (page === 'Ngoại Giao') { renderDiplomacy(d); return; }
    if (page === 'Lịch Sử') { viewEl.innerHTML = historyHtml(d); bindView(d); bindGov(); return; }
    if (selected === 'diag') {
      viewEl.innerHTML = diagHtml();
      return;
    }
    if (!d) {
      viewEl.innerHTML = `<div class="fl-empty"><b>◇</b>Chưa có lãnh địa nào
        <small>Trong stat_data.protagonist.assets chưa có tài sản nào có type "Lãnh địa"</small>
        <small>Vào "Cài Đặt → Đọc Dữ Liệu → Tự kiểm" để xem chi tiết từng tầng nguồn</small></div>`;
      return;
    }
    if (tab === 'Tổng Quan') viewEl.innerHTML = overviewHtml(d);
    else if (tab === 'Công Trình') viewEl.innerHTML = buildingsHtml(d);
    else if (tab === 'Quân Chính') viewEl.innerHTML = militaryHtml(d);
    else if (tab === 'Tài Nguyên') viewEl.innerHTML = resourcesHtml(d);
    else if (tab === 'Sổ Sách') viewEl.innerHTML = ledgerHtml(d);
    else viewEl.innerHTML = plansHtml(d);

    bindView(d);
  }

  /* ------------------------------------------------------ Ngoại giao (dự phòng nội bộ) */
  const DIP_TONE = [
    [/(đồng minh|liên minh|kết minh|minh ước|liên hôn|thông gia|phụ dung|triều cống|cộng chủ)/i, 'ok', 'Đồng minh'],
    [/(thân thiện|hữu hảo|thông thương|hòa hiếu|hòa hảo|giao thương|hỗ thị)/i, 'ok', 'Thân thiện'],
    [/(trung lập|quan sát|bình nhạt|chưa rõ|lạnh nhạt|xa cách)/i, 'mid', 'Trung lập'],
    [/(cảnh giác|đề phòng|căng thẳng|bất mãn|xích mích|nghi kỵ|dò xét|đòi hỏi)/i, 'mid', 'Cảnh giác'],
    [/(thù địch|cừu thị|giao chiến|khai chiến|thôn tính|xâm lược|phong tỏa|cướp bóc|phản loạn|thế thù)/i, 'bad', 'Thù địch'],
  ];

  function dipTone(text) {
    const s = String(text || '');
    for (const [re, k] of DIP_TONE) if (re.test(s)) return k;
    return 'none';
  }

  function dipLabel(text) {
    const s = String(text || '');
    for (const [re, , name] of DIP_TONE) if (re.test(s)) return name;
    return 'Chưa rõ';
  }

  function dipRows(d) {
    const out = [];
    const info = (d && d.info) || {};

    let raw = (info.neighbours || []).slice();
    if (!raw.length) {
      const parts = [d && d.name];
      if (d && d.desc) parts.push(d.desc);
      if (d && d.meta && d.meta.desc) parts.push(d.meta.desc);
      for (const x of (d && d.items) || []) {
        if (x && (x.desc || x.description)) parts.push(x.desc || x.description);
      }
      raw = looseNeighbours(parts.join('\n'));
    }

    for (const line of raw) {
      const t = String(line || '').trim();
      if (!t) continue;
      let name = '';
      let rest = '';
      if (t.indexOf('|') >= 0 || t.indexOf('｜') >= 0) {
        const seg = t.split(/[|｜]/);
        name = String(seg[0] || '').trim();
        rest = seg.slice(1).join(' | ').trim();
      } else {
        const m = t.match(/^([^·｜|：:\-—（(]+)\s*[·｜|：:\-—（(]?\s*(.*)$/);
        name = (m ? m[1] : t).replace(/[）)]+$/, '').trim();
        rest = (m ? String(m[2] || '') : '').replace(/[）)]+$/, '').trim();
      }
      if (!name) continue;
      if (out.some((x) => x.name === name)) continue;
      const tone = dipTone(rest || name);
      out.push({ name, note: rest, tone, label: dipLabel(rest || name) });
    }
    return out;
  }

  function diplomacyHtml(d) {
    if (!d) {
      return `<div class="fl-empty"><b>◇</b>Ngoại Giao · Đang phát triển
        <small>Trang này chưa có dữ liệu</small>
        <small>Nó đọc dòng [Lân bang] và các động thái đối ngoại trong chính vụ</small></div>`;
    }
    const info = d.info || {};
    const rows = dipRows(d);
    const sub = info.governance || null;
    let html = '';

    const own = [];
    if (sub) {
      if (sub.title) own.push(['Chức danh', sub.title]);
      if (sub.lead) own.push(['Chủ sự', sub.lead]);
      if (sub.deputy) own.push(['Phó tá', sub.deputy]);
      if (sub.attitude) own.push(['Thái độ', sub.attitude]);
    }
    if (d.meta && d.meta.faction) own.push(['Thế lực trực thuộc', d.meta.faction]);
    if (d.meta && d.meta.govMode) own.push(['Chế độ quản trị', d.meta.govMode]);
    if (own.length) {
      html += `<div class="fl-dip-h"><b>TRỊ HẠ</b><em>Allegiance</em><s></s></div>`
        + '<div class="fl-dip-own">'
        + own.map(([k, v]) => `<div class="fl-kv"><span class="k">${esc(k)}</span>`
          + `<span class="v">${esc(v)}</span></div>`).join('')
        + '</div>';
    }

    if (rows.length) {
      const sorted = rows.slice().sort((a, b) => {
        const rank = { ok: 0, mid: 1, bad: 2, none: 3 };
        return (rank[a.tone] ?? 3) - (rank[b.tone] ?? 3);
      });
      html += `<div class="fl-dip-h" style="margin-top:20px"><b>LÂN BANG</b><em>Neighbours</em><s></s></div>`
        + sorted.map((r) => `<div class="fl-dip-row"><div class="fl-dip-nm">${esc(r.name)}`
          + (r.note ? `<small>${esc(r.note)}</small>` : '')
          + `</div>`
          + (r.tone === 'none' ? '' : `<span class="fl-dip-at ${r.tone}">${esc(r.label)}</span>`)
          + '</div>').join('');
    } else {
      html += `<div class="fl-dip-h" style="margin-top:20px"><b>LÂN BANG</b><em>Neighbours</em><s></s></div>
        <div class="fl-empty" style="padding:26px 10px"><b>◇</b>Chưa có dữ liệu lân bang
          <small>Trong khối tổng quan chưa có dòng <code>[Lân bang]</code></small>
          <small>Khi có dòng này hệ thống sẽ tự động phân loại theo thái độ</small></div>`;
    }

    const names = rows.map((r) => r.name).filter((n) => n.length >= 2);
    const hits = [];
    for (const line of info.events || []) {
      const t = String(line || '').trim();
      if (!t) continue;
      if (names.some((n) => t.indexOf(n) >= 0) || /lân bang|láng giềng|biên giới|sứ giả|minh ước|điều ước|thương đoàn|triều cống|tuyên chiến/i.test(t)) hits.push(t);
    }
    if (hits.length) {
      html += `<div class="fl-dip-h" style="margin-top:18px"><b>ĐỘNG THÁI</b><em>Moves</em><s></s></div>`
        + hits.slice(0, 6).map((t) => `<div class="fl-dip-row"><div class="fl-dip-nm" style="line-height:1.7">${esc(t)}</div></div>`).join('');
    }

    return html;
  }

  /* ------------------------------------------------------ Lịch sử */
  function historyEvents() {
    const store = (data && data.store) || null;
    const out = [];
    if (!store || !store.domains) return out;
    for (const dn of Object.keys(store.domains)) {
      const sd = store.domains[dn] || {};
      for (const bn of Object.keys(sd.items || {})) {
        const rec = sd.items[bn] || {};
        for (const l of rec.log || []) {
          out.push({
            idx: typeof l.idx === 'number' ? l.idx : -1,
            kind: l.kind === 'add' ? 'add' : (l.kind === 'remove' ? 'remove' : 'change'),
            text: String(l.text || ''),
            name: bn, dom: dn,
          });
        }
        if (rec.missing) {
          out.push({
            idx: typeof rec.lastSeen === 'number' ? rec.lastSeen : -1,
            kind: 'remove', text: 'Không còn xuất hiện sau lần đọc cuối, đánh dấu đã dỡ hoặc thất lạc',
            name: bn, dom: dn,
          });
        }
      }
    }
    out.sort((a, b) => (b.idx - a.idx) || String(a.name).localeCompare(String(b.name)));
    return out;
  }

  /* ---------------------------------------------------------- Chính thể */
  let govBusy = false;
  let govErr = '';
  let govIdea = '';
  let govOpen = '';
  let govBuilt = null;

  function govRead() {
    try {
      const v = readChatVars();
      if (v && v.fief_gov && typeof v.fief_gov === 'object') {
        if (v.fief_gov.built && v.fief_gov.built.name) govBuilt = v.fief_gov.built;
        return String(v.fief_gov.key || '');
      }
    } catch (e) { /* Bỏ qua */ }
    return '';
  }

  function govWrite(key) {
    try {
      writeChatVars({ fief_gov: { key: key || '', built: govBuilt || null, at: Date.now() } });
    } catch (e) { /* Bỏ qua */ }
  }

  function govCurrent() {
    const mod = window.__fiefGov;
    if (!mod) return null;
    const key = govRead();
    if (!key) return null;
    if (key === 'custom') return govBuilt || null;
    return mod.get(key);
  }

  function govCommand() {
    const g = govCurrent();
    if (!g) return '';
    const d = currentDomain();
    const L = [];
    L.push('[Chính Thể] ' + g.name + (g.tag ? ' (' + g.tag + ')' : ''));
    if (d) L.push('[Lãnh Địa] ' + d.name);
    if (g.axis) L.push('[Mâu Thuẫn Cốt Lõi] ' + g.axis);
    if (g.desc) L.push('[Hình Thái] ' + g.desc);
    const rows = [
      ['Nắm Quyền', g.who],
      ['Nguồn Quyền Lực', g.how],
      ['Giới Hạn', g.limit],
      ['Nhu Cầu', g.need],
      ['Thất Bại', g.fail],
    ].filter((r) => r[1]);
    for (const [k, v] of rows) L.push('[' + k + '] ' + v);
    return L.join('\n');
  }

  function govHtml(d) {
    const mod = window.__fiefGov;
    if (!mod) return '';
    const cur = govRead();
    const list = mod.PRESETS.slice();
    if (govBuilt) list.push(govBuilt);

    let out = '<div class="fl-dip-h"><b>CHÍNH THỂ</b><em>Polity</em><s></s></div>';
    out += '<div class="fl-sec-note" style="margin:0 0 12px">'
      + 'Thiết lập khung vận hành quyền lực: ai cầm quyền, ra quyết định thế nào và điểm nghẽn ở đâu. Không làm thay đổi chỉ số trực tiếp.</div>';

    const picked = list.find((x) => x.key === cur);
    if (picked) {
      out += '<div class="fl-gov-cur">'
        + '<span class="fl-gov-cur-l">Đang dùng</span>'
        + '<b>' + esc(picked.name) + '</b>'
        + (picked.tag ? '<em>' + esc(picked.tag) + '</em>' : '')
        + '<span class="fl-gov-cur-btns">'
        + '<button class="fl-btn ghost fl-gov-sm" type="button" id="fl-gov-send">Điền vào khung chat</button>'
        + '<button class="fl-btn ghost fl-gov-sm" type="button" data-gov-clear="1">Hủy</button>'
        + '</span>'
        + '</div>';
    }

    out += '<div class="fl-gov-grid">';
    for (const g of mod.PRESETS) {
      const on = g.key === cur ? ' on' : '';
      const open = g.key === govOpen ? ' open' : '';
      out += '<div class="fl-gov-card' + on + open + '" data-gov="' + esc(g.key) + '">'
        + '<div class="fl-gov-t">'
        + '<span class="fl-gov-n">' + esc(g.name) + '</span>'
        + (on ? '<span class="fl-gov-on">Đã chọn</span>' : '')
        + '</div>'
        + (g.tag ? '<div class="fl-gov-tag">' + esc(g.tag) + '</div>' : '')
        + (g.axis ? '<div class="fl-gov-axis">' + esc(g.axis) + '</div>' : '')
        + '</div>';
    }
    out += '</div>';

    if (govOpen) {
      const g = list.find((x) => x.key === govOpen);
      if (g) {
        const rows = [
          ['Nắm quyền', g.who],
          ['Nguồn quyền', g.how],
          ['Giới hạn', g.limit],
          ['Nhu cầu', g.need],
          ['Nguy cơ vỡ', g.fail],
        ].filter((r) => r[1]);
        out += '<div class="fl-gov-detail">'
          + '<div class="fl-gov-dt">' + esc(g.name) + (g.custom ? ' <i>AI soạn</i>' : '') + '</div>'
          + (g.desc ? '<div class="fl-gov-dd">' + esc(g.desc) + '</div>' : '')
          + rows.map(([k, v]) => '<div class="fl-gov-kv"><span>' + k + '</span><b>' + esc(v) + '</b></div>').join('')
          + (g.fit && g.fit.length ? '<div class="fl-gov-kv"><span>Phù hợp</span><b>' + g.fit.join(' · ') + '</b></div>' : '')
          + '<div class="fl-gov-acts">'
          + '<button class="fl-btn ghost" type="button" data-gov-set="' + esc(g.key) + '">'
          + (g.key === cur ? 'Đang chọn' : 'Áp dụng bộ này') + '</button>'
          + (g.key === cur ? '<button class="fl-btn ghost" type="button" id="fl-gov-send2">Điền vào khung chat</button>' : '')
          + '</div>'
          + '</div>';
      }
    }

    const ai = window.__fiefAI;
    out += '<div class="fl-gov-ai">'
      + '<div class="fl-gov-ai-r">'
      + '<input class="fl-gov-in" id="fl-gov-idea" type="text" maxlength="60" '
      + 'placeholder="Mô tả chính thể bạn muốn (vd: hạn chế quyền lực quý tộc)" value="' + esc(govIdea) + '">'
      + '<button class="fl-btn ghost" type="button" id="fl-gov-make"'
      + (ai ? '' : ' aria-disabled="true"') + '>'
      + (govBusy ? 'Đang soạn...' : 'Nhờ AI soạn') + '</button>'
      + '</div>'
      + (ai ? '<div class="fl-gov-note">Có thể để trống; AI sẽ tự đề xuất theo hiện trạng lãnh địa.</div>'
        : '<div class="fl-gov-note err">Để dùng AI soạn chính thể, hãy cấu hình API tại Cài Đặt → API.</div>');
    if (govErr) out += '<div class="fl-gov-note err">' + esc(govErr) + '</div>';
    if (govBuilt) {
      out += '<div class="fl-gov-note">Bản AI vừa soạn: <b>' + esc(govBuilt.name) + '</b>'
        + ' (chạm vào thẻ phía trên để xem chi tiết)</div>';
    }
    out += '</div>';

    return out;
  }

  function bindGov() {
    if (!viewEl) return;
    viewEl.querySelectorAll('[data-gov]').forEach((n) => {
      n.addEventListener('click', () => {
        const k = n.getAttribute('data-gov');
        govOpen = govOpen === k ? '' : k;
        render();
      });
    });
    viewEl.querySelectorAll('[data-gov-set]').forEach((n) => {
      n.addEventListener('click', () => {
        const k = n.getAttribute('data-gov-set');
        if (k === govRead()) { toast('Đang dùng chính thể này rồi'); return; }
        govWrite(k);
        govOpen = '';
        const g = window.__fiefGov.get(k) || govBuilt || {};
        toast('Đã chọn: ' + (g.name || k));
        render();
      });
    });

    const clr = viewEl.querySelector('[data-gov-clear]');
    if (clr) {
      clr.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        govWrite('');
        govOpen = '';
        toast('Đã hủy chọn chính thể');
        render();
      });
    }

    const send = (ev) => {
      ev.preventDefault();
      const txt = govCommand();
      if (!txt) { toast('Hãy chọn một chính thể trước'); return; }
      fillComposer(txt);
      toast('Đã điền chính thể vào khung chat, bạn có thể chỉnh lại trước khi gửi');
    };
    const b1 = viewEl.querySelector('#fl-gov-send');
    if (b1) b1.addEventListener('click', send);
    const b2 = viewEl.querySelector('#fl-gov-send2');
    if (b2) b2.addEventListener('click', send);

    const inp = viewEl.querySelector('#fl-gov-idea');
    if (inp) {
      inp.addEventListener('input', () => { govIdea = inp.value; });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); buildGov(); }
      });
    }
    const mk = viewEl.querySelector('#fl-gov-make');
    if (mk) mk.addEventListener('click', buildGov);
  }

  function buildGov() {
    const mod = window.__fiefGov;
    const ai = window.__fiefAI;
    if (!mod || !ai || govBusy) return;
    const inpEl = viewEl && viewEl.querySelector('#fl-gov-idea');
    if (inpEl) govIdea = inpEl.value;
    const d = currentDomain();
    govBusy = true; govErr = '';
    render();

    let userText = '';
    try {
      userText = mod.buildUser({
        domain: d ? d.name : '',
        faction: (d && d.meta && d.meta.faction) || '',
        scale: (d && ((d.tier && d.tier.name) || (d.meta && d.meta.tierText) || (d.info && d.info.tierText))) || '',
        pop: (d && d.gov && d.gov.population) || (d && d.info && d.info.population) || '',
        treasury: (d && d.gov && d.gov.treasury != null ? String(d.gov.treasury) : (d && d.info && d.info.treasury)) || '',
        buildings: d && d.items ? d.items.length : 0,
        buildingNames: (d && d.items ? d.items : []).map((x) => x.name).filter(Boolean),
        idea: govIdea,
      });
    } catch (e) {
      govBusy = false; govErr = 'Lỗi tạo prompt: ' + ((e && e.message) || e); render(); return;
    }

    ai.chat(userText, {
      system: mod.SYSTEM,
      temperature: 0.8,
      maxTokens: 1200,
      module: 'diplomacy',
    }).then((text) => {
      const norm = mod.normalize(mod.parse(text));
      govBuilt = norm;
      govBusy = false;
      govOpen = 'custom';
      govWrite('custom');
      toast('Đã soạn xong: ' + norm.name);
      render();
    }).catch((e) => {
      govBusy = false;
      govErr = String((e && e.message) || e).slice(0, 200);
      render();
    });
  }

  /* ------------------------------------------------------ Nút mở trong khung chat */
  const ENTRY_MARK = '[Hồ Sơ Lãnh Địa]';
  let entryScanning = false;

  function hasEntryMark(text) {
    return String(text == null ? '' : text).indexOf(ENTRY_MARK) >= 0;
  }

  function decorateMessage(mesEl) {
    if (!mesEl || mesEl.nodeType !== 1) return;
    if (mesEl.getAttribute('data-fl-entry') === '1') return;
    const body = mesEl.querySelector('.mes_text');
    if (!body) return;
    if (!hasEntryMark(body.textContent)) return;

    mesEl.setAttribute('data-fl-entry', '1');
    const bar = doc.createElement('div');
    bar.className = 'fl-entry';
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'fl-entry-btn';
    btn.textContent = 'Mở Sổ Tay Lãnh Địa';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      open();
    });
    bar.appendChild(btn);
    try { body.parentNode.insertBefore(bar, body.nextSibling); } catch (err) {
      try { mesEl.appendChild(bar); } catch (e2) { /* Bỏ qua */ }
    }
  }

  function scanMessages() {
    if (entryScanning) return;
    entryScanning = true;
    try {
      const chatEl = doc.querySelector('#chat');
      if (!chatEl) return;
      chatEl.querySelectorAll('.mes').forEach(decorateMessage);
    } catch (e) {
      /* Bỏ qua */
    } finally {
      entryScanning = false;
    }
  }

  function historyHtml(d) {
    let html = govHtml(d);
    const evs = historyEvents();
    if (!evs.length) {
      html += `<div class="fl-empty"><b>◇</b>Chưa có nhật ký biến động
        <small>Mỗi lần công trình thay đổi trạng thái, phẩm chất, số lượng hoặc vị trí sẽ được ghi lại tại đây</small></div>`;
      return html;
    }
    const names = new Set(evs.map((e) => e.name));
    const lows = evs.filter((e) => e.idx >= 0).map((e) => e.idx);
    const first = lows.length ? Math.min.apply(null, lows) : -1;

    html += `<div class="fl-dip-h" style="margin-top:20px"><b>BIẾN ĐỘNG CÔNG TRÌNH</b><em>Chronicle</em><s></s></div>
      <div class="fl-sec-note" style="margin:0 0 14px">Tổng <b>${evs.length}</b> dòng · Liên quan <b>${names.size}</b> công trình`
      + (first >= 0 ? ` · Ghi nhận sớm nhất tại tin <b>#${first + 1}</b>` : '')
      + `. Chỉ ghi nhận thay đổi thực tế, không ghi lặp.</div>`;

    const KIND = { add: 'Lập hồ sơ', remove: 'Đã dỡ', change: 'Biến động' };
    html += '<div class="fl-timeline">' + evs.slice(0, 150).map((e) => {
      const cls = e.kind === 'add' ? ' add' : (e.kind === 'remove' ? ' rm' : '');
      const label = KIND[e.kind] || 'Biến động';
      const tx = (e.text && e.text !== label) ? `<div class="tx">${esc(e.text)}</div>` : '';
      return `<div class="fl-tl${cls}">`
        + `<em>${e.idx >= 0 ? '#' + (e.idx + 1) : '—'}</em>`
        + `<span class="nm">${esc(e.name)}</span>`
        + `<span class="kd">${esc(label)}</span>`
        + (d && e.dom !== d.name ? `<span class="kd">${esc(e.dom)}</span>` : '')
        + tx + '</div>';
    }).join('') + '</div>';

    if (evs.length > 150) html += `<div class="fl-sec-note">Chỉ hiển thị 150 dòng gần nhất, dữ liệu cũ hơn được giữ trong kho hồ sơ.</div>`;
    return html;
  }

  /* ------------------------------------------------------ Chính sách (Thử nghiệm) */
  let policyMounted = false;

  function fillComposer(text) {
    const targets = [];
    try { targets.push(doc.querySelector('#send_textarea')); } catch (e) { /* Bỏ qua */ }
    try { if (host !== doc) targets.push(host.parent.document.querySelector('#send_textarea')); } catch (e) { /* Bỏ qua */ }
    for (const t of targets) {
      if (!t) continue;
      t.value = text;
      try { t.dispatchEvent(new host.Event('input', { bubbles: true })); } catch (e) { /* Bỏ qua */ }
      try { t.focus(); } catch (e) { /* Bỏ qua */ }
      return true;
    }
    try {
      if (host.navigator && host.navigator.clipboard) host.navigator.clipboard.writeText(text);
      toast('Không tìm thấy ô nhập chat, đã sao chép vào khay nhớ tạm');
    } catch (e) { toast('Không tìm thấy ô nhập chat'); }
    return false;
  }

  function renderPolicy() {
    const mod = window.__fiefPolicyUI;
    if (!mod) {
      viewEl.innerHTML = '<div class="fl-empty"><b>◇</b>Module Chính Sách chưa được tải<small>Vui lòng nạp lại script</small></div>';
      return;
    }
    if (!policyMounted) {
      mod.mount({
        lib: window.__fiefPolicy,
        esc,
        toast: (m) => toast(m),
        fillComposer,
        host,
        chatId: currentChatId(),
        goSettings: () => { try { goPage('Cài Đặt'); } catch (e) { /* Bỏ qua */ } },
      });
      policyMounted = true;
    }
    if (typeof mod.setContext === 'function') {
      const d = currentDomain();
      const info = (d && d.info) || {};
      try {
        const builds = (data.plans || [])
          .slice(0, 6)
          .map((x) => String(x.name || '').trim())
          .filter(Boolean);

        const todo = [];
        try {
          const r = data.reports && data.reports.last;
          if (r && r.pending) {
            const t = String(r.pending.issue || r.pending || '').trim();
            if (t) todo.push(t.slice(0, 60));
          }
        } catch (e2) { /* Bỏ qua */ }

        const tier = d && d.tier;
        const scale = tier ? tier.name : ((d && d.meta && d.meta.tierText) || info.tierText || '');
        const tierNote = tier
          ? (tierDetails(tier) + ' · ' + tierSlots(tier) + ' ô công trình · Kết dư cơ bản ' + tier.base)
          : '';

        const govObj = govCurrent();
        const govName = (govObj && govObj.name) || (d && d.gov && d.gov.govMode) || '';

        mod.setContext({
          domain: d ? d.name : '',
          faction: (d && d.meta && d.meta.faction) || '',
          scale,
          pop: (d && d.gov && d.gov.population) || info.population || '',
          treasury: (d && d.gov && d.gov.treasury != null ? String(d.gov.treasury) : info.treasury) || '',
          gov: String(govName),
          situation: String((d && d.gov && d.gov.descBody) || '').slice(0, 200),
          builds,
          todo,
          tierNote,
        });
      } catch (e) { /* Bỏ qua */ }
    }

    if (typeof mod.setPeriod === 'function') {
      try {
        const r = data.reports && data.reports.last;
        const doneNow = mod.setPeriod(r ? r.period : '');
        if (doneNow) toast('Kỳ này có ' + doneNow + ' quốc sách đã hoàn thành');
      } catch (e) { /* Bỏ qua */ }
    }
    if (typeof mod.setChat === 'function') {
      try { mod.setChat(currentChatId()); } catch (e) { /* Bỏ qua */ }
    }
    mod.render(viewEl);
    bindPolicyChrome();
  }

  function bindPolicyChrome() {
    // Module Chính Sách tự gắn sự kiện nút
  }

  function bindView(d) {
    viewEl.querySelectorAll('.fl-card[data-k]').forEach((n) => {
      n.addEventListener('click', () => {
        const parts = String(n.dataset.k).split('::');
        openDrawer(parts[0], parts[1]);
      });
    });
    viewEl.querySelectorAll('.fl-fchip').forEach((n) => {
      n.addEventListener('click', () => {
        catFilter = n.dataset.f;
        render();
      });
    });
    viewEl.querySelectorAll('.fl-subrow[data-dom]').forEach((n) => {
      n.addEventListener('click', () => {
        const to = String(n.dataset.dom || '');
        const at = ((data && data.domains) || []).findIndex((x) => x.name === to);
        if (at < 0) return;
        domIdx = at;
        domName = to;
        closeDrawer();
        render();
      });
    });
    const q = viewEl.querySelector('#fl-q');
    if (q) q.addEventListener('input', () => {
      keyword = q.value;
      const at = q.selectionStart;
      render();
      const q2 = viewEl.querySelector('#fl-q');
      if (q2) { q2.focus(); try { q2.setSelectionRange(at, at); } catch (e) { /* Bỏ qua */ } }
    });
  }

  function render() {
    if (!tabsEl) return;
    try {
      const d = currentDomain();
      if (selected && selected !== 'diag') {
        const still = findItem();
        if (!still) selected = null;
      }
      applyPage();
      renderTop(d);
      renderNav();
      if (page === 'Lãnh Địa') {
        renderHero(d);
        renderMetrics(d);
        renderTabs(d);
      }
      renderView(d);
      renderFoot();
      if (drawerEl && drawerEl.classList.contains('on')) renderDrawer();
      refreshDiag();
    } catch (err) {
      try {
        if (viewEl) {
          viewEl.style.display = '';
          viewEl.innerHTML = '<div style="padding:18px;color:#e07070;'
            + 'font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;word-break:break-all;">'
            + 'Lỗi kết xuất: ' + esc(err && err.stack ? err.stack : String(err)) + '</div>';
        }
      } catch (e) { /* Bỏ qua */ }
      reportError('render', err);
    }
  }

  /* ------------------------------------------------------------ Ngăn chi tiết */
  function findItem() {
    if (!selected || selected === 'diag') return null;
    for (const d of data.domains) {
      if (d.name !== selected.domain) continue;
      for (const it of d.items) if (it.name === selected.name) return { domain: d, item: it };
    }
    return null;
  }

  function openDrawer(domain, name) {
    selected = { domain, name };
    renderDrawer();
    drawerEl.classList.add('on');
    scrimEl.classList.add('on');
    viewEl.querySelectorAll('.fl-card').forEach((n) => {
      n.style.borderColor = n.dataset.k === domain + '::' + name ? 'rgba(var(--fl-accent-rgb),0.34)' : '';
    });
  }

  function closeDrawer() {
    if (!drawerEl) return;
    drawerEl.classList.remove('on');
    scrimEl.classList.remove('on');
    selected = null;
    viewEl.querySelectorAll('.fl-card').forEach((n) => { n.style.borderColor = ''; });
  }

  function renderDrawer() {
    const hit = findItem();
    if (!hit) { drawerEl.innerHTML = ''; return; }
    const it = hit.item;
    const d = hit.domain;
    const key = it.domain + '::' + it.name;
    const hasNote = !!(notes[key] && notes[key].trim());

    const kvs = [];
    const kv = (k, v) => { if (v) kvs.push(`<div class="fl-kv"><k>${k}</k><v>${esc(v)}</v></div>`); };
    kv('Loại', it.category);
    kv('Vị trí', it.location);
    kv('Phẩm chất', it.quality);
    kv('Chế độ', it.mode);
    kv('Số lượng', it.quantity && Number(it.quantity) > 1 ? '×' + it.quantity : it.quantity);
    kv('Chiếm dụng', it.space);
    kv('Dự toán', it.cost);
    kv('Thời gian', it.span);
    kv('Sản lượng', it.quant || it.output);

    const fx = (it.effects || []).length
      ? `<div class="fl-sec"><div class="fl-sec-h"><span>HIỆU QUẢ</span><s></s></div><div class="fl-fx">
          ${it.effects.map((e) => `<div class="fl-fx-r">${e.k ? `<b>${esc(e.k)}</b>` : ''}<span>${esc(e.v)}</span></div>`).join('')}
        </div></div>`
      : '';

    const fixKey = it.domain + '::' + (it.rawName || it.name);
    const fix = fixes[fixKey] || {};
    const fixCats = CATEGORIES.slice();
    if (it.category && fixCats.indexOf(it.category) < 0) fixCats.unshift(it.category);
    const fixHtml = `
        <div class="fl-sec">
          <div class="fl-sec-h"><span>HIỆU CHỈNH</span><s></s><em>${it.fixed ? 'Đã sửa' : ''}</em></div>
          <div class="fl-hint" style="margin-top:0">Sửa nếu đọc nhầm. Chỉ đổi hiển thị trên bảng, không đụng Lorebook hay biến MVU.</div>
          <div class="fl-fix">
            <label class="fl-fix-r"><k>Tên</k>
              <input id="fl-fix-name" type="text" value="${esc(fix.name || it.name)}" placeholder="${esc(it.name)}"></label>
            <label class="fl-fix-r"><k>Số lượng</k>
              <input id="fl-fix-qty" type="text" value="${esc(fix.quantity != null ? fix.quantity : it.quantity)}"></label>
            <label class="fl-fix-r"><k>Loại</k>
              <select id="fl-fix-cat">${fixCats.map((c) => `<option value="${esc(c)}"${(fix.category || it.category) === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
            <label class="fl-fix-r"><k>Trạng thái</k>
              <input id="fl-fix-st" type="text" value="${esc(fix.status || it.status)}"></label>
          </div>
          <div class="fl-dr-act">
            <button class="fl-btn" type="button" id="fl-fix-save">Lưu hiệu chỉnh</button>
            <button class="fl-btn ghost" type="button" id="fl-fix-clear">Hoàn tác</button>
          </div>
        </div>`;

    const evs = (it.events || []).length
      ? `<div class="fl-sec"><div class="fl-sec-h"><span>LỊCH SỬ BIẾN ĐỘNG</span><s></s><em>${it.events.length} dòng</em></div>
          <div class="fl-timeline">${it.events.map((e) => {
            const tag = (e.kind === 'add' || e.kind === 'insert') ? 'Lập hồ sơ' : e.kind === 'remove' ? 'Gỡ bỏ' : 'Thay đổi';
            return `<div class="fl-tl"><em>Tin #${e.idx + 1}</em>${esc(tag)} · ${esc(e.text)}</div>`;
          }).join('')}</div></div>`
      : '';

    drawerEl.innerHTML = `
      <div class="fl-dr-h">
        <div class="fl-dr-ic" data-cat="${esc(it.category)}">${iconOf(it.category)}</div>
        <div class="fl-dr-t">
          <div class="fl-dr-n">${esc(it.name)}</div>
          <div class="fl-dr-s">${esc(d.name)}${it.location ? ' · ' + esc(it.location) : ''}</div>
          <div class="fl-chips" style="margin-top:9px">
            <span class="fl-pill ${statusClass(it.status)}">${esc(it.status || 'Chưa rõ')}</span>
            ${it.removed ? '<span class="fl-tag">Đã dỡ</span>' : (it.missing ? '<span class="fl-tag">Chỉ còn trong hồ sơ</span>' : '')}
            ${it.quality ? `<span class="fl-tag gold">${esc(it.quality)}</span>` : ''}
          </div>
        </div>
        <div class="fl-dr-x" id="fl-dr-x">✕</div>
      </div>
      <div class="fl-dr-b">
        ${kvs.length ? `<div class="fl-kvs">${kvs.join('')}</div>` : ''}
        ${it.brief ? `<div class="fl-desc" style="margin-top:14px">${esc(it.brief)}</div>` : ''}
        ${fx}
        ${it.desc ? `<div class="fl-sec"><div class="fl-sec-h"><span>MÔ TẢ</span><s></s></div><div class="fl-desc">${esc(it.desc)}</div></div>` : ''}
        ${evs}
        ${fixHtml}
        <div class="fl-sec">
          <div class="fl-sec-h"><span>GHI CHÚ</span><s></s></div>
          <textarea class="fl-note" id="fl-note" placeholder="Ghi chú riêng cho công trình này (chỉ bạn xem được)...">${esc(hasNote ? notes[key] : '')}</textarea>
          <div class="fl-hint">Lưu trong biến cuộc trò chuyện · Không gửi vào prompt · Tự động lưu</div>
        </div>
        <div class="fl-sec">
          <div class="fl-sec-h"><span>LƯU TRỮ</span><s></s></div>
          <div class="fl-hint" style="margin-top:0">Đưa vào lưu trữ sẽ ẩn khỏi danh sách chính. Dữ liệu vẫn giữ nguyên, có thể khôi phục tại Cài Đặt → Lưu Trữ.</div>
          <div class="fl-dr-act">
            <button class="fl-btn ghost" type="button" id="fl-dr-hide">Đưa vào lưu trữ</button>
          </div>
        </div>
      </div>`;

    const x = drawerEl.querySelector('#fl-dr-x');
    if (x) x.addEventListener('click', closeDrawer);
    const hideBtn = drawerEl.querySelector('#fl-dr-hide');
    if (hideBtn) {
      hideBtn.addEventListener('click', () => {
        const r = hideItem(it.domain, it.name);
        if (!r.ok) { toast(r.why || 'Lưu trữ thất bại'); return; }
        toast('Đã đưa vào lưu trữ: ' + it.name + ' (có thể khôi phục tại Cài Đặt → Lưu Trữ)');
        closeDrawer();
        render();
      });
    }
    const fixSave = drawerEl.querySelector('#fl-fix-save');
    if (fixSave) fixSave.addEventListener('click', () => {
      const val = (id) => {
        const el = drawerEl.querySelector(id);
        return el ? String(el.value == null ? '' : el.value).trim() : '';
      };
      const name = val('#fl-fix-name');
      const qty = val('#fl-fix-qty');
      const cat = val('#fl-fix-cat');
      const st = val('#fl-fix-st');

      fixes = loadFixes();
      const rec = {};
      if (name && name !== (it.rawName || it.name)) rec.name = name;
      if (qty !== String(it.quantity == null ? '' : it.quantity)) rec.quantity = qty;
      if (cat && cat !== it.category) rec.category = cat;
      if (st !== String(it.status || '')) rec.status = st;

      if (Object.keys(rec).length) fixes[fixKey] = rec;
      else delete fixes[fixKey];
      saveFixes(fixes);

      toast(Object.keys(rec).length ? 'Đã lưu hiệu chỉnh' : 'Không có thay đổi');
      closeDrawer();
      rescan(true, 'Hiệu chỉnh');
    });

    const fixClear = drawerEl.querySelector('#fl-fix-clear');
    if (fixClear) fixClear.addEventListener('click', () => {
      fixes = loadFixes();
      if (!fixes[fixKey]) { toast('Mục này chưa có hiệu chỉnh'); return; }
      delete fixes[fixKey];
      saveFixes(fixes);
      toast('Đã hoàn tác hiệu chỉnh');
      closeDrawer();
      rescan(true, 'Hoàn tác hiệu chỉnh');
    });

    bindNote();
  }

  function bindNote() {
    const ta = drawerEl.querySelector('#fl-note');
    if (!ta || !selected || selected === 'diag') return;
    const key = selected.domain + '::' + selected.name;
    ta.addEventListener('input', () => {
      clearTimeout(ta._t);
      ta._t = setTimeout(() => {
        const ok = writeNote(key, ta.value.trim());
        notes = readNotesFallback();
        if (!ok) toast('Ghi chú mới lưu vào bộ nhớ đệm cục bộ');
        renderView(currentDomain());
      }, 600);
    });
  }

  /* ------------------------------------------------------------ Tự kiểm */
  function diagHtml() {
    const ctx = getCtx();
    const vars = readChatVars();
    const stat = resolveState();
    const ms = messageState();
    const assets = stat && stat.protagonist && stat.protagonist.assets;
    const domains = collectDomains(stat);
    const msgs = getMessages();
    const n = domains.reduce((a, x) => a + normalizeInner(x.asset.internal_assets).length, 0);
    const store = loadStore();
    const stored = countStored();
    const missing = data.domains.reduce((a, d) => a + d.items.filter((it) => it.missing).length, 0);

    const row = (k, v) => `<div class="fl-diag-row"><span class="fl-diag-k">${k}</span><span class="fl-diag-v">${v}</span></div>`;
    const yes = (t) => `<span class="dg-ok">✓ ${t}</span>`;
    const no = (t) => `<span class="dg-bad">✗ ${t}</span>`;
    const warn = (t) => `<span class="dg-warn">! ${t}</span>`;

    let html = '';
    html += '<div class="fl-diag-h">NGUỒN DỮ LIỆU</div>';
    html += row('Ngữ cảnh SillyTavern', ctx ? yes('Đã kết nối') : no('Không đọc được SillyTavern.getContext()'));
    html += row('Tin nhắn chat', msgs.length + ' tin');
    html += row('Biến tin nhắn', ms ? yes('Tin #' + (ms.idx + 1) + ' có stat_data') : warn('Tin nhắn chưa có variables'));
    html += row('Biến cuộc trò chuyện', vars ? yes(Object.keys(vars).length + ' khóa') : no('Không đọc được variables'));
    html += row('Nguồn trạng thái', stat ? yes(lastStateSource) : no('Không đọc được'));
    html += row('protagonist.assets', assets ? yes(Object.keys(assets).length + ' tài sản') : no('Không có protagonist.assets'));
    html += row('Tài sản lãnh địa', domains.length ? yes(domains.length + ' lãnh địa') : warn('0 lãnh địa'));
    html += row('Công trình / Mục nội bộ', n ? yes(n + ' mục') : warn('0 mục'));

    const tree = data.domains || [];
    const ownN = (k) => tree.filter((d) => d.own === k).length;
    html += row('Quyền sở hữu', tree.length
      ? yes('Của mình ' + ownN('mine') + ' · Đại quản ' + ownN('governed')
        + ' · Của người khác ' + ownN('other') + ' · Chưa rõ ' + ownN('unmarked'))
      : warn('Không có lãnh địa'));
    let myNameList = [];
    try { myNameList = myNames(resolveState(true)); } catch (e) { myNameList = []; }
    html += row('Danh xưng của tôi', myNameList.length
      ? yes(esc(myNameList.join(', ')))
      : warn('Trống — vào Cài Đặt → Đọc Dữ Liệu → Danh xưng để bổ sung'));
    const orph = tree.filter((d) => d.orphanParent);
    html += row('Cấp trên không khớp', orph.length
      ? warn(orph.map((d) => esc(d.name) + ' → ' + esc(d.orphanParent)).join('; '))
      : yes('Không có'));
    const onlyBlock = tree.filter((d) => d.relation === 'Chỉ khối');
    html += row('Lãnh địa chỉ có ở khối', onlyBlock.length
      ? warn(onlyBlock.map((d) => esc(d.name)).join(', ') + ' (chưa có trong assets)')
      : yes('Không có'));

    html += '<div class="fl-diag-h">KHỐI DỮ LIỆU & SỔ SÁCH</div>';
    const withBlock = data.domains.filter((d) => d.info).length;
    html += row('Khối tổng quan', withBlock ? yes(withBlock + ' lãnh địa có dòng [Lãnh địa]') : warn('Chưa đọc được <fief_domain>'));
    html += row('Khối sổ sách', data.reports && data.reports.last ? yes('Kỳ gần nhất: ' + esc(data.reports.last.period || '')) : warn('Chưa có <fief_report>'));
    html += row('Khối quy hoạch', data.plans.length ? yes(data.plans.length + ' hạng mục') : warn('Chưa có <fief_build>'));
    html += row('Bậc quy mô', data.domains.filter((d) => d.tier).length ? yes(data.domains.filter((d) => d.tier).length + ' lãnh địa đã nhận diện bậc') : warn('Chưa nhận diện được bậc quy mô'));
    const ta = tierAudit(msgs);
    html += row('Đối chiếu thang quy mô', ta.matched
      ? yes('Ngữ cảnh gần đây khớp ' + ta.matched + '/' + ta.total + ' bậc' + (ta.inOrder ? ', đúng thứ tự' : ', lệch thứ tự'))
      : warn('Chưa thấy tên bậc quy mô trong ngữ cảnh gần đây'));
    html += row('Ô công trình chuẩn', '<code>' + TIERS.map(tierSlots).join(' / ') + '</code>');

    html += '<div class="fl-diag-h">KHO HỒ SƠ CÔNG TRÌNH</div>';
    html += row('Vị trí lưu', '<code>' + esc(STORE_KEY) + '</code>' + (vars && vars[STORE_KEY] ? yes(' · Đã lưu biến chat') : warn(' · Chỉ lưu cục bộ')));
    html += row('Đã lập hồ sơ', stored ? yes(stored + ' mục / ' + Object.keys(store.domains).length + ' lãnh địa') : warn('Chưa có hồ sơ'));
    let storedGone = 0;
    for (const dn of Object.keys(store.domains)) {
      for (const bn of Object.keys(store.domains[dn].items || {})) {
        if (store.domains[dn].items[bn].missing) storedGone += 1;
      }
    }
    html += row('Chỉ còn trong hồ sơ', storedGone
      ? warn(storedGone + ' mục (đã rời khỏi biến) · Hiển thị tạm ' + missing + ' mục mới mất')
      : yes('Không có'));
    const liveTree = new Set((data.domains || []).filter((d) => !d.fromStore).map((d) => d.name));
    const ghostDoms = Object.keys(store.domains).filter((dn) => !liveTree.has(dn));
    html += row('Lãnh địa không còn trong biến', ghostDoms.length
      ? warn(ghostDoms.length + ' (' + esc(ghostDoms.slice(0, 3).join(', ')) + (ghostDoms.length > 3 ? '...' : '') + ')')
      : yes('Không có'));
    html += row('Ghi gần nhất', store.savedAt ? esc(String(store.savedAt).replace('T', ' ').slice(0, 19)) : '—');

    html += '<div class="fl-diag-h">KÊNH PHÁT HIỆN</div>';
    html += row('1. Hook hàm', hooks.length ? yes(hooks.length + ' điểm gắn') + '<br><code>' + hooks.map((h) => esc(h.label)).join('</code><br><code>') + '</code>' : warn('Chưa gắn được (dùng chu kỳ quét)'));
    html += row('2. Đăng ký sự kiện', chan.event ? yes('Đã đăng ký') : warn('Không khả dụng (dùng chu kỳ quét)'));
    html += row('3. Dấu vân tay biến', chan.data ? yes('Đối chiếu biến mỗi 1.2 giây') : warn('Chưa chạy'));
    html += row('Dấu vân tay tin nhắn', chan.msg ? yes('Cập nhật lịch sử biến động') : warn('Chưa chạy'));
    html += row('Kích hoạt gần nhất', (lastFire || '—') + ' · Tổng ' + fires + ' lần');

    html += '<div class="fl-diag-h">MÔI TRƯỜNG CHẠY</div>';
    html += row('Phiên bản', '<code>v' + VERSION + '</code>');
    html += row('Cửa sổ chủ', host === window ? 'Cửa sổ hiện tại' : 'Cửa sổ cha (đã dò ngược)');
    html += row('Cuộc trò chuyện', '<code>' + esc(currentChatId()) + '</code>');
    html += row('Chuẩn khế ước', 'Phân loại theo nhãn đầu dòng, tương thích MVU Zod 1.2.5 & chuẩn V4.3.4');

    html += `<div class="fl-diag-note">
      <b>Hướng dẫn đọc:</b> "Tài sản lãnh địa" khác 0 nghĩa là dữ liệu đã thông.<br>
      Nếu "Biến tin nhắn" báo ! nhưng "Nguồn trạng thái" có giá trị, script đang tái tạo trạng thái từ bản vá lịch sử hoặc ảnh chụp.<br>
      Nếu thiếu khối tổng quan hoặc sổ sách, có thể lượt chat đó AI chưa xuất thẻ tương ứng.
    </div>`;
    return html;
  }

  function showDiag() {
    if (!screen.classList.contains('on')) open();
    page = 'Lãnh Địa';
    selected = 'diag';
    tab = 'Tổng Quan';
    render();
  }

  /* ------------------------------------------------------------ Phát hiện thay đổi */
  function varSignature() {
    const stat = resolveState(true);
    if (!stat) return 'nostat';
    const assets = stat.protagonist && stat.protagonist.assets;
    if (!assets || typeof assets !== 'object') return 'noassets';
    // Chi so va ngan kho nam tren chinh lanh dia; so luong/so huu cung co the doi du ten cong trinh giu nguyen
    return JSON.stringify([assets, stat.protagonist.name, stat.protagonist.identity]);
  }

  let messageRevision = { chatId: null, texts: [], number: 0 };

  function messageSignature() {
    const msgs = getMessages();
    const chatId = currentChatId();
    if (messageRevision.chatId !== chatId || !sameMessageText(msgs, messageRevision.texts)) {
      messageRevision = { chatId, texts: msgs.map(mesText), number: messageRevision.number + 1 };
    }
    return 'M' + messageRevision.number;
  }

  function checkOnce(force) {
    const vs = varSignature();
    const ms = messageSignature();
    const dataChanged = vs !== lastVarSig;
    const msgChanged = ms !== lastMsgSig;
    if (!force && !dataChanged && !msgChanged) return false;
    lastVarSig = vs; lastMsgSig = ms;
    lastFire = force ? 'manual' : (dataChanged ? 'data' : 'msg');
    rescan(false, force ? 'Thủ công' : (dataChanged ? 'Biến thay đổi' : 'Tin nhắn thay đổi'));
    return true;
  }

  function schedule(reason) {
    if (reason) lastFire = reason;
    if (debounce) return;
    debounce = setTimeout(() => { debounce = null; checkOnce(false); }, 420);
  }

  function installHooks() {
    const targets = [];
    const th = TH();
    if (th) {
      ['insertOrAssignVariables', 'setVariables', 'replaceVariables', 'updateVariables'].forEach((n) => {
        if (typeof th[n] === 'function') targets.push([th, n, 'TH.' + n]);
      });
    }
    const S = host.SillyTavern;
    try {
      const ctx = S && typeof S.getContext === 'function' ? S.getContext() : null;
      if (ctx) {
        ['setVariables', 'saveMetadata'].forEach((n) => {
          if (typeof ctx[n] === 'function') targets.push([ctx, n, 'ctx.' + n]);
        });
      }
    } catch (e) { /* Bỏ qua */ }

    for (const [obj, name, label] of targets) {
      const orig = obj[name];
      if (typeof orig !== 'function' || orig.__flWrapped) continue;
      const wrapped = function () {
        const r = orig.apply(this, arguments);
        try { if (!muteHooks) schedule('hook'); } catch (e) { /* Bỏ qua */ }
        return r;
      };
      wrapped.__flWrapped = true;
      try { obj[name] = wrapped; hooks.push({ obj, name, orig, label }); chan.hook = true; }
      catch (e) { /* Chỉ đọc */ }
    }
  }

  function installEvents() {
    const th = TH();
    if (!th || typeof th.eventOn !== 'function') return;
    const fire = () => schedule('event');
    for (const ev of ['message_received', 'message_sent', 'generation_ended', 'message_swiped', 'message_edited', 'message_deleted', 'chat_changed']) {
      try { th.eventOn(ev, fire); chan.event = true; } catch (e) { /* Không tồn tại */ }
    }
  }

  function installObserver() {
    const chat = doc.querySelector('#chat');
    const MO = host.MutationObserver || window.MutationObserver;
    if (!chat || typeof MO !== 'function') return;
    observer = new MO(() => {
      schedule('event');
      scanMessages();
    });
    try { observer.observe(chat, { childList: true, subtree: true, characterData: true }); } catch (e) { /* Bỏ qua */ }
  }

  function startAuto() {
    stopAuto();
    if (!prefs.auto) { refreshDiag(); return; }
    installHooks();
    installEvents();
    installObserver();
    scanMessages();
    lastVarSig = varSignature();
    lastMsgSig = messageSignature();
    heartbeat = setInterval(() => checkOnce(false), 1200);
    refreshDiag();
  }

  function stopAuto() {
    if (observer) { try { observer.disconnect(); } catch (e) { /* Bỏ qua */ } observer = null; }
    if (heartbeat) { clearInterval(heartbeat); heartbeat = null; }
    if (debounce) { clearTimeout(debounce); debounce = null; }
    for (const h of hooks.splice(0)) { try { h.obj[h.name] = h.orig; } catch (e) { /* Bỏ qua */ } }
    refreshDiag();
  }

  function refreshDiag() {
    if (!liveEl) return;
    liveEl.textContent = prefs.auto ? 'Tự động' : 'Thủ công';
    liveEl.className = 'fl-live' + (prefs.auto ? '' : ' off');
  }

  /* ------------------------------------------------------------ Quét dữ liệu */
  function dataPrint(d) {
    const parts = [];
    for (const dm of (d && d.domains) || []) {
      const items = (dm.items || []).map((i) => (
        i.name + '=' + i.quantity + '/' + (i.category || '') + (i.missing ? '!' : '')
      ));
      parts.push(dm.name + ':' + items.join(','));
    }
    return parts.join('|');
  }

  function rescan(manual, why) {
    try {
      return doRescan(manual, why);
    } catch (err) {
      logPush('err', { why: why || (manual ? 'Đọc thủ công' : 'Đọc tự động'), err: String((err && err.message) || err) });
      reportError('Đọc dữ liệu', err);
      return false;
    }
  }

  function doRescan(manual, why) {
    fires += 1;
    const at = Date.now();
    data = buildLedger();
    keepDomainFocus();
    applyFixes(data);
    notes = readNotesFallback();

    if (data.store && (data.storeTouched || manual)) {
      try { saveStore(data.store, !!manual); } catch (e) { /* Bỏ qua */ }
    }

    if (selected && selected !== 'diag' && !findItem()) selected = null;

    render();

    const n = data.domains.reduce((a, d) => a + d.items.length, 0);
    const arch = data.domains.reduce((a, d) => a + d.items.filter((it) => it.missing).length, 0);
    const stored = countStored();
    if (badgeEl) { badgeEl.textContent = n; badgeEl.classList.toggle('on', n > 0); }
    if (star) star.classList.toggle('fl-dim', n === 0);
    chan.data = true; chan.msg = true;

    const print = dataPrint(data);
    const same = !manual && print === lastPrint;
    lastPrint = print;

    if (!same) logPush('read', {
      t: at,
      why: why || (manual ? 'Thủ công' : 'Tự động'),
      src: lastStateSource || 'Không có',
      idx: lastStateIdx,
      msgs: getMessages().length,
      patch: data.patchCount || 0,
      dom: data.domains.length,
      bld: n,
      miss: arch,
      stored,
      note: lastTrace.slice(),
    });

    try {
      const pane = screen.querySelector('#fl-pane-read');
      if (pane && pane.classList.contains('on')) renderLog();
    } catch (e) { /* Bỏ qua */ }

    if (manual) toast(`Lãnh địa ${data.domains.length} · Công trình ${n} · Kho hồ sơ ${stored} · Nguồn ${lastStateSource}`);
    return true;
  }

  function countStored() {
    const store = loadStore();
    let n = 0;
    for (const dn of Object.keys(store.domains)) n += Object.keys(store.domains[dn].items).length;
    return n;
  }

  /* ------------------------------------------------------------ Khởi động */
  if (window && typeof window.addEventListener === 'function') {
    window.addEventListener('error', (ev) => {
      lastError = 'Chưa bắt: ' + ((ev && ev.message) || '') + (ev && ev.lineno ? ' @' + ev.lineno : '');
    });
    window.addEventListener('unhandledrejection', (ev) => {
      const r = ev && ev.reason;
      lastError = 'Promise: ' + ((r && r.message) || String(r || ''));
    });
  }

  loadLog();
  buildUI();
  lastVarSig = varSignature();
  lastMsgSig = messageSignature();
  rescan(false, 'Khởi động');
  if (prefs.auto) startAuto();

  setTimeout(() => {
    try { toast('Sổ Tay Lãnh Địa v' + VERSION + ' đã sẵn sàng · Nhấn biểu tượng sao để mở'); } catch (e) { /* Bỏ qua */ }
  }, 1200);

  window[KEY] = {
    version: VERSION,
    open, close,
    toggle: () => (screen.classList.contains('on') ? close() : open()),
    scan: (why) => rescan(true, why || 'API'),
    data: () => data,
    log: () => ({ rows: readLog.slice(), text: logPlain() }),
    clearLog: () => { clearLog(); renderLog(); },
    diag: () => ({ chan, lastFire, fires, hooks: hooks.map((h) => h.label), lastError }),
    _ui: {
      page: (k) => goPage(k),
      pageNow: () => page,
      tab: (t) => { tab = t; catFilter = 'Tất Cả'; keyword = ''; render(); },
      domain: (i) => { domIdx = i; render(); },
      drawer: (dn, bn) => openDrawer(dn, bn),
      closeDrawer,
      view: () => (viewEl ? viewEl.innerHTML : ''),
      nav: () => (navEl ? navEl.innerHTML : ''),
      settings: () => (settingsEl ? settingsEl.innerHTML : ''),
      history: () => historyEvents(),
      diplomacy: () => dipRows(currentDomain()),
      dipInfo: () => {
        const d = currentDomain();
        return {
          domain: d ? d.name : '(Không có)',
          domainCount: data.domains.length,
          domIdx,
          uiNeighbours: lastDipRows.map((r) => r.name + ' (' + (r.note || r.label || 'Chưa rõ') + ')'),
          uiDomain: lastDipDomain,
          rawNeighbours: (d && d.info && d.info.neighbours) || [],
          parsed: dipRows(d).map((r) => ({ name: r.name, rawNote: r.note, label: r.label })),
          source: d ? (d.fromBlock ? 'Khối tin nhắn' : (d.fromStore ? 'Kho hồ sơ' : 'Biến MVU')) : '',
        };
      },
      hero: () => (heroEl ? heroEl.innerHTML : ''),
      metrics: () => (screen ? screen.querySelector('#fl-metrics').innerHTML : ''),
      drawerHtml: () => (drawerEl ? drawerEl.innerHTML : ''),
      filter: (f) => { catFilter = f; render(); },
      archived: (domain) => archivedItems(domain),
      hide: (domain, name) => hideItem(domain, name),
      unhide: (domain, name) => unhideItem(domain, name),
      purge: (domain, name) => purgeItem(domain, name),
      scanMessages: () => scanMessages(),
      open: () => open(),
    },
    _pure: {
      ENTRY_MARK, hasEntryMark,
      parseTags, tagsText, effectText, normalizeInner, extractPatchArrays, pointerSegs,
      patchesFromMessage, buildInfoFromMessage, buildHistory, replayState, resolveState,
      parseDomainBlock, latestDomainBlocks, parseBuildBlock, parseReportBlock,
      latestReports, latestPlans, parseGovernance, mergedGov, blockRows, bracketRows,
      numberOf, moneyOf, tierOf, scoreOf, stockLevel, TIERS, tierAudit, aliasConflicts,
      WORD_SCORE, STOCK_LEVELS, itemsOf,
      statusOf, categoryOf, locationOf, quantOf, effectLinesOf, parseDomainMeta,
      findStatDataInVars, collectDomains, buildLedger,
      statFromMessage, messageState, hasAssets,
      loadStore, saveStore, mergeStore, restoreFromStore, countStored,
      loadSnapshot, saveSnapshot,
      readNotes, writeNote, loadPrefs, savePrefs, NOTES_KEY,
      store: () => loadStore(),
      varSignature, messageSignature, checkOnce,
      source: () => lastStateSource,
    },
    dispose() {
      stopAuto();
      try { if (data.store) saveStore(data.store, true); } catch (e) { /* Bỏ qua */ }
      try { doc.removeEventListener('keydown', onKey); } catch (e) { /* Bỏ qua */ }
      try { if (root && root.parentNode) root.parentNode.removeChild(root); } catch (e) { /* Bỏ qua */ }
      const st = doc.getElementById(STYLE_ID);
      if (st && st.parentNode) st.parentNode.removeChild(st);
      delete window[KEY];
    },
  };

  try {
    if (host && host !== window) host[KEY] = window[KEY];
  } catch (e) { /* Bỏ qua */ }

  /* ------------------------------------------------------ Hook cho module ngoài */
  window.__fiefRenderView = function () { try { renderView(currentDomain()); } catch (e) { /* Bỏ qua */ } };
  window.__fiefRenderDiplo = function () { try { renderDiploOnly(); } catch (e) { /* Bỏ qua */ } };
  window.__fiefSendToInput = function (text) {
    try { return fillComposer(String(text == null ? '' : text)); } catch (e) { return false; }
  };
  try {
    if (host && host !== window) {
      host.__fiefRenderView = window.__fiefRenderView;
      host.__fiefRenderDiplo = window.__fiefRenderDiplo;
      host.__fiefSendToInput = window.__fiefSendToInput;
    }
  } catch (e) { /* Bỏ qua */ }

  console.log('[Sổ Tay Lãnh Địa] v' + VERSION + ' đã tải · Kênh ' + JSON.stringify(chan));
})();

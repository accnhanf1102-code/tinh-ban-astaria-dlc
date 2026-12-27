/* ==========================================================================
 * Sổ Tay Lãnh Địa · Cây Quốc Sách
 *
 * Hỗ trợ song song 3 nguồn cây:
 *   1. Cây cài sẵn của 10 quốc gia (focus.data.js)
 *   2. Cây do AI tạo riêng cho lãnh địa (lưu localStorage, tách theo chatId)
 *   3. Tự động khớp quốc gia theo thế lực trực thuộc của lãnh địa
 *
 * Cơ chế vận hành:
 *   ready   -> nhấn "Thúc đẩy" -> running (ghi nhận số ngày còn lại)
 *   Mỗi kỳ quyết toán trôi qua -> toàn bộ tiêu điểm running trừ 30 ngày
 *   Về 0 -> chuyển sang done, đồng thời ghi một bản tin nhanh quốc sách
 *
 * Ngữ nghĩa tiền đề:
 *   [["a","b"]]   -> hoàn thành a HOẶC b đều được
 *   [["a"],["b"]] -> phải hoàn thành CẢ a VÀ b
 *
 * Tiến độ lưu localStorage, không ghi biến MVU và không nhồi vào prompt.
 * ========================================================================== */
(() => {
  'use strict';

  const LS_PREFIX = 'fief-focus-';
  const PERIOD_DAYS = 30;
  const NEWS_MAX = 24;

  /* Ánh xạ tên/alias thế lực V4.3.4 về Tên Chuẩn VI trong GLOSSARY.md */
  const COUNTRY_ALIASES = {
    'de quoc augustim': 'Đế Quốc Augustim',
    'augustim': 'Đế Quốc Augustim',
    'kalashlias': 'Kalashlias',
    'thu toc lien minh': 'Kalashlias',
    'lien minh thu toc': 'Kalashlias',
    'thanh quoc duc dan vania': 'Thánh Quốc Dực Dân Vania',
    'duc dan thanh quoc vania': 'Thánh Quốc Dực Dân Vania',
    'thanh quoc vania': 'Thánh Quốc Dực Dân Vania',
    'vania': 'Thánh Quốc Dực Dân Vania',
    'vuong dinh tinh linh': 'Vương Đình Tinh Linh',
    'tinh linh vuong dinh': 'Vương Đình Tinh Linh',
    'vuong quoc solentis': 'Vương Quốc Solentis',
    'solentis': 'Vương Quốc Solentis',
    'lien minh northgard': 'Liên Minh Northgard',
    'northgard lien minh': 'Liên Minh Northgard',
    'northgard': 'Liên Minh Northgard',
    'phap hoan borens': 'Pháp Hoàn Borens',
    'phap hoan berens': 'Pháp Hoàn Borens',
    'borens': 'Pháp Hoàn Borens',
    'berens': 'Pháp Hoàn Borens',
    'lien bang sahra': 'Liên Bang Sahra',
    'sahra': 'Liên Bang Sahra',
    'cong quoc valentia': 'Công Quốc Valentia',
    'valentia': 'Công Quốc Valentia',
    'thanh nova · valentia': 'Công Quốc Valentia',
    'thanh nova valentia': 'Công Quốc Valentia',
    'minh uoc vinh da': 'Minh Ước Vĩnh Dạ',
    'vinh da minh uoc': 'Minh Ước Vĩnh Dạ',
  };

  let lib = null;
  let escFn = (s) => String(s == null ? '' : s);
  let toastFn = () => {};
  let fillFn = () => {};
  let goSettingsFn = null;
  let host = null;

  let countryId = '';
  let done = new Set();
  let running = new Map();
  let trees = {};
  let news = [];
  let lastPeriod = '';
  let sel = null;
  let chatId = '';
  let openAll = false;
  let showNews = true;
  let genBusy = false;
  let genErr = '';
  let ctx = {};
  let lastHtml = '';
  let impOpen = false;
  let impText = '';
  let impErr = '';
  let briefOpen = false;

  function fold(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* ------------------------------------------------------------ Lưu & Đọc */

  function storeKey() { return LS_PREFIX + (chatId || 'default'); }

  function load() {
    if (!host) return;
    try {
      const raw = host.localStorage.getItem(storeKey());
      if (!raw) return;
      const o = JSON.parse(raw) || {};
      if (Array.isArray(o.done)) done = new Set(o.done);
      if (o.running && typeof o.running === 'object') {
        running = new Map(Object.entries(o.running).filter(([, v]) => v && typeof v.left === 'number'));
      }
      if (o.trees && typeof o.trees === 'object') trees = o.trees;
      if (Array.isArray(o.news)) news = o.news;
      if (typeof o.lastPeriod === 'string') lastPeriod = o.lastPeriod;
      if (typeof o.countryId === 'string') countryId = o.countryId;
    } catch (e) { /* bỏ qua dữ liệu hỏng */ }
  }

  function save() {
    if (!host) return;
    try {
      host.localStorage.setItem(storeKey(), JSON.stringify({
        countryId,
        done: Array.from(done),
        running: Object.fromEntries(running),
        trees,
        news,
        lastPeriod,
      }));
    } catch (e) { /* bỏ qua */ }
  }

  /* ------------------------------------------------------------ Lấy cây quốc sách */

  const builtinIds = () => (lib ? lib.countryIds() : []);

  function allCountryIds() {
    const base = builtinIds();
    const extra = Object.keys(trees).filter((id) => base.indexOf(id) < 0);
    return base.concat(extra);
  }

  function tree() {
    if (!countryId) return null;
    if (trees[countryId]) return trees[countryId];
    return lib ? lib.treeOf(countryId) : null;
  }

  function matchCountryId(faction, ids) {
    if (!faction || !ids || !ids.length) return '';
    const ff = fold(faction);
    if (!ff) return '';

    const exact = ids.find((id) => fold(id) === ff);
    if (exact) return exact;

    for (const [alias, canon] of Object.entries(COUNTRY_ALIASES)) {
      if (ff === alias || ff.indexOf(alias) >= 0 || alias.indexOf(ff) >= 0) {
        const hit = ids.find((id) => fold(id) === fold(canon));
        if (hit) return hit;
      }
    }

    return ids.find((id) => {
      const fid = fold(id);
      return fid.indexOf(ff) >= 0 || ff.indexOf(fid) >= 0;
    }) || '';
  }

  /* ------------------------------------------------------------ Tính toán đồ thị */

  function layout(tr) {
    const byId = {};
    for (const n of tr.nodes) byId[n.id] = n;
    const depth = {};

    const walk = (n, stack) => {
      if (depth[n.id] != null) return depth[n.id];
      if (stack.has(n.id)) return 0;
      stack.add(n.id);

      let d = 0;
      const pre = n.prerequisites || [];
      if (pre.length) {
        let latestGroup = -1;
        for (const group of pre) {
          let earliest = Infinity;
          for (const pid of group) {
            if (byId[pid]) earliest = Math.min(earliest, walk(byId[pid], stack));
          }
          if (earliest !== Infinity) latestGroup = Math.max(latestGroup, earliest);
        }
        d = latestGroup < 0 ? 0 : latestGroup + 1;
      }

      stack.delete(n.id);
      depth[n.id] = d;
      return d;
    };

    for (const n of tr.nodes) walk(n, new Set());
    return depth;
  }

  function prereqMet(n) {
    const pre = n.prerequisites || [];
    if (!pre.length) return true;
    return pre.every((group) => group.some((id) => done.has(id)));
  }

  function hasCap(tr, key) {
    for (const c of tr.capabilities || []) {
      if (c.id === key && c.active) return true;
    }
    for (const n of tr.nodes) {
      if (!done.has(n.id)) continue;
      for (const e of n.effects || []) {
        if (e.kind === 'capability' && e.key === key) return true;
      }
    }
    return false;
  }

  function meters(tr) {
    let st = typeof tr.stability === 'number' ? tr.stability : 50;
    let ws = typeof tr.warSupport === 'number' ? tr.warSupport : 50;
    for (const n of tr.nodes) {
      if (!done.has(n.id)) continue;
      for (const e of n.effects || []) {
        if (e.when && e.when.length) continue;
        if (e.kind === 'stability' && typeof e.value === 'number') st += e.value;
        if (e.kind === 'warSupport' && typeof e.value === 'number') ws += e.value;
      }
    }
    const clamp = (v) => Math.max(0, Math.min(100, Math.round(v)));
    return { stability: clamp(st), warSupport: clamp(ws) };
  }

  function reqList(tr, n) {
    const m = meters(tr);
    return (n.requirements || []).map((r) => {
      if (r.kind === 'capability') {
        const has = hasCap(tr, r.id);
        return {
          label: r.label || ((r.negate ? 'Chưa có ' : 'Cần ') + r.id),
          ok: r.negate ? !has : has,
        };
      }
      if (r.kind === 'stability') {
        return { label: r.label || ('Ổn định tối thiểu ' + r.minimum), ok: m.stability >= (r.minimum || 0) };
      }
      if (r.kind === 'warSupport') {
        return { label: r.label || ('Ủng hộ chiến tranh tối thiểu ' + r.minimum), ok: m.warSupport >= (r.minimum || 0) };
      }
      return { label: r.label || r.kind, ok: true };
    });
  }

  function mutexTaken(tr, n) {
    if (!n.mutex || !n.mutex.group) return null;
    for (const other of tr.nodes) {
      if (other.id === n.id) continue;
      if (!other.mutex || other.mutex.group !== n.mutex.group) continue;
      if (done.has(other.id) || running.has(other.id)) return other;
    }
    return null;
  }

  function stateOf(tr, n) {
    if (done.has(n.id)) return 'done';
    if (running.has(n.id)) return 'running';
    if (mutexTaken(tr, n)) return 'mutexed';
    if (!prereqMet(n)) return 'locked';
    if (reqList(tr, n).some((r) => !r.ok)) return 'blocked';
    return 'ready';
  }

  /* ------------------------------------------------------------ Tiến trình thời gian */

  function tick(days) {
    const tr = tree();
    let finished = 0;
    for (const [id, r] of Array.from(running)) {
      r.left -= days;
      if (r.left <= 0) {
        running.delete(id);
        done.add(id);
        finished += 1;
        if (tr) {
          const n = tr.nodes.find((x) => x.id === id);
          if (n) pushNews(n);
        }
      }
    }
    if (finished) save();
    return finished;
  }

  function pushNews(n) {
    const eff = (n.effects || []).map((e) => {
      if (e.kind === 'capability') return 'Nhận được "' + (e.name || e.key) + '"';
      if (e.kind === 'stability') return 'Ổn định ' + (e.value > 0 ? '+' : '') + e.value;
      if (e.kind === 'warSupport') return 'Ủng hộ chiến tranh ' + (e.value > 0 ? '+' : '') + e.value;
      return '';
    }).filter(Boolean);

    news.unshift({
      at: lastPeriod || '',
      title: n.name,
      body: String(n.description || '').slice(0, 180),
      eff: eff.join('; '),
      country: countryId,
      _raw: true,
    });
    if (news.length > NEWS_MAX) news.length = NEWS_MAX;
    save();
  }

  /* ------------------------------------------------------------ Trau chuốt tin nhanh */

  let polishBusy = false;
  let lastRoot = null;

  async function polishOne(i) {
    const ai = window.__fiefAI;
    if (!ai || !aiReady()) return false;
    const it = news[i];
    if (!it || !it._raw) return false;

    try {
      const raw = await ai.chat(
        'Lãnh địa: ' + (it.country || countryId) + '\n'
        + 'Sự việc vừa hoàn tất: ' + it.title + '\n'
        + 'Mô tả gốc: ' + (it.body || 'Không có') + '\n'
        + 'Tác động: ' + (it.eff || 'Không có') + '\n\n'
        + 'Hãy viết một bản tin nhanh chấp chính bằng tiếng Việt, khoảng 35-65 từ. Chỉ nêu chuyện gì đã xảy ra và hệ quả tiếp theo, '
        + 'không bình luận tốt xấu, không dùng đại từ "ta", "bệ hạ", "tại hạ", không thêm tiêu đề. Chỉ xuất phần nội dung.',
        { temperature: 0.8, maxTokens: 320 },
      );
      const txt = String(raw || '').trim()
        .replace(/^["'“‘]/, '').replace(/["'”’]$/, '')
        .replace(/\s+/g, ' ');
      if (txt.length >= 20 && txt.length <= 400) {
        news[i].body = txt;
        news[i]._raw = false;
        save();
        return true;
      }
    } catch (e) { /* giữ bản cục bộ nếu lỗi */ }

    news[i]._raw = false;
    save();
    return false;
  }

  function flushPolish() {
    if (polishBusy) return;
    if (!aiReady()) return;
    const i = news.findIndex((x) => x && x._raw);
    if (i < 0) return;
    polishBusy = true;
    polishOne(i).then((changed) => {
      polishBusy = false;
      if (changed && lastRoot && lastRoot.isConnected !== false) {
        repaint(lastRoot);
      }
    });
  }

  /* ------------------------------------------------------------ Sinh cây bằng AI */

  function aiReady() {
    const ai = window.__fiefAI;
    if (!ai || typeof ai.getConf !== 'function') return false;
    try {
      const c = ai.getConf();
      return !!(c && c.base && c.key && c.model);
    } catch (e) { return false; }
  }

  /* ------------------------------------------------------------ Nhập / Tự soạn */

  const TEMPLATE = JSON.stringify({
    name: 'Lãnh địa của ta',
    periodTitle: 'Kỳ Thứ Nhất',
    agenda: 'Trước ổn định biên cương, sau mở mang giao thương',
    stability: 50,
    warSupport: 50,
    branches: [{ id: 'b1', name: 'Củng cố biên cương', purpose: 'Ổn định vùng biên trước tiên' }],
    nodes: [
      { id: 'n1', name: 'Biên chế dân binh', branch: 'Củng cố biên cương', days: 20, prerequisites: [], effects: [{ kind: 'stability', value: 3 }] },
      { id: 'n2', name: 'Tu sửa đồn lũy', branch: 'Củng cố biên cương', days: 40, prerequisites: [['n1']], effects: [{ kind: 'warSupport', value: 5 }] },
      { id: 'n3', name: 'Mở chợ giao thương', branch: 'Củng cố biên cương', days: 30, prerequisites: [['n2']], effects: [{ kind: 'stability', value: 4 }] },
    ],
  }, null, 2);

  function normalizeImport(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Tầng gốc phải là một đối tượng JSON');
    const list = Array.isArray(raw.nodes) ? raw.nodes : [];
    if (!list.length) throw new Error('Danh sách nodes đang trống');

    const seen = new Set();
    const nodes = [];
    for (const n of list) {
      if (!n || typeof n !== 'object') continue;
      const id = String(n.id || '').trim();
      if (!id || seen.has(id)) continue;
      seen.add(id);
      const days = Math.round(Number(n.days));
      nodes.push({
        id,
        name: String(n.name || id).trim(),
        branch: String(n.branch || '').trim(),
        days: Number.isFinite(days) ? Math.max(1, Math.min(365, days)) : 30,
        prerequisites: (Array.isArray(n.prerequisites) ? n.prerequisites : [])
          .map((g) => (Array.isArray(g) ? g : [g]).map((x) => String(x).trim()).filter(Boolean))
          .filter((g) => g.length),
        effects: (Array.isArray(n.effects) ? n.effects : [])
          .filter((e) => e && ['stability', 'warSupport', 'capability'].indexOf(e.kind) >= 0),
        requirements: Array.isArray(n.requirements) ? n.requirements : [],
        mutex: n.mutex && typeof n.mutex === 'object' ? n.mutex : null,
      });
    }
    if (!nodes.length) throw new Error('Không có node hợp lệ nào (kiểm tra trường id)');

    for (const n of nodes) {
      n.prerequisites = n.prerequisites
        .map((g) => g.filter((x) => x !== n.id && seen.has(x)))
        .filter((g) => g.length);
    }

    const name = String(raw.name || raw.id || 'Cây đã nhập').trim() || 'Cây đã nhập';
    return {
      id: name,
      name,
      _imported: true,
      stability: Number.isFinite(Number(raw.stability)) ? Number(raw.stability) : 50,
      warSupport: Number.isFinite(Number(raw.warSupport)) ? Number(raw.warSupport) : 50,
      periodTitle: String(raw.periodTitle || ''),
      agenda: String(raw.agenda || ''),
      longTerm: Array.isArray(raw.longTerm) ? raw.longTerm : [],
      branches: Array.isArray(raw.branches) ? raw.branches : [],
      capabilities: Array.isArray(raw.capabilities) ? raw.capabilities : [],
      relations: [],
      historical: [],
      nodes,
    };
  }

  function doImport() {
    let raw = null;
    try {
      raw = JSON.parse(String(impText || '').trim());
    } catch (e) {
      impErr = 'JSON không hợp lệ: ' + (e && e.message ? e.message : String(e));
      return false;
    }
    let t = null;
    try {
      t = normalizeImport(raw);
    } catch (e) {
      impErr = 'Nhập thất bại: ' + (e && e.message ? e.message : String(e));
      return false;
    }
    const key = t.name;
    trees[key] = t;
    countryId = key;
    done = new Set();
    running = new Map();
    sel = null;
    openAll = false;
    impOpen = false;
    impErr = '';
    impText = '';
    save();
    return true;
  }

  async function generate(rootEl) {
    const ai = window.__fiefAI;
    const FAI = window.__fiefFocusAI;
    if (!ai) { genErr = 'Kênh AI chưa được tải, hãy vào Cài Đặt để cấu hình API'; repaint(rootEl); return; }
    if (!FAI) { genErr = 'Mô-đun lời nhắc Quốc Sách chưa được tải'; repaint(rootEl); return; }
    if (genBusy) return;

    genBusy = true;
    genErr = '';
    repaint(rootEl);

    try {
      const prompt = FAI.build(ctx);
      const raw = await ai.chat(prompt, {
        system: FAI.system,
        temperature: 0.75,
        maxTokens: 8000,
      });
      const obj = ai.extractJson(raw);
      const t = FAI.normalize(obj);

      let name = t.name;
      let k = 2;
      while (trees[name] && trees[name] !== t) { name = t.name + ' ' + k; k += 1; }
      t.name = name;
      t.id = name;

      trees[name] = t;
      countryId = name;
      done = new Set();
      running = new Map();
      save();
      toastFn('Đã tạo Cây Quốc Sách cho "' + name + '" với ' + t.nodes.length + ' tiêu điểm');
    } catch (e) {
      genErr = String((e && e.message) || e);
    }

    genBusy = false;
    repaint(rootEl);
  }

  /* ------------------------------------------------------------ Kết xuất giao diện */

  const ICON_CH = {
    crown: '♛', industry: '⚒', science: '⚗',
    trade: '⚖', diplomacy: '✉', army: '⚔',
  };

  function nodeHtml(tr, n, st) {
    const cls = ['fx-node', st];
    if (sel === n.id) cls.push('sel');
    const pivotal = n.impact === 'pivotal' ? '<i class="fx-node-piv"></i>' : '';
    const ic = ICON_CH[n.icon] || '';
    let meta = '';
    if (st === 'running') {
      const r = running.get(n.id);
      meta = 'Đang chạy · Còn ' + (r ? Math.max(0, r.left) : 0) + ' ngày';
    } else if (typeof n.days === 'number') {
      meta = n.days + ' ngày';
    }
    if (n.execution === 'ongoing') meta += (meta ? ' · ' : '') + 'Duy trì';
    return '<div class="' + cls.join(' ') + '" data-node="' + escFn(n.id) + '">'
      + pivotal
      + '<div class="fx-node-n">'
      + (ic ? '<span class="fx-node-ic">' + ic + '</span>' : '')
      + escFn(n.name) + '</div>'
      + '<div class="fx-node-m">' + escFn(meta) + '</div>'
      + '</div>';
  }

  function branchHtml(tr, b, depth) {
    const mine = tr.nodes.filter((n) => n.branch === b.name);
    if (!mine.length) return '';

    const byDepth = new Map();
    for (const n of mine) {
      const d = depth[n.id] || 0;
      if (!byDepth.has(d)) byDepth.set(d, []);
      byDepth.get(d).push(n);
    }
    const ds = Array.from(byDepth.keys()).sort((a, b2) => a - b2);

    let cols = '';
    for (const d of ds) {
      cols += '<div class="fx-col">';
      for (const n of byDepth.get(d)) cols += nodeHtml(tr, n, stateOf(tr, n));
      cols += '</div>';
    }

    const cnt = mine.filter((n) => done.has(n.id)).length;
    return '<div class="fx-branch">'
      + '<div class="fx-branch-h">'
      + '<b>' + escFn(b.name) + '</b>'
      + (b.core ? '<u>Cốt lõi</u>' : '')
      + '<i>' + cnt + ' / ' + mine.length + '</i>'
      + '</div>'
      + (b.purpose ? '<div class="fx-branch-h"><em>' + escFn(b.purpose) + '</em></div>' : '')
      + (b.core && b.coreReason
        ? '<div class="fx-branch-h"><em class="fx-branch-core">' + escFn(b.coreReason) + '</em></div>'
        : '')
      + ((b.supporters || b.opposition || b.tradeoff)
        ? '<div class="fx-branch-x">'
          + (b.supporters ? '<span class="sup"><k>Ủng hộ</k>' + escFn(b.supporters) + '</span>' : '')
          + (b.opposition ? '<span class="opp"><k>Phản đối</k>' + escFn(b.opposition) + '</span>' : '')
          + (b.tradeoff ? '<span class="tog"><k>Cái giá</k>' + escFn(b.tradeoff) + '</span>' : '')
          + '</div>'
        : '')
      + (b.destination ? '<div class="fx-branch-h"><em>Đích đến · ' + escFn(b.destination) + '</em></div>' : '')
      + '<div class="fx-cols">' + cols + '</div>'
      + '</div>';
  }

  function whenText(e) {
    const w = e && e.when;
    if (!Array.isArray(w) || !w.length) return '';
    return w.map((x) => (x && (x.label || x.id)) || '').filter(Boolean).join('; ');
  }

  function fmtEffects(n) {
    const out = [];
    for (const e of n.effects || []) {
      let t = '';
      if (e.kind === 'capability') t = 'Nhận năng lực "' + (e.name || e.key) + '"';
      else if (e.kind === 'commitment') t = 'Đảm nhận cam kết "' + (e.name || e.key) + '"';
      else if (e.kind === 'stability') t = 'Ổn định ' + (e.value > 0 ? '+' : '') + e.value;
      else if (e.kind === 'warSupport') t = 'Ủng hộ chiến tranh ' + (e.value > 0 ? '+' : '') + e.value;
      else continue;

      const w = whenText(e);
      if (w) t += ' · Chỉ khi: ' + w;
      if (e.active === false) t += ' (Chưa kích hoạt)';
      out.push(t);
    }
    return out;
  }

  /* ------------------------------------------------------------ Cục diện */

  function briefHtml(tr) {
    const has = tr.description || tr.analysis || (tr.longTerm || []).length
      || (tr.capabilities || []).length || (tr.relations || []).length
      || (tr.historical || []).length || tr.evidence;
    if (!has) return '';

    const nm = (id) => {
      const n = (tr.nodes || []).find((x) => x.id === id);
      return n ? n.name : id;
    };

    let out = '<div class="fx-brief">';
    out += '<div class="fx-brief-h" data-brief="1">'
      + '<b>CỤC DIỆN</b>'
      + '<i>' + (briefOpen ? 'Thu gọn' : 'Suy diễn · Mục tiêu · Năng lực · Quan hệ') + '</i>'
      + '</div>';

    if (tr.description) out += '<div class="fx-brief-tx">' + escFn(tr.description) + '</div>';

    if (briefOpen) {
      if (tr.analysis) {
        out += '<div class="fx-brief-sec"><k>Suy diễn cục diện</k><p>' + escFn(tr.analysis) + '</p></div>';
      }
      if ((tr.longTerm || []).length) {
        out += '<div class="fx-brief-sec"><k>Mục tiêu dài hạn</k><ul>'
          + tr.longTerm.map((x) => '<li>' + escFn(x && x.text ? x.text : x) + '</li>').join('')
          + '</ul></div>';
      }
      if ((tr.capabilities || []).length) {
        out += '<div class="fx-brief-sec"><k>Năng lực sẵn có</k><ul>'
          + tr.capabilities.map((c) => '<li class="' + (c.active ? 'on' : '') + '">'
            + escFn(c.name) + (c.reason ? '<s>' + escFn(c.reason) + '</s>' : '') + '</li>').join('')
          + '</ul></div>';
      }
      if ((tr.relations || []).length) {
        out += '<div class="fx-brief-sec"><k>Quan hệ tiêu điểm</k><ul>'
          + tr.relations.map((r) => '<li>' + escFn(nm(r.from)) + ' → ' + escFn(nm(r.to))
            + (r.kind ? ' · <i>' + escFn(r.kind) + '</i>' : '')
            + (r.change ? '<s>' + escFn(r.change) + '</s>' : '')
            + ((r.via || []).length
              ? '<s>' + r.via.map((v) => '· ' + escFn(v)).join('<br>') + '</s>'
              : '')
            + '</li>').join('')
          + '</ul></div>';
      }
      if ((tr.historical || []).length) {
        out += '<div class="fx-brief-sec"><k>Lịch sử</k><ul>'
          + tr.historical.map((x) => '<li>' + escFn(x && x.text ? x.text : x) + '</li>').join('')
          + '</ul></div>';
      }
      if ((tr.keywords || []).length) {
        out += '<div class="fx-brief-sec"><k>Từ khóa</k><p>'
          + tr.keywords.map((x) => escFn(x)).join(' · ') + '</p></div>';
      }
      if (tr.evidence) {
        out += '<div class="fx-brief-sec"><k>Nguồn Worldbook</k><p>' + escFn(tr.evidence) + '</p></div>';
      }
    }

    out += '</div>';
    return out;
  }

  function detailHtml(tr, n) {
    const st = stateOf(tr, n);
    const stName = {
      done: 'Đã hoàn thành',
      running: 'Đang tiến hành',
      ready: 'Có thể thúc đẩy',
      blocked: 'Chưa đủ điều kiện',
      locked: 'Chưa đạt tiền đề',
      mutexed: 'Bị tuyến khác chiếm chỗ',
    }[st] || st;

    const reqs = reqList(tr, n);
    const effs = fmtEffects(n);
    const pre = n.prerequisites || [];

    const preTxt = pre.length
      ? pre.map((g) => g.map((id) => {
        const p = tr.nodes.find((x) => x.id === id);
        return p ? p.name : id;
      }).join(' hoặc ')).join('  VÀ  ')
      : 'Không có';

    let out = '<div class="fx-detail">';
    out += '<div class="fx-d-h">'
      + '<b>' + escFn(n.name) + '</b>'
      + '<u>' + escFn(n.branch || '') + '</u>'
      + '<u>' + escFn(stName) + '</u>'
      + (n.impact === 'pivotal' ? '<u class="fx-d-piv">Then chốt</u>' : '')
      + '<s data-close="1" title="Đóng">✕</s>'
      + '</div>';

    out += '<div class="fx-d-b">';
    if (n.description) out += '<div class="fx-d-tx">' + escFn(n.description) + '</div>';

    out += '<div class="fx-d-row"><k>Thời hạn</k><v><b>' + (n.days || '?') + ' ngày</b>'
      + (n.durationReason ? ' · ' + escFn(n.durationReason) : '') + '</v></div>';

    if (st === 'running') {
      const r = running.get(n.id);
      out += '<div class="fx-d-row"><k>Tiến độ</k><v><b>Còn ' + (r ? Math.max(0, r.left) : 0)
        + ' ngày</b> · Bắt đầu từ "' + escFn((r && r.from) || lastPeriod || 'Kỳ này') + '"</v></div>';
    }

    out += '<div class="fx-d-row"><k>Tiền đề</k><v>' + escFn(preTxt) + '</v></div>';

    if (reqs.length) {
      out += '<div class="fx-d-row"><k>Điều kiện</k><v>'
        + reqs.map((r) => '<span class="fx-d-row ' + (r.ok ? 'ok' : 'no') + '" style="display:block">'
          + (r.ok ? '✓ ' : '✕ ') + escFn(r.label) + '</span>').join('')
        + '</v></div>';
    }

    if ((n.investments || []).length) {
      out += '<div class="fx-d-row"><k>Đầu tư</k><v>' + n.investments.map((x) => escFn(x)).join(', ') + '</v></div>';
    }
    if (effs.length) {
      out += '<div class="fx-d-row"><k>Hiệu quả</k><v>' + effs.map((x) => escFn(x)).join(', ') + '</v></div>';
    }
    if (n.reason) {
      out += '<div class="fx-d-row"><k>Căn cứ</k><v>' + escFn(n.reason) + '</v></div>';
    }

    const txt = (x) => (x && typeof x === 'object' ? (x.text || x.label || x.name || '') : x);
    if ((n.sustain || []).length) {
      out += '<div class="fx-d-row"><k>Duy trì</k><v>'
        + n.sustain.map((x) => escFn(txt(x))).filter(Boolean).join(', ') + '</v></div>';
    }
    if ((n.outcomes || []).length) {
      out += '<div class="fx-d-row"><k>Kết quả</k><v>'
        + n.outcomes.map((x) => escFn(txt(x))).filter(Boolean).join(', ') + '</v></div>';
    }
    if (n.news) {
      out += '<div class="fx-d-row"><k>Tin nhanh</k><v>'
        + escFn(typeof n.news === 'string' ? n.news : txt(n.news)) + '</v></div>';
    }

    if (n.mutex && n.mutex.reason) {
      const taken = mutexTaken(tr, n);
      out += '<div class="fx-d-row"><k>Loại trừ</k><v>'
        + escFn(n.mutex.reason)
        + (taken ? ' · <b style="color:rgba(201,119,106,.95)">Đã chọn "' + escFn(taken.name) + '"</b>' : '')
        + '</v></div>';
    }
    out += '</div>';

    out += '<div class="fx-d-f">';
    if (st === 'ready') {
      out += '<button class="fl-btn" data-run="' + escFn(n.id) + '">Thúc đẩy</button>'
        + '<div class="fx-d-note">Sau khi thúc đẩy sẽ chuyển sang "Đang tiến hành", mỗi kỳ quyết toán trừ 30 ngày; '
        + 'đồng thời điền sẵn lệnh vào khung chat.</div>';
    } else if (st === 'running') {
      const r = running.get(n.id);
      out += '<div class="fx-d-note">Đang tiến hành, còn lại <b>' + (r ? Math.max(0, r.left) : 0) + ' ngày</b>.</div>'
        + '<button class="fl-btn ghost" data-finish="' + escFn(n.id) + '">Hoàn thành ngay</button>';
    } else if (st === 'done') {
      out += '<div class="fx-d-note">Đã hoàn thành.</div>'
        + '<button class="fl-btn ghost" data-undo="' + escFn(n.id) + '">Hoàn tác</button>';
    } else if (st === 'locked') {
      out += '<div class="fx-d-note">Chưa đạt tiền đề: <b>' + escFn(preTxt) + '</b></div>';
    } else if (st === 'blocked') {
      out += '<div class="fx-d-note">Chưa đủ điều kiện: <b>'
        + escFn(reqs.filter((r) => !r.ok).map((r) => r.label).join('; ')) + '</b></div>';
    } else if (st === 'mutexed') {
      const taken = mutexTaken(tr, n);
      out += '<div class="fx-d-note">Lộ trình này đã bị "' + escFn(taken ? taken.name : '') + '" chiếm chỗ, không thể đi song song.</div>';
    }
    out += '</div>';
    out += '</div>';
    return out;
  }

  function newsHtml() {
    if (!news.length) return '';
    let out = '<div class="fx-news">';
    out += '<div class="fx-news-h" data-news-toggle="1">'
      + '<b>TIN NHANH QUỐC SÁCH</b><i>' + news.length + '</i>'
      + '<s>' + (showNews ? 'Thu gọn' : 'Mở rộng') + '</s></div>';
    if (showNews) {
      out += '<div class="fx-news-b">';
      for (const it of news.slice(0, 12)) {
        out += '<div class="fx-news-i">'
          + '<div class="fx-news-t">' + escFn(it.title) + '</div>'
          + (it.at ? '<div class="fx-news-at">' + escFn(it.at) + '</div>' : '')
          + (it.body ? '<div class="fx-news-x">' + escFn(it.body) + '</div>' : '')
          + (it.eff ? '<div class="fx-news-e">' + escFn(it.eff) + '</div>' : '')
          + '</div>';
      }
      out += '</div>';
    }
    out += '</div>';
    return out;
  }

  function genHtml() {
    let out = '<div class="fx-gen">';
    if (genBusy) {
      out += '<div class="fx-gen-note">Đang soạn thảo cây quốc sách… (khoảng chục tiêu điểm, có thể mất vài chục giây)</div>';
    } else {
      out += '<div class="fx-gen-row">'
        + '<button class="fl-btn ghost fx-gen-btn" data-gen="1">+ AI Tạo Mới</button>'
        + '<button class="fl-btn ghost fx-gen-btn" data-import="1">'
        + (impOpen ? '× Thu gọn' : '⇩ Nhập / Tự Soạn') + '</button>'
        + '</div>';
      if (aiReady()) {
        out += '<div class="fx-gen-note">AI tạo cây riêng theo thực trạng lãnh địa; '
          + 'muốn tự định hướng thì nhấn "Nhập / Tự Soạn" để dán JSON vào.</div>';
      } else {
        out += '<div class="fx-gen-note">AI chưa cấu hình API. '
          + '<span class="fx-gen-link" data-goset="1">Vào Cài Đặt → API để thiết lập</span>; '
          + 'hoặc nhấn "Nhập / Tự Soạn" để tự nhập cây không cần AI.</div>';
      }
    }

    if (impOpen) {
      out += '<div class="fx-imp">'
        + '<textarea class="fx-imp-ta" data-impta="1" spellcheck="false"'
        + ' placeholder="Dán JSON Cây Quốc Sách vào đây, hoặc nhấn nút Điền Mẫu Trống bên dưới để chỉnh sửa">'
        + escFn(impText) + '</textarea>'
        + '<div class="fx-imp-row">'
        + '<button class="fl-btn ghost" data-tpl="1">Điền mẫu trống</button>'
        + '<button class="fl-btn" data-doimport="1">Nhập cây</button>'
        + '</div>'
        + (impErr ? '<div class="fx-gen-err">' + escFn(impErr) + '</div>' : '')
        + '</div>';
    }

    if (genErr) out += '<div class="fx-gen-err">' + escFn(genErr) + '</div>';
    out += '</div>';
    return out;
  }

  function html() {
    if (!lib) return '<div class="fx-empty"><b>Chưa tải được dữ liệu Quốc Sách</b></div>';

    const ids = allCountryIds();
    if (!countryId || (!trees[countryId] && !lib.treeOf(countryId))) countryId = ids[0] || '';
    const tr = tree();
    if (!tr) {
      return '<div class="fx">' + genHtml()
        + '<div class="fx-empty"><b>Chưa có Cây Quốc Sách</b>'
        + '<small>Nhấn nút phía trên để AI thiết kế cây theo thực trạng lãnh địa hiện tại</small></div></div>';
    }

    const m = meters(tr);
    const total = tr.nodes.length;
    const finished = tr.nodes.filter((n) => done.has(n.id)).length;
    const doing = Array.from(running.keys()).length;
    const pct = total ? Math.round(finished / total * 100) : 0;

    let out = '<div class="fx">';

    out += '<div class="fx-head">'
      + '<div class="fx-title"><b>QUỐC SÁCH</b><span>' + escFn(tr.name) + '</span>'
      + (tr._imported ? '<u class="fx-gen-tag">Đã nhập</u>' : '')
      + (tr._generated ? '<u class="fx-gen-tag">AI tạo</u>' : '')
      + '</div>'
      + '<div class="fx-meters">'
      + '<span class="fx-meter' + (m.stability < 35 ? ' low' : m.stability >= 65 ? ' high' : '') + '">'
      + '<i>Ổn định</i><b>' + m.stability + '</b></span>'
      + '<span class="fx-meter' + (m.warSupport < 35 ? ' low' : m.warSupport >= 65 ? ' high' : '') + '">'
      + '<i>Ủng hộ chiến tranh</i><b>' + m.warSupport + '</b></span>'
      + '</div></div>';

    if (ids.length > 1) {
      out += '<div class="fx-pick">'
        + ids.map((id) => '<span class="' + (id === countryId ? 'on' : '') + '" data-country="'
          + escFn(id) + '">' + escFn(id) + (trees[id] ? ' · Tự tạo' : '') + '</span>').join('')
        + '</div>';
    }

    if (tr.periodTitle || tr.agenda) {
      out += '<div class="fx-period">'
        + '<div class="fx-period-h"><span>Kỳ này</span><b>' + escFn(tr.periodTitle || '') + '</b>'
        + (lastPeriod ? '<i class="fx-period-p">' + escFn(lastPeriod) + '</i>' : '')
        + '</div>';
      if (tr.agenda) {
        const a = String(tr.agenda);
        const cut = openAll ? a : (a.length > 160 ? a.slice(0, 160) + '…' : a);
        out += '<div class="fx-period-b">' + escFn(cut) + '</div>';
        if (a.length > 160) {
          out += '<div class="fx-period-more" data-openall="1">' + (openAll ? 'Thu gọn' : 'Xem toàn bộ') + '</div>';
        }
      }
      out += '</div>';
    }

    out += briefHtml(tr);

    out += '<div class="fx-prog">'
      + '<span class="fx-prog-t">TIẾN ĐỘ</span>'
      + '<span class="fx-prog-bar"><i style="width:' + pct + '%"></i></span>'
      + '<span class="fx-prog-n"><b>' + finished + '</b> / ' + total
      + (doing ? ' · <i style="color:var(--fl-accent)">' + doing + ' mục đang chạy</i>' : '')
      + '</span></div>';

    const depth = layout(tr);
    for (const b of tr.branches || []) out += branchHtml(tr, b, depth);

    if (sel) {
      const n = tr.nodes.find((x) => x.id === sel);
      if (n) out += detailHtml(tr, n);
    }

    out += newsHtml();
    out += genHtml();

    out += '</div>';
    return out;
  }

  /* ------------------------------------------------------------ Lệnh gửi khung chat */

  function buildCommand(n) {
    const tr = tree();
    if (!tr || !n) return '';
    const effs = fmtEffects(n);
    const L = [];
    L.push('[Quốc sách] ' + tr.name + ' · ' + n.name);
    L.push('[Thời gian] ' + (n.days || '?') + ' ngày');
    if (effs.length) L.push('[Tác động] ' + effs.join('; '));
    if (n.description) L.push('[Mô tả] ' + String(n.description).slice(0, 200));
    return L.join('\n');
  }

  /* ------------------------------------------------------------ Gắn sự kiện */

  function bind(rootEl) {
    const q = (s) => rootEl.querySelector(s);

    rootEl.querySelectorAll('[data-country]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-country');
        if (id === countryId) return;
        countryId = id;
        sel = null;
        openAll = false;
        done = new Set();
        running = new Map();
        save();
        repaint(rootEl);
      });
    });

    rootEl.querySelectorAll('[data-node]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-node');
        sel = sel === id ? null : id;
        repaint(rootEl);
      });
    });

    const oa = q('[data-openall]');
    if (oa) oa.addEventListener('click', () => { openAll = !openAll; repaint(rootEl); });

    const br = q('[data-brief]');
    if (br) br.addEventListener('click', () => { briefOpen = !briefOpen; repaint(rootEl); });

    const cl = q('[data-close]');
    if (cl) cl.addEventListener('click', () => { sel = null; repaint(rootEl); });

    const nt = q('[data-news-toggle]');
    if (nt) nt.addEventListener('click', () => { showNews = !showNews; repaint(rootEl); });

    const gen = q('[data-gen]');
    if (gen) gen.addEventListener('click', () => { generate(rootEl); });

    const goset = q('[data-goset]');
    if (goset) goset.addEventListener('click', () => {
      if (goSettingsFn) { try { goSettingsFn(); } catch (e) { /* bỏ qua */ } }
      else toastFn('Hãy vào mục "Cài Đặt" ở thanh điều hướng dưới cùng để cấu hình API');
    });

    const imp = q('[data-import]');
    if (imp) imp.addEventListener('click', () => {
      impOpen = !impOpen;
      if (impOpen && !impText) impText = '';
      impErr = '';
      repaint(rootEl);
    });

    const ta = q('[data-impta]');
    if (ta) {
      ta.addEventListener('input', () => { impText = ta.value; });
    }

    const tpl = q('[data-tpl]');
    if (tpl) tpl.addEventListener('click', () => {
      impText = TEMPLATE;
      impErr = '';
      repaint(rootEl);
    });

    const doImp = q('[data-doimport]');
    if (doImp) doImp.addEventListener('click', () => {
      if (doImport()) {
        toastFn('Đã nhập cây: ' + countryId);
        repaint(rootEl);
      } else {
        repaint(rootEl);
      }
    });

    const run = q('[data-run]');
    if (run) run.addEventListener('click', () => {
      const id = run.getAttribute('data-run');
      const tr = tree();
      const n = tr && tr.nodes.find((x) => x.id === id);
      if (!n) return;
      running.set(id, { left: n.days || 14, from: lastPeriod || 'Kỳ này' });
      save();
      repaint(rootEl);
      const cmd = buildCommand(n);
      if (cmd && fillFn) {
        fillFn(cmd);
        toastFn('Đã bắt đầu thúc đẩy "' + n.name + '", lệnh đã điền vào khung chat');
      }
    });

    const fin = q('[data-finish]');
    if (fin) fin.addEventListener('click', () => {
      const id = fin.getAttribute('data-finish');
      const tr = tree();
      const n = tr && tr.nodes.find((x) => x.id === id);
      if (!n) return;
      running.delete(id);
      done.add(id);
      pushNews(n);
      save();
      repaint(rootEl);
      toastFn('"' + n.name + '" đã hoàn thành');
    });

    const undo = q('[data-undo]');
    if (undo) undo.addEventListener('click', () => {
      const id = undo.getAttribute('data-undo');
      done.delete(id);
      running.delete(id);
      save();
      repaint(rootEl);
      toastFn('Đã hoàn tác');
    });
  }

  function repaint(rootEl) {
    if (!rootEl) return;
    lastHtml = html();
    rootEl.innerHTML = lastHtml;
    bind(rootEl);
  }

  /* ------------------------------------------------------------ API công khai */

  window.__fiefFocusUI = {
    mount(opts) {
      lib = opts.lib || window.__fiefFocusData || null;
      if (opts.esc) escFn = opts.esc;
      if (opts.toast) toastFn = opts.toast;
      if (opts.fillComposer) fillFn = opts.fillComposer;
      if (opts.goSettings) goSettingsFn = opts.goSettings;
      host = opts.host || window;
      chatId = opts.chatId || '';
      load();
      return this;
    },
    setChat(id) {
      const next = id || '';
      if (next === chatId) return;
      chatId = next;
      done = new Set();
      running = new Map();
      trees = {};
      news = [];
      lastPeriod = '';
      sel = null;
      load();
    },
    setContext(o) {
      ctx = Object.assign({}, ctx, o || {});
      const faction = ctx.faction || '';
      if (!faction || countryId) return;
      const hit = matchCountryId(faction, builtinIds());
      if (hit) { countryId = hit; save(); }
    },
    setPeriod(p) {
      const v = String(p || '').trim();
      if (!v || v === lastPeriod) return 0;
      const first = !lastPeriod;
      lastPeriod = v;
      if (first) { save(); return 0; }
      const n = tick(PERIOD_DAYS);
      save();
      return n;
    },
    render(container) {
      if (!container) return;
      lastRoot = container;
      const h = html();
      if (h !== lastHtml || !container.querySelector('.fx')) {
        lastHtml = h;
        container.innerHTML = h;
        bind(container);
      }
      flushPolish();
    },
    _test: {
      html, layout, stateOf, prereqMet, meters, reqList, buildCommand, mutexTaken,
      tree, tick, pushNews, allCountryIds, normalizeImport, TEMPLATE,
      setCountry(id) { countryId = id; },
      setDone(ids) { done = new Set(ids || []); },
      setRunning(o) { running = new Map(Object.entries(o || {})); },
      setTrees(o) { trees = o || {}; },
      setNews(o) { news = o || []; },
      setPeriodRaw(p) { lastPeriod = p || ''; },
      setSel(id) { sel = id; },
      setImpText(v) { impText = v || ''; },
      setBrief(v) { briefOpen = !!v; },
      doImport,
      impErr: () => impErr,
      done: () => Array.from(done),
      running: () => Object.fromEntries(running),
      news: () => news.slice(),
    },
  };
})();

/* Giao diện rút thẻ chính lệnh. Sửa ở đây. */
/* ==========================================================================
 * Chính Sách (Thử Nghiệm) -- Module thẻ của Sổ Tay Lãnh Địa · Bản Hiệu Ứng
 *
 * Thiết kế:
 *   - Không phân độ hiếm, màu sắc chỉ biểu thị nhóm
 *   - Mỗi lượt rút 5 thẻ, có thể rút lại (thẻ đã bỏ không xuất hiện lại)
 *   - Xung khắc: chọn một thẻ sẽ làm mờ thẻ đối lập
 *   - Kiềm chế: cùng chọn sẽ hiện cảnh báo đỏ và ghi vào phần [Kiềm Chế]
 *   - Đã chọn -> điền vào khung chat, có thể chỉnh sửa trước khi gửi
 *
 * Lớp hiệu ứng:
 *   Ánh sáng quét thẻ / lật thẻ khi chia / nghiêng 3D theo chuột / xung nhịp khi chọn / hạt bung tỏa
 *   Toàn bộ dùng biến CSS, không dùng color-mix (WebView cũ sẽ bỏ qua dòng khai báo)
 * ========================================================================== */
(() => {
  'use strict';

  const HAND_SIZE = 5;
  const REROLL_MAX = 3;

  /* -------------------------------------------------------------- Trạng thái */
  let lib = null;
  let escFn = (s) => String(s == null ? '' : s);
  let toastFn = () => {};
  let fillFn = () => {};

  let cat = 'Tất Cả';
  let hand = [];
  let discarded = new Set();
  let chosen = [];
  let rerolls = REROLL_MAX;
  let dealKey = 0;      // Tăng +1 mỗi lần chia bài để phát lại hiệu ứng vào sân
  let lastPicked = null; // Thẻ vừa nhấn để tạo hiệu ứng nảy

  /**
   * Phân khu. Trang Chính Sách gồm hai phần:
   *   draw = Chính Sách (mặc định) -- thanh nhóm, AI tổng hợp/tự tạo, thẻ trên tay
   *   guo  = Quốc Sách            -- cây quốc sách mười quốc gia
   * Chỉ lưu trong bộ nhớ tạm, làm mới sẽ quay về Chính Sách.
   */
  let tab = 'draw';

  /* ------------------------------------------------ AI: Tổng hợp / Tự tạo */
  // Chính sách do AI tạo không đưa vào bộ bài gốc, lưu riêng tại đây, chọn/xóa như thẻ thường
  let custom = [];          // [{id,name,desc,cat,cost,risk,why,src}]
  let aiBusy = false;
  let aiErr = '';
  let aiMode = '';          // 'synth' | 'create'
  let ideaText = '';        // Ý tưởng người chơi nhập khi tự tạo
  let lastResult = null;    // Kết quả tổng hợp, hiển thị ở thanh kết quả

  let ctx = {};             // Ngữ cảnh lãnh địa do script chính truyền vào
  let focusHost = null;     // Dùng cho cây quốc sách: lấy localStorage
  let focusChatId = '';     // Tiến độ quốc sách tách riêng theo từng đoạn chat
  let focusPeriod = '';     // Giai đoạn hiện tại (nếu có)
  let focusMounted = false;
  let focusGoSettings = null;   // Tạo quốc sách cần cấu hình API, thiếu sẽ chuyển sang cài đặt
  let lastHtml = '';            // HTML lần render trước, giống nhau thì không dựng lại DOM

  const AI = () => window.__fiefAI || null;
  const PR = () => window.__fiefPolicyAI || null;

  function customColor(c) {
    const x = (lib && lib.CATS || []).find((y) => y.key === c);
    return x ? x.color : '#d4af5a';
  }

  /** Chuyển một chính sách do AI tạo thành dạng thẻ hiển thị được */
  function toItem(o, src) {
    return {
      id: 'X' + (custom.length + 1) + '_' + Date.now().toString(36),
      name: o.name,
      desc: o.desc || '',
      cat: o.cat || 'Dân Sinh',
      color: customColor(o.cat || 'Dân Sinh'),
      cost: o.cost || '',
      risk: o.risk || '',
      why: o.why || '',
      src: src,
      no: 0,
    };
  }

  /* -------------------------------------------------------------- Tiện ích */
  function tint(hex, alpha) {
    const m = /^#([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return 'rgba(212,175,90,' + alpha + ')';
    const n = parseInt(m[1], 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
  }

  /* -------------------------------------------------------------- Rút bài */
  function poolOf(c) {
    if (!lib) return [];
    if (c === 'Tất Cả') return lib.ORDER.slice();
    return lib.ORDER.filter((id) => lib.BY_ID[id].cat === c);
  }

  function draw() {
    const pool = poolOf(cat).filter((id) => chosen.indexOf(id) < 0 && !discarded.has(id));
    const arr = pool.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    hand = arr.slice(0, HAND_SIZE);
    dealKey += 1;
  }

  function reroll() {
    if (rerolls <= 0) { toastFn('Đã hết lượt rút lại'); return false; }
    for (const id of hand) discarded.add(id);
    rerolls -= 1;
    draw();
    return true;
  }

  function reset() {
    discarded = new Set();
    rerolls = REROLL_MAX;
    hand = [];
    draw();
  }

  /* -------------------------------------------------------------- Chọn / Bỏ */
  /** Lấy mục thống nhất: chính sách có sẵn tra BY_ID, chính sách AI nằm trong custom */
  function itemOf(id) {
    if (lib && lib.BY_ID[id]) return lib.BY_ID[id];
    for (let i = 0; i < custom.length; i += 1) if (custom[i].id === id) return custom[i];
    return null;
  }

  function allItems() {
    const list = lib ? lib.ORDER.map((id) => lib.BY_ID[id]) : [];
    return list.concat(custom);
  }

  function pick(id) {
    if (chosen.indexOf(id) >= 0) {
      chosen = chosen.filter((x) => x !== id);
      lastPicked = null;
      return;
    }
    // Chính sách do AI tạo không nằm trong bộ bài nên không có quan hệ xung khắc sẵn
    if (lib && lib.BY_ID[id]) {
      for (const other of chosen.slice()) {
        if (lib.isExclusive(id, other)) chosen = chosen.filter((x) => x !== other);
      }
    }
    chosen.push(id);
    lastPicked = id;
  }

  function isBlocked(id) {
    if (!lib || !lib.BY_ID[id]) return null;
    for (const other of chosen) {
      if (!lib.BY_ID[other]) continue;
      if (lib.isExclusive(id, other)) return other;
    }
    return null;
  }

  /* ------------------------------------------------------------ Tính quan hệ */
  function relations() {
    const ex = [], sy = [], cf = [];
    for (let i = 0; i < chosen.length; i += 1) {
      for (let j = i + 1; j < chosen.length; j += 1) {
        const a = chosen[i], b = chosen[j];
        if (!lib || !lib.BY_ID[a] || !lib.BY_ID[b]) continue;
        if (lib.isExclusive(a, b)) ex.push([a, b]);
        if (lib.isSynergy(a, b)) sy.push([a, b]);
        const why = lib.conflictWith(a, b);
        if (why) cf.push([a, b, why]);
      }
    }
    return { ex, sy, cf };
  }

  /* ---------------------------------------------------------- Tạo lệnh gửi chat */
  function buildCommand() {
    if (!chosen.length) return '';
    const names = chosen.map((id) => (itemOf(id) || {}).name).filter(Boolean);
    let out = '[Chính Lệnh] ' + names.join(', ');
    const { cf } = relations();
    if (cf.length) {
      const parts = cf.map(([a, b]) => (itemOf(a) || {}).name + ' và ' + (itemOf(b) || {}).name + ' kiềm chế lẫn nhau');
      out += '\n[Kiềm Chế] ' + parts.join('; ');
    }
    // Chính sách do AI soạn cần ghi rõ nguồn gốc để AI không nhầm là thẻ mặc định
    const made = chosen.filter((id) => {
      const x = itemOf(id);
      return x && x.src;
    }).map((id) => itemOf(id));
    if (made.length) {
      out += '\n[Mới Soạn] ' + made.map((x) => x.name + ' (' + x.cat + ')'
        + (x.cost ? ', cái giá: ' + x.cost : '')
        + (x.risk ? ', rủi ro: ' + x.risk : '')).join('; ');
    }
    return out;
  }

  /* -------------------------------------------------------------- Kết xuất */
  function cardHtml(id, idx) {
    const p = itemOf(id);
    if (!p) return '';
    const on = chosen.indexOf(id) >= 0;
    const blockedBy = isBlocked(id);
    const cls = ['fl-pc'];
    if (on) cls.push('on');
    if (blockedBy) cls.push('off');
    if (p.src) cls.push('ai');
    if (lastPicked === id) cls.push('pop');

    const glow = on ? 0.45 : 0.16;
    const st = [
      '--fl-pc:' + p.color,
      '--fl-pc-06:' + tint(p.color, 0.06),
      '--fl-pc-14:' + tint(p.color, 0.14),
      '--fl-pc-28:' + tint(p.color, 0.28),
      '--fl-pc-55:' + tint(p.color, 0.55),
      '--fl-pc-glow:' + tint(p.color, glow),
      '--fl-d:' + (idx * 90) + 'ms',
    ].join(';');

    const bx = blockedBy ? itemOf(blockedBy) : null;
    return `<div class="${cls.join(' ')}" data-id="${id}" data-k="${dealKey}-${idx}" style="${st}">
      <div class="fl-pc-in">
        <div class="fl-pc-fx"></div>
        <div class="fl-pc-sheen"></div>
        <div class="fl-pc-top"><span class="fl-pc-cat">${escFn(p.cat)}</span><span class="fl-pc-id">${escFn(p.src === 'synth' ? 'Hợp' : p.src === 'create' ? 'Tạo' : p.id)}</span></div>
        <div class="fl-pc-name">${escFn(p.name)}</div>
        <div class="fl-pc-desc">${escFn(p.desc)}</div>
        ${blockedBy && bx ? `<div class="fl-pc-block">Xung khắc với "${escFn(bx.name)}"</div>` : ''}
        <div class="fl-pc-check">✓</div>
      </div>
    </div>`;
  }

  function chipHtml(id) {
    const p = itemOf(id);
    if (!p) return '';
    return `<span class="fl-chosen" data-del="${id}" style="--fl-pc:${p.color};--fl-pc-18:${tint(p.color, 0.18)};--fl-pc-50:${tint(p.color, 0.5)}">${escFn(p.name)}<i>✕</i></span>`;
  }

  function html() {
    if (!lib) return '<div class="fl-empty"><b>◇</b>Chưa tải dữ liệu chính lệnh</div>';

    /* Chuyển phân khu ở trên cùng: Chính Sách / Quốc Sách */
    const tabsHtml = '<div class="fl-ptabs" id="fl-ptabs">'
      + '<span class="fl-ptab' + (tab === 'draw' ? ' on' : '') + '" data-t="draw">Chính Sách</span>'
      + '<span class="fl-ptab' + (tab === 'guo' ? ' on' : '') + '" data-t="guo">Quốc Sách'
      + (chosen.length ? '<u>' + chosen.length + '</u>' : '')
      + '</span></div>';

    if (tab === 'guo') {
      return '<div class="fl-policy">' + tabsHtml + guoHtml() + '</div>';
    }

    const cats = ['Tất Cả'].concat(lib.CATS.map((c) => c.key));
    const catBar = cats.map((k) => {
      const c = lib.CATS.find((x) => x.key === k);
      const n = k === 'Tất Cả' ? lib.ORDER.length : lib.POOL[k].length;
      const st = c
        ? `--fl-pc:${c.color};--fl-pc-14:${tint(c.color, 0.14)};--fl-pc-30:${tint(c.color, 0.3)}`
        : '--fl-pc:var(--fl-accent)';
      return `<span class="fl-pcat${cat === k ? ' on' : ''}" data-c="${escFn(k)}" style="${st}"><b>${escFn(k)}</b><u>${n}</u></span>`;
    }).join('');

    const handHtml = hand.length
      ? hand.map((id, i) => cardHtml(id, i)).join('')
      : '<div class="fl-pempty">'
        + '<div class="fl-pempty-ring"><i></i><i></i><i></i></div>'
        + '<b>Nhóm này đã rút hết</b><small>Hãy đổi nhóm khác, hoặc nhấn "Đặt lại"</small></div>';

    const rel = relations();
    let relHtml = '';
    if (rel.sy.length) {
      relHtml += `<div class="fl-rel sy"><b>Hiệp Đồng</b><span>${rel.sy.map(([a, b]) => `${escFn((itemOf(a) || {}).name)} + ${escFn((itemOf(b) || {}).name)}`).join('  ·  ')}</span></div>`;
    }
    if (rel.cf.length) {
      relHtml += `<div class="fl-rel cf"><b>Kiềm Chế</b><span>${rel.cf.map(([a, b, w]) => `<div class="fl-rel-r">${escFn((itemOf(a) || {}).name)} và ${escFn((itemOf(b) || {}).name)} -- ${escFn(w)}</div>`).join('')}</span></div>`;
    }

    return `<div class="fl-policy">
      ${tabsHtml}
      <div class="fl-pbar">
        <div class="fl-pcats">${catBar}</div>
        <div class="fl-pact">
          <button class="fl-btn fl-drawbtn" id="fl-draw"><span>Rút 5 Thẻ</span></button>
          <button class="fl-btn ghost" id="fl-reroll"${rerolls <= 0 ? ' disabled' : ''}>Rút lại <b>${rerolls}</b></button>
          <button class="fl-btn ghost" id="fl-reset">Đặt lại</button>
        </div>
      </div>

      ${aiPanelHtml()}

      <div class="fl-phand" data-deal="${dealKey}">${handHtml}</div>

      <div class="fl-pfoot">
        <div class="fl-pchosen">
          <span class="fl-plabel">Chính Lệnh Đã Chọn <u>${chosen.length}</u></span>
          <div class="fl-pchips">${chosen.length ? chosen.map(chipHtml).join('') : '<span class="fl-pnone">Chưa chọn thẻ nào</span>'}</div>
        </div>
        ${relHtml}
        <div class="fl-pgo">
          <button class="fl-btn primary fl-sendbtn" id="fl-send"${chosen.length ? '' : ' disabled'}>
            <span>Điền Vào Khung Chat</span>
          </button>
          <button class="fl-btn ghost" id="fl-clear"${chosen.length ? '' : ' disabled'}>Xóa hết</button>
        </div>
      </div>
    </div>`;
  }

  /* ------------------------------------------------------------ Phân khu Quốc Sách */
  /**
   * Phân khu Quốc Sách giao cho modules/focus.ui.js dựng (Cây quốc sách mười quốc gia).
   * Ở đây chỉ tạo điểm gắn (#fx-host), việc render thực tế diễn ra trong render().
   */
  function guoHtml() {
    return '<div class="fx-host" id="fx-host"></div>';
  }

  /** Gắn cây quốc sách vào vùng chứa */
  function mountFocus(el) {
    const F = window.__fiefFocusUI;
    if (!F) {
      el.innerHTML = '<div class="fx-empty"><b>Chưa tải module Quốc Sách</b>'
        + '<small>Hãy nhập lại script, hoặc kiểm tra xem manifest đã có focus.ui.js chưa</small></div>';
      return;
    }
    if (!focusMounted) {
      F.mount({
        lib: window.__fiefFocusData,
        esc: escFn,
        toast: toastFn,
        fillComposer: fillFn,
        host: focusHost,
        chatId: focusChatId,
        goSettings: focusGoSettings,
      });
      focusMounted = true;
    }
    F.setChat(focusChatId);
    if (focusPeriod && typeof F.setPeriod === 'function') F.setPeriod(focusPeriod);
    F.setContext(ctx);
    F.render(el);
  }

  /* ------------------------------------------------ Bảng AI (Tổng hợp / Tự tạo) */

  function chosenBuiltin() {
    return chosen.map((id) => itemOf(id)).filter((x) => x && !x.src);
  }

  function aiPanelHtml() {
    const pr = PR();
    const ai = AI();
    const ready = !!(pr && ai);
    const picked = chosenBuiltin();
    const canSynth = ready && picked.length >= 2 && !aiBusy;
    const canCreate = ready && ideaText.trim().length >= 1 && !aiBusy;

    let out = '<div class="fl-pai">';
    out += '<div class="fl-pai-r">'
      + '<button class="fl-btn ghost fl-pai-btn" id="fl-synth"'
      + (canSynth ? '' : ' aria-disabled="true"') + '>'
      + 'Tổng hợp đã chọn <b>' + picked.length + '</b></button>'
      + '<span class="fl-pai-hint">'
      + (picked.length < 2 ? 'Chọn từ hai thẻ trở lên để tổng hợp' : 'Gộp các chính lệnh này thành một chính sách bậc cao hơn')
      + '</span></div>';

    out += '<div class="fl-pai-r fl-pai-idea">'
      + '<input class="fl-pai-in" id="fl-idea" type="text" maxlength="60" '
      + 'placeholder="Một câu ý tưởng, ví dụ: khiến thương đoàn muốn đóng trạm lâu dài" value="' + escFn(ideaText) + '">'
      + '<button class="fl-btn ghost fl-pai-btn" id="fl-create"'
      + (canCreate ? '' : ' aria-disabled="true"') + '>Tự tạo</button>'
      + '</div>';

    if (!ready) {
      out += '<div class="fl-pai-note">Để dùng Tổng hợp và Tự tạo, hãy vào <b>Cài Đặt -> API</b> cấu hình trước.</div>';
    }
    if (aiBusy) {
      out += '<div class="fl-pai-note busy">' + (aiMode === 'synth' ? 'Đang tổng hợp…' : 'Đang soạn thảo…')
        + '<i class="fl-pai-dot"></i></div>';
    }
    if (aiErr) out += '<div class="fl-pai-note err">' + escFn(aiErr) + '</div>';

    if (lastResult && lastResult.ok === false) {
      out += '<div class="fl-pai-note warn">Không thể tổng hợp: ' + escFn(lastResult.why) + '</div>';
    }

    if (custom.length) {
      out += '<div class="fl-pai-made">';
      for (const it of custom) {
        const isPicked = chosen.indexOf(it.id) >= 0;
        out += '<span class="fl-made' + (isPicked ? ' on' : '') + '" data-made="' + escFn(it.id) + '" style="--fl-pc:' + it.color + '">'
          + '<b>' + escFn(it.name) + '</b><u>' + escFn(it.cat) + '</u>'
          + (it.src === 'synth' ? '<s>Tổng hợp</s>' : '<s>Tự tạo</s>')
          + '<i data-drop="' + escFn(it.id) + '">✕</i>'
          + '</span>';
      }
      out += '</div>';
      out += '<div class="fl-pai-note">Nhấn vào tên bên trên để chọn vào chính lệnh; nhấn ✕ bên phải để bỏ.</div>';
    }

    out += '</div>';
    return out;
  }

  /* ------------------------------------------------ AI: Tổng hợp / Tự tạo */

  function runSynth(rootEl) {
    const pr = PR(), ai = AI();
    if (!pr || !ai) return;
    const picked = chosenBuiltin().map((x) => ({ name: x.name, cat: x.cat, desc: x.desc }));
    if (picked.length < 2) { toastFn('Chọn ít nhất hai điều'); return; }

    aiBusy = true; aiErr = ''; aiMode = 'synth'; lastResult = null;
    repaint(rootEl, false, true);

    let userText = '';
    try {
      userText = pr.buildSynth({
        picked,
        domain: ctx.domain || '',
        faction: ctx.faction || '',
        scale: ctx.scale || '',
      });
    } catch (e) {
      aiBusy = false; aiErr = 'Lỗi ghép prompt: ' + ((e && e.message) || e);
      repaint(rootEl, false, true); return;
    }

    ai.chat(userText, {
      system: pr.systemSynth,
      temperature: 0.6,
      maxTokens: 1200,
      module: 'policy',
    }).then((text) => {
      const obj = pr.parse(text);
      const norm = pr.normalizeSynth(obj);
      aiBusy = false;
      aiMode = '';
      if (!norm.ok) {
        lastResult = { ok: false, why: norm.why };
        repaint(rootEl, false, true);
        return;
      }
      const item = toItem(norm, 'synth');
      custom.push(item);
      lastResult = { ok: true, id: item.id };
      chosen.push(item.id);
      toastFn('Đã tổng hợp "' + item.name + '"');
      repaint(rootEl, true);
    }).catch((e) => {
      aiBusy = false; aiMode = '';
      aiErr = String((e && e.message) || e).slice(0, 200);
      repaint(rootEl, false, true);
    });
  }

  function runCreate(rootEl) {
    const pr = PR(), ai = AI();
    if (!pr || !ai) { aiErr = 'Chưa tải module AI hoặc prompt chính sách'; repaint(rootEl, false, true); return; }
    const el = rootEl ? rootEl.querySelector('#fl-idea') : null;
    if (el) ideaText = el.value;
    const idea = String(ideaText || '').trim();
    if (!idea) { toastFn('Hãy nhập một câu ý tưởng trước'); return; }
    if (aiBusy) return;

    aiBusy = true; aiErr = ''; aiMode = 'create'; lastResult = null;
    repaint(rootEl, false, true);

    let userText = '';
    try {
      userText = pr.buildCreate({
        idea,
        domain: ctx.domain || '',
        faction: ctx.faction || '',
        scale: ctx.scale || '',
        pop: ctx.pop || '',
        treasury: ctx.treasury || '',
        existing: chosen.map((id) => (itemOf(id) || {}).name).filter(Boolean),
      });
    } catch (e) {
      aiBusy = false; aiErr = 'Lỗi ghép prompt: ' + ((e && e.message) || e);
      repaint(rootEl, false, true); return;
    }

    ai.chat(userText, {
      system: pr.systemCreate,
      temperature: 0.75,
      maxTokens: 1000,
      module: 'policy',
    }).then((text) => {
      const obj = pr.parse(text);
      const norm = pr.normalizeCreate(obj);
      aiBusy = false; aiMode = '';
      const item = toItem(norm, 'create');
      custom.push(item);
      lastResult = { ok: true, id: item.id };
      chosen.push(item.id);
      ideaText = '';
      toastFn('Đã soạn "' + item.name + '"');
      repaint(rootEl, true);
    }).catch((e) => {
      aiBusy = false; aiMode = '';
      aiErr = String((e && e.message) || e).slice(0, 200);
      repaint(rootEl, false, true);
    });
  }

  /* -------------------------------------------------------------- Gắn sự kiện */
  function isTouch() {
    try {
      return (window.matchMedia && window.matchMedia('(hover: none)').matches) === true;
    } catch (e) {
      return false;
    }
  }

  function bind3d(rootEl) {
    if (isTouch()) return;
    rootEl.querySelectorAll('.fl-pc').forEach((n) => {
      const move = (ev) => {
        const r = n.getBoundingClientRect();
        if (!r.width) return;
        const px = (ev.clientX - r.left) / r.width;
        const py = (ev.clientY - r.top) / r.height;
        n.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        n.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        n.style.setProperty('--rx', ((0.5 - py) * 12).toFixed(2) + 'deg');
        n.style.setProperty('--ry', ((px - 0.5) * 14).toFixed(2) + 'deg');
      };
      n.addEventListener('mousemove', move);
      n.addEventListener('mouseleave', () => {
        n.style.setProperty('--rx', '0deg');
        n.style.setProperty('--ry', '0deg');
        n.style.setProperty('--mx', '50%');
        n.style.setProperty('--my', '50%');
      });
    });
  }

  function bind(rootEl) {
    const q = (s) => rootEl.querySelector(s);

    /* Chuyển phân khu: Chính Sách <-> Quốc Sách */
    rootEl.querySelectorAll('.fl-ptab').forEach((n) => {
      n.addEventListener('click', () => {
        if (tab === n.dataset.t) return;
        tab = n.dataset.t;
        repaint(rootEl, false);
      });
    });

    rootEl.querySelectorAll('.fl-pcat').forEach((n) => {
      n.addEventListener('click', () => {
        cat = n.dataset.c;
        rerolls = REROLL_MAX;
        discarded = new Set();
        lastPicked = null;
        draw();
        repaint(rootEl, true);
      });
    });

    rootEl.querySelectorAll('.fl-pc:not(.off)').forEach((n) => {
      n.addEventListener('click', () => {
        const id = n.dataset.id;
        const wasOn = chosen.indexOf(id) >= 0;
        pick(id);
        const it = itemOf(id);
        if (!wasOn && it) burst(n, it.color);
        if (wasOn) n.classList.remove('pop');
        repaint(rootEl, false, true);
      });
    });

    const d = q('#fl-draw');
    if (d) d.addEventListener('click', () => { lastPicked = null; reset(); repaint(rootEl, true); });

    const r = q('#fl-reroll');
    if (r) r.addEventListener('click', () => {
      if (reroll()) { lastPicked = null; repaint(rootEl, true); }
    });

    const rs = q('#fl-reset');
    if (rs) rs.addEventListener('click', () => {
      chosen = []; lastPicked = null; reset(); repaint(rootEl, true); toastFn('Đã đặt lại');
    });

    rootEl.querySelectorAll('.fl-chosen').forEach((n) => {
      n.addEventListener('click', () => {
        chosen = chosen.filter((x) => x !== n.dataset.del);
        lastPicked = null;
        repaint(rootEl, false);
      });
    });

    const s = q('#fl-send');
    if (s) s.addEventListener('click', () => {
      const cmd = buildCommand();
      if (!cmd) return;
      fillFn(cmd);
      s.classList.remove('fired');
      void s.offsetWidth;
      s.classList.add('fired');
      toastFn('Đã điền vào khung chat, có thể chỉnh sửa thêm');
    });

    const c = q('#fl-clear');
    if (c) c.addEventListener('click', () => { chosen = []; lastPicked = null; repaint(rootEl, false); });

    /* ---- AI: Tổng hợp / Tự tạo ---- */
    const sy = q('#fl-synth');
    if (sy) sy.addEventListener('click', () => {
      if (!PR() || !AI()) { aiErr = 'Chưa cấu hình AI, hãy vào Cài Đặt -> API'; repaint(rootEl, false, true); return; }
      const n = chosenBuiltin().length;
      if (n < 2) {
        aiErr = 'Để tổng hợp, cần chọn ít nhất 2 thẻ (hiện đang chọn ' + n + ' thẻ)';
        repaint(rootEl, false, true);
        return;
      }
      aiErr = '';
      runSynth(rootEl);
    });

    const idea = q('#fl-idea');
    if (idea) {
      const syncBtns = () => {
        const okIdea = ideaText.trim().length >= 1;
        const hasAI = !!(PR() && AI());
        const cr2 = q('#fl-create');
        if (cr2) {
          if (okIdea && hasAI && !aiBusy) cr2.removeAttribute('aria-disabled');
          else cr2.setAttribute('aria-disabled', 'true');
        }
        const sy2 = q('#fl-synth');
        if (sy2) {
          if (chosenBuiltin().length >= 2 && hasAI && !aiBusy) sy2.removeAttribute('aria-disabled');
          else sy2.setAttribute('aria-disabled', 'true');
        }
      };
      idea.addEventListener('input', () => { ideaText = idea.value; syncBtns(); });
      idea.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          ideaText = idea.value;
          runCreate(rootEl);
        }
      });
      syncBtns();
    }
    const cr = q('#fl-create');
    if (cr) cr.addEventListener('click', () => {
      const el = q('#fl-idea');
      if (el) ideaText = el.value;
      if (!PR() || !AI()) { aiErr = 'Chưa cấu hình AI, hãy vào Cài Đặt -> API'; repaint(rootEl, false, true); return; }
      if (!String(ideaText || '').trim()) {
        aiErr = 'Hãy nhập một câu ý tưởng ở ô bên trái trước';
        repaint(rootEl, false, true);
        const back = q('#fl-idea');
        if (back) { try { back.focus(); } catch (e) { /* bỏ qua */ } }
        return;
      }
      aiErr = '';
      runCreate(rootEl);
    });

    rootEl.querySelectorAll('[data-made]').forEach((n) => {
      n.addEventListener('click', (e) => {
        const id = n.getAttribute('data-made');
        if (e.target.closest('[data-drop]')) {
          e.stopPropagation();
          custom = custom.filter((x) => x.id !== id);
          chosen = chosen.filter((x) => x !== id);
          repaint(rootEl, false, true);
          return;
        }
        pick(id);
        repaint(rootEl, false, true);
      });
    });

    bind3d(rootEl);
  }

  /* ------------------------------------------------------------ Hạt bung tỏa */
  function burst(node, color) {
    const doc = node.ownerDocument;
    if (!doc || !doc.createElement) return;
    const r = node.getBoundingClientRect();
    if (!r.width) return;
    const layer = doc.createElement('div');
    layer.className = 'fl-burst';
    layer.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2147483646';
    const N = 14;
    for (let i = 0; i < N; i += 1) {
      const d = doc.createElement('i');
      const ang = (Math.PI * 2 * i) / N + Math.random() * 0.5;
      const dist = 40 + Math.random() * 70;
      d.style.cssText = 'position:absolute;width:4px;height:4px;border-radius:50%;'
        + 'left:' + (r.left + r.width / 2) + 'px;top:' + (r.top + r.height / 2) + 'px;'
        + 'background:' + color + ';box-shadow:0 0 8px ' + color + ';'
        + '--tx:' + (Math.cos(ang) * dist).toFixed(1) + 'px;'
        + '--ty:' + (Math.sin(ang) * dist).toFixed(1) + 'px;'
        + '--dl:' + (i * 12) + 'ms;animation:fl-part .62s cubic-bezier(.2,.7,.3,1) forwards';
      layer.appendChild(d);
    }
    doc.body.appendChild(layer);
    setTimeout(() => { try { layer.remove(); } catch (e) { /* bỏ qua */ } }, 900);
  }

  /* -------------------------------------------------------------- Vẽ lại */
  function repaint(rootEl, animate, keepScroll) {
    if (!rootEl) return;
    const sy = keepScroll ? rootEl.scrollTop : 0;
    const next = html();
    lastHtml = next;
    rootEl.innerHTML = next;
    bind(rootEl);
    if (keepScroll) rootEl.scrollTop = sy;
    if (animate) {
      const h = rootEl.querySelector('.fl-phand');
      if (h) { h.classList.remove('dealing'); void h.offsetWidth; h.classList.add('dealing'); }
    }
    const fx = rootEl.querySelector('#fx-host');
    if (fx) mountFocus(fx);
  }

  /* -------------------------------------------------------------- Điểm vào */
  window.__fiefPolicyUI = {
    mount(opts) {
      lib = opts.lib || window.__fiefPolicy || null;
      if (opts.esc) escFn = opts.esc;
      if (opts.toast) toastFn = opts.toast;
      if (opts.fillComposer) fillFn = opts.fillComposer;
      if (opts.host) focusHost = opts.host;
      if (opts.chatId) focusChatId = opts.chatId;
      if (opts.goSettings) focusGoSettings = opts.goSettings;
      draw();
      return this;
    },
    /** Script chính gọi khi đổi đoạn chat: tiến độ quốc sách tách theo đoạn chat */
    setChat(id) {
      const next = id || '';
      if (next === focusChatId) return;
      focusChatId = next;
    },
    /** Script chính truyền ngữ cảnh lãnh địa, dùng khi tổng hợp/tự tạo */
    setContext(o) { ctx = Object.assign({}, ctx, o || {}); },
    /** Script chính cập nhật giai đoạn/kỳ quyết toán cho Quốc Sách */
    setPeriod(p) {
      focusPeriod = p || '';
      const F = window.__fiefFocusUI;
      if (F && typeof F.setPeriod === 'function') F.setPeriod(focusPeriod);
    },
    render(container) {
      if (!container) return;
      const next = html();
      /* Nội dung không đổi thì không dựng lại: thẻ chính lệnh có biến đổi 3D */
      if (next !== lastHtml || (tab === 'guo' && !container.querySelector('#fx-host'))) {
        lastHtml = next;
        container.innerHTML = next;
        bind(container);
        const ph = container.querySelector('.fl-phand');
        if (ph) ph.classList.add('dealing');
      }
      const fx = container.querySelector('#fx-host');
      if (fx) mountFocus(fx);
    },
    command: buildCommand,
    chosen: () => chosen.slice(),
    setChosen(ids) { chosen = (ids || []).filter((x) => itemOf(x)); },
    custom: () => custom.slice(),
    _test: {
      draw, reroll, pick, reset, relations, buildCommand, html, itemOf, allItems, guoHtml,
      tab: () => tab,
      setTab(t) { tab = t; },
      state: () => ({
        cat, hand, chosen, rerolls, tab,
        discarded: Array.from(discarded), dealKey,
        custom: custom.map((x) => x.name), aiBusy, aiErr, lastResult,
      }),
      setHand(ids) { hand = ids.slice(); },
      setCat(c) { cat = c; },
      setRerolls(n) { rerolls = n; },
      setIdea(v) { ideaText = v; },
      clearDiscarded() { discarded = new Set(); },
      discardAll(ids) { for (const id of ids || []) discarded.add(id); },
      HAND_SIZE, REROLL_MAX,
    },
  };
})();

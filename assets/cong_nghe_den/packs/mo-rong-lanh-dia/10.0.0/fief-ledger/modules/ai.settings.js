/* Bảng cài đặt thông tin xác thực AI. Sửa ở đây. */
/* ==========================================================================
 * Cài đặt · Bảng thông tin xác thực AI
 *
 * Giao diện:
 *   Địa chỉ API / Khóa API / Model khả dụng (Lấy danh sách + chọn) / Model đã chọn
 *   + Kiểm tra kết nối
 *
 * Tất cả các tính năng (Ngoại giao / Chính sách / Quốc sách / Chính thể) dùng chung
 * một khe cấu hình 'diplomacy' trong ai.chan.js, chỉ cần cấu hình một lần.
 * ========================================================================== */
(() => {
  'use strict';

  /** Danh sách module: thêm dòng mới tại đây nếu mở rộng thêm kênh riêng */
  const MODULES = [
    {
      k: 'diplomacy',
      label: 'Kênh AI Dùng Chung',
      desc: 'Dò thám lãnh địa nước ngoài, tạo tình báo đối ngoại, tổng hợp chính sách, quốc sách và chính thể',
      uses: ['Ngoại Giao · Lập hồ sơ', 'Chính Sách · Tổng hợp / Tự tạo', 'Lịch Sử · Soạn chính thể'],
    },
  ];

  let escFn = (s) => String(s == null ? '' : s);
  let toastFn = () => {};
  let cur = 'diplomacy';   // Module đang chỉnh sửa
  let models = [];         // Danh sách model đã tải về
  let busy = '';
  let err = '';

  function ai() { return window.__fiefAI; }

  function conf() { return ai() ? ai().getConf(cur) : { base: '', key: '', model: '' }; }

  /* -------------------------------------------------------------- Kết xuất */
  function html() {
    if (!ai()) return '<div class="fl-empty"><b>◇</b>Chưa tải module kênh AI</div>';
    const c = conf();
    const list = MODULES.length > 1
      ? `<div class="fl-aic-tabs">${MODULES.map((m) => `<span class="fl-aic-tab${cur === m.k ? ' on' : ''}" data-m="${escFn(m.k)}">${escFn(m.label || m.k)}</span>`).join('')}</div>`
      : '';

    const modelOpts = models.length
      ? ['<option value="">— Vui lòng chọn —</option>'].concat(
        models.map((m) => {
          const parts = [m.id];
          if (m.price !== null && m.price !== undefined) parts.push('x' + m.price);
          if (m.busyLabel) parts.push(m.busyLabel);
          const label = parts.join('  ·  ');
          return `<option value="${escFn(m.id)}"${c.model === m.id ? ' selected' : ''}>${escFn(label)}</option>`;
        })
      ).join('')
      : `<option value="">${c.model ? escFn(c.model) + ' (chưa tải danh sách)' : '— Nếu chưa tải danh sách, hãy nhập ở ô "Tên model tùy chỉnh" bên dưới —'}</option>`;

    const manualVal = models.some((m) => m.id === c.model) ? '' : (c.model || '');

    let distHtml = '';
    if (models.length) {
      const cnt = { idle: 0, normal: 0, congested: 0, other: 0 };
      models.forEach((m) => {
        if (m.busy === 'idle') cnt.idle += 1;
        else if (m.busy === 'normal') cnt.normal += 1;
        else if (m.busy === 'congested') cnt.congested += 1;
        else cnt.other += 1;
      });
      const chips = [];
      if (cnt.idle) chips.push(`<i class="fl-aic-tag idle">Rảnh ${cnt.idle}</i>`);
      if (cnt.normal) chips.push(`<i class="fl-aic-tag normal">Vừa ${cnt.normal}</i>`);
      if (cnt.other) chips.push(`<i class="fl-aic-tag other">Chưa rõ ${cnt.other}</i>`);
      if (cnt.congested) chips.push(`<i class="fl-aic-tag bad">Nghẽn ${cnt.congested}</i>`);
      distHtml = `<div class="fl-aic-dist">Tổng ${models.length} model  ${chips.join('')}</div>`;
    }

    const curDef = MODULES.find((m) => m.k === cur) || MODULES[0] || {};
    const usesHtml = (curDef.uses && curDef.uses.length)
      ? '<div class="fl-aic-uses">'
        + '<span class="fl-aic-uses-l">Kênh này dùng cho</span>'
        + curDef.uses.map((u) => '<span class="fl-aic-use">' + escFn(u) + '</span>').join('')
        + '</div>'
      : '';

    return `<div class="fl-aic">
      <div class="fl-aic-head">
        <div class="fl-aic-title">Thông Tin Xác Thực API Độc Lập</div>
        <div class="fl-aic-sub">Cấu hình một lần để dùng cho toàn bộ các tính năng AI bên dưới</div>
      </div>
      ${usesHtml}
      ${list}

      <div class="fl-aic-f">
        <label class="fl-aic-l">Địa Chỉ Giao Diện (API Endpoint)</label>
        <div class="fl-aic-h">Hỗ trợ các API chat completion tương thích chuẩn OpenAI.</div>
        <input class="fl-aic-in" id="fl-aic-base" type="text" spellcheck="false" autocomplete="off"
          placeholder="https://example.com" value="${escFn(c.base)}">
      </div>

      <div class="fl-aic-f">
        <label class="fl-aic-l">Khóa API (API Key)</label>
        <div class="fl-aic-h">Không ghi vào Worldbook, khung chat hay dữ liệu xuất; khi nhập lại script mới sẽ cần điền lại.</div>
        <input class="fl-aic-in" id="fl-aic-key" type="password" spellcheck="false" autocomplete="off"
          placeholder="sk-..." value="${escFn(c.key)}">
      </div>

      <div class="fl-aic-f">
        <label class="fl-aic-l">Model Khả Dụng</label>
        <div class="fl-aic-h">Nhập địa chỉ và khóa API rồi nhấn lấy danh sách, sau đó chọn model.</div>
        <div class="fl-aic-row">
          <div class="fl-aic-selwrap">
            <select class="fl-aic-sel" id="fl-aic-model">${modelOpts}</select>
            <i class="fl-aic-caret">▾</i>
          </div>
        </div>
        <button class="fl-aic-btn ghost" id="fl-aic-pull"${busy ? ' disabled' : ''}>
          <span class="fl-aic-spin${busy === 'pull' ? ' on' : ''}">↻</span> ${busy === 'pull' ? 'Đang tải…' : 'Lấy danh sách'}
        </button>
        ${distHtml}
      </div>

      <div class="fl-aic-f">
        <label class="fl-aic-l">Tên Model Tùy Chỉnh</label>
        <div class="fl-aic-h">Nếu không lấy được danh sách hoặc thiếu model bạn cần, hãy nhập trực tiếp tên model vào đây; giá trị này sẽ được ưu tiên.</div>
        <div class="fl-aic-row">
          <div class="fl-aic-selwrap">
            <input class="fl-aic-in" id="fl-aic-model-manual" type="text" spellcheck="false" autocomplete="off"
              placeholder="Ví dụ: deepseek-chat / gpt-4o-mini" value="${escFn(manualVal)}" style="padding-right:12px">
          </div>
        </div>
      </div>

      <div class="fl-aic-f">
        <label class="fl-aic-l">Model Đang Chọn</label>
        <div class="fl-aic-cur">${c.model ? escFn(c.model) : 'Chưa chọn'}</div>
        ${(() => {
    const hit = models.find((m) => m.id === c.model);
    if (!hit) return '';
    const bits = [];
    if (hit.price !== null && hit.price !== undefined) bits.push('Hệ số x' + hit.price);
    if (hit.busyLabel) bits.push('Hiện tại ' + hit.busyLabel);
    if (hit.busy === 'congested') bits.push('Nên đổi model khác');
    return bits.length ? `<div class="fl-aic-dist">${escFn(bits.join('  ·  '))}</div>` : '';
  })()}
      </div>

      ${(() => {
    const has = !!(c.base && c.key);
    const okStore = ai().storeOk ? ai().storeOk() : true;
    const bits = [];
    bits.push(has ? '<b style="color:#8fbf7f">Đã lưu</b>' : '<b style="color:#c98a6a">Chưa lưu</b>');
    bits.push(okStore ? 'Bộ nhớ trình duyệt khả dụng' : '<b style="color:#c98a6a">Không thể ghi bộ nhớ trình duyệt</b>');
    return bits.length ? '<div class="fl-aic-dist">' + bits.join('  ·  ') + '</div>' : '';
  })()}

      ${err ? `<div class="fl-aic-err">${escFn(err)}</div>` : ''}
      ${busy === 'test' ? '<div class="fl-aic-ok">Đang kiểm tra kết nối…</div>' : ''}

      <div class="fl-aic-foot">
        <button class="fl-aic-btn primary" id="fl-aic-save">Lưu cấu hình</button>
        <button class="fl-aic-btn ghost" id="fl-aic-test"${busy ? ' disabled' : ''}>Kiểm tra kết nối</button>
        <button class="fl-aic-btn ghost" id="fl-aic-apply"${MODULES.length > 1 ? '' : ' style="display:none"'}>Áp dụng cho tất cả</button>
      </div>

      <div class="fl-aic-note">
        <b>Ghi chú</b>
        <div>Địa chỉ có thể nhập <code>https://host</code> hoặc <code>https://host/v1</code>, script sẽ tự nối <code>/v1/chat/completions</code> và <code>/v1/models</code>.</div>
        <div>Khóa API chỉ lưu cục bộ trong <code>localStorage</code> của máy này; đổi thiết bị hoặc cài lại script cần nhập lại.</div>
        <div>Nếu báo "Không thể kết nối · máy chủ chặn CORS", nghĩa là trình duyệt bị chính sách CORS phía API chặn và script không thể vượt qua.</div>
      </div>
    </div>`;
  }

  /* -------------------------------------------------------------- Gắn sự kiện */
  function bind(root) {
    if (!root) return;
    const q = (s) => root.querySelector(s);

    const baseI = q('#fl-aic-base');
    const keyI = q('#fl-aic-key');
    const sel = q('#fl-aic-model');
    const man = q('#fl-aic-model-manual');

    function modelValue() {
      if (man && man.value.trim()) return man.value.trim();
      if (sel && sel.value) return sel.value;
      return conf().model;
    }

    const commit = (silent) => {
      const c = conf();
      const next = {
        base: baseI ? baseI.value : c.base,
        key: keyI ? keyI.value : c.key,
        model: modelValue(),
      };
      const saved = ai().setConf(cur, next);
      const back = ai().getConf(cur);
      const okSave = back.base === saved.base && back.key === saved.key;
      if (!okSave && !silent) {
        err = 'Không thể lưu cấu hình vào bộ nhớ cục bộ. Có thể trình duyệt đang ở chế độ ẩn danh hoặc chặn localStorage.';
        repaint(root);
      } else if (!silent) {
        err = '';
        toastFn('Đã lưu cấu hình API');
        repaint(root);
      }
      return okSave;
    };

    if (baseI) {
      baseI.addEventListener('input', () => commit(true));
      baseI.addEventListener('change', () => commit(true));
      baseI.addEventListener('blur', () => commit(true));
    }
    if (keyI) {
      keyI.addEventListener('input', () => commit(true));
      keyI.addEventListener('change', () => commit(true));
      keyI.addEventListener('blur', () => commit(true));
    }

    const save = q('#fl-aic-save');
    if (save) save.addEventListener('click', () => commit(false));

    root.querySelectorAll('.fl-aic-tab').forEach((n) => {
      n.addEventListener('click', () => {
        cur = n.dataset.m; models = []; err = ''; repaint(root);
      });
    });

    if (sel) sel.addEventListener('change', () => {
      const c = conf();
      if (man && sel.value) man.value = '';
      ai().setConf(cur, { base: c.base, key: c.key, model: sel.value || c.model });
      repaint(root);
    });

    if (man) {
      man.addEventListener('input', () => {
        const c = conf();
        const v = man.value.trim();
        if (v && sel) sel.value = '';
        ai().setConf(cur, { base: c.base, key: c.key, model: v || (sel ? sel.value : '') });
      });
      man.addEventListener('blur', () => repaint(root));
    }

    const pull = q('#fl-aic-pull');
    if (pull) pull.addEventListener('click', async () => {
      const c = conf();
      ai().setConf(cur, {
        base: baseI ? baseI.value : c.base,
        key: keyI ? keyI.value : c.key,
        model: c.model,
      });
      const back = ai().getConf(cur);
      if (!back.base || !back.key) {
        err = 'Địa chỉ hoặc khóa API chưa được lưu, hãy nhấn "Lưu cấu hình" trước.';
        repaint(root);
        return;
      }
      busy = 'pull'; err = ''; repaint(root);
      try {
        const ids = await ai().listModels();
        models = ids;
        err = '';
        toastFn('Đã tải ' + ids.length + ' model');
      } catch (e) {
        models = [];
        err = 'Lấy danh sách thất bại: ' + (e && e.message ? e.message : String(e));
      }
      busy = '';
      repaint(root);
    });

    const test = q('#fl-aic-test');
    if (test) test.addEventListener('click', async () => {
      const c = conf();
      const m = modelValue();
      ai().setConf(cur, {
        base: baseI ? baseI.value : c.base,
        key: keyI ? keyI.value : c.key,
        model: m,
      });
      if (!m) {
        err = 'Chưa nhập tên model, hãy chọn từ danh sách hoặc điền vào ô tùy chỉnh.';
        repaint(root);
        return;
      }
      busy = 'test'; err = ''; repaint(root);
      try {
        const r = await ai().testWith({});
        err = '';
        toastFn('Kết nối ổn định · ' + r.ms + 'ms · Phản hồi "' + r.echo + '"');
      } catch (e) {
        err = 'Kiểm tra thất bại: ' + (e && e.message ? e.message : String(e));
      }
      busy = '';
      repaint(root);
    });

    const apply = q('#fl-aic-apply');
    if (apply) apply.addEventListener('click', () => {
      const c = conf();
      MODULES.forEach((m) => ai().setConf(m.k, c));
      toastFn('Đã áp dụng cho tất cả module');
      repaint(root);
    });
  }

  function repaint(root) {
    if (!root) return;
    const y = root.scrollTop;
    root.innerHTML = html();
    bind(root);
    root.scrollTop = y;
  }

  window.__fiefAISettings = {
    MODULES,
    mount(opts) {
      if (opts && opts.esc) escFn = opts.esc;
      if (opts && opts.toast) toastFn = opts.toast;
      return this;
    },
    render(container) {
      if (!container) return;
      container.innerHTML = html();
      bind(container);
    },
    _test: { html, MODULES },
  };
})();

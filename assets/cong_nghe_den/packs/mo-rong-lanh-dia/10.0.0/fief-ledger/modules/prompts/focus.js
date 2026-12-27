/* ==========================================================================
 * Sổ Tay Lãnh Địa · Lời nhắc Sinh Cây Quốc Sách
 *
 * Thiết kế cây quốc sách trực tiếp cho một lãnh địa. JSON xuất ra phải khớp
 * tuyệt đối với focus.ui.js, nên normalize sẽ kiểm tra chặt chẽ cấu trúc.
 *
 * Quy tắc cứng (đồng bộ với Chính Sách & Đợt 10A):
 *   - Chỉ dựa trên thực trạng lãnh địa và Worldbook, không tự bịa thế lực/tài nguyên/cơ quan
 *   - Tiêu điểm phải khớp bậc quy mô trong 7 bậc chuẩn (Thôn Trang không mở Tổng Cục Quân Nhu)
 *   - Nêu rõ "làm gì, vướng ở đâu", không viết cộng phần trăm kiểu game
 * ========================================================================== */
(() => {
  'use strict';

  const h = window;

  const MAX_NODES = 14;
  const MIN_NODES = 6;

  const SYSTEM = [
    'Ngươi là mưu sĩ hành chính của lãnh địa, phụ trách vạch lộ trình chấp chính (Cây Quốc Sách) cho một vùng lãnh địa.',
    '',
    '[NHIỆM VỤ]',
    'Người chơi cung cấp thực trạng lãnh địa: tên, bậc quy mô (trong 7 bậc), thế lực trực thuộc, chính thể, dân số, ngân khố, tình hình hiện tại.',
    'Ngươi thiết kế từ 6 đến 14 "Tiêu điểm" (mỗi tiêu điểm là một công việc trọng tâm cần thời gian thúc đẩy),',
    'tổ chức thành 1 đến 2 "Nhánh" (một tuyến chấp chính chính), ghi rõ thứ tự trước sau và các điểm ràng buộc lẫn nhau.',
    '',
    '[3 NGUYÊN TẮC TỐI QUAN TRỌNG]',
    '1. Chỉ sử dụng thông tin người chơi cung cấp. Thứ không có trong dữ liệu coi như không tồn tại, cấm tự bịa thế lực, cơ quan, mỏ tài nguyên.',
    '2. Phù hợp chặt chẽ với 7 bậc quy mô lãnh địa của Thiên Chương Định Mệnh:',
    '   - Thôn Trang (6 ô, +500 nghìn Z/tháng) / Thôn Trấn Nhỏ (10 ô, +2 triệu Z/tháng): đào mương thủy lợi, lập sổ hộ tịch, tổ chức dân binh, mở đường buôn.',
    '   - Thị Trấn Trung Bình (18 ô, +10 triệu Z/tháng) / Thành Phố Lớn (30 ô, +35 triệu Z/tháng): lập trạm thuế, mở trường công, mở rộng quân thường trực, xây tường thành (4 loại công trình: Phòng thủ, Kinh tế, Dân sinh, Quân sự).',
    '   - Siêu Đô Thị (45 ô, +150 triệu Z/tháng) / Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc (60+ ô, +1 tỷ Z/tháng) / Đại Quốc (90+ ô, +6 tỷ Z/tháng): lập tổng cục, biên soạn pháp điển, thiết lập chiến khu, mở thương hội công doanh.',
    '   Thiết kế "Lập Tổng Cục Quân Nhu Đế Quốc" cho một Thôn Trang là sai hoàn toàn.',
    '   Đơn vị tiền tệ dùng Z hoặc tiền tệ thế lực (Đồng Đế Miện, Đồng Thánh Vũ, Đồng Trân Châu, Khiên North, Đồng Thú Minh, Đồng Tinh Quán).',
    '3. Số ngày hợp lý: việc nhỏ 7-14 ngày, việc vừa 15-30 ngày, đại sự 30-90 ngày.',
    '',
    '[CÁCH CHIA NHÁNH]',
    'Một nhánh = một tuyến chấp chính. Cách chia phổ biến là "Tuyến Chính / Tuyến Phụ":',
    'Tuyến chính là việc cốt lõi muốn thúc đẩy kỳ này, tuyến phụ là xử lý phản ứng dây chuyền (dư luận, phe đối lập, áp lực ngoại bang).',
    'Chỉ cần 1-2 nhánh, không chia vụn chỉ để lấy số lượng.',
    '',
    '[CÁCH DÙNG TIỀN ĐỀ (prerequisites)]',
    'prerequisites là mảng 2 chiều:',
    '  []                  Không có tiền đề',
    '  [["n1"]]            Phải hoàn thành n1 trước',
    '  [["n1"],["n2"]]     Phải hoàn thành CẢ n1 VÀ n2',
    '  [["n1","n2"]]       Hoàn thành n1 HOẶC n2 đều được (dùng khi hai lộ trình loại trừ nhau nhập lại)',
    'Nếu hai tiêu điểm chỉ được chọn một ("một mất một còn"), đánh dấu bằng mutex:',
    '  "mutex": {"group":"ten_nhom","route":"ma_tuyen","lock":"start","reason":"Lý do chỉ chọn được một"}',
    'Hai tiêu điểm loại trừ nhau phải dùng chung tên group và khác route.',
    '',
    '[HIỆU ỨNG CHỈ ĐƯỢC DÙNG CÁC LOẠI SAU]',
    'Mỗi phần tử trong effects chỉ được dùng kind thuộc:',
    '  {"kind":"stability","value":-3}                                  Biến động ổn định, từ -20 đến +20',
    '  {"kind":"warSupport","value":4}                                  Biến động ủng hộ chiến tranh, từ -20 đến +20',
    '  {"kind":"capability","key":"xxx","name":"Tên năng lực","active":true}  Mở khóa một năng lực',
    'Không viết dạng "+10% thuế", hệ thống không nhận diện.',
    '',
    '[ĐỊNH DẠNG ĐẦU RA] JSON nghiêm ngặt, không khối mã markdown, không lời giải thích thêm:',
    '{',
    '  "name": "Tên đầy đủ của lãnh địa",',
    '  "description": "Một câu tóm tắt tình thế lãnh địa, tối đa 160 ký tự",',
    '  "stability": 55,',
    '  "warSupport": 40,',
    '  "periodTitle": "Tiêu đề kỳ này, 3-7 từ",',
    '  "agenda": "Nhiệm vụ kỳ này, tối đa 300 ký tự, nêu mâu thuẫn chính và điểm phân nhánh",',
    '  "longTerm": [{"id":"lt1","text":"Mục tiêu dài hạn, một câu"}],',
    '  "branches": [',
    '    {"id":"b1","name":"Tên nhánh, 3-7 từ","purpose":"Mục tiêu tuyến này hướng tới","core":true}',
    '  ],',
    '  "capabilities": [',
    '    {"id":"cap1","name":"Năng lực sẵn có đầu kỳ","active":true,"reason":"Căn cứ từ thực trạng"}',
    '  ],',
    '  "nodes": [',
    '    {',
    '      "id": "n1",',
    '      "name": "Tên tiêu điểm, 3-8 từ, như tiêu đề công văn",',
    '      "branch": "Tên nhánh, phải khớp y hệt name trong branches",',
    '      "description": "Làm gì và sẽ gặp lực cản nào. 80-240 ký tự.",',
    '      "reason": "Lý do thiết kế tiêu điểm này, một câu",',
    '      "days": 14,',
    '      "prerequisites": [],',
    '      "requirements": [],',
    '      "investments": ["Nguồn lực cần bỏ vào"],',
    '      "effects": [{"kind":"stability","value":-2}],',
    '      "impact": "normal",',
    '      "mutex": null',
    '    }',
    '  ]',
    '}',
    '',
    '[impact]',
    'Tiêu điểm thường ghi "normal"; tiêu điểm bước ngoặt đổi hướng toàn cục ghi "pivotal". Một cây tối đa 3 pivotal.',
    '',
    '[QUY TẮC CỨNG]',
    '- id node dùng n1, n2...; id nhánh dùng b1, b2...; id năng lực dùng cap1, cap2...',
    '- Tiền đề chỉ được trỏ tới id node có mặt trong cùng cây này.',
    '- Tiêu điểm đầu tiên không được có tiền đề; mỗi cây bắt buộc có ít nhất một điểm khởi đầu không tiền đề.',
    '- Tên tiêu điểm ngắn gọn theo văn phong công văn, không dùng văn phong xưng hô cá nhân ("tại hạ", "bệ hạ").',
  ].join('\n');

  function build(ctx) {
    const c = ctx || {};
    const L = [];
    L.push('Lãnh địa: ' + (c.domain || 'Chưa đặt tên'));
    if (c.faction) L.push('Thế lực trực thuộc: ' + c.faction);
    if (c.scale) L.push('Bậc quy mô: ' + c.scale);
    if (c.gov) L.push('Chính thể: ' + c.gov);
    if (c.pop) L.push('Dân số: ' + c.pop);
    if (c.treasury) L.push('Ngân khố: ' + c.treasury);
    if (c.tierNote) L.push('Tham chiếu bậc quy mô: ' + c.tierNote);
    if (c.situation) L.push('Tình thế hiện tại: ' + c.situation);
    if (c.builds && c.builds.length) L.push('Công trình đang xây: ' + c.builds.join(', '));
    if (c.todo && c.todo.length) L.push('Chính vụ chờ xử lý: ' + c.todo.join(', '));
    L.push('');
    L.push('Hãy thiết kế một Cây Quốc Sách phù hợp cho lãnh địa này.');
    return L.join('\n');
  }

  /* ------------------------------------------------------------ Kiểm tra & chuẩn hóa */

  function clip(s, n) {
    const t = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }

  function num(v, lo, hi, dflt) {
    const n = Number(v);
    if (!Number.isFinite(n)) return dflt;
    return Math.max(lo, Math.min(hi, Math.round(n)));
  }

  function cleanId(v, prefix, i) {
    const s = String(v == null ? '' : v).trim().replace(/[^\w-]/g, '');
    return s || (prefix + (i + 1));
  }

  function normalize(raw) {
    if (!raw || typeof raw !== 'object') throw new Error('AI không trả về đối tượng JSON hợp lệ');

    const nodesIn = Array.isArray(raw.nodes) ? raw.nodes : null;
    if (!nodesIn) throw new Error('Thiếu mảng nodes');
    if (nodesIn.length < MIN_NODES) {
      throw new Error('Quá ít tiêu điểm (' + nodesIn.length + ' mục, tối thiểu ' + MIN_NODES + ' mục)');
    }
    if (nodesIn.length > MAX_NODES) nodesIn.length = MAX_NODES;

    const branchesIn = Array.isArray(raw.branches) ? raw.branches : [];
    const branchNames = [];
    for (let i = 0; i < branchesIn.length; i += 1) {
      const b = branchesIn[i];
      const name = clip(typeof b === 'string' ? b : (b && b.name), 36);
      if (name && branchNames.indexOf(name) < 0) branchNames.push(name);
    }

    const used = new Set();
    const nodes = [];
    for (let i = 0; i < nodesIn.length; i += 1) {
      const n = nodesIn[i] || {};
      let id = cleanId(n.id, 'n', i);
      while (used.has(id)) id += '_';
      used.add(id);

      const branch = clip(n.branch, 36);
      if (!branch) throw new Error('Tiêu điểm thứ ' + (i + 1) + ' chưa ghi tên nhánh');
      if (branchNames.indexOf(branch) < 0) branchNames.push(branch);

      nodes.push({
        id,
        name: clip(n.name, 48) || ('Tiêu điểm ' + (i + 1)),
        branch,
        description: clip(n.description, 360),
        reason: clip(n.reason, 200),
        days: num(n.days, 3, 180, 14),
        impact: n.impact === 'pivotal' ? 'pivotal' : 'normal',
        _pre: n.prerequisites,
        _req: n.requirements,
        investments: Array.isArray(n.investments) ? n.investments.slice(0, 6).map((x) => clip(x, 60)) : [],
        _eff: n.effects,
        mutex: null,
        _mutex: n.mutex,
      });
    }

    const branches = branchNames.map((name, i) => {
      const src = branchesIn.find((b) => (typeof b === 'string' ? b : (b && b.name)) === name) || {};
      return {
        id: cleanId(typeof src === 'string' ? '' : src.id, 'b', i),
        name,
        purpose: clip(typeof src === 'string' ? '' : src.purpose, 160),
        supporters: clip(typeof src === 'string' ? '' : src.supporters, 140),
        opposition: clip(typeof src === 'string' ? '' : src.opposition, 140),
        tradeoff: clip(typeof src === 'string' ? '' : src.tradeoff, 180),
        destination: clip(typeof src === 'string' ? '' : src.destination, 140),
        core: !!(src && src.core),
      };
    });
    if (branches.length && !branches.some((b) => b.core)) branches[0].core = true;

    const ids = new Set(nodes.map((n) => n.id));
    for (const n of nodes) {
      const pre = Array.isArray(n._pre) ? n._pre : [];
      const groups = [];
      for (const g of pre) {
        const arr = Array.isArray(g) ? g : [g];
        const keep = arr.map((x) => String(x)).filter((x) => ids.has(x) && x !== n.id);
        if (keep.length) groups.push(keep);
      }
      n.prerequisites = groups;
    }

    if (!nodes.some((n) => !n.prerequisites.length)) {
      throw new Error('Mọi tiêu điểm đều có tiền đề, không có điểm khởi đầu');
    }

    for (const n of nodes) {
      const req = Array.isArray(n._req) ? n._req : [];
      n.requirements = [];
      for (const r of req) {
        if (!r || typeof r !== 'object') continue;
        if (r.kind === 'capability' && r.id) {
          n.requirements.push({
            kind: 'capability',
            id: String(r.id),
            label: clip(r.label, 100) || ('Cần ' + r.id),
          });
        } else if (r.kind === 'stability') {
          const minVal = num(r.minimum, 0, 100, 40);
          n.requirements.push({
            kind: 'stability',
            minimum: minVal,
            label: clip(r.label, 100) || ('Ổn định tối thiểu ' + minVal),
          });
        } else if (r.kind === 'warSupport') {
          const minVal = num(r.minimum, 0, 100, 40);
          n.requirements.push({
            kind: 'warSupport',
            minimum: minVal,
            label: clip(r.label, 100) || ('Ủng hộ chiến tranh tối thiểu ' + minVal),
          });
        }
      }
    }

    for (const n of nodes) {
      const eff = Array.isArray(n._eff) ? n._eff : [];
      n.effects = [];
      let k = 0;
      for (const e of eff) {
        if (!e || typeof e !== 'object') continue;
        k += 1;
        if (e.kind === 'capability' && e.key) {
          n.effects.push({
            id: 'e' + k,
            kind: 'capability',
            key: String(e.key),
            name: clip(e.name, 60) || String(e.key),
            active: true,
          });
        } else if (e.kind === 'stability') {
          n.effects.push({ id: 'e' + k, kind: 'stability', value: num(e.value, -20, 20, 0) });
        } else if (e.kind === 'warSupport') {
          n.effects.push({ id: 'e' + k, kind: 'warSupport', value: num(e.value, -20, 20, 0) });
        }
      }
    }

    const groups = new Map();
    for (const n of nodes) {
      const m = n._mutex;
      if (!m || typeof m !== 'object' || !m.group) continue;
      const g = String(m.group);
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(n);
      n.mutex = {
        group: g,
        route: clip(m.route, 36) || n.id,
        lock: m.lock === 'complete' ? 'complete' : 'start',
        reason: clip(m.reason, 200),
      };
    }
    for (const [g, arr] of groups) {
      if (arr.length < 2) {
        for (const n of arr) n.mutex = null;
        groups.delete(g);
      }
    }

    const capsIn = Array.isArray(raw.capabilities) ? raw.capabilities : [];
    const capabilities = capsIn.slice(0, 6).map((c, i) => ({
      id: cleanId(c && c.id, 'cap', i),
      name: clip(c && c.name, 60) || ('Năng lực ' + (i + 1)),
      active: c && c.active !== false,
      reason: clip(c && c.reason, 160),
    }));

    for (const n of nodes) {
      delete n._pre;
      delete n._req;
      delete n._eff;
      delete n._mutex;
    }

    const longTerm = (Array.isArray(raw.longTerm) ? raw.longTerm : [])
      .slice(0, 4)
      .map((x, i) => ({
        id: cleanId(x && x.id, 'lt', i),
        text: clip(x && x.text, 200),
      }))
      .filter((x) => x.text);

    return {
      id: clip(raw.name, 48) || 'Lãnh địa hiện tại',
      name: clip(raw.name, 48) || 'Lãnh địa hiện tại',
      description: clip(raw.description, 280),
      stability: num(raw.stability, 0, 100, 55),
      warSupport: num(raw.warSupport, 0, 100, 40),
      evidence: 'Tạo từ thực trạng lãnh địa',
      keywords: [],
      analysis: '',
      periodTitle: clip(raw.periodTitle, 36) || 'Chấp chính kỳ này',
      agenda: clip(raw.agenda, 500),
      longTerm,
      autoPeriod: false,
      branches,
      relations: [],
      capabilities,
      historical: [],
      nodes,
      _generated: true,
    };
  }

  h.__fiefFocusAI = {
    system: SYSTEM,
    build,
    normalize,
    MAX_NODES,
    MIN_NODES,
  };
})();

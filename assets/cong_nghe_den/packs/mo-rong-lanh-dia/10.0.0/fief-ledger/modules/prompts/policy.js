/* ==========================================================================
 * Sổ Tay Lãnh Địa · Lời nhắc Chính Sách (Tổng hợp / Tự soạn)
 *
 * Hai chức năng:
 *   Tổng hợp  Từ các chính sách đã chọn -> suy diễn thành một chính sách hợp nhất cao hơn
 *   Tự soạn   Một ý tưởng ngắn + thực trạng lãnh địa -> soạn thành chính lệnh chính thức
 *
 * Quy tắc cứng (đồng bộ với trang Ngoại Giao):
 *   - Chỉ nêu "làm gì, cái giá phải trả là gì", không ghi các con số cộng thưởng dạng game
 *   - Nhóm phải nằm đúng trong 6 nhóm hiện có, không tự bịa nhóm mới
 *   - Nếu có xung đột với chính sách sẵn có phải chỉ rõ, không lờ đi
 *   - Văn phong công văn hành chính thực tế, gãy gọn
 * ========================================================================== */
(() => {
  'use strict';

  const h = window;

  const CAT_KEYS = ['Dân Sinh', 'Kinh Tế', 'Quân Sự', 'Pháp Độ', 'Ngoại Giao', 'Nhân Sự'];

  const SYSTEM_SYNTH = [
    'Ngươi là mưu sĩ hành chính của lãnh địa, phụ trách hợp nhất nhiều chính lệnh rời rạc thành một cương lĩnh thi hành thống nhất.',
    '',
    '[NHIỆM VỤ]',
    'Người chơi đưa ra danh sách các chính sách đã chọn. Ngươi đánh giá xem chúng có thể tổng hợp thành một chính sách cấp cao hơn hay không.',
    'Tổng hợp không phải là ghép tên cơ học, mà là tìm ra mục tiêu chấp chính chung và diễn đạt rõ ràng trong một chính lệnh mới.',
    '',
    '[KHI NÀO TỔNG HỢP ĐƯỢC]',
    'Hợp nhất được: các chính sách cùng hướng tới một mục đích, chỉ khác phương tiện.',
    '  Ví dụ: Tu sửa thủy lợi + Nạo vét kênh mương + Lập kho nghĩa thương -> có thể tổng hợp thành "Trị Thủy Phòng Hoang".',
    'Không hợp nhất được: mỗi chính sách đi một hướng khác nhau, gượng ép sẽ chỉ ra câu chữ sáo rỗng.',
    '  Trường hợp này phải thẳng thắn trả về ok: false và giải thích rõ các điều khoản nào đang kéo lùi nhau.',
    '',
    '[ĐỊNH DẠNG ĐẦU RA] JSON nghiêm ngặt, không khối mã markdown, không lời giải thích thêm:',
    '{',
    '  "ok": true hoặc false,',
    '  "name": "Tên chính sách, ngắn gọn 3-8 từ",',
    '  "cat": "Nhóm, chỉ được chọn 1 trong: Dân Sinh / Kinh Tế / Quân Sự / Pháp Độ / Ngoại Giao / Nhân Sự",',
    '  "desc": "1 đến 2 câu. Câu đầu nêu việc cần làm, câu sau nêu cái giá hoặc rủi ro. Tối đa 140 ký tự.",',
    '  "why": "Giải thích vì sao các chính sách này hợp nhất được (hoặc vì sao không hợp nhất được nếu ok là false).",',
    '  "cost": "Cái giá thi hành, một câu cụ thể (ngân khố, nhân lực, thời gian, đắc tội phe phái nào).",',
    '  "risk": "Rủi ro thất bại, một câu. Không có thì để chuỗi rỗng."',
    '}',
    '',
    '[QUY TẮC CỨNG]',
    '- Chỉ viết "làm gì, trả giá gì", tuyệt đối không viết "+10% thuế" hay các con số cộng dồn kiểu bảng chỉ số.',
    '- Tên chính sách phải giống tiêu đề công văn thực tế, tránh sáo ngữ hoa mỹ.',
    '- Nhóm bắt buộc nằm trong 6 nhóm đã cho, không tạo nhóm mới.',
    '- Nếu trong các chính sách người chơi chọn có yếu tố kiềm chế hoặc mâu thuẫn lẫn nhau, bắt buộc phải chỉ ra trong risk hoặc why.',
    '- Khi ok là false, có thể để chuỗi rỗng ở name, cat, desc.',
  ].join('\n');

  const SYSTEM_CREATE = [
    'Ngươi là mưu sĩ hành chính của lãnh địa, phụ trách chuyển một ý tưởng thô của người chơi thành một chính lệnh chính thức khả thi.',
    '',
    '[NHIỆM VỤ]',
    'Người chơi đưa một câu ý tưởng (có thể rất ngắn gọn, như "Muốn mở mang buôn bán" hay "Khuyến khích dân tăng gia sản xuất"),',
    'ngươi soạn thành một chính sách hoàn chỉnh: có tên gọi, thuộc đúng nhóm, nói rõ cách làm và cái giá phải trả.',
    '',
    '[ĐỊNH DẠNG ĐẦU RA] JSON nghiêm ngặt, không khối mã markdown, không lời giải thích thêm:',
    '{',
    '  "name": "Tên chính sách, ngắn gọn 3-8 từ",',
    '  "cat": "Nhóm, chỉ được chọn 1 trong: Dân Sinh / Kinh Tế / Quân Sự / Pháp Độ / Nhân Sự / Ngoại Giao",',
    '  "desc": "1 đến 2 câu. Câu đầu nêu việc cần làm, câu sau nêu cái giá hoặc rủi ro. Tối đa 140 ký tự.",',
    '  "cost": "Cái giá thi hành, một câu cụ thể.",',
    '  "risk": "Rủi ro thất bại, một câu. Không có thì để chuỗi rỗng."',
    '}',
    '',
    '[QUY TẮC CỨNG]',
    '- Chỉ viết "làm gì, trả giá gì", tuyệt đối không viết chỉ số cộng thêm.',
    '- Tên chính sách giống tiêu đề công văn thực tế, không sáo ngữ cổ phong.',
    '- Nhóm chỉ chọn trong 6 nhóm đã cho.',
    '- Phải bám sát thực trạng lãnh địa của người chơi (quy mô trong 7 bậc Thôn Trang..Đại Quốc, thế lực trực thuộc, dân số, ngân khố), không viết chung chung.',
    '- Nếu ý tưởng vượt quá sức chịu đựng của quy mô lãnh địa (ví dụ: Thôn Trang đòi lập Học viện Đế quốc), phải nói thẳng trong risk.',
  ].join('\n');

  function buildSynth(o) {
    const data = o || {};
    const picked = (data.picked || [])
      .map((p) => '- ' + p.name + ' (' + p.cat + '): ' + p.desc)
      .join('\n');
    const L = [];
    L.push('Lãnh địa: ' + (data.domain || 'Chưa đặt tên'));
    if (data.faction) L.push('Thế lực trực thuộc: ' + data.faction);
    if (data.scale) L.push('Bậc quy mô: ' + data.scale);
    L.push('');
    L.push('Các chính sách người chơi đã chọn:');
    L.push(picked || '(Chưa chọn mục nào)');
    L.push('');
    L.push('Hãy đánh giá xem các chính sách trên có thể tổng hợp thành một chính sách mới hay không.');
    return L.join('\n');
  }

  function buildCreate(o) {
    const data = o || {};
    const L = [];
    L.push('Lãnh địa: ' + (data.domain || 'Chưa đặt tên'));
    if (data.faction) L.push('Thế lực trực thuộc: ' + data.faction);
    if (data.scale) L.push('Bậc quy mô: ' + data.scale);
    if (data.pop) L.push('Dân số: ' + data.pop);
    if (data.treasury) L.push('Ngân khố: ' + data.treasury);
    if (data.existing && data.existing.length) {
      L.push('Chính lệnh đã ban hành: ' + data.existing.join(', '));
    }
    L.push('');
    L.push('Ý tưởng của người chơi: ' + (data.idea || ''));
    L.push('');
    L.push('Hãy soạn thành một chính lệnh chính thức.');
    return L.join('\n');
  }

  function parse(text) {
    let s = String(text || '').trim();
    const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fence) s = fence[1].trim();
    const i = s.indexOf('{');
    const j = s.lastIndexOf('}');
    if (i >= 0 && j > i) s = s.slice(i, j + 1);
    return JSON.parse(s);
  }

  function fold(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function cleanCat(v) {
    const s = String(v || '').trim();
    const fs = fold(s);
    for (const k of CAT_KEYS) {
      if (s.indexOf(k) >= 0 || fs.indexOf(fold(k)) >= 0) return k;
    }
    return 'Dân Sinh';
  }

  function clip(s, n) {
    const t = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }

  function cleanName(v) {
    let s = String(v || '')
      .replace(/["'“”‘’\[\]()]/g, '')
      .replace(/[.,;:]/g, '')
      .trim();
    s = s.replace(/^(?:Chính sách|Chính lệnh|Pháp lệnh|Biện pháp)\s*[:-]?\s*/i, '');
    if (s.length > 48) s = s.slice(0, 48).trim();
    return s;
  }

  function normalizeSynth(obj) {
    const o = obj || {};
    const ok = o.ok !== false && o.ok !== 'false' && !!cleanName(o.name);
    if (!ok) {
      return {
        ok: false,
        why: clip(o.why || 'Các chính sách này không cùng hướng mục tiêu, chưa thể gộp chung', 240),
      };
    }
    return {
      ok: true,
      name: cleanName(o.name),
      cat: cleanCat(o.cat),
      desc: clip(o.desc, 180),
      why: clip(o.why, 240),
      cost: clip(o.cost, 140),
      risk: clip(o.risk, 140),
    };
  }

  function normalizeCreate(obj) {
    const o = obj || {};
    if (!cleanName(o.name)) throw new Error('AI chưa trả về tên chính sách hợp lệ');
    return {
      name: cleanName(o.name),
      cat: cleanCat(o.cat),
      desc: clip(o.desc, 180),
      cost: clip(o.cost, 140),
      risk: clip(o.risk, 140),
    };
  }

  h.__fiefPolicyAI = {
    CAT_KEYS,
    systemSynth: SYSTEM_SYNTH,
    systemCreate: SYSTEM_CREATE,
    buildSynth,
    buildCreate,
    parse,
    normalizeSynth,
    normalizeCreate,
  };
})();

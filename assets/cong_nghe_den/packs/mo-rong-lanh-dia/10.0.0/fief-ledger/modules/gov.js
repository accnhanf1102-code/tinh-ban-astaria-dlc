/* ==========================================================================
 * Ho So Lanh Dia · Chinh The (Trang Lich Su)
 *
 * Nam mau chinh the tham khao + tuy chinh bang AI.
 *
 * Nguyen tac thiet ke:
 *   - Chinh the khong phai buff chi so, ma la co cau "ai quyet dinh, quyet the nao, vuong o dau"
 *   - Moi mau neu ro: quyen luc den tu dau, bi gioi han boi ai, van hanh nho gi, suy sup khi nao
 *   - Khong viet chi so cong them
 *   - Nam mau co ban bao phu cac mo hinh pho bien; AI dung cho cac the che dac thu
 * ========================================================================== */
(() => {
  'use strict';

  const h = window;

  /**
   * Nam mau chinh the tham khao.
   * axis la mau thuan cot loi trong mot cau ngan.
   */
  const PRESETS = [
    {
      key: 'feudal',
      name: 'Lãnh Chúa Phân Phong',
      tag: 'Thế tập · Phân cấp chia đất',
      axis: 'Đất của ai, người đó định đoạt',
      desc: 'Mảnh đất này do bề trên phong xuống, bạn là lãnh chúa tại đây. '
        + 'Bạn chia tiếp điền trang, bến đò, cối xay cho vài gia tộc dưới quyền; họ thay bạn thu tô và góp quân. '
        + 'Bề trên không với tới chỗ bạn, bạn cũng khó can thiệp tới tầng thấp nhất.',
      who: 'Gia tộc lãnh chúa được phong và vài hộ phụ dung nhận chia điền trang',
      how: 'Cha truyền con nối. Nếu tuyệt tự, bề trên cử người hoặc chi nhánh họ hàng tiếp quản',
      limit: 'Không thể tùy tiện thu hồi điền trang đã phân phong — đó là lời hứa ban đầu, thu lại sẽ sinh biến',
      need: 'Phải có đủ đất để chia và ranh giới rạch ròi; phụ dung phải đáng tin cậy',
      fail: 'Qua vài đời, phụ dung còn cứng đầu hơn lãnh chúa; lãnh chúa không trưng thu nổi tô thuế lẫn binh lính',
      fit: ['Thôn Trang', 'Thôn Trấn Nhỏ', 'Thị Trấn Trung Bình', 'Thành Phố Lớn'],
    },
    {
      key: 'central',
      name: 'Lưu Quan Trực Quản',
      tag: 'Ủy phái · Dọc từ trên xuống',
      axis: 'Không có thổ hoàng đế, chỉ có quan lại luân chuyển',
      desc: 'Vùng đất này không phong cho ai, bề trên trực tiếp cử quan lại tới cai quản, ba năm năm lại đổi người. '
        + 'Thuế má, hình ngục, sai dịch đều do quan nha nắm giữ, hào tộc bản địa khó nhúng tay.',
      who: 'Viên quan chủ sự do bề trên phái xuống cùng vài nha lại đi theo',
      how: 'Bề trên bổ nhiệm trực tiếp và điều chuyển định kỳ, người bản địa không được thế tập chức vị này',
      limit: 'Quan mới không rành địa phương, làm việc phải nhờ người bản địa dẫn đường; càng xa trung ương, mệnh lệnh càng sai lệch',
      need: 'Phải có vài người biết chữ, thạo sổ sách để ghi chép, và đủ ngân khố để nuôi bộ máy đó',
      fail: 'Việc gì cũng phải dâng sớ xin ý kiến, đợi hồi âm về tới nơi thì cơ hội đã lỡ',
      fit: ['Thị Trấn Trung Bình', 'Thành Phố Lớn', 'Siêu Đô Thị'],
    },
    {
      key: 'republic',
      name: 'Thị Tập Cộng Nghị',
      tag: 'Đề cử · Chia sổ đồng quản',
      axis: 'Ai bỏ tiền ra, người đó có tiếng nói',
      desc: 'Tiền bạc của nơi này không do một người bỏ ra. Công hội, thương hộ và các gia đình có gốc rễ tụ lại '
        + 'cùng bàn bạc, việc lớn phải thông qua nghị sự mới tính. Người điều hành do họ cử ra, làm không ổn thì thay.',
      who: 'Chủ sự công hội, đại thương nhân và những gia tộc có thế lực lâu đời tại địa phương',
      how: 'Đề cử trong phiên nghị sự, nhiệm kỳ có thời hạn; sổ sách thu chi phải công khai trước mọi người',
      limit: 'Người được cử phải nể mặt các nhà, đụng vào lợi ích của ai cũng nảy sinh tranh cãi',
      need: 'Phải có một nhóm hộ gia đình tự túc được tài chính và sẵn sàng góp người; việc công phải có người đứng ra lo liệu',
      fail: 'Hai phe tranh nhau không ai nhượng bộ, bàn nát nước vẫn chẳng ai chốt; lúc gặp biến cố lại đùn đẩy trách nhiệm',
      fit: ['Thị Trấn Trung Bình', 'Thành Phố Lớn', 'Siêu Đô Thị'],
    },
    {
      key: 'theocracy',
      name: 'Giáo Quyền Trị Sở',
      tag: 'Thần dụ · Giáo quy là luật',
      axis: 'Giới tăng lữ định đoạt, quy củ do thần ban',
      desc: 'Người chủ sự nơi này là thần chức. Mở chợ, xét xử hay chia hoa lợi '
        + 'đều chiếu theo giáo quy, kẻ trái lệnh bị phạt theo giáo luật. Dân chúng phục tùng vì đức tin, không chỉ vì sợ hãi.',
      who: 'Vị thần chức chủ sự bản địa cùng các chấp sự dưới quyền',
      how: 'Bổ nhiệm hoặc đề bạt trong nội bộ giáo hội; việc trọng đại lấy thần dụ hoặc giáo quy làm căn cứ',
      limit: 'Ai nắm quyền giải thích giáo quy thì nắm thực quyền; không thể công khai làm trái giáo luật',
      need: 'Phải có một thánh sở đứng vững và những tín đồ thực sự tin theo; chấp sự phải đủ uy tín phục chúng',
      fail: 'Khi giáo quy lệch khỏi đời sống thực tế của dân chúng, chỉ có thể gồng ép hoặc chia rẽ thành hai phe',
      fit: ['Thôn Trang', 'Thôn Trấn Nhỏ', 'Thị Trấn Trung Bình', 'Thành Phố Lớn', 'Siêu Đô Thị'],
    },
    {
      key: 'autonomy',
      name: 'Thành Xã Tự Lý',
      tag: 'Kết minh · Tự lo phần mình',
      axis: 'Không ai áp đặt được ai, chỉ có thể ngồi xuống thương lượng',
      desc: 'Mảnh đất này không thuộc về riêng ai. Các phường xóm tự lo việc của mình, '
        + 'chỉ gom lại khi cần thu tiền công quỹ, phòng thủ biên ải hoặc thông thương. Ai cũng có quyền rút khỏi liên kết.',
      who: 'Các nhân vật đầu mặt ở từng khu: trưởng phường, thủ lĩnh đường phố, trưởng tộc bản địa',
      how: 'Việc ai nấy lo, gắn kết nhờ vài giao ước năm xưa; không có cấp trên thực sự',
      limit: 'Bị trói buộc bởi các giao ước cũ, muốn sửa một điều cũng phải đợi đủ các bên gật đầu',
      need: 'Phải có lý do qua lại thường xuyên (buôn bán hoặc mối họa chung), nếu không chẳng ai thèm họp',
      fail: 'Hễ có biến từ bên ngoài ập tới, mỗi khu lập tức tính sổ riêng, cái khung liên kết tan rã ngay tại chỗ',
      fit: ['Thị Trấn Trung Bình', 'Thành Phố Lớn', 'Siêu Đô Thị'],
    },
  ];

  /* ------------------------------------------------------------ Prompt AI */

  const SYSTEM = [
    'Bạn là nhà nghiên cứu về quản trị lãnh địa. Người chơi đang nắm giữ một vùng đất cụ thể, bạn cần thiết kế một cơ cấu cai trị phù hợp cho vùng đất đó.',
    '',
    '[Điểm xuất phát: Đây là một lãnh địa, không phải một quốc gia]',
    'Trong tay người chơi là một thôn trang, một tòa thành hoặc một khu quản hạt hành tỉnh, tối đa là một siêu đô thị.',
    'Họ không phải hoàng đế, không có đại quân hàng chục vạn người và không thể với tay cai quản ngoài ngàn dặm.',
    'Điều bạn cần trả lời là: trong phạm vi một ngôi làng hay một tòa thành, vài chục đến vài vạn con người được tổ chức như thế nào.',
    '',
    'Do đó:',
    '· Không viết về quốc thể, chủ quyền dân tộc hay hiến pháp quốc gia',
    '· Không dùng các cụm từ tầm cỡ quốc gia như "triển khai toàn quốc", "dốc toàn lực đất nước"',
    '· Không mặc định sẵn bộ máy quan liêu trung ương, quân thường trực, quốc khố hay bộ luật thành văn hoàn chỉnh',
    '· Hãy nghĩ xem mảnh đất này thực sự có gì: vài gia tộc, một ngôi giáo đường, một khu chợ, vài con phố và ai là người thu tiền',
    '',
    '[Chính thể là gì]',
    'Không phải chỉ số cộng thêm, mà là bộ quy tắc "việc hằng ngày do ai chốt, và vướng mắc ở chỗ nào".',
    'Ai quyết định năm nay có đào kênh tưới tiêu không, ai định mức thu thuế chợ, phán quyết của ai không thể kháng cáo — đó mới là chính thể.',
    '',
    '[Nội dung cần tạo]',
    'Làm rõ 6 điểm:',
    '  who    Trên mảnh đất này, ai thực sự có tiếng nói quyết định (con người hoặc nhóm nhỏ cụ thể, không ghi chung chung là "nhân dân")',
    '  how    Vị trí đó lấy người bằng cách nào (cha truyền con nối / cấp trên phái xuống / đồng nghiệp đề cử / ai nắm đấm to / bỏ phiếu)',
    '  limit  Họ muốn làm nhưng không làm nổi vì bị ai hoặc điều gì cản lại',
    '  need   Để duy trì bộ quy tắc này, hằng ngày phải tốn gì và nhờ ai chạy việc',
    '  fail   Biến cố hoặc rối loạn dễ xảy ra nhất trên mảnh đất này là gì',
    '  desc   Hai đến ba câu ngắn gọn miêu tả cách vận hành hằng ngày, đủ cụ thể để hình dung ra khung cảnh',
    '',
    '[Về các khái niệm "chủ nghĩa"]',
    'Người chơi có thể nêu những từ khóa vĩ mô: Gestalt, Tổ Ong (Hive), Cộng Sản, Dân Chủ, Thiết Huyết, Tập Thể Chủ Nghĩa...',
    'Đó là khái niệm tầm quốc gia hoặc văn minh; áp thẳng vào một lãnh địa nhỏ sẽ thành sáo rỗng.',
    'Cách xử lý của bạn là dịch chúng thành cơ chế thực tế vận hành được trên mảnh đất này, không sao chép nguyên tên gọi hàn lâm:',
    '',
    '  "Cộng sản"       -> Không viết công hữu hóa; hãy viết: hoa lợi, nông cụ, nguồn nước gom chung, chia theo đầu người; ai chia và chia không đều thì xử lý ra sao.',
    '  "Gestalt/Tổ Ong" -> Không viết ý thức tập thể; hãy viết: mọi người nghe theo hiệu lệnh từ một trung tâm duy nhất, cá nhân không có quyền từ chối. Ở làng là "một lời định đoạt + ai cũng phải nghe", ở thành thị là "công hội và nha môn sáp nhập, một đầu mối điều phối toàn bộ nhân lực".',
    '  "Thiết huyết"    -> Không viết độc tài chuyên chế; hãy viết: luật lệ hà khắc, hình phạt nặng, mật báo tràn lan, ai nấy dè chừng.',
    '  "Dân chủ"        -> Không viết phổ thông đầu phiếu; hãy viết: người trưởng thành tụ họp ở quảng trường giơ tay biểu quyết, việc lớn phải mở đại hội; ai đủ tư cách giơ tay, cãi vã thì xử sao.',
    '',
    'Sau khi chuyển ngữ, tên chính thể phải dùng cách gọi mộc mạc của địa phương, tránh thuật ngữ chính trị học.',
    'Hãy viết "Trưởng Lão Nghị Sự" thay vì "Chế độ quyết sách tập thể", viết "Một Nhà Độc Đoán" thay vì "Chế độ uy quyền".',
    '',
    '[Định dạng đầu ra] Chỉ trả về JSON hợp lệ, không bọc markdown code block, không kèm lời giải thích:',
    '{',
    '  "name": "Tên chính thể ngắn gọn 3-6 chữ theo cách gọi địa phương, vd: Trưởng Lão Nghị Sự, Thị Tập Đồng Quản",',
    '  "tag": "Hai cụm từ ngắn tóm tắt, dạng: Đề cử · Trưởng lão chốt",',
    '  "axis": "Một câu ngắn nêu mâu thuẫn cốt lõi",',
    '  "desc": "2-3 câu ngắn miêu tả cách vận hành hằng ngày (tối đa khoảng 240 ký tự)",',
    '  "who": "Ai thực sự có quyền quyết định",',
    '  "how": "Cách chọn hoặc kế thừa người nắm quyền",',
    '  "limit": "Giới hạn quyền lực, bị ai cản trở",',
    '  "need": "Chi phí và nhân lực duy trì hằng ngày",',
    '  "fail": "Rối loạn dễ xảy ra nhất"',
    '}',
    '',
    '[Quy tắc cứng]',
    '· Tuyệt đối không viết chỉ số cộng thêm (không viết "Thuế +10%")',
    '· Không viết văn biền ngẫu sáo rỗng, giữ giọng văn ghi chép thực tế của nhà nghiên cứu',
    '· Mọi chi tiết phải khớp quy mô và những gì lãnh địa đang có',
    '· Khi yêu cầu của người chơi mâu thuẫn với điều kiện thực tế (vd: hơn chục hộ dân đòi lập cộng hòa quả đầu), hãy điều chỉnh cho hợp lý và chỉ rõ sự căng thẳng đó trong mục fail',
    '· Mục limit và fail phải cụ thể, chỉ rõ "vướng ở đâu"',
    '· Nếu người chơi dùng từ khóa vĩ mô, hãy chuyển hóa thành việc địa phương theo mục [Về các khái niệm "chủ nghĩa"] trước khi điền vào 6 mục trên',
  ].join('\n');

  function buildUser(o) {
    const L = [];
    L.push('[Mảnh đất này]');
    L.push('Tên: ' + (o.domain || 'Chưa đặt tên'));
    if (o.scale) L.push('Quy mô: ' + o.scale);
    if (o.pop) L.push('Dân số: ' + o.pop);
    if (o.treasury) L.push('Ngân khố: ' + o.treasury);
    if (o.buildings) L.push('Công trình hiện có: ' + o.buildings + ' hạng mục');

    if (o.buildingNames && o.buildingNames.length) {
      L.push('Danh sách công trình: ' + o.buildingNames.slice(0, 12).join(', ')
        + (o.buildingNames.length > 12 ? ' và ' + o.buildingNames.length + ' hạng mục khác' : ''));
    }

    if (o.faction) L.push('Trực thuộc: ' + o.faction + ' (đây là thế lực cấp trên, không phải cơ cấu cai trị tại chỗ)');
    if (o.neighbours && o.neighbours.length) {
      L.push('Lân bang: ' + o.neighbours.join(', '));
    }

    L.push('');
    if (o.idea && o.idea.trim()) {
      L.push('Yêu cầu của người chơi: ' + o.idea.trim());
      L.push('');
      L.push('Lưu ý: Nếu câu này có các từ khóa vĩ mô như "cộng sản", "gestalt", "tổ ong", "thiết huyết", "dân chủ", '
        + 'đừng giữ nguyên thuật ngữ học thuật mà hãy dịch sang cơ chế thực tế tại địa phương theo hướng dẫn hệ thống.');
    } else {
      L.push('Người chơi chưa nêu yêu cầu cụ thể, hãy căn cứ vào điều kiện thực tế của mảnh đất để đề xuất một cơ cấu cai trị phù hợp nhất.');
    }
    L.push('');
    L.push('Hãy thiết kế một cơ cấu cai trị cho mảnh đất này.');
    return L.join('\n');
  }

  /* ------------------------------------------------------------ Phan tich JSON */

  function parse(text) {
    let s = String(text || '').trim();
    const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fence) s = fence[1].trim();
    const i = s.indexOf('{');
    const j = s.lastIndexOf('}');
    if (i >= 0 && j > i) s = s.slice(i, j + 1);
    return JSON.parse(s);
  }

  function clip(v, n) {
    const t = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }

  /**
   * Tu khoa tam co quoc gia / van minh.
   * Neu xuat hien trong ten chinh the nghia la mo hinh chua thu nho ve tam co dia phuong.
   */
  const BIG_WORDS = [
    'gestalt', 'tổ ong', 'hive', 'tập sản', 'cộng sản', 'xã hội chủ nghĩa', 'tư bản chủ nghĩa',
    'đế quốc chủ nghĩa', 'quân phiệt', 'liên bang', 'cộng hòa', 'chuyên chế', 'độc tài',
    'uy quyền', 'toàn trị', 'dân chủ chế', 'quả đầu chế', 'quân chủ lập hiến', 'nghị viện',
    'tổng thống chế', 'xô viết', 'công xã', 'không tưởng', 'vô chính phủ',
  ];

  /** Kiem tra ten chinh the co dinh tu khoa tam co quoc gia khong */
  function bigWordIn(name) {
    const s = String(name || '').toLowerCase();
    for (const w of BIG_WORDS) if (s.indexOf(w) >= 0) return w;
    return '';
  }

  const RE_STRIP_QUOTES = new RegExp('["\'' + String.fromCharCode(0x300a, 0x300b, 0x300c, 0x300d) + ']', 'g');

  function normalize(obj) {
    const o = obj || {};
    const name = clip(o.name, 48).replace(RE_STRIP_QUOTES, '');
    if (!name) throw new Error('Mô hình không trả về tên chính thể');

    const bad = bigWordIn(name);
    if (bad) {
      throw new Error('Tên chính thể chứa từ khóa "' + bad + '" thuộc tầm cỡ quốc gia hoặc văn minh, '
        + 'không phù hợp với cơ cấu cai trị một lãnh địa. Hãy diễn đạt lại theo quy mô địa phương rồi thử lại.');
    }

    return {
      key: 'custom',
      name: name,
      tag: clip(o.tag, 60),
      axis: clip(o.axis, 80),
      desc: clip(o.desc, 260),
      who: clip(o.who, 140),
      how: clip(o.how, 140),
      limit: clip(o.limit, 140),
      need: clip(o.need, 140),
      fail: clip(o.fail, 140),
      custom: true,
    };
  }

  h.__fiefGov = {
    PRESETS,
    SYSTEM,
    buildUser,
    parse,
    normalize,
    BIG_WORDS,
    bigWordIn,
    /** Lay mot mau chinh the theo key */
    get(key) {
      for (let i = 0; i < PRESETS.length; i += 1) if (PRESETS[i].key === key) return PRESETS[i];
      return null;
    },
  };
})();

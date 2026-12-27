/* ==========================================================================
 * Lời nhắc Ngoại Giao · Chuyển mục Worldbook thành hồ sơ lãnh địa
 *
 * Chỉ phụ trách "hỏi như thế nào" và "cấu trúc kết quả ra sao", không xử lý giao diện.
 *
 * Hợp đồng API (window.__fiefPrompts.diplomacy):
 *   system      Lời nhắc hệ thống, định danh và quy tắc
 *   fields      Danh sách khóa schema ASCII chuẩn
 *   fieldNotes  Hướng dẫn điền cho từng trường
 *   build(vars) Ghép thông điệp người dùng từ dữ liệu đầu vào
 *   example     Mẫu kết quả đầy đủ (few-shot)
 *   parse(text) Trích xuất JSON từ phản hồi AI
 *   normalize(obj) Chuẩn hóa về schema ASCII thống nhất
 * ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------ Trường dữ liệu */

  const fields = [
    'fief',
    'scaleTier',
    'faction',
    'govMode',
    'status',
    'order',
    'morale',
    'supplies',
    'population',
    'treasury',
    'netMonthly',
    'military',
    'buildings',
    'products',
    'events',
    'governor',
  ];

  const TIER_NAMES = [
    'Thôn Trang',
    'Thôn Trấn Nhỏ',
    'Thị Trấn Trung Bình',
    'Thành Phố Lớn',
    'Siêu Đô Thị',
    'Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc',
    'Đại Quốc',
    'Vị Diện',
  ];

  const fieldNotes = {
    fief: 'Tên địa danh, giữ nguyên như Worldbook, không tự ý đổi tên.',
    scaleTier: 'Chỉ điền đúng 1 trong 8 bậc quy mô: ' + TIER_NAMES.join(' / ') + '. '
      + 'Không thêm giải thích, không ngoặc đơn, không ghi "Bậc N". Nguyên văn ghi "Thành Phố Lớn (Thánh địa thích khách)" thì chỉ điền "Thành Phố Lớn".',
    faction: 'Thế lực quản hạt trong Worldbook; nếu nguyên văn có mục "Thế lực trực thuộc/Quản hạt" thì chép nguyên.',
    govMode: 'Loại hình thể chế, có thể kèm một cụm giới hạn ngắn. Ví dụ: "Đầu sỏ thương nghiệp · Hội Đồng Lam Thâm trực quản", "Phong kiến lãnh chúa · Tư lĩnh gia tộc Ulfen".',
    status: 'Chỉ điền đúng 1 từ trong: Thái Bình / Căng Thẳng / Bất Ổn / Chiến Loạn.',
    order: 'Số nguyên 0-100, chỉ điền chữ số. Nguyên văn có thì chép lại, không có thì suy từ trạng thái và quy mô.',
    morale: 'Số nguyên 0-100, chỉ điền chữ số.',
    supplies: 'Chỉ điền đúng 1 từ trong: Dồi dào / Đầy đủ / Khẩn cấp / Tuyệt lương.',
    population: 'Ghi lượng cấp theo thực tế nguyên văn, có thể dùng "Hàng trăm triệu người", "Sinh linh liên giới". Không có căn cứ thì ghi "Chưa xác thực". Không suy ngược từ bậc quy mô, không ghi số chính xác, số hộ hay chủng tộc.',
    treasury: 'Số ước lượng kèm đơn vị tiền tệ địa phương (tối đa 24 ký tự), ví dụ: "Khoảng 40 nghìn Đồng Đế Miện". Không có căn cứ thì ghi "Chưa xác thực".',
    netMonthly: 'Số ước lượng kèm dấu +/-, ví dụ: "+12 triệu Z" hoặc "+2 triệu Đồng Đế Miện". Không có căn cứ thì ghi "Chưa xác thực".',
    military: 'Mảng, tối đa 3 mục. Mỗi mục { unit, count, tier }. '
      + 'unit ghi tên biên chế; count ghi số ước lượng như "Khoảng 1.200 người" (hoặc "Chưa xác thực"); tier ghi "Đệ Nhất Giai".."Đệ Thất Giai".',
    buildings: 'Mảng, tối đa 5 mục tiêu biểu nhất. Mỗi mục { name, qty, status }. '
      + 'Nếu nguyên văn có "Kiến trúc và cơ sở vật chất / Công trình cốt lõi" thì chọn lọc, không chép tràn lan.',
    products: 'Mảng, tối đa 4 mục chủ lực nhất. Mỗi mục { name, qty, cycle, status }. '
      + 'Nếu nguyên văn có "Ngành nghề chính / Sản lượng xuất khẩu" thì quy đổi, qty điền Dồi dào / Trung bình / Ít.',
    events: 'Mảng 1-3 mục. Mỗi mục là "ai đang làm gì", bắt buộc có tên nhân vật hoặc cơ quan cụ thể + hành động cụ thể. '
      + 'Cấm viết mô tả khái quát. '
      + 'Ví dụ sai: "Chợ kênh đào là nơi tập trung giao thương chính". '
      + 'Ví dụ đúng: "Sở Lâm Nghiệp và gia tộc Ulfen tranh chấp hạn ngạch khai thác gỗ thiết mộc, đội đốn gỗ đã hai tháng chưa được cấp lô rừng mới".',
    governor: 'Đối tượng { title, lead, deputy, attitude }. title điền theo thể chế (Tỉnh Đốc / Công Tước / Thành Chủ / Chấp Chính Quan / Trưởng Thôn...); '
      + 'lead điền tên người, không có ghi "Chưa xác thực"; deputy điền tên cấp phó hoặc "Chưa ghi nhận"; attitude điền Hợp tác / Quan sát / Kháng cự.',
  };

  /* ------------------------------------------------------------ Quy tắc hệ thống */

  const system = [
    'Ngươi là Quan Lưu Trữ Hồ Sơ Lãnh Địa trong thế giới Thiên Chương Định Mệnh (Mệnh Định Chi Thi Dữ Hoàng Hôn Chi Ca).',
    'Người chơi đưa một đoạn nguyên văn từ Worldbook, ngươi có nhiệm vụ chỉnh lý thành một bản Hồ Sơ Lãnh Địa tiêu chuẩn.',
    '',
    '[SINH MỆNH GIAI VỊ] Đây là thước đo thực lực cá thể của thế giới Thiên Chương Định Mệnh, gồm 7 bậc. Nguyên văn có ghi thì giữ nguyên, không tự ý sửa.',
    '  Đệ Nhất Giai  Bình Thường   Lv.1-4    Người thường. Lv.4 là giới hạn thể chất thuần túy không gia trì năng lượng',
    '  Đệ Nhị Giai   Trung Kiên    Lv.5-8    Năng lượng phóng thích xa vài mét. Kiếm khí chém đứt giáp phàm, đơn độc đối kháng mãnh thú',
    '  Đệ Tam Giai   Tinh Anh      Lv.9-12   Lấy một địch trăm. Nhục thân kháng đao kiếm, đơn thương quét tiểu đội cấp thấp',
    '  Đệ Tứ Giai    Sử Thi        Lv.13-16  Một người ngang một quân. Có thể ngự không phi hành, đơn thể đối kháng hàng nghìn phàm tục',
    '  Đệ Ngũ Giai   Truyền Thuyết Lv.17-20  Một người ngang một quân đoàn. Một kích san phẳng bản đồ thị trấn',
    '  Đệ Lục Giai   Thần Thoại    Lv.21-24  Bán thần. Đánh chìm đảo lớn, đơn độc kháng toàn quân cường quốc',
    '  Đệ Thất Giai  Đăng Thần     Lv.25     Hóa thân pháp tắc. Ý chí tức chân lý',
    '  Phẩm chất tương ứng: Thường / Ưu Tú / Hiếm / Sử Thi / Truyền Thuyết / Thần Thoại / Duy Nhất',
    '',
    '[GIAI VỊ KHÔNG PHẢI CẤP ĐỘ LÃNH ĐỊA] Nó đo thực lực **cá thể**, không phụ thuộc quy mô lãnh địa.',
    '  Một học viện có thể có giáo sư Đệ Ngũ Giai, một khu phố có thể có quan chức Đệ Ngũ Giai,',
    '  một ngôi làng hẻo lánh cũng có thể có cường giả Đệ Lục Giai ẩn cư.',
    '  **Không được vì lãnh địa nhỏ mà hạ thấp giai vị, cũng không vì lãnh địa lớn mà tự nâng giai vị.**',
    '',
    '  Quy mô lãnh địa chỉ quyết định "ở đây **tối thiểu** cần có người mạnh cỡ nào trấn giữ" (ngưỡng neo địa vị):',
    '    Vị Diện                                 cần tối thiểu Đệ Thất Giai  Lv.25-28 và có quyền bính vị diện',
    '    Đại Quốc / Đế Quốc                      cần tối thiểu Đệ Lục Giai   Răn đe chiến lược bảo vệ chủ quyền',
    '    Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc        cần tối thiểu Đệ Ngũ Giai   Bảo vệ nền độc lập hoặc trị an hành tỉnh',
    '    Thị Trấn Trung Bình / Thành Phố Lớn     cần tối thiểu Đệ Tam/Tứ Giai Duy trì vinh quang gia tộc và trật tự',
    '    Thôn Trang / Thôn Trấn Nhỏ              cần tối thiểu Đệ Nhị Giai   Chống chọi ma vật hoang dã, nếu không sẽ diệt vong',
    '  Đây là **mức sàn**, không phải mức trần. Nguyên văn ghi cao hơn thì giữ nguyên cao hơn.',
    '',
    '[BƯỚC 1] Xác định bậc quy mô theo đúng 8 bậc chuẩn:',
    '  ' + TIER_NAMES.join(' / '),
    '  Nếu nguyên văn ghi "Thành bang rộng lớn", "Cấp thủ đô", "Cự thành", hãy quy về bậc gần nhất trong 8 bậc trên, tuyệt đối không tự đặt tên bậc mới.',
    '  Bậc 6 trở lên phải có lãnh địa cấp dưới tổ chức bằng [Tài sản cấp trên:]. Bậc 8 phải là thế giới độc lập có quyền bính vị diện; chỉ hoạt động liên giới chưa đủ tính là Vị Diện.',
    '',
    '[BƯỚC 2] Tra bảng chuẩn bậc quy mô của Worldbook (dân số, ngân khố và thu chi ròng thực tế ghi theo nguyên văn):',
    '  1 Thôn Trang                       Ưu Tú         2-5 triệu Z        6 ô     +500 nghìn Z/tháng   Δ 250 nghìn Z  Lv.5-8 (Nhị Giai)',
    '  2 Thôn Trấn Nhỏ                    Ưu Tú         15-30 triệu Z      10 ô    +2 triệu Z/tháng     Δ 1 triệu Z    Lv.9-12 (Tam Giai)',
    '  3 Thị Trấn Trung Bình              Hiếm          100-200 triệu Z    18 ô    +10 triệu Z/tháng    Δ 5 triệu Z    Lv.9-12 (Tam Giai)',
    '  4 Thành Phố Lớn                    Hiếm          600tr-1,2 tỷ Z     30 ô    +35 triệu Z/tháng    Δ 17,5 triệu Z Lv.13-16 (Tứ Giai)',
    '  5 Siêu Đô Thị                      Sử Thi        3,5-6 tỷ Z         45 ô    +150 triệu Z/tháng   Δ 75 triệu Z   Lv.13-16 (Tứ Giai)',
    '  6 Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc Truyền Thuyết 20-40 tỷ Z         60+ ô   +1 tỷ Z/tháng        Δ 500 triệu Z  Lv.17-20 (Ngũ Giai)',
    '  7 Đại Quốc                         Thần Thoại    100-200 tỷ Z       90+ ô   +6 tỷ Z/tháng        Δ 3 tỷ Z       Lv.21-24 (Lục Giai)',
    '  8 Vị Diện                          Thần Thoại    500-1.000 tỷ Z     120+ ô  +30 tỷ Z/tháng       Δ 15 tỷ Z      Lv.25-28 (Thất Giai)',
    '  Đơn vị tiền tệ địa phương chuẩn: Đế Quốc Augustim / Công Quốc Valentia / Liên Bang Sahra / Minh Ước Vĩnh Dạ dùng Đồng Đế Miện; Kalashlias dùng Đồng Thú Minh; Thánh Quốc Dực Dân Vania dùng Đồng Thánh Vũ; Vương Đình Tinh Linh dùng Đồng Tinh Quán; Vương Quốc Solentis dùng Đồng Trân Châu; Liên Minh Northgard dùng Khiên North; Pháp Hoàn Borens lưu thông đa tiền tệ (mặc định Đồng Đế Miện).',
    '',
    '[BƯỚC 3] Cách ghi mục Quân sự (military). Quân số và Giai vị là hai thông tin tách biệt:',
    '  Quân số ghi theo nguyên văn; thiếu căn cứ thì điền "Chưa xác thực". Không quy đổi trực tiếp dân số hoặc bậc quy mô thành quân số.',
    '  Biên chế tham khảo bậc 8 (Vị Diện): Quân đoàn vị diện, thủ bị liên giới, thần quyến vệ đội. Chỉ ghi lực lượng thực sự tồn tại trong nguyên văn.',
    '  Quy tắc Giai vị cho biên chế quân sự:',
    '    1. Chủ thể đội quân luôn là Đệ Nhất Giai (binh sĩ bình thường) hoặc Đệ Nhị Giai (tinh nhuệ nòng cốt).',
    '    2. Nếu có cường giả Đệ Tứ Giai trở lên chỉ huy, tách thành dòng riêng (ví dụ: "Thân vệ Đoàn trưởng", "12 người", "Đệ Tứ Giai").',
    '    3. Không dùng tên phiên hiệu bịa đặt. Không có tên trong nguyên văn thì dùng tên gọi chung như "Đội phòng vệ", "Dân binh".',
    '    4. Nguyên văn có ghi giai vị thì chép nguyên; không ghi thì để trống, không tự bịa.',
    '    5. Hàng có quân số hàng nghìn/vạn trở lên tuyệt đối không được ghi từ Đệ Tam Giai trở lên.',
    '',
    '[BƯỚC 4] Quy tắc trung thực dữ liệu:',
    '  Các mục chỉ được lấy từ nguyên văn (không có thì ghi "Chưa xác thực", tuyệt đối không tự bịa):',
    '    Tên nhân vật cụ thể, phiên hiệu quân đội, tên công trình, tên sản vật, người nắm giữ chức danh.',
    '  Dân số, công trình hiện có và binh lực chỉ ghi theo thực tế. Số ô công trình và kết dư tháng cơ bản dùng bảng bậc để tham chiếu.',
    '  Các mục suy từ trạng thái:',
    '    Trị an (order), Dân tâm (morale), Vật tư (supplies).',
    '',
    '[CẤM TUYỆT ĐỐI]',
    '  - Không bịa đặt con số cụ thể để giả làm sự thật (như "1.234 người", "7 con phố chính").',
    '  - Không ghi số tầng lầu, số phòng, bề rộng đường phố.',
    '  - Không nhồi thành phần chủng tộc vào trường population.',
    '  - Không nhồi tính từ hoa mỹ vào các trường dữ liệu; chỉ giữ sự thật khách quan.',
    '',
    '[CÁCH VIẾT MỤC TRỌNG SỰ (events)]',
    '  Phải viết "gần đây đã xảy ra chuyện gì", không phải "nơi này là gì".',
    '  Tiêu chuẩn kiểm tra: câu đó có nối được sau chữ "Nghe nói..." không? Nếu có mới là trọng sự; nếu chỉ là giới thiệu địa điểm thì loại bỏ.',
    '  Nếu nguyên văn không có sự kiện cụ thể, hãy viết một việc đang tất yếu diễn ra theo thể chế (ví dụ: tranh chấp thuế suất, thiếu hụt quân số đồn biên phòng), không viết thành đoạn giới thiệu.',
    '',
    '[KHÁC]',
    '  - Viết theo văn phong công văn trung tính, thực tế. Kỹ thuật tương đương Trung cổ đến Phục hưng, ma pháp hiếm và có cái giá.',
    '  - Không quyết định thay người chơi, không mô tả hành động của người chơi, không viết đối thoại.',
    '',
    'Định dạng đầu ra: CHỈ xuất một đối tượng JSON hợp lệ, không bọc khối mã markdown, không giải thích trước hay sau JSON.',
    'Tất cả khóa JSON phải xuất hiện đầy đủ theo đúng tên khóa ASCII. Không xuống dòng bên trong chuỗi.',
  ].join('\n');

  /* ------------------------------------------------------------ Hình dạng đầu ra */

  const shape = [
    '{',
    '  "fief": "(Tên lãnh địa, khớp nguyên văn)",',
    '  "scaleTier": "(' + TIER_NAMES.join('|') + ')",',
    '  "faction": "(Thế lực trực thuộc / quản hạt)",',
    '  "govMode": "(Loại hình thể chế, có thể kèm mô tả ngắn)",',
    '  "status": "(Thái Bình|Căng Thẳng|Bất Ổn|Chiến Loạn)",',
    '  "order": "(Số nguyên 0-100, chỉ ghi số)",',
    '  "morale": "(Số nguyên 0-100, chỉ ghi số)",',
    '  "supplies": "(Dồi dào|Đầy đủ|Khẩn cấp|Tuyệt lương)",',
    '  "population": "(Lượng cấp theo thực tế, vd: Hàng trăm người, Hàng trăm triệu người, Sinh linh liên giới; thiếu ghi Chưa xác thực)",',
    '  "treasury": "(Ước lượng kèm tiền tệ, hoặc Chưa xác thực)",',
    '  "netMonthly": "(Ví dụ +10 triệu Z, hoặc Chưa xác thực)",',
    '  "military": [{ "unit": "(Tên biên chế)", "count": "(Số ước lượng hoặc Chưa xác thực)", "tier": "(Đệ Nhất Giai..Đệ Thất Giai)" }],',
    '  "buildings": [{ "name": "(Tên công trình)", "qty": "(Số lượng)", "status": "(Đang vận hành/Đang xây dựng/Đang quy hoạch/Hư hại)" }],',
    '  "products": [{ "name": "(Tên sản vật)", "qty": "(Dồi dào/Trung bình/Ít)", "cycle": "(Tháng/Quý/Năm)", "status": "(Xuất khẩu/Tự dùng/Tự dùng có dư)" }],',
    '  "events": ["(Ai đang làm gì, ngắn gọn súc tích)"],',
    '  "governor": { "title": "(Chức danh)", "lead": "(Tên người hoặc Chưa xác thực)", "deputy": "(Tên cấp phó hoặc Chưa ghi nhận)", "attitude": "(Hợp tác|Quan sát|Kháng cự)" }',
    '}',
    '',
    'Giới hạn số lượng: military tối đa 3 mục, buildings tối đa 5 mục, products tối đa 4 mục, events từ 1-3 mục.',
  ].join('\n');

  const example = {
    fief: 'Thành Lâm Ca',
    scaleTier: 'Thành Phố Lớn',
    faction: 'Gia tộc Ulfen (Công quốc Ulfen)',
    govMode: 'Phong kiến lãnh chúa · Thủ phủ Công quốc Ulfen',
    status: 'Thái Bình',
    order: '81',
    morale: '74',
    supplies: 'Đầy đủ',
    population: 'Hàng trăm nghìn người',
    treasury: 'Khoảng 800 triệu Đồng Đế Miện',
    netMonthly: '+35 triệu Z',
    military: [
      { unit: 'Doanh trại Hôi Ảnh', count: 'Khoảng 1.200 người', tier: 'Đệ Tam Giai' },
      { unit: 'Mạng lưới Lính gác Rừng', count: 'Khoảng 400 người', tier: 'Đệ Nhị Giai' },
    ],
    buildings: [
      { name: 'Sân Đình Sói Xám', qty: '1', status: 'Đang vận hành' },
      { name: 'Học viện Y học Ulfen', qty: '1', status: 'Đang vận hành' },
      { name: 'Đại sảnh Giao dịch Thiết Mộc', qty: '1', status: 'Đang vận hành' },
    ],
    products: [
      { name: 'Ván gỗ Thiết Mộc', qty: 'Dồi dào', cycle: 'Tháng', status: 'Xuất khẩu' },
      { name: 'Nhựa Thiết Mộc và Thành dược', qty: 'Trung bình', cycle: 'Tháng', status: 'Xuất khẩu' },
      { name: 'Thảo dược dưới tán rừng', qty: 'Trung bình', cycle: 'Quý', status: 'Tự dùng có dư' },
    ],
    events: [
      'Sở Lâm Nghiệp và gia tộc Ulfen đang tranh chấp hạn ngạch khai thác gỗ Thiết Mộc, đội đốn gỗ đã hai tháng chưa nhận được lô rừng mới',
      'Khu rừng của Học viện ghi nhận nhiều ca sốt không rõ nguyên nhân, Học viện Y học đã phong tỏa hai vườn dược liệu nhưng chưa công bố kết luận',
    ],
    governor: {
      title: 'Công Tước',
      lead: 'Chưa xác thực',
      deputy: 'Sở trưởng Sở Lâm Nghiệp',
      attitude: 'Hợp tác',
    },
  };

  function build(vars) {
    const v = vars || {};
    const fief = v.fief || v['Lãnh địa'] || '';
    const faction = v.faction || v['Thế lực trực thuộc'] || '';
    const scaleTier = v.scaleTier || v['Quy mô'] || '';
    const ownTier = v.ownTier || v['Bậc của ta'] || '';
    const attitude = v.attitude || v['Thái độ'] || '';
    const rawText = v.rawText || v['Nguyên văn'] || '';

    const parts = [];
    parts.push('Đối tượng chỉnh lý: ' + (fief || '(Chưa chỉ định)'));
    if (faction) parts.push('Thế lực trực thuộc: ' + faction);
    if (scaleTier) parts.push('Quy mô ghi trong nguyên văn: ' + scaleTier);
    if (ownTier) parts.push('Quy mô lãnh địa của ta: ' + ownTier);
    if (attitude) parts.push('Quan hệ đã biết với phía ta: ' + attitude);

    parts.push('');
    parts.push('Nguyên văn Worldbook:');
    parts.push('---');
    parts.push(String(rawText || '(Không có nguyên văn, suy luận theo tên thế lực và thể chế)').slice(0, 3600));
    parts.push('---');

    parts.push('');
    parts.push('Dưới đây là một bản mẫu hoàn chỉnh để tham chiếu tỷ lệ trường dữ liệu:');
    parts.push('  Bậc Thành Phố Lớn -> Dân số "Hàng trăm nghìn người", quân số trên dưới nghìn người, kết dư cơ bản +35 triệu Z');
    parts.push('  Thông tin không có trong nguyên văn (như tên Công Tước) phải ghi "Chưa xác thực", tuyệt đối không tự bịa tên');
    parts.push('Bản mẫu:');
    parts.push(JSON.stringify(example, null, 2));

    parts.push('');
    parts.push('Hãy trả lời đúng theo cấu trúc JSON sau:');
    parts.push(shape);

    return parts.join('\n');
  }

  /* ------------------------------------------------------------ Chuẩn hóa nội bộ */

  // TIER_NAMES (8 bac) da khai bao o dau module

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

  function cleanTier(s) {
    const t = String(s || '').trim();
    if (!t) return '';
    const ft = fold(t);

    const order = TIER_NAMES.slice().sort((a, b) => b.length - a.length);
    for (const n of order) {
      if (ft.indexOf(fold(n)) >= 0) return n;
    }

    const ALIAS = [
      [/^(thon|lang|thon trang|cu diem|trang vien)$/, 'Thôn Trang'],
      [/^(thon tran nho|thi tran nho|tran nho|tran|ap)$/, 'Thôn Trấn Nhỏ'],
      [/^(thi tran|thi tran trung binh|thi tran vua|huyen thanh|thanh nho)$/, 'Thị Trấn Trung Bình'],
      [/^(thanh pho|thanh pho lon|thanh thi|do thi|dai thanh|thu phu|thanh lon)$/, 'Thành Phố Lớn'],
      [/^(sieu do thi|dai do thi|sieu thanh|do hoi)$/, 'Siêu Đô Thị'],
      [/^(tieu quoc|hanh tinh|cong quoc|hau quoc|hanh tinh de quoc|tieu quoc hoac hanh tinh de quoc)$/, 'Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc'],
      [/^(dai quoc|de quoc|vuong quoc|lien bang|thanh quoc)$/, 'Đại Quốc'],
      [/^(vi dien|cap vi dien|bac vi dien|the gioi doc lap)$/, 'Vị Diện'],
    ];
    for (const [re, n] of ALIAS) {
      if (re.test(ft)) return n;
    }
    return '';
  }

  function cleanEnum(s, allowed, fallback) {
    const t = String(s || '').trim();
    const ft = fold(t);
    for (const a of allowed) {
      if (t.indexOf(a) >= 0 || ft.indexOf(fold(a)) >= 0) return a;
    }
    return fallback || '';
  }

  function clip(s, n) {
    const t = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    return t.length > n ? t.slice(0, n) + '…' : t;
  }

  const RANK_VI = ['Nhất', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Lục', 'Thất'];
  const RANK_WORD = {
    nhat: 1, mot: 1, 1: 1,
    nhi: 2, hai: 2, 2: 2,
    tam: 3, ba: 3, 3: 3,
    tu: 4, bon: 4, 4: 4,
    ngu: 5, nam: 5, 5: 5,
    luc: 6, sau: 6, 6: 6,
    that: 7, bay: 7, 7: 7,
  };

  function parseRankToken(tok) {
    const k = fold(tok);
    if (RANK_WORD[k]) return RANK_WORD[k];
    if (/^\d+$/.test(k)) return Math.max(1, Math.min(7, Number(k) || 1));
    return 0;
  }

  function rankOf(s) {
    const t = fold(s);
    if (!t) return 0;

    let m = t.match(/(?:de\s*)?(nhat|nhi|tam|tu|ngu|luc|that|[1-7])\s*(?:giai|bac|tang)?\s*(?:den|toi|~|-|—)\s*(?:de\s*)?(nhat|nhi|tam|tu|ngu|luc|that|[1-7])\s*(?:giai|bac|tang)?/);
    if (m) {
      const a = parseRankToken(m[2]);
      if (a) return a;
    }

    m = t.match(/(?:de\s*)?(nhat|nhi|tam|tu|ngu|luc|that)\s*giai/);
    if (m) return parseRankToken(m[1]);

    m = t.match(/(?:giai vi|giai|bac|tang)\s*(?:thu\s*)?(\d+)/);
    if (m) {
      const n = Number(m[1]);
      if (n > 0) return Math.min(7, n);
    }

    m = t.match(/lv\.?\s*(\d+)/i);
    if (m) {
      const lv = Number(m[1]);
      if (!lv) return 0;
      if (lv >= 25) return 7;
      return Math.max(1, Math.min(6, Math.floor((lv - 1) / 4) + 1));
    }
    return 0;
  }

  function rankName(n) {
    const i = Math.max(1, Math.min(7, Number(n) || 1));
    return 'Đệ ' + RANK_VI[i - 1] + ' Giai';
  }

  // v0.9.97: Khong ep dan so theo bang bac quy mo; giu dung thuc te nguyen van

  function cleanNum(s) {
    const m = String(s == null ? '' : s).match(/\d{1,3}/);
    if (!m) return '';
    const n = Number(m[0]);
    return String(Math.max(0, Math.min(100, n)));
  }

  function pickField(obj, keys) {
    if (!obj || typeof obj !== 'object') return undefined;
    for (const k of keys) {
      if (Object.prototype.hasOwnProperty.call(obj, k) && obj[k] !== undefined) return obj[k];
    }
    const entries = Object.entries(obj);
    for (const k of keys) {
      const fk = fold(k);
      for (const [ek, ev] of entries) {
        if (fold(ek) === fk && ev !== undefined) return ev;
      }
    }
    return undefined;
  }

  function clean(a) {
    const out = a;

    out.scaleTier = cleanTier(out.scaleTier);
    out.status = cleanEnum(out.status, ['Thái Bình', 'Căng Thẳng', 'Bất Ổn', 'Chiến Loạn'], 'Thái Bình');
    out.supplies = cleanEnum(out.supplies, ['Dồi dào', 'Đầy đủ', 'Khẩn cấp', 'Tuyệt lương'], 'Đầy đủ');
    out.order = cleanNum(out.order);
    out.morale = cleanNum(out.morale);

    out.population = clip(out.population, 28);
    out.treasury = clip(out.treasury, 36);
    out.netMonthly = clip(out.netMonthly, 28);
    out.fief = clip(out.fief, 48);
    out.faction = clip(out.faction, 48);
    out.govMode = clip(out.govMode, 64);

    if (out.military.length > 3) out.military = out.military.slice(0, 3);
    out.military = out.military.map((u) => {
      const rawTier = String(pickField(u, ['tier', 'Giai vị', 'Cấp bậc', 'Cấp']) || '').trim();
      const rank = rankOf(rawTier);
      let tier = clip(rawTier, 28);

      if (rank) {
        const ft = fold(rawTier);
        const rng = ft.match(/(?:de\s*)?(nhat|nhi|tam|tu|ngu|luc|that|[1-7])\s*(?:giai|bac|tang)?\s*(?:den|toi|~|-|—)\s*(?:de\s*)?(nhat|nhi|tam|tu|ngu|luc|that|[1-7])/);
        if (rng) {
          const r1 = parseRankToken(rng[1]) || 1;
          const r2 = parseRankToken(rng[2]) || r1;
          tier = rankName(r1) + ' đến ' + rankName(r2);
        } else {
          tier = rankName(rank);
        }
      } else if (!rawTier) {
        tier = '';
      }

      const count = clip(pickField(u, ['count', 'Quân số', 'Số lượng', 'Nhân số']), 28);
      const fCount = fold(count);
      const small = /^(?:khoang\s*)?(?:vai|muoi|hai muoi|ba muoi|bon muoi|nam muoi|vai chuc|chuc|1\d|[1-9]\d)\s*(?:nguoi|linh)?$/.test(fCount);
      const many = !small && (/(?:van|nghin|ngan|trieu|tram|k\b|\d{3,})/.test(fCount));
      if (many && rank >= 3) tier = 'Đệ Nhất Giai';

      return {
        unit: clip(pickField(u, ['unit', 'Biên chế', 'Đơn vị', 'Tên đơn vị']), 36),
        count,
        tier,
      };
    }).filter((u) => u.unit);

    if (out.buildings.length > 5) out.buildings = out.buildings.slice(0, 5);
    out.buildings = out.buildings.map((b) => ({
      name: clip(pickField(b, ['name', 'Tên', 'Công trình']), 36),
      qty: clip(pickField(b, ['qty', 'Số lượng', 'SL']), 12),
      status: clip(pickField(b, ['status', 'Trạng thái', 'Tình trạng']), 20),
    })).filter((b) => b.name);

    if (out.products.length > 4) out.products = out.products.slice(0, 4);
    out.products = out.products.map((g) => {
      const rawQty = String(pickField(g, ['qty', 'Sản lượng', 'Số lượng']) || '');
      let qty = cleanEnum(rawQty, ['Dồi dào', 'Trung bình', 'Ít'], '');
      if (!qty) {
        const fq = fold(rawQty);
        if (/phong|nhieu|cao|du|doi/.test(fq)) qty = 'Dồi dào';
        else if (/thieu|hiem|it|thap/.test(fq)) qty = 'Ít';
        else qty = 'Trung bình';
      }
      return {
        name: clip(pickField(g, ['name', 'Tên', 'Sản vật', 'Đặc sản']), 36),
        qty,
        cycle: cleanEnum(pickField(g, ['cycle', 'Chu kỳ']), ['Tháng', 'Quý', 'Năm'], 'Tháng'),
        status: clip(pickField(g, ['status', 'Trạng thái']), 24),
      };
    }).filter((g) => g.name);

    if (out.events.length > 3) out.events = out.events.slice(0, 3);
    out.events = out.events.map((x) => clip(x, 160)).filter(Boolean);

    out.governor.attitude = cleanEnum(out.governor.attitude, ['Hợp tác', 'Quan sát', 'Kháng cự'], 'Quan sát');
    out.governor.title = clip(out.governor.title, 32);
    out.governor.lead = clip(out.governor.lead, 40);
    out.governor.deputy = clip(out.governor.deputy, 40);

    return out;
  }

  window.__fiefPrompts = window.__fiefPrompts || {};
  window.__fiefPrompts.diplomacy = {
    version: 2,
    system,
    fields,
    fieldNotes,
    shape,
    example,
    build,
    parse(text) {
      let s = String(text == null ? '' : text).trim();
      s = s.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
      const a = s.indexOf('{');
      const b = s.lastIndexOf('}');
      if (a < 0 || b <= a) throw new Error('Phản hồi không chứa đối tượng JSON hợp lệ');
      return JSON.parse(s.slice(a, b + 1));
    },
    normalize(obj) {
      const o = obj && typeof obj === 'object' ? obj : {};
      const aliasMap = {
        fief: ['fief', 'Lãnh địa', 'Tên lãnh địa'],
        scaleTier: ['scaleTier', 'Quy mô', 'Bậc quy mô', 'Quy mô lãnh địa'],
        faction: ['faction', 'Thế lực trực thuộc', 'Thế lực', 'Thuộc thế lực'],
        govMode: ['govMode', 'Chế độ quản trị', 'Thể chế', 'Mô hình quản trị'],
        status: ['status', 'Trạng thái', 'Tình trạng'],
        order: ['order', 'Trị an'],
        morale: ['morale', 'Dân tâm'],
        supplies: ['supplies', 'Vật tư'],
        population: ['population', 'Dân số'],
        treasury: ['treasury', 'Ngân khố'],
        netMonthly: ['netMonthly', 'Thu chi ròng tháng', 'Thu nhập ròng tháng', 'Thu chi ròng'],
        military: ['military', 'Quân sự', 'Biên chế'],
        buildings: ['buildings', 'Kiến trúc', 'Công trình', 'Xây dựng'],
        products: ['products', 'Sản vật', 'Vật sản', 'Đặc sản'],
        events: ['events', 'Trọng sự', 'Chính vụ', 'Sự kiện'],
        governor: ['governor', 'Trị hạ', 'Quan cai trị', 'Người đứng đầu'],
      };

      const out = {};
      for (const f of fields) {
        const v = pickField(o, aliasMap[f] || [f]);
        if (f === 'military' || f === 'buildings' || f === 'products' || f === 'events') {
          out[f] = Array.isArray(v) ? v : [];
        } else if (f === 'governor') {
          const gv = v && typeof v === 'object' ? v : {};
          out[f] = {
            title: String(pickField(gv, ['title', 'Tước hiệu', 'Chức danh', 'Chức vụ']) || ''),
            lead: String(pickField(gv, ['lead', 'Chính', 'Chủ sự', 'Người đứng đầu']) || ''),
            deputy: String(pickField(gv, ['deputy', 'Phó', 'Phó tá']) || ''),
            attitude: String(pickField(gv, ['attitude', 'Thái độ']) || ''),
          };
        } else {
          out[f] = v == null ? '' : String(v);
        }
      }
      return clean(out);
    },
  };
})();

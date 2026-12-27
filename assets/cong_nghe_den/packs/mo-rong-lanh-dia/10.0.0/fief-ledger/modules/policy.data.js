/* Bảng dữ liệu chính lệnh: 108 điều, 6 nhóm x 18 điều. Sửa ở đây. */
/* ==========================================================================
 * Sổ Tay Lãnh Địa · Bảng Dữ Liệu Chính Lệnh (Thử Nghiệm)
 * 108 chính sách: 6 nhóm x 18 điều, thiên về thực tế, điểm xuyết khoảng một phần mười yếu tố kỳ huyễn.
 *
 * Định dạng nén: 'Tên~Mô tả'
 *   Nhóm được quyết định bởi mảng chứa, không ghi vào chuỗi.
 *   Quan hệ chéo dùng id ASCII: ds1..ds18, kt1..kt18, qs1..qs18, pd1..pd18, ng1..ng18, ns1..ns18.
 *
 * Nguyên tắc thiết kế:
 *   - Màu sắc chỉ biểu thị nhóm, không phân độ hiếm.
 *   - Xung khắc (EXCLUSIVE) = về mặt logic không thể cùng tồn tại;
 *     Kiềm chế (CONFLICT) = có thể cùng ban hành nhưng phải trả giá.
 *   - Mô tả luôn viết rõ "cần làm gì, cái giá là gì", không viết kiểu cộng chỉ số.
 * ========================================================================== */
(() => {
  'use strict';

  const CATS = [
    { key: 'Dân Sinh', color: '#8fbf7a' },
    { key: 'Kinh Tế', color: '#d4af5a' },
    { key: 'Quân Sự', color: '#7f9fd4' },
    { key: 'Pháp Độ', color: '#c96a5a' },
    { key: 'Ngoại Giao', color: '#a98fd0' },
    { key: 'Nhân Sự', color: '#7fc0bf' },
  ];

  const POOL = {
    'Dân Sinh': [
      'Giảm Thuế Nhẹ Sưu~Năm nay giảm ba phần thuế để nông hộ dễ thở hơn',
      'Hưng Tu Thủy Lợi~Huy động phu dịch nạo vét sông ngòi, năm sau tưới tiêu không lo',
      'Chiêu Nạp Lưu Dân~Cắt đất hoang an cư cho lưu dân, hứa miễn thuế ba năm',
      'Cứu Tế Nạn Đói~Mở kho phát lương, ổn định lòng dân trước rồi mới tính chuyện khác',
      'Khuyến Nông Khuyến Tang~Cử lão nông xuống làng dạy canh tác, chờ thu hoạch vào mùa thu',
      'Trồng Rộng Dâu Đay~Mở rộng trồng dâu nuôi tằm và gai đay, chuẩn bị nguyên liệu dệt',
      'Bình Ổn Giá Lương~Bán ra lương thực kho công để hạ giá lúa, đánh tan đầu cơ tích trữ',
      'Kiểm Tra Hộ Tịch~Lập lại sổ hộ tịch, đưa những nhân đinh trốn sổ vào quản lý',
      'Kính Lão Dưỡng Cô~Lập viện dưỡng tế thu nhận người già neo đơn, lấy tiếng nhân nghĩa',
      'Mở Trường Nghĩa Thục~Các hương lập trường nghĩa thục, dạy trẻ nhỏ biết chữ và tính toán',
      'Di Dân Thực Biên~Đưa dân nội địa ra vùng biên, cấp ruộng nhà và nông cụ',
      'Cấm Xa Xỉ Trọng Tiết Kiệm~Ban lệnh cấm, nén bớt thói ăn chơi xa hoa trong thành',
      'Khơi Thông Mương Rãnh~Nạo vét bùn lầy thoát nước, đề phòng ngập úng đầu xuân năm tới',
      'Lập Kho Nghĩa Thương~Năm được mùa tích lương, năm mất mùa phát chẩn, cần người trông coi quanh năm',
      'Xóa Bỏ Nợ Cũ~Miễn các khoản thuế nợ từ những năm trước để dân chúng hồi sức',
      'Bình Thiếu Thường Bình~Lập kho Thường Bình, năm được mùa mua vào, năm đói kém bán rẻ ra',
      'Chỉnh Đốn Chợ Búa~Phân khu theo ngành hàng, tiện thể thu thuế sạp hàng đầy đủ',
      'Khuyến Khích Khẩn Hoang~Người khai hoang được miễn thuế ba năm, nhưng phải đo đạc lại ranh giới',
    ],
    'Kinh Tế': [
      'Khuyến Khích Công Thương~Giảm thuế chợ, thu hút thợ thủ công các nơi vào thành',
      'Bảo Hộ Quan Thuế~Nâng thuế nhập khẩu hàng ngoại để che chở cho thủ công nghiệp bản địa',
      'Chuyên Mại Quan Doanh~Nhà nước độc quyền muối sắt, nguồn thu chuyên dùng cho chi tiêu lãnh địa',
      'Mở Mỏ Luyện Kim~Tuyển thợ khai mỏ, luyện sắt đúc đồng, tiền công không hề thấp',
      'Mở Cảng Thông Thương~Mở bến cảng, chiêu mời thương đoàn ngoại bang cập bến',
      'Đặt Trạm Thu Phân~Lập trạm thuế quan, thu một phần mười thuế hàng hóa qua lại',
      'Đúc Tiền Lưu Thông~Mở lò đúc tiền, thống nhất tiền tệ lưu hành trong lãnh địa',
      'Cho Vay Sinh Lời~Lập quỹ cho vay công lấy lãi ba phần, còn phải cắt người đi đòi nợ',
      'Khoán Thu Thuế Khóa~Giao khoán một khoản thuế cho thương hội thu hộ, đỡ tốn công thu trực tiếp',
      'Tặng Danh Hiệu Công Thương~Ban tước hiệu danh dự cho thương nhân hành hội để đổi lấy sự hợp tác',
      'Mở Xưởng Quan Doanh~Chính quyền bỏ vốn lập xưởng dệt, lò gốm, tranh lợi trực tiếp với dân',
      'Quan Đốc Thương Biện~Quan phủ giám sát còn thương nhân bỏ vốn, sổ sách rất khó minh bạch',
      'Lập Trạm Kiểm Soát~Đặt trạm trên tuyến buôn, vừa kiểm tra buôn lậu vừa thu tiền qua đường',
      'Chiêu Mộ Thợ Giỏi~Mời thợ thủ công vùng ngoài đến định cư, miễn thuế ba năm đầu',
      'Bình Chuẩn Vật Giá~Lập sở bình chuẩn, trực tiếp tham gia mua bán hàng hóa thiết yếu',
      'Phổ Biến Nông Cụ Mới~Đẩy mạnh guồng nước và nông cụ cải tiến, lão nông chưa chắc chịu dùng',
      'Xây Dựng Xưởng Tàu~Sửa bến đóng tàu sông, thời gian thi công tính bằng năm',
      'Xây Kho Vận Chuyển~Lập kho trung chuyển hàng hóa, rút ngắn vòng quay tuyến thương mại',
    ],
    'Quân Sự': [
      'Mở Rộng Thường Trực~Tuyển thêm quân chính quy, phát quân lương đều đặn hằng tháng',
      'Trưng Tập Phòng Chiến~Huy động tráng đinh các hương lên đường tập trận, lỡ mất mùa vụ',
      'Tu Sửa Pháo Đài~Gia cố cửa ải và tường thành, tốn kém rất nhiều công sức lẫn vật liệu',
      'Cắt Giảm Quân Số~Giải ngũ bớt binh lính dư thừa, lấy tiền tiết kiệm bù vào việc khác',
      'Chỉnh Đốn Quân Kỷ~Cử thân tín tuần tra doanh trại, đụng chạm trực tiếp đến cựu binh',
      'Đồn Điền Dưỡng Binh~Binh sĩ lúc nhàn rỗi cày cấy tự túc, có chiến sự lập tức tập hợp',
      'Dựng Đài Phong Hỏa~Dọc biên giới dựng đài đốt khói truyền tin báo động',
      'Mời Giáo Quan Huấn Luyện~Mời võ quan giải ngũ về dạy đội hình và kỹ năng đao thuẫn',
      'Mộ Binh Giữ Biên~Tuyển quân ngay tại vùng biên ải, cho phép gia quyến theo cùng',
      'Tu Bổ Giáp Trụ Vũ Khí~Vá giáp sửa binh khí, đồ trong kho từ lâu đã cần kiểm kê lại',
      'Tăng Cường Tuần Tra~Tăng thêm kỵ binh tuần tra, trấn áp nạn cướp bóc trên đường buôn',
      'Thủy Sư Tuần Giang~Đóng thuyền nhỏ tuần tra sông ngòi, giữ vững tuyến thủy lộ',
      'Thưởng Công Tuất Tử~Hậu thưởng người lập công, trợ cấp chu đáo cho gia quyến tử sĩ',
      'Kiểm Tra Quân Tịch~Lập lại sổ quân tịch, truy quét tình trạng ăn chặn quân lương',
      'Thuê Người Thăm Dò Mạch~Mời thợ khảo sát núi non, dò xem có mỏ ma tinh nào không',
      'Lập Doanh Trinh Sát~Tuyển riêng những kẻ lanh lợi làm thám báo, dò xét thực hư xa gần',
      'Kết Trại Tự Thủ~Các thôn vùng biên lập trại liên hoàn tự bảo vệ, quan phủ cấp vũ khí',
      'Chuẩn Bị Phòng Đông~Tích trữ củi cỏ và sửa doanh trại trước khi mùa đông ập tới',
    ],
    'Pháp Độ': [
      'Tu Đính Luật Pháp~Rà soát lại các điều luật cũ mới, lược bỏ những chỗ mâu thuẫn',
      'Truy Quét Đạo Tặc~Treo thưởng bắt cướp, bắt được liền xử công khai để răn đe',
      'Đại Xá Thiên Hạ~Ân xá cho tội nhẹ và án tồn đọng lâu năm nhằm thu phục nhân tâm',
      'Kiểm Kê Nhân Đinh Ruộng Đất~Đo đạc lại đinh khẩu và điền địa để làm căn cứ phân bổ thuế',
      'Lập Đài Gián Nghị~Mở nơi để dân và thuộc hạ dám nói thẳng, giải tỏa bất bình',
      'Phân Định Hình Danh~Làm rõ các bậc hình phạt roi gậy lưu đày, tránh xử nặng nhẹ tùy tiện',
      'Công Khai Biểu Thuế~Niêm yết rõ ràng mức thuế suất để ngăn lại dịch nhũng nhiễu',
      'Cấm Tư Đấu~Cấm tuyệt đánh nhau trả thù tư trong dân, vi phạm liên đới cả láng giềng',
      'Đặt Ty Tuần Kiểm~Chia khu đặt ty tuần kiểm, vừa giữ trị an vừa trông coi bến bãi',
      'Chiêu Hàng Lưu Khấu~Mở đường sống cho kẻ quy hàng, nhưng rủi ro phải tự gánh',
      'Trừng Trị Tham Nhũng~Tham một phạt mười, tịch thu gia sản sung vào công khố',
      'Công Bố Chính Lệnh~Dán thông báo chính lệnh xuống từng hương, tránh bên dưới xuyên tạc',
      'Lập Nghĩa Trang Công~Thu gom chôn cất thi thể vô chủ, phòng ngừa dịch bệnh bùng phát',
      'Thống Nhất Đo Lường~Chuẩn hóa đấu hộc thước cân, giúp thương nhân và dân chúng đỡ tranh cãi',
      'Cấm Tà Thuật Mê Tín~Truy xét kẻ giả thần giả quỷ, tiện thể dẹp bỏ tin đồn thất thiệt',
      'Lập Hương Ước~Cho các làng tự định quy ước nội bộ, chính quyền chỉ đứng ra chứng thực',
      'Giải Quyết Án Tồn~Lôi toàn bộ hồ sơ án kiện còn đọng ở nha môn ra xét xử dứt điểm',
      'Đặt Ngỗ Tác Khám Nghiệm~Án mạng bắt buộc phải khám nghiệm vết thương, tránh ép cung oan uổng',
    ],
    'Ngoại Giao': [
      'Liên Hôn Kết Minh~Gả con cưới dâu giữa hai nhà, đổi lấy một tờ minh ước',
      'Cử Sứ Thông Hảo~Phái sứ giả sang thăm hỏi, dò la thái độ và khẩu khí đối phương',
      'Bế Quan Tự Thủ~Đóng cửa ải ngừng giao thương, bớt rắc rối nhưng cũng mất nguồn lợi',
      'Xưng Thần Nạp Cống~Hạ mình đổi lấy bình yên, hằng năm nộp một khoản cống phẩm',
      'Viễn Giao Cận Công~Kết thân với nước ở xa, gây sức ép lên lân bang kề cạnh',
      'Mở Chợ Biên Mậu~Mở phiên chợ trao đổi vùng biên, đôi bên cùng lấy thứ mình cần',
      'Ký Kết Minh Ước~Lập văn tự làm bằng, ghi rõ ai xuất quân, ai lo lương thảo',
      'Thân Hành Triều Cống~Tự mình lên đường hoặc cử người đủ trọng lượng sang diện kiến',
      'Cắt Đất Cầu Hòa~Nhường một dải đất biên giới để đổi lấy thái bình tạm thời',
      'Chiêu Mời Ngoại Thương~Cấp khu cư trú cho thương nhân ngoại bang để thu thuế từ họ',
      'Liên Binh Thảo Phạt~Hẹn lân bang cùng xuất quân, chiến lợi phẩm chia thế nào phải nói trước',
      'Giữ Vững Trung Lập~Không đắc tội bên nào, nhưng cũng không giúp đỡ bên nào',
      'Hòa Thân Con Tin~Gửi con tin sang triều đình đối phương để đổi lấy sự tin cậy',
      'Cử Sứ Cầu Viện~Cúi đầu nhờ vả ngoại viện, món nợ ân tình sau này phải trả',
      'Phân Định Biên Giới~Cử người đi thực địa cắm mốc lập bia, tránh tranh chấp về sau',
      'Thu Nhận Kẻ Lưu Vong~Cưu mang người bị đối phương truy nã, hậu quả tự mình gánh chịu',
      'Lập Quán Hội Đồng~Chuyên lo ăn ở cho sứ giả ngoại bang, kiêm luôn tai mắt dò tin',
      'Tung Tin Đồn Nhảm~Phát tán lời đồn vào nội bộ đối phương, làm lung lay lòng người',
    ],
    'Nhân Sự': [
      'Chiêu Hiền Đãi Sĩ~Dán bảng cầu hiền tài khắp nơi, không phân biệt xuất thân',
      'Chỉnh Đốn Lại Trị~Khảo hạch quan lại định kỳ, kẻ đứng chót lập tức bị giáng chức',
      'Phong Đất Công Thần~Cắt đất ban thưởng cho công thần, về sau rất khó thu hồi lại',
      'Cắt Giảm Nhân Sự Thừa~Loại bỏ các chức vụ hư danh, tiết kiệm bổng lộc nhưng dễ gây oán',
      'Trọng Dụng Cựu Tộc~Đề bạt các đại tộc bản địa để đổi lấy sự ủng hộ của họ',
      'Mở Khoa Cử Tuyển Sĩ~Tổ chức thi cử chọn người tài, mở lối tiến thân cho hàn môn',
      'Hậu Bổng Dưỡng Liêm~Trả bổng lộc thật hậu hĩnh rồi mới nghiêm cấm tham nhũng',
      'Lập Mạc Phủ Tham Nghị~Tuyển mộ mưu sĩ bàn việc công, nhiều chuyện không phải tự gánh hết',
      'Dùng Người Thân Tín~Trọng dụng người nhà cho yên tâm, nhưng dễ bị che mắt bưng bít',
      'Tiến Cử Liên Đới~Ai tiến cử người nào thì phải bảo lãnh, có chuyện cùng chịu trách nhiệm',
      'Luân Chuyển Quan Địa Phương~Định kỳ điều chuyển chức vụ, đề phòng thế lực địa phương phình to',
      'Đặt Chức Giám Sự~Cử giám sát viên theo dõi chặt chẽ, nhưng cũng dễ kìm kẹp công việc',
      'Tuyển Thêm Thư Lại~Người nào biết chữ biết tính toán đều nhận, công văn chất thành núi',
      'Mời Danh Sĩ Trấn Giữ~Thỉnh bậc danh sĩ có uy vọng về ngồi trấn để giữ thể diện',
      'Hậu Đãi Hàng Thần~Giữ lại cựu quan của đối phương để đỡ tốn công làm quen từ đầu',
      'Khảo Hạch Quan Lại~Ba năm sát hạch một lần, căn cứ thành tích để thăng hay giáng',
      'Chính Danh Mạc Chức~Ban danh phận chính thức cho mưu sĩ, tránh lòng người bất định',
      'Cho Lão Thần Trí Sĩ~Ban đường lui thể diện cho các bậc lão thần lớn tuổi nghỉ hưu',
    ],
  };

  /* ------------------------------------------------------------ Bảng quan hệ chéo */
  /**
   * Xung khắc: về mặt logic không thể cùng tồn tại.
   * Tiêu chí là "cùng một việc không thể vừa thế này vừa thế kia",
   * còn hai điều ngược chiều nhau nhưng vẫn làm cùng lúc được thì đưa vào CONFLICT.
   */
  const EXCLUSIVE = [
    ['kt5', 'ng3'],    // Mở Cảng Thông Thương vs Bế Quan Tự Thủ
    ['qs1', 'qs4'],    // Mở Rộng Thường Trực vs Cắt Giảm Quân Số
    ['ng3', 'ng6'],    // Bế Quan Tự Thủ vs Mở Chợ Biên Mậu
    ['ns6', 'ns9'],    // Mở Khoa Cử Tuyển Sĩ vs Dùng Người Thân Tín
    ['pd3', 'pd11'],   // Đại Xá Thiên Hạ vs Trừng Trị Tham Nhũng
    ['ng4', 'ng5'],    // Xưng Thần Nạp Cống vs Viễn Giao Cận Công
  ];

  /** Hiệp đồng: chọn cùng nhau sẽ phát huy hiệu quả mạnh hơn */
  const SYNERGY = [
    ['ds2', 'ds13'],   // Hưng Tu Thủy Lợi + Khơi Thông Mương Rãnh
    ['ds3', 'ds18'],   // Chiêu Nạp Lưu Dân + Khuyến Khích Khẩn Hoang
    ['ds5', 'ds6'],    // Khuyến Nông Khuyến Tang + Trồng Rộng Dâu Đay
    ['ds7', 'ds16'],   // Bình Ổn Giá Lương + Bình Thiếu Thường Bình
    ['ds14', 'ds4'],   // Lập Kho Nghĩa Thương + Cứu Tế Nạn Đói
    ['kt4', 'kt13'],   // Mở Mỏ Luyện Kim + Lập Trạm Kiểm Soát
    ['kt1', 'kt10'],   // Khuyến Khích Công Thương + Tặng Danh Hiệu Công Thương
    ['kt11', 'kt12'],  // Mở Xưởng Quan Doanh + Quan Đốc Thương Biện
    ['kt5', 'kt17'],   // Mở Cảng Thông Thương + Xây Dựng Xưởng Tàu
    ['qs5', 'qs13'],   // Chỉnh Đốn Quân Kỷ + Thưởng Công Tuất Tử
    ['qs10', 'qs8'],   // Tu Bổ Giáp Trụ Vũ Khí + Mời Giáo Quan Huấn Luyện
    ['qs7', 'qs11'],   // Dựng Đài Phong Hỏa + Tăng Cường Tuần Tra
    ['pd8', 'pd11'],   // Cấm Tư Đấu + Trừng Trị Tham Nhũng
    ['pd9', 'pd17'],   // Đặt Ty Tuần Kiểm + Giải Quyết Án Tồn
    ['pd5', 'pd12'],   // Lập Đài Gián Nghị + Công Bố Chính Lệnh
    ['pd6', 'pd16'],   // Phân Định Hình Danh + Lập Hương Ước
    ['ng6', 'ng17'],   // Mở Chợ Biên Mậu + Lập Quán Hội Đồng
    ['ng3', 'ng12'],   // Bế Quan Tự Thủ + Giữ Vững Trung Lập
    ['ns2', 'ns16'],   // Chỉnh Đốn Lại Trị + Khảo Hạch Quan Lại
    ['ns8', 'ns15'],   // Lập Mạc Phủ Tham Nghị + Hậu Đãi Hàng Thần
  ];

  /**
   * Kiềm chế: có thể cùng tồn tại nhưng phải trả giá.
   * Quy tắc cứng: một cặp đã nằm trong EXCLUSIVE thì không được xuất hiện ở đây.
   */
  const CONFLICT = [
    ['qs1', 'ds1', 'Thiếu hụt quân phí -- mở rộng quân đội cần tiền, giảm thuế lại cắt mất nguồn thu'],
    ['qs2', 'ds1', 'Trưng tập tráng đinh làm lỡ mùa vụ, lợi ích giảm thuế chưa kịp thấy đã hụt thu'],
    ['kt4', 'ds12', 'Mở mỏ luyện kim cần nhân công và lương thực, lệnh cấm xa xỉ không ép nổi tiền công'],
    ['ds3', 'ds8', 'Lưu dân phần lớn không có hộ tịch, kiểm tra hộ tịch trước sẽ làm phật lòng lớp người này'],
    ['ds3', 'ds1', 'Lưu dân đòi miễn thuế, giảm thuế lại giảm luôn phần thu từ dân cũ'],
    ['qs4', 'qs2', 'Vừa cắt giảm quân số vừa trưng tập phòng chiến khiến cấp dưới không biết đường nào lần'],
    ['qs7', 'kt1', 'Dựng đài phòng thủ tốn nhiều công liệu, giảm thuế công thương lấy gì bù đắp'],
    ['kt4', 'ds1', 'Khai mỏ cần vốn liếng lớn, sau khi giảm thuế ngân khố càng thêm eo hẹp'],
    ['kt11', 'kt1', 'Quan phủ tự mở xưởng tranh lợi với dân khiến thương nhân chùn bước'],
    ['pd2', 'ds3', 'Truy quét đạo tặc mạnh tay dễ khiến lưu dân mới đến bị vạ lây nhầm thành giặc'],
    ['pd11', 'ds3', 'Trừng trị tham nhũng liên đới rộng, lưu dân mới chiêu nạp cũng bị siết chặt quản lý'],
    ['ng1', 'ng5', 'Bên này kết thông gia bên kia đánh lân bang, đồng minh khó mà yên lòng'],
    ['ng4', 'ng12', 'Vừa xưng thần nạp cống vừa tuyên bố trung lập, hai phía đều không tin tưởng'],
    ['ng6', 'kt2', 'Mở chợ biên mậu nhưng lại nâng thuế bảo hộ, thương đoàn sẽ tìm đường vòng'],
    ['ns1', 'ns9', 'Dán bảng cầu hiền nhưng lại dùng người thân tín, người tài đến ứng tuyển tự khắc hiểu'],
    ['ns6', 'ns2', 'Lớp tân khoa bước ra từ khoa cử va chạm trực diện với đám cựu lại đang bị chỉnh đốn'],
    ['ns4', 'ns5', 'Vừa cắt nhân sự thừa vừa trọng dụng cựu tộc, thưởng phạt thiếu nhất quán'],
    ['ns7', 'ds1', 'Hậu bổng dưỡng liêm cần rất nhiều tiền, giảm thuế rồi lấy đâu ra bổng lộc'],
    ['qs9', 'qs4', 'Mộ binh giữ biên cần kinh phí, tiền tiết kiệm từ cắt giảm quân số không đủ bù'],
    ['pd3', 'pd2', 'Vừa đại xá vừa truy quét gắt gao, tù nhân mới thả ra lại bị bắt vào'],
    ['kt8', 'ds1', 'Cho vay lấy lãi trái ngược với đường lối giảm thuế khoan sức dân'],
    ['qs12', 'ng3', 'Thủy sư tuần giang cần chi phí duy trì, bế quan lại làm đứt nguồn thu quan thuế'],
    ['pd10', 'pd2', 'Chiêu hàng lưu khấu và truy quét đạo tặc là hai cách xử lý trái ngược cho cùng một nhóm người'],
    ['ds11', 'ds8', 'Di dân thực biên phải lập lại sổ mới, sổ hộ tịch gốc trước mắt bị lệch hết'],
    ['kt9', 'pd6', 'Khoán thuế cho thương hội khiến việc phân định hình danh mất đi một phần kiểm soát'],
    ['ng18', 'ng1', 'Vừa liên hôn kết minh vừa tung tin đồn nhảm sau lưng đối phương'],
  ];

  /* -------------------------------------------------------------- Chỉ mục */
  const CAT_PREFIX = {
    'Dân Sinh': 'ds',
    'Kinh Tế': 'kt',
    'Quân Sự': 'qs',
    'Pháp Độ': 'pd',
    'Ngoại Giao': 'ng',
    'Nhân Sự': 'ns',
  };

  const BY_ID = {};
  const ORDER = [];
  for (const cat of CATS) {
    const prefix = CAT_PREFIX[cat.key];
    POOL[cat.key].forEach((row, i) => {
      const [name, desc] = row.split('~');
      const id = prefix + (i + 1);
      BY_ID[id] = { id, name, desc, cat: cat.key, color: cat.color, no: i + 1 };
      ORDER.push(id);
    });
  }

  const EX = {};
  for (const [a, b] of EXCLUSIVE) {
    (EX[a] || (EX[a] = new Set())).add(b);
    (EX[b] || (EX[b] = new Set())).add(a);
  }
  const SY = {};
  for (const [a, b] of SYNERGY) {
    (SY[a] || (SY[a] = new Set())).add(b);
    (SY[b] || (SY[b] = new Set())).add(a);
  }
  const CF = {};
  for (const [a, b] of CONFLICT) {
    if (!CF[a]) CF[a] = new Map();
    if (!CF[b]) CF[b] = new Map();
    CF[a].set(b, '');
    CF[b].set(a, '');
  }
  // Lưu lời giải thích đầy đủ vào bảng riêng, cặp kiềm chế sắp theo thứ tự từ điển
  const CONFLICT_TEXT = {};
  for (const [a, b, why] of CONFLICT) {
    const k = a < b ? a + '|' + b : b + '|' + a;
    CONFLICT_TEXT[k] = why;
  }

  window.__fiefPolicy = {
    CATS, POOL, BY_ID, ORDER,
    EXCLUSIVE, SYNERGY, CONFLICT,
    conflictWith(a, b) {
      const k = a < b ? a + '|' + b : b + '|' + a;
      return CONFLICT_TEXT[k] || null;
    },
    isExclusive: (a, b) => !!(EX[a] && EX[a].has(b)),
    isSynergy: (a, b) => !!(SY[a] && SY[a].has(b)),
    catPrefix: CAT_PREFIX,
  };
})();

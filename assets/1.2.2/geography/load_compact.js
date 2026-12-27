// Dữ liệu địa lý thu gọn (bản Việt hóa V4.3.4).
// Nạp dữ liệu địa lý vào biến cấp chat phục vụ template prompt.
(() => {
  const VARIABLE = "runtime_geo_compact_data";
  const VERSION = "sha256:c1dec071ca211fee-vi-1";
  const load = () => {
  const variables = getVariables({ type: 'chat' });
  const existing = variables[VARIABLE];
  const existingVersion = existing?.version == null ? '' : String(existing.version);
  const skipReminderKey = `${VARIABLE}.skip_update_prompt.${VERSION}`;

  const getSkipReminder = () => {
    try {
      return globalThis.localStorage?.getItem(skipReminderKey) === '1';
    } catch (_error) {
      return false;
    }
  };

  const setSkipReminder = () => {
    try {
      globalThis.localStorage?.setItem(skipReminderKey, '1');
    } catch (_error) {
      // Bỏ qua lỗi bộ nhớ cục bộ; bỏ qua lần chạy này vẫn an toàn.
    }
  };

  if (existing && existingVersion === VERSION) {
    return `skip ${VARIABLE}: existing version ${existingVersion} is current`;
  }

  if (existing && existingVersion !== VERSION) {
    if (getSkipReminder()) {
      return `skip ${VARIABLE} v${VERSION}: user disabled reminders for this version`;
    }

    const choice = globalThis.prompt(
      [
        `Phát hiện phiên bản mới cho ${VARIABLE}: phiên bản hiện tại ${existingVersion || 'chưa rõ'}, phiên bản mới ${VERSION}.`,
        'Nhập y (hoặc có / ghi đè) để ghi đè và nạp dữ liệu bản Việt hóa mới.',
        'Nhập n để bỏ qua lần này, lần sau sẽ tiếp tục nhắc.',
        'Nhập s (hoặc skip / bỏ qua) để bỏ qua và không nhắc lại phiên bản này; khi có phiên bản mới hơn sẽ tự nhắc lại.',
      ].join('\n'),
      'n',
    );
    const normalizedChoice = String(choice || '').trim().toLowerCase();

    if (['s', 'skip', 'bỏ qua'].includes(normalizedChoice)) {
      setSkipReminder();
      return `skip ${VARIABLE} v${VERSION}: user disabled reminders for this version`;
    }

    if (!['y', 'yes', 'có', 'ghi đè'].includes(normalizedChoice)) {
      return `skip ${VARIABLE} v${VERSION}: user declined overwrite`;
    }
  }

  const data = {
  "version": "sha256:c1dec071ca211fee-vi-1",
  "places": [
    {
      "id": "continent",
      "name": "Đại Lục",
      "description": {
        "brief": "Đại lục thế giới chính",
        "detail": "Nút cấp trên chung của các thế lực, khu vực địa mạo và khu vực mạo hiểm"
      },
      "importance": 3
    },
    {
      "id": "augustium_empire",
      "name": "Đế Quốc Augustim",
      "parent": "continent",
      "keywords": [
        "Đế Quốc",
        "Augustim"
      ],
      "description": {
        "brief": "Bá quyền nhân loại ở bình nguyên phía đông",
        "detail": "Áp dụng chế độ hành tỉnh tập quyền trung ương, thống trị vùng bình nguyên cốt lõi phía đông và đối đầu lâu dài với Thú Tộc phía tây"
      },
      "importance": 3
    },
    {
      "id": "kalashlyas",
      "name": "Kalashlias",
      "parent": "continent",
      "keywords": [
        "Liên Minh Thú Tộc"
      ],
      "description": {
        "brief": "Liên minh Thú Tộc ở thảo nguyên phía tây",
        "detail": "Lấy du mục và liên minh bộ tộc làm nòng cốt, kiểm soát nhiều khu sinh thái gồm thảo nguyên, đất ngập nước, bồn địa và sa mạc"
      },
      "importance": 3
    },
    {
      "id": "nosgard_alliance",
      "name": "Liên Minh Northgard",
      "parent": "continent",
      "keywords": [
        "Liên Minh Bắc Cảnh"
      ],
      "description": {
        "brief": "Quốc gia phòng tuyến theo chế độ liên bang ở Bắc Cảnh",
        "detail": "Gồm nhiều công quốc và khu trực thuộc, nổi tiếng với hệ thống phòng thủ cực địa, phòng tuyến ven biển và các đô thị pháo đài"
      },
      "importance": 3
    },
    {
      "id": "sahra_federation",
      "name": "Liên Bang Sahra",
      "parent": "continent",
      "keywords": [
        "Sahra"
      ],
      "description": {
        "brief": "Liên bang thành bang trên Sa Hải Xích Kim phía nam",
        "detail": "Do các thành bang sa mạc và thế lực mặt tối hợp thành, chú trọng kỹ thuật công trình, thương mại và kiểm soát quân sự cường độ cao"
      },
      "importance": 3
    },
    {
      "id": "Elven_Throne",
      "name": "Vương Đình Elf",
      "parent": "continent",
      "keywords": [
        "Tinh Linh Vương Đình",
        "Vương Đình Tinh Linh"
      ],
      "description": {
        "brief": "Vòng sinh thái cốt lõi của Tinh Linh",
        "detail": "Nền văn minh rừng ma pháp cộng sinh cùng Thế Giới Thụ, bên trong phân chia nhiều khu vực trọng yếu theo chức năng và sinh thái"
      },
      "importance": 3
    },
    {
      "id": "vania",
      "name": "Thánh Quốc Dực Dân",
      "parent": "continent",
      "keywords": [
        "Thánh Quốc Dực Dân",
        "Vania"
      ],
      "description": {
        "brief": "Quốc gia thần quyền trên cao nguyên",
        "detail": "Đô thị cốt lõi của hệ thống thần quyền Dực dân, lễ chế nghiêm ngặt, sở hữu lực lượng vũ trang không trung và sức ảnh hưởng tôn giáo mạnh mẽ"
      },
      "importance": 3
    },
    {
      "id": "valentia_duchy",
      "name": "Công Quốc Valentia",
      "parent": "continent",
      "keywords": [
        "Valentia"
      ],
      "description": {
        "brief": "Công quốc giám sát địa thành và tuyến đường nam cảnh",
        "detail": "Lấy hệ thống pháo đài dọc sông Noir và kinh tế mạo hiểm làm trụ cột, đảm nhận nhiệm vụ quản lý các khu vực nguy hiểm cao ở phía nam"
      },
      "importance": 3
    },
    {
      "id": "bernes_circle",
      "name": "Pháp Hoàn Borens",
      "parent": "continent",
      "keywords": [
        "Pháp Hoàn",
        "Học Viện Ma Pháp"
      ],
      "description": {
        "brief": "Cơ quan ma pháp tự trị vùng duyên hải đông bắc",
        "detail": "Nổi tiếng với nghiên cứu, giáo dục và hệ thống công nghiệp ma pháp; giữ lập trường trung lập và giao lưu học thuật với nhiều thế lực"
      },
      "importance": 3
    },
    {
      "id": "solentis_kingdom",
      "name": "Vương Quốc Solentis",
      "parent": "continent",
      "keywords": [
        "Solentis"
      ],
      "description": {
        "brief": "Vương quốc song hạch vùng duyên hải đông nam",
        "detail": "Nhân loại và Hải tộc cùng trị vì, chú trọng cả thương mại cảng biển, ngành giải trí lẫn hệ thống hải phòng"
      },
      "importance": 3
    },
    {
      "id": "eternal_night_covenant",
      "name": "Vĩnh Dạ Minh Ước",
      "parent": "continent",
      "keywords": [
        "Minh Ước Huyết Tộc"
      ],
      "description": {
        "brief": "Chính thể Huyết Tộc ẩn thế liên quan đến Đầm Lầy Bi Minh",
        "detail": "Tác động đến thế giới nhân loại thông qua hệ thống phong địa và thân vương, hoạt động chính trị dựa vào mạng lưới cứ điểm bí mật"
      },
      "importance": 2
    },
    {
      "id": "undead_empire",
      "name": "Đế Quốc Vong Linh",
      "parent": "continent",
      "keywords": [
        "Hài Đô"
      ],
      "description": {
        "brief": "Thế lực Vong Linh gắn liền với Đầm Lầy Bi Minh",
        "detail": "Lấy khai phá vị diện và hệ thống vong linh pháp làm cốt lõi, duy trì các cứ điểm tiền tiêu tại thế giới chính"
      },
      "importance": 2
    },
    {
      "id": "borderland_country",
      "name": "Biên Thùy Chi Quốc",
      "parent": "continent",
      "keywords": [
        "DLC"
      ],
      "description": {
        "brief": "Quốc độ di tích DLC bị bao phủ bởi mưa ô uế",
        "detail": "Khu vực ô nhiễm và rủi ro cao, thời không và pháp tắc bên trong dị thường, độ khó thám hiểm phân tầng cao"
      },
      "importance": 2
    },
    {
      "id": "northern_frozen_sea",
      "name": "Bắc Hải Đống Kết",
      "parent": "continent",
      "keywords": [
        "Vùng Biển Cực Bắc"
      ],
      "description": {
        "brief": "Vùng biển cực bắc nằm giữa hai dải băng nguyên",
        "detail": "Quanh năm băng giá, điều kiện băng dày khắc nghiệt, tập trung xoáy nước khổng lồ, tuyến tàu phá băng và vùng biển cực kỳ nguy hiểm"
      },
      "importance": 2
    },
    {
      "id": "east_sea_routes",
      "name": "Khu Tuyến Hàng Hải Đông",
      "parent": "continent",
      "keywords": [
        "Tuyến Đường Biển Đông Nam"
      ],
      "description": {
        "brief": "Dải tuyến hàng hải chính ven biển phía đông và đông nam",
        "detail": "Dùng để kết nối các phương tiện đi biển và nút trên biển liên vương quốc, liên liên bang"
      },
      "importance": 1
    },
    {
      "id": "aesnia_province",
      "name": "Tỉnh Aethenia",
      "parent": "augustium_empire",
      "description": {
        "brief": "Hành tỉnh cốt lõi miền trung Đế Quốc",
        "detail": "Hành tỉnh nơi đặt thủ đô và trung tâm lễ chế"
      },
      "importance": 3
    },
    {
      "id": "viridis_province",
      "name": "Tỉnh Viridis",
      "parent": "augustium_empire",
      "description": {
        "brief": "Hành tỉnh vựa lương của Đế Quốc",
        "detail": "Đồng bằng và mạng lưới sông ngòi phát triển, đảm nhận nguồn cung lương thực chủ lực"
      },
      "importance": 2
    },
    {
      "id": "redhill_province",
      "name": "Tỉnh Hồng Khâu",
      "parent": "augustium_empire",
      "description": {
        "brief": "Hành tỉnh tài nguyên vùng đông bắc Đế Quốc",
        "detail": "Chủ yếu phát triển lâm nghiệp, chăn nuôi và nông nghiệp"
      },
      "importance": 2
    },
    {
      "id": "solair_province",
      "name": "Tỉnh Solair",
      "parent": "augustium_empire",
      "description": {
        "brief": "Hành tỉnh duyên hải đông nam Đế Quốc",
        "detail": "Phụ trách phòng thủ ven bờ và hỗ trợ thương mại duyên hải"
      },
      "importance": 2
    },
    {
      "id": "chiyuan_province",
      "name": "Tỉnh Trì Nguyên",
      "parent": "augustium_empire",
      "description": {
        "brief": "Hành tỉnh tiền tuyến phía tây Đế Quốc",
        "detail": "Tiền tuyến quân sự then chốt đối đầu với Liên Minh Thú Tộc"
      },
      "importance": 3
    },
    {
      "id": "bishuang_province",
      "name": "Tỉnh Bích Sương",
      "parent": "augustium_empire",
      "description": {
        "brief": "Hành tỉnh vùng núi tây bắc Đế Quốc",
        "detail": "Tài nguyên khoáng sản phong phú, khí hậu khô lạnh"
      },
      "importance": 2
    },
    {
      "id": "chenzhong_province",
      "name": "Tỉnh Thần Chung",
      "parent": "augustium_empire",
      "description": {
        "brief": "Hành tỉnh đầm mưa tây nam Đế Quốc",
        "detail": "Tài nguyên đầm lầy và rừng mưa dồi dào, hoạt động luyện kim và ma đạo sôi nổi"
      },
      "importance": 2
    },
    {
      "id": "aesgard",
      "name": "Aethergard",
      "parent": "aesnia_province",
      "keywords": [
        "Thành Phố Huy Quang",
        "Đế Đô"
      ],
      "description": {
        "brief": "Thủ đô Đế Quốc",
        "detail": "Thành phố trung tâm về chính trị, lễ chế và trật tự quân sự của Augustim"
      },
      "importance": 3
    },
    {
      "id": "white_stone_monastery",
      "name": "Bạch Thạch Tu Đạo Viện",
      "parent": "white_stone_town",
      "keywords": [
        "Bạch Thạch"
      ],
      "description": {
        "brief": "Cứ điểm tu đạo viện phía bắc thủ đô",
        "detail": "Cứ điểm tu đạo viện quan trọng trong phạm vi Trấn Bạch Thạch, cũng là nơi lưu giữ thánh di vật tôn giáo trọng yếu của Đế Quốc, có thể đi bộ tới từ trong trấn"
      },
      "importance": 2
    },
    {
      "id": "golden_valley_city",
      "name": "Thành Kim Cốc",
      "parent": "viridis_province",
      "description": {
        "brief": "Thành phố vựa lương cốt lõi của Đế Quốc",
        "detail": "Trung tâm thương mại kênh đào và dự trữ lương thực quy mô lớn"
      },
      "importance": 3
    },
    {
      "id": "windmill_town",
      "name": "Trấn Phong Xa",
      "parent": "redhill_province",
      "description": {
        "brief": "Thị trấn nổi tiếng với cối xay gió và bia mạch nha",
        "detail": "Nút địa phương có hoạt động nông nghiệp và ủ rượu sôi nổi trong Tỉnh Hồng Khâu"
      },
      "importance": 2
    },
    {
      "id": "red_leaf_town",
      "name": "Trấn Hồng Diệp",
      "parent": "chiyuan_province",
      "description": {
        "brief": "Thị trấn nút quan trọng giữa hoàng đô và tây cảnh",
        "detail": "Kiêm nhiệm chức năng tiếp tế, thương mại và hậu cần tiền tuyến"
      },
      "importance": 3
    },
    {
      "id": "ironforge_fortress",
      "name": "Ironforge",
      "parent": "chiyuan_province",
      "description": {
        "brief": "Pháo đài quân công tây cảnh Đế Quốc",
        "detail": "Kết hợp phòng ngự quân sự với công nghiệp luyện kim, là pháo đài nòng cốt chống lại Thú Tộc"
      },
      "importance": 3
    },
    {
      "id": "raven_port",
      "name": "Cảng Độ Nha",
      "parent": "solair_province",
      "description": {
        "brief": "Thị trấn cảng ven biển của Đế Quốc",
        "detail": "Nút thương mại vùng xám nơi cảng cá, buôn lậu và giao dịch tình báo cùng tồn tại"
      },
      "importance": 2
    },
    {
      "id": "mist_village",
      "name": "Thôn Mê Vụ",
      "parent": "chenzhong_province",
      "description": {
        "brief": "Ngôi làng biên giới trong sương mù dày đặc ở nam cảnh",
        "detail": "Bề ngoài là điểm đóng quân phòng thủ, ban đêm nhộn nhịp chợ đen và giao dịch cấm kỵ"
      },
      "importance": 2
    },
    {
      "id": "frostfall_city",
      "name": "Thành Sương Lâm",
      "parent": "bishuang_province",
      "description": {
        "brief": "Thành phố tỉnh lỵ của Tỉnh Bích Sương",
        "detail": "Trung tâm hành tỉnh kết hợp thương mại khai khoáng và chức năng giáo dục"
      },
      "importance": 2
    },
    {
      "id": "silver_creek_town",
      "name": "Trấn Ngân Khê",
      "parent": "bishuang_province",
      "description": {
        "brief": "Thị trấn nổi tiếng về chế tác đồ bạc",
        "detail": "Thủ công mỹ nghệ phát triển nhưng trả giá sinh thái rõ rệt, là nút quan trọng trên chuỗi khai thác luyện kim"
      },
      "importance": 2
    },
    {
      "id": "holy_sun_town",
      "name": "Trấn Thánh Nhật",
      "parent": "bishuang_province",
      "description": {
        "brief": "Một trong các thị trấn trực thuộc Tỉnh Bích Sương",
        "detail": "Nằm ở dải rìa tây bắc Đế Quốc, đảm nhận chức năng cư trú và tiếp tế khu vực"
      },
      "importance": 1
    },
    {
      "id": "binger_town",
      "name": "Trấn Băng Nga",
      "parent": "bishuang_province",
      "description": {
        "brief": "Thị trấn phía bắc Tỉnh Bích Sương",
        "detail": "Nút tiếp tế quy mô nhỏ trên tuyến tài nguyên vùng núi và hàn đới"
      },
      "importance": 1
    },
    {
      "id": "imperial_merchant_ship",
      "name": "Thương Thuyền",
      "parent": "east_sea_routes",
      "keywords": [
        "Thương Thuyền Đế Quốc"
      ],
      "description": {
        "brief": "Tàu buôn đang hành hải trên biển",
        "detail": "Thuộc nút giao thông động, không đại diện cho địa điểm đất liền cố định"
      },
      "importance": 1
    },
    {
      "id": "kalash_tianjing_wetland",
      "name": "Thấp Địa Thiên Kính Hồ",
      "parent": "kalashlyas",
      "description": {
        "brief": "Khu đất ngập nước tây nam của Thú Tộc",
        "detail": "Mạng lưới sông dày đặc, nông ngư song hành, là vùng cai trị của Vinh Nguyên Vương Triều"
      },
      "importance": 2
    },
    {
      "id": "kalash_hengfeng_grassland",
      "name": "Thảo Nguyên Hằng Phong",
      "parent": "kalashlyas",
      "description": {
        "brief": "Khu chăn thả lớn phía đông của Thú Tộc",
        "detail": "Giáp ranh biên giới Đế Quốc, là dải đất thường xuyên xảy ra va chạm giữa Thú Tộc và Đế Quốc"
      },
      "importance": 3
    },
    {
      "id": "kalash_fengyu_grassland",
      "name": "Phong Ngữ Thảo Nguyên",
      "parent": "kalashlyas",
      "description": {
        "brief": "Dải thảo nguyên trung nam của Thú Tộc",
        "detail": "Nhiều bộ tộc sống rải rác, sinh thái đa dạng, dải địa bàn trải rộng"
      },
      "importance": 2
    },
    {
      "id": "kalash_storm_desert",
      "name": "Bạo Phong Sa Mạc",
      "parent": "kalashlyas",
      "description": {
        "brief": "Khu khô hạn miền trung của Thú Tộc",
        "detail": "Khu vực đặt Tuần Thiên Vương Đình, giàu ma khoáng và ma tinh"
      },
      "importance": 2
    },
    {
      "id": "kalash_dragon_spine",
      "name": "Sơn Mạch Long Tích",
      "parent": "kalashlyas",
      "description": {
        "brief": "Dãy núi nguy hiểm cao vùng tây bắc của Thú Tộc",
        "detail": "Vừa là rào chắn địa hình vừa có đặc trưng phân bố ma vật cấp nguy hiểm cao"
      },
      "importance": 2
    },
    {
      "id": "exile_land",
      "name": "Phóng Trục Chi Địa",
      "parent": "continent",
      "keywords": [
        "Vùng Đất Man Hoang"
      ],
      "description": {
        "brief": "Khu hoang nguyên rìa thảo nguyên",
        "detail": "Thường là dải đất ngoại biên cho xung đột bộ tộc, lưu đày và hoạt động mạo hiểm"
      },
      "importance": 1
    },
    {
      "id": "yinfeng_pass",
      "name": "Ẩn Phong Quan",
      "parent": "kalash_hengfeng_grassland",
      "description": {
        "brief": "Cửa ải trên tuyến đường huyết mạch thảo nguyên",
        "detail": "Đảm nhận chức năng cảnh giới biên giới và kiểm soát thông hành"
      },
      "importance": 2
    },
    {
      "id": "sky_patrol_beast_court",
      "name": "Tuần Thiên Cự Thú / Tuần Thiên Vương Đình",
      "parent": "kalash_storm_desert",
      "keywords": [
        "Tuần Thiên Vương Đình",
        "Tuần Thiên Cự Thú"
      ],
      "description": {
        "brief": "Trung tâm chính trị và thương mại của Thú Tộc",
        "detail": "Vương đình dựng trên lưng cự thú, mang cả ý nghĩa biểu tượng lẫn chức năng thống trị thực tế"
      },
      "importance": 3
    },
    {
      "id": "beast_claw_lake",
      "name": "Hồ Thú Trảo",
      "parent": "kalash_fengyu_grassland",
      "description": {
        "brief": "Hồ nước trong dải thảo nguyên",
        "detail": "Nút thủy vực nằm trong khu vực hoạt động của Thú Tộc"
      },
      "importance": 1
    },
    {
      "id": "stone_amaryllis_city",
      "name": "Thành Thạch Toán",
      "parent": "rat_kingdom",
      "description": {
        "brief": "Thành phố gắn với Vương Quốc Thử Tộc",
        "detail": "Thành phố thuộc thế lực nhánh của Liên Minh Thú Tộc, nằm ở khu vực phía tây dãy núi"
      },
      "importance": 2
    },
    {
      "id": "frozen_north_icefield",
      "name": "Băng Nguyên Vĩnh Đông (Bắc)",
      "parent": "northern_frozen_sea",
      "keywords": [
        "Phía Bắc Băng Nguyên Vĩnh Đông"
      ],
      "description": {
        "brief": "Đoạn bắc của băng nguyên cực bắc",
        "detail": "Khu vực giá rét nguy hiểm cao, cả môi trường lẫn mối đe dọa ma vật đều cực đoan"
      },
      "importance": 2
    },
    {
      "id": "frozen_south_icefield",
      "name": "Vĩnh Đống Băng Nguyên (Nam)",
      "parent": "northern_frozen_sea",
      "keywords": [
        "Phía Nam Vĩnh Đống Băng Nguyên"
      ],
      "description": {
        "brief": "Đoạn nam của băng nguyên cực bắc",
        "detail": "Dải băng nguyên nguy hiểm cao nối liền với đoạn bắc"
      },
      "importance": 2
    },
    {
      "id": "whisper_conifer_belt",
      "name": "Vành Đai Đê Ngữ Châm Diệp Lâm",
      "parent": "nosgard_alliance",
      "keywords": [
        "Rừng Đê Ngữ Châm Diệp"
      ],
      "description": {
        "brief": "Vành đai chuyển tiếp rừng lá kim Bắc Cảnh",
        "detail": "Vùng đệm rừng ôn hàn nằm giữa băng nguyên và khu đô thị"
      },
      "importance": 1
    },
    {
      "id": "crownbreak_ridge",
      "name": "Băng Tích Toái Miện",
      "parent": "nosgard_alliance",
      "description": {
        "brief": "Dãy núi hiểm trở phía tây Northgard",
        "detail": "Bình phong phía tây của liên minh, ngăn cách nhiều địa khối ở Bắc Cảnh"
      },
      "importance": 3
    },
    {
      "id": "longnight_realm",
      "name": "Trường Dạ Chi Cảnh",
      "parent": "nosgard_alliance",
      "description": {
        "brief": "Địa khối tây bắc Northgard",
        "detail": "Kết nối với các nút tiền tuyến như Trường Viên Vĩnh Dạ và Pháo Đài Vãn Ca"
      },
      "importance": 2
    },
    {
      "id": "cloudrest_basin",
      "name": "Vân Tức Bồn Địa",
      "parent": "nosgard_alliance",
      "description": {
        "brief": "Địa khối trung tây Northgard",
        "detail": "Khu bồn địa cốt lõi nơi phân bố Thành Bạch Diệu và các cơ sở học thuật"
      },
      "importance": 2
    },
    {
      "id": "frostleaf_forest",
      "name": "Rừng Sương Diệp",
      "parent": "nosgard_alliance",
      "description": {
        "brief": "Địa khối vùng rừng Northgard",
        "detail": "Khu vực đặt Thành Lâm Ca, tiếp giáp nhiều địa khối khác"
      },
      "importance": 2
    },
    {
      "id": "rimecoast",
      "name": "Vụ Tùng Hải Ngạn",
      "parent": "nosgard_alliance",
      "description": {
        "brief": "Địa khối duyên hải Northgard",
        "detail": "Trung tâm cảng biển kết nối Nội Thương Bạch Hải với đất liền"
      },
      "importance": 2
    },
    {
      "id": "gilded_fertile_land",
      "name": "Ốc Thổ Lưu Kim",
      "parent": "nosgard_alliance",
      "description": {
        "brief": "Địa khối nông sản đông nam Northgard",
        "detail": "Nối liền Bán Đảo Phong Thiết, tập trung nhiều thị trấn và vùng nông nghiệp"
      },
      "importance": 2
    },
    {
      "id": "windcut_peninsula",
      "name": "Bán Đảo Phong Thiết",
      "parent": "nosgard_alliance",
      "description": {
        "brief": "Địa khối bán đảo phía đông Northgard",
        "detail": "Khu vực phân bố chủ yếu của Cảng Bạch, Cảng Sương Kính, Pháo Đài Phong Thiết và Pháo Đài Long Hống"
      },
      "importance": 3
    },
    {
      "id": "pale_sea_inner",
      "name": "Nội Thương Bạch Hải",
      "parent": "pale_sea",
      "description": {
        "brief": "Nội hải của Northgard",
        "detail": "Nằm ở vùng biển trung tâm liên minh, kết nối nhiều cảng và nút tàu thuyền"
      },
      "importance": 2
    },
    {
      "id": "longnight_wall",
      "name": "Trường Viên Vĩnh Dạ",
      "parent": "longnight_realm",
      "description": {
        "brief": "Tường thành phòng tuyến khổng lồ ở Bắc Cảnh",
        "detail": "Một trong những hạt nhân của hệ thống phòng ngự tận cùng tây bắc liên minh"
      },
      "importance": 3
    },
    {
      "id": "elegy_fort",
      "name": "Pháo Đài Vãn Ca",
      "parent": "longnight_realm",
      "description": {
        "brief": "Thành pháo đài phía tây Trường Dạ Chi Cảnh",
        "detail": "Trung tâm đồn trú tiền tuyến chống lại các mối đe dọa từ Bắc Cảnh"
      },
      "importance": 3
    },
    {
      "id": "baiyao_city",
      "name": "Thành Bạch Diệu",
      "parent": "cloudrest_basin",
      "description": {
        "brief": "Thành phố cốt lõi của Vân Tức Bồn Địa",
        "detail": "Một trong các nút chính vụ và học thuật của liên minh"
      },
      "importance": 3
    },
    {
      "id": "forestsong_city",
      "name": "Thành Lâm Ca",
      "parent": "frostleaf_forest",
      "description": {
        "brief": "Đô thị cốt lõi của Rừng Sương Diệp",
        "detail": "Nút dân sinh, lâm nghiệp và phòng thủ của khu rừng"
      },
      "importance": 2
    },
    {
      "id": "grayrock_town",
      "name": "Trấn Hôi Nham",
      "parent": "gilded_fertile_land",
      "description": {
        "brief": "Thị trấn rìa nam Ốc Thổ Lưu Kim",
        "detail": "Cứ điểm kết hợp đặc tính vùng đồi ngoại biên và pháo đài"
      },
      "importance": 2
    },
    {
      "id": "ambergard",
      "name": "Ambergard",
      "parent": "gilded_fertile_land",
      "description": {
        "brief": "Thành phố cốt lõi của Ốc Thổ Lưu Kim",
        "detail": "Thành bang hỗn hợp nông thương, đảm nhận chức năng kinh tế và hành chính khu vực"
      },
      "importance": 2
    },
    {
      "id": "windcut_fort",
      "name": "Pháo Đài Phong Thiết",
      "parent": "windcut_peninsula",
      "description": {
        "brief": "Pháo đài eo đất trên bán đảo",
        "detail": "Nút quân sự kiểm soát tuyến đường đầu nam bán đảo"
      },
      "importance": 3
    },
    {
      "id": "dragonroar_fortress",
      "name": "Pháo Đài Long Hống",
      "parent": "windcut_peninsula",
      "description": {
        "brief": "Pháo đài Long Duệ trên cao địa bán đảo",
        "detail": "Kiêm nhiệm biểu tượng tôn giáo / thí luyện và chức năng phòng thủ quân sự"
      },
      "importance": 2
    },
    {
      "id": "frostmirror_port",
      "name": "Cảng Sương Kính",
      "parent": "windcut_peninsula",
      "keywords": [
        "Thành Phố Cảng Sương Kính"
      ],
      "description": {
        "brief": "Thành phố quân cảng trên bán đảo",
        "detail": "Đóng tàu, quân cảng và chức năng hành chính thương mại đều trọng yếu"
      },
      "importance": 3
    },
    {
      "id": "white_port",
      "name": "Cảng Bạch",
      "parent": "windcut_peninsula",
      "keywords": [
        "Thành Phố Cảng Bạch"
      ],
      "description": {
        "brief": "Cảng đoạn bắc bán đảo",
        "detail": "Nút đánh bắt, hàng hải và giao thương vùng biển biên"
      },
      "importance": 2
    },
    {
      "id": "rimeferry_city",
      "name": "Lẫm Phong Độ",
      "parent": "rimecoast",
      "keywords": [
        "Thành Phố Lẫm Phong Độ"
      ],
      "description": {
        "brief": "Thành phố cảng cốt lõi của Vụ Tùng Hải Ngạn",
        "detail": "Nút then chốt về vận tải ven bờ và phòng thủ của liên minh"
      },
      "importance": 2
    },
    {
      "id": "north_inner_sea_ship",
      "name": "Thuyền Nội Hải Bắc Cảnh",
      "parent": "pale_sea_inner",
      "description": {
        "brief": "Tàu thuyền hành hải trên Nội Thương Bạch Hải",
        "detail": "Nút giao thông đường biển động"
      },
      "importance": 1
    },
    {
      "id": "icebreaker_ship",
      "name": "Thuyền Phá Băng",
      "parent": "northern_frozen_sea",
      "description": {
        "brief": "Phương tiện phá băng vùng biển cực hàn",
        "detail": "Nút hàng hải quân sự / hậu cần phục vụ khu vực băng dày"
      },
      "importance": 1
    },
    {
      "id": "mage_warship",
      "name": "Ma Đạo Chiến Thuyền",
      "parent": "east_sea_routes",
      "description": {
        "brief": "Chiến hạm vận hành bằng động lực ma đạo",
        "detail": "Nút giao thông quân sự động trên biển"
      },
      "importance": 1
    },
    {
      "id": "great_whirlpool",
      "name": "Cự Đại Toàn Qua",
      "parent": "northern_frozen_sea",
      "keywords": [
        "Thiên Khung Qua Lưu"
      ],
      "description": {
        "brief": "Xoáy nước dị thường ở vùng biển cực bắc",
        "detail": "Mắt biển nguy hiểm cao nằm giữa hai dải băng nguyên, mang cả truyền thuyết lẫn dị thường ma pháp"
      },
      "importance": 2
    },
    {
      "id": "sahra_oasis_citystates",
      "name": "Khu Thành Bang Ốc Đảo",
      "parent": "sahra_federation",
      "description": {
        "brief": "Dải đất cốt lõi của văn minh Sahra",
        "detail": "Khu vực tập trung trung tâm thương nghiệp, công nghiệp và chính trị"
      },
      "importance": 3
    },
    {
      "id": "sahra_endless_desert",
      "name": "Sa Hải Xích Kim",
      "parent": "sahra_federation",
      "description": {
        "brief": "Khu vực biển cát chủ thể của liên bang",
        "detail": "Nóng bức khô hạn, tài nguyên và rủi ro song hành, là bối cảnh cốt lõi của hệ thống sinh tồn liên bang"
      },
      "importance": 3
    },
    {
      "id": "sahra_eagle_mountains",
      "name": "Sơn Mạch Ưng",
      "parent": "sahra_federation",
      "description": {
        "brief": "Dải núi quân sự ở rìa sa mạc",
        "detail": "Địa hình hiểm trở, là bình phong khu cấm quân sự và cửa ngõ dẫn vào thủ đô mặt tối"
      },
      "importance": 2
    },
    {
      "id": "sahra_eastern_coast",
      "name": "Khu Hải Ngạn Phía Đông",
      "parent": "sahra_federation",
      "description": {
        "brief": "Dải duyên hải phía đông Sahra",
        "detail": "Tập trung cảng biển và các ngành công nghiệp kỹ thuật liên quan đến tài nguyên nước"
      },
      "importance": 2
    },
    {
      "id": "azhar_city",
      "name": "Azhar",
      "parent": "sahra_oasis_citystates",
      "keywords": [
        "Liên Bang Sahra - Azhar"
      ],
      "description": {
        "brief": "Thủ đô bề nổi và đô thị giải trí của Sahra",
        "detail": "Lấy đấu trường giác đấu, sự giàu có và tiêu dùng nghệ thuật làm bối cảnh tự sự cốt lõi"
      },
      "importance": 3
    },
    {
      "id": "bayt_nar",
      "name": "Bait · Nar",
      "parent": "sahra_oasis_citystates",
      "description": {
        "brief": "Trung tâm công trình và học thuật của liên bang",
        "detail": "Nổi danh với học viện công trình, nghiên cứu kỹ thuật và hệ thống thợ thủ công"
      },
      "importance": 2
    },
    {
      "id": "dar_suq",
      "name": "Dar Suk",
      "parent": "sahra_oasis_citystates",
      "description": {
        "brief": "Nút quân sự và buôn bán nô lệ của liên bang",
        "detail": "Toàn thành thị mang tính quân sự hóa cao, đề cao vũ lực và cướp đoạt tài nguyên"
      },
      "importance": 2
    },
    {
      "id": "amulet_city",
      "name": "Alamut",
      "parent": "sahra_eagle_mountains",
      "keywords": [
        "Alamut",
        "Sơn Mạch Ưng - Alamut"
      ],
      "description": {
        "brief": "Điểm tương ứng thủ đô mặt tối của Sahra",
        "detail": "Thánh địa sát thủ ẩn mình trong dãy núi, đảm nhận vai trò đầu mối mạng lưới tình báo và ám sát"
      },
      "importance": 2
    },
    {
      "id": "bahar_port",
      "name": "Cảng Bahar",
      "parent": "sahra_eastern_coast",
      "description": {
        "brief": "Thành bang cảng biển phía đông Sahra",
        "detail": "Cảng kỹ thuật ven biển nơi hạm đội và cơ sở chưng cất nước cùng tồn tại"
      },
      "importance": 2
    },
    {
      "id": "Eastern_Forested_Mountain_Region",
      "name": "Khu Vực Sơn Lâm Phía Đông",
      "parent": "Elven_Throne",
      "keywords": [
        "Sơn Lâm Phía Đông",
        "Thế Giới Thụ"
      ],
      "description": {
        "brief": "Nơi tọa lạc của Thế Giới Thụ",
        "detail": "Vùng núi có rừng rậm thâm u và sum suê nhất trong lãnh thổ, cũng là trung tâm tín ngưỡng và truyền thống cổ xưa của Tinh Linh; các dãy núi trùng điệp, thung lũng sâu và đại thụ vây quanh Thế Giới Thụ tạo nên biển rừng rộng lớn"
      },
      "importance": 3
    },
    {
      "id": "Nordre_grensesone",
      "name": "Vành Đai Biên Giới Phía Bắc",
      "parent": "Elven_Throne",
      "keywords": [
        "Biên Giới Phía Bắc"
      ],
      "description": {
        "brief": "Vành Đai Biên Giới Phía Bắc",
        "detail": "Chủ yếu là rừng thưa, đồng cỏ ẩm và đồi nhỏ rải rác, là vùng đệm chuyển tiếp từ Thấp Địa Thiên Kính Hồ vào môi trường nội địa"
      },
      "importance": 2
    },
    {
      "id": "elven_luminous_grove",
      "name": "Thước Lộ Lâm Gian",
      "parent": "Elven_Throne",
      "description": {
        "brief": "Khu rừng sương mù đông bắc của Tinh Linh",
        "detail": "Nơi sinh sống của Yêu Tinh Cánh Sáng, mang đặc trưng sinh thái và huyễn cảnh rõ nét"
      },
      "importance": 2
    },
    {
      "id": "Central_Plain_area",
      "name": "Khu Vực Bình Nguyên Trung Ương",
      "parent": "Elven_Throne",
      "description": {
        "brief": "Khu đô thị trung tâm của Vương Đình Tinh Linh",
        "detail": "Vùng đất trống liền mạch rộng lớn nhất trong lãnh thổ, cây cối phân bố thành từng mảng, là nơi dân cư, đường sá và nông nghiệp dễ tập trung nhất"
      },
      "importance": 3
    },
    {
      "id": "Western_Strait",
      "name": "Hải Hiệp Phía Tây",
      "parent": "Elven_Throne",
      "keywords": [
        "Hải Hiệp Phía Tây"
      ],
      "description": {
        "brief": "Dãy núi vùng cấm tây bắc của Tinh Linh",
        "detail": "Chủ yếu là núi thấp, đồi và các mảng rừng thưa, địa thế thu hẹp dần từ bình nguyên trung ương ra bờ biển, là dải chuyển tiếp quan trọng từ nội địa ra Hải Hiệp Phía Tây"
      },
      "importance": 2
    },
    {
      "id": "Lutetia",
      "name": "Lutetia",
      "parent": "Central_Plain_area",
      "keywords": [
        "Lutetia"
      ],
      "description": {
        "brief": "Quần thể kiến trúc thủ đô của Vương Đình Tinh Linh",
        "detail": "Nơi đặt song cung đình của Vương Đình Tinh Linh, đầu mối chính trị, áo thuật và lễ pháp của bán đảo, trái tim của Khu Vực Bình Nguyên Trung Ương"
      },
      "importance": 3
    },
    {
      "id": "novar_river",
      "name": "Sông Noir",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Con sông cốt lõi của nam cảnh",
        "detail": "Khung xương vận tải đường thủy quan trọng kết nối Valentia với các khu vực lân cận"
      },
      "importance": 2
    },
    {
      "id": "endless_tree_sea",
      "name": "Thụ Hải Vô Tận",
      "parent": "continent",
      "description": {
        "brief": "Khu mạo hiểm rừng mưa siêu khổng lồ",
        "detail": "Mật độ sinh vật cao, sinh thái phức tạp, bên trong gồm tiền tiêu trạm, doanh trại, khu thí nghiệm và các khu vực con nguy hiểm cao ở tầng sâu; tuyến đường bên ngoài nên ưu tiên nối tới cứ điểm cụ thể thay vì lấy cả biển cây làm điểm cuối nội bộ"
      },
      "importance": 2
    },
    {
      "id": "eternal_silent_forest",
      "name": "Vĩnh Tịch Lôi Lâm",
      "parent": "endless_tree_sea",
      "keywords": [
        "Rừng Vĩnh Tịch"
      ],
      "description": {
        "brief": "Khu rừng cực kỳ nguy hiểm ở nam cảnh",
        "detail": "Dải rừng sâu nơi sinh thái hắc ám và dị thường nguy hiểm cao cùng tồn tại"
      },
      "importance": 2
    },
    {
      "id": "blackmarsh_town",
      "name": "Trấn Hắc Chiểu",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Thị trấn cửa ngõ rìa đất ngập nước và hoang mạc",
        "detail": "Thị trấn chuyển tiếp kiêm chức năng giao dịch chợ đen và vận chuyển liên địa mạo"
      },
      "importance": 2
    },
    {
      "id": "first_outpost",
      "name": "Tiền Tiêu Trạm Đệ Nhất",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Trạm tiền tiêu tuyến đầu ở rìa Thụ Hải",
        "detail": "Nút phòng tuyến quan trọng chống lại ma vật từ Thụ Hải"
      },
      "importance": 2
    },
    {
      "id": "black_outpost",
      "name": "Cứ Điểm Hắc Sắc",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Điểm doanh trại phía trong Thụ Hải",
        "detail": "Doanh trại ngột ngạt nằm ở phía trong Thụ Hải Vô Tận, là nút săn bắn và đóng quân tạm thời sau khi tiến sâu vào biển cây, có thể tiếp tục chuyển hướng sang Cứ Điểm Bạch Sắc và các điểm sâu hơn"
      },
      "importance": 1
    },
    {
      "id": "white_outpost",
      "name": "Cứ Điểm Bạch Sắc",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Điểm doanh trại phía trong Thụ Hải",
        "detail": "Cứ điểm rủi ro cao nằm sâu hơn trong Thụ Hải Vô Tận, bề ngoài thánh khiết nhưng sinh thái chí mạng, có thể làm điểm dừng chân để đi tiếp tới Trấn Hắc Chiểu và các nút nội khu lân cận"
      },
      "importance": 1
    },
    {
      "id": "ecosystem_bottle",
      "name": "Sinh Thái Bình",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Khu thí nghiệm nguy hiểm cao ở tầng sâu Thụ Hải",
        "detail": "Khu thí nghiệm nguy hiểm cao ở tầng sâu phía nam Thụ Hải Vô Tận, sinh thái sinh vật khổng lồ được duy trì bằng thí nghiệm cấm kỵ, độ ổn định kém và có thể tiến sâu thêm về hướng Vĩnh Tịch Lôi Lâm"
      },
      "importance": 2
    },
    {
      "id": "wailing_swamp",
      "name": "Đầm Lầy Bi Minh",
      "parent": "eternal_night_covenant",
      "description": {
        "brief": "Đầm lầy tử thần nguy hiểm cao ở nam cảnh",
        "detail": "Khu vực nguy hiểm cốt lõi gắn kết sâu sắc với Vĩnh Dạ Minh Ước và nhiều tuyến tự sự Vong Linh"
      },
      "importance": 3
    },
    {
      "id": "city_of_bones",
      "name": "Hài Cốt Chi Đô",
      "parent": "undead_empire",
      "keywords": [
        "Hài Hưởng Chi Đô"
      ],
      "description": {
        "brief": "Thành di tích Vong Linh sâu trong Đầm Lầy Bi Minh",
        "detail": "Tiền tiêu then chốt để vị diện Vong Linh quay trở lại thế giới chính, ẩn chứa dị thường vị diện nguy hiểm cao"
      },
      "importance": 3
    },
    {
      "id": "starshard_archipelago",
      "name": "Quần Đảo Toái Tinh",
      "parent": "solentis_kingdom",
      "description": {
        "brief": "Quần đảo di tích nguy hiểm cao ở vùng biển ngoài phía đông",
        "detail": "Di tích văn minh đại dương thất lạc cùng tồn tại với hệ sinh thái cực kỳ nguy hiểm"
      },
      "importance": 2
    },
    {
      "id": "abyssal_nest",
      "name": "Tuyệt Vọng Chi Sào",
      "parent": "continent",
      "description": {
        "brief": "Khu vực chung yên núi lửa cực kỳ nguy hiểm",
        "detail": "Dải tai ách cấp độ chưa rõ đặc trưng bởi nhiệt độ cực cao, kịch độc và sinh thái hủy diệt"
      },
      "importance": 2
    },
    {
      "id": "solentis_silvermoon_core",
      "name": "Khu Hạch Tâm Ngân Nguyệt Loan",
      "parent": "solentis_kingdom",
      "description": {
        "brief": "Vịnh biển cốt lõi về chính trị và thương mại của Solentis",
        "detail": "Nơi tập trung thủ đô và các nút giao thương giá trị cao"
      },
      "importance": 3
    },
    {
      "id": "solentis_storm_strait_line",
      "name": "Phòng Tuyến Nộ Đào Hải Hiệp",
      "parent": "solentis_kingdom",
      "description": {
        "brief": "Dải hải phòng đầu nam của Solentis",
        "detail": "Đá ngầm dày đặc, lấy cụm pháo đài như Pháo Đài Phong Bạo làm nòng cốt"
      },
      "importance": 3
    },
    {
      "id": "solentis_alluvial_plain",
      "name": "Đại Bình Nguyên Xung Tích",
      "parent": "solentis_kingdom",
      "description": {
        "brief": "Đồng bằng nông sản nội địa của Solentis",
        "detail": "Khu vực cung ứng lương thực cốt lõi hình thành nhờ phù sa sông bồi tụ"
      },
      "importance": 2
    },
    {
      "id": "solentis_offshore_islands",
      "name": "Khu Ngoại Hải Đảo Liên",
      "parent": "solentis_kingdom",
      "description": {
        "brief": "Khu chuỗi đảo phía đông Solentis",
        "detail": "Vừa có vùng sản xuất ngọc trai, tiền tiêu vừa tồn tại các vùng biển rủi ro cao"
      },
      "importance": 2
    },
    {
      "id": "pearl_bay",
      "name": "Vịnh Trân Châu",
      "parent": "solentis_offshore_islands",
      "description": {
        "brief": "Đô thị giải trí của Solentis",
        "detail": "Nổi tiếng với sòng bạc, đời sống về đêm và tiêu dùng liên khu vực"
      },
      "importance": 3
    },
    {
      "id": "stormkeep",
      "name": "Pháo Đài Phong Bạo",
      "parent": "solentis_storm_strait_line",
      "description": {
        "brief": "Pháo đài hải quân của Solentis",
        "detail": "Pháo đài cốt lõi và căn cứ hạm đội trên phòng tuyến biển đầu nam"
      },
      "importance": 3
    },
    {
      "id": "tide_throne",
      "name": "Vương Tọa Triều Tịch",
      "parent": "solentis_silvermoon_core",
      "description": {
        "brief": "Thủ đô của Solentis",
        "detail": "Đô thành bán ngập dựng trên hài cốt hải long, trung tâm đồng trị giữa nhân loại và Hải tộc"
      },
      "importance": 3
    },
    {
      "id": "silversail_city",
      "name": "Thành Ngân Phàm",
      "parent": "solentis_silvermoon_core",
      "description": {
        "brief": "Trung tâm thương mại của Solentis",
        "detail": "Cảng nước sâu thuận lợi và nút thương mại tự do cốt lõi"
      },
      "importance": 3
    },
    {
      "id": "glazed_town",
      "name": "Trấn Lưu Ly",
      "parent": "solentis_alluvial_plain",
      "description": {
        "brief": "Thị trấn thủ công thủy tinh thủy triều",
        "detail": "Nút quy mô vừa nổi tiếng với kiến trúc và đồ thủ công thủy tinh thủy triều"
      },
      "importance": 2
    },
    {
      "id": "aroma_port",
      "name": "Cảng Hương Phân",
      "parent": "solentis_alluvial_plain",
      "description": {
        "brief": "Cảng trung chuyển hương liệu ma pháp",
        "detail": "Nơi giao thương hương liệu, hàng hóa gây ảo giác và giao dịch vùng xám cùng tồn tại"
      },
      "importance": 2
    },
    {
      "id": "sea_taming_dam",
      "name": "Đập Trấn Hải",
      "parent": "solentis_storm_strait_line",
      "keywords": [
        "Sơn Mạch Ưng - Đập Trấn Hải"
      ],
      "description": {
        "brief": "Thân đập phòng ngự khổng lồ nơi cửa biển",
        "detail": "Công trình chiến lược kiêm nhiệm điều tiết thủy lợi và áp chế hải phòng"
      },
      "importance": 2
    },
    {
      "id": "magi_passenger_ship",
      "name": "Khách Thuyền Ma Đạo",
      "parent": "east_sea_routes",
      "description": {
        "brief": "Tàu ma đạo hướng về Vịnh Trân Châu",
        "detail": "Nút giao thông động, không xem là thị trấn hay cứ điểm cố định"
      },
      "importance": 1
    },
    {
      "id": "snow_under_cabin",
      "name": "Tiểu Ốc Tuyết Hạ",
      "parent": "northern_frozen_sea",
      "description": {
        "brief": "Cứ điểm cô lập trong vùng cực hàn",
        "detail": "Điểm cư trú đơn lẻ nằm sâu trong rừng tuyết Bắc Cảnh"
      },
      "importance": 1
    },
    {
      "id": "bibilabo",
      "name": "Bibila",
      "parent": "deer_cry_fjord",
      "description": {
        "brief": "Khu văn minh khép kín chưa khai triển hết thiết lập",
        "detail": "Hiện chỉ có mô tả sơ lược, giữ làm khu vực khép kín nguy hiểm thấp chờ bổ sung thiết lập sau"
      },
      "importance": 1
    },
    {
      "id": "dragon_well",
      "name": "Cự Long Chi Tỉnh",
      "parent": "continent",
      "keywords": [
        "Thông Đạo Vị Diện"
      ],
      "description": {
        "brief": "Thông đạo nguy hiểm cao kết nối Vị Diện Titan",
        "detail": "Mang tính chất liên vị diện, chủ yếu dùng làm nút giao thông / xâm nhập đặc biệt"
      },
      "importance": 2
    },
    {
      "id": "dragon_rest_land",
      "name": "Long Miên Chi Địa",
      "parent": "kalash_dragon_spine",
      "description": {
        "brief": "Khu vực cực kỳ nguy hiểm trong Sơn Mạch Long Tích",
        "detail": "Vùng cấm địa rủi ro cực cao liên quan đến long loại hoặc di tồn viễn cổ"
      },
      "importance": 2
    },
    {
      "id": "vania_holy_capital",
      "name": "Thánh Đô Vania",
      "parent": "vania",
      "description": {
        "brief": "Khu thành chính Thánh Đô của Dực dân",
        "detail": "Khu vực tập trung trật tự thần quyền Vania và các hoạt động lễ chế cốt lõi"
      },
      "importance": 2
    },
    {
      "id": "vania_foothill_settlement",
      "name": "Sơn Cước Tụ Tập Địa",
      "parent": "vania",
      "description": {
        "brief": "Điểm tụ tập mặt đất dưới chân Thánh Đô",
        "detail": "Nút mặt đất phục vụ người hành hương và hoạt động tiếp tế"
      },
      "importance": 1
    },
    {
      "id": "fogcrystal_port",
      "name": "Cảng Vụ Tinh",
      "parent": "bernes_circle",
      "description": {
        "brief": "Thành phố cảng chính của Pháp Hoàn Borens",
        "detail": "Đầu mối hải cảng cho giao thương đối ngoại và trao đổi học thuật của Pháp Hoàn"
      },
      "importance": 2
    },
    {
      "id": "bernes_nexus",
      "name": "Xu Nữu Borens",
      "parent": "bernes_circle",
      "description": {
        "brief": "Trung tâm thí nghiệm và quản trị của Pháp Hoàn",
        "detail": "Nút trung tâm cho thí nghiệm luân phiên của Tam Viện và điều phối quản trị"
      },
      "importance": 2
    },
    {
      "id": "white_stone_town",
      "name": "Trấn Bạch Thạch",
      "parent": "aesnia_province",
      "description": {
        "brief": "Thị trấn trực thuộc Tỉnh Aethenia",
        "detail": "Nút thị trấn nhân loại nằm ở phía bắc vùng thủ đô, quản lý Bạch Thạch Tu Đạo Viện, là điểm dừng chân hướng bắc trước khi lên Băng Tích Toái Miện"
      },
      "importance": 1
    },
    {
      "id": "duskwood_city",
      "name": "Thành Mộ Lâm",
      "parent": "redhill_province",
      "description": {
        "brief": "Tỉnh lỵ của Tỉnh Hồng Khâu",
        "detail": "Thành phố đầu mối tập trung tài nguyên lâm nghiệp và nông nghiệp"
      },
      "importance": 2
    },
    {
      "id": "cuiting_city",
      "name": "Thành Thúy Đình",
      "parent": "solair_province",
      "description": {
        "brief": "Tỉnh lỵ của Tỉnh Solair",
        "detail": "Thành phố nông thương và hỗ trợ duyên hải ở vùng đông nam"
      },
      "importance": 2
    },
    {
      "id": "clocktower_city",
      "name": "Thành Tháp Đồng Hồ",
      "parent": "chenzhong_province",
      "description": {
        "brief": "Tỉnh lỵ của Tỉnh Thần Chung",
        "detail": "Trung tâm nghiên cứu và giáo dục ma đạo vùng tây nam"
      },
      "importance": 2
    },
    {
      "id": "tianfrost_kingdom",
      "name": "Vương Quốc Thiên Sương",
      "parent": "wind_weeping_snowfield",
      "description": {
        "brief": "Vương quốc phía bắc của Liên Minh Thú Tộc",
        "detail": "Chính thể thủ hộ truyền thống bao phủ vùng Phong Khấp Tuyết Nguyên"
      },
      "importance": 2
    },
    {
      "id": "giantbear_city",
      "name": "Thành Cự Hùng",
      "parent": "tianfrost_kingdom",
      "description": {
        "brief": "Thành phố cốt lõi của Vương Quốc Thiên Sương",
        "detail": "Thành trì quan trọng của Thú Tộc vùng băng nguyên"
      },
      "importance": 1
    },
    {
      "id": "salamander_dynasty",
      "name": "Vinh Nguyên Vương Triều",
      "parent": "kalash_tianjing_wetland",
      "description": {
        "brief": "Vương triều thống trị Thấp Địa Thiên Kính Hồ",
        "detail": "Thế lực vương triều Thú Tộc kéo dài hàng ngàn năm"
      },
      "importance": 2
    },
    {
      "id": "longyuan_capital",
      "name": "Long Uyên Kinh",
      "parent": "salamander_dynasty",
      "keywords": [
        "Thấp Địa Thiên Kính Hồ - Long Uyên Kinh"
      ],
      "description": {
        "brief": "Đô thành của Vinh Nguyên Vương Triều",
        "detail": "Nút đô thị cốt lõi của chính quyền vùng đất ngập nước"
      },
      "importance": 1
    },
    {
      "id": "rat_kingdom",
      "name": "Vương Quốc Thử Tộc",
      "parent": "kalash_hengfeng_grassland",
      "description": {
        "brief": "Vương quốc Thú Tộc ở trung đông Thảo Nguyên Hằng Phong",
        "detail": "Chính thể Thú Tộc quan trọng ở tiền tuyến đối đầu Đế Quốc"
      },
      "importance": 2
    },
    {
      "id": "hyacinth_city",
      "name": "Thành Phong Tín Tử",
      "parent": "rat_kingdom",
      "keywords": [
        "Thảo Nguyên Hằng Phong - Thành Phong Tín Tử"
      ],
      "description": {
        "brief": "Thành phố chính của Vương Quốc Thử Tộc",
        "detail": "Một trong các đô thị cốt lõi bên trong vương quốc thảo nguyên"
      },
      "importance": 1
    },
    {
      "id": "pale_sea",
      "name": "Thương Bạch Hải",
      "parent": "nosgard_alliance",
      "description": {
        "brief": "Vùng biển trung tâm Northgard",
        "detail": "Vùng biển nằm ở tâm hình học bản đồ liên minh, chia làm nội hải và ngoại hải"
      },
      "importance": 2
    },
    {
      "id": "pale_sea_outer",
      "name": "Ngoại Thương Bạch Hải",
      "parent": "pale_sea",
      "description": {
        "brief": "Vùng ngoại hải của Thương Bạch Hải",
        "detail": "Kết nối ngoại hải Bắc Cảnh với tuyến hàng hải biển nội địa"
      },
      "importance": 1
    },
    {
      "id": "winter_university",
      "name": "Đại Học Lẫm Đông",
      "parent": "cloudrest_basin",
      "description": {
        "brief": "Nút học phủ bậc cao của Northgard",
        "detail": "Cơ sở giáo dục và nghiên cứu nằm tại Vân Tức Bồn Địa"
      },
      "importance": 1
    },
    {
      "id": "royal_necropolis",
      "name": "Chư Vương Lăng Tẩm",
      "parent": "cloudrest_basin",
      "description": {
        "brief": "Quần thể lăng tẩm ở rìa tây Vân Tức Bồn Địa",
        "detail": "Địa điểm độc lập mang cả giá trị tưởng niệm lịch sử lẫn ý nghĩa nghi thức"
      },
      "importance": 1
    },
    {
      "id": "saerilia",
      "name": "Cerelia",
      "parent": "solentis_kingdom",
      "description": {
        "brief": "Khu tự trị trong hệ thống Solentis",
        "detail": "Khu vực duyên hải nổi bật với bản sắc văn hóa và giải trí độc lập"
      },
      "importance": 2
    },
    {
      "id": "canglai_theatre",
      "name": "Thương Lại Kịch Trường",
      "parent": "saerilia",
      "description": {
        "brief": "Địa danh nhà hát biểu tượng của Cerelia",
        "detail": "Địa điểm biểu diễn văn hóa và tổ chức sự kiện lớn của khu vực"
      },
      "importance": 1
    },
    {
      "id": "nova_valentia_city",
      "name": "Thành Nova · Valentia",
      "parent": "valentia_duchy",
      "keywords": [
        "Thành Valentia"
      ],
      "description": {
        "brief": "Thủ đô của Valentia",
        "detail": "Đô thị pháo đài siêu lớn giám sát Vô Tận Địa Thành"
      },
      "importance": 3
    },
    {
      "id": "novar_river_basin",
      "name": "Lưu Vực Sông Noir",
      "parent": "novar_river",
      "description": {
        "brief": "Tổng khu mạo hiểm Lưu Vực Sông Noir",
        "detail": "Lưu vực sông đa sinh thái bao gồm thượng, trung, hạ lưu và đầu nguồn"
      },
      "importance": 2
    },
    {
      "id": "gilded_erosion_sea",
      "name": "Kim Thực Hoang Hải",
      "parent": "continent",
      "description": {
        "brief": "Tổng khu mạo hiểm hoang hải độc lập chờ thẩm định",
        "detail": "Khu vực phức hợp nguy hiểm cao chia làm tầng ngoài, tầng giữa, tầng trong và tầng lõi"
      },
      "importance": 2
    },
    {
      "id": "eliudrem_nil",
      "name": "Eludrem · Neil",
      "parent": "continent",
      "description": {
        "brief": "Tổng khu mạo hiểm liên kết với Khấp Ca Vân Hải",
        "detail": "Hiện được giữ làm cửa vào khu vực mạo hiểm độc lập"
      },
      "importance": 1
    },
    {
      "id": "bern_resonance",
      "name": "Bourne · Resonance",
      "parent": "city_of_bones",
      "description": {
        "brief": "Cứ điểm Vong Linh gắn với Đầm Lầy Bi Minh",
        "detail": "Được giữ làm địa điểm độc lập trong chuỗi tự sự của Hài Cốt Chi Đô"
      },
      "importance": 1
    },
    {
      "id": "fallen_star_isle",
      "name": "Đảo Lạc Tinh",
      "parent": "starshard_archipelago",
      "description": {
        "brief": "Đảo con thuộc Quần Đảo Toái Tinh",
        "detail": "Điểm dừng chân độc lập trên tuyến mạo hiểm quần đảo"
      },
      "importance": 1
    },
    {
      "id": "endless_dungeon",
      "name": "Vô Tận Địa Thành",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Khu vực lõi nguy hiểm cao của Thụ Hải Vô Tận",
        "detail": "Địa điểm mạo hiểm độc lập có đặc trưng thám hiểm tầng sâu và mối đe dọa liên tục"
      },
      "importance": 2
    },
    {
      "id": "civilization_outpost",
      "name": "Văn Minh Tiếu Trạm",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Cứ điểm tiền phương của văn minh trong Thụ Hải",
        "detail": "Điểm tựa ngoại biên cho các hoạt động mạo hiểm và tiếp tế"
      },
      "importance": 1
    },
    {
      "id": "dragonbone_hills",
      "name": "Long Cốt Khâu Lăng",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Phân khu đồi núi trong Thụ Hải",
        "detail": "Nổi tiếng với địa mạo hài cốt và hệ sinh thái nguy hiểm cao"
      },
      "importance": 1
    },
    {
      "id": "fungal_hollow",
      "name": "Chân Khuẩn Oa Địa",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Phân khu sinh thái nấm trong Thụ Hải",
        "detail": "Có môi trường bào tử đặc biệt và rủi ro sinh vật"
      },
      "importance": 1
    },
    {
      "id": "stinky_fish_nest",
      "name": "Xú Ngư Oa",
      "parent": "endless_tree_sea",
      "description": {
        "brief": "Điểm tụ tập dị thường ở rìa Thụ Hải",
        "detail": "Được giữ làm tiểu địa điểm độc lập trên tuyến đường mạo hiểm"
      },
      "importance": 1
    },
    {
      "id": "snowy_forest_ocean",
      "name": "Đông Duy Lâm Hải",
      "parent": "kalashlyas",
      "description": {
        "brief": "Vùng rừng phía tây bắc của Thú Tộc",
        "detail": "Nằm ở tây bắc liên minh, phía tây và phía bắc giáp sát đoạn bắc Sơn Mạch Long Tích nhiều núi lửa; chịu ảnh hưởng địa nhiệt Long Tích và Long Cơ nên khí hậu vừa ẩm vừa nóng, chênh lệch nhiệt độ theo mùa cực lớn, chủ yếu là rừng lá kim, nơi địa nhiệt bốc hơi có thể thấy từng mảng rừng cây khô chết"
      },
      "importance": 1
    },
    {
      "id": "deer_cry_fjord",
      "name": "Lộc Minh Hạp Loan",
      "parent": "kalashlyas",
      "description": {
        "brief": "Thung lũng vịnh hẹp đông bắc của Thú Tộc",
        "detail": "Phía tây và nam là dãy núi, phía đông và bắc giáp biển, địa hình bên trong là cao nguyên thấp, khí hậu hải dương, rừng hỗn giao lá kim và lá rộng sum suê"
      },
      "importance": 1
    },
    {
      "id": "hidden_moon_valley",
      "name": "Nguyệt Ẩn Cốc Nguyên",
      "parent": "kalashlyas",
      "description": {
        "brief": "Thảo nguyên bồn địa đông nam của Thú Tộc",
        "detail": "Nằm ở đông nam liên minh, kẹp giữa hai dãy núi bắc nam với thảo nguyên thoáng đãng ở giữa, thông suốt đông tây tạo thành hành lang tự nhiên; khí hậu hơi khô, dãy núi giàu khoáng vật"
      },
      "importance": 1
    },
    {
      "id": "wind_weeping_snowfield",
      "name": "Phong Khấp Tuyết Nguyên",
      "parent": "kalashlyas",
      "description": {
        "brief": "Hàn đới phía bắc của Thú Tộc",
        "detail": "Diện tích lớn gồm đài nguyên rừng và hồ băng thực, khí hậu ẩm lạnh, chủng loại động thực vật tương đối ít"
      },
      "importance": 1
    },
    {
      "id": "verdant_lake",
      "name": "Thông Nhân Hồ",
      "parent": "hyacinth_city",
      "keywords": [
        "Hồ nước"
      ],
      "description": {
        "brief": "Nguồn nước lớn bên cạnh Vương Quốc Thử Tộc",
        "detail": "Một hồ nước rất lớn"
      },
      "importance": 1
    },
    {
      "id": "Elvenheim",
      "name": "Elvenheim",
      "parent": "Eastern_Forested_Mountain_Region",
      "keywords": [
        "Elvenheim",
        "Thế Giới Thụ"
      ],
      "description": {
        "brief": "Thánh vực Thế Giới Thụ",
        "detail": "Trung tâm kép về chính trị và kinh tế của thánh vực Thế Giới Thụ thuộc Mộc Tinh Linh, thánh địa bản nguyên của tín ngưỡng Thế Giới Thụ, nằm sâu trong biển rừng Khu Vực Sơn Lâm Phía Đông"
      },
      "importance": 3
    },
    {
      "id": "Dawn_Watch",
      "name": "Thự Quang Liệu Vọng",
      "parent": "Nordre_grensesone",
      "keywords": [
        "Thự Quang Liệu Vọng"
      ],
      "description": {
        "brief": "Trạm gác quan trọng ở Vành Đai Biên Giới Phía Bắc",
        "detail": "Trạm gác biên giới"
      },
      "importance": 3
    },
    {
      "id": "Corona_Port",
      "name": "Cảng Tinh Miện",
      "parent": "Western_Strait",
      "keywords": [
        "Cảng Tinh Miện"
      ],
      "description": {
        "brief": "Cảng nhỏ phía tây",
        "detail": "Một thị trấn cảng nằm ở vùng viễn tây hẻo lánh"
      },
      "importance": 3
    },
    {
      "id": "southern_coast",
      "name": "Vành Đai Ven Biển Phía Nam",
      "parent": "Elven_Throne",
      "keywords": [
        "Ven Biển Phía Nam"
      ],
      "description": {
        "brief": "Vùng ven biển phía nam có đường bờ quanh co",
        "detail": "Đường bờ biển khúc khuỷu, có bán đảo, mũi đất, vịnh biển nhỏ và đảo gần bờ, thích hợp hình thành cảng biển, xóm chài hoặc cứ điểm hải phòng"
      },
      "importance": 3
    },
    {
      "id": "White_Flame_Port",
      "name": "Cảng Bạch Diễm",
      "parent": "southern_coast",
      "keywords": [
        "Tinh Linh",
        "Cảng Bạch Diễm"
      ],
      "description": {
        "brief": "Quân cảng phía nam",
        "detail": "Quân cảng số một và cửa ngõ thương mại viễn dương ở Vành Đai Ven Biển Phía Nam của Vương Đình Tinh Linh"
      },
      "importance": 3
    },
    {
      "id": "Sleeping_Root_Valley",
      "name": "Miên Căn Cốc",
      "parent": "Eastern_Forested_Mountain_Region",
      "keywords": [
        "Miên Căn Cốc"
      ],
      "description": {
        "brief": "Ranh giới phía nam Thế Giới Thụ",
        "detail": "Vùng đất thủ hộ tuyệt đối của cội nguồn vạn mộc, điểm neo vật lý của Thế Giới Thụ tại Astaria, quê hương ngủ yên nơi lực lượng tự nhiên viễn cổ và nhịp sinh mệnh đan xen"
      },
      "importance": 3
    },
    {
      "id": "Southeastern_Mountains",
      "name": "Khu Sơn Hải Đông Nam",
      "parent": "Elven_Throne",
      "keywords": [
        "Sơn Hải Đông Nam"
      ],
      "description": {
        "brief": "Quần thể dãy núi khổng lồ ven biển đông nam",
        "detail": "Hình thành từ nhóm núi cao hoặc dốc nhất trong lãnh thổ cùng bờ biển phía nam, khoảng cách từ núi ra biển rất ngắn, đất bằng hữu hạn"
      },
      "importance": 3
    },
    {
      "id": "Star_Cliff",
      "name": "Tinh Thần Nhai",
      "parent": "Southeastern_Mountains",
      "keywords": [
        "Tinh Thần Nhai"
      ],
      "description": {
        "brief": "Thành phố trên sống núi",
        "detail": "Đầu mối tinh tượng và tiên tri của Vương Đình Tinh Linh, nơi đặt bản bộ Thiên Khung Quan Tinh Viện, là nơi gần với quần tinh nhất tại Khu Sơn Hải Đông Nam"
      },
      "importance": 3
    },
    {
      "id": "Shadowwave_Archipelago",
      "name": "Quần Đảo Ám Lan",
      "parent": "Elven_Throne",
      "keywords": [
        "Quần Đảo Ám Lan"
      ],
      "description": {
        "brief": "Quần đảo gần quốc độ Tinh Linh ở tây nam đại lục"
      },
      "importance": 3
    },
    {
      "id": "Lunarfall_City",
      "name": "Thành Trầm Nguyệt",
      "parent": "Shadowwave_Archipelago",
      "keywords": [
        "Thành Trầm Nguyệt"
      ],
      "description": {
        "brief": "Thành phố khổng lồ ẩn mình trên hải đảo",
        "detail": "Viên minh châu u ảnh giữa biển sâu vĩnh dạ, vương tọa của Gia Tộc Chí Cao trên biển vô tận, nơi lắng đọng hắc ma pháp và tín ngưỡng dị thần"
      },
      "importance": 3
    },
    {
      "id": "Shadow_Ark",
      "name": "Hắc Phương Chu",
      "parent": "Shadowwave_Archipelago",
      "keywords": [
        "Hắc Phương Chu"
      ],
      "description": {
        "brief": "Hắc Phương Chu khổng lồ của Gia Tộc Chí Cao",
        "detail": "Một con tàu màu đen siêu khổng lồ"
      },
      "importance": 3
    }
  ],
  "edges": [
    {
      "from": "white_stone_town",
      "to": "crownbreak_ridge",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "aesgard",
      "to": "red_leaf_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 6,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 3
    },
    {
      "from": "red_leaf_town",
      "to": "ironforge_fortress",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 3
    },
    {
      "from": "aesgard",
      "to": "golden_valley_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 3,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "golden_valley_city",
      "to": "windmill_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "windmill_town",
      "to": "silver_creek_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 4,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "silver_creek_town",
      "to": "raven_port",
      "segments": [
        {
          "transport": "Tàu thuyền",
          "days": 5,
          "terrain": [
            "Sông ngòi"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 3
    },
    {
      "from": "duskwood_city",
      "to": "fogcrystal_port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 4,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "mist_village",
      "to": "nova_valentia_city",
      "segments": [
        {
          "transport": "Tàu thuyền",
          "days": 2,
          "terrain": [
            "Sông ngòi"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 3
    },
    {
      "from": "nova_valentia_city",
      "to": "clocktower_city",
      "segments": [
        {
          "transport": "Tàu thuyền",
          "days": 1,
          "terrain": [
            "Sông ngòi"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 3
    },
    {
      "from": "mist_village",
      "to": "wailing_swamp",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 15,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 3
    },
    {
      "from": "mist_village",
      "to": "endless_tree_sea",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 15,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 3
    },
    {
      "from": "ironforge_fortress",
      "to": "kalash_hengfeng_grassland",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 12,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 3
    },
    {
      "from": "kalash_hengfeng_grassland",
      "to": "kalash_fengyu_grassland",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 19,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 3
    },
    {
      "from": "kalash_fengyu_grassland",
      "to": "kalash_tianjing_wetland",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 15,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "kalash_tianjing_wetland",
      "to": "kalash_dragon_spine",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 7,
          "terrain": [
            "Đầm lầy",
            "Dãy núi"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "kalash_hengfeng_grassland",
      "to": "great_whirlpool",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Đồng bằng",
            "Bờ biển"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "raven_port",
      "to": "pearl_bay",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 2,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 3
    },
    {
      "from": "raven_port",
      "to": "canglai_theatre",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 2,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "raven_port",
      "to": "silversail_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 3
    },
    {
      "from": "raven_port",
      "to": "starshard_archipelago",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 7,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "fogcrystal_port",
      "to": "grayrock_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 3
    },
    {
      "from": "fogcrystal_port",
      "to": "ambergard",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "grayrock_town",
      "to": "baiyao_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 4,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 3
    },
    {
      "from": "ironforge_fortress",
      "to": "vania_holy_capital",
      "segments": [
        {
          "transport": "Khinh khí cầu",
          "days": 1,
          "terrain": [
            "Không trung"
          ],
          "direction": "Mặt đất-Bầu trời"
        }
      ],
      "importance": 2
    },
    {
      "from": "fogcrystal_port",
      "to": "bernes_nexus",
      "segments": [
        {
          "transport": "Truyền tống",
          "days": 0,
          "terrain": [
            "Truyền tống"
          ],
          "direction": "Mặt đất-Bầu trời"
        }
      ],
      "importance": 3
    },
    {
      "from": "azhar_city",
      "to": "bayt_nar",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 3,
          "terrain": [
            "Sa mạc"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "azhar_city",
      "to": "dar_suq",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 3,
          "terrain": [
            "Sa mạc"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "azhar_city",
      "to": "amulet_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Sa mạc"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 3
    },
    {
      "from": "amulet_city",
      "to": "wailing_swamp",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 7,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "amulet_city",
      "to": "endless_tree_sea",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 7,
          "terrain": [
            "Đầm lầy",
            "Rừng rậm"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "azhar_city",
      "to": "glazed_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Sa mạc"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "azhar_city",
      "to": "silversail_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Sa mạc"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "tide_throne",
      "to": "aroma_port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 4,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "tide_throne",
      "to": "pearl_bay",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 3,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "pearl_bay",
      "to": "canglai_theatre",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 3,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "canglai_theatre",
      "to": "starshard_archipelago",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 5,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "tide_throne",
      "to": "stormkeep",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "aroma_port",
      "to": "sea_taming_dam",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "aroma_port",
      "to": "glazed_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "aroma_port",
      "to": "silversail_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "glazed_town",
      "to": "silversail_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 1,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "sea_taming_dam",
      "to": "wailing_swamp",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 14,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "baiyao_city",
      "to": "elegy_fort",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 3
    },
    {
      "from": "elegy_fort",
      "to": "longnight_wall",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 1,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 3
    },
    {
      "from": "longnight_wall",
      "to": "whisper_conifer_belt",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 11,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "whisper_conifer_belt",
      "to": "frozen_south_icefield",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 14,
          "terrain": [
            "Đài nguyên"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "baiyao_city",
      "to": "rimeferry_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 3,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "baiyao_city",
      "to": "forestsong_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "forestsong_city",
      "to": "rimeferry_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "forestsong_city",
      "to": "grayrock_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "rimeferry_city",
      "to": "frostmirror_port",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 1,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "rimeferry_city",
      "to": "white_port",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 2,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "rimeferry_city",
      "to": "grayrock_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 3,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "frostmirror_port",
      "to": "white_port",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 1,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "frostmirror_port",
      "to": "dragonroar_fortress",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 1,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "dragonroar_fortress",
      "to": "windcut_fort",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "windcut_fort",
      "to": "ambergard",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 3,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "grayrock_town",
      "to": "ambergard",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 1,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "sky_patrol_beast_court",
      "to": "beast_claw_lake",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 13,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "sky_patrol_beast_court",
      "to": "kalash_fengyu_grassland",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "yinfeng_pass",
      "to": "exile_land",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 4,
          "terrain": [
            "Đồng bằng",
            "Băng nguyên"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "exile_land",
      "to": "frozen_north_icefield",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 20,
          "terrain": [
            "Băng nguyên"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_fengyu_grassland",
      "to": "Nordre_grensesone",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 20,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "kalash_tianjing_wetland",
      "to": "Nordre_grensesone",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 16,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_fengyu_grassland",
      "to": "elven_luminous_grove",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "elven_luminous_grove",
      "to": "endless_tree_sea",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 15,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "endless_tree_sea",
      "to": "wailing_swamp",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 15,
          "terrain": [
            "Rừng rậm",
            "Đầm lầy"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 3
    },
    {
      "from": "Central_Plain_area",
      "to": "Eastern_Forested_Mountain_Region",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 9,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "Central_Plain_area",
      "to": "Nordre_grensesone",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "Central_Plain_area",
      "to": "Western_Strait",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Đồi núi",
            "Rừng rậm"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "Eastern_Forested_Mountain_Region",
      "to": "elven_luminous_grove",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 10,
          "terrain": [
            "Dãy núi"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "mist_village",
      "to": "black_outpost",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 2,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "mist_village",
      "to": "first_outpost",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 2,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "black_outpost",
      "to": "white_outpost",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 7,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "first_outpost",
      "to": "blackmarsh_town",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 7,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "white_outpost",
      "to": "blackmarsh_town",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 2,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "ecosystem_bottle",
      "to": "eternal_silent_forest",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 7,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "eternal_silent_forest",
      "to": "borderland_country",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 2,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "blackmarsh_town",
      "to": "wailing_swamp",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 2,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "wailing_swamp",
      "to": "bern_resonance",
      "segments": [
        {
          "transport": "Đặc biệt",
          "days": null,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "pale_sea_inner",
      "to": "pale_sea_outer",
      "segments": [
        {
          "transport": "Không áp dụng",
          "days": null,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Trong-Ngoài"
        }
      ],
      "importance": 1
    },
    {
      "from": "mist_village",
      "to": "elven_luminous_grove",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 22,
          "terrain": [
            "Dãy núi"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "silversail_city",
      "to": "starshard_archipelago",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 7,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "azhar_city",
      "to": "aesgard",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 3
    },
    {
      "from": "aesgard",
      "to": "ironforge_fortress",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 3
    },
    {
      "from": "cuiting_city",
      "to": "azhar_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 12,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "azhar_city",
      "to": "fogcrystal_port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 18,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 2
    },
    {
      "from": "azhar_city",
      "to": "raven_port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 12,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "azhar_city",
      "to": "clocktower_city",
      "segments": [
        {
          "transport": "Tàu thuyền",
          "days": 4,
          "terrain": [
            "Sông ngòi"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "aesgard",
      "to": "raven_port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 3
    },
    {
      "from": "raven_port",
      "to": "fogcrystal_port",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 3,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Bắc-Nam"
        },
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "aesgard",
      "to": "clocktower_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 2
    },
    {
      "from": "nova_valentia_city",
      "to": "wailing_swamp",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 15,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 3
    },
    {
      "from": "nova_valentia_city",
      "to": "endless_tree_sea",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 15,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 3
    },
    {
      "from": "kalash_fengyu_grassland",
      "to": "longyuan_capital",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 14,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_fengyu_grassland",
      "to": "kalash_dragon_spine",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 2
    },
    {
      "from": "longyuan_capital",
      "to": "kalash_dragon_spine",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 7,
          "terrain": [
            "Đầm lầy",
            "Dãy núi"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "longyuan_capital",
      "to": "Nordre_grensesone",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đầm lầy"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "hyacinth_city",
      "to": "ironforge_fortress",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 9,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "sea_taming_dam",
      "to": "tide_throne",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 4,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 2
    },
    {
      "from": "first_outpost",
      "to": "black_outpost",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 1,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "stormkeep",
      "to": "sea_taming_dam",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 2,
          "terrain": [
            "Bờ biển",
            "Phòng tuyến"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "bahar_port",
      "to": "sahra_endless_desert",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 2,
          "terrain": [
            "Sa mạc",
            "Bờ biển"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "frostfall_city",
      "to": "silver_creek_town",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 2,
          "terrain": [
            "Đồng bằng",
            "Vùng núi"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "holy_sun_town",
      "to": "ironforge_fortress",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 3,
          "terrain": [
            "Đồng bằng",
            "Vùng núi"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "stone_amaryllis_city",
      "to": "ironforge_fortress",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Thảo nguyên",
            "Vùng núi"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_fengyu_grassland",
      "to": "wind_weeping_snowfield",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Cánh đồng tuyết",
            "Thảo nguyên"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "snowy_forest_ocean",
      "to": "kalash_fengyu_grassland",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 21,
          "terrain": [
            "Đồng bằng",
            "Rừng rậm"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_storm_desert",
      "to": "kalash_hengfeng_grassland",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Sa mạc",
            "Thảo nguyên"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_fengyu_grassland",
      "to": "kalash_storm_desert",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 8,
          "terrain": [
            "Thảo nguyên",
            "Sa mạc"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "hyacinth_city",
      "to": "stone_amaryllis_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Thảo nguyên",
            "Vùng núi"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "hyacinth_city",
      "to": "kalash_hengfeng_grassland",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 3,
          "terrain": [
            "Thảo nguyên"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_hengfeng_grassland",
      "to": "stone_amaryllis_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 6,
          "terrain": [
            "Thảo nguyên",
            "Vùng núi"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_hengfeng_grassland",
      "to": "deer_cry_fjord",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 12,
          "terrain": [
            "Thảo nguyên",
            "Sông ngòi",
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "deer_cry_fjord",
      "to": "wind_weeping_snowfield",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Vùng núi"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "wind_weeping_snowfield",
      "to": "snowy_forest_ocean",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 17,
          "terrain": [
            "Đồng bằng",
            "Rừng rậm"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_tianjing_wetland",
      "to": "snowy_forest_ocean",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Rừng rậm",
            "Đất ngập nước"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "hidden_moon_valley",
      "to": "kalash_fengyu_grassland",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 16,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "ironforge_fortress",
      "to": "hidden_moon_valley",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "snowy_forest_ocean",
      "to": "dragon_rest_land",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Rừng rậm",
            "Vùng núi"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "wind_weeping_snowfield",
      "to": "yinfeng_pass",
      "segments": [
        {
          "transport": "Tàu thuyền",
          "days": 10,
          "terrain": [
            "Đồng bằng",
            "Biển cả"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesnia_province",
      "to": "bishuang_province",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Đồng bằng",
            "Rừng rậm"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesnia_province",
      "to": "chiyuan_province",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 14,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesnia_province",
      "to": "chenzhong_province",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesnia_province",
      "to": "viridis_province",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 4,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesgard",
      "to": "silver_creek_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 8,
          "terrain": [
            "Đồng bằng",
            "Rừng rậm"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesgard",
      "to": "frostfall_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 9,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "endless_dungeon",
      "to": "nova_valentia_city",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 1,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nội thành"
        }
      ],
      "importance": 1
    },
    {
      "from": "frostfall_city",
      "to": "binger_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Rừng rậm",
            "Vùng núi"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "silver_creek_town",
      "to": "holy_sun_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 4,
          "terrain": [
            "Hồ nước",
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesgard",
      "to": "white_stone_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "windmill_town",
      "to": "duskwood_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 4,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "golden_valley_city",
      "to": "duskwood_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "duskwood_city",
      "to": "grayrock_town",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 6,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "cuiting_city",
      "to": "raven_port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 6,
          "terrain": [
            "Đồng bằng",
            "Sông ngòi"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesgard",
      "to": "cuiting_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 16,
          "terrain": [
            "Đồng bằng",
            "Sông ngòi"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "cuiting_city",
      "to": "bahar_port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "aroma_port",
      "to": "bahar_port",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 2,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "azhar_city",
      "to": "bahar_port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 6,
          "terrain": [
            "Sa mạc"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_hengfeng_grassland",
      "to": "sky_patrol_beast_court",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 11,
          "terrain": [
            "Đồng bằng"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "wind_weeping_snowfield",
      "to": "giantbear_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Cánh đồng tuyết"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "sky_patrol_beast_court",
      "to": "giantbear_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 6,
          "terrain": [
            "Sa mạc",
            "Đồng bằng"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "tide_throne",
      "to": "canglai_theatre",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 4,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "vania_holy_capital",
      "to": "vania_foothill_settlement",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 2,
          "terrain": [
            "Dãy núi"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "holy_sun_town",
      "to": "vania_holy_capital",
      "segments": [
        {
          "transport": "Khinh khí cầu",
          "days": 2,
          "terrain": [
            "Dãy núi"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "frozen_north_icefield",
      "to": "frozen_south_icefield",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 14,
          "terrain": [
            "Chỏm băng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "vania_foothill_settlement",
      "to": "ironforge_fortress",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 3,
          "terrain": [
            "Vùng núi",
            "Đồng bằng"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesnia_province",
      "to": "solair_province",
      "segments": [
        {
          "transport": "Thương đội, đường sông",
          "days": 16,
          "terrain": [
            "Đồng bằng",
            "Sông ngòi"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesnia_province",
      "to": "redhill_province",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 15,
          "terrain": [
            "Đồng bằng",
            "Rừng rậm"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "clocktower_city",
      "to": "mist_village",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "deer_cry_fjord",
      "to": "great_whirlpool",
      "segments": [
        {
          "transport": "Đi bộ, đường sông",
          "days": 3,
          "terrain": [],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesgard",
      "to": "duskwood_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 10,
          "terrain": [
            "Đồng bằng",
            "Đường sông"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "pearl_bay",
      "to": "starshard_archipelago",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 6,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "Dawn_Watch",
      "to": "Lutetia",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "salamander_dynasty",
      "to": "Dawn_Watch",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 8,
          "terrain": [
            "Đầm lầy",
            "Thương lộ"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "Lutetia",
      "to": "Corona_Port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "Central_Plain_area",
      "to": "southern_coast",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng",
            "Đồi núi"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "Lutetia",
      "to": "White_Flame_Port",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng",
            "Rừng rậm"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "Lutetia",
      "to": "Elvenheim",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 9,
          "terrain": [
            "Rừng rậm",
            "Rừng nguyên sinh"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "Elvenheim",
      "to": "Sleeping_Root_Valley",
      "segments": [
        {
          "transport": "Đi bộ",
          "days": 3,
          "terrain": [
            "Vùng rừng"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "Central_Plain_area",
      "to": "Southeastern_Mountains",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 8,
          "terrain": [
            "Đồng bằng",
            "Vùng núi"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "Lutetia",
      "to": "Star_Cliff",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 8,
          "terrain": [
            "Đồng bằng",
            "Vùng núi"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "Nordre_grensesone",
      "to": "Eastern_Forested_Mountain_Region",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 5,
          "terrain": [
            "Đồi núi",
            "Rừng rậm"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "Southeastern_Mountains",
      "to": "Shadowwave_Archipelago",
      "segments": [
        {
          "transport": "Bơi",
          "days": 8,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "Star_Cliff",
      "to": "Lunarfall_City",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 3,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "Lunarfall_City",
      "to": "Shadow_Ark",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 1,
          "terrain": [
            "Vùng biển"
          ],
          "direction": "Vùng biển quanh đảo thành phố"
        }
      ],
      "importance": 1
    },
    {
      "from": "kalash_fengyu_grassland",
      "to": "Dawn_Watch",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 12,
          "terrain": [],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "White_Flame_Port",
      "to": "stormkeep",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 35,
          "terrain": [
            "Biển cả",
            "Đá ngầm"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "white_port",
      "to": "ambergard",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 7,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "White_Flame_Port",
      "to": "Corona_Port",
      "segments": [
        {
          "transport": "Tàu biển",
          "days": 2,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesgard",
      "to": "red_leaf_town",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 1.2,
          "terrain": [
            "Đồng bằng",
            "Đường sắt"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "red_leaf_town",
      "to": "ironforge_fortress",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 1.8,
          "terrain": [
            "Đồng bằng",
            "Đường sắt"
          ],
          "direction": "Đông-Tây"
        }
      ],
      "importance": 1
    },
    {
      "from": "red_leaf_town",
      "to": "clocktower_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng",
            "Rừng rậm",
            "Rừng mưa"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "red_leaf_town",
      "to": "clocktower_city",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 1.2,
          "terrain": [
            "Đồng bằng",
            "Rừng rậm",
            "Đường sắt"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesgard",
      "to": "frostfall_city",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 2,
          "terrain": [
            "Đồng bằng",
            "Đồi núi",
            "Đường sắt"
          ],
          "direction": "Nam-Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "aesgard",
      "to": "golden_valley_city",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 0.6,
          "terrain": [
            "Đồng bằng",
            "Đường sắt"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "golden_valley_city",
      "to": "azhar_city",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 2.8,
          "terrain": [
            "Đồng bằng",
            "Sông lớn",
            "Sa mạc",
            "Đường sắt"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "golden_valley_city",
      "to": "duskwood_city",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 1.1,
          "terrain": [
            "Đồng bằng",
            "Sông lớn",
            "Rừng rậm",
            "Đường sắt"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "golden_valley_city",
      "to": "cuiting_city",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 1.6,
          "terrain": [
            "Đồng bằng",
            "Sông lớn",
            "Đường sắt"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "golden_valley_city",
      "to": "cuiting_city",
      "segments": [
        {
          "transport": "Thương đội",
          "days": 7,
          "terrain": [
            "Đồng bằng",
            "Sông ngòi"
          ],
          "direction": "Tây Bắc-Đông Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "duskwood_city",
      "to": "grayrock_town",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 0.6,
          "terrain": [
            "Đồng bằng",
            "Đường sắt"
          ],
          "direction": "Tây Nam-Đông Bắc"
        }
      ],
      "importance": 1
    },
    {
      "from": "grayrock_town",
      "to": "ambergard",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 1,
          "terrain": [
            "Đồng bằng",
            "Đường sắt"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "duskwood_city",
      "to": "fogcrystal_port",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 1.1,
          "terrain": [
            "Đồng bằng",
            "Sông ngòi",
            "Đường sắt"
          ],
          "direction": "Tây-Đông"
        }
      ],
      "importance": 1
    },
    {
      "from": "cuiting_city",
      "to": "raven_port",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 0.7,
          "terrain": [
            "Đồng bằng",
            "Sông ngòi",
            "Đường sắt"
          ],
          "direction": "Tây Bắc-Đông Nam"
        }
      ],
      "importance": 1
    },
    {
      "from": "raven_port",
      "to": "silversail_city",
      "segments": [
        {
          "transport": "Tàu hỏa",
          "days": 0.7,
          "terrain": [
            "Biển cả"
          ],
          "direction": "Bắc-Nam"
        }
      ],
      "importance": 1
    }
  ]
};
  insertOrAssignVariables({ [VARIABLE]: data }, { type: 'chat' });
  return `loaded ${VARIABLE} v${VERSION}: ${data.places.length} places, ${data.edges.length} edges`;
  };
  // Script nhân vật có thể tồn tại qua đoạn chat mới; mỗi chat sở hữu đồ thị riêng.
  // Tavern Helper sẽ tự gỡ listener gắn theo iframe này khi script bị hủy tải.
  eventOn(tavern_events.CHAT_CHANGED, load);
  return load();
})();

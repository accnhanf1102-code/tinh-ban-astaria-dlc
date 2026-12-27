/**
 * Module doc Worldbook (Sach The Gioi)
 *
 * Muc tieu: Doc cac muc Worldbook trong SillyTavern luc chay (runtime), khong hardcode danh sach.
 *
 * Giao dien TavernHelper (JS-Slash-Runner):
 *   getWorldbookNames()              -> string[]
 *   getWorldbook(name)               -> Promise<WorldbookEntry[]>   (bat dong bo)
 *   getCharWorldbookNames('current') -> { primary, additional[] }
 *   getGlobalWorldbookNames()        -> string[]
 *
 * Truong cua muc la name / content / strategy.keys, khong phai comment / key.
 *
 * Xuat ra: window.__fiefBook
 *   scan()          -> Promise<{ entries, factions, names, count, err }>
 *   scanSync()      -> Neu da quet thi tra cache, chua quet tra null
 *   factions[ten]   -> { name, places[], overview[] }
 *   places[i]       -> { faction, name, scale, where, people, len, content, tags }
 */
(function () {
  'use strict';

  var host = (typeof window !== 'undefined' && window.__fiefHost) || (typeof window !== 'undefined' ? window : globalThis);

  function TH() {
    return host.TavernHelper || host.tavernHelper
      || (typeof window !== 'undefined' && (window.TavernHelper || window.tavernHelper))
      || null;
  }

  /* ---------------------------------------------------------- Chuan hoa ten the luc */

  var FACTION_ALIASES = {
    'đế quốc augustim': 'Đế Quốc Augustim',
    'augustim': 'Đế Quốc Augustim',
    'thú tộc liên minh': 'Kalashlias',
    'liên minh thú tộc': 'Kalashlias',
    'kalashlias': 'Kalashlias',
    'dực dân thánh quốc vania': 'Thánh Quốc Dực Dân Vania',
    'thánh quốc dực dân vania': 'Thánh Quốc Dực Dân Vania',
    'thánh quốc vania': 'Thánh Quốc Dực Dân Vania',
    'vania': 'Thánh Quốc Dực Dân Vania',
    'tinh linh vương đình': 'Vương Đình Tinh Linh',
    'vương đình tinh linh': 'Vương Đình Tinh Linh',
    'vương quốc solentis': 'Vương Quốc Solentis',
    'solentis': 'Vương Quốc Solentis',
    'northgard liên minh': 'Liên Minh Northgard',
    'liên minh northgard': 'Liên Minh Northgard',
    'northgard': 'Liên Minh Northgard',
    'pháp hoàn berens': 'Pháp Hoàn Borens',
    'pháp hoàn borens': 'Pháp Hoàn Borens',
    'berens': 'Pháp Hoàn Borens',
    'borens': 'Pháp Hoàn Borens',
    'liên bang sahra': 'Liên Bang Sahra',
    'sahra': 'Liên Bang Sahra',
    'valentia': 'Công Quốc Valentia',
    'công quốc valentia': 'Công Quốc Valentia',
    'thành nova · valentia': 'Công Quốc Valentia',
    'vĩnh dạ minh ước': 'Minh Ước Vĩnh Dạ',
    'minh ước vĩnh dạ': 'Minh Ước Vĩnh Dạ',
  };

  function canonFaction(raw) {
    var t = String(raw || '').trim();
    if (!t) return '';
    var hit = FACTION_ALIASES[t.toLowerCase()];
    return hit || t;
  }

  /* ---------------------------------------------------------- Lay danh sach muc */

  /** Chuan hoa cac dang muc Worldbook ve [{comment, content, keys, constant}] */
  function normalize(raw) {
    var out = [];
    if (!raw) return out;

    var src = null;
    if (Array.isArray(raw)) src = raw;
    else if (raw.entries && Array.isArray(raw.entries)) src = raw.entries;
    else if (raw.entries && typeof raw.entries === 'object') {
      src = Object.keys(raw.entries).map(function (k) {
        var e = raw.entries[k];
        if (e && typeof e === 'object' && e.uid == null) e = Object.assign({ uid: k }, e);
        return e;
      });
    } else return out;

    for (var i = 0; i < src.length; i += 1) {
      var e = src[i];
      if (!e || typeof e !== 'object') continue;
      var content = String(e.content != null ? e.content : '');
      if (!content.trim()) continue;

      // Truong chinh thuc cua TavernHelper la name; dinh dang export dung comment.
      // Khong duoc uu tien comment rong (''), neu khong ten that se mat va bi xem la '(Tong Quan)'.
      var title = '';
      var cands = [e.name, e.comment, e.title];
      for (var ci = 0; ci < cands.length; ci += 1) {
        var v = cands[ci];
        if (v != null && String(v).trim()) { title = String(v); break; }
      }

      var keys = [];
      if (Array.isArray(e.keys)) keys = e.keys.slice();
      else if (Array.isArray(e.key)) keys = e.key.slice();
      else if (e.strategy && Array.isArray(e.strategy.keys)) keys = e.strategy.keys.slice();

      var constant = !!e.constant
        || (e.strategy && e.strategy.type === 'constant');

      out.push({
        comment: String(title),
        content: content,
        keys: keys,
        constant: constant,
        order: e.insertion_order != null ? e.insertion_order
          : (e.order != null ? e.order : (e.position && e.position.order != null ? e.position.order : 0)),
        uid: e.uid,
      });
    }
    return out;
  }

  function isPromise(x) {
    return !!x && (typeof x === 'object' || typeof x === 'function') && typeof x.then === 'function';
  }

  /** Liet ke tat ca ten Worldbook (dong bo) */
  function listNames() {
    var th = TH();
    var names = [];
    var push = function (v) {
      if (typeof v === 'string' && v && names.indexOf(v) < 0) names.push(v);
      else if (Array.isArray(v)) {
        for (var i = 0; i < v.length; i += 1) push(v[i]);
      }
    };
    if (th) {
      var fns = ['getWorldbookNames', 'getGlobalWorldbookNames'];
      for (var i = 0; i < fns.length; i += 1) {
        try { if (typeof th[fns[i]] === 'function') push(th[fns[i]]()); } catch (e) { /* bo qua */ }
      }
      try {
        if (typeof th.getCharWorldbookNames === 'function') {
          var cw = th.getCharWorldbookNames('current');
          if (cw && typeof cw === 'object') { push(cw.primary); push(cw.additional); }
        }
      } catch (e) { /* bo qua */ }
      try {
        if (typeof th.getChatWorldbookName === 'function') push(th.getChatWorldbookName('current'));
      } catch (e) { /* bo qua */ }
    }
    try {
      if (host.world_names && typeof host.world_names === 'object') push(Object.keys(host.world_names));
    } catch (e) { /* bo qua */ }
    return names;
  }

  /** Doc mot cuon Worldbook, chuan hoa ve Promise */
  function readOne(name) {
    var th = TH();
    if (!th) return Promise.resolve(null);
    var fns = ['getWorldbook', 'getLorebook', 'getWorldbookEntries'];
    for (var i = 0; i < fns.length; i += 1) {
      var fn = th[fns[i]];
      if (typeof fn !== 'function') continue;
      try {
        var r = fn.call(th, name);
        if (isPromise(r)) {
          return r.then(function (v) {
            var list = normalize(v);
            return list.length ? list : null;
          }).catch(function () { return null; });
        }
        var list = normalize(r);
        if (list.length) return Promise.resolve(list);
      } catch (e) { /* thu ham tiep theo */ }
    }
    return Promise.resolve(null);
  }

  /** Du phong doc tu bien native */
  function readNative() {
    var out = null;
    try {
      if (host.world_info && host.world_info.entries) out = normalize(host.world_info);
    } catch (e) { /* bo qua */ }
    if (out && out.length) return out;
    try {
      if (host.worldBooks) {
        var n = normalize(host.worldBooks);
        if (n && n.length) return n;
      }
    } catch (e) { /* bo qua */ }
    return null;
  }

  /** Doc tat ca Worldbook da gan va gop trung lap */
  function readAll() {
    var names = listNames();
    var seen = {};
    var all = [];

    var absorb = function (list) {
      if (!list) return;
      for (var i = 0; i < list.length; i += 1) {
        var e = list[i];
        var key = e.comment + '|' + e.content.length + '|' + e.content.slice(0, 40);
        if (seen[key]) continue;
        seen[key] = 1;
        all.push(e);
      }
    };

    var tasks = names.map(function (n) {
      return readOne(n).then(function (list) {
        if (list) absorb(list);
      });
    });

    return Promise.all(tasks).then(function () {
      if (!all.length) {
        var nat = readNative();
        if (nat) absorb(nat);
      }
      return all;
    });
  }

  /* ---------------------------------------------------------- Phan tich cay the luc */

  var FW_OPEN_PAREN = String.fromCharCode(0xff08);
  var FW_CLOSE_PAREN = String.fromCharCode(0xff09);
  var FW_COLON = String.fromCharCode(0xff1a);
  var FW_PIPE = String.fromCharCode(0xff5c);
  var FW_COMMA = String.fromCharCode(0xff0c);
  var FW_GT = String.fromCharCode(0xff1e);
  var FW_TILDE = String.fromCharCode(0xff5e);
  var FW_IDEO_COMMA = String.fromCharCode(0x3001);
  var FW_SEMI = String.fromCharCode(0xff1b);
  var FW_PERIOD = String.fromCharCode(0x3002);

  function escRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  var RE_END_SIG = new RegExp('\\s*[' + FW_OPEN_PAREN + '(][^' + FW_CLOSE_PAREN + ')]*[' + FW_CLOSE_PAREN + ')]\\s*$');
  var RE_ANY_PAREN = new RegExp('[' + FW_OPEN_PAREN + '(][^' + FW_CLOSE_PAREN + ')]*[' + FW_CLOSE_PAREN + ')]', 'g');
  var RE_IN_PAREN = new RegExp('[' + FW_OPEN_PAREN + '(]([^' + FW_CLOSE_PAREN + ')]*)[' + FW_CLOSE_PAREN + ')]', 'g');
  var RE_PAREN_CHARS = new RegExp('[' + FW_OPEN_PAREN + '()' + FW_CLOSE_PAREN + ']', 'g');
  var RE_COLON = '[' + ':' + FW_COLON + ']';
  var RE_PIPE = '[|' + FW_PIPE + ']';
  var RE_SPLIT_LIST = new RegExp('[' + FW_COMMA + ',' + FW_IDEO_COMMA + ';' + FW_SEMI + ']');
  var RE_SPLIT_TOWNS = new RegExp('[|' + FW_PIPE + FW_IDEO_COMMA + ',' + FW_COMMA + ';' + FW_SEMI + '\\/]');
  var RE_TRAIL_PUNCT = new RegExp('[' + FW_COMMA + ',' + FW_IDEO_COMMA + ';' + FW_SEMI + FW_PERIOD + '.\\s]+$', 'g');
  var RE_GT = new RegExp('[' + FW_GT + '>]');
  var RE_RANGE = new RegExp('\\s*(?:[-—~' + FW_TILDE + ']|đến)\\s*', 'i');

  /** Tach [Ban Goc][The Luc][Ten The Luc][The con...]Ten muc. */
  function splitFactionTag(comment) {
    var s = String(comment || '');
    var m = s.match(/^\[([^\]]+)\]\[Thế Lực\]\[([^\]]+)\]([\s\S]*)$/i);
    if (!m) {
      m = s.match(/^\[([^\]]+)\]\[Mở Rộng Lãnh Địa\]\[([^\]]+)\]([\s\S]*)$/i);
    }
    var rawFaction = '';
    var rest = '';
    if (m) {
      rawFaction = m[2];
      rest = m[3] || '';
    } else {
      var m2 = s.match(/^\[(?:Thế Lực|Mở Rộng Lãnh Địa)\]\[([^\]]+)\]([\s\S]*)$/i);
      if (!m2) return null;
      rawFaction = m2[1];
      rest = m2[2] || '';
    }
    var faction = canonFaction(rawFaction);
    var tags = [];
    var tm;
    var re = /^\[([^\]]+)\]/;
    while ((tm = rest.match(re)) !== null) {
      tags.push(tm[1]);
      rest = rest.slice(tm[0].length);
    }
    // Boc chu ky tac gia o cuoi ten (ho tro ca ngoac thuong lan ngoac fullwidth)
    var name = rest.replace(RE_END_SIG, '').trim();
    return { faction: faction, rawFaction: rawFaction, tags: tags, name: name, rawName: rest };
  }

  /** Loai tru cac muc ro rang khong phai dia diem */
  var NOT_PLACE = /(Chính Trị Và Xã Hội|Địa Lý Và Văn Hóa|Địa Lý Và Quản Trị|Tổng Quan Địa Lý|Địa Lý|Văn Hóa|Quý Tộc|Quân Sự|Kinh Tế|Lịch Sử|Tổng Quan|Phái Hệ|Tuyến Phân Cách|Khái Quát Thế Lực|Giới Thiệu|Khái Lược|Cấu Trúc Xã Hội|Chế Độ|Tôn Giáo|Tín Ngưỡng|Phong Tục|Lễ Hội|Ngôn Ngữ|Tiền Tệ|Thương Mại|Ngành Nghề|Hoạt Động|Phái Phiệt)/i;

  /** The con khong phai dia diem */
  var NOT_PLACE_TAG = /^(Phái Hệ|Phái Hệ Phản Ly|Lễ Hội|Tuyến Phân Cách|Tổ Chức|Chế Độ|Nhân Vật|Vai Trò|Truyền Thuyết|Hoạt Động|Phái Phiệt)$/i;

  /** Truong dac trung cua dia diem trong Lorebook V4.3.4 */
  var GEO_FIELD = new RegExp('(?:^|[\\n|' + FW_PIPE + '])\\s*(Vị trí|Vị trí địa lý|Môi trường|Môi trường địa lý|Địa lý|Khí hậu|Sinh thái|Địa danh|Địa hình|Thủy văn|Thảm thực vật|Cấu trúc dân số|Cơ cấu dân số|Khu thành|Phân chia khu vực|Phân khu|Địa hình chính)\\s*' + RE_COLON, 'gi');

  /** Truong dac trung cua tong quan the luc */
  var FACTION_FIELD = new RegExp('(?:^|[\\n|' + FW_PIPE + '])\\s*(Thủ đô|Thủ phủ|Lãnh thổ|Lãnh thổ cốt lõi|Kẻ thống trị|Người thống trị|Quý tộc chính|Thành phố chính|Thành phố quan trọng|Quy mô bộ lạc|Tôn chỉ|Phong cách hành sự|Tầng lớp lãnh đạo|Cơ quan lãnh đạo)\\s*' + RE_COLON, 'gi');

  function countHits(re, s) {
    var m = String(s || '').match(re);
    return m ? m.length : 0;
  }

  /** Du phong nhan dien ten dia danh */
  var GEO_NAME = /(Thành|Thị Trấn|Trấn|Thôn|Bảo|Pháo Đài|Cảng|Vịnh|Đảo|Quần Đảo|Sơn Mạch|Núi|Đỉnh|Rừng|Thung Lũng|Bình Nguyên|Hoang Nguyên|Sa Mạc|Đầm Lầy|Hồ|Sông|Biển|Hải|Châu|Địa Danh|Khu Phố|Khu Thành|Khu|Phố|Ngõ|Hẻm|Đường|Phường|Quảng Trường|Doanh Trại|Tụ Lạc|Quan Ải|Tháp|Tu Đạo Viện|Viện|Tự|Đền|Điện|Cung|Quán|Tiệm|Chợ|Cầu|Cổng|Tường|Doanh|Xưởng|Mỏ|Ruộng|Vườn|Trang Viên|Lãnh Địa|Quận|Tỉnh|Bờ|Vách|Nguồn|Cửa|Độ|Trạm|Nhà|Sảnh|Đài|Đình|Vực|Địa|Hành Tỉnh|Công Quốc)/i;

  /** Nhan quy mo / loai dia diem trong Lorebook V4.3.4 */
  var SCALE_RE = new RegExp('(^|[\\s|' + FW_PIPE + ',' + FW_COMMA + '\\[\\]])(?:Quy mô lãnh địa|Quy mô thành phố|Quy mô|Loại địa điểm|Thể loại địa điểm|Đẳng cấp quy mô|Cấp quy mô)\\s*' + RE_COLON + '\\s*([^\\n|' + FW_PIPE + '\\[\\]]{1,40})', 'im');

  /** Bang 8 bac quy mo chuan v1.0.21 (them bac 8: Vi Dien) */
  var TIER_NAMES = [
    'Thôn Trang',
    'Thôn Trấn Nhỏ',
    'Thị Trấn Trung Bình',
    'Thành Phố Lớn',
    'Siêu Đô Thị',
    'Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc',
    'Đại Quốc',
    'Vị Diện',
  ];

  /** Quy tac anh xa quy mo goc ve 7 bac chuan */
  var TIER_RULES = [
    [/^thôn trang$/i, 'Thôn Trang'],
    [/^thôn trấn nhỏ$/i, 'Thôn Trấn Nhỏ'],
    [/^thị trấn trung bình$/i, 'Thị Trấn Trung Bình'],
    [/^thành phố lớn$/i, 'Thành Phố Lớn'],
    [/^siêu đô thị$/i, 'Siêu Đô Thị'],
    [/^tiểu quốc hoặc hành tỉnh đế quốc$/i, 'Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc'],
    [/^đại quốc$/i, 'Đại Quốc'],
    [/^vị diện(?:\s*(?:cấp|bậc))?$/i, 'Vị Diện'],

    [/^(thôn lạc|thôn nhỏ|thôn|ấp|bản|trại|doanh trại|tụ lạc)$/i, 'Thôn Trang'],
    [/^(thôn trấn cỡ nhỏ|thị trấn nhỏ|hương trấn|tiểu trấn|trấn nhỏ|trấn|giáo đường cỡ nhỏ)$/i, 'Thôn Trấn Nhỏ'],
    [/^(thị trấn cỡ trung|thị trấn vừa|trấn cỡ trung|thị trấn thánh sở cỡ trung|thánh sở cỡ trung|giáo đường cỡ trung|tiền đồn|quan ải|pháo đài|quân cảng|cảng|cảng thị)$/i, 'Thị Trấn Trung Bình'],
    [/^(thành phố cỡ lớn|đại thành thị|thành phố|đại thành|cảng thị cỡ lớn|thành bang cỡ lớn|thánh địa thích khách)$/i, 'Thành Phố Lớn'],
    [/^(siêu cấp thành thị|siêu thành phố|thành phố khổng lồ|đại đô thị|đô thị|thành bang khổng lồ|đại thành bang|thành bang|thành bang tự do|cảng thị khổng lồ|cảng tự do)$/i, 'Siêu Đô Thị'],
    [/^(cấp thủ đô|thủ đô|vương đô|đế đô|đô thành|thủ phủ|cấp khu sinh thái viễn cổ|khu sinh thái viễn cổ|siêu khu sinh thái)$/i, 'Siêu Đô Thị'],
    [/^(hành tỉnh|hành tỉnh đế quốc|tỉnh|tiểu quốc|công quốc|bá quốc|hầu quốc)$/i, 'Tiểu Quốc Hoặc Hành Tỉnh Đế Quốc'],
    [/^(vương quốc|đế quốc|liên bang|liên minh|hãn quốc|đại công quốc)$/i, 'Đại Quốc'],
  ];

  var RE_NOT_SCALE_UNIT = /^\d+\s*(người|nhân khẩu|mét|m|dặm|trượng|km)/i;
  var RE_NOT_SCALE_WORD = new RegExp('^(chiều cao|diện tích|chiều dài|chiều rộng|dân số|đồn trú)\\s*' + RE_COLON, 'i');

  function cleanTier(raw) {
    var t = String(raw || '').trim();
    if (!t) return '';
    if (RE_GT.test(t)) return '';
    if (RE_NOT_SCALE_UNIT.test(t)) return '';
    if (/^(dưới|trên|khoảng|tầm)\s*\d+/i.test(t)) return '';
    if (RE_NOT_SCALE_WORD.test(t)) return '';
    if (/^\d/.test(t) && !/(cấp|bậc|hạng)/i.test(t)) return '';

    var stem = t.replace(RE_ANY_PAREN, '').trim();
    var cands = [t, stem];
    var inParen = (t.match(RE_IN_PAREN) || []).join(' ')
      .replace(RE_PAREN_CHARS, ' ').trim();

    for (var i = 0; i < cands.length; i += 1) {
      var c = String(cands[i] || '').trim();
      if (!c) continue;
      var segs = c.split(RE_RANGE).map(function (x) { return x.trim(); }).filter(Boolean);
      if (segs.length > 1) {
        var best = '';
        for (var s = 0; s < segs.length; s += 1) {
          var one = cleanTier(segs[s]);
          if (one && TIER_NAMES.indexOf(one) > TIER_NAMES.indexOf(best)) best = one;
        }
        if (best) return best;
      }
      for (var r = 0; r < TIER_RULES.length; r += 1) {
        if (TIER_RULES[r][0].test(c)) return TIER_RULES[r][1];
      }
    }
    if (inParen) {
      for (var r2 = 0; r2 < TIER_RULES.length; r2 += 1) {
        if (TIER_RULES[r2][0].test(inParen)) return TIER_RULES[r2][1];
      }
    }
    return '';
  }

  function placeScale(content) {
    var m = String(content || '').match(SCALE_RE);
    if (!m) return '';
    return cleanTier(m[2]);
  }

  function placeScaleRaw(content) {
    var m = String(content || '').match(SCALE_RE);
    return m ? m[2].trim() : '';
  }

  function pickField(content, keys) {
    for (var i = 0; i < keys.length; i += 1) {
      var re = new RegExp('(?:^|[\\s' + RE_PIPE.slice(1, -1) + '])' + escRe(keys[i]) + '\\s*' + RE_COLON + '\\s*([^\\n]{1,100})', 'im');
      var m = String(content || '').match(re);
      if (m && m[1].trim()) return m[1].trim();
    }
    return '';
  }

  /**
   * Phan tich cac hanh tinh tu muc Dia Ly -> "Phan bo khu vuc".
   */
  function parseProvinces(fac) {
    var out = [];
    var src = '';

    var pool = (fac.overview || []).concat(fac.places || []);
    for (var i = 0; i < pool.length; i += 1) {
      var c = String(pool[i].content || '');
      if (!/Phân bố khu vực/i.test(c)) continue;
      src = c;
      break;
    }
    if (!src) return out;

    var lines = src.split(/\r?\n/);
    var inBlock = false;
    var baseIndent = -1;
    var cur = null;

    var indentOf = function (s) {
      var m = String(s).match(/^(\s*)/);
      return m ? m[1].replace(/\t/g, '  ').length : 0;
    };
    var PROV_PREFIX = new RegExp('^(Tỉnh|Châu|Quận|Đại Khu|Hành Tỉnh|Lãnh Địa|Khu Quản Hạt)\\s+(.{1,30}?)\\s*' + RE_COLON + '\\s*$', 'i');
    var PROV_SUFFIX = new RegExp('^(.{1,30}?)\\s*(Tỉnh|Châu|Quận|Đại Khu|Hành Tỉnh|Lãnh Địa|Khu Quản Hạt)\\s*' + RE_COLON + '\\s*$', 'i');
    var RE_BLOCK_HDR = new RegExp('^Phân bố khu vực\\s*' + RE_COLON + '?$', 'i');
    var RE_INTRO = new RegExp('^(?:Giới thiệu|Thuyết minh|Khái lược|Mô tả)\\s*' + RE_COLON + '\\s*(.*)$', 'i');
    var RE_TOWNS = new RegExp('^(?:Thị trấn đặc sắc|Thành phố chính|Thị trấn|Thành phố|Trực thuộc)\\s*' + RE_COLON + '\\s*(.+)$', 'i');
    var RE_CAP = new RegExp('^([^:' + FW_COLON + ']{1,40}?)\\s*[' + FW_OPEN_PAREN + '(](Thủ đô|Tỉnh lỵ|Tỉnh phủ|Thủ phủ|Thành chính)[^' + FW_CLOSE_PAREN + ')]*[' + FW_CLOSE_PAREN + ')]\\s*(?:' + RE_COLON + '.*)?$', 'i');
    var RE_CITY_LINE = new RegExp('^([^:' + FW_COLON + ']{1,36}?)\\s*' + RE_COLON + '\\s*\\S');

    for (var li = 0; li < lines.length; li += 1) {
      var raw = lines[li];
      if (!raw || !raw.trim()) continue;
      var ind = indentOf(raw);
      var txt = raw.trim();

      if (RE_BLOCK_HDR.test(txt)) { inBlock = true; baseIndent = ind; continue; }
      if (!inBlock) continue;
      if (ind <= baseIndent) { inBlock = false; cur = null; continue; }

      var pm1 = txt.match(PROV_PREFIX);
      var pm2 = pm1 ? null : txt.match(PROV_SUFFIX);
      if (pm1) {
        cur = { name: pm1[1].trim() + ' ' + pm1[2].trim(), capital: '', cities: [], desc: '' };
        out.push(cur);
        continue;
      }
      if (pm2) {
        cur = { name: pm2[1].trim() + ' ' + pm2[2].trim(), capital: '', cities: [], desc: '' };
        out.push(cur);
        continue;
      }
      if (!cur) continue;

      var im = txt.match(RE_INTRO);
      if (im) { cur.desc = im[1].trim(); continue; }

      var fm = txt.match(RE_TOWNS);
      if (fm) {
        var list = fm[1].split(RE_SPLIT_LIST);
        for (var q = 0; q < list.length; q += 1) {
          var nm = stripParen(list[q]);
          if (nm && cur.cities.indexOf(nm) < 0) cur.cities.push(nm);
        }
        continue;
      }

      var cm = txt.match(RE_CAP);
      if (cm) {
        var cn = cm[1].trim();
        if (cn && cur.cities.indexOf(cn) < 0) cur.cities.push(cn);
        cur.capital = cn;
        continue;
      }

      var names = txt.match(RE_CITY_LINE);
      if (names) {
        var n2 = stripParen(names[1]);
        if (n2 && /^(?:Thành|Thị Trấn|Trấn|Thôn|Bảo|Pháo Đài|Cảng)\b/i.test(n2) && cur.cities.indexOf(n2) < 0) {
          cur.cities.push(n2);
        }
      }
    }
    return out.filter(function (p) { return p.cities.length > 0; });
  }

  function stripParen(s) {
    return String(s || '').replace(RE_ANY_PAREN, '').replace(RE_TRAIL_PUNCT, '').trim();
  }

  function buildFactionTree(entries) {
    var factions = {};

    // Nhan dien cac sub-faction (tieu the luc)
    var subFactions = {};
    var i0;
    for (i0 = 0; i0 < entries.length; i0 += 1) {
      var s0 = splitFactionTag(entries[i0].comment);
      if (!s0 || !s0.name) continue;
      if (placeScale(entries[i0].content)) continue;
      var b0 = String(entries[i0].content || '');
      if (countHits(FACTION_FIELD, b0) > 0) subFactions[s0.name] = true;
    }

    var TYPE_TAG = /^(Địa Khối|Thị Trấn|Thành Phố|Thôn Lạc|Thôn Trang|Hương Trấn|Pháo Đài|Cảng|Quân Cảng|Thánh Sở|Thành Phố Lớn|Thị Trấn Trung Bình|Thôn Trấn Nhỏ|Siêu Đô Thị|Tiểu Quốc|Hành Tỉnh|Hành Tỉnh Đế Quốc|Thế Lực|Bản Gốc|Mở Rộng Lãnh Địa|DLC|Địa Điểm|Địa Danh|Khu Thành|Khu Vực|Tụ Lạc|Doanh Trại|Quan Ải|Di Tích|Thắng Cảnh|Kiến Trúc|Cơ Sở|Tuyến Phân Cách|Lễ Hội|Sự Kiện|Nhân Vật|Vai Trò|Tổ Chức|Chế Độ|Truyền Thuyết|Phái Hệ|Kinh Tế|Quân Sự|Văn Hóa|Địa Lý|Lịch Sử|Vương Quốc|Đế Quốc|Công Quốc|Hầu Quốc|Bá Quốc|Đại Công Quốc|Tự Trị Lĩnh|Thuộc Địa|Thành Bang|Liên Bang|Liên Minh|Bộ Lạc|Thị Tộc|Quận|Châu|Tỉnh|Huyện|Thánh Đô|Vương Đình Chính Thống)$/i;

    var townOfProvince = {};
    var placeNames = {};
    (function mapProvinces() {
      var PARENT_PATTERN = /(?:Tỉnh|Châu|Quận|Đạo|Phủ|Đại Khu|Hành Tỉnh|Lãnh Địa|Khu Quản Hạt|Công Quốc|Vương Quốc|Vương Lĩnh|Tổng Đốc Khu|Khu Tự Trị|Đặc Khu|Khu Vực|Địa Khối|Quần Đảo|Bán Đảo|Bình Nguyên|Bồn Địa|Cao Nguyên|Sơn Mạch|Rừng|Thảo Nguyên|Sa Mạc|Bờ Biển|Hải Ngạn|Biển|Hải|Vịnh)$|^(?:Tỉnh|Châu|Quận|Hành Tỉnh|Công Quốc|Vương Quốc|Khu Vực|Khu|Bán Đảo|Bồn Địa|Rừng|Bờ Biển)\s+\S+/i;

      var CHILD_FIELDS = [
        'Thị trấn đặc sắc', 'Thị trấn chính', 'Thị trấn trực thuộc', 'Danh sách thị trấn', 'Thị trấn',
        'Thành phố chính', 'Thành phố trực thuộc', 'Danh sách thành phố', 'Thành phố quan trọng', 'Thành phố',
        'Khu vực quản hạt', 'Trực thuộc', 'Địa điểm quan trọng', 'Địa điểm chính',
        'Thủ phủ', 'Tỉnh lỵ', 'Trị sở', 'Thủ đô',
      ];

      var splitTowns = function (raw) {
        return String(raw || '')
          .split(RE_SPLIT_TOWNS)
          .map(function (x) { return String(x).replace(RE_ANY_PAREN, '').trim(); })
          .filter(function (x) { return !!x && x.length <= 40; });
      };

      for (var pi = 0; pi < entries.length; pi += 1) {
        var pe = entries[pi];
        var psp = splitFactionTag(pe.comment);
        if (!psp || !psp.name) continue;
        placeNames[psp.name] = true;
      }

      for (var pj = 0; pj < entries.length; pj += 1) {
        var pe2 = entries[pj];
        var psp2 = splitFactionTag(pe2.comment);
        if (!psp2 || !psp2.name) continue;
        if (!PARENT_PATTERN.test(psp2.name)) continue;

        var body = String(pe2.content || '');
        for (var ci = 0; ci < CHILD_FIELDS.length; ci += 1) {
          var fld = CHILD_FIELDS[ci];
          var re = new RegExp('(?:^|[\\s|' + FW_PIPE + '])' + escRe(fld) + '\\s*' + RE_COLON + '\\s*([^\\n]+)', 'im');
          var mm = body.match(re);
          if (!mm) continue;
          var towns = splitTowns(mm[1]);
          for (var ti = 0; ti < towns.length; ti += 1) {
            var t = towns[ti];
            if (!placeNames[t]) continue;
            if (t === psp2.name) continue;
            if (!townOfProvince[t]) townOfProvince[t] = psp2.name;
          }
        }
      }
    })();

    for (var i = 0; i < entries.length; i += 1) {
      var e = entries[i];
      var sp = splitFactionTag(e.comment);
      if (!sp) continue;
      if (!factions[sp.faction]) {
        factions[sp.faction] = { name: sp.faction, places: [], overview: [] };
      }
      var scale = placeScale(e.content);
      var node = {
        faction: sp.faction,
        tags: sp.tags,
        name: sp.name || '(Tổng Quan)',
        len: e.content.length,
        scale: scale,
        where: pickField(e.content, ['Vị trí địa lý', 'Vị trí', 'Địa điểm']),
        people: pickField(e.content, ['Cấu trúc dân số', 'Cơ cấu dân số', 'Cấu tạo dân số', 'Dân số thường trú', 'Dân số']),
        content: e.content,
        comment: e.comment,
        isPlace: false,
      };

      var byName = NOT_PLACE.test(sp.name);
      var byTag = sp.tags.some(function (t) { return NOT_PLACE_TAG.test(t); });
      var bySelf = !sp.name
        || sp.name === sp.faction
        || (sp.rawFaction && sp.name === sp.rawFaction)
        || canonFaction(sp.name) === sp.faction;
      var body = String(e.content || '');
      var geoN = countHits(GEO_FIELD, body);
      var facN = countHits(FACTION_FIELD, body);
      var geoName = GEO_NAME.test(sp.name);
      var byField = geoN > 0 && geoN >= facN;
      var strongName = /(?:Khu Trực Hạt|Khu Quản Hạt|Hành Tỉnh|Công Quốc|Bán Đảo|Quần Đảo|Bồn Địa|Cao Nguyên|Bình Nguyên|Sơn Mạch|Địa Khối)$/i.test(sp.name)
        || /^(?:Tỉnh|Châu|Quận|Khu Trực Hạt|Khu)\s+\S+/i.test(sp.name);
      node.isPlace = !byName && !byTag && !bySelf
        && (!!scale || byField || strongName || (geoName && facN === 0));
      node.why = scale ? 'scale' : (byField ? 'field' : (strongName ? 'strongname' : (geoName && facN === 0 ? 'name' : '')));

      var parent = '';
      for (var ti = sp.tags.length - 1; ti >= 0; ti -= 1) {
        var tk = String(sp.tags[ti] || '');
        if (!tk) continue;
        if (NOT_PLACE_TAG.test(tk)) break;
        if (TYPE_TAG.test(tk)) continue;
        if (tk === sp.name) continue;
        parent = tk;
        break;
      }
      if (!parent && townOfProvince[sp.name]) parent = townOfProvince[sp.name];

      if (!parent) {
        var dash = sp.name.indexOf('-');
        if (dash > 1) {
          var head = sp.name.slice(0, dash).trim();
          if (placeNames[head] && head !== sp.name && !TYPE_TAG.test(head) && !NOT_PLACE_TAG.test(head)) {
            parent = head;
          }
        }
      }

      node.parent = parent;
      node.depth = parent ? 2 : 1;

      if (node.isPlace) factions[sp.faction].places.push(node);
      else factions[sp.faction].overview.push(node);
    }

    (function fixDepth() {
      for (var fk in factions) {
        if (!Object.prototype.hasOwnProperty.call(factions, fk)) continue;
        var list = factions[fk].places;
        var byName = {};
        for (var ai = 0; ai < list.length; ai += 1) byName[list[ai].name] = list[ai];
        for (var bi = 0; bi < list.length; bi += 1) {
          var n = list[bi];
          var d = 1;
          var cur = n.parent;
          var guard = 0;
          while (cur && guard < 12) {
            d += 1;
            var up = byName[cur];
            cur = up ? up.parent : '';
            guard += 1;
          }
          n.depth = d;
        }
      }
    })();

    var FAC_KEYS = Object.keys(factions);
    for (var fi = 0; fi < FAC_KEYS.length; fi += 1) {
      var fname = FAC_KEYS[fi];
      var fac = factions[fname];

      var declared = [];
      var ovs = fac.overview;
      var RE_MC = new RegExp('(?:^|[\\s|' + FW_PIPE + '])(?:Thành phố chính|Thành phố cốt lõi|Thành phố trực thuộc|Danh sách thành phố|Thành phố quan trọng)\\s*' + RE_COLON + '\\s*([^\\n]{1,360})', 'im');
      var RE_CT = new RegExp('(?:^|[\\s|' + FW_PIPE + '])Lãnh thổ cốt lõi\\s*' + RE_COLON + '\\s*([^\\n]{1,140})', 'im');
      for (var oi = 0; oi < ovs.length; oi += 1) {
        var oc = String(ovs[oi].content || '');
        var mm = oc.match(RE_MC);
        if (mm) {
          var parts = mm[1].split(RE_SPLIT_LIST);
          for (var pi = 0; pi < parts.length; pi += 1) {
            var nm0 = parts[pi].replace(RE_ANY_PAREN, '').trim();
            if (nm0 && declared.indexOf(nm0) < 0) declared.push(nm0);
          }
        }
        var cm = oc.match(RE_CT);
        if (cm) {
          var rg0 = cm[1]
            .replace(/^(?:Toàn bộ|Toàn cảnh)\s+/i, '')
            .replace(/\s*(?:toàn cảnh|phạm vi|khu vực|không bao gồm.*)$/i, '')
            .replace(RE_TRAIL_PUNCT, '').trim();
          if (rg0 && declared.indexOf(rg0) < 0) declared.push(rg0);
        }
      }

      var used = {};
      var pls = fac.places;
      var nameSet = {};
      for (var pk = 0; pk < pls.length; pk += 1) nameSet[pls[pk].name] = pls[pk];

      for (var pa = 0; pa < pls.length; pa += 1) {
        var paNode = pls[pa];
        if (!paNode.parent) continue;
        used[paNode.parent] = (used[paNode.parent] || 0) + 1;
      }

      var groups = [];
      var usedKeys = Object.keys(used);
      for (var ui = 0; ui < usedKeys.length; ui += 1) {
        var un = usedKeys[ui];
        var isDeclared = declared.indexOf(un) >= 0;
        if (!isDeclared && used[un] < 2) continue;
        if (TYPE_TAG.test(un)) continue;
        groups.push({
          name: un,
          kind: nameSet[un] ? 'node' : (isDeclared ? 'declared' : 'inferred'),
          count: used[un],
        });
      }
      for (var di = 0; di < declared.length; di += 1) {
        var dn = declared[di];
        if (used[dn]) continue;
        if (TYPE_TAG.test(dn) || dn === fname) continue;
        if (nameSet[dn]) continue;
        groups.push({ name: dn, kind: 'declared-empty', count: 0 });
      }
      fac.groups = groups;
      fac.declared = declared;

      // Tang Cong Quoc (vd: Lien Minh Northgard)
      var duchies = [];
      var ovAll = fac.overview.concat(fac.places);
      var RE_DUCHY_CAP = new RegExp('(?:^|[\\s|' + FW_PIPE + '])Thủ phủ\\s*' + RE_COLON + '\\s*([^\\n|' + FW_PIPE + FW_COMMA + ',]{1,40})', 'im');
      var RE_DUCHY_CORE = new RegExp('(?:^|[\\s|' + FW_PIPE + '])Lãnh thổ cốt lõi\\s*' + RE_COLON + '\\s*([^\\n|' + FW_PIPE + ']{1,80})', 'im');
      var RE_DUCHY_ENCL = new RegExp('(?:^|[\\s|' + FW_PIPE + '])(?:Khu vực vùng đất lọt|Vùng đất lọt|Khu vực kiểm soát|Khu vực phòng thủ biên giới)\\s*' + RE_COLON + '\\s*([^\\n|' + FW_PIPE + ']{1,120})', 'im');
      var RE_DUCHY_EXCL = new RegExp('[' + FW_COMMA + ',]\\s*(?:không bao gồm|trừ).*$', 'i');
      for (var qi = 0; qi < ovAll.length; qi += 1) {
        var q = ovAll[qi];
        var qc = String(q.content || '');
        var capM = qc.match(RE_DUCHY_CAP);
        if (!capM) continue;
        var coreM = qc.match(RE_DUCHY_CORE);
        var enclM = qc.match(RE_DUCHY_ENCL);

        var cap = capM[1].trim();
        var core = coreM ? coreM[1]
          .replace(/^(?:Toàn bộ|Toàn cảnh)\s+/i, '')
          .replace(/\s*(?:toàn cảnh|phạm vi)$/i, '')
          .replace(RE_DUCHY_EXCL, '')
          .replace(RE_TRAIL_PUNCT, '').trim() : '';
        var encl = [];
        if (enclM) {
          for (var ei = 0; ei < fac.places.length; ei += 1) {
            var pn = fac.places[ei].name;
            if (pn && enclM[1].indexOf(pn) >= 0 && encl.indexOf(pn) < 0) encl.push(pn);
          }
        }
        duchies.push({
          name: q.name,
          capital: cap,
          core: core,
          enclaves: encl,
          overview: q.content,
        });
      }
      fac.duchies = duchies;

      for (var ri = 0; ri < fac.places.length; ri += 1) {
        var rp = fac.places[ri];
        for (var dj = 0; dj < duchies.length; dj += 1) {
          if (duchies[dj].core && rp.name === duchies[dj].core) {
            rp.region = true;
            rp.duchy = duchies[dj].name;
          }
          if (duchies[dj].capital && rp.name === duchies[dj].capital) {
            rp.capital = true;
            rp.duchy = duchies[dj].name;
          }
        }
      }

      // Tang Hanh Tinh
      var provinces = parseProvinces(fac);
      for (var pi2 = 0; pi2 < provinces.length; pi2 += 1) {
        var pv = provinces[pi2];
        for (var pj2 = 0; pj2 < pv.cities.length; pj2 += 1) {
          for (var pk2 = 0; pk2 < fac.places.length; pk2 += 1) {
            var pp = fac.places[pk2];
            if (pp.name !== pv.cities[pj2]) continue;
            pp.province = pv.name;
            if (pv.name === (pv.capital || '')) pp.capital = true;
          }
        }
        if (pv.capital) {
          for (var pl = 0; pl < fac.places.length; pl += 1) {
            if (fac.places[pl].name === pv.capital) fac.places[pl].provinceCapital = pv.name;
          }
        }
      }
      fac.provinces = provinces;

      var nRegion = 0;
      var nCapital = 0;
      var nChild = 0;
      var nCity = 0;
      for (var vi = 0; vi < fac.places.length; vi += 1) {
        var vp = fac.places[vi];
        if (vp.region) nRegion += 1;
        else if (vp.capital) nCapital += 1;
        else if (vp.parent) nChild += 1;
        else nCity += 1;
      }
      var nDuchy = duchies.length;
      fac.size = {
        duchies: nDuchy,
        regions: nRegion,
        capitals: nCapital,
        cities: nCity,
        districts: nChild,
        places: fac.places.length,
        overviews: fac.overview.length,
      };
      var bits = [];
      if (nDuchy) {
        bits.push(nDuchy + ' Công quốc');
        if (nCity) bits.push(nCity + ' Thành');
      } else if (nCity) {
        bits.push(nCity + ' Thành');
      }
      if (nRegion) bits.push(nRegion + ' Cương vực');
      if (nChild) bits.push(nChild + ' Phân khu');
      fac.kind = bits.length ? bits.join(' · ')
        : (fac.places.length ? 'Chỉ có mục địa điểm' : 'Chỉ có tổng quan');
    }

    return factions;
  }

  /* ---------------------------------------------------------- Xuat ra ngoai */

  var cache = null;

  function scan(force) {
    if (cache && !force) return Promise.resolve(cache);
    return readAll().then(function (entries) {
      cache = {
        entries: entries,
        factions: buildFactionTree(entries),
        names: listNames(),
        count: entries.length,
        err: entries.length ? '' : 'Không đọc được mục nào trong Worldbook',
        at: Date.now(),
      };
      return cache;
    });
  }

  function scanSync() { return cache; }

  host.__fiefBook = {
    scan: scan,
    scanSync: scanSync,
    readAll: readAll,
    readOne: readOne,
    buildFactionTree: buildFactionTree,
    splitFactionTag: splitFactionTag,
    canonFaction: canonFaction,
    listNames: listNames,
    normalize: normalize,
    placeScale: placeScale,
    placeScaleRaw: placeScaleRaw,
    // Giu bi danh debug cu nhung tra ve bang 8 bac hien tai
    cleanTier7: cleanTier,
    TIER7: TIER_NAMES,
    pickField: pickField,
    debug: function () {
      var th = TH();
      var d = {
        TavernHelper: !!th,
        worldbookNames: listNames(),
        hasGetWorldbook: !!(th && typeof th.getWorldbook === 'function'),
        cachedEntries: cache ? cache.count : null,
      };
      try {
        if (th && typeof th.getCharWorldbookNames === 'function') {
          d.charWorldbooks = th.getCharWorldbookNames('current');
        }
      } catch (e) { d.charWorldbooks = 'ERR ' + e.message; }
      return d;
    },
    probe: function () {
      var names = listNames();
      return Promise.all(names.map(function (n) {
        return readOne(n).then(function (l) { return { book: n, entries: l ? l.length : 0 }; });
      })).then(function (rows) {
        return { bookCount: names.length, details: rows };
      });
    },
  };
})();

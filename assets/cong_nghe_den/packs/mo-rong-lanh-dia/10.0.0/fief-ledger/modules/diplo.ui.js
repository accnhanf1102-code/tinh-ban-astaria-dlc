/**
 * Trang Ngoai Giao · Logic
 *
 * Ba khoi noi dung:
 *   1. Lan bang         -- cac the luc ghi trong [Lan bang:] cua lanh dia hien tai
 *   2. The luc thien ha -- cac the luc duoc quet tu Worldbook ([Ban Goc][The Luc])
 *   3. Ho so dia diem   -- ban goc Worldbook -> AI bien soan thanh ho so lanh dia
 *
 * Danh sach duoc quet dong luc chay, khong hardcode.
 *
 * Xuat ra: window.__fiefDiplo
 */
(function () {
  'use strict';

  var host = (typeof window !== 'undefined' && window.__fiefHost) || (typeof window !== 'undefined' ? window : globalThis);
  var BOOK = function () { return host.__fiefBook || null; };
  var AI = function () { return host.__fiefAI || null; };
  var PROMPT = function () {
    var p = host.__fiefPrompts;
    if (!p) return null;
    if (p.diplomacy) return p.diplomacy;
    var ks = Object.keys(p);
    return ks.length ? p[ks[0]] : null;
  };

  /* ------------------------------------------------------------ Trang thai */

  var S = {
    faction: '',
    place: '',
    expanded: {},
    profile: null,
    busy: false,
    err: '',
    showRaw: false,
    ready: false,
    scanned: false,
    scanning: false,
    scanErr: '',
    mode: '',
    neighbour: [],
    neighbourAsked: false,
    ownTier: '',
  };

  var PREF = 'fief-ledger-diplo-v2';
  var CACHE = 'fief-ledger-diplo-cache-v1';

  function loadPref() {
    try {
      var r = host.localStorage && host.localStorage.getItem(PREF);
      if (!r) return;
      var p = JSON.parse(r);
      if (p && typeof p === 'object') {
        if (typeof p.faction === 'string') S.faction = p.faction;
        if (typeof p.place === 'string') S.place = p.place;
      }
    } catch (e) { /* bo qua */ }
  }

  function savePref() {
    try {
      if (host.localStorage) host.localStorage.setItem(PREF, JSON.stringify({ faction: S.faction, place: S.place }));
    } catch (e) { /* bo qua */ }
  }

  /** Ho so AI duoc cache cuc bo theo "the luc|dia diem", khong ghi vao Worldbook hay bien chat */
  function cacheKey(f, p) { return String(f) + '|' + String(p); }

  function cacheLoad() {
    try {
      var r = host.localStorage && host.localStorage.getItem(CACHE);
      return r ? JSON.parse(r) : {};
    } catch (e) { return {}; }
  }

  function cacheGet(f, p) {
    var all = cacheLoad();
    return all[cacheKey(f, p)] || null;
  }

  function cachePut(f, p, val) {
    try {
      var all = cacheLoad();
      all[cacheKey(f, p)] = val;
      var ks = Object.keys(all);
      if (ks.length > 40) {
        ks.sort(function (a, b) { return (all[a]._at || 0) - (all[b]._at || 0); });
        for (var i = 0; i < ks.length - 40; i += 1) delete all[ks[i]];
      }
      if (host.localStorage) host.localStorage.setItem(CACHE, JSON.stringify(all));
    } catch (e) { /* bo qua */ }
  }

  function cacheDrop(f, p) {
    try {
      var all = cacheLoad();
      delete all[cacheKey(f, p)];
      if (host.localStorage) host.localStorage.setItem(CACHE, JSON.stringify(all));
    } catch (e) { /* bo qua */ }
  }

  /* ------------------------------------------------------------ Tien ich */

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }

  function crest(name) {
    var s = String(name || '').replace(/^\[.*?\]/, '').trim();
    return s ? s.charAt(0).toUpperCase() : '·';
  }

  function factionKind(name) {
    if (/Thánh Quốc|Giáo Đình|Giáo Quốc/i.test(name)) return 'Thần Quyền';
    if (/Đế Quốc/i.test(name)) return 'Đế Chế';
    if (/Vương Quốc/i.test(name)) return 'Vương Quyền';
    if (/Liên Minh/i.test(name)) return 'Chư Bang';
    if (/Pháp Hoàn/i.test(name)) return 'Hợp Nghị';
    if (/Liên Bang/i.test(name)) return 'Thành Bang';
    if (/Vương Đình/i.test(name)) return 'Vương Đình';
    if (/Minh Ước/i.test(name)) return 'Quả Đầu';
    if (/Công Quốc/i.test(name)) return 'Công Quốc';
    return 'Thế Lực';
  }

  function canonName(raw) {
    var b = BOOK();
    if (b && typeof b.canonFaction === 'function') return b.canonFaction(raw);
    return String(raw || '').trim();
  }

  /* ------------------------------------------------------------ Lay du lieu */

  function book() {
    var b = BOOK();
    if (!b) return null;
    try { return b.scanSync(); } catch (e) { return null; }
  }

  function ensureScan() {
    var b = BOOK();
    if (!b) { S.ready = false; S.scanErr = 'Module Worldbook chưa được tải'; return; }
    if (S.ready || S.scanning) return;
    S.scanning = true;
    S.scanErr = '';
    try {
      b.scan(false).then(function (c) {
        S.scanning = false;
        S.scanned = true;
        S.ready = !!(c && c.count);
        S.scanErr = c && c.err ? c.err : '';
        rerender(null);
      }).catch(function (e) {
        S.scanning = false;
        S.scanned = true;
        S.ready = false;
        S.scanErr = (e && e.message) || String(e);
        rerender(null);
      });
    } catch (e) {
      S.scanning = false;
      S.scanned = true;
      S.ready = false;
      S.scanErr = (e && e.message) || String(e);
    }
  }

  function rescan() {
    var b = BOOK();
    if (!b) return;
    S.scanning = true; S.scanErr = ''; S.ready = false;
    rerender(null);
    b.scan(true).then(function (c) {
      S.scanning = false;
      S.scanned = true;
      S.ready = !!(c && c.count);
      S.scanErr = c && c.err ? c.err : '';
      rerender(null);
    }).catch(function (e) {
      S.scanning = false;
      S.scanned = true;
      S.scanErr = (e && e.message) || String(e);
      rerender(null);
    });
  }

  function factions() {
    var c = book();
    if (!c) return [];
    var names = Object.keys(c.factions);
    names.sort(function (a, b) {
      var d = c.factions[b].places.length - c.factions[a].places.length;
      return d || String(a).localeCompare(String(b), 'vi');
    });
    return names.map(function (n) {
      return {
        name: n,
        kind: factionKind(n),
        places: c.factions[n].places,
        overview: c.factions[n].overview,
        duchies: c.factions[n].duchies,
        provinces: c.factions[n].provinces,
        groups: c.factions[n].groups,
        size: c.factions[n].size,
      };
    });
  }

  function neighbours() {
    var c = book();
    var out = [];
    var list = Array.isArray(S.neighbour) ? S.neighbour : [];
    for (var i = 0; i < list.length; i += 1) {
      var raw = list[i];
      var rawName = typeof raw === 'string' ? raw : (raw && raw.name) || '';
      var name = canonName(rawName);
      var tone = typeof raw === 'object' && raw ? (raw.tone || '') : '';
      var note = typeof raw === 'object' && raw ? (raw.note || '') : '';
      var label = typeof raw === 'object' && raw ? (raw.label || '') : '';
      if (!name) continue;
      out.push({
        name: name,
        tone: tone,
        note: note,
        label: label,
        faction: c && c.factions[name] ? c.factions[name] : null,
      });
    }
    return out;
  }

  function currentFaction() {
    var fs = factions();
    var target = canonName(S.faction);
    for (var i = 0; i < fs.length; i += 1) if (fs[i].name === target || fs[i].name === S.faction) return fs[i];
    return fs.length ? fs[0] : null;
  }

  function currentPlace() {
    var f = currentFaction();
    if (!f) return null;
    for (var i = 0; i < f.places.length; i += 1) if (f.places[i].name === S.place) return f.places[i];
    return null;
  }

  /* ------------------------------------------------------------ Hien thi: Lan bang */

  function renderNeighbours() {
    var ns = neighbours();
    if (!ns.length) return '';
    var out = '<div class="fl-dip-h" style="margin-top:4px"><b>LÂN BANG</b><em>Neighbours</em><s></s></div>';
    out += '<div class="fl-dw">';
    for (var i = 0; i < ns.length; i += 1) {
      var n = ns[i];
      var on = (n.name === S.faction || n.name === canonName(S.faction)) ? ' on' : '';
      var cnt = n.faction ? n.faction.places.length : 0;
      out += '<div class="fl-dw-card' + on + '" data-dw-faction="' + esc(n.name) + '">'
        + '<div class="fl-dw-nm">' + esc(n.name) + '</div>'
        + '<div class="fl-dw-sub">'
        + (function () {
          var shown = n.note || n.label || '';
          if (!shown && !n.tone) return esc(factionKind(n.name));
          var cls = n.tone === 'bad' ? ' fl-dw-tone bad' : (n.tone === 'ok' ? ' fl-dw-tone ok' : ' fl-dw-tone');
          return '<span class="' + cls.trim() + '">' + esc(shown || factionKind(n.name)) + '</span>';
        })()
        + '</div>'
        + '<div class="fl-dw-cnt">'
        + (cnt ? cnt + ' <i>địa điểm</i>' : '<i>Worldbook chưa có mục địa điểm</i>')
        + '</div></div>';
    }
    out += '</div>';
    return out;
  }

  /* ------------------------------------------------------------ Hien thi: The luc thien ha */

  function renderFactions() {
    var fs = factions();
    if (!fs.length) {
      return '<div class="fl-dw-load"><b>KHÔNG ĐỌC ĐƯỢC WORLDBOOK</b>'
        + 'Trang Ngoại Giao cần đọc các mục thế lực trong Worldbook, hiện chưa quét được mục nào.<br>'
        + 'Hãy kiểm tra Worldbook bản gốc Thiên Chương Định Mệnh đã được bật trong SillyTavern, rồi tải lại trang.<br><br>'
        + '<span style="font-size:10.5px;opacity:.72">Kiểm tra qua Console: <code>__fiefBook.debug()</code></span></div>';
    }
    var out = '<div class="fl-dw">';
    for (var i = 0; i < fs.length; i += 1) {
      var f = fs[i];
      var on = f.name === S.faction ? ' on' : '';
      var sz = f.size || {};
      var big = '';
      if (sz.duchies) big = sz.duchies + ' Công quốc';
      else if (sz.cities) big = sz.cities + ' Thành';
      out += '<div class="fl-dw-card' + on + '" data-dw-faction="' + esc(f.name) + '">'
        + '<div class="fl-dw-nm">' + esc(f.name) + '</div>'
        + '<div class="fl-dw-sub">' + esc(f.kind || '') + '</div>'
        + '<div class="fl-dw-cnt">'
        + (big ? '<b>' + esc(big) + '</b>' : '')
        + (sz.regions ? '<i>' + sz.regions + ' Cương vực</i>' : '')
        + (sz.districts ? '<i>' + sz.districts + ' Phân khu</i>' : '')
        + (!big && !sz.regions && !sz.districts
          ? (f.places.length ? '<i>' + f.places.length + ' địa điểm</i>' : '<i>Chưa có mục địa điểm</i>')
          : '')
        + '</div></div>';
    }
    out += '</div>';
    return out;
  }

  /* ------------------------------------------------------------ Hien thi: Danh sach dia diem */

  var PAGE = 14;

  function provinceTree(f) {
    var ps = f.provinces || [];
    if (!ps.length) return null;

    var claimed = {};
    for (var i = 0; i < ps.length; i += 1) {
      for (var j = 0; j < ps[i].cities.length; j += 1) claimed[ps[i].cities[j]] = ps[i].name;
    }

    var byProv = {};
    var loose = [];
    for (var k = 0; k < f.places.length; k += 1) {
      var p = f.places[k];
      var owner = claimed[p.name];
      if (!owner) { loose.push(p); continue; }
      if (!byProv[owner]) byProv[owner] = [];
      byProv[owner].push(p);
    }

    return {
      provinces: ps.map(function (x) {
        return { info: x, places: byProv[x.name] || [] };
      }),
      loose: loose,
    };
  }

  function duchyTree(f) {
    var duchies = f.duchies || [];
    if (!duchies.length) return null;

    var claimed = {};
    for (var i = 0; i < duchies.length; i += 1) {
      var d = duchies[i];
      if (d.capital) claimed[d.capital] = d.name;
      if (d.core) claimed[d.core] = d.name;
      for (var e = 0; e < (d.enclaves || []).length; e += 1) claimed[d.enclaves[e]] = d.name;
    }

    var byDuchy = {};
    var loose = [];
    for (var j = 0; j < f.places.length; j += 1) {
      var p = f.places[j];
      var owner = claimed[p.name];
      if (!owner) { loose.push(p); continue; }
      if (!byDuchy[owner]) byDuchy[owner] = [];
      byDuchy[owner].push(p);
    }

    return {
      duchies: duchies.map(function (d) {
        return { info: d, places: byDuchy[d.name] || [] };
      }),
      loose: loose,
    };
  }

  function placeTree(f) {
    var byName = {};
    var i;
    for (i = 0; i < f.places.length; i += 1) byName[f.places[i].name] = f.places[i];

    for (i = 0; i < (f.overview || []).length; i += 1) {
      var ovn = f.overview[i];
      if (!ovn || !ovn.name) continue;
      if (byName[ovn.name]) continue;
      byName[ovn.name] = { name: ovn.name, group: true, scale: '', where: '', count: 0 };
    }

    var groups = f.groups || [];
    var ghost = {};
    for (i = 0; i < groups.length; i += 1) {
      var g = groups[i];
      if (g.kind === 'declared' || g.kind === 'inferred') {
        if (!byName[g.name]) ghost[g.name] = { name: g.name, ghost: true, scale: '', where: '', count: g.count };
      } else if (g.kind === 'declared-empty') {
        if (!byName[g.name]) ghost[g.name] = { name: g.name, ghost: true, empty: true, scale: '', where: '', count: 0 };
      }
    }

    var kids = {};
    var roots = [];
    for (i = 0; i < f.places.length; i += 1) {
      var p = f.places[i];
      if (p.parent && p.parent !== p.name && byName[p.parent]) {
        if (!kids[p.parent]) kids[p.parent] = [];
        kids[p.parent].push(p);
      } else if (p.parent && p.parent !== p.name && ghost[p.parent]) {
        if (!kids[p.parent]) kids[p.parent] = [];
        kids[p.parent].push(p);
      } else {
        roots.push(p);
      }
    }
    for (var gn in ghost) {
      if (!Object.prototype.hasOwnProperty.call(ghost, gn)) continue;
      roots.push(ghost[gn]);
    }

    for (var gn2 in kids) {
      if (!Object.prototype.hasOwnProperty.call(kids, gn2)) continue;
      if (ghost[gn2]) continue;
      var cnode = byName[gn2];
      if (!cnode || !cnode.group) continue;
      if (cnode.parent) continue;
      roots.push(cnode);
    }

    var dt = duchyTree(f);
    var duchyNodes = [];
    if (dt) {
      var inDuchy = {};
      for (var di = 0; di < dt.duchies.length; di += 1) {
        var grp = dt.duchies[di];
        for (var dp = 0; dp < grp.places.length; dp += 1) inDuchy[grp.places[dp].name] = true;
        duchyNodes.push({
          node: { name: grp.info.name, duchyNode: true, info: grp.info, places: grp.places },
          kids: grp.places,
        });
      }
      var kept = [];
      for (i = 0; i < roots.length; i += 1) {
        if (!inDuchy[roots[i].name]) kept.push(roots[i]);
      }
      roots = kept;
    }

    var pt = duchyNodes.length ? null : provinceTree(f);
    var provNodes = [];
    if (pt) {
      var inProv = {};
      for (var pv = 0; pv < pt.provinces.length; pv += 1) {
        var pg = pt.provinces[pv];
        for (var pq = 0; pq < pg.places.length; pq += 1) inProv[pg.places[pq].name] = true;
        provNodes.push({
          node: { name: pg.info.name, provNode: true, info: pg.info, places: pg.places },
          kids: pg.places,
        });
      }
      var kept2 = [];
      for (i = 0; i < roots.length; i += 1) {
        if (!inProv[roots[i].name]) kept2.push(roots[i]);
      }
      roots = kept2;
    }

    var flat = [];
    var duchyNames = {};
    var walk = function (node, depth, guard) {
      if (guard > 12) return;
      flat.push({ node: node, depth: depth });
      var cs = kids[node.name];
      if (!cs || !cs.length) return;
      for (var k = 0; k < cs.length; k += 1) walk(cs[k], depth + 1, guard + 1);
    };

    for (var dn2 = 0; dn2 < duchyNodes.length; dn2 += 1) {
      var dnode = duchyNodes[dn2];
      duchyNames[dnode.node.name] = true;
      flat.push({ node: dnode.node, depth: 0 });
      for (var dk = 0; dk < dnode.kids.length; dk += 1) walk(dnode.kids[dk], 1, 1);
    }
    for (var pn = 0; pn < provNodes.length; pn += 1) {
      var pnode = provNodes[pn];
      duchyNames[pnode.node.name] = true;
      flat.push({ node: pnode.node, depth: 0 });
      for (var qk = 0; qk < pnode.kids.length; qk += 1) walk(pnode.kids[qk], 1, 1);
    }
    for (i = 0; i < roots.length; i += 1) {
      if (duchyNames[roots[i].name]) { duchyNames[roots[i].name] = false; continue; }
      walk(roots[i], 0, 0);
    }
    if (flat.length < f.places.length) {
      var seen = {};
      for (i = 0; i < flat.length; i += 1) seen[flat[i].node.name] = true;
      for (i = 0; i < f.places.length; i += 1) {
        if (!seen[f.places[i].name]) flat.push({ node: f.places[i], depth: 0 });
      }
    }
    return flat;
  }

  function renderOverview() {
    var f = currentFaction();
    if (!f) return '';
    var ov = f.overview || [];
    if (!ov.length) return '';

    var main = null;
    for (var i = 0; i < ov.length; i += 1) {
      if (ov[i].name === f.name || canonName(ov[i].name) === f.name) { main = ov[i]; break; }
    }
    if (!main) main = ov[0];
    if (!main || !main.content) return '';

    var FIELDS = [
      'Định vị', 'Thủ đô', 'Thủ phủ', 'Kẻ thống trị', 'Người thống trị',
      'Tầng lớp lãnh đạo', 'Tôn chỉ', 'Phong cách hành sự', 'Tín ngưỡng',
      'Biểu tượng', 'Thành phố chính', 'Thành phố quan trọng',
      'Quý tộc chính', 'Mối đe dọa chính', 'Biểu tượng văn hóa',
    ];
    var FW_PIPE = String.fromCharCode(0xff5c);
    var FW_COLON = String.fromCharCode(0xff1a);
    var rows = '';
    for (var fi = 0; fi < FIELDS.length; fi += 1) {
      var key = FIELDS[fi];
      var re = new RegExp('(?:^|[\\n|' + FW_PIPE + '])\\s*' + key + '\\s*[:' + FW_COLON + ']\\s*([^\\n]+)', 'i');
      var m = String(main.content).match(re);
      if (!m) continue;
      var val = String(m[1] || '').trim();
      if (!val) continue;
      rows += '<div class="fl-ov-row"><k>' + esc(key) + '</k><v>' + esc(val) + '</v></div>';
    }
    if (!rows) return '';

    return '<div class="fl-ov">'
      + '<div class="fl-ov-h"><b>' + esc(f.name) + '</b>'
      + '<em>' + ov.length + ' mục thiết lập</em></div>'
      + rows
      + '</div>';
  }

  function renderPlaces() {
    var f = currentFaction();
    if (!f) return '';
    if (!f.places.length) {
      return '<div class="fl-dp-list"><div class="fl-pf-note">'
        + 'Thế lực này trong Worldbook hiện chỉ có phần tổng quan, chưa có mục địa điểm riêng.<br>'
        + 'Muốn xem chi tiết một địa danh trực thuộc, hãy kiểm tra mục thành trấn trong Worldbook.'
        + '</div></div>';
    }
    var flat = placeTree(f);
    var show = S.expanded[f.name] ? flat.length : Math.min(PAGE, flat.length);
    var out = '<div class="fl-dp-list">';
    for (var i = 0; i < show; i += 1) {
      var p = flat[i].node;
      var depth = flat[i].depth;
      var on = (!p.ghost && p.name === S.place) ? ' on' : '';
      var hit = !p.ghost && cacheGet(f.name, p.name);
      var pad = depth > 0 ? ' style="padding-left:' + (10 + depth * 13) + 'px"' : '';
      var br = depth > 0 ? '<span class="fl-dp-br">└</span>' : '';

      if (p.group) {
        out += '<div class="fl-dp-row fl-dp-duchy">'
          + '<span class="fl-dp-nm">' + esc(p.name) + '</span>'
          + '<span class="fl-dp-tag" style="opacity:.55">Thế lực</span>'
          + '</div>';
        continue;
      }

      if (p.duchyNode) {
        var info = p.info || {};
        out += '<div class="fl-dp-row fl-dp-duchy" title="'
          + esc('Thủ phủ ' + (info.capital || '?') + '  Lãnh thổ cốt lõi ' + (info.core || '?')
            + ((info.enclaves || []).length ? '  Vùng đất lọt ' + info.enclaves.join(', ') : ''))
          + '">'
          + '<span class="fl-dp-nm">' + esc(p.name) + '</span>'
          + (info.capital ? '<span class="fl-dp-tag">Thủ phủ ' + esc(info.capital) + '</span>' : '')
          + '</div>';
        continue;
      }

      if (p.provNode) {
        var pinfo = p.info || {};
        out += '<div class="fl-dp-row fl-dp-duchy" title="'
          + esc(pinfo.desc || (pinfo.capital ? 'Tỉnh lỵ ' + pinfo.capital : ''))
          + '">'
          + '<span class="fl-dp-nm">' + esc(p.name) + '</span>'
          + (pinfo.capital ? '<span class="fl-dp-tag">Tỉnh lỵ ' + esc(pinfo.capital) + '</span>' : '')
          + '<span class="fl-dp-tag" style="opacity:.55">' + (pinfo.cities || []).length + ' Thành</span>'
          + '</div>';
        continue;
      }

      if (p.ghost) {
        var tip = p.empty
          ? 'Bản gốc chỉ nêu tên, chưa có mục riêng nên không thể mở'
          : 'Không có mục riêng, các địa điểm con được gắn trực tiếp dưới thế lực';
        out += '<div class="fl-dp-row fl-dp-ghost"' + pad + ' title="' + tip + '">'
          + br
          + '<span class="fl-dp-nm">' + esc(p.name) + '</span>'
          + (p.count ? '<span class="fl-dp-tag" style="opacity:.55">' + p.count + ' mục</span>' : '')
          + '<span class="fl-dp-tag" style="opacity:.45">Chưa có mục gốc</span>'
          + '</div>';
        continue;
      }

      out += '<div class="fl-dp-row' + on + (depth > 0 ? ' fl-dp-sub' : '') + '" data-dw-place="' + esc(p.name) + '"' + pad + '>'
        + br
        + '<span class="fl-dp-nm">' + esc(p.name) + '</span>'
        + (p.region ? '<span class="fl-dp-tag" style="opacity:.7">Cương vực</span>' : '')
        + (p.scale ? '<span class="fl-dp-tag">' + esc(p.scale) + '</span>' : '')
        + (hit ? '<span class="fl-dp-tag" style="opacity:.6">Đã lập hồ sơ</span>' : '')
        + (p.where ? '<span class="fl-dp-wh">' + esc(p.where) + '</span>' : '')
        + '</div>';
    }
    out += '</div>';
    if (flat.length > PAGE) {
      var rest = flat.length - show;
      out += '<div class="fl-dp-more" data-dw-more="' + esc(f.name) + '">'
        + (rest > 0 ? 'Còn ' + rest + ' địa điểm · Xem tất cả' : 'Thu gọn')
        + '</div>';
    }
    return out;
  }

  /* ------------------------------------------------------------ Hien thi: Ho so */

  function sniffSections(text) {
    var raw = String(text || '');
    var out = [];
    var KEYS = [
      ['Thế lực quản hạt', ['Thế lực quản hạt', 'Trực thuộc', 'Thuộc về']],
      ['Vị trí', ['Vị trí địa lý', 'Vị trí', 'Địa điểm']],
      ['Dân số', ['Cấu trúc dân số', 'Cơ cấu dân số', 'Cấu tạo dân số', 'Dân số thường trú', 'Dân số']],
      ['Ngành nghề', ['Ngành nghề chính', 'Ngành nghề mũi nhọn', 'Ngành nghề', 'Đặc sản']],
      ['Xuất khẩu', ['Xuất khẩu', 'Đầu ra']],
      ['Nhập khẩu', ['Nhập khẩu', 'Đầu vào']],
      ['Phân khu', ['Phân khu thành phố', 'Phân chia khu vực', 'Các khu vực thành chính', 'Phân khu']],
    ];
    var FW_PIPE = String.fromCharCode(0xff5c);
    var FW_COLON = String.fromCharCode(0xff1a);
    for (var i = 0; i < KEYS.length; i += 1) {
      var alts = KEYS[i][1];
      for (var j = 0; j < alts.length; j += 1) {
        var re = new RegExp('(?:^|[\\s|' + FW_PIPE + '])' + alts[j] + '\\s*[:' + FW_COLON + ']\\s*([^\\n]{1,140})', 'im');
        var m = raw.match(re);
        if (m && m[1].trim()) { out.push([KEYS[i][0], m[1].trim()]); break; }
      }
    }
    return out;
  }

  function sniffLead(text) {
    var raw = String(text || '');
    var FW_COLON = String.fromCharCode(0xff1a);
    var re = new RegExp('(?:Khái lược|Tổng quan|Định vị|Giới thiệu|Khái quát)\\s*[:' + FW_COLON + ']\\s*\\|?\\s*\\n?([\\s\\S]{6,260}?)(?:\\n\\s{0,4}[^\\s].*?:|$)', 'i');
    var m = raw.match(re);
    if (m) return m[1].replace(/\s+/g, ' ').trim();
    var lines = raw.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    for (var i = 0; i < lines.length; i += 1) {
      if (lines[i].length > 14 && !/^[-—=]+$/.test(lines[i]) && lines[i].indexOf(':') < 0) return lines[i];
    }
    return '';
  }

  function metric(label, val, unit) {
    return '<div class="fl-pf-m"><div class="fl-pf-mk">' + esc(label) + '</div>'
      + '<div class="fl-pf-mv">' + esc(val || '—')
      + (unit ? '<small>' + esc(unit) + '</small>' : '') + '</div></div>';
  }

  function kv(k, v) {
    return '<div class="fl-pf-kv"><span class="k">' + esc(k) + '</span>'
      + '<span class="v">' + esc(v) + '</span></div>';
  }

  /** Ve ho so AI theo chuan khoa ASCII GLOSSARY 4.1.7 */
  function renderAiProfile(p, a) {
    var html = '<div class="fl-pf">';

    html += '<div class="fl-pf-hd">'
      + '<div class="fl-pf-crest">' + esc(crest(a.fief || p.name)) + '</div>'
      + '<div class="fl-pf-tt">'
      + '<div class="fl-pf-nm">' + esc(a.fief || p.name) + '</div>'
      + '<div class="fl-pf-meta">'
      + (a.scaleTier ? '<span class="fl-pf-chip"><b>Quy mô</b> ' + esc(a.scaleTier) + '</span>' : '')
      + (a.faction ? '<span class="fl-pf-chip"><b>Trực thuộc</b> ' + esc(a.faction) + '</span>' : '')
      + (a.govMode ? '<span class="fl-pf-chip"><b>Cai trị</b> ' + esc(a.govMode) + '</span>' : '')
      + (a.status ? '<span class="fl-pf-chip"><b>Trạng thái</b> ' + esc(a.status) + '</span>' : '')
      + '</div></div></div>';

    html += '<div class="fl-pf-metrics">'
      + metric('TRỊ AN', a.order != null && a.order !== '' ? a.order + ' / 100' : '—')
      + metric('DÂN TÂM', a.morale != null && a.morale !== '' ? a.morale + ' / 100' : '—')
      + metric('VẬT TƯ', a.supplies || '—')
      + metric('DÂN SỐ', a.population || '—')
      + metric('NGÂN KHỐ', a.treasury || '—')
      + metric('THU CHI RÒNG', a.netMonthly || '—')
      + '</div>';

    if (a.military && a.military.length) {
      html += '<div class="fl-pf-sec"><div class="fl-pf-sk">QUÂN SỰ</div>';
      for (var i = 0; i < a.military.length; i += 1) {
        var u = a.military[i] || {};
        html += '<div class="fl-pf-kv"><span class="k">' + esc(u.unit || '—') + '</span>'
          + '<span class="v">' + esc(u.tier || '') + (u.count ? '  ' + esc(u.count) : '') + '</span></div>';
      }
      html += '</div>';
    }

    if (a.buildings && a.buildings.length) {
      html += '<div class="fl-pf-sec"><div class="fl-pf-sk">KIẾN TRÚC</div>';
      for (var j = 0; j < a.buildings.length; j += 1) {
        var b = a.buildings[j] || {};
        html += '<div class="fl-pf-kv"><span class="k">' + esc(b.name || '—') + '</span>'
          + '<span class="v">' + esc(b.qty || '') + (b.status ? '  ' + esc(b.status) : '') + '</span></div>';
      }
      html += '</div>';
    }

    if (a.products && a.products.length) {
      html += '<div class="fl-pf-sec"><div class="fl-pf-sk">SẢN VẬT</div>';
      for (var k = 0; k < a.products.length; k += 1) {
        var g = a.products[k] || {};
        html += '<div class="fl-pf-kv"><span class="k">' + esc(g.name || '—') + '</span>'
          + '<span class="v">' + esc(g.qty || '') + (g.cycle ? '  Mỗi ' + esc(g.cycle) : '')
          + (g.status ? '  ' + esc(g.status) : '') + '</span></div>';
      }
      html += '</div>';
    }

    if (a.events && a.events.length) {
      html += '<div class="fl-pf-sec"><div class="fl-pf-sk">TRỌNG SỰ</div>';
      for (var m = 0; m < a.events.length; m += 1) {
        html += '<div class="fl-pf-kv"><span class="v" style="line-height:1.8">' + esc(a.events[m]) + '</span></div>';
      }
      html += '</div>';
    }

    if (a.governor && (a.governor.title || a.governor.lead)) {
      html += '<div class="fl-pf-sec"><div class="fl-pf-sk">TRỊ HẠ</div>'
        + kv('Chức danh', a.governor.title || '—')
        + kv('Chủ sự', a.governor.lead || '—')
        + kv('Phó tá', a.governor.deputy || '—')
        + kv('Thái độ', a.governor.attitude || '—')
        + '</div>';
    }

    html += '<div class="fl-pf-acts">'
      + '<button class="fl-pf-btn primary" data-dw-act="again">Lập lại hồ sơ</button>'
      + '<button class="fl-pf-btn" data-dw-act="send">Gửi vào khung chat</button>'
      + '<button class="fl-pf-btn" data-dw-act="raw">Xem bản gốc</button>'
      + '</div>';

    html += '<div class="fl-pf-note">Hồ sơ này do AI biên soạn từ bản gốc Worldbook, '
      + 'quy mô và thế lực giữ nguyên theo gốc, phần còn lại suy luận theo thể chế và bậc quy mô.<br>'
      + 'Lưu cục bộ trên máy, không ghi vào Worldbook hay biến chat.';
    if (a._model) html += '<br>Mô hình: <code>' + esc(a._model) + '</code>';
    html += '</div>';
    html += '</div>';
    return html;
  }

  function renderRawProfile(p) {
    var kvp = sniffSections(p.content);
    var lead = sniffLead(p.content);
    var f = currentFaction();

    var html = '<div class="fl-pf">';
    html += '<div class="fl-pf-hd">'
      + '<div class="fl-pf-crest">' + esc(crest(p.name)) + '</div>'
      + '<div class="fl-pf-tt">'
      + '<div class="fl-pf-nm">' + esc(p.name) + '</div>'
      + '<div class="fl-pf-meta">'
      + '<span class="fl-pf-chip"><b>Thế lực</b> ' + esc(f ? f.name : p.faction) + '</span>'
      + (p.scale ? '<span class="fl-pf-chip"><b>Quy mô</b> ' + esc(p.scale) + '</span>' : '')
      + (p.tags && p.tags.length ? '<span class="fl-pf-chip">' + esc(p.tags.join(' · ')) + '</span>' : '')
      + '</div></div></div>';

    if (lead) {
      html += '<div class="fl-pf-raw" style="max-height:none;border-style:solid;'
        + 'border-color:rgba(212,175,90,.14);color:var(--fl-ink);opacity:.9">' + esc(lead) + '</div>';
    }

    if (kvp.length) {
      html += '<div class="fl-pf-sec"><div class="fl-pf-sk">TÓM TẮT</div>';
      for (var i = 0; i < kvp.length; i += 1) html += kv(kvp[i][0], kvp[i][1]);
      html += '</div>';
    }

    html += '<div class="fl-pf-sec"><div class="fl-pf-sk">BẢN GỐC '
      + '<span style="opacity:.6;letter-spacing:.04em">Worldbook · ' + p.len + ' ký tự</span></div>'
      + '<div class="fl-pf-raw">' + esc(p.content) + '</div></div>';

    var hasProfile = !!(S.profile || cacheGet(p.faction, p.name));
    html += '<div class="fl-pf-acts">'
      + (hasProfile
        ? '<button class="fl-pf-btn primary" data-dw-act="back">Xem hồ sơ</button>'
          + '<button class="fl-pf-btn" data-dw-act="again">Lập lại hồ sơ</button>'
        : '<button class="fl-pf-btn primary" data-dw-act="build">Lập hồ sơ</button>')
      + '<button class="fl-pf-btn" data-dw-act="copy">Sao chép bản gốc</button>'
      + '</div>';

    html += '<div class="fl-pf-note">Đang xem bản gốc trong Worldbook. '
      + (hasProfile
        ? 'Địa điểm này đã có hồ sơ AI, nhấn "Xem hồ sơ" để quay lại.'
        : 'Nhấn "Lập hồ sơ" để AI tổng hợp theo định dạng Sổ Tay Lãnh Địa.')
      + '</div>';
    html += '</div>';
    return html;
  }

  function renderBusy() {
    return '<div class="fl-pf"><div class="fl-dw-load">'
      + '<b>ĐANG LẬP HỒ SƠ</b>Đang biên soạn hồ sơ từ dữ liệu Worldbook<i>.</i><i>.</i><i>.</i>'
      + '<div style="margin-top:10px;font-size:10.5px;opacity:.65">Quy mô và thế lực giữ nguyên bản gốc, phần còn lại suy luận theo thể chế</div>'
      + '</div></div>';
  }

  function renderError() {
    return '<div class="fl-pf"><div class="fl-dw-load" style="text-align:left">'
      + '<b style="color:#c98a6a">LẬP HỒ SƠ THẤT BẠI</b>'
      + '<div style="line-height:1.8;font-size:11.5px;text-align:left;white-space:pre-wrap">'
      + esc(S.err) + '</div>'
      + '<div class="fl-pf-acts" style="margin-top:12px">'
      + '<button class="fl-pf-btn primary" data-dw-act="build">Thử lại</button>'
      + '<button class="fl-pf-btn" data-dw-act="raw">Chỉ xem bản gốc</button>'
      + '</div></div></div>';
  }

  function renderProfile() {
    var p = currentPlace();
    if (!p) return '';
    if (S.busy) return renderBusy();
    if (S.err) return renderError();
    if (S.showRaw) return renderRawProfile(p);
    var a = S.profile || cacheGet(p.faction, p.name);
    if (a && a.fief) return renderAiProfile(p, a);
    return renderRawProfile(p);
  }

  /* ------------------------------------------------------------ Lap ho so AI */

  function buildProfile() {
    var p = currentPlace();
    if (!p) return;
    var ai = AI();
    if (!ai) { S.err = 'Module AI chưa được tải.'; rerender(null); return; }
    var pr = PROMPT();
    if (!pr) { S.err = 'Module prompt ngoại giao chưa được tải.'; rerender(null); return; }

    var f = currentFaction();
    S.busy = true; S.err = ''; S.profile = null;
    rerender(null);

    var userText = '';
    try {
      userText = pr.build({
        fief: p.name,
        faction: f ? f.name : '',
        scaleTier: p.scale || '',
        ownTier: S.ownTier || '',
        attitude: '',
        rawText: p.content,
      });
    } catch (e) {
      S.busy = false; S.err = 'Lỗi tạo prompt: ' + ((e && e.message) || e); rerender(null); return;
    }

    ai.chat(userText, {
      system: pr.system,
      temperature: 0.5,
      maxTokens: 3000,
      module: 'diplomacy',
    }).then(function (text) {
      var obj;
      try { obj = pr.parse(text); } catch (e) {
        throw new Error('Mô hình không trả về JSON hợp lệ.\n' + String(text).slice(0, 300));
      }
      var norm = pr.normalize(obj);
      norm._at = Date.now();
      norm._model = (function () {
        try { var c = ai.getConf('diplomacy'); return c && c.model ? c.model : ''; } catch (e) { return ''; }
      })();
      cachePut(p.faction, p.name, norm);
      S.profile = norm;
      S.busy = false;
      rerender(null);
    }).catch(function (e) {
      S.busy = false;
      S.err = (e && e.message) || String(e);
      rerender(null);
    });
  }

  /* ------------------------------------------------------------ Tong hop HTML */

  function html() {
    var b = BOOK();
    if (!b) {
      return '<div class="fl-dw-load"><b>CHƯA TẢI MODULE WORLDBOOK</b>'
        + 'Trang Ngoại Giao cần <code>modules/worldbook.js</code>.<br>'
        + 'Nếu bạn vừa cập nhật, hãy tải lại trang.</div>';
    }

    var preScanned = book();
    if (preScanned && preScanned.count) {
      S.ready = true;
      S.scanned = true;
    } else if (!S.ready && !S.scanning && !S.scanErr && !S.scanned) {
      ensureScan();
    }

    if (S.scanning) {
      return '<div class="fl-dw-load"><b>ĐANG ĐỌC WORLDBOOK</b>'
        + 'Đang lấy các mục dữ liệu từ SillyTavern<i>.</i><i>.</i><i>.</i></div>';
    }

    var c = book();

    if (!c || !c.count) {
      var d = {};
      try { d = b.debug(); } catch (e) { d = { error: String(e && e.message) }; }
      var names = Array.isArray(d.worldbookNames) ? d.worldbookNames : [];
      var lines = [
        ['TavernHelper khả dụng', d.TavernHelper ? 'Có' : 'Không'],
        ['Hàm getWorldbook', d.hasGetWorldbook ? 'Có' : 'Không'],
        ['Tên Worldbook lấy được', names.length ? names.join(', ') : '(Không có)'],
        ['Worldbook gắn thẻ nhân vật', (function () {
          var v = d.charWorldbooks;
          if (!v) return '(Chưa lấy được)';
          if (typeof v === 'string') return v;
          if (v.primary || v.additional) {
            return [v.primary].concat(v.additional || []).filter(Boolean).join(', ') || '(Trống)';
          }
          return JSON.stringify(v).slice(0, 120);
        })()],
      ];
      var tbl = '';
      for (var i = 0; i < lines.length; i += 1) {
        tbl += '<div class="fl-pf-kv"><span class="k">' + esc(lines[i][0]) + '</span>'
          + '<span class="v">' + esc(lines[i][1]) + '</span></div>';
      }
      return '<div class="fl-dw-load" style="text-align:left">'
        + '<b>KHÔNG ĐỌC ĐƯỢC WORLDBOOK</b>'
        + (S.scanErr ? '<div style="color:#c98a6a;margin:6px 0 10px">' + esc(S.scanErr) + '</div>' : '')
        + '<div style="margin:10px 0">' + tbl + '</div>'
        + '<div style="font-size:11px;line-height:1.9;opacity:.85">'
        + 'Kiểm tra các dòng trên:<br>'
        + '· "TavernHelper khả dụng: Không" -> JS-Slash-Runner chưa cài hoặc chưa bật<br>'
        + '· "Tên Worldbook lấy được" trống -> Worldbook chưa được gắn vào thẻ nhân vật hiện tại<br>'
        + '· Có tên sách nhưng 0 mục -> Nhận diện được tên nhưng đọc nội dung thất bại'
        + '</div>'
        + '<div class="fl-pf-acts" style="margin-top:12px">'
        + '<button class="fl-pf-btn primary" data-dw-act="rescan">Quét lại</button>'
        + '</div>'
        + '<div style="margin-top:10px;font-size:10.5px;opacity:.7">'
        + 'Xem chi tiết trong Console: <code>__fiefBook.debug()</code> và <code>await __fiefBook.probe()</code>'
        + '</div></div>';
    }
    var out = '';

    var nb = renderNeighbours();
    if (nb) {
      out += nb;
    } else if (S.neighbourAsked) {
      out += '<div class="fl-dip-h" style="margin-top:4px"><b>LÂN BANG</b><em>Neighbours</em><s></s></div>'
        + '<div class="fl-dw-empty">Lãnh địa hiện tại chưa ghi nhận lân bang'
        + '<small>Ghi trong dòng <code>[Lân bang|Tên thế lực|Thái độ]</code> của lãnh địa, hoặc để AI xuất kèm trong khối lãnh địa</small></div>';
    }

    out += '<div class="fl-dip-h"' + (nb ? ' style="margin-top:18px"' : '') + '>'
      + '<b>THẾ LỰC THIÊN HẠ</b><em>Powers</em><s></s></div>';
    out += renderFactions();

    var f = currentFaction();
    if (f) {
      out += renderOverview();

      var sz2 = f.size || {};
      var meta = [];
      if (sz2.duchies) meta.push(sz2.duchies + ' Công quốc');
      if (sz2.regions) meta.push(sz2.regions + ' Cương vực');
      if (sz2.cities) meta.push(sz2.cities + ' Thành');
      if (sz2.districts) meta.push(sz2.districts + ' Phân khu');
      out += '<div class="fl-dip-h" style="margin-top:18px"><b>' + esc(f.name) + ' · ĐỊA ĐIỂM</b>'
        + '<em>' + esc(meta.length ? meta.join(' · ') : (f.places.length + ' địa điểm')) + '</em><s></s></div>';
      out += renderPlaces();
      out += renderProfile();
    }

    out += '<div class="fl-sec-note" style="margin-top:16px">'
      + 'Thế lực và địa điểm được quét động từ Worldbook, không ghi cứng danh sách. '
      + 'Đã quét ' + c.count + ' mục, ' + Object.keys(c.factions).length + ' thế lực.'
      + '<br>Khi chỉnh sửa Worldbook, tải lại trang sẽ cập nhật ngay. Hồ sơ AI được lưu cục bộ trên máy.</div>';

    return out;
  }

  /* ------------------------------------------------------------ Tuong tac */

  function bind(root) {
    if (!root || root.__dwBound) return;
    root.__dwBound = true;

    root.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;

      var card = t.closest('[data-dw-faction]');
      if (card) {
        var fn = card.getAttribute('data-dw-faction');
        if (fn !== S.faction) {
          S.faction = fn;
          S.place = '';
          S.profile = null;
          S.err = '';
          S.busy = false;
          S.showRaw = false;
        }
        savePref();
        rerender(root);
        return;
      }

      var row = t.closest('[data-dw-place]');
      if (row) {
        var pn = row.getAttribute('data-dw-place');
        if (pn !== S.place) {
          S.place = pn;
          S.profile = null;
          S.err = '';
          S.busy = false;
          S.showRaw = false;
        }
        savePref();
        rerender(root);
        return;
      }

      var more = t.closest('[data-dw-more]');
      if (more) {
        var mf = more.getAttribute('data-dw-more');
        S.expanded[mf] = !S.expanded[mf];
        rerender(root);
        return;
      }

      var act = t.closest('[data-dw-act]');
      if (act) {
        var kind = act.getAttribute('data-dw-act');

        if (kind === 'rescan') {
          rescan();
          return;
        }

        var p = currentPlace();
        if (!p) return;

        if (kind === 'build' || kind === 'again') {
          var f2 = currentFaction();
          S.showRaw = false;
          if (kind === 'again' && f2) cacheDrop(f2.name, p.name);
          buildProfile();
          return;
        }
        if (kind === 'raw') {
          S.showRaw = true; S.err = ''; S.busy = false;
          rerender(root);
          return;
        }
        if (kind === 'back') {
          S.showRaw = false; S.err = '';
          rerender(root);
          return;
        }
        if (kind === 'copy') {
          try {
            if (host.navigator && host.navigator.clipboard) host.navigator.clipboard.writeText(p.content);
          } catch (e) { /* bo qua */ }
          return;
        }
        if (kind === 'send') {
          var a = S.profile || cacheGet(p.faction, p.name);
          var text = a ? formatForChat(p, a) : ('[' + p.faction + ' · ' + p.name + ']\n' + p.content);
          if (typeof host.__fiefSendToInput === 'function') host.__fiefSendToInput(text);
          return;
        }
      }
    });
  }

  function formatForChat(p, a) {
    var L = [];
    L.push('[' + (a.fief || p.name) + ']');
    if (a.scaleTier) L.push('Quy mô: ' + a.scaleTier);
    if (a.faction) L.push('Trực thuộc: ' + a.faction);
    if (a.govMode) L.push('Cai trị: ' + a.govMode);
    if (a.status) L.push('Trạng thái: ' + a.status);
    L.push('Trị an ' + (a.order != null && a.order !== '' ? a.order : '—')
      + ' | Dân tâm ' + (a.morale != null && a.morale !== '' ? a.morale : '—')
      + ' | Vật tư ' + (a.supplies || '—'));
    if (a.population) L.push('Dân số: ' + a.population);
    if (a.treasury) L.push('Ngân khố: ' + a.treasury + (a.netMonthly ? ' | Thu chi ròng: ' + a.netMonthly : ''));
    if (a.military && a.military.length) {
      L.push('Quân sự:');
      for (var i = 0; i < a.military.length; i += 1) {
        var u = a.military[i] || {};
        L.push('  ' + (u.unit || '—') + '  ' + (u.tier || '') + (u.count ? '  ' + u.count : ''));
      }
    }
    if (a.buildings && a.buildings.length) {
      L.push('Kiến trúc: ' + a.buildings.map(function (b) {
        return (b && b.name ? b.name : '—') + (b && b.qty ? '×' + b.qty : '');
      }).join(' | '));
    }
    if (a.products && a.products.length) {
      L.push('Sản vật: ' + a.products.map(function (g) {
        return (g && g.name ? g.name : '—') + (g && g.qty ? '(' + g.qty + ')' : '');
      }).join(' | '));
    }
    if (a.events && a.events.length) {
      L.push('Trọng sự:');
      for (var j = 0; j < a.events.length; j += 1) L.push('  · ' + a.events[j]);
    }
    if (a.governor && (a.governor.title || a.governor.lead)) {
      L.push('Trị hạ: ' + [a.governor.title, a.governor.lead, a.governor.deputy].filter(Boolean).join(' · '));
    }
    return L.join('\n');
  }

  function rerender(root) {
    if (typeof host.__fiefRenderView === 'function') {
      try { host.__fiefRenderView(); return; } catch (e) { /* thu ben duoi */ }
    }
    if (typeof host.__fiefRenderDiplo === 'function') {
      try { host.__fiefRenderDiplo(); return; } catch (e) { /* bo qua */ }
    }
    var d = host.document;
    var el = d && d.querySelector ? d.querySelector('.fl-diplo-root') : null;
    if (el) { el.innerHTML = html(); bind(el); }
  }

  host.__fiefDiplo = {
    html: html,
    bind: bind,
    state: S,
    build: buildProfile,
    setNeighbours: function (list) {
      S.neighbour = Array.isArray(list) ? list : [];
      S.neighbourAsked = true;
    },
    setOwnTier: function (t) { S.ownTier = String(t || ''); },
    reset: function () { S.faction = ''; S.place = ''; S.expanded = {}; S.profile = null; savePref(); },
    clearCache: function () { try { host.localStorage.removeItem(CACHE); } catch (e) { /* bo qua */ } },
    debug: function () {
      var fs = factions();
      return {
        factions: fs.length,
        neighbours: neighbours().map(function (n) { return n.name + '(' + (n.faction ? n.faction.places.length : 0) + ')'; }),
        selected: S.faction,
        place: S.place,
        list: fs.map(function (f) { return f.name + '(' + f.places.length + ')'; }),
      };
    },
  };

  loadPref();
})();

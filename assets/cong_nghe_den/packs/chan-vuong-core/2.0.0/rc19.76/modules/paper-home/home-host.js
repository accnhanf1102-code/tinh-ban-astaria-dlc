/* Home presentation may ask the host to open a feature; it never settles story state. */
(function (global) {
  'use strict';
  const baseURL = /^https?:|^file:/.test(global.document?.baseURI || '') ? global.document.baseURI : 'http://localhost/';
  const scriptURL = global.document?.currentScript?.src || (typeof URL === 'function' ? new URL('home-host.js', baseURL).href : 'http://localhost/home-host.js');
  const coreURL = typeof URL === 'function' ? new URL('../../', scriptURL) : 'http://127.0.0.1:6630/assets/cong_nghe_den/packs/chan-vuong-core/2.0.0/rc19.76/';
  const copy = value => value == null ? value : JSON.parse(JSON.stringify(value));
  const checkedId = value => {
    if (typeof value !== 'string' || !value.trim()) throw new TypeError('Cổng truy cập phải cung cấp ID không rỗng.');
    return value.trim();
  };
  const coreSpiritId = id => ({ caroline: 'carolyn', elena: 'yelena' }[id] || id);

  function describeRoster(context = {}) {
    const characters = context.characters || context.layout?.characters || [];
    const people = context.people || [];
    const entries = characters.map(character => {
      const residents = people.filter(person => (person.character || person.spiritId) === character.id);
      return {
        id: character.id, name: character.name || character.id, kind: character.kind || 'spirit',
        status: character.status || '', heightCm: character.heightCm ?? null, diameterCm: character.diameterCm ?? null,
        present: residents.length > 0,
        actions: (character.actions || []).filter(action => !action.measurementOnly && !action.dimensionOnly)
          .map(action => ({ id: action.group || action.id, name: action.name || '', pose: action.pose, target: action.target })),
        currentActions: residents.map(person => (character.actions || []).find(action => (action.group || action.id) === person.action)?.name || person.action || ''),
      };
    });
    return { spirits: entries.filter(entry => entry.kind !== 'disc'), helpers: entries.filter(entry => entry.kind === 'disc') };
  }

  /** A file stays on this computer. Importing never starts playback. */
  function createLocalAudioPlayer({ AudioClass = global.Audio, URLApi = global.URL, musicPreference } = {}) {
    const audio = typeof AudioClass === 'function' ? new AudioClass() : null;
    const listeners = new Set();
    let objectURL = null, track = null, error = '', disposed = false;
    let enabled = Boolean(musicPreference?.getState?.().enabled);
    const state = () => ({ track: track && { ...track }, playing: Boolean(audio && !audio.paused), enabled,
      currentTime: Number.isFinite(audio?.currentTime) ? audio.currentTime : 0,
      duration: Number.isFinite(audio?.duration) ? audio.duration : null, error, available: Boolean(audio) });
    const publish = () => { if (!disposed) for (const listener of listeners) listener(state()); };
    const events = ['play', 'pause', 'timeupdate', 'loadedmetadata', 'ended'];
    for (const event of events) audio?.addEventListener(event, publish);
    const onError = () => { error = 'Tệp âm thanh này tạm thời không phát được, vui lòng chọn tệp được trình duyệt hỗ trợ.'; publish(); };
    audio?.addEventListener('error', onError);
    const offPreference = musicPreference?.subscribe?.(next => {
      enabled = Boolean(next.enabled);
      if (!enabled) audio?.pause();
      publish();
    });
    function clear() {
      audio?.pause();
      if (audio) { audio.removeAttribute('src'); audio.load(); }
      if (objectURL) URLApi?.revokeObjectURL?.(objectURL);
      objectURL = null; track = null; error = ''; publish();
    }
    return Object.freeze({
      getState: state,
      subscribe(listener) { if (disposed) return () => {}; listeners.add(listener); listener(state()); return () => listeners.delete(listener); },
      importFile(file) {
        if (disposed) throw new Error('Máy quay đĩa đã đóng.');
        if (!audio || !URLApi?.createObjectURL) throw new Error('Môi trường hiện tại không thể phát âm thanh cục bộ.');
        if (!file || (!/^audio\//i.test(file.type || '') && !/\.(mp3|wav|ogg|flac|m4a|aac|opus|webm)$/i.test(file.name || ''))) throw new TypeError('Vui lòng chọn tệp âm thanh.');
        clear();
        objectURL = URLApi.createObjectURL(file);
        track = { name: file.name || 'Âm thanh cục bộ', type: file.type || '', size: Number(file.size) || 0 };
        audio.src = objectURL; audio.preload = 'metadata'; audio.loop = true; audio.load();
        publish(); return state();
      },
      async play() {
        if (disposed || !audio || !track) return { ok: false, reason: 'Vui lòng nạp một tệp âm thanh cục bộ trước.' };
        error = '';
        try { await audio.play(); enabled = true; musicPreference?.setEnabled?.(true); publish(); return { ok: true }; }
        catch { error = 'Âm thanh chưa bắt đầu phát, vui lòng nhấn phát lại hoặc đổi tệp khác.'; publish(); return { ok: false, reason: error }; }
      },
      pause() { if (!disposed) { audio?.pause(); publish(); } },
      setEnabled(value) {
        if (disposed) return;
        enabled = Boolean(value); musicPreference?.setEnabled?.(enabled);
        if (!enabled) audio?.pause();
        publish();
      },
      seek(value) { if (audio && track && Number.isFinite(value) && !disposed) audio.currentTime = Math.max(0, Math.min(Number.isFinite(audio.duration) ? audio.duration : value, value)); },
      clear,
      destroy() {
        if (disposed) return;
        clear(); disposed = true; offPreference?.();
        for (const event of events) audio?.removeEventListener(event, publish);
        audio?.removeEventListener('error', onError); listeners.clear();
      },
    });
  }

  // Reuse the accepted wish artwork and its controller only when a real wish module is supplied.
  async function mountOriginalWishes(container, { wishModule, onClose, hostWindow = global } = {}) {
    const [module, layoutReply, styleReply] = await Promise.all([
      import(new URL('ui/paper-wish-view.js', coreURL).href),
      global.fetch(new URL('assets/paper-roster/validation/wish-board-v5/jiyue-wish-board-v5.json', coreURL)),
      global.fetch(new URL('ui/paper-wish.css', coreURL)),
    ]);
    if (!layoutReply.ok || !styleReply.ok) throw new Error('Tài nguyên bảng đen điều ước tạm thời chưa tải thành công.');
    const layout = await layoutReply.json(); layout.styleText = await styleReply.text();
    delete layout.assetRoot; delete layout.navigation; delete layout.footerNote;
    for (const asset of Object.values(layout.assets)) {
      asset.src = new URL(asset.file, new URL('assets/paper-roster/', coreURL)).href;
      delete asset.file;
    }
    const view = module.mountPaperWishes(container, { hostWindow, layout, onClose });
    await view.initialize(wishModule || null); await view.prepare();
    return view;
  }

  function createHost(adapter = {}) {
    const entries = new Map();
    let disposed = false;
    const eventTarget = adapter.eventTarget || global;
    const descriptors = {
      roster: context => ({ id: 'roster', title: 'Danh Bạ', kind: 'roster', summary: 'Hồ sơ thẻ giấy sinh hoạt của Anh Linh Quán Miện và Tiểu Trợ Thủ.', data: describeRoster(context) }),
      person: context => {
        const all = describeRoster(context), id = context.spiritId || context.character || context.person?.character;
        return { id: 'person', title: all.spirits.find(spirit => spirit.id === id)?.name || 'Hồ sơ nhân vật', kind: 'person', summary: 'Ghi chép động tác và kích thước của nhân vật hiện tại.', data: { spirit: [...all.spirits, ...all.helpers].find(spirit => spirit.id === id) || null } };
      },
      wishes: context => ({ id: 'wishes', title: 'Điều Ước của Cơ Nguyệt', kind: 'wishes', summary: context.wishModule ? 'Đọc các điều ước thực tế trong cuộc trò chuyện hiện tại.' : 'Vui lòng vào từ Lõi Chân Vương để đọc điều ước thực tế.', data: { connected: Boolean(context.wishModule), localNotesOnly: !context.wishModule, wishModule: context.wishModule || null },
        mount: context.wishModule ? (container, options = {}) => mountOriginalWishes(container, { ...options, wishModule: context.wishModule }) : null }),
      music: () => ({ id: 'music', title: 'Máy Quay Đĩa', kind: 'music', summary: adapter.musicPreference ? 'Công tắc âm nhạc dùng chung với các trang khác của Lõi Chân Vương.' : 'Vui lòng vào từ Lõi Chân Vương để dùng công tắc âm nhạc chung.', data: { preference: adapter.musicPreference || null, globalSwitchConnected: Boolean(adapter.musicPreference) } }),
      chat: () => ({ id: 'chat', title: 'Quay lại trò chuyện', kind: 'chat', summary: 'Đang ở chế độ xem trước độc lập; có thể mở lại Danh Bạ Lõi Chân Vương.', data: { href: adapter.returnURL || new URL('index.html', coreURL).href, label: 'Mở Danh Bạ Lõi Chân Vương' } }),
    };
    const labels = { roster: 'Danh Bạ', wishes: 'Điều Ước của Cơ Nguyệt', music: 'Máy Quay Đĩa', chat: 'Quay lại trò chuyện', person: 'Hồ sơ nhân vật', phone: 'Điện thoại thẻ giấy', supply: 'Tiếp tế bí mật của Tương Cà', warehouse: 'Nhà kho Tiểu Trợ Thủ', tarot: 'Bói Tarot', carolyn: 'Vũ Trang Hư Không', formation: 'Đội hình xuất chiến', helper: 'Trêu đùa Tiểu Trợ Thủ' };
    for (const [id, label] of Object.entries(labels)) entries.set(id, { id, label, handler: adapter.callbacks?.[id], fallback: descriptors[id], spiritId: null });
    function registerEntry(entry) {
      if (disposed) throw new Error('Cổng Nhà Hát Giấy đã đóng.');
      const id = checkedId(entry?.id);
      if (entry.handler != null && typeof entry.handler !== 'function') throw new TypeError('Hàm xử lý handler của cổng phải là một function.');
      if (entry.fallback != null && typeof entry.fallback !== 'function') throw new TypeError('Hàm dự phòng fallback của cổng phải là một function.');
      const stored = { ...entry, id, label: entry.label || id };
      entries.set(id, stored);
      return () => { if (entries.get(id) === stored) entries.delete(id); };
    }
    function capabilities({ spiritId } = {}) {
      return [...entries.values()].filter(entry => !spiritId || entry.spiritId === spiritId || entry.id === 'person')
        .map(entry => ({ id: entry.id, label: entry.label, spiritId: entry.spiritId || null,
          available: Boolean(entry.handler || entry.fallback), mode: entry.handler ? 'host' : entry.fallback ? 'standalone' : 'unavailable' }));
    }
    async function openEntry(rawId, extraContext = {}) {
      const id = checkedId(rawId), entry = entries.get(id);
      if (disposed) return { status: 'unavailable', entry: id, reason: 'Cổng Nhà Hát Giấy đã đóng.' };
      if (!entry) return { status: 'unavailable', entry: id, reason: 'Cổng này chưa được đăng ký.' };
      const context = { ...(adapter.getContext?.() || {}), ...extraContext };
      if (entry.spiritId && !context.spiritId) context.spiritId = entry.spiritId;
      if (entry.handler) return { status: 'handled', entry: id, value: await entry.handler(context) };
      let accepted = false, acceptedValue;
      if (eventTarget?.dispatchEvent && typeof global.CustomEvent === 'function') {
        const event = new global.CustomEvent('paper-home:entry-request', { cancelable: true, detail: {
          id, context, accept(value) { if (!accepted) { accepted = true; acceptedValue = typeof value === 'function' ? value(context) : value; } },
        } });
        eventTarget.dispatchEvent(event);
        if (accepted || event.defaultPrevented) return { status: 'handled', entry: id, value: await acceptedValue };
      }
      if (!entry.fallback) return { status: 'unavailable', entry: id, reason: 'Cổng này cần kết nối với máy chủ Lõi Chân Vương.' };
      const descriptor = await entry.fallback(context);
      if (!descriptor) return { status: 'unavailable', entry: id, reason: 'Cổng này tạm thời chưa có nội dung để hiển thị.' };
      const value = adapter.renderFallback ? await adapter.renderFallback(descriptor, context) : undefined;
      return { status: 'fallback', entry: id, descriptor, value };
    }
    return Object.freeze({
      openEntry, capabilities, registerEntry,
      registerSpiritEntry(spiritId, entry) {
        const spirit = checkedId(spiritId), localId = checkedId(entry?.id);
        return registerEntry({ ...entry, id: `spirit:${spirit}:${localId}`, spiritId: spirit });
      },
      getMusicPreference: () => adapter.musicPreference || null,
      getRoster: () => copy(describeRoster(adapter.getContext?.() || {})),
      destroy() { disposed = true; entries.clear(); },
    });
  }

  /** Adapts the existing mountPaperRoom arguments without changing the host's game rules. */
  function createPaperRoomAdapter(options = {}, overrides = {}) {
    const callbacks = {};
    for (const [id, option] of Object.entries({ roster: 'onRoster', wishes: 'onWishes', phone: 'onPhone', supply: 'onSupply', warehouse: 'onWarehouse', tarot: 'onTarot', carolyn: 'onCarolyn', chat: 'onClose' })) {
      if (typeof options[option] === 'function') callbacks[id] = context => options[option](context);
    }
    if (typeof options.onPerson === 'function') callbacks.person = context => options.onPerson(coreSpiritId(context.spiritId || context.character), context.mode || 'profile');
    if (typeof options.onFormation === 'function') callbacks.formation = context => options.onFormation(coreSpiritId(context.spiritId || context.character));
    if (typeof options.onHelper === 'function') callbacks.helper = context => options.onHelper({ helperId: context.helperId, interactionId: context.interactionId });
    const helperAssets = Object.fromEntries((options.data?.layers || []).filter(layer => /^helper-(notes|tea|candy)$/.test(layer?.id || '') && typeof layer.src === 'string').map(layer => [layer.id, layer.src]));
    return { eventTarget: options.hostWindow || global, musicPreference: options.musicPreference, loadRoom: options.onRoomLoad, ...overrides,
      helperAssets: { ...helperAssets, ...(overrides.helperAssets || {}) },
      callbacks: { ...callbacks, ...(overrides.callbacks || {}) } };
  }
  function createHostFromPaperRoom(options = {}, overrides = {}) { return createHost(createPaperRoomAdapter(options, overrides)); }
  global.PaperHomeHost = Object.freeze({ createHost, createHostFromPaperRoom, createPaperRoomAdapter, createLocalAudioPlayer, describeRoster, mountOriginalWishes, coreSpiritId });
})(typeof window !== 'undefined' ? window : globalThis);

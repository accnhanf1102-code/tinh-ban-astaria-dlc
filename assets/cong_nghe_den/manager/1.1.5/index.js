// Quan Ly Cong Nghe Phuc Tap - Bundled ESM v1.1.5

// --- constants.mjs ---
/**
 * Các hằng số dùng chung và bộ chuỗi thông báo tiếng Việt cho Quản Lý Công Nghệ Phức Tạp.
 * Tuyệt đối không chứa ký tự Hán tự/CJK trong tệp này.
 */

const MANAGER_VERSION = '1.1.5';
const MANAGER_BUILD_HASH = '0195d8ee2225';
const UNSAFE_MANAGED_PREFIXES = new Set([
  '[dlc]',
  '[bản gốc]',
  '[mở rộng]',
  '[công nghệ đen]',
  '[nhân vật]',
  '[sự kiện]',
  '[ws]',
  '[ws][dlc]',
]);
const DISCORD_INVITE_URL = 'https://discord.gg/KNy8yV5w44';
const SYSTEM_CORE_BASE_CONFLICT_RULE = {
  key: 'base-he-thong-dinh-menh',
  namePatterns: ['[Bản Gốc][Hệ Thống Định Mệnh]'],
  restoreOnMissingLedger: false,
};
const MANAGER_NAME = 'Tinh Bàn Astaria';
const MANAGER_SUBTITLE = 'Kho Lưu Trữ Thiên Chương';
const DEFAULT_ROOT = 'http://127.0.0.1:6630/assets/cong_nghe_den';
const DEFAULT_ONLINE_ROOTS = [
  'https://tinh-ban-astaria.pages.dev/assets/cong_nghe_den',
  'https://accnhanf1102-code.github.io/tinh-ban-astaria-dlc/assets/cong_nghe_den',
  'http://127.0.0.1:6630/assets/cong_nghe_den',
];
const DEFAULT_ONLINE_ASSET_SITE_BASES = [
  'https://tinh-ban-astaria.pages.dev',
  'https://accnhanf1102-code.github.io/tinh-ban-astaria-dlc',
];
const DEFAULT_PACK_ASSET_TIMEOUT_MS = 120000;
const DEFAULT_MANIFEST_TIMEOUT_MS = 30000;
const DEFAULT_SCRIPT_ID = 'c7a9d4e2-8f1b-4c6e-9a2d-5e3f1b8c9d0a';
const BUTTON_NAME = 'Tinh Bàn Astaria';
const LEDGER_STORAGE_PREFIX = 'ctm:state:v1:';
const MANAGED_META_KEY = '__ctm_managed';
const HOST_CONTAINER_ID = 'ctm-manager-host';
const GLOBAL_INSTANCE_KEY = '__CTM_MANAGER_INSTANCE__';
const LOADER_CTX_KEY = '__CTM_LOADER_CTX__';
const DEFAULT_ACTIVE_TAB = 'extension';
const TAB_STORAGE_KEY = 'ctm:ui:active-tab:v1';
const THEME_STORAGE_KEY = 'ctm:ui:theme:v1';
const VIEW_MODE_STORAGE_KEY = 'ctm:ui:view-mode:v1';
const DEFAULT_VIEW_MODE = 'slide';
const SLIDE_MIN_PACKS = 3;
const PREFERRED_VERSION_STORAGE_KEY = 'destiny:ctm-preferred-version';

const CTM_TABS = [
  {
    id: 'system_core',
    label: 'Lõi Hệ Thống',
    description: 'Các gói DLC Lõi Hệ Thống rời (sẽ cập nhật thêm như Lõi Chân Vương).',
    order: 1,
  },
  {
    id: 'extension',
    label: 'Mở Rộng',
    description: 'Mở rộng hệ thống, khu vực, quy tắc thế giới, thần hệ và thí luyện.',
    order: 2,
  },
  {
    id: 'event',
    label: 'Sự Kiện',
    description: 'Boss thế giới và các chuỗi sự kiện lớn trên đại lục.',
    order: 3,
  },
  {
    id: 'character',
    label: 'Nhân Vật',
    description: 'Nhân vật đồng hành, gia tộc và tuyến nhiệm vụ cá nhân.',
    order: 4,
  },
  {
    id: 'dark_tech',
    label: 'Công Nghệ Đen',
    description: 'Hệ thống chiến đấu chuyên sâu và cơ chế giao diện phức tạp.',
    order: 5,
  },
];

const COPY_VI = {
  appTitle: 'Tinh Bàn Astaria',
  buttonLabel: 'Tinh Bàn Astaria',
  closeLabel: 'Đóng',
  refreshCatalog: 'Tải lại danh mục',
  checkUpdates: 'Kiểm tra cập nhật',
  checkingUpdates: 'Đang kiểm tra...',
  upToDate: 'Đã là bản mới nhất',
  updateManagerAction: 'Cập nhật Tinh Bàn',
  updatePackAction: 'Cập nhật DLC',
  updateAllPacksAction: 'Cập nhật tất cả',
  updatingAction: 'Đang cập nhật...',
  updateBadgeLabel: 'Có bản mới',
  lastCheckedLabel: 'Kiểm tra lần cuối',
  backToGallery: 'Quay lại Thư viện',
  prevPack: 'Trước',
  nextPack: 'Tiếp',
  themeLabel: 'Giao diện',
  viewModeLabel: 'Chế độ xem',
  viewModeGrid: 'Lưới',
  viewModeSlide: 'Slide',
  slideDisabledCoreHint: 'Tab Lõi Hệ Thống hiện ít thẻ — tự dùng chế độ Lưới',
  slideDisabledFewHint: 'Cần ít nhất 3 thẻ để dùng chế độ Slide',
  slideHint: 'Kéo thả, bấm thẻ cạnh hoặc dùng ← → · Nhấn thẻ giữa để xem chi tiết',
  highlightsTitle: 'Điểm nổi bật',
  howToUseTitle: 'Hướng dẫn sử dụng',
  tipsTitle: 'Lưu ý & Mẹo hay',
  compatTitle: 'Tương thích',
  techSpecsTitle: 'Thông số kỹ thuật',
  compatNotesTitle: 'Ghi chú tương thích',
  zoomHint: 'Nhấn vào lá bài để phóng to ảnh',
  localizationCredit: 'Phiên bản bản địa hóa (Việt hóa) của Thiên Chương Định Mệnh.',
  discordLinkLabel: 'Discord Cộng Đồng',
  loadingCatalog: 'Đang tải danh mục công nghệ...',
  serverSourceLabel: 'Nguồn máy chủ',
  sourceCloudflare: 'Cloudflare Pages (Trực tuyến)',
  sourceGithubPages: 'GitHub Pages (Dự phòng)',
  sourceLocal: 'Máy chủ cục bộ',
  sourceCustom: 'Nguồn tùy chỉnh',
  targetWorldbookLabel: 'Worldbook đích',
  noWorldbookOption: '-- Chưa gắn Worldbook --',
  statusInstalled: 'Đang bật',
  statusPartial: 'Cài đặt một phần (cần đồng bộ)',
  statusNotInstalled: 'Chưa bật',
  statusLocked: 'Đã khóa',
  enableAction: 'Bật DLC',
  disableAction: 'Tắt DLC',
  switchAction: 'Chuyển đổi DLC',
  syncAction: 'Đồng bộ / Sửa lỗi',
  lockedAction: '🔒 Đã khóa',
  processingAction: 'Đang xử lý...',
  exclusiveLabel: 'Tương khắc với',
  exclusiveConflictHint: 'Đang có DLC tương khắc được bật. Nhấn "Chuyển đổi DLC" để tự động tắt gói cũ và bật gói này.',
  lockedConflictHintPrefix: 'Đang khóa do gói tương khắc đang bật:',
  lockedConflictHintSuffix: 'Vui lòng tắt gói đang bật trước khi chọn gói này.',
  exclusiveGroupDefaultHint: 'Nhóm độc quyền — chỉ được bật 1 gói tại cùng một thời điểm.',
  searchPlaceholder: 'Tìm nhanh gói DLC theo tên, mã hoặc mô tả...',
  filterAll: 'Tất cả',
  filterEnabled: 'Đang bật',
  filterDisabled: 'Chưa bật',
  expandSummary: 'Xem thêm',
  collapseSummary: 'Thu gọn',
  emptySystemCore: 'Chưa có gói DLC Lõi Hệ Thống nào trong danh mục. Các gói Lõi mới (như Lõi Chân Vương) sẽ tự động xuất hiện tại đây khi được đăng ký.',
  emptyTab: 'Chưa có gói DLC nào trong mục này.',
  emptyFilter: 'Không có gói DLC nào khớp từ khóa hoặc bộ lọc hiện tại.',
  logPanelTitle: 'Nhật ký thao tác',
  clearLogs: 'Xóa nhật ký',
  copyLogs: 'Sao chép nhật ký',
  emptyPacks: 'Không tìm thấy gói công nghệ nào trong danh mục.',
  errors: {
    noWorldbook: 'Nhân vật hiện tại chưa gắn Worldbook chính. Vui lòng gắn hoặc chọn Worldbook đích trước khi thao tác.',
    fetchNotAvailable: 'Môi trường hiện tại không hỗ trợ hàm fetch.',
    registryLoadFailed: 'Không thể tải danh mục registry.json từ các nguồn máy chủ khả dụng.',
    manifestInvalid: 'Tệp manifest.json của gói DLC không hợp lệ hoặc thiếu thông tin bắt buộc.',
    bundleIncomplete: 'Không thể tải đầy đủ tài nguyên của gói DLC. Mọi dữ liệu hiện tại được giữ nguyên.',
    missingWorldbookApi: 'Thiếu API Worldbook của Trợ Thủ Quán Rượu để thực hiện thao tác.',
    missingRegexApi: 'Thiếu API Regex của Trợ Thủ Quán Rượu để thực hiện thao tác.',
    missingScriptApi: 'Thiếu API Script của Trợ Thủ Quán Rượu để thực hiện thao tác.',
    missingOfflineManifest: 'Không thể tắt DLC vì không tải được manifest từ máy chủ và không có bản sao lưu cục bộ.',
    mutuallyExclusivePrefix: 'Không thể bật DLC do xung đột tương khắc với gói đang bật:',
  },
  logs: {
    disablingConflicts: 'Đang tự động tắt các gói DLC tương khắc trước khi cài đặt...',
    fetchingBundle: 'Đang tải và kiểm tra toàn bộ tài nguyên gói DLC từ máy chủ...',
    bundleVerified: 'Đã tải và xác thực đầy đủ tài nguyên gói DLC.',
    cleaningOldLorebook: 'Đang dọn dẹp các mục Lorebook cũ của DLC (nếu có)...',
    disablingBaseLorebook: 'Đang tạm tắt các mục Lorebook bản gốc xung đột...',
    insertingLorebook: 'Đang nạp các mục Lorebook mới của DLC...',
    updatingRegex: 'Đang cập nhật Regex cục bộ của nhân vật...',
    savingLedger: 'Đang lưu sổ ghi vết trạng thái vào bộ nhớ cục bộ...',
    updatingScripts: 'Đang cập nhật Script hỗ trợ của nhân vật...',
    enableSuccess: 'Đã bật gói DLC thành công.',
    resolvingManifest: 'Đang xác định thông tin manifest để gỡ bỏ an toàn...',
    removingLorebook: 'Đang xóa các mục Lorebook của DLC và khôi phục bản gốc...',
    restoringRegex: 'Đang gỡ Regex của DLC và khôi phục Regex bản gốc...',
    cleaningBattleUi: 'Đang dọn dẹp giao diện chiến đấu đang mở (nếu có)...',
    clearingLedger: 'Đang xóa sổ ghi vết trạng thái cục bộ...',
    removingScripts: 'Đang gỡ Script hỗ trợ của DLC...',
    disableSuccess: 'Đã tắt gói DLC và khôi phục trạng thái bản gốc thành công.',
  },
};

// --- converters.mjs ---
/**
 * Các hàm thuần chuyển đổi định dạng dữ liệu SillyTavern sang schema TavernHelper.
 * Tuyệt đối không chứa ký tự Hán tự/CJK trong tệp này.
 */

const WORLDBOOK_POSITION_MAP = {
  0: 'before_character_definition',
  1: 'after_character_definition',
  2: 'before_author_note',
  3: 'after_author_note',
  4: 'at_depth',
  5: 'before_example_messages',
  6: 'after_example_messages',
  7: 'outlet',
};

const WORLDBOOK_ROLE_MAP = {
  0: 'system',
  1: 'user',
  2: 'assistant',
};

const SELECTIVE_LOGIC_LIST = ['and_any', 'not_all', 'not_any', 'and_all'];

/**
 * Sao chép sâu dữ liệu JSON an toàn trong mọi môi trường trình duyệt/Node.
 */
function structuredCloneSafe(value) {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (typeof globalThis.structuredClone === 'function') {
    try {
      return globalThis.structuredClone(value);
    } catch {
      // Dự phòng sang JSON khi gặp thuộc tính không hỗ trợ structuredClone
    }
  }
  return JSON.parse(JSON.stringify(value));
}

/**
 * Chuẩn hóa tên mục về dạng NFC, gọn khoảng trắng và chữ thường để so khớp an toàn.
 */
function normalizeName(value) {
  return String(value || '')
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Chuẩn hóa tên mục và loại bỏ khoảng trắng thừa quanh dấu ngoặc vuông.
 */
function normalizeCompact(value) {
  return normalizeName(value)
    .replace(/\]\s+/g, ']')
    .replace(/\s+\[/g, '[');
}

/**
 * Chuyển một entry World Info của SillyTavern sang cấu trúc TavernHelper WorldbookEntry.
 * Không gắn trường `uid` để `createWorldbookEntries` tự cấp UID duy nhất không trùng lặp.
 */
function stWorldInfoEntryToTavern(rawEntry, managedMeta) {
  const entry = rawEntry && typeof rawEntry === 'object' ? rawEntry : {};
  const meta = managedMeta && typeof managedMeta === 'object' ? managedMeta : {};
  const baseExtensions =
    entry.extensions && typeof entry.extensions === 'object'
      ? structuredCloneSafe(entry.extensions)
      : {};

  const selectiveLogicIndex = entry.selectiveLogic ?? 0;
  const positionKey = entry.position ?? 0;
  const roleKey = entry.role ?? 0;

  return {
    name: String(entry.comment || ''),
    enabled: !Boolean(entry.disable),
    content: String(entry.content || ''),
    probability: typeof entry.probability === 'number' ? entry.probability : 100,
    strategy: {
      type: entry.vectorized ? 'vectorized' : (entry.constant ? 'constant' : 'selective'),
      keys: Array.isArray(entry.key) ? entry.key.slice() : [],
      keys_secondary: {
        logic: SELECTIVE_LOGIC_LIST[selectiveLogicIndex] || 'and_any',
        keys: Array.isArray(entry.keysecondary) ? entry.keysecondary.slice() : [],
      },
      scan_depth: typeof entry.scanDepth === 'number' ? entry.scanDepth : 'same_as_global',
    },
    position: {
      type: WORLDBOOK_POSITION_MAP[positionKey] || 'before_character_definition',
      role: WORLDBOOK_ROLE_MAP[roleKey] || 'system',
      depth: typeof entry.depth === 'number' ? entry.depth : 4,
      order: typeof entry.order === 'number' ? entry.order : 100,
    },
    recursion: {
      prevent_incoming: Boolean(entry.excludeRecursion),
      prevent_outgoing: Boolean(entry.preventRecursion),
      delay_until: entry.delayUntilRecursion
        ? (typeof entry.delayUntilRecursion === 'number' ? entry.delayUntilRecursion : 1)
        : null,
    },
    effect: {
      sticky: typeof entry.sticky === 'number' && entry.sticky > 0 ? entry.sticky : null,
      cooldown: typeof entry.cooldown === 'number' && entry.cooldown > 0 ? entry.cooldown : null,
      delay: typeof entry.delay === 'number' && entry.delay > 0 ? entry.delay : null,
    },
    extra: {
      ...baseExtensions,
      [MANAGED_META_KEY]: {
        dlcId: String(meta.dlcId || ''),
        version: String(meta.version || ''),
        sourceUid: entry.uid ?? null,
      },
    },
  };
}

/**
 * Chuyển toàn bộ tệp World Info JSON sang mảng entry TavernHelper theo thứ tự hiển thị tăng dần.
 */
function stWorldInfoFileToTavernEntries(worldInfoJson, managedMeta) {
  const entriesObj = worldInfoJson && worldInfoJson.entries && typeof worldInfoJson.entries === 'object'
    ? worldInfoJson.entries
    : {};
  return Object.values(entriesObj)
    .slice()
    .sort((a, b) => Number(a?.displayIndex ?? a?.uid ?? 0) - Number(b?.displayIndex ?? b?.uid ?? 0))
    .map(entry => stWorldInfoEntryToTavern(entry, managedMeta));
}

/**
 * Chuyển đối tượng Regex thô của SillyTavern sang cấu trúc TavernRegex.
 */
function stRegexToTavernRegex(rawRegex) {
  const raw = rawRegex && typeof rawRegex === 'object' ? rawRegex : {};
  const hasPlacement = Array.isArray(raw.placement);
  const placement = hasPlacement ? raw.placement : [];
  const rawSource = raw.source && typeof raw.source === 'object' ? raw.source : null;

  const trimList = Array.isArray(raw.trimStrings)
    ? raw.trimStrings.slice()
    : (Array.isArray(raw.trim_strings) ? raw.trim_strings.slice() : []);

  return {
    id: String(raw.id || ''),
    script_name: String(raw.scriptName ?? raw.script_name ?? ''),
    enabled: !Boolean(raw.disabled),
    find_regex: String(raw.findRegex ?? raw.find_regex ?? ''),
    replace_string: String(raw.replaceString ?? raw.replace_string ?? ''),
    trim_strings: trimList,
    source: {
      user_input: hasPlacement ? placement.includes(1) : Boolean(rawSource?.user_input),
      ai_output: hasPlacement ? placement.includes(2) : Boolean(rawSource?.ai_output),
      slash_command: hasPlacement ? placement.includes(3) : Boolean(rawSource?.slash_command),
      world_info: hasPlacement ? placement.includes(5) : Boolean(rawSource?.world_info),
    },
    destination: {
      display: raw.markdownOnly !== undefined ? Boolean(raw.markdownOnly) : Boolean(raw.destination?.display),
      prompt: raw.promptOnly !== undefined ? Boolean(raw.promptOnly) : Boolean(raw.destination?.prompt),
    },
    run_on_edit: raw.runOnEdit !== undefined ? Boolean(raw.runOnEdit) : Boolean(raw.run_on_edit),
    min_depth: raw.minDepth !== undefined ? raw.minDepth : (raw.min_depth ?? null),
    max_depth: raw.maxDepth !== undefined ? raw.maxDepth : (raw.max_depth ?? null),
  };
}

/**
 * Chuyển đối tượng Script thô sang cấu trúc TavernHelper Script và gắn dấu vết quản lý.
 */
function stScriptToTavernScript(rawScript, managedMeta, forceEnabled = true) {
  const raw = rawScript && typeof rawScript === 'object' ? rawScript : {};
  const meta = managedMeta && typeof managedMeta === 'object' ? managedMeta : {};
  const clonedData = raw.data && typeof raw.data === 'object' ? structuredCloneSafe(raw.data) : {};
  const clonedButton =
    raw.button && typeof raw.button === 'object'
      ? structuredCloneSafe(raw.button)
      : { enabled: true, buttons: [] };
  const clonedExportWith =
    raw.export_with && typeof raw.export_with === 'object'
      ? structuredCloneSafe(raw.export_with)
      : { data: true, button: true };

  return {
    type: 'script',
    enabled: forceEnabled ? true : Boolean(raw.enabled),
    id: String(raw.id || ''),
    name: String(raw.name || ''),
    content: String(raw.content || ''),
    info: String(raw.info || ''),
    button: clonedButton,
    export_with: clonedExportWith,
    data: {
      ...clonedData,
      [MANAGED_META_KEY]: {
        dlcId: String(meta.dlcId || ''),
        version: String(meta.version || ''),
      },
    },
  };
}

// --- loader-client.mjs ---
/**
 * Trình tải danh mục, manifest và toàn bộ tài nguyên gói DLC từ máy chủ qua HTTP(S).
 * Tuyệt đối không chứa ký tự Hán tự/CJK trong tệp này.
 */

/**
 * Chuẩn hóa đường dẫn POSIX và loại bỏ `./` hoặc dấu `/` lặp.
 */
function normalizePosixSegments(rawPath) {
  const parts = String(rawPath || '').split('/');
  const resolved = [];
  for (const part of parts) {
    if (!part || part === '.') {
      continue;
    }
    if (part === '..') {
      if (resolved.length > 0) {
        resolved.pop();
      }
      continue;
    }
    resolved.push(part);
  }
  return resolved.join('/');
}

/**
 * Chuẩn hóa danh sách URL gốc của máy chủ tài nguyên.
 */
function normalizeRoots(input) {
  const rawList = Array.isArray(input)
    ? input
    : (typeof input === 'string' && input.trim() ? [input] : []);
  const seen = new Set();
  const normalized = [];

  for (const item of rawList) {
    const cleaned = String(item || '').trim().replace(/\/+$/, '');
    if (!cleaned || seen.has(cleaned)) {
      continue;
    }
    seen.add(cleaned);
    normalized.push(cleaned);
  }

  return normalized.length > 0 ? normalized : [DEFAULT_ROOT];
}

/**
 * Ghép URL tài nguyên thuộc gói DLC một cách sạch sẽ, tránh `./` và `//`.
 */
function resolvePackAssetUrl(assetRoot, manifestPath, relativeFile) {
  const fileText = String(relativeFile || '').trim();
  if (/^https?:\/\//i.test(fileText)) {
    return fileText;
  }

  const cleanRoot = String(assetRoot || DEFAULT_ROOT).trim().replace(/\/+$/, '');
  const cleanManifest = normalizePosixSegments(String(manifestPath || '').trim().replace(/^\/+/, ''));
  const lastSlash = cleanManifest.lastIndexOf('/');
  const packDir = lastSlash >= 0 ? cleanManifest.slice(0, lastSlash) : '';
  const cleanRel = normalizePosixSegments(fileText.replace(/^\/+/, ''));
  const combinedPath = normalizePosixSegments(
    [packDir, cleanRel].filter(Boolean).join('/')
  );

  if (/^https?:\/\//i.test(cleanRoot)) {
    const baseUrl = new URL(cleanRoot + '/');
    return combinedPath ? new URL(combinedPath, baseUrl).toString() : cleanRoot;
  }

  return combinedPath ? `${cleanRoot}/${combinedPath}` : cleanRoot;
}

/**
 * Gọi fetch tải JSON có giới hạn thời gian và tương thích hàm fetch giả lập khi kiểm thử.
 */
async function fetchJsonWithTimeout(url, options = {}) {
  const { timeoutMs = 8000, fetchImpl = globalThis.fetch } = options;
  if (typeof fetchImpl !== 'function') {
    throw new Error(COPY_VI.errors.fetchNotAvailable);
  }

  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  let timerId = null;
  let timeoutPromise = null;

  if (timeoutMs > 0) {
    timeoutPromise = new Promise((_, reject) => {
      timerId = setTimeout(() => {
        if (controller) {
          try {
            controller.abort();
          } catch {
            // Bỏ qua lỗi khi abort
          }
        }
        reject(new Error(`Hết thời gian chờ (${timeoutMs}ms) khi tải: ${url}`));
      }, timeoutMs);
    });
  }

  const performFetch = async () => {
    const init = {};
    if (options.cacheBust === true || options.noStore === true) {
      init.cache = 'no-store';
    }
    if (controller) {
      init.signal = controller.signal;
    }

    let response;
    try {
      response = await fetchImpl(url, init);
    } catch (err) {
      // Nếu mock fetch không chấp nhận tham số init (signal/cache), thử gọi lại chỉ với URL
      if (err && err.name === 'AbortError') {
        throw err;
      }
      if (err instanceof TypeError || (controller && controller.signal.aborted === false && String(err?.message || '').includes('init'))) {
        response = await fetchImpl(url);
      } else {
        throw err;
      }
    }

    if (!response || !response.ok) {
      const statusText = response ? `${response.status} ${response.statusText || ''}`.trim() : 'không có phản hồi';
      throw new Error(`Không thể tải tài nguyên (${statusText}): ${url}`);
    }

    try {
      if (typeof response.json === 'function') {
        return await response.json();
      }
      const rawText = await response.text();
      return JSON.parse(rawText);
    } catch (parseError) {
      throw new Error(`Dữ liệu JSON không hợp lệ tại ${url}: ${parseError?.message || parseError}`);
    }
  };

  try {
    if (timeoutPromise) {
      return await Promise.race([performFetch(), timeoutPromise]);
    }
    return await performFetch();
  } finally {
    if (timerId !== null) {
      clearTimeout(timerId);
    }
  }
}

function appendCacheBust(url, cacheBust) {
  if (!cacheBust) {
    return url;
  }
  const sep = String(url).includes('?') ? '&' : '?';
  return `${url}${sep}t=${Date.now()}`;
}

/**
 * Thử lần lượt từng nguồn máy chủ để tải `registry.json`.
 */
async function fetchRegistry(roots, options = {}) {
  const candidates = normalizeRoots(roots);
  const cacheBust = options.cacheBust !== false;
  const failures = [];

  for (const activeRoot of candidates) {
    const registryUrl = resolvePackAssetUrl(activeRoot, '', 'registry.json');
    try {
      const registry = await fetchJsonWithTimeout(appendCacheBust(registryUrl, cacheBust), options);
      if (!registry || !Array.isArray(registry.packs)) {
        throw new Error('Cấu trúc registry.json thiếu danh sách packs.');
      }
      return { registry, activeRoot, registryUrl };
    } catch (err) {
      failures.push(`${registryUrl} (${err?.message || err})`);
    }
  }

  throw new Error(`${COPY_VI.errors.registryLoadFailed} Chi tiết: ${failures.join(' | ')}`);
}

/**
 * Tải `catalog-guides.json` chứa hướng dẫn chi tiết cho từng gói DLC.
 * Lỗi mạng, 404 hoặc JSON không hợp lệ đều trả về đối tượng rỗng để không làm gián đoạn khởi động.
 */
async function fetchCatalogGuides(activeRoot, options = {}) {
  const empty = { schemaVersion: 1, guides: {} };
  try {
    const cleanRoot = normalizeRoots(activeRoot)[0];
    const guidesUrl = resolvePackAssetUrl(cleanRoot, '', 'catalog-guides.json');
    const data = await fetchJsonWithTimeout(guidesUrl, options);
    if (data && typeof data === 'object' && data.guides && typeof data.guides === 'object') {
      return data;
    }
    return empty;
  } catch {
    return empty;
  }
}

/**
 * Xây dựng danh sách nguồn máy chủ ứng viên theo thứ tự ưu tiên, chống trùng lặp.
 * Chỉ tự mở rộng sang DEFAULT_ONLINE_ROOTS khi activeRoot thực sự là một nguồn trực tuyến (https://)
 * để đảm bảo các bài kiểm thử dùng máy chủ mock cục bộ không bao giờ truy cập Internet.
 */
function buildCandidateRoots(activeRoot, fallbackRoots = []) {
  const cleanActive = normalizeRoots(activeRoot)[0];
  const explicitFallbacks = Array.isArray(fallbackRoots) ? fallbackRoots : [];
  const list = [cleanActive, ...explicitFallbacks];
  const isKnownOnlineRoot = DEFAULT_ONLINE_ROOTS.some(
    (item) => item === cleanActive && /^https:\/\//i.test(item)
  );
  if (isKnownOnlineRoot) {
    list.push(...DEFAULT_ONLINE_ROOTS);
  }
  return normalizeRoots(list);
}

/**
 * Tải một tệp JSON thuộc gói DLC với cơ chế chuyển nguồn dự phòng (failover).
 * Nếu chỉ có 1 nguồn duy nhất và lỗi không phải timeout, thử lại đúng 1 lần trước khi ném lỗi.
 */
function isOnlineRoot(root) {
  const clean = normalizeRoots(root)[0];
  return /^https?:\/\/(?:[^/]+\.)?(?:pages\.dev|github\.io)(?:\/|$)/i.test(clean);
}

function appendContentHash(url, contentHash) {
  const hash = String(contentHash || '').trim();
  if (!hash) {
    return url;
  }
  const sep = String(url).includes('?') ? '&' : '?';
  return `${url}${sep}v=${encodeURIComponent(hash)}`;
}

async function fetchPackJsonWithFailover(candidateRoots, manifestPath, relFile, options = {}) {
  const roots = normalizeRoots(candidateRoots);
  const cacheBust = Boolean(options.cacheBust);
  const contentHash = String(options.contentHash || '').trim();
  const onLog = typeof options.onLog === 'function' ? options.onLog : null;
  const failures = [];

  for (let i = 0; i < roots.length; i += 1) {
    const root = roots[i];
    const url = resolvePackAssetUrl(root, manifestPath, relFile);
    const requestUrl = cacheBust
      ? appendCacheBust(url, true)
      : (contentHash && isOnlineRoot(root) ? appendContentHash(url, contentHash) : url);
    try {
      const data = await fetchJsonWithTimeout(requestUrl, options);
      return { data, url, root };
    } catch (err) {
      const errMsg = err?.message || String(err);
      const isTimeout = /Hết thời gian chờ|AbortError/i.test(errMsg) || err?.name === 'AbortError';

      if (roots.length === 1 && !isTimeout) {
        if (onLog) {
          onLog(`Tải ${relFile} gặp lỗi (${errMsg}), đang thử lại...`, 'warn');
        }
        try {
          const data = await fetchJsonWithTimeout(requestUrl, options);
          return { data, url, root };
        } catch (retryErr) {
          const retryMsg = retryErr?.message || String(retryErr);
          failures.push(`${url} (${retryMsg})`);
          throw retryErr;
        }
      }

      failures.push(`${url} (${errMsg})`);
      if (i + 1 < roots.length && onLog) {
        onLog(
          `Không thể tải ${relFile} từ ${root} (${errMsg}). Đang chuyển sang nguồn dự phòng ${roots[i + 1]}...`,
          'warn'
        );
      }
    }
  }

  throw new Error(`Không thể tải tài nguyên ${relFile} từ các nguồn máy chủ. Chi tiết: ${failures.join(' | ')}`);
}

/**
 * Tải `manifest.json` của một gói DLC từ nguồn máy chủ đang hoạt động (có chuyển nguồn dự phòng).
 */
async function fetchPackManifest(activeRoot, packEntry, options = {}) {
  const manifestPath = String(packEntry?.manifestPath || '').trim();
  if (!manifestPath) {
    throw new Error(`${COPY_VI.errors.manifestInvalid} (Thiếu manifestPath)`);
  }

  const cleanRoot = normalizeRoots(activeRoot)[0];
  const candidateRoots = buildCandidateRoots(cleanRoot, options.fallbackRoots);
  const timeoutMs = options.timeoutMs ?? DEFAULT_MANIFEST_TIMEOUT_MS;
  const contentHash = String(options.contentHash ?? packEntry?.contentHash ?? '').trim();

  const { data: manifest, url: manifestUrl, root: resolvedRoot } = await fetchPackJsonWithFailover(
    candidateRoots,
    '',
    manifestPath,
    { ...options, timeoutMs, contentHash }
  );
  const lastSlash = manifestUrl.lastIndexOf('/');
  const packBaseUrl = lastSlash >= 0 ? manifestUrl.slice(0, lastSlash) : resolvedRoot;

  const hasLorebookFile = Boolean(String(manifest?.lorebook?.file || '').trim());
  const regexCount = Array.isArray(manifest?.regex?.files) ? manifest.regex.files.length : 0;
  const scriptCount = Array.isArray(manifest?.scripts?.files) ? manifest.scripts.files.length : 0;
  const isZeroLorebookAllowed =
    !hasLorebookFile &&
    (manifest?.lorebook == null || manifest.lorebook.expectedEntryCount === 0) &&
    regexCount + scriptCount > 0;
  if (!manifest || !manifest.id || (!hasLorebookFile && !isZeroLorebookAllowed)) {
    throw new Error(`${COPY_VI.errors.manifestInvalid} (${manifestUrl})`);
  }

  return { manifest, manifestUrl, packBaseUrl, resolvedRoot };
}

/**
 * Tải tuần tự và xác thực toàn bộ tệp JSON của gói DLC trước khi chỉnh sửa dữ liệu người chơi.
 * Hỗ trợ cả gói chỉ có Script/Regex (không có Lorebook hoặc expectedEntryCount = 0).
 */
async function fetchPackBundle(activeRoot, packEntry, options = {}) {
  const cleanRoot = normalizeRoots(activeRoot)[0];
  const manifestPath = String(packEntry?.manifestPath || '').trim();
  const manifestTimeoutMs = options.manifestTimeoutMs ?? DEFAULT_MANIFEST_TIMEOUT_MS;
  const assetTimeoutMs = options.assetTimeoutMs ?? (
    typeof options.timeoutMs === 'number' && options.timeoutMs > 0
      ? options.timeoutMs
      : DEFAULT_PACK_ASSET_TIMEOUT_MS
  );
  const { manifest, manifestUrl, packBaseUrl, resolvedRoot } = await fetchPackManifest(
    cleanRoot,
    packEntry,
    { ...options, timeoutMs: manifestTimeoutMs }
  );

  const initialCandidates = buildCandidateRoots(cleanRoot, options.fallbackRoots);
  const payloadCandidates = normalizeRoots([
    resolvedRoot,
    ...initialCandidates.filter((root) => root !== resolvedRoot),
  ]);
  const contentHash = String(options.contentHash ?? packEntry?.contentHash ?? '').trim();
  const payloadOptions = { ...options, timeoutMs: assetTimeoutMs, contentHash };

  const lorebookFile = String(manifest.lorebook?.file || '').trim();
  const regexSpecs = Array.isArray(manifest.regex?.files) ? manifest.regex.files : [];
  const scriptSpecs = Array.isArray(manifest.scripts?.files) ? manifest.scripts.files : [];

  let lorebookJson = null;
  if (lorebookFile) {
    const res = await fetchPackJsonWithFailover(
      payloadCandidates,
      manifestPath,
      lorebookFile,
      payloadOptions
    );
    lorebookJson = res.data;
  }

  const regexAssets = [];
  for (const spec of regexSpecs) {
    const res = await fetchPackJsonWithFailover(
      payloadCandidates,
      manifestPath,
      spec.file,
      payloadOptions
    );
    const raw = res.data;
    regexAssets.push({
      id: String(spec.id || raw?.id || ''),
      label: String(spec.label || raw?.scriptName || spec.file || ''),
      file: String(spec.file || ''),
      raw,
    });
  }

  const scriptAssets = [];
  for (const spec of scriptSpecs) {
    const res = await fetchPackJsonWithFailover(
      payloadCandidates,
      manifestPath,
      spec.file,
      payloadOptions
    );
    const raw = res.data;
    scriptAssets.push({
      id: String(spec.id || raw?.id || ''),
      label: String(spec.label || raw?.name || spec.file || ''),
      file: String(spec.file || ''),
      forceEnabled: spec.forceEnabled !== false,
      raw,
    });
  }

  if (lorebookFile) {
    const entryValues =
      lorebookJson && lorebookJson.entries && typeof lorebookJson.entries === 'object'
        ? Object.values(lorebookJson.entries)
        : null;

    if (!entryValues || entryValues.length === 0) {
      throw new Error(`${COPY_VI.errors.bundleIncomplete} (Lorebook rỗng hoặc sai cấu trúc: ${lorebookFile})`);
    }

    if (
      typeof manifest.lorebook?.expectedEntryCount === 'number' &&
      entryValues.length !== manifest.lorebook.expectedEntryCount
    ) {
      throw new Error(
        `${COPY_VI.errors.bundleIncomplete} (Số mục Lorebook thực tế ${entryValues.length} không khớp kỳ vọng ${manifest.lorebook.expectedEntryCount})`
      );
    }
  } else if (regexAssets.length + scriptAssets.length === 0) {
    throw new Error(`${COPY_VI.errors.bundleIncomplete} (Gói không có Lorebook, Regex hay Script nào)`);
  }

  for (const item of regexAssets) {
    const hasFind = typeof item.raw?.findRegex === 'string' || typeof item.raw?.find_regex === 'string';
    if (!item.raw || !item.id || !hasFind) {
      throw new Error(`${COPY_VI.errors.bundleIncomplete} (Tệp Regex không hợp lệ: ${item.file})`);
    }
  }

  for (const item of scriptAssets) {
    if (!item.raw || !item.id || typeof item.raw.content !== 'string') {
      throw new Error(`${COPY_VI.errors.bundleIncomplete} (Tệp Script không hợp lệ: ${item.file})`);
    }
  }

  return {
    manifest,
    manifestUrl,
    packBaseUrl,
    lorebookJson,
    regexAssets,
    scriptAssets,
  };
}

// --- installer.mjs ---
/**
 * Bộ cài đặt, kiểm tra xung đột, bật/tắt và đồng bộ gói DLC an toàn trên TavernHelper.
 * Tuyệt đối không chứa ký tự Hán tự/CJK trong tệp này.
 */

const ENV_FUNCTION_NAMES = [
  'getCharWorldbookNames',
  'getWorldbookNames',
  'getWorldbook',
  'updateWorldbookWith',
  'createWorldbookEntries',
  'deleteWorldbookEntries',
  'getTavernRegexes',
  'updateTavernRegexesWith',
  'getScriptTrees',
  'updateScriptTreesWith',
  'getScriptId',
];

function getParentWindowSafe() {
  try {
    if (typeof window !== 'undefined' && window.parent && window.parent !== window) {
      return window.parent;
    }
  } catch {
    // Bỏ qua nếu khác origin
  }
  return null;
}

function getCurrentWindowSafe() {
  try {
    if (typeof window !== 'undefined') {
      return window;
    }
  } catch {
    // Bỏ qua trong môi trường non-DOM
  }
  return null;
}

function readPropSafe(obj, key) {
  if (!obj) {
    return undefined;
  }
  try {
    return obj[key];
  } catch {
    return undefined;
  }
}

/**
 * Gom toàn bộ API TavernHelper và môi trường từ overrides, globalThis và window.parent.
 */
function resolveEnv(overrides = {}) {
  const ov = overrides && typeof overrides === 'object' ? overrides : {};
  const curWin = getCurrentWindowSafe();
  const parentWin = getParentWindowSafe();
  const sources = [
    ov,
    globalThis,
    readPropSafe(globalThis, 'TavernHelper'),
    curWin,
    readPropSafe(curWin, 'TavernHelper'),
    parentWin,
    readPropSafe(parentWin, 'TavernHelper'),
  ];

  const env = {};
  for (const fnName of ENV_FUNCTION_NAMES) {
    let found;
    for (const src of sources) {
      const candidate = readPropSafe(src, fnName);
      if (typeof candidate === 'function') {
        found = candidate;
        break;
      }
    }
    env[fnName] = found;
  }

  env.SillyTavern =
    readPropSafe(ov, 'SillyTavern') ??
    readPropSafe(globalThis, 'SillyTavern') ??
    readPropSafe(curWin, 'SillyTavern') ??
    readPropSafe(parentWin, 'SillyTavern');

  env.toastr =
    readPropSafe(ov, 'toastr') ??
    readPropSafe(globalThis, 'toastr') ??
    readPropSafe(curWin, 'toastr') ??
    readPropSafe(parentWin, 'toastr');

  env.localStorage =
    readPropSafe(ov, 'localStorage') ??
    readPropSafe(globalThis, 'localStorage') ??
    readPropSafe(curWin, 'localStorage') ??
    readPropSafe(parentWin, 'localStorage') ??
    null;

  const rawFetch =
    readPropSafe(ov, 'fetch') ??
    readPropSafe(globalThis, 'fetch') ??
    readPropSafe(curWin, 'fetch') ??
    readPropSafe(parentWin, 'fetch');

  if (typeof rawFetch === 'function') {
    if (readPropSafe(ov, 'fetch')) {
      env.fetch = rawFetch;
    } else if (rawFetch === readPropSafe(parentWin, 'fetch') && parentWin) {
      env.fetch = rawFetch.bind(parentWin);
    } else if (rawFetch === readPropSafe(curWin, 'fetch') && curWin) {
      env.fetch = rawFetch.bind(curWin);
    } else {
      env.fetch = rawFetch.bind(globalThis);
    }
  }

  return env;
}

/**
 * Tạo khóa lưu vết ổn định theo nhân vật hiện tại hoặc Worldbook đích.
 */
function resolveCharKey(env, worldbookName) {
  let stCtx = null;
  try {
    stCtx = env?.SillyTavern?.getContext?.() || null;
  } catch {
    stCtx = null;
  }

  const charId = stCtx?.characterId ?? env?.SillyTavern?.characterId;
  if (charId !== undefined && charId !== null && String(charId).trim() !== '') {
    return `char:${String(charId).trim()}`;
  }

  const charName = stCtx?.name2 ?? env?.SillyTavern?.name2;
  if (typeof charName === 'string' && charName.trim()) {
    return `name:${normalizeName(charName)}`;
  }

  if (typeof worldbookName === 'string' && worldbookName.trim()) {
    return `wb:${worldbookName.trim()}`;
  }

  return 'default';
}

/**
 * Tạo kho lưu trữ sổ ghi vết trên localStorage (tự fallback sang bộ nhớ tạm nếu storage lỗi).
 */
function createLedgerStore(storage) {
  const memoryFallback = new Map();

  const buildKey = (charKey, dlcId) => `${LEDGER_STORAGE_PREFIX}${charKey}:${dlcId}`;

  return {
    getKey: buildKey,
    read(charKey, dlcId) {
      const key = buildKey(charKey, dlcId);
      try {
        if (storage && typeof storage.getItem === 'function') {
          const raw = storage.getItem(key);
          return raw ? JSON.parse(raw) : null;
        }
      } catch {
        // Bỏ qua lỗi đọc storage và thử fallback
      }
      return memoryFallback.has(key) ? memoryFallback.get(key) : null;
    },
    write(charKey, dlcId, record) {
      const key = buildKey(charKey, dlcId);
      try {
        if (storage && typeof storage.setItem === 'function') {
          storage.setItem(key, JSON.stringify(record));
          return true;
        }
      } catch {
        // Chuyển sang bộ nhớ tạm nếu storage bị khóa hoặc đầy
      }
      memoryFallback.set(key, record);
      return true;
    },
    remove(charKey, dlcId) {
      const key = buildKey(charKey, dlcId);
      memoryFallback.delete(key);
      try {
        if (storage && typeof storage.removeItem === 'function') {
          storage.removeItem(key);
        }
        return true;
      } catch {
        return false;
      }
    },
    listForChar(charKey) {
      const prefix = `${LEDGER_STORAGE_PREFIX}${charKey}:`;
      const result = [];
      const seen = new Set();

      try {
        if (
          storage &&
          typeof storage.length === 'number' &&
          typeof storage.key === 'function' &&
          typeof storage.getItem === 'function'
        ) {
          for (let i = 0; i < storage.length; i += 1) {
            const key = storage.key(i);
            if (typeof key !== 'string' || !key.startsWith(prefix)) {
              continue;
            }
            const dlcId = key.slice(prefix.length);
            if (!dlcId || seen.has(dlcId)) {
              continue;
            }
            const raw = storage.getItem(key);
            if (!raw) {
              continue;
            }
            try {
              const record = JSON.parse(raw);
              seen.add(dlcId);
              result.push({ dlcId, record });
            } catch {
              // Bỏ qua bản ghi JSON lỗi
            }
          }
        }
      } catch {
        // Bỏ qua lỗi duyệt storage
      }

      for (const [key, record] of memoryFallback.entries()) {
        if (typeof key !== 'string' || !key.startsWith(prefix)) {
          continue;
        }
        const dlcId = key.slice(prefix.length);
        if (!dlcId || seen.has(dlcId)) {
          continue;
        }
        seen.add(dlcId);
        result.push({ dlcId, record });
      }

      return result;
    },
  };
}

/**
 * Kiểm tra một tiền tố tên mục Worldbook có đủ đặc hiệu và an toàn để quản lý gói DLC hay không.
 */
function isSafeManagedPrefix(prefix) {
  if (typeof prefix !== 'string') {
    return false;
  }
  const trimmed = prefix.trim();
  if (trimmed.length < 6) {
    return false;
  }
  return !UNSAFE_MANAGED_PREFIXES.has(trimmed.toLowerCase());
}

/**
 * Thu thập danh sách các tiền tố tên an toàn (đã lọc trùng) từ manifest của gói DLC.
 */
function getManagedNamePrefixes(manifest) {
  const result = [];
  const seen = new Set();
  const add = raw => {
    if (!isSafeManagedPrefix(raw)) {
      return;
    }
    if (!seen.has(raw)) {
      seen.add(raw);
      result.push(raw);
    }
  };
  if (typeof manifest?.lorebook?.managedNamePrefix === 'string') {
    add(manifest.lorebook.managedNamePrefix);
  }
  if (Array.isArray(manifest?.lorebook?.managedNamePrefixes)) {
    for (const item of manifest.lorebook.managedNamePrefixes) {
      if (typeof item === 'string') {
        add(item);
      }
    }
  }
  return result;
}

/**
 * Kiểm tra một entry Worldbook có thuộc quyền quản lý của gói DLC hay không.
 */
function isManagedWorldbookEntry(entry, dlcId, managedNamePrefixOrList) {
  const meta = entry?.extra?.[MANAGED_META_KEY];
  if (meta && typeof meta === 'object' && meta.dlcId) {
    if (dlcId) {
      return meta.dlcId === dlcId;
    }
    return true;
  }
  const prefixes = Array.isArray(managedNamePrefixOrList)
    ? managedNamePrefixOrList.filter(isSafeManagedPrefix)
    : isSafeManagedPrefix(managedNamePrefixOrList)
      ? [managedNamePrefixOrList]
      : [];
  if (prefixes.length > 0 && typeof entry?.name === 'string') {
    return prefixes.some(prefix => entry.name.startsWith(prefix));
  }
  return false;
}

/**
 * Trả về danh sách quy tắc xung đột Lorebook hiệu lực cho gói DLC.
 * Mọi gói Lõi Hệ Thống (`system_core`) tự động được gắn quy tắc tắt toàn bộ mục `[Bản Gốc][Hệ Thống Định Mệnh]`.
 */
function getEffectiveLorebookConflictRules(manifest, packEntry = null) {
  const baseRules = Array.isArray(manifest?.lorebook?.conflictRules)
    ? manifest.lorebook.conflictRules.filter(rule => rule && typeof rule === 'object')
    : [];
  const isSystemCore =
    manifest?.exclusiveGroup === 'system_core' ||
    packEntry?.exclusiveGroup === 'system_core' ||
    packEntry?.tab === 'system_core';
  if (!isSystemCore) {
    return baseRules;
  }

  const targetCompact = normalizeCompact(SYSTEM_CORE_BASE_CONFLICT_RULE.namePatterns[0]);
  const alreadyHasRule = baseRules.some(rule => {
    if (rule?.key === SYSTEM_CORE_BASE_CONFLICT_RULE.key) {
      return true;
    }
    const patterns = Array.isArray(rule?.namePatterns) ? rule.namePatterns : [];
    return patterns.some(
      pat => pat === '[Bản Gốc][Hệ Thống Định Mệnh]' || normalizeCompact(pat) === targetCompact
    );
  });

  if (alreadyHasRule) {
    return baseRules;
  }

  return [...baseRules, SYSTEM_CORE_BASE_CONFLICT_RULE];
}

/**
 * Kiểm tra một entry Lorebook của gói `ownerDlcId` có bị quy tắc `allowCrossDlc: true`
 * trong `supersedingManifest` (của gói `supersedingDlcId`) thay thế/tạm tắt hay không.
 */
function matchCrossDlcLorebookRule(entryName, ownerDlcId, supersedingDlcId, supersedingManifest) {
  if (!ownerDlcId || !supersedingDlcId || ownerDlcId === supersedingDlcId) {
    return false;
  }
  const rules = Array.isArray(supersedingManifest?.lorebook?.conflictRules)
    ? supersedingManifest.lorebook.conflictRules
    : [];
  const entryCompact = normalizeCompact(entryName);
  const entryNorm = normalizeName(entryName);
  if (!entryCompact) {
    return false;
  }

  for (const rule of rules) {
    if (!rule || rule.allowCrossDlc !== true) {
      continue;
    }
    const target = typeof rule.targetDlcId === 'string' ? rule.targetDlcId.trim() : '';
    if (target && target !== ownerDlcId) {
      continue;
    }
    const rawPatterns = Array.isArray(rule.namePatterns) ? rule.namePatterns : [];
    const compactPatterns = rawPatterns.map(p => normalizeCompact(p)).filter(Boolean);
    const normPatterns = rawPatterns.map(p => normalizeName(p)).filter(Boolean);
    if (compactPatterns.length === 0) {
      continue;
    }
    if (compactPatterns.some(pat => entryCompact === pat)) {
      return true;
    }
    if (
      compactPatterns.some(pat => entryCompact.includes(pat)) ||
      normPatterns.some(pat => entryNorm.includes(pat))
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Tìm các entry Worldbook bản gốc (hoặc xuyên DLC khi rule có `allowCrossDlc: true`)
 * xung đột với DLC theo `conflictRules`. Không trả trùng `uid`.
 */
function findConflictingWorldbookEntries(entries, manifest, dlcId, options = {}) {
  const list = Array.isArray(entries) ? entries : [];
  const allRules = getEffectiveLorebookConflictRules(manifest, options?.packEntry || null);
  const rules =
    options?.onlyRestorableOnMissingLedger === true
      ? allRules.filter(rule => rule?.restoreOnMissingLedger !== false)
      : allRules;
  const managedPrefixes = getManagedNamePrefixes(manifest);

  const baseCandidates = list.filter(entry => {
    if (!entry || typeof entry !== 'object') {
      return false;
    }
    if (entry.extra && entry.extra[MANAGED_META_KEY]) {
      return false;
    }
    if (isManagedWorldbookEntry(entry, dlcId, managedPrefixes)) {
      return false;
    }
    return true;
  });

  const matched = [];
  const seenUids = new Set();

  const tryAdd = entry => {
    const uid = entry.uid;
    if (uid !== undefined && uid !== null) {
      if (seenUids.has(uid)) {
        return;
      }
      seenUids.add(uid);
    }
    matched.push(entry);
  };

  for (const rule of rules) {
    const rawPatterns = Array.isArray(rule?.namePatterns) ? rule.namePatterns : [];
    const compactPatterns = rawPatterns.map(p => normalizeCompact(p)).filter(Boolean);
    const normPatterns = rawPatterns.map(p => normalizeName(p)).filter(Boolean);
    if (compactPatterns.length === 0) {
      continue;
    }

    const candidates =
      rule?.allowCrossDlc === true
        ? list.filter(entry => {
            if (!entry || typeof entry !== 'object') {
              return false;
            }
            const entryMeta = entry.extra && entry.extra[MANAGED_META_KEY];
            const ownerDlcId =
              entryMeta && typeof entryMeta === 'object' ? String(entryMeta.dlcId || '').trim() : '';
            if (!ownerDlcId || ownerDlcId === dlcId) {
              return false;
            }
            const target = typeof rule.targetDlcId === 'string' ? rule.targetDlcId.trim() : '';
            if (target && ownerDlcId !== target) {
              return false;
            }
            return true;
          })
        : baseCandidates;

    // Lượt 1: Khớp chính xác theo normalizeCompact trước
    let ruleMatched = false;
    for (const entry of candidates) {
      const entryCompact = normalizeCompact(entry.name);
      if (compactPatterns.some(pat => entryCompact === pat)) {
        tryAdd(entry);
        ruleMatched = true;
      }
    }
    if (ruleMatched) {
      continue;
    }

    // Lượt 2: Dự phòng khớp chuỗi con đã chuẩn hóa
    for (const entry of candidates) {
      const entryCompact = normalizeCompact(entry.name);
      const entryNorm = normalizeName(entry.name);
      const hit =
        compactPatterns.some(pat => entryCompact.includes(pat)) ||
        normPatterns.some(pat => entryNorm.includes(pat));
      if (hit) {
        tryAdd(entry);
      }
    }
  }

  return matched;
}

/**
 * Tìm các Regex bản gốc xung đột cần tạm tắt, tôn trọng tuyệt đối các điều kiện loại trừ và ràng buộc an toàn.
 */
function findConflictingRegexes(regexes, manifest) {
  const list = Array.isArray(regexes) ? regexes : [];
  const rules = Array.isArray(manifest?.regex?.conflictRules) ? manifest.regex.conflictRules : [];
  const dlcFileIds = new Set(
    (Array.isArray(manifest?.regex?.files) ? manifest.regex.files : [])
      .map(f => String(f?.id || ''))
      .filter(Boolean)
  );

  const matched = [];
  const seenIds = new Set();

  for (const rule of rules) {
    const excludeIds = new Set(
      (Array.isArray(rule?.excludeIds) ? rule.excludeIds : []).map(id => String(id))
    );
    const ruleIds = new Set(
      (Array.isArray(rule?.ids) ? rule.ids : []).map(id => String(id))
    );
    const excludeNamePatterns = (Array.isArray(rule?.excludeNamePatterns) ? rule.excludeNamePatterns : [])
      .map(p => normalizeName(p))
      .filter(Boolean);
    const namePatterns = (Array.isArray(rule?.namePatterns) ? rule.namePatterns : [])
      .map(p => normalizeName(p))
      .filter(Boolean);
    const findIncludes = typeof rule?.findRegexIncludes === 'string' ? rule.findRegexIncludes : '';

    for (const regex of list) {
      if (!regex || typeof regex !== 'object') {
        continue;
      }
      const id = String(regex.id || '');
      if (!id || seenIds.has(id) || dlcFileIds.has(id) || excludeIds.has(id)) {
        continue;
      }

      const nameNorm = normalizeName(regex.script_name);
      if (excludeNamePatterns.some(pat => nameNorm.includes(pat))) {
        continue;
      }

      if (rule?.requireDestinationDisplay && !Boolean(regex.destination?.display)) {
        continue;
      }

      const replaceText = String(regex.replace_string ?? '');
      if (rule?.requireNonEmptyReplace && replaceText.trim().length === 0) {
        continue;
      }

      if (typeof rule?.minReplaceLength === 'number' && replaceText.length < rule.minReplaceLength) {
        continue;
      }

      const idHit = ruleIds.has(id);
      const findHit = !findIncludes || String(regex.find_regex ?? '').includes(findIncludes);
      const nameHit = namePatterns.length === 0 || namePatterns.some(pat => nameNorm.includes(pat));

      if (idHit || (nameHit && findHit && (namePatterns.length > 0 || findIncludes.length > 0))) {
        seenIds.add(id);
        matched.push(regex);
      }
    }
  }

  return matched;
}

/**
 * Trải phẳng đệ quy cây Script (bao gồm ScriptFolder) để phục vụ kiểm tra trạng thái.
 */
function flattenScriptTrees(trees) {
  const result = [];
  if (!Array.isArray(trees)) {
    return result;
  }
  for (const node of trees) {
    if (!node || typeof node !== 'object') {
      continue;
    }
    if (node.type === 'folder' && Array.isArray(node.scripts)) {
      result.push(...flattenScriptTrees(node.scripts));
    } else {
      result.push(node);
    }
  }
  return result;
}

/**
 * Lọc đệ quy cây Script, giữ nguyên thư mục người dùng và tuyệt đối không xóa script của chính trình quản lý.
 */
function filterScriptTreeNodes(trees, dlcScriptIdSet, dlcId, selfScriptId) {
  if (!Array.isArray(trees)) {
    return [];
  }
  const output = [];
  for (const node of trees) {
    if (!node || typeof node !== 'object') {
      continue;
    }
    if (node.type === 'folder' && Array.isArray(node.scripts)) {
      output.push({
        ...node,
        scripts: filterScriptTreeNodes(node.scripts, dlcScriptIdSet, dlcId, selfScriptId),
      });
      continue;
    }
    const id = String(node.id || '');
    if (id && id === selfScriptId) {
      output.push(node);
      continue;
    }
    const managedByDlc = node?.data?.[MANAGED_META_KEY]?.dlcId === dlcId;
    if ((id && dlcScriptIdSet.has(id)) || managedByDlc) {
      continue;
    }
    output.push(node);
  }
  return output;
}

/**
 * Tạo bản tóm tắt manifest để lưu vào ledger phục vụ tắt DLC khi ngoại tuyến.
 */
function createManifestSnapshot(manifest, fallbackLorebookCount = 0) {
  return {
    id: String(manifest.id || ''),
    version: String(manifest.version || ''),
    ...(manifest.exclusiveGroup ? { exclusiveGroup: String(manifest.exclusiveGroup) } : {}),
    lorebook: {
      expectedEntryCount: manifest.lorebook?.expectedEntryCount ?? fallbackLorebookCount,
      ...(manifest.lorebook?.expectedEnabledEntryCount != null
        ? { expectedEnabledEntryCount: manifest.lorebook.expectedEnabledEntryCount }
        : {}),
      managedNamePrefix: String(manifest.lorebook?.managedNamePrefix || ''),
      ...(Array.isArray(manifest.lorebook?.managedNamePrefixes)
        ? { managedNamePrefixes: manifest.lorebook.managedNamePrefixes.filter(p => typeof p === 'string') }
        : {}),
      conflictRules: Array.isArray(manifest.lorebook?.conflictRules) ? manifest.lorebook.conflictRules : [],
    },
    regex: {
      files: (Array.isArray(manifest.regex?.files) ? manifest.regex.files : []).map(f => ({
        id: String(f.id || ''),
        file: String(f.file || ''),
        label: String(f.label || ''),
        ...(Array.isArray(f.optionalWhenSupersededBy) && f.optionalWhenSupersededBy.length > 0
          ? { optionalWhenSupersededBy: f.optionalWhenSupersededBy.map(id => String(id)) }
          : {}),
      })),
      conflictRules: Array.isArray(manifest.regex?.conflictRules) ? manifest.regex.conflictRules : [],
    },
    scripts: {
      files: (Array.isArray(manifest.scripts?.files) ? manifest.scripts.files : []).map(f => ({
        id: String(f.id || ''),
        file: String(f.file || ''),
        label: String(f.label || ''),
      })),
    },
    ...(manifest.ui && typeof manifest.ui === 'object' ? { ui: { ...manifest.ui } } : {}),
  };
}

/**
 * Viết lại gốc tài nguyên cục bộ (assets/cong_nghe_den hoặc exact quoted root) trong nội dung script DLC
 * sang activeAssetRoot hiện hành. Tuyệt đối không chạm các đường dẫn /assets/{version}.
 */
function rewriteScriptCtmOrigin(rawScript, activeAssetRoot) {
  const cleanRoot = String(activeAssetRoot || '').trim().replace(/\/+$/, '');
  const siteBase = cleanRoot.replace(/\/assets\/cong_nghe_den$/i, '');
  if (!rawScript || typeof rawScript.content !== 'string' || !cleanRoot) {
    return rawScript;
  }
  const rewritten = rawScript.content
    .replace(
      /https?:\/\/(?:127\.0\.0\.1|localhost):(?:6630|16635)\/assets\/cong_nghe_den/gi,
      cleanRoot
    )
    .replace(/(['"`])http:\/\/127\.0\.0\.1:6630\1/g, `$1${siteBase}$1`);
  return { ...rawScript, content: rewritten };
}

/**
 * Chuyển đổi nguồn tài nguyên Online/Local trong Regex DLC (như fiona-combat-protocol, kho-chua-combatpro)
 * theo activeAssetRoot hiện hành, giữ nguyên thứ tự fallback và tránh trùng lặp.
 */
function rewriteRegexAssetOrigin(rawRegex, activeAssetRoot) {
  if (!rawRegex || typeof rawRegex.replaceString !== 'string' || !activeAssetRoot) {
    return rawRegex;
  }
  const cleanRoot = String(activeAssetRoot).trim().replace(/\/+$/, '');
  if (!cleanRoot) {
    return rawRegex;
  }
  const siteBase = cleanRoot.replace(/\/assets\/cong_nghe_den$/i, '');
  const isLocal = /^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?$/i.test(siteBase);
  const candidates = isLocal
    ? [
        `${siteBase}/assets/{version}`,
        ...DEFAULT_ONLINE_ASSET_SITE_BASES.map(base => `${base}/assets/{version}`),
      ]
    : [
        `${siteBase}/assets/{version}`,
        ...DEFAULT_ONLINE_ASSET_SITE_BASES.map(base => `${base}/assets/{version}`),
        'http://127.0.0.1:6630/assets/{version}',
      ];

  const assetRoots = [];
  const seen = new Set();
  for (const item of candidates) {
    if (!seen.has(item)) {
      seen.add(item);
      assetRoots.push(item);
    }
  }

  const singleQuotedList = assetRoots.map(u => `'${u}'`).join(', ');
  const doubleQuotedList = assetRoots.map(u => `"${u}"`).join(', ');

  let rewritten = rawRegex.replaceString
    .replace(
      /roots\s*:\s*\[\s*(['"])http:\/\/(?:127\.0\.0\.1|localhost):6630\/assets\/\{version\}\1\s*\]/g,
      `roots: [${singleQuotedList}]`
    )
    .replace(
      /"roots"\s*:\s*\[\s*"http:\/\/(?:127\.0\.0\.1|localhost):6630\/assets\/\{version\}"\s*\]/g,
      `"roots": [${doubleQuotedList}]`
    )
    .replace(
      /https?:\/\/(?:127\.0\.0\.1|localhost):(?:6630|16635)\/assets\/cong_nghe_den/gi,
      cleanRoot
    );

  if (rewritten !== rawRegex.replaceString) {
    rewritten = rewritten.replace(
      'Vui lòng kiểm tra serve-local.cjs đang chạy tại 127.0.0.1:6630',
      'Vui lòng kiểm tra kết nối mạng tới tinh-ban-astaria.pages.dev (hoặc chạy Server_Local nếu dùng ngoại tuyến)'
    );
  }

  return rewritten === rawRegex.replaceString ? rawRegex : { ...rawRegex, replaceString: rewritten };
}

/**
 * Thu thập danh sách Worldbook khả dụng cho UI chọn.
 */
function collectAvailableWorldbooks(charBooks, allWorldbooks, targetWorldbook) {
  const seen = new Set();
  const list = [];
  const candidates = [
    targetWorldbook,
    charBooks?.primary,
    ...(Array.isArray(charBooks?.additional) ? charBooks.additional : []),
    ...(Array.isArray(allWorldbooks) ? allWorldbooks : []),
  ];
  for (const name of candidates) {
    if (typeof name === 'string' && name.trim() && !seen.has(name)) {
      seen.add(name);
      list.push(name);
    }
  }
  return list;
}

/**
 * Kiểm tra một gói DLC thay thế (superseding pack) có đang được cài đặt/bật hay không.
 */
function isSupersedingPackActive(
  supId,
  { activePackIds, entries, regexes, scriptNodes, ledgerStore, charKey, manifests }
) {
  const id = String(supId || '').trim();
  if (!id) {
    return false;
  }
  if (activePackIds) {
    if (activePackIds instanceof Set ? activePackIds.has(id) : Array.isArray(activePackIds) && activePackIds.includes(id)) {
      return true;
    }
  }
  if (Array.isArray(entries) && entries.some(e => e?.extra?.[MANAGED_META_KEY]?.dlcId === id && Boolean(e.enabled))) {
    return true;
  }
  if (Array.isArray(regexes) && regexes.some(r => r?.data?.[MANAGED_META_KEY]?.dlcId === id && Boolean(r.enabled))) {
    return true;
  }
  if (Array.isArray(scriptNodes) && scriptNodes.some(s => s?.data?.[MANAGED_META_KEY]?.dlcId === id && Boolean(s.enabled))) {
    return true;
  }
  const supManifest = manifests && manifests[id];
  if (supManifest) {
    const supRegexIds = (Array.isArray(supManifest.regex?.files) ? supManifest.regex.files : [])
      .map(f => String(f?.id || ''))
      .filter(Boolean);
    if (supRegexIds.length > 0 && Array.isArray(regexes) && regexes.some(r => supRegexIds.includes(String(r?.id || '')) && Boolean(r.enabled))) {
      return true;
    }
    const supScriptIds = (Array.isArray(supManifest.scripts?.files) ? supManifest.scripts.files : [])
      .map(f => String(f?.id || ''))
      .filter(Boolean);
    if (supScriptIds.length > 0 && Array.isArray(scriptNodes) && scriptNodes.some(s => supScriptIds.includes(String(s?.id || '')) && Boolean(s.enabled))) {
      return true;
    }
  }
  if (ledgerStore && charKey) {
    const supLedger = ledgerStore.read(charKey, id);
    if (supLedger) {
      const lRegexIds = Array.isArray(supLedger.installedRegexIds) ? supLedger.installedRegexIds.map(String) : [];
      if (lRegexIds.length > 0 && Array.isArray(regexes) && regexes.some(r => lRegexIds.includes(String(r?.id || '')) && Boolean(r.enabled))) {
        return true;
      }
      const lScriptIds = Array.isArray(supLedger.installedScriptIds) ? supLedger.installedScriptIds.map(String) : [];
      if (lScriptIds.length > 0 && Array.isArray(scriptNodes) && scriptNodes.some(s => lScriptIds.includes(String(s?.id || '')) && Boolean(s.enabled))) {
        return true;
      }
      const lUids = new Set(Array.isArray(supLedger.injectedWorldbookUids) ? supLedger.injectedWorldbookUids : []);
      if (lUids.size > 0 && Array.isArray(entries) && entries.some(e => lUids.has(e?.uid) && Boolean(e.enabled))) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Kiểm tra trạng thái cài đặt thực tế của gói DLC trong Worldbook, Regex và Script.
 */
async function inspectPackState({
  packEntry,
  manifest,
  worldbookName,
  env,
  activePackIds = null,
  manifests = null,
}) {
  const resolved = resolveEnv(env);
  const charBooks =
    typeof resolved.getCharWorldbookNames === 'function'
      ? (resolved.getCharWorldbookNames('current') || { primary: null, additional: [] })
      : { primary: null, additional: [] };
  const allWorldbooks =
    typeof resolved.getWorldbookNames === 'function' ? (resolved.getWorldbookNames() || []) : [];

  const targetWorldbook = worldbookName || charBooks.primary || '';
  const dlcId = String(manifest?.id || packEntry?.id || '');
  const ledgerStore = createLedgerStore(resolved.localStorage);
  const charKey = resolveCharKey(resolved, targetWorldbook);
  const ledger = dlcId ? ledgerStore.read(charKey, dlcId) : null;
  const effectiveManifest = manifest || ledger?.manifestSnapshot || null;

  let entries = [];
  if (targetWorldbook && typeof resolved.getWorldbook === 'function') {
    try {
      const loaded = await resolved.getWorldbook(targetWorldbook);
      if (Array.isArray(loaded)) {
        entries = loaded;
      }
    } catch {
      entries = [];
    }
  }

  const managedPrefixes = getManagedNamePrefixes(effectiveManifest);
  const injectedUidSet = new Set(ledger?.injectedWorldbookUids || []);
  const managedEntries = entries.filter(
    entry => isManagedWorldbookEntry(entry, dlcId, managedPrefixes) || injectedUidSet.has(entry.uid)
  );
  const enabledManagedEntries = managedEntries.filter(entry => Boolean(entry.enabled));
  const conflictingEntries = effectiveManifest
    ? findConflictingWorldbookEntries(entries, effectiveManifest, dlcId, { packEntry })
    : [];
  const disabledBaseLorebookCount = conflictingEntries.filter(entry => !entry.enabled).length;

  let regexes = [];
  if (typeof resolved.getTavernRegexes === 'function') {
    try {
      const loadedRegexes = resolved.getTavernRegexes({ type: 'character' });
      if (Array.isArray(loadedRegexes)) {
        regexes = loadedRegexes;
      }
    } catch {
      regexes = [];
    }
  }

  const regexFiles = Array.isArray(effectiveManifest?.regex?.files) ? effectiveManifest.regex.files : [];
  const dlcRegexIds = regexFiles.map(f => String(f?.id || '')).filter(Boolean);
  const presentRegexes = regexes.filter(r => dlcRegexIds.includes(String(r?.id || '')));
  const enabledRegexes = presentRegexes.filter(r => Boolean(r.enabled));
  const enabledRegexIdSet = new Set(enabledRegexes.map(r => String(r?.id || '')));
  const conflictingRegexes = effectiveManifest
    ? findConflictingRegexes(regexes, effectiveManifest)
    : [];
  const disabledBaseRegexCount = conflictingRegexes.filter(r => !r.enabled).length;

  let scriptNodes = [];
  if (typeof resolved.getScriptTrees === 'function') {
    try {
      const trees = resolved.getScriptTrees({ type: 'character' });
      scriptNodes = flattenScriptTrees(trees);
    } catch {
      scriptNodes = [];
    }
  }

  const dlcScriptIds = (Array.isArray(effectiveManifest?.scripts?.files) ? effectiveManifest.scripts.files : [])
    .map(f => String(f?.id || ''))
    .filter(Boolean);
  const presentScripts = scriptNodes.filter(
    s => dlcScriptIds.includes(String(s?.id || '')) || s?.data?.[MANAGED_META_KEY]?.dlcId === dlcId
  );
  const enabledScripts = presentScripts.filter(s => Boolean(s.enabled));

  const expectedLorebook = effectiveManifest?.lorebook?.expectedEntryCount ?? 0;
  const expectedEnabledLorebook =
    effectiveManifest?.lorebook?.expectedEnabledEntryCount ?? expectedLorebook;
  const expectedBaseLorebook = effectiveManifest
    ? getEffectiveLorebookConflictRules(effectiveManifest, packEntry).length
    : 0;
  const expectedRegex = dlcRegexIds.length;
  const expectedBaseRegex = effectiveManifest?.regex?.conflictRules?.length ?? 0;
  const expectedScripts = dlcScriptIds.length;

  const supersedeCtx = {
    activePackIds,
    entries,
    regexes,
    scriptNodes,
    ledgerStore,
    charKey,
    manifests,
  };
  const supersededRegexIds = regexFiles
    .filter(f => {
      const id = String(f?.id || '');
      if (!id || enabledRegexIdSet.has(id)) {
        return false;
      }
      if (!Array.isArray(f?.optionalWhenSupersededBy) || f.optionalWhenSupersededBy.length === 0) {
        return false;
      }
      return f.optionalWhenSupersededBy.some(supId => isSupersedingPackActive(supId, supersedeCtx));
    })
    .map(f => String(f?.id || ''));
  const supersededRegexIdSet = new Set(supersededRegexIds);
  const requiredRegexIds = dlcRegexIds.filter(id => !supersededRegexIdSet.has(id));

  const otherActiveLedgers = dlcId
    ? ledgerStore
        .listForChar(charKey)
        .filter(x => x.dlcId !== dlcId && isSupersedingPackActive(x.dlcId, supersedeCtx))
    : [];
  const supersededLorebookCount = managedEntries.filter(entry => {
    if (entry.enabled) {
      return false;
    }
    return otherActiveLedgers.some(other =>
      matchCrossDlcLorebookRule(
        entry.name,
        dlcId,
        other.dlcId,
        other.record?.manifestSnapshot || (manifests && manifests[other.dlcId]) || null
      )
    );
  }).length;

  const hasAnyNonLorebookExpected = expectedRegex > 0 || expectedScripts > 0;
  const lorebookComplete =
    expectedLorebook > 0
      ? managedEntries.length >= expectedLorebook &&
        enabledManagedEntries.length + supersededLorebookCount >= expectedEnabledLorebook
      : hasAnyNonLorebookExpected || enabledManagedEntries.length + supersededLorebookCount > 0;
  const regexComplete =
    requiredRegexIds.length === 0 || requiredRegexIds.every(id => enabledRegexIdSet.has(id));
  const scriptsComplete = expectedScripts === 0 || enabledScripts.length >= expectedScripts;

  const isInstalled = Boolean(lorebookComplete && regexComplete && scriptsComplete);
  const isPartial =
    !isInstalled &&
    (managedEntries.length > 0 ||
      presentRegexes.length > 0 ||
      presentScripts.length > 0 ||
      Boolean(ledger));
  const status = isInstalled ? 'enabled' : (isPartial ? 'partial' : 'disabled');

  const lorebookStats = {
    installed: enabledManagedEntries.length,
    present: managedEntries.length,
    total: expectedLorebook,
    expected: expectedLorebook,
    expectedEnabled: expectedEnabledLorebook,
    disabledBase: disabledBaseLorebookCount,
    totalBase: expectedBaseLorebook,
    expectedBase: expectedBaseLorebook,
    ...(supersededLorebookCount > 0 ? { superseded: supersededLorebookCount } : {}),
  };
  const regexStats = {
    installed: enabledRegexes.length,
    present: presentRegexes.length,
    total: expectedRegex,
    expected: expectedRegex,
    disabledBase: disabledBaseRegexCount,
    totalBase: expectedBaseRegex,
    expectedBase: expectedBaseRegex,
    ...(supersededRegexIds.length > 0
      ? { superseded: supersededRegexIds.length, supersededIds: supersededRegexIds }
      : {}),
  };
  const scriptStats = {
    installed: enabledScripts.length,
    present: presentScripts.length,
    total: expectedScripts,
    expected: expectedScripts,
  };

  return {
    dlcId,
    status,
    installed: isInstalled,
    enabled: isInstalled,
    partial: isPartial,
    worldbookName: targetWorldbook || null,
    hasWorldbook: Boolean(targetWorldbook),
    charWorldbooks: charBooks,
    availableWorldbooks: collectAvailableWorldbooks(charBooks, allWorldbooks, targetWorldbook),
    counts: {
      lorebook: lorebookStats,
      regex: regexStats,
      script: scriptStats,
    },
    lorebook: lorebookStats,
    regex: regexStats,
    script: scriptStats,
    scripts: scriptStats,
    installedVersion: ledger?.version || null,
    installedContentHash: ledger?.contentHash || null,
    hasLedger: Boolean(ledger),
    ledger,
  };
}

/**
 * Gom toàn bộ ID các gói DLC tương khắc (hai chiều và cùng exclusiveGroup) từ manifest, packEntry và registry.
 */
function collectExclusivePackIds({ packEntry, manifest, registry } = {}) {
  const dlcId = String(manifest?.id || packEntry?.id || packEntry?.key || '').trim();
  const exclusiveIds = [];
  const seen = new Set();

  const addId = raw => {
    const id = String(raw || '').trim();
    if (!id || id === dlcId || seen.has(id)) {
      return;
    }
    seen.add(id);
    exclusiveIds.push(id);
  };

  if (Array.isArray(manifest?.mutuallyExclusiveWith)) {
    for (const item of manifest.mutuallyExclusiveWith) {
      addId(item);
    }
  }

  if (Array.isArray(packEntry?.mutuallyExclusiveWith)) {
    for (const item of packEntry.mutuallyExclusiveWith) {
      addId(item);
    }
  }

  const registryPacks = Array.isArray(registry?.packs) ? registry.packs : [];
  const registrySelf = dlcId
    ? registryPacks.find(p => String(p?.id || p?.key || '').trim() === dlcId)
    : null;
  const targetGroup = String(
    packEntry?.exclusiveGroup || manifest?.exclusiveGroup || registrySelf?.exclusiveGroup || ''
  ).trim();

  for (const p of registryPacks) {
    if (!p || typeof p !== 'object') {
      continue;
    }
    const pId = String(p.id || p.key || '').trim();
    if (!pId || pId === dlcId) {
      continue;
    }

    if (
      dlcId &&
      Array.isArray(p.mutuallyExclusiveWith) &&
      p.mutuallyExclusiveWith.some(item => String(item || '').trim() === dlcId)
    ) {
      addId(pId);
    }

    const pGroup = String(p.exclusiveGroup || '').trim();
    if (targetGroup && pGroup === targetGroup) {
      addId(pId);
    }
  }

  return exclusiveIds;
}

/**
 * Tìm các gói DLC tương khắc đang ở trạng thái bật hoặc cài đặt một phần.
 */
async function findActiveExclusiveConflicts({
  activeRoot,
  packEntry,
  manifest,
  worldbookName,
  registry,
  manifests,
  env,
  fallbackRoots = [],
}) {
  const resolved = resolveEnv(env);
  const exclusiveIds = collectExclusivePackIds({ packEntry, manifest, registry });
  if (exclusiveIds.length === 0) {
    return [];
  }

  const registryPacks = Array.isArray(registry?.packs) ? registry.packs : [];
  const conflicts = [];

  for (const conflictId of exclusiveIds) {
    const conflictPackEntry =
      registryPacks.find(p => String(p?.id || p?.key || '') === conflictId) || { id: conflictId };
    let conflictManifest = (manifests && manifests[conflictId]) || null;
    if (!conflictManifest && activeRoot && conflictPackEntry?.manifestPath) {
      try {
        const loaded = await fetchPackManifest(activeRoot, conflictPackEntry, {
          fetchImpl: resolved.fetch,
          timeoutMs: DEFAULT_MANIFEST_TIMEOUT_MS,
          fallbackRoots,
        });
        conflictManifest = loaded.manifest;
      } catch {
        conflictManifest = null;
      }
    }

    const inspection = await inspectPackState({
      packEntry: conflictPackEntry,
      manifest: conflictManifest,
      worldbookName,
      env: resolved,
    });

    if (inspection.status === 'enabled' || inspection.status === 'partial') {
      conflicts.push({
        id: conflictId,
        name: String(conflictManifest?.name || conflictPackEntry?.name || conflictId),
        status: inspection.status,
        packEntry: conflictPackEntry,
        manifest: conflictManifest,
      });
    }
  }

  return conflicts;
}

/**
 * Bật hoặc đồng bộ lại gói DLC theo đúng trình tự giao dịch an toàn 7 bước.
 */
async function enablePack({
  activeRoot,
  packEntry,
  worldbookName,
  onLog,
  env,
  autoDisableConflicts = false,
  registry = null,
  manifests = {},
  cacheBust = false,
  fallbackRoots = [],
}) {
  const resolved = resolveEnv(env);
  const log = (message, level = 'info') => {
    if (typeof onLog === 'function') {
      onLog(message, level);
    }
  };

  // Bước 1: Tải & xác thực đủ toàn bộ bundle trước khi chạm vào dữ liệu người chơi
  log(COPY_VI.logs.fetchingBundle, 'info');
  const bundle = await fetchPackBundle(activeRoot, packEntry, {
    cacheBust,
    fetchImpl: resolved.fetch,
    timeoutMs: DEFAULT_PACK_ASSET_TIMEOUT_MS,
    manifestTimeoutMs: DEFAULT_MANIFEST_TIMEOUT_MS,
    fallbackRoots,
    onLog: log,
  });
  const { manifest, lorebookJson, regexAssets, scriptAssets } = bundle;
  log(COPY_VI.logs.bundleVerified, 'info');

  // Bước 2: Kiểm tra Worldbook đích và các API bắt buộc
  const charBooks =
    typeof resolved.getCharWorldbookNames === 'function'
      ? resolved.getCharWorldbookNames('current')
      : null;
  const targetWorldbook = worldbookName || charBooks?.primary || '';
  if (!targetWorldbook) {
    throw new Error(COPY_VI.errors.noWorldbook);
  }

  // Kiểm tra xung đột tương khắc trước khi chỉnh sửa dữ liệu người chơi
  const activeConflicts = await findActiveExclusiveConflicts({
    activeRoot,
    packEntry,
    manifest,
    worldbookName: targetWorldbook,
    registry,
    manifests,
    env: resolved,
    fallbackRoots,
  });
  if (activeConflicts.length > 0) {
    if (!autoDisableConflicts) {
      const names = activeConflicts.map(c => `"${c.name}"`).join(', ');
      throw new Error(
        `${COPY_VI.errors.mutuallyExclusivePrefix} ${names}. ${COPY_VI.lockedConflictHintSuffix}`
      );
    }
    log(COPY_VI.logs.disablingConflicts, 'info');
    for (const conflict of activeConflicts) {
      await disablePack({
        activeRoot,
        packEntry: conflict.packEntry,
        manifest: conflict.manifest,
        worldbookName: targetWorldbook,
        onLog,
        env: resolved,
        fallbackRoots,
      });
    }
  }

  const hasLorebookPayload = Boolean(
    lorebookJson &&
      lorebookJson.entries &&
      typeof lorebookJson.entries === 'object' &&
      Object.keys(lorebookJson.entries).length > 0
  );
  const needsLorebookConflictCheck = getEffectiveLorebookConflictRules(manifest, packEntry).length > 0;
  const needsRegexMutation =
    regexAssets.length > 0 || (manifest.regex?.conflictRules?.length || 0) > 0;
  const needsScriptMutation = scriptAssets.length > 0;

  if (
    ((hasLorebookPayload || needsLorebookConflictCheck) &&
      (typeof resolved.deleteWorldbookEntries !== 'function' ||
        typeof resolved.createWorldbookEntries !== 'function')) ||
    (needsLorebookConflictCheck && typeof resolved.updateWorldbookWith !== 'function')
  ) {
    throw new Error(COPY_VI.errors.missingWorldbookApi);
  }
  if (needsRegexMutation && typeof resolved.updateTavernRegexesWith !== 'function') {
    throw new Error(COPY_VI.errors.missingRegexApi);
  }
  if (needsScriptMutation && typeof resolved.updateScriptTreesWith !== 'function') {
    throw new Error(COPY_VI.errors.missingScriptApi);
  }

  const dlcId = String(manifest.id || packEntry?.id || '');
  const managedPrefixes = getManagedNamePrefixes(manifest);

  // Bước 3: Đọc ledger cũ để bảo toàn trạng thái `wasEnabled` gốc khi chạy lại Bật/Đồng bộ
  const ledgerStore = createLedgerStore(resolved.localStorage);
  const charKey = resolveCharKey(resolved, targetWorldbook);
  const existingLedger = ledgerStore.read(charKey, dlcId);
  const prevWbSnapshotByUid = new Map(
    (Array.isArray(existingLedger?.disabledBaseWorldbookEntries)
      ? existingLedger.disabledBaseWorldbookEntries
      : []
    ).map(item => [item.uid, item])
  );
  const prevRegexSnapshotById = new Map(
    (Array.isArray(existingLedger?.disabledBaseRegexes)
      ? existingLedger.disabledBaseRegexes
      : []
    ).map(item => [String(item.id), item])
  );
  const prevInjectedUids = new Set(
    Array.isArray(existingLedger?.injectedWorldbookUids) ? existingLedger.injectedWorldbookUids : []
  );

  // Bước 4: Dọn entry DLC cũ, tạm tắt entry gốc xung đột, rồi nạp entry DLC mới (bỏ qua nếu gói không có Lorebook)
  const needsLorebookCleanup =
    hasLorebookPayload ||
    needsLorebookConflictCheck ||
    managedPrefixes.length > 0 ||
    prevInjectedUids.size > 0;
  if (needsLorebookCleanup && typeof resolved.deleteWorldbookEntries === 'function') {
    log(COPY_VI.logs.cleaningOldLorebook, 'info');
    await resolved.deleteWorldbookEntries(
      targetWorldbook,
      entry => isManagedWorldbookEntry(entry, dlcId, managedPrefixes) || prevInjectedUids.has(entry.uid),
      { render: 'debounced' }
    );
  }

  let disabledBaseWorldbookEntries = [];
  if (needsLorebookConflictCheck) {
    log(COPY_VI.logs.disablingBaseLorebook, 'info');
    await resolved.updateWorldbookWith(
      targetWorldbook,
      entries => {
        const conflicts = findConflictingWorldbookEntries(entries, manifest, dlcId, { packEntry });
        const conflictUidSet = new Set(conflicts.map(c => c.uid));
        disabledBaseWorldbookEntries = conflicts.map(conflict => {
          const prev = prevWbSnapshotByUid.get(conflict.uid);
          return {
            uid: conflict.uid,
            name: String(conflict.name || ''),
            wasEnabled: prev ? Boolean(prev.wasEnabled) : Boolean(conflict.enabled),
          };
        });
        return entries.map(entry =>
          conflictUidSet.has(entry.uid) ? { ...entry, enabled: false } : entry
        );
      },
      { render: 'debounced' }
    );
  }

  const convertedEntries = hasLorebookPayload
    ? stWorldInfoFileToTavernEntries(lorebookJson, {
        dlcId,
        version: manifest.version,
      })
    : [];
  if (convertedEntries.length > 0) {
    log(COPY_VI.logs.insertingLorebook, 'info');
  }

  // Kiểm tra reverse cross-DLC supersede cho các entry Lorebook sắp chèn
  const currentWbEntriesForCtx =
    typeof resolved.getWorldbook === 'function'
      ? await resolved.getWorldbook(targetWorldbook).catch(() => [])
      : [];
  const currentRegexesForCtx =
    typeof resolved.getTavernRegexes === 'function'
      ? (() => {
          try {
            const loaded = resolved.getTavernRegexes({ type: 'character' });
            return Array.isArray(loaded) ? loaded : [];
          } catch {
            return [];
          }
        })()
      : [];
  const currentScriptsForCtx =
    typeof resolved.getScriptTrees === 'function'
      ? (() => {
          try {
            return flattenScriptTrees(resolved.getScriptTrees({ type: 'character' }));
          } catch {
            return [];
          }
        })()
      : [];
  const wbSupersedeCtx = {
    entries: Array.isArray(currentWbEntriesForCtx) ? currentWbEntriesForCtx : [],
    regexes: currentRegexesForCtx,
    scriptNodes: currentScriptsForCtx,
    ledgerStore,
    charKey,
    manifests,
  };
  const activeOtherLedgersForWb = ledgerStore
    .listForChar(charKey)
    .filter(x => x.dlcId !== dlcId && isSupersedingPackActive(x.dlcId, wbSupersedeCtx));
  const reverseSupersededWb = [];
  for (let i = 0; i < convertedEntries.length; i += 1) {
    const convEntry = convertedEntries[i];
    if (!convEntry || !convEntry.enabled) {
      continue;
    }
    const matchingOthers = activeOtherLedgersForWb.filter(other =>
      matchCrossDlcLorebookRule(
        convEntry.name,
        dlcId,
        other.dlcId,
        other.record?.manifestSnapshot || (manifests && manifests[other.dlcId]) || null
      )
    );
    if (matchingOthers.length > 0) {
      convEntry.enabled = false;
      reverseSupersededWb.push({ index: i, name: String(convEntry.name || ''), matchingOthers });
    }
  }

  const createResult =
    convertedEntries.length > 0
      ? await resolved.createWorldbookEntries(targetWorldbook, convertedEntries, {
          render: 'immediate',
        })
      : { new_entries: [] };
  const createdEntries = Array.isArray(createResult?.new_entries) ? createResult.new_entries : [];
  const injectedWorldbookUids = createdEntries.map(entry => entry.uid);

  if (reverseSupersededWb.length > 0 && createdEntries.length > 0) {
    const dirtyOthers = new Map();
    for (const item of reverseSupersededWb) {
      const created = createdEntries[item.index];
      const newUid = created?.uid;
      if (newUid === undefined || newUid === null) {
        continue;
      }
      for (const other of item.matchingOthers) {
        if (!other.record || typeof other.record !== 'object') {
          continue;
        }
        const list = Array.isArray(other.record.disabledBaseWorldbookEntries)
          ? other.record.disabledBaseWorldbookEntries
          : [];
        if (!list.some(entry => entry && entry.uid === newUid)) {
          list.push({ uid: newUid, name: String(created.name || item.name || ''), wasEnabled: true });
          other.record.disabledBaseWorldbookEntries = list;
          dirtyOthers.set(other.dlcId, other.record);
        }
      }
    }
    for (const [otherDlcId, otherRecord] of dirtyOthers.entries()) {
      ledgerStore.write(charKey, otherDlcId, otherRecord);
    }
  }

  // Bước 5: Chỉ gọi ĐÚNG 1 LẦN updateTavernRegexesWith nếu gói có Regex hoặc conflictRules
  const manifestRegexSpecs = Array.isArray(manifest.regex?.files) ? manifest.regex.files : [];
  const regexOptionalSupersedeById = new Map();
  for (const spec of manifestRegexSpecs) {
    const specId = String(spec?.id || '');
    if (specId && Array.isArray(spec?.optionalWhenSupersededBy) && spec.optionalWhenSupersededBy.length > 0) {
      regexOptionalSupersedeById.set(specId, spec.optionalWhenSupersededBy.map(id => String(id)));
    }
  }
  const newTavernRegexes = regexAssets.map(asset => {
    const converted = stRegexToTavernRegex(rewriteRegexAssetOrigin(asset.raw, activeRoot));
    const id = String(converted.id || asset.id || '');
    const optionalWhenSupersededBy = Array.isArray(asset.optionalWhenSupersededBy)
      ? asset.optionalWhenSupersededBy.map(s => String(s))
      : regexOptionalSupersedeById.get(id) || [];
    return {
      ...converted,
      enabled: true,
      _optionalWhenSupersededBy: optionalWhenSupersededBy,
    };
  });
  const dlcRegexIdSet = new Set(newTavernRegexes.map(r => r.id));
  let disabledBaseRegexes = [];

  if (needsRegexMutation) {
    log(COPY_VI.logs.updatingRegex, 'info');
    await resolved.updateTavernRegexesWith(
      regexes => {
        const current = Array.isArray(regexes) ? regexes : [];
        const remaining = current.filter(r => !dlcRegexIdSet.has(String(r?.id || '')));
        const conflicts = findConflictingRegexes(remaining, manifest);
        const conflictIdSet = new Set(conflicts.map(r => String(r.id)));

        disabledBaseRegexes = conflicts.map(conflict => {
          const id = String(conflict.id);
          const prev = prevRegexSnapshotById.get(id);
          return {
            id,
            script_name: String(conflict.script_name || ''),
            wasEnabled: prev ? Boolean(prev.wasEnabled) : Boolean(conflict.enabled),
          };
        });

        const updatedRemaining = remaining.map(regex =>
          conflictIdSet.has(String(regex?.id || '')) ? { ...regex, enabled: false } : regex
        );
        const rxSupersedeCtx = {
          entries: wbSupersedeCtx.entries,
          regexes: updatedRemaining,
          scriptNodes: currentScriptsForCtx,
          ledgerStore,
          charKey,
          manifests,
        };
        const finalizedNewRegexes = newTavernRegexes.map(rx => {
          const { _optionalWhenSupersededBy, ...cleanRx } = rx;
          const isSuperseded =
            Array.isArray(_optionalWhenSupersededBy) &&
            _optionalWhenSupersededBy.some(supId => isSupersedingPackActive(supId, rxSupersedeCtx));
          return isSuperseded ? { ...cleanRx, enabled: false } : cleanRx;
        });
        return [...updatedRemaining, ...finalizedNewRegexes];
      },
      { type: 'character' }
    );
  }

  // Bước 6: Lưu ledger trước khi cập nhật Script (vì thao tác Script có thể làm script reload)
  log(COPY_VI.logs.savingLedger, 'info');
  const ledgerRecord = {
    charKey,
    dlcId,
    version: String(manifest.version || ''),
    contentHash: String(packEntry?.contentHash || manifest?.contentHash || ''),
    worldbookName: targetWorldbook,
    installedAt: new Date().toISOString(),
    injectedWorldbookUids,
    disabledBaseWorldbookEntries,
    installedRegexIds: newTavernRegexes.map(r => r.id),
    disabledBaseRegexes,
    installedScriptIds: scriptAssets.map(s => s.id),
    manifestSnapshot: createManifestSnapshot(manifest, convertedEntries.length),
  };
  ledgerStore.write(charKey, dlcId, ledgerRecord);

  // Bước 7: Cập nhật cây Script nếu gói có Script (giữ thư mục người dùng, bảo vệ tuyệt đối selfScriptId)
  const selfScriptId =
    (typeof resolved.getScriptId === 'function' ? resolved.getScriptId() : null) ||
    DEFAULT_SCRIPT_ID;
  const dlcScriptIdSet = new Set(
    scriptAssets.map(s => String(s.id || '')).filter(id => id && id !== selfScriptId)
  );
  const newScripts = scriptAssets.map(asset =>
    stScriptToTavernScript(
      rewriteScriptCtmOrigin(asset.raw, activeRoot),
      { dlcId, version: manifest.version },
      asset.forceEnabled
    )
  );

  if (needsScriptMutation) {
    log(COPY_VI.logs.updatingScripts, 'info');
    await resolved.updateScriptTreesWith(
      trees => {
        const cleaned = filterScriptTreeNodes(trees, dlcScriptIdSet, dlcId, selfScriptId);
        return [...cleaned, ...newScripts];
      },
      { type: 'character' }
    );
  }

  log(COPY_VI.logs.enableSuccess, 'success');
  return {
    dlcId,
    version: String(manifest.version || ''),
    worldbookName: targetWorldbook,
    injectedWorldbookUids,
    disabledBaseWorldbookCount: disabledBaseWorldbookEntries.length,
    installedRegexIds: newTavernRegexes.map(r => r.id),
    disabledBaseRegexCount: disabledBaseRegexes.length,
    installedScriptIds: newScripts.map(s => s.id),
  };
}

/**
 * Thử dọn dẹp giao diện chiến đấu đang gắn trong DOM nếu có.
 */
function cleanupBattleUiDomSafely() {
  const docs = [];
  try {
    if (typeof document !== 'undefined') {
      docs.push(document);
    }
  } catch {
    // Bỏ qua
  }
  const parentWin = getParentWindowSafe();
  try {
    if (parentWin?.document && parentWin.document !== docs[0]) {
      docs.push(parentWin.document);
    }
  } catch {
    // Bỏ qua
  }

  for (const doc of docs) {
    for (const selector of [
      '#dlc-battle-directory',
      '#dlc-action-picker',
      '#fated-tactical-overlay',
      '.fated-tactical-host',
    ]) {
      try {
        const nodes = doc.querySelectorAll(selector);
        for (const node of nodes) {
          try {
            node.__dlcBattleUiDispose?.();
          } catch {
            // Bỏ qua lỗi dispose nội bộ
          }
          try {
            node.remove();
          } catch {
            // Bỏ qua lỗi gỡ DOM
          }
        }
      } catch {
        // Bỏ qua lỗi truy vấn DOM
      }
    }
  }
}

/**
 * Tắt gói DLC, xóa sạch tài nguyên đã chèn và khôi phục nguyên trạng dữ liệu bản gốc.
 */
async function disablePack({
  activeRoot,
  packEntry,
  manifest: passedManifest,
  worldbookName,
  onLog,
  env,
  fallbackRoots = [],
}) {
  const resolved = resolveEnv(env);
  const log = (message, level = 'info') => {
    if (typeof onLog === 'function') {
      onLog(message, level);
    }
  };

  const charBooks =
    typeof resolved.getCharWorldbookNames === 'function'
      ? resolved.getCharWorldbookNames('current')
      : null;
  let targetWorldbook = worldbookName || charBooks?.primary || '';

  const dlcId = String(passedManifest?.id || packEntry?.id || '');
  const ledgerStore = createLedgerStore(resolved.localStorage);
  let charKey = resolveCharKey(resolved, targetWorldbook);
  let ledger = dlcId ? ledgerStore.read(charKey, dlcId) : null;

  if (!targetWorldbook && ledger?.worldbookName) {
    targetWorldbook = ledger.worldbookName;
    charKey = resolveCharKey(resolved, targetWorldbook);
    if (!ledger && dlcId) {
      ledger = ledgerStore.read(charKey, dlcId);
    }
  }

  // Bước 1: Xác định manifest (ưu tiên tham số truyền vào -> fetch server -> snapshot trong ledger)
  log(COPY_VI.logs.resolvingManifest, 'info');
  let manifest = passedManifest || null;
  if (!manifest && activeRoot && packEntry?.manifestPath) {
    try {
      const loaded = await fetchPackManifest(activeRoot, packEntry, {
        fetchImpl: resolved.fetch,
        timeoutMs: DEFAULT_MANIFEST_TIMEOUT_MS,
        fallbackRoots,
      });
      manifest = loaded.manifest;
    } catch {
      manifest = null;
    }
  }
  if (!manifest && ledger?.manifestSnapshot) {
    manifest = ledger.manifestSnapshot;
  }
  if (!manifest) {
    throw new Error(COPY_VI.errors.missingOfflineManifest);
  }

  // Bước 2: Xóa entry DLC trong Worldbook và khôi phục entry bản gốc (nếu có)
  const hasWbRestore =
    (Array.isArray(ledger?.disabledBaseWorldbookEntries) &&
      ledger.disabledBaseWorldbookEntries.some(i => Boolean(i.wasEnabled))) ||
    getEffectiveLorebookConflictRules(manifest, packEntry).length > 0;

  const selfScriptId =
    (typeof resolved.getScriptId === 'function' ? resolved.getScriptId() : null) ||
    DEFAULT_SCRIPT_ID;
  const dlcRegexIdSet = new Set(
    (Array.isArray(manifest.regex?.files) ? manifest.regex.files : [])
      .map(f => String(f?.id || ''))
      .filter(Boolean)
  );
  const dlcScriptIdSet = new Set(
    (Array.isArray(manifest.scripts?.files) ? manifest.scripts.files : [])
      .map(f => String(f?.id || ''))
      .filter(id => id && id !== selfScriptId)
  );

  // Thu thập ngữ cảnh để kiểm tra các gói DLC còn đang hoạt động (loại trừ chính gói đang tắt)
  const disableRegexesRaw =
    typeof resolved.getTavernRegexes === 'function'
      ? (() => {
          try {
            const loaded = resolved.getTavernRegexes({ type: 'character' });
            return Array.isArray(loaded) ? loaded : [];
          } catch {
            return [];
          }
        })()
      : [];
  const disableScriptsRaw =
    typeof resolved.getScriptTrees === 'function'
      ? (() => {
          try {
            return flattenScriptTrees(resolved.getScriptTrees({ type: 'character' }));
          } catch {
            return [];
          }
        })()
      : [];
  const otherLedgersAll = dlcId
    ? ledgerStore.listForChar(charKey).filter(x => x.dlcId !== dlcId)
    : [];

  let removedWorldbookCount = 0;
  let restoredWorldbookCount = 0;
  if (targetWorldbook) {
    const managedPrefixes = getManagedNamePrefixes(manifest);
    const injectedUidSet = new Set(
      Array.isArray(ledger?.injectedWorldbookUids) ? ledger.injectedWorldbookUids : []
    );
    const needsWorldbookDelete =
      hasWbRestore ||
      (manifest.lorebook?.expectedEntryCount ?? 0) > 0 ||
      managedPrefixes.length > 0 ||
      injectedUidSet.size > 0;

    if (
      (needsWorldbookDelete && typeof resolved.deleteWorldbookEntries !== 'function') ||
      (hasWbRestore && typeof resolved.updateWorldbookWith !== 'function')
    ) {
      throw new Error(COPY_VI.errors.missingWorldbookApi);
    }

    if (needsWorldbookDelete) {
      log(COPY_VI.logs.removingLorebook, 'info');
      const deleteRes = await resolved.deleteWorldbookEntries(
        targetWorldbook,
        entry => isManagedWorldbookEntry(entry, dlcId, managedPrefixes) || injectedUidSet.has(entry.uid),
        { render: hasWbRestore ? 'debounced' : 'immediate' }
      );
      removedWorldbookCount = Array.isArray(deleteRes?.deleted_entries)
        ? deleteRes.deleted_entries.length
        : 0;
    }

    if (hasWbRestore) {
      await resolved.updateWorldbookWith(
        targetWorldbook,
        entries => {
          let restoreUidSet;
          if (ledger && Array.isArray(ledger.disabledBaseWorldbookEntries)) {
            restoreUidSet = new Set(
              ledger.disabledBaseWorldbookEntries
                .filter(item => Boolean(item.wasEnabled))
                .map(item => item.uid)
            );
          } else {
            // Chế độ tự phục hồi khi mất localStorage: dò lại qua conflictRules (bỏ qua rule không tự khôi phục)
            const conflicts = findConflictingWorldbookEntries(entries, manifest, dlcId, {
              packEntry,
              onlyRestorableOnMissingLedger: true,
            });
            restoreUidSet = new Set(conflicts.map(entry => entry.uid));
          }

          const postDeleteRegexes = disableRegexesRaw.filter(
            r => !dlcRegexIdSet.has(String(r?.id || '')) && r?.data?.[MANAGED_META_KEY]?.dlcId !== dlcId
          );
          const postDeleteScripts = disableScriptsRaw.filter(
            s => !dlcScriptIdSet.has(String(s?.id || '')) && s?.data?.[MANAGED_META_KEY]?.dlcId !== dlcId
          );
          const wbDisableCtx = {
            entries,
            regexes: postDeleteRegexes,
            scriptNodes: postDeleteScripts,
            ledgerStore,
            charKey,
          };
          const remainingActiveOthers = otherLedgersAll.filter(x =>
            isSupersedingPackActive(x.dlcId, wbDisableCtx)
          );
          const dirtyOtherWbLedgers = new Map();
          const guardedRestoreUidSet = new Set(restoreUidSet);

          for (const uid of Array.from(guardedRestoreUidSet)) {
            const targetEntry = entries.find(e => e && e.uid === uid);
            if (!targetEntry) {
              continue;
            }
            for (const other of remainingActiveOthers) {
              const otherList = Array.isArray(other.record?.disabledBaseWorldbookEntries)
                ? other.record.disabledBaseWorldbookEntries
                : [];
              const listedInOther = otherList.some(item => item && item.uid === uid);
              const matchedByOther =
                other.record?.manifestSnapshot &&
                findConflictingWorldbookEntries(
                  [targetEntry],
                  other.record.manifestSnapshot,
                  other.dlcId
                ).length > 0;
              if (listedInOther || matchedByOther) {
                guardedRestoreUidSet.delete(uid);
                if (other.record && typeof other.record === 'object') {
                  const existingIdx = otherList.findIndex(item => item && item.uid === uid);
                  if (existingIdx >= 0) {
                    if (!otherList[existingIdx].wasEnabled) {
                      otherList[existingIdx] = { ...otherList[existingIdx], wasEnabled: true };
                      other.record.disabledBaseWorldbookEntries = otherList;
                      dirtyOtherWbLedgers.set(other.dlcId, other.record);
                    }
                  } else {
                    otherList.push({
                      uid,
                      name: String(targetEntry.name || ''),
                      wasEnabled: true,
                    });
                    other.record.disabledBaseWorldbookEntries = otherList;
                    dirtyOtherWbLedgers.set(other.dlcId, other.record);
                  }
                }
              }
            }
          }
          for (const [otherDlcId, otherRecord] of dirtyOtherWbLedgers.entries()) {
            ledgerStore.write(charKey, otherDlcId, otherRecord);
          }

          restoredWorldbookCount = 0;
          return entries.map(entry => {
            if (guardedRestoreUidSet.has(entry.uid)) {
              restoredWorldbookCount += 1;
              return { ...entry, enabled: true };
            }
            return entry;
          });
        },
        { render: 'immediate' }
      );
    }
  }

  const needsRegexRestore =
    dlcRegexIdSet.size > 0 ||
    (Array.isArray(ledger?.disabledBaseRegexes) && ledger.disabledBaseRegexes.length > 0) ||
    (manifest.regex?.conflictRules?.length || 0) > 0;
  const needsScriptRemoval =
    dlcScriptIdSet.size > 0 ||
    (Array.isArray(ledger?.installedScriptIds) && ledger.installedScriptIds.length > 0);

  // Bước 3: Chỉ gọi updateTavernRegexesWith khi gói có Regex hoặc cần khôi phục Regex gốc
  let removedRegexCount = 0;
  let restoredRegexCount = 0;
  if (needsRegexRestore) {
    if (typeof resolved.updateTavernRegexesWith !== 'function') {
      throw new Error(COPY_VI.errors.missingRegexApi);
    }
    log(COPY_VI.logs.restoringRegex, 'info');

    const postDeleteEntriesForRx =
      targetWorldbook && typeof resolved.getWorldbook === 'function'
        ? await resolved.getWorldbook(targetWorldbook).catch(() => [])
        : [];
    const postDeleteScriptsForRx = disableScriptsRaw.filter(
      s => !dlcScriptIdSet.has(String(s?.id || '')) && s?.data?.[MANAGED_META_KEY]?.dlcId !== dlcId
    );

    await resolved.updateTavernRegexesWith(
      regexes => {
        const current = Array.isArray(regexes) ? regexes : [];
        const remaining = [];
        removedRegexCount = 0;
        for (const r of current) {
          if (dlcRegexIdSet.has(String(r?.id || ''))) {
            removedRegexCount += 1;
          } else {
            remaining.push(r);
          }
        }

        let restoreIdSet;
        if (ledger && Array.isArray(ledger.disabledBaseRegexes)) {
          restoreIdSet = new Set(
            ledger.disabledBaseRegexes
              .filter(item => Boolean(item.wasEnabled))
              .map(item => String(item.id))
          );
        } else {
          // Chế độ tự phục hồi khi mất localStorage: dò lại qua conflictRules
          const conflicts = findConflictingRegexes(remaining, manifest);
          restoreIdSet = new Set(conflicts.map(r => String(r.id)));
        }

        const rxDisableCtx = {
          entries: Array.isArray(postDeleteEntriesForRx) ? postDeleteEntriesForRx : [],
          regexes: remaining,
          scriptNodes: postDeleteScriptsForRx,
          ledgerStore,
          charKey,
        };
        const remainingActiveOthers = otherLedgersAll.filter(x =>
          isSupersedingPackActive(x.dlcId, rxDisableCtx)
        );
        const dirtyOtherRxLedgers = new Map();
        const guardedRestoreIdSet = new Set(restoreIdSet);

        // Bảo vệ Regex dùng chung + bàn giao wasEnabled: true cho gói DLC còn đang bật
        for (const id of Array.from(guardedRestoreIdSet)) {
          const targetRegex = remaining.find(r => String(r?.id || '') === id);
          if (!targetRegex) {
            continue;
          }
          for (const other of remainingActiveOthers) {
            const otherList = Array.isArray(other.record?.disabledBaseRegexes)
              ? other.record.disabledBaseRegexes
              : [];
            const listedInOther = otherList.some(item => item && String(item.id) === id);
            const matchedByOther =
              other.record?.manifestSnapshot &&
              findConflictingRegexes([targetRegex], other.record.manifestSnapshot).length > 0;
            if (listedInOther || matchedByOther) {
              guardedRestoreIdSet.delete(id);
              if (other.record && typeof other.record === 'object') {
                const existingIdx = otherList.findIndex(item => item && String(item.id) === id);
                if (existingIdx >= 0) {
                  if (!otherList[existingIdx].wasEnabled) {
                    otherList[existingIdx] = { ...otherList[existingIdx], wasEnabled: true };
                    other.record.disabledBaseRegexes = otherList;
                    dirtyOtherRxLedgers.set(other.dlcId, other.record);
                  }
                } else {
                  otherList.push({
                    id,
                    script_name: String(targetRegex.script_name || ''),
                    wasEnabled: true,
                  });
                  other.record.disabledBaseRegexes = otherList;
                  dirtyOtherRxLedgers.set(other.dlcId, other.record);
                }
              }
            }
          }
        }
        for (const [otherDlcId, otherRecord] of dirtyOtherRxLedgers.entries()) {
          ledgerStore.write(charKey, otherDlcId, otherRecord);
        }

        // Tự bật lại Regex có optionalWhenSupersededBy chứa dlcId nếu không còn gói thay thế nào khác hoạt động
        for (const other of remainingActiveOthers) {
          const files = Array.isArray(other.record?.manifestSnapshot?.regex?.files)
            ? other.record.manifestSnapshot.regex.files
            : [];
          for (const f of files) {
            const supList = Array.isArray(f?.optionalWhenSupersededBy)
              ? f.optionalWhenSupersededBy.map(s => String(s))
              : [];
            if (!supList.includes(dlcId)) {
              continue;
            }
            const otherSupActive = supList
              .filter(s => s !== dlcId)
              .some(supId => isSupersedingPackActive(supId, rxDisableCtx));
            if (!otherSupActive && f.id) {
              guardedRestoreIdSet.add(String(f.id));
            }
          }
        }

        restoredRegexCount = 0;
        return remaining.map(regex => {
          if (guardedRestoreIdSet.has(String(regex?.id || ''))) {
            restoredRegexCount += 1;
            return { ...regex, enabled: true };
          }
          return regex;
        });
      },
      { type: 'character' }
    );
  }

  // Bước 4: Chỉ dọn DOM giao diện chiến đấu khi tắt Fiona hoặc gói khai báo ui.cleanupBattleUiDom === true
  if (
    (needsScriptRemoval || needsRegexRestore) &&
    (dlcId === 'fiona-combat-protocol' || manifest?.ui?.cleanupBattleUiDom === true)
  ) {
    log(COPY_VI.logs.cleaningBattleUi, 'info');
    cleanupBattleUiDomSafely();
  }

  // Bước 5: Xóa sổ ghi vết trạng thái của (charKey, dlcId)
  log(COPY_VI.logs.clearingLedger, 'info');
  if (dlcId) {
    ledgerStore.remove(charKey, dlcId);
  }

  // Bước 6: Chỉ gỡ Script DLC khi gói có Script
  let removedScriptCount = 0;
  if (needsScriptRemoval) {
    if (typeof resolved.updateScriptTreesWith !== 'function') {
      throw new Error(COPY_VI.errors.missingScriptApi);
    }
    log(COPY_VI.logs.removingScripts, 'info');

    await resolved.updateScriptTreesWith(
      trees => {
        const before = flattenScriptTrees(trees).length;
        const cleaned = filterScriptTreeNodes(trees, dlcScriptIdSet, dlcId, selfScriptId);
        const after = flattenScriptTrees(cleaned).length;
        removedScriptCount = Math.max(0, before - after);
        return cleaned;
      },
      { type: 'character' }
    );
  }

  log(COPY_VI.logs.disableSuccess, 'success');
  return {
    dlcId,
    worldbookName: targetWorldbook || null,
    removedWorldbookCount,
    restoredWorldbookCount,
    removedRegexCount,
    restoredRegexCount,
    removedScriptCount,
  };
}

// --- updater.mjs ---
/**
 * Lõi kiểm tra phiên bản tự động, đánh dấu nút QR và tự cập nhật Tinh Bàn Astaria.
 * Tuyệt đối không chứa ký tự Hán tự/CJK và không phụ thuộc tên miền máy chủ cố định.
 */

const UPDATE_STYLE_ID = 'ctm-qr-update-style';
const UPDATE_ACTIVE_CLASS = 'ctm-qr-has-update';
const QR_BUTTON_SELECTOR = '.qr--button, #qr--bar .menu_button, .qr--buttons .menu_button, [data-ctm-qr-button]';
const SEMVER_STRICT_REGEX = /^\d+\.\d+\.\d+$/;
const NUMERIC_VERSION_REGEX = /^\d+(?:\.\d+)*$/;

/**
 * Chuẩn hóa chuỗi phiên bản để so sánh (bỏ khoảng trắng, tiền tố `v` và hậu tố pre-release/build).
 */
function normalizeVersionCore(raw) {
  const cleaned = String(raw ?? '').trim().replace(/^v/i, '');
  if (!cleaned) {
    return '';
  }
  return cleaned.split(/[-+]/)[0].trim();
}

/**
 * So sánh hai phiên bản semver dạng số `major.minor.patch`.
 * Trả `1` nếu `a > b`, `-1` nếu `a < b`, `0` nếu bằng nhau hoặc không thể so sánh số chắc chắn.
 */
function compareVersions(a, b) {
  const coreA = normalizeVersionCore(a);
  const coreB = normalizeVersionCore(b);
  if (!NUMERIC_VERSION_REGEX.test(coreA) || !NUMERIC_VERSION_REGEX.test(coreB)) {
    return 0;
  }

  const partsA = coreA.split('.').map(n => Number.parseInt(n, 10));
  const partsB = coreB.split('.').map(n => Number.parseInt(n, 10));
  const maxLen = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < maxLen; i += 1) {
    const numA = i < partsA.length ? partsA[i] : 0;
    const numB = i < partsB.length ? partsB[i] : 0;
    if (numA > numB) {
      return 1;
    }
    if (numA < numB) {
      return -1;
    }
  }

  return 0;
}

/**
 * Đánh giá một gói DLC đang bật (hoặc cài đặt một phần) có bản cập nhật mới hay không.
 */
function evaluatePackUpdate(packEntry, packState, ledgerRecord) {
  const installedVersion = String(packState?.installedVersion || ledgerRecord?.version || '').trim();
  const latestVersion = String(packEntry?.version || '').trim();
  const installedHash = String(packState?.installedContentHash || ledgerRecord?.contentHash || '').trim();
  const latestHash = String(packEntry?.contentHash || '').trim();
  const status = packState?.status;

  if (status !== 'enabled' && status !== 'partial') {
    return {
      hasUpdate: false,
      reason: null,
      installedVersion,
      latestVersion,
      installedHash,
      latestHash,
    };
  }

  if (latestVersion && installedVersion && compareVersions(latestVersion, installedVersion) > 0) {
    return {
      hasUpdate: true,
      reason: 'version',
      installedVersion,
      latestVersion,
      installedHash,
      latestHash,
    };
  }

  if (latestHash && installedHash && latestHash !== installedHash) {
    return {
      hasUpdate: true,
      reason: 'content',
      installedVersion,
      latestVersion,
      installedHash,
      latestHash,
    };
  }

  return {
    hasUpdate: false,
    reason: null,
    installedVersion,
    latestVersion,
    installedHash,
    latestHash,
  };
}

/**
 * Tổng hợp thông tin cập nhật cho cả Tinh Bàn Astaria và toàn bộ các gói DLC trong danh mục.
 */
function evaluateUpdates({ currentVersion, currentBuildHash = '', registry, packStates = {}, ledgers = {} } = {}) {
  const latestManager = String(registry?.managerLatestVersion || '').trim();
  const currentManager = String(currentVersion || '').trim();
  const notes = String(registry?.managerReleaseNotes || '');
  const latestBuildHash = String(registry?.managerBuildHash || '').trim();
  const cleanCurrentHash =
    currentBuildHash && currentBuildHash !== '__CTM_BUILD_HASH__'
      ? String(currentBuildHash).trim()
      : '';

  let managerUpdate = null;
  if (latestManager && compareVersions(latestManager, currentManager) > 0) {
    managerUpdate = {
      reason: 'version',
      currentVersion: currentManager,
      latestVersion: latestManager,
      notes,
    };
  } else if (latestBuildHash && cleanCurrentHash && latestBuildHash !== cleanCurrentHash) {
    managerUpdate = {
      reason: 'build',
      currentVersion: currentManager,
      latestVersion: latestManager || currentManager,
      currentBuildHash: cleanCurrentHash,
      latestBuildHash,
      notes,
    };
  }

  const packs = Array.isArray(registry?.packs) ? registry.packs : [];
  const dlcUpdates = [];
  const dlcUpdatesById = {};

  for (const pack of packs) {
    if (!pack || typeof pack !== 'object') {
      continue;
    }
    const packId = String(pack.id || pack.key || '').trim();
    if (!packId) {
      continue;
    }
    const result = evaluatePackUpdate(pack, packStates[packId], ledgers[packId]);
    if (result.hasUpdate) {
      const item = {
        id: packId,
        name: String(pack.name || packId),
        tab: pack.tab || '',
        ...result,
      };
      dlcUpdates.push(item);
      dlcUpdatesById[packId] = item;
    }
  }

  const totalUpdates = (managerUpdate ? 1 : 0) + dlcUpdates.length;

  return {
    hasUpdates: totalUpdates > 0,
    totalUpdates,
    managerUpdate,
    dlcUpdates,
    dlcUpdatesById,
    checkedAt: new Date().toISOString(),
  };
}

/**
 * Tạo chuỗi tóm tắt ngắn gọn bằng tiếng Việt về số bản cập nhật khả dụng.
 */
function buildUpdateSummaryText(updateInfo) {
  if (!updateInfo?.hasUpdates) {
    return 'Đã là bản mới nhất';
  }

  const parts = [];
  if (updateInfo.managerUpdate) {
    if (updateInfo.managerUpdate.reason === 'build') {
      parts.push(`Tinh Bàn v${updateInfo.managerUpdate.latestVersion} (bản dựng mới)`);
    } else {
      parts.push(`Tinh Bàn v${updateInfo.managerUpdate.currentVersion} → v${updateInfo.managerUpdate.latestVersion}`);
    }
  }
  const dlcCount = Array.isArray(updateInfo.dlcUpdates) ? updateInfo.dlcUpdates.length : 0;
  if (dlcCount > 0) {
    parts.push(`${dlcCount} DLC có bản mới`);
  }

  return parts.length > 0 ? parts.join(' · ') : 'Có bản cập nhật mới';
}

function defaultResolveDoc() {
  try {
    if (typeof window !== 'undefined' && window.parent && window.parent !== window && window.parent.document?.body) {
      return window.parent.document;
    }
  } catch {
    // Bỏ qua nếu khác origin
  }
  try {
    if (typeof document !== 'undefined') {
      return document;
    }
  } catch {
    // Bỏ qua trong môi trường non-DOM
  }
  return null;
}

function getClassTokens(el) {
  if (!el || typeof el.className !== 'string') {
    return [];
  }
  return el.className.split(/\s+/).filter(Boolean);
}

function hasClass(el, className) {
  if (!el) {
    return false;
  }
  if (el.classList && typeof el.classList.contains === 'function') {
    return el.classList.contains(className);
  }
  return getClassTokens(el).includes(className);
}

function addClass(el, className) {
  if (!el || hasClass(el, className)) {
    return;
  }
  if (el.classList && typeof el.classList.add === 'function') {
    el.classList.add(className);
    return;
  }
  const tokens = getClassTokens(el);
  tokens.push(className);
  el.className = tokens.join(' ');
}

function removeClass(el, className) {
  if (!el) {
    return;
  }
  if (el.classList && typeof el.classList.remove === 'function') {
    el.classList.remove(className);
    return;
  }
  const tokens = getClassTokens(el).filter(t => t !== className);
  el.className = tokens.join(' ');
}

function getAttr(el, name) {
  if (!el) {
    return null;
  }
  if (typeof el.getAttribute === 'function') {
    const val = el.getAttribute(name);
    return val === undefined ? null : val;
  }
  if (name === 'title' && typeof el.title === 'string') {
    return el.title;
  }
  return el.attributes && Object.prototype.hasOwnProperty.call(el.attributes, name)
    ? el.attributes[name]
    : null;
}

function setAttr(el, name, value) {
  if (!el) {
    return;
  }
  if (typeof el.setAttribute === 'function') {
    el.setAttribute(name, value);
  } else {
    if (name === 'title') {
      el.title = value;
    }
    el.attributes = el.attributes || {};
    el.attributes[name] = value;
  }
}

function removeAttr(el, name) {
  if (!el) {
    return;
  }
  if (typeof el.removeAttribute === 'function') {
    el.removeAttribute(name);
  } else {
    if (name === 'title') {
      el.title = '';
    }
    if (el.attributes) {
      delete el.attributes[name];
    }
  }
}

function removeNodeSafely(node) {
  if (!node) {
    return;
  }
  try {
    if (node.parentNode && typeof node.parentNode.removeChild === 'function') {
      node.parentNode.removeChild(node);
    } else if (typeof node.remove === 'function') {
      node.remove();
    }
  } catch {
    // Bỏ qua lỗi gỡ DOM
  }
}

function buildUpdateStyleCss() {
  return [
    `.${UPDATE_ACTIVE_CLASS} {`,
    '  background: linear-gradient(135deg, #b87a1a 0%, #d99b26 52%, #9a5d12 100%) !important;',
    '  border-color: #f6d57a !important;',
    '  color: #fffaf0 !important;',
    '  box-shadow: 0 0 0 1px rgba(246, 213, 122, 0.48), 0 0 12px rgba(217, 155, 38, 0.42) !important;',
    '}',
    `.${UPDATE_ACTIVE_CLASS}:hover {`,
    '  background: linear-gradient(135deg, #c98820 0%, #e6aa34 52%, #ab6a18 100%) !important;',
    '  border-color: #ffe39a !important;',
    '  box-shadow: 0 0 0 1px rgba(255, 227, 154, 0.65), 0 0 16px rgba(230, 170, 52, 0.56) !important;',
    '}',
    `.${UPDATE_ACTIVE_CLASS} .qr--button-label {`,
    '  color: #fffaf0 !important;',
    '}',
  ].join('\n');
}

/**
 * Tạo bộ điều khiển đổi màu nổi bật cho nút Quick Reply khi phát hiện bản cập nhật mới.
 */
function createQrButtonHighlighter({ buttonName = BUTTON_NAME, resolveDoc } = {}) {
  const getDoc = typeof resolveDoc === 'function' ? resolveDoc : defaultResolveDoc;
  let lastUpdateInfo = null;
  let observer = null;
  let observedTarget = null;
  let debounceTimer = null;

  function queryElements(doc, selector) {
    if (!doc || typeof doc.querySelectorAll !== 'function') {
      return [];
    }
    try {
      const list = doc.querySelectorAll(selector);
      return list ? Array.from(list) : [];
    } catch {
      return [];
    }
  }

  function findMatchingButtons(doc) {
    const candidates = queryElements(doc, QR_BUTTON_SELECTOR);
    const matched = [];
    for (const el of candidates) {
      if (!el) {
        continue;
      }
      const attrName = getAttr(el, 'data-ctm-button-name');
      const labelEl = typeof el.querySelector === 'function' ? el.querySelector('.qr--button-label') : null;
      const labelText = labelEl ? String(labelEl.textContent || '').trim() : '';
      const rawText = String(el.textContent || '').trim();
      if (attrName === buttonName || labelText === buttonName || rawText === buttonName) {
        matched.push(el);
      }
    }
    return matched;
  }

  function ensureStyle(doc) {
    if (!doc) {
      return;
    }
    const existing = typeof doc.getElementById === 'function' ? doc.getElementById(UPDATE_STYLE_ID) : null;
    if (existing) {
      return;
    }
    const mountTarget = doc.head || doc.body;
    if (!mountTarget || typeof doc.createElement !== 'function' || typeof mountTarget.appendChild !== 'function') {
      return;
    }
    const style = doc.createElement('style');
    style.id = UPDATE_STYLE_ID;
    style.textContent = buildUpdateStyleCss();
    mountTarget.appendChild(style);
  }

  function removeStyle(doc) {
    if (!doc || typeof doc.getElementById !== 'function') {
      return;
    }
    const existing = doc.getElementById(UPDATE_STYLE_ID);
    if (existing) {
      removeNodeSafely(existing);
    }
  }

  function applyToButtons(doc, updateInfo) {
    const buttons = findMatchingButtons(doc);
    const countText = String(updateInfo.totalUpdates || 0);
    const summaryText = buildUpdateSummaryText(updateInfo);
    const newTitle = `${buttonName} — Có ${countText} bản cập nhật mới (${summaryText})`;

    for (const btn of buttons) {
      addClass(btn, UPDATE_ACTIVE_CLASS);
      setAttr(btn, 'data-ctm-update-count', countText);
      if (getAttr(btn, 'data-ctm-orig-title') === null) {
        const origTitle = getAttr(btn, 'title');
        setAttr(btn, 'data-ctm-orig-title', origTitle === null ? '' : String(origTitle));
      }
      setAttr(btn, 'title', newTitle);
    }
  }

  function clearButtons(doc) {
    const matched = findMatchingButtons(doc);
    const marked = queryElements(doc, `.${UPDATE_ACTIVE_CLASS}`);
    const seen = new Set();

    for (const btn of [...matched, ...marked]) {
      if (!btn || seen.has(btn)) {
        continue;
      }
      seen.add(btn);
      removeClass(btn, UPDATE_ACTIVE_CLASS);
      removeAttr(btn, 'data-ctm-update-count');
      const origTitle = getAttr(btn, 'data-ctm-orig-title');
      if (origTitle !== null) {
        if (origTitle === '') {
          removeAttr(btn, 'title');
        } else {
          setAttr(btn, 'title', origTitle);
        }
        removeAttr(btn, 'data-ctm-orig-title');
      }
    }
  }

  function disconnectObserver() {
    if (debounceTimer !== null) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (observer) {
      try {
        observer.disconnect();
      } catch {
        // Bỏ qua lỗi ngắt observer
      }
      observer = null;
      observedTarget = null;
    }
  }

  function scheduleRefresh() {
    if (debounceTimer !== null) {
      clearTimeout(debounceTimer);
    }
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      if (lastUpdateInfo && lastUpdateInfo.hasUpdates) {
        refresh();
      }
    }, 120);
  }

  function ensureObserver(doc) {
    if (typeof MutationObserver !== 'function' || !doc) {
      return;
    }
    const qrBar =
      (typeof doc.getElementById === 'function' ? doc.getElementById('qr--bar') : null) ||
      (typeof doc.querySelector === 'function' ? doc.querySelector('#qr--bar') : null);
    const target = qrBar || doc.body;
    if (!target) {
      return;
    }
    if (observer && observedTarget === target) {
      return;
    }
    if (observer) {
      try {
        observer.disconnect();
      } catch {
        // Bỏ qua
      }
      observer = null;
      observedTarget = null;
    }
    try {
      observer = new MutationObserver(() => {
        scheduleRefresh();
      });
      observer.observe(target, { childList: true, subtree: true });
      observedTarget = target;
    } catch {
      observer = null;
      observedTarget = null;
    }
  }

  function refresh() {
    if (!lastUpdateInfo || !lastUpdateInfo.hasUpdates) {
      return;
    }
    const doc = getDoc();
    if (!doc) {
      return;
    }
    ensureStyle(doc);
    applyToButtons(doc, lastUpdateInfo);
    ensureObserver(doc);
  }

  function clear() {
    lastUpdateInfo = null;
    disconnectObserver();
    const doc = getDoc();
    if (!doc) {
      return;
    }
    clearButtons(doc);
    removeStyle(doc);
  }

  function apply(updateInfo) {
    if (!updateInfo || !updateInfo.hasUpdates) {
      clear();
      return;
    }
    lastUpdateInfo = updateInfo;
    const doc = getDoc();
    if (!doc) {
      return;
    }
    ensureStyle(doc);
    applyToButtons(doc, updateInfo);
    ensureObserver(doc);
  }

  function dispose() {
    clear();
  }

  return {
    apply,
    refresh,
    clear,
    dispose,
  };
}

/**
 * Tải và nạp nóng phiên bản mới của Tinh Bàn Astaria, tự rollback nếu quá trình nạp gặp lỗi.
 */
async function performManagerSelfUpdate({
  activeRoot,
  targetVersion,
  storage = globalThis.localStorage,
  loaderCtxKey = LOADER_CTX_KEY,
  globalInstanceKey = GLOBAL_INSTANCE_KEY,
  fetchImpl = globalThis.fetch,
  importModule = null,
} = {}) {
  const cleanTarget = String(targetVersion || '').trim().replace(/^v/i, '');
  if (!SEMVER_STRICT_REGEX.test(cleanTarget)) {
    throw new Error(`Phiên bản mục tiêu không hợp lệ: "${targetVersion}". Yêu cầu định dạng major.minor.patch.`);
  }

  const cleanRoot = String(activeRoot || '').trim().replace(/\/+$/, '');
  if (!cleanRoot) {
    throw new Error('Không xác định được địa chỉ nguồn tài nguyên để cập nhật Tinh Bàn.');
  }

  if (typeof fetchImpl !== 'function') {
    throw new Error('Môi trường hiện tại không hỗ trợ hàm fetch để tải bản cập nhật Tinh Bàn.');
  }

  const url = `${cleanRoot}/manager/${cleanTarget}/index.js?t=${Date.now()}`;
  let response;
  try {
    response = await fetchImpl(url, { cache: 'no-store' });
  } catch (err) {
    if (err instanceof TypeError || String(err?.message || '').includes('init')) {
      response = await fetchImpl(url);
    } else {
      throw new Error(`Không thể tải bản cập nhật Tinh Bàn v${cleanTarget}: ${err?.message || err}`);
    }
  }

  if (!response || !response.ok) {
    const statusText = response ? `${response.status} ${response.statusText || ''}`.trim() : 'không có phản hồi';
    throw new Error(`Không thể tải Tinh Bàn v${cleanTarget} (${statusText}).`);
  }

  const code = typeof response.text === 'function' ? await response.text() : '';
  if (!code || !String(code).trim()) {
    throw new Error(`Tệp cập nhật Tinh Bàn v${cleanTarget} rỗng hoặc không hợp lệ.`);
  }

  let hasPrevPreferred = false;
  let prevPreferred = null;
  try {
    if (storage && typeof storage.getItem === 'function') {
      const existing = storage.getItem(PREFERRED_VERSION_STORAGE_KEY);
      if (existing !== null && existing !== undefined) {
        hasPrevPreferred = true;
        prevPreferred = existing;
      }
    }
  } catch {
    hasPrevPreferred = false;
    prevPreferred = null;
  }

  const hadPrevLoaderCtx = Object.prototype.hasOwnProperty.call(globalThis, loaderCtxKey);
  const prevLoaderCtx = globalThis[loaderCtxKey];
  const prevInstance = globalThis[globalInstanceKey];

  try {
    if (storage && typeof storage.setItem === 'function') {
      storage.setItem(PREFERRED_VERSION_STORAGE_KEY, cleanTarget);
    }

    globalThis[loaderCtxKey] = {
      ...(prevLoaderCtx && typeof prevLoaderCtx === 'object' ? prevLoaderCtx : {}),
      assetRoot: cleanRoot,
      managerRoot: `${cleanRoot}/manager/${cleanTarget}`,
      version: cleanTarget,
    };

    let mod = null;
    if (typeof importModule === 'function') {
      mod = await importModule({
        url,
        code,
        targetVersion: cleanTarget,
        activeRoot: cleanRoot,
      });
    } else {
      if (typeof Blob !== 'function' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
        throw new Error('Môi trường hiện tại không hỗ trợ nạp động module qua Blob URL.');
      }
      const blob = new Blob([code], { type: 'text/javascript' });
      const blobUrl = URL.createObjectURL(blob);
      try {
        mod = await import(blobUrl);
      } finally {
        try {
          if (typeof URL.revokeObjectURL === 'function') {
            URL.revokeObjectURL(blobUrl);
          }
        } catch {
          // Bỏ qua lỗi giải phóng Blob URL
        }
      }
    }

    const nextInstance = globalThis[globalInstanceKey];
    if (nextInstance && nextInstance !== prevInstance && typeof nextInstance.open === 'function') {
      nextInstance.open();
    } else if (typeof mod?.initManager === 'function') {
      const initialized = mod.initManager();
      if (initialized && typeof initialized.open === 'function') {
        initialized.open();
      }
    }

    return { ok: true, version: cleanTarget, url };
  } catch (err) {
    try {
      if (storage) {
        if (hasPrevPreferred && typeof storage.setItem === 'function') {
          storage.setItem(PREFERRED_VERSION_STORAGE_KEY, prevPreferred);
        } else if (!hasPrevPreferred && typeof storage.removeItem === 'function') {
          storage.removeItem(PREFERRED_VERSION_STORAGE_KEY);
        }
      }
    } catch {
      // Bỏ qua lỗi hoàn tác storage
    }

    if (hadPrevLoaderCtx) {
      globalThis[loaderCtxKey] = prevLoaderCtx;
    } else {
      delete globalThis[loaderCtxKey];
    }

    throw new Error(`Không thể tự cập nhật Tinh Bàn lên v${cleanTarget}: ${err?.message || err}`);
  }
}

// --- themes.mjs ---
/**
 * He thong Chu de, SVG bieu trung va CSS Shadow DOM cho Tinh Ban Astaria (Manager v1.1.0).
 * Thiet ke kho luu tru thien van nguyen ban, toi uu cho SillyTavern WebView2.
 */

const UI_THEMES = [
  { id: 'astrolabe', label: 'Tinh Bàn Đêm Sao', shortLabel: 'Đêm Sao' },
  { id: 'vellum', label: 'Thánh Điện Da Cừu', shortLabel: 'Da Cừu' },
  { id: 'eclipse', label: 'Nhật Thực Hắc Kim', shortLabel: 'Nhật Thực' },
];

const DEFAULT_THEME_ID = 'astrolabe';

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lora:ital,wght@0,500;0,600;0,700;1,400&family=Playfair+Display:wght@600;700;800&display=swap';

const TAB_ACCENT_KEYS = {
  system_core: 'core',
  extension: 'ext',
  event: 'evt',
  character: 'char',
  dark_tech: 'tech',
};

/**
 * Tra ve ma nhan sac thai theo tabId.
 */
function getTabAccentKey(tabId) {
  return TAB_ACCENT_KEYS[tabId] || 'ext';
}

/**
 * Bieu trung thuong hieu Astaria (28x28) cho thanh tieu de.
 */
function getBrandMarkSvg() {
  return [
    '<svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '<circle cx="14" cy="14" r="11.5" opacity="0.85"/>',
    '<circle cx="14" cy="14" r="7.5" stroke-dasharray="2.2 2.2" opacity="0.65"/>',
    '<ellipse cx="14" cy="14" rx="11" ry="4.4" transform="rotate(-32 14 14)" opacity="0.72"/>',
    '<path d="M14 2.5v3M14 22.5v3M2.5 14h3M22.5 14h3" opacity="0.9"/>',
    '<path d="M14 8.2l1.65 4.15L19.8 14l-4.15 1.65L14 19.8l-1.65-4.15L8.2 14l4.15-1.65Z" fill="currentColor" stroke="none"/>',
    '<circle cx="14" cy="14" r="1.4" fill="var(--ctm-header-dot, #0a0f1c)" stroke="none"/>',
    '</svg>',
  ].join('');
}

/**
 * Vong tinh ban hinh hoc nen cho the trung bay Tier 2 (320x320).
 */
function getAstrolabeBackdropSvg() {
  const ticks = [];
  for (let deg = 0; deg < 360; deg += 15) {
    const isMajor = deg % 45 === 0;
    const isCard = deg % 90 === 0;
    const rad = (deg * Math.PI) / 180;
    const outer = 148;
    const inner = isCard ? 128 : isMajor ? 134 : 140;
    const x1 = (160 + outer * Math.cos(rad)).toFixed(2);
    const y1 = (160 + outer * Math.sin(rad)).toFixed(2);
    const x2 = (160 + inner * Math.cos(rad)).toFixed(2);
    const y2 = (160 + inner * Math.sin(rad)).toFixed(2);
    const sw = isCard ? '1.3' : isMajor ? '0.95' : '0.6';
    const op = isCard ? '0.95' : isMajor ? '0.7' : '0.42';
    ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${sw}" opacity="${op}"/>`);
  }

  return [
    '<svg viewBox="0 0 320 320" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">',
    '<circle cx="160" cy="160" r="148" stroke-width="0.9" opacity="0.55"/>',
    '<circle cx="160" cy="160" r="136" stroke-width="0.55" opacity="0.32"/>',
    '<circle cx="160" cy="160" r="112" stroke-width="0.8" stroke-dasharray="3 5" opacity="0.48"/>',
    '<circle cx="160" cy="160" r="84" stroke-width="0.7" opacity="0.42"/>',
    '<circle cx="160" cy="160" r="46" stroke-width="0.65" stroke-dasharray="2 3" opacity="0.36"/>',
    '<ellipse cx="160" cy="160" rx="134" ry="52" transform="rotate(-28 160 160)" stroke-width="0.7" opacity="0.38"/>',
    '<ellipse cx="160" cy="160" rx="116" ry="38" transform="rotate(42 160 160)" stroke-width="0.6" opacity="0.28"/>',
    '<polygon points="160,48 257,104 257,216 160,272 63,216 63,104" stroke-width="0.5" opacity="0.24"/>',
    '<line x1="160" y1="12" x2="160" y2="308" stroke-width="0.5" opacity="0.26"/>',
    '<line x1="12" y1="160" x2="308" y2="160" stroke-width="0.5" opacity="0.26"/>',
    '<circle cx="160" cy="48" r="2.6" fill="currentColor" stroke="none" opacity="0.72"/>',
    '<circle cx="257" cy="216" r="2.2" fill="currentColor" stroke="none" opacity="0.55"/>',
    '<circle cx="63" cy="216" r="2.2" fill="currentColor" stroke="none" opacity="0.55"/>',
    ticks.join(''),
    '</svg>',
  ].join('');
}

/**
 * 5 bieu trung thien van / thanh tich toi gian (64x64) cho tung tab.
 */
function getTabEmblemSvg(tabId) {
  switch (tabId) {
    case 'system_core':
      // Vuong mien Tinh Ban / Loi chu quyen
      return [
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
        '<circle cx="32" cy="32" r="24" opacity="0.32"/>',
        '<circle cx="32" cy="32" r="19" stroke-dasharray="2.5 3.5" opacity="0.55"/>',
        '<path d="M18 41l2.8-15 6.8 6.5L32 18l4.4 14.5 6.8-6.5L46 41Z" opacity="0.92"/>',
        '<path d="M18 44.5h28" stroke-width="1.8" opacity="0.82"/>',
        '<circle cx="32" cy="35" r="3" fill="currentColor" stroke="none" opacity="0.85"/>',
        '<circle cx="32" cy="14" r="1.8" fill="currentColor" stroke="none"/>',
        '<path d="M32 6v4M32 54v4M6 32h4M54 32h4" opacity="0.55"/>',
        '</svg>',
      ].join('');
    case 'event':
      // Nhat thuc & Ngoi sao su kien
      return [
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
        '<circle cx="32" cy="32" r="14" opacity="0.85"/>',
        '<path d="M38.5 20.5a13 13 0 1 0 0 23 11 11 0 0 1 0-23Z" fill="currentColor" stroke="none" opacity="0.22"/>',
        '<path d="M32 8l2.4 11.2L45 14l-5.2 10.6L52 27l-11 4.4L48 40l-11.2-2.2L39 49l-7-9.2L25 49l2.2-11.2L16 40l7-8.6L12 27l12.2-2.4L19 14l10.6 5.2Z" opacity="0.42"/>',
        '<path d="M32 10v7M32 47v7M10 32h7M47 32h7" stroke-width="1.7" opacity="0.88"/>',
        '<circle cx="32" cy="32" r="5" stroke-dasharray="1.8 2.2" opacity="0.9"/>',
        '<circle cx="42" cy="22" r="2" fill="currentColor" stroke="none"/>',
        '</svg>',
      ].join('');
    case 'character':
      // Huan chuong trang khuyet / Ho so nhan vat
      return [
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
        '<path d="M32 7l18 10v15c0 12-7.8 20.6-18 25-10.2-4.4-18-13-18-25V17Z" opacity="0.5"/>',
        '<path d="M32 12l13.5 7.5v12.2c0 9-5.8 15.8-13.5 19.6-7.7-3.8-13.5-10.6-13.5-19.6V19.5Z" opacity="0.85"/>',
        '<path d="M35.5 21a10 10 0 1 0 0 18.5 8 8 0 0 1 0-18.5Z" fill="currentColor" stroke="none" opacity="0.28"/>',
        '<path d="M32 23l1.7 4.4 4.3 1.6-4.3 1.6L32 35l-1.7-4.4L26 29l4.3-1.6Z" fill="currentColor" stroke="none" opacity="0.95"/>',
        '<path d="M23 41h18" opacity="0.65"/>',
        '<circle cx="32" cy="45.5" r="1.7" fill="currentColor" stroke="none"/>',
        '</svg>',
      ].join('');
    case 'dark_tech':
      // Ma tran luc giac co hoc / Cong nghe den
      return [
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
        '<polygon points="32,8 52.8,20 52.8,44 32,56 11.2,44 11.2,20" opacity="0.72"/>',
        '<polygon points="32,16 45.8,24 45.8,40 32,48 18.2,40 18.2,24" stroke-dasharray="3 2.5" opacity="0.6"/>',
        '<polygon points="32,20 42.4,38 21.6,38" opacity="0.88"/>',
        '<polygon points="32,44 42.4,26 21.6,26" opacity="0.52"/>',
        '<circle cx="32" cy="32" r="4.2" opacity="0.95"/>',
        '<circle cx="32" cy="32" r="1.6" fill="currentColor" stroke="none"/>',
        '<circle cx="32" cy="8" r="1.8" fill="currentColor" stroke="none"/>',
        '<circle cx="52.8" cy="44" r="1.8" fill="currentColor" stroke="none"/>',
        '<circle cx="11.2" cy="44" r="1.8" fill="currentColor" stroke="none"/>',
        '</svg>',
      ].join('');
    case 'extension':
    default:
      // La ban thien kinh / Mo rong
      return [
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
        '<circle cx="32" cy="32" r="22" opacity="0.45"/>',
        '<ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(-30 32 32)" opacity="0.48"/>',
        '<path d="M32 9l4.2 18.8L55 32l-18.8 4.2L32 55l-4.2-18.8L9 32l18.8-4.2Z" opacity="0.92"/>',
        '<path d="M32 19l2.4 10.6L45 32l-10.6 2.4L32 45l-2.4-10.6L19 32l10.6-2.4Z" fill="currentColor" stroke="none" opacity="0.22"/>',
        '<circle cx="32" cy="32" r="2.6" fill="currentColor" stroke="none"/>',
        '<path d="M16 16l4 4M48 16l-4 4M16 48l4-4M48 48l-4-4" opacity="0.58"/>',
        '</svg>',
      ].join('');
  }
}

/**
 * Khung hoa van goc SVG mong (280x392) cho the Astaria.
 */
function getCardFiligreeSvg(tabId) {
  const accent = getTabAccentKey(tabId);
  const topOrnament =
    accent === 'core'
      ? '<polygon points="140,8 148,16 140,24 132,16" opacity="0.9"/><circle cx="140" cy="16" r="2" fill="currentColor" stroke="none"/>'
      : accent === 'evt'
        ? '<path d="M140 8l3 6.2 6.5 1.8-6.5 1.8-3 6.2-3-6.2-6.5-1.8 6.5-1.8Z" opacity="0.85"/>'
        : accent === 'char'
          ? '<path d="M140 9c4 4 4 10 0 14-4-4-4-10 0-14Z" opacity="0.85"/><circle cx="126" cy="16" r="1.4" fill="currentColor" stroke="none"/><circle cx="154" cy="16" r="1.4" fill="currentColor" stroke="none"/>'
          : accent === 'tech'
            ? '<polygon points="140,9 147,13 147,20 140,24 133,20 133,13" opacity="0.82"/><circle cx="140" cy="16.5" r="1.6" fill="currentColor" stroke="none"/>'
            : '<path d="M140 9l2.6 7 2.4 0-2.4 2 0 5-2.6-3.4-2.6 3.4 0-5-2.4-2 2.4 0Z" opacity="0.72"/><polygon points="140,9 145,16 140,23 135,16" opacity="0.85"/>';

  return [
    '<svg viewBox="0 0 280 392" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    // Vien doi tinh xao
    '<rect x="9" y="9" width="262" height="374" rx="11" opacity="0.52"/>',
    '<rect x="15" y="15" width="250" height="362" rx="8" opacity="0.22"/>',
    // 4 goc hoa tiet thien van
    '<path d="M15 44V24a9 9 0 0 1 9-9h20" stroke-width="1.8" opacity="0.92"/>',
    '<path d="M236 15h20a9 9 0 0 1 9 9v20" stroke-width="1.8" opacity="0.92"/>',
    '<path d="M15 348v20a9 9 0 0 0 9 9h20" stroke-width="1.8" opacity="0.92"/>',
    '<path d="M236 377h20a9 9 0 0 0 9-9v-20" stroke-width="1.8" opacity="0.92"/>',
    // Diem kim cuong tai 4 goc
    '<polygon points="22,22 26,26 22,30 18,26" fill="currentColor" stroke="none" opacity="0.75"/>',
    '<polygon points="258,22 262,26 258,30 254,26" fill="currentColor" stroke="none" opacity="0.75"/>',
    '<polygon points="22,362 26,366 22,370 18,366" fill="currentColor" stroke="none" opacity="0.75"/>',
    '<polygon points="258,362 262,366 258,370 254,366" fill="currentColor" stroke="none" opacity="0.75"/>',
    // Vach do kinh tuyen hai ben suon
    '<line x1="9" y1="196" x2="20" y2="196" opacity="0.62"/>',
    '<line x1="260" y1="196" x2="271" y2="196" opacity="0.62"/>',
    '<line x1="9" y1="118" x2="15" y2="118" opacity="0.4"/>',
    '<line x1="265" y1="118" x2="271" y2="118" opacity="0.4"/>',
    '<line x1="9" y1="274" x2="15" y2="274" opacity="0.4"/>',
    '<line x1="265" y1="274" x2="271" y2="274" opacity="0.4"/>',
    // Duong dinh & day
    '<line x1="60" y1="15" x2="118" y2="15" opacity="0.48"/>',
    '<line x1="162" y1="15" x2="220" y2="15" opacity="0.48"/>',
    '<line x1="68" y1="377" x2="124" y2="377" opacity="0.38"/>',
    '<line x1="156" y1="377" x2="212" y2="377" opacity="0.38"/>',
    '<polygon points="140,373 144,377 140,381 136,377" opacity="0.6"/>',
    topOrnament,
    '</svg>',
  ].join('');
}

const UI_STYLES = `
:host {
  all: initial;
  font-family: "Be Vietnam Pro", "Segoe UI", system-ui, -apple-system, sans-serif;
  --ctm-font-display: "Playfair Display", "Lora", Georgia, serif;
  --ctm-font-serif: "Lora", Georgia, serif;
  --ctm-font-ui: "Be Vietnam Pro", "Segoe UI", system-ui, -apple-system, sans-serif;
  --ctm-font-mono: "JetBrains Mono", ui-monospace, Consolas, monospace;
  color: var(--ctm-text);
}

:host,
:host([data-theme="astrolabe"]),
.ctm-backdrop[data-theme="astrolabe"] {
  --ctm-bg-outer: rgba(5, 8, 16, 0.8);
  --ctm-bg: #0a0f1c;
  --ctm-bg-grad: linear-gradient(165deg, #0d1426 0%, #0a0f1c 48%, #121a2e 100%);
  --ctm-header-bg: linear-gradient(90deg, rgba(217, 181, 104, 0.13) 0%, rgba(18, 26, 46, 0.92) 55%, rgba(217, 181, 104, 0.05) 100%);
  --ctm-header-dot: #0a0f1c;
  --ctm-surface: #101729;
  --ctm-surface-2: #161f35;
  --ctm-surface-elev: #1b2640;
  --ctm-surface-inset: rgba(7, 11, 21, 0.72);
  --ctm-tabs-bg: #0c1222;
  --ctm-log-bg: #080c17;
  --ctm-border: rgba(217, 181, 104, 0.22);
  --ctm-border-subtle: rgba(169, 180, 200, 0.14);
  --ctm-border-strong: rgba(244, 217, 150, 0.52);
  --ctm-accent: #d9b568;
  --ctm-accent-bright: #f4d996;
  --ctm-accent-soft: rgba(217, 181, 104, 0.15);
  --ctm-accent-ink: #12100a;
  --ctm-gold: #d9b568;
  --ctm-gold-bright: #f4d996;
  --ctm-text: #f2ecdf;
  --ctm-text-body: #dfd8c8;
  --ctm-muted: #a9b4c8;
  --ctm-placeholder: #78849d;
  --ctm-success: #34d399;
  --ctm-success-bg: rgba(52, 211, 153, 0.14);
  --ctm-success-border: rgba(52, 211, 153, 0.4);
  --ctm-success-text: #a7f3d0;
  --ctm-warn: #f5b84b;
  --ctm-warn-bg: rgba(245, 184, 75, 0.14);
  --ctm-warn-border: rgba(245, 184, 75, 0.44);
  --ctm-warn-text: #fde68a;
  --ctm-danger: #f27c84;
  --ctm-danger-bg: rgba(242, 124, 132, 0.14);
  --ctm-danger-border: rgba(242, 124, 132, 0.44);
  --ctm-danger-text: #fecdd3;
  --ctm-discord-bg: rgba(88, 101, 242, 0.16);
  --ctm-discord-border: rgba(217, 181, 104, 0.42);
  --ctm-discord-hover-bg: rgba(88, 101, 242, 0.34);
  --ctm-discord-hover-text: #fff8ea;
  --ctm-shadow-modal: 0 28px 72px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(217, 181, 104, 0.1);
  --ctm-shadow-card: 0 6px 18px rgba(3, 6, 14, 0.48);
  --ctm-shadow-card-hover: 0 16px 32px rgba(2, 5, 12, 0.66), 0 0 0 1px rgba(244, 217, 150, 0.32);
  --ctm-fallback-bg: radial-gradient(circle at 50% 38%, rgba(217, 181, 104, 0.14) 0%, transparent 62%), linear-gradient(165deg, #162038 0%, #0d1426 60%, #080d18 100%);
  --ctm-fallback-text: #f2ecdf;
  --ctm-fallback-muted: #a9b4c8;
  --ctm-foil-a: rgba(244, 217, 150, 0.24);
  --ctm-foil-b: rgba(118, 184, 242, 0.16);
  --ctm-glare-color: rgba(255, 244, 214, 0.22);
  --ctm-btn-primary-bg: linear-gradient(135deg, #e0bd70 0%, #a97c31 100%);
  --ctm-btn-primary-hover: linear-gradient(135deg, #edd08c 0%, #bd8d3b 100%);
  --ctm-scrollbar-thumb: rgba(217, 181, 104, 0.32);
  --ctm-scrollbar-track: rgba(255, 255, 255, 0.03);
  --ctm-tab-core: #f0c46c;
  --ctm-tab-ext: #76b8f2;
  --ctm-tab-evt: #f08e64;
  --ctm-tab-char: #e39cb9;
  --ctm-tab-tech: #54d6be;
}

:host([data-theme="vellum"]),
.ctm-backdrop[data-theme="vellum"] {
  --ctm-bg-outer: rgba(36, 28, 21, 0.62);
  --ctm-bg: #f6f0e4;
  --ctm-bg-grad: linear-gradient(168deg, #faf5eb 0%, #f3ebdc 52%, #ebe1ce 100%);
  --ctm-header-bg: linear-gradient(90deg, rgba(154, 111, 37, 0.13) 0%, rgba(252, 248, 240, 0.96) 58%, rgba(154, 111, 37, 0.07) 100%);
  --ctm-header-dot: #fcf8f0;
  --ctm-surface: #fcf8f0;
  --ctm-surface-2: #f3ebdc;
  --ctm-surface-elev: #fffdf8;
  --ctm-surface-inset: #efe5d2;
  --ctm-tabs-bg: #ede3cf;
  --ctm-log-bg: #efe6d4;
  --ctm-border: rgba(112, 82, 34, 0.24);
  --ctm-border-subtle: rgba(93, 76, 59, 0.16);
  --ctm-border-strong: rgba(138, 97, 28, 0.56);
  --ctm-accent: #8a611c;
  --ctm-accent-bright: #6f4b10;
  --ctm-accent-soft: rgba(154, 111, 37, 0.13);
  --ctm-accent-ink: #fcf8f0;
  --ctm-gold: #8a611c;
  --ctm-gold-bright: #6f4b10;
  --ctm-text: #241c15;
  --ctm-text-body: #34291f;
  --ctm-muted: #5d4c3b;
  --ctm-placeholder: #786552;
  --ctm-success: #1f6f54;
  --ctm-success-bg: rgba(31, 111, 84, 0.11);
  --ctm-success-border: rgba(31, 111, 84, 0.42);
  --ctm-success-text: #15513d;
  --ctm-warn: #8d5c0d;
  --ctm-warn-bg: rgba(180, 122, 24, 0.13);
  --ctm-warn-border: rgba(154, 102, 16, 0.45);
  --ctm-warn-text: #6b4305;
  --ctm-danger: #982b34;
  --ctm-danger-bg: rgba(152, 43, 52, 0.1);
  --ctm-danger-border: rgba(152, 43, 52, 0.42);
  --ctm-danger-text: #7a1f27;
  --ctm-discord-bg: rgba(65, 78, 198, 0.1);
  --ctm-discord-border: rgba(138, 97, 28, 0.42);
  --ctm-discord-hover-bg: rgba(65, 78, 198, 0.18);
  --ctm-discord-hover-text: #241c15;
  --ctm-shadow-modal: 0 24px 60px rgba(24, 18, 12, 0.42), 0 0 0 1px rgba(138, 97, 28, 0.16);
  --ctm-shadow-card: 0 4px 14px rgba(52, 39, 24, 0.12), 0 1px 2px rgba(52, 39, 24, 0.08);
  --ctm-shadow-card-hover: 0 14px 28px rgba(52, 39, 24, 0.2), 0 0 0 1px rgba(138, 97, 28, 0.36);
  --ctm-fallback-bg: radial-gradient(circle at 50% 38%, rgba(154, 111, 37, 0.12) 0%, transparent 64%), linear-gradient(168deg, #fffcf6 0%, #f5ecdc 62%, #eae0cb 100%);
  --ctm-fallback-text: #241c15;
  --ctm-fallback-muted: #5d4c3b;
  --ctm-foil-a: rgba(154, 111, 37, 0.18);
  --ctm-foil-b: rgba(152, 43, 52, 0.08);
  --ctm-glare-color: rgba(255, 252, 242, 0.34);
  --ctm-btn-primary-bg: linear-gradient(135deg, #8c6320 0%, #684712 100%);
  --ctm-btn-primary-hover: linear-gradient(135deg, #9d7126 0%, #7a5416 100%);
  --ctm-scrollbar-thumb: rgba(112, 82, 34, 0.32);
  --ctm-scrollbar-track: rgba(52, 39, 24, 0.06);
  --ctm-tab-core: #8e6115;
  --ctm-tab-ext: #1d5d8c;
  --ctm-tab-evt: #9a3f22;
  --ctm-tab-char: #8c3b62;
  --ctm-tab-tech: #1a695b;
}

:host([data-theme="eclipse"]),
.ctm-backdrop[data-theme="eclipse"] {
  --ctm-bg-outer: rgba(6, 3, 5, 0.84);
  --ctm-bg: #0d0a0c;
  --ctm-bg-grad: linear-gradient(165deg, #160e13 0%, #0d0a0c 48%, #191216 100%);
  --ctm-header-bg: linear-gradient(90deg, rgba(107, 24, 40, 0.36) 0%, rgba(21, 14, 18, 0.94) 56%, rgba(229, 180, 91, 0.08) 100%);
  --ctm-header-dot: #0d0a0c;
  --ctm-surface: #151013;
  --ctm-surface-2: #1f151a;
  --ctm-surface-elev: #271a21;
  --ctm-surface-inset: rgba(9, 6, 8, 0.78);
  --ctm-tabs-bg: #110c0f;
  --ctm-log-bg: #090608;
  --ctm-border: rgba(229, 180, 91, 0.22);
  --ctm-border-subtle: rgba(194, 177, 168, 0.14);
  --ctm-border-strong: rgba(229, 180, 91, 0.54);
  --ctm-accent: #e5b45b;
  --ctm-accent-bright: #f7d690;
  --ctm-accent-soft: rgba(107, 24, 40, 0.38);
  --ctm-accent-ink: #140c0a;
  --ctm-gold: #e5b45b;
  --ctm-gold-bright: #f7d690;
  --ctm-text: #f7efe2;
  --ctm-text-body: #e6d8ca;
  --ctm-muted: #c2b1a8;
  --ctm-placeholder: #8a7870;
  --ctm-success: #47c78f;
  --ctm-success-bg: rgba(71, 199, 143, 0.14);
  --ctm-success-border: rgba(71, 199, 143, 0.42);
  --ctm-success-text: #a7f3d0;
  --ctm-warn: #f0b354;
  --ctm-warn-bg: rgba(240, 179, 84, 0.14);
  --ctm-warn-border: rgba(240, 179, 84, 0.44);
  --ctm-warn-text: #fde68a;
  --ctm-danger: #f27d8b;
  --ctm-danger-bg: rgba(107, 24, 40, 0.36);
  --ctm-danger-border: rgba(242, 125, 139, 0.5);
  --ctm-danger-text: #ffd4da;
  --ctm-discord-bg: rgba(107, 24, 40, 0.3);
  --ctm-discord-border: rgba(229, 180, 91, 0.44);
  --ctm-discord-hover-bg: rgba(138, 32, 52, 0.5);
  --ctm-discord-hover-text: #fff6e8;
  --ctm-shadow-modal: 0 30px 76px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(107, 24, 40, 0.4);
  --ctm-shadow-card: 0 6px 18px rgba(4, 2, 3, 0.58);
  --ctm-shadow-card-hover: 0 16px 34px rgba(4, 2, 3, 0.74), 0 0 0 1px rgba(229, 180, 91, 0.38);
  --ctm-fallback-bg: radial-gradient(circle at 50% 34%, rgba(107, 24, 40, 0.38) 0%, transparent 64%), linear-gradient(168deg, #21151b 0%, #120c10 60%, #0a0608 100%);
  --ctm-fallback-text: #f7efe2;
  --ctm-fallback-muted: #c2b1a8;
  --ctm-foil-a: rgba(229, 180, 91, 0.24);
  --ctm-foil-b: rgba(156, 36, 62, 0.24);
  --ctm-glare-color: rgba(255, 224, 178, 0.22);
  --ctm-btn-primary-bg: linear-gradient(135deg, #e5b45b 0%, #a57229 100%);
  --ctm-btn-primary-hover: linear-gradient(135deg, #f3cb7b 0%, #b98232 100%);
  --ctm-scrollbar-thumb: rgba(229, 180, 91, 0.32);
  --ctm-scrollbar-track: rgba(255, 255, 255, 0.03);
  --ctm-tab-core: #f0c064;
  --ctm-tab-ext: #8fb8e6;
  --ctm-tab-evt: #ee796d;
  --ctm-tab-char: #e497aa;
  --ctm-tab-tech: #47c78f;
}

/* Anh xa bien mau theo tab cho the */
[data-tab-accent="core"] { --ctm-card-accent: var(--ctm-tab-core); }
[data-tab-accent="ext"] { --ctm-card-accent: var(--ctm-tab-ext); }
[data-tab-accent="evt"] { --ctm-card-accent: var(--ctm-tab-evt); }
[data-tab-accent="char"] { --ctm-card-accent: var(--ctm-tab-char); }
[data-tab-accent="tech"] { --ctm-card-accent: var(--ctm-tab-tech); }

*, *::before, *::after {
  box-sizing: border-box;
}

button,
input,
select {
  font-family: var(--ctm-font-ui);
}

button:focus-visible,
a:focus-visible,
select:focus-visible,
input:focus-visible,
summary:focus-visible,
[role="button"]:focus-visible,
[role="tab"]:focus-visible {
  outline: 2px solid var(--ctm-accent-bright);
  outline-offset: 2px;
}

.ctm-backdrop {
  position: fixed;
  inset: 0;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 100vh;
  min-height: 100dvh;
  z-index: 2147483640;
  background: var(--ctm-bg-outer);
  backdrop-filter: blur(4px);
  display: none;
  align-items: center;
  align-items: safe center;
  justify-content: center;
  padding: 16px;
  font-family: var(--ctm-font-ui);
  color: var(--ctm-text);
}

.ctm-backdrop.is-open {
  display: flex;
}

.ctm-modal {
  position: relative;
  width: min(1180px, 96vw);
  max-height: min(92vh, 920px);
  max-height: min(92dvh, 920px);
  background: var(--ctm-bg-grad);
  border: 1px solid var(--ctm-border-strong);
  border-radius: 16px;
  box-shadow: var(--ctm-shadow-modal);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--ctm-text);
}

.ctm-backdrop.is-fullscreen {
  padding: 0;
}

.ctm-modal.is-fullscreen {
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: 100vh;
  max-height: 100dvh;
  border-radius: 0;
  border: 0;
  box-shadow: none;
}

.ctm-modal.is-fullscreen .ctm-detail-layout {
  grid-template-columns: minmax(300px, 380px) minmax(0, 1fr);
  gap: 34px;
  max-width: 1480px;
  width: 100%;
  margin: 0 auto;
}

.ctm-modal.is-fullscreen .ctm-showcase-card,
.ctm-modal.is-fullscreen .ctm-detail-nav {
  max-width: 380px;
}

.ctm-modal.is-fullscreen .ctm-detail-stage,
.ctm-modal.is-fullscreen .ctm-gallery-grid {
  padding-inline: 4px;
}

.ctm-modal:not(.is-fullscreen):has(.ctm-body.is-slide-mode) {
  height: min(92vh, 920px);
  height: min(92dvh, 920px);
}

/* ===== Header ===== */
.ctm-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 20px;
  background: var(--ctm-header-bg);
  border-bottom: 1px solid var(--ctm-border);
  flex-shrink: 0;
}

.ctm-title-wrap {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
  flex-wrap: wrap;
}

.ctm-brand-mark {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  color: var(--ctm-accent-bright);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ctm-brand-mark svg {
  width: 28px;
  height: 28px;
  display: block;
}

.ctm-title-stack {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.ctm-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ctm-title {
  margin: 0;
  font-family: var(--ctm-font-display);
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.2;
  color: var(--ctm-accent-bright);
}

.ctm-subtitle {
  margin: 0;
  font-size: 11px;
  line-height: 1.38;
  letter-spacing: 0.02em;
  color: var(--ctm-muted);
  white-space: normal;
  overflow-wrap: anywhere;
}

.ctm-version-badge {
  font-family: var(--ctm-font-mono);
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ctm-accent-soft);
  border: 1px solid var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

.ctm-overview-chip {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--ctm-success-bg);
  border: 1px solid var(--ctm-success-border);
  color: var(--ctm-success-text);
  white-space: nowrap;
}

.ctm-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.ctm-theme-switcher {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  background: var(--ctm-surface-inset);
  border: 1px solid var(--ctm-border);
}

.ctm-theme-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ctm-muted);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.ctm-theme-btn:hover {
  color: var(--ctm-text);
}

.ctm-theme-btn.is-active {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

.ctm-settings-btn,
.ctm-expand-btn {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-surface);
  color: var(--ctm-text);
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.ctm-settings-btn svg,
.ctm-expand-btn svg {
  width: 16px;
  height: 16px;
  display: block;
}

.ctm-settings-btn:hover,
.ctm-expand-btn:hover {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

.ctm-settings-btn.is-active,
.ctm-settings-btn[aria-expanded="true"],
.ctm-expand-btn.is-active,
.ctm-expand-btn[aria-pressed="true"] {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

.ctm-close-btn {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-surface);
  color: var(--ctm-text);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.ctm-close-btn:hover {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

/* ===== Collapsible Settings Panel ===== */
.ctm-settings-panel {
  position: absolute;
  top: 66px;
  right: 18px;
  width: min(360px, calc(100% - 24px));
  z-index: 40;
  display: none;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px 16px;
  background: var(--ctm-surface-elev);
  border: 1px solid var(--ctm-border-strong);
  border-radius: 12px;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(217, 181, 104, 0.12);
  font-size: 12px;
}

.ctm-settings-panel.is-open {
  display: flex;
}

.ctm-settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--ctm-border);
}

.ctm-settings-title {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--ctm-accent-bright);
  letter-spacing: 0.01em;
}

.ctm-settings-close {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-surface);
  color: var(--ctm-text);
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.ctm-settings-close:hover {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

.ctm-settings-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ctm-env-label {
  color: var(--ctm-muted);
  white-space: nowrap;
  font-weight: 600;
  font-size: 11.5px;
}

.ctm-env-root {
  color: var(--ctm-accent);
  font-family: var(--ctm-font-mono);
  font-size: 11px;
  line-height: 1.45;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--ctm-surface-inset);
  border: 1px solid var(--ctm-border-subtle);
}

.ctm-wb-wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
  width: 100%;
}

.ctm-select {
  width: 100%;
  max-width: 100%;
  background: var(--ctm-bg);
  color: var(--ctm-text);
  border: 1px solid var(--ctm-border);
  border-radius: 8px;
  padding: 6px 10px;
  height: 34px;
  line-height: 1.2;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  outline: none;
  transition: border-color 0.15s ease;
}

.ctm-settings-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 2px;
}

.ctm-settings-actions .ctm-btn {
  flex: 1 1 0;
  min-width: 0;
  height: 34px;
  padding: 6px 10px;
  font-size: 12px;
}

.ctm-settings-update-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--ctm-surface-inset);
  border: 1px solid var(--ctm-border-subtle);
}

.ctm-settings-update-status {
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ctm-text-body);
}

.ctm-settings-update-status.has-update {
  color: var(--ctm-warn-text);
}

.ctm-settings-update-time {
  font-family: var(--ctm-font-mono);
  font-size: 10.5px;
  color: var(--ctm-muted);
}

/* ===== Header Update Button ===== */
.ctm-update-btn {
  position: relative;
  min-width: 34px;
  height: 34px;
  padding: 0 9px;
  border-radius: 9px;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-surface);
  color: var(--ctm-text);
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex-shrink: 0;
  white-space: nowrap;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.ctm-update-btn svg {
  width: 15px;
  height: 15px;
  display: block;
  flex-shrink: 0;
}

.ctm-update-btn:hover:not(:disabled) {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

.ctm-update-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.ctm-update-btn.has-update {
  background: var(--ctm-warn-bg);
  border-color: var(--ctm-warn-border);
  color: var(--ctm-warn-text);
  box-shadow: 0 0 0 1px var(--ctm-warn-border);
}

.ctm-update-btn.has-update:hover:not(:disabled) {
  filter: brightness(1.06);
  border-color: var(--ctm-warn);
}

.ctm-update-btn-count {
  font-family: var(--ctm-font-mono);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--ctm-warn);
  color: #1a1204;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

:host([data-theme="vellum"]) .ctm-update-btn-count,
.ctm-backdrop[data-theme="vellum"] .ctm-update-btn-count {
  background: #b07414;
  color: #fffdf8;
}

@keyframes ctmUpdateSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.ctm-update-btn.is-checking svg {
  animation: ctmUpdateSpin 0.9s linear infinite;
}

.ctm-select:focus {
  border-color: var(--ctm-accent);
}

/* ===== Tabs Bar ===== */
.ctm-tabs-bar {
  display: flex;
  align-items: stretch;
  gap: 6px;
  padding: 8px 20px 0;
  background: var(--ctm-tabs-bg);
  border-bottom: 1px solid var(--ctm-border);
  flex-shrink: 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
  scrollbar-color: var(--ctm-scrollbar-thumb) var(--ctm-scrollbar-track);
}

.ctm-tab-btn {
  appearance: none;
  border: 1px solid transparent;
  border-bottom: none;
  border-radius: 10px 10px 0 0;
  background: transparent;
  color: var(--ctm-muted);
  padding: 8px 14px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
  flex-shrink: 0;
  position: relative;
  transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.ctm-tab-btn:hover {
  color: var(--ctm-text);
  background: var(--ctm-accent-soft);
}

.ctm-tab-btn.is-active {
  color: var(--ctm-accent-bright);
  background: var(--ctm-surface-2);
  border-color: var(--ctm-border-strong);
  box-shadow: inset 0 2px 0 var(--ctm-accent);
}

.ctm-tab-badge {
  font-family: var(--ctm-font-mono);
  font-size: 10px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--ctm-surface-inset);
  border: 1px solid var(--ctm-border-subtle);
  color: var(--ctm-muted);
}

.ctm-tab-btn.has-enabled .ctm-tab-badge {
  background: var(--ctm-success-bg);
  border-color: var(--ctm-success-border);
  color: var(--ctm-success-text);
}

.ctm-tab-btn.is-active .ctm-tab-badge {
  border-color: var(--ctm-border-strong);
}

.ctm-tab-btn.has-update {
  color: var(--ctm-warn-text);
}

.ctm-tab-update-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ctm-warn);
  box-shadow: 0 0 0 2px var(--ctm-warn-bg);
  flex-shrink: 0;
  display: inline-block;
}

:host([data-theme="vellum"]) .ctm-tab-update-dot,
.ctm-backdrop[data-theme="vellum"] .ctm-tab-update-dot {
  background: #b07414;
  box-shadow: 0 0 0 2px rgba(176, 116, 20, 0.22);
}

/* ===== Toolbar ===== */
.ctm-toolbar {
  padding: 10px 20px;
  background: var(--ctm-surface-2);
  border-bottom: 1px solid var(--ctm-border);
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex-shrink: 0;
}

.ctm-toolbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.ctm-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1 1 260px;
  min-width: 200px;
}

.ctm-search-input {
  width: 100%;
  background: var(--ctm-bg);
  color: var(--ctm-text);
  border: 1px solid var(--ctm-border);
  border-radius: 9px;
  padding: 7px 32px 7px 12px;
  font-size: 12.5px;
  outline: none;
  transition: border-color 0.15s ease;
}

.ctm-search-input::placeholder {
  color: var(--ctm-placeholder);
}

.ctm-search-input:focus {
  border-color: var(--ctm-accent);
}

.ctm-search-clear {
  position: absolute;
  right: 7px;
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 50%;
  background: var(--ctm-accent-soft);
  color: var(--ctm-text);
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  display: none;
  align-items: center;
  justify-content: center;
}

.ctm-search-clear:hover {
  background: var(--ctm-border-strong);
  color: var(--ctm-accent-ink);
}

.ctm-toolbar-controls {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.ctm-filter-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.ctm-size-switcher,
.ctm-view-switcher {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 999px;
  background: var(--ctm-surface-inset);
  border: 1px solid var(--ctm-border);
}

.ctm-size-btn,
.ctm-view-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ctm-muted);
  font-size: 11px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.ctm-size-btn:hover,
.ctm-view-btn:hover:not(:disabled) {
  color: var(--ctm-text);
}

.ctm-size-btn.is-active,
.ctm-view-btn.is-active {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

.ctm-view-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.ctm-filter-btn {
  appearance: none;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-bg);
  color: var(--ctm-muted);
  border-radius: 999px;
  padding: 5px 13px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.ctm-filter-btn:hover {
  color: var(--ctm-text);
  border-color: var(--ctm-border-strong);
}

.ctm-filter-btn.is-active {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-accent);
  color: var(--ctm-accent-bright);
}

.ctm-tab-desc {
  margin: 0;
  font-size: 11.5px;
  color: var(--ctm-muted);
  line-height: 1.45;
}

/* ===== Buttons ===== */
.ctm-btn {
  appearance: none;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-surface-elev);
  color: var(--ctm-text);
  border-radius: 9px;
  padding: 7px 13px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease, color 0.15s ease;
  white-space: nowrap;
}

.ctm-btn:hover:not(:disabled) {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
}

.ctm-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ctm-btn-primary {
  background: var(--ctm-btn-primary-bg);
  border-color: var(--ctm-accent);
  color: var(--ctm-accent-ink);
}

.ctm-btn-primary:hover:not(:disabled) {
  background: var(--ctm-btn-primary-hover);
  border-color: var(--ctm-accent-bright);
}

.ctm-btn-danger {
  background: var(--ctm-danger-bg);
  border-color: var(--ctm-danger-border);
  color: var(--ctm-danger-text);
}

.ctm-btn-danger:hover:not(:disabled) {
  filter: brightness(1.08);
  border-color: var(--ctm-danger);
}

.ctm-btn-locked {
  background: var(--ctm-warn-bg);
  border-color: var(--ctm-warn-border);
  color: var(--ctm-warn-text);
}

.ctm-btn-update {
  background: linear-gradient(135deg, #d99b26 0%, #b27514 100%);
  border-color: #f6d57a;
  color: #fffaf0;
}

.ctm-btn-update:hover:not(:disabled) {
  background: linear-gradient(135deg, #e7aa34 0%, #c4831a 100%);
  border-color: #ffe39a;
  color: #fffaf0;
}

:host([data-theme="vellum"]) .ctm-btn-update,
.ctm-backdrop[data-theme="vellum"] .ctm-btn-update {
  background: linear-gradient(135deg, #b57717 0%, #8e5a0b 100%);
  border-color: #704606;
  color: #fffaf0;
}

:host([data-theme="vellum"]) .ctm-btn-update:hover:not(:disabled),
.ctm-backdrop[data-theme="vellum"] .ctm-btn-update:hover:not(:disabled) {
  background: linear-gradient(135deg, #c6851e 0%, #9f6710 100%);
  border-color: #5d3904;
}

.ctm-btn-ghost {
  background: transparent;
  border-color: var(--ctm-border-subtle);
  color: var(--ctm-text-body);
}

.ctm-btn-ghost:hover:not(:disabled) {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
}

.ctm-btn-sm {
  padding: 5px 10px;
  font-size: 11.5px;
}

/* ===== Main Scroll Body ===== */
.ctm-body {
  padding: 16px 20px 20px;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  scrollbar-width: thin;
  scrollbar-color: var(--ctm-scrollbar-thumb) var(--ctm-scrollbar-track);
}

.ctm-banner {
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 12.5px;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-surface);
  color: var(--ctm-muted);
  line-height: 1.45;
}

.ctm-banner-error {
  border-color: var(--ctm-danger-border);
  background: var(--ctm-danger-bg);
  color: var(--ctm-danger-text);
}

/* ===== Update Notification Banner ===== */
.ctm-update-banner {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px 14px;
  border-radius: 11px;
  border: 1px solid var(--ctm-warn-border);
  background: var(--ctm-warn-bg);
  color: var(--ctm-text);
  font-size: 12.5px;
  line-height: 1.45;
  flex-shrink: 0;
}

.ctm-update-banner-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.ctm-update-banner-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 220px;
}

.ctm-update-banner-text {
  font-weight: 700;
  color: var(--ctm-warn-text);
}

.ctm-update-banner-notes {
  font-size: 11.5px;
  color: var(--ctm-text-body);
  line-height: 1.4;
}

.ctm-update-chips {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.ctm-update-chip {
  appearance: none;
  border: 1px solid var(--ctm-warn-border);
  background: var(--ctm-surface);
  color: var(--ctm-warn-text);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.ctm-update-chip:hover {
  background: var(--ctm-surface-elev);
  border-color: var(--ctm-warn);
}

.ctm-empty-state {
  padding: 32px 22px;
  border-radius: 12px;
  border: 1px dashed var(--ctm-border-strong);
  background: var(--ctm-surface);
  color: var(--ctm-muted);
  text-align: center;
  font-size: 13px;
  line-height: 1.6;
}

.ctm-body.is-slide-mode {
  overflow: hidden;
  padding-top: 10px;
  padding-bottom: 10px;
}

/* ===== Tier 1: Gallery Grid & Exclusive Groups ===== */
.ctm-pack-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ctm-pack-list.is-slide-mode {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* ===== Tier 1B: Infinite Virtualized Slide Showcase ===== */
.ctm-slide-wrap {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ctm-slide-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 300px;
  overflow: hidden;
  container-type: size;
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
  border-radius: 14px;
  border: 1px solid var(--ctm-border-subtle);
  background: radial-gradient(circle at 50% 48%, var(--ctm-accent-soft) 0%, transparent 64%);
}

.ctm-slide-stage,
.ctm-slide-stage img {
  -webkit-user-drag: none;
  user-select: none;
}

.ctm-slide-stage.is-dragging {
  cursor: grabbing;
}

.ctm-slide-stage.is-dragging,
.ctm-slide-stage.is-dragging * {
  cursor: grabbing !important;
}

.ctm-slide-track {
  position: relative;
  width: 100%;
  height: 100%;
}

.ctm-slide-slot {
  position: absolute;
  left: 50%;
  top: 50%;
  height: min(88%, 580px);
  height: clamp(270px, 88cqh, 660px);
  aspect-ratio: 5 / 7;
  max-width: min(74%, 470px);
  max-width: min(74cqw, 470px);
  will-change: transform, opacity;
}

.ctm-slide-slot .ctm-pack-card.ctm-gallery-card {
  width: 100%;
  height: 100%;
  cursor: inherit;
}

.ctm-slide-slot .ctm-pack-card.ctm-gallery-card:hover,
.ctm-slide-slot .ctm-pack-card.ctm-gallery-card:active {
  transform: none;
}

.ctm-slide-slot.is-active .ctm-pack-card.ctm-gallery-card,
.ctm-slide-slot[data-slot-offset="0"] .ctm-pack-card.ctm-gallery-card {
  cursor: pointer;
  border-color: var(--ctm-accent-bright);
  box-shadow: 0 22px 48px rgba(2, 5, 14, 0.62), 0 0 0 1px var(--ctm-border-strong);
}

:host([data-theme="vellum"]) .ctm-slide-slot.is-active .ctm-pack-card.ctm-gallery-card,
.ctm-backdrop[data-theme="vellum"] .ctm-slide-slot.is-active .ctm-pack-card.ctm-gallery-card,
:host([data-theme="vellum"]) .ctm-slide-slot[data-slot-offset="0"] .ctm-pack-card.ctm-gallery-card,
.ctm-backdrop[data-theme="vellum"] .ctm-slide-slot[data-slot-offset="0"] .ctm-pack-card.ctm-gallery-card {
  box-shadow: 0 18px 36px rgba(52, 39, 24, 0.28), 0 0 0 1px var(--ctm-border-strong);
}

.ctm-slide-slot.is-active .ctm-pack-card.ctm-gallery-card.is-enabled,
.ctm-slide-slot[data-slot-offset="0"] .ctm-pack-card.ctm-gallery-card.is-enabled {
  border-color: var(--ctm-success-border);
  box-shadow: 0 22px 48px rgba(2, 5, 14, 0.62), 0 0 0 1px var(--ctm-success-border);
}

:host([data-theme="vellum"]) .ctm-slide-slot.is-active .ctm-pack-card.ctm-gallery-card.is-enabled,
.ctm-backdrop[data-theme="vellum"] .ctm-slide-slot.is-active .ctm-pack-card.ctm-gallery-card.is-enabled,
:host([data-theme="vellum"]) .ctm-slide-slot[data-slot-offset="0"] .ctm-pack-card.ctm-gallery-card.is-enabled,
.ctm-backdrop[data-theme="vellum"] .ctm-slide-slot[data-slot-offset="0"] .ctm-pack-card.ctm-gallery-card.is-enabled {
  box-shadow: 0 18px 36px rgba(52, 39, 24, 0.28), 0 0 0 1px var(--ctm-success-border);
}

.ctm-slide-slot .ctm-card-vignette {
  padding: 48px 15px 14px;
  gap: 7px;
}

.ctm-slide-slot .ctm-pack-name {
  font-size: clamp(13px, 2.2cqh, 17px);
  line-height: 1.26;
}

.ctm-slide-slot.is-active .ctm-card-vignette,
.ctm-slide-slot[data-slot-offset="0"] .ctm-card-vignette {
  padding: 58px 18px 16px;
  gap: 8px;
}

.ctm-slide-slot.is-active .ctm-pack-name,
.ctm-slide-slot[data-slot-offset="0"] .ctm-pack-name {
  font-size: clamp(14px, 2.5cqh, 19px);
  line-height: 1.28;
  letter-spacing: 0.01em;
}

.ctm-modal.is-fullscreen .ctm-slide-slot {
  height: clamp(320px, 90cqh, 780px);
  max-width: min(70cqw, 560px);
}

.ctm-slide-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 20;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid var(--ctm-border-strong);
  background: var(--ctm-surface-elev);
  color: var(--ctm-accent-bright);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.42);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease, opacity 0.16s ease;
}

:host([data-theme="vellum"]) .ctm-slide-nav-btn,
.ctm-backdrop[data-theme="vellum"] .ctm-slide-nav-btn {
  background: #fffdf8;
  color: #5c3d0c;
  border-color: rgba(112, 82, 34, 0.56);
  box-shadow: 0 6px 18px rgba(52, 39, 24, 0.22);
}

.ctm-slide-nav-btn.is-prev {
  left: 14px;
}

.ctm-slide-nav-btn.is-next {
  right: 14px;
}

.ctm-slide-nav-btn:hover:not(:disabled) {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-accent-bright);
  transform: translateY(-50%) scale(1.06);
}

:host([data-theme="vellum"]) .ctm-slide-nav-btn:hover:not(:disabled),
.ctm-backdrop[data-theme="vellum"] .ctm-slide-nav-btn:hover:not(:disabled) {
  background: #f0e3c7;
  border-color: #6f4b10;
  color: #3f2804;
}

.ctm-slide-nav-btn:active:not(:disabled) {
  transform: translateY(-50%) scale(0.98);
}

.ctm-slide-nav-btn:disabled {
  opacity: 0.36;
  cursor: not-allowed;
}

.ctm-slide-hud {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 6px 0;
  flex-shrink: 0;
  flex-wrap: wrap;
}

.ctm-slide-counter {
  font-family: var(--ctm-font-mono);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ctm-accent-bright);
  white-space: nowrap;
  flex-shrink: 0;
}

.ctm-slide-dots {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  flex: 0 1 auto;
  min-width: 0;
}

.ctm-slide-dot {
  appearance: none;
  border: 1px solid var(--ctm-border-strong);
  background: var(--ctm-surface-inset);
  width: 9px;
  height: 9px;
  padding: 0;
  border-radius: 999px;
  cursor: pointer;
  flex-shrink: 0;
  transition: width 0.18s cubic-bezier(0.22, 1, 0.36, 1), background 0.16s ease, border-color 0.16s ease;
}

.ctm-slide-dot:hover {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-accent-bright);
}

.ctm-slide-dot.is-active {
  width: 24px;
  background: var(--ctm-accent);
  border-color: var(--ctm-accent-bright);
}

.ctm-slide-hint {
  font-size: 11.5px;
  color: var(--ctm-muted);
  line-height: 1.35;
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.ctm-exclusive-group {
  border: 1px solid var(--ctm-warn-border);
  background: var(--ctm-warn-bg);
  border-radius: 14px;
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ctm-exclusive-header {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--ctm-border);
}

.ctm-exclusive-title {
  margin: 0;
  font-family: var(--ctm-font-display);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--ctm-warn-text);
}

.ctm-exclusive-hint {
  margin: 0;
  font-size: 12px;
  color: var(--ctm-text-body);
  line-height: 1.45;
}

.ctm-pack-grid,
.ctm-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(225px, 100%), 1fr));
  gap: 18px;
}

.ctm-gallery-grid[data-card-size="sm"] {
  grid-template-columns: repeat(auto-fill, minmax(min(175px, 100%), 1fr));
  gap: 14px;
}

.ctm-gallery-grid[data-card-size="md"] {
  grid-template-columns: repeat(auto-fill, minmax(min(225px, 100%), 1fr));
  gap: 18px;
}

.ctm-gallery-grid[data-card-size="lg"] {
  grid-template-columns: repeat(auto-fill, minmax(min(285px, 100%), 1fr));
  gap: 22px;
}

.ctm-gallery-grid[data-card-size="sm"] .ctm-pack-name {
  font-size: 12.5px;
}

.ctm-gallery-grid[data-card-size="md"] .ctm-pack-name {
  font-size: 13.5px;
}

.ctm-gallery-grid[data-card-size="lg"] .ctm-pack-name {
  font-size: 14.5px;
}

.ctm-gallery-grid[data-card-size="sm"] .ctm-status-badge {
  font-size: 9.5px;
}

.ctm-gallery-grid[data-card-size="lg"] .ctm-status-badge {
  font-size: 10.5px;
}

.ctm-pack-card {
  position: relative;
  background: var(--ctm-surface);
  border: 1px solid var(--ctm-border);
  border-radius: 13px;
  overflow: hidden;
  min-width: 0;
  color: var(--ctm-text);
}

.ctm-pack-card.ctm-gallery-card {
  aspect-ratio: 5 / 7;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0;
  cursor: pointer;
  box-shadow: var(--ctm-shadow-card);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
}

.ctm-pack-card.ctm-gallery-card:hover {
  transform: translateY(-4px);
  border-color: var(--ctm-accent-bright);
  box-shadow: var(--ctm-shadow-card-hover);
  z-index: 2;
}

.ctm-pack-card.ctm-gallery-card:active {
  transform: translateY(-1px);
}

.ctm-pack-card.is-enabled {
  border-color: var(--ctm-success-border);
}

.ctm-pack-card.is-partial {
  border-color: var(--ctm-warn-border);
}

.ctm-pack-card.is-locked {
  border-color: var(--ctm-danger-border);
}

.ctm-pack-card.has-update {
  border-color: var(--ctm-warn-border);
  box-shadow: 0 0 0 1px var(--ctm-warn-border), var(--ctm-shadow-card);
}

.ctm-pack-card.has-update:hover {
  border-color: var(--ctm-warn);
}

:host([data-theme="vellum"]) .ctm-gallery-card,
.ctm-backdrop[data-theme="vellum"] .ctm-gallery-card {
  background: var(--ctm-surface-2);
}

.ctm-pack-thumb-wrap {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: transparent;
  overflow: hidden;
}

.ctm-pack-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
}

.ctm-pack-thumb.is-loading {
  opacity: 0;
}

.ctm-pack-thumb.is-loaded {
  opacity: 1;
}

.ctm-gallery-card:hover .ctm-pack-thumb {
  transform: scale(1.035);
}

/* Fallback Celestial Card Plate (0 animations on grid!) */
.ctm-card-fallback {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: var(--ctm-fallback-bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 18px 16px 78px;
  color: var(--ctm-card-accent, var(--ctm-accent));
  overflow: hidden;
}

.ctm-card-fallback-ring {
  position: absolute;
  left: 50%;
  top: 40%;
  width: 96%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  opacity: 0.22;
  pointer-events: none;
}

.ctm-card-fallback-ring svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ctm-card-fallback-emblem {
  position: relative;
  z-index: 2;
  width: 68px;
  height: 68px;
  opacity: 0.92;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ctm-card-fallback-emblem svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ctm-card-fallback-rule {
  position: relative;
  z-index: 2;
  width: 56px;
  height: 1px;
  margin-top: 12px;
  background: currentColor;
  opacity: 0.42;
}

.ctm-card-fallback-eyebrow {
  position: relative;
  z-index: 2;
  margin-top: 8px;
  font-family: var(--ctm-font-mono);
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ctm-fallback-muted);
  text-align: center;
  max-width: 90%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Filigree overlay inside cards */
.ctm-card-filigree {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  color: var(--ctm-accent-bright);
  opacity: 0.56;
}

.ctm-gallery-card.has-art .ctm-card-filigree {
  color: #f4d996;
  opacity: 0.52;
}

.ctm-gallery-card.is-fallback .ctm-card-filigree {
  color: var(--ctm-card-accent, var(--ctm-accent));
  opacity: 0.6;
}

.ctm-card-filigree svg {
  width: 100%;
  height: 100%;
  display: block;
}

/* Bottom vignette scrim: ALWAYS dark on image cards for crisp contrast */
.ctm-card-vignette {
  position: relative;
  z-index: 4;
  width: 100%;
  padding: 46px 13px 13px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: linear-gradient(
    to top,
    rgba(7, 10, 18, 0.96) 0%,
    rgba(7, 10, 18, 0.84) 44%,
    rgba(7, 10, 18, 0.34) 76%,
    rgba(7, 10, 18, 0) 100%
  );
  color: #f6f0e3;
}

.ctm-gallery-card.is-fallback .ctm-card-vignette {
  background: linear-gradient(
    to top,
    var(--ctm-surface) 0%,
    var(--ctm-surface) 44%,
    transparent 100%
  );
  color: var(--ctm-fallback-text);
  padding-top: 30px;
}

.ctm-card-top-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 5;
}

.ctm-card-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}

.ctm-update-badge {
  font-family: var(--ctm-font-mono);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(58, 36, 6, 0.92);
  border: 1px solid rgba(246, 213, 122, 0.82);
  color: #fde68a;
  white-space: nowrap;
  flex-shrink: 0;
}

.ctm-gallery-card.is-fallback .ctm-update-badge,
.ctm-guide-header .ctm-update-badge {
  background: var(--ctm-warn-bg);
  border-color: var(--ctm-warn-border);
  color: var(--ctm-warn-text);
}

.ctm-pack-name {
  margin: 0;
  font-family: var(--ctm-font-serif);
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.28;
  color: inherit;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.55);
}

.ctm-gallery-card.is-fallback .ctm-pack-name {
  text-shadow: none;
}

.ctm-chip {
  font-family: var(--ctm-font-mono);
  font-size: 10px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid rgba(244, 217, 150, 0.4);
  background: rgba(10, 15, 28, 0.68);
  color: #f4d996;
  white-space: nowrap;
}

.ctm-gallery-card.is-fallback .ctm-chip {
  border-color: var(--ctm-border);
  background: var(--ctm-surface-inset);
  color: var(--ctm-muted);
}

.ctm-status-badge {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid transparent;
  white-space: nowrap;
  flex-shrink: 0;
}

.ctm-status-enabled {
  background: rgba(10, 38, 28, 0.88);
  border-color: rgba(52, 211, 153, 0.68);
  color: #86efac;
}

.ctm-status-partial {
  background: rgba(46, 30, 8, 0.9);
  border-color: rgba(245, 184, 75, 0.7);
  color: #fde68a;
}

.ctm-status-locked {
  background: rgba(48, 16, 22, 0.9);
  border-color: rgba(242, 124, 132, 0.68);
  color: #fecdd3;
}

.ctm-status-disabled {
  background: rgba(14, 19, 32, 0.82);
  border-color: rgba(186, 196, 218, 0.36);
  color: #d6deeb;
}

.ctm-gallery-card.is-fallback .ctm-status-enabled,
.ctm-guide-header .ctm-status-enabled {
  background: var(--ctm-success-bg);
  border-color: var(--ctm-success-border);
  color: var(--ctm-success-text);
}

.ctm-gallery-card.is-fallback .ctm-status-partial,
.ctm-guide-header .ctm-status-partial {
  background: var(--ctm-warn-bg);
  border-color: var(--ctm-warn-border);
  color: var(--ctm-warn-text);
}

.ctm-gallery-card.is-fallback .ctm-status-locked,
.ctm-guide-header .ctm-status-locked {
  background: var(--ctm-danger-bg);
  border-color: var(--ctm-danger-border);
  color: var(--ctm-danger-text);
}

.ctm-gallery-card.is-fallback .ctm-status-disabled,
.ctm-guide-header .ctm-status-disabled {
  background: var(--ctm-surface-inset);
  border-color: var(--ctm-border);
  color: var(--ctm-muted);
}

/* ===== Tier 2: Detail Showcase View ===== */
.ctm-detail-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ctm-detail-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--ctm-border);
}

.ctm-detail-layout {
  display: grid;
  grid-template-columns: minmax(270px, 320px) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.ctm-detail-layout.is-enter-next {
  animation: ctmSlideNext 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.ctm-detail-layout.is-enter-prev {
  animation: ctmSlidePrev 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes ctmSlideNext {
  from {
    opacity: 0;
    transform: translateX(18px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

@keyframes ctmSlidePrev {
  from {
    opacity: 0;
    transform: translateX(-18px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

@keyframes ctmAstrolabeSpin {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

.ctm-detail-left {
  position: sticky;
  top: 0;
  align-self: start;
}

.ctm-showcase-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.ctm-showcase-card {
  position: relative;
  width: 100%;
  max-width: 320px;
  aspect-ratio: 5 / 7;
  perspective: 1100px;
  border-radius: 18px;
  user-select: none;
}

.ctm-showcase-card.is-zoomable {
  cursor: zoom-in;
}

.ctm-showcase-tilter {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 18px;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.ctm-showcase-card.is-interacting .ctm-showcase-tilter {
  transition: transform 0.08s linear;
}

.ctm-showcase-shadow {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  pointer-events: none;
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.45), 0 0 0 1px var(--ctm-border-strong);
}

.ctm-showcase-surface {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 18px;
  overflow: hidden;
  border: 2px solid var(--ctm-border-strong);
  background: var(--ctm-fallback-bg);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.ctm-showcase-surface::before {
  content: "";
  position: absolute;
  inset: 5px;
  border-radius: 13px;
  border: 1px solid var(--ctm-border);
  pointer-events: none;
  z-index: 6;
}

.ctm-showcase-astrolabe {
  position: absolute;
  left: 50%;
  top: 40%;
  width: 112%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  color: var(--ctm-card-accent, var(--ctm-accent));
  opacity: 0.24;
  pointer-events: none;
  z-index: 2;
  animation: ctmAstrolabeSpin 52s linear infinite;
}

.ctm-backdrop:not(.is-open) .ctm-showcase-astrolabe {
  animation-play-state: paused;
}

.ctm-showcase-astrolabe svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ctm-showcase-art-wrap {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: transparent;
  overflow: hidden;
}

.ctm-showcase-art {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  transition: opacity 0.28s ease;
}

.ctm-showcase-art.is-loading {
  opacity: 0;
}

.ctm-showcase-art.is-loaded {
  opacity: 1;
}

.ctm-showcase-card .ctm-card-fallback {
  padding-bottom: 104px;
}

.ctm-showcase-card .ctm-card-fallback-emblem {
  width: 96px;
  height: 96px;
}

.ctm-showcase-foil {
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
  background: linear-gradient(
    125deg,
    transparent 18%,
    var(--ctm-foil-a) 42%,
    transparent 56%,
    var(--ctm-foil-b) 74%,
    transparent 92%
  );
  opacity: 0.58;
}

.ctm-showcase-glare {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  opacity: var(--glare-o, 0);
  transition: opacity 0.25s ease;
  background: radial-gradient(
    circle at var(--mx, 50%) var(--my, 35%),
    var(--ctm-glare-color) 0%,
    transparent 58%
  );
}

.ctm-showcase-plate {
  position: relative;
  z-index: 7;
  padding: 62px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: linear-gradient(
    to top,
    rgba(7, 10, 18, 0.96) 0%,
    rgba(7, 10, 18, 0.86) 46%,
    rgba(7, 10, 18, 0.34) 78%,
    rgba(7, 10, 18, 0) 100%
  );
  color: #f6f0e3;
}

.ctm-showcase-card.is-fallback .ctm-showcase-plate {
  background: linear-gradient(
    to top,
    var(--ctm-surface) 0%,
    var(--ctm-surface) 50%,
    transparent 100%
  );
  color: var(--ctm-fallback-text);
  padding-top: 38px;
}

.ctm-showcase-category {
  font-family: var(--ctm-font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #f4d996;
  opacity: 0.92;
}

.ctm-showcase-card.is-fallback .ctm-showcase-category {
  color: var(--ctm-card-accent, var(--ctm-accent));
}

.ctm-showcase-title {
  margin: 0;
  font-family: var(--ctm-font-display);
  font-size: 19px;
  font-weight: 700;
  line-height: 1.24;
  color: inherit;
}

.ctm-showcase-zoom-hint {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 8;
  font-family: var(--ctm-font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(10, 15, 28, 0.72);
  border: 1px solid rgba(244, 217, 150, 0.36);
  color: #f4d996;
  pointer-events: none;
}

.ctm-detail-nav {
  width: 100%;
  max-width: 320px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ctm-detail-counter {
  font-family: var(--ctm-font-mono);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--ctm-muted);
  white-space: nowrap;
}

/* ===== Right Column: Guide Typography ===== */
.ctm-guide-col {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.ctm-guide-header {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ctm-border);
}

.ctm-guide-title {
  margin: 0;
  font-family: var(--ctm-font-display);
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--ctm-text);
}

.ctm-guide-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.ctm-guide-id {
  font-family: var(--ctm-font-mono);
  font-size: 11px;
  color: var(--ctm-muted);
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid var(--ctm-border-subtle);
  background: var(--ctm-surface-inset);
}

.ctm-detail-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 2px;
}

.ctm-conflict-callout {
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--ctm-danger-border);
  background: var(--ctm-danger-bg);
  color: var(--ctm-danger-text);
  font-size: 12.5px;
  line-height: 1.5;
}

.ctm-update-callout {
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--ctm-warn-border);
  background: var(--ctm-warn-bg);
  color: var(--ctm-warn-text);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
}

.ctm-guide-tagline {
  margin: 0;
  padding: 8px 14px;
  border-left: 3px solid var(--ctm-accent);
  background: var(--ctm-accent-soft);
  border-radius: 0 9px 9px 0;
  font-family: var(--ctm-font-serif);
  font-style: italic;
  font-size: 15px;
  line-height: 1.55;
  color: var(--ctm-text);
}

.ctm-guide-overview {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.68;
  color: var(--ctm-text-body);
}

.ctm-guide-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ctm-guide-section-title {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--ctm-font-ui);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ctm-accent-bright);
}

.ctm-guide-section-title::after {
  content: "";
  flex: 1 1 auto;
  height: 1px;
  background: var(--ctm-border);
}

.ctm-guide-highlights {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 9px;
}

.ctm-guide-highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--ctm-surface);
  border: 1px solid var(--ctm-border-subtle);
  font-size: 13px;
  line-height: 1.5;
  color: var(--ctm-text-body);
}

.ctm-guide-diamond {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--ctm-accent);
}

.ctm-guide-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.ctm-guide-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 11px;
  background: var(--ctm-surface);
  border: 1px solid var(--ctm-border);
}

.ctm-guide-step-num {
  font-family: var(--ctm-font-mono);
  font-size: 12px;
  font-weight: 700;
  min-width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--ctm-accent-soft);
  border: 1px solid var(--ctm-border-strong);
  color: var(--ctm-accent-bright);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ctm-guide-step-text {
  font-size: 13.5px;
  line-height: 1.58;
  color: var(--ctm-text-body);
  padding-top: 3px;
}

.ctm-guide-tips {
  padding: 12px 15px;
  border-radius: 11px;
  border: 1px solid var(--ctm-border-strong);
  background: var(--ctm-accent-soft);
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 13px;
  line-height: 1.58;
  color: var(--ctm-text-body);
}

.ctm-guide-tips ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ctm-guide-compat {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-surface);
  font-size: 12px;
  color: var(--ctm-muted);
  align-self: flex-start;
}

.ctm-tech-details {
  border: 1px solid var(--ctm-border);
  border-radius: 11px;
  background: var(--ctm-surface);
  overflow: hidden;
}

.ctm-tech-details summary {
  padding: 10px 14px;
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ctm-accent-bright);
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ctm-tech-details summary::-webkit-details-marker {
  display: none;
}

.ctm-tech-details summary::after {
  content: "+";
  font-family: var(--ctm-font-mono);
  font-size: 15px;
  color: var(--ctm-muted);
}

.ctm-tech-details[open] summary::after {
  content: "-";
}

.ctm-tech-details-body {
  padding: 0 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px solid var(--ctm-border-subtle);
  padding-top: 12px;
}

.ctm-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ctm-pill {
  font-family: var(--ctm-font-mono);
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 7px;
  background: var(--ctm-surface-inset);
  border: 1px solid var(--ctm-border-subtle);
  color: var(--ctm-text-body);
}

.ctm-pack-requires {
  font-size: 12px;
  color: var(--ctm-muted);
  line-height: 1.5;
}

.ctm-compat-notes {
  margin: 0;
  padding: 9px 12px;
  border-radius: 8px;
  background: var(--ctm-surface-inset);
  border: 1px solid var(--ctm-border-subtle);
  font-size: 12px;
  line-height: 1.5;
  color: var(--ctm-muted);
}

/* ===== Lightbox ===== */
.ctm-img-lightbox {
  position: fixed;
  inset: 0;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  z-index: 2147483646;
  background: rgba(5, 7, 12, 0.88);
  backdrop-filter: blur(5px);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ctm-img-lightbox.is-open {
  display: flex;
}

.ctm-img-lightbox-panel {
  position: relative;
  max-width: 92vw;
  max-height: 90vh;
  background: var(--ctm-surface);
  border: 1px solid var(--ctm-border-strong);
  border-radius: 14px;
  padding: 14px;
  box-shadow: var(--ctm-shadow-modal);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.ctm-img-lightbox-img {
  max-width: 88vw;
  max-height: 78vh;
  object-fit: contain;
  display: block;
  border-radius: 9px;
}

.ctm-img-lightbox-caption {
  font-family: var(--ctm-font-serif);
  font-size: 14px;
  font-weight: 600;
  color: var(--ctm-accent-bright);
  text-align: center;
  line-height: 1.4;
}

.ctm-img-lightbox-close {
  position: absolute;
  top: 9px;
  right: 9px;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--ctm-border);
  background: var(--ctm-bg);
  color: var(--ctm-text);
  font-size: 19px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ctm-img-lightbox-close:hover {
  background: var(--ctm-accent-soft);
  border-color: var(--ctm-accent);
  color: var(--ctm-accent-bright);
}

/* ===== Log Section ===== */
.ctm-log-section {
  border-top: 1px solid var(--ctm-border);
  background: var(--ctm-log-bg);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.ctm-log-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 20px;
  background: var(--ctm-surface);
}

.ctm-log-toggle {
  background: none;
  border: none;
  color: var(--ctm-accent-bright);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ctm-log-error-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ctm-danger);
  box-shadow: 0 0 0 2px var(--ctm-danger-bg);
  display: inline-block;
}

.ctm-log-tools {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ctm-log-body {
  max-height: 150px;
  overflow-y: auto;
  padding: 10px 20px;
  font-family: var(--ctm-font-mono);
  font-size: 11.5px;
  line-height: 1.5;
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--ctm-text-body);
}

.ctm-log-body.is-collapsed {
  display: none;
}

.ctm-log-line {
  word-break: break-word;
  color: var(--ctm-text-body);
}

.ctm-log-line.is-warn {
  color: var(--ctm-warn);
}

.ctm-log-line.is-error {
  color: var(--ctm-danger);
}

.ctm-log-line.is-success {
  color: var(--ctm-success);
}

/* ===== Responsive ===== */
@media (max-width: 1000px) {
  .ctm-backdrop {
    width: 100vw;
    height: 100vh;
    height: 100dvh;
  }
  .ctm-modal {
    max-height: min(94vh, 900px);
    max-height: min(94dvh, 900px);
  }
  .ctm-modal:not(.is-fullscreen):has(.ctm-body.is-slide-mode) {
    height: min(94vh, 900px);
    height: min(94dvh, 900px);
  }
}

@media (max-width: 820px) {
  .ctm-detail-left {
    position: static;
  }
  .ctm-detail-layout,
  .ctm-modal.is-fullscreen .ctm-detail-layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .ctm-showcase-card,
  .ctm-detail-nav,
  .ctm-modal.is-fullscreen .ctm-showcase-card,
  .ctm-modal.is-fullscreen .ctm-detail-nav {
    max-width: 280px;
  }
  .ctm-guide-title {
    font-size: 22px;
  }
}

@media (max-width: 768px) {
  .ctm-settings-panel {
    left: 12px;
    right: 12px;
    width: auto;
    max-height: 70vh;
    overflow-y: auto;
  }
  .ctm-gallery-grid[data-card-size="sm"] {
    grid-template-columns: repeat(auto-fill, minmax(min(150px, 100%), 1fr));
    gap: 12px;
  }
  .ctm-gallery-grid[data-card-size="md"] {
    grid-template-columns: repeat(auto-fill, minmax(min(190px, 100%), 1fr));
    gap: 14px;
  }
  .ctm-gallery-grid[data-card-size="lg"] {
    grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr));
    gap: 16px;
  }
}

@media (max-width: 640px) {
  .ctm-backdrop {
    padding: 0;
    align-items: stretch;
    justify-content: stretch;
  }
  .ctm-modal {
    width: 100%;
    height: 100%;
    max-height: 100%;
    border-radius: 0;
    border: 0;
    box-shadow: none;
  }
  .ctm-modal:not(.is-fullscreen):has(.ctm-body.is-slide-mode) {
    height: 100%;
  }
  .ctm-header {
    padding: 8px 10px;
    gap: 6px;
    flex-wrap: wrap;
    align-items: center;
  }
  .ctm-brand-mark {
    width: 22px;
    height: 22px;
  }
  .ctm-brand-mark svg {
    width: 22px;
    height: 22px;
  }
  .ctm-title {
    font-size: 15.5px;
  }
  .ctm-subtitle {
    display: none;
  }
  .ctm-version-badge,
  .ctm-overview-chip {
    font-size: 10px;
    padding: 1px 7px;
  }
  .ctm-header-actions {
    width: 100%;
    justify-content: space-between;
    gap: 6px;
  }
  .ctm-update-btn,
  .ctm-settings-btn,
  .ctm-close-btn {
    height: 30px;
    min-width: 30px;
  }
  .ctm-settings-btn,
  .ctm-close-btn {
    width: 30px;
  }
  .ctm-expand-btn {
    display: none;
  }
  .ctm-theme-btn {
    padding: 3px 8px;
    font-size: 10.5px;
  }
  .ctm-tabs-bar {
    padding: 5px 10px 0;
    gap: 4px;
  }
  .ctm-tab-btn {
    padding: 6px 10px;
    font-size: 11.5px;
    gap: 5px;
  }
  .ctm-tab-badge {
    font-size: 9.5px;
    padding: 1px 6px;
  }
  .ctm-toolbar {
    padding: 7px 10px;
    gap: 5px;
  }
  .ctm-toolbar-row {
    gap: 6px;
  }
  .ctm-search-wrap {
    flex: 1 1 100%;
    min-width: 0;
  }
  .ctm-search-input {
    padding: 6px 28px 6px 10px;
    font-size: 12px;
  }
  .ctm-toolbar-controls {
    width: 100%;
    justify-content: space-between;
    gap: 6px;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .ctm-filter-group {
    gap: 4px;
    flex-wrap: nowrap;
    flex-shrink: 0;
  }
  .ctm-filter-btn {
    padding: 4px 9px;
    font-size: 11px;
    white-space: nowrap;
  }
  .ctm-view-switcher,
  .ctm-size-switcher {
    flex-shrink: 0;
  }
  .ctm-view-btn {
    padding: 3px 8px;
    font-size: 10.5px;
  }
  .ctm-tab-desc {
    display: none;
  }
  .ctm-body {
    padding: 10px 10px 12px;
    gap: 8px;
  }
  .ctm-body.is-slide-mode {
    padding: 8px 10px 8px;
    overflow: hidden;
  }
  .ctm-update-banner {
    padding: 7px 10px;
    gap: 5px;
    font-size: 11.5px;
  }
  .ctm-update-banner-notes {
    display: none;
  }
  .ctm-update-banner .ctm-btn {
    padding: 5px 10px;
    font-size: 11.5px;
  }
  .ctm-slide-wrap {
    gap: 6px;
  }
  .ctm-slide-stage {
    min-height: 180px;
  }
  .ctm-slide-slot {
    height: clamp(200px, 88cqh, 520px);
    max-width: min(74cqw, 360px);
  }
  .ctm-slide-nav-btn {
    width: 32px;
    height: 32px;
    opacity: 0.9;
  }
  .ctm-slide-nav-btn.is-prev {
    left: 6px;
  }
  .ctm-slide-nav-btn.is-next {
    right: 6px;
  }
  .ctm-slide-hud {
    padding: 2px 4px 0;
    justify-content: space-between;
    flex-wrap: nowrap;
    gap: 8px;
  }
  .ctm-slide-hint {
    display: none;
  }
  .ctm-log-header {
    padding: 6px 10px;
  }
  .ctm-log-body {
    padding: 8px 10px;
    max-height: 120px;
  }
  .ctm-settings-panel {
    top: 56px;
    left: 8px;
    right: 8px;
    max-height: 75dvh;
  }
  .ctm-pack-grid,
  .ctm-gallery-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(150px, 100%), 1fr));
    gap: 12px;
  }
  .ctm-showcase-card,
  .ctm-detail-nav {
    max-width: min(260px, 76vw);
  }
  .ctm-guide-title {
    font-size: 19px;
  }
  .ctm-detail-actions .ctm-btn {
    flex: 1 1 auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ctm-showcase-astrolabe,
  .ctm-update-btn.is-checking svg {
    animation: none;
  }
  .ctm-showcase-tilter,
  .ctm-pack-card.ctm-gallery-card,
  .ctm-pack-thumb,
  .ctm-showcase-art,
  .ctm-slide-nav-btn,
  .ctm-slide-dot,
  .ctm-view-btn,
  .ctm-detail-layout.is-enter-next,
  .ctm-detail-layout.is-enter-prev {
    animation: none !important;
    transition: none !important;
  }
  .ctm-showcase-tilter {
    transform: none !important;
  }
}
`;

// --- card-view.mjs ---
/**
 * Component dung the DLC Tier 1 (Gallery Grid 5:7) va Tier 2 (Showcase 5:7 co tilt nhe).
 * An toan tuyet doi voi mock DOM va chuoi ten goi chua tin cay (luon dung textContent).
 */

const VALID_TAB_IDS = ['system_core', 'extension', 'event', 'character', 'dark_tech'];

const TAB_FALLBACK_LABELS = {
  system_core: 'Lõi Hệ Thống',
  extension: 'Mở Rộng',
  event: 'Sự Kiện',
  character: 'Nhân Vật',
  dark_tech: 'Công Nghệ Đen',
};

function getTabFallbackLabel(tabId) {
  return TAB_FALLBACK_LABELS[tabId] || 'Mở Rộng';
}

const SAFE_RELATIVE_MEDIA_RE = /^[a-z0-9][a-z0-9_./-]*\.(png|jpe?g|webp|avif)$/i;

function resolveSafeMediaUrl(rawUrl, assetBaseUrl = '') {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^https:\/\//i.test(trimmed)) return trimmed;
  if (/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(trimmed)) return trimmed;
  if (SAFE_RELATIVE_MEDIA_RE.test(trimmed) && !trimmed.includes('..')) {
    const base = typeof assetBaseUrl === 'string' ? assetBaseUrl.trim().replace(/\/+$/, '') : '';
    return base ? `${base}/${trimmed}` : trimmed;
  }
  return '';
}

function setNodeStyleProp(el, prop, value) {
  if (!el || !el.style) return;
  if (typeof el.style.setProperty === 'function') {
    el.style.setProperty(prop, value);
  }
}

function setNodeClass(el, name) {
  if (el) {
    el.className = name;
  }
}

function appendSafeChild(parent, child) {
  if (!parent || !child) return;
  if (typeof parent.appendChild === 'function') {
    parent.appendChild(child);
  } else if (typeof parent.append === 'function') {
    parent.append(child);
  }
}

function prefersReducedMotion() {
  try {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)')?.matches);
    }
  } catch (_) {
    // Ignore media query errors in restricted environments
  }
  return false;
}

function bindActivateKey(el, handler) {
  if (!el || typeof el.addEventListener !== 'function') return;
  el.addEventListener('keydown', (event) => {
    if (event && (event.key === 'Enter' || event.key === ' ')) {
      if (typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      handler(event);
    }
  });
}

function createSvgLayer(hostDoc, className, svgMarkup) {
  const el = hostDoc.createElement('div');
  setNodeClass(el, className);
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = svgMarkup;
  return el;
}

function createFallbackPlate(hostDoc, tabId, categoryLabel) {
  const fallback = hostDoc.createElement('div');
  setNodeClass(fallback, 'ctm-card-fallback');

  const ring = createSvgLayer(hostDoc, 'ctm-card-fallback-ring', getAstrolabeBackdropSvg());
  const emblem = createSvgLayer(hostDoc, 'ctm-card-fallback-emblem', getTabEmblemSvg(tabId));

  const rule = hostDoc.createElement('div');
  setNodeClass(rule, 'ctm-card-fallback-rule');

  const eyebrow = hostDoc.createElement('div');
  setNodeClass(eyebrow, 'ctm-card-fallback-eyebrow');
  eyebrow.textContent = categoryLabel || 'Astaria DLC';

  appendSafeChild(fallback, ring);
  appendSafeChild(fallback, emblem);
  appendSafeChild(fallback, rule);
  appendSafeChild(fallback, eyebrow);
  return fallback;
}

/**
 * Chuan hoa tabId cua goi DLC ve 1 trong 5 tab hop le.
 */
function resolveTabId(pack) {
  if (!pack || typeof pack !== 'object') {
    return 'extension';
  }
  const explicit = typeof pack.tab === 'string' ? pack.tab.trim() : '';
  if (VALID_TAB_IDS.includes(explicit)) {
    return explicit;
  }

  const id = String(pack.id || pack.key || '').trim().toLowerCase();
  const category = String(pack.category || '').trim().toLowerCase();

  if (
    id === 'fiona-combat-protocol' ||
    id === 'sandbox-combat' ||
    category.includes('công nghệ đen') ||
    category.includes('chiến đấu')
  ) {
    return 'dark_tech';
  }

  if (
    id.startsWith('mo-rong-') ||
    id.startsWith('anh-xa-') ||
    id.includes('enmosolon') ||
    category.includes('mở rộng') ||
    category.includes('quy tắc') ||
    category.includes('bản đồ')
  ) {
    return 'extension';
  }

  if (
    id.startsWith('su-kien-') ||
    category.includes('sự kiện') ||
    category.includes('boss')
  ) {
    return 'event';
  }

  if (
    id === 'alice-core' ||
    id === 'eyon-core' ||
    id === 'chan-vuong-core' ||
    id === 'ai-nuong-core' ||
    category.includes('lõi hệ thống')
  ) {
    return 'system_core';
  }

  if (category.includes('nhân vật') || category.includes('đồng hành')) {
    return 'character';
  }

  return 'extension';
}

/**
 * Lay lop CSS va nhan trang thai tieng Viet cho badge.
 */
function getStatusMeta(status, isLocked) {
  if (status === 'enabled') {
    return {
      badgeClass: 'ctm-status-badge ctm-status-enabled',
      text: COPY_VI?.statusInstalled || 'Đang bật',
    };
  }
  if (status === 'partial') {
    return {
      badgeClass: 'ctm-status-badge ctm-status-partial',
      text: 'Cài một phần',
    };
  }
  if (isLocked) {
    return {
      badgeClass: 'ctm-status-badge ctm-status-locked',
      text: COPY_VI?.statusLocked || 'Đã khóa',
    };
  }
  return {
    badgeClass: 'ctm-status-badge ctm-status-disabled',
    text: COPY_VI?.statusNotInstalled || 'Chưa bật',
  };
}

function buildCardStateSuffix(status, isLocked, hasUpdate = false) {
  return (
    (status === 'enabled' ? ' is-enabled' : '') +
    (status === 'partial' ? ' is-partial' : '') +
    (isLocked ? ' is-locked' : '') +
    (hasUpdate ? ' has-update' : '')
  );
}

/**
 * Tao the thu vien Tier 1 (ty le 5:7, khong co hieu ung chuyen dong lien tuc).
 */
function createGalleryCard({
  hostDoc,
  pack,
  packState,
  isLocked,
  guide,
  onSelect,
  assetBaseUrl = '',
  packUpdate = null,
}) {
  const packId = String(pack?.id || pack?.key || '');
  const packName = String(pack?.name || packId);
  const tabId = resolveTabId(pack);
  const tabAccent = getTabAccentKey(tabId);
  const status = packState?.status || 'disabled';
  const statusMeta = getStatusMeta(status, Boolean(isLocked));
  const thumbUrl = resolveSafeMediaUrl(pack?.thumbnail, assetBaseUrl);
  const hasUpdate = Boolean(packUpdate?.hasUpdate);
  const stateSuffix = buildCardStateSuffix(status, Boolean(isLocked), hasUpdate);

  const card = hostDoc.createElement('article');
  setNodeClass(
    card,
    `ctm-pack-card ctm-gallery-card ${thumbUrl ? 'has-art' : 'is-fallback'}${stateSuffix}`
  );
  card.setAttribute('data-pack-id', packId);
  card.setAttribute('data-tab-accent', tabAccent);
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  const updateAriaSuffix = hasUpdate ? ` - ${COPY_VI?.updateBadgeLabel || 'Có bản mới'}` : '';
  card.setAttribute('aria-label', `${packName} - ${statusMeta.text}${updateAriaSuffix}`);

  if (guide && typeof guide.tagline === 'string' && guide.tagline.trim()) {
    card.setAttribute('title', guide.tagline.trim());
  }

  const fallback = createFallbackPlate(hostDoc, tabId, getTabFallbackLabel(tabId));

  if (thumbUrl) {
    // Render fallback underneath while external CDN image streams in smoothly
    appendSafeChild(card, fallback);

    const thumbWrap = hostDoc.createElement('div');
    setNodeClass(thumbWrap, 'ctm-pack-thumb-wrap');

    const thumbImg = hostDoc.createElement('img');
    setNodeClass(thumbImg, 'ctm-pack-thumb is-loading');
    thumbImg.src = thumbUrl;
    thumbImg.setAttribute('src', thumbUrl);
    thumbImg.alt = packName;
    thumbImg.setAttribute('alt', packName);
    thumbImg.setAttribute('loading', 'lazy');
    thumbImg.setAttribute('decoding', 'async');
    thumbImg.setAttribute('referrerpolicy', 'no-referrer');

    if (thumbImg.complete && thumbImg.naturalWidth > 0) {
      setNodeClass(thumbImg, 'ctm-pack-thumb is-loaded');
    }

    if (typeof thumbImg.addEventListener === 'function') {
      thumbImg.addEventListener('load', () => {
        setNodeClass(thumbImg, 'ctm-pack-thumb is-loaded');
      });
      thumbImg.addEventListener('error', () => {
        if (thumbWrap.style) thumbWrap.style.display = 'none';
        if (fallback.style) fallback.style.display = 'flex';
        setNodeClass(card, `ctm-pack-card ctm-gallery-card is-fallback${stateSuffix}`);
      });
    }

    appendSafeChild(thumbWrap, thumbImg);
    appendSafeChild(card, thumbWrap);
  } else {
    // Khong co anh: tuyet doi KHONG tao .ctm-pack-thumb-wrap hay .ctm-pack-thumb
    appendSafeChild(card, fallback);
  }

  appendSafeChild(card, createSvgLayer(hostDoc, 'ctm-card-filigree', getCardFiligreeSvg(tabId)));

  const statusBadge = hostDoc.createElement('span');
  setNodeClass(statusBadge, `${statusMeta.badgeClass} ctm-card-top-badge`);
  statusBadge.textContent = statusMeta.text;
  appendSafeChild(card, statusBadge);

  const vignette = hostDoc.createElement('div');
  setNodeClass(vignette, 'ctm-card-vignette');

  const nameEl = hostDoc.createElement('h3');
  setNodeClass(nameEl, 'ctm-pack-name');
  nameEl.textContent = packName;
  appendSafeChild(vignette, nameEl);

  if (pack?.version || hasUpdate) {
    const metaRow = hostDoc.createElement('div');
    setNodeClass(metaRow, 'ctm-card-meta-row');

    if (pack?.version) {
      const verChip = hostDoc.createElement('span');
      setNodeClass(verChip, 'ctm-chip');
      verChip.textContent = `v${pack.version}`;
      appendSafeChild(metaRow, verChip);
    }

    if (hasUpdate) {
      const updateBadge = hostDoc.createElement('span');
      setNodeClass(updateBadge, 'ctm-update-badge');
      updateBadge.textContent =
        packUpdate.reason === 'version' && packUpdate.latestVersion
          ? `→ v${packUpdate.latestVersion}`
          : (COPY_VI?.updateBadgeLabel || 'Có bản mới');
      appendSafeChild(metaRow, updateBadge);
    }

    appendSafeChild(vignette, metaRow);
  }

  appendSafeChild(card, vignette);

  const handleSelect = () => {
    if (typeof onSelect === 'function') {
      onSelect(packId);
    }
  };

  if (typeof card.addEventListener === 'function') {
    card.addEventListener('click', handleSelect);
  }
  bindActivateKey(card, handleSelect);

  return card;
}

/**
 * Tao the trung bay Tier 2 co khung doi, filigree, foil/glare va tilt nhe theo con tro.
 */
function createShowcaseCard({ hostDoc, pack, packState, isLocked, onOpenLightbox, assetBaseUrl = '' }) {
  const packId = String(pack?.id || pack?.key || '');
  const packName = String(pack?.name || packId);
  const tabId = resolveTabId(pack);
  const tabAccent = getTabAccentKey(tabId);
  const status = packState?.status || 'disabled';
  const statusMeta = getStatusMeta(status, Boolean(isLocked));
  const coverUrl = resolveSafeMediaUrl(pack?.cover, assetBaseUrl);
  const thumbUrl = resolveSafeMediaUrl(pack?.thumbnail, assetBaseUrl);
  const primaryArtUrl = thumbUrl || coverUrl;
  const altArtUrl = primaryArtUrl === thumbUrl ? coverUrl : thumbUrl;
  let lightboxArtUrl = coverUrl || thumbUrl;
  const stateSuffix = buildCardStateSuffix(status, Boolean(isLocked));

  const card = hostDoc.createElement('div');
  setNodeClass(
    card,
    `ctm-showcase-card ${primaryArtUrl ? 'has-art is-zoomable' : 'is-fallback'}${stateSuffix}`
  );
  card.setAttribute('data-pack-id', packId);
  card.setAttribute('data-tab-accent', tabAccent);

  const tilter = hostDoc.createElement('div');
  setNodeClass(tilter, 'ctm-showcase-tilter');

  const shadow = hostDoc.createElement('div');
  setNodeClass(shadow, 'ctm-showcase-shadow');

  const surface = hostDoc.createElement('div');
  setNodeClass(surface, 'ctm-showcase-surface');

  const astrolabe = createSvgLayer(hostDoc, 'ctm-showcase-astrolabe', getAstrolabeBackdropSvg());
  const fallback = createFallbackPlate(hostDoc, tabId, getTabFallbackLabel(tabId));

  let hasLiveImage = Boolean(primaryArtUrl);
  let triedAltUrl = false;
  let zoomHintEl = null;

  if (primaryArtUrl) {
    // Render fallback underneath while external CDN image streams in smoothly
    appendSafeChild(surface, fallback);

    const artWrap = hostDoc.createElement('div');
    setNodeClass(artWrap, 'ctm-showcase-art-wrap');

    const artImg = hostDoc.createElement('img');
    setNodeClass(artImg, 'ctm-showcase-art is-loading');
    artImg.src = primaryArtUrl;
    artImg.setAttribute('src', primaryArtUrl);
    artImg.alt = packName;
    artImg.setAttribute('alt', packName);
    artImg.setAttribute('decoding', 'async');
    artImg.setAttribute('referrerpolicy', 'no-referrer');

    if (artImg.complete && artImg.naturalWidth > 0) {
      setNodeClass(artImg, 'ctm-showcase-art is-loaded');
    }

    if (typeof artImg.addEventListener === 'function') {
      artImg.addEventListener('load', () => {
        setNodeClass(artImg, 'ctm-showcase-art is-loaded');
      });
      artImg.addEventListener('error', () => {
        if (!triedAltUrl && altArtUrl && altArtUrl !== primaryArtUrl) {
          triedAltUrl = true;
          lightboxArtUrl = altArtUrl;
          setNodeClass(artImg, 'ctm-showcase-art is-loading');
          artImg.src = altArtUrl;
          artImg.setAttribute('src', altArtUrl);
          if (artImg.complete && artImg.naturalWidth > 0) {
            setNodeClass(artImg, 'ctm-showcase-art is-loaded');
          }
          return;
        }
        hasLiveImage = false;
        if (artWrap.style) artWrap.style.display = 'none';
        if (fallback.style) fallback.style.display = 'flex';
        if (zoomHintEl && zoomHintEl.style) zoomHintEl.style.display = 'none';
        setNodeClass(card, `ctm-showcase-card is-fallback${stateSuffix}`);
      });
    }

    appendSafeChild(artWrap, artImg);
    appendSafeChild(surface, artWrap);
  } else {
    appendSafeChild(surface, fallback);
  }

  appendSafeChild(surface, astrolabe);
  appendSafeChild(surface, createSvgLayer(hostDoc, 'ctm-card-filigree', getCardFiligreeSvg(tabId)));

  const foil = hostDoc.createElement('div');
  setNodeClass(foil, 'ctm-showcase-foil');
  appendSafeChild(surface, foil);

  const glare = hostDoc.createElement('div');
  setNodeClass(glare, 'ctm-showcase-glare');
  appendSafeChild(surface, glare);

  if (primaryArtUrl) {
    zoomHintEl = hostDoc.createElement('span');
    setNodeClass(zoomHintEl, 'ctm-showcase-zoom-hint');
    zoomHintEl.textContent = 'Phóng to';
    appendSafeChild(surface, zoomHintEl);
  }

  const plate = hostDoc.createElement('div');
  setNodeClass(plate, 'ctm-showcase-plate');

  if (pack?.category) {
    const catEl = hostDoc.createElement('div');
    setNodeClass(catEl, 'ctm-showcase-category');
    catEl.textContent = String(pack.category);
    appendSafeChild(plate, catEl);
  }

  const titleEl = hostDoc.createElement('h3');
  setNodeClass(titleEl, 'ctm-showcase-title');
  titleEl.textContent = packName;
  appendSafeChild(plate, titleEl);

  const metaRow = hostDoc.createElement('div');
  setNodeClass(metaRow, 'ctm-card-meta-row');

  if (pack?.version) {
    const verChip = hostDoc.createElement('span');
    setNodeClass(verChip, 'ctm-chip');
    verChip.textContent = `v${pack.version}`;
    appendSafeChild(metaRow, verChip);
  }

  const statusBadge = hostDoc.createElement('span');
  setNodeClass(statusBadge, statusMeta.badgeClass);
  statusBadge.textContent = statusMeta.text;
  appendSafeChild(metaRow, statusBadge);

  appendSafeChild(plate, metaRow);
  appendSafeChild(surface, plate);

  appendSafeChild(tilter, shadow);
  appendSafeChild(tilter, surface);
  appendSafeChild(card, tilter);

  // Mo lightbox khi click / Enter / Space (chi khi co anh hop le)
  if (primaryArtUrl) {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('title', 'Nhấn để phóng to ảnh');
    card.setAttribute('aria-label', `Phóng to ảnh: ${packName}`);

    const handleZoom = () => {
      if (hasLiveImage && typeof onOpenLightbox === 'function') {
        onOpenLightbox(lightboxArtUrl || primaryArtUrl, packName);
      }
    };
    if (typeof card.addEventListener === 'function') {
      card.addEventListener('click', handleZoom);
    }
    bindActivateKey(card, handleZoom);
  }

  // Hieu ung nghieng 3D nhe (+-7 deg) co throttle rAF, ton trong prefers-reduced-motion
  if (
    typeof window !== 'undefined' &&
    !prefersReducedMotion() &&
    typeof card.getBoundingClientRect === 'function' &&
    typeof card.addEventListener === 'function'
  ) {
    let rafId = null;
    let lastClientX = 0;
    let lastClientY = 0;

    const scheduleRaf =
      typeof window.requestAnimationFrame === 'function'
        ? (cb) => window.requestAnimationFrame(cb)
        : (cb) => setTimeout(cb, 16);

    const cancelRaf =
      typeof window.cancelAnimationFrame === 'function'
        ? (id) => window.cancelAnimationFrame(id)
        : (id) => clearTimeout(id);

    const applyTilt = () => {
      rafId = null;
      const rect = card.getBoundingClientRect();
      if (!rect || !rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (lastClientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (lastClientY - rect.top) / rect.height));
      const rx = ((0.5 - ny) * 14).toFixed(2);
      const ry = ((nx - 0.5) * 14).toFixed(2);
      setNodeStyleProp(card, '--rx', `${rx}deg`);
      setNodeStyleProp(card, '--ry', `${ry}deg`);
      setNodeStyleProp(card, '--mx', `${(nx * 100).toFixed(1)}%`);
      setNodeStyleProp(card, '--my', `${(ny * 100).toFixed(1)}%`);
      setNodeStyleProp(card, '--glare-o', '0.85');
    };

    const resetTilt = () => {
      if (rafId !== null) {
        cancelRaf(rafId);
        rafId = null;
      }
      setNodeClass(
        card,
        `ctm-showcase-card ${hasLiveImage ? 'has-art is-zoomable' : 'is-fallback'}${stateSuffix}`
      );
      setNodeStyleProp(card, '--rx', '0deg');
      setNodeStyleProp(card, '--ry', '0deg');
      setNodeStyleProp(card, '--glare-o', '0');
    };

    card.addEventListener('pointerenter', () => {
      setNodeClass(
        card,
        `ctm-showcase-card is-interacting ${hasLiveImage ? 'has-art is-zoomable' : 'is-fallback'}${stateSuffix}`
      );
    });

    card.addEventListener('pointermove', (event) => {
      if (!event || typeof event.clientX !== 'number' || typeof event.clientY !== 'number') return;
      lastClientX = event.clientX;
      lastClientY = event.clientY;
      if (rafId === null) {
        rafId = scheduleRaf(applyTilt);
      }
    });

    card.addEventListener('pointerleave', resetTilt);
    card.addEventListener('pointercancel', resetTilt);
  }

  return card;
}

// --- slide-view.mjs ---
/**
 * Sân khấu Slide vòng lặp vô tận (Infinite Virtualized Coverflow) cho Tinh Bàn Astaria.
 * Chỉ render tối đa 3 hoặc 5 slot ảo cùng lúc, không khóa click khi đang chuyển động,
 * hỗ trợ kéo thả pointer có quán tính, wheel ngang, và tương thích hoàn toàn với mock DOM.
 * Tuyệt đối không chứa ký tự Hán tự/CJK trong tệp này.
 */

const MAX_VISIBLE_DOTS = 9;
const DRAG_THRESHOLD_PX = 6;
const WHEEL_THROTTLE_MS = 180;
const LERP_SPEED = 14;
const SETTLE_EPSILON = 0.002;
const MAX_DT_SEC = 0.05;
const MOMENTUM_SCALE = 0.12;
const MOMENTUM_CAP = 0.85;
const VELOCITY_STALE_MS = 120;

const CHEVRON_LEFT_SVG =
  '<svg class="ctm-inline-svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>';
const CHEVRON_RIGHT_SVG =
  '<svg class="ctm-inline-svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

function wrapIndex(idx, n) {
  if (n <= 0) return 0;
  return ((idx % n) + n) % n;
}

function slidePad2(num) {
  return String(num).padStart(2, '0');
}

function nowMs() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now();
  }
  return Date.now();
}

function slidePrefersReducedMotion() {
  try {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)')?.matches);
    }
  } catch (_) {
    // Ignore restricted media query access
  }
  return false;
}

function hasRaf() {
  return (
    typeof window !== 'undefined' &&
    typeof window.requestAnimationFrame === 'function'
  );
}

function requestFrame(cb) {
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    return window.requestAnimationFrame(cb);
  }
  return setTimeout(() => cb(nowMs()), 16);
}

function cancelFrame(id) {
  if (id === null || id === undefined) return;
  if (typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
    window.cancelAnimationFrame(id);
    return;
  }
  clearTimeout(id);
}

function slideAppendSafeChild(parent, child) {
  if (!parent || !child) return;
  if (typeof parent.appendChild === 'function') {
    parent.appendChild(child);
  } else if (typeof parent.append === 'function') {
    parent.append(child);
  }
}

function clearNode(node) {
  if (!node) return;
  if (Array.isArray(node.children)) {
    while (node.children.length > 0) {
      const last = node.children[node.children.length - 1];
      if (typeof node.removeChild === 'function') {
        node.removeChild(last);
      } else {
        node.children.pop();
      }
    }
  }
  if ('textContent' in node) {
    node.textContent = '';
  }
}

function splitClasses(el) {
  if (!el || typeof el.className !== 'string') return [];
  return el.className.split(/\s+/).filter(Boolean);
}

function slideHasClass(el, cls) {
  if (!el || !cls) return false;
  if (el.classList && typeof el.classList.contains === 'function') {
    return el.classList.contains(cls);
  }
  return splitClasses(el).includes(cls);
}

function slideAddClass(el, cls) {
  if (!el || !cls) return;
  if (el.classList && typeof el.classList.add === 'function') {
    el.classList.add(cls);
    return;
  }
  const classes = splitClasses(el);
  if (!classes.includes(cls)) {
    classes.push(cls);
    el.className = classes.join(' ');
  }
}

function slideRemoveClass(el, cls) {
  if (!el || !cls) return;
  if (el.classList && typeof el.classList.remove === 'function') {
    el.classList.remove(cls);
    return;
  }
  const classes = splitClasses(el).filter((item) => item !== cls);
  el.className = classes.join(' ');
}

function isInsideClass(target, cls) {
  if (!target || !cls) return false;
  if (typeof target.closest === 'function') {
    try {
      return Boolean(target.closest(`.${cls}`));
    } catch (_) {
      // Fallback to parent walk
    }
  }
  let cursor = target;
  while (cursor) {
    if (slideHasClass(cursor, cls)) return true;
    cursor = cursor.parentNode || null;
  }
  return false;
}

function slideGetPackId(pack) {
  if (!pack || typeof pack !== 'object') return '';
  return String(pack.id || pack.key || '');
}

function computeVisibleDotIndices(activeIdx, total) {
  if (total <= 0) return [];
  if (total <= MAX_VISIBLE_DOTS) {
    return Array.from({ length: total }, (_, i) => i);
  }
  const half = Math.floor(MAX_VISIBLE_DOTS / 2);
  const start = Math.max(0, Math.min(total - MAX_VISIBLE_DOTS, activeIdx - half));
  return Array.from({ length: MAX_VISIBLE_DOTS }, (_, i) => start + i);
}

/**
 * Tạo component Slide vòng lặp vô tận.
 * Trả về `{ root, step, setIndex, getIndex, openActive, dispose }`.
 */
function createSlideShowcase({
  hostDoc,
  packs = [],
  initialIndex = 0,
  buildCard,
  onSelectPack,
  onActiveIndexChange,
} = {}) {
  const list = Array.isArray(packs) ? packs : [];
  const total = list.length;
  const isLoopMode = total >= 3;
  const offsets =
    total === 3
      ? [-1, 0, 1]
      : total >= 4
        ? [-2, -1, 0, 1, 2]
        : list.map((_, i) => i);

  const safeInitial = wrapIndex(Math.trunc(Number(initialIndex) || 0), total);
  let currentPos = safeInitial;
  let targetPos = safeInitial;
  let lastBaseCenter = null;
  let lastReportedIndex = safeInitial;
  let lastRenderedDotIndex = -1;

  let rafId = null;
  let lastFrameTime = 0;
  let disposed = false;

  let isPointerDown = false;
  let isDragging = false;
  let didCapture = false;
  let activePointerId = null;
  let dragStartX = 0;
  let dragStartPos = 0;
  let dragMoved = false;
  let suppressNextClick = false;
  let dragResetTimer = null;
  let lastDragX = 0;
  let lastDragTime = 0;
  let velocity = 0;
  let lastWheelAt = 0;

  const cleanups = [];
  const dotCleanups = [];
  const dragCleanups = [];

  function removeDragListeners() {
    while (dragCleanups.length > 0) {
      const fn = dragCleanups.pop();
      fn();
    }
  }

  function bindDragListener(target, type, fn) {
    if (!target || typeof target.addEventListener !== 'function') return;
    target.addEventListener(type, fn);
    dragCleanups.push(() => {
      if (typeof target.removeEventListener === 'function') {
        target.removeEventListener(type, fn);
      }
    });
  }

  function bind(el, type, fn, options) {
    if (!el || typeof el.addEventListener !== 'function') return;
    el.addEventListener(type, fn, options);
    cleanups.push(() => {
      if (typeof el.removeEventListener === 'function') {
        el.removeEventListener(type, fn, options);
      }
    });
  }

  function clearDotListeners() {
    while (dotCleanups.length > 0) {
      const fn = dotCleanups.pop();
      fn();
    }
  }

  // --- Cấu trúc DOM ---
  const root = hostDoc.createElement('section');
  root.className = 'ctm-slide-wrap';
  root.setAttribute('data-slide-showcase', '');
  root.setAttribute('aria-label', COPY_VI?.viewModeSlide || 'Slide');

  const stage = hostDoc.createElement('div');
  stage.className = 'ctm-slide-stage';
  stage.setAttribute('data-slide-stage', '');

  const track = hostDoc.createElement('div');
  track.className = 'ctm-slide-track';
  slideAppendSafeChild(stage, track);

  const prevBtn = hostDoc.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'ctm-slide-nav-btn is-prev';
  prevBtn.setAttribute('type', 'button');
  prevBtn.setAttribute('data-slide-prev', '');
  prevBtn.setAttribute('aria-label', 'Thẻ trước');
  prevBtn.innerHTML = CHEVRON_LEFT_SVG;
  if (total <= 1) {
    prevBtn.disabled = true;
    prevBtn.setAttribute('disabled', 'disabled');
  }
  slideAppendSafeChild(stage, prevBtn);

  const nextBtn = hostDoc.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'ctm-slide-nav-btn is-next';
  nextBtn.setAttribute('type', 'button');
  nextBtn.setAttribute('data-slide-next', '');
  nextBtn.setAttribute('aria-label', 'Thẻ tiếp theo');
  nextBtn.innerHTML = CHEVRON_RIGHT_SVG;
  if (total <= 1) {
    nextBtn.disabled = true;
    nextBtn.setAttribute('disabled', 'disabled');
  }
  slideAppendSafeChild(stage, nextBtn);

  const hud = hostDoc.createElement('div');
  hud.className = 'ctm-slide-hud';

  const counterEl = hostDoc.createElement('span');
  counterEl.className = 'ctm-slide-counter';
  counterEl.setAttribute('data-slide-counter', '');
  counterEl.textContent = total > 0 ? `${slidePad2(safeInitial + 1)} / ${slidePad2(total)}` : '00 / 00';
  slideAppendSafeChild(hud, counterEl);

  const dotsWrap = hostDoc.createElement('div');
  dotsWrap.className = 'ctm-slide-dots';
  dotsWrap.setAttribute('data-slide-dots', '');
  dotsWrap.setAttribute('aria-hidden', 'false');
  slideAppendSafeChild(hud, dotsWrap);

  const hintEl = hostDoc.createElement('span');
  hintEl.className = 'ctm-slide-hint';
  hintEl.textContent =
    COPY_VI?.slideHint || 'Kéo thả, bấm thẻ cạnh hoặc dùng ← → · Nhấn thẻ giữa để xem chi tiết';
  slideAppendSafeChild(hud, hintEl);

  slideAppendSafeChild(root, stage);
  slideAppendSafeChild(root, hud);

  // --- Pool slot ảo (chỉ giữ offsets.length phần tử DOM) ---
  const slots = [];

  function handleSlotClick(slot, event) {
    if (disposed) return;
    if (dragMoved || suppressNextClick) {
      event?.preventDefault?.();
      event?.stopPropagation?.();
      suppressNextClick = false;
      dragMoved = false;
      clearDragResetTimer();
      return;
    }

    const slotOffset = Number(slot._ctmOffset) || 0;
    const packId = slot._ctmPackId || '';

    event?.preventDefault?.();
    event?.stopPropagation?.();

    if (slotOffset !== 0) {
      if (total > 1) {
        goToStep(slotOffset);
      }
      return;
    }

    if (packId && typeof onSelectPack === 'function') {
      onSelectPack(packId);
    }
  }

  for (let i = 0; i < offsets.length; i += 1) {
    const slot = hostDoc.createElement('div');
    slot.className = 'ctm-slide-slot';
    slot._ctmPackIdx = -1;
    slot._ctmPackId = '';
    slot._ctmOffset = offsets[i];
    slot.setAttribute('data-slot-offset', String(offsets[i]));
    slideAppendSafeChild(track, slot);
    bind(slot, 'click', (event) => handleSlotClick(slot, event), true);
    slots.push(slot);
  }

  function applySlotCard(slot, packIdx, offset) {
    const pack = list[packIdx];
    const packId = slideGetPackId(pack);
    const isActive = offset === 0;

    slot._ctmOffset = offset;
    slot._ctmPackId = packId;
    slot.setAttribute('data-slot-offset', String(offset));
    slot.setAttribute('data-pack-id', packId);
    slot.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    slot.className = isActive ? 'ctm-slide-slot is-active' : 'ctm-slide-slot';

    if (slot._ctmPackIdx !== packIdx) {
      slot._ctmPackIdx = packIdx;
      clearNode(slot);
      if (typeof buildCard === 'function' && pack) {
        const cardNode = buildCard(pack, { suppressCardClick: true, slotOffset: offset });
        if (cardNode) {
          if (typeof cardNode.querySelectorAll === 'function') {
            const imgs = cardNode.querySelectorAll('img');
            for (let i = 0; i < imgs.length; i += 1) {
              const img = imgs[i];
              if (img) {
                img.draggable = false;
                img.setAttribute?.('draggable', 'false');
              }
            }
          }
          slideAppendSafeChild(slot, cardNode);
        }
      }
    }
  }

  function syncSlotsForBase(baseCenter) {
    if (total === 0) return;

    if (!isLoopMode) {
      const activeIdx = wrapIndex(baseCenter, total);
      for (let i = 0; i < slots.length; i += 1) {
        const relOffset = i - activeIdx;
        applySlotCard(slots[i], i, relOffset);
      }
      lastBaseCenter = baseCenter;
      return;
    }

    // Tái sử dụng slot đang chứa đúng packIdx để tránh flicker/re-decode <img>
    const desired = offsets.map((offset) => ({
      offset,
      packIdx: wrapIndex(baseCenter + offset, total),
    }));
    const slotByPackIdx = new Map();
    for (let i = 0; i < slots.length; i += 1) {
      if (slots[i]._ctmPackIdx >= 0) {
        slotByPackIdx.set(slots[i]._ctmPackIdx, slots[i]);
      }
    }

    const usedSlots = new Set();
    const pending = [];
    for (let i = 0; i < desired.length; i += 1) {
      const item = desired[i];
      const existing = slotByPackIdx.get(item.packIdx);
      if (existing && !usedSlots.has(existing)) {
        usedSlots.add(existing);
        applySlotCard(existing, item.packIdx, item.offset);
      } else {
        pending.push(item);
      }
    }

    const freeSlots = slots.filter((slot) => !usedSlots.has(slot));
    for (let i = 0; i < pending.length; i += 1) {
      const item = pending[i];
      const targetSlot = freeSlots[i];
      if (targetSlot) {
        applySlotCard(targetSlot, item.packIdx, item.offset);
      }
    }

    lastBaseCenter = baseCenter;
  }

  function updateHud(activeIdx) {
    counterEl.textContent = total > 0 ? `${slidePad2(activeIdx + 1)} / ${slidePad2(total)}` : '00 / 00';
    if (lastRenderedDotIndex === activeIdx) return;
    lastRenderedDotIndex = activeIdx;

    clearDotListeners();
    clearNode(dotsWrap);
    const dotIndices = computeVisibleDotIndices(activeIdx, total);
    for (let i = 0; i < dotIndices.length; i += 1) {
      const idx = dotIndices[i];
      const isCurrent = idx === activeIdx;
      const dot = hostDoc.createElement('button');
      dot.type = 'button';
      dot.className = isCurrent ? 'ctm-slide-dot is-active' : 'ctm-slide-dot';
      dot.setAttribute('type', 'button');
      dot.setAttribute('data-slide-dot', String(idx));
      dot.setAttribute('aria-label', `Thẻ ${slidePad2(idx + 1)} / ${slidePad2(total)}`);
      dot.setAttribute('aria-current', isCurrent ? 'true' : 'false');
      if (typeof dot.addEventListener === 'function') {
        const onClick = (event) => {
          event?.preventDefault?.();
          event?.stopPropagation?.();
          goToIndex(idx);
        };
        dot.addEventListener('click', onClick);
        dotCleanups.push(() => {
          if (typeof dot.removeEventListener === 'function') {
            dot.removeEventListener('click', onClick);
          }
        });
      }
      slideAppendSafeChild(dotsWrap, dot);
    }
  }

  function notifyActiveChange(activeIdx) {
    if (activeIdx === lastReportedIndex) return;
    lastReportedIndex = activeIdx;
    if (typeof onActiveIndexChange === 'function') {
      onActiveIndexChange(activeIdx);
    }
  }

  function layoutSlots() {
    if (total === 0) return;

    const baseCenter = Math.round(currentPos);
    const frac = currentPos - baseCenter;
    const activeIdx = wrapIndex(baseCenter, total);

    if (lastBaseCenter !== baseCenter) {
      syncSlotsForBase(baseCenter);
    }

    for (let i = 0; i < slots.length; i += 1) {
      const slot = slots[i];
      const rel = isLoopMode ? (Number(slot._ctmOffset) || 0) - frac : (Number(slot._ctmOffset) || 0);
      const abs = Math.abs(rel);
      const scale =
        abs <= 1
          ? 1 - abs * 0.18
          : Math.max(0.56, 0.82 - (abs - 1) * 0.16);
      const rawOpacity =
        abs <= 1
          ? 1 - abs * 0.24
          : Math.max(0.22, 0.76 - (abs - 1) * 0.36);
      const opacity = abs > 2.35 ? 0 : rawOpacity;
      const translateXPercent = rel * 62;

      if (slot.style) {
        slot.style.transform = `translate3d(calc(-50% + ${translateXPercent.toFixed(2)}%), -50%, 0) scale(${scale.toFixed(4)})`;
        slot.style.opacity = opacity.toFixed(3);
        slot.style.zIndex = String(10 - Math.round(abs * 3));
        slot.style.pointerEvents = abs > 2.35 ? 'none' : 'auto';
      }
    }

    updateHud(activeIdx);
    notifyActiveChange(activeIdx);
  }

  function stopAnimation() {
    if (rafId !== null) {
      cancelFrame(rafId);
      rafId = null;
    }
  }

  function normalizeSettledPosition() {
    const snapped = wrapIndex(Math.round(targetPos), total);
    currentPos = snapped;
    targetPos = snapped;
    if (lastBaseCenter !== snapped) {
      syncSlotsForBase(snapped);
    }
    layoutSlots();
  }

  function tickAnimation(ts) {
    rafId = null;
    if (disposed || isDragging) return;

    const now = typeof ts === 'number' ? ts : nowMs();
    const dt = lastFrameTime > 0 ? Math.min(MAX_DT_SEC, Math.max(0.001, (now - lastFrameTime) / 1000)) : 1 / 60;
    lastFrameTime = now;

    const diff = targetPos - currentPos;
    if (Math.abs(diff) < SETTLE_EPSILON) {
      normalizeSettledPosition();
      return;
    }

    const alpha = 1 - Math.exp(-dt * LERP_SPEED);
    currentPos += diff * alpha;
    layoutSlots();
    rafId = requestFrame(tickAnimation);
  }

  function animateToTarget() {
    if (disposed) return;
    if (total <= 1 || slidePrefersReducedMotion() || !hasRaf()) {
      stopAnimation();
      normalizeSettledPosition();
      return;
    }
    if (Math.abs(targetPos - currentPos) < SETTLE_EPSILON) {
      stopAnimation();
      normalizeSettledPosition();
      return;
    }
    if (rafId === null) {
      lastFrameTime = nowMs();
      rafId = requestFrame(tickAnimation);
    }
  }

  function clearDragResetTimer() {
    if (dragResetTimer !== null) {
      clearTimeout(dragResetTimer);
      dragResetTimer = null;
    }
  }

  function releaseCaptureSafe(pointerId) {
    if (pointerId === null || pointerId === undefined) return;
    if (typeof stage.releasePointerCapture === 'function') {
      try {
        stage.releasePointerCapture(pointerId);
      } catch (_) {
        // Ignore if capture was already lost
      }
    }
  }

  function cancelDrag() {
    removeDragListeners();
    if (!isPointerDown && !isDragging && !didCapture) return;
    const pointerId = activePointerId;
    const shouldRelease = didCapture;
    isPointerDown = false;
    isDragging = false;
    didCapture = false;
    activePointerId = null;
    dragMoved = false;
    suppressNextClick = false;
    clearDragResetTimer();
    slideRemoveClass(stage, 'is-dragging');
    if (shouldRelease) {
      releaseCaptureSafe(pointerId);
    }
  }

  function goToStep(delta) {
    if (disposed || total <= 1) return;
    const stepVal = Number(delta) || 0;
    if (stepVal === 0) return;
    cancelDrag();
    targetPos = Math.round(targetPos) + stepVal;
    animateToTarget();
  }

  function goToIndex(nextIdx) {
    if (disposed || total <= 1) return;
    cancelDrag();
    const targetWrapped = wrapIndex(Math.trunc(Number(nextIdx) || 0), total);
    const base = Math.round(targetPos);
    const currentWrapped = wrapIndex(base, total);
    let diff = targetWrapped - currentWrapped;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    targetPos = base + diff;
    animateToTarget();
  }

  function openActive() {
    if (disposed || total === 0) return;
    const activeIdx = wrapIndex(Math.round(targetPos), total);
    const packId = slideGetPackId(list[activeIdx]);
    if (packId && typeof onSelectPack === 'function') {
      onSelectPack(packId);
    }
  }

  // --- Điều hướng nút 2 bên ---
  bind(prevBtn, 'click', (event) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    goToStep(-1);
  });

  bind(nextBtn, 'click', (event) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    goToStep(1);
  });

  // --- Chặn kéo thả ảnh mặc định của trình duyệt ---
  bind(stage, 'dragstart', (event) => {
    event?.preventDefault?.();
  });

  // --- Kéo thả Pointer (chỉ capture khi vượt ngưỡng 6px để click thẻ hoạt động chuẩn) ---
  function handlePointerMove(event) {
    if (disposed || !isPointerDown || !event || typeof event.clientX !== 'number') return;
    if (activePointerId !== null && event.pointerId !== undefined && event.pointerId !== activePointerId) {
      return;
    }

    const dx = event.clientX - dragStartX;
    if (!dragMoved) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) {
        return;
      }
      dragMoved = true;
      isDragging = true;
      stopAnimation();
      dragStartX = event.clientX;
      dragStartPos = currentPos;
      lastDragX = event.clientX;
      lastDragTime = nowMs();
      velocity = 0;
      slideAddClass(stage, 'is-dragging');
      if (activePointerId !== null && typeof stage.setPointerCapture === 'function') {
        try {
          stage.setPointerCapture(activePointerId);
          didCapture = true;
        } catch (_) {
          // Ignore capture failure on synthetic events
        }
      }
    }

    const dragDx = event.clientX - dragStartX;
    const rect = typeof stage.getBoundingClientRect === 'function' ? stage.getBoundingClientRect() : null;
    const stageWidth = rect && rect.width ? rect.width : 0;
    const dragStepPx = Math.max(180, stageWidth > 0 ? stageWidth * 0.34 : 260);

    const now = nowMs();
    const dtSec = Math.max(0.008, (now - lastDragTime) / 1000);
    const instantVel = -((event.clientX - lastDragX) / dragStepPx) / dtSec;
    velocity = velocity * 0.65 + instantVel * 0.35;
    lastDragX = event.clientX;
    lastDragTime = now;

    currentPos = dragStartPos - dragDx / dragStepPx;
    targetPos = currentPos;
    layoutSlots();
  }

  function finishPointerDrag(event) {
    if (disposed || !isPointerDown) return;
    if (activePointerId !== null && event && event.pointerId !== undefined && event.pointerId !== activePointerId) {
      return;
    }

    const didMove = dragMoved;
    const pointerId = activePointerId;
    const shouldRelease = didCapture;
    const isCancelled = Boolean(event && event.type === 'pointercancel');
    const releaseVel = nowMs() - lastDragTime > VELOCITY_STALE_MS ? 0 : velocity;

    removeDragListeners();
    isPointerDown = false;
    isDragging = false;
    didCapture = false;
    activePointerId = null;
    slideRemoveClass(stage, 'is-dragging');
    if (shouldRelease) {
      releaseCaptureSafe(pointerId);
    }

    if (didMove) {
      suppressNextClick = true;
      clearDragResetTimer();
      dragResetTimer = setTimeout(() => {
        dragResetTimer = null;
        suppressNextClick = false;
        dragMoved = false;
      }, 60);

      if (isCancelled) {
        targetPos = Math.round(currentPos);
      } else {
        const momentum = Math.max(-MOMENTUM_CAP, Math.min(MOMENTUM_CAP, releaseVel * MOMENTUM_SCALE));
        targetPos = Math.round(currentPos + momentum);
      }
      animateToTarget();
      return;
    }

    dragMoved = false;
    suppressNextClick = false;
  }

  bind(stage, 'pointerdown', (event) => {
    if (disposed || total <= 1 || !event) return;
    if (event.pointerType === 'mouse' && typeof event.button === 'number' && event.button !== 0) {
      return;
    }
    if (typeof event.clientX !== 'number') return;
    if (isInsideClass(event.target, 'ctm-slide-nav-btn')) return;

    removeDragListeners();
    clearDragResetTimer();
    if (didCapture && activePointerId !== null) {
      releaseCaptureSafe(activePointerId);
    }
    didCapture = false;
    slideRemoveClass(stage, 'is-dragging');

    isPointerDown = true;
    isDragging = false;
    activePointerId = event.pointerId !== undefined ? event.pointerId : null;
    dragStartX = event.clientX;
    dragStartPos = currentPos;
    dragMoved = false;
    suppressNextClick = false;
    lastDragX = event.clientX;
    lastDragTime = nowMs();
    velocity = 0;

    const dragTarget =
      (hostDoc && hostDoc.defaultView && typeof hostDoc.defaultView.addEventListener === 'function'
        ? hostDoc.defaultView
        : null) ||
      (typeof window !== 'undefined' && window && typeof window.addEventListener === 'function'
        ? window
        : null) ||
      stage;
    bindDragListener(dragTarget, 'pointermove', handlePointerMove);
    bindDragListener(dragTarget, 'pointerup', finishPointerDrag);
    bindDragListener(dragTarget, 'pointercancel', finishPointerDrag);
  });

  // --- Cuộn ngang / Shift+Wheel ---
  bind(stage, 'wheel', (event) => {
    if (disposed || total <= 1 || !event) return;
    const absX = Math.abs(Number(event.deltaX) || 0);
    const absY = Math.abs(Number(event.deltaY) || 0);
    if (!(absX > absY || event.shiftKey)) return;

    const delta = absX > absY ? Number(event.deltaX) || 0 : Number(event.deltaY) || 0;
    if (delta === 0) return;

    event.preventDefault?.();
    const now = nowMs();
    if (now - lastWheelAt < WHEEL_THROTTLE_MS) return;
    lastWheelAt = now;
    goToStep(delta > 0 ? 1 : -1);
  });

  // Render khung hình ban đầu
  layoutSlots();

  function dispose() {
    if (disposed) return;
    disposed = true;
    stopAnimation();
    clearDragResetTimer();
    removeDragListeners();
    if (didCapture && activePointerId !== null) {
      releaseCaptureSafe(activePointerId);
    }
    isPointerDown = false;
    isDragging = false;
    didCapture = false;
    activePointerId = null;
    slideRemoveClass(stage, 'is-dragging');
    clearDotListeners();
    while (cleanups.length > 0) {
      const fn = cleanups.pop();
      fn();
    }
  }

  return {
    root,
    step: goToStep,
    setIndex: goToIndex,
    getIndex: () => wrapIndex(Math.round(targetPos), total),
    openActive,
    dispose,
  };
}

// --- detail-view.mjs ---
/**
 * Màn hình chi tiết dạng Showcase cho từng gói DLC trong Tinh Bàn Astaria.
 * Tuyệt đối không chứa ký tự Hán tự/CJK trong tệp này.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function pad2(value) {
  const num = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  return String(num).padStart(2, '0');
}

function createEl(hostDoc, tag, className) {
  const el = hostDoc.createElement(tag);
  if (className) {
    el.className = className;
    if (typeof el.setAttribute === 'function') {
      el.setAttribute('class', className);
    }
  }
  return el;
}

function appendChildSafe(parent, child) {
  if (!parent || !child) return;
  if (typeof parent.appendChild === 'function') {
    parent.appendChild(child);
  } else if (typeof parent.append === 'function') {
    parent.append(child);
  }
}

function appendChildren(parent, children) {
  for (const child of children) {
    appendChildSafe(parent, child);
  }
}

function setAttrSafe(el, name, value) {
  if (el && typeof el.setAttribute === 'function') {
    el.setAttribute(name, String(value));
  }
}

function createSvgElement(hostDoc, tag, attrs = {}) {
  const el = typeof hostDoc.createElementNS === 'function'
    ? hostDoc.createElementNS(SVG_NS, tag)
    : hostDoc.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    setAttrSafe(el, k, v);
  }
  return el;
}

function createBackArrowSvg(hostDoc) {
  const svg = createSvgElement(hostDoc, 'svg', {
    viewBox: '0 0 16 16',
    width: '14',
    height: '14',
    fill: 'none',
    'aria-hidden': 'true',
    class: 'ctm-inline-svg ctm-back-icon',
  });
  const path = createSvgElement(hostDoc, 'path', {
    d: 'M10 3.25L5.25 8L10 12.75',
    stroke: 'currentColor',
    'stroke-width': '1.8',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  });
  appendChildSafe(svg, path);
  return svg;
}

function createDiamondBulletSvg(hostDoc) {
  const svg = createSvgElement(hostDoc, 'svg', {
    viewBox: '0 0 12 12',
    width: '10',
    height: '10',
    fill: 'none',
    'aria-hidden': 'true',
    class: 'ctm-inline-svg ctm-diamond-icon',
  });
  const shape = createSvgElement(hostDoc, 'path', {
    d: 'M6 1L10.5 6L6 11L1.5 6Z',
    fill: 'currentColor',
    'fill-opacity': '0.28',
    stroke: 'currentColor',
    'stroke-width': '1.2',
  });
  appendChildSafe(svg, shape);
  return svg;
}

function hasSafeImageUrl(pack, assetBaseUrl = '') {
  return Boolean(
    resolveSafeMediaUrl(pack?.thumbnail, assetBaseUrl) ||
    resolveSafeMediaUrl(pack?.cover, assetBaseUrl)
  );
}

function extractFirstSentence(text) {
  const clean = String(text || '').trim();
  if (!clean) return '';
  const match = clean.match(/^(.+?[.!?])(?:\s+|$)/);
  return match ? match[1].trim() : clean;
}

function resolveTabLabel(tabId) {
  const list = Array.isArray(CTM_TABS) ? CTM_TABS : [];
  const found = list.find((tab) => tab && tab.id === tabId);
  return found?.label || tabId;
}

function resolvePackDisplayName(allPacks, targetId) {
  const match = allPacks.find((p) => String(p?.id || p?.key || '') === targetId);
  return String(match?.name || targetId);
}

function resolveStatusBadgeInfo(status, isLocked) {
  const meta = typeof getStatusMeta === 'function' ? getStatusMeta(status, isLocked) : null;
  if (meta && typeof meta === 'object') {
    const label = meta.label || meta.text || COPY_VI.statusNotInstalled;
    const className = meta.className || 'ctm-status-badge ctm-status-disabled';
    return { label, className };
  }
  if (status === 'enabled') {
    return { label: COPY_VI.statusInstalled, className: 'ctm-status-badge ctm-status-enabled' };
  }
  if (status === 'partial') {
    return { label: COPY_VI.statusPartial, className: 'ctm-status-badge ctm-status-partial' };
  }
  if (isLocked) {
    return { label: COPY_VI.statusLocked, className: 'ctm-status-badge ctm-status-locked' };
  }
  return { label: COPY_VI.statusNotInstalled, className: 'ctm-status-badge ctm-status-disabled' };
}

function formatCompatNote(note) {
  if (typeof note === 'string') {
    return { date: '', summary: note.trim() };
  }
  if (note && typeof note === 'object') {
    const date = typeof note.date === 'string' ? note.date.trim() : '';
    const summary = String(note.summary || note.text || note.note || '').trim();
    return { date, summary };
  }
  return { date: '', summary: '' };
}

function buildResourcePills(hostDoc, packState) {
  const info = packState && typeof packState === 'object' ? packState : {};
  const wb = info.lorebook || { installed: 0, total: 0, disabledBase: 0, totalBase: 0 };
  const rx = info.regex || { installed: 0, total: 0, disabledBase: 0, totalBase: 0 };
  const sc = info.script || { installed: 0, total: 0 };

  const pillsWrap = createEl(hostDoc, 'div', 'ctm-pills');
  let pillCount = 0;

  if (wb.total > 0) {
    const wbPill = createEl(hostDoc, 'span', 'ctm-pill');
    const baseSuffix = wb.totalBase > 0 ? ` (tắt ${wb.disabledBase}/${wb.totalBase} gốc)` : '';
    if (wb.expectedEnabled != null && wb.expectedEnabled < wb.total) {
      const optCount = wb.total - wb.expectedEnabled;
      wbPill.textContent = `WB ${wb.installed}/${wb.total} (${optCount} tùy chọn)${baseSuffix}`;
    } else {
      wbPill.textContent = `WB ${wb.installed}/${wb.total}${baseSuffix}`;
    }
    appendChildSafe(pillsWrap, wbPill);
    pillCount += 1;
  }

  if (rx.total > 0 || rx.totalBase > 0) {
    const rxPill = createEl(hostDoc, 'span', 'ctm-pill');
    const baseSuffix = rx.totalBase > 0 ? ` (tắt ${rx.disabledBase}/${rx.totalBase} gốc)` : '';
    rxPill.textContent = `RX ${rx.installed}/${rx.total}${baseSuffix}`;
    appendChildSafe(pillsWrap, rxPill);
    pillCount += 1;
  }

  if (sc.total > 0) {
    const scPill = createEl(hostDoc, 'span', 'ctm-pill');
    scPill.textContent = `SC ${sc.installed}/${sc.total}`;
    appendChildSafe(pillsWrap, scPill);
    pillCount += 1;
  }

  return pillCount > 0 ? pillsWrap : null;
}

function createDetailShowcase({
  hostDoc,
  pack,
  packIndex = 0,
  totalInList = 1,
  allPacks = [],
  packState = {},
  packStates = null,
  manifest = null,
  guide = null,
  busyPackId = null,
  direction = 'open',
  isLocked: explicitIsLocked,
  activeConflicts: explicitConflicts,
  onBack = null,
  onPrev = null,
  onNext = null,
  onTogglePack = null,
  onSyncPack = null,
  onUpdatePack = null,
  onOpenLightbox = null,
  assetBaseUrl = '',
  packUpdate = null,
} = {}) {
  const safePack = pack && typeof pack === 'object' ? pack : {};
  const safeAllPacks = Array.isArray(allPacks) ? allPacks : [];
  const safeState = packState && typeof packState === 'object' ? packState : {};
  const safeGuide = guide && typeof guide === 'object' ? guide : null;
  const packId = String(safePack.id || safePack.key || '');
  const status = safeState.status || 'disabled';
  const isBusyAny = Boolean(busyPackId);
  const isBusySelf = Boolean(busyPackId) && busyPackId === packId;
  const hasUpdate = Boolean(packUpdate?.hasUpdate);

  const allExclusiveIds = collectExclusivePackIds({
    packEntry: safePack,
    manifest,
    registry: { packs: safeAllPacks },
  });

  let activeConflicts = [];
  if (Array.isArray(explicitConflicts)) {
    activeConflicts = explicitConflicts;
  } else if (Array.isArray(safeState.activeConflicts)) {
    activeConflicts = safeState.activeConflicts;
  } else if (packStates && typeof packStates === 'object') {
    for (const exId of allExclusiveIds) {
      const peerStatus = packStates[exId]?.status || 'disabled';
      if (peerStatus === 'enabled' || peerStatus === 'partial') {
        activeConflicts.push({
          id: exId,
          name: resolvePackDisplayName(safeAllPacks, exId),
          status: peerStatus,
        });
      }
    }
  }

  const isLocked = typeof explicitIsLocked === 'boolean'
    ? explicitIsLocked
    : (typeof safeState.isLocked === 'boolean'
        ? safeState.isLocked
        : (status !== 'enabled' && activeConflicts.length > 0));

  const tabId = resolveTabId(safePack);
  const tabLabel = resolveTabLabel(tabId);
  const safeTotal = Math.max(0, Number(totalInList) || 0);
  const displayIndex = safeTotal > 0 ? Math.min(Math.max(1, (Number(packIndex) || 0) + 1), safeTotal) : 0;
  const counterText = `${pad2(displayIndex)} / ${pad2(safeTotal)}`;

  const root = createEl(hostDoc, 'section', 'ctm-detail-wrap');
  setAttrSafe(root, 'data-pack-id', packId);

  // Top breadcrumb bar
  const topbar = createEl(hostDoc, 'div', 'ctm-detail-topbar');

  const backBtn = createEl(hostDoc, 'button', 'ctm-btn ctm-btn-ghost');
  backBtn.type = 'button';
  setAttrSafe(backBtn, 'data-action', 'back-gallery');
  const backLabel = createEl(hostDoc, 'span', '');
  backLabel.textContent = COPY_VI.backToGallery || 'Quay lại Thư viện';
  appendChildren(backBtn, [createBackArrowSvg(hostDoc), backLabel]);
  backBtn.addEventListener('click', () => {
    if (typeof onBack === 'function') {
      onBack();
    }
  });

  const topMeta = createEl(hostDoc, 'div', 'ctm-detail-topbar-meta');
  const tabBadge = createEl(hostDoc, 'span', 'ctm-detail-tab-badge');
  tabBadge.textContent = tabLabel;
  const topCounter = createEl(hostDoc, 'span', 'ctm-detail-counter');
  topCounter.textContent = counterText;
  appendChildren(topMeta, [tabBadge, topCounter]);

  appendChildren(topbar, [backBtn, topMeta]);
  appendChildSafe(root, topbar);

  // 2-column detail layout with direction enter class
  const enterClass = direction === 'next'
    ? 'is-enter-next'
    : (direction === 'prev' ? 'is-enter-prev' : 'is-enter-open');
  const layout = createEl(hostDoc, 'div', `ctm-detail-layout ${enterClass}`);

  // Left column: Showcase card + zoom hint + navigation
  const leftCol = createEl(hostDoc, 'div', 'ctm-detail-left');

  const showcaseCard = createShowcaseCard({
    hostDoc,
    pack: safePack,
    packState: safeState,
    isLocked,
    onOpenLightbox,
    assetBaseUrl,
  });
  appendChildSafe(leftCol, showcaseCard);

  if (hasSafeImageUrl(safePack, assetBaseUrl)) {
    const zoomHint = createEl(hostDoc, 'p', 'ctm-detail-zoom-hint');
    zoomHint.textContent = COPY_VI.zoomHint || 'Nhấn vào lá bài để phóng to ảnh';
    appendChildSafe(leftCol, zoomHint);
  }

  const navBar = createEl(hostDoc, 'div', 'ctm-detail-nav');
  const navDisabled = safeTotal <= 1;

  const prevBtn = createEl(hostDoc, 'button', 'ctm-btn ctm-btn-nav');
  prevBtn.type = 'button';
  setAttrSafe(prevBtn, 'data-action', 'prev-pack');
  setAttrSafe(prevBtn, 'aria-label', 'DLC trước');
  prevBtn.textContent = `◀ ${COPY_VI.prevPack || 'Trước'}`;
  prevBtn.disabled = navDisabled;
  prevBtn.addEventListener('click', () => {
    if (prevBtn.disabled) return;
    if (typeof onPrev === 'function') {
      onPrev();
    }
  });

  const navCounter = createEl(hostDoc, 'span', 'ctm-detail-counter');
  navCounter.textContent = counterText;

  const nextBtn = createEl(hostDoc, 'button', 'ctm-btn ctm-btn-nav');
  nextBtn.type = 'button';
  setAttrSafe(nextBtn, 'data-action', 'next-pack');
  setAttrSafe(nextBtn, 'aria-label', 'DLC tiếp theo');
  nextBtn.textContent = `${COPY_VI.nextPack || 'Tiếp'} ▶`;
  nextBtn.disabled = navDisabled;
  nextBtn.addEventListener('click', () => {
    if (nextBtn.disabled) return;
    if (typeof onNext === 'function') {
      onNext();
    }
  });

  appendChildren(navBar, [prevBtn, navCounter, nextBtn]);
  appendChildSafe(leftCol, navBar);

  // Right column: Header, actions, callouts, guide content, tech specs
  const rightCol = createEl(hostDoc, 'div', 'ctm-detail-right');

  // Guide header
  const guideHeader = createEl(hostDoc, 'header', 'ctm-guide-header');
  const titleEl = createEl(hostDoc, 'h2', 'ctm-guide-title');
  titleEl.textContent = safePack.name || packId;
  appendChildSafe(guideHeader, titleEl);

  const metaRow = createEl(hostDoc, 'div', 'ctm-guide-meta');
  if (safePack.version) {
    const verChip = createEl(hostDoc, 'span', 'ctm-chip');
    verChip.textContent = `v${safePack.version}`;
    appendChildSafe(metaRow, verChip);
  }

  const statusInfo = resolveStatusBadgeInfo(status, isLocked);
  const statusBadge = createEl(hostDoc, 'span', statusInfo.className);
  statusBadge.textContent = statusInfo.label;
  appendChildSafe(metaRow, statusBadge);

  if (hasUpdate) {
    const updateBadge = createEl(hostDoc, 'span', 'ctm-update-badge');
    updateBadge.textContent = COPY_VI.updateBadgeLabel || 'Có bản mới';
    appendChildSafe(metaRow, updateBadge);
  }

  if (safePack.category) {
    const catChip = createEl(hostDoc, 'span', 'ctm-chip');
    catChip.textContent = String(safePack.category);
    appendChildSafe(metaRow, catChip);
  }

  if (safeGuide?.tier === 'detailed') {
    const tierBadge = createEl(hostDoc, 'span', 'ctm-chip ctm-tier-badge');
    tierBadge.textContent = 'Hướng dẫn chi tiết';
    appendChildSafe(metaRow, tierBadge);
  }

  appendChildSafe(guideHeader, metaRow);
  appendChildSafe(rightCol, guideHeader);

  // Action bar
  const actionsBar = createEl(hostDoc, 'div', 'ctm-detail-actions');
  const isEnabled = status === 'enabled';

  const toggleBtn = createEl(hostDoc, 'button', 'ctm-btn');
  toggleBtn.type = 'button';
  setAttrSafe(toggleBtn, 'data-action', 'toggle');
  if (isLocked) {
    toggleBtn.className = 'ctm-btn ctm-btn-locked';
    setAttrSafe(toggleBtn, 'class', 'ctm-btn ctm-btn-locked');
    toggleBtn.textContent = isBusySelf
      ? (COPY_VI.processingAction || 'Đang xử lý...')
      : (COPY_VI.lockedAction || 'Đã khóa');
    toggleBtn.disabled = true;
  } else {
    const toggleCls = isEnabled ? 'ctm-btn ctm-btn-danger' : 'ctm-btn ctm-btn-primary';
    toggleBtn.className = toggleCls;
    setAttrSafe(toggleBtn, 'class', toggleCls);
    toggleBtn.textContent = isBusySelf
      ? (COPY_VI.processingAction || 'Đang xử lý...')
      : (isEnabled ? (COPY_VI.disableAction || 'Tắt DLC') : (COPY_VI.enableAction || 'Bật DLC'));
    toggleBtn.disabled = isBusyAny;
  }
  toggleBtn.addEventListener('click', () => {
    if (toggleBtn.disabled) return;
    if (typeof onTogglePack === 'function') {
      onTogglePack(packId);
    }
  });

  const syncBtn = createEl(hostDoc, 'button', 'ctm-btn');
  syncBtn.type = 'button';
  setAttrSafe(syncBtn, 'data-action', 'sync');
  syncBtn.textContent = COPY_VI.syncAction || 'Đồng bộ / Sửa lỗi';
  syncBtn.disabled = isBusyAny || isLocked;
  syncBtn.addEventListener('click', () => {
    if (syncBtn.disabled) return;
    if (typeof onSyncPack === 'function') {
      onSyncPack(packId);
    }
  });

  if (hasUpdate) {
    const updateBtn = createEl(hostDoc, 'button', 'ctm-btn ctm-btn-update');
    updateBtn.type = 'button';
    setAttrSafe(updateBtn, 'data-action', 'update-pack');
    updateBtn.textContent = isBusySelf
      ? (COPY_VI.updatingAction || 'Đang cập nhật...')
      : (COPY_VI.updatePackAction || 'Cập nhật DLC');
    updateBtn.disabled = isBusyAny || isLocked;
    updateBtn.addEventListener('click', () => {
      if (updateBtn.disabled) return;
      if (typeof onUpdatePack === 'function') {
        onUpdatePack(packId);
      }
    });
    appendChildren(actionsBar, [updateBtn, toggleBtn, syncBtn]);
  } else {
    appendChildren(actionsBar, [toggleBtn, syncBtn]);
  }
  appendChildSafe(rightCol, actionsBar);

  // Update available callout
  if (hasUpdate) {
    const updateCallout = createEl(hostDoc, 'div', 'ctm-update-callout');
    if (packUpdate.reason === 'version') {
      updateCallout.textContent = `Phiên bản đang cài: v${packUpdate.installedVersion} → Mới nhất: v${packUpdate.latestVersion}`;
    } else {
      const targetVer = packUpdate.latestVersion || safePack.version || '';
      updateCallout.textContent = targetVer
        ? `Có bản vá nội dung mới cho v${targetVer}`
        : 'Có bản vá nội dung mới';
    }
    appendChildSafe(rightCol, updateCallout);
  }

  // Conflict / Exclusive callout
  if (isLocked) {
    const callout = createEl(hostDoc, 'div', 'ctm-conflict-callout ctm-pack-exclusive is-locked');
    const conflictNames = activeConflicts
      .map((item) => (typeof item === 'string' ? resolvePackDisplayName(safeAllPacks, item) : (item?.name || item?.id || '')))
      .filter(Boolean)
      .join(', ');
    callout.textContent = conflictNames
      ? `${COPY_VI.lockedConflictHintPrefix} ${conflictNames}. ${COPY_VI.lockedConflictHintSuffix}`
      : COPY_VI.lockedConflictHintSuffix;
    appendChildSafe(rightCol, callout);
  } else if (allExclusiveIds.length > 0) {
    const peerNames = allExclusiveIds.map((exId) => resolvePackDisplayName(safeAllPacks, exId));
    const callout = createEl(hostDoc, 'div', 'ctm-conflict-callout ctm-pack-exclusive');
    callout.textContent = `${COPY_VI.exclusiveLabel || 'Tương khắc với'}: ${peerNames.join(', ')}`;
    appendChildSafe(rightCol, callout);
  }

  // Pitch callout (tagline)
  const taglineText = (typeof safeGuide?.tagline === 'string' && safeGuide.tagline.trim())
    ? safeGuide.tagline.trim()
    : extractFirstSentence(safePack.summary);
  if (taglineText) {
    const taglineEl = createEl(hostDoc, 'blockquote', 'ctm-guide-tagline');
    taglineEl.textContent = taglineText;
    appendChildSafe(rightCol, taglineEl);
  }

  // Overview
  const overviewText = (typeof safeGuide?.overview === 'string' && safeGuide.overview.trim())
    ? safeGuide.overview.trim()
    : (typeof safePack.summary === 'string' ? safePack.summary.trim() : '');
  if (overviewText) {
    const overviewEl = createEl(hostDoc, 'p', 'ctm-guide-overview');
    overviewEl.textContent = overviewText;
    appendChildSafe(rightCol, overviewEl);
  }

  // Highlights
  if (Array.isArray(safeGuide?.highlights) && safeGuide.highlights.length > 0) {
    const section = createEl(hostDoc, 'section', 'ctm-guide-section');
    const heading = createEl(hostDoc, 'h3', 'ctm-guide-section-title');
    heading.textContent = COPY_VI.highlightsTitle || 'Điểm nổi bật';
    const list = createEl(hostDoc, 'ul', 'ctm-guide-highlights');

    for (const rawItem of safeGuide.highlights) {
      const text = String(rawItem || '').trim();
      if (!text) continue;
      const li = createEl(hostDoc, 'li', 'ctm-guide-highlight-item');
      const bullet = createEl(hostDoc, 'span', 'ctm-guide-bullet');
      appendChildSafe(bullet, createDiamondBulletSvg(hostDoc));
      const copy = createEl(hostDoc, 'span', 'ctm-guide-highlight-text');
      copy.textContent = text;
      appendChildren(li, [bullet, copy]);
      appendChildSafe(list, li);
    }

    appendChildren(section, [heading, list]);
    appendChildSafe(rightCol, section);
  }

  // How-to-use numbered steps
  if (Array.isArray(safeGuide?.howToUse) && safeGuide.howToUse.length > 0) {
    const section = createEl(hostDoc, 'section', 'ctm-guide-section');
    const heading = createEl(hostDoc, 'h3', 'ctm-guide-section-title');
    heading.textContent = COPY_VI.howToUseTitle || 'Hướng dẫn sử dụng';
    const stepsWrap = createEl(hostDoc, 'ol', 'ctm-guide-steps');

    let stepNum = 0;
    for (const rawStep of safeGuide.howToUse) {
      let stepTitle = '';
      let stepBody = '';
      if (typeof rawStep === 'string') {
        stepBody = rawStep.trim();
      } else if (rawStep && typeof rawStep === 'object') {
        stepTitle = String(rawStep.title || '').trim();
        stepBody = String(rawStep.body || rawStep.description || rawStep.text || '').trim();
      }
      if (!stepTitle && !stepBody) continue;
      stepNum += 1;

      const stepItem = createEl(hostDoc, 'li', 'ctm-guide-step');
      const indexBadge = createEl(hostDoc, 'span', 'ctm-guide-step-num');
      indexBadge.textContent = pad2(stepNum);

      const content = createEl(hostDoc, 'div', 'ctm-guide-step-content');
      if (stepTitle) {
        const stTitle = createEl(hostDoc, 'div', 'ctm-guide-step-title');
        stTitle.textContent = stepTitle;
        appendChildSafe(content, stTitle);
      }
      if (stepBody) {
        const stBody = createEl(hostDoc, 'p', 'ctm-guide-step-body');
        stBody.textContent = stepBody;
        appendChildSafe(content, stBody);
      }

      appendChildren(stepItem, [indexBadge, content]);
      appendChildSafe(stepsWrap, stepItem);
    }

    appendChildren(section, [heading, stepsWrap]);
    appendChildSafe(rightCol, section);
  }

  // Tips callout list
  if (Array.isArray(safeGuide?.tips) && safeGuide.tips.length > 0) {
    const section = createEl(hostDoc, 'section', 'ctm-guide-section ctm-guide-tips');
    const heading = createEl(hostDoc, 'h3', 'ctm-guide-section-title');
    heading.textContent = COPY_VI.tipsTitle || 'Lưu ý & Mẹo hay';
    const list = createEl(hostDoc, 'ul', 'ctm-guide-tips-list');

    for (const rawTip of safeGuide.tips) {
      const text = String(rawTip || '').trim();
      if (!text) continue;
      const li = createEl(hostDoc, 'li', 'ctm-guide-tip-item');
      li.textContent = text;
      appendChildSafe(list, li);
    }

    appendChildren(section, [heading, list]);
    appendChildSafe(rightCol, section);
  }

  // Compatibility note
  if (typeof safeGuide?.compatibility === 'string' && safeGuide.compatibility.trim()) {
    const compatEl = createEl(hostDoc, 'div', 'ctm-guide-compat');
    const compatLabel = createEl(hostDoc, 'strong', 'ctm-guide-compat-label');
    compatLabel.textContent = `${COPY_VI.compatTitle || 'Tương thích'}: `;
    const compatText = createEl(hostDoc, 'span', 'ctm-guide-compat-text');
    compatText.textContent = safeGuide.compatibility.trim();
    appendChildren(compatEl, [compatLabel, compatText]);
    appendChildSafe(rightCol, compatEl);
  }

  // Collapsible Technical Specs (closed by default)
  const techDetails = createEl(hostDoc, 'details', 'ctm-tech-details');
  const techSummary = createEl(hostDoc, 'summary', 'ctm-tech-summary');
  techSummary.textContent = COPY_VI.techSpecsTitle || 'Thông số kỹ thuật';
  appendChildSafe(techDetails, techSummary);

  const techBody = createEl(hostDoc, 'div', 'ctm-tech-body');

  const pillsEl = buildResourcePills(hostDoc, safeState);
  if (pillsEl) {
    appendChildSafe(techBody, pillsEl);
  }

  const requiresList = Array.isArray(safePack.requires) && safePack.requires.length > 0
    ? safePack.requires
    : (Array.isArray(manifest?.requires) ? manifest.requires : []);
  if (requiresList.length > 0) {
    const reqEl = createEl(hostDoc, 'div', 'ctm-pack-requires');
    reqEl.textContent = `Yêu cầu: ${requiresList.join(', ')}`;
    appendChildSafe(techBody, reqEl);
  }

  const compatNotes = Array.isArray(manifest?.compatNotes) ? manifest.compatNotes : [];
  if (compatNotes.length > 0) {
    const notesWrap = createEl(hostDoc, 'div', 'ctm-compat-notes');
    const notesTitle = createEl(hostDoc, 'div', 'ctm-compat-notes-title');
    notesTitle.textContent = COPY_VI.compatNotesTitle || 'Ghi chú tương thích';
    const notesList = createEl(hostDoc, 'ul', 'ctm-compat-notes-list');

    for (const rawNote of compatNotes) {
      const { date, summary } = formatCompatNote(rawNote);
      if (!date && !summary) continue;
      const li = createEl(hostDoc, 'li', 'ctm-compat-note-item');
      li.textContent = date ? `[${date}] ${summary}` : summary;
      appendChildSafe(notesList, li);
    }

    appendChildren(notesWrap, [notesTitle, notesList]);
    appendChildSafe(techBody, notesWrap);
  }

  appendChildSafe(techDetails, techBody);
  appendChildSafe(rightCol, techDetails);

  appendChildren(layout, [leftCol, rightCol]);
  appendChildSafe(root, layout);

  return root;
}

// --- ui.mjs ---
/**
 * Giao diện chính Shadow DOM cho Tinh Bàn Astaria (Manager v1.1.0).
 * Kiến trúc 2 tầng: Thư viện Thẻ Bài 5:7 (Gallery Grid) -> Phòng Trưng Bày Chi Tiết (Detail Showcase).
 * Tuyệt đối không chứa ký tự Hán tự/CJK trong tệp này.
 */

const UI_VALID_TAB_IDS = ['system_core', 'extension', 'event', 'character', 'dark_tech'];
const GOOGLE_FONTS_LINK_ID = 'ctm-google-fonts';
const FULLSCREEN_STORAGE_KEY = 'ctm:ui:fullscreen:v1';
const CARD_SIZE_STORAGE_KEY = 'ctm:ui:card-size:v1';
const VALID_CARD_SIZES = ['sm', 'md', 'lg'];
const DEFAULT_CARD_SIZE = 'lg';
const VALID_VIEW_MODES = ['grid', 'slide'];
const VALID_THEME_IDS = new Set(
  (Array.isArray(UI_THEMES) ? UI_THEMES : []).map((item) => item?.id).filter(Boolean)
);

const UI_FALLBACK_COPY = {
  statusLocked: 'Đã khóa',
  lockedAction: 'Đã khóa',
  lockedConflictHintPrefix: 'Đang khóa do gói tương khắc đang bật:',
  lockedConflictHintSuffix: 'Vui lòng tắt gói đang bật trước khi chọn gói này.',
  exclusiveGroupDefaultHint: 'Nhóm độc quyền — chỉ được bật 1 gói tại cùng một thời điểm.',
  searchPlaceholder: 'Tìm nhanh gói DLC theo tên, mã hoặc mô tả...',
  filterAll: 'Tất cả',
  filterEnabled: 'Đang bật',
  filterDisabled: 'Chưa bật',
  emptySystemCore:
    'Chưa có gói DLC Lõi Hệ Thống nào trong danh mục. Các gói Lõi mới (như Lõi Chân Vương) sẽ tự động xuất hiện tại đây khi được đăng ký.',
  emptyTab: 'Chưa có gói DLC nào trong mục này.',
  emptyFilter: 'Không có gói DLC nào khớp từ khóa hoặc bộ lọc hiện tại.',
  themeLabel: 'Giao diện',
  localizationCredit:
    'Phiên bản bản địa hóa (Việt hóa) của Thiên Chương Định Mệnh.',
  discordLinkLabel: 'Discord Cộng Đồng',
};

// Lớp CSS bổ trợ đồng bộ tên class giữa detail-view.mjs và themes.mjs
const DETAIL_COMPAT_STYLES = `
.ctm-detail-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.ctm-detail-right {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.ctm-detail-topbar-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.ctm-detail-tab-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--ctm-accent-soft);
  border: 1px solid var(--ctm-border);
  color: var(--ctm-accent-bright);
}

.ctm-detail-zoom-hint {
  margin: 0;
  font-size: 11.5px;
  color: var(--ctm-muted);
  text-align: center;
}

.ctm-btn-nav {
  padding: 6px 11px;
  font-size: 12px;
}

.ctm-tier-badge {
  border-color: var(--ctm-border-strong);
  background: var(--ctm-accent-soft);
  color: var(--ctm-accent-bright);
}

.ctm-guide-bullet {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--ctm-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ctm-guide-highlight-text {
  min-width: 0;
}

.ctm-guide-step-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1 1 auto;
}

.ctm-guide-step-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ctm-text);
  line-height: 1.4;
}

.ctm-guide-step-body {
  margin: 0;
  font-size: 13px;
  line-height: 1.56;
  color: var(--ctm-text-body);
}

.ctm-guide-tips-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ctm-guide-tip-item {
  line-height: 1.54;
}

.ctm-guide-compat-label {
  color: var(--ctm-accent-bright);
  font-weight: 600;
}

.ctm-guide-compat-text {
  color: var(--ctm-text-body);
}

.ctm-tech-body {
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px solid var(--ctm-border-subtle);
}

.ctm-compat-notes-title {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ctm-accent-bright);
  margin-bottom: 6px;
}

.ctm-compat-notes-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ctm-compat-note-item {
  font-size: 12px;
  line-height: 1.5;
  color: var(--ctm-muted);
}

.ctm-inline-svg {
  display: block;
  flex-shrink: 0;
}
`;

function uiText(key) {
  if (COPY_VI && typeof COPY_VI[key] === 'string' && COPY_VI[key]) {
    return COPY_VI[key];
  }
  return UI_FALLBACK_COPY[key] || '';
}

function resolveHostDocument() {
  try {
    if (typeof window !== 'undefined' && window.parent && window.parent.document && window.parent.document.body) {
      return window.parent.document;
    }
  } catch (_) {
    // Cross-origin parent fallback
  }
  if (typeof document !== 'undefined') {
    return document;
  }
  return null;
}

function formatLogTime(date) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function readStoredActiveTab(defaultTab) {
  const fallback = UI_VALID_TAB_IDS.includes(defaultTab) ? defaultTab : 'extension';
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.getItem === 'function') {
      const saved = storage.getItem(TAB_STORAGE_KEY);
      if (typeof saved === 'string' && UI_VALID_TAB_IDS.includes(saved.trim())) {
        return saved.trim();
      }
    }
  } catch (_) {
    // Ignore localStorage access error
  }
  return fallback;
}

function writeStoredActiveTab(tabId) {
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.setItem === 'function') {
      storage.setItem(TAB_STORAGE_KEY, tabId);
    }
  } catch (_) {
    // Ignore localStorage write error
  }
}

function isValidThemeId(themeId) {
  return typeof themeId === 'string' && VALID_THEME_IDS.has(themeId.trim());
}

function readStoredTheme(defaultThemeId) {
  const fallback = isValidThemeId(defaultThemeId) ? defaultThemeId : 'astrolabe';
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.getItem === 'function') {
      const saved = storage.getItem(THEME_STORAGE_KEY);
      if (typeof saved === 'string' && isValidThemeId(saved)) {
        return saved.trim();
      }
    }
  } catch (_) {
    // Ignore localStorage access error
  }
  return fallback;
}

function writeStoredTheme(themeId) {
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.setItem === 'function') {
      storage.setItem(THEME_STORAGE_KEY, themeId);
    }
  } catch (_) {
    // Ignore localStorage write error
  }
}

function loadFullscreenPreference() {
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.getItem === 'function') {
      return storage.getItem(FULLSCREEN_STORAGE_KEY) === 'true';
    }
  } catch (_) {
    // Ignore localStorage access error
  }
  return false;
}

function saveFullscreenPreference(enabled) {
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.setItem === 'function') {
      storage.setItem(FULLSCREEN_STORAGE_KEY, enabled ? 'true' : 'false');
    }
  } catch (_) {
    // Ignore localStorage write error
  }
}

function loadCardSizePreference() {
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.getItem === 'function') {
      const saved = String(storage.getItem(CARD_SIZE_STORAGE_KEY) || '').trim();
      if (VALID_CARD_SIZES.includes(saved)) {
        return saved;
      }
    }
  } catch (_) {
    // Ignore localStorage access error
  }
  return DEFAULT_CARD_SIZE;
}

function saveCardSizePreference(size) {
  const safeSize = VALID_CARD_SIZES.includes(size) ? size : DEFAULT_CARD_SIZE;
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.setItem === 'function') {
      storage.setItem(CARD_SIZE_STORAGE_KEY, safeSize);
    }
  } catch (_) {
    // Ignore localStorage write error
  }
}

function loadViewModePreference() {
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.getItem === 'function') {
      const saved = String(storage.getItem(VIEW_MODE_STORAGE_KEY) || '').trim();
      if (VALID_VIEW_MODES.includes(saved)) {
        return saved;
      }
    }
  } catch (_) {
    // Ignore localStorage access error
  }
  return DEFAULT_VIEW_MODE;
}

function saveViewModePreference(mode) {
  const safeMode = VALID_VIEW_MODES.includes(mode) ? mode : DEFAULT_VIEW_MODE;
  try {
    const storage = globalThis?.localStorage;
    if (storage && typeof storage.setItem === 'function') {
      storage.setItem(VIEW_MODE_STORAGE_KEY, safeMode);
    }
  } catch (_) {
    // Ignore localStorage write error
  }
}

function getSettingsIconSvg() {
  return [
    '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '<circle cx="8" cy="8" r="2.2"/>',
    '<path d="M8 1.6v1.5M8 12.9v1.5M2.6 4.9l1.3.75M12.1 10.35l1.3.75M2.6 11.1l1.3-.75M12.1 5.65l1.3-.75M1.6 8h1.5M12.9 8h1.5"/>',
    '<circle cx="8" cy="8" r="4.9" stroke-dasharray="1.8 1.9" opacity="0.65"/>',
    '</svg>',
  ].join('');
}

function getUpdateIconSvg() {
  return [
    '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '<path d="M13.5 8a5.5 5.5 0 1 1-1.45-3.72"/>',
    '<path d="M13.5 2.5v2.7h-2.7"/>',
    '</svg>',
  ].join('');
}

function formatCheckedAtTime(isoString) {
  if (!isoString) return '';
  try {
    const dt = new Date(isoString);
    if (Number.isNaN(dt.getTime())) return '';
    return formatLogTime(dt);
  } catch (_) {
    return '';
  }
}

function getExpandIconSvg() {
  return [
    '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '<path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/>',
    '<path d="M2.5 2.5L6.2 6.2M13.5 2.5L9.8 6.2M13.5 13.5L9.8 9.8M2.5 13.5L6.2 9.8"/>',
    '</svg>',
  ].join('');
}

function getCollapseIconSvg() {
  return [
    '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '<path d="M6.2 2.5V6.2H2.5M9.8 2.5V6.2h3.7M13.5 9.8H9.8v3.7M2.5 9.8h3.7v3.7"/>',
    '<path d="M6.2 6.2L2.5 2.5M9.8 6.2L13.5 2.5M9.8 9.8L13.5 13.5M6.2 9.8L2.5 13.5"/>',
    '</svg>',
  ].join('');
}

function toggleElementClass(el, className, active) {
  if (!el) return;
  if (el.classList && typeof el.classList.toggle === 'function') {
    el.classList.toggle(className, Boolean(active));
    return;
  }
  const current = String(el.className || '')
    .split(/\s+/)
    .filter(Boolean)
    .filter((name) => name !== className);
  if (active) {
    current.push(className);
  }
  el.className = current.join(' ');
}

function injectGoogleFonts(doc) {
  if (!doc || !doc.head || typeof doc.getElementById !== 'function') return;
  if (doc.getElementById(GOOGLE_FONTS_LINK_ID)) return;
  try {
    const link = doc.createElement('link');
    link.id = GOOGLE_FONTS_LINK_ID;
    link.setAttribute('id', GOOGLE_FONTS_LINK_ID);
    link.setAttribute('rel', 'stylesheet');
    link.setAttribute('href', GOOGLE_FONTS_URL);
    if ('rel' in link) link.rel = 'stylesheet';
    if ('href' in link) link.href = GOOGLE_FONTS_URL;
    doc.head.appendChild(link);
  } catch (_) {
    // Ignore font injection errors in restricted or mock DOM environments
  }
}

function isEditableEventTarget(event) {
  const target = event?.target;
  const tag = String(target?.tagName || '').toUpperCase();
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
    return true;
  }
  return Boolean(target?.isContentEditable);
}

function describeAssetSource(url) {
  const raw = String(url || '').trim().toLowerCase();
  if (!raw) {
    return '';
  }
  if (raw.includes('.pages.dev')) {
    return COPY_VI.sourceCloudflare || 'Cloudflare Pages (Trực tuyến)';
  }
  if (raw.includes('.github.io')) {
    return COPY_VI.sourceGithubPages || 'GitHub Pages (Dự phòng)';
  }
  if (raw.includes('127.0.0.1') || raw.includes('localhost')) {
    return COPY_VI.sourceLocal || 'Máy chủ cục bộ';
  }
  return COPY_VI.sourceCustom || 'Nguồn tùy chỉnh';
}

function getPackId(pack) {
  return String(pack?.id || pack?.key || '');
}

/**
 * Chuẩn hóa tab của gói DLC về 1 trong 5 tab hợp lệ.
 */
function resolvePackTab(pack) {
  return resolveTabId(pack);
}

/**
 * Trả về danh sách các gói tương khắc đang bật/partial xung đột với `pack`.
 */
function resolveUiExclusiveConflicts(pack, packs = [], packStates = {}) {
  if (!pack || typeof pack !== 'object') {
    return [];
  }
  const list = Array.isArray(packs) ? packs : [];
  const states = packStates && typeof packStates === 'object' ? packStates : {};
  const exclusiveIds = collectExclusivePackIds({
    packEntry: pack,
    registry: { packs: list },
  });

  const conflicts = [];
  for (const exId of exclusiveIds) {
    const status = states[exId]?.status || 'disabled';
    if (status === 'enabled' || status === 'partial') {
      const match = list.find((p) => getPackId(p) === exId);
      conflicts.push({
        id: exId,
        name: String(match?.name || exId),
        status,
      });
    }
  }
  return conflicts;
}

function createManagerUi(callbacks = {}) {
  const {
    onClose = null,
    onRefresh = null,
    onTogglePack = null,
    onSyncPack = null,
    onSelectWorldbook = null,
    onCheckUpdates = null,
    onUpdatePack = null,
    onUpdateAllPacks = null,
    onUpdateManager = null,
  } = callbacks;

  const state = {
    open: false,
    loading: false,
    busyPackId: null,
    error: '',
    version: MANAGER_VERSION,
    activeRoot: '',
    registry: null,
    worldbooks: [],
    selectedWorldbook: '',
    packStates: {},
    guides: {},
    manifests: {},
    logs: [],
    logCollapsed: true,
    hasUnreadLogError: false,
    activeTab: readStoredActiveTab(DEFAULT_ACTIVE_TAB),
    theme: readStoredTheme(DEFAULT_THEME_ID),
    fullscreen: loadFullscreenPreference(),
    settingsOpen: false,
    cardSize: loadCardSizePreference(),
    viewMode: loadViewModePreference(),
    slideIndexByTab: {},
    searchQuery: '',
    statusFilter: 'all',
    selectedPackId: null,
    navDirection: 'open',
    lightboxOpen: false,
    updateStatus: null,
    checkingUpdates: false,
    updatingManager: false,
    updatingAllPacks: false,
    lastUpdateMessage: '',
  };

  let hostEl = null;
  let shadowRoot = null;
  let hostDoc = null;
  let keydownHandler = null;
  let els = null;
  let activeSlideController = null;

  function disposeSlideController() {
    if (activeSlideController) {
      activeSlideController.dispose();
      activeSlideController = null;
    }
  }

  function canUseSlideForTab(tabId, visibleCount) {
    return tabId !== 'system_core' && Number(visibleCount) >= SLIDE_MIN_PACKS;
  }

  function isEffectiveSlideMode(activeTabId, visibleCount) {
    return state.viewMode === 'slide' && canUseSlideForTab(activeTabId, visibleCount);
  }

  function setSlideModeClasses(enabled) {
    if (!els) return;
    toggleElementClass(els.body, 'is-slide-mode', Boolean(enabled));
    toggleElementClass(els.packList, 'is-slide-mode', Boolean(enabled));
  }

  function getOrderedTabs() {
    const fallbackTabs = Array.isArray(CTM_TABS) && CTM_TABS.length > 0
      ? CTM_TABS
      : [
          { id: 'system_core', label: 'Lõi Hệ Thống', description: '', order: 1 },
          { id: 'extension', label: 'Mở Rộng', description: '', order: 2 },
          { id: 'event', label: 'Sự Kiện', description: '', order: 3 },
          { id: 'character', label: 'Nhân Vật', description: '', order: 4 },
          { id: 'dark_tech', label: 'Công Nghệ Đen', description: '', order: 5 },
        ];
    const rawTabs = Array.isArray(state.registry?.tabs) && state.registry.tabs.length > 0
      ? state.registry.tabs
      : fallbackTabs;
    return rawTabs
      .slice()
      .sort((a, b) => Number(a?.order ?? 999) - Number(b?.order ?? 999));
  }

  function ensureActiveTab(tabs) {
    if (tabs.some((tab) => tab.id === state.activeTab)) {
      return state.activeTab;
    }
    const fallback = tabs.find((tab) => tab.id === DEFAULT_ACTIVE_TAB)?.id
      || tabs[0]?.id
      || 'extension';
    state.activeTab = fallback;
    return fallback;
  }

  function getAllPacks() {
    return Array.isArray(state.registry?.packs) ? state.registry.packs : [];
  }

  function getTabPacks(allPacks, activeTabId) {
    return allPacks
      .filter((pack) => resolvePackTab(pack) === activeTabId)
      .sort((a, b) => {
        const orderDiff = Number(a?.sortOrder ?? 999) - Number(b?.sortOrder ?? 999);
        if (orderDiff !== 0) return orderDiff;
        return String(a?.name || a?.id || '').localeCompare(String(b?.name || b?.id || ''), 'vi');
      });
  }

  function getVisibleTabPacks(allPacks, activeTabId) {
    const tabPacks = getTabPacks(allPacks, activeTabId);
    const query = String(state.searchQuery || '').trim().toLowerCase();
    const guidesMap = state.guides && typeof state.guides === 'object' ? state.guides : {};
    const packStatesMap = state.packStates && typeof state.packStates === 'object' ? state.packStates : {};

    return tabPacks.filter((pack) => {
      const packId = getPackId(pack);
      const status = packStatesMap[packId]?.status || 'disabled';
      if (state.statusFilter === 'enabled' && status !== 'enabled') {
        return false;
      }
      if (state.statusFilter === 'disabled' && status === 'enabled') {
        return false;
      }
      if (!query) {
        return true;
      }
      const guide = guidesMap[packId];
      const haystack = [
        pack.name,
        pack.id,
        pack.key,
        pack.category,
        pack.summary,
        guide?.tagline,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }

  function getActiveDetailContext() {
    if (!state.selectedPackId) return null;
    const allPacks = getAllPacks();
    const selectedPack = allPacks.find((p) => getPackId(p) === state.selectedPackId);
    if (!selectedPack) return null;
    const tabs = getOrderedTabs();
    const activeTabId = ensureActiveTab(tabs);
    const visiblePacks = getVisibleTabPacks(allPacks, activeTabId);
    const visibleIndex = visiblePacks.findIndex((p) => getPackId(p) === state.selectedPackId);
    const navList = visibleIndex >= 0 ? visiblePacks : [selectedPack];
    const navIndex = visibleIndex >= 0 ? visibleIndex : 0;
    return { allPacks, selectedPack, navList, navIndex };
  }

  function applyTheme() {
    const safeTheme = isValidThemeId(state.theme) ? state.theme : (DEFAULT_THEME_ID || 'astrolabe');
    state.theme = safeTheme;
    if (hostEl && typeof hostEl.setAttribute === 'function') {
      hostEl.setAttribute('data-theme', safeTheme);
    }
    if (els && els.backdrop && typeof els.backdrop.setAttribute === 'function') {
      els.backdrop.setAttribute('data-theme', safeTheme);
    }
    if (els && els.themeButtons) {
      for (const [themeId, btn] of Object.entries(els.themeButtons)) {
        const isActive = themeId === safeTheme;
        btn.className = isActive ? 'ctm-theme-btn is-active' : 'ctm-theme-btn';
        btn.setAttribute('aria-pressed', String(isActive));
      }
    }
  }

  function setTheme(themeId) {
    if (!isValidThemeId(themeId) || state.theme === themeId) return;
    state.theme = themeId;
    writeStoredTheme(themeId);
    applyTheme();
  }

  function applyFullscreen() {
    if (!els) return;
    const isFs = Boolean(state.fullscreen);
    toggleElementClass(els.backdrop, 'is-fullscreen', isFs);
    toggleElementClass(els.modal, 'is-fullscreen', isFs);
    if (els.backdrop && typeof els.backdrop.setAttribute === 'function') {
      els.backdrop.setAttribute('data-fullscreen', isFs ? 'true' : 'false');
    }
    if (els.expandBtn) {
      toggleElementClass(els.expandBtn, 'is-active', isFs);
      els.expandBtn.setAttribute('aria-pressed', String(isFs));
      const label = isFs ? 'Thu gọn cửa sổ' : 'Mở rộng toàn màn hình';
      els.expandBtn.setAttribute('aria-label', label);
      els.expandBtn.setAttribute('title', label);
      els.expandBtn.title = label;
      els.expandBtn.innerHTML = isFs ? getCollapseIconSvg() : getExpandIconSvg();
    }
  }

  function setFullscreen(nextValue) {
    const isFs = Boolean(nextValue);
    state.fullscreen = isFs;
    saveFullscreenPreference(isFs);
    applyFullscreen();
  }

  function applySettingsOpen() {
    if (!els) return;
    const isOpen = Boolean(state.settingsOpen);
    if (els.settingsPanel) {
      toggleElementClass(els.settingsPanel, 'is-open', isOpen);
      els.settingsPanel.setAttribute('aria-hidden', String(!isOpen));
    }
    if (els.settingsBtn) {
      toggleElementClass(els.settingsBtn, 'is-active', isOpen);
      els.settingsBtn.setAttribute('aria-expanded', String(isOpen));
    }
  }

  function setSettingsOpen(nextValue) {
    state.settingsOpen = Boolean(nextValue);
    applySettingsOpen();
  }

  function applyCardSize() {
    const safeSize = VALID_CARD_SIZES.includes(state.cardSize) ? state.cardSize : DEFAULT_CARD_SIZE;
    state.cardSize = safeSize;
    if (!els) return;
    if (els.cardSizeButtons) {
      for (const [sizeId, btn] of Object.entries(els.cardSizeButtons)) {
        const isActive = sizeId === safeSize;
        btn.className = isActive ? 'ctm-size-btn is-active' : 'ctm-size-btn';
        btn.setAttribute('aria-pressed', String(isActive));
      }
    }
    if (els.packList && typeof els.packList.querySelectorAll === 'function') {
      const grids = els.packList.querySelectorAll('.ctm-gallery-grid');
      for (const grid of grids) {
        grid.setAttribute('data-card-size', safeSize);
      }
    }
  }

  function setCardSize(size) {
    const nextSize = String(size || '').trim();
    if (!VALID_CARD_SIZES.includes(nextSize)) return;
    state.cardSize = nextSize;
    saveCardSizePreference(nextSize);
    applyCardSize();
  }

  function getCardSize() {
    return VALID_CARD_SIZES.includes(state.cardSize) ? state.cardSize : DEFAULT_CARD_SIZE;
  }

  function applyViewModeControls(activeTabId, visibleCount) {
    if (!els) return;
    const canSlide = canUseSlideForTab(activeTabId, visibleCount);
    const effectiveSlide = isEffectiveSlideMode(activeTabId, visibleCount);

    if (els.viewModeButtons) {
      const gridBtn = els.viewModeButtons.grid;
      if (gridBtn) {
        const isGridActive = !effectiveSlide;
        gridBtn.className = isGridActive ? 'ctm-view-btn is-active' : 'ctm-view-btn';
        gridBtn.setAttribute('aria-pressed', String(isGridActive));
      }

      const slideBtn = els.viewModeButtons.slide;
      if (slideBtn) {
        const isSlideActive = effectiveSlide;
        slideBtn.className = isSlideActive ? 'ctm-view-btn is-active' : 'ctm-view-btn';
        slideBtn.setAttribute('aria-pressed', String(isSlideActive));
        slideBtn.disabled = !canSlide;
        if (!canSlide) {
          slideBtn.setAttribute('disabled', 'disabled');
          const hint = activeTabId === 'system_core'
            ? (COPY_VI.slideDisabledCoreHint || 'Tab Lõi Hệ Thống hiện ít thẻ — tự dùng chế độ Lưới')
            : (COPY_VI.slideDisabledFewHint || 'Cần ít nhất 3 thẻ để dùng chế độ Slide');
          slideBtn.setAttribute('title', hint);
          slideBtn.title = hint;
        } else {
          if (typeof slideBtn.removeAttribute === 'function') {
            slideBtn.removeAttribute('disabled');
          }
          const slideTitle = COPY_VI.viewModeSlide || 'Slide';
          slideBtn.setAttribute('title', slideTitle);
          slideBtn.title = slideTitle;
        }
      }
    }

    if (els.sizeSwitcher && els.sizeSwitcher.style) {
      els.sizeSwitcher.style.display = effectiveSlide ? 'none' : '';
    }
  }

  function setViewMode(mode) {
    const nextMode = String(mode || '').trim();
    if (!VALID_VIEW_MODES.includes(nextMode)) return;
    state.viewMode = nextMode;
    saveViewModePreference(nextMode);
    if (els) {
      renderToolbar();
      if (!state.selectedPackId) {
        renderMainContent();
        scrollBodyTop();
      }
    }
  }

  function getViewMode() {
    return VALID_VIEW_MODES.includes(state.viewMode) ? state.viewMode : DEFAULT_VIEW_MODE;
  }

  function scrollBodyTop() {
    if (els && els.body) {
      els.body.scrollTop = 0;
    }
  }

  function openDetail(packId) {
    state.selectedPackId = String(packId || '');
    state.navDirection = 'open';
    renderToolbar();
    renderMainContent();
    scrollBodyTop();
  }

  function backToGallery() {
    if (!state.selectedPackId) return;
    const prevPackId = state.selectedPackId;
    const tabs = getOrderedTabs();
    const activeTabId = ensureActiveTab(tabs);
    const visiblePacks = getVisibleTabPacks(getAllPacks(), activeTabId);
    const matchIdx = visiblePacks.findIndex((p) => getPackId(p) === prevPackId);
    if (matchIdx >= 0) {
      state.slideIndexByTab[activeTabId] = matchIdx;
    }
    state.selectedPackId = null;
    state.navDirection = 'open';
    renderToolbar();
    renderMainContent();
    scrollBodyTop();
  }

  function navigateDetail(step) {
    const ctx = getActiveDetailContext();
    if (!ctx || ctx.navList.length <= 1) return;
    const len = ctx.navList.length;
    const nextIdx = (ctx.navIndex + step + len) % len;
    const nextPack = ctx.navList[nextIdx];
    const nextId = getPackId(nextPack);
    if (!nextId) return;
    state.navDirection = step < 0 ? 'prev' : 'next';
    state.selectedPackId = nextId;
    renderMainContent();
    scrollBodyTop();
  }

  function ensureMounted() {
    if (hostEl && shadowRoot) return true;
    hostDoc = resolveHostDocument();
    if (!hostDoc || !hostDoc.body) return false;

    injectGoogleFonts(hostDoc);

    const existing = typeof hostDoc.getElementById === 'function'
      ? hostDoc.getElementById(HOST_CONTAINER_ID)
      : null;
    if (existing) {
      existing.remove();
    }

    hostEl = hostDoc.createElement('div');
    hostEl.id = HOST_CONTAINER_ID;
    hostEl.setAttribute('data-theme', state.theme);
    shadowRoot = hostEl.attachShadow({ mode: 'open' });

    const styleEl = hostDoc.createElement('style');
    styleEl.textContent = `${UI_STYLES}\n${DETAIL_COMPAT_STYLES}`;

    const backdrop = hostDoc.createElement('div');
    backdrop.className = 'ctm-backdrop';
    backdrop.setAttribute('data-theme', state.theme);
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        close();
      }
    });

    const modal = hostDoc.createElement('div');
    modal.className = 'ctm-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', MANAGER_NAME);

    // Header
    const header = hostDoc.createElement('div');
    header.className = 'ctm-header';

    const titleWrap = hostDoc.createElement('div');
    titleWrap.className = 'ctm-title-wrap';

    const brandMark = hostDoc.createElement('span');
    brandMark.className = 'ctm-brand-mark';
    brandMark.setAttribute('aria-hidden', 'true');
    brandMark.innerHTML = getBrandMarkSvg();

    const titleStack = hostDoc.createElement('div');
    titleStack.className = 'ctm-title-stack';

    const titleRow = hostDoc.createElement('div');
    titleRow.className = 'ctm-title-row';

    const title = hostDoc.createElement('h2');
    title.className = 'ctm-title';
    title.textContent = MANAGER_NAME;

    const versionBadge = hostDoc.createElement('span');
    versionBadge.className = 'ctm-version-badge';

    const overviewChip = hostDoc.createElement('span');
    overviewChip.className = 'ctm-overview-chip';
    overviewChip.textContent = '0/0 đang bật';

    titleRow.appendChild(title);
    titleRow.appendChild(versionBadge);
    titleRow.appendChild(overviewChip);

    const subtitle = hostDoc.createElement('span');
    subtitle.className = 'ctm-subtitle';
    subtitle.textContent = `${MANAGER_SUBTITLE} · Phiên bản bản địa hóa (Việt hóa)`;

    titleStack.appendChild(titleRow);
    titleStack.appendChild(subtitle);

    titleWrap.appendChild(brandMark);
    titleWrap.appendChild(titleStack);

    // Header actions: 3-Theme Switcher + Close button
    const headerActions = hostDoc.createElement('div');
    headerActions.className = 'ctm-header-actions';

    const themeSwitcher = hostDoc.createElement('div');
    themeSwitcher.className = 'ctm-theme-switcher';
    themeSwitcher.setAttribute('role', 'group');
    themeSwitcher.setAttribute('aria-label', uiText('themeLabel'));

    const themeButtons = {};
    const themeList = Array.isArray(UI_THEMES) ? UI_THEMES : [];
    for (const themeItem of themeList) {
      if (!themeItem || !themeItem.id) continue;
      const tBtn = hostDoc.createElement('button');
      tBtn.type = 'button';
      tBtn.className = 'ctm-theme-btn';
      tBtn.setAttribute('data-theme-btn', themeItem.id);
      tBtn.setAttribute('title', themeItem.label || themeItem.id);
      tBtn.title = themeItem.label || themeItem.id;
      tBtn.setAttribute('aria-pressed', String(state.theme === themeItem.id));
      tBtn.textContent = themeItem.shortLabel || themeItem.label || themeItem.id;
      tBtn.addEventListener('click', () => {
        setTheme(themeItem.id);
      });
      themeButtons[themeItem.id] = tBtn;
      themeSwitcher.appendChild(tBtn);
    }

    const checkUpdateBtn = hostDoc.createElement('button');
    checkUpdateBtn.type = 'button';
    checkUpdateBtn.className = 'ctm-update-btn';
    checkUpdateBtn.setAttribute('data-check-update-btn', '');
    checkUpdateBtn.setAttribute('aria-label', COPY_VI.checkUpdates || 'Kiểm tra cập nhật');
    checkUpdateBtn.setAttribute('title', COPY_VI.checkUpdates || 'Kiểm tra cập nhật');
    checkUpdateBtn.title = COPY_VI.checkUpdates || 'Kiểm tra cập nhật';
    checkUpdateBtn.innerHTML = getUpdateIconSvg();
    const checkUpdateCount = hostDoc.createElement('span');
    checkUpdateCount.className = 'ctm-update-btn-count';
    checkUpdateCount.style.display = 'none';
    checkUpdateBtn.appendChild(checkUpdateCount);
    checkUpdateBtn.addEventListener('click', () => {
      if (checkUpdateBtn.disabled) return;
      if (typeof onCheckUpdates === 'function') {
        onCheckUpdates();
      }
    });

    const settingsBtn = hostDoc.createElement('button');
    settingsBtn.type = 'button';
    settingsBtn.className = 'ctm-settings-btn';
    settingsBtn.setAttribute('data-settings-btn', '');
    settingsBtn.setAttribute('aria-label', 'Cấu hình nguồn & Worldbook');
    settingsBtn.setAttribute('title', 'Cấu hình nguồn & Worldbook');
    settingsBtn.title = 'Cấu hình nguồn & Worldbook';
    settingsBtn.setAttribute('aria-expanded', 'false');
    settingsBtn.innerHTML = getSettingsIconSvg();
    settingsBtn.addEventListener('click', (event) => {
      if (event && typeof event.stopPropagation === 'function') {
        event.stopPropagation();
      }
      setSettingsOpen(!state.settingsOpen);
    });

    const expandBtn = hostDoc.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = 'ctm-expand-btn';
    expandBtn.setAttribute('data-fullscreen-btn', '');
    expandBtn.addEventListener('click', () => {
      setFullscreen(!state.fullscreen);
    });

    const closeBtn = hostDoc.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ctm-close-btn';
    closeBtn.setAttribute('aria-label', COPY_VI.closeLabel || 'Đóng');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => close());

    headerActions.appendChild(themeSwitcher);
    headerActions.appendChild(checkUpdateBtn);
    headerActions.appendChild(settingsBtn);
    headerActions.appendChild(expandBtn);
    headerActions.appendChild(closeBtn);
    header.appendChild(titleWrap);
    header.appendChild(headerActions);

    // Collapsible Settings Panel (Server Source, Target Worldbook, Refresh Catalog)
    const settingsPanel = hostDoc.createElement('div');
    settingsPanel.className = 'ctm-settings-panel';
    settingsPanel.setAttribute('data-settings-panel', '');
    settingsPanel.setAttribute('role', 'region');
    settingsPanel.setAttribute('aria-label', 'Cấu hình nguồn & Worldbook');
    settingsPanel.setAttribute('aria-hidden', 'true');
    settingsPanel.addEventListener('click', (event) => {
      if (event && typeof event.stopPropagation === 'function') {
        event.stopPropagation();
      }
    });

    const settingsHeader = hostDoc.createElement('div');
    settingsHeader.className = 'ctm-settings-header';

    const settingsTitle = hostDoc.createElement('h3');
    settingsTitle.className = 'ctm-settings-title';
    settingsTitle.textContent = 'Cấu hình nguồn & Worldbook';

    const settingsCloseBtn = hostDoc.createElement('button');
    settingsCloseBtn.type = 'button';
    settingsCloseBtn.className = 'ctm-settings-close';
    settingsCloseBtn.setAttribute('aria-label', 'Đóng cấu hình');
    settingsCloseBtn.textContent = '×';
    settingsCloseBtn.addEventListener('click', () => {
      setSettingsOpen(false);
    });

    settingsHeader.appendChild(settingsTitle);
    settingsHeader.appendChild(settingsCloseBtn);

    const envField = hostDoc.createElement('div');
    envField.className = 'ctm-settings-field';
    const envLabel = hostDoc.createElement('span');
    envLabel.className = 'ctm-env-label';
    envLabel.textContent = `${COPY_VI.serverSourceLabel || 'Nguồn máy chủ'}:`;
    const envRoot = hostDoc.createElement('span');
    envRoot.className = 'ctm-env-root';
    envField.appendChild(envLabel);
    envField.appendChild(envRoot);

    const wbWrap = hostDoc.createElement('label');
    wbWrap.className = 'ctm-wb-wrap';
    const wbLabel = hostDoc.createElement('span');
    wbLabel.className = 'ctm-env-label';
    wbLabel.textContent = `${COPY_VI.targetWorldbookLabel || 'Worldbook đích'}:`;
    const wbSelect = hostDoc.createElement('select');
    wbSelect.className = 'ctm-select';
    wbSelect.addEventListener('change', () => {
      state.selectedWorldbook = wbSelect.value;
      if (typeof onSelectWorldbook === 'function') {
        onSelectWorldbook(wbSelect.value);
      }
    });
    wbWrap.appendChild(wbLabel);
    wbWrap.appendChild(wbSelect);

    const settingsUpdateRow = hostDoc.createElement('div');
    settingsUpdateRow.className = 'ctm-settings-update-row';
    const settingsUpdateStatus = hostDoc.createElement('span');
    settingsUpdateStatus.className = 'ctm-settings-update-status';
    const settingsUpdateTime = hostDoc.createElement('span');
    settingsUpdateTime.className = 'ctm-settings-update-time';
    settingsUpdateTime.style.display = 'none';
    settingsUpdateRow.appendChild(settingsUpdateStatus);
    settingsUpdateRow.appendChild(settingsUpdateTime);

    const settingsActions = hostDoc.createElement('div');
    settingsActions.className = 'ctm-settings-actions';
    const settingsCheckUpdateBtn = hostDoc.createElement('button');
    settingsCheckUpdateBtn.type = 'button';
    settingsCheckUpdateBtn.className = 'ctm-btn';
    settingsCheckUpdateBtn.setAttribute('data-settings-check-update-btn', '');
    settingsCheckUpdateBtn.textContent = COPY_VI.checkUpdates || 'Kiểm tra cập nhật';
    settingsCheckUpdateBtn.addEventListener('click', () => {
      if (settingsCheckUpdateBtn.disabled) return;
      if (typeof onCheckUpdates === 'function') {
        onCheckUpdates();
      }
    });
    const refreshBtn = hostDoc.createElement('button');
    refreshBtn.type = 'button';
    refreshBtn.className = 'ctm-btn';
    refreshBtn.textContent = COPY_VI.refreshCatalog || 'Tải lại danh mục';
    refreshBtn.addEventListener('click', () => {
      if (typeof onRefresh === 'function') {
        onRefresh();
      }
    });
    settingsActions.appendChild(settingsCheckUpdateBtn);
    settingsActions.appendChild(refreshBtn);

    settingsPanel.appendChild(settingsHeader);
    settingsPanel.appendChild(envField);
    settingsPanel.appendChild(wbWrap);
    settingsPanel.appendChild(settingsUpdateRow);
    settingsPanel.appendChild(settingsActions);

    modal.addEventListener('click', (event) => {
      if (!state.settingsOpen) return;
      const target = event?.target;
      if (settingsPanel.contains && settingsPanel.contains(target)) return;
      if (settingsBtn.contains && settingsBtn.contains(target)) return;
      if (target === settingsPanel || target === settingsBtn) return;
      setSettingsOpen(false);
    });

    // Tabs bar
    const tabsBar = hostDoc.createElement('div');
    tabsBar.className = 'ctm-tabs-bar';
    tabsBar.setAttribute('role', 'tablist');

    // Toolbar (persistent outside body so search input never loses focus; hidden in Detail Showcase)
    const toolbar = hostDoc.createElement('div');
    toolbar.className = 'ctm-toolbar';

    const toolbarRow = hostDoc.createElement('div');
    toolbarRow.className = 'ctm-toolbar-row';

    const searchWrap = hostDoc.createElement('div');
    searchWrap.className = 'ctm-search-wrap';

    const searchInput = hostDoc.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'ctm-search-input';
    searchInput.setAttribute('data-role', 'search-input');
    searchInput.placeholder = uiText('searchPlaceholder');

    const searchClearBtn = hostDoc.createElement('button');
    searchClearBtn.type = 'button';
    searchClearBtn.className = 'ctm-search-clear';
    searchClearBtn.setAttribute('aria-label', 'Xóa tìm kiếm');
    searchClearBtn.textContent = '×';

    searchInput.addEventListener('input', () => {
      state.searchQuery = searchInput.value || '';
      searchClearBtn.style.display = state.searchQuery.length > 0 ? 'inline-flex' : 'none';
      if (!state.selectedPackId) {
        renderToolbar();
        renderMainContent();
      }
    });

    searchClearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      searchInput.value = '';
      searchClearBtn.style.display = 'none';
      if (!state.selectedPackId) {
        renderToolbar();
        renderMainContent();
      }
      try {
        if (typeof searchInput.focus === 'function') {
          searchInput.focus();
        }
      } catch (_) {
        // Ignore focus error in headless/mock DOM
      }
    });

    searchWrap.appendChild(searchInput);
    searchWrap.appendChild(searchClearBtn);

    const filterGroup = hostDoc.createElement('div');
    filterGroup.className = 'ctm-filter-group';

    const filterDefs = [
      { id: 'all', label: uiText('filterAll') },
      { id: 'enabled', label: uiText('filterEnabled') },
      { id: 'disabled', label: uiText('filterDisabled') },
    ];
    const filterButtons = {};
    for (const fDef of filterDefs) {
      const fBtn = hostDoc.createElement('button');
      fBtn.type = 'button';
      fBtn.className = 'ctm-filter-btn';
      fBtn.setAttribute('data-filter', fDef.id);
      fBtn.textContent = fDef.label;
      fBtn.addEventListener('click', () => {
        state.statusFilter = fDef.id;
        renderToolbar();
        if (!state.selectedPackId) {
          renderMainContent();
        }
      });
      filterButtons[fDef.id] = fBtn;
      filterGroup.appendChild(fBtn);
    }

    const toolbarControls = hostDoc.createElement('div');
    toolbarControls.className = 'ctm-toolbar-controls';

    const viewSwitcher = hostDoc.createElement('div');
    viewSwitcher.className = 'ctm-view-switcher';
    viewSwitcher.setAttribute('data-view-mode-group', '');
    viewSwitcher.setAttribute('role', 'group');
    viewSwitcher.setAttribute('aria-label', COPY_VI.viewModeLabel || 'Chế độ xem');

    const viewDefs = [
      { id: 'grid', label: COPY_VI.viewModeGrid || 'Lưới' },
      { id: 'slide', label: COPY_VI.viewModeSlide || 'Slide' },
    ];
    const viewModeButtons = {};
    for (const vDef of viewDefs) {
      const vBtn = hostDoc.createElement('button');
      vBtn.type = 'button';
      vBtn.className = 'ctm-view-btn';
      vBtn.setAttribute('data-view-mode-btn', vDef.id);
      vBtn.setAttribute('aria-pressed', String(state.viewMode === vDef.id));
      vBtn.textContent = vDef.label;
      vBtn.addEventListener('click', () => {
        if (vBtn.disabled) return;
        setViewMode(vDef.id);
      });
      viewModeButtons[vDef.id] = vBtn;
      viewSwitcher.appendChild(vBtn);
    }

    const sizeSwitcher = hostDoc.createElement('div');
    sizeSwitcher.className = 'ctm-size-switcher';
    sizeSwitcher.setAttribute('data-card-size-group', '');
    sizeSwitcher.setAttribute('role', 'group');
    sizeSwitcher.setAttribute('aria-label', 'Kích thước thẻ');

    const sizeDefs = [
      { id: 'sm', label: 'Nhỏ', title: 'Thẻ nhỏ' },
      { id: 'md', label: 'Vừa', title: 'Thẻ vừa' },
      { id: 'lg', label: 'Lớn', title: 'Thẻ lớn (mặc định)' },
    ];
    const cardSizeButtons = {};
    for (const sDef of sizeDefs) {
      const sBtn = hostDoc.createElement('button');
      sBtn.type = 'button';
      sBtn.className = 'ctm-size-btn';
      sBtn.setAttribute('data-card-size-btn', sDef.id);
      sBtn.setAttribute('title', sDef.title);
      sBtn.title = sDef.title;
      sBtn.setAttribute('aria-pressed', String(state.cardSize === sDef.id));
      sBtn.textContent = sDef.label;
      sBtn.addEventListener('click', () => {
        setCardSize(sDef.id);
      });
      cardSizeButtons[sDef.id] = sBtn;
      sizeSwitcher.appendChild(sBtn);
    }

    toolbarControls.appendChild(filterGroup);
    toolbarControls.appendChild(viewSwitcher);
    toolbarControls.appendChild(sizeSwitcher);

    toolbarRow.appendChild(searchWrap);
    toolbarRow.appendChild(toolbarControls);

    const tabDesc = hostDoc.createElement('p');
    tabDesc.className = 'ctm-tab-desc';
    toolbar.appendChild(toolbarRow);
    toolbar.appendChild(tabDesc);

    // Body
    const body = hostDoc.createElement('div');
    body.className = 'ctm-body';
    const updateBanner = hostDoc.createElement('div');
    updateBanner.className = 'ctm-update-banner';
    updateBanner.style.display = 'none';
    const banner = hostDoc.createElement('div');
    banner.className = 'ctm-banner';
    const packList = hostDoc.createElement('div');
    packList.className = 'ctm-pack-list';
    body.appendChild(updateBanner);
    body.appendChild(banner);
    body.appendChild(packList);

    // Log section (collapsed by default)
    const logSection = hostDoc.createElement('div');
    logSection.className = 'ctm-log-section';
    const logHeader = hostDoc.createElement('div');
    logHeader.className = 'ctm-log-header';

    const logToggle = hostDoc.createElement('button');
    logToggle.type = 'button';
    logToggle.className = 'ctm-log-toggle';
    logToggle.addEventListener('click', () => {
      state.logCollapsed = !state.logCollapsed;
      if (!state.logCollapsed) {
        state.hasUnreadLogError = false;
      }
      renderLogs();
    });

    const logTools = hostDoc.createElement('div');
    logTools.className = 'ctm-log-tools';

    const copyLogBtn = hostDoc.createElement('button');
    copyLogBtn.type = 'button';
    copyLogBtn.className = 'ctm-btn ctm-btn-sm';
    copyLogBtn.textContent = 'Sao chép';
    copyLogBtn.addEventListener('click', () => {
      const text = state.logs
        .map((entry) => `[${entry.time}] [${entry.level.toUpperCase()}] ${entry.message}`)
        .join('\n');
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
          Promise.resolve(navigator.clipboard.writeText(text)).catch(() => {});
        }
      } catch (_) {
        // Ignore clipboard access error
      }
    });

    const clearLogBtn = hostDoc.createElement('button');
    clearLogBtn.type = 'button';
    clearLogBtn.className = 'ctm-btn ctm-btn-sm';
    clearLogBtn.textContent = 'Xóa';
    clearLogBtn.addEventListener('click', () => {
      state.logs = [];
      state.hasUnreadLogError = false;
      renderLogs();
    });

    logTools.appendChild(copyLogBtn);
    logTools.appendChild(clearLogBtn);
    logHeader.appendChild(logToggle);
    logHeader.appendChild(logTools);

    const logBody = hostDoc.createElement('div');
    logBody.className = 'ctm-log-body is-collapsed';
    logSection.appendChild(logHeader);
    logSection.appendChild(logBody);

    modal.appendChild(header);
    modal.appendChild(settingsPanel);
    modal.appendChild(tabsBar);
    modal.appendChild(toolbar);
    modal.appendChild(body);
    modal.appendChild(logSection);
    backdrop.appendChild(modal);

    // Lightbox overlay for full-size pack cover/thumbnail preview
    const lightbox = hostDoc.createElement('div');
    lightbox.className = 'ctm-img-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Xem ảnh lớn');
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    const lightboxPanel = hostDoc.createElement('div');
    lightboxPanel.className = 'ctm-img-lightbox-panel';

    const lightboxCloseBtn = hostDoc.createElement('button');
    lightboxCloseBtn.type = 'button';
    lightboxCloseBtn.className = 'ctm-img-lightbox-close';
    lightboxCloseBtn.setAttribute('aria-label', 'Đóng xem ảnh');
    lightboxCloseBtn.textContent = '×';
    lightboxCloseBtn.addEventListener('click', () => closeLightbox());

    const lightboxImg = hostDoc.createElement('img');
    lightboxImg.className = 'ctm-img-lightbox-img';
    lightboxImg.setAttribute('referrerpolicy', 'no-referrer');

    const lightboxCaption = hostDoc.createElement('div');
    lightboxCaption.className = 'ctm-img-lightbox-caption';

    lightboxPanel.appendChild(lightboxCloseBtn);
    lightboxPanel.appendChild(lightboxImg);
    lightboxPanel.appendChild(lightboxCaption);
    lightbox.appendChild(lightboxPanel);

    shadowRoot.appendChild(styleEl);
    shadowRoot.appendChild(backdrop);
    shadowRoot.appendChild(lightbox);
    hostDoc.body.appendChild(hostEl);

    keydownHandler = (event) => {
      if (!state.open) return;
      if (event.key === 'Escape') {
        if (state.lightboxOpen) {
          closeLightbox();
        } else if (state.settingsOpen) {
          setSettingsOpen(false);
        } else if (state.selectedPackId) {
          backToGallery();
        } else {
          close();
        }
        return;
      }
      if (
        (event.key === 'ArrowLeft' || event.key === 'ArrowRight') &&
        state.selectedPackId &&
        !state.lightboxOpen &&
        !isEditableEventTarget(event)
      ) {
        if (typeof event.preventDefault === 'function') {
          event.preventDefault();
        }
        navigateDetail(event.key === 'ArrowLeft' ? -1 : 1);
        return;
      }
      if (
        !state.selectedPackId &&
        !state.lightboxOpen &&
        !state.settingsOpen &&
        !isEditableEventTarget(event) &&
        activeSlideController
      ) {
        if (event.key === 'ArrowLeft') {
          if (typeof event.preventDefault === 'function') {
            event.preventDefault();
          }
          activeSlideController.step(-1);
          return;
        }
        if (event.key === 'ArrowRight') {
          if (typeof event.preventDefault === 'function') {
            event.preventDefault();
          }
          activeSlideController.step(1);
          return;
        }
        if (event.key === 'Enter') {
          const targetTag = String(event?.target?.tagName || '').toUpperCase();
          if (targetTag === 'BUTTON' || targetTag === 'A' || targetTag === 'SUMMARY') {
            return;
          }
          if (typeof event.preventDefault === 'function') {
            event.preventDefault();
          }
          activeSlideController.openActive();
        }
      }
    };
    hostDoc.addEventListener('keydown', keydownHandler);
    if (typeof window !== 'undefined' && window.document !== hostDoc) {
      window.addEventListener('keydown', keydownHandler);
    }

    els = {
      backdrop,
      modal,
      checkUpdateBtn,
      checkUpdateCount,
      settingsBtn,
      settingsPanel,
      settingsUpdateStatus,
      settingsUpdateTime,
      settingsCheckUpdateBtn,
      expandBtn,
      lightbox,
      lightboxImg,
      lightboxCaption,
      lightboxCloseBtn,
      versionBadge,
      overviewChip,
      themeButtons,
      viewSwitcher,
      viewModeButtons,
      sizeSwitcher,
      cardSizeButtons,
      envRoot,
      wbSelect,
      refreshBtn,
      tabsBar,
      toolbar,
      searchInput,
      searchClearBtn,
      filterButtons,
      tabDesc,
      body,
      updateBanner,
      banner,
      packList,
      logToggle,
      logBody,
    };

    applyFullscreen();
    applySettingsOpen();
    applyCardSize();

    return true;
  }

  function renderOverviewChip() {
    if (!els) return;
    const packs = getAllPacks();
    const total = packs.length;
    const packStatesMap = state.packStates && typeof state.packStates === 'object' ? state.packStates : {};
    let enabled = 0;
    for (const pack of packs) {
      const packId = getPackId(pack);
      if (packStatesMap[packId]?.status === 'enabled') {
        enabled += 1;
      }
    }
    els.overviewChip.textContent = `${enabled}/${total} đang bật`;
  }

  function renderWorldbooks() {
    if (!els) return;
    const select = els.wbSelect;
    select.textContent = '';

    const items = Array.isArray(state.worldbooks) ? state.worldbooks : [];
    if (items.length === 0) {
      const opt = hostDoc.createElement('option');
      opt.value = state.selectedWorldbook || '';
      opt.textContent = state.selectedWorldbook || COPY_VI.noWorldbookOption || '(Chưa có Worldbook)';
      select.appendChild(opt);
      select.disabled = true;
      return;
    }

    select.disabled = Boolean(state.busyPackId);
    for (const item of items) {
      const name = typeof item === 'string' ? item : item?.name || '';
      if (!name) continue;
      const isPrimary = typeof item === 'object' && Boolean(item?.isPrimary);
      const opt = hostDoc.createElement('option');
      opt.value = name;
      opt.textContent = isPrimary ? `${name} (Chính)` : name;
      if (name === state.selectedWorldbook) {
        opt.selected = true;
      }
      select.appendChild(opt);
    }
  }

  function renderTabs() {
    if (!els) return;
    const tabs = getOrderedTabs();
    const activeTabId = ensureActiveTab(tabs);
    const packs = getAllPacks();
    const packStatesMap = state.packStates && typeof state.packStates === 'object' ? state.packStates : {};
    const packById = new Map();

    const countsByTab = new Map();
    for (const tab of tabs) {
      countsByTab.set(tab.id, { total: 0, enabled: 0, hasUpdate: false });
    }
    for (const pack of packs) {
      const packId = getPackId(pack);
      if (packId) {
        packById.set(packId, pack);
      }
      const tabId = resolvePackTab(pack);
      if (!countsByTab.has(tabId)) {
        countsByTab.set(tabId, { total: 0, enabled: 0, hasUpdate: false });
      }
      const bucket = countsByTab.get(tabId);
      bucket.total += 1;
      if (packStatesMap[packId]?.status === 'enabled') {
        bucket.enabled += 1;
      }
    }

    const dlcUpdates = Array.isArray(state.updateStatus?.dlcUpdates)
      ? state.updateStatus.dlcUpdates
      : [];
    for (const item of dlcUpdates) {
      const itemId = String(item?.id || '');
      const pack = packById.get(itemId);
      const tabId = pack ? resolvePackTab(pack) : (item?.tab || '');
      if (tabId && countsByTab.has(tabId)) {
        countsByTab.get(tabId).hasUpdate = true;
      }
    }

    els.tabsBar.textContent = '';
    for (const tab of tabs) {
      const counts = countsByTab.get(tab.id) || { total: 0, enabled: 0, hasUpdate: false };
      const isActive = tab.id === activeTabId;
      const hasEnabled = counts.enabled > 0;
      const hasUpdate = Boolean(counts.hasUpdate);

      const btn = hostDoc.createElement('button');
      btn.type = 'button';
      btn.className = 'ctm-tab-btn'
        + (isActive ? ' is-active' : '')
        + (hasEnabled ? ' has-enabled' : '')
        + (hasUpdate ? ' has-update' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('data-tab-id', tab.id);
      btn.setAttribute('aria-selected', String(isActive));

      const labelEl = hostDoc.createElement('span');
      labelEl.className = 'ctm-tab-label';
      labelEl.textContent = tab.label || tab.id;

      const badgeEl = hostDoc.createElement('span');
      badgeEl.className = 'ctm-tab-badge';
      badgeEl.textContent = hasEnabled ? `${counts.enabled}/${counts.total}` : String(counts.total);

      btn.appendChild(labelEl);
      btn.appendChild(badgeEl);
      if (hasUpdate) {
        const dotEl = hostDoc.createElement('span');
        dotEl.className = 'ctm-tab-update-dot';
        dotEl.setAttribute('aria-label', 'Có bản cập nhật mới');
        btn.appendChild(dotEl);
      }
      btn.addEventListener('click', () => {
        const wasDetail = Boolean(state.selectedPackId);
        if (state.activeTab === tab.id && !wasDetail) return;
        state.activeTab = tab.id;
        state.selectedPackId = null;
        state.navDirection = 'open';
        writeStoredActiveTab(tab.id);
        renderTabs();
        renderToolbar();
        renderMainContent();
        scrollBodyTop();
      });

      els.tabsBar.appendChild(btn);
    }
  }

  function renderToolbar() {
    if (!els) return;
    const detailCtx = getActiveDetailContext();
    if (detailCtx) {
      els.toolbar.style.display = 'none';
      return;
    }
    els.toolbar.style.display = '';

    if (els.searchInput.value !== state.searchQuery) {
      els.searchInput.value = state.searchQuery;
    }
    els.searchClearBtn.style.display = state.searchQuery.length > 0 ? 'inline-flex' : 'none';

    for (const [filterId, btn] of Object.entries(els.filterButtons)) {
      const isActive = state.statusFilter === filterId;
      btn.className = isActive ? 'ctm-filter-btn is-active' : 'ctm-filter-btn';
      btn.setAttribute('aria-pressed', String(isActive));
    }

    const tabs = getOrderedTabs();
    const activeTabId = ensureActiveTab(tabs);
    const activeTabObj = tabs.find((t) => t.id === activeTabId);
    const visiblePacks = getVisibleTabPacks(getAllPacks(), activeTabId);
    applyViewModeControls(activeTabId, visiblePacks.length);
    els.tabDesc.textContent = activeTabObj?.description || '';
    els.tabDesc.style.display = activeTabObj?.description ? 'block' : 'none';
  }

  function openLightbox(src, caption) {
    if (!els || !els.lightbox) return;
    const cleanSrc = resolveSafeMediaUrl(src, state.activeRoot);
    if (!cleanSrc) return;
    const label = String(caption || '');
    els.lightboxImg.src = cleanSrc;
    els.lightboxImg.setAttribute('src', cleanSrc);
    els.lightboxImg.alt = label;
    els.lightboxImg.setAttribute('alt', label);
    els.lightboxCaption.textContent = label;
    els.lightbox.className = 'ctm-img-lightbox is-open';
    state.lightboxOpen = true;
  }

  function closeLightbox() {
    state.lightboxOpen = false;
    if (!els || !els.lightbox) return;
    els.lightbox.className = 'ctm-img-lightbox';
    els.lightboxImg.src = '';
    els.lightboxImg.removeAttribute('src');
    els.lightboxCaption.textContent = '';
  }

  function createEmptyState(message) {
    const emptyEl = hostDoc.createElement('div');
    emptyEl.className = 'ctm-empty-state';
    emptyEl.textContent = message;
    return emptyEl;
  }

  function renderMainContent() {
    if (!els) return;
    disposeSlideController();
    setSlideModeClasses(false);
    els.packList.textContent = '';

    const allPacks = getAllPacks();
    const tabs = getOrderedTabs();
    const activeTabId = ensureActiveTab(tabs);
    const packStatesMap = state.packStates && typeof state.packStates === 'object' ? state.packStates : {};
    const guidesMap = state.guides && typeof state.guides === 'object' ? state.guides : {};
    const manifestsMap = state.manifests && typeof state.manifests === 'object' ? state.manifests : {};

    // Clear stale selectedPackId if pack no longer exists in registry
    if (state.selectedPackId && !allPacks.some((p) => getPackId(p) === state.selectedPackId)) {
      state.selectedPackId = null;
      renderToolbar();
    }

    if (state.error) {
      els.banner.className = 'ctm-banner ctm-banner-error';
      els.banner.textContent = state.error;
      els.banner.style.display = 'block';
    } else if (state.loading && allPacks.length === 0) {
      els.banner.className = 'ctm-banner';
      els.banner.textContent = COPY_VI.loadingCatalog || 'Đang tải danh mục công nghệ...';
      els.banner.style.display = 'block';
      return;
    } else if (allPacks.length === 0 && activeTabId !== 'system_core') {
      els.banner.className = 'ctm-banner';
      els.banner.textContent = COPY_VI.emptyPacks || 'Không tìm thấy gói công nghệ nào trong danh mục.';
      els.banner.style.display = 'block';
      return;
    } else {
      els.banner.style.display = 'none';
    }

    // Tier 2: Detail Showcase
    const detailCtx = getActiveDetailContext();
    if (detailCtx) {
      const { selectedPack, navList, navIndex } = detailCtx;
      const packId = getPackId(selectedPack);
      const packState = packStatesMap[packId] || {};
      const status = packState.status || 'disabled';
      const activeConflicts = resolveUiExclusiveConflicts(selectedPack, allPacks, packStatesMap);
      const isLocked = status !== 'enabled' && activeConflicts.length > 0;

      const packUpdate = state.updateStatus?.dlcUpdatesById?.[packId] || null;
      const showcase = createDetailShowcase({
        hostDoc,
        pack: selectedPack,
        packIndex: navIndex,
        totalInList: navList.length,
        allPacks,
        packState,
        packStates: packStatesMap,
        manifest: manifestsMap[packId] || null,
        guide: guidesMap[packId] || null,
        busyPackId: state.busyPackId,
        direction: state.navDirection || 'open',
        isLocked,
        activeConflicts,
        onBack: () => backToGallery(),
        onPrev: () => navigateDetail(-1),
        onNext: () => navigateDetail(1),
        onTogglePack: (id) => {
          if (typeof onTogglePack === 'function') {
            onTogglePack(id);
          }
        },
        onSyncPack: (id) => {
          if (typeof onSyncPack === 'function') {
            onSyncPack(id);
          }
        },
        onUpdatePack: (id) => {
          if (typeof onUpdatePack === 'function') {
            onUpdatePack(id);
          }
        },
        onOpenLightbox: (url, caption) => openLightbox(url, caption),
        assetBaseUrl: state.activeRoot,
        packUpdate,
      });

      els.packList.appendChild(showcase);
      return;
    }

    // Tier 1: Gallery Grid
    const tabPacks = getTabPacks(allPacks, activeTabId);
    if (tabPacks.length === 0) {
      const emptyMsg = activeTabId === 'system_core'
        ? uiText('emptySystemCore')
        : uiText('emptyTab');
      els.packList.appendChild(createEmptyState(emptyMsg));
      return;
    }

    const visiblePacks = getVisibleTabPacks(allPacks, activeTabId);
    if (visiblePacks.length === 0) {
      els.packList.appendChild(createEmptyState(uiText('emptyFilter')));
      return;
    }

    const buildCard = (pack, opts = {}) => {
      const packId = getPackId(pack);
      const packState = packStatesMap[packId] || {};
      const status = packState.status || 'disabled';
      const activeConflicts = resolveUiExclusiveConflicts(pack, allPacks, packStatesMap);
      const isLocked = status !== 'enabled' && activeConflicts.length > 0;
      const suppressClick = Boolean(opts?.suppressCardClick);
      return createGalleryCard({
        hostDoc,
        pack,
        packState,
        isLocked,
        guide: guidesMap[packId] || null,
        onSelect: suppressClick ? null : (id) => openDetail(id),
        assetBaseUrl: state.activeRoot,
        packUpdate: state.updateStatus?.dlcUpdatesById?.[packId] || null,
      });
    };

    if (isEffectiveSlideMode(activeTabId, visiblePacks.length)) {
      setSlideModeClasses(true);
      const initIdx = Number(state.slideIndexByTab[activeTabId] || 0);
      activeSlideController = createSlideShowcase({
        hostDoc,
        packs: visiblePacks,
        initialIndex: initIdx,
        buildCard,
        onSelectPack: (id) => openDetail(id),
        onActiveIndexChange: (idx) => {
          state.slideIndexByTab[activeTabId] = idx;
        },
      });
      els.packList.appendChild(activeSlideController.root);
      return;
    }

    setSlideModeClasses(false);

    // Count total packs per exclusiveGroup across allPacks for accurate "Chỉ chọn 1 trong N"
    const groupTotals = new Map();
    for (const pack of allPacks) {
      const gId = typeof pack?.exclusiveGroup === 'string' ? pack.exclusiveGroup.trim() : '';
      if (gId) {
        groupTotals.set(gId, (groupTotals.get(gId) || 0) + 1);
      }
    }

    const groupedPacks = new Map();
    const ungroupedPacks = [];
    for (const pack of visiblePacks) {
      const gId = typeof pack?.exclusiveGroup === 'string' ? pack.exclusiveGroup.trim() : '';
      if (gId) {
        if (!groupedPacks.has(gId)) {
          groupedPacks.set(gId, []);
        }
        groupedPacks.get(gId).push(pack);
      } else {
        ungroupedPacks.push(pack);
      }
    }

    const exclusiveMetaMap = state.registry?.exclusiveGroups && typeof state.registry.exclusiveGroups === 'object'
      ? state.registry.exclusiveGroups
      : {};

    for (const [groupId, groupItems] of groupedPacks.entries()) {
      const groupMeta = exclusiveMetaMap[groupId] || {};
      const totalCount = Math.max(groupTotals.get(groupId) || 0, groupItems.length);

      const section = hostDoc.createElement('section');
      section.className = 'ctm-exclusive-group';
      section.setAttribute('data-exclusive-group', groupId);

      const groupHeader = hostDoc.createElement('div');
      groupHeader.className = 'ctm-exclusive-header';

      const groupTitle = hostDoc.createElement('h3');
      groupTitle.className = 'ctm-exclusive-title';
      groupTitle.textContent = `🔒 ${groupMeta.label || groupId} — Chỉ chọn 1 trong ${totalCount}`;

      const groupHint = hostDoc.createElement('p');
      groupHint.className = 'ctm-exclusive-hint';
      groupHint.textContent = groupMeta.hint || uiText('exclusiveGroupDefaultHint');

      groupHeader.appendChild(groupTitle);
      groupHeader.appendChild(groupHint);

      const grid = hostDoc.createElement('div');
      grid.className = 'ctm-pack-grid ctm-gallery-grid';
      grid.setAttribute('data-card-size', state.cardSize);
      for (const pack of groupItems) {
        grid.appendChild(buildCard(pack));
      }

      section.appendChild(groupHeader);
      section.appendChild(grid);
      els.packList.appendChild(section);
    }

    if (ungroupedPacks.length > 0) {
      const grid = hostDoc.createElement('div');
      grid.className = 'ctm-pack-grid ctm-gallery-grid';
      grid.setAttribute('data-card-size', state.cardSize);
      for (const pack of ungroupedPacks) {
        grid.appendChild(buildCard(pack));
      }
      els.packList.appendChild(grid);
    }
  }

  function renderLogs() {
    if (!els) return;
    const count = state.logs.length;
    const showErrorDot = Boolean(state.logCollapsed && state.hasUnreadLogError);

    els.logToggle.textContent = '';
    els.logToggle.className = showErrorDot ? 'ctm-log-toggle has-error' : 'ctm-log-toggle';
    if (showErrorDot) {
      els.logToggle.setAttribute('data-has-error', 'true');
    } else if (typeof els.logToggle.removeAttribute === 'function') {
      els.logToggle.removeAttribute('data-has-error');
    }

    const labelSpan = hostDoc.createElement('span');
    labelSpan.textContent = `${state.logCollapsed ? '▸' : '▾'} ${COPY_VI.logPanelTitle || 'Nhật ký thao tác'} (${count})`;
    els.logToggle.appendChild(labelSpan);

    if (showErrorDot) {
      const dot = hostDoc.createElement('span');
      dot.className = 'ctm-log-error-dot';
      dot.setAttribute('aria-label', 'Có lỗi mới trong nhật ký');
      els.logToggle.appendChild(dot);
    }

    els.logBody.className = state.logCollapsed ? 'ctm-log-body is-collapsed' : 'ctm-log-body';
    els.logBody.textContent = '';

    for (const entry of state.logs) {
      const line = hostDoc.createElement('div');
      line.className = `ctm-log-line is-${entry.level || 'info'}`;
      line.textContent = `[${entry.time}] ${entry.message}`;
      els.logBody.appendChild(line);
    }
    els.logBody.scrollTop = els.logBody.scrollHeight;
  }

  function renderUpdateControls() {
    if (!els) return;
    const totalUpdates = Number(state.updateStatus?.totalUpdates || 0);
    const hasUpdates = Boolean(state.updateStatus?.hasUpdates && totalUpdates > 0);
    const checking = Boolean(state.checkingUpdates);

    if (els.checkUpdateBtn) {
      els.checkUpdateBtn.className = 'ctm-update-btn'
        + (hasUpdates ? ' has-update' : '')
        + (checking ? ' is-checking' : '');
      els.checkUpdateBtn.disabled = checking || state.updatingManager || state.updatingAllPacks;
      const tipText = checking
        ? (COPY_VI.checkingUpdates || 'Đang kiểm tra...')
        : (hasUpdates
            ? `${COPY_VI.checkUpdates || 'Kiểm tra cập nhật'} — ${state.lastUpdateMessage || `Có ${totalUpdates} bản cập nhật`}`
            : (state.lastUpdateMessage || COPY_VI.checkUpdates || 'Kiểm tra cập nhật'));
      els.checkUpdateBtn.setAttribute('title', tipText);
      els.checkUpdateBtn.title = tipText;
      els.checkUpdateBtn.setAttribute('aria-label', tipText);
    }

    if (els.checkUpdateCount) {
      if (hasUpdates) {
        els.checkUpdateCount.textContent = String(totalUpdates);
        els.checkUpdateCount.style.display = 'inline-flex';
      } else {
        els.checkUpdateCount.textContent = '';
        els.checkUpdateCount.style.display = 'none';
      }
    }

    if (els.settingsCheckUpdateBtn) {
      els.settingsCheckUpdateBtn.disabled = checking || state.updatingManager || state.updatingAllPacks || Boolean(state.busyPackId);
      els.settingsCheckUpdateBtn.textContent = checking
        ? (COPY_VI.checkingUpdates || 'Đang kiểm tra...')
        : (COPY_VI.checkUpdates || 'Kiểm tra cập nhật');
    }

    if (els.settingsUpdateStatus) {
      const statusText = checking
        ? (COPY_VI.checkingUpdates || 'Đang kiểm tra...')
        : (state.lastUpdateMessage
            || (hasUpdates
                ? `Có ${totalUpdates} bản cập nhật`
                : (state.updateStatus ? (COPY_VI.upToDate || 'Đã là bản mới nhất') : 'Chưa kiểm tra cập nhật')));
      els.settingsUpdateStatus.textContent = statusText;
      els.settingsUpdateStatus.className = hasUpdates
        ? 'ctm-settings-update-status has-update'
        : 'ctm-settings-update-status';
    }

    if (els.settingsUpdateTime) {
      const timeText = formatCheckedAtTime(state.updateStatus?.checkedAt);
      if (timeText) {
        els.settingsUpdateTime.textContent = `${COPY_VI.lastCheckedLabel || 'Kiểm tra lần cuối'}: ${timeText}`;
        els.settingsUpdateTime.style.display = 'block';
      } else {
        els.settingsUpdateTime.textContent = '';
        els.settingsUpdateTime.style.display = 'none';
      }
    }
  }

  function renderUpdateBanner() {
    if (!els || !els.updateBanner) return;
    const info = state.updateStatus;
    if (!info || !info.hasUpdates) {
      els.updateBanner.style.display = 'none';
      els.updateBanner.textContent = '';
      return;
    }

    els.updateBanner.textContent = '';
    els.updateBanner.style.display = 'flex';

    if (info.managerUpdate) {
      const mu = info.managerUpdate;
      const mgrRow = hostDoc.createElement('div');
      mgrRow.className = 'ctm-update-banner-row';

      const mgrInfo = hostDoc.createElement('div');
      mgrInfo.className = 'ctm-update-banner-info';

      const mgrText = hostDoc.createElement('span');
      mgrText.className = 'ctm-update-banner-text';
      mgrText.textContent = mu.reason === 'build'
        ? `Tinh Bàn Astaria có bản dựng mới (v${mu.latestVersion})`
        : `Tinh Bàn Astaria có bản mới: v${mu.currentVersion} → v${mu.latestVersion}`;
      mgrInfo.appendChild(mgrText);

      if (mu.notes && String(mu.notes).trim()) {
        const mgrNotes = hostDoc.createElement('span');
        mgrNotes.className = 'ctm-update-banner-notes';
        mgrNotes.textContent = String(mu.notes).trim();
        mgrInfo.appendChild(mgrNotes);
      }

      const mgrBtn = hostDoc.createElement('button');
      mgrBtn.type = 'button';
      mgrBtn.className = 'ctm-btn ctm-btn-update ctm-btn-sm';
      mgrBtn.setAttribute('data-action', 'update-manager');
      mgrBtn.textContent = state.updatingManager
        ? (COPY_VI.updatingAction || 'Đang cập nhật...')
        : (COPY_VI.updateManagerAction || 'Cập nhật Tinh Bàn');
      mgrBtn.disabled = state.updatingManager || Boolean(state.busyPackId) || state.updatingAllPacks;
      mgrBtn.addEventListener('click', () => {
        if (mgrBtn.disabled) return;
        if (typeof onUpdateManager === 'function') {
          onUpdateManager();
        }
      });

      mgrRow.appendChild(mgrInfo);
      mgrRow.appendChild(mgrBtn);
      els.updateBanner.appendChild(mgrRow);
    }

    const dlcUpdates = Array.isArray(info.dlcUpdates) ? info.dlcUpdates : [];
    if (dlcUpdates.length > 0) {
      const dlcRow = hostDoc.createElement('div');
      dlcRow.className = 'ctm-update-banner-row';

      const dlcInfo = hostDoc.createElement('div');
      dlcInfo.className = 'ctm-update-banner-info';

      const dlcText = hostDoc.createElement('span');
      dlcText.className = 'ctm-update-banner-text';
      dlcText.textContent = `${dlcUpdates.length} DLC đang bật có bản cập nhật`;
      dlcInfo.appendChild(dlcText);

      const updateAllBtn = hostDoc.createElement('button');
      updateAllBtn.type = 'button';
      updateAllBtn.className = 'ctm-btn ctm-btn-update ctm-btn-sm';
      updateAllBtn.setAttribute('data-action', 'update-all-packs');
      updateAllBtn.textContent = state.updatingAllPacks
        ? (COPY_VI.updatingAction || 'Đang cập nhật...')
        : `${COPY_VI.updateAllPacksAction || 'Cập nhật tất cả'} (${dlcUpdates.length})`;
      updateAllBtn.disabled = state.updatingAllPacks || state.updatingManager || Boolean(state.busyPackId);
      updateAllBtn.addEventListener('click', () => {
        if (updateAllBtn.disabled) return;
        if (typeof onUpdateAllPacks === 'function') {
          onUpdateAllPacks();
        }
      });

      dlcRow.appendChild(dlcInfo);
      dlcRow.appendChild(updateAllBtn);
      els.updateBanner.appendChild(dlcRow);

      const chipsWrap = hostDoc.createElement('div');
      chipsWrap.className = 'ctm-update-chips';
      const allPacks = getAllPacks();
      for (const item of dlcUpdates) {
        const chip = hostDoc.createElement('button');
        chip.type = 'button';
        chip.className = 'ctm-update-chip';
        chip.setAttribute('data-update-pack-chip', String(item.id || ''));
        const verSuffix = item.reason === 'version' && item.latestVersion
          ? ` → v${item.latestVersion}`
          : '';
        chip.textContent = `${item.name || item.id}${verSuffix}`;
        chip.addEventListener('click', () => {
          const matchedPack = allPacks.find((p) => getPackId(p) === String(item.id || ''));
          const targetTab = matchedPack ? resolvePackTab(matchedPack) : (item.tab || '');
          if (targetTab && UI_VALID_TAB_IDS.includes(targetTab)) {
            state.activeTab = targetTab;
            writeStoredActiveTab(targetTab);
            renderTabs();
          }
          openDetail(item.id);
        });
        chipsWrap.appendChild(chip);
      }
      els.updateBanner.appendChild(chipsWrap);
    }
  }

  function render() {
    if (!els) return;
    applyTheme();
    els.backdrop.className = state.open ? 'ctm-backdrop is-open' : 'ctm-backdrop';
    applyFullscreen();
    applySettingsOpen();
    applyCardSize();
    els.versionBadge.textContent = `v${state.version || MANAGER_VERSION}`;
    renderOverviewChip();
    renderUpdateControls();
    const activeRootText = state.activeRoot || 'Chưa kết nối';
    const sourceLabel = state.activeRoot ? describeAssetSource(state.activeRoot) : '';
    els.envRoot.textContent = sourceLabel ? `${sourceLabel} · ${activeRootText}` : activeRootText;
    els.envRoot.title = state.activeRoot || '';
    els.refreshBtn.disabled = state.loading || Boolean(state.busyPackId) || state.updatingManager || state.updatingAllPacks;
    renderWorldbooks();
    renderTabs();
    renderToolbar();
    renderUpdateBanner();
    renderMainContent();
    renderLogs();
  }

  function open() {
    if (!ensureMounted()) return false;
    state.open = true;
    render();
    return true;
  }

  function close() {
    closeLightbox();
    state.settingsOpen = false;
    applySettingsOpen();
    state.open = false;
    if (els) {
      els.backdrop.className = 'ctm-backdrop';
    }
    if (typeof onClose === 'function') {
      onClose();
    }
  }

  function isOpen() {
    return state.open;
  }

  function setState(partialState = {}) {
    if (partialState && typeof partialState === 'object') {
      Object.assign(state, partialState);
      if (state.guides == null || typeof state.guides !== 'object') {
        state.guides = {};
      }
      if (state.manifests == null || typeof state.manifests !== 'object') {
        state.manifests = {};
      }
      if (state.packStates == null || typeof state.packStates !== 'object') {
        state.packStates = {};
      }
    }
    if (els) {
      render();
    }
  }

  function appendLog(message, level = 'info') {
    const normalizedLevel = String(level || 'info');
    const entry = {
      time: formatLogTime(new Date()),
      level: normalizedLevel,
      message: String(message ?? ''),
    };
    state.logs.push(entry);
    if (state.logs.length > 250) {
      state.logs.shift();
    }
    if (state.logCollapsed && normalizedLevel.toLowerCase() === 'error') {
      state.hasUnreadLogError = true;
    }
    if (els) {
      renderLogs();
    }
  }

  function dispose() {
    disposeSlideController();
    state.lightboxOpen = false;
    state.open = false;
    if (keydownHandler && hostDoc) {
      hostDoc.removeEventListener('keydown', keydownHandler);
    }
    if (keydownHandler && typeof window !== 'undefined') {
      window.removeEventListener('keydown', keydownHandler);
    }
    keydownHandler = null;
    if (hostEl && hostEl.parentNode) {
      hostEl.parentNode.removeChild(hostEl);
    }
    hostEl = null;
    shadowRoot = null;
    hostDoc = null;
    els = null;
  }

  return {
    open,
    close,
    isOpen,
    setState,
    setFullscreen,
    isFullscreen: () => state.fullscreen,
    setSettingsOpen,
    setCardSize,
    getCardSize,
    setViewMode,
    getViewMode,
    appendLog,
    dispose,
  };
}

// --- index.mjs ---
function normalizePackInspection(raw, packEntry, manifest) {
  const safeRaw = raw && typeof raw === 'object' ? raw : {};
  const counts = safeRaw.counts && typeof safeRaw.counts === 'object' ? safeRaw.counts : safeRaw;
  const manifestCounts = manifest?.counts || packEntry?.counts || {};

  const lbRaw = counts.lorebook || {};
  const rxRaw = counts.regex || {};
  const scRaw = counts.script || {};

  const lbTotal = lbRaw.total ?? manifestCounts.lorebook ?? manifest?.lorebook?.entries?.length ?? 0;
  const lbInstalled = lbRaw.installed ?? lbRaw.active ?? lbRaw.added ?? 0;
  const lbExpectedEnabled = lbRaw.expectedEnabled ?? manifest?.lorebook?.expectedEnabledEntryCount ?? null;
  const lbDisabledBase = lbRaw.disabledBase ?? lbRaw.disabledOriginals ?? lbRaw.disabledOriginal ?? 0;
  const lbTotalBase = lbRaw.totalBase ?? lbRaw.totalOriginals ?? lbRaw.totalOriginal ?? manifestCounts.disableOriginalsLorebook ?? manifest?.lorebook?.disableOriginals?.length ?? 0;

  const rxTotal = rxRaw.total ?? manifestCounts.regex ?? manifest?.regex?.entries?.length ?? 0;
  const rxInstalled = rxRaw.installed ?? rxRaw.active ?? rxRaw.added ?? 0;
  const rxDisabledBase = rxRaw.disabledBase ?? rxRaw.disabledOriginals ?? rxRaw.disabledOriginal ?? 0;
  const rxTotalBase = rxRaw.totalBase ?? rxRaw.totalOriginals ?? rxRaw.totalOriginal ?? manifestCounts.disableOriginalsRegex ?? manifest?.regex?.disableOriginals?.length ?? 0;

  const scTotal = scRaw.total ?? manifestCounts.script ?? manifest?.scripts?.entries?.length ?? manifest?.script?.entries?.length ?? 0;
  const scInstalled = scRaw.installed ?? scRaw.active ?? scRaw.added ?? 0;

  let status = safeRaw.status;
  if (!status) {
    if (safeRaw.enabled === true && !safeRaw.partial) {
      status = 'enabled';
    } else if (safeRaw.partial === true || lbInstalled > 0 || rxInstalled > 0 || scInstalled > 0) {
      status = 'partial';
    } else {
      status = 'disabled';
    }
  }
  if (status === 'active') status = 'enabled';
  if (status === 'inactive') status = 'disabled';

  return {
    status,
    lorebook: {
      installed: lbInstalled,
      total: lbTotal,
      expectedEnabled: lbExpectedEnabled,
      disabledBase: lbDisabledBase,
      totalBase: lbTotalBase,
    },
    regex: {
      installed: rxInstalled,
      total: rxTotal,
      disabledBase: rxDisabledBase,
      totalBase: rxTotalBase,
    },
    script: {
      installed: scInstalled,
      total: scTotal,
    },
    installedVersion: safeRaw?.installedVersion || safeRaw?.ledger?.version || null,
    installedContentHash: safeRaw?.installedContentHash || safeRaw?.ledger?.contentHash || null,
  };
}

async function discoverWorldbooks(env) {
  const worldbooks = [];
  let primary = '';

  try {
    if (typeof env?.getCharWorldbookNames === 'function') {
      const charWb = await env.getCharWorldbookNames('current');
      if (charWb && typeof charWb === 'object') {
        if (charWb.primary) {
          primary = charWb.primary;
          worldbooks.push({ name: charWb.primary, isPrimary: true });
        }
        if (Array.isArray(charWb.additional)) {
          for (const name of charWb.additional) {
            if (name && !worldbooks.some((item) => item.name === name)) {
              worldbooks.push({ name, isPrimary: false });
            }
          }
        }
      }
    }
  } catch (_) {
    // Ignore character worldbook lookup failure
  }

  try {
    if (typeof env?.getWorldbookNames === 'function') {
      const allNames = await env.getWorldbookNames();
      if (Array.isArray(allNames)) {
        for (const name of allNames) {
          if (name && !worldbooks.some((item) => item.name === name)) {
            worldbooks.push({ name, isPrimary: false });
          }
        }
      }
    }
  } catch (_) {
    // Ignore global worldbook lookup failure
  }

  const selected = primary || worldbooks[0]?.name || '';
  return { worldbooks, selected };
}

function initManager(options = {}) {
  try {
    globalThis[GLOBAL_INSTANCE_KEY]?.dispose?.();
  } catch (_) {
    // Ignore previous instance cleanup failure
  }

  const loaderCtx = globalThis[LOADER_CTX_KEY] || {};
  const roots = normalizeRoots(
    Array.isArray(loaderCtx.roots) && loaderCtx.roots.length > 0
      ? loaderCtx.roots
      : (loaderCtx.assetRoot ? [loaderCtx.assetRoot] : [DEFAULT_ROOT])
  );
  const version = loaderCtx.version || MANAGER_VERSION;
  const scriptId = loaderCtx.scriptId
    || (typeof globalThis.getScriptId === 'function' ? globalThis.getScriptId() : DEFAULT_SCRIPT_ID);
  const qrHighlighter = createQrButtonHighlighter({ buttonName: BUTTON_NAME });

  let registry = null;
  let activeRoot = '';
  let worldbooks = [];
  let selectedWorldbook = '';
  let manifests = {};
  let guides = {};
  let packStates = {};
  let busyPackId = null;
  let hasLoadedOnce = false;
  let disposed = false;
  let updateStatus = null;
  let checkingUpdates = false;
  let updatingManager = false;
  let updatingAllPacks = false;
  let lastCheckedAtMs = 0;
  let lastUpdateMessage = '';
  let autoCheckTimer = null;
  let updateCheckSeq = 0;

  const ui = createManagerUi({
    onRefresh: () => {
      refreshAll();
    },
    onSelectWorldbook: (wbName) => {
      selectedWorldbook = wbName || '';
      ui.appendLog(`Đã chuyển Worldbook đích sang: ${selectedWorldbook || '(trống)'}`, 'info');
      reinspectAll();
    },
    onTogglePack: (packId) => {
      handleTogglePack(packId);
    },
    onSyncPack: (packId) => {
      handleSyncPack(packId);
    },
    onCheckUpdates: () => {
      checkForUpdates({ silent: false });
    },
    onUpdatePack: (packId) => {
      handleUpdatePack(packId);
    },
    onUpdateAllPacks: () => {
      handleUpdateAllPacks();
    },
    onUpdateManager: () => {
      handleUpdateManager();
    },
  });

  ui.setState({ version });

  function buildEnv() {
    return resolveEnv({ scriptId });
  }

  function buildLedgersMap(env, wbName) {
    const store = createLedgerStore(env?.localStorage);
    const charKey = resolveCharKey(env, wbName);
    const list = store.listForChar(charKey);
    const map = {};
    for (const item of list) {
      if (item && item.dlcId && item.record) {
        map[item.dlcId] = item.record;
      }
    }
    return map;
  }

  function applyUpdateEvaluation(nextRegistry, statesMap, ledgersMap) {
    updateStatus = evaluateUpdates({
      currentVersion: version,
      currentBuildHash: MANAGER_BUILD_HASH,
      registry: nextRegistry,
      packStates: statesMap,
      ledgers: ledgersMap,
    });
    lastCheckedAtMs = Date.now();
    lastUpdateMessage = buildUpdateSummaryText(updateStatus);
    qrHighlighter.apply(updateStatus);
    return updateStatus;
  }

  async function inspectSinglePack(packEntry, manifest, env) {
    const packId = packEntry.id || packEntry.key;
    try {
      const raw = await inspectPackState({
        packEntry,
        manifest,
        worldbookName: selectedWorldbook,
        env,
        manifests,
      });
      packStates[packId] = normalizePackInspection(raw, packEntry, manifest);
    } catch (error) {
      ui.appendLog(`Không thể kiểm tra trạng thái ${packId}: ${error?.message || error}`, 'warn');
      packStates[packId] = normalizePackInspection(null, packEntry, manifest);
    }
  }

  async function reinspectAll() {
    if (disposed || !registry || !Array.isArray(registry.packs)) return;
    const mySeq = ++updateCheckSeq;
    const env = buildEnv();
    for (const pack of registry.packs) {
      if (disposed || mySeq !== updateCheckSeq) return;
      const packId = pack.id || pack.key;
      await inspectSinglePack(pack, manifests[packId] || null, env);
    }
    if (disposed || mySeq !== updateCheckSeq) return;
    const nextStatus = applyUpdateEvaluation(registry, packStates, buildLedgersMap(env, selectedWorldbook));
    ui.setState({
      packStates: { ...packStates },
      selectedWorldbook,
      updateStatus: nextStatus,
      lastUpdateMessage,
    });
  }

  async function checkForUpdates({ silent = false } = {}) {
    if (disposed || checkingUpdates) return updateStatus;
    const mySeq = ++updateCheckSeq;
    checkingUpdates = true;
    ui.setState({ checkingUpdates: true });

    try {
      const fetched = await fetchRegistry(roots, { cacheBust: true });
      if (disposed || mySeq !== updateCheckSeq) {
        return updateStatus;
      }
      registry = fetched.registry;
      activeRoot = fetched.activeRoot;

      const env = buildEnv();
      let wbName = selectedWorldbook;
      if (!wbName) {
        const wbInfo = await discoverWorldbooks(env);
        if (disposed || mySeq !== updateCheckSeq) {
          return updateStatus;
        }
        wbName = wbInfo.selected;
        if (!selectedWorldbook && wbName) {
          selectedWorldbook = wbName;
        }
      }

      const ledgersMap = buildLedgersMap(env, wbName);
      let statesForEval = packStates;

      if (!hasLoadedOnce) {
        const lightStates = {};
        const regPacks = Array.isArray(registry?.packs) ? registry.packs : [];
        for (const [dlcId, record] of Object.entries(ledgersMap)) {
          if (disposed || mySeq !== updateCheckSeq) {
            return updateStatus;
          }
          const packEntry = regPacks.find((p) => (p.id || p.key) === dlcId) || { id: dlcId };
          try {
            const raw = await inspectPackState({
              packEntry,
              manifest: record?.manifestSnapshot || null,
              worldbookName: wbName,
              env,
              manifests,
            });
            lightStates[dlcId] = normalizePackInspection(raw, packEntry, record?.manifestSnapshot || null);
          } catch (_) {
            lightStates[dlcId] = normalizePackInspection(null, packEntry, record?.manifestSnapshot || null);
          }
        }
        statesForEval = lightStates;
      }

      if (disposed || mySeq !== updateCheckSeq) {
        return updateStatus;
      }

      const nextStatus = applyUpdateEvaluation(registry, statesForEval, ledgersMap);
      ui.setState({
        updateStatus: nextStatus,
        checkingUpdates: false,
        lastUpdateMessage,
        activeRoot,
        registry,
      });
      if (!silent) {
        ui.appendLog(
          `Kiểm tra cập nhật: ${lastUpdateMessage}`,
          nextStatus.hasUpdates ? 'info' : 'success'
        );
      }
      return nextStatus;
    } catch (error) {
      if (disposed || mySeq !== updateCheckSeq) {
        return updateStatus;
      }
      if (!silent) {
        lastUpdateMessage = 'Không thể kiểm tra cập nhật lúc này';
        ui.setState({ checkingUpdates: false, lastUpdateMessage });
        ui.appendLog(`Không thể kiểm tra cập nhật: ${error?.message || error}`, 'warn');
      } else {
        ui.setState({ checkingUpdates: false });
      }
      return updateStatus;
    } finally {
      checkingUpdates = false;
    }
  }

  async function refreshAll() {
    if (disposed) return;
    updateCheckSeq += 1;
    ui.setState({ loading: true, error: '' });
    ui.appendLog('Đang tải danh mục Công nghệ phức tạp...', 'info');

    try {
      const env = buildEnv();
      const wbInfo = await discoverWorldbooks(env);
      worldbooks = wbInfo.worldbooks;
      if (!selectedWorldbook || !worldbooks.some((w) => w.name === selectedWorldbook)) {
        selectedWorldbook = wbInfo.selected;
      }

      const fetched = await fetchRegistry(roots);
      registry = fetched.registry;
      activeRoot = fetched.activeRoot;
      const guidesPromise = fetchCatalogGuides(activeRoot)
        .then((res) => (res && typeof res.guides === 'object' ? res.guides : {}))
        .catch(() => ({}));
      manifests = {};
      packStates = {};

      const packs = Array.isArray(registry?.packs) ? registry.packs : [];
      for (const pack of packs) {
        const packId = pack.id || pack.key;
        let manifest = null;
        try {
          const res = await fetchPackManifest(activeRoot, pack, { fallbackRoots: roots });
          manifest = res.manifest;
          manifests[packId] = manifest;
        } catch (err) {
          ui.appendLog(`Không thể tải manifest cho ${packId}: ${err?.message || err}`, 'warn');
        }
        await inspectSinglePack(pack, manifest, env);
      }

      guides = await guidesPromise;
      hasLoadedOnce = true;
      const nextStatus = applyUpdateEvaluation(registry, packStates, buildLedgersMap(env, selectedWorldbook));
      ui.setState({
        loading: false,
        error: '',
        activeRoot,
        registry,
        worldbooks,
        selectedWorldbook,
        manifests: { ...manifests },
        guides,
        packStates: { ...packStates },
        updateStatus: nextStatus,
        lastUpdateMessage,
        checkingUpdates: false,
      });
      ui.appendLog(`Đã nạp ${packs.length} gói DLC từ ${activeRoot}`, 'success');
    } catch (error) {
      const message = error?.message || String(error);
      ui.setState({ loading: false, error: message });
      ui.appendLog(`Lỗi tải danh mục: ${message}`, 'error');
    }
  }

  function findBlockingConflictsFromState(packEntry, manifest) {
    const packId = packEntry.id || packEntry.key;
    const exclusiveIds = collectExclusivePackIds({
      packEntry,
      manifest: manifest || manifests[packId] || null,
      registry,
    });
    const registryPacks = Array.isArray(registry?.packs) ? registry.packs : [];
    const conflicts = [];
    for (const conflictId of exclusiveIds) {
      const st = packStates[conflictId];
      if (st && (st.status === 'enabled' || st.status === 'partial')) {
        const conflictPack = registryPacks.find((p) => (p.id || p.key) === conflictId);
        const conflictManifest = manifests[conflictId];
        conflicts.push({
          id: conflictId,
          name: String(conflictManifest?.name || conflictPack?.name || conflictId),
          status: st.status,
        });
      }
    }
    return conflicts;
  }

  async function runPackAction(packId, mode) {
    if (busyPackId || updatingAllPacks || updatingManager || disposed) return;
    const packEntry = registry?.packs?.find((p) => (p.id || p.key) === packId);
    if (!packEntry) return;

    if (mode !== 'disable') {
      const preConflicts = findBlockingConflictsFromState(packEntry, manifests[packId] || null);
      if (preConflicts.length > 0) {
        const names = preConflicts.map((c) => `"${c.name}"`).join(', ');
        const lockMessage = `${COPY_VI.errors.mutuallyExclusivePrefix} ${names}. ${COPY_VI.lockedConflictHintSuffix}`;
        ui.setState({ error: lockMessage });
        ui.appendLog(`Thao tác bị khóa (${packId}): ${lockMessage}`, 'error');
        return;
      }
    }

    busyPackId = packId;
    ui.setState({ busyPackId, error: '' });

    const env = buildEnv();
    const onLog = (msg, level = 'info') => ui.appendLog(msg, level);
    const cacheBust = mode === 'update' || mode === 'sync';

    try {
      let manifest = manifests[packId] || null;
      if ((!manifest || cacheBust) && activeRoot) {
        const res = await fetchPackManifest(activeRoot, packEntry, { cacheBust, fallbackRoots: roots });
        manifest = res.manifest;
        manifests[packId] = manifest;
      }

      if (mode === 'disable') {
        ui.appendLog(`Đang tắt DLC "${packEntry.name || packId}"...`, 'info');
        await disablePack({
          activeRoot,
          packEntry,
          manifest,
          worldbookName: selectedWorldbook,
          onLog,
          env,
          fallbackRoots: roots,
        });
        ui.appendLog(`Đã tắt DLC "${packEntry.name || packId}".`, 'success');
      } else {
        const blockingConflicts = findBlockingConflictsFromState(packEntry, manifest);
        if (blockingConflicts.length > 0) {
          const names = blockingConflicts.map((c) => `"${c.name}"`).join(', ');
          const lockMessage = `${COPY_VI.errors.mutuallyExclusivePrefix} ${names}. ${COPY_VI.lockedConflictHintSuffix}`;
          ui.setState({ error: lockMessage });
          ui.appendLog(`Thao tác bị khóa (${packId}): ${lockMessage}`, 'error');
          return;
        }

        const actionLabel =
          mode === 'update'
            ? 'cập nhật'
            : (mode === 'sync' ? 'đồng bộ / sửa lỗi' : 'bật');
        ui.appendLog(`Đang ${actionLabel} DLC "${packEntry.name || packId}"...`, 'info');
        await enablePack({
          activeRoot,
          packEntry,
          worldbookName: selectedWorldbook,
          onLog,
          env,
          autoDisableConflicts: false,
          registry,
          manifests,
          cacheBust,
          fallbackRoots: roots,
        });
        ui.appendLog(`Hoàn tất ${actionLabel} DLC "${packEntry.name || packId}".`, 'success');
      }

      await reinspectAll();
    } catch (error) {
      const message = error?.message || String(error);
      ui.setState({ error: message });
      ui.appendLog(`Thao tác thất bại (${packId}): ${message}`, 'error');
    } finally {
      busyPackId = null;
      ui.setState({ busyPackId: null, packStates: { ...packStates }, updateStatus, lastUpdateMessage });
    }
  }

  function handleTogglePack(packId) {
    const currentStatus = packStates[packId]?.status || 'disabled';
    return runPackAction(packId, currentStatus === 'enabled' ? 'disable' : 'enable');
  }

  function handleSyncPack(packId) {
    return runPackAction(packId, 'sync');
  }

  function handleUpdatePack(packId) {
    return runPackAction(packId, 'update');
  }

  async function handleUpdateAllPacks() {
    if (disposed || updatingAllPacks || busyPackId || updatingManager) return;
    const targets = Array.isArray(updateStatus?.dlcUpdates) ? [...updateStatus.dlcUpdates] : [];
    if (targets.length === 0) return;

    updatingAllPacks = true;
    ui.setState({ updatingAllPacks: true, error: '' });
    const env = buildEnv();
    const onLog = (msg, level = 'info') => ui.appendLog(msg, level);
    let okCount = 0;
    let failCount = 0;

    try {
      for (let i = 0; i < targets.length; i += 1) {
        if (disposed) break;
        const target = targets[i];
        const packId = String(target?.id || '');
        const packEntry = registry?.packs?.find((p) => (p.id || p.key) === packId);
        if (!packEntry) {
          failCount += 1;
          ui.appendLog(`Bỏ qua "${packId}": không tìm thấy trong danh mục hiện tại.`, 'warn');
          continue;
        }
        const conflicts = findBlockingConflictsFromState(packEntry, manifests[packId] || null);
        if (conflicts.length > 0) {
          failCount += 1;
          const names = conflicts.map((c) => `"${c.name}"`).join(', ');
          ui.appendLog(`Bỏ qua "${packEntry.name || packId}" do xung đột với ${names}.`, 'warn');
          continue;
        }
        ui.appendLog(`[${i + 1}/${targets.length}] Đang cập nhật "${packEntry.name || packId}"...`, 'info');
        try {
          await enablePack({
            activeRoot,
            packEntry,
            worldbookName: selectedWorldbook,
            onLog,
            env,
            autoDisableConflicts: false,
            registry,
            manifests,
            cacheBust: true,
            fallbackRoots: roots,
          });
          okCount += 1;
          ui.appendLog(`Đã cập nhật "${packEntry.name || packId}".`, 'success');
        } catch (err) {
          failCount += 1;
          ui.appendLog(`Cập nhật "${packEntry.name || packId}" thất bại: ${err?.message || err}`, 'error');
        }
      }
      if (!disposed) {
        await reinspectAll();
        ui.appendLog(
          `Hoàn tất cập nhật hàng loạt: ${okCount} thành công${failCount > 0 ? `, ${failCount} lỗi` : ''}.`,
          failCount > 0 ? 'warn' : 'success'
        );
      }
    } finally {
      updatingAllPacks = false;
      ui.setState({ updatingAllPacks: false, updateStatus, lastUpdateMessage });
    }
  }

  async function handleUpdateManager() {
    if (disposed || updatingManager || busyPackId || updatingAllPacks || !updateStatus?.managerUpdate) return;
    const targetVersion = updateStatus.managerUpdate.latestVersion;
    updatingManager = true;
    ui.setState({ updatingManager: true, error: '' });
    ui.appendLog(`Đang tự cập nhật Tinh Bàn Astaria lên v${targetVersion}...`, 'info');

    const env = buildEnv();
    try {
      await performManagerSelfUpdate({
        activeRoot,
        targetVersion,
        storage: env.localStorage,
        fetchImpl: env.fetch,
      });
    } catch (error) {
      const msg = error?.message || String(error);
      updatingManager = false;
      ui.setState({ updatingManager: false, error: msg });
      ui.appendLog(`Tự cập nhật Tinh Bàn thất bại: ${msg}`, 'error');
    }
  }

  function open() {
    if (disposed) return false;
    const mounted = ui.open();
    if (mounted) {
      if (!hasLoadedOnce) {
        refreshAll();
      } else if (Date.now() - lastCheckedAtMs > 60000) {
        checkForUpdates({ silent: true });
      }
    }
    return mounted;
  }

  function close() {
    ui.close();
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (autoCheckTimer !== null) {
      clearTimeout(autoCheckTimer);
      autoCheckTimer = null;
    }
    qrHighlighter.dispose();
    ui.dispose();
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('pagehide', dispose);
    }
    if (globalThis[GLOBAL_INSTANCE_KEY] === instance) {
      delete globalThis[GLOBAL_INSTANCE_KEY];
    }
  }

  // Register TavernHelper script button (without auto-opening modal)
  try {
    if (typeof globalThis.appendInexistentScriptButtons === 'function') {
      globalThis.appendInexistentScriptButtons([{ name: BUTTON_NAME, visible: true }]);
    }
    if (typeof globalThis.eventOn === 'function' && typeof globalThis.getButtonEvent === 'function') {
      globalThis.eventOn(globalThis.getButtonEvent(BUTTON_NAME), open);
    } else if (typeof globalThis.eventOnButton === 'function') {
      globalThis.eventOnButton(BUTTON_NAME, open);
    }
  } catch (_) {
    // Ignore button registration errors outside TavernHelper runtime
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', dispose, { once: true });
  }

  const instance = {
    open,
    close,
    dispose,
    version,
    checkForUpdates,
    getUpdateStatus: () => updateStatus,
    updatePack: handleUpdatePack,
    updateAllPacks: handleUpdateAllPacks,
    updateManager: handleUpdateManager,
  };

  globalThis[GLOBAL_INSTANCE_KEY] = instance;

  const autoCheckDelayMs = typeof options?.autoCheckDelayMs === 'number'
    ? options.autoCheckDelayMs
    : 350;
  if (autoCheckDelayMs === 0) {
    Promise.resolve().then(() => {
      if (!disposed) {
        checkForUpdates({ silent: true });
      }
    });
  } else if (autoCheckDelayMs > 0) {
    autoCheckTimer = setTimeout(() => {
      autoCheckTimer = null;
      if (!disposed) {
        checkForUpdates({ silent: true });
      }
    }, autoCheckDelayMs);
  }

  return instance;
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  initManager();
}

export {
  MANAGER_VERSION,
  MANAGER_BUILD_HASH,
  UNSAFE_MANAGED_PREFIXES,
  DISCORD_INVITE_URL,
  SYSTEM_CORE_BASE_CONFLICT_RULE,
  MANAGER_NAME,
  MANAGER_SUBTITLE,
  DEFAULT_ROOT,
  DEFAULT_ONLINE_ROOTS,
  DEFAULT_ONLINE_ASSET_SITE_BASES,
  DEFAULT_PACK_ASSET_TIMEOUT_MS,
  DEFAULT_MANIFEST_TIMEOUT_MS,
  DEFAULT_SCRIPT_ID,
  BUTTON_NAME,
  LEDGER_STORAGE_PREFIX,
  MANAGED_META_KEY,
  HOST_CONTAINER_ID,
  GLOBAL_INSTANCE_KEY,
  LOADER_CTX_KEY,
  DEFAULT_ACTIVE_TAB,
  TAB_STORAGE_KEY,
  THEME_STORAGE_KEY,
  VIEW_MODE_STORAGE_KEY,
  DEFAULT_VIEW_MODE,
  SLIDE_MIN_PACKS,
  PREFERRED_VERSION_STORAGE_KEY,
  CTM_TABS,
  COPY_VI,
  structuredCloneSafe,
  normalizeName,
  normalizeCompact,
  stWorldInfoEntryToTavern,
  stWorldInfoFileToTavernEntries,
  stRegexToTavernRegex,
  stScriptToTavernScript,
  normalizeRoots,
  resolvePackAssetUrl,
  fetchJsonWithTimeout,
  fetchRegistry,
  fetchCatalogGuides,
  buildCandidateRoots,
  fetchPackManifest,
  fetchPackBundle,
  resolveEnv,
  resolveCharKey,
  createLedgerStore,
  isSafeManagedPrefix,
  getManagedNamePrefixes,
  isManagedWorldbookEntry,
  getEffectiveLorebookConflictRules,
  matchCrossDlcLorebookRule,
  findConflictingWorldbookEntries,
  findConflictingRegexes,
  rewriteScriptCtmOrigin,
  rewriteRegexAssetOrigin,
  inspectPackState,
  collectExclusivePackIds,
  findActiveExclusiveConflicts,
  enablePack,
  disablePack,
  compareVersions,
  evaluatePackUpdate,
  evaluateUpdates,
  buildUpdateSummaryText,
  createQrButtonHighlighter,
  performManagerSelfUpdate,
  UI_THEMES,
  DEFAULT_THEME_ID,
  GOOGLE_FONTS_URL,
  getTabAccentKey,
  getBrandMarkSvg,
  getAstrolabeBackdropSvg,
  getTabEmblemSvg,
  getCardFiligreeSvg,
  UI_STYLES,
  resolveSafeMediaUrl,
  resolveTabId,
  getStatusMeta,
  createGalleryCard,
  createShowcaseCard,
  createSlideShowcase,
  createDetailShowcase,
  resolvePackTab,
  resolveUiExclusiveConflicts,
  createManagerUi,
  initManager,
};

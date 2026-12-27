// 05_Cap_Nhat/Auto_Regex_1.2.2_VietHoa/src/cores.json
var cores_default = {
  rules: [
    "giraffe",
    "otto",
    "leinao",
    "abby",
    "dalian",
    "nailong",
    "nightingale",
    "aria",
    "lilith",
    "amiya",
    "quixote",
    "tsukumo"
  ],
  systemCores: {
    "Hạch tâm Hươu Cao Cổ": ["Cốt Lõi Hươu Cao Cổ", "Làm Đẹp Đối Thoại Hươu Cao Cổ"],
    "Otto · Apocalypse cốt lõi": ["Lõi Định Mệnh - Otto"],
    "Loại Não Nương": ["Lõi Định Mệnh - Loại Não Nương"],
    "Cốt lõi Abigail - Biểu": ["Lõi Định Mệnh - Làm Đẹp Abigail - Biểu", "Lõi Định Mệnh - Kỹ Năng Thưởng Abigail"],
    "Abigail Hạch Tâm - Lý": ["Lõi Định Mệnh - Làm Đẹp Abigail - Lý", "Lõi Định Mệnh - Kỹ Năng Thưởng Abigail"],
    Dalian: ["Lõi Định Mệnh - Dalian"],
    "Cốt lõi Nãi Long": ["Lõi Định Mệnh - Nãi Long"],
    "Hạch Tâm Tiểu Dạ Oanh": ["Lõi Định Mệnh - Tiểu Dạ Oanh"],
    Arya: ["Lõi Định Mệnh - Arya"],
    Lilith: ["Lõi Định Mệnh - Lilith", "Lõi Định Mệnh - Hộp Thoại Lilith"],
    "Cốt Lõi Amiya": ["Lõi Định Mệnh - Amiya"],
    "Cốt Lõi Don Quixote": ["Lõi Định Mệnh - Don Quixote"],
    "Cửu Thập Cửu Dạ Mộng": ["Hiển Thị Hội Thoại Độc Giả", "Protelysion - Mê Cung Biển Sách"]
  },
  runtimes: {
    Lilith: "lilith",
    "Cốt Lõi Amiya": "amiya",
    "Cốt Lõi Don Quixote": "quixote",
    "Cửu Thập Cửu Dạ Mộng": "tsukumo"
  }
};

// 05_Cap_Nhat/Auto_Regex_1.2.2_VietHoa/src/index.ts
var ASSET_BASE = import.meta.url.slice(0, import.meta.url.lastIndexOf("/"));
var REGEX_JSON_URLS = [`${ASSET_BASE}/regex.json`];
var PORTRAIT_CDN_BASE = "https://cdn.poem-of-destiny.com/assets/1.2.2/auto-regex";
var ASSET_BASE_TOKEN = "__AUTO_REGEX_BASE__";
var SYSTEM_REGEX_PREFIXES = cores_default.systemCores;
var VI_BEAUTIFIER_PREFIXES = [
  "Lõi Định Mệnh - ",
  "Cốt Lõi Hươu Cao Cổ",
  "Làm Đẹp Đối Thoại Hươu Cao Cổ",
  "Hiển Thị Hội Thoại Độc Giả",
  "Protelysion - "
];
var LEGACY_PREFIXES = [
  "命定核心-",
  "长颈鹿核心",
  "长颈鹿对话美化",
  "读者对话渲染",
  "普罗泰利西翁-"
];
var isSystemBeautifier = (name) => VI_BEAUTIFIER_PREFIXES.some((prefix) => name.startsWith(prefix)) || LEGACY_PREFIXES.some((prefix) => name.startsWith(prefix)) || Object.values(SYSTEM_REGEX_PREFIXES).flat().some((prefix) => name.startsWith(prefix));
var matchesSystemCore = (name, core) => SYSTEM_REGEX_PREFIXES[core]?.some((prefix) => name.startsWith(prefix)) ?? false;
var CORE_RUNTIMES = cores_default.runtimes ?? {};
$(async () => {
  console.info("Auto-Regex: Đã tải script Auto-Regex thích ứng");
  let regexData = [];
  try {
    console.info("Auto-Regex: Đang tải regex.json...");
    let loaded = false;
    for (let i = 0; i < REGEX_JSON_URLS.length; i++) {
      const url = REGEX_JSON_URLS[i];
      try {
        console.info(`Auto-Regex: Thử tải từ URL thứ ${i + 1}: ${url}`);
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        regexData = await response.json();
        console.info(`Auto-Regex: Đã tải thành công ${regexData.length} quy tắc từ URL thứ ${i + 1}`);
        loaded = true;
        break;
      } catch (urlError) {
        console.warn(`Auto-Regex: Tải từ URL thứ ${i + 1} thất bại:`, urlError);
        if (i < REGEX_JSON_URLS.length - 1) {
          console.info("Auto-Regex: Đang thử URL dự phòng tiếp theo...");
        }
      }
    }
    if (!loaded) {
      throw new Error("Không thể tải regex.json từ tất cả các URL cấu hình");
    }
  } catch (error) {
    console.error("Auto-Regex: Tải cấu hình quy tắc thất bại:", error);
    toastr.error("Auto-Regex: Tải quy tắc thất bại, vui lòng kiểm tra server cục bộ hoặc kết nối mạng");
    return;
  }
  const VARIABLE_KEY = "adaptive_regex_names";
  let isSyncing = false;
  let syncAgain = false;
  const automaticallyRegistered = /* @__PURE__ */ new Map();
  const currentContext = () => {
    const chatId = SillyTavern.getCurrentChatId();
    const characterId = SillyTavern.characterId;
    const name = SillyTavern.characters[Number(characterId)]?.avatar;
    return chatId && name ? { chatId, characterId, option: { type: "character", name } } : null;
  };
  const stillIn = (context) => {
    const now = currentContext();
    return !!now && now.chatId === context.chatId && now.characterId === context.characterId && now.option.name === context.option.name;
  };
  const finishSync = () => {
    isSyncing = false;
    if (syncAgain) {
      syncAgain = false;
      void scanAndUpdateVariable();
    }
  };
  let lastChatId = null;
  let syncTimeout = null;
  let cachedPatterns = null;
  let cachedEnabledRules = null;
  let catalogueOrder = null;
  const clearCache = () => {
    cachedPatterns = null;
    cachedEnabledRules = null;
    catalogueOrder = null;
    console.info("Auto-Regex: Đã xóa bộ nhớ đệm");
  };
  void clearCache;
  console.info(`Auto-Regex: Đã nạp thành công ${regexData.length} quy tắc`);
  const getEnabledRegexRules = () => {
    if (cachedEnabledRules !== null) {
      return cachedEnabledRules;
    }
    cachedEnabledRules = regexData.filter((rule) => !rule.disabled).map((rule) => ({
      id: rule.id,
      script_name: rule.scriptName,
      enabled: true,
      scope: "character",
      find_regex: rule.findRegex,
      replace_string: String(rule.replaceString).replaceAll(ASSET_BASE_TOKEN, PORTRAIT_CDN_BASE),
      trim_strings: Array.isArray(rule.trimStrings) ? [...rule.trimStrings] : [],
      source: {
        user_input: false,
        ai_output: true,
        slash_command: false,
        world_info: false,
        reasoning: false
      },
      destination: {
        display: true,
        prompt: false
      },
      run_on_edit: rule.runOnEdit ?? true,
      min_depth: rule.minDepth ?? null,
      max_depth: rule.maxDepth ?? 10
    }));
    return cachedEnabledRules;
  };
  const catalogueIndex = (name) => {
    if (catalogueOrder === null) {
      catalogueOrder = new Map(getEnabledRegexRules().map((r, i) => [r.script_name, i]));
    }
    return catalogueOrder.get(name);
  };
  const orderLikeCatalogue = (regexes) => {
    const slots = [];
    regexes.forEach((r, i) => {
      if (catalogueIndex(r.script_name) !== void 0) slots.push(i);
    });
    const sorted = slots.map((i) => regexes[i]).sort((a, b) => catalogueIndex(a.script_name) - catalogueIndex(b.script_name));
    const result = [...regexes];
    slots.forEach((slot, k) => {
      result[slot] = sorted[k];
    });
    return result;
  };
  const isInCatalogueOrder = (regexes) => orderLikeCatalogue(regexes).every((r, i) => r === regexes[i]);
  const extractDetectionPatterns = () => {
    if (cachedPatterns !== null) {
      return cachedPatterns;
    }
    const result = regexData.filter((rule) => !rule.disabled).map((rule) => {
      let patternStr = rule.findRegex;
      const match = patternStr.match(/^\/(.+)\/([gimsuy]*)$/);
      if (match) {
        patternStr = match[1];
      }
      try {
        const pattern = new RegExp(patternStr, "i");
        let quickCheck = "";
        if (patternStr.includes("\\{")) {
          quickCheck = "{";
        } else if (patternStr.includes("<") || patternStr.includes("\\<")) {
          const tagMatch = patternStr.match(/<(\w+)/);
          if (tagMatch) {
            quickCheck = `<${tagMatch[1]}`;
          }
        } else if (patternStr.includes("\\[") || patternStr.includes("\\]")) {
          quickCheck = "[";
        } else if (patternStr.includes("\\(") || patternStr.includes("\\)")) {
          quickCheck = "(";
        } else if (patternStr.startsWith(">")) {
          quickCheck = ">";
        } else if (patternStr.startsWith("<")) {
          const firstTagMatch = patternStr.match(/<(\w+)/);
          if (firstTagMatch) {
            quickCheck = `<${firstTagMatch[1]}`;
          }
        } else {
          quickCheck = patternStr.substring(0, Math.min(15, patternStr.length));
        }
        return {
          scriptName: rule.scriptName,
          pattern,
          quickCheck
        };
      } catch (e) {
        console.warn(`Auto-Regex: Biểu thức chính quy không hợp lệ: ${patternStr}`, e);
        return null;
      }
    }).filter(Boolean);
    cachedPatterns = result;
    return result;
  };
  const detectNeededScriptNames = (messageContent, skipStoredNames = []) => {
    if (!messageContent || messageContent.length < 3) {
      return [];
    }
    const patterns = extractDetectionPatterns();
    const neededNames = [];
    const skipSet = new Set(skipStoredNames);
    const core = getVariables({ type: "chat" }).system_core;
    for (const { scriptName, pattern, quickCheck } of patterns) {
      if (typeof core === "string" && SYSTEM_REGEX_PREFIXES[core] && isSystemBeautifier(scriptName) && !matchesSystemCore(scriptName, core)) {
        continue;
      }
      if (skipSet.has(scriptName)) {
        continue;
      }
      if (quickCheck && !messageContent.includes(quickCheck)) {
        continue;
      }
      try {
        pattern.lastIndex = 0;
        if (pattern.test(messageContent)) {
          neededNames.push(scriptName);
          console.info(`Auto-Regex: Đã phát hiện ${scriptName}`);
        }
      } catch {
      }
    }
    return neededNames;
  };
  const getStoredRegexNames = () => {
    try {
      const chatVars = getVariables({ type: "chat" });
      const stored = chatVars?.[VARIABLE_KEY];
      if (Array.isArray(stored)) {
        return stored.filter((item) => typeof item === "string");
      }
    } catch (e) {
      console.warn("Auto-Regex: Lấy danh sách tên quy tắc đã lưu thất bại:", e);
    }
    return [];
  };
  const saveStoredRegexNames = (names) => {
    try {
      const sortedNames = [...names].sort();
      insertOrAssignVariables({ [VARIABLE_KEY]: sortedNames }, { type: "chat" });
      console.info(`Auto-Regex: Đã lưu ${sortedNames.length} tên quy tắc vào biến trò chuyện`);
    } catch (e) {
      console.warn("Auto-Regex: Lưu danh sách tên quy tắc thất bại:", e);
      throw e;
    }
  };
  const getCharacterCardRegexNames = async (option) => {
    const names = /* @__PURE__ */ new Set();
    const regexes = getTavernRegexes(option);
    regexes.forEach((r) => names.add(r.script_name));
    return names;
  };
  const registerRegexRule = async (rule, option) => {
    try {
      await updateTavernRegexesWith((regexes) => {
        const filtered = regexes.filter((r) => r.script_name !== rule.script_name);
        return orderLikeCatalogue([...filtered, rule]);
      }, option);
      if (!automaticallyRegistered.has(option.name)) automaticallyRegistered.set(option.name, /* @__PURE__ */ new Set());
      automaticallyRegistered.get(option.name).add(rule.script_name);
    } catch (e) {
      console.warn(`Auto-Regex: Đăng ký quy tắc thất bại (${rule.script_name}):`, e);
      throw e;
    }
  };
  const READER_ID = "b1c5a3f2-1007-4e0a-9d7e-5a1e0c0d1007";
  const LEGACY_READER_ID = "67cdbb11-48d4-4c04-80d3-8300d24935f7";
  const LEGACY_READER_NAMES = ["读者对话渲染0821", "读者对话渲染-脚本版"];
  const isLegacyReader = (rule) => rule.id === LEGACY_READER_ID && LEGACY_READER_NAMES.includes(rule.script_name);
  const replaceLegacyReader = async (context) => {
    const fresh = getEnabledRegexRules().find((rule) => rule.id === READER_ID);
    if (!fresh) return;
    const readerName = fresh.script_name;
    const hadLegacy = getTavernRegexes(context.option).some(isLegacyReader);
    if (hadLegacy) {
      if (!stillIn(context)) return;
      await updateTavernRegexesWith((regexes) => {
        if (!stillIn(context)) throw new Error("Cuộc trò chuyện đã chuyển, dừng thay thế quy tắc Độc Giả cũ");
        let hasNew = regexes.some((rule) => rule.script_name === readerName);
        return regexes.flatMap((rule) => {
          if (!isLegacyReader(rule)) return [rule];
          if (hasNew) return [];
          hasNew = true;
          return [{ ...fresh, enabled: rule.enabled }];
        });
      }, context.option);
      for (const legacyName of LEGACY_READER_NAMES) {
        automaticallyRegistered.get(context.option.name)?.delete(legacyName);
      }
    }
    if (!stillIn(context)) return;
    const oldNames = getStoredRegexNames();
    const hasLegacyStored = oldNames.some((name) => LEGACY_READER_NAMES.includes(name));
    if (hadLegacy || hasLegacyStored) {
      const names = oldNames.map((name) => LEGACY_READER_NAMES.includes(name) ? readerName : name);
      if (hadLegacy) names.push(readerName);
      saveStoredRegexNames([...new Set(names)]);
    }
  };
  const isNewerReader = (installed, packaged) => {
    if (installed.id !== READER_ID || packaged.id !== READER_ID || installed.script_name !== packaged.script_name) {
      return false;
    }
    const version = (rule) => rule.replace_string.match(/<!-- READER_LIGHT_VERSION:(\d+(?:\.\d+){1,5}) -->/)?.[1].split(".").map(Number);
    const current = version(installed);
    const target = version(packaged);
    if (!current || !target || ![...current, ...target].every(Number.isSafeInteger)) return false;
    for (let i = 0; i < Math.max(current.length, target.length); i++) {
      const difference = (current[i] ?? 0) - (target[i] ?? 0);
      if (difference !== 0) return difference > 0;
    }
    return false;
  };
  const removeRegexByNames = async (names, option) => {
    if (names.length === 0) return;
    try {
      await updateTavernRegexesWith((regexes) => {
        return regexes.filter((r) => !names.includes(r.script_name));
      }, option);
      console.info(`Auto-Regex: Đã gỡ ${names.length} quy tắc`);
    } catch (e) {
      console.warn("Auto-Regex: Gỡ quy tắc thất bại:", e);
    }
  };
  const syncRegexWithVariable = async () => {
    if (isSyncing) {
      console.info("Auto-Regex: Đang đồng bộ, sẽ đồng bộ lại sau khi hoàn tất");
      syncAgain = true;
      return;
    }
    const context = currentContext();
    if (!context) return;
    try {
      isSyncing = true;
      await replaceLegacyReader(context);
      if (!stillIn(context)) return;
      const variableNames = getStoredRegexNames();
      const variableSet = new Set(variableNames);
      const characterCardNames = await getCharacterCardRegexNames(context.option);
      const characterSet = new Set(characterCardNames);
      const enabledRegexNames = new Set(getEnabledRegexRules().map((r) => r.script_name));
      const toRemove = [];
      for (const name of characterCardNames) {
        if (!variableSet.has(name) && enabledRegexNames.has(name)) {
          toRemove.push(name);
        }
      }
      const toRegister = [];
      for (const name of variableNames) {
        if (!characterSet.has(name)) {
          toRegister.push(name);
        }
      }
      toRegister.sort((a, b) => (catalogueIndex(a) ?? Infinity) - (catalogueIndex(b) ?? Infinity));
      if (toRemove.length > 0) {
        if (!stillIn(context)) return;
        await removeRegexByNames(toRemove, context.option);
        console.info(`Auto-Regex: Đã gỡ ${toRemove.length} quy tắc không còn trong danh sách biến: ${toRemove.join(", ")}`);
      }
      if (toRegister.length > 0) {
        const allRules = getEnabledRegexRules();
        let registeredCount = 0;
        for (const name of toRegister) {
          const rule = allRules.find((r) => r.script_name === name);
          if (rule) {
            if (!stillIn(context)) {
              console.info("Auto-Regex: Cuộc trò chuyện đã chuyển, dừng đăng ký quy tắc của cuộc trò chuyện trước");
              return;
            }
            await registerRegexRule(rule, context.option);
            registeredCount++;
            console.info(`Auto-Regex: Đã đăng ký ${name}`);
          }
        }
        if (registeredCount > 0) {
          console.info(`Auto-Regex: Đã đăng ký tổng cộng ${registeredCount} quy tắc`);
        }
      }
      const catalogue = new Map(getEnabledRegexRules().map((r) => [r.script_name, r]));
      const outdated = (r) => {
        const fresh = catalogue.get(r.script_name);
        return !!fresh && !isNewerReader(r, fresh) && (r.find_regex !== fresh.find_regex || r.replace_string !== fresh.replace_string);
      };
      const stale = getTavernRegexes(context.option).filter(outdated).map((r) => r.script_name);
      if (stale.length > 0) {
        if (!stillIn(context)) return;
        await updateTavernRegexesWith(
          (regexes) => regexes.map((r) => outdated(r) ? { ...catalogue.get(r.script_name), id: r.id, enabled: r.enabled } : r),
          context.option
        );
        console.info(`Auto-Regex: Đã cập nhật ${stale.length} quy tắc có nội dung cũ: ${stale.join(", ")}`);
      }
      if (!isInCatalogueOrder(getTavernRegexes(context.option))) {
        if (!stillIn(context)) return;
        await updateTavernRegexesWith(orderLikeCatalogue, context.option);
        console.info("Auto-Regex: Đã sắp xếp lại quy tắc theo thứ tự danh mục");
      } else if (toRemove.length === 0 && toRegister.length === 0 && stale.length === 0) {
        console.info("Auto-Regex: Danh sách biến và quy tắc trên thẻ nhân vật đã đồng bộ, không cần cập nhật");
      }
    } catch (e) {
      console.error("Auto-Regex: Đồng bộ danh sách quy tắc thất bại:", e);
    } finally {
      finishSync();
    }
  };
  let activeRuntime = null;
  let runtimeTask = Promise.resolve();
  const wantedRuntimeCore = () => {
    const core = getVariables({ type: "chat" }).system_core;
    if (typeof core === "string" && SYSTEM_REGEX_PREFIXES[core]) {
      return CORE_RUNTIMES[core] ? core : null;
    }
    const stored = getStoredRegexNames();
    return Object.keys(CORE_RUNTIMES).find((name) => stored.some((rule) => matchesSystemCore(rule, name))) ?? null;
  };
  const stopRuntime = () => {
    if (!activeRuntime) return;
    const { core, module } = activeRuntime;
    activeRuntime = null;
    try {
      module.stop?.();
      console.info(`Auto-Regex: Đã dừng script nền của "${core}"`);
    } catch (e) {
      console.warn(`Auto-Regex: Dừng script nền của "${core}" thất bại:`, e);
    }
  };
  const syncRuntime = () => runtimeTask = runtimeTask.then(async () => {
    let core;
    try {
      core = wantedRuntimeCore();
    } catch (e) {
      console.warn("Auto-Regex: Đọc system_core thất bại:", e);
      return;
    }
    if (activeRuntime?.core === core) return;
    stopRuntime();
    if (!core) return;
    const url = `${ASSET_BASE}/runtimes/${CORE_RUNTIMES[core]}.js`;
    try {
      const module = await import(
        /* @vite-ignore */
        url
      );
      if (wantedRuntimeCore() !== core) return;
      await module.start?.({ base: ASSET_BASE });
      activeRuntime = { core, module };
      console.info(`Auto-Regex: Đã khởi chạy script nền của "${core}"`);
    } catch (e) {
      console.error(`Auto-Regex: Tải script nền của "${core}" thất bại:`, e);
      toastr.warning(`Một phần giao diện của "${core}" chưa thể tải, hãy làm mới trang và thử lại`);
    }
  });
  const scanAndUpdateVariable = async () => {
    try {
      await scanMessages();
    } finally {
      await syncRuntime();
    }
  };
  const scanMessages = async () => {
    try {
      console.info("Auto-Regex: Bắt đầu quét tin nhắn cuối cùng");
      const messages = getChatMessages(-1);
      console.info("Auto-Regex: Tin nhắn thu được:", messages);
      if (!messages || messages.length === 0) {
        console.info("Auto-Regex: Không tìm thấy tin nhắn, đồng bộ các quy tắc đã lưu");
        await syncRegexWithVariable();
        return;
      }
      const lastMessage = messages[0];
      const messageContent = lastMessage.message;
      console.info("Auto-Regex: Nội dung tin nhắn:", messageContent);
      const storedNames = getStoredRegexNames();
      console.info("Auto-Regex: Tên quy tắc đã lưu:", storedNames);
      const detectedNames = detectNeededScriptNames(messageContent, storedNames);
      console.info("Auto-Regex: Tên quy tắc mới phát hiện:", detectedNames);
      const combinedNames = [.../* @__PURE__ */ new Set([...storedNames, ...detectedNames])];
      console.info("Auto-Regex: Tên quy tắc sau khi gộp:", combinedNames);
      const storedSorted = [...storedNames].sort().join(",");
      const combinedSorted = [...combinedNames].sort().join(",");
      console.info("Auto-Regex: Danh sách đã lưu (đã sắp xếp):", storedSorted);
      console.info("Auto-Regex: Danh sách sau gộp (đã sắp xếp):", combinedSorted);
      if (storedSorted !== combinedSorted) {
        console.info(`Auto-Regex: Phát hiện thay đổi, cập nhật từ ${storedNames.length} lên ${combinedNames.length} quy tắc`);
        saveStoredRegexNames(combinedNames);
        await syncRegexWithVariable();
      } else {
        await syncRegexWithVariable();
      }
    } catch (e) {
      console.error("Auto-Regex: Quét tin nhắn để cập nhật biến thất bại:", e);
    }
  };
  let previousStoredNames = [];
  const watchVariableChange = () => {
    previousStoredNames = getStoredRegexNames();
    const originalReplaceVariables = replaceVariables;
    window.replaceVariables = function(variables, option) {
      const result = originalReplaceVariables.call(this, variables, option);
      if (!isSyncing && (option?.type === "chat" || !option)) {
        const currentStoredNames = getStoredRegexNames();
        const currentSorted = [...currentStoredNames].sort().join(",");
        const previousSorted = [...previousStoredNames].sort().join(",");
        if (currentSorted !== previousSorted) {
          console.info("Auto-Regex: Biến đã thay đổi, làm mới danh sách quy tắc");
          if (syncTimeout) {
            clearTimeout(syncTimeout);
          }
          syncTimeout = setTimeout(() => {
            syncRegexWithVariable().then(() => {
              previousStoredNames = getStoredRegexNames();
            });
          }, 500);
        }
      }
      return result;
    };
  };
  const forceUpdateSystemBeautifiers = async () => {
    if (isSyncing) {
      toastr.info("Quy tắc làm đẹp đang được cập nhật, vui lòng thử lại sau");
      return;
    }
    isSyncing = true;
    try {
      const chatId = SillyTavern.getCurrentChatId();
      const characterId = SillyTavern.characterId;
      const characterName = SillyTavern.characters[Number(characterId)]?.avatar;
      if (!chatId || !characterName) {
        toastr.warning("Vui lòng mở cuộc trò chuyện với nhân vật trước khi cập nhật quy tắc làm đẹp");
        return;
      }
      const presetName = SillyTavern.getPresetManager("openai").getSelectedPresetName();
      const characterOption = { type: "character", name: characterName };
      const core = getVariables({ type: "chat" }).system_core;
      if (typeof core !== "string" || !core.trim()) {
        toastr.warning("Cuộc trò chuyện hiện chưa có lõi hệ thống (system_core), vui lòng chọn lõi hệ thống rồi thử lại");
        return;
      }
      const targetRules = getEnabledRegexRules().filter((rule) => matchesSystemCore(rule.script_name, core));
      if (targetRules.length === 0) {
        toastr.warning(`Chưa tìm thấy quy tắc làm đẹp tương ứng với "${core}", vui lòng kiểm tra lại tên lõi hệ thống`);
        return;
      }
      const scopes = ["character", "global", "preset"];
      const scopeLabels = { character: "Thẻ nhân vật", global: "Toàn cục", preset: "Preset" };
      const conflicts = scopes.flatMap((type) => getTavernRegexes(type === "character" ? characterOption : { type }).filter(
        (rule) => isSystemBeautifier(rule.script_name) && !(type === "character" && targetRules.some((target) => target.id === rule.id || target.script_name === rule.script_name))
      ).map((rule) => ({ ...rule, type })));
      let action = "keep";
      if (conflicts.length > 0) {
        const result = await SillyTavern.callGenericPopup(
          `<h3>Cập nhật làm đẹp bắt buộc</h3><p>Lõi hệ thống hiện tại: ${_.escape(core)}. Sẽ cài lại ${targetRules.length} quy tắc tương ứng.</p><p>Các quy tắc tương ứng sẽ được cài vào thẻ nhân vật hiện tại. Việc tắt hoặc xóa quy tắc Toàn cục / Preset cũng sẽ ảnh hưởng đến các cuộc trò chuyện khác đang dùng chúng.</p><p>Phát hiện thêm các quy tắc làm đẹp hệ thống sau, vui lòng chọn cách xử lý:</p><ul>` + conflicts.map((rule) => `<li>${_.escape(rule.script_name)} (${scopeLabels[rule.type]}, ${rule.enabled ? "Đang bật" : "Đang tắt"})</li>`).join("") + "</ul><p>Lựa chọn của bạn sẽ áp dụng cho toàn bộ các quy tắc được liệt kê ở trên.</p>",
          SillyTavern.POPUP_TYPE.TEXT,
          "",
          {
            okButton: "Giữ lại và cập nhật",
            cancelButton: "Hủy",
            customButtons: [
              { text: "Tắt và cập nhật", result: SillyTavern.POPUP_RESULT.CUSTOM1 },
              { text: "Xóa và cập nhật", result: SillyTavern.POPUP_RESULT.CUSTOM2 }
            ],
            defaultResult: SillyTavern.POPUP_RESULT.CANCELLED,
            allowVerticalScrolling: true
          }
        );
        if (result === SillyTavern.POPUP_RESULT.CUSTOM1) action = "disable";
        else if (result === SillyTavern.POPUP_RESULT.CUSTOM2) action = "remove";
        else if (result !== SillyTavern.POPUP_RESULT.AFFIRMATIVE) return;
      }
      if (SillyTavern.getCurrentChatId() !== chatId || SillyTavern.characterId !== characterId || getVariables({ type: "chat" }).system_core !== core || SillyTavern.getPresetManager("openai").getSelectedPresetName() !== presetName) {
        toastr.warning('Cuộc trò chuyện, preset hoặc lõi hệ thống đã thay đổi, vui lòng nhấn "Cập nhật làm đẹp bắt buộc" lại');
        return;
      }
      const applyChoice = (regexes, type) => regexes.flatMap((rule) => {
        if (action === "keep" || !conflicts.some((other) => other.type === type && other.id === rule.id && other.script_name === rule.script_name)) {
          return [rule];
        }
        return action === "remove" ? [] : [{ ...rule, enabled: false }];
      });
      const updated = await updateTavernRegexesWith((regexes) => orderLikeCatalogue([
        ...applyChoice(regexes, "character").filter((rule) => !targetRules.some((target) => target.id === rule.id || target.script_name === rule.script_name)),
        ...targetRules
      ]), characterOption);
      if (SillyTavern.getCurrentChatId() !== chatId || SillyTavern.characterId !== characterId || getVariables({ type: "chat" }).system_core !== core) {
        throw new Error("Cuộc trò chuyện hoặc lõi hệ thống đã thay đổi trong lúc cập nhật, đã dừng các thao tác tiếp theo");
      }
      for (const rule of [...targetRules, ...conflicts.filter((rule2) => rule2.type === "character")]) {
        automaticallyRegistered.get(characterName)?.delete(rule.script_name);
      }
      const catalogueNames = new Set(getEnabledRegexRules().map((rule) => rule.script_name));
      saveStoredRegexNames([.../* @__PURE__ */ new Set([
        ...getStoredRegexNames().filter((name) => !isSystemBeautifier(name)),
        ...updated.filter((rule) => catalogueNames.has(rule.script_name)).map((rule) => rule.script_name)
      ])]);
      if (action !== "keep") {
        for (const type of ["global", "preset"]) {
          if (conflicts.some((rule) => rule.type === type)) {
            if (SillyTavern.getPresetManager("openai").getSelectedPresetName() !== presetName) {
              throw new Error("Preset đã thay đổi trong lúc cập nhật, đã dừng các thao tác tiếp theo");
            }
            await updateTavernRegexesWith((regexes) => applyChoice(regexes, type), { type });
          }
        }
      }
      toastr.success(`Đã cập nhật ${targetRules.length} quy tắc làm đẹp cho "${core}"`);
    } catch (error) {
      console.error("Auto-Regex: Cập nhật làm đẹp bắt buộc thất bại:", error);
      toastr.error("Cập nhật làm đẹp chưa hoàn tất, vui lòng thử lại; các thay đổi đã thực hiện trước đó vẫn được giữ nguyên");
    } finally {
      finishSync();
      void syncRuntime();
    }
  };
  appendInexistentScriptButtons([{ name: "Cập nhật làm đẹp bắt buộc", visible: true }]);
  eventOn(getButtonEvent("Cập nhật làm đẹp bắt buộc"), forceUpdateSystemBeautifiers);
  eventOn(tavern_events.MESSAGE_RECEIVED, async (messageId) => {
    console.info(`Auto-Regex: Nhận tin nhắn mới ${messageId}, đang quét tầng mới nhất`);
    await scanAndUpdateVariable();
  });
  eventOn(tavern_events.CHAT_CHANGED, async (chatFileName) => {
    console.info(`Auto-Regex: Phát hiện chuyển cuộc trò chuyện sang ${chatFileName}`);
    if (lastChatId === chatFileName) {
      return;
    }
    lastChatId = chatFileName;
    if (syncTimeout) {
      clearTimeout(syncTimeout);
    }
    syncTimeout = setTimeout(async () => {
      await scanAndUpdateVariable();
    }, 500);
  });
  $(window).on("pagehide", async () => {
    stopRuntime();
    for (const [name, names] of automaticallyRegistered) {
      if (names.size === 0) continue;
      await removeRegexByNames([...names], { type: "character", name });
      console.info(`Auto-Regex: Đã gỡ ${names.size} quy tắc tự động đăng ký khỏi ${name}`);
    }
    console.info("Auto-Regex: Đã gỡ script Auto-Regex thích ứng");
  });
  console.info("Auto-Regex: Bắt đầu khởi tạo");
  await scanAndUpdateVariable();
  watchVariableChange();
  const enabledRules = regexData.filter((r) => !r.disabled).length;
  console.info(`Auto-Regex: Đã chuẩn bị ${enabledRules} quy tắc để nhận diện`);
});

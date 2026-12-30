
/* === MERGED MODULE: hhl-config.js === */
/* Hồng Hoang Lộ — Single Source of Truth Configuration (V22).
   Unifies hero definitions, realm limits, fragment caps, and save versioning
   across all narrative, combat, and progression modules. */
(function (global) {
  'use strict';

  const HERO_ROSTER = Object.freeze([
    Object.freeze({ index: 0, id: 'Hàn Phong',   name: 'Hàn Phong',   role: 'Kiếm Tu', daoPath: 'Thanh Liên Kiếm Đạo', coreMechanic: 'Kiếm Ý Luân Hồi',    element: 'Mộc',  chapter: 0, place: 'Thanh Khâu Cổ Lâm' }),
    Object.freeze({ index: 1, id: 'Liễu Nguyệt', name: 'Liễu Nguyệt', role: 'Y Tu',    daoPath: 'Thủy Nguyệt Y Đạo',   coreMechanic: 'Thủy Nguyệt Hồi Âm', element: 'Thủy', chapter: 1, place: 'Hàn Uyên Băng Cốc' }),
    Object.freeze({ index: 2, id: 'Thạch Cương', name: 'Thạch Cương', role: 'Thể Tu',  daoPath: 'Trấn Nhạc Thể Đạo',   coreMechanic: 'Trấn Nhạc Bất Động', element: 'Thổ',  chapter: 3, place: 'Vạn Cốt Hoang Nguyên' }),
    Object.freeze({ index: 3, id: 'Diệm Linh',   name: 'Diệm Linh',   role: 'Pháp Tu', daoPath: 'Xích Viêm Pháp Đạo',  coreMechanic: 'Tam Muội Tân Lô',    element: 'Hỏa',  chapter: 2, place: 'Xích Viêm Hỏa Vực' }),
    Object.freeze({ index: 4, id: 'Tạ Vân Chi',  name: 'Tạ Vân Chi',  role: 'Trận Tu', daoPath: 'Cửu Cung Trận Đạo',   coreMechanic: 'Cửu Cung Thiên Đồ',  element: 'Kim',  chapter: 5, place: 'Cửu Thiên Lôi Trì' })
  ]);

  const HERO_NAMES = Object.freeze(HERO_ROSTER.map(h => h.name));
  const HERO_INDICES = Object.freeze(HERO_ROSTER.map(h => h.index));
  const RECRUIT_ORDER = Object.freeze([
    Object.freeze({ name: 'Hàn Phong',   chapter: 0, place: 'Thanh Khâu Cổ Lâm' }),
    Object.freeze({ name: 'Liễu Nguyệt', chapter: 1, place: 'Hàn Uyên Băng Cốc' }),
    Object.freeze({ name: 'Diệm Linh',   chapter: 2, place: 'Xích Viêm Hỏa Vực' }),
    Object.freeze({ name: 'Thạch Cương', chapter: 3, place: 'Vạn Cốt Hoang Nguyên' }),
    Object.freeze({ name: 'Tạ Vân Chi',  chapter: 5, place: 'Cửu Thiên Lôi Trì' })
  ]);

  const REALM_NAMES = Object.freeze([
    'Luyện Khí', 'Trúc Cơ', 'Kim Đan', 'Nguyên Anh', 'Hóa Thần', 'Đăng Thiên'
  ]);

  const ZONES = Object.freeze([
    'Thanh Khâu Cổ Lâm',
    'Hàn Uyên Băng Cốc',
    'Xích Viêm Hỏa Vực',
    'Vạn Cốt Hoang Nguyên',
    'U Minh Huyết Hải',
    'Cửu Thiên Lôi Trì',
    'Táng Tiên Cấm Địa'
  ]);

  const CHAPTER_BIOME_ASSETS = Object.freeze([
    'assets/bg/biome-forest.webp',
    'assets/bg/biome-ice.webp',
    'assets/bg/biome-lava.webp',
    'assets/bg/biome-ruins.webp',
    'assets/bg/biome-blood.webp',
    'assets/bg/biome-storm.webp',
    'assets/bg/biome-void.webp'
  ]);

  const SAVE_VERSION = 26;
  const LEGACY_SAVE_VERSION = 9;
  const MAX_PARTY_SIZE = HERO_ROSTER.length;
  const MAX_REALMS = REALM_NAMES.length; // 6 Đại Cảnh Giới
  const TOTAL_EVO_LAYERS = 14;           // Nén trọn 14 tầng tiến hóa vào 6 Đại Cảnh Giới
  const TOTAL_DAOS = 15;                 // 5 Đạo Căn Nguyên + 10 Đạo Tự Do
  const TOTAL_MANUALS = 75;              // 15 Đạo × 5 Bộ Công Pháp
  const MAX_SUB_DAO_RANK = 5;            // Phụ tu tối đa Đạo Giả (Cấp 5)
  const SUB_STAGES_PER_REALM = 9;
  const MAX_CULT_LEVEL = MAX_REALMS * SUB_STAGES_PER_REALM; // 54
  const MAX_FRAGMENTS = 7;
  const MAX_FLOORS = 49;
  const MAX_AUDIO_VOICES = 8;

  const HHL_CONFIG = Object.freeze({
    VERSION: '26.0.0',
    SAVE_VERSION,
    LEGACY_SAVE_VERSION,
    HERO_ROSTER,
    HERO_NAMES,
    HERO_INDICES,
    RECRUIT_ORDER,
    REALM_NAMES,
    ZONES,
    CHAPTER_BIOME_ASSETS,
    MAX_PARTY_SIZE,
    MAX_REALMS,
    TOTAL_EVO_LAYERS,
    TOTAL_DAOS,
    TOTAL_MANUALS,
    MAX_SUB_DAO_RANK,
    SUB_STAGES_PER_REALM,
    MAX_CULT_LEVEL,
    MAX_FRAGMENTS,
    MAX_FLOORS,
    MAX_AUDIO_VOICES,
    isHeroName(name) {
      return HERO_NAMES.includes(name);
    },
    heroIndexByName(name) {
      return HERO_NAMES.indexOf(name);
    },
    heroMeta(nameOrIndex) {
      if (typeof nameOrIndex === 'number') return HERO_ROSTER[nameOrIndex] || null;
      return HERO_ROSTER.find(h => h.name === nameOrIndex || h.id === nameOrIndex) || null;
    }
  });

  global.HHL_CONFIG = HHL_CONFIG;
  global.SAVE_VERSION = SAVE_VERSION;
})(typeof window !== 'undefined' ? window : globalThis);
;

/* === MERGED MODULE: hhl-hooks.js === */
/* Hồng Hoang Lộ — Central State Bus & Hook Registry (window.HHL_HOOKS).
   Replaces uncontrolled global function monkey-patching with deterministic,
   prioritized, traceable event hooks across all game modules. */
(function (global) {
  'use strict';

  const registry = Object.create(null);
  const history = [];
  let traceEnabled = false;

  function ensureList(eventName) {
    if (!registry[eventName]) registry[eventName] = [];
    return registry[eventName];
  }

  function register(eventName, id, handler, priority) {
    if (!eventName || typeof handler !== 'function') return () => {};
    const list = ensureList(eventName);
    const key = String(id || ('hook_' + (list.length + 1)));
    const prio = Number.isFinite(priority) ? priority : 50;
    const existingIdx = list.findIndex(item => item.id === key);
    const entry = { id: key, handler, priority: prio };
    if (existingIdx >= 0) list[existingIdx] = entry;
    else list.push(entry);
    list.sort((a, b) => a.priority - b.priority);
    return () => unregister(eventName, key);
  }

  function unregister(eventName, id) {
    const list = registry[eventName];
    if (!list) return false;
    const idx = list.findIndex(item => item.id === id);
    if (idx >= 0) {
      list.splice(idx, 1);
      return true;
    }
    return false;
  }

  function run(eventName, payload) {
    const list = registry[eventName];
    const ctx = payload && typeof payload === 'object' ? payload : { value: payload };
    if (traceEnabled) {
      const stamp = { ts: Date.now(), event: eventName, hooks: list ? list.map(h => h.id) : [] };
      history.push(stamp);
      if (history.length > 120) history.shift();
      console.debug('[HHL_HOOKS]', eventName, stamp.hooks);
    }
    if (!list || !list.length) return ctx;
    for (const item of list.slice()) {
      try {
        const res = item.handler(ctx);
        if (res === false || ctx.cancelled) {
          ctx.cancelled = true;
          break;
        }
      } catch (err) {
        console.error('[HHL_HOOKS] Error in hook "' + eventName + ':' + item.id + '"', err);
        if (eventName !== 'onError') {
          run('onError', { source: 'HHL_HOOKS:' + eventName + ':' + item.id, error: err });
        }
      }
    }
    return ctx;
  }

  function list(eventName) {
    if (eventName) return (registry[eventName] || []).map(h => ({ id: h.id, priority: h.priority }));
    const out = {};
    for (const key of Object.keys(registry)) {
      out[key] = registry[key].map(h => ({ id: h.id, priority: h.priority }));
    }
    return out;
  }

  function setTrace(enabled) {
    traceEnabled = !!enabled;
  }

  function getHistory() {
    return history.slice();
  }

  const api = {
    register,
    on: register,
    unregister,
    off: unregister,
    run,
    emit: run,
    list,
    setTrace,
    getHistory
  };

  global.HHL_HOOKS = api;
})(typeof window !== 'undefined' ? window : globalThis);

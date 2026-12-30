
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

  const DIFFICULTY_ORDER = Object.freeze(['casual', 'standard', 'hard', 'hell']);
  const DIFFICULTY_MODES = Object.freeze({
    casual: Object.freeze({
      id: 'casual',
      name: 'Phàm Trần',
      badge: '🌿 PHÀM TRẦN',
      icon: '🌿',
      color: '#7ce8b4',
      short: 'Nhẹ nhàng · Cốt truyện',
      desc: 'Quái yếu hơn, hồi phục & linh thạch dồi dào. Hợp để thưởng thức trọn vẹn cốt truyện Thiên Danh.',
      enemyHp: 0.78,
      enemyAtk: 0.75,
      enemyDef: 0.80,
      enemySpdBonus: -4,
      toughBonus: 0,
      packBonus: 0,
      eliteBonus: -0.10,
      minEliteFloor: 99,
      soloFloor: 0.48,
      startSp: 5,
      startTac: 2,
      round1Mercy: 0.82,
      hitCapSingle: 0.76,
      hitCapAoe: 0.68,
      healMult: 1.15,
      supplyHealMult: 1.15,
      shopCostMult: 0.90,
      goldMult: 1.15,
      manualExpMult: 1.0,
      manualDropBonus: 0,
      smartFocus: false,
      chargeDefPen: 0,
      chargeShieldPen: 0,
      unguardedChargeBonus: 0,
      chargeDrainEn: 0,
      perfectGuardMult: 0.42,
      perfectGuardRiposteBonus: 0,
      perfectGuardEnergy: 0,
      resistDmgMult: 0.75,
      resistWardPct: 0,
      shamanHealPct: 0.14,
      shamanCleanse: false,
      guardianWardPct: 0.14,
      guardianAtkBuff: 0,
      enrageRound: 0,
      bossEnrageRound: 0,
      lockAutoBattle: false
    }),
    standard: Object.freeze({
      id: 'standard',
      name: 'Tu Hành',
      badge: '⚔️ TU HÀNH',
      icon: '⚔️',
      color: '#f2cf7c',
      short: 'Chuẩn mực · Cân bằng',
      desc: 'Trải nghiệm chuẩn của Hồng Hoang Lộ — cân bằng giữa khám phá, xây dựng công pháp và chiến thuật.',
      enemyHp: 1.05,
      enemyAtk: 1.08,
      enemyDef: 1.00,
      enemySpdBonus: 0,
      toughBonus: 0,
      packBonus: 0,
      eliteBonus: 0,
      minEliteFloor: 99,
      soloFloor: 0.52,
      startSp: 5,
      startTac: 2,
      round1Mercy: 0.88,
      hitCapSingle: 0.84,
      hitCapAoe: 0.76,
      healMult: 1.00,
      supplyHealMult: 1.00,
      shopCostMult: 1.00,
      goldMult: 1.00,
      manualExpMult: 1.00,
      manualDropBonus: 0,
      smartFocus: false,
      chargeDefPen: 0,
      chargeShieldPen: 0,
      unguardedChargeBonus: 0,
      chargeDrainEn: 0,
      perfectGuardMult: 0.42,
      perfectGuardRiposteBonus: 0,
      perfectGuardEnergy: 0,
      resistDmgMult: 0.75,
      resistWardPct: 0,
      shamanHealPct: 0.16,
      shamanCleanse: false,
      guardianWardPct: 0.16,
      guardianAtkBuff: 0,
      enrageRound: 0,
      bossEnrageRound: 0,
      lockAutoBattle: false
    }),
    hard: Object.freeze({
      id: 'hard',
      name: 'Khắc Nghiệt',
      badge: '🔥 KHẮC NGHIỆT',
      icon: '🔥',
      color: '#ff9654',
      short: 'Thử thách · Chiến thuật chặt',
      desc: 'Quái đông & tinh anh hơn (+1 tầng Phá Thế), hồi máu giảm 15%. Đòn tụ lực không đỡ sẽ xuyên 25% Thủ & rút Linh lực.',
      enemyHp: 1.42,
      enemyAtk: 1.38,
      enemyDef: 1.22,
      enemySpdBonus: 8,
      toughBonus: 1,
      packBonus: 1,
      eliteBonus: 0.22,
      minEliteFloor: 5,
      soloFloor: 0.62,
      startSp: 4,
      startTac: 2,
      round1Mercy: 1.0,
      hitCapSingle: 0.90,
      hitCapAoe: 0.84,
      healMult: 0.85,
      supplyHealMult: 0.85,
      shopCostMult: 1.20,
      goldMult: 1.15,
      manualExpMult: 1.15,
      manualDropBonus: 0.08,
      smartFocus: true,
      chargeDefPen: 0.25,
      chargeShieldPen: 0.15,
      unguardedChargeBonus: 0.25,
      chargeDrainEn: 10,
      perfectGuardMult: 0.40,
      perfectGuardRiposteBonus: 0.20,
      perfectGuardEnergy: 6,
      resistDmgMult: 0.68,
      resistWardPct: 0,
      shamanHealPct: 0.20,
      shamanCleanse: false,
      guardianWardPct: 0.19,
      guardianAtkBuff: 0.08,
      enrageRound: 9,
      bossEnrageRound: 12,
      lockAutoBattle: false
    }),
    hell: Object.freeze({
      id: 'hell',
      name: 'Vô Gian Luyện Ngục',
      badge: '💀 VÔ GIAN',
      icon: '💀',
      color: '#ff5252',
      short: 'SIÊU KHÓ · Đánh siêu kỹ từng lượt',
      desc: 'Quái cực hung hãn (+2 Phá Thế, khóa Tự đánh, đầu trận 3 SP / 1 Đạo Lệnh). Bỏ qua tụ lực sẽ bị xuyên 45% Thủ & 40% khiên; đánh ngược Ngũ Hành bị phản khiên; vòng 6+ yêu thú cuồng nộ! Bù lại: Hộ Thể đúng nhịp phản kích +35% & +10 Linh lực, thưởng +35% LT & +30% EXP công pháp.',
      enemyHp: 1.88,
      enemyAtk: 1.72,
      enemyDef: 1.40,
      enemySpdBonus: 16,
      toughBonus: 2,
      packBonus: 1,
      eliteBonus: 0.45,
      minEliteFloor: 2,
      soloFloor: 0.72,
      startSp: 3,
      startTac: 1,
      round1Mercy: 1.0,
      hitCapSingle: 0.96,
      hitCapAoe: 0.92,
      healMult: 0.72,
      supplyHealMult: 0.70,
      shopCostMult: 1.35,
      goldMult: 1.35,
      manualExpMult: 1.30,
      manualDropBonus: 0.18,
      smartFocus: true,
      chargeDefPen: 0.45,
      chargeShieldPen: 0.40,
      unguardedChargeBonus: 0.45,
      chargeDrainEn: 15,
      perfectGuardMult: 0.36,
      perfectGuardRiposteBonus: 0.35,
      perfectGuardEnergy: 10,
      resistDmgMult: 0.60,
      resistWardPct: 0.03,
      shamanHealPct: 0.24,
      shamanCleanse: true,
      guardianWardPct: 0.22,
      guardianAtkBuff: 0.15,
      enrageRound: 6,
      bossEnrageRound: 8,
      lockAutoBattle: true
    })
  });

  function getDifficulty(idOrState) {
    const id = typeof idOrState === 'string'
      ? idOrState
      : (idOrState && typeof idOrState === 'object' ? idOrState.difficulty : null);
    return DIFFICULTY_MODES[id] || DIFFICULTY_MODES.standard;
  }

  const HHL_CONFIG = Object.freeze({
    VERSION: '28.0.0',
    SAVE_VERSION,
    LEGACY_SAVE_VERSION,
    HERO_ROSTER,
    HERO_NAMES,
    HERO_INDICES,
    RECRUIT_ORDER,
    REALM_NAMES,
    ZONES,
    CHAPTER_BIOME_ASSETS,
    DIFFICULTY_ORDER,
    DIFFICULTY_MODES,
    getDifficulty,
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

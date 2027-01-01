/* ============================================================================
 * Hồng Hoang Lộ — Platform Core V22 (hhl-platform-v22.js)
 *   - 1.1 Save Versioning (SAVE_VERSION = 22) + migrateSave(data)
 *   - 1.2 Post-Load Integrity Check: validateState(S) + safe recovery UI
 *   - 2.1 Central HHL_HOOKS wiring for move, save, load, chapter & battle events
 *   - 2.3 Deterministic Seed System (custom input + HUD display + copy + PRNG)
 *   - 2.5 Chapter Lazy Asset Manager & portrait cache scoping
 *   - 4.5 Audio Polyphony Limiter (max 8 voices) + HTMLAudioElement fallback
 *   - 4.7 Lightweight Opt-In Local Telemetry (privacy-first, zero network)
 * ============================================================================ */
(function (global) {
  'use strict';

  if (global.__HHL_PLATFORM_V22) return;
  global.__HHL_PLATFORM_V22 = true;

  const CFG = global.HHL_CONFIG || {
    SAVE_VERSION: 22,
    LEGACY_SAVE_VERSION: 9,
    HERO_NAMES: ['Hàn Phong', 'Liễu Nguyệt', 'Thạch Cương', 'Diệm Linh', 'Tạ Vân Chi'],
    HERO_INDICES: [0, 1, 2, 3, 4],
    MAX_PARTY_SIZE: 5,
    MAX_CULT_LEVEL: 54,
    MAX_FRAGMENTS: 7,
    MAX_FLOORS: 49,
    MAX_AUDIO_VOICES: 8
  };

  const HOOKS = global.HHL_HOOKS || {
    register: () => () => {},
    run: (_, c) => c || {}
  };

  const SAVE_VERSION = CFG.SAVE_VERSION || 22;
  const TELEMETRY_KEY = 'hhl_telemetry_v22';
  const SETTINGS_KEY_V22 = 'hhl_settings_v22';

  /* --------------------------------------------------------------------------
   * 1. Deterministic Seed System (FNV-1a hash + Mulberry32 PRNG)
   * ------------------------------------------------------------------------*/
  function hashSeed(input) {
    const str = String(input == null ? '' : input).trim();
    if (!str) return ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0) || 1337;
    if (/^\d+$/.test(str)) {
      const n = Number(str) >>> 0;
      return n || 1337;
    }
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1337;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randomSeedCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'HHL-';
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  let pendingCustomSeed = '';

  const SeedSystem = {
    hashSeed,
    mulberry32,
    randomSeedCode,
    setPendingSeed(code) {
      pendingCustomSeed = String(code || '').trim().toUpperCase().slice(0, 24);
    },
    getPendingSeed() {
      return pendingCustomSeed;
    },
    getCurrentSeed() {
      if (typeof S !== 'undefined' && S) {
        if (S.runSeed) return S.runSeed;
        if (S.v9 && Number.isFinite(S.v9.seed)) return String(S.v9.seed);
      }
      return pendingCustomSeed || '—';
    },
    withSeed(seedKey, fn) {
      const origRandom = Math.random;
      const prng = mulberry32(hashSeed(seedKey));
      Math.random = prng;
      try {
        return fn();
      } finally {
        Math.random = origRandom;
      }
    },
    copyCurrentSeed() {
      const seed = SeedSystem.getCurrentSeed();
      if (!seed || seed === '—') return false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(seed);
        }
      } catch (_) {}
      if (typeof msg === 'function') msg('Đã sao chép Seed hành trình: ' + seed);
      return true;
    }
  };

  /* --------------------------------------------------------------------------
   * 2. Save Versioning (SAVE_VERSION = 22) + migrateSave(data)
   * ------------------------------------------------------------------------*/
  function clampNum(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function migrateSave(rawData) {
    if (!rawData || typeof rawData !== 'object') return null;
    // Clone cleanly so callers never mutate an original reference unexpectedly
    let d;
    try {
      d = JSON.parse(JSON.stringify(rawData));
    } catch (_) {
      return null;
    }

    // Support both wrapped backup envelopes ({ activeSave, meta, settings }) and raw run saves
    if (d.activeSave && typeof d.activeSave === 'object') {
      d = d.activeSave;
    }

    if (!d.game || typeof d.game !== 'object') return null;

    const fromVer = Number(d.saveVersion || d.version || 9);
    const g = d.game;

    // Ensure v9 structure exists
    if (!g.v9 || typeof g.v9 !== 'object') {
      g.v9 = {
        version: 9,
        seed: hashSeed(g.runSeed || Date.now()),
        chapter: Math.max(0, Math.min(6, Math.floor(((g.floor || 1) - 1) / 7))),
        step: 0,
        offers: [],
        flags: { records: 0, mercy: 0, pact: 0, truth: 0, investigation: 0 },
        lore: [],
        visited: [],
        journal: [],
        gate: null,
        ending: null,
        tonics: 2
      };
    }
    g.v9.flags = g.v9.flags && typeof g.v9.flags === 'object' ? g.v9.flags : {};
    for (const arrKey of ['offers', 'lore', 'visited', 'journal']) {
      if (!Array.isArray(g.v9[arrKey])) g.v9[arrKey] = [];
    }

    // Ensure deterministic Seed & runStats fields (V22)
    if (!g.runSeed) {
      g.runSeed = Number.isFinite(g.v9.seed) ? ('HHL-' + (g.v9.seed >>> 0).toString(36).toUpperCase().slice(0, 6)) : randomSeedCode();
    }
    if (!Number.isFinite(g.v9.seed)) {
      g.v9.seed = hashSeed(g.runSeed);
    }
    if (!g.runStats || typeof g.runStats !== 'object') {
      g.runStats = {
        startedAt: Number.isFinite(d.savedAt) ? d.savedAt : Date.now(),
        elapsedMs: 0,
        battlesWon: 0,
        bossesDefeated: 0,
        stepsTaken: 0,
        lastKiller: null,
        lastDamageDealt: 0
      };
    }

    // Normalize party & hero schemas (including V21 14-realm Dao fields)
    if (!Array.isArray(g.party)) g.party = [];
    if (!Array.isArray(g.reserve)) g.reserve = [];
    const seenHeroNames = new Set();
    g.party = g.party.filter(h => {
      if (!h || typeof h !== 'object') return false;
      const nm = h.heroId || h.n;
      if (!nm || seenHeroNames.has(nm)) return false;
      seenHeroNames.add(nm);
      return true;
    }).slice(0, CFG.MAX_PARTY_SIZE);

    for (const h of [...g.party, ...g.reserve]) {
      if (!h || typeof h !== 'object') continue;
      h.hero = true;
      h.heroId = h.heroId || h.n;
      const meta = CFG.heroMeta ? CFG.heroMeta(h.heroId) : null;
      if (meta && !h.spr) h.spr = 'h' + meta.index;
      h.lv = clampNum(h.lv, 1, 99, 1);
      h.eq = h.eq && typeof h.eq === 'object' ? h.eq : { w: null, a: null, f: null };
      h.cult = h.cult && typeof h.cult === 'object' ? h.cult : { lv: 1, xp: 0 };
      if (Number(h.cult.lv) > CFG.MAX_CULT_LEVEL) {
        h.cult.lv = Math.max(1, Math.min(CFG.MAX_CULT_LEVEL, Math.round((Number(h.cult.lv) / 126) * CFG.MAX_CULT_LEVEL)));
      }
      h.cult.lv = clampNum(h.cult.lv, 1, CFG.MAX_CULT_LEVEL, 1);
      h.cult.xp = Math.max(0, Number(h.cult.xp) || 0);
      h.max = Math.max(1, Number(h.max) || Number(h.base?.hp) || 120);
      h.cur = clampNum(h.cur, 0, h.max, h.max);
      h.en = clampNum(h.en, 0, 100, 0);
    }

    // Normalize v12 campaign state
    const leadName = g.v12?.protagonist || g.party[0]?.heroId || g.party[0]?.n || CFG.HERO_NAMES[0];
    if (!g.v12 || typeof g.v12 !== 'object') {
      g.v12 = typeof v12InitialState === 'function' ? v12InitialState(leadName) : { version: 12, protagonist: leadName };
    }
    g.v12.protagonist = CFG.HERO_NAMES.includes(g.v12.protagonist) ? g.v12.protagonist : leadName;

    // Deduplicate and cap Thiên Danh fragments at MAX_FRAGMENTS (7)
    if (!Array.isArray(g.v12.fragments)) g.v12.fragments = [];
    g.v12.fragments = Array.from(new Set(
      g.v12.fragments.map(Number).filter(n => Number.isInteger(n) && n >= 0 && n < CFG.MAX_FRAGMENTS)
    )).slice(0, CFG.MAX_FRAGMENTS);

    for (const arrKey of ['absorbed', 'restored', 'sealed', 'skills', 'loreSeen', 'companion_quest_done', 'epilogues']) {
      if (!Array.isArray(g.v12[arrKey])) g.v12[arrKey] = [];
    }
    g.v12.companion_trust = g.v12.companion_trust && typeof g.v12.companion_trust === 'object' ? g.v12.companion_trust : {};
    for (const name of CFG.HERO_NAMES) {
      if (!Number.isFinite(g.v12.companion_trust[name])) g.v12.companion_trust[name] = 0;
    }

    // Synchronize recruitment maps with actual party members
    g.v12.recruited = g.v12.recruited && typeof g.v12.recruited === 'object' ? g.v12.recruited : {};
    g.v12.recruitment = g.v12.recruitment && typeof g.v12.recruitment === 'object' ? g.v12.recruitment : {};
    const partyNames = new Set(g.party.map(h => h.heroId || h.n));
    for (const name of CFG.HERO_NAMES) {
      if (partyNames.has(name) || name === g.v12.protagonist) {
        g.v12.recruited[name] = true;
        g.v12.recruitment[name] = 4;
      } else {
        g.v12.recruited[name] = false;
        g.v12.recruitment[name] = clampNum(g.v12.recruitment[name], 0, 3, 0);
      }
    }

    // Clamp floor/week/chapter bounds
    g.floor = clampNum(g.floor, 1, CFG.MAX_FLOORS, 1);
    g.week = Math.max(1, Math.min(7, Math.ceil(g.floor / 7)));
    g.v9.chapter = Math.max(0, Math.min(6, g.week - 1));
    g.gold = Math.max(0, Number(g.gold) || 0);
    g.mats = Math.max(0, Number(g.mats) || 0);

    // Initialize & sanitize V26 Đạo Tạng progression cleanly for legacy saves (V9/V16/V21/V22/V24/V25)
    if (global.HHL_DAOTANG && typeof global.HHL_DAOTANG.ensureState === 'function') {
      global.HHL_DAOTANG.ensureState(g);
    } else if (!g.daoTang || typeof g.daoTang !== 'object') {
      g.daoTang = { version: 26, vault: {}, heroes: {}, history: [], chestsOpened: 0, shopFloor: -1, shopStock: [] };
    }

    // Stamp dual version markers: version=9 for legacy readers, saveVersion=26 for V26+
    d.version = CFG.LEGACY_SAVE_VERSION || 9;
    d.saveVersion = SAVE_VERSION;
    d.migratedFrom = fromVer < SAVE_VERSION ? fromVer : (d.migratedFrom || SAVE_VERSION);
    if (!['hub', 'battle-start', 'battle-turn'].includes(d.phase)) d.phase = 'hub';
    if (!Array.isArray(d.heroIndices) || !d.heroIndices.length) {
      d.heroIndices = g.party.map(h => CFG.HERO_NAMES.indexOf(h.heroId || h.n)).filter(i => i >= 0);
    }

    HOOKS.run('afterMigrateSave', { save: d, fromVersion: fromVer, toVersion: SAVE_VERSION });
    return d;
  }

  /* --------------------------------------------------------------------------
   * 3. Post-Load Integrity Check: validateState(state)
   * ------------------------------------------------------------------------*/
  function validateState(state, options) {
    const opts = options || { repair: true };
    const errors = [];
    const warnings = [];
    const repaired = [];

    if (!state || typeof state !== 'object') {
      return { ok: false, fatal: true, errors: ['Trạng thái trò chơi trống hoặc không đúng định dạng JSON.'], warnings, repaired };
    }

    // 1. Party size & uniqueness
    if (!Array.isArray(state.party) || state.party.length < 1 || state.party.length > CFG.MAX_PARTY_SIZE) {
      errors.push('Đội hình không hợp lệ (số thành viên phải từ 1 đến ' + CFG.MAX_PARTY_SIZE + ', hiện có: ' + (state.party?.length ?? 'không xác định') + ').');
    } else {
      const seen = new Set();
      for (const h of state.party) {
        const id = h?.heroId || h?.n;
        if (!id || !CFG.HERO_NAMES.includes(id)) {
          errors.push('Phát hiện nhân vật không xác định trong đội: ' + String(id));
          continue;
        }
        if (seen.has(id)) {
          errors.push('Trùng lặp nhân vật trong đội hình: ' + id);
        }
        seen.add(id);
        if (!Number.isFinite(h.max) || h.max <= 0) {
          if (opts.repair) {
            h.max = Math.max(100, Number(h.base?.hp) || 200);
            repaired.push('Khôi phục HP tối đa hợp lệ cho ' + id);
          } else {
            errors.push('Sinh lực tối đa của ' + id + ' không hợp lệ.');
          }
        }
        if (!Number.isFinite(h.cur) || h.cur < 0 || h.cur > h.max) {
          if (opts.repair) {
            h.cur = clampNum(h.cur, 0, h.max, h.max);
            repaired.push('Chuẩn hóa HP hiện tại của ' + id);
          } else {
            warnings.push('HP hiện tại của ' + id + ' vượt giới hạn.');
          }
        }
        if (h.cult && (!Number.isFinite(h.cult.lv) || h.cult.lv < 1 || h.cult.lv > CFG.MAX_CULT_LEVEL)) {
          if (opts.repair) {
            h.cult.lv = clampNum(h.cult.lv, 1, CFG.MAX_CULT_LEVEL, 1);
            repaired.push('Chuẩn hóa cảnh giới tu vi của ' + id + ' về phạm vi 1–' + CFG.MAX_CULT_LEVEL);
          } else {
            errors.push('Cảnh giới tu vi của ' + id + ' vượt giới hạn.');
          }
        }
      }
      // Check at least 1 hero is alive outside defeated state
      if (state.party.every(h => (h.cur || 0) <= 0)) {
        if (opts.repair) {
          state.party[0].cur = Math.max(1, Math.round(state.party[0].max * 0.25));
          repaired.push('Hồi phục tối thiểu cho nhân vật chính để tránh kẹt sau khi nạp.');
        } else {
          warnings.push('Toàn bộ đội hình đang ở mức 0 HP.');
        }
      }
    }

    // 2. Fragments & V12 invariants
    const v12 = state.v12;
    if (!v12 || typeof v12 !== 'object') {
      errors.push('Thiếu dữ liệu chiến dịch Thiên Danh (v12).');
    } else {
      if (!Array.isArray(v12.fragments) || v12.fragments.length > CFG.MAX_FRAGMENTS) {
        errors.push('Số mảnh Thiên Danh không hợp lệ (' + (v12.fragments?.length ?? 'null') + ' / tối đa ' + CFG.MAX_FRAGMENTS + ').');
      }
      const lead = v12.protagonist;
      if (!CFG.HERO_NAMES.includes(lead)) {
        errors.push('Nhân vật chính không hợp lệ: ' + String(lead));
      } else if (Array.isArray(state.party) && !state.party.some(h => (h.heroId || h.n) === lead)) {
        errors.push('Nhân vật chính "' + lead + '" không có mặt trong đội hình hiện tại.');
      }

      // Recruitment consistency check
      const recruitedNames = Object.keys(v12.recruited || {}).filter(k => v12.recruited[k] === true);
      const partyNames = (state.party || []).map(h => h.heroId || h.n);
      if (recruitedNames.length !== partyNames.length) {
        if (opts.repair) {
          v12.recruited = {};
          v12.recruitment = v12.recruitment || {};
          for (const n of CFG.HERO_NAMES) {
            const inParty = partyNames.includes(n);
            v12.recruited[n] = inParty;
            v12.recruitment[n] = inParty ? 4 : Math.min(3, Math.max(0, Number(v12.recruitment[n]) || 0));
          }
          repaired.push('Đồng bộ lại trạng thái kết giao theo danh sách đội hình hiện tại.');
        } else {
          warnings.push('Số nhân vật đã kết giao (' + recruitedNames.length + ') không khớp đội hình (' + partyNames.length + ').');
        }
      }
    }

    // 3. Difficulty & Floor bounds
    if (CFG.DIFFICULTY_MODES && !CFG.DIFFICULTY_MODES[state.difficulty]) {
      if (opts.repair) state.difficulty = 'standard';
    }
    if (!Number.isInteger(state.floor) || state.floor < 1 || state.floor > CFG.MAX_FLOORS) {
      errors.push('Tầng hiện tại không hợp lệ: ' + String(state.floor) + ' (phải từ 1 đến ' + CFG.MAX_FLOORS + ').');
    }
    if (!Array.isArray(state.g) || !state.g.length || !Array.isArray(state.g[0])) {
      errors.push('Dữ liệu bản đồ tầng hiện tại bị hỏng hoặc thiếu lưới địa hình.');
    } else {
      const rows = state.g.length, cols = state.g[0].length;
      const px = state.p?.x, py = state.p?.y;
      const validPos = Number.isInteger(px) && Number.isInteger(py) && py >= 0 && py < rows && px >= 0 && px < cols && state.g[py][px];
      if (!validPos) {
        if (opts.repair) {
          let placed = false;
          for (let y = 1; y < rows - 1 && !placed; y++) {
            for (let x = 1; x < cols - 1 && !placed; x++) {
              if (state.g[y][x]) {
                state.p = { x, y };
                placed = true;
              }
            }
          }
          if (placed) repaired.push('Đưa nhân vật về ô hợp lệ gần nhất do tọa độ cũ nằm ngoài bản đồ.');
          else errors.push('Không tìm thấy ô di chuyển hợp lệ nào trên bản đồ.');
        } else {
          errors.push('Tọa độ nhân vật (' + px + ',' + py + ') nằm ngoài vùng đi được.');
        }
      }
      if (!Array.isArray(state.marks) || state.marks.length !== rows) {
        if (opts.repair) {
          state.marks = Array.from({ length: rows }, () => Array(cols).fill(null));
          repaired.push('Khởi tạo lại lớp ký hiệu bản đồ bị thiếu.');
        } else {
          errors.push('Lớp ký hiệu bản đồ (marks) bị lệch kích thước.');
        }
      }
    }

    // 4. V24 Đạo Tạng invariants (sub-Dao rank <= 5, valid manual IDs)
    if (state.daoTang && global.HHL_DAOTANG && typeof global.HHL_DAOTANG.ensureState === 'function') {
      if (opts.repair) {
        global.HHL_DAOTANG.ensureState(state);
      }
    }

    const result = {
      ok: errors.length === 0,
      fatal: errors.length > 0,
      errors,
      warnings,
      repaired
    };
    HOOKS.run('afterValidateState', { state, result });
    return result;
  }

  const AUTO_BACKUP_KEY = 'hong-hoang-lo-v22-autobackup';

  function saveAutoBackupFromKey(storageKey) {
    try {
      const existing = localStorage.getItem(storageKey);
      if (!existing || existing.length < 20) return false;
      const parsed = JSON.parse(existing);
      if (!parsed || !parsed.game || !Array.isArray(parsed.game.party) || !parsed.game.party.length) return false;
      localStorage.setItem(AUTO_BACKUP_KEY, existing);
      return true;
    } catch (_) {
      return false;
    }
  }

  function getAutoBackup() {
    try {
      const raw = JSON.parse(localStorage.getItem(AUTO_BACKUP_KEY) || 'null');
      return raw ? migrateSave(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function hasAutoBackup() {
    return !!getAutoBackup();
  }

  function restoreAutoBackup() {
    const backup = getAutoBackup();
    if (!backup) return { ok: false, error: 'Chưa có bản sao lưu tự động khả dụng.' };
    const check = validateState(backup.game, { repair: true });
    if (check.fatal) return { ok: false, error: 'Bản sao lưu tự động cũng không hợp lệ.' };
    try {
      const key = typeof V9_SAVE !== 'undefined' ? V9_SAVE : 'hong-hoang-lo-v9-save';
      const json = JSON.stringify(backup);
      if (typeof v9Memory !== 'undefined') v9Memory[key] = json;
      localStorage.setItem(key, json);
      if (typeof refreshSaveStatus === 'function') refreshSaveStatus();
      if (typeof msg === 'function') msg('⟳ Đã khôi phục bản sao lưu tự động trước đó thành công!');
      return { ok: true, save: backup };
    } catch (err) {
      return { ok: false, error: String(err?.message || err) };
    }
  }

  function showIntegrityErrorModal(result) {
    const existing = document.getElementById('hhl-integrity-modal');
    if (existing) existing.remove();
    const wrap = document.createElement('div');
    wrap.id = 'hhl-integrity-modal';
    wrap.className = 'v22-modal-backdrop';
    wrap.setAttribute('role', 'alertdialog');
    wrap.setAttribute('aria-modal', 'true');
    const items = (result.errors || []).map(e => '<li>' + escapeHtml(e) + '</li>').join('');
    const canRestoreBackup = hasAutoBackup();
    wrap.innerHTML =
      '<div class="v22-modal-card v22-modal-danger">' +
        '<h3>⚠ PHÁT HIỆN LỖI TOÀN VẸN BẢN LƯU</h3>' +
        '<p class="v22-modal-lead">Hệ thống đã chặn tiếp tục để tránh kẹt mềm (softlock) hoặc hỏng tiến trình. Chi tiết các bất biến bị vi phạm:</p>' +
        '<ul class="v22-error-list">' + items + '</ul>' +
        '<div class="v22-modal-actions">' +
          (canRestoreBackup ? '<button type="button" id="v22-int-restore" class="primary">⟳ Khôi phục bản sao lưu tự động</button>' : '') +
          '<button type="button" id="v22-int-export">⬇ Xuất bản lưu lỗi (JSON)</button>' +
          '<button type="button" id="v22-int-home"' + (canRestoreBackup ? '' : ' class="primary"') + '>🏠 Về màn hình chính</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    const restoreBtn = wrap.querySelector('#v22-int-restore');
    if (restoreBtn) {
      restoreBtn.onclick = () => {
        const res = restoreAutoBackup();
        if (res.ok) {
          wrap.remove();
          if (typeof v9Continue === 'function') v9Continue();
        } else {
          alert(res.error);
        }
      };
    }
    wrap.querySelector('#v22-int-export').onclick = () => {
      if (global.HHL_UX_V22 && typeof global.HHL_UX_V22.exportSaveJSON === 'function') {
        global.HHL_UX_V22.exportSaveJSON(true);
      }
    };
    wrap.querySelector('#v22-int-home').onclick = () => {
      wrap.remove();
      if (typeof v9Home === 'function') v9Home();
    };
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  /* --------------------------------------------------------------------------
   * 4. Audio Engine Hardening: 8-Voice Limiter + HTMLAudioElement Fallback
   * ------------------------------------------------------------------------*/
  const AudioManager = (() => {
    const MAX_VOICES = CFG.MAX_AUDIO_VOICES || 8;
    let unlocked = false;
    let bgmVol = 0.72;
    let sfxVol = 0.85;
    let activeVoices = 0;
    const voiceQueue = [];
    let fallbackAudioEl = null;

    function loadVolumes() {
      try {
        const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY_V22) || 'null');
        if (raw && typeof raw === 'object') {
          if (Number.isFinite(raw.bgmVol)) bgmVol = clampNum(raw.bgmVol, 0, 1, 0.72);
          if (Number.isFinite(raw.sfxVol)) sfxVol = clampNum(raw.sfxVol, 0, 1, 0.85);
        }
      } catch (_) {}
    }
    loadVolumes();

    function supportsWebAudio() {
      return typeof (window.AudioContext || window.webkitAudioContext) === 'function';
    }

    function ensureFallbackWav() {
      if (fallbackAudioEl) return fallbackAudioEl;
      try {
        // Tiny valid 1-sample silent/soft PCM WAV data URI for Safari iOS < 14.5 fallback
        const el = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
        el.preload = 'auto';
        fallbackAudioEl = el;
      } catch (_) {
        fallbackAudioEl = null;
      }
      return fallbackAudioEl;
    }

    function acquireVoice(durationSec, stopFn) {
      if (activeVoices >= MAX_VOICES) {
        const oldest = voiceQueue.shift();
        if (oldest) {
          try { if (typeof oldest.stop === 'function') oldest.stop(); } catch (_) {}
          activeVoices = Math.max(0, activeVoices - 1);
        }
      }
      activeVoices++;
      const entry = { stop: stopFn, released: false };
      voiceQueue.push(entry);
      const release = () => {
        if (entry.released) return;
        entry.released = true;
        activeVoices = Math.max(0, activeVoices - 1);
        const idx = voiceQueue.indexOf(entry);
        if (idx >= 0) voiceQueue.splice(idx, 1);
      };
      setTimeout(release, Math.max(80, Math.round((durationSec + 0.12) * 1000)));
      return release;
    }

    function applyBgmVolume() {
      try {
        if (window.HHLAudioV21 && typeof window.HHLAudioV21.setBgmVolume === 'function') {
          window.HHLAudioV21.setBgmVolume(bgmVol);
        }
        if (window.HHL20 && window.HHL20.bgm && typeof window.HHL20.bgm.setVolume === 'function') {
          window.HHL20.bgm.setVolume(bgmVol);
        }
      } catch (_) {}
      // Also modulate BgmEngine master gain if exposed or patched
      if (AudioManager._bgmMasterGain && typeof AC !== 'undefined' && AC) {
        try {
          AudioManager._bgmMasterGain.gain.setTargetAtTime(MUTE ? 0 : Math.max(0.0001, bgmVol * 0.22), AC.currentTime, 0.08);
        } catch (_) {}
      }
    }

    function applySfxVolume() {
      try {
        if (window.HHLAudioV21 && typeof window.HHLAudioV21.setSfxVolume === 'function') {
          window.HHLAudioV21.setSfxVolume(sfxVol);
        }
      } catch (_) {}
    }

    function unlock() {
      unlocked = true;
      try {
        if (supportsWebAudio()) {
          if (typeof AC !== 'undefined') {
            AC = AC || new (window.AudioContext || window.webkitAudioContext)();
            if (AC.state === 'suspended') AC.resume().catch(() => {});
          }
        } else {
          const el = ensureFallbackWav();
          if (el) el.play().catch(() => {});
        }
        if (window.HHLAudioV21 && typeof window.HHLAudioV21.unlock === 'function' && !MUTE) {
          window.HHLAudioV21.unlock();
        } else if (window.HHL20 && window.HHL20.bgm && !MUTE) {
          if (typeof window.HHL20.bgm.start === 'function') window.HHL20.bgm.start();
        }
        applyBgmVolume();
        applySfxVolume();
      } catch (err) {
        console.warn('[HHL Audio] unlock fallback:', err);
      }
      HOOKS.run('onAudioUnlocked', { unlocked: true });
      return unlocked;
    }

    function playFallbackClick() {
      const el = ensureFallbackWav();
      if (!el || MUTE || sfxVol <= 0.01) return;
      try {
        el.volume = clampNum(sfxVol, 0, 1, 0.6);
        el.currentTime = 0;
        el.play().catch(() => {});
      } catch (_) {}
    }

    function installPolyphonySafeSfx() {
      if (typeof window.sfx !== 'function' || window.sfx.__v22Wrapped) return;
      const origSfx = window.sfx;
      const safeSfx = function (k) {
        if (typeof MUTE !== 'undefined' && MUTE) return;
        if (sfxVol <= 0.01) return;
        if (!supportsWebAudio()) {
          playFallbackClick();
          return;
        }
        // Preserve Studio Acoustic SFX (V21 Karplus-Strong / Guqin / Drum) under strict 8-voice polyphony cap
        if (window.HHLAudioV21 && typeof window.HHLAudioV21.sfx === 'function') {
          if (activeVoices >= MAX_VOICES) return;
          const release = acquireVoice(0.28, null);
          try {
            window.HHLAudioV21.sfx(k);
          } catch (_) {
            release();
            playFallbackClick();
          }
          return;
        }
        try {
          AC = AC || new (window.AudioContext || window.webkitAudioContext)();
          if (AC.state === 'suspended') {
            if (!unlocked) return; // Respect browser autoplay policy before first click!
            AC.resume().catch(() => {});
          }
          const t0 = AC.currentTime;
          const volScale = clampNum(sfxVol, 0, 1, 0.85);
          const tone = (f, d, w, v, at = 0, to = 0) => {
            const o = AC.createOscillator();
            const g = AC.createGain();
            const s = t0 + at;
            const release = acquireVoice(at + d, () => { try { o.stop(); } catch (_) {} });
            o.onended = release;
            o.type = w;
            o.frequency.setValueAtTime(f, s);
            if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), s + d);
            const scaledV = Math.max(0.002, v * volScale);
            g.gain.setValueAtTime(scaledV, s);
            g.gain.exponentialRampToValueAtTime(0.001, s + d);
            o.connect(g);
            g.connect(AC.destination);
            o.start(s);
            o.stop(s + d + 0.05);
          };
          const noise = (d, v, at = 0) => {
            const len = Math.max(64, Math.floor(AC.sampleRate * d));
            const b = AC.createBuffer(1, len, AC.sampleRate);
            const a = b.getChannelData(0);
            for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length);
            const src = AC.createBufferSource();
            const g = AC.createGain();
            const release = acquireVoice(at + d, () => { try { src.stop(); } catch (_) {} });
            src.onended = release;
            src.buffer = b;
            g.gain.value = Math.max(0.001, v * volScale);
            src.connect(g);
            g.connect(AC.destination);
            src.start(t0 + at);
          };
          const P = {
            step:   () => { const f = 152 + Math.random() * 46; tone(f, 0.065, 'triangle', 0.052, 0, f * 0.72); tone(92, 0.045, 'sine', 0.028, 0.006); noise(0.045, 0.025, 0.002); },
            ui:     () => { tone(760, 0.055, 'triangle', 0.042, 0, 610); tone(1120, 0.038, 'sine', 0.022, 0.014, 900); },
            swing:  () => { noise(0.12, 0.08); tone(900, 0.12, 'sine', 0.05, 0, 300); },
            hit:    () => { tone(140, 0.2, 'square', 0.12, 0, 45); noise(0.1, 0.2); },
            crit:   () => { tone(1000, 0.25, 'triangle', 0.1, 0, 1800); tone(1500, 0.2, 'sine', 0.06, 0.04); noise(0.08, 0.18); },
            skill:  () => [523, 659, 784].forEach((f, i) => tone(f, 0.25, 'triangle', 0.1, i * 0.07)),
            ult:    () => { tone(110, 0.9, 'sawtooth', 0.1, 0, 520); [392, 523, 659, 784].forEach((f, i) => tone(f, 0.5, 'sine', 0.09, 0.2 + i * 0.09)); },
            heal:   () => [660, 880, 1100].forEach((f, i) => tone(f, 0.3, 'sine', 0.09, i * 0.09)),
            alert:  () => { tone(280, 0.35, 'sawtooth', 0.07, 0, 760); tone(760, 0.25, 'sine', 0.07, 0.3); },
            brk:    () => { tone(1400, 0.12, 'square', 0.07, 0, 300); noise(0.12, 0.16); },
            death:  () => tone(360, 0.55, 'triangle', 0.13, 0, 70),
            win:    () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.12, i * 0.12)),
            lose:   () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.45, 'sawtooth', 0.07, i * 0.18)),
            stairs: () => [784, 988, 1175].forEach((f, i) => tone(f, 0.3, 'sine', 0.1, i * 0.1))
          };
          if (P[k]) P[k]();
          else origSfx(k);
        } catch (err) {
          playFallbackClick();
        }
      };
      safeSfx.__v22Wrapped = true;
      window.sfx = safeSfx;
    }

    return {
      MAX_VOICES,
      unlock,
      isUnlocked: () => unlocked,
      getActiveVoices: () => activeVoices,
      getBgmVolume: () => bgmVol,
      getSfxVolume: () => sfxVol,
      setBgmVolume(v) {
        bgmVol = clampNum(v, 0, 1, 0.72);
        applyBgmVolume();
      },
      setSfxVolume(v) {
        sfxVol = clampNum(v, 0, 1, 0.85);
        applySfxVolume();
      },
      installPolyphonySafeSfx,
      supportsWebAudio
    };
  })();

  /* --------------------------------------------------------------------------
   * 5. Chapter Lazy Asset Manager (2.5)
   * ------------------------------------------------------------------------*/
  const AssetManager = (() => {
    let activeChapter = -1;
    const loadedChapters = new Set();
    const defaultBiomes = Array.isArray(CFG.CHAPTER_BIOME_ASSETS) ? CFG.CHAPTER_BIOME_ASSETS : [
      'assets/bg/biome-forest.webp',
      'assets/bg/biome-ice.webp',
      'assets/bg/biome-lava.webp',
      'assets/bg/biome-ruins.webp',
      'assets/bg/biome-blood.webp',
      'assets/bg/biome-storm.webp',
      'assets/bg/biome-void.webp'
    ];
    const chapterAssetUrls = {
      0: [defaultBiomes[0]].filter(Boolean),
      1: [defaultBiomes[1]].filter(Boolean),
      2: [defaultBiomes[2]].filter(Boolean),
      3: [defaultBiomes[3]].filter(Boolean),
      4: [defaultBiomes[4]].filter(Boolean),
      5: [defaultBiomes[5]].filter(Boolean),
      6: [defaultBiomes[6]].filter(Boolean)
    };

    function registerChapterAssets(chapterIdx, urls) {
      if (!chapterAssetUrls[chapterIdx]) chapterAssetUrls[chapterIdx] = [];
      for (const u of (urls || [])) {
        if (u && !chapterAssetUrls[chapterIdx].includes(u)) chapterAssetUrls[chapterIdx].push(u);
      }
    }

    function loadChapter(chapterIdx) {
      const ch = clampNum(chapterIdx, 0, 6, 0);
      if (ch === activeChapter && loadedChapters.has(ch)) return;
      const prev = activeChapter;
      activeChapter = ch;
      loadedChapters.add(ch);
      // Lazy-preload only assets for the active chapter
      const list = chapterAssetUrls[ch] || [];
      for (const src of list) {
        try {
          const im = new Image();
          im.decoding = 'async';
          im.loading = 'lazy';
          im.src = src;
        } catch (_) {}
      }
      // Evict stale off-chapter portrait cache entries when crossing chapters to stay lean on mobile
      if (prev >= 0 && prev !== ch && global.HHLTalk && typeof global.HHLTalk.pruneCache === 'function') {
        global.HHLTalk.pruneCache();
      }
      HOOKS.run('onChapterAssetsLoaded', { chapter: ch, previous: prev, count: list.length });
    }

    function applyLazyToImages(root) {
      const container = root || document;
      container.querySelectorAll('img:not([loading])').forEach(img => {
        if (!img.closest('#start-screen') && !img.closest('#battle')) {
          img.setAttribute('loading', 'lazy');
          img.setAttribute('decoding', 'async');
        }
      });
    }

    return {
      registerChapterAssets,
      loadChapter,
      applyLazyToImages,
      getActiveChapter: () => activeChapter,
      getLoadedChapters: () => Array.from(loadedChapters)
    };
  })();

  /* --------------------------------------------------------------------------
   * 6. Opt-In Local Anonymous Telemetry (4.7)
   * ------------------------------------------------------------------------*/
  const Telemetry = (() => {
    function emptyStore() {
      return {
        version: 22,
        enabled: true,
        runsStarted: 0,
        runsWon: 0,
        runsLost: 0,
        totalDurationMs: 0,
        maxFloorByHero: {},
        floorDropoff: {},
        heroPicks: {},
        daoBuilds: {},
        endings: {},
        defeatCauses: {},
        errorsCaught: 0,
        recentEvents: []
      };
    }

    function load() {
      try {
        const raw = JSON.parse(localStorage.getItem(TELEMETRY_KEY) || 'null');
        if (raw && typeof raw === 'object') return Object.assign(emptyStore(), raw);
      } catch (_) {}
      return emptyStore();
    }

    let store = load();

    function persist() {
      try { localStorage.setItem(TELEMETRY_KEY, JSON.stringify(store)); } catch (_) {}
    }

    function track(event, data) {
      if (!store.enabled) return;
      const d = data || {};
      if (event === 'run_start') {
        store.runsStarted++;
        if (d.hero) store.heroPicks[d.hero] = (store.heroPicks[d.hero] || 0) + 1;
      } else if (event === 'run_end') {
        if (d.won) store.runsWon++;
        else store.runsLost++;
        if (Number.isFinite(d.durationMs)) store.totalDurationMs += Math.max(0, d.durationMs);
        if (d.floor) {
          const fk = 'T' + d.floor;
          store.floorDropoff[fk] = (store.floorDropoff[fk] || 0) + 1;
        }
        if (d.hero && d.floor) {
          store.maxFloorByHero[d.hero] = Math.max(store.maxFloorByHero[d.hero] || 0, d.floor);
        }
        if (d.ending) store.endings[d.ending] = (store.endings[d.ending] || 0) + 1;
        if (!d.won && d.killer) store.defeatCauses[d.killer] = (store.defeatCauses[d.killer] || 0) + 1;
      } else if (event === 'dao_build' && d.build) {
        store.daoBuilds[d.build] = (store.daoBuilds[d.build] || 0) + 1;
      } else if (event === 'error') {
        store.errorsCaught++;
      }
      store.recentEvents.push({ ts: Date.now(), event, ...d });
      if (store.recentEvents.length > 60) store.recentEvents.shift();
      persist();
    }

    return {
      track,
      isEnabled: () => !!store.enabled,
      setEnabled(flag) { store.enabled = !!flag; persist(); },
      getSummary: () => JSON.parse(JSON.stringify(store)),
      exportJSON: () => JSON.stringify(store, null, 2),
      reset() { store = emptyStore(); persist(); }
    };
  })();

  /* --------------------------------------------------------------------------
   * 7. Hook Integration into Core Engine (Save, Load, Move, Seeded Floor Gen)
   * ------------------------------------------------------------------------*/
  function mountSeedHUD() {
    if (!document.body.classList.contains('game-started') || typeof S === 'undefined' || !S) return;
    let pill = document.getElementById('v22-seed-pill');
    const sessionBar = document.getElementById('v12-session-tools');
    const bar = document.getElementById('worldline') || document.querySelector('#map-area .bar');
    if (!pill && (sessionBar || bar)) {
      pill = document.createElement('button');
      pill.id = 'v22-seed-pill';
      pill.type = 'button';
      pill.title = 'Nhấn để sao chép Seed hành trình hiện tại';
      pill.onclick = () => SeedSystem.copyCurrentSeed();
      if (sessionBar) sessionBar.prepend(pill);
      else bar.after(pill);
    }
    if (pill) {
      pill.textContent = '🎲 SEED: ' + SeedSystem.getCurrentSeed() + ' · v' + SAVE_VERSION;
    }
  }

  function sanitizeSavePayload(payload) {
    const TRANSIENT_KEYS = new Set(['_swordBatchHits', '_swordChainResolving', '_swordEmpoweredAction', '_swordBatchSkill', '_swordBatchWasSkill', '_swordForcedCrit', '_swordFreeHitsRemaining']);
    const seen = new WeakSet();
    try {
      const json = JSON.stringify(payload, (k, v) => {
        if (TRANSIENT_KEYS.has(k)) return undefined;
        if (k === 'intentTarget' && v && typeof v === 'object') {
          return (typeof S !== 'undefined' && Array.isArray(S?.party)) ? S.party.indexOf(v) : -1;
        }
        if (k === 'swordTarget' && v && typeof v === 'object') {
          return (typeof C !== 'undefined' && Array.isArray(C?.foes)) ? C.foes.indexOf(v) : -1;
        }
        if (v && typeof v === 'object') {
          if (seen.has(v)) return undefined;
          seen.add(v);
        }
        return v;
      });
      return JSON.parse(json);
    } catch (_) {
      return payload;
    }
  }

  function mountSeedInputOnSelection() {
    const startSel = document.getElementById('start-selection');
    if (!startSel || document.getElementById('v22-seed-box')) return;
    const notice = document.getElementById('start-notice');
    const box = document.createElement('div');
    box.id = 'v22-seed-box';
    box.className = 'v22-seed-box';
    box.innerHTML =
      '<label for="v22-seed-input">🎲 Seed hành trình (tùy chọn — để trống để tạo ngẫu nhiên):</label>' +
      '<div class="v22-seed-row">' +
        '<input id="v22-seed-input" type="text" maxlength="24" placeholder="VD: THANH-KHAU-2026" autocomplete="off">' +
        '<button type="button" id="v22-seed-rand" title="Tạo seed ngẫu nhiên">🎲 Ngẫu nhiên</button>' +
      '</div>';
    if (notice && notice.parentNode) notice.parentNode.insertBefore(box, notice);
    else startSel.appendChild(box);
    const input = box.querySelector('#v22-seed-input');
    input.addEventListener('input', () => SeedSystem.setPendingSeed(input.value));
    box.querySelector('#v22-seed-rand').addEventListener('click', () => {
      const code = randomSeedCode();
      input.value = code;
      SeedSystem.setPendingSeed(code);
    });
  }

  function bootPlatform() {
    AudioManager.installPolyphonySafeSfx();
    mountSeedInputOnSelection();

    // 7a. Wrap v9Store & v9GetSave for automatic SAVE_VERSION = 22 stamping, pre-overwrite backup & migration
    if (typeof window.v9Store === 'function' && !window.v9Store.__v22Wrapped) {
      const baseStore = window.v9Store;
      const wrappedStore = function (key, value) {
        let toStore = value;
        if (typeof V9_SAVE !== 'undefined' && key === V9_SAVE && value && typeof value === 'object') {
          // 1.3 Automatic rolling backup of previous valid save before overwriting
          saveAutoBackupFromKey(key);
          value.saveVersion = SAVE_VERSION;
          if (value.game) {
            value.game.runSeed = value.game.runSeed || SeedSystem.getCurrentSeed();
            if (value.game.runStats) {
              const now = Date.now();
              if (value.game.runStats._lastTick) {
                value.game.runStats.elapsedMs += Math.max(0, Math.min(300000, now - value.game.runStats._lastTick));
              }
              value.game.runStats._lastTick = now;
            }
          }
          HOOKS.run('beforeSave', { key, save: value });
          toStore = sanitizeSavePayload(value);
        }
        return baseStore.call(this, key, toStore);
      };
      wrappedStore.__v22Wrapped = true;
      window.v9Store = wrappedStore;
    }

    if (typeof window.v9GetSave === 'function' && !window.v9GetSave.__v22Wrapped) {
      const baseGetSave = window.v9GetSave;
      const wrappedGetSave = function () {
        let raw = null;
        try {
          raw = JSON.parse((typeof v9Memory !== 'undefined' ? v9Memory[V9_SAVE] : null) || localStorage.getItem(V9_SAVE) || 'null');
        } catch (_) {
          raw = baseGetSave() || getAutoBackup();
        }
        if (!raw) return null;
        const migrated = migrateSave(raw);
        if (!migrated) return getAutoBackup();
        return migrated;
      };
      wrappedGetSave.__v22Wrapped = true;
      window.v9GetSave = wrappedGetSave;
      if (typeof window.getStoredRun === 'function') window.getStoredRun = wrappedGetSave;
    }

    // 7b. Wrap v9Continue to enforce migrateSave + validateState(S) integrity gate
    if (typeof window.v9Continue === 'function' && !window.v9Continue.__v22Wrapped) {
      const baseContinue = window.v9Continue;
      const wrappedContinue = function () {
        const d = typeof v9GetSave === 'function' ? v9GetSave() : null;
        if (!d) return;
        const migrated = migrateSave(d);
        if (!migrated) {
          showIntegrityErrorModal({ errors: ['Không thể giải mã hoặc chuyển đổi bản lưu sang định dạng V22.'] });
          return;
        }
        const check = validateState(migrated.game, { repair: true });
        if (check.fatal) {
          Telemetry.track('error', { source: 'validateState', count: check.errors.length });
          showIntegrityErrorModal(check);
          return;
        }
        if (typeof v9Store === 'function' && typeof V9_SAVE !== 'undefined') {
          v9Store(V9_SAVE, migrated);
        }
        HOOKS.run('beforeLoad', { save: migrated, validation: check });
        const out = baseContinue.apply(this, arguments);
        if (typeof S !== 'undefined' && S) {
          S.runStats = S.runStats || { startedAt: Date.now(), elapsedMs: 0, battlesWon: 0, bossesDefeated: 0, stepsTaken: 0 };
          S.runStats._lastTick = Date.now();
          mountSeedHUD();
          AssetManager.loadChapter(S.v9?.chapter || 0);
          if (check.repaired.length && typeof msg === 'function') {
            msg('Đã tự kiểm tra & chuẩn hóa bản lưu V22 (' + check.repaired.length + ' mục).');
          }
          HOOKS.run('afterLoad', { state: S, validation: check });
        }
        return out;
      };
      wrappedContinue.__v22Wrapped = true;
      window.v9Continue = wrappedContinue;
    }

    // 7c. Wrap genFloor for deterministic seeded floor generation
    if (typeof window.genFloor === 'function' && !window.genFloor.__v22Seeded) {
      const baseGenFloor = window.genFloor;
      const seededGenFloor = function (floor) {
        const seedBase = (typeof S !== 'undefined' && S?.runSeed) || SeedSystem.getPendingSeed() || (typeof S !== 'undefined' && S?.v9?.seed) || 'DEFAULT';
        return SeedSystem.withSeed(String(seedBase) + ':floor:' + floor, () => baseGenFloor.apply(this, arguments));
      };
      seededGenFloor.__v22Seeded = true;
      window.genFloor = seededGenFloor;
    }

    // 7d. Wrap beginChosenRun to attach custom/random Seed + runStats + Telemetry
    if (typeof window.beginChosenRun === 'function' && !window.beginChosenRun.__v22Wrapped) {
      const baseBegin = window.beginChosenRun;
      const wrappedBegin = function () {
        const chosenSeed = SeedSystem.getPendingSeed() || randomSeedCode();
        const out = baseBegin.apply(this, arguments);
        if (typeof S !== 'undefined' && S) {
          S.runSeed = chosenSeed;
          if (S.v9) S.v9.seed = hashSeed(chosenSeed);
          S.runStats = {
            startedAt: Date.now(),
            _lastTick: Date.now(),
            elapsedMs: 0,
            battlesWon: 0,
            bossesDefeated: 0,
            stepsTaken: 0,
            lastKiller: null
          };
          // Re-generate floor 1 deterministically using the active runSeed if freshly created
          if (S.floor === 1 && typeof genFloor === 'function' && typeof bakeMap === 'function') {
            try {
              const map = genFloor(1);
              Object.assign(S, map);
              bakeMap();
              if (typeof reveal === 'function') reveal();
              if (typeof v10ResetTrail === 'function') v10ResetTrail();
              if (typeof paint === 'function') paint();
            } catch (err) {
              console.warn('[HHL Seed] Floor 1 re-seed fallback:', err);
            }
          }
          mountSeedHUD();
          AssetManager.loadChapter(0);
          const lead = S.v12?.protagonist || S.party?.[0]?.n || 'Hàn Phong';
          Telemetry.track('run_start', { hero: lead, seed: chosenSeed });
          HOOKS.run('onRunStart', { state: S, seed: chosenSeed, protagonist: lead });
          if (typeof v9SaveHub === 'function' && !C) v9SaveHub();
        }
        return out;
      };
      wrappedBegin.__v22Wrapped = true;
      window.beginChosenRun = wrappedBegin;
    }

    // 7e. Wrap move once via HHL_HOOKS so modules (like story-rules.js) subscribe cleanly!
    if (typeof window.move === 'function' && !window.move.__v22BusWrapped) {
      const baseMove = window.move;
      const busMove = function (dx, dy) {
        const run = typeof S !== 'undefined' ? S : null;
        const fromX = run?.p?.x, fromY = run?.p?.y;
        const pre = HOOKS.run('beforeMove', { state: run, dx, dy, fromX, fromY });
        if (pre.cancelled) return;
        const out = baseMove.apply(this, arguments);
        if (run && typeof S !== 'undefined' && S === run && run.p && (run.p.x !== fromX || run.p.y !== fromY)) {
          if (run.runStats) run.runStats.stepsTaken = (run.runStats.stepsTaken || 0) + 1;
          HOOKS.run('afterMove', { state: run, dx, dy, fromX, fromY, toX: run.p.x, toY: run.p.y });
        }
        return out;
      };
      busMove.__v22BusWrapped = true;
      window.move = busMove;
    }

    // 7f. Wrap nextFloor for chapter lazy loading & hook emission
    if (typeof window.nextFloor === 'function' && !window.nextFloor.__v22Wrapped) {
      const baseNext = window.nextFloor;
      const wrappedNext = function () {
        const prevChapter = typeof S !== 'undefined' ? S?.v9?.chapter : -1;
        const out = baseNext.apply(this, arguments);
        if (typeof S !== 'undefined' && S) {
          mountSeedHUD();
          const curChapter = S.v9?.chapter || 0;
          if (curChapter !== prevChapter) {
            AssetManager.loadChapter(curChapter);
            HOOKS.run('onChapterChange', { state: S, from: prevChapter, to: curChapter });
          }
          HOOKS.run('onFloorEnter', { state: S, floor: S.floor });
        }
        return out;
      };
      wrappedNext.__v22Wrapped = true;
      window.nextFloor = wrappedNext;
    }

    // 7g. Wrap endBattle / startBattle / damage tracking for Run Summary & Telemetry
    if (typeof window.startBattle === 'function' && !window.startBattle.__v22Wrapped) {
      const baseStartBattle = window.startBattle;
      const wrappedStartBattle = function () {
        const out = baseStartBattle.apply(this, arguments);
        HOOKS.run('onBattleStart', { state: typeof S !== 'undefined' ? S : null, combat: typeof C !== 'undefined' ? C : null });
        return out;
      };
      wrappedStartBattle.__v22Wrapped = true;
      window.startBattle = wrappedStartBattle;
    }

    if (typeof window.endBattle === 'function' && !window.endBattle.__v22Wrapped) {
      const baseEndBattle = window.endBattle;
      const wrappedEndBattle = function (won) {
        if (typeof S !== 'undefined' && S) {
          S.runStats = S.runStats || { startedAt: Date.now(), elapsedMs: 0, battlesWon: 0, bossesDefeated: 0, stepsTaken: 0 };
          if (won) {
            S.runStats.battlesWon = (S.runStats.battlesWon || 0) + 1;
            if (typeof C !== 'undefined' && C?.foes?.some(f => f.boss)) {
              S.runStats.bossesDefeated = (S.runStats.bossesDefeated || 0) + 1;
            }
          } else if (typeof C !== 'undefined' && C?.foes) {
            const aliveBoss = C.foes.find(f => f.cur > 0 && f.boss) || C.foes.find(f => f.cur > 0) || C.foes[0];
            if (aliveBoss) S.runStats.lastKiller = aliveBoss.n;
          }
        }
        HOOKS.run('onBattleEnd', { won: !!won, state: typeof S !== 'undefined' ? S : null, combat: typeof C !== 'undefined' ? C : null });
        return baseEndBattle.apply(this, arguments);
      };
      wrappedEndBattle.__v22Wrapped = true;
      window.endBattle = wrappedEndBattle;
    }

    // 7h. Browser/PWA only: Capacitor already serves the complete local bundle offline.
    // Avoid registering the web Service Worker inside the native Android WebView.
    const isNativeApp = !!(
      global.Capacitor &&
      typeof global.Capacitor.isNativePlatform === 'function' &&
      global.Capacitor.isNativePlatform()
    );
    if (!isNativeApp && 'serviceWorker' in navigator &&
        (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js?v=hhl-v28-difficulty').catch(err => {
        console.info('[HHL SW] Service Worker registration skipped:', err?.message || err);
      });
    }

    // 7i. Lazy images observer for codex/gallery panels
    AssetManager.applyLazyToImages(document);

    console.info('[HHL Platform V22] Save v' + SAVE_VERSION + ', Auto-Backup, validateState, Seed PRNG, 8-voice Audio, Lazy WebP Assets & Telemetry ready.');
  }

  // Expose public APIs cleanly
  global.migrateSave = migrateSave;
  global.validateState = validateState;
  global.HHL_SEED = SeedSystem;
  global.HHL_AUDIO = AudioManager;
  global.HHL_ASSETS = AssetManager;
  global.HHL_TELEMETRY = Telemetry;
  global.HHL_PLATFORM_V22 = {
    SAVE_VERSION,
    migrateSave,
    validateState,
    sanitizeSavePayload,
    hasAutoBackup,
    getAutoBackup,
    restoreAutoBackup,
    showIntegrityErrorModal,
    mountSeedHUD,
    SeedSystem,
    AudioManager,
    AssetManager,
    Telemetry
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootPlatform, { once: true });
  else bootPlatform();
})(typeof window !== 'undefined' ? window : globalThis);

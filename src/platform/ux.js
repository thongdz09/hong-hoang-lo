
/* === MERGED MODULE: hhl-ux-v22.js === */
/* ============================================================================
 * Hồng Hoang Lộ — UX, Accessibility, Meta-Progression & Error Boundary (V22)
 *   - 1.3 "Click to Start" Audio Unlock Overlay
 *   - 3.1 Interactive 4-Step Onboarding Tutorial (spotlight + replayable)
 *   - 3.2 Progressive Disclosure (stage-aware HUD complexity)
 *   - 3.3 Run Summary Modal (build, duration, seed, defeat cause, tactical advice)
 *   - 3.4 Light Meta-Progression ("Đạo Căn Điện" permanent minor Dao Roots)
 *   - 3.5 Full Settings & Accessibility Menu (BGM/SFX, text speed, reduced motion,
 *         font size, VI/EN UI labels, progressive disclosure, local telemetry)
 *   - 3.6 Save Backup / Export & Import (JSON)
 *   - 3.7 Global Error Boundary + Friendly Recovery Screen & Copy Log
 * ============================================================================ */
(function (global) {
  'use strict';

  if (global.__HHL_UX_V22) return;
  global.__HHL_UX_V22 = true;

  const HOOKS = global.HHL_HOOKS || { register: () => () => {}, run: (_, c) => c || {} };
  const CFG = global.HHL_CONFIG || { SAVE_VERSION: 22 };
  const SETTINGS_KEY = 'hhl_settings_v22';
  const DAOCAN_KEY = 'hhl_meta_daocan_v22';
  const ONBOARD_KEY = 'hhl_onboarded_v22';
  const AUDIO_SESSION_KEY = 'hhl_audio_gate_done_v22';

  /* --------------------------------------------------------------------------
   * 1. Persistent Settings & Accessibility Preferences (3.5)
   * ------------------------------------------------------------------------*/
  const DEFAULT_SETTINGS = {
    bgmVol: 0.72,
    sfxVol: 0.85,
    voiceVol: 0.95,
    textSpeed: 'normal', // 'slow' | 'normal' | 'fast' | 'instant'
    reducedMotion: false,
    fontScale: 1.0,      // 0.9 | 1.0 | 1.12 | 1.24
    lang: 'vi',          // 'vi' | 'en'
    progressiveUI: true
  };

  function loadSettings() {
    let pref = { ...DEFAULT_SETTINGS };
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
      if (saved && typeof saved === 'object') pref = Object.assign(pref, saved);
      else if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        pref.reducedMotion = true;
      }
    } catch (_) {}
    return pref;
  }

  let settings = loadSettings();

  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (_) {}
    applySettings();
  }

  const TEXT_SPEED_MS = { slow: 34, normal: 18, fast: 8, instant: 0 };

  const UI_I18N = {
    vi: {
      start: 'Bắt đầu hành trình',
      cont: 'Tiếp tục hành trình',
      settings: 'Cài đặt & Trợ năng',
      daocan: '✦ Đạo Căn Điện',
      codex: '▤ Sổ Hồng Hoang',
      exportBtn: '⬇ Xuất bản lưu (JSON)',
      importBtn: '⬆ Nhập bản lưu (JSON)',
      inGameSettings: '⚙ Cài đặt'
    },
    en: {
      start: 'Start Journey',
      cont: 'Continue Journey',
      settings: 'Settings & Accessibility',
      daocan: '✦ Dao Roots Sanctuary',
      codex: '▤ Chronicles & Codex',
      exportBtn: '⬇ Export Save (JSON)',
      importBtn: '⬆ Import Save (JSON)',
      inGameSettings: '⚙ Settings'
    }
  };

  function applySettings() {
    // Volumes (BGM, SFX, Voice)
    if (global.HHL_AUDIO) {
      global.HHL_AUDIO.setBgmVolume(settings.bgmVol);
      global.HHL_AUDIO.setSfxVolume(settings.sfxVol);
    }
    global.HHL_VOICE_VOL = typeof settings.voiceVol === 'number' ? Math.max(0, Math.min(1, settings.voiceVol)) : 0.95;
    // Text speed for dialogue-ui.js
    global.HHL_TEXT_SPEED_MS = TEXT_SPEED_MS[settings.textSpeed] ?? 18;
    // Reduced motion
    document.body.classList.toggle('hhl-reduced-motion', !!settings.reducedMotion);
    // Font scale
    document.documentElement.style.setProperty('--hhl-font-scale', String(settings.fontScale || 1));
    document.body.dataset.hhlFontScale = String(settings.fontScale || 1);
    // Progressive Disclosure
    applyProgressiveDisclosure();
    // Language labels for key menu controls
    const t = UI_I18N[settings.lang] || UI_I18N.vi;
    const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setText('menu-start', t.start);
    setText('menu-continue', t.cont);
    setText('menu-settings', t.settings);
    setText('v22-daocan-home-btn', t.daocan);
    setText('v22-export-save-btn', t.exportBtn);
    setText('v22-import-save-btn', t.importBtn);
    setText('v22-ingame-settings-btn', t.inGameSettings);
  }

  /* --------------------------------------------------------------------------
   * 2. Progressive Disclosure (3.2)
   * ------------------------------------------------------------------------*/
  function applyProgressiveDisclosure() {
    const enabled = !!settings.progressiveUI;
    document.body.classList.toggle('v22-progressive', enabled);
    if (typeof S === 'undefined' || !S) return;
    const floor = S.floor || 1;
    const partyLen = (S.party || []).length;
    const hasV16 = !!(S.v16 && (Object.keys(S.v16.legacies || {}).length || Object.keys(S.v16.kytram || {}).length || (S.v16.ninhChieu?.clues || []).length));
    const v16Btn = document.getElementById('v16-chronicle-button');
    if (v16Btn) v16Btn.classList.toggle('v22-disclosed-soft', enabled && floor < 2 && !hasV16);
    const v16Hud = document.getElementById('v16-story-hud');
    if (v16Hud) v16Hud.hidden = enabled && floor < 2 && !hasV16;
    // Combo button dim cue when solo
    const comboBtn = document.getElementById('a4');
    if (comboBtn && enabled) {
      comboBtn.classList.toggle('v22-solo-hidden', partyLen < 2);
    }
  }

  /* --------------------------------------------------------------------------
   * 3. Meta-Progression: "Đạo Căn Điện" (3.4)
   * ------------------------------------------------------------------------*/
  const DAOCAN_UPGRADES = [
    { id: 'hp',       name: 'Linh Mạch Khởi Nguyên', icon: '💚', maxLv: 5, baseCost: 15, stepCost: 12, desc: '+4% Sinh lực tối đa khởi đầu mỗi cấp.' },
    { id: 'atk',      name: 'Kiếm Tâm Bất Diệt',     icon: '⚔',  maxLv: 5, baseCost: 18, stepCost: 14, desc: '+3% Công kích khởi đầu mỗi cấp.' },
    { id: 'gold',     name: 'Tụ Linh Thạch Quỹ',     icon: '✦',  maxLv: 5, baseCost: 12, stepCost: 10, desc: '+20 Linh Thạch khởi đầu mỗi cấp.' },
    { id: 'cultXp',   name: 'Ngộ Tính Khai Mạch',    icon: '🧘', maxLv: 5, baseCost: 20, stepCost: 16, desc: '+10% Linh Thức tu vi tích lũy mỗi cấp.' },
    { id: 'tonic',    name: 'Hộ Tâm Đạo Ấn',         icon: '🏺', maxLv: 3, baseCost: 25, stepCost: 25, desc: '+1 Đan Hồi Nguyên khởi đầu mỗi cấp.' },
    { id: 'daoBoost', name: 'Khởi Đạo Thần Khí',     icon: '✧',  maxLv: 3, baseCost: 30, stepCost: 30, desc: '+12 Linh Lực khởi trận cho nhân vật chính mỗi cấp.' }
  ];

  function emptyDaoCan() {
    return { version: 22, points: 0, totalEarned: 0, runsCompleted: 0, levels: { hp: 0, atk: 0, gold: 0, cultXp: 0, tonic: 0, daoBoost: 0 } };
  }

  function loadDaoCan() {
    try {
      const raw = JSON.parse(localStorage.getItem(DAOCAN_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        const base = emptyDaoCan();
        base.points = Math.max(0, Number(raw.points) || 0);
        base.totalEarned = Math.max(0, Number(raw.totalEarned) || 0);
        base.runsCompleted = Math.max(0, Number(raw.runsCompleted) || 0);
        if (raw.levels && typeof raw.levels === 'object') {
          for (const u of DAOCAN_UPGRADES) {
            base.levels[u.id] = Math.max(0, Math.min(u.maxLv, Number(raw.levels[u.id]) || 0));
          }
        }
        return base;
      }
    } catch (_) {}
    return emptyDaoCan();
  }

  let daoCan = loadDaoCan();

  function saveDaoCan() {
    try { localStorage.setItem(DAOCAN_KEY, JSON.stringify(daoCan)); } catch (_) {}
  }

  function upgradeCost(u) {
    const lv = daoCan.levels[u.id] || 0;
    return u.baseCost + lv * u.stepCost;
  }

  function buyDaoCanUpgrade(id) {
    const u = DAOCAN_UPGRADES.find(x => x.id === id);
    if (!u) return false;
    const lv = daoCan.levels[u.id] || 0;
    if (lv >= u.maxLv) return false;
    const cost = upgradeCost(u);
    if (daoCan.points < cost) return false;
    daoCan.points -= cost;
    daoCan.levels[u.id] = lv + 1;
    saveDaoCan();
    if (typeof sfx === 'function') sfx('skill');
    return true;
  }

  function awardDaoCanForRun(state, won) {
    if (!state) return 0;
    const floor = Math.max(1, Number(state.floor) || 1);
    const battles = Number(state.runStats?.battlesWon) || 0;
    const bosses = Number(state.runStats?.bossesDefeated) || 0;
    const frags = (state.v12?.fragments || []).length;
    const clues = (state.v12?.loreSeen || []).length;
    const earned = Math.max(8, floor * 3 + battles * 2 + bosses * 12 + frags * 10 + clues * 2 + (won ? 45 : 0));
    daoCan.points += earned;
    daoCan.totalEarned += earned;
    daoCan.runsCompleted += 1;
    saveDaoCan();
    return earned;
  }

  function applyDaoCanToRun(state) {
    if (!state || state._daoCanApplied) return;
    state._daoCanApplied = true;
    const lv = daoCan.levels || {};
    if (lv.gold > 0) state.gold = (state.gold || 0) + lv.gold * 20;
    if (lv.tonic > 0 && state.v9) state.v9.tonics = (state.v9.tonics || 0) + lv.tonic;
    if (Array.isArray(state.party)) {
      for (const h of state.party) {
        if (!h || !h.base) continue;
        if (lv.hp > 0) h.base.hp = Math.round(h.base.hp * (1 + lv.hp * 0.04));
        if (lv.atk > 0) h.base.atk = Math.round(h.base.atk * (1 + lv.atk * 0.03));
        if (typeof recalc === 'function') recalc(h);
        h.cur = h.max;
        if (lv.daoBoost > 0) h.en = Math.min(100, (h.en || 0) + lv.daoBoost * 12);
      }
    }
    state.daoCanBonus = { ...lv };
    if (lv.hp + lv.atk + lv.gold + lv.cultXp + lv.tonic + lv.daoBoost > 0 && typeof msg === 'function') {
      msg('✦ Đạo Căn cộng hưởng: căn cơ khởi đầu đã được gia trì từ các kiếp trước.');
    }
  }

  function openDaoCanModal() {
    const existing = document.getElementById('v22-daocan-modal');
    if (existing) existing.remove();
    const wrap = document.createElement('div');
    wrap.id = 'v22-daocan-modal';
    wrap.className = 'v22-modal-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');

    const render = () => {
      const cards = DAOCAN_UPGRADES.map(u => {
        const lv = daoCan.levels[u.id] || 0;
        const maxed = lv >= u.maxLv;
        const cost = upgradeCost(u);
        const canBuy = !maxed && daoCan.points >= cost;
        return '<div class="v22-daocan-card' + (maxed ? ' maxed' : '') + '">' +
          '<div class="v22-dc-top"><b>' + u.icon + ' ' + u.name + '</b><span>Cấp ' + lv + '/' + u.maxLv + '</span></div>' +
          '<p>' + u.desc + '</p>' +
          '<button type="button" data-dc-buy="' + u.id + '"' + (canBuy ? '' : ' disabled') + '>' +
            (maxed ? '✓ Đã viên mãn' : ('Khắc ấn · ' + cost + ' Đạo Căn')) +
          '</button>' +
        '</div>';
      }).join('');
      wrap.innerHTML =
        '<div class="v22-modal-card v22-daocan-shell">' +
          '<div class="v22-modal-head">' +
            '<h3>✦ ĐẠO CĂN ĐIỆN · TÍCH LŨY VĨNH VIỄN</h3>' +
            '<span class="v22-dc-pill">✧ ' + daoCan.points + ' Đạo Căn</span>' +
          '</div>' +
          '<p class="v22-modal-lead">Mỗi lần thất bại hay hoàn thành hành trình đều kết tinh thành Đạo Căn, giúp mở khóa gia trì nhẹ vĩnh viễn cho mọi hành trình về sau.</p>' +
          '<div class="v22-daocan-grid">' + cards + '</div>' +
          '<div class="v22-modal-actions">' +
            '<button type="button" id="v22-dc-close" class="primary">Đóng</button>' +
          '</div>' +
        '</div>';
      wrap.querySelectorAll('[data-dc-buy]').forEach(btn => {
        btn.onclick = () => {
          if (buyDaoCanUpgrade(btn.dataset.dcBuy)) render();
        };
      });
      wrap.querySelector('#v22-dc-close').onclick = () => wrap.remove();
    };
    render();
    document.body.appendChild(wrap);
  }

  /* --------------------------------------------------------------------------
   * 4. Save Backup / Export & Import JSON (3.6)
   * ------------------------------------------------------------------------*/
  function exportSaveJSON(includeErrorLog) {
    let activeSave = null;
    try {
      activeSave = typeof v9GetSave === 'function' ? v9GetSave() : JSON.parse(localStorage.getItem('hong-hoang-lo-v9-save') || 'null');
    } catch (_) {}
    const payload = {
      format: 'hong-hoang-lo-backup',
      saveVersion: CFG.SAVE_VERSION || 22,
      exportedAt: new Date().toISOString(),
      activeSave,
      daoCan: loadDaoCan(),
      settings: { ...settings },
      telemetry: global.HHL_TELEMETRY ? global.HHL_TELEMETRY.getSummary() : null,
      diagnostics: includeErrorLog ? errorLogBuffer.slice() : undefined
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = 'hong-hoang-lo-save-v22-' + stamp + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 300);
    if (typeof msg === 'function') msg('⬇ Đã xuất bản lưu JSON (SAVE_VERSION ' + (CFG.SAVE_VERSION || 22) + ').');
    return true;
  }

  function importSaveJSONText(rawText) {
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (_) {
      return { ok: false, error: 'Tệp không phải định dạng JSON hợp lệ.' };
    }
    // Import meta DaoCan & settings if bundled
    if (parsed.daoCan && typeof parsed.daoCan === 'object') {
      try { localStorage.setItem(DAOCAN_KEY, JSON.stringify(parsed.daoCan)); daoCan = loadDaoCan(); } catch (_) {}
    }
    if (parsed.settings && typeof parsed.settings === 'object') {
      settings = Object.assign({ ...DEFAULT_SETTINGS }, parsed.settings);
      saveSettings();
    }
    const saveCandidate = parsed.activeSave || (parsed.game ? parsed : null);
    if (saveCandidate) {
      const migrated = typeof global.migrateSave === 'function' ? global.migrateSave(saveCandidate) : saveCandidate;
      if (!migrated) return { ok: false, error: 'Không thể chuyển đổi bản lưu này sang định dạng V22.' };
      const check = typeof global.validateState === 'function' ? global.validateState(migrated.game, { repair: true }) : { ok: true, fatal: false, errors: [] };
      if (check.fatal) {
        return { ok: false, error: 'Bản lưu không đạt kiểm tra toàn vẹn: ' + check.errors.join(' ') };
      }
      if (typeof v9Store === 'function' && typeof V9_SAVE !== 'undefined') {
        v9Store(V9_SAVE, migrated);
      } else {
        try { localStorage.setItem('hong-hoang-lo-v9-save', JSON.stringify(migrated)); } catch (_) {}
      }
      if (typeof refreshSaveStatus === 'function') refreshSaveStatus();
      return { ok: true, message: 'Đã nhập bản lưu V22 thành công! Bạn có thể bấm "Tiếp tục hành trình" ngay.' };
    }
    return { ok: true, message: 'Đã nhập dữ liệu Đạo Căn & Cài đặt thành công.' };
  }

  function triggerImportSaveFile() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const res = importSaveJSONText(String(reader.result || ''));
        const statusEl = document.getElementById('save-menu-status') || document.getElementById('v22-settings-status');
        if (res.ok) {
          if (statusEl) statusEl.textContent = '✓ ' + res.message;
          if (typeof msg === 'function') msg('✓ ' + res.message);
        } else {
          if (statusEl) statusEl.textContent = '⚠ ' + res.error;
          alert('Không thể nhập bản lưu:\n' + res.error);
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }

  function crc32Short(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(36).toUpperCase().padStart(6, '0');
  }

  function encodeSaveCode() {
    let activeSave = null;
    try {
      activeSave = typeof v9GetSave === 'function' ? v9GetSave() : JSON.parse(localStorage.getItem('hong-hoang-lo-v9-save') || 'null');
    } catch (_) {}
    const payload = {
      format: 'hong-hoang-lo-backup',
      saveVersion: CFG.SAVE_VERSION || 22,
      exportedAt: new Date().toISOString(),
      activeSave,
      daoCan: loadDaoCan(),
      settings: { ...settings }
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64 = btoa(bin);
    return 'HHL26.' + crc32Short(b64) + '.' + b64;
  }

  function decodeSaveCode(rawCode) {
    const clean = String(rawCode || '').trim().replace(/\s+/g, '');
    if (!clean) return { ok: false, error: 'Vui lòng dán mã Save trước khi nhập.' };
    if (clean.startsWith('{')) return importSaveJSONText(clean);
    const parts = clean.split('.');
    if (parts.length !== 3 || !['HHL26', 'HHL25', 'HHL24', 'HHL22'].includes(parts[0])) {
      return { ok: false, error: 'Định dạng mã Save không hợp lệ (cần bắt đầu bằng HHL26., HHL25., HHL24. hoặc HHL22.).' };
    }
    if (crc32Short(parts[2]) !== parts[1]) {
      return { ok: false, error: 'Mã Save bị thiếu ký tự hoặc sai mã kiểm tra (checksum).' };
    }
    try {
      const bin = atob(parts[2]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const json = new TextDecoder().decode(bytes);
      return importSaveJSONText(json);
    } catch (_) {
      return { ok: false, error: 'Không thể giải mã chuỗi Base64 của mã Save.' };
    }
  }

  function openSaveCodeModal() {
    document.getElementById('v23-savecode-modal')?.remove();
    const code = encodeSaveCode();
    const wrap = document.createElement('div');
    wrap.id = 'v23-savecode-modal';
    wrap.className = 'v22-modal-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML =
      '<div class="v22-modal-card">' +
        '<h3>📋 XUẤT / NHẬP MÃ SAVE NHANH (CHUYỂN THIẾT BỊ)</h3>' +
        '<p class="v22-modal-lead">Sao chép mã bên dưới để sao lưu nhanh sang điện thoại/máy tính khác, hoặc dán mã Save vào ô rồi bấm <b>Nhập mã Save</b>.</p>' +
        '<textarea id="v23-savecode-text" rows="5" style="width:100%;box-sizing:border-box;padding:9px;border-radius:8px;border:1px solid rgba(206,168,98,.45);background:#0c1011;color:#e7efd8;font-family:monospace;font-size:11.5px;resize:vertical"></textarea>' +
        '<p id="v23-savecode-status" class="v22-settings-status"></p>' +
        '<div class="v22-modal-actions">' +
          '<button type="button" id="v23-sc-copy">📋 Sao chép mã Save</button>' +
          '<button type="button" id="v23-sc-import" class="primary">📥 Nhập mã Save này</button>' +
          '<button type="button" id="v23-sc-close">Đóng</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    const ta = wrap.querySelector('#v23-savecode-text');
    const st = wrap.querySelector('#v23-savecode-status');
    ta.value = code;
    wrap.querySelector('#v23-sc-copy').onclick = () => {
      ta.select();
      try { navigator.clipboard?.writeText(ta.value); } catch (_) {}
      st.textContent = '✓ Đã sao chép mã Save V22 (' + ta.value.length + ' ký tự).';
    };
    wrap.querySelector('#v23-sc-import').onclick = () => {
      const res = decodeSaveCode(ta.value);
      st.textContent = res.ok ? ('✓ ' + res.message) : ('⚠ ' + res.error);
    };
    wrap.querySelector('#v23-sc-close').onclick = () => wrap.remove();
  }

  /* --------------------------------------------------------------------------
   * 5. "Click to Start" Audio Unlock Gate (1.3)
   * ------------------------------------------------------------------------*/
  function mountAudioUnlockGate() {
    if (document.getElementById('v22-audio-gate')) return;
    let alreadyUnlocked = false;
    try { alreadyUnlocked = sessionStorage.getItem(AUDIO_SESSION_KEY) === '1'; } catch (_) {}
    if (alreadyUnlocked) {
      // Still unlock on very first pointer/key interaction seamlessly
      const quietUnlock = () => {
        if (global.HHL_AUDIO) global.HHL_AUDIO.unlock();
        window.removeEventListener('pointerdown', quietUnlock, true);
        window.removeEventListener('keydown', quietUnlock, true);
      };
      window.addEventListener('pointerdown', quietUnlock, true);
      window.addEventListener('keydown', quietUnlock, true);
      return;
    }

    const gate = document.createElement('div');
    gate.id = 'v22-audio-gate';
    gate.className = 'v22-audio-gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.innerHTML =
      '<div class="v22-gate-card">' +
        '<div class="v22-gate-sigil">道</div>' +
        '<div class="v22-gate-kicker">HỒNG HOANG LỘ · THIÊN DANH BIẾN</div>' +
        '<h2>CHẠM ĐỂ KHAI MỞ TIẾNG CHUÔNG</h2>' +
        '<p>Trình duyệt yêu cầu một thao tác chạm để kích hoạt nhạc cổ phong, hiệu ứng chiến đấu và giọng đọc tiếng Việt.</p>' +
        '<div class="v22-gate-actions">' +
          '<button type="button" id="v22-gate-enter" class="primary">✧ Bấm để bắt đầu (Bật âm thanh)</button>' +
          '<button type="button" id="v22-gate-silent">Vào không tiếng</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(gate);

    const dismiss = (muted) => {
      try { sessionStorage.setItem(AUDIO_SESSION_KEY, '1'); } catch (_) {}
      if (muted && typeof setSoundMuted === 'function') setSoundMuted(true);
      else {
        if (typeof setSoundMuted === 'function' && typeof MUTE !== 'undefined' && MUTE) setSoundMuted(false);
        if (global.HHL_AUDIO) global.HHL_AUDIO.unlock();
        if (typeof sfx === 'function') setTimeout(() => sfx('ui'), 30);
      }
      gate.classList.add('closing');
      setTimeout(() => gate.remove(), 220);
    };

    gate.querySelector('#v22-gate-enter').onclick = () => dismiss(false);
    gate.querySelector('#v22-gate-silent').onclick = () => dismiss(true);
    const onKey = (e) => {
      if (!document.getElementById('v22-audio-gate')) { window.removeEventListener('keydown', onKey); return; }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dismiss(false); window.removeEventListener('keydown', onKey); }
      else if (e.key === 'Escape') { e.preventDefault(); dismiss(true); window.removeEventListener('keydown', onKey); }
    };
    window.addEventListener('keydown', onKey);
  }

  /* --------------------------------------------------------------------------
   * 6. Interactive Onboarding Tutorial (3.1)
   * ------------------------------------------------------------------------*/
  const ONBOARD_STEPS = [
    {
      title: '1/4 · Khám phá bản đồ & Dấu tích cốt truyện',
      target: '#cv',
      body: 'Dùng phím <b>WASD / Mũi tên</b> hoặc chạm trực tiếp lên bản đồ để di chuyển. Để ý các ký hiệu:<br>• <b>S</b>: Manh mối chính truyện (hội thoại trực tiếp)<br>• <b>N</b>: Nhiệm vụ cá nhân đồng hành<br>• <b>G / W / P</b>: Gặp gỡ → Nhân chứng → Vật chứng để chiêu mộ đồng đội.'
    },
    {
      title: '2/4 · 6 Nhóm Hành Động trong Chiến Đấu',
      target: '.side',
      body: 'Khi gặp yêu thú, trận đánh xoay quanh <b>6 nhóm lệnh</b> (phím tắt <code>1–6</code>):<br><b>1. Tấn Công</b> (hồi điểm Đạo Thuật) · <b>2. Kỹ Năng</b> · <b>3. Tuyệt Kỹ</b> (100 Linh Lực) · <b>4. Hộ Thể</b> · <b>5. Hợp Kích</b> (khi có ≥2 người) · <b>6. Chiến Thuật</b>. Nhấn <code>A</code> để bật Tự Đánh thông minh.'
    },
    {
      title: '3/4 · Tiến Hóa Đạo Pháp · 6 Đại Cảnh Giới (Nén 14 Tầng)',
      target: '.side',
      body: '6 Đại Cảnh Giới (<b>Luyện Khí → Đăng Thiên</b>) nén trọn <b>14 tầng cơ chế chiến đấu</b> theo mốc Sơ kỳ / Trung kỳ / Hậu kỳ. Mở <b>🧘 Tu vi</b> để xem đủ 6 Đại Cảnh Giới & chọn <b>Đạo Ấn</b>; trong trận, dùng thanh <b>Đạo Pháp</b> ngay trên bộ nút kỹ năng.'
    },
    {
      title: '4/4 · Thiên Danh, Seed & Đạo Căn vĩnh viễn',
      target: '#v22-seed-pill',
      body: 'Mỗi khu vực giữ một <b>Mảnh Thiên Danh</b> (Hấp thụ / Khôi phục / Phong ấn). Mỗi hành trình có mã <b>🎲 Seed</b> riêng có thể sao chép để chơi lại. Dù thắng hay bại, bạn đều nhận <b>✦ Đạo Căn</b> để nâng cấp vĩnh viễn tại <b>Đạo Căn Điện</b>!'
    }
  ];

  function openOnboarding(force) {
    if (!force) {
      try { if (localStorage.getItem(ONBOARD_KEY) === '1') return; } catch (_) {}
    }
    const existing = document.getElementById('v22-onboard-overlay');
    if (existing) existing.remove();
    let idx = 0;

    const wrap = document.createElement('div');
    wrap.id = 'v22-onboard-overlay';
    wrap.className = 'v22-onboard-overlay';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    document.body.appendChild(wrap);

    const clearHighlight = () => {
      document.querySelectorAll('.v22-spotlight-target').forEach(el => el.classList.remove('v22-spotlight-target'));
    };

    const close = () => {
      clearHighlight();
      try { localStorage.setItem(ONBOARD_KEY, '1'); } catch (_) {}
      wrap.remove();
    };

    const render = () => {
      clearHighlight();
      const step = ONBOARD_STEPS[idx];
      const targetEl = step.target ? document.querySelector(step.target) : null;
      if (targetEl) targetEl.classList.add('v22-spotlight-target');
      const dots = ONBOARD_STEPS.map((_, i) => '<span class="v22-ob-dot' + (i === idx ? ' active' : '') + '"></span>').join('');
      wrap.innerHTML =
        '<div class="v22-onboard-card">' +
          '<div class="v22-ob-kicker">HƯỚNG DẪN TƯƠNG TÁC · HỒNG HOANG LỘ</div>' +
          '<h3>' + step.title + '</h3>' +
          '<p>' + step.body + '</p>' +
          '<div class="v22-ob-dots">' + dots + '</div>' +
          '<div class="v22-modal-actions">' +
            '<button type="button" id="v22-ob-skip">Bỏ qua hướng dẫn</button>' +
            (idx > 0 ? '<button type="button" id="v22-ob-prev">← Trước</button>' : '') +
            '<button type="button" id="v22-ob-next" class="primary">' + (idx === ONBOARD_STEPS.length - 1 ? '✦ Bắt đầu khám phá' : 'Tiếp theo →') + '</button>' +
          '</div>' +
        '</div>';
      wrap.querySelector('#v22-ob-skip').onclick = close;
      const prevBtn = wrap.querySelector('#v22-ob-prev');
      if (prevBtn) prevBtn.onclick = () => { idx = Math.max(0, idx - 1); render(); };
      wrap.querySelector('#v22-ob-next').onclick = () => {
        if (idx >= ONBOARD_STEPS.length - 1) close();
        else { idx++; render(); }
      };
    };
    render();
  }

  /* --------------------------------------------------------------------------
   * 7. Run Summary Enrichment (Win or Lose) (3.3)
   * ------------------------------------------------------------------------*/
  function formatDuration(ms) {
    const sec = Math.max(1, Math.floor((ms || 0) / 1000));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ' phút ' + String(s).padStart(2, '0') + ' giây';
  }

  function buildAdvice(state, won) {
    if (won) return 'Hành trình viên mãn! Hãy thử nhập một Seed mới hoặc chọn nhân vật chính khác để mở nhánh cốt truyện và Đạo Ấn mới.';
    const tips = [];
    const party = state?.party || [];
    const avgCult = party.length ? Math.round(party.reduce((a, h) => a + (h.cult?.lv || 1), 0) / party.length) : 1;
    if (party.length < 2 && (state.floor || 1) >= 3) tips.push('Hãy hoàn thành chuỗi kết giao (G → W → P → G) để chiêu mộ thêm đồng đội hỗ trợ và mở Hợp Kích.');
    if (avgCult < (state.floor || 1) * 2) tips.push('Ưu tiên luyện Tu Vi & chọn Đạo Ấn trong Hồ Sơ Tu Vi để mở khóa các tầng tiến hóa sớm hơn.');
    if ((state.v9?.tonics || 0) > 0) tips.push('Bạn vẫn còn ' + state.v9.tonics + ' Đan Hồi Nguyên chưa dùng — nhớ bấm Túi đồ trong trận khi máu thấp.');
    if (!tips.length) tips.push('Tận dụng thanh Đạo Pháp trong chiến đấu (Hộ Kiếm / Hộ Thể / Tương khắc ngũ hành) trước lượt tụ lực của yêu thú, và dùng Đạo Căn vừa nhận để gia trì căn cơ.');
    return tips.join(' ');
  }

  function renderRunSummaryIntoPanel(ending) {
    const body = document.getElementById('pbody');
    const btns = document.getElementById('pbtns');
    if (!body || typeof S === 'undefined' || !S) return;
    if (body.querySelector('.v22-run-summary')) return;

    const won = !!ending;
    const stats = S.runStats || {};
    const now = Date.now();
    const totalMs = (stats.elapsedMs || 0) + (stats._lastTick ? Math.max(0, now - stats._lastTick) : Math.max(0, now - (stats.startedAt || now)));
    const earnedDaoCan = awardDaoCanForRun(S, won);
    const seed = global.HHL_SEED ? global.HHL_SEED.getCurrentSeed() : (S.runSeed || '—');
    const lead = S.v12?.protagonist || S.party?.[0]?.n || 'Hàn Phong';

    if (global.HHL_TELEMETRY) {
      global.HHL_TELEMETRY.track('run_end', {
        won,
        hero: lead,
        floor: S.floor || 1,
        durationMs: totalMs,
        ending: ending?.id || null,
        killer: stats.lastKiller || null,
        seed
      });
    }

    const heroRows = (S.party || []).map(h => {
      const realm = typeof cultInfo === 'function' ? cultInfo(h.cult?.lv || 1).short : ('Lv ' + (h.lv || 1));
      const ctx22 = global.HHLDaoV22 && typeof global.HHLDaoV22.getHeroContext === 'function'
        ? global.HHLDaoV22.getHeroContext(h) : null;
      const anName = ctx22?.path?.daoAn?.find?.(x => x.id === ctx22?.dao?.selectedAn)?.n || ctx22?.realm?.name || '';
      const buildTag = anName ? (' · ' + anName) : '';
      return '<li><b>' + h.n + '</b> (' + realm + buildTag + ') — HP ' + Math.max(0, h.cur || 0) + '/' + (h.max || 0) + ' · Công ' + (h.atk || 0) + ' · Thủ ' + (h.def || 0) + '</li>';
    }).join('');

    const diff = global.HHL_CONFIG?.getDifficulty?.(S) || { badge: '⚔️ TU HÀNH', color: '#f2cf7c' };
    const box = document.createElement('section');
    box.className = 'v22-run-summary';
    box.innerHTML =
      '<h4>📊 TỔNG KẾT HÀNH TRÌNH · ' + (won ? 'HOÀN THÀNH' : 'THẤT BẠI') + '</h4>' +
      '<div class="v22-rs-grid">' +
        '<div><span>Độ khó</span><b style="color:' + (diff.color || '#f2cf7c') + '">' + diff.badge + '</b></div>' +
        '<div><span>Thời gian</span><b>' + formatDuration(totalMs) + '</b></div>' +
        '<div><span>Tầng đạt được</span><b>Tầng ' + (S.floor || 1) + ' (' + (S.zone || 'Thanh Khâu') + ')</b></div>' +
        '<div><span>Trận thắng / Boss</span><b>' + (stats.battlesWon || 0) + ' / ' + (stats.bossesDefeated || 0) + '</b></div>' +
        '<div><span>Mảnh Thiên Danh</span><b>' + ((S.v12?.fragments || []).length) + '/7</b></div>' +
        '<div><span>Seed hành trình</span><b>' + seed + '</b></div>' +
        '<div><span>Đạo Căn nhận được</span><b class="v22-gold">+' + earnedDaoCan + ' ✦</b></div>' +
      '</div>' +
      (!won && stats.lastKiller ? '<p class="v22-rs-cause"><b>Nguyên nhân thất bại:</b> Đội hình gục ngã trước <b>' + stats.lastKiller + '</b> tại tầng ' + (S.floor || 1) + '.</p>' : '') +
      '<p class="v22-rs-advice"><b>💡 Gợi ý cải thiện:</b> ' + buildAdvice(S, won) + '</p>' +
      '<div class="v22-rs-party"><b>Đội hình & Đạo Pháp cuối trận:</b><ul>' + heroRows + '</ul></div>';
    body.prepend(box);

    if (btns && !btns.querySelector('#v22-rs-daocan-btn')) {
      const dcBtn = document.createElement('button');
      dcBtn.id = 'v22-rs-daocan-btn';
      dcBtn.type = 'button';
      dcBtn.textContent = '✦ Đạo Căn Điện (+' + earnedDaoCan + ')';
      dcBtn.onclick = openDaoCanModal;
      btns.appendChild(dcBtn);

      const copySeedBtn = document.createElement('button');
      copySeedBtn.type = 'button';
      copySeedBtn.textContent = '🎲 Sao chép Seed';
      copySeedBtn.onclick = () => { if (global.HHL_SEED) global.HHL_SEED.copyCurrentSeed(); };
      btns.appendChild(copySeedBtn);
    }
  }

  /* --------------------------------------------------------------------------
   * 8. Full Settings & Accessibility Modal / Start Settings Upgrade (3.5)
   * ------------------------------------------------------------------------*/
  function buildSettingsFormHTML(prefix) {
    const p = prefix ? ('v22-' + prefix + '-') : 'v22-';
    const telOn = global.HHL_TELEMETRY ? global.HHL_TELEMETRY.isEnabled() : false;
    const voicePct = Math.round((typeof settings.voiceVol === 'number' ? settings.voiceVol : 0.95) * 100);
    return (
      '<div class="v22-settings-grid">' +
        '<label class="v22-set-row"><span>🎵 Âm lượng Nhạc nền (BGM): <b id="' + p + 'bgm-val" data-v22-out="bgm">' + Math.round(settings.bgmVol * 100) + '%</b></span>' +
          '<input id="' + p + 'bgm-range" data-v22-field="bgm" type="range" min="0" max="100" value="' + Math.round(settings.bgmVol * 100) + '"></label>' +
        '<label class="v22-set-row"><span>🔊 Âm lượng Hiệu ứng (SFX): <b id="' + p + 'sfx-val" data-v22-out="sfx">' + Math.round(settings.sfxVol * 100) + '%</b></span>' +
          '<input id="' + p + 'sfx-range" data-v22-field="sfx" type="range" min="0" max="100" value="' + Math.round(settings.sfxVol * 100) + '"></label>' +
        '<label class="v22-set-row"><span>🎙 Âm lượng Giọng đọc (Lồng tiếng): <b id="' + p + 'voice-val" data-v22-out="voice">' + voicePct + '%</b></span>' +
          '<input id="' + p + 'voice-range" data-v22-field="voice" type="range" min="0" max="100" value="' + voicePct + '"></label>' +
        '<label class="v22-set-row"><span>💬 Tốc độ chữ thoại</span>' +
          '<select id="' + p + 'text-speed" data-v22-field="textSpeed">' +
            '<option value="slow"' + (settings.textSpeed === 'slow' ? ' selected' : '') + '>Chậm</option>' +
            '<option value="normal"' + (settings.textSpeed === 'normal' ? ' selected' : '') + '>Chuẩn</option>' +
            '<option value="fast"' + (settings.textSpeed === 'fast' ? ' selected' : '') + '>Nhanh</option>' +
            '<option value="instant"' + (settings.textSpeed === 'instant' ? ' selected' : '') + '>Hiện tức thì</option>' +
          '</select></label>' +
        '<label class="v22-set-row"><span>🔠 Cỡ chữ giao diện</span>' +
          '<select id="' + p + 'font-scale" data-v22-field="fontScale">' +
            '<option value="0.9"' + (settings.fontScale === 0.9 ? ' selected' : '') + '>Nhỏ (90%)</option>' +
            '<option value="1"' + (settings.fontScale === 1 ? ' selected' : '') + '>Chuẩn (100%)</option>' +
            '<option value="1.12"' + (settings.fontScale === 1.12 ? ' selected' : '') + '>Lớn (112%)</option>' +
            '<option value="1.24"' + (settings.fontScale === 1.24 ? ' selected' : '') + '>Rất lớn (124%)</option>' +
          '</select></label>' +
        '<label class="v22-set-row"><span>🌐 Ngôn ngữ giao diện</span>' +
          '<select id="' + p + 'lang" data-v22-field="lang">' +
            '<option value="vi"' + (settings.lang === 'vi' ? ' selected' : '') + '>Tiếng Việt</option>' +
            '<option value="en"' + (settings.lang === 'en' ? ' selected' : '') + '>English (UI Labels)</option>' +
          '</select></label>' +
        '<label class="v22-set-check"><input id="' + p + 'reduced-motion" data-v22-field="reducedMotion" type="checkbox"' + (settings.reducedMotion ? ' checked' : '') + '> <span>🛡 Giảm hiệu ứng chuyển động & rung lắc (Accessibility)</span></label>' +
        '<label class="v22-set-check"><input id="' + p + 'progressive-ui" data-v22-field="progressiveUI" type="checkbox"' + (settings.progressiveUI ? ' checked' : '') + '> <span>✨ Hiện dần tính năng nâng cao theo tiến độ (Progressive Disclosure)</span></label>' +
        '<label class="v22-set-check"><input id="' + p + 'telemetry-opt" data-v22-field="telemetry" type="checkbox"' + (telOn ? ' checked' : '') + '> <span>📊 Ghi thống kê cân bằng ẩn danh cục bộ (chỉ lưu trên máy bạn)</span></label>' +
      '</div>' +
      '<div class="v22-settings-tools">' +
        '<button type="button" id="' + p + 'set-export" data-v22-action="export">⬇ Xuất bản lưu (JSON)</button>' +
        '<button type="button" id="' + p + 'set-import" data-v22-action="import">⬆ Nhập bản lưu (JSON)</button>' +
        '<button type="button" id="' + p + 'set-savecode" data-v22-action="saveCode">📋 Mã Save (Copy/Paste)</button>' +
        '<button type="button" id="' + p + 'set-restore-bak" data-v22-action="restoreBackup">⟳ Khôi phục sao lưu tự động</button>' +
        '<button type="button" id="' + p + 'set-onboard" data-v22-action="onboard">📖 Xem lại hướng dẫn</button>' +
        '<button type="button" id="' + p + 'set-telemetry" data-v22-action="telemetry">📊 Xem thống kê</button>' +
      '</div>' +
      '<p id="' + p + 'settings-status" class="v22-settings-status"></p>'
    );
  }

  function syncSettingsForms() {
    const telOn = global.HHL_TELEMETRY ? global.HHL_TELEMETRY.isEnabled() : false;
    const voicePct = Math.round((typeof settings.voiceVol === 'number' ? settings.voiceVol : 0.95) * 100);
    document.querySelectorAll('[data-v22-field="bgm"]').forEach(el => { el.value = String(Math.round(settings.bgmVol * 100)); });
    document.querySelectorAll('[data-v22-out="bgm"]').forEach(el => { el.textContent = Math.round(settings.bgmVol * 100) + '%'; });
    document.querySelectorAll('[data-v22-field="sfx"]').forEach(el => { el.value = String(Math.round(settings.sfxVol * 100)); });
    document.querySelectorAll('[data-v22-out="sfx"]').forEach(el => { el.textContent = Math.round(settings.sfxVol * 100) + '%'; });
    document.querySelectorAll('[data-v22-field="voice"]').forEach(el => { el.value = String(voicePct); });
    document.querySelectorAll('[data-v22-out="voice"]').forEach(el => { el.textContent = voicePct + '%'; });
    document.querySelectorAll('[data-v22-field="textSpeed"]').forEach(el => { el.value = settings.textSpeed; });
    document.querySelectorAll('[data-v22-field="fontScale"]').forEach(el => { el.value = String(settings.fontScale || 1); });
    document.querySelectorAll('[data-v22-field="lang"]').forEach(el => { el.value = settings.lang; });
    document.querySelectorAll('[data-v22-field="reducedMotion"]').forEach(el => { el.checked = !!settings.reducedMotion; });
    document.querySelectorAll('[data-v22-field="progressiveUI"]').forEach(el => { el.checked = !!settings.progressiveUI; });
    document.querySelectorAll('[data-v22-field="telemetry"]').forEach(el => { el.checked = !!telOn; });
  }

  function bindSettingsForm(root) {
    const bgmR = root.querySelector('[data-v22-field="bgm"]');
    if (bgmR) bgmR.oninput = () => { settings.bgmVol = Number(bgmR.value) / 100; saveSettings(); syncSettingsForms(); };
    const sfxR = root.querySelector('[data-v22-field="sfx"]');
    if (sfxR) sfxR.oninput = () => { settings.sfxVol = Number(sfxR.value) / 100; saveSettings(); syncSettingsForms(); };
    const voxR = root.querySelector('[data-v22-field="voice"]');
    if (voxR) voxR.oninput = () => { settings.voiceVol = Number(voxR.value) / 100; saveSettings(); syncSettingsForms(); };
    const spd = root.querySelector('[data-v22-field="textSpeed"]');
    if (spd) spd.onchange = () => { settings.textSpeed = spd.value; saveSettings(); syncSettingsForms(); };
    const fsc = root.querySelector('[data-v22-field="fontScale"]');
    if (fsc) fsc.onchange = () => { settings.fontScale = Number(fsc.value) || 1; saveSettings(); syncSettingsForms(); };
    const lng = root.querySelector('[data-v22-field="lang"]');
    if (lng) lng.onchange = () => { settings.lang = lng.value; saveSettings(); syncSettingsForms(); };
    const rm = root.querySelector('[data-v22-field="reducedMotion"]');
    if (rm) rm.onchange = () => { settings.reducedMotion = rm.checked; saveSettings(); syncSettingsForms(); };
    const pr = root.querySelector('[data-v22-field="progressiveUI"]');
    if (pr) pr.onchange = () => { settings.progressiveUI = pr.checked; saveSettings(); syncSettingsForms(); };
    const tel = root.querySelector('[data-v22-field="telemetry"]');
    if (tel) tel.onchange = () => { if (global.HHL_TELEMETRY) global.HHL_TELEMETRY.setEnabled(tel.checked); syncSettingsForms(); };
    const exp = root.querySelector('[data-v22-action="export"]');
    if (exp) exp.onclick = () => exportSaveJSON(false);
    const imp = root.querySelector('[data-v22-action="import"]');
    if (imp) imp.onclick = triggerImportSaveFile;
    const sc = root.querySelector('[data-v22-action="saveCode"]');
    if (sc) sc.onclick = openSaveCodeModal;
    const bak = root.querySelector('[data-v22-action="restoreBackup"]');
    if (bak) bak.onclick = () => {
      const statusEl = root.querySelector('.v22-settings-status');
      const res = global.HHL_PLATFORM_V22 && typeof global.HHL_PLATFORM_V22.restoreAutoBackup === 'function'
        ? global.HHL_PLATFORM_V22.restoreAutoBackup()
        : { ok: false, error: 'Chưa có bản sao lưu tự động.' };
      if (statusEl) statusEl.textContent = res.ok ? '✓ Đã khôi phục bản sao lưu tự động! Bấm "Tiếp tục" để tải lại.' : ('⚠ ' + res.error);
    };
    const ob = root.querySelector('[data-v22-action="onboard"]');
    if (ob) ob.onclick = () => {
      document.getElementById('v22-settings-modal')?.remove();
      openOnboarding(true);
    };
    const tv = root.querySelector('[data-v22-action="telemetry"]');
    if (tv) tv.onclick = openTelemetryModal;
  }

  function openTelemetryModal() {
    const existing = document.getElementById('v22-telemetry-modal');
    if (existing) existing.remove();
    const sum = global.HHL_TELEMETRY ? global.HHL_TELEMETRY.getSummary() : {};
    const wrap = document.createElement('div');
    wrap.id = 'v22-telemetry-modal';
    wrap.className = 'v22-modal-backdrop';
    wrap.innerHTML =
      '<div class="v22-modal-card">' +
        '<h3>📊 THỐNG KÊ CÂN BẰNG CỤC BỘ</h3>' +
        '<p class="v22-modal-lead">Dữ liệu chỉ lưu cục bộ trên trình duyệt của bạn, không gửi ra máy chủ ngoài.</p>' +
        '<pre class="v22-log-pre">' +
          'Hành trình đã khởi tạo: ' + (sum.runsStarted || 0) + '\n' +
          'Chiến thắng / Thất bại: ' + (sum.runsWon || 0) + ' / ' + (sum.runsLost || 0) + '\n' +
          'Tổng thời gian chơi: ' + formatDuration(sum.totalDurationMs || 0) + '\n' +
          'Nhân vật chọn nhiều: ' + JSON.stringify(sum.heroPicks || {}) + '\n' +
          'Tầng cao nhất theo nhân vật: ' + JSON.stringify(sum.maxFloorByHero || {}) + '\n' +
          'Điểm dừng theo tầng: ' + JSON.stringify(sum.floorDropoff || {}) + '\n' +
          'Kết thúc đã chọn: ' + JSON.stringify(sum.endings || {}) + '\n' +
          'Lỗi bắt được bởi Error Boundary: ' + (sum.errorsCaught || 0) +
        '</pre>' +
        '<div class="v22-modal-actions">' +
          '<button type="button" id="v22-tel-copy">📋 Sao chép JSON</button>' +
          '<button type="button" id="v22-tel-reset">🗑 Đặt lại</button>' +
          '<button type="button" id="v22-tel-close" class="primary">Đóng</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    wrap.querySelector('#v22-tel-copy').onclick = () => {
      try { navigator.clipboard?.writeText(global.HHL_TELEMETRY.exportJSON()); } catch (_) {}
      if (typeof msg === 'function') msg('Đã sao chép thống kê JSON.');
    };
    wrap.querySelector('#v22-tel-reset').onclick = () => {
      if (global.HHL_TELEMETRY) global.HHL_TELEMETRY.reset();
      wrap.remove();
      openTelemetryModal();
    };
    wrap.querySelector('#v22-tel-close').onclick = () => wrap.remove();
  }

  function openSettingsModal() {
    const existing = document.getElementById('v22-settings-modal');
    if (existing) existing.remove();
    const wrap = document.createElement('div');
    wrap.id = 'v22-settings-modal';
    wrap.className = 'v22-modal-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    const cfg = global.HHL_CONFIG;
    const hasRun = typeof S !== 'undefined' && !!S && cfg?.DIFFICULTY_ORDER;
    const curDiff = hasRun ? cfg.getDifficulty(S) : null;
    const diffHtml = hasRun
      ? '<div class="v22-set-row" style="margin-bottom:10px;padding:10px;border-radius:10px;border:1px solid ' + curDiff.color + '55;background:rgba(20,16,14,.75)">' +
          '<div style="margin-bottom:6px"><b>⚔ Chế độ độ khó hiện tại: <span style="color:' + curDiff.color + '">' + curDiff.badge + '</span></b>' +
          '<div style="font-size:11px;color:#cbbba0;margin-top:2px">' + curDiff.desc + '</div></div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            cfg.DIFFICULTY_ORDER.map(id => {
              const d = cfg.DIFFICULTY_MODES[id];
              const act = id === curDiff.id;
              return '<button type="button" data-set-diff="' + id + '" style="padding:5px 9px;border-radius:7px;border:1px solid ' + (act ? d.color : 'rgba(210,180,120,.35)') + ';background:' + (act ? 'rgba(255,255,255,.12)' : 'rgba(20,22,24,.8)') + ';color:' + d.color + ';font-size:11.5px;font-weight:700;cursor:pointer">' + d.icon + ' ' + d.name + '</button>';
            }).join('') +
          '</div>' +
        '</div>'
      : '';
    wrap.innerHTML =
      '<div class="v22-modal-card v22-settings-shell">' +
        '<h3>⚙ CÀI ĐẶT & TRỢ NĂNG</h3>' +
        diffHtml +
        buildSettingsFormHTML('') +
        '<div class="v22-modal-actions">' +
          '<button type="button" id="v22-set-close" class="primary">Đóng</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    bindSettingsForm(wrap);
    wrap.querySelectorAll('[data-set-diff]').forEach(btn => {
      btn.onclick = () => {
        if (typeof S === 'undefined' || !S) return;
        const id = btn.dataset.setDiff;
        if (!cfg?.DIFFICULTY_MODES?.[id]) return;
        S.difficulty = id;
        global.__hhlChosenDifficulty = id;
        try { localStorage.setItem('hhl_difficulty_choice_v28', id); } catch (_) {}
        if (typeof msg === 'function') msg('Đã chuyển độ khó sang ' + cfg.DIFFICULTY_MODES[id].badge + ' (áp dụng đầy đủ từ trận kế tiếp).');
        if (typeof paint === 'function') paint();
        if (typeof v9SaveHub === 'function' && (typeof C === 'undefined' || !C)) v9SaveHub();
        openSettingsModal();
      };
    });
    wrap.querySelector('#v22-set-close').onclick = () => wrap.remove();
  }

  function enhanceStartMenus() {
    // 1. Add Đạo Căn Điện button to Title Screen (#start-home)
    const homeActions = document.querySelector('#start-home .start-menu-actions');
    if (homeActions && !document.getElementById('v22-daocan-home-btn')) {
      const btn = document.createElement('button');
      btn.id = 'v22-daocan-home-btn';
      btn.type = 'button';
      btn.className = 'start-begin menu-secondary';
      btn.textContent = '✦ Đạo Căn Điện';
      btn.onclick = openDaoCanModal;
      homeActions.appendChild(btn);
    }

    // 2. Replace legacy V9 export/import bar with upgraded V22 JSON + Save Code buttons in Save Menu (#start-save-menu)
    document.querySelectorAll('#start-save-menu .v9-tools').forEach(el => el.remove());
    const saveActions = document.querySelector('#start-save-menu .start-menu-actions');
    if (saveActions && !document.getElementById('v22-export-save-btn')) {
      const expBtn = document.createElement('button');
      expBtn.id = 'v22-export-save-btn';
      expBtn.type = 'button';
      expBtn.className = 'start-begin menu-secondary';
      expBtn.textContent = '⬇ Xuất bản lưu (JSON)';
      expBtn.onclick = () => exportSaveJSON(false);
      saveActions.insertBefore(expBtn, document.getElementById('save-back') || null);

      const impBtn = document.createElement('button');
      impBtn.id = 'v22-import-save-btn';
      impBtn.type = 'button';
      impBtn.className = 'start-begin menu-secondary';
      impBtn.textContent = '⬆ Nhập bản lưu (JSON)';
      impBtn.onclick = triggerImportSaveFile;
      saveActions.insertBefore(impBtn, document.getElementById('save-back') || null);

      const codeBtn = document.createElement('button');
      codeBtn.id = 'v23-savecode-btn';
      codeBtn.type = 'button';
      codeBtn.className = 'start-begin menu-secondary';
      codeBtn.textContent = '📋 Xuất / Nhập Mã Save';
      codeBtn.onclick = openSaveCodeModal;
      saveActions.insertBefore(codeBtn, document.getElementById('save-back') || null);
    }

    // 3. Upgrade Start Settings screen (#start-settings) with full V22 controls (unique prefixed IDs)
    const settingsPane = document.getElementById('start-settings');
    if (settingsPane && !document.getElementById('v22-start-settings-ext')) {
      document.getElementById('v21-audio-mixer')?.remove();
      const ext = document.createElement('div');
      ext.id = 'v22-start-settings-ext';
      ext.innerHTML = buildSettingsFormHTML('start');
      const backBtn = document.getElementById('settings-back');
      if (backBtn && backBtn.parentNode) backBtn.parentNode.insertBefore(ext, backBtn);
      else settingsPane.appendChild(ext);
      bindSettingsForm(ext);
    }
  }

  function installInGameSettingsButton() {
    const host = document.getElementById('v12-session-tools') || document.querySelector('#map-area .side');
    if (host && !document.getElementById('v22-ingame-settings-btn')) {
      const btn = document.createElement('button');
      btn.id = 'v22-ingame-settings-btn';
      btn.type = 'button';
      btn.textContent = (UI_I18N[settings.lang] || UI_I18N.vi).inGameSettings;
      btn.onclick = openSettingsModal;
      const status = host.querySelector('.v12-session-status');
      if (status) host.insertBefore(btn, status);
      else host.appendChild(btn);
    }
  }

  /* --------------------------------------------------------------------------
   * 9. Global Error Boundary + Friendly Recovery Screen (3.7)
   * ------------------------------------------------------------------------*/
  const errorLogBuffer = [];
  let boundaryVisible = false;

  function recordDiagnostic(kind, message, stack) {
    errorLogBuffer.push({
      ts: new Date().toISOString(),
      kind,
      message: String(message || ''),
      stack: String(stack || '').slice(0, 600),
      floor: typeof S !== 'undefined' ? S?.floor : null,
      inBattle: typeof C !== 'undefined' ? !!C : false
    });
    if (errorLogBuffer.length > 40) errorLogBuffer.shift();
    if (global.HHL_TELEMETRY) global.HHL_TELEMETRY.track('error', { kind, message: String(message || '').slice(0, 120) });
  }

  function showErrorBoundary(errMessage, stack) {
    if (boundaryVisible) return;
    boundaryVisible = true;
    const wrap = document.createElement('div');
    wrap.id = 'v22-error-boundary';
    wrap.className = 'v22-modal-backdrop';
    wrap.setAttribute('role', 'alertdialog');
    wrap.setAttribute('aria-modal', 'true');
    const reportText = JSON.stringify({
      version: CFG.VERSION || '22.0.0',
      saveVersion: CFG.SAVE_VERSION || 22,
      userAgent: navigator.userAgent,
      error: String(errMessage || ''),
      stack: String(stack || ''),
      recentLog: errorLogBuffer.slice(-10)
    }, null, 2);

    wrap.innerHTML =
      '<div class="v22-modal-card v22-modal-danger">' +
        '<h3>⚠ ĐÃ BẮT ĐƯỢC SỰ CỐ NGOẠI LỆ</h3>' +
        '<p class="v22-modal-lead">Hồng Hoang Lộ gặp lỗi thực thi đột xuất nhưng hệ thống bảo vệ đã giữ lại tiến trình của bạn để tránh màn hình trắng.</p>' +
        '<pre class="v22-log-pre">' + String(errMessage || 'Unknown error').replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c])) + '</pre>' +
        '<div class="v22-modal-actions">' +
          '<button type="button" id="v22-err-copy">📋 Gửi báo lỗi (Sao chép log)</button>' +
          '<button type="button" id="v22-err-export">⬇ Xuất bản lưu khẩn cấp</button>' +
          '<button type="button" id="v22-err-recover" class="primary">🔄 Khôi phục giao diện</button>' +
          '<button type="button" id="v22-err-home">🏠 Về màn hình chính</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    wrap.querySelector('#v22-err-copy').onclick = () => {
      try { navigator.clipboard?.writeText(reportText); } catch (_) {}
      wrap.querySelector('#v22-err-copy').textContent = '✓ Đã sao chép log lỗi';
    };
    wrap.querySelector('#v22-err-export').onclick = () => exportSaveJSON(true);
    wrap.querySelector('#v22-err-recover').onclick = () => {
      boundaryVisible = false;
      wrap.remove();
      try {
        if (typeof S !== 'undefined' && S) S.open = false;
        if (typeof closePanel === 'function') closePanel();
        if (typeof paint === 'function') paint();
      } catch (_) {}
    };
    wrap.querySelector('#v22-err-home').onclick = () => {
      boundaryVisible = false;
      wrap.remove();
      try { if (typeof v9Home === 'function') v9Home(); else location.reload(); } catch (_) { location.reload(); }
    };
  }

  window.addEventListener('error', (event) => {
    const msgText = event?.message || event?.error?.message || 'Lỗi kịch bản không xác định';
    const stack = event?.error?.stack || (event?.filename ? (event.filename + ':' + event.lineno) : '');
    // Ignore benign cross-origin audio/TTS script errors that do not break gameplay
    if (/Script error\.?$/i.test(msgText) && !stack) return;
    recordDiagnostic('error', msgText, stack);
    showErrorBoundary(msgText, stack);
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event?.reason;
    const msgText = reason?.message || String(reason || 'Promise rejection');
    // Ignore benign media autoplay / speech interruptions
    if (/AbortError|NotAllowedError|interrupted|canceled|tts/i.test(msgText)) return;
    recordDiagnostic('unhandledrejection', msgText, reason?.stack || '');
    showErrorBoundary(msgText, reason?.stack || '');
  });

  /* --------------------------------------------------------------------------
   * 10. Styles + Boot Wiring
   * ------------------------------------------------------------------------*/
  function injectStyles() {
    if (document.getElementById('hhl-ux-v22-style')) return;
    const st = document.createElement('style');
    st.id = 'hhl-ux-v22-style';
    st.textContent = `
      :root{--hhl-font-scale:1}
      body[data-hhl-font-scale]:not([data-hhl-font-scale="1"]){font-size:calc(16px * var(--hhl-font-scale))}
      body.hhl-reduced-motion *,body.hhl-reduced-motion *::before,body.hhl-reduced-motion *::after{
        animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important
      }
      .v22-audio-gate{position:fixed;inset:0;z-index:12000;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 35%,rgba(22,42,36,.92),rgba(6,10,12,.97));backdrop-filter:blur(8px);transition:opacity .22s ease}
      .v22-audio-gate.closing{opacity:0;pointer-events:none}
      .v22-gate-card{max-width:460px;width:100%;text-align:center;padding:28px 24px;border-radius:16px;border:1px solid rgba(216,178,104,.55);background:linear-gradient(160deg,rgba(24,20,16,.96),rgba(12,18,17,.98));box-shadow:0 24px 64px rgba(0,0,0,.78),inset 0 0 0 1px rgba(255,232,175,.12);color:#f3e7cf}
      .v22-gate-sigil{width:60px;height:60px;margin:0 auto 12px;border-radius:50%;display:grid;place-items:center;font-family:serif;font-size:32px;color:#f7dfa0;border:2px solid #d4af63;background:radial-gradient(circle,rgba(212,175,99,.25),rgba(12,16,15,.9));box-shadow:0 0 28px rgba(212,175,99,.32)}
      .v22-gate-kicker{font-size:11px;letter-spacing:.22em;color:#cbb07a;margin-bottom:6px}
      .v22-gate-card h2{margin:0 0 10px;font-family:serif;font-size:22px;color:#fae7bc}
      .v22-gate-card p{margin:0 0 20px;font-size:13px;line-height:1.55;color:#d6ccb7}
      .v22-gate-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
      .v22-gate-actions button,.v22-modal-actions button,.v22-settings-tools button,.v22-daocan-card button,.v22-seed-row button{
        padding:9px 14px;border-radius:9px;border:1px solid rgba(206,168,98,.48);background:linear-gradient(180deg,#25211b,#151412);color:#f2e5cb;cursor:pointer;font-weight:600;font-size:13px
      }
      .v22-gate-actions button.primary,.v22-modal-actions button.primary{
        background:linear-gradient(180deg,#d8af5b,#9d742b);border-color:#f6df9d;color:#181209
      }
      .v22-modal-backdrop,.v22-onboard-overlay{position:fixed;inset:0;z-index:11500;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,8,10,.82);backdrop-filter:blur(5px)}
      .v22-modal-card,.v22-onboard-card{max-width:640px;width:100%;max-height:88vh;overflow:auto;padding:22px;border-radius:14px;border:1px solid rgba(212,175,99,.52);background:linear-gradient(165deg,#1d1914,#111517);color:#f0e4cd;box-shadow:0 22px 54px rgba(0,0,0,.78)}
      .v22-modal-danger{border-color:#d65c4b}
      .v22-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}
      .v22-modal-card h3,.v22-onboard-card h3{margin:0 0 8px;font-family:serif;color:#f6dfa6;font-size:18px}
      .v22-modal-lead{margin:0 0 14px;font-size:13px;line-height:1.5;color:#cfc5b1}
      .v22-modal-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:16px}
      .v22-error-list{margin:0 0 12px;padding-left:18px;color:#ffc4b8;font-size:13px;line-height:1.55}
      .v22-log-pre{margin:0 0 12px;padding:10px;border-radius:8px;background:#0a0d0f;border:1px solid rgba(255,255,255,.12);color:#d7e3dc;font-size:11.5px;white-space:pre-wrap;word-break:break-word;max-height:220px;overflow:auto}
      .v22-dc-pill{padding:5px 11px;border-radius:999px;background:rgba(216,175,91,.16);border:1px solid rgba(216,175,91,.5);color:#f6de9c;font-weight:700;font-size:13px}
      .v22-daocan-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}
      .v22-daocan-card{padding:12px;border-radius:10px;border:1px solid rgba(206,168,98,.32);background:rgba(255,255,255,.03);display:flex;flex-direction:column;gap:6px}
      .v22-daocan-card.maxed{border-color:rgba(120,214,162,.5);background:rgba(36,80,58,.16)}
      .v22-dc-top{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:#f5e1b0}
      .v22-daocan-card p{margin:0;font-size:12px;line-height:1.45;color:#cbc2b0;flex:1}
      .v22-daocan-card button:disabled{opacity:.48;cursor:not-allowed}
      .v22-seed-box{margin:10px 0 8px;padding:10px 12px;border-radius:10px;border:1px solid rgba(206,168,98,.34);background:rgba(16,20,19,.72);text-align:left}
      .v22-seed-box label{display:block;font-size:12px;color:#d9c496;margin-bottom:6px}
      .v22-seed-row{display:flex;gap:8px}
      .v22-seed-row input{flex:1;min-width:0;padding:8px 10px;border-radius:8px;border:1px solid rgba(206,168,98,.4);background:#0f1314;color:#f5ebd4;font-family:monospace;font-size:13px;letter-spacing:.06em}
      #v22-seed-pill{display:inline-flex;align-items:center;gap:6px;margin:0 auto 0 0;flex:0 0 auto;width:auto;padding:5px 11px;border-radius:999px;border:1px solid rgba(201,164,92,.42);background:rgba(20,22,20,.92);color:#e8d096;font-size:11px;font-family:monospace;letter-spacing:.05em;cursor:pointer;white-space:nowrap}
      #v22-seed-pill:hover{border-color:#f0d28c;color:#fff2cc}
      .v22-settings-grid{display:grid;gap:10px;margin:10px 0}
      .v22-set-row{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;padding:7px 10px;border-radius:8px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07)}
      .v22-set-row input[type="range"]{width:140px;accent-color:#d8af5b}
      .v22-set-row select{padding:5px 8px;border-radius:6px;background:#121618;color:#f0e4cd;border:1px solid rgba(206,168,98,.4)}
      .v22-set-check{display:flex;align-items:center;gap:8px;font-size:13px;padding:5px 4px;cursor:pointer;color:#dfd4be}
      .v22-settings-tools{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
      .v22-settings-status{margin:8px 0 0;font-size:12px;color:#9fe2b8;min-height:16px}
      .v22-ob-kicker{font-size:10.5px;letter-spacing:.18em;color:#cbb07a;margin-bottom:6px}
      .v22-onboard-card p{font-size:13.5px;line-height:1.6;color:#e5dac5;margin:8px 0 14px}
      .v22-ob-dots{display:flex;gap:6px;justify-content:center;margin-bottom:6px}
      .v22-ob-dot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.22)}
      .v22-ob-dot.active{background:#f0cc75;width:20px;border-radius:999px}
      .v22-spotlight-target{position:relative;z-index:11501!important;box-shadow:0 0 0 3px #f0cc75,0 0 28px rgba(240,204,117,.55)!important;border-radius:10px}
      .v22-run-summary{margin:0 0 14px;padding:14px;border-radius:12px;border:1px solid rgba(216,175,91,.48);background:linear-gradient(155deg,rgba(31,26,18,.95),rgba(15,21,20,.96));color:#f2e6cf}
      .v22-run-summary h4{margin:0 0 10px;font-family:serif;color:#f7dfa0;font-size:15px;letter-spacing:.08em}
      .v22-rs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-bottom:10px}
      .v22-rs-grid>div{padding:7px 9px;border-radius:8px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}
      .v22-rs-grid span{display:block;font-size:10.5px;color:#b8ad99}
      .v22-rs-grid b{font-size:12.5px;color:#f5ebd4}
      .v22-rs-grid b.v22-gold{color:#f8d97c}
      .v22-rs-cause{margin:6px 0;font-size:12.5px;color:#ffbdb0}
      .v22-rs-advice{margin:6px 0 8px;font-size:12.5px;color:#c9ebd8;line-height:1.45}
      .v22-rs-party{font-size:12px;color:#dfd4be}
      .v22-rs-party ul{margin:4px 0 0;padding-left:18px;line-height:1.5}
      body.v22-progressive .v22-disclosed-soft{opacity:.58}
      body.v22-progressive .v22-solo-hidden{opacity:.42}
      #v22-ctx-tip{position:fixed;right:16px;bottom:16px;z-index:11200;max-width:340px;padding:12px 14px;border-radius:12px;border:1px solid rgba(224,185,108,.62);background:linear-gradient(160deg,rgba(26,22,16,.96),rgba(13,19,18,.97));color:#f3e7cf;box-shadow:0 14px 36px rgba(0,0,0,.72);font-size:12.5px;line-height:1.48}
      #v22-ctx-tip .v22-ct-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}
      #v22-ctx-tip b{color:#f7dfa0;font-size:12.5px}
      #v22-ctx-tip p{margin:0 0 8px;color:#dfd4be}
      #v22-ctx-tip button{padding:4px 10px;border-radius:7px;border:1px solid rgba(216,175,91,.5);background:rgba(216,175,91,.16);color:#f7dfa0;font-size:11.5px;font-weight:700;cursor:pointer}
    `;
    document.head.appendChild(st);
  }

  /* --------------------------------------------------------------------------
   * 10b. Contextual Tips Engine (Item 8 — Non-Blocking Situational Hints)
   * ------------------------------------------------------------------------*/
  const CTX_TIPS_KEY = 'hhl_ctx_tips_v22';
  const CTX_TIPS = {
    low_hp: {
      title: '💡 Gợi ý · Sinh lực xuống thấp',
      body: 'Sinh lực đang dưới 40%! Bạn có thể mở <b>Túi đồ</b> dùng <b>Đan Hồi Nguyên</b> hoặc bấm <b>4. Hộ Thể / Hộ Kiếm</b> để giảm sát thương đòn kế tiếp.'
    },
    enemy_charge: {
      title: '⚠ Gợi ý · Yêu thú đang tụ lực',
      body: 'Kẻ địch sắp tung đòn mạnh! Hãy ưu tiên đánh bằng <b>Phá Kiếm / Kỹ Năng khắc hệ</b> để phá Thanh Thế hoặc dựng <b>Hộ Thể</b> trước lượt ra chiêu.'
    },
    ult_ready: {
      title: '✦ Gợi ý · Tuyệt Kỹ đã sẵn sàng',
      body: 'Linh Lực đã đạt <b>100</b>! Nhấn phím <b>3</b> (hoặc nút <b>Tuyệt Kỹ</b>) để giải phóng tuyệt chiêu Đạo Pháp lật ngược thế trận.'
    },
    evo_unlock: {
      title: '🧘 Gợi ý · Khai mở tầng Đạo Pháp mới',
      body: 'Nhân vật vừa mở khóa tầng tiến hóa mới trong <b>6 Đại Cảnh Giới</b>! Mở <b>🧘 Tu vi → Hồ sơ Đạo Pháp</b> để xem cơ chế mới và chọn <b>Đạo Ấn</b>.'
    },
    party_two: {
      title: '⚔ Gợi ý · Đã mở khóa Hợp Kích',
      body: 'Đội hình đã có từ 2 tu sĩ! Bạn có thể dùng lệnh <b>5. Hợp Kích</b> và tận dụng tương tác chéo giữa các đồng đội trong chiến đấu.'
    }
  };

  let seenCtxTips = {};
  try { seenCtxTips = JSON.parse(localStorage.getItem(CTX_TIPS_KEY) || '{}') || {}; } catch (_) { seenCtxTips = {}; }
  let ctxTipHideTimer = 0;

  function showContextualTip(id) {
    const tip = CTX_TIPS[id];
    if (!tip || seenCtxTips[id]) return false;
    if (document.getElementById('v22-ctx-tip') || document.getElementById('v22-onboard-overlay') || document.getElementById('hhl-talk-overlay')) return false;
    seenCtxTips[id] = true;
    try { localStorage.setItem(CTX_TIPS_KEY, JSON.stringify(seenCtxTips)); } catch (_) {}

    const box = document.createElement('aside');
    box.id = 'v22-ctx-tip';
    box.setAttribute('role', 'status');
    box.innerHTML =
      '<div class="v22-ct-head"><b>' + tip.title + '</b><button type="button" id="v22-ct-ok">Đã hiểu ✓</button></div>' +
      '<p>' + tip.body + '</p>';
    document.body.appendChild(box);
    const dismiss = () => {
      if (ctxTipHideTimer) { clearTimeout(ctxTipHideTimer); ctxTipHideTimer = 0; }
      box.remove();
    };
    box.querySelector('#v22-ct-ok').onclick = dismiss;
    ctxTipHideTimer = setTimeout(dismiss, 11000);
    return true;
  }

  function checkContextualTips() {
    if (typeof S === 'undefined' || !S || !document.body.classList.contains('game-started')) return;
    if (document.getElementById('v22-ctx-tip') || document.getElementById('v22-onboard-overlay') || document.getElementById('hhl-talk-overlay')) return;
    const party = Array.isArray(S.party) ? S.party : [];
    if (typeof C !== 'undefined' && C && !C.over) {
      const lowHero = party.find(h => h && h.cur > 0 && h.max > 0 && (h.cur / h.max) < 0.4);
      if (lowHero && showContextualTip('low_hp')) return;
      const chargingFoe = (C.foes || []).find(f => f && f.cur > 0 && (f.intent === 'charge' || f.intent === 'aoe'));
      if (chargingFoe && showContextualTip('enemy_charge')) return;
      const ultHero = party.find(h => h && h.cur > 0 && (h.en || 0) >= 100);
      if (ultHero && showContextualTip('ult_ready')) return;
    } else {
      if (party.length >= 2 && showContextualTip('party_two')) return;
      const evolvedHero = party.find(h => h && (h.cult?.lv || 1) >= 10);
      if (evolvedHero && showContextualTip('evo_unlock')) return;
    }
  }

  function bootUX() {
    injectStyles();
    enhanceStartMenus();
    applySettings();
    mountAudioUnlockGate();

    // Hook into Run Start to apply Đạo Căn bonuses & Progressive Disclosure
    HOOKS.register('onRunStart', 'v22-ux-daocan-and-ui', (ctx) => {
      applyDaoCanToRun(ctx.state);
      installInGameSettingsButton();
      applyProgressiveDisclosure();
    }, 30);

    HOOKS.register('afterLoad', 'v22-ux-after-load', () => {
      installInGameSettingsButton();
      applyProgressiveDisclosure();
    }, 30);

    // Trigger Interactive Onboarding cleanly once the player finishes Floor-1 prologue and enters the map
    if (typeof window.closePanel === 'function' && !window.closePanel.__v22OnboardHooked) {
      const baseClose = window.closePanel;
      const wrappedClose = function () {
        const out = baseClose.apply(this, arguments);
        if (typeof S !== 'undefined' && S && S.floor === 1 && !C && document.body.classList.contains('game-started')) {
          installInGameSettingsButton();
          applyProgressiveDisclosure();
          try {
            if (localStorage.getItem(ONBOARD_KEY) !== '1' && !document.getElementById('hhl-talk-overlay') && document.getElementById('panel')?.hidden !== false) {
              setTimeout(() => {
                if (typeof S !== 'undefined' && S && !C && !document.getElementById('hhl-talk-overlay') && document.getElementById('panel')?.hidden !== false) {
                  openOnboarding(false);
                }
              }, 320);
            }
          } catch (_) {}
        }
        return out;
      };
      wrappedClose.__v22OnboardHooked = true;
      window.closePanel = wrappedClose;
    }

    // Wrap v9FinishRun / v12FinishRun so Run Summary + Đạo Căn awards render on EVERY win or defeat!
    if (typeof window.v9FinishRun === 'function' && !window.v9FinishRun.__v22SummaryWrapped) {
      const baseFinish = window.v9FinishRun;
      const wrappedFinish = function (ending) {
        const out = baseFinish.apply(this, arguments);
        try { renderRunSummaryIntoPanel(ending); } catch (err) { console.warn('[HHL RunSummary]', err); }
        return out;
      };
      wrappedFinish.__v22SummaryWrapped = true;
      window.v9FinishRun = wrappedFinish;
      if (typeof window.v12FinishRun === 'function') window.v12FinishRun = wrappedFinish;
    }

    // Wrap paint lightly to keep Progressive Disclosure, contextual tips & top-bar settings button synced
    if (typeof window.paint === 'function' && !window.paint.__v22UXWrapped) {
      const basePaint = window.paint;
      const wrappedPaint = function () {
        const out = basePaint.apply(this, arguments);
        if (document.body.classList.contains('game-started')) {
          installInGameSettingsButton();
          applyProgressiveDisclosure();
          checkContextualTips();
        }
        return out;
      };
      wrappedPaint.__v22UXWrapped = true;
      window.paint = wrappedPaint;
    }

    console.info('[HHL UX V22] Audio Gate, Onboarding, Contextual Tips, Progressive UI, Run Summary, Đạo Căn, Settings (BGM/SFX/Voice), JSON Backup & Error Boundary ready.');
  }

  global.HHL_UX_V22 = {
    getSettings: () => ({ ...settings }),
    updateSettings(partial) { settings = Object.assign(settings, partial || {}); saveSettings(); },
    getDaoCan: () => JSON.parse(JSON.stringify(daoCan)),
    openDaoCanModal,
    openSettingsModal,
    openOnboarding,
    openTelemetryModal,
    showContextualTip,
    resetContextualTips: () => { seenCtxTips = {}; try { localStorage.removeItem(CTX_TIPS_KEY); } catch (_) {} },
    exportSaveJSON,
    importSaveJSONText,
    triggerImportSaveFile,
    encodeSaveCode,
    decodeSaveCode,
    openSaveCodeModal,
    getDiagnostics: () => errorLogBuffer.slice()
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootUX, { once: true });
  else bootUX();
})(typeof window !== 'undefined' ? window : globalThis);
;

/* === MERGED MODULE: hhl-memories-v23.js === */
/* ============================================================================
 * Hồng Hoang Lộ — Hồi Ức Phân Cảnh, Nhánh Kết Cục & Thành Tựu Ẩn (V23)
 *   - Persists unlocked Visual Novel scenes & lets players replay any scene live
 *   - Tracks Thiên Danh fragment branch decisions & 5 World Endings across runs
 *   - 8 Hidden Achievements with Xianxia toast notifications & bonus Đạo Căn
 * ============================================================================ */
(function (global) {
  'use strict';

  if (global.__HHL_MEMORIES_V23) return;
  global.__HHL_MEMORIES_V23 = true;

  const STORAGE_KEY = 'hhl_memories_v23';
  const DAOCAN_KEY = 'hhl_meta_daocan_v22';
  const HOOKS = global.HHL_HOOKS || { register: () => () => {}, run: (_, c) => c || {} };

  const HIDDEN_ACHIEVEMENTS = Object.freeze([
    { id: 'solo_boss',          icon: '🗡', name: 'Độc Hành Trảm Ma',     reward: 15, hint: 'Một mình đối mặt và hạ gục Thủ Lĩnh tầng.', desc: 'Chiến thắng một Thủ Lĩnh khi đội hình chỉ có 1 tu sĩ.' },
    { id: 'no_scratch',         icon: '🛡', name: 'Bất Nhiễm Trần Ai',    reward: 10, hint: 'Thắng trận mà không để bị thương nặng.',     desc: 'Kết thúc trận chiến với toàn đội còn ≥95% sinh lực.' },
    { id: 'five_elements',      icon: '✦',  name: 'Ngũ Hành Tề Tựu',      reward: 25, hint: 'Đưa đủ cả năm tu sĩ vào cùng một đội hình.', desc: 'Chiêu mộ đủ cả 5 đồng hành trong một hành trình.' },
    { id: 'dang_thien',         icon: '👑', name: 'Đăng Thiên Chứng Đạo', reward: 30, hint: 'Đột phá tới Đại Cảnh Giới thứ sáu.',         desc: 'Đưa ít nhất một nhân vật đạt cảnh giới Đăng Thiên (tầng 46+).' },
    { id: 'clutch_win',         icon: '🔥', name: 'Tuyệt Cảnh Phùng Sinh',reward: 15, hint: 'Lật ngược thế cờ ở lằn ranh sinh tử.',       desc: 'Chiến thắng trận đấu khi nhân vật chính còn dưới 15% sinh lực.' },
    { id: 'fragment_collector', icon: '◈',  name: 'Thiên Danh Quy Tụ',    reward: 20, hint: 'Nắm giữ phần lớn Mảnh Thiên Danh.',          desc: 'Thu thập từ 5 Mảnh Thiên Danh trở lên trong một hành trình.' },
    { id: 'blitz_boss',         icon: '⚡', name: 'Nhất Niệm Trảm Tướng', reward: 15, hint: 'Dứt điểm Thủ Lĩnh cực nhanh.',               desc: 'Hạ gục Thủ Lĩnh trong vòng 4 lượt hoặc ít hơn.' },
    { id: 'lore_master',        icon: '📜', name: 'Thủ Sử Vô Danh',       reward: 20, hint: 'Lắng nghe nhiều phân cảnh cốt truyện.',      desc: 'Mở khóa tối thiểu 10 phân cảnh Hồi Ức cốt truyện.' }
  ]);

  function emptyStore() {
    return {
      version: 23,
      scenes: {},        // key -> { id, title, chapter, zone, unlockedAt, lines: [{speaker,role,text}] }
      endings: {},       // endingId -> { title, unlockedAt, hero, seed }
      branches: { absorbed: 0, restored: 0, sealed: 0 },
      achievements: {}   // id -> { unlockedAt }
    };
  }

  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        const base = emptyStore();
        base.scenes = raw.scenes && typeof raw.scenes === 'object' ? raw.scenes : {};
        base.endings = raw.endings && typeof raw.endings === 'object' ? raw.endings : {};
        base.branches = Object.assign(base.branches, raw.branches || {});
        base.achievements = raw.achievements && typeof raw.achievements === 'object' ? raw.achievements : {};
        return base;
      }
    } catch (_) {}
    return emptyStore();
  }

  let store = loadStore();

  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_) {}
  }

  function grantDaoCanBonus(points) {
    if (!points || points <= 0) return;
    try {
      const raw = JSON.parse(localStorage.getItem(DAOCAN_KEY) || 'null') || {
        version: 22, points: 0, totalEarned: 0, runsCompleted: 0,
        levels: { hp: 0, atk: 0, gold: 0, cultXp: 0, tonic: 0, daoBoost: 0 }
      };
      raw.points = (Number(raw.points) || 0) + points;
      raw.totalEarned = (Number(raw.totalEarned) || 0) + points;
      localStorage.setItem(DAOCAN_KEY, JSON.stringify(raw));
    } catch (_) {}
  }

  function showAchievementToast(ach) {
    if (window.HHLv20 && typeof window.HHLv20.showToast === 'function') {
      window.HHLv20.showToast('✦ THÀNH TỰU ẨN MỞ KHÓA', ach.icon + ' ' + ach.name, ach.desc + ' (+' + ach.reward + ' Đạo Căn)');
      return;
    }
    const toast = document.createElement('div');
    toast.className = 'v23-ach-toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML =
      '<div class="v23-at-kicker">✦ THÀNH TỰU ẨN MỞ KHÓA</div>' +
      '<b>' + ach.icon + ' ' + ach.name + ' (+' + ach.reward + ' Đạo Căn)</b>' +
      '<p>' + ach.desc + '</p>';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5500);
  }

  function unlockAchievement(id) {
    if (store.achievements[id]) return false;
    const ach = HIDDEN_ACHIEVEMENTS.find(a => a.id === id);
    if (!ach) return false;
    store.achievements[id] = { unlockedAt: new Date().toISOString() };
    saveStore();
    grantDaoCanBonus(ach.reward);
    showAchievementToast(ach);
    try { if (typeof sfx === 'function') sfx('skill'); } catch (_) {}
    return true;
  }

  function recordScene(title, lines) {
    const cleanTitle = String(title || '').trim();
    if (!cleanTitle || !Array.isArray(lines) || !lines.length) return false;
    // Skip transient test/empty titles
    if (/^Kiểm tra giọng/i.test(cleanTitle)) return false;
    const id = cleanTitle.toLowerCase().replace(/[^a-z0-9\u00c0-\u024f\u1e00-\u1eff]+/gi, '-').slice(0, 64);
    const chapter = (typeof S !== 'undefined' && S?.v9?.chapter != null) ? S.v9.chapter : 0;
    const zone = (typeof S !== 'undefined' && S?.zone) ? S.zone : 'Thanh Khâu Cổ Lâm';
    const compactLines = lines.slice(0, 28).map(l => ({
      speaker: String(l?.speaker || 'Hàn Phong'),
      role: String(l?.role || 'Đối thoại'),
      text: String(l?.text || '')
    })).filter(l => l.text);
    if (!compactLines.length) return false;
    store.scenes[id] = {
      id,
      title: cleanTitle,
      chapter,
      zone,
      unlockedAt: store.scenes[id]?.unlockedAt || new Date().toISOString(),
      lines: compactLines
    };
    // Cap stored scene count reasonably for mobile localStorage safety
    const keys = Object.keys(store.scenes);
    if (keys.length > 65) {
      keys.sort((a, b) => String(store.scenes[a].unlockedAt).localeCompare(String(store.scenes[b].unlockedAt)));
      delete store.scenes[keys[0]];
    }
    saveStore();
    if (Object.keys(store.scenes).length >= 10) unlockAchievement('lore_master');
    return true;
  }

  function recordEnding(ending, state) {
    if (!ending) return;
    const id = ending.id || String(ending.title || 'ending').toLowerCase().replace(/\s+/g, '-');
    store.endings[id] = {
      id,
      title: ending.title || ending.name || id,
      hero: state?.v12?.protagonist || state?.party?.[0]?.n || 'Hàn Phong',
      seed: state?.runSeed || '—',
      unlockedAt: new Date().toISOString()
    };
    if (state?.v12) {
      store.branches.absorbed = Math.max(store.branches.absorbed, (state.v12.absorbed || []).length);
      store.branches.restored = Math.max(store.branches.restored, (state.v12.restored || []).length);
      store.branches.sealed = Math.max(store.branches.sealed, (state.v12.sealed || []).length);
    }
    saveStore();
  }

  function evaluateAchievementsAfterBattle(won, state, combat) {
    if (!won || !state) return;
    const party = Array.isArray(state.party) ? state.party : [];
    const hadBoss = !!(combat && Array.isArray(combat.foes) && combat.foes.some(f => f && f.boss));
    if (hadBoss && party.length === 1) unlockAchievement('solo_boss');
    if (hadBoss && combat && (combat.round || 99) <= 4) unlockAchievement('blitz_boss');
    if (party.length > 0 && party.every(h => h && h.max > 0 && (h.cur / h.max) >= 0.95)) {
      unlockAchievement('no_scratch');
    }
    const lead = party[0];
    if (lead && lead.cur > 0 && lead.max > 0 && (lead.cur / lead.max) < 0.15) {
      unlockAchievement('clutch_win');
    }
    evaluateProgressionAchievements(state);
  }

  function evaluateProgressionAchievements(state) {
    if (!state) return;
    const party = Array.isArray(state.party) ? state.party : [];
    if (party.length >= 5) unlockAchievement('five_elements');
    if (party.some(h => (h?.cult?.lv || 1) >= 46)) unlockAchievement('dang_thien');
    if ((state.v12?.fragments || []).length >= 5) unlockAchievement('fragment_collector');
    if (state.v12) {
      const a = (state.v12.absorbed || []).length;
      const r = (state.v12.restored || []).length;
      const se = (state.v12.sealed || []).length;
      if (a > store.branches.absorbed || r > store.branches.restored || se > store.branches.sealed) {
        store.branches.absorbed = Math.max(store.branches.absorbed, a);
        store.branches.restored = Math.max(store.branches.restored, r);
        store.branches.sealed = Math.max(store.branches.sealed, se);
        saveStore();
      }
    }
  }

  function replayScene(sceneId) {
    const sc = store.scenes[sceneId];
    if (!sc) return false;
    document.getElementById('v23-memories-modal')?.remove();
    if (global.HHLTalk && typeof global.HHLTalk.show === 'function') {
      global.HHLTalk.show('🏮 HỒI ỨC · ' + sc.title, sc.lines.map(l => ({ ...l })), [{
        l: '✦ Quay lại Thư viện Hồi Ức',
        f: () => openMemoriesModal('scenes')
      }]);
      return true;
    }
    return false;
  }

  function openMemoriesModal(initialTab) {
    document.getElementById('v23-memories-modal')?.remove();
    let tab = initialTab || 'scenes';
    const wrap = document.createElement('div');
    wrap.id = 'v23-memories-modal';
    wrap.className = 'v22-modal-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');

    const escapeHtml = s => String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

    const render = () => {
      const sceneList = Object.values(store.scenes).sort((a, b) => (a.chapter - b.chapter) || String(b.unlockedAt).localeCompare(String(a.unlockedAt)));
      const endingsList = (global.HHL_STORY_REGISTRY?.WORLD_ENDINGS) || [];
      const unlockedAch = Object.keys(store.achievements).length;
      const unlockedEnd = Object.keys(store.endings).length;

      let bodyHtml = '';
      if (tab === 'scenes') {
        if (!sceneList.length) {
          bodyHtml = '<p class="v22-modal-lead">Chưa có phân cảnh nào được lưu. Khi bạn trải nghiệm cốt truyện trong hành trình, từng đoạn hội thoại Visual Novel sẽ tự động ghi vào Hồi Ức để xem lại bất cứ lúc nào.</p>';
        } else {
          bodyHtml = '<div class="v23-mem-list">' + sceneList.map(sc =>
            '<div class="v23-mem-card">' +
              '<div class="v23-mem-meta"><span>Hồi ' + (sc.chapter + 1) + ' · ' + escapeHtml(sc.zone) + '</span><span>' + sc.lines.length + ' câu thoại</span></div>' +
              '<b>' + escapeHtml(sc.title) + '</b>' +
              '<p>' + escapeHtml((sc.lines[0]?.speaker || '') + ': “' + String(sc.lines[0]?.text || '').replace(/^[“”"\s]+|[“”"\s]+$/g, '').slice(0, 96) + '...”') + '</p>' +
              '<button type="button" class="primary" data-replay-scene="' + escapeHtml(sc.id) + '">▶ Xem lại (Visual Novel)</button>' +
            '</div>'
          ).join('') + '</div>';
        }
      } else if (tab === 'branches') {
        bodyHtml =
          '<div class="v23-branch-stats">' +
            '<div><span>Mảnh Hấp Thụ cao nhất</span><b>' + store.branches.absorbed + '/7</b></div>' +
            '<div><span>Mảnh Khôi Phục cao nhất</span><b>' + store.branches.restored + '/7</b></div>' +
            '<div><span>Mảnh Phong Ấn cao nhất</span><b>' + store.branches.sealed + '/7</b></div>' +
          '</div>' +
          '<div class="v23-mem-list">' + endingsList.map(ed => {
            const hit = store.endings[ed.id];
            return '<div class="v23-mem-card' + (hit ? ' unlocked' : ' locked') + '">' +
              '<div class="v23-mem-meta"><span>' + (hit ? '✓ ĐÃ KHAI MỞ' : '🔒 CHƯA MỞ KHÓA') + '</span>' + (hit ? ('<span>' + escapeHtml(hit.hero) + ' · Seed ' + escapeHtml(hit.seed) + '</span>') : '') + '</div>' +
              '<b>' + escapeHtml(ed.title) + '</b>' +
              '<p>' + escapeHtml(ed.hint) + '</p>' +
            '</div>';
          }).join('') + '</div>';
      } else {
        bodyHtml = '<div class="v23-mem-list">' + HIDDEN_ACHIEVEMENTS.map(a => {
          const hit = store.achievements[a.id];
          return '<div class="v23-mem-card' + (hit ? ' unlocked' : ' locked') + '">' +
            '<div class="v23-mem-meta"><span>' + (hit ? '✦ ĐÃ ĐẠT' : '🔒 ẨN') + '</span><span>+' + a.reward + ' Đạo Căn</span></div>' +
            '<b>' + a.icon + ' ' + escapeHtml(hit ? a.name : 'Thành tựu ẩn') + '</b>' +
            '<p>' + escapeHtml(hit ? a.desc : ('Gợi ý: ' + a.hint)) + '</p>' +
          '</div>';
        }).join('') + '</div>';
      }

      wrap.innerHTML =
        '<div class="v22-modal-card v23-mem-shell">' +
          '<div class="v22-modal-head">' +
            '<h3>🏮 HỒI ỨC CỐT TRUYỆN & THÀNH TỰU ẨN</h3>' +
            '<span class="v22-dc-pill">' + sceneList.length + ' Cảnh · ' + unlockedAch + '/' + HIDDEN_ACHIEVEMENTS.length + ' Thành tựu</span>' +
          '</div>' +
          '<div class="v23-mem-tabs">' +
            '<button type="button" data-mem-tab="scenes" class="' + (tab === 'scenes' ? 'primary' : '') + '">📜 Hồi Ức Cảnh (' + sceneList.length + ')</button>' +
            '<button type="button" data-mem-tab="branches" class="' + (tab === 'branches' ? 'primary' : '') + '">🌿 Nhánh & Kết Cục (' + unlockedEnd + '/' + endingsList.length + ')</button>' +
            '<button type="button" data-mem-tab="ach" class="' + (tab === 'ach' ? 'primary' : '') + '">🏆 Thành Tựu Ẩn (' + unlockedAch + '/' + HIDDEN_ACHIEVEMENTS.length + ')</button>' +
          '</div>' +
          '<div class="v23-mem-body">' + bodyHtml + '</div>' +
          '<div class="v22-modal-actions">' +
            '<button type="button" id="v23-mem-close" class="primary">Đóng</button>' +
          '</div>' +
        '</div>';

      wrap.querySelectorAll('[data-mem-tab]').forEach(btn => {
        btn.onclick = () => { tab = btn.dataset.memTab; render(); };
      });
      wrap.querySelectorAll('[data-replay-scene]').forEach(btn => {
        btn.onclick = () => replayScene(btn.dataset.replayScene);
      });
      wrap.querySelector('#v23-mem-close').onclick = () => wrap.remove();
    };

    render();
    document.body.appendChild(wrap);
  }

  function injectStyles() {
    if (document.getElementById('hhl-memories-v23-style')) return;
    const st = document.createElement('style');
    st.id = 'hhl-memories-v23-style';
    st.textContent = `
      .v23-mem-shell{max-width:720px}
      .v23-mem-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}
      .v23-mem-tabs button{padding:7px 12px;border-radius:8px;border:1px solid rgba(206,168,98,.42);background:#181613;color:#e6dac2;cursor:pointer;font-size:12.5px;font-weight:600}
      .v23-mem-tabs button.primary{background:linear-gradient(180deg,#d8af5b,#9d742b);border-color:#f6df9d;color:#181209}
      .v23-mem-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}
      .v23-mem-card{padding:11px 12px;border-radius:10px;border:1px solid rgba(206,168,98,.34);background:rgba(255,255,255,.03);display:flex;flex-direction:column;gap:6px}
      .v23-mem-card.unlocked{border-color:rgba(120,214,162,.52);background:rgba(28,68,48,.16)}
      .v23-mem-card.locked{opacity:.72}
      .v23-mem-meta{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;color:#bda980;letter-spacing:.04em}
      .v23-mem-card b{font-size:13.5px;color:#f6e2b4}
      .v23-mem-card p{margin:0;font-size:12px;line-height:1.45;color:#d2c8b4;flex:1}
      .v23-mem-card button{align-self:flex-start;padding:6px 10px;border-radius:7px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid #f6df9d;background:linear-gradient(180deg,#d8af5b,#9d742b);color:#181209}
      .v23-branch-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
      .v23-branch-stats>div{padding:8px 10px;border-radius:8px;background:rgba(255,255,255,.04);border:1px solid rgba(206,168,98,.26);text-align:center}
      .v23-branch-stats span{display:block;font-size:11px;color:#bfb39b}
      .v23-branch-stats b{font-size:15px;color:#f7dfa0}
      .v23-ach-toast{position:fixed;top:60px;right:16px;z-index:12500;max-width:320px;padding:12px 14px;border-radius:12px;border:1px solid #f2cc75;background:linear-gradient(155deg,#231c12,#111716);color:#f5ebd4;box-shadow:0 14px 36px rgba(0,0,0,.78);pointer-events:none}
      .v23-at-kicker{font-size:10px;letter-spacing:.18em;color:#f0cc75;margin-bottom:4px}
      .v23-ach-toast b{display:block;font-size:13.5px;color:#fff0c4;margin-bottom:4px}
      .v23-ach-toast p{margin:0;font-size:12px;color:#d8ceb8}
    `;
    document.head.appendChild(st);
  }

  function bootMemories() {
    injectStyles();
    const hooks = global.HHL_HOOKS || HOOKS;

    // 1. Add 🏮 Hồi Ức & Thành Tựu button to Title Screen
    const homeActions = document.querySelector('#start-home .start-menu-actions');
    if (homeActions && !document.getElementById('v23-memories-home-btn')) {
      const btn = document.createElement('button');
      btn.id = 'v23-memories-home-btn';
      btn.type = 'button';
      btn.className = 'start-begin menu-secondary';
      btn.textContent = '🏮 Hồi Ức & Thành Tựu';
      btn.onclick = () => openMemoriesModal('scenes');
      homeActions.appendChild(btn);
    }

    // 2. Archive unlocked Visual Novel story scenes via HHL_HOOKS('onDialogueShow') + HHLTalk.show fallback
    hooks.register('onDialogueShow', 'v23-memories-archive', (ctx) => {
      if (ctx && ctx.title && !String(ctx.title).startsWith('🏮 HỒI ỨC ·')) {
        try { recordScene(ctx.title, ctx.lines); } catch (_) {}
      }
    }, 50);

    if (global.HHLTalk && typeof global.HHLTalk.show === 'function' && !global.HHLTalk.show.__v23MemWrapped) {
      const baseShow = global.HHLTalk.show;
      const wrappedShow = function (title, lines, buttons, onDone) {
        if (title && !String(title).startsWith('🏮 HỒI ỨC ·')) {
          try { recordScene(title, lines); } catch (_) {}
        }
        return baseShow.apply(this, arguments);
      };
      wrappedShow.__v23MemWrapped = true;
      global.HHLTalk.show = wrappedShow;
    }

    // 3. Hook Battle End, Floor Enter & Run Finish for Hidden Achievements & Ending Tracker
    hooks.register('onBattleEnd', 'v23-memories-battle-ach', (ctx) => {
      evaluateAchievementsAfterBattle(ctx.won, ctx.state, ctx.combat || (typeof C !== 'undefined' ? C : null));
    }, 50);

    hooks.register('onFloorEnter', 'v23-memories-floor-ach', (ctx) => {
      evaluateProgressionAchievements(ctx.state);
    }, 50);

    if (typeof window.v9FinishRun === 'function' && !window.v9FinishRun.__v23EndWrapped) {
      const baseFinish = window.v9FinishRun;
      const wrappedFinish = function (ending) {
        if (ending && typeof S !== 'undefined' && S) {
          try { recordEnding(ending, S); evaluateProgressionAchievements(S); } catch (_) {}
        }
        return baseFinish.apply(this, arguments);
      };
      wrappedFinish.__v23EndWrapped = true;
      window.v9FinishRun = wrappedFinish;
      if (typeof window.v12FinishRun === 'function') window.v12FinishRun = wrappedFinish;
    }

    console.info('[HHL Memories V23] Scene Replay Gallery, Ending Branch Tracker & 8 Hidden Achievements ready.');
  }

  global.HHL_MEMORIES = {
    HIDDEN_ACHIEVEMENTS,
    recordScene,
    recordEnding,
    unlockAchievement,
    replayScene,
    openMemoriesModal,
    getSnapshot: () => JSON.parse(JSON.stringify(store))
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootMemories, { once: true });
  else bootMemories();
})(typeof window !== 'undefined' ? window : globalThis);
;

/* === MERGED MODULE: src/core/boot-guards.js === */
/* Hồng Hoang Lộ — Progressive Solo Start Guard & Save Status Sync */
(()=>{
  function install(){
    const start=$('start-begin');
    if(start&&!start.dataset.hhlSoloGuard){
      const fresh=start.cloneNode(true);
      fresh.dataset.hhlSoloGuard='1';
      start.replaceWith(fresh);
      fresh.addEventListener('click',()=>{
        const selected=Array.from(openingRoster||[]);
        if(selected.length!==1){
          $('start-notice').textContent='Hãy chọn đúng một nhân vật chính trước khi khởi hành.';
          return;
        }
        const index=selected[0],lead=HEROES[index]?.n;
        if(!lead)return;
        const previousRun=S;
        const startRun=beginChosenRun;
        if(typeof startRun!=='function')return;
        startRun();
        // Enforce the story.md opening rule only after a new run was actually
        // created (not when the confirmation dialog was cancelled).
        if(!S||S===previousRun||C||!document.body.classList.contains('game-started'))return;
        const current=(S.party||[]).find(hero=>(hero.heroId||hero.n)===lead);
        S.party=[current||makeHero(index)];
        S.reserve=[];
        S.recruited={[lead]:true};
        S.v12??=v12InitialState(lead);
        S.v12.protagonist=lead;
        S.v12.party_mode='story_recruitment';
        S.v12.recruited={[lead]:true};
        S.v12.recruitment=Object.fromEntries(HEROES.map(hero=>[hero.n,hero.n===lead?4:0]));
        START_HERO_INDICES=[index];
        if(typeof rebuildPartyCards==='function')rebuildPartyCards();
        if(typeof paint==='function')paint();
        if(typeof v12Hud==='function')v12Hud();
        if(typeof v9SaveHub==='function')v9SaveHub();
      });
    }
    const saveNew=$('save-new');
    if(saveNew&&!saveNew.dataset.hhlSoloGuard){
      const fresh=saveNew.cloneNode(true);
      fresh.dataset.hhlSoloGuard='1';
      saveNew.replaceWith(fresh);
      fresh.addEventListener('click',()=>{
        const leadName=typeof V12_PROTAGONIST==='string'?V12_PROTAGONIST:'Hàn Phong';
        let index=HEROES.findIndex(hero=>hero.n===leadName);
        if(index<0)index=0;
        openingRoster=new Set([index]);
        START_HERO_INDICES=[index];
        $('start-notice').textContent=(typeof v9GetSave==='function'&&v9GetSave()?'⚠ Khởi hành mới sẽ ghi đè bản lưu cũ. ':'')+'Chọn một nhân vật chính. Bốn người còn lại sẽ gia nhập qua các tuyến cốt truyện riêng.';
        renderOpeningScreen();
        showStartView('start-selection');
      });
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
;
(()=>{const sync=()=>{try{if(typeof v9RefreshStatus==='function')v9RefreshStatus();else if(typeof refreshSaveStatus==='function')refreshSaveStatus();}catch(e){console.warn('Không thể đồng bộ trạng thái bản lưu:',e);}};if(document.readyState==='complete')sync();else window.addEventListener('load',sync,{once:true});})();

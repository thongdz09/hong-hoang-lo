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

/* ============================================================================
 * Hồng Hoang Lộ · V26 — Động Cơ Công Pháp & Đạo Tạng (dao-tang-engine-v24.js)
 *   • Công pháp KHÔNG có sẵn từ đầu: phải đi tìm, mở Rương (C / Bảo Khố),
 *     hạ Quái / Yêu Tướng / Thủ Lĩnh hoặc thỉnh tại Tàng Kinh Bí Các!
 *   • Đúng 4 bậc Hoàng · Huyền · Địa · Thiên: bậc nào cũng có thể thăng cấp
 *     đến Chứng Đạo (6/6), nhưng bậc cao hơn buff nhiều dòng chỉ số & nội tại hơn.
 *   • Công pháp lên cấp 100% qua CHIẾN ĐẤU THỰC CHIẾN:
 *       1. Hạ quái vật để tích Kinh Nghiệm Công Pháp (EXP) đạt Viên Mãn bậc hiện tại.
 *       2. Hoàn thành Điều Kiện Thực Chiến Đặc Hữu của riêng bộ công pháp đó.
 *       (Đã xóa sạch mọi cơ chế bấm nút "tu luyện / bế quan" giả tạo!)
 *   • Đạo Phụ gắn trực tiếp theo Công Pháp đang sở hữu: có bí tịch nào lắp bí tịch
 *     đó vào ô Đạo Phụ để kích hoạt Đạo Cộng Minh, không thể tự sinh công pháp!
 *   • Tương thích ngược Save cũ (V9/V16/V21/V22/V24/V25 → V26) & Chế độ Độc Hành.
 * ============================================================================ */
(function (global) {
  'use strict';

  if (global.__HHL_DAOTANG_ENGINE_V24) return;
  global.__HHL_DAOTANG_ENGINE_V24 = true;

  const DATA = global.HHL_DAOTANG_DATA;
  if (!DATA) {
    console.warn('[HHL DaoTang] Missing HHL_DAOTANG_DATA registry.');
    return;
  }

  const META_KEY = 'hhl_daotang_codex_v24';
  const STAT_KEYS = Object.keys(DATA.STAT_CAPS);

  /* --------------------------------------------------------------------------
   * 1. Meta Archive (Cross-run Discovery Codex — Non-intrusive)
   * ------------------------------------------------------------------------*/
  function loadMetaCodex() {
    try {
      const raw = JSON.parse(localStorage.getItem(META_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        return {
          version: 26,
          discoveredManuals: raw.discoveredManuals || {},
          peakRanks: raw.peakRanks || {},
          unlockedResonances: raw.unlockedResonances || {},
          totalBreakthroughs: Number(raw.totalBreakthroughs) || 0
        };
      }
    } catch (_) {}
    return { version: 26, discoveredManuals: {}, peakRanks: {}, unlockedResonances: {}, totalBreakthroughs: 0 };
  }

  let metaCodex = loadMetaCodex();
  function saveMetaCodex() {
    try { localStorage.setItem(META_KEY, JSON.stringify(metaCodex)); } catch (_) {}
  }

  function recordMetaDiscovery(manualId, rank) {
    metaCodex.discoveredManuals[manualId] = true;
    const prev = metaCodex.peakRanks[manualId] || 0;
    if (rank > prev) metaCodex.peakRanks[manualId] = rank;
    saveMetaCodex();
  }

  function recordMetaResonance(resId, rank) {
    if (!resId) return;
    const prev = metaCodex.unlockedResonances[resId] || 0;
    if (rank > prev) {
      metaCodex.unlockedResonances[resId] = rank;
      saveMetaCodex();
    }
  }

  /* --------------------------------------------------------------------------
   * 2. State Initialization, Shared Party Vault & Legacy Save Compatibility
   * ------------------------------------------------------------------------*/
  function heroKeyOf(h) {
    if (!h) return 'Hàn Phong';
    return String(h.heroId || h.n || 'Hàn Phong');
  }

  function createManualEntry(unlocked, rank) {
    const r = Math.max(1, Math.min(6, Number(rank) || 1));
    const req = DATA.getRankInfo(r);
    return {
      unlocked: !!unlocked,
      shards: 0,
      rank: unlocked ? r : 0,
      exp: unlocked ? (req.exp || 0) : 0,
      metrics: {},
      trialsDone: unlocked && r > 1 ? Array.from({ length: r - 1 }, (_, i) => i + 2) : []
    };
  }

  function ensureDaoTangRoot(st) {
    if (!st) return null;
    if (!st.daoTang || typeof st.daoTang !== 'object') {
      st.daoTang = { version: 26, vault: {}, heroes: {}, history: [], chestsOpened: 0, shopFloor: -1, shopStock: [] };
    }
    st.daoTang.version = 26;
    if (!st.daoTang.vault || typeof st.daoTang.vault !== 'object') st.daoTang.vault = {};
    if (!st.daoTang.heroes || typeof st.daoTang.heroes !== 'object') st.daoTang.heroes = {};
    if (!Array.isArray(st.daoTang.history)) st.daoTang.history = [];
    st.daoTang.chestsOpened = Math.max(0, Math.floor(Number(st.daoTang.chestsOpened) || 0));
    // Cleanly remove obsolete V25 meditation time state if migrating from V25
    if (st.daoTang.time) delete st.daoTang.time;
    return st.daoTang;
  }

  function heroCanUseDao(rootDaoId, daoId) {
    const d = DATA.DAO_BY_ID[daoId];
    if (!d) return false;
    return d.kind === 'free' || daoId === rootDaoId;
  }

  function ensureHeroDaoTang(h, state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st) return null;
    const dt = ensureDaoTangRoot(st);

    const key = heroKeyOf(h);
    const rootDaoId = DATA.ROOT_DAO_BY_HERO[key] || 'thanh_lien_kiem';

    let hd = dt.heroes[key];
    if (!hd || typeof hd !== 'object') {
      // V26: Start with ZERO manuals! Every scroll must be discovered from chests, battles, or Bí Các.
      hd = {
        heroId: key,
        rootDaoId,
        subDaoId: null,
        mainManualId: null,
        subManualIds: [],
        subDaoMainId: null,
        subDaoSubId: null,
        manuals: {}
      };
      dt.heroes[key] = hd;
    }

    hd.rootDaoId = rootDaoId;
    if (!hd.manuals || typeof hd.manuals !== 'object') hd.manuals = {};
    if (!Array.isArray(hd.subManualIds)) hd.subManualIds = [];

    // Mirror shared party vault unlocks into this hero's usable manuals (Root Dao + 10 Free Daos)
    for (const [mid, vEntry] of Object.entries(dt.vault)) {
      const m = DATA.MANUAL_BY_ID[mid];
      if (!m || !vEntry) continue;
      if (!heroCanUseDao(rootDaoId, m.daoId)) continue;
      if (!hd.manuals[mid]) {
        hd.manuals[mid] = createManualEntry(!!vEntry.unlocked, vEntry.unlocked ? 1 : 0);
        hd.manuals[mid].shards = Math.max(0, Math.floor(Number(vEntry.shards) || 0));
      } else {
        if (vEntry.unlocked && !hd.manuals[mid].unlocked) {
          hd.manuals[mid].unlocked = true;
          hd.manuals[mid].rank = Math.max(1, hd.manuals[mid].rank || 1);
        }
        hd.manuals[mid].shards = Math.max(hd.manuals[mid].shards || 0, Math.floor(Number(vEntry.shards) || 0));
      }
    }

    // Sanitize all manual entries, migrate legacy V24/V25 enlightenment/mastery -> exp, & sync back to vault
    for (const [mid, entry] of Object.entries(hd.manuals)) {
      const m = DATA.MANUAL_BY_ID[mid];
      if (!m || !entry || typeof entry !== 'object') {
        delete hd.manuals[mid];
        continue;
      }
      const maxAllowed = m.daoId === rootDaoId ? 6 : DATA.MAX_SUB_DAO_RANK;
      entry.unlocked = !!entry.unlocked;
      entry.shards = Math.max(0, Math.floor(Number(entry.shards) || 0));
      entry.rank = entry.unlocked ? Math.max(1, Math.min(maxAllowed, Math.floor(Number(entry.rank) || 1))) : 0;

      // Migrate V24/V25 enlightenment/mastery fields cleanly to combat EXP
      let expVal = Number(entry.exp);
      if (!Number.isFinite(expVal)) {
        const legacyAvg = Math.round(((Number(entry.enlightenment) || 0) + (Number(entry.mastery) || 0)) / 2);
        const minForRank = entry.unlocked ? (DATA.getRankInfo(entry.rank).exp || 0) : 0;
        expVal = Math.max(minForRank, legacyAvg);
      }
      const maxCapExp = DATA.getRankInfo(maxAllowed).exp || 1100;
      entry.exp = Math.max(0, Math.min(maxCapExp, Math.floor(expVal || 0)));
      delete entry.enlightenment;
      delete entry.mastery;
      delete entry.proofs;

      if (!entry.metrics || typeof entry.metrics !== 'object') entry.metrics = {};
      if (!Array.isArray(entry.trialsDone)) entry.trialsDone = [];

      // Keep shared party vault synchronized
      if (entry.unlocked || entry.shards > 0) {
        const prevV = dt.vault[mid] || { unlocked: false, shards: 0 };
        dt.vault[mid] = {
          unlocked: !!(prevV.unlocked || entry.unlocked),
          shards: (prevV.unlocked || entry.unlocked) ? 0 : Math.max(prevV.shards || 0, entry.shards)
        };
      }
    }

    // Sanitize equipped slots (NO auto-granting, strictly must be unlocked & match Dao!)
    const isValidSlot = (mid, daoId) => {
      const m = DATA.MANUAL_BY_ID[mid];
      return !!(m && m.daoId === daoId && hd.manuals[mid]?.unlocked);
    };
    if (!isValidSlot(hd.mainManualId, rootDaoId)) {
      hd.mainManualId = null;
    }
    hd.subManualIds = Array.from(new Set(
      hd.subManualIds.filter(id => id !== hd.mainManualId && isValidSlot(id, rootDaoId))
    )).slice(0, DATA.EQUIP_RULES.mainDaoMaxSubs);

    // Đạo Phụ is strictly derived from the socketed Đạo Phụ Chủ Kinh manual!
    if (hd.subDaoMainId) {
      const subM = DATA.MANUAL_BY_ID[hd.subDaoMainId];
      const subD = subM ? DATA.DAO_BY_ID[subM.daoId] : null;
      if (!subM || !subD || subD.kind !== 'free' || !hd.manuals[hd.subDaoMainId]?.unlocked) {
        hd.subDaoMainId = null;
        hd.subDaoSubId = null;
        hd.subDaoId = null;
      } else {
        hd.subDaoId = subM.daoId;
        if (hd.subDaoSubId === hd.subDaoMainId || !isValidSlot(hd.subDaoSubId, hd.subDaoId)) {
          hd.subDaoSubId = null;
        }
      }
    } else {
      hd.subDaoId = null;
      hd.subDaoSubId = null;
    }

    return hd;
  }

  function reconcileRealmGateProgress(h, hd, state) {
    if (!h || !hd || typeof need !== 'function' || typeof cultInfo !== 'function') return false;
    const st = state || (typeof S !== 'undefined' ? S : null);
    const isLiveState = !!(st && typeof S !== 'undefined' && st === S);
    const maxCult = typeof MAX_CULT !== 'undefined' ? MAX_CULT : 54;
    const levelNow = Math.max(1, Math.min(maxCult, Math.floor(Number(h.lv) || 1)));
    const mainRank = hd.mainManualId
      ? Math.max(0, Math.floor(Number(hd.manuals[hd.mainManualId]?.rank) || 0))
      : 0;
    const maxAllowedLevel = Math.max(9, Math.min(maxCult, mainRank * 9));

    // Preserve already-earned legacy levels as deferred progress instead of deleting them.
    if (levelNow > maxAllowedLevel && !hd.realmGateDebt) {
      hd.realmGateDebt = {
        level: levelNow,
        xp: Math.max(0, Math.floor(Number(h.xp) || 0))
      };
    }

    let changed = false;
    const debt = hd.realmGateDebt;
    if (debt && typeof debt === 'object') {
      const targetLevel = Math.max(1, Math.min(maxCult, Math.floor(Number(debt.level) || levelNow)));
      if (targetLevel <= maxAllowedLevel) {
        h.lv = targetLevel;
        h.xp = Math.max(0, Math.floor(Number(debt.xp) || 0));
        delete hd.realmGateDebt;
      } else {
        h.lv = maxAllowedLevel;
        h.xp = Math.max(0, Math.floor(Number(need(maxAllowedLevel)) || 0));
      }
      changed = h.lv !== levelNow;
    }

    const info = cultInfo(h.lv);
    const isAtPendingGate = !!(info && info.stage === 9 && info.tier < 5 && Number(h.xp) >= Number(need(h.lv)));
    if (isAtPendingGate) {
      const requiredRank = Math.min(6, info.tier + 2);
      const requiredInfo = DATA.getRankInfo(requiredRank);
      const activeMain = hd.mainManualId ? DATA.MANUAL_BY_ID[hd.mainManualId] : null;
      if (mainRank < requiredRank) {
        h._dtBlockedRealm = {
          nextTier: info.tier + 1,
          nextRealm: requiredInfo.realmName,
          requiredRank: requiredRank,
          requiredRankName: requiredInfo.name,
          mainManualName: activeMain ? activeMain.name : (DATA.DAO_BY_ID[hd.rootDaoId]?.name || 'Chủ Kinh bản mệnh'),
          noMainManual: !hd.mainManualId
        };
      } else {
        h._dtBlockedRealm = null;
      }
    } else {
      h._dtBlockedRealm = null;
    }

    if (changed && isLiveState && typeof recalc === 'function') {
      const oldMax = Math.max(0, Number(h.max) || 0);
      const oldCur = Math.max(0, Number(h.cur) || 0);
      const hpRatio = oldMax > 0 ? oldCur / oldMax : 1;
      recalc(h);
      if (Number.isFinite(h.max)) {
        h.cur = oldCur <= 0 ? 0 : Math.max(1, Math.min(h.max, Math.round(h.max * hpRatio)));
      }
    }
    const debtNeedsSave = !!(hd.realmGateDebt && !hd.realmGateDebt.persisted);
    if (isLiveState && (changed || debtNeedsSave)) {
      if (hd.realmGateDebt) hd.realmGateDebt.persisted = true;
      if (typeof v9SaveHub === 'function') {
        try { v9SaveHub(); } catch (_) {}
      }
    }
    return changed;
  }

  function ensureState(state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st) return null;
    ensureDaoTangRoot(st);
    for (const h of [...(st.party || []), ...(st.reserve || [])]) {
      if (h) {
        const hd = ensureHeroDaoTang(h, st);
        reconcileRealmGateProgress(h, hd, st);
      }
    }
    ensureShopStock(st);
    return st.daoTang;
  }

  function logHistory(st, text) {
    if (!st?.daoTang) return;
    st.daoTang.history.unshift({
      ts: Date.now(),
      floor: st.floor || 1,
      text: String(text)
    });
    if (st.daoTang.history.length > 40) st.daoTang.history.length = 40;
  }

  function getVaultOwnedCount(state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st?.daoTang?.vault) return 0;
    return Object.values(st.daoTang.vault).filter(v => v && v.unlocked).length;
  }

  /* --------------------------------------------------------------------------
   * 3. Stat Aggregation (4-Tier Multi-Buff Scaling), Caps & Deduplication
   * ------------------------------------------------------------------------*/
  function emptyStats() {
    const o = {};
    for (const k of STAT_KEYS) o[k] = 0;
    return o;
  }

  function sumManualStatsUpTo(manual, rank, slotMult) {
    const out = emptyStats();
    if (!manual || !rank) return out;
    const q = DATA.QUALITIES[manual.quality] || DATA.QUALITIES.hoang;
    const qStatMult = q.statMult || 1.0;
    const maxR = Math.max(0, Math.min(manual.levels.length, rank));
    for (let i = 0; i < maxR; i++) {
      const st = manual.levels[i].stats;
      for (const k of Object.keys(st)) {
        if (k in out) out[k] += st[k] * qStatMult * slotMult;
      }
    }
    // Add extra tier bonus buff lines for Huyền (+1), Địa (+2), Thiên (+3)!
    const bonus = DATA.getQualityBonusStats ? DATA.getQualityBonusStats(manual, maxR) : {};
    for (const [k, v] of Object.entries(bonus)) {
      if (k in out && v) out[k] += v * slotMult;
    }
    return out;
  }

  function addStats(target, delta) {
    for (const k of STAT_KEYS) {
      if (delta[k]) target[k] += delta[k];
    }
  }

  function clampStats(raw) {
    const capped = emptyStats();
    for (const k of STAT_KEYS) {
      const rounded = Math.round(raw[k] * 10) / 10;
      capped[k] = Math.max(0, Math.min(DATA.STAT_CAPS[k], rounded));
    }
    return capped;
  }

  function getActivePartySynergies(state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st || !Array.isArray(st.party) || st.party.length < 2) return [];
    const aliveNames = new Set(st.party.filter(x => x && (x.cur == null || x.cur > 0)).map(heroKeyOf));
    return DATA.PARTY_SYNERGIES.filter(syn => aliveNames.has(syn.pair[0]) && aliveNames.has(syn.pair[1]));
  }

  function computeHeroLoadout(h, state, previewOverride) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    if (!hd) {
      return { rawStats: emptyStats(), cappedStats: emptyStats(), activePassives: [], activeResonance: null, partySynergies: [] };
    }

    const ov = previewOverride || {};
    const mainManualId = ov.mainManualId !== undefined ? ov.mainManualId : hd.mainManualId;
    const subManualIds = ov.subManualIds !== undefined ? ov.subManualIds : hd.subManualIds;
    const subDaoMainId = ov.subDaoMainId !== undefined ? ov.subDaoMainId : hd.subDaoMainId;
    const subDaoSubId = ov.subDaoSubId !== undefined ? ov.subDaoSubId : hd.subDaoSubId;
    const subDaoId = ov.subDaoId !== undefined ? ov.subDaoId : (subDaoMainId ? (DATA.MANUAL_BY_ID[subDaoMainId]?.daoId || null) : null);

    const getRank = (mid, isSubDao) => {
      if (!mid) return 0;
      let r = hd.manuals[mid]?.unlocked ? (hd.manuals[mid].rank || 1) : 0;
      if (ov.manualId === mid && Number.isFinite(ov.rank)) r = ov.rank;
      return isSubDao ? Math.min(DATA.MAX_SUB_DAO_RANK, r) : Math.min(6, r);
    };

    const rawStats = emptyStats();
    const activePassives = [];
    const seenManualIds = new Set();
    const seenPassiveKeys = new Set();

    const applyManualSlot = (mid, statMult, allowedPassiveRanks, slotLabel, isSubDao) => {
      if (!mid || seenManualIds.has(mid)) return;
      const m = DATA.MANUAL_BY_ID[mid];
      const rank = getRank(mid, isSubDao);
      if (!m || rank <= 0) return;
      seenManualIds.add(mid);
      const q = DATA.QUALITIES[m.quality] || DATA.QUALITIES.hoang;
      addStats(rawStats, sumManualStatsUpTo(m, rank, statMult));

      const baseScale = statMult >= 0.9 ? 1.0 : statMult >= 0.5 ? 0.75 : 0.55;
      const fxScale = Math.round(baseScale * (q.fxMult || 1.0) * 100) / 100;

      for (let i = 0; i < rank; i++) {
        const lv = m.levels[i];
        if (allowedPassiveRanks && !allowedPassiveRanks.includes(lv.rank)) continue;
        const pKey = m.id + ':L' + lv.rank;
        if (seenPassiveKeys.has(pKey)) continue;
        seenPassiveKeys.add(pKey);
        activePassives.push({
          id: pKey,
          manualId: m.id,
          manualName: m.name,
          quality: m.quality,
          daoId: m.daoId,
          slotLabel,
          rank: lv.rank,
          rankName: DATA.getRankInfo(lv.rank).name,
          name: lv.passiveName,
          desc: lv.passiveDesc,
          fx: lv.fx,
          powerScale: fxScale
        });
      }
    };

    // Chủ Tu: 1 Bản Mệnh Chủ Kinh (100%, all passives) + 2 Phụ Chương (35%, ranks 2/4/6)
    applyManualSlot(mainManualId, DATA.EQUIP_RULES.mainDaoMainStatMult, null, 'Chủ Kinh (100%)', false);
    for (const sid of (subManualIds || []).slice(0, DATA.EQUIP_RULES.mainDaoMaxSubs)) {
      applyManualSlot(sid, DATA.EQUIP_RULES.mainDaoSubStatMult, DATA.EQUIP_RULES.mainDaoSubPassiveRanks, 'Phụ Chương (35%)', false);
    }

    // Phụ Tu: 1 Chủ Kinh Đạo Phụ (55%, kích hoạt Cộng Minh) + 1 Phụ Chương Đạo Phụ (20%, ranks 2/4)
    let activeResonance = null;
    if (subDaoId && subDaoMainId) {
      applyManualSlot(subDaoMainId, DATA.EQUIP_RULES.subDaoMainStatMult, [1, 2, 3, 4, 5], 'Đạo Phụ Chủ Kinh (55%)', true);
      if (subDaoSubId) {
        applyManualSlot(subDaoSubId, DATA.EQUIP_RULES.subDaoSubStatMult, DATA.EQUIP_RULES.subDaoSubPassiveRanks, 'Đạo Phụ Chương (20%)', true);
      }
      const subRank = getRank(subDaoMainId, true);
      const resDef = DATA.getResonance(hd.rootDaoId, subDaoId);
      if (resDef && subRank >= 1) {
        activeResonance = {
          ...resDef,
          activeTier: Math.min(DATA.MAX_SUB_DAO_RANK, subRank),
          tierMeta: DATA.RESONANCE_TIERS[Math.min(DATA.MAX_SUB_DAO_RANK, subRank) - 1],
          unlockedTiers: resDef.tiers.slice(0, Math.min(DATA.MAX_SUB_DAO_RANK, subRank))
        };
      }
    }

    const cappedStats = clampStats(rawStats);
    const partySynergies = getActivePartySynergies(st).filter(s => s.pair.includes(heroKeyOf(h)));

    return { rawStats, cappedStats, activePassives, activeResonance, partySynergies };
  }

  /* --------------------------------------------------------------------------
   * 4. Socket-Driven Equip / Unequip, Loot Drops & Combat Breakthroughs
   * ------------------------------------------------------------------------*/
  function canModifyLoadout() {
    if (typeof C !== 'undefined' && C && !C.over) return false;
    return true;
  }

  function refreshHeroStats(h) {
    if (!h) return;
    if (typeof recalc === 'function') recalc(h);
    if (typeof paint === 'function') {
      try { paint(); } catch (_) {}
    }
    if (typeof v9SaveHub === 'function') {
      try { v9SaveHub(); } catch (_) {}
    }
  }

  // V26: Strictly NO free manual creation! Switching Sub-Dao only works if hero already OWNS a manual of that Dao.
  function selectSubDao(h, freeDaoId, state) {
    if (!canModifyLoadout()) return { ok: false, reason: 'Không thể đổi Đạo Phụ khi đang giao chiến!' };
    const st = state || (typeof S !== 'undefined' ? S : null);
    const dao = DATA.DAO_BY_ID[freeDaoId];
    if (!dao || dao.kind !== 'free') return { ok: false, reason: 'Đạo Phụ không hợp lệ.' };
    const hd = ensureHeroDaoTang(h, st);
    if (!hd) return { ok: false, reason: 'Thiếu dữ liệu nhân vật.' };

    const ownedOfDao = (DATA.MANUALS_BY_DAO[freeDaoId] || [])
      .filter(m => hd.manuals[m.id]?.unlocked)
      .sort((a, b) => (hd.manuals[b.id]?.rank || 1) - (hd.manuals[a.id]?.rank || 1));

    if (!ownedOfDao.length) {
      return {
        ok: false,
        reason: 'Chưa nhặt được công pháp nào của ' + dao.name + '! Hãy mở Rương, đánh Quái hoặc ghé Tàng Kinh Bí Các để tìm bí tịch rồi lắp vào Đạo Phụ.'
      };
    }

    return equipManual(h, ownedOfDao[0].id, 'subDaoMain', st);
  }

  function equipManual(h, manualId, slotType, state) {
    if (!canModifyLoadout()) return { ok: false, reason: 'Không thể đổi công pháp trong lúc chiến đấu!' };
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m) return { ok: false, reason: 'Công pháp không tồn tại.' };
    if (!hd.manuals[manualId]?.unlocked) {
      return { ok: false, reason: 'Chưa sở hữu bí tịch này — hãy mở Rương hoặc hạ Quái để tìm!' };
    }
    const dao = DATA.DAO_BY_ID[m.daoId];

    if (m.daoId === hd.rootDaoId) {
      if (slotType === 'main' || (!hd.mainManualId && slotType !== 'sub')) {
        const oldMain = hd.mainManualId;
        hd.mainManualId = manualId;
        hd.subManualIds = hd.subManualIds.filter(id => id !== manualId);
        if (oldMain && oldMain !== manualId && hd.subManualIds.length < DATA.EQUIP_RULES.mainDaoMaxSubs) {
          hd.subManualIds.push(oldMain);
        }
      } else if (slotType === 'sub') {
        if (hd.mainManualId === manualId) return { ok: false, reason: 'Công pháp đang làm Bản Mệnh Chủ Kinh.' };
        if (hd.subManualIds.includes(manualId)) {
          hd.subManualIds = hd.subManualIds.filter(id => id !== manualId);
        } else {
          if (hd.subManualIds.length >= DATA.EQUIP_RULES.mainDaoMaxSubs) hd.subManualIds.shift();
          hd.subManualIds.push(manualId);
        }
      } else {
        return { ok: false, reason: 'Công pháp Đạo Căn Nguyên chỉ lắp vào vị trí Chủ Tu.' };
      }
    } else if (dao && dao.kind === 'free') {
      // V26 Socket-Driven Sub-Dao: socketing ANY owned Free Dao manual into Đạo Phụ automatically sets subDaoId!
      if (slotType === 'subDaoMain' || !hd.subDaoMainId) {
        const prevDaoId = hd.subDaoId;
        const oldSubMain = hd.subDaoMainId;
        hd.subDaoId = m.daoId;
        hd.subDaoMainId = manualId;
        if (prevDaoId && prevDaoId !== m.daoId) {
          hd.subDaoSubId = null;
        } else if (hd.subDaoSubId === manualId) {
          hd.subDaoSubId = oldSubMain && oldSubMain !== manualId ? oldSubMain : null;
        }
        const res = DATA.getResonance(hd.rootDaoId, m.daoId);
        if (res) recordMetaResonance(res.id, Math.min(DATA.MAX_SUB_DAO_RANK, hd.manuals[manualId]?.rank || 1));
        logHistory(st, heroKeyOf(h) + ' lắp ' + m.name + ' vào Đạo Phụ (' + dao.name + (res ? (' · Cộng Minh ' + res.name) : '') + ').');
      } else if (slotType === 'subDaoSub') {
        if (m.daoId !== hd.subDaoId) {
          return { ok: false, reason: 'Phụ Chương Đạo Phụ phải cùng phái với Chủ Kinh Đạo Phụ (' + (DATA.DAO_BY_ID[hd.subDaoId]?.name || '') + '). Hãy lắp làm Chủ Kinh Đạo Phụ nếu muốn đổi sang ' + dao.name + '.' };
        }
        if (hd.subDaoMainId === manualId) return { ok: false, reason: 'Công pháp đang làm Chủ Kinh Đạo Phụ.' };
        hd.subDaoSubId = hd.subDaoSubId === manualId ? null : manualId;
      } else {
        return { ok: false, reason: 'Công pháp Đạo Tự Do chỉ lắp vào ô Đạo Phụ.' };
      }
    } else {
      return { ok: false, reason: 'Công pháp này thuộc Đạo Căn Nguyên riêng của ' + (dao?.owner || 'nhân vật khác') + '.' };
    }

    refreshHeroStats(h);
    reconcileRealmGateProgress(h, hd, st);
    tryResolvePendingBreakthrough(h, st);
    const activeRes = hd.subDaoId ? DATA.getResonance(hd.rootDaoId, hd.subDaoId) : null;
    return { ok: true, dao, resonance: activeRes };
  }

  function unequipManual(h, slotType, manualId, state) {
    if (!canModifyLoadout()) return { ok: false, reason: 'Không thể tháo công pháp trong lúc chiến đấu!' };
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    if (!hd) return { ok: false, reason: 'Thiếu dữ liệu nhân vật.' };

    if (slotType === 'main') {
      hd.mainManualId = null;
    } else if (slotType === 'sub') {
      hd.subManualIds = hd.subManualIds.filter(id => id !== manualId);
    } else if (slotType === 'subDaoMain') {
      hd.subDaoMainId = null;
      hd.subDaoSubId = null;
      hd.subDaoId = null;
    } else if (slotType === 'subDaoSub') {
      hd.subDaoSubId = null;
    } else {
      return { ok: false, reason: 'Vị trí tháo không hợp lệ.' };
    }
    refreshHeroStats(h);
    reconcileRealmGateProgress(h, hd, st);
    return { ok: true };
  }

  function grantManualOrShard(h, manualId, amount, state, fullUnlock) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    const dt = ensureDaoTangRoot(st);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!dt || !m) return { ok: false };
    const q = DATA.QUALITIES[m.quality] || DATA.QUALITIES.hoang;
    const targetHero = h || st.party?.[0] || null;
    const hd = targetHero ? ensureHeroDaoTang(targetHero, st) : null;

    const prevVault = dt.vault[manualId] || { unlocked: false, shards: 0 };
    const alreadyOwned = !!(prevVault.unlocked || hd?.manuals?.[manualId]?.unlocked);

    if (alreadyOwned) {
      // Duplicate scroll found in chest/battle -> Tâm Đắc Trùng Phùng (+55 Combat EXP, clamped to current Viên Mãn!)
      let xpGranted = 0;
      for (const p of [...(st.party || []), ...(st.reserve || [])]) {
        if (!p) continue;
        const phd = ensureHeroDaoTang(p, st);
        const pe = phd?.manuals?.[manualId];
        if (pe && pe.unlocked) {
          const maxR = maxRankForManual(p, manualId, st);
          if (pe.rank < maxR) {
            const nextExp = DATA.getRankInfo(pe.rank + 1).exp || 1100;
            const before = pe.exp || 0;
            pe.exp = Math.min(nextExp, before + 55 * Math.max(1, amount || 1));
            xpGranted = Math.max(xpGranted, pe.exp - before);
          }
        }
      }
      logHistory(st, 'Trùng phùng bí tịch ' + m.name + ' (' + q.badge + ')' + (xpGranted > 0 ? (': +' + xpGranted + ' Kinh nghiệm công pháp!') : ' (đã đạt Viên Mãn bậc hiện tại).'));
      return { ok: true, duplicate: true, convertedToXp: xpGranted, manual: m, quality: q };
    }

    if (fullUnlock) {
      dt.vault[manualId] = { unlocked: true, shards: 0 };
      recordMetaDiscovery(manualId, 1);
      // Sync to all party/reserve heroes who can use this Dao
      for (const p of [...(st.party || []), ...(st.reserve || [])]) {
        if (p) ensureHeroDaoTang(p, st);
      }
      logHistory(st, 'Nhặt được toàn bản ' + m.name + ' [' + q.badge + '] (' + (DATA.DAO_BY_ID[m.daoId]?.name || '') + ').');
      return { ok: true, unlocked: true, manual: m, quality: q };
    }

    const nextShards = (prevVault.shards || 0) + Math.max(1, amount || 1);
    if (nextShards >= q.shards) {
      dt.vault[manualId] = { unlocked: true, shards: 0 };
      recordMetaDiscovery(manualId, 1);
      for (const p of [...(st.party || []), ...(st.reserve || [])]) {
        if (p) ensureHeroDaoTang(p, st);
      }
      logHistory(st, 'Ghép trọn tàn quyển mở khóa ' + m.name + ' [' + q.badge + ']!');
      return { ok: true, unlocked: true, synthesized: true, manual: m, quality: q };
    }

    dt.vault[manualId] = { unlocked: false, shards: nextShards };
    for (const p of [...(st.party || []), ...(st.reserve || [])]) {
      if (p) ensureHeroDaoTang(p, st);
    }
    return { ok: true, shards: nextShards, needed: q.shards, manual: m, quality: q };
  }

  function rollQualityForFloor(floor, minTierOrder) {
    const week = Math.max(1, Math.min(7, Math.ceil((floor || 1) / 7)));
    const band = week <= 2 ? 'early' : week <= 4 ? 'mid' : 'late';
    const weights = DATA.LOOT_TABLES.weightsByBand[band];
    const minOrder = Number(minTierOrder) || 1;
    const entries = DATA.QUALITY_ORDER
      .map(qid => ({ qid, w: DATA.QUALITIES[qid].order >= minOrder ? (weights[qid] || 1) : 0 }))
      .filter(x => x.w > 0);
    const total = entries.reduce((s, e) => s + e.w, 0);
    let r = Math.random() * total;
    for (const e of entries) {
      r -= e.w;
      if (r <= 0) return e.qid;
    }
    return entries[entries.length - 1]?.qid || 'hoang';
  }

  function rollManualDrop(source, state, opts) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st) return { dropped: false };
    const dt = ensureDaoTangRoot(st);
    const forceDrop = !!(opts && opts.force);
    const diffDrop = global.HHL_CONFIG?.getDifficulty?.(st)?.manualDropBonus || 0;
    const baseChance = Math.min(1.0, (DATA.LOOT_TABLES.chances[source] ?? 0.3) + diffDrop);
    const ownedCount = getVaultOwnedCount(st);

    if (source === 'chest' || source === 'cache') dt.chestsOpened++;

    // Pity on first chest if player owns 0 manuals so early exploration immediately feels rewarding!
    const effectiveChance = (ownedCount === 0 && (source === 'chest' || source === 'cache')) ? 1.0 : baseChance;
    if (!forceDrop && Math.random() > effectiveChance) {
      return { dropped: false, source };
    }

    const floor = st.floor || 1;
    const minTier = source === 'boss' ? (floor >= 22 ? 3 : 2)
      : source === 'cache' && floor >= 15 ? 2
      : 1;
    const pickedQuality = (opts && opts.quality && DATA.QUALITIES[opts.quality])
      ? opts.quality
      : rollQualityForFloor(floor, minTier);

    const partyRootDaos = new Set((st.party || []).filter(Boolean).map(p => DATA.ROOT_DAO_BY_HERO[heroKeyOf(p)]).filter(Boolean));
    const preferRoot = (ownedCount === 0 && Math.random() < 0.65) || Math.random() < 0.5;

    let candidates = DATA.MANUALS.filter(m => {
      const dao = DATA.DAO_BY_ID[m.daoId];
      if (!dao) return false;
      const daoMatch = preferRoot ? partyRootDaos.has(m.daoId) : dao.kind === 'free';
      return daoMatch && m.quality === pickedQuality;
    });
    if (!candidates.length) {
      candidates = DATA.MANUALS.filter(m => {
        const dao = DATA.DAO_BY_ID[m.daoId];
        return dao && (preferRoot ? partyRootDaos.has(m.daoId) : dao.kind === 'free');
      });
    }
    if (!candidates.length) candidates = DATA.MANUALS.slice();

    // Prefer unowned manuals so loot variety stays fresh
    const unowned = candidates.filter(m => !dt.vault[m.id]?.unlocked);
    const pool = unowned.length ? unowned : candidates;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return { dropped: false, source };

    // Chests, Caches, and Bosses drop FULL scrolls; Elites drop full scroll 70% (else shard); Normal drops shard (or full scroll 35%)
    const fullUnlock = source === 'chest' || source === 'cache' || source === 'boss'
      || (source === 'elite' && Math.random() < 0.72)
      || (source === 'normal' && Math.random() < 0.35);

    const res = grantManualOrShard(st.party?.[0], pick.id, source === 'boss' ? 2 : 1, st, fullUnlock);
    const q = DATA.QUALITIES[pick.quality] || DATA.QUALITIES.hoang;
    const dao = DATA.DAO_BY_ID[pick.daoId];
    const sourceLabel = source === 'chest' ? '📦 RƯƠNG BÍ TỊCH'
      : source === 'cache' ? '🗝 BẢO KHỐ BÍ TỊCH'
      : source === 'boss' ? '👑 TRUYỀN THỪA THỦ LĨNH'
      : source === 'elite' ? '⚔ CHIẾN LỢI PHẨM YÊU TƯỚNG'
      : '📜 BÍ TỊCH RƠI RA';

    if (res.unlocked) {
      if (typeof msg === 'function') {
        msg('📜 ' + sourceLabel + ': Nhặt được toàn bản [' + q.badge + '] ' + pick.name + ' (' + (dao?.name || '') + ')! Mở Đạo Tạng (T) để trang bị.');
      }
      if (global.HHLv20 && typeof global.HHLv20.showToast === 'function') {
        global.HHLv20.showToast(sourceLabel + ' · ' + q.badge.toUpperCase(), pick.name + ' (' + (dao?.name || '') + ')', 'Mở Đạo Tạng (phím T) để lắp vào Chủ Tu hoặc Đạo Phụ!');
      }
    } else if (res.shards) {
      if (typeof msg === 'function') {
        msg('📜 ' + sourceLabel + ': Thu được Tàn Quyển [' + q.badge + '] ' + pick.name + ' (' + res.shards + '/' + res.needed + ').');
      }
    } else if (res.duplicate && res.convertedToXp > 0) {
      if (typeof msg === 'function') {
        msg('📜 Trùng phùng bí tịch ' + pick.name + ' → +' + res.convertedToXp + ' Kinh nghiệm công pháp!');
      }
    }

    if (typeof global.HHL_DAOTANG_UI?.refresh === 'function') {
      try { global.HHL_DAOTANG_UI.refresh(); } catch (_) {}
    }

    return { dropped: true, source, manual: pick, quality: q, dao, fullUnlock, res };
  }

  function onChestOpen(source, state) {
    return rollManualDrop(source || 'chest', state);
  }

  function maxRankForManual(h, manualId, state) {
    const hd = ensureHeroDaoTang(h, state);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m) return 1;
    // Free Daos strictly cap at rank 5 (Đạo Giả).
    if (m.daoId !== hd.rootDaoId) return DATA.MAX_SUB_DAO_RANK;
    // EVERY Root Dao manual — Hoàng, Huyền, Địa, or Thiên — can reach rank 6 (Chứng Đạo)!
    const curRank = hd.manuals[manualId]?.rank || 0;
    if (hd.mainManualId === manualId || curRank >= 6) return 6;
    return DATA.MAX_SUB_DAO_RANK;
  }

  function recordHeroMetric(h, metricId, amount, state) {
    if (!h || !metricId) return 0;
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    if (!hd) return 0;
    const delta = Math.max(1, Math.floor(Number(amount) || 1));
    const activeIds = new Set([hd.mainManualId, ...(hd.subManualIds || []), hd.subDaoMainId, hd.subDaoSubId].filter(Boolean));
    let updated = 0;
    for (const mid of activeIds) {
      const entry = hd.manuals[mid];
      if (!entry || !entry.unlocked) continue;
      if (!entry.metrics || typeof entry.metrics !== 'object') entry.metrics = {};
      entry.metrics[metricId] = (entry.metrics[metricId] || 0) + delta;
      updated++;
    }
    return updated;
  }

  function grantManualCombatExp(h, manualId, amount, state) {
    const hd = ensureHeroDaoTang(h, state);
    if (!hd || !manualId) return 0;
    const entry = hd.manuals[manualId];
    if (!entry || !entry.unlocked) return 0;
    const maxR = maxRankForManual(h, manualId, state);
    if (entry.rank >= maxR) return 0;
    const nextReq = DATA.getRankInfo(entry.rank + 1);
    const capExp = nextReq.exp || 1100;
    const before = entry.exp || 0;
    entry.exp = Math.min(capExp, before + Math.max(0, Math.round(amount || 0)));
    return entry.exp - before;
  }

  function getBreakthroughStatus(h, manualId, state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m) return { canBreak: false, reason: 'Không tìm thấy công pháp.' };
    const entry = hd.manuals[manualId];
    if (!entry || !entry.unlocked) return { canBreak: false, reason: 'Chưa nhặt được bí tịch này.' };
    const maxR = maxRankForManual(h, manualId, st);
    const curRankInfo = DATA.getRankInfo(entry.rank);
    if (entry.rank >= maxR) {
      const capReason = m.daoId !== hd.rootDaoId
        ? 'Đạo Phụ đã đạt giới hạn tối đa: Đạo Giả (Cấp 5/5).'
        : (hd.mainManualId !== manualId
          ? 'Lắp làm Bản Mệnh Chủ Kinh để tiếp tục đột phá lên Chứng Đạo (Cấp 6).'
          : 'Đã đạt cảnh giới tối thượng: Chứng Đạo (Cấp 6/6)!');
      return { canBreak: false, maxed: true, maxRank: maxR, curRankInfo, reason: capReason };
    }
    const nextRank = entry.rank + 1;
    const req = DATA.getRankInfo(nextRank);
    const nextLv = m.levels[nextRank - 1];
    const rule = DATA.getBreakthroughRule(manualId, nextRank);
    const expCurrent = entry.exp || 0;
    const expTarget = req.exp || 100;
    const isPerfected = expCurrent >= expTarget;
    const metricCurrent = rule ? (entry.metrics?.[rule.metric] || 0) : 0;
    const metricTarget = rule ? rule.target : 1;
    const conditionMet = !rule || metricCurrent >= metricTarget;

    const missing = [];
    if (!isPerfected) missing.push('Kinh nghiệm chiến đấu ' + expCurrent + '/' + expTarget);
    if (rule && !conditionMet) missing.push(rule.metricIcon + ' ' + rule.metricLabel + ' (' + metricCurrent + '/' + metricTarget + ')');

    const canBreak = isPerfected && conditionMet;
    const perfectedLabel = curRankInfo.name + ' Viên Mãn';

    let reason;
    if (canBreak) {
      reason = 'Đã đủ Kinh nghiệm thực chiến (' + perfectedLabel + ') & hoàn thành điều kiện đặc hữu! Sẵn sàng đột phá lên ' + req.name + '.';
    } else if (!isPerfected && !conditionMet) {
      reason = 'Trang bị công pháp rồi đi chiến đấu với quái vật để tích Kinh nghiệm (' + expCurrent + '/' + expTarget + ') và hoàn thành "' + (rule?.conditionTitle || '') + '" (' + metricCurrent + '/' + metricTarget + ').';
    } else if (!isPerfected) {
      reason = 'Đã đạt điều kiện đặc hữu! Tiếp tục chiến đấu với quái vật để tích đủ Kinh nghiệm (' + expCurrent + '/' + expTarget + ').';
    } else {
      reason = 'Đã đạt ' + perfectedLabel + '! Hãy hoàn thành điều kiện trong chiến đấu: ' + (rule ? (rule.conditionTitle + ' (' + metricCurrent + '/' + metricTarget + ')') : '') + '.';
    }

    return {
      canBreak,
      isPerfected,
      perfectedLabel,
      curRankInfo,
      nextRank,
      req,
      nextLevel: nextLv,
      rule,
      expCurrent,
      expTarget,
      metricCurrent,
      metricTarget,
      conditionMet,
      missing,
      maxRank: maxR,
      reason
    };
  }

  function breakthroughManual(h, manualId, state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!canModifyLoadout()) return { ok: false, reason: 'Không thể đột phá công pháp trong lúc giao chiến!' };
    const status = getBreakthroughStatus(h, manualId, st);
    if (status.maxed) return { ok: false, reason: status.reason };
    if (!status.canBreak) return { ok: false, reason: status.reason, status };

    const hd = ensureHeroDaoTang(h, st);
    const m = DATA.MANUAL_BY_ID[manualId];
    const entry = hd.manuals[manualId];

    entry.rank = status.nextRank;
    if (!entry.trialsDone.includes(status.nextRank)) entry.trialsDone.push(status.nextRank);
    reconcileRealmGateProgress(h, hd, st);
    recordMetaDiscovery(manualId, entry.rank);
    metaCodex.totalBreakthroughs++;
    saveMetaCodex();

    if (hd.subDaoMainId === manualId && hd.subDaoId) {
      const res = DATA.getResonance(hd.rootDaoId, hd.subDaoId);
      if (res) recordMetaResonance(res.id, Math.min(DATA.MAX_SUB_DAO_RANK, entry.rank));
    }

    const rInfo = DATA.getRankInfo(entry.rank);
    const lvInfo = m.levels[entry.rank - 1];
    const q = DATA.QUALITIES[m.quality] || DATA.QUALITIES.hoang;
    logHistory(st, heroKeyOf(h) + ' đột phá [' + q.badge + '] ' + m.name + ' lên ' + rInfo.name + ' (' + rInfo.stageLabel + ') · Khai mở ' + lvInfo.passiveName + '!');
    if (typeof msg === 'function') msg('📜 ' + heroKeyOf(h) + ' đột phá [' + q.badge + '] ' + m.name + ' đạt ' + rInfo.name + '! Khai mở nội tại: ' + lvInfo.passiveName + '.');
    if (typeof sfx === 'function') try { sfx('win'); } catch (_) {}
    if (global.HHLv20 && typeof global.HHLv20.showToast === 'function') {
      global.HHLv20.showToast('📜 ĐỘT PHÁ CÔNG PHÁP · ' + rInfo.name.toUpperCase(), '[' + q.badge + '] ' + m.name + ' (' + entry.rank + '/6)', 'Khai mở: ' + lvInfo.passiveName);
    }

    if (st?.party) st.party.forEach(p => { if (p) refreshHeroStats(p); });
    else refreshHeroStats(h);
    const realmAdvanced = tryResolvePendingBreakthrough(h, st);
    return { ok: true, newRank: entry.rank, rankInfo: rInfo, levelInfo: lvInfo, realmAdvanced };
  }

  /* --------------------------------------------------------------------------
   * 5. Secret Shop (Tàng Kinh Bí Các) & Post-Battle EXP + Loot
   * ------------------------------------------------------------------------*/
  function ensureShopStock(state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st?.daoTang) return [];
    const fl = st.floor || 1;
    if (st.daoTang.shopFloor === fl && Array.isArray(st.daoTang.shopStock) && st.daoTang.shopStock.length) {
      return st.daoTang.shopStock;
    }
    const seed = ((st.v9?.seed || 1337) ^ (fl * 2654435761)) >>> 0;
    const lead = st.party?.[0];
    const rootDaoId = lead ? (DATA.ROOT_DAO_BY_HERO[heroKeyOf(lead)] || 'thanh_lien_kiem') : 'thanh_lien_kiem';
    const rootPool = (DATA.MANUALS_BY_DAO[rootDaoId] || []);
    const freePool = DATA.MANUALS.filter(m => DATA.DAO_BY_ID[m.daoId]?.kind === 'free');
    const picks = [];
    if (rootPool.length) picks.push(rootPool[seed % rootPool.length].id);
    for (let i = 0; i < 4 && freePool.length; i++) {
      const idx = (seed + i * 17 + fl * 7) % freePool.length;
      const mid = freePool[idx].id;
      if (!picks.includes(mid)) picks.push(mid);
    }
    st.daoTang.shopFloor = fl;
    st.daoTang.shopStock = picks.map(id => ({ manualId: id, bought: false }));
    return st.daoTang.shopStock;
  }

  function buyFromShop(h, manualId, state) {
    if (!canModifyLoadout()) return { ok: false, reason: 'Không thể giao dịch trong lúc giao chiến!' };
    const st = state || (typeof S !== 'undefined' ? S : null);
    const stock = ensureShopStock(st);
    const item = stock.find(x => x.manualId === manualId);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!item || !m) return { ok: false, reason: 'Bí tịch không có trong kỳ này.' };
    if (item.bought) return { ok: false, reason: 'Đã thỉnh bí tịch này ở tầng hiện tại.' };
    const q = DATA.QUALITIES[m.quality] || DATA.QUALITIES.hoang;
    if ((st.gold || 0) < q.goldCost || (st.mats || 0) < q.matCost) {
      return { ok: false, reason: 'Cần ' + q.goldCost + ' Linh thạch và ' + q.matCost + ' Vật liệu.' };
    }
    st.gold -= q.goldCost;
    st.mats -= q.matCost;
    item.bought = true;
    const res = grantManualOrShard(h, manualId, q.shards, st, true);
    refreshHeroStats(h);
    return { ok: true, manual: m, res };
  }

  function awardCombatExpForFoeKill(foe, state, combat) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    const battle = combat || (typeof C !== 'undefined' ? C : null);
    if (!foe || Number(foe.hp) > 0 || !st || !Array.isArray(st.party)) {
      return { totalExpGained: 0, gains: [], skipped: true };
    }
    if (foe._dtManualExpAwarded) {
      return { totalExpGained: 0, gains: [], duplicate: true };
    }
    if (battle && Array.isArray(battle.foes) && !battle.foes.includes(foe)) {
      return { totalExpGained: 0, gains: [], skipped: true };
    }

    // Stamp the foe first: dmgFoe, gear echoes, and the battle-end fallback may all
    // observe the same death, but one defeated foe must only award EXP once.
    foe._dtManualExpAwarded = true;
    const floor = Math.max(1, Math.floor(Number(st.floor) || 1));
    const multiplier = foe.boss ? 2.6 : foe.elite ? 1.7 : 1;
    const diffExpMult = global.HHL_CONFIG?.getDifficulty?.(st)?.manualExpMult || 1;
    const baseExp = Math.round((24 + floor * 2) * multiplier * diffExpMult);
    let totalExpGained = 0;
    const gains = [];
    const readyToBreak = [];
    let hasEquippedManual = false;

    for (const hero of st.party) {
      if (!hero) continue;
      const hd = ensureHeroDaoTang(hero, st);
      if (!hd) continue;
      const equipped = new Set([
        hd.mainManualId,
        ...(hd.subManualIds || []),
        hd.subDaoMainId,
        hd.subDaoSubId
      ].filter(Boolean));

      for (const manualId of equipped) {
        hasEquippedManual = true;
        const entry = hd.manuals[manualId];
        if (!entry || !entry.unlocked) continue;
        const ratio = manualId === hd.mainManualId ? 1
          : manualId === hd.subDaoMainId ? 0.85
          : manualId === hd.subDaoSubId ? 0.6
          : 0.7;
        const gained = grantManualCombatExp(hero, manualId, Math.round(baseExp * ratio), st);
        if (gained > 0) {
          totalExpGained += gained;
          gains.push((hero.n || hero.heroId || 'Nhân vật') + ' · ' +
            (DATA.MANUAL_BY_ID[manualId]?.name || manualId) + ' +' + gained);
          const progress = getBreakthroughStatus(hero, manualId, st);
          if (progress.canBreak) {
            readyToBreak.push((hero.n || hero.heroId || 'Nhân vật') + ' · ' +
              (DATA.MANUAL_BY_ID[manualId]?.name || manualId));
          }
        }
      }
    }

    if (battle) {
      battle._dtManualExpTotal = (battle._dtManualExpTotal || 0) + totalExpGained;
      battle._dtManualExpGains = (battle._dtManualExpGains || []).concat(gains);
    }
    if (totalExpGained > 0 && typeof msg === 'function') {
      msg('📜 ' + (foe.n || 'Yêu thú') + ' bị hạ · EXP công pháp: ' + gains.join(' · ') + '.');
      if (readyToBreak.length) {
        msg('✦ Đã đủ EXP và điều kiện đột phá: ' + readyToBreak.join(' · ') + '. Mở Chi Tiết Công Pháp và bấm Đột Phá.');
      }
    } else if (!hasEquippedManual && battle && !battle._dtNoManualWarningShown && typeof msg === 'function') {
      battle._dtNoManualWarningShown = true;
      msg('⚠ Chưa có bí tịch nào được trang bị trong đội hình. Chỉ công pháp đang lắp ở Túi Đồ mới nhận EXP thực chiến.');
    }
    return { baseExp, totalExpGained, gains, readyToBreak, skipped: false };
  }

  function awardPostBattleDiscovery(won, state, combat) {
    if (!won || !state || !Array.isArray(state.party)) return null;
    if (combat && combat._dtDaoTangRewardApplied) return combat._dtDaoTangRewardResult || null;
    if (combat) combat._dtDaoTangRewardApplied = true;

    const foes = Array.isArray(combat?.foes) ? combat.foes : [];
    // Safety net for any damage source that did not pass through dmgFoe.
    // Normally EXP has already been granted at the exact moment each foe died.
    for (const foe of foes) {
      if (foe && foe.hp <= 0 && !foe._dtManualExpAwarded) {
        awardCombatExpForFoeKill(foe, state, combat);
      }
    }

    const hadBoss = foes.some(f => f && f.boss);
    const hadElite = foes.some(f => f && f.elite);
    if (hadBoss || hadElite) {
      for (const hero of state.party) {
        if (hero) recordHeroMetric(hero, 'elites_slain', hadBoss ? 2 : 1, state);
      }
    }

    const dropSource = hadBoss ? 'boss' : hadElite ? 'elite' : 'normal';
    const dropRes = rollManualDrop(dropSource, state);
    const result = {
      totalExpGained: combat?._dtManualExpTotal || 0,
      gains: combat?._dtManualExpGains || [],
      dropRes
    };
    if (combat) combat._dtDaoTangRewardResult = result;
    try {
      if (typeof global.HHL_DAOTANG_UI?.refresh === 'function') global.HHL_DAOTANG_UI.refresh();
    } catch (_) {}
    return result;
  }

  /* --------------------------------------------------------------------------
   * 6. Cultivation Breakthrough Gate (Tu Vi ↔ Chủ Kinh song hành)
   * ------------------------------------------------------------------------*/
  function canBreakthroughRealm(h, nextTier, state) {
    const reqRank = Math.max(1, Math.min(6, nextTier + 1));
    const hd = ensureHeroDaoTang(h, state);
    const reqInfo = DATA.getRankInfo(reqRank);
    if (!hd || !hd.mainManualId) {
      const rootDao = hd ? DATA.DAO_BY_ID[hd.rootDaoId] : null;
      return {
        ok: false,
        noMainManual: true,
        currentRank: 0,
        requiredRank: reqRank,
        requiredRankName: reqInfo.name,
        mainManualName: rootDao ? rootDao.name : 'Chủ Kinh bản mệnh',
        nextRealmName: reqInfo.realmName
      };
    }
    const curRank = hd.manuals[hd.mainManualId]?.rank || 1;
    const mainM = DATA.MANUAL_BY_ID[hd.mainManualId];
    return {
      ok: curRank >= reqRank,
      noMainManual: false,
      currentRank: curRank,
      requiredRank: reqRank,
      requiredRankName: reqInfo.name,
      mainManualName: mainM ? mainM.name : 'Bản Mệnh Chủ Kinh',
      nextRealmName: reqInfo.realmName
    };
  }

  function tryResolvePendingBreakthrough(h, state) {
    if (!h || typeof need !== 'function' || typeof cultInfo !== 'function' || typeof MAX_CULT === 'undefined') return false;
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    reconcileRealmGateProgress(h, hd, st);
    if (h.lv >= MAX_CULT || h.xp < need(h.lv)) return false;
    const before = cultInfo(h.lv);
    const next = cultInfo(h.lv + 1);
    if (next.tier > before.tier) {
      const check = canBreakthroughRealm(h, next.tier, st);
      if (!check.ok) return false;
    }
    h._dtBlockedRealm = null;
    if (st && typeof S !== 'undefined' && st === S && typeof addXp === 'function') addXp(0);
    return true;
  }

  /* --------------------------------------------------------------------------
   * 7. Real Combat Effect Engine with Anti-Infinite-Loop Guard
   * ------------------------------------------------------------------------*/
  function ensureCombatRuntime() {
    if (typeof C === 'undefined' || !C) return null;
    if (!C._dtRuntime) {
      C._dtRuntime = {
        depth: 0,
        roundTriggers: Object.create(null),
        battleTriggers: Object.create(null),
        activationCounts: Object.create(null),
        marks: Object.create(null)
      };
    }
    return C._dtRuntime;
  }

  function resetRoundTriggers() {
    const rt = ensureCombatRuntime();
    if (rt) rt.roundTriggers = Object.create(null);
  }

  function withGuard(effectId, heroName, capText, fn) {
    const rt = ensureCombatRuntime();
    if (!rt) return false;
    if (rt.depth > 0) return false;
    const key = heroName + '|' + effectId;
    const isBattleCap = /1\/trận/i.test(capText || '');
    const isRoundCap = /1\/vòng|1\/chu kỳ/i.test(capText || '');
    if (isBattleCap && rt.battleTriggers[key]) return false;
    if (isRoundCap && rt.roundTriggers[key]) return false;

    rt.depth++;
    try {
      const fired = fn();
      if (fired !== false) {
        if (isBattleCap) rt.battleTriggers[key] = true;
        if (isRoundCap) rt.roundTriggers[key] = true;
        rt.activationCounts[effectId] = (rt.activationCounts[effectId] || 0) + 1;
        return true;
      }
      return false;
    } catch (err) {
      console.warn('[HHL DaoTang Combat] Guarded effect failed:', effectId, err);
      return false;
    } finally {
      rt.depth--;
    }
  }

  function getTriggerList(h, triggerName) {
    const loadout = computeHeroLoadout(h);
    const items = [];
    for (const p of loadout.activePassives) {
      if (p.fx && p.fx.trigger === triggerName) {
        items.push({ id: p.id, label: p.name, fx: p.fx, scale: p.powerScale });
      }
    }
    if (loadout.activeResonance && loadout.activeResonance.activeTier >= 3 && loadout.activeResonance.fx?.trigger === triggerName) {
      const r = loadout.activeResonance;
      const tierMult = r.activeTier >= 5 ? 1.0 : r.activeTier === 4 ? 0.8 : 0.6;
      items.push({ id: 'res:' + r.id, label: 'Cộng Minh · ' + r.name, fx: r.fx, scale: tierMult });
    }
    for (const syn of loadout.partySynergies) {
      if (syn.fx && syn.fx.trigger === triggerName) {
        items.push({ id: 'syn:' + syn.id, label: syn.name, fx: syn.fx, scale: 1.0 });
      }
    }
    return { loadout, items };
  }

  function getFoeMarks(f, markName) {
    if (!f) return 0;
    if (!f._dtMarks) f._dtMarks = Object.create(null);
    return f._dtMarks[markName] || 0;
  }

  function addFoeMark(f, markName, maxStacks) {
    if (!f) return 0;
    if (!f._dtMarks) f._dtMarks = Object.create(null);
    const next = Math.min(maxStacks || 3, (f._dtMarks[markName] || 0) + 1);
    f._dtMarks[markName] = next;
    return next;
  }

  function heroShieldAdd(target, amount) {
    if (!target || amount <= 0) return 0;
    const st = typeof initCult === 'function' ? initCult(target) : (target.cult = target.cult || {});
    const val = Math.max(1, Math.round(amount));
    st.shield = (st.shield || 0) + val;
    if (typeof pop === 'function' && typeof S !== 'undefined' && S?.party) {
      const idx = S.party.indexOf(target);
      if (idx >= 0) pop('h', idx, '+' + val + '🛡', 'heal');
    }
    return val;
  }

  function executeCombatTrigger(triggerName, ctx) {
    const h = ctx.hero;
    if (!h || !h.hero || typeof C === 'undefined' || !C || C.over) return ctx;
    const { loadout, items } = getTriggerList(h, triggerName);
    const hName = heroKeyOf(h);
    const f = ctx.foe || null;

    if (triggerName === 'onHit' && loadout.activeResonance && loadout.activeResonance.activeTier >= 1) {
      withGuard('res_en:' + loadout.activeResonance.id, hName, '1/vòng', () => {
        const gain = loadout.activeResonance.activeTier >= 2 ? 5 : 3;
        h.en = Math.min(100, (h.en || 0) + gain);
        recordHeroMetric(h, 'resonance_triggers', 1, S);
        return true;
      });
    }

    for (const item of items) {
      const fx = item.fx;
      const val = (Number(fx.value) || 0) * (item.scale || 1);
      const fired = withGuard(item.id, hName, fx.cap || '1/vòng', () => {
        switch (fx.type) {
          case 'gain_res':
          case 'energy_refund': {
            const addEn = Math.max(2, Math.round(val));
            h.en = Math.min(100, (h.en || 0) + addEn);
            return true;
          }
          case 'mark_stack': {
            if (!f || !alive(f)) return false;
            const mark = fx.mark || 'Đạo Ấn';
            const cnt = addFoeMark(f, mark, fx.maxStacks || 3);
            const bonus = Math.max(1, Math.round((ctx.damage || h.atk) * val * cnt));
            if (typeof dmgFoe === 'function') dmgFoe(f, bonus, '');
            if (cnt === (fx.maxStacks || 3) && typeof msg === 'function') {
              msg('📜 [' + item.label + '] ' + f.n + ' tích đủ ' + cnt + ' tầng ' + mark + '!');
            }
            return true;
          }
          case 'detonate_mark': {
            if (!f || !alive(f)) return false;
            const mark = fx.mark || 'Đạo Ấn';
            const cnt = getFoeMarks(f, mark);
            if (cnt < 2) return false;
            f._dtMarks[mark] = 0;
            const burst = Math.max(2, Math.round(h.atk * Math.min(0.75, val * (0.65 + cnt * 0.25))));
            if (typeof dmgFoe === 'function') dmgFoe(f, burst, 'crit');
            if (typeof msg === 'function') msg('⚡ [' + item.label + '] Kích nổ ' + cnt + ' tầng ' + mark + ' gây ' + burst + ' sát thương!');
            return true;
          }
          case 'bonus_vs_unmarked': {
            if (!f || !alive(f)) return false;
            if (f._dtFirstHitBy && f._dtFirstHitBy[hName] && fx.cap === '1/mục tiêu') return false;
            if (!f._dtFirstHitBy) f._dtFirstHitBy = Object.create(null);
            f._dtFirstHitBy[hName] = true;
            const extra = Math.max(1, Math.round((ctx.damage || h.atk) * val));
            if (typeof dmgFoe === 'function') dmgFoe(f, extra, '');
            return true;
          }
          case 'bonus_vs_shield': {
            if (!f || !alive(f) || !((f.ward || 0) > 0 || f.primed)) return false;
            const extra = Math.max(2, Math.round((ctx.damage || h.atk) * val));
            if (typeof dmgFoe === 'function') dmgFoe(f, extra, 'crit');
            if (typeof msg === 'function') msg('📜 [' + item.label + '] Xuyên phá phòng hộ ' + f.n + ' thêm ' + extra + ' sát thương!');
            return true;
          }
          case 'bonus_vs_low_hp': {
            if (!f || !alive(f)) return false;
            const thr = fx.threshold || 0.45;
            if ((f.hp / Math.max(1, f.max)) > thr) return false;
            const extra = Math.max(2, Math.round((ctx.damage || h.atk) * val));
            if (typeof dmgFoe === 'function') dmgFoe(f, extra, 'crit');
            return true;
          }
          case 'followup_strike': {
            const target = (f && alive(f)) ? f : (C.foes || []).find(alive);
            if (!target) return false;
            const extra = Math.max(2, Math.round(h.atk * Math.min(0.50, val)));
            if (typeof dmgFoe === 'function') dmgFoe(target, extra, '');
            if (typeof msg === 'function') msg('✦ [' + item.label + '] Truy kích phụ ' + target.n + ' gây ' + extra + ' sát thương.');
            return true;
          }
          case 'splash_dmg': {
            const others = (C.foes || []).filter(x => x !== f && alive(x));
            if (!others.length) return false;
            const sub = others[0];
            const extra = Math.max(2, Math.round((ctx.damage || h.atk) * Math.min(0.40, val)));
            if (typeof dmgFoe === 'function') dmgFoe(sub, extra, '');
            if (typeof msg === 'function') msg('✦ [' + item.label + '] Lan sang ' + sub.n + ' gây ' + extra + ' sát thương.');
            return true;
          }
          case 'dot_burn': {
            if (!f || !alive(f)) return false;
            f.burn = Math.min(4, Math.max(f.burn || 0, 2));
            return true;
          }
          case 'weak_foe': {
            if (!f || !alive(f)) return false;
            f.weak = Math.min(3, Math.max(f.weak || 0, 1));
            return true;
          }
          case 'disrupt_charge': {
            if (!f || !alive(f)) return false;
            if (f.primed || f.intent === 'charge') {
              f.primed = false;
              f.tough = Math.max(0, (f.tough || 1) - 1);
              if (typeof msg === 'function') msg('⚡ [' + item.label + '] Làm gián đoạn thế tụ lực của ' + f.n + '!');
              return true;
            }
            if ((f.tough || 0) > 1) {
              f.tough--;
              return true;
            }
            return false;
          }
          case 'shield_self': {
            if (h.cur <= 0) return false;
            const sh = heroShieldAdd(h, h.max * Math.min(0.16, val));
            if (sh > 0 && typeof msg === 'function') msg('🛡 [' + item.label + '] ' + h.n + ' nhận ' + sh + ' Linh Thuẫn.');
            return sh > 0;
          }
          case 'shield_ally_low': {
            if (typeof S === 'undefined' || !S?.party) return false;
            const ally = S.party.filter(x => x && x.cur > 0).sort((a, b) => (a.cur / a.max) - (b.cur / b.max))[0];
            if (!ally) return false;
            const sh = heroShieldAdd(ally, ally.max * Math.min(0.16, val));
            if (sh > 0 && typeof msg === 'function') msg('🛡 [' + item.label + '] Hộ mệnh ' + ally.n + ' (+' + sh + ' Linh Thuẫn).');
            return sh > 0;
          }
          case 'riposte_dmg': {
            if (!f || !alive(f) || h.cur <= 0) return false;
            const rip = Math.max(2, Math.round((h.atk * 0.65 + h.def * 0.55) * Math.min(0.60, val)));
            if (typeof dmgFoe === 'function') dmgFoe(f, rip, 'crit');
            if (typeof msg === 'function') msg('⚔ [' + item.label + '] ' + h.n + ' phản chấn ' + f.n + ' gây ' + rip + ' sát thương!');
            return true;
          }
          case 'regen_round': {
            if (h.cur <= 0 || h.cur >= h.max) return false;
            const rec = Math.max(1, Math.round(h.max * Math.min(0.09, val)));
            h.cur = Math.min(h.max, h.cur + rec);
            if (typeof pop === 'function' && typeof S !== 'undefined' && S?.party) {
              const idx = S.party.indexOf(h);
              if (idx >= 0) pop('h', idx, '+' + rec, 'heal');
            }
            return true;
          }
          case 'overheal_shield': {
            if (!ctx.overheal || ctx.overheal <= 0 || !ctx.target) return false;
            const sh = heroShieldAdd(ctx.target, ctx.overheal * Math.min(0.60, val));
            return sh > 0;
          }
          case 'dodge_phase': {
            if (typeof ctx.incomingDamage !== 'number' || ctx.incomingDamage <= 0) return false;
            const dodgeChance = Math.min(0.30, val + (loadout.cappedStats.dodgePct || 0) / 100);
            if (Math.random() < dodgeChance) {
              ctx.incomingDamage = Math.max(1, Math.round(ctx.incomingDamage * 0.35));
              if (typeof msg === 'function') msg('🌀 [' + item.label + '] ' + h.n + ' thuấn bộ làm lệch 65% sát thương!');
              return true;
            }
            return false;
          }
          case 'survive_lethal': {
            if (typeof ctx.incomingDamage !== 'number') return false;
            if (ctx.incomingDamage < h.cur) return false;
            const safeFloor = Math.max(1, Math.round(h.max * Math.min(0.22, val)));
            ctx.incomingDamage = Math.max(0, h.cur - safeFloor);
            heroShieldAdd(h, h.max * 0.12);
            h.en = Math.min(100, (h.en || 0) + 25);
            if (typeof msg === 'function') msg('✦ [' + item.label + '] Cứu mạng chí tử! ' + h.n + ' giữ vững sinh mệnh và bùng phát Linh Thuẫn!');
            return true;
          }
          case 'team_buff': {
            if (typeof setTeamFormationBuff === 'function') {
              setTeamFormationBuff({ turns: 1, damage: Math.min(0.16, val), guard: Math.min(0.12, val * 0.6), spd: 4 });
              return true;
            }
            return false;
          }
          case 'cleanse_debuff': {
            if (h.weak) { h.weak = 0; return true; }
            if (h.vuln) { h.vuln = 0; return true; }
            if (h.burn) { h.burn = 0; return true; }
            return false;
          }
          case 'stance_shift': {
            if (h.cur / Math.max(1, h.max) < 0.5) {
              heroShieldAdd(h, h.max * 0.04);
            } else if (f && alive(f) && typeof dmgFoe === 'function') {
              dmgFoe(f, Math.max(1, Math.round((ctx.damage || h.atk) * Math.min(0.16, val))), '');
            }
            return true;
          }
          case 'ultimate_rule': {
            heroShieldAdd(h, h.max * 0.09);
            h.en = Math.min(100, (h.en || 0) + 18);
            if (typeof msg === 'function') msg('👑 [' + item.label + '] Khai mở Chứng Đạo Quy Luật cho ' + h.n + '!');
            return true;
          }
          default:
            return false;
        }
      });

      if (fired && typeof S !== 'undefined' && S) {
        if (item.id.startsWith('res:') || item.id.startsWith('syn:')) recordHeroMetric(h, 'resonance_triggers', 1, S);
        if (fx.type === 'mark_stack') recordHeroMetric(h, 'marks_applied', 1, S);
        else if (fx.type === 'detonate_mark' || fx.type === 'bonus_vs_low_hp') recordHeroMetric(h, 'crits_or_bursts', 1, S);
        else if (fx.type === 'bonus_vs_shield' || fx.type === 'disrupt_charge') recordHeroMetric(h, 'shield_breaks', 1, S);
        else if (fx.type === 'followup_strike') recordHeroMetric(h, 'skills_chained', 1, S);
        else if (fx.type === 'dot_burn' || fx.type === 'splash_dmg') recordHeroMetric(h, 'elemental_burns', 1, S);
        else if (fx.type === 'riposte_dmg') recordHeroMetric(h, 'ripostes_triggered', 1, S);
        else if (fx.type === 'shield_self' || fx.type === 'shield_ally_low' || fx.type === 'dodge_phase') recordHeroMetric(h, 'guard_absorbs', 1, S);
        else if (fx.type === 'regen_round' || fx.type === 'overheal_shield' || fx.type === 'cleanse_debuff') recordHeroMetric(h, 'heals_done', 1, S);
        else if (fx.type === 'team_buff' || fx.type === 'weak_foe') recordHeroMetric(h, 'tactics_used', 1, S);
        else if (fx.type === 'survive_lethal') recordHeroMetric(h, 'low_hp_actions', 1, S);
      }
    }
    return ctx;
  }

  /* --------------------------------------------------------------------------
   * 8. Hook Installation (calcStats, affv, addXp, Combat Hooks, HHL_HOOKS)
   * ------------------------------------------------------------------------*/
  function installHooks() {
    if (typeof global.calcStats === 'function' && !global.calcStats.__v24DtWrapped) {
      const baseCalcStats = global.calcStats;
      const wrappedCalcStats = function (h, eq) {
        const res = baseCalcStats.apply(this, arguments);
        try {
          if (h && h.hero && typeof S !== 'undefined' && S) {
            const { cappedStats } = computeHeroLoadout(h, S);
            res.atk = Math.round(res.atk * (1 + cappedStats.atkPct / 100));
            res.def = Math.round(res.def * (1 + cappedStats.defPct / 100));
            res.hp  = Math.round(res.hp  * (1 + cappedStats.hpPct  / 100));
            res.spd = Math.round(res.spd * (1 + cappedStats.spdPct / 100));
          }
        } catch (_) {}
        return res;
      };
      wrappedCalcStats.__v24DtWrapped = true;
      global.calcStats = wrappedCalcStats;
    }

    if (typeof global.affv === 'function' && !global.affv.__v24DtWrapped) {
      const baseAffv = global.affv;
      const wrappedAffv = function (h, key) {
        let v = baseAffv.apply(this, arguments);
        try {
          if (h && h.hero && typeof S !== 'undefined' && S) {
            const { cappedStats } = computeHeroLoadout(h, S);
            if (key === 'crit') v += cappedStats.critPct / 100;
            else if (key === 'guard') v += cappedStats.dmgRedPct / 100;
            else if (key === 'energy') v += Math.round(cappedStats.energyPct * 0.25);
          }
        } catch (_) {}
        return v;
      };
      wrappedAffv.__v24DtWrapped = true;
      global.affv = wrappedAffv;
    }

    if (typeof global.addXp === 'function' && !global.addXp.__v24DtWrapped) {
      const wrappedAddXp = function (x) {
        if (typeof S === 'undefined' || !S?.party) return;
        for (const h of S.party) {
          if (!h || h.cur <= 0) continue;
          h.xp = (h.xp || 0) + (x || 0);
          while (h.lv < MAX_CULT && h.xp >= need(h.lv)) {
            const before = cultInfo(h.lv);
            const nextInfo = cultInfo(h.lv + 1);
            if (nextInfo.tier > before.tier) {
              const gate = canBreakthroughRealm(h, nextInfo.tier, S);
              if (!gate.ok) {
                h.xp = need(h.lv);
                const alreadyNotified = h._dtBlockedRealm && h._dtBlockedRealm.nextTier === nextInfo.tier;
                h._dtBlockedRealm = {
                  nextTier: nextInfo.tier,
                  nextRealm: nextInfo.realm,
                  requiredRank: gate.requiredRank,
                  requiredRankName: gate.requiredRankName,
                  mainManualName: gate.mainManualName,
                  noMainManual: !!gate.noMainManual
                };
                if (!alreadyNotified) {
                  const requirementText = gate.noMainManual
                    ? ('Tìm và lắp Chủ Kinh thuộc ' + gate.mainManualName)
                    : ('Nâng ' + gate.mainManualName + ' lên ' + gate.requiredRankName);
                  if (typeof msg === 'function') {
                    msg('📜 ' + h.n + ' đã viên mãn ' + before.realm + '! ' + requirementText + ' tại Túi Đồ / Tàng Kinh Các để đột phá ' + nextInfo.realm + '.');
                  }
                  if (global.HHLv20 && typeof global.HHLv20.showToast === 'function') {
                    global.HHLv20.showToast('📜 CỔNG ĐỘT PHÁ ĐẠO TẠNG', h.n + ' chờ đột phá ' + nextInfo.realm, gate.noMainManual ? ('Cần tìm và lắp Chủ Kinh thuộc ' + gate.mainManualName + '.') : ('Cần ' + gate.mainManualName + ' đạt ' + gate.requiredRankName + ' qua thực chiến.'));
                  }
                }
                break;
              }
            }
            const statsBefore = { hp: h.max || 0, atk: h.atk || 0, def: h.def || 0, spd: h.spd || 0 };
            h._dtBlockedRealm = null;
            h.xp -= need(h.lv);
            h.lv++;
            const after = cultInfo(h.lv);
            recalc(h);
            const statsAfter = { hp: h.max || 0, atk: h.atk || 0, def: h.def || 0, spd: h.spd || 0 };
            h.cur = Math.min(h.max, h.cur + Math.round(h.max * (after.tier > before.tier ? 0.32 : 0.16)));
            if (after.tier > before.tier) {
              const step = typeof CULT_MILESTONES !== 'undefined' ? CULT_MILESTONES[after.tier] : null;
              const effect = step ? (step.theme[h.r] || step.theme['Mặc định']) : 'Thăng hoa Lục Đạo';
              if (typeof msg === 'function') msg(h.n + ' đột phá ' + after.realm + '! Khai mở ' + effect + '. Chỉ số căn cơ tăng mạnh.');
              if (typeof banner === 'function') banner(after.realm + ' · KHAI MỞ ĐẠO CƠ');
              if (typeof sfx === 'function') sfx('win');
              const toastApi = global.HHLV20 || global.HHLv20;
              if (toastApi && typeof toastApi.showToast === 'function') {
                toastApi.showToast('✦ ĐỘT PHÁ ĐẠI CẢNH GIỚI', h.n + ' · ' + before.realm + ' → ' + after.realm, 'Khai mở: ' + effect);
              }
              try {
                const evoCtx = global.HHLDaoV22?.getHeroContext?.(h.n);
                const evoData = evoCtx?.path?.realms?.[evoCtx.evoRank] || null;
                if (global.HHLCinemaV22 && typeof global.HHLCinemaV22.playRealmBreakthroughCinema === 'function') {
                  global.HHLCinemaV22.playRealmBreakthroughCinema(h, before.tier, after.tier, {
                    statsBefore,
                    statsAfter,
                    effect,
                    evoData
                  });
                }
              } catch (err) {
                console.warn('[HHL DaoTang] Realm cutscene error:', err);
              }
            } else {
              if (typeof msg === 'function') msg(h.n + ' tăng tu vi: ' + after.realm + ' ' + after.phase + ' (' + after.stage + '/9).');
              if (typeof sfx === 'function') sfx('win');
            }
          }
          if (h.lv >= MAX_CULT) h.xp = 0;
        }
      };
      wrappedAddXp.__v24DtWrapped = true;
      global.addXp = wrappedAddXp;
    }

    if (typeof global.resetCultivationBattle === 'function' && !global.resetCultivationBattle.__v24DtWrapped) {
      const baseReset = global.resetCultivationBattle;
      global.resetCultivationBattle = function () {
        const res = baseReset.apply(this, arguments);
        try {
          if (typeof C !== 'undefined' && C) C._dtRuntime = null;
          ensureCombatRuntime();
          if (typeof S !== 'undefined' && S?.party) {
            ensureState(S);
            for (const h of S.party) {
              if (h && h.cur > 0) {
                recalc(h);
                executeCombatTrigger('onBattleStart', { hero: h });
              }
            }
          }
        } catch (e) { console.warn('[HHL DaoTang] battleStart error:', e); }
        return res;
      };
      global.resetCultivationBattle.__v24DtWrapped = true;
    }

    if (typeof global.onCultRoundStart === 'function' && !global.onCultRoundStart.__v24DtWrapped) {
      const baseRound = global.onCultRoundStart;
      global.onCultRoundStart = function () {
        const res = baseRound.apply(this, arguments);
        try {
          resetRoundTriggers();
          if (typeof S !== 'undefined' && S?.party) {
            for (const h of S.party) {
              if (h && h.cur > 0) {
                if ((h.en || 0) >= 80) recordHeroMetric(h, 'max_energy_turns', 1, S);
                executeCombatTrigger('onRoundStart', { hero: h });
              }
            }
          }
        } catch (e) { console.warn('[HHL DaoTang] roundStart error:', e); }
        return res;
      };
      global.onCultRoundStart.__v24DtWrapped = true;
    }

    if (typeof global.hitFoe === 'function' && !global.hitFoe.__v24DtWrapped) {
      const baseHitFoe = global.hitFoe;
      global.hitFoe = function (f, h, m) {
        const hpBefore = f ? f.hp : 0;
        const hadWardOrCharge = !!(f && ((f.ward || 0) > 0 || f.primed || f.intent === 'charge'));
        const toughBefore = f ? (f.tough || 0) : 0;
        const burnBefore = f ? (f.burn || 0) : 0;
        const auraBefore = f ? f.aura : null;
        const isCounterElem = !!(h && f && typeof BEATS !== 'undefined' && BEATS[h.el] === f.e);
        const hadWeakSpot = !!(f && (isCounterElem || f.vuln || f.weak || f.stun || (f.hp / Math.max(1, f.max)) <= 0.35));
        const isLowHp = !!(h && h.max > 0 && (h.cur / h.max) <= 0.6);
        const isSkillOrChain = !!(h && (m >= 0.45 || h._cultAction || h._cultSkill));
        const isHighEnergy = !!(h && ((h.en || 0) >= 80 || h._cultSkill === 'ult'));
        let effM = m;
        try {
          if (h && h.hero && f && typeof S !== 'undefined' && S) {
            const { cappedStats } = computeHeroLoadout(h, S);
            if (cappedStats.penPct > 0) {
              const defFactor = Math.min(0.22, (f.def || 0) / Math.max(120, (f.def || 0) + 180) * (cappedStats.penPct / 30));
              effM = m * (1 + defFactor);
            }
          }
        } catch (_) {}
        const res = baseHitFoe.call(this, f, h, effM);
        try {
          const dealt = Math.max(0, hpBefore - (f ? f.hp : 0));
          if (h && h.hero && f && typeof S !== 'undefined' && S) {
            if (hadWeakSpot) recordHeroMetric(h, 'hits_weakness', 1, S);
            if (hadWardOrCharge || (f.tough !== undefined && f.tough < toughBefore) || f.stun) recordHeroMetric(h, 'shield_breaks', 1, S);
            if (dealt >= Math.round((h.atk || 20) * Math.max(1.15, (m || 1) * 1.25)) || h._cultSkill === 'ult' || h._cultSkill === 'combo') {
              recordHeroMetric(h, 'crits_or_bursts', 1, S);
            }
            if (isLowHp) recordHeroMetric(h, 'low_hp_actions', 1, S);
            if (isSkillOrChain) recordHeroMetric(h, 'skills_chained', 1, S);
            if (isHighEnergy) recordHeroMetric(h, 'max_energy_turns', 1, S);
            if ((f.burn || 0) > burnBefore || (auraBefore && !f.aura)) recordHeroMetric(h, 'elemental_burns', 1, S);
            if (h._cultSkill === 'combo') recordHeroMetric(h, 'resonance_triggers', 1, S);
            executeCombatTrigger('onHit', { hero: h, foe: f, damage: dealt || Math.round(h.atk * m) });
          }
        } catch (e) { console.warn('[HHL DaoTang] hitFoe error:', e); }
        return res;
      };
      global.hitFoe.__v24DtWrapped = true;
    }

    if (typeof global.cultIncomingDamage === 'function' && !global.cultIncomingDamage.__v24DtWrapped) {
      const baseIncoming = global.cultIncomingDamage;
      global.cultIncomingDamage = function (h, f, d, guarded, big) {
        let dmg = baseIncoming.apply(this, arguments);
        try {
          if (h && h.hero) {
            if (typeof S !== 'undefined' && S) {
              if (guarded || (h.cult && (h.cult.shield || 0) > 0)) recordHeroMetric(h, 'guard_absorbs', 1, S);
              if (h.max > 0 && (h.cur / h.max) <= 0.6) recordHeroMetric(h, 'low_hp_actions', 1, S);
            }
            if (guarded) executeCombatTrigger('onGuard', { hero: h, foe: f });
            const ctx = { hero: h, foe: f, incomingDamage: dmg, guarded, big };
            executeCombatTrigger('onDamaged', ctx);
            if (ctx.incomingDamage >= h.cur) {
              executeCombatTrigger('onLethal', ctx);
            }
            dmg = Math.max(0, Math.round(ctx.incomingDamage));
          }
        } catch (e) { console.warn('[HHL DaoTang] incoming error:', e); }
        return dmg;
      };
      global.cultIncomingDamage.__v24DtWrapped = true;
    }

    if (typeof global.heal === 'function' && !global.heal.__v24DtWrapped) {
      const baseHeal = global.heal;
      global.heal = function (t, m, source) {
        let effM = m;
        const healer = source || (typeof S !== 'undefined' && S?.party ? S.party.find(x => x.r === 'Y Tu') : null);
        const beforeHp = t ? t.cur : 0;
        try {
          if (healer && healer.hero && typeof S !== 'undefined' && S) {
            const { cappedStats } = computeHeroLoadout(healer, S);
            if (cappedStats.healPct > 0) effM = m * (1 + cappedStats.healPct / 100);
          }
        } catch (_) {}
        const res = baseHeal.call(this, t, effM, source);
        try {
          if (healer && healer.hero && t) {
            const expected = Math.round((t.max || 100) * effM);
            const actual = Math.max(0, (t.cur || 0) - beforeHp);
            const overheal = Math.max(0, expected - actual);
            if ((actual > 0 || overheal > 0) && typeof S !== 'undefined' && S) {
              recordHeroMetric(healer, 'heals_done', 1, S);
            }
            executeCombatTrigger('onHeal', { hero: healer, target: t, actual, overheal });
          }
        } catch (e) { console.warn('[HHL DaoTang] heal error:', e); }
        return res;
      };
      global.heal.__v24DtWrapped = true;
    }

    if (typeof global.useTactic === 'function' && !global.useTactic.__v24DtWrapped) {
      const baseUseTactic = global.useTactic;
      global.useTactic = function (kind, target) {
        const wasUsed = !!(typeof C !== 'undefined' && C && C.tacticUsed);
        const res = baseUseTactic.apply(this, arguments);
        try {
          if (!wasUsed && typeof C !== 'undefined' && C && C.tacticUsed && typeof S !== 'undefined' && S?.party) {
            for (const h of S.party) {
              if (!h || h.cur <= 0) continue;
              recordHeroMetric(h, 'tactics_used', 1, S);
              if (kind === 'break') recordHeroMetric(h, 'shield_breaks', 1, S);
              if (kind === 'guard') recordHeroMetric(h, 'guard_absorbs', 1, S);
            }
          }
        } catch (e) { console.warn('[HHL DaoTang] useTactic error:', e); }
        return res;
      };
      global.useTactic.__v24DtWrapped = true;
    }

    if (global.HHL_HOOKS && typeof global.HHL_HOOKS.register === 'function') {
      global.HHL_HOOKS.register('onBattleEnd', 'v24-daotang-battle-progress', (ctx) => {
        if (ctx && !ctx.daoTangRewardHandled) {
          ctx.daoTangRewardResult = awardPostBattleDiscovery(ctx.won, ctx.state, ctx.combat);
          ctx.daoTangRewardHandled = true;
        }
      }, 45);
      global.HHL_HOOKS.register('onFloorEnter', 'v24-daotang-floor-sync', (ctx) => {
        if (ctx?.state) {
          ensureState(ctx.state);
          (ctx.state.party || []).forEach(h => { if (typeof recalc === 'function') recalc(h); });
        }
      }, 45);
      global.HHL_HOOKS.register('afterLoad', 'v24-daotang-load-sync', (ctx) => {
        if (ctx?.state) {
          ensureState(ctx.state);
          (ctx.state.party || []).forEach(h => { if (typeof recalc === 'function') recalc(h); });
        }
      }, 45);
    }

    console.info('[HHL DaoTang V26] Engine ready: Nhặt Rương/Quái · 4 Bậc Hoàng–Huyền–Địa–Thiên · Lên Cấp Qua Chiến Đấu & Điều Kiện Đặc Hữu · Đạo Phụ Theo Bí Tịch Sở Hữu.');
  }

  /* --------------------------------------------------------------------------
   * 9. Public API
   * ------------------------------------------------------------------------*/
  global.HHL_DAOTANG = {
    VERSION: 26,
    DATA,
    ensureState,
    ensureHeroDaoTang,
    getVaultOwnedCount,
    computeHeroLoadout,
    getActivePartySynergies,
    canModifyLoadout,
    selectSubDao,
    equipManual,
    unequipManual,
    grantManualOrShard,
    rollQualityForFloor,
    rollManualDrop,
    onChestOpen,
    maxRankForManual,
    recordHeroMetric,
    grantManualCombatExp,
    getBreakthroughStatus,
    breakthroughManual,
    ensureShopStock,
    buyFromShop,
    canBreakthroughRealm,
    tryResolvePendingBreakthrough,
    awardCombatExpForFoeKill,
    awardPostBattleDiscovery,
    executeCombatTrigger,
    getMetaCodex: () => JSON.parse(JSON.stringify(metaCodex)),
    getCombatActivationCounts: () => (typeof C !== 'undefined' && C?._dtRuntime ? { ...C._dtRuntime.activationCounts } : {})
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installHooks, { once: true });
  else installHooks();
})(typeof window !== 'undefined' ? window : globalThis);

/* ============================================================================
 * Hồng Hoang Lộ · V24 — Động Cơ Công Pháp & Đạo Tạng (dao-tang-engine-v24.js)
 *   • Quản lý tiến độ độc lập theo ID cho cả 15 Đạo / 75 Công Pháp / 450 Mốc
 *   • Quy tắc trang bị: Chủ Kinh 100% + 2 Phụ Chương 35% (mốc 2/4/6)
 *                       Đạo Phụ Chủ Kinh 55% (Cộng Minh 1..5) + 1 Phụ Chương 20% (mốc 2/4)
 *   • Phụ tu giới hạn nghiêm ngặt tối đa Cấp 5 (Đạo Giả), không thể Chứng Đạo
 *   • Trần chỉ số tổng hợp chống lạm phát & không cộng trùng nội tại
 *   • Động cơ thực thi chiến đấu dữ liệu-hóa với lớp bảo vệ chống vòng lặp vô hạn
 *   • Cổng đột phá Tu Vi ↔ Chủ Kinh song hành (không mất XP khi chờ đột phá)
 *   • Tương thích 100% với 5 cơ chế căn nguyên V22, Độc Hành và Save cũ V9/V16/V21/V22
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
          version: 24,
          discoveredManuals: raw.discoveredManuals || {},
          peakRanks: raw.peakRanks || {},
          unlockedResonances: raw.unlockedResonances || {},
          totalBreakthroughs: Number(raw.totalBreakthroughs) || 0
        };
      }
    } catch (_) {}
    return { version: 24, discoveredManuals: {}, peakRanks: {}, unlockedResonances: {}, totalBreakthroughs: 0 };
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
   * 2. State Initialization & Save Compatibility
   * ------------------------------------------------------------------------*/
  function heroKeyOf(h) {
    if (!h) return 'Hàn Phong';
    return String(h.heroId || h.n || 'Hàn Phong');
  }

  function heroRealmTier(h) {
    const lv = Math.max(1, Number(h?.lv || h?.cult?.lv || 1));
    return Math.max(0, Math.min(5, Math.floor((lv - 1) / 9)));
  }

  function createManualEntry(unlocked, rank) {
    const r = Math.max(1, Math.min(6, Number(rank) || 1));
    const req = DATA.getRankInfo(r);
    return {
      unlocked: !!unlocked,
      shards: 0,
      rank: unlocked ? r : 0,
      enlightenment: unlocked ? req.enlightenment : 0,
      mastery: unlocked ? req.mastery : 0,
      proofs: unlocked ? req.proofs : 0,
      trialsDone: unlocked && r > 1 ? Array.from({ length: r - 1 }, (_, i) => i + 2) : []
    };
  }

  function ensureHeroDaoTang(h, state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st) return null;
    if (!st.daoTang || typeof st.daoTang !== 'object') {
      st.daoTang = { version: 24, heroes: {}, history: [], practiceFloor: {}, shopFloor: -1, shopStock: [] };
    }
    if (!st.daoTang.heroes || typeof st.daoTang.heroes !== 'object') st.daoTang.heroes = {};
    if (!Array.isArray(st.daoTang.history)) st.daoTang.history = [];
    if (!st.daoTang.practiceFloor || typeof st.daoTang.practiceFloor !== 'object') st.daoTang.practiceFloor = {};

    const key = heroKeyOf(h);
    const rootDaoId = DATA.ROOT_DAO_BY_HERO[key] || 'thanh_lien_kiem';
    const rootManuals = DATA.MANUALS_BY_DAO[rootDaoId] || [];
    const starterManual = rootManuals[0];
    const minRankForRealm = Math.max(1, Math.min(6, heroRealmTier(h) + 1));

    let hd = st.daoTang.heroes[key];
    if (!hd || typeof hd !== 'object') {
      hd = {
        heroId: key,
        rootDaoId,
        subDaoId: null,
        mainManualId: starterManual ? starterManual.id : null,
        subManualIds: [],
        subDaoMainId: null,
        subDaoSubId: null,
        manuals: {}
      };
      st.daoTang.heroes[key] = hd;
    }

    hd.rootDaoId = rootDaoId;
    if (!hd.manuals || typeof hd.manuals !== 'object') hd.manuals = {};
    if (!Array.isArray(hd.subManualIds)) hd.subManualIds = [];

    // Ensure starter Bản Nguyên Kinh is ALWAYS unlocked & synced to existing realm for old saves/recruits
    if (starterManual) {
      const existing = hd.manuals[starterManual.id];
      if (!existing || !existing.unlocked) {
        hd.manuals[starterManual.id] = createManualEntry(true, minRankForRealm);
        recordMetaDiscovery(starterManual.id, minRankForRealm);
      } else if (existing.rank < minRankForRealm && (!hd.mainManualId || hd.mainManualId === starterManual.id)) {
        // Only elevate automatically if legacy/recruit hero already entered at a higher realm
        const anyRootMeets = rootManuals.some(m => (hd.manuals[m.id]?.rank || 0) >= minRankForRealm);
        if (!anyRootMeets) {
          const req = DATA.getRankInfo(minRankForRealm);
          existing.rank = minRankForRealm;
          existing.enlightenment = Math.max(existing.enlightenment || 0, req.enlightenment);
          existing.mastery = Math.max(existing.mastery || 0, req.mastery);
          existing.proofs = Math.max(existing.proofs || 0, req.proofs);
        }
      }
      if (!hd.mainManualId || !DATA.MANUAL_BY_ID[hd.mainManualId] || DATA.MANUAL_BY_ID[hd.mainManualId].daoId !== rootDaoId) {
        hd.mainManualId = starterManual.id;
      }
    }

    // Sanitize all manual progress entries & strictly enforce sub-Dao rank <= 5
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
      entry.enlightenment = Math.max(0, Math.min(1000, Math.floor(Number(entry.enlightenment) || 0)));
      entry.mastery = Math.max(0, Math.min(1000, Math.floor(Number(entry.mastery) || 0)));
      entry.proofs = Math.max(0, Math.min(6, Math.floor(Number(entry.proofs) || 0)));
      if (!Array.isArray(entry.trialsDone)) entry.trialsDone = [];
    }

    // Sanitize equipped slots (no duplicates, must be unlocked & belong to correct Dao)
    const isValidSlot = (mid, daoId) => {
      const m = DATA.MANUAL_BY_ID[mid];
      return !!(m && m.daoId === daoId && hd.manuals[mid]?.unlocked);
    };
    if (!isValidSlot(hd.mainManualId, rootDaoId) && starterManual) {
      hd.mainManualId = starterManual.id;
    }
    hd.subManualIds = Array.from(new Set(hd.subManualIds.filter(id => id !== hd.mainManualId && isValidSlot(id, rootDaoId)))).slice(0, DATA.EQUIP_RULES.mainDaoMaxSubs);

    if (hd.subDaoId) {
      const subDao = DATA.DAO_BY_ID[hd.subDaoId];
      if (!subDao || subDao.kind !== 'free') {
        hd.subDaoId = null;
        hd.subDaoMainId = null;
        hd.subDaoSubId = null;
      } else {
        if (!isValidSlot(hd.subDaoMainId, hd.subDaoId)) {
          const firstOwned = (DATA.MANUALS_BY_DAO[hd.subDaoId] || []).find(m => hd.manuals[m.id]?.unlocked);
          hd.subDaoMainId = firstOwned ? firstOwned.id : null;
        }
        if (hd.subDaoSubId === hd.subDaoMainId || !isValidSlot(hd.subDaoSubId, hd.subDaoId)) {
          hd.subDaoSubId = null;
        }
      }
    } else {
      hd.subDaoMainId = null;
      hd.subDaoSubId = null;
    }

    return hd;
  }

  function ensureState(state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st) return null;
    for (const h of [...(st.party || []), ...(st.reserve || [])]) {
      if (h) ensureHeroDaoTang(h, st);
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

  /* --------------------------------------------------------------------------
   * 3. Stat Aggregation, Caps, Deduplication & Before/After Preview
   * ------------------------------------------------------------------------*/
  function emptyStats() {
    const o = {};
    for (const k of STAT_KEYS) o[k] = 0;
    return o;
  }

  function sumManualStatsUpTo(manual, rank, mult) {
    const out = emptyStats();
    if (!manual || !rank) return out;
    const maxR = Math.max(0, Math.min(manual.levels.length, rank));
    for (let i = 0; i < maxR; i++) {
      const st = manual.levels[i].stats;
      for (const k of Object.keys(st)) {
        if (k in out) out[k] += st[k] * mult;
      }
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

    // Optional preview override: { manualId, rank } or { subDaoId } or { mainManualId, subManualIds, subDaoMainId, subDaoSubId }
    const ov = previewOverride || {};
    const mainManualId = ov.mainManualId !== undefined ? ov.mainManualId : hd.mainManualId;
    const subManualIds = ov.subManualIds !== undefined ? ov.subManualIds : hd.subManualIds;
    const subDaoId = ov.subDaoId !== undefined ? ov.subDaoId : hd.subDaoId;
    const subDaoMainId = ov.subDaoMainId !== undefined ? ov.subDaoMainId : hd.subDaoMainId;
    const subDaoSubId = ov.subDaoSubId !== undefined ? ov.subDaoSubId : hd.subDaoSubId;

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
      addStats(rawStats, sumManualStatsUpTo(m, rank, statMult));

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
          daoId: m.daoId,
          slotLabel,
          rank: lv.rank,
          rankName: DATA.getRankInfo(lv.rank).name,
          name: lv.passiveName,
          desc: lv.passiveDesc,
          fx: lv.fx,
          powerScale: statMult >= 0.9 ? 1.0 : statMult >= 0.5 ? 0.75 : 0.55
        });
      }
    };

    // Chủ Tu: 1 Bản Mệnh Chủ Kinh (100%, all passives) + 2 Phụ Chương (35%, ranks 2/4/6)
    applyManualSlot(mainManualId, DATA.EQUIP_RULES.mainDaoMainStatMult, null, 'Chủ Kinh (100%)', false);
    for (const sid of (subManualIds || []).slice(0, DATA.EQUIP_RULES.mainDaoMaxSubs)) {
      applyManualSlot(sid, DATA.EQUIP_RULES.mainDaoSubStatMult, DATA.EQUIP_RULES.mainDaoSubPassiveRanks, 'Phụ Chương (35%)', false);
    }

    // Phụ Tu: 1 Chủ Kinh đạo phụ (55%, Cộng Minh) + 1 Phụ Chương đạo phụ (20%, ranks 2/4)
    let activeResonance = null;
    if (subDaoId) {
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
   * 4. Equip, Sub-Dao Selection, Synthesis & Breakthrough Actions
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

  function selectSubDao(h, freeDaoId, state) {
    if (!canModifyLoadout()) return { ok: false, reason: 'Không thể đổi Đạo Phụ khi đang giao chiến!' };
    const st = state || (typeof S !== 'undefined' ? S : null);
    const dao = DATA.DAO_BY_ID[freeDaoId];
    if (!dao || dao.kind !== 'free') return { ok: false, reason: 'Đạo Phụ không hợp lệ.' };
    const hd = ensureHeroDaoTang(h, st);
    if (!hd) return { ok: false, reason: 'Thiếu dữ liệu nhân vật.' };

    hd.subDaoId = freeDaoId;
    const manuals = DATA.MANUALS_BY_DAO[freeDaoId] || [];
    const starter = manuals[0];
    // Auto-unlock starter Bản Nguyên Kinh of chosen Free Dao at Đại Sư (1/5) so player gets immediate Resonance!
    if (starter) {
      if (!hd.manuals[starter.id] || !hd.manuals[starter.id].unlocked) {
        hd.manuals[starter.id] = createManualEntry(true, 1);
        recordMetaDiscovery(starter.id, 1);
      }
      hd.subDaoMainId = starter.id;
    }
    const secondOwned = manuals.find(m => m.id !== hd.subDaoMainId && hd.manuals[m.id]?.unlocked);
    hd.subDaoSubId = secondOwned ? secondOwned.id : null;

    const res = DATA.getResonance(hd.rootDaoId, freeDaoId);
    if (res) recordMetaResonance(res.id, hd.manuals[hd.subDaoMainId]?.rank || 1);
    logHistory(st, heroKeyOf(h) + ' khai mở Đạo Phụ: ' + dao.name + (res ? (' · Cộng Minh ' + res.name) : '') + '.');
    refreshHeroStats(h);
    return { ok: true, dao, resonance: res };
  }

  function equipManual(h, manualId, slotType, state) {
    if (!canModifyLoadout()) return { ok: false, reason: 'Không thể đổi công pháp trong lúc chiến đấu!' };
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m) return { ok: false, reason: 'Công pháp không tồn tại.' };
    if (!hd.manuals[manualId]?.unlocked) return { ok: false, reason: 'Chưa lĩnh hội công pháp này.' };

    if (m.daoId === hd.rootDaoId) {
      if (slotType === 'main') {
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
      }
    } else if (m.daoId === hd.subDaoId) {
      if (slotType === 'subDaoMain') {
        const old = hd.subDaoMainId;
        hd.subDaoMainId = manualId;
        if (hd.subDaoSubId === manualId) hd.subDaoSubId = old && old !== manualId ? old : null;
      } else if (slotType === 'subDaoSub') {
        if (hd.subDaoMainId === manualId) return { ok: false, reason: 'Công pháp đang làm Chủ Kinh Đạo Phụ.' };
        hd.subDaoSubId = hd.subDaoSubId === manualId ? null : manualId;
      }
    } else {
      return { ok: false, reason: 'Hãy chọn ' + (DATA.DAO_BY_ID[m.daoId]?.name || 'Đạo này') + ' làm Đạo Phụ trước khi trang bị.' };
    }

    // Swapping NEVER erases progress; check if pending cultivation breakthrough can now resolve!
    refreshHeroStats(h);
    tryResolvePendingBreakthrough(h);
    return { ok: true };
  }

  function grantManualOrShard(h, manualId, amount, state, fullUnlock) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m) return { ok: false };
    const q = DATA.QUALITIES[m.quality] || DATA.QUALITIES.hoang;
    let entry = hd.manuals[manualId];
    if (!entry) {
      entry = createManualEntry(false, 0);
      hd.manuals[manualId] = entry;
    }
    if (entry.unlocked) {
      // Duplicate scroll grants Enlightenment + Mastery!
      const gain = 45 * (amount || 1);
      entry.enlightenment = Math.min(1000, entry.enlightenment + gain);
      entry.mastery = Math.min(1000, entry.mastery + gain);
      return { ok: true, convertedToXp: gain, manual: m };
    }
    if (fullUnlock) {
      entry.unlocked = true;
      entry.rank = 1;
      entry.shards = 0;
      recordMetaDiscovery(manualId, 1);
      logHistory(st, heroKeyOf(h) + ' thu được toàn bản ' + m.name + ' (' + q.name + ' cấp).');
      return { ok: true, unlocked: true, manual: m };
    }
    entry.shards += Math.max(1, amount || 1);
    if (entry.shards >= q.shards) {
      entry.shards -= q.shards;
      entry.unlocked = true;
      entry.rank = 1;
      recordMetaDiscovery(manualId, 1);
      logHistory(st, heroKeyOf(h) + ' ghép trọn tàn quyển mở khóa ' + m.name + '!');
      return { ok: true, unlocked: true, synthesized: true, manual: m };
    }
    return { ok: true, shards: entry.shards, needed: q.shards, manual: m };
  }

  function maxRankForManual(h, manualId, state) {
    const hd = ensureHeroDaoTang(h, state);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m) return 1;
    // Free Daos strictly cap at rank 5 (Đạo Giả).
    if (m.daoId !== hd.rootDaoId) return DATA.MAX_SUB_DAO_RANK;
    // Root Dao manuals can reach rank 6 (Chứng Đạo) when set as Bản Mệnh Chủ Kinh (or if already 6).
    const curRank = hd.manuals[manualId]?.rank || 0;
    if (hd.mainManualId === manualId || curRank >= 6) return 6;
    return DATA.MAX_SUB_DAO_RANK;
  }

  function getBreakthroughStatus(h, manualId, state) {
    const hd = ensureHeroDaoTang(h, state);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m) return { canBreak: false, reason: 'Không tìm thấy công pháp.' };
    const entry = hd.manuals[manualId];
    if (!entry || !entry.unlocked) return { canBreak: false, reason: 'Chưa mở khóa công pháp này.' };
    const maxR = maxRankForManual(h, manualId, state);
    if (entry.rank >= maxR) {
      const capReason = m.daoId !== hd.rootDaoId
        ? 'Đạo Phụ đã đạt giới hạn tối đa: Đạo Giả (Cấp 5/5).'
        : (hd.mainManualId !== manualId
          ? 'Đặt làm Bản Mệnh Chủ Kinh để tiếp tục tu lên Chứng Đạo (Cấp 6).'
          : 'Đã đạt cảnh giới tối thượng: Chứng Đạo (Cấp 6/6)!');
      return { canBreak: false, maxed: true, maxRank: maxR, reason: capReason };
    }
    const nextRank = entry.rank + 1;
    const req = DATA.getRankInfo(nextRank);
    const nextLv = m.levels[nextRank - 1];
    const missing = [];
    if (entry.enlightenment < req.enlightenment) missing.push('Độ lĩnh ngộ ' + entry.enlightenment + '/' + req.enlightenment);
    if (entry.mastery < req.mastery) missing.push('Độ vận hành ' + entry.mastery + '/' + req.mastery);
    if (entry.proofs < req.proofs) missing.push('Đạo chứng ' + entry.proofs + '/' + req.proofs);
    return {
      canBreak: missing.length === 0,
      nextRank,
      req,
      nextLevel: nextLv,
      missing,
      maxRank: maxR,
      reason: missing.length ? ('Còn thiếu: ' + missing.join(' · ')) : ('Đủ điều kiện vượt ' + req.trial + ' lên ' + req.name + '!')
    };
  }

  function breakthroughManual(h, manualId, state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    const status = getBreakthroughStatus(h, manualId, st);
    if (!status.canBreak) return { ok: false, reason: status.reason };
    const hd = ensureHeroDaoTang(h, st);
    const m = DATA.MANUAL_BY_ID[manualId];
    const entry = hd.manuals[manualId];

    entry.rank = status.nextRank;
    if (!entry.trialsDone.includes(status.nextRank)) entry.trialsDone.push(status.nextRank);
    recordMetaDiscovery(manualId, entry.rank);
    metaCodex.totalBreakthroughs++;
    saveMetaCodex();

    if (hd.subDaoMainId === manualId && hd.subDaoId) {
      const res = DATA.getResonance(hd.rootDaoId, hd.subDaoId);
      if (res) recordMetaResonance(res.id, entry.rank);
    }

    const rInfo = DATA.getRankInfo(entry.rank);
    const lvInfo = m.levels[entry.rank - 1];
    logHistory(st, heroKeyOf(h) + ' đột phá ' + m.name + ' lên ' + rInfo.name + ' (' + rInfo.stageLabel + ') · Khai mở ' + lvInfo.passiveName + '!');
    if (typeof msg === 'function') msg('📜 ' + heroKeyOf(h) + ' đột phá ' + m.name + ' đạt ' + rInfo.name + '! Khai mở nội tại: ' + lvInfo.passiveName + '.');
    if (typeof sfx === 'function') try { sfx('win'); } catch (_) {}
    if (global.HHLv20 && typeof global.HHLv20.showToast === 'function') {
      global.HHLv20.showToast('📜 ĐỘT PHÁ CÔNG PHÁP · ' + rInfo.name.toUpperCase(), m.name + ' (' + entry.rank + '/6)', 'Khai mở: ' + lvInfo.passiveName);
    }

    refreshHeroStats(h);
    const realmAdvanced = tryResolvePendingBreakthrough(h);
    return { ok: true, newRank: entry.rank, rankInfo: rInfo, levelInfo: lvInfo, realmAdvanced };
  }

  function addManualProgress(h, manualId, enlGain, mastGain, proofGain, state) {
    const hd = ensureHeroDaoTang(h, state);
    if (!hd || !manualId) return false;
    const entry = hd.manuals[manualId];
    if (!entry || !entry.unlocked) return false;
    const maxR = maxRankForManual(h, manualId, state);
    const maxCap = DATA.getRankInfo(maxR).enlightenment || 1000;
    entry.enlightenment = Math.min(maxCap, entry.enlightenment + Math.max(0, Math.round(enlGain || 0)));
    entry.mastery = Math.min(maxCap, entry.mastery + Math.max(0, Math.round(mastGain || 0)));
    if (proofGain > 0) entry.proofs = Math.min(maxR, entry.proofs + proofGain);
    return true;
  }

  function practiceManual(h, manualId, state) {
    if (!canModifyLoadout()) return { ok: false, reason: 'Không thể tĩnh tâm diễn luyện trong lúc chiến đấu!' };
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m || !hd.manuals[manualId]?.unlocked) return { ok: false, reason: 'Chưa sở hữu công pháp này.' };
    const maxR = maxRankForManual(h, manualId, st);
    const entry = hd.manuals[manualId];
    if (entry.rank >= maxR) return { ok: false, reason: 'Công pháp đã đạt giới hạn cấp tối đa.' };

    const floorKey = heroKeyOf(h) + '@' + (st.floor || 1);
    const freeUsed = !!st.daoTang.practiceFloor[floorKey];
    const goldCost = freeUsed ? 22 : 0;
    if (goldCost > 0 && (st.gold || 0) < goldCost) {
      return { ok: false, reason: 'Cần ' + goldCost + ' Linh thạch để diễn luyện thêm ở tầng này (mỗi tầng có 1 lần tĩnh tâm miễn phí).' };
    }
    if (goldCost > 0) st.gold -= goldCost;
    st.daoTang.practiceFloor[floorKey] = true;

    const gainE = 55;
    const gainM = 55;
    const nextReq = DATA.getRankInfo(entry.rank + 1);
    const giveProof = entry.proofs < nextReq.proofs && entry.enlightenment + gainE >= nextReq.enlightenment * 0.7 ? 1 : 0;
    addManualProgress(h, manualId, gainE, gainM, giveProof, st);
    logHistory(st, heroKeyOf(h) + ' diễn luyện ' + m.name + ': +' + gainE + ' Lĩnh ngộ, +' + gainM + ' Vận hành' + (giveProof ? ', +1 Đạo chứng' : '') + '.');
    refreshHeroStats(h);
    return { ok: true, gainE, gainM, giveProof, goldCost };
  }

  function completeTrial(h, manualId, bonusProof, state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    const hd = ensureHeroDaoTang(h, st);
    const m = DATA.MANUAL_BY_ID[manualId];
    if (!hd || !m || !hd.manuals[manualId]?.unlocked) return { ok: false, reason: 'Chưa sở hữu công pháp.' };
    const entry = hd.manuals[manualId];
    const maxR = maxRankForManual(h, manualId, st);
    if (entry.rank >= maxR) return { ok: false, reason: 'Đã đạt cấp tối đa.' };
    const nextReq = DATA.getRankInfo(entry.rank + 1);
    const gainE = Math.max(45, Math.ceil((nextReq.enlightenment - entry.enlightenment) * 0.55));
    const gainM = Math.max(45, Math.ceil((nextReq.mastery - entry.mastery) * 0.55));
    addManualProgress(h, manualId, gainE, gainM, bonusProof ? 1 : 0, st);
    logHistory(st, heroKeyOf(h) + ' vượt ' + nextReq.trial + ' cho ' + m.name + ' (+1 Đạo chứng).');
    refreshHeroStats(h);
    return { ok: true, gainE, gainM, proofs: entry.proofs };
  }

  /* --------------------------------------------------------------------------
   * 5. Secret Shop (Tàng Kinh Bí Các) & World Discovery Drops
   * ------------------------------------------------------------------------*/
  function ensureShopStock(state) {
    const st = state || (typeof S !== 'undefined' ? S : null);
    if (!st?.daoTang) return [];
    const fl = st.floor || 1;
    if (st.daoTang.shopFloor === fl && Array.isArray(st.daoTang.shopStock) && st.daoTang.shopStock.length) {
      return st.daoTang.shopStock;
    }
    // Deterministic floor-based rotation featuring both Root Dao manuals & Free Dao scrolls
    const seed = ((st.v9?.seed || 1337) ^ (fl * 2654435761)) >>> 0;
    const lead = st.party?.[0];
    const rootDaoId = lead ? (DATA.ROOT_DAO_BY_HERO[heroKeyOf(lead)] || 'thanh_lien_kiem') : 'thanh_lien_kiem';
    const rootPool = (DATA.MANUALS_BY_DAO[rootDaoId] || []).slice(1);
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

  function awardPostBattleDiscovery(won, state, combat) {
    if (!won || !state || !Array.isArray(state.party)) return;
    const hadBoss = !!(combat && Array.isArray(combat.foes) && combat.foes.some(f => f && f.boss));
    const hadElite = !!(combat && Array.isArray(combat.foes) && combat.foes.some(f => f && f.elite));
    const baseEnl = hadBoss ? 85 : hadElite ? 45 : 30;
    const baseMast = hadBoss ? 85 : hadElite ? 45 : 30;
    const proofGain = hadBoss ? 1 : 0;

    for (const h of state.party) {
      if (!h || h.cur <= 0) continue;
      const hd = ensureHeroDaoTang(h, state);
      if (!hd) continue;
      // Grant progress to equipped Chủ Kinh, Phụ Chương, and Đạo Phụ!
      addManualProgress(h, hd.mainManualId, baseEnl, baseMast, proofGain, state);
      for (const sid of hd.subManualIds) addManualProgress(h, sid, Math.round(baseEnl * 0.65), Math.round(baseMast * 0.65), 0, state);
      if (hd.subDaoMainId) addManualProgress(h, hd.subDaoMainId, Math.round(baseEnl * 0.8), Math.round(baseMast * 0.8), proofGain, state);
      if (hd.subDaoSubId) addManualProgress(h, hd.subDaoSubId, Math.round(baseEnl * 0.5), Math.round(baseMast * 0.5), 0, state);
    }

    // Drop manual / tàn quyển on Boss or Elite victories (or every 3rd normal fight)
    const battlesWon = state.runStats?.battlesWon || 1;
    const lead = state.party[0];
    if (lead && (hadBoss || hadElite || battlesWon % 2 === 0)) {
      const hd = ensureHeroDaoTang(lead, state);
      const lockedOwn = (DATA.MANUALS_BY_DAO[hd.rootDaoId] || []).filter(m => !hd.manuals[m.id]?.unlocked);
      const lockedSub = hd.subDaoId ? (DATA.MANUALS_BY_DAO[hd.subDaoId] || []).filter(m => !hd.manuals[m.id]?.unlocked) : [];
      const lockedFree = DATA.MANUALS.filter(m => DATA.DAO_BY_ID[m.daoId]?.kind === 'free' && !hd.manuals[m.id]?.unlocked);
      const pool = hadBoss && lockedOwn.length ? lockedOwn : (lockedSub.length ? lockedSub : (lockedOwn.length ? lockedOwn : lockedFree));
      if (pool.length) {
        const pick = pool[(battlesWon + (state.floor || 1)) % pool.length];
        const dropRes = grantManualOrShard(lead, pick.id, hadBoss ? 2 : 1, state, hadBoss);
        if (typeof msg === 'function') {
          if (dropRes.unlocked) msg('📜 Truyền thừa hiển linh! ' + heroKeyOf(lead) + ' lĩnh hội công pháp mới: ' + pick.name + '!');
          else if (dropRes.shards) msg('📜 Thu được Tàn Quyển ' + pick.name + ' (' + dropRes.shards + '/' + dropRes.needed + ').');
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 6. Cultivation Breakthrough Gate (Tu Vi ↔ Chủ Kinh song hành)
   * ------------------------------------------------------------------------*/
  function canBreakthroughRealm(h, nextTier, state) {
    const reqRank = Math.max(1, Math.min(6, nextTier + 1));
    const hd = ensureHeroDaoTang(h, state);
    if (!hd || !hd.mainManualId) return { ok: true, currentRank: reqRank, requiredRank: reqRank };
    const curRank = hd.manuals[hd.mainManualId]?.rank || 1;
    const reqInfo = DATA.getRankInfo(reqRank);
    const mainM = DATA.MANUAL_BY_ID[hd.mainManualId];
    return {
      ok: curRank >= reqRank,
      currentRank: curRank,
      requiredRank: reqRank,
      requiredRankName: reqInfo.name,
      mainManualName: mainM ? mainM.name : 'Bản Mệnh Chủ Kinh',
      nextRealmName: reqInfo.realmName
    };
  }

  function tryResolvePendingBreakthrough(h) {
    if (!h || typeof need !== 'function' || typeof cultInfo !== 'function' || typeof MAX_CULT === 'undefined') return false;
    if (h.lv >= MAX_CULT || h.xp < need(h.lv)) return false;
    const before = cultInfo(h.lv);
    const next = cultInfo(h.lv + 1);
    if (next.tier > before.tier) {
      const check = canBreakthroughRealm(h, next.tier);
      if (!check.ok) return false;
    }
    h._dtBlockedRealm = null;
    if (typeof addXp === 'function') addXp(0);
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
    // Strict anti-infinite-loop rule: secondary effects NEVER trigger recursive secondary effects!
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

    // Passive energy efficiency & resonance Tier 1-2 resource boost on hit/heal
    if (triggerName === 'onHit' && loadout.activeResonance && loadout.activeResonance.activeTier >= 1) {
      withGuard('res_en:' + loadout.activeResonance.id, hName, '1/vòng', () => {
        const gain = loadout.activeResonance.activeTier >= 2 ? 5 : 3;
        h.en = Math.min(100, (h.en || 0) + gain);
        return true;
      });
    }

    for (const item of items) {
      const fx = item.fx;
      const val = (Number(fx.value) || 0) * (item.scale || 1);
      withGuard(item.id, hName, fx.cap || '1/vòng', () => {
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
            const burst = Math.max(2, Math.round(h.atk * Math.min(0.65, val * (0.65 + cnt * 0.25))));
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
            const extra = Math.max(2, Math.round(h.atk * Math.min(0.45, val)));
            if (typeof dmgFoe === 'function') dmgFoe(target, extra, '');
            if (typeof msg === 'function') msg('✦ [' + item.label + '] Truy kích phụ ' + target.n + ' gây ' + extra + ' sát thương.');
            return true;
          }
          case 'splash_dmg': {
            const others = (C.foes || []).filter(x => x !== f && alive(x));
            if (!others.length) return false;
            const sub = others[0];
            const extra = Math.max(2, Math.round((ctx.damage || h.atk) * Math.min(0.35, val)));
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
            const sh = heroShieldAdd(h, h.max * Math.min(0.14, val));
            if (sh > 0 && typeof msg === 'function') msg('🛡 [' + item.label + '] ' + h.n + ' nhận ' + sh + ' Linh Thuẫn.');
            return sh > 0;
          }
          case 'shield_ally_low': {
            if (typeof S === 'undefined' || !S?.party) return false;
            const ally = S.party.filter(x => x && x.cur > 0).sort((a, b) => (a.cur / a.max) - (b.cur / b.max))[0];
            if (!ally) return false;
            const sh = heroShieldAdd(ally, ally.max * Math.min(0.14, val));
            if (sh > 0 && typeof msg === 'function') msg('🛡 [' + item.label + '] Hộ mệnh ' + ally.n + ' (+' + sh + ' Linh Thuẫn).');
            return sh > 0;
          }
          case 'riposte_dmg': {
            if (!f || !alive(f) || h.cur <= 0) return false;
            const rip = Math.max(2, Math.round((h.atk * 0.65 + h.def * 0.55) * Math.min(0.55, val)));
            if (typeof dmgFoe === 'function') dmgFoe(f, rip, 'crit');
            if (typeof msg === 'function') msg('⚔ [' + item.label + '] ' + h.n + ' phản chấn ' + f.n + ' gây ' + rip + ' sát thương!');
            return true;
          }
          case 'regen_round': {
            if (h.cur <= 0 || h.cur >= h.max) return false;
            const rec = Math.max(1, Math.round(h.max * Math.min(0.08, val)));
            h.cur = Math.min(h.max, h.cur + rec);
            if (typeof pop === 'function' && typeof S !== 'undefined' && S?.party) {
              const idx = S.party.indexOf(h);
              if (idx >= 0) pop('h', idx, '+' + rec, 'heal');
            }
            return true;
          }
          case 'overheal_shield': {
            if (!ctx.overheal || ctx.overheal <= 0 || !ctx.target) return false;
            const sh = heroShieldAdd(ctx.target, ctx.overheal * Math.min(0.55, val));
            return sh > 0;
          }
          case 'dodge_phase': {
            if (typeof ctx.incomingDamage !== 'number' || ctx.incomingDamage <= 0) return false;
            const dodgeChance = Math.min(0.28, val + (loadout.cappedStats.dodgePct || 0) / 100);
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
            const safeFloor = Math.max(1, Math.round(h.max * Math.min(0.20, val)));
            ctx.incomingDamage = Math.max(0, h.cur - safeFloor);
            heroShieldAdd(h, h.max * 0.12);
            h.en = Math.min(100, (h.en || 0) + 25);
            if (typeof msg === 'function') msg('✦ [' + item.label + '] Cứu mạng chí tử! ' + h.n + ' giữ vững sinh mệnh và bùng phát Linh Thuẫn!');
            return true;
          }
          case 'team_buff': {
            if (typeof setTeamFormationBuff === 'function') {
              setTeamFormationBuff({ turns: 1, damage: Math.min(0.14, val), guard: Math.min(0.10, val * 0.6), spd: 4 });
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
              dmgFoe(f, Math.max(1, Math.round((ctx.damage || h.atk) * Math.min(0.14, val))), '');
            }
            return true;
          }
          case 'ultimate_rule': {
            heroShieldAdd(h, h.max * 0.08);
            h.en = Math.min(100, (h.en || 0) + 18);
            if (typeof msg === 'function') msg('👑 [' + item.label + '] Khai mở Chứng Đạo Quy Luật cho ' + h.n + '!');
            return true;
          }
          default:
            return false;
        }
      });
    }
    return ctx;
  }

  /* --------------------------------------------------------------------------
   * 8. Hook Installation (calcStats, affv, addXp, Combat Hooks, HHL_HOOKS)
   * ------------------------------------------------------------------------*/
  function installHooks() {
    // 8.1 Wrap calcStats so Công Pháp capped stats apply cleanly & idempotently in combat + UI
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

    // 8.2 Wrap affv so crit / dmgRed / energy efficiency from Công Pháp work directly in combat!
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

    // 8.3 Wrap addXp to enforce Tu Vi ↔ Công Pháp breakthrough alignment (no lost XP!)
    if (typeof global.addXp === 'function' && !global.addXp.__v24DtWrapped) {
      const wrappedAddXp = function (x) {
        if (typeof S === 'undefined' || !S?.party) return;
        for (const h of S.party) {
          if (!h || h.cur <= 0) continue;
          h.xp = (h.xp || 0) + (x || 0);
          while (h.lv < MAX_CULT && h.xp >= need(h.lv)) {
            const before = cultInfo(h.lv);
            const nextInfo = cultInfo(h.lv + 1);
            // Crossing to next Đại Cảnh Giới requires Chủ Kinh rank >= nextInfo.tier + 1!
            if (nextInfo.tier > before.tier) {
              const gate = canBreakthroughRealm(h, nextInfo.tier, S);
              if (!gate.ok) {
                h.xp = need(h.lv); // Preserve 100% XP!
                const alreadyNotified = h._dtBlockedRealm && h._dtBlockedRealm.nextTier === nextInfo.tier;
                h._dtBlockedRealm = {
                  nextTier: nextInfo.tier,
                  nextRealm: nextInfo.realm,
                  requiredRank: gate.requiredRank,
                  requiredRankName: gate.requiredRankName,
                  mainManualName: gate.mainManualName
                };
                if (!alreadyNotified) {
                  if (typeof msg === 'function') {
                    msg('📜 ' + h.n + ' đã viên mãn ' + before.realm + '! Cần nâng ' + gate.mainManualName + ' lên ' + gate.requiredRankName + ' tại Đạo Tạng để đột phá ' + nextInfo.realm + '.');
                  }
                  if (global.HHLv20 && typeof global.HHLv20.showToast === 'function') {
                    global.HHLv20.showToast('📜 CỔNG ĐỘT PHÁ ĐẠO TẠNG', h.n + ' chờ đột phá ' + nextInfo.realm, 'Cần ' + gate.mainManualName + ' đạt ' + gate.requiredRankName + ' (XP đã được giữ nguyên).');
                  }
                }
                break;
              }
            }
            h._dtBlockedRealm = null;
            h.xp -= need(h.lv);
            h.lv++;
            const after = cultInfo(h.lv);
            recalc(h);
            h.cur = Math.min(h.max, h.cur + Math.round(h.max * (after.tier > before.tier ? 0.32 : 0.16)));
            if (after.tier > before.tier) {
              const step = typeof CULT_MILESTONES !== 'undefined' ? CULT_MILESTONES[after.tier] : null;
              const effect = step ? (step.theme[h.r] || step.theme['Mặc định']) : 'Thăng hoa Lục Đạo';
              if (typeof msg === 'function') msg(h.n + ' đột phá ' + after.realm + '! Khai mở ' + effect + '. Chỉ số căn cơ tăng mạnh.');
              if (typeof banner === 'function') banner(after.realm + ' · KHAI MỞ ĐẠO CƠ');
              if (typeof sfx === 'function') sfx('win');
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

    // 8.4 Combat hooks — Battle start, Round start, Hit, Incoming Damage, Heal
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
              if (h && h.cur > 0) executeCombatTrigger('onRoundStart', { hero: h });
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
        // Apply armor penetration bonus cleanly as a small multiplier boost against high-DEF targets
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
          if (h && h.hero && f) {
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
            executeCombatTrigger('onHeal', { hero: healer, target: t, actual, overheal });
          }
        } catch (e) { console.warn('[HHL DaoTang] heal error:', e); }
        return res;
      };
      global.heal.__v24DtWrapped = true;
    }

    // 8.5 Central HHL_HOOKS subscribers (Battle End, Floor Enter, Party Sync, Save/Load)
    if (global.HHL_HOOKS && typeof global.HHL_HOOKS.register === 'function') {
      global.HHL_HOOKS.register('onBattleEnd', 'v24-daotang-battle-progress', (ctx) => {
        awardPostBattleDiscovery(ctx.won, ctx.state, ctx.combat);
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

    console.info('[HHL DaoTang V24] Engine ready: 15 Daos · 75 Manuals · 450 Tiers · 50 Resonances · Anti-loop Guard active.');
  }

  /* --------------------------------------------------------------------------
   * 9. Public API
   * ------------------------------------------------------------------------*/
  global.HHL_DAOTANG = {
    VERSION: 24,
    DATA,
    ensureState,
    ensureHeroDaoTang,
    computeHeroLoadout,
    getActivePartySynergies,
    canModifyLoadout,
    selectSubDao,
    equipManual,
    grantManualOrShard,
    maxRankForManual,
    getBreakthroughStatus,
    breakthroughManual,
    addManualProgress,
    practiceManual,
    completeTrial,
    ensureShopStock,
    buyFromShop,
    canBreakthroughRealm,
    tryResolvePendingBreakthrough,
    awardPostBattleDiscovery,
    executeCombatTrigger,
    getMetaCodex: () => JSON.parse(JSON.stringify(metaCodex)),
    getCombatActivationCounts: () => (typeof C !== 'undefined' && C?._dtRuntime ? { ...C._dtRuntime.activationCounts } : {})
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installHooks, { once: true });
  else installHooks();
})(typeof window !== 'undefined' ? window : globalThis);

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function makeLocalStorage() {
  const store = new Map();
  return {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: k => { store.delete(k); },
    clear: () => store.clear()
  };
}

function makeSandbox(extra = {}) {
  const localStorage = makeLocalStorage();
  const realRealmNames = ['Luyện Khí', 'Trúc Cơ', 'Kim Đan', 'Nguyên Anh', 'Hóa Thần', 'Đăng Thiên'];
  const sb = {
    console,
    Math,
    Date,
    JSON,
    Set,
    Map,
    Array,
    Object,
    Number,
    String,
    Boolean,
    RegExp,
    Error,
    localStorage,
    document: { readyState: 'complete', addEventListener: () => {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    navigator: {},
    location: { protocol: 'http:', hostname: '127.0.0.1' },
    MAX_CULT: 54,
    need: lv => 50 + lv * 20,
    cultInfo: lv => {
      const safe = Math.max(1, Math.min(54, lv || 1));
      const tier = Math.floor((safe - 1) / 9);
      const stage = (safe - 1) % 9 + 1;
      return { tier, stage, realm: realRealmNames[tier], phase: stage <= 3 ? 'Sơ kỳ' : stage <= 6 ? 'Trung kỳ' : 'Hậu kỳ' };
    },
    calcStats(h) {
      return { atk: h.base.atk, def: h.base.def, spd: h.base.spd, hp: h.base.hp };
    },
    recalc(h) {
      const next = sb.calcStats(h, h.eq);
      h.atk = next.atk; h.def = next.def; h.spd = next.spd; h.max = next.hp;
      if (h.cur === undefined) h.cur = next.hp;
    },
    affv: () => 0,
    addXp: () => {},
    hitFoe: (f, h, m) => { const d = Math.max(1, Math.round(h.atk * m - (f.def || 0) * 0.25)); f.hp = Math.max(0, f.hp - d); },
    dmgFoe: (f, d) => { f.hp = Math.max(0, f.hp - Math.max(1, Math.round(d))); },
    alive: f => !!f && f.hp > 0,
    cultIncomingDamage: (h, f, d) => d,
    heal: (t, m) => { const add = Math.round(t.max * m); t.cur = Math.min(t.max, t.cur + add); },
    initCult: h => (h.cult = h.cult || { lv: h.lv || 1, shield: 0 }),
    resetCultivationBattle: () => {},
    onCultRoundStart: () => {},
    msg: () => {},
    banner: () => {},
    sfx: () => {},
    pop: () => {},
    paint: () => {},
    v9SaveHub: () => {},
    S: null,
    C: null,
    ...extra
  };
  sb.window = sb;
  sb.globalThis = sb;
  vm.createContext(sb);
  for (const file of ['src/platform/core.js', 'src/data/dao-tang-data.js', 'src/systems/dao-tang-engine.js', 'src/platform/storage.js']) {
    const code = fs.readFileSync(new URL('../../' + file, import.meta.url), 'utf8');
    vm.runInContext(code, sb, { filename: file });
  }
  return sb;
}

test('V26 Encyclopedia integrity: 15 Daos, 75 manuals, strictly 4 tiers (Hoàng/Huyền/Địa/Thiên), 450 tiers, 375 combat rules & 50 Resonances', () => {
  const sb = makeSandbox();
  const D = sb.HHL_DAOTANG_DATA;
  assert.equal(D.VERSION, 26);
  assert.equal(D.DAOS.length, 15);
  assert.equal(D.MANUALS.length, 75);
  assert.equal(D.RESONANCES.length, 50);
  assert.equal(D.PARTY_SYNERGIES.length, 10);

  // Strictly 4 tiers: hoang, huyen, dia, thien (NO sieu!)
  assert.deepEqual(Array.from(D.QUALITY_ORDER), ['hoang', 'huyen', 'dia', 'thien']);
  assert.equal(Object.keys(D.QUALITIES).length, 4);
  assert.equal(D.QUALITIES.sieu, undefined);
  assert.ok(D.QUALITIES.hoang.statMult < D.QUALITIES.huyen.statMult);
  assert.ok(D.QUALITIES.huyen.statMult < D.QUALITIES.dia.statMult);
  assert.ok(D.QUALITIES.dia.statMult < D.QUALITIES.thien.statMult);
  assert.deepEqual(
    Array.from(D.QUALITY_ORDER, q => D.QUALITIES[q].extraLines),
    [0, 1, 2, 3],
    'Higher tiers grant more bonus buff lines'
  );

  // No meditation/bế quan APIs exist!
  assert.equal(sb.HHL_DAOTANG.cultivateManual, undefined);
  assert.equal(sb.HHL_DAOTANG.practiceManual, undefined);
  assert.equal(sb.HHL_DAOTANG.completeTrial, undefined);

  let totalRules = 0;
  const usedMetrics = new Set();
  for (const m of D.MANUALS) {
    assert.ok(D.QUALITY_ORDER.includes(m.quality), 'Manual ' + m.id + ' must be in Hoàng/Huyền/Địa/Thiên, got ' + m.quality);
    assert.equal(m.levels.length, 6);
    let prev = null;
    for (let r = 2; r <= 6; r++) {
      const rule = D.getBreakthroughRule(m.id, r);
      assert.ok(rule && D.BREAKTHROUGH_METRICS[rule.metric]);
      assert.notEqual(rule.metric, prev, m.id + ' consecutive duplicate metric at rank ' + r);
      prev = rule.metric;
      usedMetrics.add(rule.metric);
      totalRules++;
    }
  }
  assert.equal(totalRules, 375);
  assert.ok(usedMetrics.size >= 11);
});

test('V26 Zero Starter Manuals + Chest & Boss Drops + Socket-Driven Sub-Dao (No Free Sub-Dao Manuals!)', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const D = DT.DATA;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 1, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 1, gold: 100, mats: 5, party: [hero], reserve: [] };
  DT.ensureState(sb.S);

  // 1. Fresh hero starts with ZERO manuals and NO auto-equipped Chủ Kinh or Đạo Phụ!
  const hd = DT.ensureHeroDaoTang(hero, sb.S);
  assert.equal(DT.getVaultOwnedCount(sb.S), 0, 'Fresh run starts with 0 manuals');
  assert.equal(hd.mainManualId, null, 'No free starter Chủ Kinh');
  assert.equal(hd.subDaoId, null, 'No active Sub-Dao at start');
  assert.equal(hd.subDaoMainId, null, 'No Sub-Dao manual at start');

  // 2. Trying to activate a Sub-Dao without owning any manual of that Dao MUST FAIL!
  const failSub = DT.selectSubDao(hero, 'hu_khong_dao', sb.S);
  assert.equal(failSub.ok, false, 'Cannot pick a Sub-Dao without owning a manual of that Dao');
  assert.equal(hd.subDaoId, null);
  assert.equal(DT.getVaultOwnedCount(sb.S), 0, 'Failed Sub-Dao pick must never create a free manual');

  // 3. Opening first chest ('C') drops a real manual into the shared party vault!
  const chestDrop = DT.onChestOpen('chest', sb.S);
  assert.equal(chestDrop.dropped, true, 'First chest guarantees a manual drop when vault is empty');
  assert.ok(chestDrop.manual && D.QUALITY_ORDER.includes(chestDrop.manual.quality));
  assert.equal(DT.getVaultOwnedCount(sb.S), 1);

  // 4. Looting a Free Dao manual (e.g. Hư Không Đạo) and socketing it into Đạo Phụ automatically sets subDaoId & Resonance!
  DT.grantManualOrShard(hero, 'hk_sat_kinh', 3, sb.S, true);
  const eqSub = DT.equipManual(hero, 'hk_sat_kinh', 'subDaoMain', sb.S);
  assert.equal(eqSub.ok, true);
  assert.equal(hd.subDaoId, 'hu_khong_dao', 'Socketing a Hư Không manual sets Sub-Dao to hu_khong_dao');
  assert.equal(hd.subDaoMainId, 'hk_sat_kinh');
  assert.equal(eqSub.resonance.name, 'Hư Không Kiếm Vực');

  // 5. Unequipping Đạo Phụ Chủ Kinh clears Sub-Dao cleanly without erasing progress!
  assert.equal(DT.unequipManual(hero, 'subDaoMain', null, sb.S).ok, true);
  assert.equal(hd.subDaoId, null);
  assert.equal(hd.manuals.hk_sat_kinh.unlocked, true, 'Unequipping preserves owned manual');
});

test('V26 All 4 Tiers reach Chứng Đạo (6/6), while Higher Tiers (Hoàng < Huyền < Địa < Thiên) buff MORE stats & bonus lines', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const D = DT.DATA;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 1, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 1, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);

  // Thanh Liên Kiếm Đạo has Hoàng (tl_ban_nguyen), Huyền (tl_tram_hu), Địa (tl_bat_diet), Thiên (tl_vo_danh)
  const sampleByTier = ['tl_ban_nguyen', 'tl_tram_hu', 'tl_bat_diet', 'tl_vo_danh'];
  assert.deepEqual(sampleByTier.map(id => D.MANUAL_BY_ID[id].quality), ['hoang', 'huyen', 'dia', 'thien']);

  const allMetricsFull = Object.fromEntries(Object.keys(D.BREAKTHROUGH_METRICS).map(k => [k, 99]));
  const totalsByTier = [];

  for (const mid of sampleByTier) {
    DT.grantManualOrShard(hero, mid, 4, sb.S, true);
    assert.equal(DT.equipManual(hero, mid, 'main', sb.S).ok, true);
    const hd = DT.ensureHeroDaoTang(hero, sb.S);
    hd.subManualIds = [];
    hd.manuals[mid].metrics = { ...allMetricsFull };
    // Level every tier all the way to Rank 6 (Chứng Đạo)!
    for (let next = 2; next <= 6; next++) {
      DT.grantManualCombatExp(hero, mid, 1200, sb.S);
      const br = DT.breakthroughManual(hero, mid, sb.S);
      assert.equal(br.ok, true, mid + ' (' + D.MANUAL_BY_ID[mid].quality + ') must reach rank ' + next);
    }
    assert.equal(hd.manuals[mid].rank, 6, mid + ' reaches Chứng Đạo (6/6) regardless of tier!');
    const loadout = DT.computeHeroLoadout(hero, sb.S);
    const pctSum = Object.entries(loadout.rawStats).filter(([k]) => k !== 'resMax').reduce((a, [, v]) => a + v, 0);
    const activeStatKinds = Object.values(loadout.rawStats).filter(v => v > 0).length;
    totalsByTier.push({ mid, quality: D.MANUAL_BY_ID[mid].quality, pctSum, activeStatKinds });
  }

  assert.ok(totalsByTier[0].pctSum < totalsByTier[1].pctSum, 'Huyền buffs more total % stats than Hoàng');
  assert.ok(totalsByTier[1].pctSum < totalsByTier[2].pctSum, 'Địa buffs more total % stats than Huyền');
  assert.ok(totalsByTier[2].pctSum < totalsByTier[3].pctSum, 'Thiên buffs more total % stats than Địa');
  assert.ok(totalsByTier[3].activeStatKinds > totalsByTier[0].activeStatKinds, 'Thiên buffs MORE distinct stat categories than Hoàng');
});

test('V26 Pure Combat EXP + Unique Combat Condition drives Breakthroughs & Unlocks Trúc Cơ without meditation', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 9, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 3, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);

  // Loot & equip tl_ban_nguyen as Bản Mệnh Chủ Kinh
  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 2, sb.S, true);
  assert.equal(DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S).ok, true);

  // Crossing Luyện Khí 9 → Trúc Cơ requires Chủ Kinh Rank 2 (Tông Sư)
  sb.addXp(500);
  assert.equal(hero.lv, 9);
  assert.equal(hero.xp, sb.need(9), 'XP preserved while waiting for Chủ Kinh breakthrough');

  // Fight monsters in real combat: earn Combat EXP + fulfill unique metric (hits_weakness x2)!
  const foe1 = { n: 'Sói Hoang', hp: 200, max: 200, def: 20, vuln: 1 };
  const foe2 = { n: 'Yêu Tướng', hp: 400, max: 400, def: 30, vuln: 1, elite: true };
  sb.C = { over: false, round: 1, foes: [foe1, foe2] };
  sb.hitFoe(foe1, hero, 1.0);
  sb.hitFoe(foe2, hero, 1.0);
  sb.C = null;

  // Win two battles -> earn combat EXP on equipped manual (V26.4 awards EXP per defeated foe)
  foe1.hp = 0; foe2.hp = 0;
  DT.awardPostBattleDiscovery(true, sb.S, { foes: [foe1, foe2] });
  DT.awardPostBattleDiscovery(true, sb.S, { foes: [{ n: 'Sói Hoang 2', hp: 0, max: 200, def: 20 }, { n: 'Yêu Thú 3', hp: 0, max: 200, def: 20 }] });

  const st = DT.getBreakthroughStatus(hero, 'tl_ban_nguyen', sb.S);
  assert.equal(st.isPerfected, true, 'Combat EXP reached Đại Sư Viên Mãn (100/100)');
  assert.equal(st.conditionMet, true, 'Real combat hits fulfilled unique hits_weakness condition');
  assert.equal(st.canBreak, true, 'Ready to break through with 0 gold/days/meditation');

  const res = DT.breakthroughManual(hero, 'tl_ban_nguyen', sb.S);
  assert.equal(res.ok, true);
  assert.equal(res.newRank, 2);
  assert.equal(hero.lv, 10, 'Hero automatically breaks through to Trúc Cơ (lv=10)');
  assert.equal(hero._dtBlockedRealm, null);
});

test('V26 Real Combat Effect Engine enforces Sub-Dao max rank 5, Resonance 1/round cap, lethal-save 1/battle, and anti-loop guard', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 46, xp: 0, base: { atk: 120, def: 70, spd: 90, hp: 400 }, eq: {}, cur: 400, max: 400, en: 0 };
  sb.S = { floor: 10, gold: 100, mats: 5, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  DT.grantManualOrShard(hero, 'tl_bat_diet', 4, sb.S, true);
  DT.grantManualOrShard(hero, 'hk_khong_minh', 4, sb.S, true);
  DT.equipManual(hero, 'tl_bat_diet', 'main', sb.S);
  DT.equipManual(hero, 'hk_khong_minh', 'subDaoMain', sb.S);
  const hd = DT.ensureHeroDaoTang(hero, sb.S);
  hd.manuals.tl_bat_diet.rank = 6;
  hd.manuals.hk_khong_minh.rank = 6; // Tamper -> must clamp back to 5!
  DT.ensureHeroDaoTang(hero, sb.S);
  assert.equal(hd.manuals.hk_khong_minh.rank, 5, 'Sub-Dao strictly caps at Rank 5 (Đạo Giả)');

  const foe = { n: 'Thủ Lĩnh', hp: 1000, max: 1000, def: 40, ward: 0, boss: true };
  sb.C = { over: false, round: 1, foes: [foe] };
  sb.resetCultivationBattle();

  sb.hitFoe(foe, hero, 1.0);
  sb.hitFoe(foe, hero, 1.0);
  assert.equal(sb.C._dtRuntime.activationCounts['res:thanh_lien_kiem__hu_khong_dao'], 1, 'Resonance 1/vòng cap enforced');
  assert.equal(sb.C._dtRuntime.depth, 0);

  hero.cur = 50;
  const dmg1 = sb.cultIncomingDamage(hero, foe, 250, false, false);
  assert.ok(hero.cur - dmg1 >= 1, 'Lethal save keeps hero alive once/battle');
  hero.cur = 50;
  const dmg2 = sb.cultIncomingDamage(hero, foe, 250, false, false);
  assert.ok(dmg2 >= hero.cur, 'Lethal save strictly limited to 1/trận');
});

test('V26 Legacy Save Migration (V24/V25 → V26) migrates enlightenment/mastery to combat EXP, preserves owned manuals & removes obsolete time state', () => {
  const sb = makeSandbox();
  const legacyV25 = {
    version: 9,
    saveVersion: 25,
    phase: 'hub',
    game: {
      floor: 16,
      gold: 320,
      mats: 12,
      party: [{ hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 22, xp: 10, base: { atk: 120, def: 70, spd: 88, hp: 380 }, max: 380, cur: 350, cult: { lv: 22, xp: 10 } }],
      v12: { protagonist: 'Hàn Phong', fragments: [0, 1] },
      daoTang: {
        version: 25,
        time: { chapter: 2, daysLeft: 4, heartDemonBattles: 2 },
        heroes: {
          'Hàn Phong': {
            heroId: 'Hàn Phong',
            rootDaoId: 'thanh_lien_kiem',
            mainManualId: 'tl_ban_nguyen',
            subManualIds: [],
            subDaoId: 'hu_khong_dao',
            subDaoMainId: 'hk_khong_minh',
            subDaoSubId: null,
            manuals: {
              tl_ban_nguyen: { unlocked: true, rank: 2, enlightenment: 180, mastery: 200, proofs: 1 },
              hk_khong_minh: { unlocked: true, rank: 1, enlightenment: 60, mastery: 60, proofs: 0 }
            }
          }
        }
      },
      g: [[0, 1, 0], [0, 1, 0], [0, 0, 0]],
      marks: [[null, null, null], [null, null, null], [null, null, null]],
      p: { x: 1, y: 1 }
    }
  };
  const migrated = sb.migrateSave(legacyV25);
  assert.equal(migrated.saveVersion, 26);
  assert.equal(migrated.game.daoTang.time, undefined, 'Obsolete V25 meditation time state cleaned up');
  const hpEntry = migrated.game.daoTang.heroes['Hàn Phong'].manuals.tl_ban_nguyen;
  assert.equal(hpEntry.unlocked, true);
  assert.equal(hpEntry.rank, 2);
  assert.equal(hpEntry.exp, 190, 'Legacy enlightenment/mastery cleanly migrated to combat EXP');
  assert.equal(migrated.game.daoTang.vault.tl_ban_nguyen.unlocked, true);
  assert.equal(migrated.game.daoTang.vault.hk_khong_minh.unlocked, true);
  assert.equal(sb.validateState(migrated.game, { repair: true }).ok, true);
});


test('V26 onBattleEnd hook awards Combat EXP to equipped manuals after a won monster fight', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 1, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 2, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 2, sb.S, true);
  assert.equal(DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S).ok, true);

  const registered = sb.HHL_HOOKS.list('onBattleEnd');
  assert.ok(registered.some(h => h.id === 'v24-daotang-battle-progress'), 'Dao Tang battle-progress hook is registered');

  const before = DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp;
  const foe = { n: 'Yêu Thú', hp: 0, max: 180, def: 12 };
  const combat = { foes: [foe] };
  sb.HHL_HOOKS.run('onBattleEnd', { won: true, state: sb.S, combat });
  const after = DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp;
  assert.ok(after > before, 'Winning a monster fight increases the equipped manual Combat EXP');
  assert.ok(after - before === 28 || after - before === 83, 'Combat EXP matches V26.4 floor-2 reward (28 base, or +55 if duplicate scroll drops)');
});

test('V26 core combat engine emits onBattleEnd for both standard and V9 battle victories', () => {
  const source = fs.readFileSync(new URL('../../src/core/engine.js', import.meta.url), 'utf8');
  assert.ok(source.includes("emitBattleEnd(r==='win',C);"), 'Standard end() dispatches onBattleEnd');
  assert.ok(source.includes("emitBattleEnd(resultCode==='win',C);"), 'V9 end() dispatches onBattleEnd');
  assert.ok(source.includes("hooks.run('onBattleEnd',payload)"), 'Central dispatcher sends the event through HHL_HOOKS');
});


test('V26.3 Combat EXP is awarded directly, including KO allies, and a battle cannot award twice', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 1, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 0, max: 300, en: 0 };
  sb.S = { floor: 2, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 2, sb.S, true);
  assert.equal(DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S).ok, true);

  const combat = { foes: [{ n: 'Yêu Thú', hp: 0, max: 180, def: 12 }] };
  const before = DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp;
  const award = DT.awardPostBattleDiscovery(true, sb.S, combat);
  const after = DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp;
  assert.ok(award.totalExpGained > 0, 'The battle returns a positive Combat EXP award');
  assert.ok(after > before, 'The equipped manual gains EXP even if its owner was KO at battle end');
  assert.equal(after - before, 28, 'Floor 2, one normal foe gives 28 EXP under V26.4 per-kill rules');

  const second = DT.awardPostBattleDiscovery(true, sb.S, combat);
  assert.equal(second.totalExpGained, award.totalExpGained, 'A repeated battle-end callback reuses the first result');
  assert.equal(DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp, after, 'A repeated callback does not duplicate EXP');
});

test('V26.3 Cultivation cannot enter Trúc Cơ without a Rank 2 Main Scripture', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 9, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 2, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);

  assert.equal(DT.canBreakthroughRealm(hero, 1, sb.S).ok, false, 'No Main Scripture is no longer a free pass');
  assert.equal(DT.canBreakthroughRealm(hero, 1, sb.S).noMainManual, true);

  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 2, sb.S, true);
  assert.equal(DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S).ok, true);
  const gate = DT.canBreakthroughRealm(hero, 1, sb.S);
  assert.equal(gate.ok, false, 'Rank 1 cannot unlock Trúc Cơ');
  assert.equal(gate.requiredRank, 2);
  assert.equal(gate.currentRank, 1);
});

test('V26.3 Legacy realm progress is deferred without loss until the Main Scripture reaches the required rank', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 20, xp: 7, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 240, max: 300, en: 0 };
  sb.S = { floor: 5, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 2, sb.S, true);
  DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S);

  const hd = DT.ensureHeroDaoTang(hero, sb.S);
  assert.equal(hero.lv, 9, 'An invalid old-save level is held at the first realm gate');
  assert.equal(hd.realmGateDebt.level, 20, 'The old level is preserved as deferred progress');
  assert.equal(hd.realmGateDebt.xp, 7, 'Unspent cultivation EXP is preserved');

  const metrics = Object.fromEntries(Object.keys(DT.DATA.BREAKTHROUGH_METRICS).map(k => [k, 999]));
  hd.manuals.tl_ban_nguyen.metrics = metrics;
  DT.grantManualCombatExp(hero, 'tl_ban_nguyen', 1200, sb.S);
  assert.equal(DT.breakthroughManual(hero, 'tl_ban_nguyen', sb.S).ok, true);
  assert.equal(hero.lv, 18, 'Rank 2 restores progress only up to the Trúc Cơ gate');
  assert.equal(hd.realmGateDebt.level, 20, 'Progress beyond the next gate remains deferred');

  DT.grantManualCombatExp(hero, 'tl_ban_nguyen', 1200, sb.S);
  assert.equal(DT.breakthroughManual(hero, 'tl_ban_nguyen', sb.S).ok, true);
  assert.equal(hero.lv, 20, 'Rank 3 restores the saved original level');
  assert.equal(hero.xp, 7, 'Original unspent EXP is restored');
  assert.equal(hd.realmGateDebt, undefined, 'Deferred progress is cleared when all required gates are met');
});

test('V26.3 Battle dispatcher directly awards Dao Tang EXP and stage label is not announced before stage 9', () => {
  const sb = makeSandbox();
  const source = fs.readFileSync(new URL('../../src/core/engine.js', import.meta.url), 'utf8');
  const ui = fs.readFileSync(new URL('../../src/systems/dao-tang-ui.js', import.meta.url), 'utf8');
  assert.ok(source.includes("daoTang.awardPostBattleDiscovery(!!won,stateSnapshot,combatSnapshot||null)"), 'Core dispatcher directly applies the reward before hooks');
  assert.ok(source.includes("emitBattleEnd(r==='win',C);"), 'Standard end() dispatches onBattleEnd');
  assert.ok(source.includes("emitBattleEnd(resultCode==='win',C);"), 'V9 end() dispatches onBattleEnd');
  assert.ok(ui.includes("const atRealmGate = cultivation.stage === 9 && tier < 5"), 'Tàng Kinh only shows the next realm gate at stage 9/9');
});


test('V26.4 each defeated foe grants equipped manual Combat EXP immediately and exactly once', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 1, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 2, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 2, sb.S, true);
  assert.equal(DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S).ok, true);

  const foe = { n: 'Sói Hoang', hp: 0, max: 180, def: 12 };
  sb.C = { foes: [foe] };
  const before = DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp;

  const first = DT.awardCombatExpForFoeKill(foe, sb.S, sb.C);
  const afterFirst = DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp;
  assert.equal(first.totalExpGained, 28, 'Floor 2 normal foe grants 28 EXP to the Main Scripture');
  assert.equal(afterFirst - before, 28, 'EXP changes immediately on the foe-death award');

  const second = DT.awardCombatExpForFoeKill(foe, sb.S, sb.C);
  assert.equal(second.duplicate, true, 'A second death callback is rejected');
  assert.equal(DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp, afterFirst, 'No duplicate EXP is added');

  const endReward = DT.awardPostBattleDiscovery(true, sb.S, sb.C);
  assert.equal(endReward.totalExpGained, 28, 'Battle-end safety net reports prior per-kill gains');
  assert.equal(DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp, afterFirst, 'Battle-end fallback does not add the same foe twice');
});

test('V26.4 battle-end fallback awards EXP for dead foes missed by the immediate death callback', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 1, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 3, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 2, sb.S, true);
  DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S);

  const foe = { n: 'Yêu Thú', hp: 0, max: 200, def: 20 };
  const combat = { foes: [foe] };
  const before = DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp;
  const result = DT.awardPostBattleDiscovery(true, sb.S, combat);
  assert.equal(result.totalExpGained, 30, 'Floor 3 fallback awards EXP for an already-defeated foe');
  const gained = DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.exp - before;
  assert.ok(gained === 30 || gained === 85, 'Floor 3 fallback adds 30 EXP (or +55 if duplicate scroll drops)');
});

test('V26.4 core death handler calls Dao Tang EXP on each foe kill', () => {
  const core = fs.readFileSync(new URL('../../src/core/engine.js', import.meta.url), 'utf8');
  assert.ok(core.includes("window.HHL_DAOTANG?.awardCombatExpForFoeKill?.(f,S,C)"),
    'dmgFoe calls the per-kill EXP API at the death point');
});


test('V26.4 a full pack of defeated foes fills Rank 2 EXP and exposes the manual breakthrough', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 1, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 2, gold: 0, mats: 0, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 2, sb.S, true);
  DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S);
  const hd = DT.ensureHeroDaoTang(hero, sb.S);
  const rankTwoRule = DT.DATA.getBreakthroughRule('tl_ban_nguyen', 2);
  hd.manuals.tl_ban_nguyen.metrics[rankTwoRule.metric] = rankTwoRule.target;

  const foes = Array.from({ length: 4 }, (_, i) => ({ n: 'Yêu Thú ' + (i + 1), hp: 0, max: 180, def: 12 }));
  sb.C = { foes };
  let lastAward = null;
  for (const foe of foes) lastAward = DT.awardCombatExpForFoeKill(foe, sb.S, sb.C);

  assert.equal(hd.manuals.tl_ban_nguyen.exp, 100, 'Four floor-2 normal kills fill the 100 EXP Rank 2 cap');
  assert.ok(lastAward.readyToBreak.includes('Hàn Phong · ' + DT.DATA.MANUAL_BY_ID.tl_ban_nguyen.name),
    'The final kill reports that the equipped manual is ready to break through');

  sb.C = null;
  const br = DT.breakthroughManual(hero, 'tl_ban_nguyen', sb.S);
  assert.equal(br.ok, true, 'Once EXP and its unique combat condition are ready, the normal breakthrough action succeeds');
  assert.equal(hd.manuals.tl_ban_nguyen.rank, 2);
});

test('V27 Major Realm Breakthrough in addXp invokes HHLCinemaV22.playRealmBreakthroughCinema with exact tiers and stat deltas', () => {
  const sb = makeSandbox({
    calcStats(h) {
      const tier = Math.floor((Math.max(1, h.lv || 1) - 1) / 9);
      return { atk: h.base.atk + tier * 28, def: h.base.def + tier * 14, spd: h.base.spd + tier * 4, hp: h.base.hp + tier * 120 };
    }
  });
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', r: 'Kiếm Tu', lv: 9, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 1, gold: 100, mats: 5, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  // Equip a Rank 2 Chủ Kinh so V26.3 realm gate allows breaking through to Trúc Cơ
  DT.grantManualOrShard(hero, 'tl_ban_nguyen', 1, sb.S, true);
  DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S);
  DT.ensureHeroDaoTang(hero, sb.S).manuals.tl_ban_nguyen.rank = 2;

  const calls = [];
  sb.HHLCinemaV22 = {
    playRealmBreakthroughCinema(h, fromTier, toTier, opts) {
      calls.push({ hero: h.n, fromTier, toTier, opts });
    }
  };
  sb.recalc(hero);
  sb.addXp(sb.need(9) + 5);
  assert.equal(hero.lv, 10);
  assert.equal(calls.length, 1, 'Major realm breakthrough cutscene triggered exactly once');
  assert.equal(calls[0].hero, 'Hàn Phong');
  assert.equal(calls[0].fromTier, 0);
  assert.equal(calls[0].toTier, 1);
  assert.ok(calls[0].opts.statsAfter.hp > calls[0].opts.statsBefore.hp, 'Stat delta recorded for cutscene banner');

  // Sub-stage advance (10 -> 11) must NOT re-trigger major realm cutscene
  sb.addXp(sb.need(10) + 5);
  assert.equal(hero.lv, 11);
  assert.equal(calls.length, 1, 'Sub-stage level up does not trigger major realm cutscene');
});


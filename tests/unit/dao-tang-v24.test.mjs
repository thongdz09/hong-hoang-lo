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
  for (const file of ['hhl-config.js', 'hhl-hooks.js', 'src/data/dao-tang-data.js', 'dao-tang-engine-v24.js', 'hhl-platform-v22.js']) {
    const code = fs.readFileSync(new URL('../../' + file, import.meta.url), 'utf8');
    vm.runInContext(code, sb, { filename: file });
  }
  return sb;
}

test('V24 Encyclopedia integrity: 15 Daos, 75 unique manuals, 450 distinct tiers, 50 Master-Sub Resonances & 10 Party Synergies', () => {
  const sb = makeSandbox();
  const D = sb.HHL_DAOTANG_DATA;
  assert.equal(D.DAOS.length, 15);
  assert.equal(D.DAOS.filter(d => d.kind === 'root').length, 5);
  assert.equal(D.DAOS.filter(d => d.kind === 'free').length, 10);
  assert.equal(D.MANUALS.length, 75);
  assert.equal(D.RESONANCES.length, 50);
  assert.equal(D.PARTY_SYNERGIES.length, 10);

  const ids = new Set();
  const names = new Set();
  let levelCount = 0;
  for (const d of D.DAOS) {
    const list = D.MANUALS_BY_DAO[d.id];
    assert.equal(list.length, 5, d.id + ' must have exactly 5 manuals');
  }
  for (const m of D.MANUALS) {
    assert.ok(!ids.has(m.id), 'Duplicate manual ID: ' + m.id);
    assert.ok(!names.has(m.name), 'Duplicate manual name: ' + m.name);
    ids.add(m.id);
    names.add(m.name);
    assert.equal(m.levels.length, 6, m.id + ' must have 6 ranks');
    for (let i = 0; i < 6; i++) {
      const lv = m.levels[i];
      assert.equal(lv.rank, i + 1);
      assert.ok(lv.passiveName && lv.passiveDesc && lv.trialCondition);
      assert.ok(lv.fx && lv.fx.trigger && lv.fx.type);
      levelCount++;
    }
  }
  assert.equal(levelCount, 450);

  // Verify every hero × every free Dao has a unique Resonance
  const resIds = new Set();
  for (const root of D.DAOS.filter(d => d.kind === 'root')) {
    for (const free of D.DAOS.filter(d => d.kind === 'free')) {
      const r = D.getResonance(root.id, free.id);
      assert.ok(r, 'Missing resonance for ' + root.id + ' + ' + free.id);
      assert.equal(r.tiers.length, 5);
      assert.ok(!resIds.has(r.id));
      resIds.add(r.id);
    }
  }
});

test('V24 Equip rules, strict stat caps, sub-Dao max rank 5 (Đạo Giả), and zero double-stacking', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const D = DT.DATA;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 1, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 1, gold: 500, mats: 20, party: [hero], reserve: [] };
  DT.ensureState(sb.S);

  // Unlock all 5 Thanh Liên manuals & select Hư Không Đạo as Sub-Dao
  for (const m of D.MANUALS_BY_DAO.thanh_lien_kiem) DT.grantManualOrShard(hero, m.id, 4, sb.S, true);
  const subPick = DT.selectSubDao(hero, 'hu_khong_dao', sb.S);
  assert.equal(subPick.ok, true);
  assert.equal(subPick.resonance.name, 'Hư Không Kiếm Vực');
  for (const m of D.MANUALS_BY_DAO.hu_khong_dao) DT.grantManualOrShard(hero, m.id, 4, sb.S, true);

  // Equip 2 Chủ Tu Phụ Chương + 1 Đạo Phụ Phụ Chương
  assert.equal(DT.equipManual(hero, 'tl_tram_hu', 'sub', sb.S).ok, true);
  assert.equal(DT.equipManual(hero, 'tl_vo_danh', 'sub', sb.S).ok, true);
  assert.equal(DT.equipManual(hero, 'hk_sat_kinh', 'subDaoSub', sb.S).ok, true);

  // Push all equipped manuals to maximum allowed progress & verify Sub-Dao strictly caps at Rank 5 (Đạo Giả)!
  const hd = DT.ensureHeroDaoTang(hero, sb.S);
  for (const mid of ['tl_ban_nguyen', 'tl_tram_hu', 'tl_vo_danh', 'hk_khong_minh', 'hk_sat_kinh']) {
    hd.manuals[mid].enlightenment = 1000;
    hd.manuals[mid].mastery = 1000;
    hd.manuals[mid].proofs = 6;
    while (DT.getBreakthroughStatus(hero, mid, sb.S).canBreak) {
      DT.breakthroughManual(hero, mid, sb.S);
    }
  }
  assert.equal(hd.manuals.tl_ban_nguyen.rank, 6, 'Chủ Kinh reaches Chứng Đạo (6)');
  assert.equal(hd.manuals.hk_khong_minh.rank, 5, 'Sub-Dao Chủ Kinh strictly caps at Đạo Giả (5)');
  assert.equal(hd.manuals.hk_sat_kinh.rank, 5, 'Sub-Dao Phụ Chương strictly caps at Đạo Giả (5)');
  assert.equal(DT.getBreakthroughStatus(hero, 'hk_khong_minh', sb.S).maxed, true);

  // Tamper sub-Dao rank to 6 -> ensureHeroDaoTang must clamp it back to 5
  hd.manuals.hk_khong_minh.rank = 6;
  DT.ensureHeroDaoTang(hero, sb.S);
  assert.equal(hd.manuals.hk_khong_minh.rank, 5);

  // Check capped stats never exceed STAT_CAPS and passives never duplicate
  const loadout = DT.computeHeroLoadout(hero, sb.S);
  for (const [k, cap] of Object.entries(D.STAT_CAPS)) {
    assert.ok(loadout.cappedStats[k] <= cap, k + ' exceeded cap: ' + loadout.cappedStats[k] + ' > ' + cap);
  }
  const passiveIds = loadout.activePassives.map(p => p.id);
  assert.equal(new Set(passiveIds).size, passiveIds.length, 'No duplicate passives allowed');

  // Verify recalc is strictly idempotent (never double-stacks stats across repeated calls)
  sb.recalc(hero);
  const snap1 = { atk: hero.atk, def: hero.def, max: hero.max, spd: hero.spd };
  assert.ok(snap1.atk > hero.base.atk, 'Công Pháp stats must apply in calcStats/recalc');
  sb.recalc(hero);
  sb.recalc(hero);
  assert.deepEqual({ atk: hero.atk, def: hero.def, max: hero.max, spd: hero.spd }, snap1);

  // Swapping Chủ Kinh must preserve old manual's rank & progress
  const prevRank = hd.manuals.tl_ban_nguyen.rank;
  assert.equal(DT.equipManual(hero, 'tl_vo_danh', 'main', sb.S).ok, true);
  assert.equal(hd.manuals.tl_ban_nguyen.rank, prevRank, 'Swapping must never erase progress');

  // Modifying loadout mid-combat must be blocked!
  sb.C = { over: false, foes: [{ n: 'Boss', hp: 500, max: 500 }] };
  assert.equal(DT.canModifyLoadout(), false);
  assert.equal(DT.equipManual(hero, 'tl_ban_nguyen', 'main', sb.S).ok, false);
  assert.equal(DT.selectSubDao(hero, 'loi_dao', sb.S).ok, false);
});

test('V24 Cultivation Breakthrough Gate: blocks crossing Đại Cảnh Giới until Chủ Kinh meets required rank without losing XP', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 9, xp: 0, base: { atk: 100, def: 60, spd: 80, hp: 300 }, eq: {}, cur: 300, max: 300, en: 0 };
  sb.S = { floor: 3, gold: 100, mats: 5, party: [hero], reserve: [] };
  DT.ensureState(sb.S);

  // Chủ Kinh is Rank 1 (Đại Sư), crossing Luyện Khí 9 → Trúc Cơ 1 requires Rank 2 (Tông Sư)
  sb.addXp(500);
  assert.equal(hero.lv, 9, 'Cannot enter Trúc Cơ while Chủ Kinh is still Đại Sư');
  assert.equal(hero.xp, sb.need(9), 'XP must be preserved at cap, never lost');
  assert.ok(hero._dtBlockedRealm && hero._dtBlockedRealm.requiredRank === 2);

  // Advance Chủ Kinh to Tông Sư (Rank 2) → pending cultivation breakthrough resolves automatically!
  DT.addManualProgress(hero, 'tl_ban_nguyen', 120, 120, 1, sb.S);
  const res = DT.breakthroughManual(hero, 'tl_ban_nguyen', sb.S);
  assert.equal(res.ok, true);
  assert.equal(res.newRank, 2);
  assert.equal(hero.lv, 10, 'Hero immediately breaks through to Trúc Cơ (lv=10) once Chủ Kinh reaches Tông Sư');
  assert.equal(hero._dtBlockedRealm, null);
});

test('V24 Real Combat Effect Engine executes marks, Resonance, lethal-save once/battle, and blocks infinite loops', () => {
  const sb = makeSandbox();
  const DT = sb.HHL_DAOTANG;
  const hero = { hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 46, xp: 0, base: { atk: 120, def: 70, spd: 90, hp: 400 }, eq: {}, cur: 400, max: 400, en: 0 };
  sb.S = { floor: 10, gold: 100, mats: 5, party: [hero], reserve: [] };
  DT.ensureState(sb.S);
  DT.grantManualOrShard(hero, 'tl_bat_diet', 4, sb.S, true);
  DT.equipManual(hero, 'tl_bat_diet', 'main', sb.S);
  const hd = DT.ensureHeroDaoTang(hero, sb.S);
  hd.manuals.tl_bat_diet.rank = 6; // Thanh Liên Bất Diệt (survive_lethal 1/trận)
  DT.selectSubDao(hero, 'hu_khong_dao', sb.S);
  hd.manuals.hk_khong_minh.rank = 5; // Hư Không Kiếm Vực (mark_stack Không Ngân 1/vòng)

  const foe = { n: 'Thủ Lĩnh', hp: 1000, max: 1000, def: 40, ward: 0, boss: true };
  sb.C = { over: false, round: 1, foes: [foe] };
  sb.resetCultivationBattle();

  // Trigger hit twice in same round -> Hư Không Kiếm Vực Resonance (1/vòng) must fire STRICTLY ONCE!
  sb.hitFoe(foe, hero, 1.0);
  sb.hitFoe(foe, hero, 1.0);
  assert.equal(sb.C._dtRuntime.activationCounts['res:thanh_lien_kiem__hu_khong_dao'], 1, 'Resonance 1/vòng cap enforced strictly');
  assert.ok(foe._dtMarks['Không Ngân'] >= 1 && foe._dtMarks['Không Ngân'] <= 3, 'Không Ngân marks clamped to maxStacks=3');
  assert.equal(sb.C._dtRuntime.depth, 0, 'Recursion guard depth always restored to 0');

  // Lethal hit #1 saved by Thanh Liên Bất Diệt (1/trận)
  hero.cur = 50;
  const dmg1 = sb.cultIncomingDamage(hero, foe, 250, false, false);
  assert.ok(hero.cur - dmg1 >= 1, 'Lethal save keeps hero alive on first fatal blow');

  // Lethal hit #2 in same battle MUST NOT save again!
  hero.cur = 50;
  const dmg2 = sb.cultIncomingDamage(hero, foe, 250, false, false);
  assert.ok(dmg2 >= hero.cur, 'Lethal save strictly limited to 1/trận');
});

test('V24 Legacy Save Migration (V9/V22 → V24) preserves existing heroes, solo mode & syncs starter Chủ Kinh rank', () => {
  const sb = makeSandbox();
  const legacyV22 = {
    version: 9,
    saveVersion: 22,
    phase: 'hub',
    game: {
      floor: 16,
      gold: 320,
      mats: 12,
      party: [{ hero: true, heroId: 'Hàn Phong', n: 'Hàn Phong', lv: 22, xp: 10, base: { atk: 120, def: 70, spd: 88, hp: 380 }, max: 380, cur: 350, cult: { lv: 22, xp: 10 } }],
      v12: { protagonist: 'Hàn Phong', fragments: [0, 1] },
      g: [[0, 1, 0], [0, 1, 0], [0, 0, 0]],
      marks: [[null, null, null], [null, null, null], [null, null, null]],
      p: { x: 1, y: 1 }
    }
  };
  const migrated = sb.migrateSave(legacyV22);
  assert.equal(migrated.saveVersion, 24);
  assert.equal(migrated.game.gold, 320);
  assert.ok(migrated.game.daoTang && migrated.game.daoTang.heroes['Hàn Phong']);
  // lv=22 is Kim Đan (tier 2) -> starter Chủ Kinh auto-synced to rank 3 (Đại Tông Sư) so legacy save never stalls!
  assert.equal(migrated.game.daoTang.heroes['Hàn Phong'].manuals.tl_ban_nguyen.rank, 3);
  assert.equal(sb.validateState(migrated.game, { repair: true }).ok, true);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

import { elementalMultiplier, computeDamage, realmCurveMultiplier, evoLayerCurveMultiplier, createSideEffectGuard } from '../../src/modules/combat-engine.js';
import { hashSeed, mulberry32, findShortestPath } from '../../src/modules/map-renderer.js';
import { formatRunDuration, computeDaoCanReward } from '../../src/modules/ui-components.js';
import { createHookBus, sortTurnOrder } from '../../src/modules/game-loop.js';

function createSandbox() {
  const storage = new Map();
  const sandbox = {
    console,
    Date,
    Math,
    JSON,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    WeakSet,
    RegExp,
    Error,
    setTimeout: () => 1,
    clearTimeout: () => {},
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k)
    },
    navigator: {},
    location: { protocol: 'http:', hostname: '127.0.0.1' },
    document: {
      readyState: 'loading',
      addEventListener: () => {},
      body: { classList: { contains: () => false, toggle: () => {} } },
      querySelectorAll: () => []
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const file of ['src/platform/core.js', 'src/platform/storage.js']) {
    const code = fs.readFileSync(new URL('../../' + file, import.meta.url), 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }
  return sandbox;
}

test('1.5 HHL_CONFIG unifies 5 heroes & 6 Đại Cảnh Giới compressing 14 evolution layers', () => {
  const sb = createSandbox();
  assert.equal(sb.HHL_CONFIG.SAVE_VERSION, 26);
  assert.equal(sb.HHL_CONFIG.HERO_NAMES.length, 5);
  assert.deepEqual(Array.from(sb.HHL_CONFIG.HERO_INDICES), [0, 1, 2, 3, 4]);
  assert.equal(sb.HHL_CONFIG.MAX_REALMS, 6);
  assert.equal(sb.HHL_CONFIG.TOTAL_EVO_LAYERS, 14);
  assert.equal(sb.HHL_CONFIG.TOTAL_DAOS, 15);
  assert.equal(sb.HHL_CONFIG.TOTAL_MANUALS, 75);
  assert.equal(sb.HHL_CONFIG.MAX_SUB_DAO_RANK, 5);
  assert.equal(sb.HHL_CONFIG.MAX_CULT_LEVEL, 54);
  assert.deepEqual(Array.from(sb.HHL_CONFIG.REALM_NAMES), ['Luyện Khí', 'Trúc Cơ', 'Kim Đan', 'Nguyên Anh', 'Hóa Thần', 'Đăng Thiên']);
  assert.equal(sb.HHL_CONFIG.MAX_FRAGMENTS, 7);
  assert.equal(sb.HHL_CONFIG.CHAPTER_BIOME_ASSETS.length, 7);
});

test('2.1 HHL_HOOKS runs prioritized hooks and supports cancellation', () => {
  const sb = createSandbox();
  const order = [];
  sb.HHL_HOOKS.register('afterMove', 'late', () => order.push('late'), 80);
  sb.HHL_HOOKS.register('afterMove', 'early', () => order.push('early'), 10);
  sb.HHL_HOOKS.register('afterMove', 'mid', () => { order.push('mid'); return false; }, 50);
  const ctx = sb.HHL_HOOKS.run('afterMove', { step: 1 });
  assert.deepEqual(order, ['early', 'mid']);
  assert.equal(ctx.cancelled, true);
});

test('1.1 migrateSave upgrades legacy V9/14-realm saves to SAVE_VERSION=26 (6-realm 54-level scale)', () => {
  const sb = createSandbox();
  const legacySave = {
    version: 9,
    phase: 'hub',
    savedAt: 1700000000000,
    game: {
      floor: 3,
      party: [{ n: 'Hàn Phong', max: 240, cur: 200, lv: 3, cult: { lv: 126, xp: 12 } }],
      v12: { protagonist: 'Hàn Phong', fragments: [0, 0, 1, 99], companion_trust: { 'Hàn Phong': 2 } },
      g: [[0, 0, 0], [0, 1, 0], [0, 0, 0]],
      p: { x: 1, y: 1 }
    }
  };
  const migrated = sb.migrateSave(legacySave);
  assert.equal(migrated.saveVersion, 26);
  assert.equal(migrated.version, 9);
  assert.equal(migrated.migratedFrom, 9);
  assert.equal(migrated.game.party[0].cult.lv, 54); // compressed & clamped to 6*9 = 54 (Đăng Thiên Viên mãn)
  assert.deepEqual(Array.from(migrated.game.v12.fragments), [0, 1]); // deduped & capped
  assert.ok(migrated.game.runSeed && migrated.game.runSeed.length >= 4);
  assert.equal(migrated.game.v12.recruited['Hàn Phong'], true);
});

test('1.2 validateState passes valid state, auto-repairs minor bounds, and blocks fatal corruption', () => {
  const sb = createSandbox();
  const valid = {
    floor: 2,
    party: [{ heroId: 'Hàn Phong', n: 'Hàn Phong', max: 240, cur: 200, cult: { lv: 4 } }],
    v12: { protagonist: 'Hàn Phong', fragments: [0], recruited: { 'Hàn Phong': true }, recruitment: { 'Hàn Phong': 4 } },
    g: [[0, 0, 0], [0, 1, 0], [0, 0, 0]],
    marks: [[null, null, null], [null, null, null], [null, null, null]],
    p: { x: 1, y: 1 }
  };
  const okCheck = sb.validateState(valid, { repair: false });
  assert.equal(okCheck.ok, true);
  assert.equal(okCheck.fatal, false);

  const corrupt = {
    floor: 999,
    party: [],
    v12: { protagonist: 'Unknown', fragments: [0, 1, 2, 3, 4, 5, 6, 7] },
    g: null
  };
  const badCheck = sb.validateState(corrupt, { repair: true });
  assert.equal(badCheck.ok, false);
  assert.equal(badCheck.fatal, true);
  assert.ok(badCheck.errors.length >= 3);
});

test('2.3 Seed PRNG is deterministic for identical string seeds', () => {
  const a1 = mulberry32(hashSeed('THANH-KHAU-2026'));
  const a2 = mulberry32(hashSeed('THANH-KHAU-2026'));
  const b1 = mulberry32(hashSeed('HAN-UYEN-9999'));
  const seqA1 = [a1(), a1(), a1()];
  const seqA2 = [a2(), a2(), a2()];
  const seqB1 = [b1(), b1(), b1()];
  assert.deepEqual(seqA1, seqA2);
  assert.notDeepEqual(seqA1, seqB1);
});

test('4.1 Modular ES modules (combat 6-realm curve, map BFS, UI, game-loop) work accurately', () => {
  assert.equal(elementalMultiplier('Hỏa', 'Mộc'), 1.25);
  assert.equal(elementalMultiplier('Mộc', 'Hỏa'), 0.85);
  assert.ok(computeDamage({ atk: 100, def: 20, defIgnore: 0.25, crit: true }) > computeDamage({ atk: 100, def: 20 }));
  assert.ok(realmCurveMultiplier(5) > realmCurveMultiplier(0) * 4);
  assert.equal(realmCurveMultiplier(5), realmCurveMultiplier(13)); // capped cleanly at tier 5 (Đăng Thiên)
  assert.ok(evoLayerCurveMultiplier(13) > evoLayerCurveMultiplier(0) * 4);

  const guard = createSideEffectGuard();
  let calls = 0;
  guard(() => { calls++; guard(() => { calls++; }); });
  assert.equal(calls, 1);

  const grid = [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 1]
  ];
  const path = findShortestPath(grid, { x: 0, y: 0 }, { x: 2, y: 2 });
  assert.equal(path.length, 5);
  assert.equal(formatRunDuration(125000), '2 phút 05 giây');
  assert.ok(computeDaoCanReward({ floor: 7, battlesWon: 5, bossesDefeated: 1, fragments: 1, won: false }) >= 40);

  const bus = createHookBus();
  const seen = [];
  bus.register('tick', 'b', () => seen.push('b'), 20);
  bus.register('tick', 'a', () => seen.push('a'), 10);
  bus.run('tick');
  assert.deepEqual(seen, ['a', 'b']);

  const order = sortTurnOrder([{ n: 'A', cur: 10, spd: 90 }, { n: 'B', cur: 0, spd: 200 }, { n: 'C', cur: 20, spd: 120 }]);
  assert.deepEqual(order.map(u => u.n), ['C', 'A']);
});

test('V28 4-tier difficulty system scales monotonically and enforces Hell tactical precision rules', () => {
  const sb = createSandbox();
  const cfg = sb.HHL_CONFIG;
  assert.deepEqual(Array.from(cfg.DIFFICULTY_ORDER), ['casual', 'standard', 'hard', 'hell']);
  const [c, s, h, hell] = cfg.DIFFICULTY_ORDER.map(id => cfg.DIFFICULTY_MODES[id]);

  // Monotonic combat lethality & healing tightening
  assert.ok(c.enemyHp < s.enemyHp && s.enemyHp < h.enemyHp && h.enemyHp < hell.enemyHp);
  assert.ok(c.enemyAtk < s.enemyAtk && s.enemyAtk < h.enemyAtk && h.enemyAtk < hell.enemyAtk);
  assert.ok(c.healMult > s.healMult && s.healMult > h.healMult && h.healMult > hell.healMult);

  // Hell mode enforces strict tactical precision rules (not just HP sponge)
  assert.equal(hell.lockAutoBattle, true, 'Hell locks Auto-Battle');
  assert.equal(hell.startSp, 3, 'Hell tightens starting SP to 3');
  assert.equal(hell.startTac, 1, 'Hell tightens starting Tactic Points to 1');
  assert.ok(hell.toughBonus >= 2, 'Hell adds +2 Toughness layers');
  assert.ok(hell.chargeDefPen >= 0.4 && hell.chargeShieldPen >= 0.35, 'Hell punishes unguarded charges');
  assert.ok(hell.perfectGuardRiposteBonus >= 0.3 && hell.perfectGuardEnergy >= 10, 'Hell rewards timed Guard');
  assert.ok(hell.resistWardPct > 0 && hell.resistDmgMult < 0.7, 'Hell enforces elemental backlash');
  assert.ok(hell.enrageRound > 0 && hell.bossEnrageRound > 0, 'Hell enforces enrage timer');
  assert.ok(hell.goldMult > 1.2 && hell.manualExpMult > 1.2, 'Hell rewards skilled play with higher loot/EXP');

  // getDifficulty safely falls back to standard on missing/invalid state
  assert.equal(cfg.getDifficulty(null).id, 'standard');
  assert.equal(cfg.getDifficulty({ difficulty: 'hell' }).id, 'hell');
  assert.equal(cfg.getDifficulty({ difficulty: 'unknown_mode' }).id, 'standard');

  // validateState repairs missing/invalid difficulty cleanly
  const st = {
    floor: 1,
    difficulty: 'bogus',
    party: [{ heroId: 'Hàn Phong', n: 'Hàn Phong', cur: 100, max: 100, lv: 1, cult: { lv: 1 } }],
    v12: { protagonist: 'Hàn Phong', fragments: [], recruited: { 'Hàn Phong': true }, recruitment: { 'Hàn Phong': 4 } },
    g: [[0, 0, 0], [0, 1, 0], [0, 0, 0]],
    marks: [[null, null, null], [null, null, null], [null, null, null]],
    p: { x: 1, y: 1 }
  };
  const check = sb.validateState(st, { repair: true });
  assert.equal(check.ok, true);
  assert.equal(st.difficulty, 'standard');
});


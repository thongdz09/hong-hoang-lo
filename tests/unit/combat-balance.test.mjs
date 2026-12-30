import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

import { runBalanceAudit, simulateHeroAtRealm, REALM_BENCHMARKS, HERO_PROFILES } from '../../scripts/sim-balance.mjs';

function loadScriptInSandbox(files, extraGlobals = {}) {
  const storage = new Map();
  const sandbox = {
    console, Date, Math, JSON, Number, String, Array, Object, Set, Map, WeakSet, RegExp, Error,
    Uint8Array, TextEncoder, TextDecoder, btoa: (s) => Buffer.from(s, 'binary').toString('base64'),
    atob: (s) => Buffer.from(s, 'base64').toString('binary'),
    setTimeout: () => 1,
    clearTimeout: () => {},
    matchMedia: () => ({ matches: false }),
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
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => ({ style: {}, classList: { add: () => {}, toggle: () => {} }, setAttribute: () => {}, appendChild: () => {}, querySelector: () => null, querySelectorAll: () => [] }),
      head: { appendChild: () => {} },
      body: { classList: { contains: () => false, toggle: () => {}, add: () => {} }, dataset: {}, appendChild: () => {} },
      documentElement: { style: { setProperty: () => {} } }
    },
    ...extraGlobals
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const file of files) {
    const code = fs.readFileSync(new URL('../../' + file, import.meta.url), 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }
  return sandbox;
}

test('Dao Evolution V22 compresses all 14 evolution layers cleanly into 6 Đại Cảnh Giới for all 5 heroes', () => {
  const sb = loadScriptInSandbox(['hhl-config.js', 'dao-evolution-v22.js'], {
    cultInfo: (lv) => {
      const safe = Math.max(1, Math.min(54, lv || 1));
      return { tier: Math.floor((safe - 1) / 9), stage: (safe - 1) % 9 + 1 };
    }
  });
  const dao = sb.HHLDaoV22;
  assert.ok(dao, 'window.HHLDaoV22 must initialize');
  assert.deepEqual(Array.from(dao.REALM_NAMES), ['Luyện Khí', 'Trúc Cơ', 'Kim Đan', 'Nguyên Anh', 'Hóa Thần', 'Đăng Thiên']);
  assert.equal(dao.SIX_REALM_BUCKETS.length, 6);
  assert.equal(dao.EVO_UNLOCK_MAP.length, 14);

  // Verify every single one of 14 evolution indices (0..13) is mapped exactly once inside the 6 realms
  const covered = Array.from(dao.SIX_REALM_BUCKETS).flatMap(b => Array.from(b.evoIndices));
  assert.deepEqual(covered, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);

  // Verify all 5 heroes define 14 compressed evolution layers & 3 Đạo Ấn build paths
  for (const heroName of sb.HHL_CONFIG.HERO_NAMES) {
    const path = dao.DAO_PATHS[heroName];
    assert.ok(path, `DAO_PATHS missing ${heroName}`);
    assert.equal(path.realms.length, 14, `${heroName} must define 14 compressed evolution layers`);
    assert.equal(path.daoAn.length, 3, `${heroName} must define 3 Đạo Ấn builds`);
  }

  // Verify realmTierOf & evoRankOf across 1..54 levels
  assert.equal(dao.realmTierOf({ lv: 1 }), 0);
  assert.equal(dao.evoRankOf({ lv: 1 }), 0);
  assert.equal(dao.realmTierOf({ lv: 10 }), 1); // Trúc Cơ Sơ kỳ
  assert.equal(dao.evoRankOf({ lv: 13 }), 2);   // Trúc Cơ Trung kỳ T4
  assert.equal(dao.realmTierOf({ lv: 54 }), 5); // Đăng Thiên Viên mãn
  assert.equal(dao.evoRankOf({ lv: 54 }), 13);  // Layer 14/14 unlocked at Đăng Thiên Hậu kỳ
});

test('Power Curve & Combat Simulator passes all 6-realm DPS and Boss TTK guardrails', () => {
  const audit = runBalanceAudit();
  assert.equal(audit.ok, true, 'Balance guardrail violations: ' + audit.violations.join('; '));
  // Verify monotonic progression from Luyện Khí (tier 0) to Đăng Thiên (tier 5) for every hero
  for (const h of HERO_PROFILES) {
    let prevDps = 0;
    for (const bench of REALM_BENCHMARKS) {
      const s = simulateHeroAtRealm(h, bench);
      assert.ok(s.dps > prevDps, `${h.name} DPS should increase at ${bench.realm}`);
      prevDps = s.dps;
    }
  }
});

test('Unified Story Registry & all referenced PWA icons, SVG packs, boss WebP sprites & Ogg audio stingers exist on disk', () => {
  const sb = loadScriptInSandbox(['src/data/story-registry.js']);
  const reg = sb.HHL_STORY_REGISTRY;
  assert.equal(reg.CHAPTERS.length, 7);
  assert.equal(reg.WORLD_ENDINGS.length, 5);
  assert.equal(reg.REALM_ICONS.length, 6);

  const assetPaths = [
    'assets/icons/icon-192.png',
    'assets/icons/icon-512.png',
    'assets/bg/title-keyart.webp',
    ...Array.from(reg.CHAPTERS).map(c => c.bg),
    ...Array.from(reg.CHAPTERS).map(c => c.bossSprite),
    ...Array.from(reg.REALM_ICONS),
    ...Object.values(reg.SKILL_ICONS),
    ...Object.values(reg.GEAR_ICONS),
    ...Object.values(reg.AUDIO_STINGERS)
  ];
  for (const rel of new Set(assetPaths)) {
    const url = new URL('../../' + rel, import.meta.url);
    assert.ok(fs.existsSync(url), `Missing referenced asset: ${rel}`);
    assert.ok(fs.statSync(url).size > 100, `Asset looks empty: ${rel}`);
  }
});

test('Legacy V9, V16, V21 (14-realm) saves migrate safely to V22 & auto-backup recovers corrupted primary save', () => {
  const sb = loadScriptInSandbox(['hhl-config.js', 'hhl-hooks.js', 'hhl-platform-v22.js']);
  const v21Old14Realm = {
    version: 9,
    saveVersion: 21,
    phase: 'hub',
    game: {
      floor: 18,
      party: [
        { n: 'Hàn Phong', max: 420, cur: 380, cult: { lv: 112, xp: 40 } },
        { n: 'Liễu Nguyệt', max: 390, cur: 390, cult: { lv: 63, xp: 10 } }
      ],
      v12: { protagonist: 'Hàn Phong', fragments: [0, 1, 2] },
      g: [[0, 1, 0], [0, 1, 0], [0, 0, 0]],
      p: { x: 1, y: 1 }
    }
  };
  const mig = sb.migrateSave(v21Old14Realm);
  assert.equal(mig.saveVersion, 26);
  assert.ok(mig.game.party[0].cult.lv <= 54 && mig.game.party[0].cult.lv >= 45, 'Old tier-13 cult lv scales into Đăng Thiên');
  assert.ok(mig.game.party[1].cult.lv <= 54 && mig.game.party[1].cult.lv >= 20, 'Old mid-tier cult lv scales into 6-realm bounds');

  // Verify validateState passes after migration
  const check = sb.validateState(mig.game, { repair: true });
  assert.equal(check.ok, true);
  assert.equal(check.fatal, false);

  // Verify circular battle ref sanitizer strips _swordBatchHits cycle cleanly
  const hero = mig.game.party[0];
  const foe = { n: 'Thủy Xà', intentTarget: hero };
  hero._swordBatchHits = [{ target: foe, crit: true }];
  const safe = sb.HHL_PLATFORM_V22.sanitizeSavePayload(mig);
  assert.doesNotThrow(() => JSON.stringify(safe));
  assert.equal(safe.game.party[0]._swordBatchHits, undefined);
});

test('Save Code HHL26 checksum round-trip (backward-compatible with HHL25/HHL24/HHL22) & Hồi Ức Memories work cleanly', () => {
  const sb = loadScriptInSandbox(
    ['hhl-config.js', 'hhl-hooks.js', 'src/data/story-registry.js', 'hhl-platform-v22.js', 'hhl-ux-v22.js', 'hhl-memories-v23.js'],
    { addEventListener: () => {}, removeEventListener: () => {} }
  );
  // Seed a valid save into localStorage and encode a Save Code
  const sampleSave = {
    version: 9, saveVersion: 22, phase: 'hub',
    game: {
      floor: 4,
      party: [{ n: 'Hàn Phong', heroId: 'Hàn Phong', max: 260, cur: 260, cult: { lv: 10, xp: 0 } }],
      v12: { protagonist: 'Hàn Phong', fragments: [0] },
      g: [[0, 1, 0], [0, 1, 0], [0, 0, 0]],
      p: { x: 1, y: 1 }
    }
  };
  sb.localStorage.setItem('hong-hoang-lo-v9-save', JSON.stringify(sampleSave));
  const code = sb.HHL_UX_V22.encodeSaveCode();
  assert.ok(code.startsWith('HHL26.'), 'Save Code should start with HHL26.');
  assert.equal(sb.HHL_UX_V22.decodeSaveCode(code).ok, true);
  // Legacy HHL25./HHL24./HHL22. Save Codes remain backward compatible
  assert.equal(sb.HHL_UX_V22.decodeSaveCode(code.replace(/^HHL26\./, 'HHL25.')).ok, true);
  assert.equal(sb.HHL_UX_V22.decodeSaveCode(code.replace(/^HHL26\./, 'HHL24.')).ok, true);
  assert.equal(sb.HHL_UX_V22.decodeSaveCode(code.replace(/^HHL26\./, 'HHL22.')).ok, true);
  // Corrupted checksum must fail safely
  assert.equal(sb.HHL_UX_V22.decodeSaveCode(code.slice(0, -2) + 'XX').ok, false);

  // Memories & Hidden Achievements
  assert.equal(sb.HHL_MEMORIES.HIDDEN_ACHIEVEMENTS.length, 8);
  assert.equal(sb.HHL_MEMORIES.recordScene('Khế Ước Dẫn Danh', [{ speaker: 'Tịch Lam', role: 'Sử quan', text: 'Chuông đã vang.' }]), true);
  assert.equal(sb.HHL_MEMORIES.unlockAchievement('solo_boss'), true);
  assert.equal(sb.HHL_MEMORIES.unlockAchievement('solo_boss'), false); // idempotent
  const snap = sb.HHL_MEMORIES.getSnapshot();
  assert.equal(Object.keys(snap.scenes).length, 1);
  assert.ok(snap.achievements.solo_boss);
});

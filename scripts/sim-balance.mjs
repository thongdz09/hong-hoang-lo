#!/usr/bin/env node
/* ============================================================================
 * Hồng Hoang Lộ — Automated 6-Realm Combat & Power Curve Balance Simulator
 * Simulates all 5 heroes × 6 Đại Cảnh Giới (compressing 14 evolution layers)
 * against chapter benchmark bosses from docs/POWER_CURVE.md and verifies
 * DPS variance, Boss TTK, and anti-infinite-loop guardrails.
 * ============================================================================ */
import { elementalMultiplier, computeDamage, realmCurveMultiplier } from '../src/modules/combat-engine.js';

export const HERO_PROFILES = [
  { name: 'Hàn Phong',   role: 'Kiếm Tu', element: 'Mộc',  baseHp: 270, baseAtk: 60, baseDef: 24, crit: 0.25, critDmg: 1.70, roleDpsMod: 1.06, tradeoff: 'Kiếm Kiếp / Ngự Kiếm 1x/vòng' },
  { name: 'Liễu Nguyệt', role: 'Y Tu',    element: 'Thủy', baseHp: 255, baseAtk: 34, baseDef: 26, crit: 0.12, critDmg: 1.50, roleDpsMod: 0.62, sustainPerRound: 0.14, tradeoff: 'Phản Chấn 30/60/90' },
  { name: 'Thạch Cương', role: 'Thể Tu',  element: 'Thổ',  baseHp: 380, baseAtk: 40, baseDef: 38, crit: 0.10, critDmg: 1.50, roleDpsMod: 0.72, shieldPerRound: 0.13, tradeoff: 'Chắn trần 15% MaxHP/vòng' },
  { name: 'Diệm Linh',   role: 'Pháp Tu', element: 'Hỏa',  baseHp: 240, baseAtk: 64, baseDef: 20, crit: 0.20, critDmg: 1.65, roleDpsMod: 1.12, tradeoff: 'Quá áp Kiếp Hỏa / Lô Suy' },
  { name: 'Tạ Vân Chi',  role: 'Trận Tu', element: 'Kim',  baseHp: 260, baseAtk: 46, baseDef: 25, crit: 0.16, critDmg: 1.55, roleDpsMod: 0.86, partyAmp: 0.14, tradeoff: 'Can Thiệp 1x/lượt' }
];

export const REALM_BENCHMARKS = [
  { tier: 0, realm: 'Luyện Khí',  evoLayers: 1,  bossHp: 420,  bossAtk: 32,  bossDef: 14, targetTtk: [4, 9] },
  { tier: 1, realm: 'Trúc Cơ',    evoLayers: 3,  bossHp: 690,  bossAtk: 48,  bossDef: 20, targetTtk: [4, 10] },
  { tier: 2, realm: 'Kim Đan',    evoLayers: 5,  bossHp: 1180, bossAtk: 68,  bossDef: 28, targetTtk: [5, 11] },
  { tier: 3, realm: 'Nguyên Anh', evoLayers: 8,  bossHp: 2100, bossAtk: 96,  bossDef: 36, targetTtk: [5, 12] },
  { tier: 4, realm: 'Hóa Thần',   evoLayers: 11, bossHp: 3900, bossAtk: 132, bossDef: 48, targetTtk: [6, 13] },
  { tier: 5, realm: 'Đăng Thiên', evoLayers: 14, bossHp: 6200, bossAtk: 175, bossDef: 62, targetTtk: [7, 15] }
];

export function simulateHeroAtRealm(hero, bench) {
  const curve = realmCurveMultiplier(bench.tier);
  // Mechanism scaling reflects compressed 14 evolution layers inside 6 realms
  const evoBonus = 1 + (bench.evoLayers - 1) * 0.045;
  const atk = Math.round(hero.baseAtk * curve * evoBonus);
  const def = Math.round(hero.baseDef * curve);
  const maxHp = Math.round(hero.baseHp * curve);

  const avgCritMult = 1 + Math.min(0.85, hero.crit + bench.tier * 0.04) * (hero.critDmg - 1);
  const dmgPerRound = Math.round(
    computeDamage({
      atk,
      def: bench.bossDef,
      mult: hero.roleDpsMod * 1.18,
      defIgnore: hero.role === 'Kiếm Tu' ? 0.15 : (hero.role === 'Pháp Tu' ? 0.10 : 0.05),
      crit: false,
      elMult: elementalMultiplier(hero.element, 'Mộc')
    }) * avgCritMult
  );
  const effectiveHp = Math.round(maxHp * (1 + def / 90) * (1 + (hero.sustainPerRound || 0) * 3 + (hero.shieldPerRound || 0) * 3));
  return { hero: hero.name, role: hero.role, realm: bench.realm, tier: bench.tier, dps: dmgPerRound, ehp: effectiveHp };
}

export function simulatePartyBossTTK(bench) {
  // Party size scales naturally across the campaign (1 in Ch1 -> 3 mid -> 5 in Đăng Thiên)
  const partySize = bench.tier === 0 ? 1 : bench.tier === 1 ? 2 : bench.tier === 2 ? 3 : bench.tier === 3 ? 4 : 5;
  const roster = HERO_PROFILES.slice(0, partySize);
  const partyScaleBossHp = bench.bossHp * (0.45 + partySize * 0.32);
  let totalDps = 0;
  let amp = 1.0;
  for (const h of roster) {
    const stat = simulateHeroAtRealm(h, bench);
    totalDps += stat.dps;
    if (h.partyAmp) amp += h.partyAmp;
  }
  const rounds = Math.max(1, Math.ceil(partyScaleBossHp / Math.max(1, totalDps * amp)));
  return { realm: bench.realm, tier: bench.tier, partySize, partyDps: Math.round(totalDps * amp), bossHp: Math.round(partyScaleBossHp), ttk: rounds, targetTtk: bench.targetTtk };
}

export function runBalanceAudit() {
  const violations = [];
  const summary = [];
  for (const bench of REALM_BENCHMARKS) {
    const heroStats = HERO_PROFILES.map(h => simulateHeroAtRealm(h, bench));
    const dpsOnly = heroStats.filter(x => x.role === 'Kiếm Tu' || x.role === 'Pháp Tu').map(x => x.dps);
    const avgCarryDps = dpsOnly.reduce((a, b) => a + b, 0) / dpsOnly.length;
    for (const st of heroStats) {
      if (st.dps > avgCarryDps * 1.22) {
        violations.push(`${bench.realm}: ${st.hero} DPS (${st.dps}) exceeds +22% carry guardrail (${Math.round(avgCarryDps * 1.22)})`);
      }
      if (st.dps <= 0 || st.ehp <= 0) {
        violations.push(`${bench.realm}: ${st.hero} produced non-positive stats`);
      }
    }
    const bossSim = simulatePartyBossTTK(bench);
    if (bossSim.ttk < bench.targetTtk[0] || bossSim.ttk > bench.targetTtk[1]) {
      violations.push(`${bench.realm}: Boss TTK ${bossSim.ttk} rounds outside target [${bench.targetTtk[0]}..${bench.targetTtk[1]}]`);
    }
    summary.push({ bench, heroStats, bossSim });
  }
  return { ok: violations.length === 0, violations, summary };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const audit = runBalanceAudit();
  console.log('\n=== HỒNG HOANG LỘ — 6 ĐẠI CẢNH GIỚI POWER CURVE SIMULATION ===\n');
  console.log('| Cảnh Giới | Tầng Nén | Đội Hình | Party DPS | Boss HP | TTK (Vòng) | Mục Tiêu | Trạng Thái |');
  console.log('|---|---:|---:|---:|---:|---:|---|---|');
  for (const row of audit.summary) {
    const { bench, bossSim } = row;
    const status = (bossSim.ttk >= bench.targetTtk[0] && bossSim.ttk <= bench.targetTtk[1]) ? 'OK' : 'WARN';
    console.log(`| ${bench.realm} | ${bench.evoLayers}/14 | ${bossSim.partySize} | ${bossSim.partyDps} | ${bossSim.bossHp} | ${bossSim.ttk} | ${bench.targetTtk[0]}–${bench.targetTtk[1]} | ${status} |`);
  }
  if (!audit.ok) {
    console.error('\nBalance Guardrail Violations:\n - ' + audit.violations.join('\n - '));
    process.exit(1);
  }
  console.log('\n✓ All 6 Đại Cảnh Giới (5 heroes × 14 compressed layers) passed balance guardrails!\n');
}

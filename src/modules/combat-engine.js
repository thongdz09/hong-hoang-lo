/**
 * Hồng Hoang Lộ — Modular Combat Engine (ES Module)
 * Pure combat math, elemental advantage, 14-realm scaling & anti-loop guard.
 */

export const ELEMENT_COUNTER = Object.freeze({
  'Hỏa': 'Mộc',
  'Mộc': 'Thổ',
  'Thổ': 'Thủy',
  'Thủy': 'Hỏa',
  'Kim': 'Mộc'
});

export function elementalMultiplier(attackerEl, defenderEl) {
  if (!attackerEl || !defenderEl) return 1.0;
  if (ELEMENT_COUNTER[attackerEl] === defenderEl) return 1.25;
  if (ELEMENT_COUNTER[defenderEl] === attackerEl) return 0.85;
  return 1.0;
}

export function computeDamage({ atk = 20, def = 10, mult = 1.0, defIgnore = 0, crit = false, critDmg = 1.5, elMult = 1.0 }) {
  const effectiveDef = Math.max(0, def * (1 - Math.max(0, Math.min(0.85, defIgnore))));
  const mitigation = 100 / (100 + effectiveDef * 2.1);
  const raw = Math.max(1, atk * mult * mitigation * elMult * (crit ? critDmg : 1.0));
  return Math.max(1, Math.round(raw));
}

export function realmCurveMultiplier(realmTier) {
  const t = Math.max(0, Math.min(13, Math.floor(Number(realmTier) || 0)));
  // Smooth exponential curve matching 14 Đại Cảnh Giới (Luyện Khí → Hỗn Nguyên)
  return Number((1 + t * 0.22 + Math.pow(t, 1.45) * 0.045).toFixed(3));
}

export function createSideEffectGuard() {
  let active = false;
  return function runGuarded(fn) {
    if (active) return undefined;
    active = true;
    try {
      return fn();
    } finally {
      active = false;
    }
  };
}

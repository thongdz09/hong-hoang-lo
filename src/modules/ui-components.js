/**
 * Hồng Hoang Lộ — Modular UI & Formatting Helpers (ES Module)
 */

export function formatRunDuration(ms) {
  const sec = Math.max(1, Math.floor((Number(ms) || 0) / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} phút ${String(s).padStart(2, '0')} giây`;
}

export function sanitizeHtml(text) {
  return String(text || '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

export function computeDaoCanReward({ floor = 1, battlesWon = 0, bossesDefeated = 0, fragments = 0, clues = 0, won = false }) {
  return Math.max(
    8,
    Math.max(1, floor) * 3 +
    Math.max(0, battlesWon) * 2 +
    Math.max(0, bossesDefeated) * 12 +
    Math.max(0, fragments) * 10 +
    Math.max(0, clues) * 2 +
    (won ? 45 : 0)
  );
}

/**
 * Hồng Hoang Lộ — Modular Map & Deterministic Seed Utilities (ES Module)
 * Seeded PRNG (FNV-1a + Mulberry32) and BFS pathfinder for floor navigation.
 */

export function hashSeed(input) {
  const str = String(input == null ? '' : input).trim();
  if (!str) return 1337;
  if (/^\d+$/.test(str)) return (Number(str) >>> 0) || 1337;
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 1337;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function findShortestPath(grid, start, goal) {
  if (!Array.isArray(grid) || !grid.length || !start || !goal) return null;
  const rows = grid.length, cols = grid[0].length;
  const key = (x, y) => x + ',' + y;
  const q = [[start.x, start.y]];
  const parent = new Map([[key(start.x, start.y), null]]);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (q.length) {
    const [x, y] = q.shift();
    if (x === goal.x && y === goal.y) {
      const path = [];
      let cur = key(x, y);
      while (cur) {
        const [cx, cy] = cur.split(',').map(Number);
        path.push({ x: cx, y: cy });
        cur = parent.get(cur);
      }
      return path.reverse();
    }
    for (const [dx, dy] of dirs) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || !grid[ny][nx]) continue;
      const nk = key(nx, ny);
      if (parent.has(nk)) continue;
      parent.set(nk, key(x, y));
      q.push([nx, ny]);
    }
  }
  return null;
}

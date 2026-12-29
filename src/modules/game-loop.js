/**
 * Hồng Hoang Lộ — Modular Game Loop & Hook Bus (ES Module)
 */

export function createHookBus() {
  const map = Object.create(null);
  return {
    register(event, id, fn, priority = 50) {
      if (!map[event]) map[event] = [];
      const list = map[event];
      const idx = list.findIndex(x => x.id === id);
      const entry = { id, fn, priority };
      if (idx >= 0) list[idx] = entry;
      else list.push(entry);
      list.sort((a, b) => a.priority - b.priority);
      return () => {
        const i = list.findIndex(x => x.id === id);
        if (i >= 0) list.splice(i, 1);
      };
    },
    run(event, ctx = {}) {
      const list = map[event] || [];
      for (const item of list.slice()) {
        const out = item.fn(ctx);
        if (out === false || ctx.cancelled) {
          ctx.cancelled = true;
          break;
        }
      }
      return ctx;
    },
    list(event) {
      return (map[event] || []).map(x => x.id);
    }
  };
}

export function sortTurnOrder(units) {
  return (units || [])
    .filter(u => u && (u.cur || 0) > 0)
    .slice()
    .sort((a, b) => (Number(b.spd) || 0) - (Number(a.spd) || 0));
}

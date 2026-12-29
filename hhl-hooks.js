/* Hồng Hoang Lộ — Central State Bus & Hook Registry (window.HHL_HOOKS).
   Replaces uncontrolled global function monkey-patching with deterministic,
   prioritized, traceable event hooks across all game modules. */
(function (global) {
  'use strict';

  const registry = Object.create(null);
  const history = [];
  let traceEnabled = false;

  function ensureList(eventName) {
    if (!registry[eventName]) registry[eventName] = [];
    return registry[eventName];
  }

  function register(eventName, id, handler, priority) {
    if (!eventName || typeof handler !== 'function') return () => {};
    const list = ensureList(eventName);
    const key = String(id || ('hook_' + (list.length + 1)));
    const prio = Number.isFinite(priority) ? priority : 50;
    const existingIdx = list.findIndex(item => item.id === key);
    const entry = { id: key, handler, priority: prio };
    if (existingIdx >= 0) list[existingIdx] = entry;
    else list.push(entry);
    list.sort((a, b) => a.priority - b.priority);
    return () => unregister(eventName, key);
  }

  function unregister(eventName, id) {
    const list = registry[eventName];
    if (!list) return false;
    const idx = list.findIndex(item => item.id === id);
    if (idx >= 0) {
      list.splice(idx, 1);
      return true;
    }
    return false;
  }

  function run(eventName, payload) {
    const list = registry[eventName];
    const ctx = payload && typeof payload === 'object' ? payload : { value: payload };
    if (traceEnabled) {
      const stamp = { ts: Date.now(), event: eventName, hooks: list ? list.map(h => h.id) : [] };
      history.push(stamp);
      if (history.length > 120) history.shift();
      console.debug('[HHL_HOOKS]', eventName, stamp.hooks);
    }
    if (!list || !list.length) return ctx;
    for (const item of list.slice()) {
      try {
        const res = item.handler(ctx);
        if (res === false || ctx.cancelled) {
          ctx.cancelled = true;
          break;
        }
      } catch (err) {
        console.error('[HHL_HOOKS] Error in hook "' + eventName + ':' + item.id + '"', err);
        if (eventName !== 'onError') {
          run('onError', { source: 'HHL_HOOKS:' + eventName + ':' + item.id, error: err });
        }
      }
    }
    return ctx;
  }

  function list(eventName) {
    if (eventName) return (registry[eventName] || []).map(h => ({ id: h.id, priority: h.priority }));
    const out = {};
    for (const key of Object.keys(registry)) {
      out[key] = registry[key].map(h => ({ id: h.id, priority: h.priority }));
    }
    return out;
  }

  function setTrace(enabled) {
    traceEnabled = !!enabled;
  }

  function getHistory() {
    return history.slice();
  }

  const api = {
    register,
    on: register,
    unregister,
    off: unregister,
    run,
    emit: run,
    list,
    setTrace,
    getHistory
  };

  global.HHL_HOOKS = api;
})(typeof window !== 'undefined' ? window : globalThis);

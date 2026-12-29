/* Hồng Hoang Lộ — Offline Service Worker (V22).
   Caches core HTML/JS/manifest assets for 100% offline play on mobile & desktop
   using Network-First for index.html and Stale-While-Revalidate for versioned scripts. */
const CACHE_NAME = 'hong-hoang-lo-v22-20261229-r2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './hhl-config.js',
  './hhl-hooks.js',
  './thien-danh-v16.js',
  './thien-danh-expanded.js',
  './dialogue-ui.js',
  './codex.js',
  './story-rules.js',
  './gameplay-update-v20.js',
  './dao-evolution-v21.js',
  './cutscene-cinema-v21.js',
  './hhl-platform-v22.js',
  './hhl-ux-v22.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS.map(url => new Request(url, { cache: 'reload' }))).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML & JS so fresh deploys stay version-consistent online,
  // falling back seamlessly to cached copies when offline.
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html') || url.pathname.endsWith('.js')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
    return;
  }

  // Stale-while-revalidate for images, audio, manifests, and static media
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});

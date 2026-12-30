/* Hồng Hoang Lộ — Mobile-Optimized Offline Service Worker (V23).
   Precaches ONLY the lean Title Screen + Chapter 1 shell so first mobile load stays fast;
   later biome WebPs, boss battle sprites, portraits & acoustic Ogg stingers lazy-cache on demand! */
const CACHE_NAME = 'hong-hoang-lo-hhl-v27.1.1-cutscene-duration';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icons/icon-192.png',
  './assets/bg/title-keyart.webp',
  './assets/bg/biome-forest.webp',
  './src/styles/core.css',
  './src/styles/theme.css',
  './src/core/engine.js',
  './src/core/campaign.js',
  './src/platform/core.js',
  './src/data/story-registry.js',
  './src/data/dao-tang-data.js',
  './src/story/thien-danh.js',
  './src/story/narrative-ui.js',
  './src/systems/gameplay.js',
  './src/systems/audio.js',
  './src/systems/presentation.js',
  './src/systems/dao-evolution.js',
  './src/systems/cinema.js',
  './src/systems/dao-tang-engine.js',
  './src/systems/dao-tang-ui.js',
  './src/platform/storage.js',
  './src/platform/ux.js'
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

  // Network-first for HTML, JS, and CSS so fresh deploys stay version-consistent online,
  // falling back seamlessly to cached copies when offline.
  if (
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css')
  ) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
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

  // Lazy Stale-While-Revalidate for chapter WebPs, boss sprites, SVG icons, and Ogg audio stingers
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

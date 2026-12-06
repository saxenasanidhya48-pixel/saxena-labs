// Service Worker for Magic Lantern Studio PWA (Instant Offline Cache-First)
const CACHE_NAME = 'neon-studio-cache-v23';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  // Navigation request (Opening app from Home screen / Start Menu / Taskbar)
  if (e.request.mode === 'navigate') {
    e.respondWith(
      caches.match('./index.html').then((cached) => {
        if (cached) {
          // Serve from cache instantly, fetch in background if server is alive
          fetch(e.request).then((networkRes) => {
            if (networkRes && networkRes.status === 200) {
              const resClone = networkRes.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', resClone));
            }
          }).catch(() => {});
          return cached;
        }
        return fetch(e.request).catch(() => caches.match('./'));
      })
    );
    return;
  }

  // Static assets (CSS, JS, icons, JSON)
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(e.request).catch(() => {
        return new Response('', { status: 408, statusText: 'Offline Fallback' });
      });
    })
  );
});

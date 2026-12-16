const CACHE_NAME = 'catholic-games-auto-v12-ch1-ch2-games';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('/api/')) return;
  // Let browser fetch the 4.5 MB dra.json directly to avoid mobile SW clone/quota failures
  if (event.request.url.includes('dra.json')) return;
  // Do not block or cache-fail on cross-origin R2 requests
  if (event.request.url.includes('pub-940e465cda6146d5a358441d551b89f8.r2.dev')) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request).then((c) => c || Response.error()))
    );
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Save a fresh copy of every page/game visited into cache automatically
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone))
          );
        }
        return networkResponse;
      })
      .catch(() => {
        // If offline, serve the saved copy from cache
        return caches.match(event.request).then((cached) => cached || Response.error());
      })
  );
});

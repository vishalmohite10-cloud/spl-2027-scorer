/* SPL 2027 PWA service worker.
   Deliberately network-only: never cache the scorer HTML or live Firestore state.
   This avoids stale match screens after a new deployment or during live scoring. */
const SW_VERSION = 'spl-pwa-network-only-v1';

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Remove only caches owned by this SPL worker, if a future version creates any.
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('spl-pwa-') && name !== SW_VERSION)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || request.method !== 'GET') return;

  // Network-only by design. No score, app shell, or Firestore response is cached.
  event.respondWith(fetch(request).catch(() => {
    if (request.mode === 'navigate') {
      return new Response(
        '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>SPL 2027 offline</title><body style="margin:0;background:#0d1117;color:#f0f6fc;font:16px system-ui;display:grid;min-height:100vh;place-items:center;text-align:center"><main><h2>SPL 2027</h2><p>You appear to be offline.</p><p>Reconnect to the internet to view the latest live score.</p></main></body>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }
    return Response.error();
  }));
});

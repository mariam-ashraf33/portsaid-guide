// sw.js - PWA service worker
// Strategy: network-first for the app shell (HTML/CSS/JS) so updates reach
// phones immediately; cache-first only for heavy media (images/video/fonts).
const CACHE = 'ps-guide-v5';
const STATIC = [
  '/',
  '/index.html',
  '/client/css/style.css',
  '/client/js/bootstrap.js',
  '/client/js/app.js',
  '/manifest.webmanifest',
  '/client/img/icons/icon-192.png',
  '/client/img/icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(STATIC)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const stale = keys.filter((k) => k !== CACHE);
    await Promise.all(stale.map((k) => caches.delete(k)));
    await self.clients.claim();
    // Upgraded from an older worker: force-reload open tabs once so they pick
    // up the new app shell immediately (their cached HTML has no reload hook).
    if (stale.length) {
      const wins = await self.clients.matchAll({ type: 'window' });
      await Promise.all(wins.map((w) => w.navigate(w.url).catch(() => {})));
    }
  })());
});

function isMedia(url) {
  return url.origin !== location.origin ||
    /\.(png|jpe?g|gif|webp|svg|mp4|webm|woff2?|ttf|otf|ico)$/i.test(url.pathname);
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;

  // API: network only, clean offline error
  if (url.pathname.startsWith('/api/')) {
    e.respondWith(
      fetch(e.request).catch(() => new Response(JSON.stringify({ error: 'offline' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      }))
    );
    return;
  }

  // Media: cache-first (big files, rarely change)
  if (isMedia(url)) {
    e.respondWith(
      caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
        if (res.ok && url.origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit))
    );
    return;
  }

  // App shell (HTML/CSS/JS): network-first, fall back to cache when offline
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok && url.origin === location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});

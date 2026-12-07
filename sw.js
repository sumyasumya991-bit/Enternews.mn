/* Enter News — апп горимын service worker.
   Үргэлж интернетээс шинэ хувилбарыг авна; интернетгүй үед сүүлд үзсэнийг харуулна. */
const CACHE = 'enternews-v5';
const CORE = ['/', '/index.html', '/assets/extras.css', '/assets/dark.css', '/assets/extras.js', '/assets/market.js', '/assets/toolol.js', '/assets/logo.png', '/assets/icon-192.png', '/manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || /\.(mp4|webm)$/i.test(u.pathname)) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('/') : undefined))));
});

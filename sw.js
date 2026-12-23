// Lets the app open without internet. The page itself is fetched fresh first, so updates arrive.
const CACHE = 'bp-1';
const FILES = ['./', 'qrcode.min.js', 'jspdf.umd.min.js', 'public-sans.woff2', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bp-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(x => {
      if (x.ok) { const copy = x.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy))); }
      return x;
    }).catch(() => caches.match('./')));
  } else e.respondWith(caches.match(r).then(x => x || fetch(r)));
});

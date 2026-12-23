// Rangkaian dahulu supaya versi baharu terus sampai; salinan simpanan digunakan bila offline.
// Rekod kucing berada dalam IndexedDB dan tidak disentuh oleh fail ini.
const CACHE = 'diari-fip-v1';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'])));
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request);
      if (r.ok) e.waitUntil(c.put(e.request, r.clone()));
      return r;
    } catch (x) {
      const hit = await c.match(e.request) || (e.request.mode === 'navigate' && await c.match('./'));
      if (hit) return hit;
      throw x;
    }
  })());
});

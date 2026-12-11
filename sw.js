const C = 'sand-pits-v10';
const ASSETS = ['./', 'index.html', 'teste.html', 'manifest.json', 'icon.svg', 'sw.js'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(C)
      .then(c => Promise.all(ASSETS.map(a => c.add(a).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true })
      .then(r => r || fetch(e.request).then(resp => {
        const copy = resp.clone();
        caches.open(C).then(c => c.put(e.request, copy)).catch(() => {});
        return resp;
      }).catch(() => caches.match('index.html')))
  );
});

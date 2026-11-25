// Service worker mínimo: hace la app instalable y deja la portada disponible sin conexión.
self.addEventListener('install', (e) => e.waitUntil(caches.open('cp-v1').then((c) => c.addAll(['/']))))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('/api/')) return
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request).then((r) => r || caches.match('/'))))
})

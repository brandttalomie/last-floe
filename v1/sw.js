// Keeps files that carry a version number on the phone, so the game opens fast next time. The page itself comes fresh whenever
// there is a connection; without one the last copy is used, so a phone with no signal can still play the bots.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.mode === 'navigate' && u.origin === location.origin) return void e.respondWith((async () => {
    const c = await caches.open('pen-pages-v1'), key = u.origin + u.pathname;
    try { const r = await fetch(e.request); if (r.ok && !r.redirected) { const copy = r.clone(); e.waitUntil(c.put(key, copy).catch(() => {})); } return r; }
    catch (x) { const hit = await c.match(key); if (hit) return hit; throw x; }
  })()); if (e.request.method !== 'GET' || u.origin !== location.origin || (!/^\?v=\d+$/.test(u.search) && !/\/font\/\w+\.woff2$/.test(u.pathname))) return;
  e.respondWith((async () => {
    const c = await caches.open('pen-island'), hit = await c.match(u.href); if (hit) return hit;
    const r = await fetch(e.request); if (r.ok && r.status === 200) { const copy = r.clone(); e.waitUntil((async () => { for (const k of await c.keys()) if (new URL(k.url).pathname === u.pathname) await c.delete(k); await c.put(u.href, copy); })().catch(() => {})); } return r;
  })());
});

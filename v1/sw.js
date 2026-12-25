// Keeps files that carry a version number on the phone, so the game opens fast next time. The page itself always comes fresh.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !/^\?v=\d+$/.test(u.search)) return;
  e.respondWith((async () => {
    const c = await caches.open('pen-island'), hit = await c.match(u.href); if (hit) return hit;
    const r = await fetch(e.request); if (r.ok && r.status === 200) { const copy = r.clone(); e.waitUntil((async () => { for (const k of await c.keys()) if (new URL(k.url).pathname === u.pathname) await c.delete(k); await c.put(u.href, copy); })().catch(() => {})); } return r;
  })());
});

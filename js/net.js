// Live link between phones. Each phone publishes its own small state; everyone reads everyone's.
// On the web, phones connect straight to each other: one phone is the hub and passes messages on.
// If the hub drops out, another phone takes over. Inside Claude it uses the built-in room instead.
export const web = !window.claude?.use;
let room = null, sent = {}, others = []; const subs = new Set();
const tell = () => subs.forEach(f => f());

// ---- web: PeerJS (its free public service introduces the phones, then they talk directly) ----
const wait = ms => new Promise(r => setTimeout(r, ms)), T = () => Date.now();
const id = (code, gen) => `last-floe-${code}-${gen}`;
let token; try { token = sessionStorage.getItem('lf-token') || Math.random().toString(36).slice(2); sessionStorage.setItem('lf-token', token); } catch { token = Math.random().toString(36).slice(2); }
let lib, peer = null, up = null, hub = false, hubAt = 0, downs = new Map(), gen = 0, run = 0, lostOnce = false, due = false, lonely = 0;

const load = () => lib ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/peerjs.min.js'; s.onload = ok; s.onerror = () => { lib = null; no(); }; document.head.append(s); });
function open(name) {                                         // register with the introduction service
  return new Promise(async (ok, no) => {
    try { await load(); } catch { return no('load'); }
    const o = { ...(window.__peerOpts || {}), ...(name ? { token } : {}) }, p = name ? new window.Peer(name, o) : new window.Peer(o), t = setTimeout(() => { p.destroy(); no('timeout'); }, 9000);
    p.on('open', () => { clearTimeout(t); ok(p); });
    p.on('error', e => { if (p.open) return; clearTimeout(t); p.destroy(); no(e.type); });
    p.on('disconnected', () => { if (!p.destroyed && p === peer) setTimeout(() => { if (!p.destroyed && p.disconnected && p === peer) try { p.reconnect(); } catch {} }, 700); });
  });
}
function dial(p, name, ms = 5500) {                           // resolves to an open connection, or null
  return new Promise(ok => {
    let c; const end = r => { clearTimeout(t); p.off('error', bad); if (!r) try { c?.close(); } catch {} ok(r); }, t = setTimeout(() => end(null), ms);
    const bad = e => { if (e.type === 'peer-unavailable' && !String(e.message).includes(name)) return; end(null); };
    p.on('error', bad); c = p.connect(name, { reliable: true, serialization: 'json' }); if (!c) return end(null); c.on('open', () => end(c));
  });
}
function scan(p, code, gens, ms) {                             // try several hubs at once, first to answer wins
  gens = [...new Set(gens)].filter(g => g >= 0);
  return new Promise(ok => { let left = gens.length, won = false; gens.forEach(async g => { const c = await dial(p, id(code, g), ms); if (c) { if (won) c.close(); else { won = true; ok({ c, g }); } } if (!--left && !won) ok(null); }); });
}
function stop() { run++; try { peer?.destroy(); } catch {} peer = null; up = null; hub = false; downs.clear(); others = []; }

async function beHub(code, g, me) {
  const p = await open(id(code, g)); if (me !== run) { p.destroy(); return; }
  peer = p; hub = true; hubAt = lostOnce ? T() : 0; gen = g; up = null; downs.clear(); lonely = T();
  p.on('connection', c => {
    c.on('open', () => { c.at = T(); downs.set(c, null); relay(); });
    c.on('data', d => { c.at = T(); if (d && typeof d.p?.pid === 'string' && JSON.stringify(d).length < 9000) { downs.set(c, d.p); relay(); } });
    const gone = () => { if (downs.delete(c)) relay(); }; c.on('close', gone); c.on('error', gone);
  });
  relay();
}
function relay() { if (due) return; due = true; setTimeout(() => {   // hub: hand everyone the full picture
  due = false; if (!hub) return; const all = [...downs.values()].filter(Boolean); others = all.filter(p => p.pid !== sent.pid);
  for (const [c, own] of downs) if (c.open) try { c.send({ all: [sent, ...all.filter(p => p.pid !== own?.pid)] }); } catch {}
  tell(); }, 40); }
function beGuest(c, g, me) {
  up = c; hub = false; gen = g; lostOnce = false; c.at = T();
  c.on('data', d => { if (me !== run) return; c.at = T(); if (Array.isArray(d?.all)) { others = d.all.filter(p => p && p.pid !== sent.pid); tell(); } });
  const gone = () => { if (me === run && up === c) { up = null; lostOnce = true; go(gen, true); } }; c.on('close', gone); c.on('error', gone); c.gone = gone;
  c.send({ p: sent });
}
async function go(from, mayHost, fresh) {                     // find the hub for this code, or become it
  stop(); const me = run, code = sent.code; if (!code) return;
  for (let round = 0; me === run; round++) {
    try {
      if (fresh) { fresh = false; await beHub(code, from, me); return; }
      const p = await open(); if (me !== run) return p.destroy(); peer = p;
      const found = await scan(p, code, [from, from + 1, from + 2, 0, 1], mayHost ? 3000 : 5500); if (me !== run) return p.destroy(); if (found) return beGuest(found.c, found.g, me);
      p.destroy(); peer = null; if (mayHost) { await wait(Math.random() * 700); if (me !== run) return; await beHub(code, lostOnce ? from + 1 : from, me); return; }
    } catch (e) { if (me !== run) return; }
    await wait(1200);
  }
}
setInterval(async () => {                                     // heartbeat and housekeeping
  if (!web || !sent.code) return; const t = T();
  if (up) { if (t - up.at > 6500) { const c = up; try { c.close(); } catch {} if (up === c) c.gone(); } else try { up.send({ p: sent }); } catch {} }
  if (hub) {
    for (const c of [...downs.keys()]) if (t - c.at > 6500) { downs.delete(c); try { c.close(); } catch {} } relay();
    if (downs.size) lonely = t; else if (t - lonely > 6000 && peer?.open) {   // alone: has the game moved to another hub?
      lonely = t + Math.random() * 4000; const me = run, code = sent.code, own = gen;
      const found = await scan(peer, code, [own + 1, own + 2, own - 1], 4000); if (me !== run || !found) return; found.c.close(); if (!downs.size) go(found.g, true);
    }
  }
}, 2000);
if (web) { addEventListener('pagehide', () => { try { peer?.destroy(); } catch {} }); addEventListener('pageshow', e => { if (e.persisted) location.reload(); }); document.addEventListener('visibilitychange', () => { if (!document.hidden && peer?.disconnected && !peer.destroyed) try { peer.reconnect(); } catch {} }); }

export const net = {
  ready: (async () => {
    if (web) return !!window.RTCPeerConnection;
    try { room = await window.claude.use('room'); } catch { room = null; }
    if (!room) return false;
    room.onPeers(tell, () => { room = null; tell(); });
    if (Object.keys(sent).length) room.presence(sent).catch(() => {});
    return true;
  })(),
  live: () => web || !!room,
  connected: () => web ? (hub ? !!peer && T() - hubAt > 7000 : !!up) : !!room && room.connected(),
  onChange: f => subs.add(f),
  publish(patch) {
    const was = sent.code; Object.assign(sent, patch);
    if (!web) { room?.presence(patch).catch(() => {}); return; }
    for (const k in sent) if (sent[k] === null) delete sent[k];
    if (sent.code !== was) { lostOnce = false; if (sent.code) go(0, !!sent.g, sent.g?.v === 0); else stop(); return; }
    if (hub) relay(); else if (up) try { up.send({ p: sent }); } catch {}
  },
  peers() {                                                   // other phones only, checked before use
    if (web) return others.filter(p => p && typeof p.pid === 'string');
    if (!room) return [];
    return room.peers().filter(p => !p.sameTab && p.kind === 'viewer' && typeof p.presence?.pid === 'string').map(p => p.presence);
  },
};

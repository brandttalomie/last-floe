// Testers and the owner: notes on the games, what became of them, and how they get from one phone to another.
//
// This code is public, so neither password is in it, only fingerprints (js/shelf.js). What travels between phones goes over the
// same public relays as the game, scrambled with the tester code. A tester's phone keeps a note and sends it again until the
// owner has answered that it arrived. The owner's own devices keep each other up to date, scrambled with the owner's password.
// New tester code: node tools/tester-code.mjs, put the fingerprint in js/shelf.js, rebuild everything. The old code stops working.
//
// On this phone:  lf-drafts  notes not sent yet     lf-sent  a tester's own notes     lf-notes  the owner's records
//                 lf-testers who has been about     lf-tkey, lf-okey  what the notes are scrambled with
// On the relays:  n/ a note   a/ the owner's answer to it   h/ a tester saying hello   (owner's devices) r/ a record   ask
import * as Shelf from './shelf.js';
import { out, LABS } from './access.js';
const COUNT = 'last-floe/count/v1/'; // js/count.js
const TOP = 'last-floe/notes/',
  RELAYS = window.__relays || [
    'wss://mqtt.eclipseprojects.io:443/mqtt',
    'wss://broker.emqx.io:8084/mqtt',
    'wss://broker.hivemq.com:8884/mqtt',
    'wss://test.mosquitto.org:8081/mqtt',
  ], // the ones that throw a note away again after a week
  WEEK = 604800;
export const KINDS = ['Bug', 'Idea', 'Feels off', 'Love it'];
export const STATES = ['New', 'Working on it', 'Fixed', 'Not now'];
export const PLACES = [...Object.values(Shelf.GAMES), 'Fishy Business', 'Rooms and menus', 'Something else'];
const B64 = b => {
    let s = '';
    for (const x of b) s += String.fromCharCode(x);
    return btoa(s);
  },
  raw = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)),
  hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join(''),
  E = new TextEncoder(),
  read = (k, d) => {
    try {
      const v = JSON.parse(Shelf.get(k));
      return v && Array.isArray(v) === Array.isArray(d) && typeof v === 'object' ? v : d;
    } catch {
      return d;
    }
  },
  save = (k, v) => Shelf.set(k, JSON.stringify(v)),
  str = (x, n) => (typeof x === 'string' ? x.slice(0, n) : ''),
  num = x => (Number.isFinite(x) ? x : 0);
let changed = () => {};

// ---- signing in --------------------------------------------------------------------------------------------------------
export const tidy = c => c.toLowerCase().replace(/[^a-z0-9]/g, '');
// 32 bytes to scramble with, 16 for the fingerprint, 8 for where things are left. Slow on purpose.
async function melt(c, salt) {
  const k = await crypto.subtle.importKey('raw', E.encode(c), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: E.encode(salt), iterations: 310000 }, k, 448));
}
export const isOwner = () => Shelf.get('lf-admin') === Shelf.ADMIN;
export const isTester = () => Shelf.get('lf-tester') === Shelf.TESTER && !!Shelf.get('lf-tkey');
export const synced = () => isOwner() && !!Shelf.get('lf-okey');
export const code = () => (isTester() ? Shelf.get('lf-tcode', '') : '');
export async function enter(c) {
  if (tidy(c).length < 8) return false;
  const b = await melt(tidy(c), 'pen-island-tester');
  if (hex(b.slice(32, 48)) !== Shelf.TESTER) return false;
  Shelf.set('lf-tester', Shelf.TESTER);
  Shelf.set('lf-tkey', B64(b));
  Shelf.set('lf-tcode', tidy(c));
  return true;
}
export async function enterOwner(p) {
  p = p.trim().toLowerCase();
  const h = hex(new Uint8Array(await crypto.subtle.digest('SHA-256', E.encode(p))));
  if (h !== Shelf.ADMIN) return false;
  Shelf.set('lf-okey', B64(await melt(p, 'pen-island-owner')));
  Shelf.set('lf-admin', Shelf.ADMIN);
  return true;
}
export function leave() {
  for (const k of ['lf-tester', 'lf-tkey', 'lf-tcode', 'lf-okey', 'lf-admin']) Shelf.set(k, '');
}
async function lock(k) {
  const b = raw(k),
    key = await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  return {
    spot: TOP + hex(b.slice(48, 56)) + '/',
    async seal(o) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      return B64(iv) + '.' + B64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, E.encode(JSON.stringify(o)))));
    },
    async open(s) {
      const [a, b] = s.split('.');
      return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw(a) }, key, raw(b))));
    },
  };
}

// ---- the relays, only used while somebody is signed in --------------------------------------------------------------------
let clients = [],
  T = null, // scrambled with the tester code
  O = null, // scrambled with the owner's password
  run = 0;
const up = () => clients.filter(c => c.connected);
export const relays = () => clients.map((c, i) => ({ name: new URL(RELAYS[i]).hostname, on: c.connected }));
const lib = () =>
  window.mqtt
    ? Promise.resolve()
    : new Promise((yes, no) => {
        const s = document.createElement('script');
        s.src = 'js/mqtt.min.js?v=1';
        s.onload = yes;
        s.onerror = no;
        document.head.append(s);
      });
const put = (topic, s, stay = true) => {
  for (const c of up())
    c.publish(topic, s, { qos: 0, retain: stay, ...(c.options.protocolVersion === 5 && s ? { properties: { messageExpiryInterval: WEEK } } : {}) });
};
export function stop() {
  run++;
  for (const c of clients) c.end(true);
  clients = [];
  T = O = null;
}
export async function start(tell) {
  stop();
  const me = run;
  changed = tell || changed;
  if (!isTester()) return;
  try {
    const t = await lock(Shelf.get('lf-tkey')),
      o = synced() ? await lock(Shelf.get('lf-okey')) : null;
    await lib();
    if (me !== run) return;
    T = t;
    O = o;
  } catch {
    if (me === run) setTimeout(() => me === run && start(), 5000);
    return;
  }
  const boss = isOwner(),
    L = boss ? [COUNT + '+', T.spot + 'n/+', T.spot + 'h/+', T.spot + 'l', ...(O ? [O.spot + 'r/+', O.spot + 'ask'] : [])] : [T.spot + 'a/+', T.spot + 'l'];
  clients = RELAYS.map(url => {
    const c = window.mqtt.connect(url, {
      protocolVersion: window.__relays ? 4 : 5,
      clean: true,
      keepalive: 30,
      reconnectPeriod: 4000,
      connectTimeout: 9000,
      queueQoSZero: false,
      clientId: 'lfn' + Math.random().toString(36).slice(2, 14),
    });
    c.on('connect', () => {
      c.subscribe(L, { qos: 0 }, e => {
        if (e || me !== run) return;
        push();
        if (boss) sendLabs();
        if (!boss) hello();
        else if (O)
          O.seal({ from: ME }).then(
            s => put(O.spot + 'ask', s, false),
            () => {},
          );
      });
      changed();
    });
    c.on('close', () => me === run && changed());
    c.on('error', () => {});
    c.on('message', (t, b) => b.length && b.length < 9000 && heard(t, b.toString()).catch(() => {}));
    return c;
  });
}
const ME = Math.random().toString(36).slice(2);
setInterval(() => {
  if (document.hidden || !clients.length) return;
  push();
  if (!isOwner() && Date.now() - helloAt > 240000) hello();
}, 45000);
addEventListener('storage', e => e.key?.startsWith('lf-') && changed());

async function heard(topic, text) {
  if (topic.startsWith(COUNT)) return isOwner() && counted(topic.slice(COUNT.length), JSON.parse(text));
  if (T && topic.startsWith(T.spot)) {
    const m = await T.open(text),
      k = topic.slice(T.spot.length)[0];
    if (!m || typeof m !== 'object') return;
    if (k === 'l') return labsIn(m);
    if (isOwner()) k === 'n' ? await arrived(m) : k === 'h' && (await seenOne(m));
    else if (k === 'a') answered(m);
  } else if (O && topic.startsWith(O.spot)) {
    const m = await O.open(text);
    if (topic.endsWith('/ask')) m.from !== ME && shareAll();
    else if (merge(m)) changed();
  }
}

// ---- which Labs games testers can open: the owner's newest word wins, on every phone -----------------------------------------
async function sendLabs() {
  const v = out();
  if (T && isOwner() && v.at) put(T.spot + 'l', await T.seal(v));
}
export function setLabs(L) {
  save('lf-labs', { at: Date.now(), L: LABS.map(x => x.k).filter(k => L.includes(k)) });
  sendLabs();
}
function labsIn(m) {
  if (!Array.isArray(m.L) || !(num(m.at) > out().at) || m.at > Date.now() + 864e5) return;
  save('lf-labs', { at: m.at, L: m.L.filter(k => typeof k === 'string').slice(0, 20) });
  dispatchEvent(new Event('pen-labs'));
  changed();
}

// ---- a tester's side -------------------------------------------------------------------------------------------------------
const phone = () => /iPhone|iPad|Android|Mac|Windows/.exec(navigator.userAgent)?.[0] ?? 'Other';
// The version is the minute it was built
export const version = () => {
  for (const s of document.scripts) {
    const m = /(?:app|brawl|crew|fishy)\.js\?v=(\d+)/.exec(s.src);
    if (m) return +m[1];
  }
  return 0;
};
export const where = () => {
  let w = {};
  try {
    w = window.__where?.() || {};
  } catch {}
  return { g: PLACES.includes(w.g) ? w.g : 'Rooms and menus', w: str(w.w, 80) };
};
export const name = () => (Shelf.get('lf-nick') || '').trim().slice(0, 12);
export const drafts = () => read('lf-drafts', []);
export const outbox = () => read('lf-sent', []).filter(n => n.k !== 'Crash');
const fresh = n => ({
  id: Shelf.did + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
  d: Shelf.did,
  at: Date.now(),
  n: name(),
  p: phone(),
  v: version(),
  w: where().w,
  ...n,
});
export function draft(n) {
  const L = drafts(),
    old = L.find(q => q.id === n.id);
  if (old) Object.assign(old, n);
  else L.unshift(fresh(n));
  save('lf-drafts', L.slice(0, 200));
}
export const undraft = id =>
  save(
    'lf-drafts',
    drafts().filter(n => n.id !== id),
  );
export function send(...L) {
  L = L.map(n => (n.id ? { ...n, n: name(), at: Date.now() } : fresh(n)));
  if (isOwner()) {
    for (const n of L) change({ ...n, seen: 1 });
  } else {
    const all = [...L, ...read('lf-sent', [])];
    // never let go of one that has not arrived
    save('lf-sent', [...all.filter((n, i) => i < 200 || !n.ok)]);
    push();
  }
  for (const n of L) undraft(n.id);
}
let busy = false;
async function push() {
  if (!T || busy) return;
  busy = true;
  try {
    if (isOwner()) {
      if (O && up().length) {
        const due = records().filter(n => n.due);
        if (due.length) {
          for (const n of due) put(O.spot + 'r/' + n.id, await O.seal({ ...n, due: undefined }));
          const done = new Map(due.map(n => [n.id, n.u]));
          store(records().map(n => (n.due && done.get(n.id) === n.u ? { ...n, due: undefined } : n)));
        }
      }
    } else for (const { ok, s, r, u, ...n } of read('lf-sent', [])) if (!ok) put(T.spot + 'n/' + n.id, await T.seal(n));
  } finally {
    busy = false;
  }
}
function answered(m) {
  const L = read('lf-sent', []),
    q = L.find(q => q.id === m.ok);
  if (!q || (q.ok && !(num(m.u) > num(q.u)))) return;
  if (!q.ok) put(T.spot + 'n/' + q.id, ''); // it arrived: nothing needs to stay out there
  if (num(m.u) > num(q.u)) {
    q.news = 1;
    q.u = m.u;
    q.s = STATES[m.s] ? m.s : 0;
    q.r = str(m.r, 600);
  }
  q.ok = 1;
  save('lf-sent', L);
  changed();
}
export const news = () => outbox().filter(n => n.news).length;
export const readNews = () =>
  save(
    'lf-sent',
    read('lf-sent', []).map(({ news, ...n }) => n),
  );
let helloAt = 0;
async function hello() {
  if (!T || isOwner()) return;
  helloAt = Date.now();
  const L = read('lf-sent', []);
  put(
    T.spot + 'h/' + Shelf.did,
    await T.seal({ d: Shelf.did, n: name(), p: phone(), v: version(), g: where().g, at: helloAt, seen: Math.max(0, ...L.map(n => num(n.u))) }),
  );
}
// Something broke on a tester's phone: say so by itself, once per version.
export function broke(msg, stack) {
  msg = str(String(msg || ''), 200);
  if (!msg || !isTester() || /ResizeObserver|^Script error|mqtt|Failed to fetch|Load failed|NotAllowedError|AbortError|play\(\)/i.test(msg)) return;
  let h = 7;
  for (const c of msg + version()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const id = Shelf.did + 'x' + h.toString(36),
    L = isOwner() ? records() : read('lf-sent', []);
  if (L.some(n => n.id === id) || L.filter(n => n.k === 'Crash' && Date.now() - n.at < 864e5).length > 9) return;
  send({ ...fresh({}), id, k: 'Crash', g: where().g, x: msg + (stack ? '\n' + str(String(stack), 500) : '') });
}

// ---- the owner's side ------------------------------------------------------------------------------------------------------
// One list of records: testers' notes, crashes, things to do, and who is muted. u says when each last changed, newest wins.
export const records = () => read('lf-notes', []);
const store = L => {
  if (L.length > 900) L = L.sort((a, b) => !!a.del - !!b.del || b.at - a.at).slice(0, 800);
  save('lf-notes', L);
};
export const notes = () => records().filter(n => !n.del && n.x && !['To do', 'Muted'].includes(n.k));
export const todos = () => records().filter(n => !n.del && n.k === 'To do');
export const unread = () => notes().filter(n => !n.seen && n.k !== 'Crash').length;
const clean = n => ({
  id: str(n.id, 60),
  d: str(n.d, 20) || str(n.id, 60).slice(0, 10),
  x: str(n.x, 1000),
  n: str(n.n, 12),
  g: str(n.g, 40) || 'Something else',
  k: str(n.k, 20) || 'Bug',
  w: str(n.w, 80),
  p: str(n.p, 20),
  v: num(n.v),
  i: str(n.i, 200), // notes from before the dashboard
  at: num(n.at) || Date.now(),
});
export function change(n) {
  const L = records(),
    i = L.findIndex(q => q.id === n.id),
    r = { ...(i < 0 ? {} : L[i]), ...n, u: Math.max(Date.now(), num(L[i]?.u) + 1), due: 1 };
  i < 0 ? L.unshift(r) : (L[i] = r);
  store(L);
  push();
  return r;
}
function merge(m) {
  if (!m || !str(m.id, 60) || !Number.isFinite(m.u)) return false;
  const L = records(),
    i = L.findIndex(q => q.id === m.id);
  if (i >= 0 && num(L[i].u) >= m.u) return false;
  const r = { ...clean(m), u: m.u, s: STATES[m.s] ? m.s : 0, r: str(m.r, 600), au: num(m.au), dup: str(m.dup, 60), fx: str(m.fx, 40), da: num(m.da) };
  for (const k of ['seen', 'del', 'done']) if (m[k]) r[k] = 1;
  i < 0 ? L.unshift(r) : (L[i] = r);
  store(L);
  return true;
}
async function reply(n) {
  if (T) put(T.spot + 'a/' + n.id, await T.seal({ ok: n.id, s: n.s || 0, r: n.r || '', u: num(n.au) }));
}
async function arrived(m) {
  const n = clean(m);
  if (!n.id || !n.x || ['To do', 'Muted'].includes(n.k)) return;
  const old = records().find(q => q.id === n.id);
  if (!old && !muted(n.d) && !read('lf-notes-x', []).includes(n.id)) {
    change(n);
    changed();
  }
  await reply(old || n);
}
// What the tester gets to see: a new state, or a few words. Notes marked as the same get it too.
// da: when it was completed.
export function answer(id, o) {
  if ('s' in o) o = { ...o, da: o.s === 2 ? Date.now() : 0 };
  const au = Date.now(),
    all = records();
  for (const n of all)
    if (n.id === id || (n.dup === id && !n.del)) {
      const r = change({ ...o, id: n.id, au: Math.max(au, num(n.au) + 1), seen: 1 });
      if (r.d !== Shelf.did) reply(r);
    }
}
// fixed.json says which notes a published update has repaired. It is public, so it holds fingerprints (tools/fixed.mjs), not words.
// Each note is only moved once, so one that is opened again stays open, and the same words written after the repair are a new problem.
export const tale = (g, x) => g + '|' + x.replace(/\s+/g, ' ').trim().toLowerCase();
export const print = async (g, x) => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', E.encode(tale(g, x))))).slice(0, 24);
export async function repaired(L) {
  if (!isOwner() || !Array.isArray(L) || !L.length) return 0;
  const by = new Map(L.map(f => [f?.h, f]));
  let c = 0;
  for (const { id, g, x } of notes().filter(n => (n.s || 0) < 2 && n.k !== 'Crash')) {
    const f = by.get(await print(g, x)),
      n = f && notes().find(n => n.id === id);
    if (!n || (n.s || 0) > 1 || n.fx === f.h + num(f.at) || !(n.at < num(f.at))) continue;
    answer(id, { s: 2, fx: f.h + num(f.at) });
    c++;
  }
  return c;
}
export const see = () => {
  for (const n of notes()) if (!n.seen) change({ id: n.id, seen: 1 });
};
export const drop = id => change({ id, del: 1, x: '', r: '', dup: '' });
export const muted = d => records().some(n => n.id === 'mute-' + d && !n.del);
export const mute = (d, on) => change({ id: 'mute-' + d, d, k: 'Muted', x: 'muted', g: '', n: '', at: Date.now(), del: on ? 0 : 1 });
export const todo = x => change({ id: 'todo' + Date.now().toString(36) + ME.slice(0, 3), d: Shelf.did, k: 'To do', x, g: '', n: '', at: Date.now() });
export const testers = () => Object.values(read('lf-testers', {}));
async function seenOne(m) {
  const d = str(m.d, 20);
  if (!d || ['__proto__', 'constructor'].includes(d)) return;
  const A = read('lf-testers', {}),
    at = Math.min(num(m.at), Date.now());
  if (!(at < num(A[d]?.at))) {
    A[d] = { d, n: str(m.n, 12), p: str(m.p, 20), v: num(m.v), g: str(m.g, 40), at, first: num(A[d]?.first) || at };
    save('lf-testers', A);
    changed();
  }
  // answers they have not had yet, in case a relay let go of one
  for (const n of records()) if (n.d === d && num(n.au) > num(m.seen)) await reply(n);
}
let sharedAt = 0;
async function shareAll() {
  if (Date.now() - sharedAt < 15000 || !O) return;
  sharedAt = Date.now();
  for (const n of records()) put(O.spot + 'r/' + n.id, await O.seal({ ...n, u: num(n.u) || n.at, due: undefined }));
}
// ---- the four counts (js/count.js), one line per phone, kept here after the relays have let go of them ---------------------------
let tally = null,
  tallyT = 0;
const tallied = () => (tally ||= new Map(Object.entries(read('lf-tally', {}))));
function counted(id, m) {
  const A = tallied(),
    old = A.get(id) || {};
  if (!/^[a-f0-9]{16}$/.test(id) || !m || !Number.isInteger(m.o) || m.o < 20261201 || m.o > 21000101 || (!A.has(id) && A.size >= 5000)) return;
  const n = { o: Math.min(m.o, old.o || m.o) };
  for (const k of ['f', 'j', 'b']) if (m[k] === 1 || old[k]) n[k] = 1;
  if (JSON.stringify(n) === JSON.stringify(old)) return;
  A.set(id, n);
  clearTimeout(tallyT);
  tallyT = setTimeout(() => {
    save('lf-tally', Object.fromEntries(A));
    changed();
  }, 400);
}
// due: phones that have had a next day to come back on
export function counts() {
  const L = [...tallied().values()],
    d = new Date(),
    now = d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(),
    n = k => L.filter(c => c[k]).length;
  return { opened: L.length, finished: n('f'), friend: n('j'), back: n('b'), due: L.filter(c => c.b || c.o < now).length };
}
export const backup = () => JSON.stringify({ pen: 1, at: Date.now(), notes: records(), testers: read('lf-testers', {}) });
export function restore(s) {
  const b = JSON.parse(s);
  if (b?.pen !== 1 || !Array.isArray(b.notes)) throw new Error('not a backup');
  let c = 0;
  for (const n of b.notes) if (merge({ ...n, u: num(n?.u) || num(n?.at) })) c++;
  if (b.testers && typeof b.testers === 'object') save('lf-testers', { ...b.testers, ...read('lf-testers', {}) });
  return c;
}

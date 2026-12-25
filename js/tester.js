// Testers: the second kind of admin. Their code opens everything the owner's password opens, plus notes to the owner.
//
// This code is public, so the tester code itself is never in it, only a fingerprint. The code is also what the notes are
// scrambled with: they travel over the same public relays as the game, and only a phone that knows the code can read them.
// A tester's phone keeps a note and sends it again until the owner's phone has answered that it has it.
// New code: node tools/tester-code.mjs, put the fingerprint below, rebuild all three pages. The old code stops working.
import * as Shelf from './shelf.js';
import { net } from './link.js';
const TOP = 'last-floe/notes/',
  B64 = b => btoa(String.fromCharCode(...b)),
  raw = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)),
  list = k => {
    try {
      const L = JSON.parse(Shelf.get(k));
      return Array.isArray(L) ? L : [];
    } catch {
      return [];
    }
  },
  save = (k, L) => Shelf.set(k, JSON.stringify(L)),
  hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
export const tidy = c => c.toLowerCase().replace(/[^a-z0-9]/g, '');
// 32 bytes to scramble with, 16 for the fingerprint, 8 for where the notes are left. Slow on purpose: nobody can try every code.
async function melt(c) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(tidy(c)), 'PBKDF2', false, ['deriveBits']),
    salt = new TextEncoder().encode('pen-island-tester');
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 310000 }, k, 448));
}
export const print = async c => hex((await melt(c)).slice(32, 48));
export const isTester = () => Shelf.get('lf-tester') === Shelf.TESTER;
export const code = () => (isTester() ? Shelf.get('lf-tcode', '') : '');
let key = null,
  spot = '',
  reads = false, // the owner's phone collects, a tester's sends
  changed = () => {};
async function wake() {
  const k = Shelf.get('lf-tkey');
  if (!k || !isTester()) return false;
  try {
    const b = raw(k);
    key = await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    spot = TOP + hex(b.slice(48, 56)) + '/';
    return true;
  } catch {
    return false;
  }
}
// true if that was the tester code
export async function enter(c) {
  if (tidy(c).length < 8) return false;
  const b = await melt(c);
  if (hex(b.slice(32, 48)) !== Shelf.TESTER) return false;
  Shelf.set('lf-tester', Shelf.TESTER);
  Shelf.set('lf-tkey', B64(b));
  Shelf.set('lf-tcode', c.trim().toUpperCase());
  await start(reads, changed);
  return true;
}
export function leave() {
  for (const k of ['lf-tester', 'lf-tkey', 'lf-tcode']) Shelf.set(k, '');
  key = null;
  net.stray(null);
}
async function seal(o) {
  const iv = crypto.getRandomValues(new Uint8Array(12)),
    b = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(o))));
  return B64(iv) + '.' + B64(b);
}
async function open(s) {
  const [a, b] = s.split('.');
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw(a) }, key, raw(b))));
}
// ---- the owner's side ------------------------------------------------------------------------------------------------
export const inbox = () => list('lf-notes');
export const fresh = () => inbox().filter(n => !n.seen).length;
export const seen = () =>
  save(
    'lf-notes',
    inbox().map(n => ({ ...n, seen: 1 })),
  );
export const drop = id => {
  // remembered, or a copy still waiting on a relay would bring it back
  save('lf-notes-x', [...list('lf-notes-x'), id].slice(-500));
  save(
    'lf-notes',
    inbox().filter(n => n.id !== id),
  );
};
const str = (x, n) => (typeof x === 'string' ? x.slice(0, n) : '');
function keep(n) {
  const id = str(n.id, 40);
  if (!id || !str(n.x, 1000)) return false;
  if (inbox().some(q => q.id === id) || list('lf-notes-x').includes(id)) return true;
  const L = [{ id, x: str(n.x, 1000), n: str(n.n, 12), g: str(n.g, 40), k: str(n.k, 20), at: +n.at || Date.now(), i: str(n.i, 200) }, ...inbox()];
  save('lf-notes', L.sort((a, b) => b.at - a.at).slice(0, 300));
  return true;
}
export const asText = () =>
  inbox()
    .map(n => `${n.k} · ${n.g} · ${n.n || 'somebody'} · ${new Date(n.at).toLocaleString()}\n${n.x}\n(${n.i})`)
    .join('\n\n');
// ---- a tester's side -------------------------------------------------------------------------------------------------
export const outbox = () => list('lf-sent');
export async function note(n) {
  const q = { ...n, id: Shelf.did + Date.now().toString(36), at: Date.now() };
  if (reads) {
    keep(q);
    seen();
    return changed();
  }
  save('lf-sent', [q, ...outbox()].slice(0, 60));
  await push();
}
let busy = false;
async function push() {
  if (!key || reads || busy) return;
  busy = true;
  try {
    for (const { ok, ...n } of outbox()) if (!ok) net.leave(spot + 'n/' + n.id, await seal(n));
  } finally {
    busy = false;
  }
}
async function heard(topic, text) {
  if (!key || !topic.startsWith(spot) || !text) return;
  let m;
  try {
    m = await open(text);
  } catch {
    return;
  }
  if (!m || typeof m !== 'object') return;
  if (reads && topic.startsWith(spot + 'n/')) {
    const had = inbox().length;
    if (!keep(m)) return;
    net.leave(spot + 'a/' + m.id, await seal({ ok: m.id }));
    if (inbox().length !== had) changed();
  } else if (!reads && topic.startsWith(spot + 'a/')) {
    const L = outbox(),
      q = L.find(q => q.id === m.ok);
    if (!q || q.ok) return;
    q.ok = 1;
    save('lf-sent', L);
    net.leave(spot + 'n/' + q.id, ''); // picked up: nothing needs to stay out there
    changed();
  }
}
let beat = 0;
export async function start(owner, tell) {
  reads = owner;
  changed = tell;
  if (!(await wake())) return;
  net.stray(spot + (reads ? 'n/+' : 'a/+'), heard, push);
  clearInterval(beat);
  if (!reads) beat = setInterval(() => !document.hidden && push(), 45000);
}

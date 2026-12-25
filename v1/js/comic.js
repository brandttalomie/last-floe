// Gary and Linda: who says what, and when. The words are in jokes.js.
// Every phone in a room works out the same line by itself: they all start the match from the same place in the pile (tour), and
// nothing comes round again until the pile is empty. Lines people laughed at go into the pile twice. Lines they cut stay out.
import { JOKES, ABOUT, FACT, ANYG } from './jokes.js';
import { taste, get, put } from './taste.js';
const hash = s => {
    let h = 2166136261;
    for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h ^= h >>> 15;
    return Math.imul(h, 2246822507) >>> 0;
  },
  json = (s, d) => {
    try {
      return JSON.parse(s) ?? d;
    } catch {
      return d;
    }
  };
export const KINDS = Object.keys(JOKES);
export const idOf = t => (hash(t) % 1679616).toString(36).padStart(4, '0');
// ---- what people thought of it ----------------------------------------------------------------------------
const laughs = json(get('lf-laughs'), {}); // id: above 0 is funny, below 0 is cut. Kept on this phone
export const heard = []; // the last few lines, newest first: { id, t }
export const verdict = id => Math.sign(laughs[id] || 0);
export function judge(id, v) {
  if (verdict(id) === v) delete laughs[id];
  else laughs[id] = v;
  put('lf-laughs', JSON.stringify(laughs));
}
export const mine = () => {
  const L = Object.entries(laughs);
  return {
    c: L.filter(x => x[1] < 0)
      .map(x => x[0])
      .slice(-30),
    h: L.filter(x => x[1] > 0)
      .map(x => x[0])
      .slice(-30),
  };
};
// ---- the pile -----------------------------------------------------------------------------------------------
const kept = json(get('lf-tour'), {});
for (const k of KINDS) kept[k] ??= (Math.random() * 400) | 0; // so no two phones start on the same joke
put('lf-tour', JSON.stringify(kept));
let tour = {},
  said = {},
  cut = new Set(),
  hit = new Set(),
  room = '';
// What the host hands everybody at the start of a match: how far down each pile they are, and what this room likes.
export function pack(others = []) {
  const t = { ...json(get('lf-tour'), {}) },
    all = [mine(), ...others.filter(o => o && Array.isArray(o.c) && Array.isArray(o.h))],
    n = {};
  for (const k in kept) t[k] = Math.max(t[k] | 0, kept[k] | 0);
  for (const o of all) {
    for (const i of o.c.slice(0, 30)) n[i] = (n[i] || 0) - 1;
    for (const i of o.h.slice(0, 30)) n[i] = (n[i] || 0) + 1;
  }
  const ok = Object.keys(n).filter(i => /^[0-9a-z]{4}$/.test(i));
  return [
    KINDS.map(k => (t[k] | 0).toString(36)).join('.'),
    ok
      .filter(i => n[i] < 0)
      .slice(0, 40)
      .join(''),
    ok
      .filter(i => n[i] > 0)
      .slice(0, 30)
      .join(''),
  ].join('_');
}
export function open(key, packed) {
  if (key === room) return;
  room = key;
  const [t, c = '', h = ''] = String(packed || pack()).split('_');
  tour = {};
  t.split('.').forEach((v, i) => {
    tour[KINDS[i]] = parseInt(v, 36) || 0;
  });
  cut = new Set(c.match(/.{4}/g));
  hit = new Set(h.match(/.{4}/g));
  said = {};
  Object.assign(night, { fell: {}, by: {}, run: {} });
  ['start', 'win', 'sea', 'snow'].forEach(warm);
}
const night = { fell: {}, by: {}, run: {} };
const decks = {};
// The i-th card of an endless pile. Every card comes up once before any comes up twice, and when the pile is shuffled again the
// ones you have just heard go to the bottom, so the gap stays long.
function card(name, L, i) {
  const N = L.length;
  if (!N) return null;
  const turn = Math.floor(i / N),
    k = name + N + '.' + turn;
  if (decks[name]?.k !== k) {
    let D = null;
    for (let t = 0; t <= turn; t++) {
      // from the very first shuffle, so it comes out the same on every phone
      const w = name + N + t,
        S = [...L]
          .map(x => [hash(w + x), x])
          .sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1))
          .map(x => x[1]);
      if (D) {
        const late = new Set(D.slice(Math.floor(N / 2)));
        S.sort((a, b) => late.has(a) - late.has(b));
      }
      D = S;
    }
    decks[name] = { k, L: D };
  }
  return decks[name].L[i % N];
}
const units = L => {
  const own = L.filter(x => !cut.has(idOf(x)));
  const ok = own.length >= 3 ? own : L;
  return [...ok, ...ok.filter(x => hit.has(idOf(x))).map(x => x + ' ')]; // a favorite is in there twice
};
const CHEER = ['start', 'win', 'goal', 'lead', 'high', 'spree', 'revenge', 'again']; // not the moment for “oh no”
export const kindOf = what => (JOKES[what] ? what : ABOUT[what] || null);
// The next exchange about something: [{ who, t }], or null
export function next(what) {
  const k = kindOf(what),
    J = JOKES[k];
  if (!J) return null;
  return deal(k, (tour[k] || 0) + (said[k] || 0));
}
function deal(k, i) {
  said[k] = i + 1 - (tour[k] || 0);
  keepTour(k, i + 1);
  const L = draw(k, i);
  if (!L) return null;
  heard.unshift({ id: idOf(L.key), t: L.key.replace('|', ' ') });
  heard.length = Math.min(heard.length, 8);
  setTimeout(warm, 1500, k);
  return Object.assign(L, { k, i });
}
// In a room only the host picks. Everybody else is handed { n, k, i } and says the same thing at the same moment.
const told = {};
export const note = L => ({ n: Date.now(), k: L.k, i: L.i });
export function follow(id, m) {
  if (!m || told[id] === m.n || !Object.hasOwn(JOKES, m.k) || !Number.isInteger(m.i) || m.i < 0 || m.i > 5000) return;
  const first = !(id in told);
  told[id] = m.n;
  if (first && Math.abs(Date.now() - m.n) > 5000) return; // said before we got here
  hush();
  perform(deal(m.k, m.i));
}
// Exchange number i about k. key: the joke itself, without whatever Gary opened with
function draw(k, i) {
  const J = JOKES[k],
    D = [...(J.L || []), ...(J.P || [])],
    C = [...J.l, ...J.p],
    blue = taste.dirty && D.length && (i % 3 < 2 || !C.length),
    step = blue ? Math.floor(i / 3) * 2 + (i % 3) : taste.dirty && D.length ? Math.floor(i / 3) : i,
    L = blue ? D : C;
  if (!L.length) return null;
  const t = card(k + (blue ? '!' : ''), units(L), step).trim();
  if (t.includes('|')) {
    const [a, b] = t.split('|');
    return Object.assign(
      [
        { who: 'Gary', t: a },
        { who: 'Linda', t: b },
      ],
      { key: t },
    );
  }
  const O = [...(J.g || []), ...(CHEER.includes(k) ? [] : [...(J.g?.length > 3 ? [] : ANYG.g), ...(blue ? ANYG.G : [])])];
  if (hash(room + k + i) % 5 === 0) return Object.assign([{ who: 'Linda', t }], { key: t }); // sometimes she does not wait for him
  return Object.assign(
    [
      { who: 'Gary', t: card(k + 'g' + (blue ? '!' : ''), O, i) },
      { who: 'Linda', t },
    ],
    { key: t },
  );
}
let dirtyT = 0;
function keepTour(k, n) {
  kept[k] = Math.max(kept[k] | 0, n) % 4000;
  clearTimeout(dirtyT);
  dirtyT = setTimeout(() => put('lf-tour', JSON.stringify(kept)), 400);
}
// ---- noticing things ------------------------------------------------------------------------------------------
// Somebody (b) came off worse, maybe thanks to somebody (a). Gives back what is most worth talking about.
export function notice(what, a, b) {
  const N = night;
  if (b === undefined || b < 0 || ['goal', 'win', 'lead', 'start', 'high'].includes(what)) return what;
  N.fell[b] = (N.fell[b] || 0) + 1;
  N.run[b] = 0;
  let r = what;
  if (a >= 0 && a !== b) {
    N.run[a] = (N.run[a] || 0) + 1;
    if (N.run[a] >= 3 && N.run[a] % 2) r = 'spree';
    if (N.by[a] === b) {
      r = 'revenge';
      N.by[a] = -1;
    }
    N.by[b] = a;
  }
  if (r === what && N.fell[b] >= 3 && N.fell[b] % 2) r = 'again';
  return r;
}
export const fact = (what, a, b) =>
  (FACT[what] ?? '')
    .replaceAll('{a}', a ?? 'Somebody')
    .replaceAll('{b}', b ?? 'somebody')
    .replaceAll('{b}’s', (b ?? 'somebody') + '’s');
// More lines can be added without touching the game: jokes-new.json, in the shape of JOKES.
export async function restock(url) {
  try {
    const N = await (await fetch(url)).json();
    for (const k in N)
      if (JOKES[k])
        for (const f of ['g', 'l', 'p', 'G', 'L', 'P'])
          if (Array.isArray(N[k][f])) JOKES[k][f] = [...(JOKES[k][f] || []), ...N[k][f].filter(x => typeof x === 'string' && x.length < 140)];
  } catch {}
}
// ---- saying it out loud --------------------------------------------------------------------------------------
// Every line has a recording in say/, named after the line itself: g for Gary or l for Linda, then idOf(line). A line without one
// only gets its caption, so nobody ever changes voice halfway through a match.
const TAKE = 1; // raise it if lines are recorded again
let desk = null, // { show(line), ctx, vol, voice, duck(secs) }
  until = 0,
  timers = [],
  turn = 0,
  live = [];
const tapes = new Map(); // the last few recordings, ready to play
export const seat = o => (desk = o);
export const fileOf = x => (x.who === 'Gary' ? 'g' : 'l') + idOf(x.t);
export const voiced = () => !!desk?.voice; // whether this phone wants to hear anybody talk
const awake = () => desk?.voice && desk.ctx?.state === 'running';
function tape(x) {
  const n = fileOf(x);
  let p = tapes.get(n);
  if (!p) {
    p = fetch(`say/${n}.mp3?v=${TAKE}`)
      .then(r => (r.ok ? r.arrayBuffer() : null))
      .then(b => b && new Promise((ok, no) => desk.ctx.decodeAudioData(b, ok, no)))
      .catch(() => {
        tapes.delete(n); // a bad signal: try again next time
        return null;
      });
  }
  tapes.delete(n);
  tapes.set(n, p);
  if (tapes.size > 24) tapes.delete(tapes.keys().next().value);
  return p;
}
// Fetch what comes next about this before anybody needs it.
function warm(k) {
  if (awake() && JOKES[k]) draw(k, (tour[k] || 0) + (said[k] || 0))?.forEach(tape);
}
export const busy = () => Date.now() < until;
export function hush() {
  turn++;
  timers.forEach(clearTimeout);
  timers = [];
  until = 0;
  for (const s of live)
    try {
      s.stop();
    } catch {}
  live = [];
}
function speak(buf) {
  const c = desk.ctx,
    s = c.createBufferSource(),
    v = c.createGain();
  s.buffer = buf;
  v.gain.value = desk.vol;
  s.connect(v).connect(c.destination);
  s.onended = () => (live = live.filter(x => x !== s));
  live.push(s);
  s.start();
}
// Shows and says an exchange. False if somebody is still talking.
export function perform(L, big) {
  if (!desk || !L || !L.length || document.hidden) return false;
  if (busy() && !(big && !hush())) return false;
  const me = ++turn,
    go = B => {
      if (me !== turn) return;
      let at = 0;
      L.forEach((x, i) => {
        const b = B[i];
        timers.push(
          setTimeout(() => {
            desk.show(x);
            if (b && awake()) speak(b);
          }, at),
        );
        // The end of a recording is the echo of the room, so she comes in over it. The pause is most of the joke.
        at += (b ? b.duration * 1000 - 180 : 520 + x.t.length * 58) + (i < L.length - 1 ? 120 : 0);
      });
      until = Date.now() + at + 1200;
      if (B.some(Boolean)) desk.duck?.(at / 1000);
    };
  if (!awake()) go([]);
  else {
    until = Date.now() + 5000;
    const late = new Promise(r => setTimeout(r, 900, null)); // a joke that arrives late is not a joke
    Promise.all(L.map(x => Promise.race([tape(x), late]))).then(go);
  }
  return true;
}

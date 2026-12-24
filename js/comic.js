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
}
const night = { fell: {}, by: {}, run: {} };
const decks = {};
// The i-th card of an endless pile. Every card comes up once before any comes up twice, and when the pile is shuffled again the
// ones you have just heard go to the bottom, so the gap stays long.
function card(name, L, i) {
  const N = L.length;
  if (!N) return null;
  const turn = Math.floor(i / N),
    from = turn - (turn % 12), // far enough back to be the same on every phone, however long it has been playing
    k = name + N + '.' + turn;
  if (decks[name]?.k !== k) {
    let D = null;
    for (let t = from; t <= turn; t++) {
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
  const n = (said[k] = (said[k] || 0) + 1) - 1,
    i = (tour[k] || 0) + n;
  if (n >= 0) keepTour(k, i + 1);
  const D = [...(J.L || []), ...(J.P || [])],
    C = [...J.l, ...J.p],
    blue = taste.dirty && D.length && (i % 3 < 2 || !C.length),
    step = blue ? Math.floor(i / 3) * 2 + (i % 3) : taste.dirty && D.length ? Math.floor(i / 3) : i,
    L = blue ? D : C;
  if (!L.length) return null;
  const t = card(k + (blue ? '!' : ''), units(L), step).trim(),
    id = idOf(t);
  heard.unshift({ id, t: t.replace('|', ' ') });
  heard.length = Math.min(heard.length, 8);
  if (t.includes('|')) {
    const [a, b] = t.split('|');
    return [
      { who: 'Gary', t: a },
      { who: 'Linda', t: b },
    ];
  }
  const O = [...(J.g || []), ...(CHEER.includes(k) ? [] : [...(J.g?.length > 3 ? [] : ANYG.g), ...(blue ? ANYG.G : [])])];
  if (hash(room + k + i) % 5 === 0) return [{ who: 'Linda', t }]; // sometimes she does not wait for him
  return [
    { who: 'Gary', t: card(k + 'g' + (blue ? '!' : ''), O, i) },
    { who: 'Linda', t },
  ];
}
let dirtyT = 0;
function keepTour(k, n) {
  kept[k] = Math.max(kept[k] | 0, n) % 46000;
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
// Until there are recordings this is the phone's own voice, so pick the best two it has and leave them sounding like people.
const synth = globalThis.speechSynthesis;
export const hasVoice = !!synth;
let cast = null,
  until = 0,
  timers = [];
function voices() {
  if (cast) return cast;
  const V = synth.getVoices().filter(v => /^en/i.test(v.lang));
  if (!V.length) return [null, null];
  const nice = v =>
      (/premium|natural|neural|siri/i.test(v.name) ? 6 : /enhanced|google/i.test(v.name) ? 4 : 0) - (/compact|espeak/i.test(v.name) ? 5 : 0),
    best = (L, not) =>
      V.filter(v => v !== not)
        .map(v => [
          nice(v) +
            (L.test(v.name) ? 5 : 0) +
            (/eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bells|boing|bubbles|cellos|zarvox|trinoids|whisper|wobble|superstar|jester|organ|fred|junior|ralph|kathy/i.test(
              v.name,
            )
              ? -20
              : 0),
          v,
        ])
        .sort((a, b) => b[0] - a[0])[0]?.[1];
  const g = best(/aaron|evan|nathan|tom\b|alex|guy|davis|andrew|us english male|daniel|oliver/i),
    l = best(/ava|zoe|allison|susan|samantha|serena|kate|jenny|aria|emma|uk english female|moira|karen/i, g);
  return (cast = [g, l || g]);
}
synth?.addEventListener?.('voiceschanged', () => (cast = null));
export const busy = () => Date.now() < until;
export function hush() {
  timers.forEach(clearTimeout);
  timers = [];
  until = 0;
  try {
    synth?.cancel();
  } catch {}
}
// Shows and says an exchange. o: { show(line), vol, voice, duck(secs) }. False if somebody is still talking.
export function perform(L, o, big) {
  if (!L || !L.length || document.hidden) return false;
  if (busy() && !(big && !hush())) return false;
  let at = 0;
  const [gv, lv] = o.voice && synth ? voices() : [];
  L.forEach((x, i) => {
    const len = 520 + x.t.length * 58;
    timers.push(
      setTimeout(() => {
        o.show(x);
        if (!o.voice || !synth) return;
        try {
          const u = new SpeechSynthesisUtterance(x.t),
            G = x.who === 'Gary',
            v = G ? gv : lv;
          if (v) u.voice = v;
          u.rate = G ? 1.1 : 0.96;
          u.pitch = gv && gv === lv ? (G ? 1.12 : 0.92) : 1;
          u.volume = o.vol;
          synth.speak(u);
        } catch {}
      }, at),
    );
    at += len + (i < L.length - 1 ? 160 : 0); // the pause is most of the joke
  });
  until = Date.now() + at + 1400;
  o.duck?.(at / 1000);
  return true;
}

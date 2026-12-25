// Crazy Eights: the rules, with nothing on screen. play() takes a table and a move and returns the next table, the same
// on every phone, so a card can be shown as played before the host has even heard about it.
// A card is a number 0-51: suit = c / 13, rank = c % 13 (0 ace, 1 two ... 7 eight ... 12 king).
export const SUITS = [
  { id: 'feet', n: 'feet', c: '#df2f36' },
  { id: 'fish', n: 'fish', c: '#1a6bd2' },
  { id: 'egg', n: 'eggs', c: '#d07c00' },
  { id: 'flake', n: 'snowflakes', c: '#7a3cc2' },
];
// Cards from 52 up are attack cards (ultra violence): bear, orca, skua, bear ... They have no suit or number.
// 60 to 63 are the four +4 cards: play one on anything, name the suit, and the next player picks up four.
export const four = c => c >= 60,
  beast = c => c >= 52 && c < 60,
  kindOf = c => (c - 52) % 3,
  suit = c => (c >= 52 ? -1 : (c / 13) | 0),
  rank = c => (c >= 52 ? -1 : c % 13),
  RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
export const ACE = 0,
  TWO = 1,
  EIGHT = 7,
  QUEEN = 11;
const mix = s => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return [s, ((t ^ (t >>> 14)) >>> 0) / 4294967296];
};
function shuffle(a, sd) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    let r;
    [sd, r] = mix(sd);
    const j = (r * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return [a, sd];
}
export const LAPS = 4; // once the deck has been reshuffled this often the hand is called, or a rare one would never end
export const handSize = n => (n < 3 ? 7 : 5);
export function deal(n, first, seed, wild = 0) {
  let [d, sd] = shuffle([...Array.from({ length: 52 + wild }, (_, i) => i), 60, 61, 62, 63], seed | 0);
  const h = Array.from({ length: n }, () => d.splice(0, handSize(n)));
  const i = d.findIndex(c => ![ACE, TWO, EIGHT, QUEEN, -1].includes(rank(c))),
    top = d.splice(i, 1)[0];
  return { d, p: [top], h, s: suit(top), x: h.map(() => 0), t: first % n, dir: 1, pd: 0, dr: 0, sd, ev: { k: 'deal' } };
}
export const top = C => C.p[C.p.length - 1];
export const fits = (C, c) =>
  C.pd ? four(c) || (rank(c) === TWO && !four(top(C))) : c >= 52 || rank(c) === EIGHT || suit(c) === C.s || rank(c) === rank(top(C));
export const playable = (C, o = C.t) => C.h[o].filter(c => fits(C, c));
function take(C, o, n) {
  // draw n cards; the discards are reshuffled when the deck runs dry
  let { d, p, sd, sh = 0 } = C;
  d = [...d];
  const got = [];
  while (got.length < n) {
    if (!d.length) {
      if (p.length < 2) break;
      [d, sd] = shuffle(p.slice(0, -1), sd);
      p = p.slice(-1);
      sh++;
    }
    got.push(d.pop());
  }
  return { ...C, d, p, sd, sh, h: C.h.map((x, i) => (i === o ? [...x, ...got] : x)), got };
}
const step = (C, by = 1) => {
  const n = C.h.length;
  let t = C.t;
  while (by > 0) {
    t = (t + C.dir + n) % n;
    if (!C.x[t]) by--;
  }
  return t;
}; // by: seats, not counting anyone who has been eaten
export const inPlay = C => C.x.filter(x => !x).length;
// m: { c, s } play a card (s: the suit called with an eight), { d: 1 } draw, { k: 1 } keep the drawn card, { z: 1 } asleep, pass over them
export function play(C, m) {
  const o = C.t,
    n = inPlay(C);
  if (C.w !== undefined || !m) return null;
  if (m.c !== undefined) {
    if (!C.h[o].includes(m.c) || !fits(C, m.c)) return null;
    const r = rank(m.c),
      s = beast(m.c) ? C.s : r === EIGHT || four(m.c) ? ([0, 1, 2, 3].includes(m.s) ? m.s : Math.max(0, suit(m.c))) : suit(m.c);
    const N = {
      ...C,
      h: C.h.map((x, i) => (i === o ? x.filter(c => c !== m.c) : x)),
      p: [...C.p, m.c],
      s,
      dr: 0,
      no: 0,
      ev: { k: 'play', o, c: m.c, s },
    };
    if (!N.h[o].length) return { ...N, w: o, pd: 0 };
    if (beast(m.c)) {
      // the next player is eaten and sits out the round; with only two left it costs them four cards and a turn
      const v = step(N);
      if (n > 2) {
        const X = { ...N, d: [...N.h[v], ...N.d], h: N.h.map((h, i) => (i === v ? [] : h)), x: N.x.map((q, i) => (i === v ? 1 : q)) };
        X.ev.kill = v;
        X.t = step(X);
        return X;
      }
      const { got, ...X } = take(N, v, 4);
      X.ev = { ...N.ev, maul: v, n: got.length };
      X.t = step(X, 2);
      return X;
    }
    if (r === TWO) N.pd = C.pd + 2;
    if (four(m.c)) N.pd = C.pd + 4;
    let by = 1;
    if (r === ACE) {
      N.dir = -C.dir;
      if (n === 2) by = 2;
    }
    if (r === QUEEN) {
      N.ev.skip = step(N);
      by = 2;
    }
    N.t = step(N, by);
    return N;
  }
  if (m.d && (!C.dr || C.pd)) {
    const k = C.pd || 1,
      { got, ...N } = take(C, o, k),
      more = !C.pd && got.some(c => fits(C, c));
    N.ev = { k: 'draw', o, n: got.length, pen: C.pd ? 1 : 0 };
    N.pd = 0;
    N.dr = more ? 1 : 0;
    if (!more) N.t = step(C);
    N.no = got.length ? 0 : (C.no || 0) + 1;
    if (N.no >= n || N.sh >= LAPS) {
      const l = N.h.map((h, i) => (N.x[i] ? 99 : h.length));
      N.w = l.indexOf(Math.min(...l));
      N.dry = 1;
    }
    return N; // no cards left anywhere and nobody can play, or the same few cards keep going round: fewest cards wins
  }
  if (m.k && C.dr) return { ...C, dr: 0, t: step(C), ev: { k: 'keep', o } };
  if (m.z) return { ...C, dr: 0, pd: 0, t: step(C), ev: { k: 'nap', o } };
  return null;
}
export const fave = (h, but) => {
  const n = [0, 0, 0, 0];
  h.forEach(c => {
    if (c !== but && rank(c) !== EIGHT && c < 52) n[suit(c)]++;
  });
  return n.indexOf(Math.max(...n));
};
export function think(C, lvl = 1) {
  // what a bot does: save eights, attack anyone who is nearly out
  const h = C.h[C.t],
    can = playable(C);
  if (!can.length) return C.dr ? { k: 1 } : { d: 1 };
  if (Math.random() < [0.65, 0.12, 0][lvl]) {
    const c = can[(Math.random() * can.length) | 0]; // not paying attention
    return { c, s: fave(h, c) };
  }
  const f = fave(h),
    low = C.h[step(C)].length < 3;
  const v = c =>
    four(c)
      ? low
        ? 8
        : h.length < 4
          ? 4
          : C.pd
            ? 3
            : -3
      : beast(c)
        ? low
          ? 9
          : h.length < 4
            ? 5
            : 0.8
        : rank(c) === EIGHT
          ? h.length < 3
            ? 4
            : -5
          : (suit(c) === f ? 2 : 0) + ([TWO, QUEEN, ACE].includes(rank(c)) ? (low ? 6 : 0.5) : 1);
  const c = [...can].sort((a, b) => v(b) - v(a) || a - b)[0];
  return { c, s: fave(h, c) };
}
// Someone new sits down: they get a hand from the deck.
export function seat(C) {
  const n = C.h.length,
    k = { ...C, h: [...C.h, []], x: [...C.x, 0] };
  const { got, ...N } = take(k, n, handSize(n + 1));
  return got.length ? { ...N, ev: { k: 'sit', o: n } } : null;
}

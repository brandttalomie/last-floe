// What a Flipper Games match is worth to one player: three small goals, a rank that only ever goes up, and silly awards for all.
import * as Shelf from './shelf.js';
const pick = L => L[(Math.random() * L.length) | 0];
// ---- three goals a match ----------------------------------------------------------------------------
// [id, words, how many, does this event count?]. c: { me, s, mine } mine: the event is about this player's own penguin.
const GOALS = [
  [
    ['loot', 'Pick up 4 things', 4, (e, c) => e.k === 'take' && c.mine],
    ['rare', 'Get something golden', 1, (e, c) => e.k === 'take' && c.mine && c.tier === 2],
    ['search', 'Look inside 3 hiding places', 3, (e, c) => e.k === 'look' && c.mine],
    ['snug', 'Hide inside something', 1, (e, c) => e.k === 'climb' && c.mine],
    ['dig', 'Dig into the snow twice', 2, (e, c) => e.k === 'dig' && c.mine],
  ],
  [
    ['ko', 'Knock somebody out', 1, (e, c) => (e.k === 'freeze' || (e.k === 'kill' && !e.was)) && e.by === c.me && e.i !== c.me],
    ['ko2', 'Knock two rivals out', 2, (e, c) => (e.k === 'freeze' || (e.k === 'kill' && !e.was)) && e.by === c.me && e.i !== c.me],
    ['hits', 'Land 6 snowballs', 6, (e, c) => e.k === 'hit' && e.by === c.me],
    ['ambush', 'Land a hit from hiding', 1, (e, c) => e.k === 'ambush' && c.mine],
    ['found', 'Find somebody hiding', 1, (e, c) => e.k === 'found' && c.mine],
  ],
  [
    ['catch', 'Catch a snowball', 1, (e, c) => e.k === 'catch' && c.mine],
    ['dodge', 'Dodge a snowball at the last moment', 1, (e, c) => e.k === 'dodge' && c.mine],
    ['six', 'Finish in the top six', 1, (e, c) => (e.k === 'gone' || e.k === 'over') && c.s.P[c.me].place > 0 && c.s.P[c.me].place <= 6],
    ['long', 'Still be standing when the feast lands', 1, (e, c) => e.k === 'feast' && !c.s.P[c.me].out && !c.s.P[c.me].frozen],
    ['pal', 'Team up with somebody', 1, (e, c) => e.k === 'pact' && (c.mine || e.j === c.me)],
  ],
];
// The first time anybody plays, the goals are the three things the game is about.
const FIRST = [
  ['arm', 'Pick something up', 1, (e, c) => e.k === 'take' && c.mine],
  ['hit1', 'Hit somebody', 1, (e, c) => e.k === 'hit' && e.by === c.me && e.i !== c.me],
  ['ring', 'Get through the first storm', 1, (e, c) => e.k === 'calm' && !c.s.P[c.me].out && !c.s.P[c.me].frozen],
];
export const WORTH = 8;
export const deal = (pairs, novice) =>
  GOALS.map((L, i) => {
    const [id, text, goal, f] = novice ? FIRST[i] : pick(L.filter(g => !(pairs && g[0] === 'pal')));
    return { id, text, goal, f, n: 0 };
  });
// Gives back the goals this event has just finished.
export const count = (L, e, c) =>
  L.filter(g => {
    if (g.n >= g.goal || !g.f(e, c)) return false;
    return ++g.n >= g.goal;
  });
// ---- ranks ---------------------------------------------------------------------------------------------
// [points, name, the outfit that comes with it]. Points are never taken away.
export const RANKS = [
  [0, 'Egg'],
  [40, 'Hatchling', 'h:trapper', 'Trapper hat'],
  [120, 'Waddler', 'h:cone', 'Road cone'],
  [260, 'Slider', 'h:frog', 'Frog beanie'],
  [480, 'Snowbird', 'h:cowboy', 'Cowboy hat'],
  [800, 'Diver', 'h:viking', 'Viking'],
  [1250, 'Captain', 'h:pirate', 'Pirate'],
  [1900, 'Champion', 'h:knight', 'Knight'],
  [2800, 'Emperor', 'h:halo', 'Halo'],
];
export const points = () => Math.max(0, +(Shelf.get('lf-rank') || 0) || 0);
export function rank(p = points()) {
  let i = 0;
  while (RANKS[i + 1] && p >= RANKS[i + 1][0]) i++;
  const next = RANKS[i + 1];
  return { i, name: RANKS[i][1], next, left: next ? next[0] - p : 0, part: next ? (p - RANKS[i][0]) / (next[0] - RANKS[i][0]) : 1 };
}
// Adds up a match and gives back { got, before, now, prizes }.
export function score({ place, kos, goals, won }) {
  const got = 10 + (13 - Math.min(12, place || 12)) * 2 + kos * 4 + goals * 8 + (won ? 20 : 0),
    before = rank(),
    prizes = [];
  Shelf.set('lf-rank', String(points() + got));
  const now = rank();
  if (now.i > before.i) {
    let own = [];
    try {
      own = JSON.parse(Shelf.get('lf-own')) || [];
    } catch {}
    for (let i = before.i + 1; i <= now.i; i++) {
      const [, , id, name] = RANKS[i];
      if (!id) continue;
      if (own.includes(id)) Shelf.pay(60);
      else own.push(id);
      prizes.push(name);
    }
    Shelf.set('lf-own', JSON.stringify(own));
  }
  return { got, before, now, prizes };
}
// ---- after a rough match, a helping flipper ------------------------------------------------------------
export const rough = () => (+(Shelf.get('lf-games') || 0) < 2 ? 1 : Math.min(3, +(Shelf.get('lf-rough') || 0) || 0));
export function felt(place, kos) {
  Shelf.set('lf-games', String(+(Shelf.get('lf-games') || 0) + 1));
  Shelf.set('lf-rough', String(place >= 9 && !kos ? Math.min(3, (+Shelf.get('lf-rough') || 0) + 1) : 0));
}
// ---- awards, from what this phone saw ---------------------------------------------------------------------
export const book = () => Array.from({ length: 12 }, () => ({ hid: 0, loot: 0, hits: 0, dug: 0, look: 0, taken: 0, walk: 0, wolf: 0 }));
export function note(B, e) {
  const b = B[e.i];
  if (e.k === 'take' && b) b.loot++;
  if (e.k === 'look' && b) b.look++;
  if (e.k === 'hit' && b) b.taken++;
  if (e.k === 'hit' && B[e.by]) B[e.by].hits++;
  if (e.k === 'dig' && b) b.dug++;
  if (e.k === 'bite' && b) b.wolf++;
}
export function awards(B, names) {
  const L = [
    ['hid', 25, 'Sneakiest bird', n => `${Math.round(n)} seconds out of sight`],
    ['loot', 6, 'Biggest hoarder', n => `picked up ${n} things`],
    ['look', 5, 'Nosiest beak', n => `looked in ${n} hiding places`],
    ['taken', 12, 'Snow magnet', n => `hit by ${n} snowballs`],
    ['hits', 12, 'Best throwing arm', n => `landed ${n} snowballs`],
    ['dug', 4, 'Part-time mole', n => `dug in ${n} times`],
    ['walk', 350, 'Fittest flippers', n => `waddled ${Math.round(n)} metres`],
    ['wolf', 2, 'Tastiest penguin', n => `bitten ${n} times by wolves`],
  ];
  const seen = new Set(),
    out = [];
  for (const [k, min, t, f] of L.sort(() => Math.random() - 0.5)) {
    const i = B.reduce((a, b, j) => (b[k] > B[a][k] ? j : a), 0);
    if (B[i][k] < min || seen.has(i)) continue;
    seen.add(i);
    out.push(`${t}: ${names[i]}, ${f(B[i][k])}`);
    if (out.length === 3) break;
  }
  return out;
}

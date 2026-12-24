// The board: rules only. No pictures and no network, so the tests can play thousands of parties.
// Everybody rolls at the same time. The host's phone then works out the whole turn as a script, and every phone acts it out.
import { rng } from './minis.js';
export const [BLUE, RED, WHAT, STORE, DUEL] = [0, 1, 2, 3, 4];
const KIND = [
  // round the shore, 0 to 27
  BLUE, BLUE, WHAT, RED, STORE, BLUE, BLUE, DUEL, BLUE, RED, WHAT, BLUE, BLUE, BLUE, RED, STORE, WHAT, BLUE, DUEL, BLUE, RED, BLUE, WHAT, BLUE, RED, STORE, BLUE, DUEL,
  // over the frozen lake, 28 to 30, and through the whale cave, 31 to 33
  RED, WHAT, RED,
  WHAT, RED, DUEL,
];
export const LOOP = 28,
  SPACES = KIND.map((k, i) => ({
    i,
    k,
    next: i === 6 ? [7, 28] : i === 19 ? [20, 31] : i < LOOP ? [(i + 1) % LOOP] : i === 30 ? [13] : i === 33 ? [26] : [i + 1],
  })),
  FORKS = { 6: ['Round the shore', 'Over the frozen lake'], 19: ['Round the shore', 'Through the whale cave'] },
  NESTS = [5, 8, 11, 17, 21, 23, 29, 32], // where the Golden Egg can turn up
  PRICE = 20,
  PURSE = 10, // fish to begin with
  TURNS = [5, 10, 15],
  BAG = 3; // items a penguin can carry
export const ITEMS = [
  null,
  { name: 'Double dice', does: 'Roll two at once', cost: 5 },
  { name: 'Fish trap', does: 'Leave it here. Whoever lands on it pays you 8', cost: 6 },
  { name: 'Seagull', does: 'Steals 8 fish from whoever is winning', cost: 8 },
  { name: 'Whale taxi', does: 'Straight to the Golden Egg, no dice', cost: 16 },
];
export const [DICE, TRAP, GULL, TAXI] = [1, 2, 3, 4];
// P: one row for each player: where, eggs, items, mini games won, red spaces, fish earned
export const fresh = () => ({ at: 0, e: 0, it: [], w: 0, r: 0, g: 0 });
export const start = (n, T, seed) => ({ n: 1, T, sd: seed, egg: nest(rng(seed), 0, [0]), P: Array.from({ length: n }, fresh), tr: [], st: 'roll' });
export const late = B => B.n > B.T - (B.T > 5 ? 3 : 2); // the last few turns: everything counts double
export const mul = B => (late(B) ? 2 : 1);

// How far from one space to another, by the shortest way.
export function dist(a, b) {
  const D = { [a]: 0 },
    Q = [a];
  for (let i = 0; i < Q.length; i++) {
    if (Q[i] === b) return D[b];
    for (const n of SPACES[Q[i]].next)
      if (D[n] === undefined) {
        D[n] = D[Q[i]] + 1;
        Q.push(n);
      }
  }
  return 99;
}
// Somewhere new for the egg: not close in front of anybody.
export function nest(r, was, at) {
  const far = i => Math.min(...at.map(a => dist(a, i))),
    L = NESTS.filter(i => i !== was && (dist(was, i) > 5 || was === 0));
  const good = L.filter(i => far(i) > 4);
  const M = good.length ? good : L;
  return M[(r() * M.length) | 0];
}
// The spaces a roll goes through. ways: which way to take at each fork, in order. ask is the fork that still needs an answer.
export function walk(from, steps, ways = []) {
  const path = [];
  let at = from,
    f = 0;
  for (let i = 0; i < steps; i++) {
    const n = SPACES[at].next;
    let k = 0;
    if (n.length > 1) {
      if (ways[f] === undefined) return { path, ask: at, left: steps - i };
      k = ways[f++] ? 1 : 0;
    }
    at = n[k];
    path.push(at);
  }
  return { path, ask: -1, left: 0 };
}
export const top = (P, fish) => P.map((p, o) => o).sort((a, b) => P[b].e - P[a].e || fish[b] - fish[a] || a - b);

// What a bot does with its go.
export function botGo(B, o, fish, r = Math.random) {
  const p = B.P[o],
    out = { r: roll(r), i: 0, w: [] };
  if (p.it.includes(TAXI) && fish[o] >= PRICE) out.i = TAXI;
  else if (p.it.length && r() < 0.6) {
    const i = p.it[(r() * p.it.length) | 0];
    if (i !== TAXI) out.i = i;
  }
  if (out.i === DICE) out.q = roll(r);
  for (let k = 0; k < 4; k++) {
    const { ask } = walk(p.at, (out.r || 0) + (out.q || 0), out.w);
    if (ask < 0) break;
    const [a, b] = SPACES[ask].next;
    out.w.push(dist(b, B.egg) < dist(a, B.egg) || (r() < 0.25 && dist(a, B.egg) > 6) ? 1 : 0);
  }
  return out;
}
export const roll = (r = Math.random) => 1 + ((r() * 10) | 0);
export function botBuy(p, fish, r = Math.random) {
  if (p.it.length >= BAG) return 0;
  const L = [1, 2, 3, 4].filter(i => fish - ITEMS[i].cost >= (i === TAXI ? PRICE : 6));
  return L.length && r() < 0.7 ? L[(r() * L.length) | 0] : 0;
}
const tidy = (c, p) => {
  // never believe a phone: only what it can really do
  const n = x => (Number.isInteger(x) && x >= 1 && x <= 10 ? x : 1),
    i = p.it.includes(c?.i) ? c.i : 0;
  return { r: n(c?.r), q: i === DICE ? n(c?.q) : 0, i, w: Array.isArray(c?.w) ? c.w.slice(0, 4).map(x => (x ? 1 : 0)) : [] };
};
// Plays a whole turn. calls: what each player chose. Gives the new state, everybody's fish, and the script.
export function play(B0, fish0, calls, r = Math.random) {
  const B = JSON.parse(JSON.stringify(B0)),
    fish = [...fish0],
    n = B.P.length,
    m = mul(B),
    S = { f: [...fish0], at: B.P.map(p => p.at), egg: B.egg, pre: [], go: [], pay: [], ev: [] };
  const give = (o, x) => {
    const was = fish[o];
    fish[o] = Math.max(0, was + x);
    if (x > 0) B.P[o].g += x;
    return fish[o] - was;
  };
  const C = B.P.map((p, o) => tidy(calls[o], p));
  // items first
  C.forEach((c, o) => {
    if (!c.i) return;
    const p = B.P[o];
    p.it.splice(p.it.indexOf(c.i), 1);
    if (c.i === TRAP) {
      B.tr = B.tr.filter(t => t[0] !== p.at);
      B.tr.push([p.at, o]);
      S.pre.push({ k: 'trap', o, at: p.at });
    }
    if (c.i === GULL) {
      const b = top(B.P, fish).find(q => q !== o && fish[q] > 0) ?? -1,
        x = b < 0 ? 0 : -give(b, -8 * m);
      if (x) give(o, x);
      S.pre.push({ k: 'gull', o, b, x });
    }
  });
  // then everybody walks. The egg goes to whoever gets there first; if two get there together, to the bigger roll
  const W = C.map((c, o) => {
    const at = B.P[o].at;
    if (c.i === TAXI) return { o, d: [], p: [B.egg], taxi: 1, e: -1 };
    let w = c.w,
      q = walk(at, c.r + c.q, w);
    while (q.ask >= 0) q = walk(at, c.r + c.q, (w = [...w, 0]));
    return { o, d: c.q ? [c.r, c.q] : [c.r], p: q.path, e: -1 };
  });
  const buyer = W.filter(q => q.p.includes(B.egg) && fish[q.o] >= PRICE).sort((a, b) => a.p.indexOf(B.egg) - b.p.indexOf(B.egg) || b.p.length - a.p.length || a.o - b.o)[0];
  for (const q of W) {
    B.P[q.o].at = q.p.at(-1) ?? B.P[q.o].at;
    q.s = q.taxi ? 0 : q.p.some(i => SPACES[i].k === STORE) ? 1 : 0;
    S.go.push(q);
  }
  if (buyer) {
    buyer.e = buyer.p.indexOf(B.egg);
    give(buyer.o, -PRICE);
    B.P[buyer.o].e++;
    S.nest = B.egg = nest(r, B.egg, B.P.map(p => p.at));
  }
  // where they stopped
  for (const { o } of W) {
    const p = B.P[o],
      k = SPACES[p.at].k;
    if (k === BLUE) S.pay.push([o, give(o, 3 * m)]);
    if (k === RED) {
      p.r++;
      S.pay.push([o, give(o, -3 * m)]);
    }
  }
  for (const { o } of W) {
    const t = B.tr.find(q => q[0] === B.P[o].at && q[1] !== o);
    if (t) {
      B.tr = B.tr.filter(q => q !== t);
      const x = -give(o, -8);
      give(t[1], x);
      S.ev.push({ k: 'snap', o, b: t[1], x });
    }
  }
  for (const { o } of W) {
    const p = B.P[o],
      k = SPACES[p.at].k;
    if (k === WHAT) S.ev.push(odd(B, o, fish, give, m, r));
    if (k === DUEL && n > 1) {
      let b = (r() * (n - 1)) | 0;
      if (b >= o) b++;
      let x = roll(r),
        y = roll(r);
      while (x === y) y = roll(r);
      const lose = x > y ? b : o,
        won = x > y ? o : b,
        s = -give(lose, -Math.min(8 * m, Math.max(3, fish[lose] >> 1)));
      give(won, s);
      S.ev.push({ k: 'duel', o, b, x, y, s });
    }
  }
  S.shop = S.go.filter(q => q.s && B.P[q.o].it.length < BAG && fish[q.o] >= ITEMS[1].cost).map(q => q.o);
  S.to = B.egg;
  B.st = 'go';
  B.S = S;
  return { B, fish };
}
export const ODD = ['A crate of fish!', 'Your wallet fell in the sea', 'A present!', 'Switcheroo!', 'The Golden Egg rolls away!', 'Everybody owes you', 'Whale burp!'];
function odd(B, o, fish, give, m, r) {
  const n = B.P.length;
  let w = (r() * ODD.length) | 0;
  if (w === 2 && B.P[o].it.length >= BAG) w = 0;
  if (n < 2 && (w === 3 || w === 5)) w = 0;
  const e = { k: 'odd', o, w, x: 0 };
  if (w === 0) e.x = give(o, 8 * m);
  if (w === 1) e.x = give(o, -5 * m);
  if (w === 2) B.P[o].it.push((e.x = 1 + ((r() * 3) | 0)));
  if (w === 3) {
    let b = (r() * (n - 1)) | 0;
    if (b >= o) b++;
    e.b = b;
    [B.P[o].at, B.P[b].at] = [B.P[b].at, B.P[o].at];
  }
  if (w === 4) {
    B.egg = nest(r, B.egg, B.P.map(p => p.at));
    e.x = B.egg;
  }
  if (w === 5) {
    let s = 0;
    for (let b = 0; b < n; b++) if (b !== o) s -= give(b, -2 * m);
    give(o, s);
    e.x = s;
  }
  if (w === 6) {
    e.x = (r() * LOOP) | 0;
    B.P[o].at = e.x;
  }
  return e;
}
// Buying from the shop, once the walking is over.
export function shop(B, fish, buys) {
  const P = B.P.map(p => ({ ...p, it: [...p.it] })),
    f = [...fish];
  for (const o of B.S?.shop || []) {
    const i = buys[o];
    if (!ITEMS[i] || f[o] < ITEMS[i].cost || P[o].it.length >= BAG) continue;
    f[o] -= ITEMS[i].cost;
    P[o].it.push(i);
  }
  return { P, fish: f };
}
// How long each part of the script takes on screen. Gives beats: { k, t, d, ...}, and the whole length.
export const STEP = 0.3;
export function beats(S) {
  const L = [];
  let t = 0.2;
  const add = (k, d, x) => {
    L.push({ k, t, d, ...x });
    t += d;
  };
  add('dice', 1.3);
  for (const q of S.pre) add(q.k, q.k === 'gull' ? 2.7 : 1.3, { q });
  add('go', Math.max(1.2, ...S.go.map(q => (q.taxi ? 3 : q.p.length * STEP) + (q.e >= 0 ? 2 : 0))) + 0.5);
  if (S.go.some(q => q.e >= 0)) add('nest', 2.5);
  if (S.pay.length) add('pay', 1.5);
  for (const q of S.ev) add(q.k, q.k === 'duel' ? 4.2 : q.k === 'odd' ? 3.6 : 2.4, { q });
  return { L, T: t + 0.4 };
}
// At the end: three more eggs, for things nobody was counting.
export const PRIZES = ['Most mini games won', 'Most fish earned', 'Worst luck'];
export function prizes(B) {
  const P = B.P.map(p => ({ ...p })),
    won = [];
  for (const k of ['w', 'g', 'r']) {
    const m = Math.max(...P.map(p => p[k])),
      L = m > 0 ? P.map((p, o) => o).filter(o => P[o][k] === m) : [];
    L.forEach(o => P[o].e++);
    won.push(L);
  }
  return { P, won };
}

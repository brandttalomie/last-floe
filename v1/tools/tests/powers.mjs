import * as C from '../../js/config.js';
import { run, onIce } from '../../js/sim.js';
const { GHOST, SPEED, STONE, BUMPER, SWAP, RING, BLAST, GIANT } = C,
  S0 = { map: 0, slip: 50, bnc: 50 };
const go = (P, A, U = [], x = {}) => run({ P, A, U, S: [], F: [], L: [], K: [], I: [], H: P.map(() => -1), Q: [], R0: 7, R: 7, set: S0, ...x });
const t = (n, ok, i = '') => console.log(ok ? 'ok  ' : 'FAIL', n, i);
let s = go(
  [
    [0, -4, 0, 1],
    [1, 0, 0, 1],
  ],
  [[8.5, 0], 0],
  [[0, GHOST]],
);
t('ghost passes through, rival untouched', s.B[1].x === 0 && s.B[0].x > 2, s.B[0].x.toFixed(2));
s = go(
  [
    [0, -4, 0, 1],
    [1, 1, 0.2, 1],
  ],
  [[7.6, 0], 0],
  [[0, GHOST]],
);
const d = Math.hypot(s.B[0].x - s.B[1].x, s.B[0].z - s.B[1].z);
t('ghost stopping on someone is eased apart', d > 1.03 && s.B[0].on && s.B[1].on && s.t < 5, `gap ${d.toFixed(2)} time ${s.t.toFixed(2)}`);
s = go(
  [
    [0, 4, 0, 1],
    [1, -4, 0, 1],
  ],
  [
    [-8, 0],
    [8, 0],
  ],
  [[0, GHOST]],
);
t(
  'ghost and rival launched at each other pass',
  s.B[0].x < -0.5 && s.B[1].x > 0.5,
  [s.B[0].x, s.B[1].x].map(v => v.toFixed(2)),
);
s = go(
  [
    [0, -4, 0, 1],
    [1, -1, 0, 1],
  ],
  [0, 0],
);
const b = go(
  [
    [0, 0, 0, 1],
    [1, -3, 0, 1],
  ],
  [0, [9, 0]],
  [[0, STONE]],
);
t('stone barely moves when hit', Math.abs(b.B[0].x) < 0.35, b.B[0].x.toFixed(2));
const n = go(
  [
    [0, 0, 0, 1],
    [1, -3, 0, 1],
  ],
  [0, [9, 0]],
);
t('  (normal penguin moves)', n.B[0].x > 1.5, n.B[0].x.toFixed(2));
s = go(
  [
    [0, -4, 0, 1],
    [1, 2, 3, 1],
  ],
  [[1, 0], 0],
  [[0, SWAP, 1]],
);
t('swap trades places', Math.abs(s.B[0].z - 3) < 0.01 && Math.abs(s.B[1].x + 4) < 0.01);
s = go([[0, 5, 0, 1]], [[9, 0]], [[0, RING]]);
t('life ring saves one fall', s.B[0].on && !s.B[0].ring);
s = go([[0, 5, 0, 1]], [[9, 0]]);
t('  (without it, falls)', !s.B[0].on);

s = go(
  [
    [0, -3, 0, 1],
    [1, 0, 0, 1],
  ],
  [[7, 0], 0],
  [[0, GIANT]],
);
const m = go(
  [
    [0, -3, 0, 1],
    [1, 0, 0, 1],
  ],
  [[7, 0], 0],
);
t(
  'giant hits harder',
  s.B[1].x > m.B[1].x + 0.8,
  [s.B[1].x, m.B[1].x].map(v => v.toFixed(2)),
);
s = go([[0, -3, 0, 1]], [[8, 0]], [], { K: [[0, 0, 3]] });
t('bumper flings back', s.B[0].x < -1, s.B[0].x.toFixed(2));
s = go(
  [
    [0, -4, 0, 1],
    [0, -4, 3, 1],
  ],
  [
    [7, 0],
    [7, 0],
  ],
  [],
  {
    I: [
      [2, -2, 0],
      [4, -2, 3],
    ],
  },
);
t('each penguin keeps the box it hit', s.H[0] === 2 && s.H[1] === 4 && !s.I.length, JSON.stringify(s.H));
s = go(
  [
    [0, -4, 0, 1],
    [1, 0, 0, 1],
    [1, 0.5, 1.6, 1],
  ],
  [[7, 0], 0, 0],
  [[0, BLAST]],
);
t(
  'shockwave throws everyone near the first hit',
  Math.hypot(s.B[1].x, s.B[1].z) > 2.5 && Math.hypot(s.B[2].x - 0.5, s.B[2].z - 1.6) > 1.5 && s.events.filter(e => e.k === 'blast').length === 1,
  [s.B[1].x, s.B[1].z, s.B[2].x, s.B[2].z].map(v => v.toFixed(1)),
);
s = go(
  [
    [0, 0, 0, 1],
    [1, 1.8, 0, 1],
    [0, -1.5, 0, 1],
  ],
  [0, 0, 0],
  [[0, BLAST]],
);
t('shockwave works standing still, spares your own', s.B[1].x > 3.5 && s.B[2].x === -1.5 && s.B[0].x === 0, [s.B[1].x.toFixed(2), s.B[2].x]);
// predators (ultra violence)
const two = [
    [0, 0, 0, 1],
    [0, 3, 3, 1],
    [1, -3, 0, 1],
  ],
  M = [0, 0, 1.4],
  ev = s => s.events.find(e => e.k === 'maul')?.res;
s = go(two, [0, 0, 0], [], { M });
t(
  'predator eats its target and nobody else',
  !s.B[0].on && s.B[1].on && s.B[2].on && ev(s) === 'eaten' && s.events.some(e => e.k === 'stalk'),
  s.t.toFixed(2),
);
s = go(
  [
    [0, 0, 0, 1],
    [1, -3, 0, 1],
  ],
  [0, 0],
  [],
  { M },
);
t("never takes a player's last penguin", s.B[0].on && ev(s) === 'miss');
s = go(
  [
    [0, 0, 0, 1],
    [0, 5.9, 0, 1],
    [1, -3, 0, 1],
  ],
  [0, [9, 0], 0],
  [],
  { M },
);
t('  (nor when the other one falls first)', s.B[0].on && !s.B[1].on && ev(s) === 'miss');
s = go(two, [0, 0, 0], [[0, STONE]], { M });
t('stone breaks its teeth', s.B[0].on && ev(s) === 'stone');
s = go(two, [0, 0, 0], [[0, RING]], { M });
t('a life ring does not help', !s.B[0].on);
s = go(two, [[0, -9.5], 0, 0], [], { M });
t('missed if the target already fell', s.t < 5 && (ev(s) === 'miss' || ev(s) === 'eaten'), ev(s));
for (const map of [0, 1, 2, 3]) {
  let ok = 0,
    n = 0;
  for (let a = 0; a < 24; a++) {
    const c = Math.cos(a * 0.26),
      d = Math.sin(a * 0.26),
      r = map === 2 ? 4.5 : map === 3 ? 3.6 : 5;
    const q = go(
      [
        [0, c * r, d * r, 1],
        [1, -1.5, 2.9, 1],
      ],
      [[c * 10, d * 10], 0],
      [[0, RING]],
      { next: 5.6, set: { ...S0, map } },
    );
    const b = q.B[0];
    if (q.events.some(e => e.k === 'save')) {
      n++;
      if (b.on && onIce(C.MAPS[map], 5.6 * 0.86 * 1.03, b.x, b.z)) ok++;
    }
  }
  t('life ring lands inside the next melt, map ' + map, n > 3 && ok === n, ok + '/' + n);
}
s = go(
  [
    [0, 0, 0, 1],
    [1, -1.5, 2.9, 1],
  ],
  [[10, 0], 0],
  [],
  { I: [[RING, 3, 0]], next: 5.6 },
);
t('a ring picked up mid-slide saves that same slide', s.B[0].on && s.events.some(e => e.k === 'save') && s.H[0] === -1);
s = go(
  [
    [0, 5.5, 0, 1],
    [1, 0, 0, 1],
  ],
  [0, [10, 0]],
  [],
  { L: [0], next: 5.6 },
);
t('a worn ring saves you when knocked off, with nothing pressed', s.B[0].on && s.events.some(e => e.k === 'save'));

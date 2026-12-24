import * as M from '../../js/minis.js';
import assert from 'node:assert';
for (let s = 1; s < 400; s++) {
  const W = M.waves(s, 5);
  assert(W.length > 12 && W.every((w, i) => !i || w.t > W[i - 1].t + 1));
  for (const w of W) {
    let safe = 0;
    for (let i = 0; i < 400; i++) {
      const a = i * 2.4,
        d = Math.sqrt(i / 400) * w.R * 0.9;
      if (!M.hit(w, Math.cos(a) * d, Math.sin(a) * d)) safe++;
    }
    assert(safe > 5, 'nowhere safe');
    if (w.big) assert(Math.hypot(w.safe[0], w.safe[1]) < w.R);
  }
  const L = M.looks(s);
  assert(L.every((q, i) => !i || q.a > L[i - 1].c));
  const B = M.beats(s);
  assert(B.every((t, i) => !i || t - B[i - 1] > 0.24));
  for (const d of M.dances(s)) assert(d.go > d.a && d.end > d.go && d.M.length > 2);
  assert(M.rain(s, 4.9, 6).filter(q => q.k < 2).length > 30);
  assert.deepEqual(M.rain(s, 4.9, 4), M.rain(s, 4.9, 4));
  const e = { a: 0.12, w: 0 };
  let t = 0;
  while (!M.roll(e, s, 0, t, 0.02) && t < 70) t += 0.02;
  assert(t < 12, 'an egg nobody holds must fall');
  const gu = M.gusts(s),
    wind = t => gu.reduce((a, q) => a + (t > q.t && t < q.t + 0.75 ? q.d * q.k : 0), 0),
    h = { a: 0, w: 0 };
  t = 0;
  while (!M.roll(h, s, -(h.a * 3 + h.w * 1.4), t, 0.02, wind(t)) && t < 70) t += 0.02;
  assert(t > 25, 'too hard ' + t);
}
const R = (k, l, w) =>
  M.rank(
    k,
    l.map((x, o) => ({ o, out: x[0], score: x[1] })),
    w,
  ).map(r => [r.o, r.at, r.pts]);
assert.deepEqual(
  R(M.WHALE, [
    [5, 0],
    [0, 0],
    [5, 0],
  ]),
  [
    [1, 0, 10],
    [0, 1, 8],
    [2, 1, 8],
  ],
);
assert.deepEqual(
  R(M.STATUE, [
    [20, 0],
    [0, 80],
    [18, 0],
  ]).map(r => r[0]),
  [2, 0, 1],
);
assert.deepEqual(
  R(
    M.TUG,
    [
      [0, 0],
      [0, 0],
      [0, 0],
    ],
    0,
  ),
  [
    [0, 0, 10],
    [2, 0, 10],
    [1, 2, 6],
  ],
);
assert.deepEqual(
  R(M.FISH, [
    [0, 3],
    [0, 9],
  ]).map(r => r[0]),
  [1, 0],
);
for (let i = 0; i < 200; i++) {
  const d = M.deal(M.ALL, 8);
  assert.equal(new Set(d).size, 8);
  assert(M.deal(5, 8).every((x, i, a) => (x === 0 || x === 2) && x !== a[i - 1]));
}
assert.equal(M.deal(0, 3).length, 3);
// ---- the four newer games
const Z = L =>
  M.rank(
    M.ZAM,
    L.map(([out, cap], o) => ({ o, out, cap: !!cap, score: 0 })),
  )
    .sort((a, b) => a.o - b.o)
    .map(r => r.pts);
assert.deepEqual(Z([[0, 1], [3], [5], [9]]), [10, 3, 4, 5]); // he got everybody
assert.deepEqual(Z([[0, 1], [0], [0]]), [2, 9, 9]); // he got nobody
assert.equal(M.done(M.ZAM, [{ cap: true, out: 0 }, { out: 4 }, { out: 6 }], 7), 8.6);
for (let s = 1; s < 300; s++) {
  for (const n of [2, 3, 6]) assert(M.captain(s, n) >= 0 && M.captain(s, n) < n);
  // the frozen fish never leaves the rink except through a net
  const k = { x: 0, z: 0, vx: Math.cos(s) * 13, vz: Math.sin(s) * 13 };
  for (let i = 0; i < 600; i++) {
    if (M.slidePuck(k, 1 / 60)) break;
    if (Math.abs(k.z) < M.RD - 0.5) assert(M.rink(k.x, k.z)[0] < 0.1, 'puck out of the rink');
  }
  const N = M.naps(s);
  N.forEach((r, i) => {
    assert(r.wake - r.open >= 2 && r.end > r.wake && (!i || r.a >= N[i - 1].end));
    r.stirs.forEach(q => assert(q > r.open && q < r.wake));
  });
}
for (let h = 0; h < 9; h += 0.1) assert(M.loot(h + 0.1) >= M.loot(h));
const W = new Uint8Array(M.PN * M.PN),
  RR = 5;
M.dab(W, RR, 0, 0, 99, 1);
assert(Math.abs(M.shares(W, 2, RR)[0] - 1000) < 15); // the whole floor is a hundred per cent
M.dab(W, RR, 1, 1, 1.5, 2);
const [s1, s2] = M.shares(W, 2, RR);
assert(s2 > 60 && Math.abs(s1 + s2 - 1000) < 16);
console.log('mini games ok');

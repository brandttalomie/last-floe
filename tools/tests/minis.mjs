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
// ---- Cannon Captain, Minecart Mayhem, High Noon, Bumper Tubs, Eel Rope
{
  const raft = new Uint8Array(M.RAFT ** 2);
  for (let c = 0; c < raft.length; c++) assert.equal(M.cellOf(...M.cellAt(c)), c);
  assert.equal(M.cellOf(3.1, 0), -1);
  const g = M.smash(raft, 0.6, 0.5);
  assert.deepEqual(g, [M.cellOf(0.6, 0.5)]);
  assert.equal(raft.filter(v => v === 1).length, 1);
  assert.deepEqual(M.smash(raft, 9, 9), []);
  assert.deepEqual(
    M.rank(M.CANNON, [
      { o: 0, cap: true, out: 0 },
      { o: 1, out: 3 },
    ]).map(r => [r.o, r.pts]),
    [
      [0, 10],
      [1, 3],
    ],
  );
}
for (let s = 1; s < 300; s++) {
  const L = M.track(s);
  assert(L.length > 15 && L.length < 32);
  L.forEach((q, i) =>
    assert(q.s < M.TRACK - 10 && (!i || ((q.s - L[i - 1].s) / M.cartTop(q.s) > 0.6 && q.k !== L[i - 1].k)), 'time to make the next move'),
  );
  const N = M.noons(s);
  N.forEach((r, i) => {
    assert(r.bell > r.a + 1.5 && r.end > r.bell && (!i || r.a >= N[i - 1].end - 1e-9));
    r.tricks.forEach(f => assert(f[0] > r.a && f[0] < r.bell - 0.9));
  });
  // Tank Attack: every start can reach every other one without breaking anything, and no ice under a start
  const R = M.rinks(s),
    Z = M.yard(s);
  M.SPOTS.forEach(([x, z]) => assert(M.route(Z, x, z, ...M.SPOTS[0]) && !M.icy(R, x, z), 'a start that is cut off'));
  Z.forEach((r, j) => assert.equal(r.join(''), [...Z[12 - j]].reverse().join(''), 'the same from both ends'));
  // nothing gets through a wall, and shells always stop
  const Y = M.yard(s),
    q = { ...{ x: M.SPOTS[s % 6][0], z: M.SPOTS[s % 6][1] }, vx: Math.cos(s) * M.SHELL, vz: Math.sin(s) * M.SHELL, n: 0 };
  assert.equal(M.wallAt(Y, q.x, q.z), '.', 'a start inside a wall');
  let e = '';
  for (let i = 0; i < 400 && e !== 'end'; i++) {
    e = M.fly(Y, q, 1 / 60);
    if (e !== 'end') assert.equal(M.wallAt(Y, q.x, q.z), '.');
  }
  assert.equal(e, 'end');
  const T = { x: 0.1 * (s % 30), z: 0.1 * (s % 50) - 2 };
  for (let i = 0; i < 4; i++) M.park(Y, T);
  // Pop Shop: enough to shoot at, all of it reachable
  const G = M.gallery(s);
  assert(G.length > 50 && G.filter(z => z.k === M.GRANNY).length < G.length * 0.2);
  G.forEach(z => {
    assert(M.where(z, z.t + z.life / 2) && !M.where(z, z.t - 0.01) && !M.where(z, z.t + z.life + 0.01));
  });
  // Gone Fishing: fish stay in the pond, and the float always goes under
  for (let i = 0; i < M.SLOTS; i++) {
    const f = M.finned(s, i, s % 4);
    for (let t = 0; t < 50; t += 3) assert(Math.hypot(...M.swims(f, t)) < M.POND - 0.1);
  }
  const n = M.nibbles(s * 991);
  assert(n.dunk > 0.4 && n.dunk < 5 && n.tease.every(t => t < n.dunk));
  const E = M.sweeps(s);
  E.forEach((t, i) => i && assert(t - E[i - 1] > M.HOP + 0.1, 'always time to land and jump again'));
}
assert(M.cleared(M.GAP, 1, 0.3, false) && !M.cleared(M.GAP, 1, 0.7, false) && !M.cleared(M.GAP, 2, 0.3, true));
assert(M.cleared(M.HOOKL, 4, 2, true) && !M.cleared(M.HOOKL, 3, 0.1, true) && !M.cleared(M.BEAM, 2, 0.9, false));
assert.deepEqual(M.slaps({ 0: 300, 1: 200, 2: 400 }, [0, 1, 2]), { best: 1, hit: [2], early: false });
assert.deepEqual(M.slaps({ 0: 300, 1: -1 }, [0, 1, 2]), { best: 0, hit: [1], early: true }); // somebody jumped the gun: only they pay
assert.deepEqual(M.slaps({ 0: 300 }, [0, 2]), { best: 0, hit: [2], early: false });
assert.deepEqual(M.slaps({ 0: 300, 1: 100 }, [0, 2, 1]).hit, [2]);
assert(M.dock(0) === 5 && M.dock(60) < 2);
assert.deepEqual(
  M.rank(M.CART, [
    { o: 0, out: 30, score: 999 },
    { o: 1, out: 0, score: 700 },
    { o: 2, out: 28, score: 999 },
  ]).map(r => r.o),
  [2, 0, 1],
);
console.log('mini games ok');

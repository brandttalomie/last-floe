// The board, played by itself: node --experimental-default-type=module tools/tests/trip.mjs
import assert from 'node:assert/strict';
import * as B from '../../js/trip.js';
import { rng } from '../../js/minis.js';
assert.equal(B.SPACES.length, 34);
for (const s of B.SPACES) {
  s.next.forEach(n => assert(B.SPACES[n]));
  assert(B.SPACES.every(q => B.dist(s.i, q.i) < 40), 'everywhere can be reached');
}
B.NESTS.forEach(i => assert(B.SPACES[i]));
assert.deepEqual(B.walk(5, 3), { path: [6], ask: 6, left: 2 });
assert.deepEqual(B.walk(5, 3, [1]).path, [6, 28, 29]);
assert.deepEqual(B.walk(5, 3, [0]).path, [6, 7, 8]);
const eggs = [[], [], []],
  secs = [],
  kinds = {};
for (let s = 1; s < 1500; s++) {
  const r = rng(s),
    n = 2 + (s % 5),
    ti = s % 3,
    T = B.TURNS[ti];
  let b = B.start(n, T, s),
    f = new Array(n).fill(B.PURSE);
  for (let t = 1; t <= T; t++) {
    b.n = t;
    const sum = f.reduce((a, c) => a + c, 0),
      calls = b.P.map((p, o) => (s % 7 ? B.botGo(b, o, f, r) : [null, { r: 99, i: 4, w: 'x' }, {}][o % 3])),
      old = JSON.stringify(b),
      x = B.play(b, f, calls, r);
    assert.equal(JSON.stringify(b), old, 'the old state is left alone');
    b = x.B;
    f = x.fish;
    assert(f.every(v => Number.isInteger(v) && v >= 0));
    b.P.forEach(p => assert(B.SPACES[p.at] && p.it.length <= B.BAG && p.it.every(i => B.ITEMS[i])));
    assert(B.NESTS.includes(b.egg));
    b.S.go.forEach(q => {
      let at = b.S.at[q.o];
      if (!q.taxi)
        for (const i of q.p) {
          assert(B.SPACES[at].next.includes(i), 'one space at a time');
          at = i;
        }
      if (!q.taxi) assert.equal(q.p.length, q.d.reduce((a, c) => a + c, 0));
    });
    assert(b.S.go.filter(q => q.e >= 0).length <= 1);
    b.S.ev.forEach(e => (kinds[e.k + (e.w ?? '')] = (kinds[e.k + (e.w ?? '')] || 0) + 1));
    secs.push(B.beats(b.S).T);
    const buys = b.P.map((p, o) => B.botBuy(p, f[o], r));
    ({ P: b.P, fish: f } = B.shop(b, f, buys));
    // a mini game
    [...f.keys()].sort(() => r() - 0.5).forEach((o, i) => {
      const v = [10, 8, 6, 5, 4, 3][i] * B.mul(b);
      f[o] += v;
      b.P[o].g += v;
      if (!i) b.P[o].w++;
    });
  }
  const z = B.prizes(b);
  assert.equal(z.won.length, 3);
  if (s % 7) eggs[ti].push(...z.P.map(p => p.e));
}
const avg = L => (L.reduce((a, b) => a + b, 0) / L.length).toFixed(1);
assert.equal(Object.keys(kinds).length, 9);
console.log('board ok. eggs each, with prizes, in 5, 10 and 15 turns:', eggs.map(avg).join(' '), '| seconds a turn:', avg(secs), 'most', Math.max(...secs).toFixed(0), JSON.stringify(kinds));

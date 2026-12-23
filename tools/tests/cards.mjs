import * as K from '../../js/cards.js';
const t = (n, ok, i = '') => {
  console.log(ok ? 'ok  ' : 'FAIL', n, i);
};
const c = (s, r) => s * 13 + r,
  base = (h, x = {}) => ({ d: [40, 41, 42, 43], p: [c(0, 4)], h, s: 0, t: 0, dir: 1, pd: 0, dr: 0, sd: 1, x: h.map(() => 0), ...x });
let C = base([[c(0, 5), c(1, 4), c(2, 8), c(3, 7)], [c(0, 1)], [c(1, 2)]]);
t('suit, rank and eights fit', K.playable(C).join() === [c(0, 5), c(1, 4), c(3, 7)].join());
t('a card that does not fit is refused', K.play(C, { c: c(2, 8) }) === null);
t('a card you do not hold is refused', K.play(C, { c: c(0, 9) }) === null);
let N = K.play(C, { c: c(3, 7), s: 2 });
t('eight sets the suit', N.s === 2 && N.t === 1);
C = base([
  [c(0, 11), 1],
  [2, 3],
  [4, 5],
]);
N = K.play(C, { c: c(0, 11) });
t('queen skips', N.t === 2 && N.ev.skip === 1);
C = base([
  [c(0, 0), 3],
  [2, 5],
  [6, 8],
]);
N = K.play(C, { c: c(0, 0) });
t('ace reverses', N.t === 2 && N.dir === -1);
C = base([
  [c(0, 0), 3],
  [2, 5],
]);
t('ace with two players goes again', K.play(C, { c: 0 }).t === 0);
C = base([
  [c(0, 1), 3],
  [c(1, 1), 20],
  [6, 8],
]);
N = K.play(C, { c: 1 });
t('two makes the next player take 2', N.pd === 2 && K.playable(N).join() === String(c(1, 1)));
const S = K.play(N, { c: c(1, 1) });
t('twos stack', S.pd === 4 && S.t === 2);
const D = K.play(S, { d: 1 });
t('they take all 4 and lose the turn', D.h[2].length === 6 && D.pd === 0 && D.t === 0);
C = base([[c(2, 8)], [3], [5]], { d: [c(0, 9)] });
N = K.play(C, { d: 1 });
t('drawing something that fits lets you play it', N.t === 0 && N.dr === 1 && K.play(N, { d: 1 }) === null && K.play(N, { k: 1 }).t === 1);
C = base([[c(2, 8)], [3], [5]], { d: [c(2, 9)] });
t('otherwise the turn passes', K.play(C, { d: 1 }).t === 1);
C = base([[c(2, 8)], [3], [5]], { d: [], p: [20, 21, 22, c(0, 4)] });
N = K.play(C, { d: 1 });
t('discards are reshuffled when the deck is empty', N.p.length === 1 && N.d.length === 2 && N.h[0].length === 2);
C = base([[c(0, 5)], [3]]);
t('empty hand wins', K.play(C, { c: 5 }).w === 0);
let bad = 0,
  stuck = 0,
  len = [],
  w = [];
for (let g = 0; g < 4000; g++) {
  const n = 2 + (g % 5);
  let C = K.deal(n, g, g * 7919, [0, 2, 4, 6][g % 4]),
    full = 56 + [0, 2, 4, 6][g % 4],
    k = 0;
  for (; k < 900 && C.w === undefined; k++) {
    let m = K.think(C);
    if (Math.random() < 0.02) m = { z: 1 };
    const N = K.play(C, m);
    if (!N) {
      bad++;
      break;
    }
    const all = [...N.d, ...N.p, ...N.h.flat()];
    if (all.length !== full || new Set(all).size !== full || N.x[N.t]) bad++;
    C = N;
    if (g % 9 === 0 && k === 6 && n < 6) C = K.seat(C) || C;
  }
  if (C.w === undefined) stuck++;
  len.push(k);
}
len.sort((a, b) => a - b);
t('4000 bot games: no lost or doubled cards', !bad, bad);
t('every game finishes', !stuck, `middle length ${len[2000]} turns, longest ${len[3999]}`);
C = base([
  [52, 3],
  [4, 5],
  [6, 8],
]);
N = K.play(C, { c: 52 });
t('attack card: next player is out, turn moves past them', N.x[1] === 1 && N.t === 2 && !N.h[1].length && N.s === 0 && K.play(N, { c: 6 })?.t !== 1);
C = base([
  [53, 3],
  [4, 5],
]);
N = K.play(C, { c: 53 });
t('with two left it costs 4 cards and a turn', !N.x[1] && N.h[1].length === 6 && N.t === 0);
C = base([[53, 3], [4, 5], [7]], { pd: 2 });
t('cannot be used to dodge a +2', K.play(C, { c: 53 }) === null);
C = base([
  [60, 3],
  [c(1, 1), 61],
  [7, 9],
]);
N = K.play(C, { c: 60, s: 2 });
t('+4 calls a suit and makes the next player pick up 4', N.pd === 4 && N.s === 2 && N.t === 1);
t('only another +4 passes a +4 on', K.playable(N).join() === '61' && K.play(N, { c: 61, s: 0 }).pd === 8);
t('  or they take all four', K.play(N, { d: 1 }).h[1].length === 6);
C = base([[c(0, 1), 3], [60, 5], [7]]);
t('+4 can go on a +2', K.play(K.play(C, { c: 1 }), { c: 60, s: 1 }).pd === 6);

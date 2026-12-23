import * as K from '../../js/course.js';
const t = (n, ok, i = '') => console.log(ok ? 'ok  ' : 'FAIL', n, i);
for (const land of [0, 1, 2, 3])
  for (const len of [0, 1, 2]) {
    let times = [],
      crash = 0,
      runs = 0,
      lazy = [],
      bad = 0,
      turn = 0;
    for (let sd = 1; sd <= 24; sd++) {
      const C = K.course(sd * 991, len, land);
      for (let i = 1; i < C.N; i++) turn = Math.max(turn, Math.abs(C.h[i]));
      for (const mode of [0, 1]) {
        const r = K.racer(1, 4);
        let T = 0;
        for (; T < 400 && !r.fin; T += 1 / 60) {
          if (mode) r.u = 0;
          else K.steer(C, r, T);
          K.ride(C, r, 1 / 60, T, () => 0);
          if (!mode && r.item >= 0 && Math.random() < 0.01) K.useItem(r);
          r.ev.splice(0).forEach(e => {
            if (['crash', 'burn', 'train'].includes(e.k) && !mode) crash++;
          });
          if (![r.s, r.x, r.v, r.a].every(Number.isFinite) || Math.abs(r.x) > 14) bad++;
        }
        if (!r.fin) bad++;
        (mode ? lazy : times).push(r.fin);
        runs++;
      }
    }
    const m = a => a.sort((x, y) => x - y)[a.length >> 1].toFixed(1);
    t(
      K.LANDS[land].name + ' ' + ['short', 'medium', 'long'][len] + ' course',
      !bad && +m(lazy) > +m(times),
      `good rider ${m(times)} s (${times[0].toFixed(0)}-${times.at(-1).toFixed(0)}), never steering ${m(lazy)} s, crashes per run ${(crash / 24).toFixed(1)}, widest turn ${(turn * 57).toFixed(0)}°`,
    );
  }
{
  const A = K.course(5, 1),
    B = K.course(5, 1);
  t('same seed, same mountain', JSON.stringify(A.things) === JSON.stringify(B.things) && A.Y[400] === B.Y[400]);
  let air = 0;
  for (const q of A.things.filter(q => q.t === K.RAMP)) {
    const r = K.racer(0, 1);
    r.s = q.s - 1;
    r.x = q.x;
    r.v = 25;
    let T = 0,
      up = 0;
    for (; T < 5; T += 1 / 60) {
      K.ride(A, r, 1 / 60, T, () => 0);
      up = Math.max(up, r.a);
      if (r.ev.some(e => e.k === 'land')) break;
    }
    air = T;
  }
  t('ramps throw you', air > 0.8 && air < 3, air.toFixed(2) + ' s of air');
}

{
  const C = K.course(7, 1),
    go = r => {
      K.ride(C, r, 1 / 60, 1, () => 0);
      return r.ev.splice(0);
    };
  let r = K.racer(0, 1);
  r.s = 20;
  r.x = -6;
  r.v = 22;
  r.u = 1;
  let lv = 0,
    n = 0;
  for (; n < 120; n++) {
    if (r.x > 3) r.u = 0.35;
    for (const e of go(r)) if (e.k === 'spark') lv = e.i;
  }
  r.u = 0;
  const e = go(r);
  t('holding a turn builds sparks and letting go pushes', lv >= 1 && e.some(x => x.k === 'carved') && r.boost > 0.4, 'level ' + lv);
  const q = C.things.find(q => q.t === K.RAMP);
  r = K.racer(0, 1);
  r.s = q.s - 1;
  r.x = q.x;
  r.v = 25;
  let got = 0,
    done = null;
  for (let i = 0; i < 300 && !done; i++) {
    if (r.a > 0.3 && r.va > -7) K.trick(r);
    done = go(r).find(e => e.k === 'land');
  }
  t('tricks pay on landing', done.n >= 1 && r.boost > 0.5 && r.fish >= 1, done.n + ' tricks');
  r = K.racer(0, 1);
  r.fish = 8;
  K.hurt(r);
  t('a crash drops fish', r.fish === 3);
  r = K.racer(0, 1);
  r.item = K.TRIPLE;
  r.ammo = 3;
  t('three snowballs', [1, 2, 3].map(() => K.useItem(r)).join() === '1,1,1' && r.item === -1);
  const A = {},
    Z = {};
  for (let i = 0; i < 20000; i++) {
    const a = K.luck(0, 0),
      z = K.luck(1, 100);
    A[a] = 1;
    Z[z] = (Z[z] || 0) + 1;
  }
  t('leaders get no weapons, stragglers can get the snowmobile', !A[K.HAWK] && !A[K.SNOW] && !A[K.SLED] && Z[K.SLED] > 4000);
  r = K.racer(0, 1);
  r.s = 30;
  r.v = 20;
  r.sled = 4.6;
  let hit = 0;
  for (let i = 0; i < 270; i++) if (go(r).some(e => e.k === 'crash')) hit = 1;
  t('the snowmobile drives itself', !hit && r.s > 190, r.s.toFixed(0) + ' m');
}

// The camera never loses what matters: thousands of random slides on every floe, held upright and sideways. Everybody who goes
// over the edge is in the picture when they go and until they are under, your own are in it all along, and it moves smoothly.
//   node --experimental-default-type=module tools/tests/camera.mjs [slides per floe]
import * as F from '../../js/frame.js';
import { MAPS, RULES } from '../../js/config.js';
import { onIce } from '../../js/sim.js';
const N = +process.argv[2] || 60,
  ok = (what, yes, info = '') => {
    if (!yes) process.exitCode = 1;
    console.log(yes ? 'ok  ' : 'FAIL', what, info);
  };
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
function slide(map) {
  const n = 2 + ((rnd() * 5) | 0),
    R = RULES.radius[n] * (rnd() < 0.4 ? 0.6 + rnd() * 0.4 : 1),
    P = [],
    A = [];
  for (let o = 0; o < n; o++)
    for (let k = 0; k < RULES.penguins[n]; k++)
      for (let t = 0; t < 99; t++) {
        const a = rnd() * 6.283,
          d = Math.sqrt(rnd()) * R * 0.95,
          x = Math.cos(a) * d,
          z = Math.sin(a) * d;
        if (!onIce(MAPS[map], R * 0.95, x, z) || P.some(p => Math.hypot(p[1] - x, p[2] - z) < 1.1)) continue;
        P.push([o, x, z, 1]);
        break;
      }
  P.forEach((p, i) => {
    const foe = P.filter(q => q[0] !== p[0])[(rnd() * 99) % 3 | 0] || P[0],
      a = Math.atan2(foe[2] - p[2], foe[1] - p[1]) + (rnd() - 0.5) * 0.4,
      v = 4 + rnd() * 6;
    A[i] = rnd() < 0.9 ? [Math.cos(a) * v, Math.sin(a) * v] : null;
  });
  return { set: { map, slip: 50, bnc: 50 }, P, A, R, R0: R, next: rnd() < 0.4 ? R * 0.85 : R };
}
for (const [name, asp] of [
  ['upright', 390 / 844],
  ['upright, in a browser', 390 / 664],
  ['sideways', 844 / 390],
]) {
  let falls = 0,
    seen = 0,
    frames = 0,
    held = 0,
    mine = 0,
    kept = 0,
    jumps = 0,
    all = 0;
  const tall = [],
    speed = [];
  for (let m = 0; m < MAPS.length; m++)
    for (let n = 0; n < N; n++) {
      const g = slide(m),
        p = F.scout(g, 0, asp),
        az = rnd() * 6.283,
        end = p.tr.length / 120 + 1.3,
        hang = p.outs.map(() => (rnd() < 0.3 ? 0.55 : 0)),
        when = Object.fromEntries(p.outs.map((o, k) => [o.i, { ...o, h: hang[k], wet: o.t + hang[k] + 0.5 }])),
        here = (i, t) => {
          const o = when[i],
            f = Math.min(0.5, Math.max(0, t - o.t - o.h));
          return [o.x + o.vx * f, 1.3 * f - 5.2 * f * f, o.z + o.vz * f];
        };
      let c = null,
        was = null,
        v0 = null;
      for (let t = 1 / 60; t < end; t += 1 / 60) {
        c = F.shoot(
          c,
          F.cast(
            p,
            t,
            i => here(i, t),
            i => t > when[i].wet,
          ),
          az,
          asp,
          1 / 60,
        );
        const on = q => {
          const s = F.place(c, az, asp, [q[0], q[1] + 0.75, q[2]]);
          return s.ahead && s.x > 0 && s.x < 1 && s.y > 0.05 && s.y < 1;
        };
        for (const i in when) {
          const o = when[i];
          if (t >= o.t && t - 1 / 60 < o.t) falls++, (seen += on(here(i, t)));
          if (t >= o.t && t <= o.wet) frames++, (held += on(here(i, t)));
        }
        if (t < p.tr.length / 120)
          p.own.forEach(i => {
            const q = p.tr[Math.round(t * 120) - 1]?.[i];
            if (!q) return;
            mine++;
            kept += on([q[0], 0, q[1]]);
            tall.push(1.5 / (2 * Math.tan((F.lens(asp) * Math.PI) / 360) * F.place(c, az, asp, [q[0], 0.75, q[1]]).far));
          });
        if (was) {
          const v = c.p.map((x, i) => (x - was[i]) * 60);
          if (v0) {
            all++;
            speed.push(Math.hypot(...v));
            if (Math.hypot(...v.map((x, i) => x - v0[i])) > 9) jumps++; // in one sixtieth of a second: felt as a jolt
          }
          v0 = v;
        }
        was = c.p;
      }
    }
  const pc = (a, b) => ((100 * a) / b).toFixed(1) + '%',
    mid = (a, q) => a.sort((x, y) => x - y)[(a.length * q) | 0];
  ok(`${name}: knockouts in the picture as they happen`, seen / falls >= 0.99, `${seen} of ${falls}`);
  ok(`${name}: and followed down to the water`, held / frames >= 0.99, pc(held, frames) + ' of the way');
  ok(`${name}: the one of yours it follows stays in the picture`, kept / mine >= 0.99, pc(kept, mine));
  ok(`${name}: no jolts`, jumps / all < 0.002, `${jumps} in ${all} frames, fastest 1 in 100 ${mid(speed, 0.99).toFixed(1)} m/s`);
  ok(`${name}: close enough to enjoy`, mid(tall, 0.5) > (asp < 1 ? 0.07 : 0.1), `a penguin is ${(mid(tall, 0.5) * 100).toFixed(1)}% of the height, ${(mid(tall, 0.1) * 100).toFixed(1)} to ${(mid(tall, 0.9) * 100).toFixed(1)}`);
}
// Downhill Dash: at the most the camera lets your rider drift, half a metre of penguin on either side is still in the picture
let worst = 0;
for (const asp of [390 / 844, 390 / 664, 0.75, 844 / 390])
  for (let fov = 54; fov <= 84; fov += 5) for (let back = 3; back < 9; back += 0.5) worst = Math.max(worst, (F.slack(fov, asp, back) + 0.5) / (Math.tan((fov * Math.PI) / 360) * asp * back));
ok('Downhill Dash: your rider is never cut off at the side', worst <= 1, `at most ${(worst * 100).toFixed(0)}% of the way to the edge`);

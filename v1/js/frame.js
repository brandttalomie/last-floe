// The camera while penguins slide. The slide is run once in secret, as the replay does, so the camera knows who goes over the
// edge and when, and is already looking there. No page and no three.js in here: tools/tests/camera.mjs runs it thousands of times.
import { makeSim, onIce, step, DT } from './sim.js';
const SEE = 1.8, // how long before a knockout the camera starts to make room for it, in seconds
  MUST = 0.12, // and from when it has to be there
  CLOSE = 7.4, // nearer than this and one penguin fills a phone
  TALL = 1.5,
  WIDE = 0.55,
  clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function scout(g, me, asp) {
  const s = makeSim(g),
    tr = [],
    outs = [],
    last = {}; // who touched whom last
  for (let n = 0; !s.done && n < 4000; n++) {
    step(s);
    tr.push(s.B.map(b => (b.on && !b.ball ? [b.x, b.z, Math.hypot(b.vx, b.vz)] : null)));
    for (const e of s.events.splice(0)) {
      if (e.k === 'hit') {
        last[e.a] = e.b;
        last[e.b] = e.a;
      }
      if (e.k === 'fall' && !e.b.ball) outs.push({ t: s.t, i: e.b.i, x: e.b.x, z: e.b.z, vx: e.b.vx, vz: e.b.vz, foe: last[e.b.i] ?? -1 });
    }
  }
  // when the slide is over the edge may break away, and whoever stands on it goes too
  if (g.next && g.next < g.R)
    for (const b of s.B)
      if (b.on && !b.ball && !onIce(s.map, g.next, b.x, b.z)) outs.push({ t: s.t + 0.35, i: b.i, x: b.x, z: b.z, vx: 0, vz: 0, foe: -1, ice: true });
  // Your own stay in the picture all along. Where that would mean showing the whole floe, only the one with the most going on:
  // the first to go over, or else whoever slides furthest. The others come into it if they are about to go over
  let own = g.P.map((p, i) => i).filter(i => g.P[i][0] === me && g.P[i][3]);
  const far = own.map(() => 0);
  let apart = 0;
  for (const q of tr)
    own.forEach((i, n) => {
      if (!q[i]) return;
      far[n] += q[i][2];
      for (const j of own) if (q[j]) apart = Math.max(apart, Math.hypot(q[i][0] - q[j][0], q[i][1] - q[j][1]));
    });
  if (apart > (asp < 1 ? 5 : 9)) own = [outs.find(o => own.includes(o.i))?.i ?? own[far.indexOf(Math.max(...far))]];
  return { tr, outs, own, n: g.P.length, end: s.t };
}
const at = (p, i, t) => p.tr[clamp(Math.round(t / DT) - 1, 0, p.tr.length - 1)]?.[i];

// Who has to be in the picture at a moment of the slide: [x, y, z] of their feet. wet(i) says whether somebody who fell has gone
// under, and here(i) where they are by then. Your own are always in it, and so is everybody on their way over the edge.
// A fourth number of 1 means the picture may not lose them; the others are what it is making room for
export function cast(p, t, here, wet) {
  const L = [],
    put = (i, t, must = 0) => {
      const q = at(p, i, t);
      q && L.push([q[0], 0, q[1], must]);
    };
  for (const o of p.outs) {
    if (t < o.t - (o.ice ? 0.8 : SEE)) continue;
    if (t >= o.t) {
      if (wet(o.i)) continue;
      const q = here(o.i);
      L.push([...q, 1], [q[0] + o.vx * 0.22, 0, q[2] + o.vz * 0.22]);
    } else {
      put(o.i, t, t > o.t - MUST ? 1 : 0);
      L.push([o.x, 0, o.z], [o.x + o.vx * 0.3, 0, o.z + o.vz * 0.3]); // where they will go over, and a little way out
    }
    if (o.foe >= 0 && t < o.t + 0.2) put(o.foe, t);
  }
  for (const i of p.own) put(i, t, 1), put(i, t + 0.3), put(i, t + 0.6);
  for (const fast of [0.8, -1]) if (!L.length) for (let i = 0; i < p.n; i++) at(p, i, t)?.[2] > fast && put(i, t); // none of yours left: whoever is moving
  return L;
}

// Margins are parts of the picture: names and buttons at the top, your score at the bottom. The soft ones are aimed for, the hard ones always hold
const SOFT = asp => (asp < 1 ? { u: 0.17, d: 0.12, s: 0.07 } : { u: 0.2, d: 0.1, s: 0.1 }),
  HARD = asp => (asp < 1 ? { u: 0.09, d: 0.03, s: 0.02 } : { u: 0.12, d: 0.03, s: 0.03 });
const axes = (az, tip) => {
  const c = Math.cos(tip),
    s = Math.sin(tip),
    a = Math.cos(az),
    b = Math.sin(az);
  return { r: [b, 0, -a], u: [-a * s, c, -b * s], f: [-a * c, -s, -b * c] }; // right, up and forward of a camera that looks in from az
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const bounds = (L, A, asp, tan, m) => {
  // each penguin is a small box; every side of the picture then gives one line the camera must stay behind
  const tx = tan * asp * (1 - 2 * m.s),
    tu = tan * (1 - 2 * m.u),
    td = tan * (1 - 2 * m.d);
  let r = -1e9,
    l = -1e9,
    u = -1e9,
    d = -1e9,
    n = 1e9;
  for (const q of L)
    for (const y of [0, TALL]) {
      const p = [q[0], q[1] + y, q[2]],
        X = dot(p, A.r),
        Y = dot(p, A.u),
        Z = dot(p, A.f);
      r = Math.max(r, X + WIDE - tx * Z);
      l = Math.max(l, WIDE - X - tx * Z);
      u = Math.max(u, Y - tu * Z);
      d = Math.max(d, -Y - td * Z);
      n = Math.min(n, Z);
    }
  return { r, l, u, d, n, tx, tu, td };
};
export const lens = asp => (asp < 1 ? 52 : 40);
export function shoot(was, L, az, asp, dt) {
  const tan = Math.tan((lens(asp) * Math.PI) / 360),
    fit = tip => {
      const A = axes(az, tip),
        b = bounds(L, A, asp, tan, SOFT(asp)),
        z = Math.min(-(b.r + b.l) / (2 * b.tx), -(b.u + b.d) / (b.tu + b.td), b.n - CLOSE);
      return { A, z, x: (b.r - b.l) / 2, y: (b.u + b.tu * z - b.d - b.td * z) / 2, far: b.n - z };
    };
  // the wider the picture has to be, the more the camera looks down, or those in front would hide the rest
  const far = fit(was ? was.tip : 0.42).far,
    want = 0.36 + 0.3 * clamp((far - 9) / 14),
    tip = was ? was.tip + (want - was.tip) * (1 - Math.exp(-dt * 3)) : want,
    q = fit(tip),
    A = q.A;
  let x = q.x,
    y = q.y,
    z = q.z,
    v = [0, 0, 0];
  if (was) {
    // drawn along on soft springs, so it starts and stops gently: back quickly, in slowly
    const X = dot(was.p, A.r),
      Y = dot(was.p, A.u),
      Z = dot(was.p, A.f),
      go = (from, to, n, k) => {
        const e = Math.exp(-k * dt),
          d = from - to,
          m = (was.v[n] + k * d) * dt;
        v[n] = (was.v[n] - k * m) * e;
        return to + (d + m) * e;
      };
    x = go(X, x, 0, 6);
    y = go(Y, y, 1, 6);
    z = go(Z, z, 2, z < Z ? 4 : 3);
  }
  const h = bounds(
    L.filter(q => q[3]),
    A,
    asp,
    tan,
    HARD(asp),
  );
  if (h.n < 1e8) z = Math.min(z, (x - h.r) / h.tx, (-x - h.l) / h.tx, (y - h.u) / h.tu, (-y - h.d) / h.td); // and never at the cost of anybody in L
  const p = [0, 1, 2].map(i => A.r[i] * x + A.u[i] * y + A.f[i] * z);
  return { p, l: p.map((n, i) => n + A.f[i] * 10), tip, v };
}
// where a point lands in the picture, 0 to 1 from the top left, for the check
export function place(c, az, asp, q) {
  const A = axes(az, c.tip),
    tan = Math.tan((lens(asp) * Math.PI) / 360),
    d = q.map((v, i) => v - c.p[i]),
    Z = dot(d, A.f);
  return { x: 0.5 + dot(d, A.r) / (2 * tan * asp * Z), y: 0.5 - dot(d, A.u) / (2 * tan * Z), ahead: Z > 0.1, far: Z };
}
// Downhill Dash: how far to one side of the camera your own rider may get, in metres, so that all of it is in the picture, flippers too
export const slack = (fov, asp, back) => Math.min(1.6, Math.max(0.12, Math.tan((fov * Math.PI) / 360) * asp * back * 0.9 - 0.95));

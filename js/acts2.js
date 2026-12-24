// Ten short comedies. Each has a dirty version (ultra violence on) and a clean one with the same number plus 100, which is
// never sent to anybody: every phone picks its own. An act is:
//   n: seconds, pose(o, d): the moves, make(add): its props, tick(q, d, dt, u): moves the props,
//   mark: [seconds in, how long] and left(q, t, dt, u): what is still there afterwards.
// Props live in groups: S stays put on the ice, B is on the body, H on the head, L and R in the flippers, and MB, MH, MS are for
// what is left. u has out(x, y, z), a point on the stage in the world, and at(part, x, y, z), a point on a moving part.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { stand } from './batch.js';
import { puff } from './world.js';
import { COLORS } from './config.js';
import { foot, tailOf, front, girth, bellyAt, hatOf } from './penguin.js';
import { shoe } from './drip.js';
import { st, arc, pop, hold, mix, r2, paint, flat, ball, can, box, hoop, spike, cut, HEART, decal } from './craft.js';
const { sin, cos, PI, min, max, abs, hypot, random, floor } = Math,
  C = c => new T.Color(c),
  GREEN = C('#8fc24a'),
  LIME = C('#b9d85a'),
  FIRE = [C('#ffd23f'), C('#ff8a1f'), C('#ff4a1f')],
  SMOKE = C('#9aa3ab'),
  STEAM = C('#f4f8fb'),
  DROP = C('#8fd8ff'),
  PINKP = C('#ff9ac8'),
  DOWN = C('#eef2f5'),
  DARK = C('#3a4049'),
  GOLD = C('#ffe27a'),
  SNOW2 = C('#f3fbff');
export const TACO = 18,
  PLUNGE = 19,
  BEER = 20,
  TWERK = 21,
  EGG = 22,
  WAX = 23,
  GRILL = 24,
  TRAP = 25,
  PILL = 26,
  SHAME = 27,
  CLEAN = 100;
const mats = {};
const M = k =>
  (mats[k] ||= {
    soft: () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }),
    two: () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: T.DoubleSide }),
    shine: () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 }),
    lit: () => new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    ice: () =>
      new T.MeshStandardMaterial({
        color: '#a9e4ff',
        transparent: true,
        opacity: 0.5,
        roughness: 0.05,
        depthWrite: false,
        emissive: '#2f8fc4',
        emissiveIntensity: 0.25,
      }),
    gum: () => new T.MeshStandardMaterial({ color: '#ff7ab8', transparent: true, opacity: 0.72, roughness: 0.12, depthWrite: false }),
    bald: () => new T.MeshStandardMaterial({ color: '#f3b3a2', roughness: 0.75 }),
  }[k]());
const geo = {},
  G = (k, f) => (geo[k] ||= f()); // every shape is built once
const jet = (n, p, v, spread, size, life, col, g = 7) => {
  while (n-- > 0)
    puff(
      p[0],
      p[1],
      p[2],
      v[0] + r2() * spread,
      v[1] + r2() * spread,
      v[2] + r2() * spread,
      size * (0.6 + random() * 0.8),
      life * (0.7 + random() * 0.6),
      col.isColor ? col : col[floor(random() * col.length)],
      g,
    );
};
const often = (dt, n) => (random() < dt * n ? 1 : 0);

// ---- shapes used more than once ------------------------------------------------------------------------------
const tubG = () =>
  flat([
    paint(new T.CylinderGeometry(0.66, 0.58, 0.62, 40, 1, true), (c, x, y, z) => c.set(sin(Math.atan2(x, z) * 16) > -0.75 ? '#b9793f' : '#8a5529')),
    paint(new T.CylinderGeometry(0.6, 0.53, 0.62, 40, 1, true).scale(-1, 1, 1), '#7a4a26'),
    hoop('#c98f55', 0, 0.31, 0, 0.63, 0.035),
    hoop('#8d99a6', 0, 0.12, 0, 0.655, 0.022),
    hoop('#8d99a6', 0, -0.18, 0, 0.61, 0.022),
  ]).translate(0, 0.31, 0);
const waterG = () =>
  flat([
    paint(new T.CylinderGeometry(0.6, 0.6, 0.02, 36), '#6fcdf2'),
    ...[...Array(9)].map((_, i) =>
      box('#e8f9ff', cos(i * 2.4) * (0.5 + 0.04 * (i % 2)), 0.02, sin(i * 2.4) * (0.5 + 0.03 * (i % 3)), 0.11, 0.09, 0.11, 0.015, i, i * 0.7),
    ),
  ]);
const mini = (ci, h) => {
  // a chick that takes after somebody
  const c = COLORS[ci];
  return flat([
    ball((q, x, y, z) => q.set(z > 0.04 && hypot(x, (y - 0.13) * 0.8) < 0.1 ? '#f8fafc' : c), 0, 0.14, 0, 0.14, 0.15, 0.13),
    ball(c, 0, 0.35, 0, 0.115, 0.105, 0.11),
    ball('#f8fafc', -0.045, 0.355, 0.07, 0.045, 0.05, 0.045),
    ball('#f8fafc', 0.045, 0.355, 0.07, 0.045, 0.05, 0.045),
    ball('#101317', -0.045, 0.36, 0.108, 0.019, 0.021, 0.012),
    ball('#101317', 0.045, 0.36, 0.108, 0.019, 0.021, 0.012),
    spike('#f0932b', 0, 0.32, 0.135, 0.022, 0.06, PI / 2),
    ...[-1, 1].flatMap(s => [ball(c, s * 0.145, 0.16, 0.01, 0.024, 0.08, 0.05), ball('#f0932b', s * 0.06, 0.005, 0.07, 0.045, 0.016, 0.065)]),
  ]);
};
const eggG = () =>
  ball((c, x, y, z) => c.set(sin(x * 41 + 2) * sin(y * 37) * sin(z * 39) > 0.34 ? '#b7c9b0' : '#fbf6e9'), 0, 0.19, 0, 0.145, 0.19, 0.145, 30, 24);
const halfEgg = up => {
  const g = new T.SphereGeometry(1, 30, 12, 0, 2 * PI, up ? 0 : PI * 0.52, up ? PI * 0.52 : PI * 0.48)
      .scale(0.145, 0.19, 0.145)
      .translate(0, 0.19, 0),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (abs(p.getY(i) - 0.18) < 0.012) p.setY(i, 0.18 + 0.035 * sin(Math.atan2(p.getX(i), p.getZ(i)) * 9));
  g.computeVertexNormals();
  return paint(g, '#fbf6e9');
};
const snowmanG = headed =>
  flat(
    headed
      ? [
          ball('#f7fbff', 0, 0, 0, 0.17),
          ball('#14161a', -0.055, 0.045, 0.145, 0.02),
          ball('#14161a', 0.055, 0.045, 0.145, 0.02),
          spike('#ff8a2a', 0, 0, 0.23, 0.03, 0.17, PI / 2),
          ...[-2, -1, 0, 1, 2].map(i => ball('#14161a', i * 0.03, -0.055 - 0.012 * (2 - abs(i)), 0.153, 0.011)),
          can('#22262c', 0, 0.15, 0, 0.19, 0.19, 0.02),
          can('#22262c', 0, 0.24, 0, 0.12, 0.12, 0.18),
          can('#e2473f', 0, 0.18, 0, 0.123, 0.123, 0.035),
        ]
      : [
          ball('#f7fbff', 0, 0.24, 0, 0.29, 0.26, 0.29),
          ball('#f7fbff', 0, 0.6, 0, 0.215),
          hoop('#e2473f', 0, 0.77, 0, 0.15, 0.04),
          ball('#14161a', 0, 0.68, 0.2, 0.02),
          ball('#14161a', 0, 0.59, 0.212, 0.02),
          ...[-1, 1].map(s => can('#6b4327', s * 0.32, 0.68, 0, 0.014, 0.017, 0.34, 0, s * -1.05)),
        ],
  );
const kissG = () =>
  cut(
    '#e0142f',
    [
      [-1, 0.05],
      [-0.62, 0.42],
      [-0.28, 0.6],
      [0, 0.42],
      [0.28, 0.6],
      [0.62, 0.42],
      [1, 0.05],
      [0.55, 0.04],
      [0, 0.1],
      [-0.55, 0.04],
      [-1, 0.0],
      [-0.6, -0.42],
      [0, -0.62],
      [0.6, -0.42],
      [0.98, -0.02],
      [0.5, -0.07],
      [0, -0.04],
      [-0.5, -0.07],
    ],
    0.006,
    0.062,
  );
const heartsG = () => {
  const hearts = [];
  for (let n = 0; n < 11; n++) {
    const r = (n / 11) * 2 * PI,
      y = n % 2 ? 0.17 : 0.28,
      q = girth(y) + 0.03;
    hearts.push(
      cut('#ff4d6d', HEART, 0.004, 0.045)
        .rotateY(r)
        .translate(sin(r) * q, y, max(cos(r) * q + front(y) - girth(y), cos(r) > 0.1 ? bellyAt(sin(r) * q * 0.97, y) + 0.03 : -9)),
    );
  }
  return flat(hearts);
};
const heartIn = (x, y) => {
  x *= 1.25;
  y = y * 1.2 + 0.1;
  return (x * x + y * y - 1) ** 3 - x * x * y * y * y < 0;
};
const spin = (x, d, s) => x.rotation.set(d * s, d * s * 0.7, d * s * 1.3);
const put = (x, P) => x.position.set(P[0], P[1], P[2]);
const size = (x, k) => {
  x.visible = k > 0.01;
  x.scale.setScalar(max(0.01, k));
};

export const ACTS = {
  // ---- 18 a taco, and then the consequences ------------------------------------------------------------------
  [TACO]: {
    n: 6.9,
    pose(o, d) {
      const eat = hold(0.2, 1.5, d),
        rum = hold(1.75, 2.85, d, 0.15),
        turn = hold(2.75, 6.0, d, 0.25, 0.35),
        air = hold(3.1, 5.05, d, 0.35, 0.18),
        skid = hold(5.15, 5.85, d, 0.1);
      o.swing = -1.9 * eat;
      o.fr = 0.1 - 0.25 * eat + 0.2 * rum + 2 * air + 0.5 * air * sin(d * 30);
      o.fl = 0.1 + 0.2 * rum + 2 * air + 0.5 * air * sin(d * 30 + 1);
      o.swingL = -0.7 * rum;
      o.hx = 0.12 * eat * sin(d * 16) + 0.28 * rum - 0.35 * air;
      o.sq = 0.05 * eat * sin(d * 16) + rum * (0.1 * sin(d * 23) - 0.1) + 0.12 * air + 0.05 * air * sin(d * 47);
      o.x = 0.03 * rum * sin(d * 34) + 0.03 * air * sin(d * 51);
      o.yaw = 1.45 * turn;
      o.pitch = 0.62 * air - 0.42 * skid;
      o.y = 0.62 * air + 0.06 * sin(d * 6) * air + 0.05 * skid * abs(sin(d * 30));
      o.go = 0.62 * st(3.2, 5, d) - 0.62 * st(5.15, 5.95, d);
      o.hy = -0.75 * turn * (st(5.95, 6.1, d) + arc(3.6, 4.6, d));
      o.eye = rum || air ? 1.35 : 1;
      o.face = d > 1.6 && d < 3.15 ? 'shock' : air > 0.5 && d > 4 ? '' : d > 5.95 ? 'smug' : '';
      o.smile = (d > 0.25 && d < 1.5) || (d > 3.6 && d < 5.1);
      o.puff = eat * (0.5 + 0.5 * sin(d * 16)) + 0.8 * rum;
    },
    make: a => ({
      taco: a(
        'R',
        G('taco', () => {
          const s = new T.Shape();
          s.absarc(0, 0, 0.15, 0, PI);
          const half = z =>
            paint(
              new T.ExtrudeGeometry(s, { depth: 0.016, bevelEnabled: false, curveSegments: 20 }).rotateX(z * 0.28).translate(0, 0, z * 0.028),
              '#f3b84a',
            );
          return flat([
            half(1),
            half(-1),
            ...[...Array(9)].map((_, i) =>
              ball(['#5fbf3a', '#e2473f', '#ffe9a8'][i % 3], cos(0.25 + i * 0.33) * 0.13, sin(0.25 + i * 0.33) * 0.14, 0.01, 0.035, 0.026, 0.035),
            ),
          ]);
        }),
        'soft',
      ),
      mark: a(
        'S',
        G('skid', () =>
          cut(
            (c, x, y) => c.set(sin(x * 40 + y * 90) > 0.3 ? '#6b4522' : '#7f552b'),
            [...Array(26)].map((_, i) => (i < 13 ? [i / 12, 0.1 + 0.03 * sin(i * 2.3)] : [(25 - i) / 12, -0.1 + 0.03 * sin(i * 3.1)])),
            0.004,
          ).rotateX(-PI / 2),
        ),
        'soft',
        {},
      ),
    }),
    tick(q, d, dt, u) {
      const left = d < 0.7 ? 1 : d < 1.05 ? 0.78 : d < 1.4 ? 0.5 : 0;
      size(q.taco, left * min(1, pop(0.05, d)));
      q.taco.position.set(-0.08, -0.52, 0.08);
      q.taco.rotation.set(1.5, 0, 0.3);
      if (d > 0.6 && d < 1.45) jet(often(dt, 18), u.at(u.p.head, 0, 0.1, 0.3), [0, 0.6, 0.2], 1, 0.05, 0.5, [C('#f3b84a'), C('#5fbf3a')], 5);
      const air = d > 3.05 && d < 5.05;
      if (air) jet(often(dt, 110), u.at(u.p.torso, 0, 0.12, -0.38), [-u.fx * 2.4, -1 + r2(), -u.fz * 2.4], 1.1, 0.3, 0.8, [GREEN, LIME], -0.6);
      const w = 0.62 * st(5.15, 5.85, d);
      q.mark.visible = w > 0.03;
      q.mark.position.set(0.66, 0.008, 0.16);
      q.mark.rotation.y = PI;
      q.mark.scale.set(w * 1.5, 1, 1.7);
      if (d > 5.15 && d < 5.85) jet(often(dt, 30), u.out(0.62 - w, 0.1, 0), [0, 0.7, 0], 1, 0.16, 0.5, SNOW2, 4);
    },
    mark: [3.2, 20],
    left(q, t, dt, u) {
      if (t > 1.5) jet(often(dt, 5), u.at(u.p.torso, r2() * 0.7, 0.3 + random() * 0.8, -0.2), [0, 0.35, 0], 0.25, 0.17, 1.4, [GREEN, LIME], -0.35);
    },
  },
  [TACO + CLEAN]: {
    n: 6.9,
    pose(o, d) {
      const sip = hold(0.25, 1.35, d),
        hot = hold(1.65, 2.95, d, 0.3, 0.1),
        fire = hold(3, 5.1, d, 0.12, 0.2);
      o.swing = -2.15 * sip;
      o.fr = 0.1 - 0.2 * sip + 0.9 * hot + 1.9 * fire;
      o.fl = 0.1 + 0.9 * hot + 1.9 * fire;
      o.hx = -0.45 * sip - 0.3 * hot + 0.12 * fire;
      o.x = 0.045 * sin(d * 58) * hot + 0.02 * sin(d * 70) * fire;
      o.sq = 0.16 * hot * st(1.6, 2.9, d) - 0.16 * fire;
      o.blow = 0.22 * hot * st(1.8, 2.9, d);
      o.yaw = 0.85 * sin((d - 3) * 3) * fire;
      o.pitch = -0.12 * hot + 0.1 * fire;
      o.go = -0.5 * st(3, 4.9, d) + 0.5 * st(5.9, 6.6, d);
      o.eye = 1 + 0.5 * hot + 0.3 * fire;
      o.face = d > 1.6 && d < 5.2 ? 'shock' : '';
      o.puff = 0.6 * sip + hot;
      o.smile = (d > 0.3 && d < 1.35) || d > 5.9;
      o.roll = 0.1 * sin(d * 4) * st(5.2, 5.4, d) * (1 - st(5.9, 6.1, d));
    },
    make: a => ({
      jar: a(
        'R',
        G('sauce', () =>
          flat([
            can('#d8232a', 0, 0, 0, 0.055, 0.06, 0.2),
            can('#d8232a', 0, 0.13, 0, 0.022, 0.055, 0.07),
            can('#2f7d32', 0, 0.19, 0, 0.024, 0.024, 0.06),
            can('#fff4d6', 0, -0.005, 0, 0.0605, 0.0625, 0.1),
            ...[-1, 0, 1].map(i => spike('#ff8a1f', i * 0.022, -0.005 + 0.012 * (1 - abs(i)), 0.062, 0.012, 0.055)),
          ]),
        ),
        'shine',
      ),
    }),
    tick(q, d, dt, u) {
      size(q.jar, min(1, pop(0.05, d)) * (1 - st(1.5, 1.6, d)));
      q.jar.position.set(0, -0.5, 0.06);
      q.jar.rotation.set(-0.4, 0, 0);
      if (d > 1.8 && d < 3)
        for (const s of [-1, 1]) jet(often(dt, 45), u.at(u.p.head, s * 0.23, 0.22, 0), [s * u.fz * 2, 1, -s * u.fx * 2], 0.4, 0.13, 0.6, STEAM, -0.4);
      if (d > 3.02 && d < 5.1) {
        const b = u.at(u.p.head, 0, 0.14, 0.4);
        for (let i = 0; i < 3; i++) jet(often(dt, 60), b, [u.fx * (3 + i), 0.15, u.fz * (3 + i)], 0.8, 0.2 + i * 0.05, 0.42, FIRE[i], -1.5);
      }
    },
    mark: [5.1, 14],
    left(q, t, dt, u) {
      jet(often(dt, 9), u.at(u.p.head, 0, 0.16, 0.38), [u.fx * 0.15, 0.55, u.fz * 0.15], 0.15, 0.1, 1.2, SMOKE, -0.4);
    },
  },
  // ---- 19 a very cold bath -----------------------------------------------------------------------------------
  [PLUNGE]: {
    n: 7,
    pose(o, d) {
      const proud = hold(0.3, 1.3, d),
        inn = hold(1.75, 3.55, d, 0.1),
        up = arc(1.4, 1.85, d) + 1.35 * arc(3.55, 4.1, d),
        cold = hold(4.1, 6.6, d),
        look = hold(4.55, 5.5, d, 0.25),
        hide = hold(5.55, 6.7, d);
      o.go = -0.95 * (1 - st(1.4, 1.8, d)) * st(0, 0.25, d) + 0.95 * st(3.6, 4.05, d) - 0.95 * st(6.65, 6.95, d);
      o.y = 0.75 * up + 0.1 * inn;
      o.fl = 0.1 + 0.8 * proud + 2.4 * up + 0.6 * inn * abs(sin(d * 29)) - 0.12 * cold;
      o.fr = 0.1 + 0.8 * proud + 2.4 * up + 0.6 * inn * abs(cos(d * 29)) - 0.12 * cold;
      o.x = 0.03 * sin(d * 66) * (inn + 0.45 * cold);
      o.sq = 0.1 * inn * sin(d * 45) + 0.14 * proud - 0.1 * cold - 0.2 * arc(1.2, 1.45, d);
      o.hx = -0.2 * proud - 0.25 * inn + 0.62 * look;
      o.swing = -0.55 * hide;
      o.swingL = -0.55 * hide;
      if (hide > 0.3) o.fl = o.fr = -0.3 * hide;
      o.eye = inn || look ? 1.4 : 1;
      o.face = inn > 0.5 || (look > 0.5 && d > 5) ? 'shock' : hide > 0.5 ? 'sad' : proud > 0.5 ? 'smug' : '';
    },
    make: a => ({
      tub: a('S', G('tub', tubG), 'two'),
      water: a('S', G('water', waterG), 'shine', {}),
      towel: a(
        'B',
        G('towel', () =>
          flat([
            paint(new T.CylinderGeometry(0.42, 0.45, 0.34, 40, 1, true), (c, x, y) => c.set(abs(y + 0.1) < 0.025 ? '#4fb3d9' : '#fdfdfd')),
            hoop('#fdfdfd', 0, 0.17, 0, 0.42, 0.022),
          ]),
        ),
        'two',
      ),
      icicle: a(
        'S',
        G('tiny', () => spike('#8fd8ff', 0, 0, 0, 0.034, 0.15, PI)),
        'shine',
      ),
    }),
    tick(q, d, dt, u) {
      const s = min(1, pop(0.02, d)) * (1 - st(6.7, 6.95, d));
      size(q.tub, s);
      size(q.water, s);
      q.water.position.y = 0.5 + 0.02 * sin(d * 9);
      q.water.rotation.y = d * 0.4;
      const off = st(1.0, 1.35, d);
      size(q.towel, d < 1.75 ? min(1, pop(0.05, d)) : 0);
      q.towel.position.y = 0.42 - 0.36 * off;
      q.towel.scale.y = max(0.05, 1 - 0.75 * off);
      if (d > 1.75 && !u.a.did) {
        u.a.did = 1;
        for (let i = 0; i < 22; i++) jet(1, u.out(cos(i) * 0.4, 0.6, sin(i) * 0.4), [0, 3, 0], 2.6, 0.15, 0.7, DROP, 9);
      }
      if (d > 1.9 && d < 3.5) jet(often(dt, 26), u.out(r2(), 0.6, r2()), [0, 1.5, 0], 1.2, 0.09, 0.5, DROP, 8);
      if (d > 4.1 && d < 6.6) jet(often(dt, 8), u.at(u.p.head, 0, 0.14, 0.35), [u.fx * 0.5, 0.2, u.fz * 0.5], 0.2, 0.14, 0.7, STEAM, -0.2);
      // so small. So quick to go
      const t = d - 5.02;
      q.icicle.visible = d > 4.1 && d < 6.6;
      q.icicle.position.set(0, t < 0 ? 0.13 : max(0.05, 0.13 - 4 * t * t), 0.95 + 0.36 + 0.1 * st(0, 0.3, t));
      q.icicle.rotation.x = 1.4 * st(0.1, 0.25, t);
    },
    mark: [1.9, 18],
    left(q, t, dt, u) {
      if (t > 6) jet(often(dt, 4), u.at(u.p.head, 0, 0.14, 0.35), [u.fx * 0.4, 0.2, u.fz * 0.4], 0.2, 0.12, 0.8, STEAM, -0.2);
    },
  },
  [PLUNGE + CLEAN]: {
    n: 7,
    pose(o, d) {
      const toe = hold(0.8, 1.75, d, 0.35, 0.02),
        ice = d > 1.8 && d < 5 ? 1 : 0,
        free = hold(5, 6.4, d, 0.1);
      o.go = -0.95 * st(0, 0.3, d) + 0.95 * st(6.4, 6.85, d);
      o.fl = o.fr = 0.1 + 0.5 * hold(0.3, 1.75, d) * (1 - ice) + 2.3 * free * (1 - st(5.4, 5.7, d));
      o.pitch = -0.22 * toe;
      o.x = 0.05 * sin(d * 60) * free;
      if (ice) {
        o.fl = o.fr = 1.5;
        o.pitch = -0.22;
        o.hy = d > 2.4 ? 0.55 * sin((d - 2.4) * 2.6) : 0;
        o.x = 0.02 * sin(d * 40) * st(4.2, 4.9, d);
        o.face = 'shock';
        o.eye = 1.3;
      }
      o.y = 0.4 * arc(5, 5.45, d);
      o.feet = 0.7 * toe;
      o.sq = 0.1 * free * sin(d * 40);
      o.smile = d > 6.1 || (d > 0.2 && d < 1.2);
      if (free > 0.4 && d < 6) o.face = 'shock';
    },
    make: a => ({
      tub: a('S', G('tub', tubG), 'two'),
      water: a('S', G('water', waterG), 'shine', {}),
      block: a(
        'B',
        G('block', () => new RoundedBoxGeometry(1.35, 1.62, 1.05, 4, 0.09).translate(0, 0.72, 0.05)),
        'ice',
        { order: 5 },
      ),
    }),
    tick(q, d, dt, u) {
      const s = min(1, pop(0.02, d)) * (1 - st(6.3, 6.6, d));
      size(q.tub, s);
      size(q.water, s);
      q.water.position.y = 0.5;
      size(q.block, d > 1.8 && d < 5 ? 0.75 + 0.25 * min(1.15, pop(1.8, d)) : 0);
      if (d > 5 && u.a.did !== 2) {
        u.a.did = 2;
        for (let i = 0; i < 40; i++)
          jet(1, u.out(r2() * 1.2, 0.2 + random() * 1.3, -0.95 + r2()), [r2() * 5, 2.4, r2() * 5], 1, 0.2, 0.7, [DROP, STEAM], 9);
      }
    },
    mark: [5, 14],
    left(q, t, dt, u) {
      jet(often(dt, 4), u.at(u.p.head, 0, 0.14, 0.35), [u.fx * 0.4, 0.2, u.fz * 0.4], 0.2, 0.12, 0.8, STEAM, -0.2);
    },
  },
  // ---- 20 one too many ---------------------------------------------------------------------------------------
  [BEER]: {
    n: 7.4,
    pose(o, d) {
      const chug = hold(0.25, 1.75, d, 0.25),
        love = hold(2.35, 4, d, 0.3),
        ill = hold(4.05, 4.85, d, 0.2, 0.05),
        hurl = hold(4.85, 5.7, d, 0.08, 0.2),
        end = hold(6, 7.1, d);
      o.swing = -2.2 * chug - 2.2 * end;
      o.fr = 0.1 - 0.25 * chug + 0.3 * end;
      o.fl = 0.15 + 0.4 * love;
      o.hx = -0.55 * chug + 0.25 * hurl - 0.1 * ill;
      o.sq = 0.12 * st(0.4, 1.7, d) * (1 - st(5.6, 5.8, d)) + 0.05 * chug * sin(d * 20) - 0.2 * hurl + 0.12 * arc(1.95, 2.35, d);
      o.puff = 0.8 * chug + 1.7 * ill;
      o.yaw = 1.0 * love - 0.85 * hold(4.4, 5.8, d);
      o.roll = -0.24 * love + 0.1 * sin(d * 2.6) * st(1.8, 2.2, d) * (1 - love);
      o.x = 0.16 * love * cos(1) + 0.07 * sin(d * 2.6) * st(4.2, 4.4, d);
      if (love) o.fr = 0.3 + 1.1 * love;
      o.pitch = 0.5 * hurl;
      o.hz = 0.25 * love;
      o.eye = ill ? 1.4 : 0.55 + 0.45 * (1 - st(1.6, 2, d));
      o.smile = (d > 2.4 && d < 4) || d > 5.95;
      o.face = ill > 0.5 ? 'ko' : hurl > 0.5 ? 'shock' : '';
    },
    make: a => ({
      mug: a(
        'R',
        G('mug', () =>
          flat([
            can('#f2a51f', 0, 0, 0, 0.1, 0.1, 0.2),
            ...[...Array(8)].map((_, i) => can('#ffc95c', cos(i * 0.785) * 0.1, 0, sin(i * 0.785) * 0.1, 0.014, 0.014, 0.19)),
            ball('#fffdf5', 0, 0.11, 0, 0.115, 0.05, 0.115),
            ball('#fffdf5', 0.06, 0.13, 0.04, 0.05),
            ball('#fffdf5', -0.05, 0.135, -0.03, 0.055),
            hoop('#ffc95c', 0.13, 0, 0, 0.06, 0.017, 0),
          ]),
        ),
        'shine',
      ),
      man: a(
        'S',
        G('snow1', () => snowmanG(false)),
        'soft',
      ),
      face: a(
        'S',
        G('snow2', () => snowmanG(true)),
        'soft',
      ),
      fish: a(
        'S',
        G('fish9', () =>
          flat([
            ball('#7fb8d8', 0, 0, 0, 0.07, 0.085, 0.19),
            spike('#4f8fb8', 0, 0, -0.2, 0.085, 0.13, PI / 2),
            ball('#ffffff', 0.05, 0.03, 0.12, 0.026),
            ball('#ffffff', -0.05, 0.03, 0.12, 0.026),
            ball('#101317', 0.066, 0.03, 0.128, 0.012),
            ball('#101317', -0.066, 0.03, 0.128, 0.012),
          ]),
        ),
        'shine',
      ),
      heart: a(
        'S',
        G('heart2', () => cut('#ff4d6d', HEART, 0.035, 0.11)),
        'shine',
      ),
    }),
    tick(q, d, dt, u) {
      size(q.mug, min(1, pop(0.05, d)) * (1 - st(1.9, 2.05, d)));
      q.mug.position.set(-0.05, -0.52, 0.08);
      q.mug.rotation.set(1.9 - 0.4 * st(0.4, 1.7, d), 0, 0);
      if (d > 0.7 && d < 1.7) jet(often(dt, 14), u.at(u.p.head, 0, 0.08, 0.32), [0, 0.2, 0], 0.7, 0.07, 0.4, [FIRE[0], STEAM], 6);
      if (d > 2 && d < 2.3) jet(often(dt, 40), u.at(u.p.head, 0, 0.14, 0.35), [u.fx, 0.4, u.fz], 0.4, 0.15, 0.7, LIME, -0.3);
      const s = min(1.05, pop(2.2, d)) * (1 - st(6.7, 7, d));
      size(q.man, s);
      size(q.face, s);
      q.man.position.set(0.74, 0, 0.12);
      const sick = st(4.9, 5.1, d);
      q.face.position.set(0.74, 0.95 * s, 0.12);
      q.face.rotation.set(0, -0.55 + 1.5 * sick, 0.08 * sin(d * 3));
      const hu = (d - 2.75) / 1.25;
      q.heart.visible = hu > 0 && hu < 1;
      q.heart.position.set(0.4, 1.35 + 0.5 * hu, 0.2);
      q.heart.rotation.z = 0.25 * sin(d * 8);
      size(q.heart, q.heart.visible ? min(1, hu * 6) * min(1, (1 - hu) * 5) : 0);
      const v = d - 4.95;
      if (v > 0 && v < 0.75) jet(often(dt, 90), u.at(u.p.head, 0, 0.1, 0.36), [u.fx * 1.8, 0.4, u.fz * 1.8], 0.7, 0.13, 0.7, [GREEN, LIME], 8);
      q.fish.visible = v > 0.1 && d < 7.1;
      const w = min(0.55, v - 0.1);
      q.fish.position.set(-0.12 - w * 0.35, max(0.08, 1 + 1.2 * w - 5.4 * w * w), 0.45 + w * 1.15);
      q.fish.rotation.set(w * 5, 0.4, w < 0.55 ? w * 7 : 1.57 + 0.4 * sin(d * 26) * max(0, 1 - (v - 0.65) * 0.8));
    },
    mark: [1.9, 24],
    left(q, t, dt, u) {
      u.k.dizzy = max(u.k.dizzy, 0.12);
      if (random() < dt * 0.5) jet(3, u.at(u.p.head, 0, 0.14, 0.35), [u.fx * 0.7, 0.4, u.fz * 0.7], 0.3, 0.1, 0.7, LIME, -0.3);
    },
  },
  [BEER + CLEAN]: {
    n: 6.6,
    pose(o, d) {
      const turn = 6 * 2 * PI * st(0.2, 3, d),
        out = hold(0.2, 2.9, d),
        lost = hold(3, 4.4, d, 0.15),
        sal = hold(4.6, 6.2, d, 0.15);
      o.yaw = turn + PI * st(4.4, 4.6, d) + PI * st(5.75, 6.0, d);
      o.fl = 0.1 + 1.5 * out + 1.2 * lost * abs(sin(d * 5));
      o.fr = 0.1 + 1.5 * out + 1.2 * lost * abs(cos(d * 5)) + 2.45 * sal;
      o.x = 0.34 * sin((d - 3) * 4.2) * lost;
      o.roll = 0.32 * sin((d - 3) * 4.2 + 0.6) * lost;
      o.pitch = 0.16 * sin((d - 3) * 5.3) * lost;
      o.hx = -0.1 * sal;
      o.hz = 0.3 * sin(d * 6) * lost;
      o.feet = 0.8 * sin(d * 9) * lost;
      o.sq = 0.08 * sal;
      o.smile = d < 2.9 && d > 0.2;
      o.face = lost > 0.5 ? 'ko' : d > 5.95 && d < 6.4 ? 'shock' : '';
    },
    make: () => ({}),
    tick(q, d, dt, u) {
      if (d > 0.7 && d < 3) jet(often(dt, 40), u.out(r2() * 0.8, 0.05, r2() * 0.8), [r2() * 3, 0.6, r2() * 3], 0.5, 0.13, 0.5, STEAM, 3);
    },
    mark: [2.9, 12],
    left(q, t, dt, u) {
      u.k.dizzy = max(u.k.dizzy, 0.12);
    },
  },
  // ---- 21 dancing far too hard -------------------------------------------------------------------------------
  [TWERK]: {
    n: 7.2,
    pose(o, d) {
      const on = hold(0.2, 4, d, 0.35, 0.12),
        hard = st(0.8, 3.9, d),
        b = d * (13 + 9 * hard),
        look = hold(4.15, 5, d, 0.15),
        grab = hold(5.05, 5.55, d, 0.15),
        fix = hold(5.6, 6.35, d, 0.15);
      o.yaw = 2.55 * st(0.1, 0.45, d) * (1 - st(6.35, 6.65, d));
      o.pitch = 0.5 * on + 0.75 * grab;
      o.sq = on * (0.07 + 0.13 * hard) * sin(b) - 0.08 * on;
      o.roll = 0.13 * on * sin(b * 0.5) * (0.4 + 0.6 * hard);
      o.y = 0.05 * on * abs(sin(b * 0.5));
      o.swing = o.swingL = -0.7 * on - 1.1 * grab;
      o.fl = 0.35 * on + 0.1;
      o.fr = 0.35 * on + 0.1 + 0.2 * fix;
      if (fix) o.swing = 0.95 * fix;
      o.hy = -0.95 * on * (0.5 + 0.5 * sin(d * 2)) - 0.9 * look;
      o.hx = -0.35 * on + 0.3 * look;
      o.eye = look ? 1.4 : 1;
      o.wide = 0.3 * on;
      o.smile = (on > 0.5 && d < 4) || d > 6.45;
      o.face = d >= 4 && d < 5.1 ? 'shock' : on > 0.5 ? 'smug' : '';
    },
    make: (a, k) => ({
      feet: [-1, 1].map(s => a('B', foot(s), 'soft', {})),
      tail: a('S', tailOf().translate(0, -0.1, 0.37), 'soft'),
      stub: a('B', tailOf(), 'soft'),
    }),
    tick(q, d, dt, u) {
      const { p } = u;
      p.all[1].visible = false;
      q.feet.forEach((f, i) => {
        f.position.set((i ? 1 : -1) * 0.17, 0, 0.15);
        f.scale.set(1.12, 1.3, 1.12);
        f.visible = true;
      });
      const gone = d > 4 && d < 6;
      q.stub.visible = !gone;
      q.stub.rotation.set(d > 6 ? -0.5 : 0, d > 6 ? 0.45 : 0.25 * sin(d * (13 + 9 * st(0.8, 3.9, d)) * 0.5), 0);
      if (d > 6) q.stub.position.set(0.13, 0.1, 0);
      else q.stub.position.set(0, 0, 0);
      const v = min(0.85, d - 4);
      q.tail.visible = gone && d < 5.35;
      q.tail.position.set(-0.25 - v * 0.55, max(0.05, 0.25 + 4.2 * v - 5.2 * v * v), 0.35 + v * 0.35);
      q.tail.rotation.set(v < 0.85 ? v * 17 : 1.3, 0, v < 0.85 ? v * 9 : 0.3);
      if (d > 5.35 && d < 6) {
        q.tail.visible = true;
        put(q.tail, u.local(u.at(p.fl[1], 0, -0.52, 0)));
      }
      if (d > 4 && !u.a.did) {
        u.a.did = 1;
        jet(14, u.at(p.torso, 0, 0.15, -0.4), [0, 1.5, 0], 2.4, 0.16, 0.6, [DOWN, DARK], 5);
      }
      if (d > 2.4 && d < 4) jet(often(dt, 22), u.at(p.torso, r2() * 0.5, 0.2, -0.35), [0, 0.8, 0], 1.4, 0.12, 0.5, STEAM, 2);
    },
    done(q, u) {
      u.p.all[1].visible = !u.k.bones;
    },
  },
  [TWERK + CLEAN]: {
    n: 7,
    pose(o, d) {
      const on = hold(0.15, 2, d, 0.25, 0.04),
        s = sin(d * 11),
        out = hold(2.05, 3.2, d, 0.05),
        old = hold(3.25, 6.6, d, 0.25);
      o.x = 0.14 * s * on;
      o.roll = -0.22 * s * on - 0.4 * out * (1 - 0.4 * old) - 0.12 * old;
      o.yaw = 0.35 * s * on + 1.15 * old;
      o.fl = 0.3 + 1.6 * on * (0.5 + 0.5 * s);
      o.fr = 0.3 + 1.6 * on * (0.5 - 0.5 * s) + 0.35 * out;
      o.y = 0.08 * abs(s) * on;
      o.sq = -0.12 * out - 0.12 * old;
      o.pitch = 0.36 * old;
      o.hx = -0.25 * old + 0.03 * sin(d * 30) * old;
      const step = (d - 3.7) * 2.2,
        n = floor(max(0, step));
      o.go = old * min(0.62, 0.105 * (n + st(0.45, 0.85, step - n))) - 0.0;
      o.swing = o.swingL = -1.15 * old;
      if (old) o.fl = o.fr = 0.12;
      o.eye = out ? 1.45 : old ? 0.6 : 1;
      o.smile = on > 0.5;
      o.face = out > 0.5 && !old ? 'shock' : old > 0.5 ? 'sad' : '';
      if (d > 6.6) o.go *= 1 - st(6.6, 6.9, d);
    },
    make: a => ({
      walker: a(
        'S',
        G('walker', () =>
          flat([
            ...[-1, 1].flatMap(s => [
              can('#c4ccd4', s * 0.26, 0.33, 0.13, 0.017, 0.017, 0.68, -0.12),
              can('#c4ccd4', s * 0.26, 0.33, -0.13, 0.017, 0.017, 0.68, 0.12),
              can('#3a4049', s * 0.26, 0.67, 0, 0.026, 0.026, 0.3, PI / 2),
              ball('#d7f05a', s * 0.26, 0.03, 0.17, 0.045),
              ball('#d7f05a', s * 0.26, 0.03, -0.17, 0.045),
            ]),
            can('#c4ccd4', 0, 0.45, 0.1, 0.015, 0.015, 0.52, 0, PI / 2),
            can('#c4ccd4', 0, 0.25, 0.14, 0.015, 0.015, 0.52, 0, PI / 2),
          ]),
        ),
        'shine',
      ),
      specs: a(
        'H',
        G('specs', () =>
          flat(
            [-1, 1].map(s =>
              hoop('#ffd76a', 0, 0, 0, 0.06, 0.009, 0)
                .rotateY(s * 0.6)
                .translate(s * 0.1, 0.13, 0.235),
            ),
          ),
        ),
        'shine',
      ),
    }),
    tick(q, d, dt, u) {
      const step = (d - 3.7) * 2.2,
        n = floor(max(0, step)),
        on = min(1.05, pop(3.1, d)) * (1 - st(6.65, 6.9, d));
      size(q.walker, on);
      const go = min(0.62, 0.105 * (n + st(0, 0.3, step - n))) + 0.55;
      q.walker.position.set(sin(1.15) * go, 0.07 * arc(0, 0.32, step - n), cos(1.15) * go);
      q.walker.rotation.y = 1.15;
      size(q.specs, min(1, pop(3.25, d)) * (1 - st(6.7, 6.9, d)));
      if (d > 2.03 && !u.a.did) {
        u.a.did = 1;
        jet(10, u.at(u.p.torso, 0.35, 0.25, 0), [0, 1, 0], 2.6, 0.13, 0.4, GOLD, 0);
      }
    },
  },
  // ---- 22 a surprise -------------------------------------------------------------------------------------------
  [EGG]: {
    n: 7.4,
    pose(o, d) {
      const lab = hold(0.2, 3, d, 0.3, 0.06),
        push = [0.6, 1.35, 2.1].reduce((s, t) => s + arc(t, t + 0.6, d), 0) + arc(2.7, 3.02, d),
        see = hold(3.3, 6.9, d, 0.35);
      o.yaw = 1.5 * hold(0.05, 3.15, d, 0.3, 0.35) - 0.95 * see;
      o.sq = -0.2 * lab - 0.13 * push + 0.2 * arc(3, 3.4, d) + 0.03 * sin(d * 60) * push;
      o.x = 0.02 * sin(d * 70) * push;
      o.pitch = 0.16 * lab;
      o.fl = 0.5 * lab + 1.1 * push + 2 * arc(3, 3.6, d) + 0.1;
      o.fr = 0.5 * lab + 1.1 * push + 2 * arc(3, 3.6, d) + 0.1;
      o.y = 0.65 * arc(3, 3.4, d) + 0.1 * arc(5.05, 5.3, d);
      o.hx = -0.45 * push + 0.42 * see;
      o.hy = 0.55 * lab * (1 - push) * sin(d * 1.5);
      o.wide = 0.4 * lab;
      o.eye = push > 0.3 ? 1.4 : d > 5.05 && d < 6 ? 1.45 : 1;
      o.puff = 1.1 * push;
      o.face = push > 0.25 ? 'shock' : lab > 0.5 ? 'sad' : d > 5.05 && d < 6.1 ? 'shock' : '';
      o.smile = d > 6.15 || (d > 3.6 && d < 4.9);
    },
    make: (a, k) => {
      const kid = k.kid || { ci: ((k.wear.ci || 0) + 5) % 6, h: 'beanie' },
        hg = hatOf(kid.h, kid.ci);
      return {
        egg: a('S', G('egg', eggG), 'soft'),
        top: a(
          'S',
          G('egg1', () => halfEgg(true)),
          'two',
        ),
        low: a(
          'S',
          G('egg2', () => halfEgg(false)),
          'two',
        ),
        kid: a(
          'MS',
          G('kid' + kid.ci, () => mini(kid.ci)),
          'soft',
        ),
        cap: hg && a('MS', hg, 'soft'),
      };
    },
    tick(q, d, dt, u) {
      const X = -0.62,
        Z = 0.28,
        f = d - 3;
      q.egg.visible = f > 0 && d < 5;
      const y = f < 0.2 ? 0.18 * (1 - f / 0.2) : 0.12 * max(0, sin((f - 0.2) * 14)) * max(0, 1 - (f - 0.2) * 2.4);
      q.egg.position.set(X + 0.24 * max(0, 1 - f * 3), y, Z);
      q.egg.rotation.set(0, 0.3, (0.12 * sin(d * 7) + 0.2 * sin(d * 34) * st(4, 4.9, d)) * st(3.5, 3.8, d));
      const o = d - 5;
      q.top.visible = o > 0 && o < 0.9;
      q.top.position.set(X - o * 0.9, 2.2 * o - 3.4 * o * o + 0.02, Z + o * 0.5);
      q.top.rotation.set(o * 6, 0, o * 9);
      q.low.visible = o > 0 && d < 7;
      q.low.position.set(X, 0, Z);
      if (o > 0 && !u.a.did) {
        u.a.did = 1;
        jet(16, u.out(X, 0.25, Z), [0, 1.8, 0], 2.4, 0.09, 0.6, [DOWN, GOLD], 6);
      }
      if (d > 0.7 && d < 3) jet(often(dt, 11), u.at(u.p.head, r2() * 0.4, 0.4, 0), [r2() * 1.5, 1.3, r2() * 1.5], 0.4, 0.06, 0.5, DROP, 6);
    },
    mark: [5, 22],
    left(q, t, dt, u) {
      // and it stays for a while
      const s = min(1.05, pop(0, t)) * min(1, u.left * 3) * 1.12,
        hop = abs(sin(t * 5)) * 0.06 * (t % 5 < 2.2 ? 1 : 0);
      for (const x of [q.kid, q.cap]) if (x) x.visible = true;
      q.kid.position.set(-0.62, hop + 0.02, 0.28);
      q.kid.rotation.y = 0.5 * sin(t * 1.3) + 0.35;
      q.kid.scale.setScalar(max(0.01, s));
      if (q.cap) {
        q.cap.scale.setScalar(max(0.01, 0.52 * s));
        q.cap.position.set(-0.62, hop + 0.02 + 0.245 * s, 0.28);
        q.cap.rotation.y = q.kid.rotation.y;
      }
    },
  },
  // ---- 23 hair removal -----------------------------------------------------------------------------------------
  [WAX]: {
    n: 6.6,
    pose(o, d) {
      const pat = hold(0.45, 1.35, d),
        brace = hold(1.4, 2.5, d, 0.25, 0.03),
        rip = hold(2.52, 3, d, 0.05, 0.2),
        ow = hold(2.55, 4.8, d, 0.05),
        look = hold(4.9, 6.2, d, 0.25);
      o.swing = -0.95 * pat - 0.12 * pat * sin(d * 22) - 1.0 * brace - 2.2 * rip;
      o.fr = 0.1 - 0.45 * pat - 0.4 * brace + 0.6 * rip + 1.6 * ow * abs(sin(d * 12)) * (1 - rip);
      o.fl = 0.1 + 0.8 * brace + 1.8 * ow * abs(cos(d * 12));
      o.hx = 0.42 * pat - 0.35 * brace - 0.4 * ow * (1 - st(4, 4.6, d)) + 0.6 * look;
      o.hy = -0.5 * brace;
      o.y = 0.95 * arc(2.55, 3.05, d) + 0.3 * abs(sin(d * 8.5)) * hold(3.1, 4.6, d);
      o.yaw = 6.28318 * st(3.1, 4.6, d);
      o.x = 0.03 * sin(d * 60) * ow + 0.012 * sin(d * 50) * brace;
      o.sq = 0.1 * brace + 0.2 * arc(2.52, 2.9, d) - 0.1 * look;
      o.eye = ow ? 1.5 : 1;
      o.puff = brace;
      o.face = ow > 0.5 ? 'shock' : look > 0.5 ? 'sad' : brace > 0.5 ? 'angry' : '';
      o.smile = pat > 0.5;
      if (look) o.swingL = o.swing = -0.5 * look;
    },
    make: a => ({
      strip: a(
        'B',
        G('strip', () =>
          decal(
            (c, x, y) => c.set(abs(y) > 0.86 ? '#ffe9a8' : '#fff6d8'),
            (x, y) => abs(x) < 0.98 && abs(y) < 0.98,
            0.5,
            0.17,
            0.19,
            bellyAt,
            0.016,
          ),
        ),
        'two',
      ),
      flag: a(
        'R',
        G('flag', () =>
          flat([
            box('#fff6d8', 0, -0.17, 0, 0.3, 0.36, 0.014, 0.005),
            ...[...Array(24)].map((_, i) => spike('#dfe5ea', r2() * 0.24, -0.17 + r2() * 0.3, 0.02, 0.012, 0.06, 0.9)),
          ]),
        ),
        'soft',
      ),
      bald: a(
        'MB',
        G('bald', () =>
          decal(
            (c, x, y) => c.set(hypot(((((x * 9) % 1) + 1) % 1) - 0.5, ((((y * 9) % 1) + 1) % 1) - 0.5) < 0.13 ? '#e08a7c' : '#f7b8a8'),
            heartIn,
            0.5,
            0.19,
            0.19,
            bellyAt,
            0.012,
          ),
        ),
        'two',
        {},
      ),
    }),
    tick(q, d, dt, u) {
      size(q.strip, d > 0.3 && d < 2.53 ? 1 : 0);
      q.flag.visible = d > 2.53 && d < 4.2;
      q.flag.position.set(0, -0.5, 0.03);
      q.flag.rotation.x = 1.4 + 0.3 * sin(d * 20);
      if (d > 2.53 && !u.a.did) {
        u.a.did = 1;
        jet(26, u.at(u.p.torso, 0, 0.5, 0.45), [u.fx * 1.4, 1.2, u.fz * 1.4], 2.6, 0.11, 1, [DOWN, STEAM], 2);
      }
    },
    mark: [2.53, 24],
    left(q) {
      q.bald.visible = true;
    },
  },
  [WAX + CLEAN]: {
    n: 7,
    pose(o, d) {
      const ah = [0, 0.75, 1.5].reduce((s, t, i) => s + (0.45 + 0.3 * i) * arc(0.35 + t, 1.0 + t, d), 0) + 1.15 * hold(2.35, 2.85, d, 0.35, 0.03),
        choo = hold(2.9, 3.35, d, 0.03, 0.25),
        bare = hold(3.5, 6.7, d, 0.3);
      o.hx = -0.5 * ah + 0.75 * choo;
      o.pitch = -0.16 * ah + 0.5 * choo;
      o.sq = 0.17 * ah - 0.3 * choo;
      o.y = 0.35 * arc(2.9, 3.25, d);
      o.go = -0.35 * st(2.9, 3.2, d) + 0.35 * st(6.5, 6.9, d);
      o.fl = 0.2 + 0.7 * ah + 0.4 * choo;
      o.fr = 0.2 + 0.7 * ah + 0.4 * choo;
      if (bare) {
        o.fl = o.fr = mix(o.fl, -0.32, bare);
        o.swing = o.swingL = -0.62 * bare;
        o.x = 0.022 * sin(d * 48) * bare;
        o.hx += 0.4 * arc(3.6, 4.6, d);
        o.hy = 0.75 * sin((d - 4.6) * 3) * hold(4.6, 6.5, d);
      }
      o.puff = ah;
      o.eye = bare ? 1.35 : 1 - 0.5 * ah;
      o.face = d > 3.4 && d < 4.8 ? 'shock' : d > 4.8 ? 'sad' : '';
    },
    make: () => ({}),
    tick(q, d, dt, u) {
      if (d > 2.92 && !u.a.did) {
        u.a.did = 1;
        jet(90, u.at(u.p.torso, 0, 0.7, 0.1), [0, 1.6, 0], 5, 0.13, 1.6, [DOWN, DARK, STEAM], 1.2);
        jet(16, u.at(u.p.head, 0, 0.14, 0.4), [u.fx * 4, 0.3, u.fz * 4], 1, 0.09, 0.5, DROP, 4);
      }
    },
    mark: [2.93, 9],
    left(q, t, dt, u) {
      // plucked. It grows back with a pop
      for (const i of [0, 3, 7, 8]) u.p.all[i].mat = u.left > 0.15 ? M('bald') : u.p.all[i].base;
      if (u.left < 0.17 && !u.a.fluff) {
        u.a.fluff = 1;
        jet(24, u.at(u.p.torso, 0, 0.6, 0), [0, 0.6, 0], 2.6, 0.2, 0.5, [DOWN, DARK], 1);
      }
      if (u.left > 1) u.a.fluff = 0;
    },
    clear(q, u) {
      for (const i of [0, 3, 7, 8]) if (u.p.all[i].mat === mats.bald) u.p.all[i].mat = u.p.all[i].base;
    },
  },
  // ---- 24 dads ---------------------------------------------------------------------------------------------------
  [GRILL]: {
    n: 7.4,
    pose(o, d) {
      const cook = hold(0.3, 3.1, d),
        flip = arc(1, 1.4, d) + arc(2, 2.4, d),
        run = hold(3.5, 5.15, d, 0.15),
        flop = hold(5.2, 6.05, d, 0.15),
        ok = hold(6.25, 7.1, d);
      o.yaw = 0.8 * cook * (1 - run) + run * (2 * 2 * PI * st(3.5, 5.15, d));
      o.swing = -1.15 * cook * (1 - run) - 0.75 * flip - 2.2 * ok;
      o.fr = 0.15 + 2.1 * run + 0.4 * run * sin(d * 32) + 0.3 * ok;
      o.fl = 0.45 * cook + 2.1 * run + 0.4 * run * cos(d * 32) + 0.1;
      o.hx = 0.2 * cook - 0.5 * flip - 0.2 * run;
      o.sq = -0.1 * cook + 0.08 * sin(d * 30) * run;
      o.y = 0.16 * abs(sin(d * 16)) * run + 0.4 * arc(5.1, 5.4, d) + 0.06 * flip;
      o.roll = 0.16 * sin(d * 16) * run + 0.04 * sin(d * 3) * cook;
      o.go = 0.45 * run;
      o.lie = flop;
      o.eye = run ? 1.45 : 1;
      o.face = run > 0.5 || (d > 3.2 && d < 3.6) ? 'shock' : cook > 0.5 ? 'smug' : '';
      o.smile = d > 6.2 || flip > 0.2;
      o.feet = 0.7 * sin(d * 32) * run;
    },
    make: a => ({
      grill: a(
        'S',
        G('bbq', () =>
          flat([
            paint(new T.SphereGeometry(0.3, 30, 14, 0, 2 * PI, PI / 2, PI / 2).translate(0, 0.62, 0), '#30353d'),
            hoop('#8d99a6', 0, 0.62, 0, 0.3, 0.018),
            can('#1c1f24', 0, 0.605, 0, 0.29, 0.29, 0.02),
            ...[-3, -2, -1, 0, 1, 2, 3].map(i => can('#aab5c0', i * 0.075, 0.625, 0, 0.007, 0.007, 2 * Math.sqrt(0.083 - (i * 0.075) ** 2), PI / 2)),
            ...[0, 2.1, 4.2].map(r => can('#8d99a6', cos(r) * 0.2, 0.2, sin(r) * 0.2, 0.014, 0.014, 0.44, sin(r) * -0.25, cos(r) * 0.25)),
            ball('#ff7a2a', 0.08, 0.6, 0.05, 0.05, 0.012),
            ball('#ff7a2a', -0.1, 0.6, -0.06, 0.05, 0.012),
          ]),
        ),
        'shine',
      ),
      meat: [0, 1].map(() =>
        a(
          'S',
          G('patty', () => flat([can('#6b3a1e', 0, 0, 0, 0.085, 0.085, 0.035), can('#ffc93f', 0, 0.02, 0, 0.09, 0.09, 0.01, 0, 0, 4)])),
          'soft',
        ),
      ),
      tool: a(
        'R',
        G('spatula', () =>
          flat([
            can('#8a5a34', 0, 0.02, 0, 0.018, 0.018, 0.2),
            can('#aab5c0', 0, -0.13, 0, 0.009, 0.009, 0.14),
            box('#aab5c0', 0, -0.26, 0, 0.13, 0.15, 0.012, 0.004),
          ]),
        ),
        'shine',
      ),
      apron: a(
        'B',
        G('apron', () =>
          flat([
            decal(
              (c, x, y) => c.set(abs(x) > 0.9 || y < -0.92 ? '#ffffff' : '#d8323a'),
              (x, y) => abs(x) < 1 && y > -0.98 && (y < 0.35 || abs(x) < 0.62),
              0.47,
              0.34,
              0.33,
              bellyAt,
              0.02,
            ),
            decal('#ffffff', (x, y) => heartIn(x, y), 0.46, 0.11, 0.1, bellyAt, 0.032),
          ]),
        ),
        'two',
      ),
    }),
    tick(q, d, dt, u) {
      const s = min(1.05, pop(0.02, d)) * (1 - st(6.9, 7.2, d)),
        X = 0.72,
        Z = 0.45;
      size(q.grill, s);
      q.grill.position.set(X, 0, Z);
      q.meat.forEach((m, i) => {
        const f = i ? (d - 2.05) / 0.75 : (d - 1.05) / 0.75,
          v = f > 0 && f < 1 ? f : 0;
        size(m, s);
        m.position.set(X + (i ? 0.09 : -0.09), 0.66 + 3.4 * v * (1 - v), Z + (i ? -0.05 : 0.06));
        m.rotation.x = v * 3 * PI;
        if (d > 3.1) m.visible = false;
      });
      q.tool.visible = d > 0.15 && d < 3.5;
      q.tool.position.set(0, -0.56, 0.02);
      size(q.apron, d > 0.1 && d < 5.6 ? 1 : 0);
      if (d > 0.4 && d < 6.8)
        jet(
          often(dt, d > 3 && d < 4.2 ? 80 : 9),
          u.out(X + r2() * 0.3, 0.7, Z + r2() * 0.3),
          [0, d > 3 && d < 4.2 ? 2.4 : 0.6, 0],
          0.4,
          d > 3 && d < 4.2 ? 0.26 : 0.14,
          0.7,
          d > 3 && d < 4.2 ? FIRE : SMOKE,
          -0.6,
        );
      if (d > 3.3 && d < 5.3) jet(often(dt, 90), u.at(u.p.torso, r2() * 0.5, 0.3 + random() * 0.3, 0.4), [0, 1.7, 0], 0.7, 0.2, 0.45, FIRE, -1);
      if (d > 5.35 && d < 6.2) jet(often(dt, 60), u.out(r2(), 0.1, r2()), [0, 1.2, 0], 0.7, 0.25, 0.8, [STEAM, SMOKE], -0.5);
    },
    mark: [5.4, 16],
    left(q, t, dt, u) {
      jet(often(dt, 7), u.at(u.p.torso, r2() * 0.5, 0.5 + random() * 0.4, 0.3), [0, 0.5, 0], 0.2, 0.12, 1.1, SMOKE, -0.4);
    },
  },
  [GRILL + CLEAN]: {
    n: 7,
    pose(o, d) {
      const hips = hold(0.2, 1.3, d) + hold(3.15, 4.9, d),
        bend = hold(1.4, 2.9, d, 0.25),
        slap = arc(1.85, 2.05, d) + arc(2.3, 2.5, d),
        nod = hold(3.2, 4.6, d),
        welp = hold(5, 6.5, d);
      o.fl = 0.1 + 0.62 * hips;
      o.fr = 0.1 + 0.62 * hips;
      o.swing = 0.3 * hips - 1.5 * bend + 0.9 * slap - 0.55 * welp * (0.5 + 0.5 * abs(sin(d * 7)));
      o.swingL = 0.3 * hips - 0.55 * welp * (0.5 + 0.5 * abs(sin(d * 7)));
      o.pitch = 0.85 * bend - 0.1 * hips;
      o.sq = -0.12 * bend - 0.06 * hips + 0.1 * arc(6.0, 6.4, d);
      o.hx = -0.3 * bend + 0.17 * nod * sin(d * 7);
      o.hy = 0.3 * sin(d * 1.6) * hold(0.2, 1.4, d);
      o.roll = 0.06 * sin(d * 5) * hips;
      o.yaw = 0.5 * bend;
      o.eye = 0.8;
      o.face = nod > 0.5 || hips > 0.5 ? 'smug' : '';
      o.smile = d > 5.1;
    },
    make: (a, k) => ({
      feet: [-1, 1].map(s => a('B', shoe('sandals', k.wear.ci, s).scale(1.2, 1.2, 1.2), 'soft')),
      tail: a('B', tailOf(), 'soft'),
      cap: a(
        'H',
        G('dadcap', () =>
          flat([
            paint(new T.SphereGeometry(0.212, 30, 14, 0, 2 * PI, 0, PI / 2).scale(1, 0.82, 1).translate(0, 0.27, 0.03), '#f4f1ea'),
            ball('#2f6db5', 0, 0.285, 0.24, 0.17, 0.016, 0.15),
            ball('#2f6db5', 0, 0.45, 0.03, 0.022),
            cut('#2f6db5', HEART, 0.012, 0.045).translate(0, 0.36, 0.215),
          ]),
        ),
        'soft',
      ),
      belt: a(
        'B',
        G('belt', () =>
          flat([
            hoop('#5a3a22', 0, 0.36, 0.035, 0.415, 0.026).scale(1, 1, 1.02),
            box('#ffd76a', 0, 0.36, 0.47, 0.12, 0.09, 0.03, 0.01),
            box('#22262c', 0.33, 0.36, 0.32, 0.1, 0.12, 0.06, 0.012),
          ]),
        ),
        'soft',
      ),
      ice: a(
        'S',
        G('cracks', () =>
          flat([0, 1.2, 2.3, 3.6, 4.9].map(r => box('#eafaff', cos(r) * 0.11, 0, sin(r) * 0.11, 0.2, 0.008, 0.014, 0.003).rotateY(-r * 0.12))),
        ),
        'soft',
        {},
      ),
    }),
    tick(q, d, dt, u) {
      const s = min(1, pop(0.05, d)) * (1 - st(6.6, 6.85, d));
      u.p.all[1].visible = s < 0.3;
      if (u.p.hat) u.p.hat.visible = s < 0.3;
      q.feet.forEach((f, i) => {
        f.position.set((i ? 1 : -1) * 0.17, 0, 0.1);
        f.visible = s >= 0.3;
      });
      q.tail.visible = s >= 0.3;
      size(q.cap, s >= 0.3 ? s : 0);
      size(q.belt, s >= 0.3 ? 1 : 0);
      q.ice.position.set(0.5, 0.012, 0.6);
      size(q.ice, d > 2 && d < 6.6 ? 1 + 0.4 * st(2.35, 2.45, d) : 0);
      for (const [t, n] of [
        [2, 1],
        [2.45, 2],
      ])
        if (d > t && (u.a.did || 0) < n) {
          u.a.did = n;
          jet(8, u.out(0.5, 0.06, 0.6), [0, 0.9, 0], 1.6, 0.12, 0.45, STEAM, 3);
        }
    },
    done(q, u) {
      u.p.all[1].visible = !u.k.bones;
      if (u.p.hat) u.p.hat.visible = true;
    },
  },
  // ---- 25 looking good ---------------------------------------------------------------------------------------------
  [TRAP]: {
    n: 7,
    pose(o, d) {
      const oil = hold(0.2, 1.15, d),
        a = hold(1.3, 2.2, d, 0.15),
        b = hold(2.3, 3.2, d, 0.15),
        c = hold(3.3, 4.1, d, 0.15),
        see = hold(4.75, 5.6, d, 0.2),
        sag = hold(5.65, 6.7, d, 0.15);
      o.swing = -2.4 * oil - 1.0 * b;
      o.fr = 0.1 + 0.3 * oil + 2.35 * a + 0.5 * b + 1.55 * c;
      o.fl = 0.1 + 2.35 * a + 1.75 * b + 1.55 * c;
      o.swingL = -0.3 * c;
      if (c) o.swing = -0.3 * c;
      o.sq = 0.12 * (a + b + c) + 0.03 * sin(d * 24) * (a + b + c) - 0.22 * sag;
      o.yaw = -0.6 * b + 0.45 * c;
      o.hy = 0.75 * a - 0.3 * b + 0.2 * c;
      o.hx = -0.2 * (a + b + c) - 0.3 * oil + 0.65 * see + 0.2 * sag;
      o.roll = 0.1 * a - 0.12 * b;
      o.wide = 0.35 * (a + b + c);
      o.eye = see ? 1.45 : 1;
      o.face = see > 0.5 ? 'shock' : sag > 0.5 ? 'sad' : a || b || c ? 'smug' : '';
    },
    make: a => ({
      oil: a(
        'R',
        G('oil', () =>
          flat([
            can('#ffb21f', 0, 0, 0, 0.055, 0.06, 0.19),
            can('#8a5a34', 0, 0.12, 0, 0.026, 0.026, 0.05),
            box('#fff6d8', 0, 0, 0.056, 0.07, 0.08, 0.012, 0.003),
          ]),
        ),
        'shine',
      ),
      abs: a(
        'B',
        G('abs', () => {
          const cell = (x, y) => {
            const row = floor((y + 1) * 1.5),
              v = ((y + 1) * 1.5) % 1;
            return hypot((abs(x) - 0.42) / 0.4, (v - 0.5) / 0.44) < 1 && row < 3;
          };
          return decal(
            (c, x, y) => c.set('#c98a5a').lerp(C('#8f5a34'), min(1, max(0, 1.6 * (0.55 - (((y + 1) * 1.5) % 1))))),
            (x, y) => cell(x, y) || (y > 0.99 && abs(x) < 0),
            0.45,
            0.21,
            0.25,
            bellyAt,
            0.012,
            56,
          );
        }),
        'two',
        {},
      ),
      pool: a(
        'S',
        G('pool', () =>
          flat([
            ball('#c98a5a', 0, 0.008, 0, 0.3, 0.012, 0.17, 26, 8),
            ball('#8f5a34', 0.1, 0.012, 0.03, 0.12, 0.011, 0.08),
            ball('#c98a5a', -0.3, 0.008, 0.1, 0.07, 0.012, 0.05),
          ]),
        ),
        'shine',
        {},
      ),
    }),
    tick(q, d, dt, u) {
      size(q.oil, min(1, pop(0.05, d)) * (1 - st(1.2, 1.3, d)));
      q.oil.position.set(0, -0.52, 0.04);
      q.oil.rotation.x = 0.4;
      if (d > 0.4 && d < 1.2) jet(often(dt, 40), u.at(u.p.torso, r2() * 0.3, 0.85, 0.35), [u.fx * 0.3, -0.4, u.fz * 0.3], 0.3, 0.07, 0.6, FIRE[0], 6);
      const slide = st(4, 4.7, d);
      q.abs.visible = d > 1.15 && d < 4.8;
      q.abs.position.set(0, -0.36 * slide * slide, 0.05 * slide);
      q.abs.scale.set(1 + 0.1 * slide, 1 + 0.35 * slide, 1);
      size(q.pool, st(4.45, 4.85, d) * (1 - st(6.7, 6.95, d)));
      q.pool.position.set(0, 0, 0.62);
      if (d > 1.3 && d < 4) jet(often(dt, 9), u.at(u.p.torso, r2() * 0.8, 0.3 + random() * 0.8, 0.4), [0, 0.1, 0], 0.2, 0.1, 0.3, GOLD, 0);
    },
  },
  [TRAP + CLEAN]: {
    n: 7,
    pose(o, d) {
      const up = hold(0.2, 3.5, d, 0.3, 0.05),
        n = d < 1.25 ? 0 : d < 2.05 ? 1 : 2,
        chase = hold(3.6, 5.4, d, 0.15),
        mad = hold(5.5, 6.7, d);
      o.fr = 0.1 + 0.55 * up + 2.4 * chase;
      o.swing = -1.75 * up;
      o.fl = 0.1 + [0.9, 2.5, 0.4][n] * up + 2.4 * chase * abs(sin(d * 13)) + 0.6 * mad;
      if (mad) o.fr = 0.1 + 0.6 * mad;
      o.hz = [0.3, -0.3, 0][n] * up;
      o.hy = 0.5 * up;
      o.hx = -0.12 * up - 0.65 * chase + 0.1 * mad;
      o.roll = [-0.12, 0.14, 0][n] * up;
      o.yaw = -0.35 * up + 0.9 * chase * st(4, 4.6, d);
      o.y = 0.55 * abs(sin(d * 7)) * chase;
      o.go = 0.35 * chase;
      o.sq = 0.06 * sin(d * 30) * mad;
      o.puff = n === 2 ? 0.9 * up : 0;
      o.smile = up > 0.5 && n < 2;
      o.face = chase > 0.5 ? 'shock' : mad > 0.5 ? 'angry' : '';
      o.eye = chase ? 1.4 : 1;
    },
    make: a => ({
      phone: a(
        'S',
        G('phone', () =>
          flat([
            box('#22262c', 0, 0, 0, 0.15, 0.27, 0.022, 0.012),
            box('#8fd8ff', 0, 0, -0.012, 0.13, 0.235, 0.006, 0.002),
            can('#4a515b', 0.04, 0.095, 0.014, 0.02, 0.02, 0.01, PI / 2),
          ]),
        ),
        'shine',
      ),
      flash: a(
        'S',
        G('flash', () => ball('#ffffff', 0, 0, 0, 0.09)),
        'lit',
        {},
      ),
      gull: a(
        'S',
        G('gull', () =>
          flat([
            ball('#ffffff', 0, 0, 0, 0.1, 0.09, 0.2),
            ball('#ffffff', 0, 0.07, 0.2, 0.075),
            spike('#ffb21f', 0, 0.055, 0.31, 0.024, 0.11, PI / 2),
            ball('#101317', 0.05, 0.09, 0.25, 0.014),
            ball('#101317', -0.05, 0.09, 0.25, 0.014),
            spike('#d5dce2', 0, 0.01, -0.24, 0.07, 0.14, -PI / 2),
            ...[-1, 1].map(s => can('#ffb21f', s * 0.035, -0.12, 0, 0.009, 0.009, 0.12)),
          ]),
        ),
        'soft',
      ),
      wings: [-1, 1].map(s =>
        a(
          'S',
          G('wing' + s, () => flat([ball('#c4ccd4', s * 0.2, 0, 0, 0.22, 0.016, 0.085), ball('#3a4049', s * 0.4, 0, -0.01, 0.07, 0.014, 0.05)])),
          'soft',
        ),
      ),
    }),
    tick(q, d, dt, u) {
      const s = min(1, pop(0.1, d)),
        held = d < 3.5,
        g = d - 3.5;
      const H = u.local(u.at(u.p.fl[1], 0, -0.56, 0.03)),
        fly = [0.55 + 1.5 * max(0, g) + (g < 0 ? 0 : 0), 1.15 + (g < 0 ? -g * 1.1 : g * 1.05), 0.55 + (g < 0 ? g * 0.9 : -g * 0.5)];
      if (g < 0) fly[0] = 0.5 - g * 2.1;
      size(q.phone, s * (1 - st(5.2, 5.4, d)));
      if (held) {
        put(q.phone, H);
        q.phone.rotation.set(0.2, PI + 0.3, 0);
      } else {
        q.phone.position.set(fly[0], fly[1] - 0.24, fly[2]);
        q.phone.rotation.set(0.4 * sin(d * 9), 0, 0.5 * sin(d * 7));
      }
      const f = arc(1.05, 1.2, d) + arc(1.85, 2.0, d) + arc(2.75, 2.9, d);
      size(q.flash, f * 1.4);
      put(q.flash, H);
      const on = d > 2.5 && d < 5.35;
      const dir = g < 0 ? -2.0 : 1.9;
      q.gull.visible = on;
      q.gull.position.set(fly[0], fly[1], fly[2]);
      q.gull.rotation.set(g < 0 ? 0.3 : -0.25, dir, 0);
      const flap = 0.75 * sin(d * 19);
      q.wings.forEach((w, i) => {
        w.visible = on;
        w.position.set(fly[0], fly[1] + 0.04, fly[2]);
        w.rotation.set(0, dir, (i ? 1 : -1) * flap, 'YXZ');
      });
    },
  },
  // ---- 26 something from the counter ------------------------------------------------------------------------------
  [PILL]: {
    n: 7.4,
    pose(o, d) {
      const toss = hold(0.2, 0.75, d, 0.15),
        gulp = arc(0.95, 1.35, d),
        shrug = hold(1.4, 1.85, d, 0.12),
        grow = d > 1.95,
        sweep = hold(3.25, 5.3, d, 0.2),
        heavy = hold(5.4, 6.8, d, 0.3);
      o.swing = -1.3 * toss - 0.8 * arc(0.5, 0.7, d);
      o.fr = 0.1 + 0.6 * shrug + (grow ? 0.9 * (1 - heavy) : 0) + 0.7 * sweep;
      o.fl = 0.1 + 0.6 * shrug + (grow ? 0.9 * (1 - heavy) : 0) + 0.7 * sweep;
      o.hx = -0.55 * hold(0.65, 1, d, 0.12) + 0.3 * gulp - 0.12 * sweep + 0.42 * heavy + 0.03 * sin(d * 8) * heavy;
      o.beak = 1 + 1.6 * min(1.2, pop(1.95, d)) + 1.8 * min(1.2, pop(2.4, d)) + 2.4 * min(1.2, pop(2.85, d));
      const j = arc(1.95, 2.15, d) + arc(2.4, 2.6, d) + arc(2.85, 3.05, d);
      o.sq = -0.14 * gulp + 0.16 * j;
      o.go = -0.12 * st(1.95, 2.9, d) + 0.12 * st(6.8, 7.2, d);
      o.yaw = 0.95 * sin((d - 3.25) * 3.1) * sweep;
      o.roll = -0.14 * sin((d - 3.25) * 3.1 + 0.6) * sweep;
      o.pitch = 0.3 * heavy;
      o.swingL = -0.6 * heavy;
      if (heavy) o.swing = -0.6 * heavy;
      o.eye = grow && d < 5.4 ? 1.45 : 1;
      o.face = grow && d < 3.9 ? 'shock' : heavy > 0.5 ? 'smug' : '';
      o.smile = d > 3.9 && d < 5.3;
    },
    make: a => ({
      pill: a(
        'S',
        G('pill', () => ball((c, x) => c.set('#2f8fff'), 0, 0, 0, 0.055, 0.032, 0.04)),
        'shine',
      ),
      man: a(
        'S',
        G('snow1', () => snowmanG(false)),
        'soft',
      ),
      head: a(
        'S',
        G('snow2', () => snowmanG(true)),
        'soft',
      ),
    }),
    tick(q, d, dt, u) {
      const f = (d - 0.55) / 0.5;
      q.pill.visible = d > 0.12 && f < 1;
      const H = u.local(u.at(u.p.fl[1], 0, -0.55, 0.05));
      if (f < 0) put(q.pill, H);
      else q.pill.position.set(mix(H[0], 0, f), mix(H[1], 1.08, f) + 2.6 * f * (1 - f), mix(H[2], 0.34, f));
      q.pill.rotation.z = d * 12;
      const s = min(1.05, pop(2.9, d)) * (1 - st(6.8, 7.1, d)),
        X = 1.02,
        Z = 0.62,
        w = d - 3.62;
      size(q.man, s);
      size(q.head, s);
      q.man.position.set(X, 0, Z);
      if (w < 0) {
        q.head.position.set(X, 0.95 * s, Z);
        q.head.rotation.set(0, -0.9, 0);
      } else {
        const v = min(0.8, w);
        q.head.position.set(X + v * 1.1, max(0.16, 0.95 + 1.9 * v - 3.7 * v * v), Z - v * 0.4);
        q.head.rotation.set(v * 4, -0.9, -v * 8);
        if (!u.a.did) {
          u.a.did = 1;
          jet(16, u.out(X, 0.95, Z), [1.5, 1, 0], 2.4, 0.16, 0.6, STEAM, 5);
        }
      }
      for (const t of [1.95, 2.4, 2.85]) if (d > t && d < t + 0.06) jet(3, u.at(u.p.head, 0, 0.14, 0.4), [u.fx, 0.4, u.fz], 1.6, 0.12, 0.35, GOLD, 0);
    },
    mark: [6.6, 22],
    left(q, t, dt, u) {
      u.k.long = u.left < 1 ? 1 + 2.4 * max(0, u.left) : 3.4;
    },
    clear(q, u) {
      u.k.long = 0;
    },
  },
  [PILL + CLEAN]: {
    n: 7.4,
    pose(o, d) {
      const chew = hold(0.15, 1.3, d),
        blow = st(1.4, 3.1, d) * (1 - st(4.3, 4.34, d)),
        up = hold(2.3, 4.32, d, 1, 0.02),
        zip = hold(4.34, 5.5, d, 0.05, 0.15),
        end = hold(5.7, 7, d);
      o.puff = 0.5 * chew * abs(sin(d * 14)) + 0.8 * blow;
      o.blow = 0.7 * blow;
      o.y = 1.05 * up * (1 + 0.06 * sin(d * 5)) + zip * (0.95 - 0.55 * st(4.4, 5.5, d) + 0.3 * sin(d * 15));
      o.x = 0.75 * sin((d - 4.34) * 11) * zip;
      o.go = 0.35 * sin((d - 4.34) * 8) * zip;
      o.yaw = 3 * 2 * PI * st(4.34, 5.6, d);
      o.roll = 0.12 * sin(d * 3) * up + 1.1 * sin((d - 4.34) * 9) * zip;
      o.pitch = 0.5 * zip;
      o.fl = 0.15 + 1.2 * up + 0.7 * up * sin(d * 18) + 1.7 * zip;
      o.fr = 0.15 + 1.2 * up + 0.7 * up * cos(d * 18) + 1.7 * zip;
      o.feet = 0.7 * sin(d * 14) * up;
      o.sq = 0.03 * chew * sin(d * 14) - 0.34 * arc(5.6, 5.95, d);
      o.hx = -0.2 * blow + 0.25 * end;
      o.eye = 1 + 0.5 * up;
      o.face = up > 0.4 || zip > 0.5 ? 'shock' : end > 0.5 ? 'sad' : '';
      o.smile = chew > 0.5;
    },
    make: a => ({
      bub: a(
        'H',
        G('bub', () => new T.SphereGeometry(1, 32, 24)),
        'gum',
        { order: 5 },
      ),
      goo: a(
        'MH',
        G('goo', () =>
          flat([
            ball('#ff7ab8', 0, 0.13, 0.17, 0.16, 0.11, 0.09),
            ball('#ff7ab8', -0.13, 0.2, 0.15, 0.09, 0.075, 0.07),
            ball('#ff7ab8', 0.13, 0.25, 0.13, 0.075, 0.1, 0.07),
            ball('#ff7ab8', 0.02, 0.0, 0.21, 0.035, 0.1, 0.035),
            ball('#ff9ac8', -0.05, 0.16, 0.25, 0.04, 0.03, 0.02),
            ball('#ff7ab8', -0.1, 0.03, 0.19, 0.022, 0.075, 0.022),
          ]),
        ),
        'shine',
      ),
    }),
    tick(q, d, dt, u) {
      const s = 0.05 + 0.44 * st(1.4, 3.2, d) + 0.015 * sin(d * 14) + 0.05 * st(3.9, 4.3, d);
      size(q.bub, d > 1.4 && d < 4.32 ? s : 0);
      q.bub.position.set(0, 0.14, 0.33 + s * 0.92);
      if (d > 4.32 && !u.a.did) {
        u.a.did = 1;
        jet(34, u.at(u.p.head, 0, 0.14, 0.6), [0, 0.4, 0], 4, 0.14, 0.7, PINKP, 5);
      }
      if (d > 4.34 && d < 5.5) jet(often(dt, 70), u.at(u.p.head, 0, 0.14, 0.3), [u.fx * 2, 0, u.fz * 2], 0.7, 0.13, 0.4, STEAM, 0);
    },
    mark: [4.33, 20],
    left(q) {
      q.goo.visible = true;
    },
  },
  // ---- 27 going home ------------------------------------------------------------------------------------------------
  [SHAME]: {
    n: 7.6,
    pose(o, d) {
      const w1 = hold(0.35, 2.7, d, 0.2, 0.05),
        froze = hold(2.75, 4.2, d, 0.06, 0.2),
        w2 = hold(4.3, 6.6, d, 0.15),
        on = hold(0.05, 6.7, d, 0.25, 0.3),
        s = sin(d * 8),
        t = sin(d * 17);
      o.yaw = 1.45 * on * (1 - 0.0 * froze);
      o.go = -0.75 * st(0, 0.3, d) + 0.75 * st(0.35, 2.7, d) + 0.75 * st(4.3, 6.4, d) - 0.75 * st(6.7, 7.2, d);
      o.roll = 0.1 * s * w1 + 0.05 * t * w2;
      o.y = 0.03 * abs(s) * w1 + 0.05 * abs(t) * w2;
      o.feet = 0.45 * s * w1 + 0.6 * t * w2;
      o.pitch = 0.1 * w1 - 0.06 * froze + 0.14 * w2;
      o.sq = -0.08 * w1 - 0.14 * w2 + 0.08 * arc(2.75, 3, d);
      o.hx = 0.26 * w1 + 0.1 * w2;
      o.hy = -0.85 * hold(1.2, 1.7, d, 0.1) - 1.05 * froze * st(3, 3.15, d) - 0.2 * w2;
      o.swing = o.swingL = -0.6 * froze - 0.95 * w2;
      o.fl = 0.15 - 0.35 * froze + 0.1 * w2;
      o.fr = 0.15 - 0.35 * froze + 0.1 * w2;
      o.eye = froze ? 1.5 : 0.7;
      o.face = froze > 0.5 ? 'shock' : w1 > 0.5 || w2 > 0.5 ? 'sad' : '';
      o.smile = d > 6.8;
    },
    make: (a, k) => ({
      boxers: a(
        'B',
        G('boxers', () => {
          const g = new T.CylinderGeometry(1, 1, 1, 60, 14, true),
            p = g.attributes.position;
          const uv = [];
          for (let i = 0; i < p.count; i++) {
            const r = Math.atan2(p.getX(i), p.getZ(i)),
              y = 0.24 + p.getY(i) * 0.32,
              q = girth(y) + 0.022,
              mid = front(y) - girth(y);
            uv.push([r, y]);
            const z = cos(r) * q + mid;
            p.setXYZ(i, sin(r) * q, y, cos(r) > 0.1 ? max(z, bellyAt(sin(r) * q * 0.97, y) + 0.024) : z);
          }
          g.computeVertexNormals();
          let i = 0;
          const pale = paint(g, c => {
            const [, y] = uv[i++];
            c.set(y > 0.365 ? '#e2473f' : '#fff4f6');
          });
          return pale;
        }),
        'two',
      ),
      love: a('B', G('boxhearts', heartsG), 'soft', {}),
      shoe: a('B', shoe('heels', k.wear.ci, 1).scale(1.2, 1.2, 1.2), 'soft'),
      bare: a('B', foot(-1), 'soft', {}),
      tail: a('B', tailOf(), 'soft'),
      hair: a(
        'H',
        G('bedhead', () =>
          flat(
            [...Array(13)].map((_, i) =>
              spike('#23272e', cos(i * 2.4) * 0.1, 0.35 + 0.02 * (i % 3), sin(i * 2.4) * 0.1, 0.035, 0.16, sin(i * 2.4) * 0.8, -cos(i * 2.4) * 0.8),
            ),
          ),
        ),
        'soft',
      ),
      kiss: [
        [-0.19, 0.11, 0.13, -0.95, 0.3],
        [0.2, 0.2, 0.1, 1.1, -0.4],
        [0.05, 0.33, 0.185, 0.2, 0.25],
      ].map(([x, y, z, ry, rz]) => {
        const g = a('MH', G('kiss', kissG), 'lit', {});
        g.position.set(x * 1.02, y, z * 1.03 + 0.008);
        g.rotation.set(0, ry, rz);
        return g;
      }),
      chest: a('MB', G('kiss', kissG), 'lit', {}),
    }),
    tick(q, d, dt, u) {
      const on = d > 0.1 && d < 7;
      u.p.all[1].visible = !on;
      if (u.p.hat) u.p.hat.visible = !on;
      for (const x of [q.boxers, q.love, q.shoe, q.bare, q.tail, q.hair]) x.visible = on;
      const s = u.D.feet || 0;
      q.shoe.position.set(0.18, 0.04 * max(0, s), 0.1 + 0.12 * s);
      q.bare.position.set(-0.17, 0.04 * max(0, -s), 0.15 - 0.12 * s);
      q.bare.scale.set(1.12, 1.3, 1.12);
      if (d > 4.3 && d < 6.5) jet(often(dt, 14), u.at(u.p.head, r2() * 0.4, 0.35, 0), [r2(), 1, r2()], 0.4, 0.06, 0.5, DROP, 6);
    },
    mark: [0.1, 28],
    left(q) {
      q.kiss.forEach(x => (x.visible = true));
      q.chest.visible = true;
      q.chest.position.set(0.14, 0.62, bellyAt(0.14, 0.62) + 0.03);
      q.chest.rotation.set(-0.42, 0.42, -0.3);
    },
    done(q, u) {
      u.p.all[1].visible = !u.k.bones;
      if (u.p.hat) u.p.hat.visible = true;
    },
  },
  [SHAME + CLEAN]: {
    n: 7.4,
    pose(o, d) {
      const w = hold(0.35, 3.6, d, 0.2),
        pose = hold(3.7, 4.9, d),
        oh = hold(5, 5.7, d, 0.1),
        kick = hold(5.75, 6.7, d, 0.12),
        on = hold(0.05, 3.6, d, 0.25, 0.3),
        s = sin(d * 6.4);
      o.yaw = 1.35 * on + 1.35 * oh + 0.8 * kick;
      o.go = -0.75 * st(0, 0.3, d) + 1.2 * st(0.35, 3.6, d) - 0.45 * st(6.7, 7.1, d);
      o.roll = 0.17 * s * w;
      o.y = 0.06 * abs(s) * w + 0.1 * abs(sin(d * 15)) * kick;
      o.feet = 0.55 * s * w + 0.9 * sin(d * 30) * kick;
      o.sq = 0.1 * (w + pose);
      o.hx = -0.28 * (w + pose) + 0.55 * oh + 0.35 * kick;
      o.hy = -0.8 * w * (0.5 + 0.5 * sin(d * 1.9)) - 0.8 * oh;
      o.fl = 0.3 + 2.0 * w + 0.5 * w * sin(d * 13) + 0.6 * pose + 1.3 * kick;
      o.fr = 0.3 + 0.6 * pose + 0.35 * w * -s + 1.3 * kick;
      o.x = 0.03 * sin(d * 30) * kick;
      o.eye = oh ? 1.5 : 1;
      o.face = oh > 0.5 ? 'shock' : kick > 0.5 ? 'angry' : pose > 0.5 ? 'smug' : '';
      o.smile = w > 0.4;
    },
    make: a => ({
      paper: a(
        'S',
        G('stuck', () => {
          const g = new T.PlaneGeometry(1, 1, 5, 40),
            p = g.attributes.position;
          for (let i = 0; i < p.count; i++) {
            const u = 0.5 - p.getY(i);
            p.setXYZ(i, p.getX(i) * 0.15 + 0.05 * sin(u * 11), 0.014 + 0.028 * abs(sin(u * 13)) * u, -u);
          }
          g.computeVertexNormals();
          return paint(g, (c, x, y, z) => c.set(abs(((((z * 7) % 1) + 1) % 1) - 0.5) < 0.07 ? '#c3d0db' : '#ffffff'));
        }),
        'two',
        {},
      ),
    }),
    tick(q, d, dt, u) {
      // stuck to one foot, all the way along
      const F = u.local(u.at(u.p.torso, 0.16, 0.0, 0.05)),
        off = max(0, d - 6.35);
      q.paper.visible = d > 0.1 && d < 7.2;
      q.paper.position.set(F[0] - off * 0.6, off ? 0.7 * arc(0, 0.6, off) : 0.01, F[2]);
      q.paper.rotation.set(0, d < 5.05 ? 1.35 : 1.35 + 0.7 * sin(d * 30) * hold(5.75, 6.35, d), off * 2);
      q.paper.scale.set(1, 1 + 0.9 * hold(5.75, 6.35, d) * abs(sin(d * 30)), 0.35 + 1.0 * st(0.3, 2.6, d));
    },
  },
};
ACTS[EGG + CLEAN] = ACTS[EGG]; // nothing dirty about a new arrival
export const LEN2 = Object.fromEntries(Object.entries(ACTS).map(([k, a]) => [k, a.n]));
export const pose2 = (m, o, d) => (ACTS[m].pose(o, d), o);

const GROUPS = ['S', 'B', 'H', 'L', 'R', 'MB', 'MH', 'MS'],
  tmp = new T.Vector3();
function build(k, m) {
  const p = k.p,
    q = { g: {} },
    home = { S: p.g, MS: p.g, B: p.torso, MB: p.torso, H: p.head, MH: p.head, L: p.fl[0], R: p.fl[1] };
  const add = (w, geom, mat, o = { cast: true }) => {
    if (!q.g[w]) {
      q.g[w] = new T.Group();
      home[w].add(q.g[w]);
    }
    const x = stand(geom, M(mat), o);
    x.visible = false;
    q.g[w].add(x);
    return x;
  };
  q.parts = ACTS[m].make(add, k);
  return q;
}
// dt is the time since the last frame, d the seconds into the act or -1 when there is none. Called every frame while there is
// anything to look after.
export function tick2(k, m, d, dt, D) {
  const p = k.p,
    s = (k.acts2 ||= { q: {}, on: 0, mark: 0 }),
    yaw = p.g.rotation.y,
    sc = p.g.scale.x,
    act = d >= 0 && ACTS[m] ? m : 0;
  // where the stage is, seen from the penguin
  const dx = k.x - p.g.position.x,
    dz = k.z - p.g.position.z,
    f = k.face || 0,
    stage = g => {
      g.position.set((cos(yaw) * dx - sin(yaw) * dz) / sc, (k.y - p.g.position.y) / sc, (sin(yaw) * dx + cos(yaw) * dz) / sc);
      g.rotation.y = f - yaw;
    };
  const u = {
    k,
    p,
    D,
    a: s,
    fx: sin(yaw),
    fz: cos(yaw),
    left: 0,
    out: (x, y, z) => [k.x + (cos(f) * x + sin(f) * z) * sc, k.y + y * sc, k.z + (cos(f) * z - sin(f) * x) * sc],
    at: (part, x, y, z) => {
      part.updateWorldMatrix(true, false);
      part.localToWorld(tmp.set(x, y, z));
      return [tmp.x, tmp.y, tmp.z];
    },
    local: ([x, y, z]) => {
      const X = (x - k.x) / sc,
        Z = (z - k.z) / sc;
      return [cos(f) * X - sin(f) * Z, (y - k.y) / sc, sin(f) * X + cos(f) * Z];
    },
  };
  const show = (q, act, on) => {
    for (const g of GROUPS) if (q.g[g] && (g[0] === 'M') === !act) q.g[g].visible = on;
  };
  if (s.on && (s.on !== act || d < s.d)) {
    show(s.q[s.on], true, false);
    ACTS[s.on].done?.(s.q[s.on].parts, u);
    s.on = 0;
  }
  if (act) {
    const kid = act % CLEAN === EGG && k.kid ? k.kid.ci + k.kid.h : '';
    if (kid && s.kid !== kid + act) {
      // a different father every time
      const old = s.q[act];
      if (old) for (const g in old.g) old.g[g].removeFromParent();
      delete s.q[act];
      s.kid = kid + act;
    }
    const q = (s.q[act] ||= build(k, act));
    if (!s.on) {
      s.on = act;
      s.did = 0;
      if (s.mark) wipe(s, u, show);
      show(q, true, true);
    }
    s.d = d;
    if (q.g.S) stage(q.g.S);
    ACTS[act].tick(q.parts, d, dt, u);
    const mk = ACTS[act].mark;
    if (mk && d >= mk[0] && !s.mark) {
      s.mark = act;
      s.t = 0;
      s.for = mk[1];
      show(q, false, true);
    }
  }
  if (s.mark) {
    const q = s.q[s.mark];
    s.t += dt;
    u.left = s.for - s.t;
    if (u.left <= 0) wipe(s, u, show);
    else {
      if (q.g.MS) stage(q.g.MS);
      ACTS[s.mark].left(q.parts, s.t, dt, u);
    }
  }
}
function wipe(s, u, show) {
  const q = s.q[s.mark];
  show(q, false, false);
  ACTS[s.mark].clear?.(q.parts, u);
  s.mark = 0;
}

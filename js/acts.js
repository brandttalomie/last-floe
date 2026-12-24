// The long emotes that bring their own props: walking the dog, baking cookies, the battle game dance and the griff pose.
// moves2() is the pose, props2() looks after everything the penguin does not own. To add one: a number here, its length in
// ACT, its name at the end of EMOTES in config.js, a tune in snd.dance and a picture in tex/act<number>.webp
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { stand } from './batch.js';
import { puff } from './world.js';
import { foot, tailOf } from './penguin.js';
import { SHOE_IDS, shoe } from './drip.js';
export const DOG = 14,
  BAKE = 15,
  BATTLE = 16,
  GRIFF = 17,
  ACT = { [DOG]: 7.4, [BAKE]: 7.4, [BATTLE]: 3.5, [GRIFF]: 4.2 }; // seconds, start to finish
const { sin, cos, PI, min, max, abs, hypot, random } = Math,
  st = (a, b, x) => {
    const k = min(1, max(0, (x - a) / (b - a)));
    return k * k * (3 - 2 * k);
  },
  arc = (a, b, x) => (x > a && x < b ? sin(((x - a) / (b - a)) * PI) : 0),
  pop = (a, x) => (x <= a ? 0 : 1 - Math.exp(-(x - a) * 11) * cos((x - a) * 19)), // springs open
  mix = (a, b, k) => a + (b - a) * k,
  r2 = () => random() - 0.5;
const paint = (g, f) => {
  const p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    q = new T.Color();
  for (let i = 0; i < p.count; i++) {
    if (typeof f === 'string') q.set(f);
    else f(q, p.getX(i), p.getY(i), p.getZ(i));
    q.toArray(c, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  return g;
};
const flat = L => mergeGeometries(L.map(g => (g.index ? g.toNonIndexed() : g)));
const ball = (x, y, z, sx, sy, sz, a = 18, b = 14) => new T.SphereGeometry(1, a, b).scale(sx, sy, sz).translate(x, y, z);

// ---- the dog -------------------------------------------------------------------------------------------
// White and tan, a white blaze, dark rims round brown eyes, a big black nose, one ear up and one ear folded.
const TAN = '#d3a273',
  TAN2 = '#c08a59',
  COAT = '#fbf6ec',
  INK = '#241c1c';
function dogKit() {
  const wob = (a, b) => 0.13 * sin(a * 31 + 1) * sin(b * 27) + 0.07 * sin(a * 53 + b * 41);
  // body: deep in the chest, tucked up at the waist. The middle of the shoulders is the origin.
  const g = new T.SphereGeometry(1, 44, 34),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      w = 1 - 0.24 * st(0.25, -0.45, z) + 0.12 * st(-0.5, -0.8, z);
    p.setXYZ(i, x * 0.125 * w, y * 0.145 * w + 0.05 * st(0.1, -0.7, y) * st(0.3, -0.4, z), z * 0.3 - 0.17);
  }
  g.computeVertexNormals();
  const body = flat([
    paint(g, (c, x, y, z) => {
      const e = hypot((z + 0.17) / 0.15, (y - 0.035) / 0.095) + wob(z, y),
        r = hypot((z + 0.42) / 0.07, (y - 0.06) / 0.07) + wob(z, y);
      c.set(e < 1 && abs(x) > 0.02 ? TAN : r < 1 ? TAN : COAT);
    }),
  ]);
  // neck, with a splash of tan behind the ear, and the collar. It reaches from the shoulders to wherever the head has gone
  const neck = flat([
    paint(new T.CylinderGeometry(0.074, 0.102, 0.3, 24, 8).translate(0, 0.13, 0), (c, x, y, z) => c.set(y > 0.16 && z < 0.02 ? TAN : COAT)),
    paint(new T.TorusGeometry(0.087, 0.017, 10, 28).rotateX(PI / 2).translate(0, 0.17, 0), '#e2473f'),
    paint(new T.CylinderGeometry(0.024, 0.024, 0.01, 16).rotateX(PI / 2).translate(0, 0.135, 0.105), '#ffcf3f'),
  ]);
  // head, about the top of the neck
  const skull = paint(ball(0, 0, 0, 0.122, 0.112, 0.125, 40, 30), (c, x, y, z) => {
    const blaze = 0.02 + 0.026 * st(0.09, -0.02, y);
    c.set(abs(x) < blaze && z > -0.02 ? COAT : y < -0.055 ? COAT : TAN);
    const rim = hypot(abs(x) - 0.062, (y - 0.012) * 1.15);
    if (z > 0.04 && rim < 0.047) c.lerp(new T.Color(INK), 0.75);
  });
  const sn = new T.SphereGeometry(1, 30, 22),
    q = sn.attributes.position;
  for (let i = 0; i < q.count; i++) {
    const z = q.getZ(i),
      w = 1 - 0.27 * st(-0.4, 1, z);
    q.setXYZ(i, q.getX(i) * 0.078 * w, q.getY(i) * 0.066 * w - 0.036, z * 0.14 + 0.135);
  }
  sn.computeVertexNormals();
  const snout = paint(sn, (c, x, y, z) => {
    c.set('#fffaf2').lerp(new T.Color('#f3c0b8'), 0.6 * st(0.17, 0.25, z));
    if (x < -0.04 && hypot((z - 0.14) / 0.028, (y + 0.063) / 0.013) < 1) c.set(INK); // the beauty spot on its lip
    if (y < -0.082 && z > 0.16) c.set('#4a3a38');
  });
  const L = [
    skull,
    snout,
    paint(ball(0, -0.012, 0.264, 0.038, 0.032, 0.03), '#1d1718'),
    paint(ball(0.012, 0.007, 0.286, 0.01, 0.006, 0.006, 8, 6), '#8a8288'),
  ];
  for (const s of [-1, 1]) {
    L.push(
      paint(ball(s * 0.061, 0.014, 0.098, 0.031, 0.03, 0.02), '#171012'),
      paint(ball(s * 0.0625, 0.014, 0.107, 0.021, 0.022, 0.016), '#7a4526'),
      paint(ball(s * 0.0635, 0.013, 0.116, 0.012, 0.013, 0.009), '#0d0909'),
      paint(ball(s * 0.0635 + 0.008, 0.023, 0.1235, 0.0055, 0.0055, 0.004, 8, 6), '#ffffff'),
    );
  }
  // an ear is a leaf: along a line, so wide at each point of it, a little cupped, pink on the inside
  const leaf = (pts, wide, side, cup) => {
    const c = new T.CatmullRomCurve3(pts.map(q => new T.Vector3(...q))),
      N = 22,
      R = 10,
      g = new T.SphereGeometry(1, 2 * R, N),
      p = g.attributes.position,
      col = new Float32Array(p.count * 3),
      S0 = new T.Vector3(...side).normalize(),
      S = new T.Vector3(),
      n = new T.Vector3(),
      q = new T.Color(),
      pink = new T.Color('#dba08c');
    for (let i = 0; i < p.count; i++) {
      const row = Math.floor(i / (2 * R + 1)),
        j = i % (2 * R + 1),
        u = row / N,
        o = c.getPoint(u),
        t = c.getTangent(u),
        a = (j / (2 * R)) * PI * 2,
        v = cos(a),
        x = u * (wide.length - 1),
        e = min(wide.length - 2, Math.floor(x)),
        w = mix(wide[e], wide[e + 1], st(0, 1, x - e));
      S.copy(S0).addScaledVector(t, -S0.dot(t)).normalize();
      n.crossVectors(S, t).normalize();
      o.addScaledVector(S, w * v).addScaledVector(n, 0.012 * sin(a) + cup * w * v * v);
      p.setXYZ(i, o.x, o.y, o.z);
      q.set(TAN2);
      if (sin(a) > 0.25 && abs(v) < 0.78 && u < 0.85) q.lerp(pink, 0.85);
      q.toArray(col, i * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  };
  const ears = flat([
    // up and out
    leaf(
      [
        [-0.07, 0.05, -0.02],
        [-0.108, 0.13, -0.03],
        [-0.158, 0.215, -0.03],
        [-0.205, 0.285, -0.015],
      ],
      [0.05, 0.063, 0.06, 0.045, 0.02],
      [0.8, 0.45, 0.25],
      0.45,
    ),
    // and the one that flops: up, over, and down in front, with the tip pointing out
    leaf(
      [
        [0.072, 0.05, -0.035],
        [0.098, 0.125, -0.038],
        [0.122, 0.158, -0.008],
        [0.142, 0.13, 0.03],
        [0.158, 0.07, 0.042],
        [0.176, -0.005, 0.03],
      ],
      [0.05, 0.06, 0.066, 0.064, 0.044, 0.014],
      [0.95, -0.12, 0.1],
      0.12,
    ),
  ]);
  const thigh = paint(ball(0, -0.03, 0.01, 0.055, 0.1, 0.075), COAT);
  const leg = back =>
    flat([
      ...(back ? [thigh] : []),
      paint(new T.CapsuleGeometry(0.03, 0.235, 5, 14).translate(0, -0.135, 0), (c, x, y) => c.set(COAT)),
      paint(ball(0, -0.27, 0.018, 0.036, 0.025, 0.05), '#f3e7d8'),
      ...[-1, 0, 1].map(i => paint(ball(i * 0.018, -0.279, 0.062, 0.006, 0.007, 0.01, 6, 5), '#6b5646')),
    ]);
  return {
    body,
    neck,
    ears,
    head: flat(L),
    fore: leg(false),
    hind: leg(true),
    tail: paint(
      (() => {
        const c = new T.CatmullRomCurve3([
            new T.Vector3(0, -0.03, 0.02),
            new T.Vector3(0, 0.07, -0.015),
            new T.Vector3(0, 0.16, 0.0),
            new T.Vector3(0, 0.25, 0.05),
          ]),
          g = new T.TubeGeometry(c, 18, 1, 10),
          p = g.attributes.position;
        for (let i = 0; i <= 18; i++) {
          const o = c.getPointAt(i / 18),
            r = 0.027 * (1 - (i / 18) ** 2.2) + 0.002;
          for (let j = 0; j <= 10; j++) {
            const n = i * 11 + j;
            p.setXYZ(n, o.x + (p.getX(n) - o.x) * r, o.y + (p.getY(n) - o.y) * r, o.z + (p.getZ(n) - o.z) * r);
          }
        }
        return g;
      })(),
      (c, x, y) => c.set(y < 0.11 ? TAN : COAT),
    ),
    tongue: paint(ball(0, 0, 0.03, 0.022, 0.006, 0.04, 12, 8), '#ff8296'),
    link: paint(new T.CylinderGeometry(0.0125, 0.0125, 1, 8), '#e2473f'),
    heart: paint(
      flat([
        ball(-0.03, 0.02, 0, 0.042, 0.042, 0.02),
        ball(0.03, 0.02, 0, 0.042, 0.042, 0.02),
        new T.ConeGeometry(0.066, 0.1, 18).scale(1, 1, 0.32).rotateZ(PI).translate(0, -0.045, 0),
      ]),
      '#ff4d6d',
    ),
  };
}
// ---- the kitchen ---------------------------------------------------------------------------------------
const FISHY = () => {
  const s = new T.Shape();
  s.moveTo(-0.062, 0);
  s.quadraticCurveTo(-0.02, 0.048, 0.03, 0.012);
  s.lineTo(0.064, 0.036);
  s.lineTo(0.064, -0.036);
  s.lineTo(0.03, -0.012);
  s.quadraticCurveTo(-0.02, -0.048, -0.062, 0);
  return new T.ExtrudeGeometry(s, { depth: 0.016, bevelEnabled: true, bevelSize: 0.007, bevelThickness: 0.007, bevelSegments: 2, curveSegments: 8 })
    .rotateX(-PI / 2)
    .translate(0, 0.012, 0);
};
const cookie = (done, x = 0, z = 0, a = 0) => {
  const L = [paint(FISHY(), done ? '#d98e3c' : '#f6e3b8')];
  for (const [u, v] of [
    [-0.036, 0.004],
    [-0.01, -0.017],
    [-0.006, 0.018],
    [0.022, 0],
    [0.05, 0.012],
  ])
    L.push(paint(ball(u, 0.034, v, 0.0085, 0.007, 0.0085, 8, 6), '#3d1f12'));
  return L.map(g => g.rotateY(a).translate(x, 0, z));
};
function bakeKit() {
  const W = 0.78,
    H = 0.86,
    D = 0.56,
    box = (w, h, d, x, y, z, c, r = 0.02) => paint(new RoundedBoxGeometry(w, h, d, 3, r).translate(x, y, z), c),
    cream = '#ffe9c9',
    red = '#e8524a';
  const trayful = done => {
    const L = [
      box(0.5, 0.02, 0.34, 0, 0, 0, '#8d99a6', 0.009),
      box(0.52, 0.035, 0.018, 0, 0.012, 0.172, '#aab5c0', 0.008),
      box(0.52, 0.035, 0.018, 0, 0.012, -0.172, '#aab5c0', 0.008),
    ];
    for (const x of [-0.16, 0, 0.16])
      for (const z of [-0.085, 0.085]) if (!(done && !x && z > 0)) L.push(...cookie(done, x, z, 0.3 * sin(x * 40 + z * 9)));
    return flat(L);
  };
  return {
    oven: flat([
      // a box with a hole in its face
      box(W, 0.2, D, 0, H - 0.1, 0, red),
      box(W, 0.14, D, 0, 0.07, 0, red),
      box(0.09, H - 0.1, D, -W / 2 + 0.045, H / 2, 0, red),
      box(0.09, H - 0.1, D, W / 2 - 0.045, H / 2, 0, red),
      box(W - 0.06, H - 0.1, 0.05, 0, H / 2, -D / 2 + 0.03, '#2a1510'),
      box(W - 0.1, 0.02, D - 0.08, 0, 0.36, 0, '#6b7680', 0.008),
      box(W + 0.04, 0.045, D + 0.04, 0, H + 0.01, 0, cream),
      ...[-0.2, 0.2].map(x => paint(new T.CylinderGeometry(0.115, 0.115, 0.02, 28).translate(x, H + 0.04, 0.02), '#39404a')),
      ...[-0.26, -0.13, 0.13, 0.26].map(x =>
        paint(new T.CylinderGeometry(0.034, 0.034, 0.03, 18).rotateX(PI / 2).translate(x, H - 0.1, D / 2 + 0.012), cream),
      ),
      paint(new T.CylinderGeometry(0.05, 0.05, 0.022, 24).rotateX(PI / 2).translate(0, H - 0.1, D / 2 + 0.008), '#ffffff'),
    ]),
    glow: new RoundedBoxGeometry(W - 0.19, 0.5, 0.02, 2, 0.008).translate(0, 0.4, -D / 2 + 0.07),
    // hinged along the bottom
    door: flat([
      box(W - 0.14, 0.13, 0.05, 0, 0.475, 0, cream),
      box(W - 0.14, 0.1, 0.05, 0, 0.05, 0, cream),
      box(0.1, 0.5, 0.05, -W / 2 + 0.12, 0.27, 0, cream),
      box(0.1, 0.5, 0.05, W / 2 - 0.12, 0.27, 0, cream),
      paint(new T.CapsuleGeometry(0.017, 0.42, 4, 12).rotateZ(PI / 2).translate(0, 0.475, 0.055), '#aab5c0'),
    ]),
    pane: new RoundedBoxGeometry(W - 0.3, 0.34, 0.02, 2, 0.008).translate(0, 0.26, 0),
    raw: trayful(false),
    baked: trayful(true),
    one: flat(cookie(true)),
    bowl: flat([
      paint(new T.SphereGeometry(0.2, 32, 16, 0, PI * 2, PI / 2, PI / 2).scale(1, 0.85, 1), (c, x, y) =>
        c.set(y > -0.055 && y < -0.02 ? '#ffffff' : '#4fb3d9'),
      ),
      paint(new T.TorusGeometry(0.2, 0.014, 8, 32).rotateX(PI / 2), '#ffffff'),
      paint(ball(0, -0.025, 0, 0.185, 0.04, 0.185, 24, 10), '#f6e3b8'),
    ]),
    spoon: flat([
      paint(new T.CapsuleGeometry(0.014, 0.34, 4, 10).translate(0, 0.2, 0), '#b9793f'),
      paint(ball(0, 0.0, 0, 0.04, 0.055, 0.016), '#b9793f'),
    ]),
    mitt: paint(flat([ball(0, 0, 0, 0.075, 0.1, 0.05), ball(0.07, 0.01, 0, 0.03, 0.05, 0.03)]), '#ff8fab'),
    chef: flat([
      paint(new T.CylinderGeometry(0.185, 0.19, 0.15, 36).translate(0, 0.3, 0), '#ffffff'),
      ...[...Array(7)].map((_, n) =>
        paint(
          new T.SphereGeometry(0.105, 18, 14).translate(cos((n / 7) * 6.283) * 0.125, 0.44 + 0.015 * sin(n * 2), 0.03 + sin((n / 7) * 6.283) * 0.125),
          '#ffffff',
        ),
      ),
      paint(new T.SphereGeometry(0.15, 20, 16).translate(0, 0.48, 0), '#ffffff'),
    ]),
  };
}
let dogK = null,
  bakeK = null,
  mats = null;

// ---- the poses. o is what dance() in penguin.js hands out, d the seconds since it began ----------------
const HEAD = 1.12; // which way the walk goes: to the right, and a little towards you
const walkGo = d => -0.55 * st(0, 0.35, d) + 0.6 * st(0.35, 2.9, d) + 0.42 * st(3.75, 4.7, d) - 0.47 * st(6.6, 7.2, d);
export function moves2(m, o, d) {
  if (m === DOG) {
    const on = st(0.05, 0.35, d) * (1 - st(6.85, 7.2, d)),
      walk = st(0.15, 0.4, d) * (1 - st(2.8, 3, d)),
      step = sin(d * 10.5),
      down = st(3.78, 3.95, d) * (1 - st(5.85, 6.2, d)),
      drag = st(3.8, 3.95, d) * (1 - st(4.6, 4.85, d)),
      up = st(5.95, 6.25, d);
    o.yaw = HEAD * on * (1 - 0.75 * st(6.1, 6.5, d));
    o.go = walkGo(d);
    o.roll = 0.13 * step * walk;
    o.y = 0.05 * abs(step) * walk + 0.12 * arc(3.74, 3.92, d) + 0.05 * abs(sin(d * 26)) * drag + 0.16 * arc(6, 6.35, d);
    o.feet = 0.45 * step * walk;
    o.lie = down;
    o.sq = 0.13 * arc(3.72, 3.95, d) + 0.05 * sin(d * 30) * drag;
    // one flipper holds the leash, whatever happens
    o.swingL = -1.75 * on * (1 - down) - 0.5 * arc(3.7, 3.85, d);
    o.fl = 0.15 + down * 2.75;
    o.fr = 0.3 + 0.35 * walk * max(0, -step) + 1.9 * st(3.78, 3.9, d) * (1 - st(5.7, 6, d)) + down * 0.35 * sin(d * 30) * (drag > 0.3 ? 1 : 0);
    o.hy = 0.25 * st(3.05, 3.2, d) * (1 - st(3.6, 3.75, d)) - 0.3 * up;
    o.hx = 0.18 * st(3.05, 3.25, d) * (1 - st(3.6, 3.7, d)) - 0.12 * walk + 0.05 * sin(d * 21) * arc(5, 5.8, d);
    o.eye = drag > 0.3 ? 1.35 : 1;
    o.face = d > 3.72 && d < 4.85 ? 'shock' : '';
    o.smile = (d > 0.3 && d < 2.8) || d > 5.05;
    return o;
  }
  if (m === BAKE) {
    const stir = st(0.45, 0.7, d) * (1 - st(1.6, 1.8, d)),
      hold = st(1.75, 1.95, d) * (1 - st(2.45, 2.65, d)) + st(4.35, 4.6, d) * (1 - st(6.7, 6.95, d)),
      turn = st(1.9, 2.2, d) * (1 - st(4.75, 5.15, d)),
      wait = st(2.8, 2.95, d) * (1 - st(4, 4.1, d)),
      show = st(5.05, 5.35, d) * (1 - st(6.75, 7, d));
    o.yaw = 1.36 * turn;
    o.swing = -1.3 * hold - 1.2 * stir + 0.28 * sin(d * 13) * stir - 0.3 * show;
    o.swingL = -1.3 * hold - 1.05 * stir - 0.3 * show;
    o.fl = 0.1 + 0.25 * wait - 0.32 * hold - 0.3 * stir;
    o.fr = 0.1 + 0.25 * wait - 0.32 * hold - 0.3 * stir + 0.2 * cos(d * 13) * stir;
    o.pitch = 0.2 * (arc(2.15, 2.65, d) + arc(4.25, 4.7, d)) + 0.16 * wait;
    o.hx = 0.2 * stir + 0.1 * wait - 0.1 * show;
    o.roll = 0.05 * sin(d * 13) * stir + 0.06 * sin(d * 9) * wait + 0.05 * sin(d * 6) * show;
    o.y = 0.09 * abs(sin(d * 9)) * wait + 0.2 * arc(4.05, 4.3, d) + 0.05 * abs(sin(d * 6)) * show;
    o.sq = 0.05 * sin(d * 18) * wait + 0.09 * sin(d * 24) * st(6.05, 6.1, d) * (1 - st(6.5, 6.6, d)) + 0.12 * arc(4.05, 4.3, d);
    o.puff = st(5.98, 6.05, d) * (1 - st(6.45, 6.6, d));
    o.eye = d > 4.05 && d < 4.5 ? 1.35 : 1.1;
    o.smile = (d > 0.4 && d < 1.7) || d > 5.1;
    return o;
  }
  if (m === BATTLE) {
    // eight beats: two of swinging hips, two of kicks, two of lasso, a spin, and the finger guns. Ours, start to finish
    const B = d / (3.5 / 8),
      b = B % 1,
      s = B & 1 ? -1 : 1,
      hit = sin(b * PI);
    o.smile = true;
    if (B < 2) {
      o.yaw = 0.5 * s * hit;
      o.x = 0.17 * s * hit;
      o.roll = -0.24 * s * hit;
      o.y = 0.1 * abs(sin(B * 2 * PI));
      o.fl = 1.1 + 1.2 * s * hit;
      o.fr = 1.1 - 1.2 * s * hit;
      o.swing = -0.8 * hit;
      o.swingL = -0.8 * hit;
      o.hy = -0.45 * s * hit;
    } else if (B < 4) {
      o.y = 0.34 * hit;
      o.pitch = -0.3 * hit;
      o.feet = 0.95 * s * hit;
      o.yaw = -0.35 * s * hit;
      o.swing = -2.3 * (s > 0 ? hit : 0);
      o.swingL = -2.3 * (s < 0 ? hit : 0);
      o.fl = 0.3 + 0.9 * (s > 0 ? hit : 0);
      o.fr = 0.3 + 0.9 * (s < 0 ? hit : 0);
      o.sq = 0.1 * hit - 0.13 * arc(0.8, 1, b);
    } else if (B < 6) {
      const a = (B - 4) * PI * 2;
      o.fr = 2.75 + 0.3 * cos(a * 2);
      o.swing = 0.45 * sin(a * 2);
      o.fl = 0.75;
      o.roll = 0.2 * sin(a);
      o.x = -0.13 * sin(a);
      o.y = 0.15 * abs(sin(a));
      o.hz = -0.25 * sin(a);
      o.hx = -0.15;
    } else if (B < 7) {
      o.yaw = 6.28318 * st(0, 0.95, b);
      o.y = 0.5 * hit;
      o.fl = o.fr = 1.65;
      o.sq = 0.1 * hit;
      o.eye = 1.2;
    } else {
      const k = st(0, 0.22, b) * (1 - st(0.88, 1, b));
      o.sq = -0.26 * arc(0, 0.3, b);
      o.swing = o.swingL = -1.5 * k;
      o.fl = o.fr = 0.3 - 0.1 * k;
      o.roll = -0.15 * k;
      o.hz = 0.24 * k;
      o.wide = 0.35 * k;
      o.y = 0.05 * arc(0.35, 0.55, b);
    }
    return o;
  }
  // the griff pose: a dip, a hop out wide, one flipper to the far corner of the sky, the other bent up beside the head.
  // Dead serious. Hold. Hold. Done. The legs and the bent flipper are props, because no penguin has either
  const k = pop(0.56, d) * (1 - st(3.05, 3.3, d)),
    s = min(1, k);
  o.sq = -0.2 * arc(0.2, 0.6, d) - 0.12 * arc(0.78, 1, d);
  o.y = 0.26 * arc(0.46, 0.8, d) + 0.17 * griffLegs(d);
  o.fl = 0.18 + 0.4 * arc(0.25, 0.6, d) + 1.86 * k;
  o.long = 0.3 * s;
  o.fr = 0.18 + 0.4 * arc(0.25, 0.6, d);
  o.roll = -0.15 * k;
  o.x = 0.07 * s;
  o.hy = -0.9 * k;
  o.hx = -0.16 * s;
  o.hz = 0.13 * s;
  o.smile = d > 3.55;
  return o;
}
const griffLegs = d => st(0.5, 0.74, d) * (1 - st(3.7, 3.95, d));

// ---- the props. d is seconds into the act, or -1 to clear up -------------------------------------------
const V = new T.Vector3(),
  A = new T.Vector3(),
  C = new T.Vector3(),
  P = new T.Vector3(),
  Y = new T.Vector3(0, 1, 0),
  GOLD = new T.Color('#ffe27a'),
  FLOUR = new T.Color('#fffaf0'),
  STEAM = new T.Color('#fff1de'),
  SNOW = new T.Color('#f3fbff');
const tidy = (k, a) => {
  const p = k.p;
  if (a.dog) a.dog.root.visible = false;
  if (a.kit) a.kit.root.visible = a.kit.chef.visible = false;
  if (a.pose) {
    a.pose.root.visible = a.pose.arm.visible = false;
    p.all[1].visible = p.fl[1].visible = !k.bones;
  }
  if (a.kit) a.kit.mitts.forEach(m => (m.visible = false));
  if (a.bare) {
    for (const x of [p.hat, p.prop, p.bowl]) if (x) x.visible = true;
    a.bare = false;
  }
};
export function props2(k, m, d, dt, D) {
  const p = k.p;
  if (d < 0 || !(m === DOG || m === BAKE || m === GRIFF)) {
    if (p.act && p.act.on) {
      tidy(k, p.act);
      p.act.on = 0;
    }
    return;
  }
  const a = (p.act ||= {});
  if (a.on !== m || d < a.d) {
    tidy(k, a);
    a.on = m;
    a.did = 0;
  }
  a.d = d;
  mats ||= {
    soft: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }),
    shine: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.35 }),
    fire: new T.MeshBasicMaterial({ color: '#ff9a3a', toneMapped: false }),
    pane: new T.MeshBasicMaterial({ color: '#ffc566', toneMapped: false }),
  };
  const add = (to, g, mat, o = { cast: true }) => {
      const x = stand(g, mat, o);
      to.add(x);
      return x;
    },
    yaw = p.g.rotation.y,
    out = (x, y, z, w = 0) => {
      // from the penguin's own space to the world. w turns it back, for things that stay put while the penguin turns
      const q = yaw - w,
        s = p.g.scale.x;
      return [p.g.position.x + (cos(q) * x + sin(q) * z) * s, p.g.position.y + y * s, p.g.position.z + (cos(q) * z - sin(q) * x) * s];
    };
  if (m === GRIFF) {
    const q = (a.pose ||= (() => {
        const root = new T.Group(),
          arm = new T.Group(),
          elbow = new T.Group();
        p.g.add(root);
        p.torso.add(arm);
        arm.add(elbow);
        const c = k.dye || '#23272e',
          wing = (len, w, tip) =>
            paint(
              (() => {
                const g = new T.SphereGeometry(1, 20, 26),
                  q = g.attributes.position;
                for (let i = 0; i < q.count; i++) {
                  const y = (1 - q.getY(i)) / 2,
                    w1 = w * mix(1, tip, y);
                  q.setXYZ(i, q.getX(i) * 0.036, -y * len, q.getZ(i) * w1);
                }
                g.computeVertexNormals();
                return g;
              })(),
              (col, x) => col.set(x < -0.012 ? '#eef1f4' : c),
            );
        arm.position.set(0.335, 0.9, 0);
        elbow.position.y = -0.26;
        add(arm, wing(0.33, 0.1, 0.95), mats.soft);
        add(elbow, wing(0.54, 0.1, 0.68).translate(0, 0.05, 0), mats.soft);
        const leg = paint(new T.CylinderGeometry(0.052, 0.04, 1, 16), (col, x, y) => col.set(y > 0.12 ? '#eef1f4' : '#b07f70'));
        const r = {
          root,
          arm,
          elbow,
          legs: [-1, 1].map(() => add(root, leg, mats.soft)),
          feet: [-1, 1].map(s =>
            add(root, SHOE_IDS.includes(k.wear.sh) ? shoe(k.wear.sh, k.wear.ci, s).scale(1.15, 1.15, 1.15) : foot(s), mats.soft),
          ),
          tail: add(p.torso, tailOf(), mats.soft),
        };
        return r;
      })()),
      out2 = griffLegs(d),
      up = pop(0.56, d) * (1 - st(3.05, 3.3, d)),
      legs = out2 > 0.02,
      arm = d > 0.3 && d < 3.6;
    // legs, from under the belly to feet planted well apart. Toes out
    q.root.visible = legs;
    q.tail.visible = legs;
    p.all[1].visible = !legs && !k.bones;
    const floor = (k.y - p.g.position.y) / p.g.scale.x + 0.24 * arc(0.5, 0.78, d);
    [-1, 1].forEach((s, i) => {
      const x = s * (0.15 + 0.3 * out2) - 0.02 * out2;
      A.set(s * 0.17 + 0.03 * out2, 0.16, 0.02);
      C.set(x, floor + 0.035, 0.03);
      q.legs[i].position.lerpVectors(A, C, 0.5);
      V.subVectors(A, C);
      const L = V.length();
      q.legs[i].scale.set(1, L, 1);
      q.legs[i].quaternion.setFromUnitVectors(Y, V.multiplyScalar(1 / L));
      q.feet[i].position.set(x, floor, 0);
      q.feet[i].rotation.y = (s < 0 ? -0.95 : 0.6) * out2;
      q.feet[i].scale.setScalar(1.15);
    });
    // the other flipper: out from the shoulder, then straight up beside the head
    q.arm.visible = arm;
    p.fl[1].visible = !arm;
    q.arm.rotation.set(0, 0, 0.18 + 0.4 * arc(0.25, 0.6, d) + 1.24 * up);
    q.elbow.rotation.set(-0.12 * up, 0, 2.12 * up);
    if (d > 0.86 && !a.did) {
      a.did = 1;
      p.fl[0].updateWorldMatrix(true, false);
      const { x, y, z } = p.fl[0].localToWorld(A.set(0, -0.52, 0));
      for (let i = 0; i < 9; i++) puff(x, y, z, cos(i * 0.7) * 1.5, sin(i * 0.7) * 1.5, 0.2, 0.15, 0.42, GOLD, 0);
      for (let i = 0; i < 10; i++) puff(...out(i % 2 ? 0.4 : -0.4, 0.04, 0.05), r2() * 2.2, 0.5 + random() * 0.8, r2() * 2.2, 0.16, 0.5, SNOW, 3);
    }
    return;
  }
  if (m === DOG) {
    dogK ||= dogKit();
    const q = (a.dog ||= (() => {
      const root = new T.Group(),
        lean = new T.Group();
      p.g.add(root);
      root.add(lean);
      const r = {
        root,
        lean,
        neck: add(root, dogK.neck, mats.soft),
        body: add(lean, dogK.body, mats.soft),
        tail: add(lean, dogK.tail, mats.soft),
        head: add(root, dogK.head, mats.shine),
      };
      add(r.head, dogK.ears, mats.soft);
      r.tongue = add(r.head, dogK.tongue, mats.shine);
      r.fore = [-1, 1].map(() => add(root, dogK.fore, mats.soft));
      r.hind = [-1, 1].map(() => add(root, dogK.hind, mats.soft));
      r.rope = new T.Group();
      p.g.add(r.rope);
      r.bits = [...Array(9)].map(() => add(r.rope, dogK.link, mats.shine));
      r.heart = add(p.g, dogK.heart, mats.shine);
      return r;
    })());
    const walk = st(0.15, 0.4, d) * (1 - st(2.75, 2.9, d)),
      sniff = st(2.85, 3.05, d) * (1 - st(3.32, 3.4, d)),
      alert = st(3.36, 3.44, d) * (1 - st(3.7, 3.76, d)),
      bolt = st(3.68, 3.76, d) * (1 - st(4.6, 4.75, d)),
      turn = st(4.78, 5.02, d),
      lick = st(5, 5.1, d) * (1 - st(5.75, 5.9, d)),
      sit = st(6, 6.35, d) * (1 - st(6.95, 7.1, d)),
      size = st(0, 0.25, d) * (1 - st(7.12, 7.35, d)),
      away =
        1.12 * (1 - st(6.9, 7.2, d)) +
        0.12 * sin(d * 3) * walk +
        0.4 * st(3.7, 3.85, d) * (1 - st(5.85, 6.15, d)) +
        0.02 * st(4.55, 4.75, d) * (1 - st(5.85, 6.15, d));
    q.root.visible = q.rope.visible = size > 0.02;
    const z = away - 0.42 * st(5.95, 6.3, d),
      x = -0.34 + 0.28 * st(3.7, 4, d) * (1 - st(5.9, 6.25, d)) - 0.3 * st(5.95, 6.3, d);
    q.root.position.set(x, 0.05 * abs(sin(d * 12)) * walk + 0.13 * abs(sin(d * 15)) * bolt - p.g.position.y / p.g.scale.x + k.y / p.g.scale.x, z);
    // it runs off, comes back to say sorry, then sits and looks straight at you
    q.root.rotation.y = PI * turn - (PI + 0.5) * st(5.9, 6.25, d) + 0.1 * sin(d * 2.4) * walk;
    q.root.scale.setScalar(1.36 * size);
    const gait = walk * 0.62 + bolt * 1.05,
      ph = d * (d > 3.6 ? 30 : 12.5);
    q.lean.position.set(0, 0.36 - 0.03 * sniff, 0.14);
    q.lean.rotation.x = -0.74 * sit + 0.09 * sin(ph) * bolt + 0.12 * sniff;
    q.tail.position.set(0, 0.07, -0.45);
    q.tail.rotation.set(
      -0.95 + 0.5 * alert + 0.3 * sit,
      0,
      (0.55 + 0.35 * (lick + sit)) * sin(d * 24) * (1 - sniff) * (1 - alert) * (1 - 0.7 * bolt),
    );
    const sh = q.lean.rotation.x,
      hy = 0.36 - 0.03 * sniff + -0.03 * cos(sh) + 0.33 * sin(sh),
      hz = 0.14 - 0.03 * sin(sh) - 0.33 * cos(sh);
    q.fore.forEach((l, i) => {
      l.position.set(i ? 0.065 : -0.065, 0.295, 0.13);
      l.rotation.x = gait * sin(ph + (d > 3.6 ? i * 0.5 : i * PI)) - 0.25 * lick * sin(d * 9 + i * 2) * 0.5;
    });
    q.hind.forEach((l, i) => {
      l.position.set(i ? 0.066 : -0.066, max(0.075, hy - 0.035), hz);
      l.rotation.set(gait * sin(ph + PI + (d > 3.6 ? i * 0.5 : i * PI)) - 1.36 * sit, 0, (i ? 1 : -1) * 0.22 * sit);
    });
    const h = q.head;
    h.position.set(0, 0.62 - 0.27 * sniff - 0.1 * lick + 0.035 * alert + 0.02 * sin(ph) * bolt, 0.29 + 0.07 * sniff + 0.09 * lick);
    h.rotation.set(
      0.1 + 0.75 * sniff - 0.2 * alert + 0.1 * sin(d * 26) * sniff + (0.1 + 0.28 * sin(d * 19)) * lick - 0.12 * sit,
      -0.35 * walk * max(0, sin(d * 1.9)) - 0.55 * alert * 0,
      0.38 * sit * (st(6.3, 6.45, d) - 0) + 0.06 * sin(d * 6) * walk,
    );
    P.set(0, 0.42, 0.13);
    q.neck.position.copy(P);
    V.copy(h.position).sub(P);
    q.neck.scale.set(1, max(0.75, min(1.25, V.length() / 0.27)), 1);
    q.neck.quaternion.setFromUnitVectors(Y, V.normalize());
    const out1 = max(lick, bolt * 0.8, walk * 0.65, sit * 0.7);
    q.tongue.visible = out1 > 0.05;
    q.tongue.position.set(0, -0.09, 0.18 + 0.03 * lick);
    q.tongue.rotation.x = 0.75 - 1.1 * lick * max(0, sin(d * 19));
    q.tongue.scale.set(1, 1, 0.6 + 0.8 * out1);
    // the leash, flipper to collar. Loose on a walk, a ruler once it bolts
    // measured from the real flipper tip and the real collar, so it never comes loose
    const hand = A.set(0, -0.5, 0),
      nk = C.set(0, 0.17, -0.085);
    p.fl[0].updateWorldMatrix(true, false);
    q.neck.updateWorldMatrix(true, false);
    p.g.worldToLocal(p.fl[0].localToWorld(hand));
    p.g.worldToLocal(q.neck.localToWorld(nk));
    const sag = 0.09 * (1 - bolt) * (1 - alert * 0.4),
      N = q.bits.length,
      at = (u, v) => v.lerpVectors(hand, nk, u).setY(max(0.03, mix(hand.y, nk.y, u) - sag * 4 * u * (1 - u)));
    q.bits.forEach((b, i) => {
      at(i / N, P);
      at((i + 1) / N, V);
      const L = V.distanceTo(P);
      b.position.lerpVectors(P, V, 0.5);
      b.quaternion.setFromUnitVectors(Y, V.sub(P).multiplyScalar(1 / (L || 1)));
      b.scale.set(1, L * 1.06, 1);
    });
    const hu = (d - 5.15) / 1.3;
    q.heart.visible = hu > 0 && hu < 1;
    if (q.heart.visible) {
      q.heart.position.set(0.05 + 0.07 * sin(hu * 9), 0.85 + hu * 0.75, 0.75);
      q.heart.rotation.y = -yaw + this_face(k);
      q.heart.scale.setScalar(1.5 * min(1, hu * 7) * min(1, (1 - hu) * 5));
    }
    if (bolt > 0.3 && random() < dt * 70)
      puff(...out(r2() * 0.4, 0.06, 0.1 + r2() * 0.5), r2() * 1.4, 0.7 + random(), r2() * 1.4, 0.16 + random() * 0.12, 0.6, SNOW, 4);
    if (d > 3.38 && !a.did) {
      a.did = 1;
      for (let i = 0; i < 6; i++) puff(...out(x, 1.05, z + 0.3), cos(i) * 0.8, 0.8 + sin(i) * 0.4, 0, 0.09, 0.35, GOLD, 0);
    }
    return;
  }
  // ---- baking
  bakeK ||= bakeKit();
  const q = (a.kit ||= (() => {
    const root = new T.Group(),
      oven = new T.Group(),
      door = new T.Group();
    p.g.add(root);
    root.add(oven);
    oven.add(door);
    const r = { root, oven, door };
    add(oven, bakeK.oven, mats.shine);
    r.glow = add(oven, bakeK.glow, mats.fire, {});
    add(door, bakeK.door, mats.shine);
    r.pane = add(door, bakeK.pane, mats.pane, {});
    r.raw = add(root, bakeK.raw, mats.soft);
    r.baked = add(root, bakeK.baked, mats.soft);
    r.bowl = add(root, bakeK.bowl, mats.shine);
    r.spoon = add(root, bakeK.spoon, mats.soft);
    r.one = add(root, bakeK.one, mats.soft);
    r.chef = add(p.head, bakeK.chef, mats.soft);
    r.mitts = p.fl.map(f => {
      const x = add(f, bakeK.mitt, mats.soft);
      x.position.set(0, -0.5, 0);
      return x;
    });
    return r;
  })());
  a.bare = true;
  for (const x of [p.hat, p.prop, p.bowl]) if (x) x.visible = false;
  const gone = 1 - st(7.05, 7.3, d),
    big = pop(0.02, d) * gone,
    turn = D.yaw;
  q.root.visible = true;
  q.root.rotation.y = -turn; // the kitchen stays put while the cook turns round
  q.root.position.y = (k.y - p.g.position.y) / p.g.scale.x;
  q.chef.visible = true;
  q.chef.scale.setScalar(max(0.01, pop(0.12, d) * gone) * 1.02);
  const OX = 1.02,
    OZ = -0.12,
    OR = -0.62;
  q.oven.position.set(OX, 0, OZ);
  q.oven.rotation.y = OR;
  const heat = st(2.6, 3, d) * (1 - st(4.6, 5.4, d)),
    jig = heat * st(2.8, 3.4, d) * (1 - st(4, 4.1, d));
  q.oven.scale.set(max(0.01, big) * (1 + 0.02 * sin(d * 31) * jig), max(0.01, big) * (1 - 0.03 * sin(d * 31) * jig), max(0.01, big));
  const open = st(1.95, 2.15, d) * (1 - st(2.6, 2.75, d)) + st(4.12, 4.3, d) * (1 - st(5.2, 5.4, d));
  q.door.position.set(0, 0.14, 0.29);
  q.door.rotation.x = 1.5 * open;
  // hands: just in front of the belly, wherever the cook is facing
  const hands = v => v.set(sin(turn) * 0.56, 0.68 + 0.2 * st(5.1, 5.4, d) + 0.03 * sin(d * 6) * st(5.3, 5.4, d), cos(turn) * 0.56),
    rack = v => v.set(OX, 0.4, OZ);
  const inn = st(2.2, 2.55, d) * (1 - st(4.35, 4.68, d));
  hands(A);
  rack(C);
  V.lerpVectors(A, C, inn);
  const have = pop(1.74, d);
  for (const [t, on] of [
    [q.raw, d > 1.74 && d < 3.4],
    [q.baked, d >= 3.4 && d < 7.3],
  ]) {
    t.visible = on;
    t.position.copy(V);
    t.rotation.set(0.32 * st(5.1, 5.4, d) * (1 - inn), mix(turn, OR, inn), 0);
    t.scale.setScalar(max(0.01, (t === q.raw ? min(1.15, have) : 1) * gone));
  }
  const bw = pop(0.3, d) * (1 - st(1.62, 1.76, d));
  q.bowl.visible = q.spoon.visible = d < 1.78 && bw > 0.01;
  q.bowl.position.set(0, 0.68, 0.56);
  q.bowl.rotation.z = 0.05 * sin(d * 13);
  q.bowl.scale.setScalar(max(0.01, bw));
  q.spoon.position.set(0.075 * cos(d * 13), 0.67, 0.56 + 0.075 * sin(d * 13));
  q.spoon.rotation.set(0.35 * sin(d * 13), 0, -0.35 * cos(d * 13));
  q.spoon.scale.setScalar(max(0.01, bw));
  // and one for the cook
  const u = st(5.55, 5.98, d);
  q.one.visible = d > 3.4 && d < 5.98;
  A.set(0, 0.03, 0.085).applyEuler(q.baked.rotation).add(V);
  C.set(0, 1.03, 0.36);
  q.one.position.lerpVectors(A, C, u);
  q.one.position.y += 0.4 * sin(u * PI);
  q.one.position.z += 0.16 * sin(u * PI);
  q.one.rotation.set(q.baked.rotation.x + u * 7, q.baked.rotation.y * (1 - u), 0);
  q.one.scale.setScalar(1 - 0.25 * u);
  q.glow.visible = q.oven.visible = big > 0.02;
  const mit = d > 1.85 && d < 7;
  q.mitts.forEach(x => {
    x.visible = mit;
    x.scale.setScalar(max(0.01, min(1.1, pop(1.85, d)) * gone));
  });
  if (stirring(d) && random() < dt * 26)
    puff(...out(r2() * 0.3, 0.78, 0.56, turn), r2() * 0.9, 0.7 + random() * 0.8, r2() * 0.9, 0.09 + random() * 0.08, 0.6, FLOUR, 2.5);
  if (((d > 2.9 && d < 4.1) || (d > 4.2 && d < 4.6)) && random() < dt * (d > 4.1 ? 60 : 12))
    puff(
      ...out(OX + r2() * 0.4 + (d > 4.1 ? -0.25 : 0), d > 4.1 ? 0.6 : 1, OZ + (d > 4.1 ? 0.35 : 0), turn),
      r2() * 0.4,
      0.8 + random() * 0.6,
      r2() * 0.4,
      0.2 + random() * 0.18,
      0.9,
      STEAM,
      -0.5,
    );
  if (d > 5.1 && d < 6.8 && random() < dt * 9) puff(...out(r2() * 0.4, 1, 0.56, turn), r2() * 0.1, 0.4, r2() * 0.1, 0.1, 0.8, STEAM, -0.3);
  if (d > 5.98 && d < 6.4 && random() < dt * 40)
    puff(...out(r2() * 0.12, 1.05, 0.36, turn), r2() * 1.2, 0.5 + random() * 0.6, 0.5 + random() * 0.6, 0.045, 0.5, new T.Color('#c9853a'), 6);
}
const stirring = d => d > 0.55 && d < 1.65,
  this_face = k => k.face || 0;

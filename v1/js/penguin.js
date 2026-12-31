import * as T from 'three';
import { soft } from './look.js';
import { takeHit, hitTick, hitPose } from './react.js';
import { Gait } from './gait.js';
import { Sway, outfit, shapeOf } from './sway.js';
import { Actor } from './actor.js';
import { Ragdoll } from './ragdoll.js';
import { real } from './look.js';
import { shape, bearing } from './bodies.js';
import { tex } from './assets.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { COLORS } from './config.js';
import { stand, track3, drop3, getHome, before } from './batch.js';
import { taste } from './taste.js';
import { HOT, COLD, LONG, moves, ride } from './hotbox.js';
import { ACT, moves2, props2 } from './acts.js';
import { LEN2, TACO, SHAME, CLEAN, pose2, tick2 } from './acts2.js';
import { SHOE_IDS, HAT2, FACE2, COVERS, NECK2, BACK2, shoe, dripHat, dripFace, dripNeck, dripBack, dripOn, dripTick } from './drip.js';
import {
  HAT_IDS,
  SOFT,
  FACE_IDS,
  NECK_IDS,
  WRAP_IDS,
  WOOLLY,
  BACK_IDS,
  KEY_AT,
  newHat,
  newFace,
  newNeck,
  newWrap,
  newBack,
  bubble,
  keyBow,
} from './newgear.js';
export const wrapAng = d => ((((d + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;

const lerp = (a, b, t) => a + (b - a) * t,
  cl = x => Math.min(1, Math.max(0, x));
const sm = (a, b, x) => {
  x = cl((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};
function curve(P, t) {
  // smooth curve through the points
  let i = 0;
  while (i < P.length - 2 && t > P[i + 1][0]) i++;
  const p = k => P[Math.min(P.length - 1, Math.max(0, k))],
    [a, x] = p(i),
    [b, y] = p(i + 1),
    [a0, x0] = p(i - 1),
    [b1, y1] = p(i + 2),
    h = b - a,
    k = cl((t - a) / h);
  const m0 = i ? ((y - x0) / (b - a0)) * h : y - x,
    m1 = i < P.length - 2 ? ((y1 - x) / (b1 - a)) * h : y - x,
    k2 = k * k,
    k3 = k2 * k;
  return x * (2 * k3 - 3 * k2 + 1) + m0 * (k3 - 2 * k2 + k) + y * (3 * k2 - 2 * k3) + m1 * (k3 - k2);
}
// sculpted from an emperor penguin's proportions: height fraction, radius / forward lean
const RAD = [
  [0, 0.015],
  [0.02, 0.17],
  [0.07, 0.285],
  [0.16, 0.356],
  [0.28, 0.392],
  [0.42, 0.388],
  [0.54, 0.354],
  [0.64, 0.3],
  [0.71, 0.232],
  [0.765, 0.19],
  [0.81, 0.182],
  [0.86, 0.194],
  [0.905, 0.19],
  [0.945, 0.158],
  [0.975, 0.105],
  [1, 0.004],
];
const FWD = [
  [0, -0.05],
  [0.12, 0.0],
  [0.3, 0.05],
  [0.45, 0.065],
  [0.6, 0.035],
  [0.72, -0.004],
  [0.8, 0.0],
  [0.88, 0.03],
  [1, 0.03],
];
const H = 1.42,
  NECK = 0.735;

function skin(t0, t1, U, V) {
  const pos = [],
    uv = [],
    idx = [];
  for (let j = 0; j <= U; j++)
    for (let i = 0; i <= V; i++) {
      const t = lerp(t0, t1, j / U),
        f = (i / V) * 2 * Math.PI - Math.PI,
        k = Math.cos(f),
        s = Math.sin(f),
        r = Math.max(0.002, curve(RAD, t));
      const belly = 1 + 0.1 * sm(0.03, 0.22, t) * (1 - sm(0.45, 0.68, t)) * Math.max(0, k),
        back = 1 - 0.07 * sm(0.1, 0.4, t) * (1 - sm(0.6, 0.75, t)) * Math.max(0, -k);
      const crown = t > 0.8 ? 1.07 : 1,
        keel = 1 + 0.025 * sm(0.35, 0.55, t) * (1 - sm(0.6, 0.7, t)) * Math.pow(Math.max(0, k), 8);
      pos.push(s * r * (t > 0.78 ? 0.92 : 1.02), t * H, curve(FWD, t) + k * r * belly * back * crown * keel * 0.97);
      uv.push(i / V, t);
    }
  for (let j = 0; j < U; j++)
    for (let i = 0; i < V; i++) {
      const a = j * (V + 1) + i,
        b = a + V + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let j = 0; j <= U; j++) {
    const a = j * (V + 1),
      b = a + V,
      x = n.getX(a) + n.getX(b),
      y = n.getY(a) + n.getY(b),
      z = n.getZ(a) + n.getZ(b),
      l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l);
    n.setXYZ(b, x / l, y / l, z / l);
  }
  return g;
}
function paint(g, fn) {
  const p = g.attributes.position,
    col = new Float32Array(p.count * 3),
    c = new T.Color();
  for (let i = 0; i < p.count; i++) {
    fn(c, p.getX(i), p.getY(i), p.getZ(i));
    c.toArray(col, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(col, 3));
  return g;
}
const dark = new T.Color('#141920'),
  edge = new T.Color('#2b353f'),
  pale = new T.Color('#e9ebe8');
function flipper(s, a = 18, b = 24) {
  // long paddle: thick leading edge, thin trailing edge
  const g = new T.SphereGeometry(1, a, b),
    p = g.attributes.position,
    uv = g.attributes.uv,
    c0 = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      k = (1 - y) / 2,
      wide = (0.118 * (1 - 0.28 * k) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * k - 1), 5)), 0.5)) / Math.max(0.05, Math.sqrt(1 - y * y));
    c0.push(s * x);
    p.setXYZ(
      i,
      x * 0.03 * (1 + 0.5 * z) * (1 - 0.45 * k) + s * 0.05 * Math.sin(k * 2.7),
      -k * 0.7 + 0.06,
      z * wide - 0.13 * k * k + 0.02 * Math.sin(k * 5),
    );
    uv.setXY(i, uv.getX(i) * 0.3, uv.getY(i) * 0.5);
  }
  g.computeVertexNormals();
  let i = 0;
  return paint(g, (c, x, y, z) => {
    const o = c0[i++];
    c.copy(o > -0.12 ? dark : pale);
    if (o <= -0.12) c.lerp(dark, sm(0.52, 0.66, -y) * 0.8 + sm(0.055, 0.1, Math.abs(z + 0.13 * y * y)) * 0.6);
    else c.lerp(edge, sm(0.02, 0.1, z));
  });
}
function beakG() {
  // short, slim and hooked, dark brick red with a black tip
  const tip = new T.Color('#120d0c'),
    parts = [],
    mk = (r, len, drop, y, base, sy) => {
      const b = new T.Color(base),
        g = new T.SphereGeometry(1, 20, 16),
        q = g.attributes.position;
      for (let i = 0; i < q.count; i++) {
        const k = Math.max(0, q.getZ(i)),
          t = 1 - 0.62 * k * k;
        q.setXYZ(i, q.getX(i) * r * t, q.getY(i) * r * sy * t - drop * k * k * k, q.getZ(i) * len);
      }
      g.translate(0, y, 0.185);
      g.computeVertexNormals();
      return paint(g, (c, X, Y, Z) => c.copy(b).lerp(tip, sm(0.25, 0.8, (Z - 0.185) / len)));
    };
  parts.push(mk(0.038, 0.165, 0.028, 1.186, '#6e3324', 0.9));
  parts.push(mk(0.031, 0.135, 0.004, 1.16, '#87452f', 0.62));
  return parts;
}
const EY = 1.232,
  EA = 0.74;
function eyes(kind, d = 1) {
  // dark eye inside the white ring; "happy" is the eye closed, a pale curve
  const parts = [];
  for (const s of [-1, 1]) {
    const put = g => {
      g.rotateY(s * EA);
      g.translate(s * Math.sin(EA) * 0.186, 0, 0.03 + Math.cos(EA) * 0.186);
      parts.push(g);
    };
    if (kind === 'happy') {
      const g = new T.TorusGeometry(0.038, 0.0085, 8, 20, Math.PI);
      g.scale(1, 0.8, 1);
      g.translate(0, -0.012, 0.006);
      put(paint(g, c => c.set('#eef2f4')));
      continue;
    }
    const ring = new T.TorusGeometry(0.0375, 0.0105, (10 * d) | 0, (30 * d) | 0);
    ring.scale(0.96, 1.04, 0.8);
    ring.translate(0, 0, 0.001);
    put(paint(ring, c => c.set('#f3f5f4')));
    const e = new T.SphereGeometry(0.0345, (24 * d) | 0, (18 * d) | 0);
    e.scale(1, 1.04, 0.62);
    put(
      paint(e, (c, x, y) => {
        const r = Math.hypot(x, y);
        c.set('#4b2a18')
          .lerp(new T.Color('#050405'), 1 - sm(0.0165, 0.0195, r))
          .lerp(new T.Color('#0a0708'), sm(0.026, 0.031, r));
      }),
    );
    const h = new T.SphereGeometry(0.0068, 10, 8);
    h.scale(1, 1, 0.5);
    h.translate(-0.0095, 0.0125, 0.0185);
    put(paint(h, c => c.set('#ffffff')));
  }
  return mergeGeometries(parts);
}
// Cartoon extras, mostly put away: eyebrows, a wailing mouth, tears, crossed-out eyes, and the bones underneath.
const spotEye = (g, s, y = 0, out = 0) => {
  g.rotateY(s * EA);
  g.translate(s * Math.sin(EA) * (0.186 + out), y, 0.03 + Math.cos(EA) * (0.186 + out));
  return g;
};
const brow = s => paint(new T.CapsuleGeometry(0.0125, 0.062, 4, 10).rotateZ(Math.PI / 2), c => c.set('#f3f5f4'));
function knockout() {
  const P = [];
  for (const s of [-1, 1])
    for (const a of [-1, 1])
      P.push(paint(spotEye(new T.CapsuleGeometry(0.0105, 0.062, 4, 8).rotateZ((a * Math.PI) / 4), s, 0, 0.012), c => c.set('#f6f8f8')));
  return mergeGeometries(P);
}
function wail() {
  const g = new T.SphereGeometry(0.05, 20, 14).scale(0.86, 1, 0.5),
    t = new T.SphereGeometry(0.03, 14, 10).scale(1, 0.55, 0.5).translate(0, -0.022, 0.014);
  return mergeGeometries([paint(g, c => c.set('#3a0d10')), paint(t, c => c.set('#e2606a'))]);
}
const BONE = '#f3ecd9',
  bone = (r, l, x, y, z, rx = 0, rz = 0) => {
    const m = [new T.CapsuleGeometry(r, l, 4, 10)];
    for (const e of [-1, 1]) for (const d of [-1, 1]) m.push(new T.SphereGeometry(r * 1.35, 10, 8).translate(d * r * 0.8, e * (l / 2 + r * 0.4), 0));
    return paint(
      mergeGeometries(m.map(g => (g.index ? g.toNonIndexed() : g)))
        .rotateX(rx)
        .rotateZ(rz)
        .translate(x, y, z),
      c => c.set(BONE),
    );
  };
function skelBody() {
  const P = [];
  for (let i = 0; i < 7; i++)
    P.push(
      paint(
        new T.SphereGeometry(0.05, 12, 8)
          .scale(1.1, 0.62, 1)
          .translate(0, 0.28 + i * 0.1, -0.1 + 0.06 * Math.sin(i * 0.5))
          .toNonIndexed(),
        c => c.set(BONE),
      ),
    );
  for (let i = 0; i < 5; i++) {
    const r = [0.17, 0.23, 0.25, 0.23, 0.17][i];
    P.push(
      paint(
        new T.TorusGeometry(r, 0.022, 8, 26, Math.PI * 1.72)
          .rotateZ(Math.PI * 1.64)
          .rotateX(Math.PI / 2)
          .scale(1, 1, 0.82)
          .translate(0, 0.42 + i * 0.095, 0.07)
          .toNonIndexed(),
        c => c.set(BONE),
      ),
    );
  }
  P.push(paint(new T.TorusGeometry(0.13, 0.038, 10, 22).rotateX(1.25).translate(0, 0.25, -0.03).toNonIndexed(), c => c.set(BONE)));
  for (const s of [-1, 1]) P.push(bone(0.026, 0.15, s * 0.14, 0.13, 0.05, 0.2, s * 0.12), bone(0.024, 0.2, s * 0.15, 0.025, 0.12, Math.PI / 2));
  return mergeGeometries(P);
}
function skelHead() {
  const g = new T.SphereGeometry(0.185, 28, 22),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) < -0.05) p.setX(i, p.getX(i) * 0.82);
  g.computeVertexNormals();
  const P = [paint(g.translate(0, 0.16, 0.02).toNonIndexed(), c => c.set(BONE))];
  for (const s of [-1, 1])
    P.push(paint(spotEye(new T.SphereGeometry(0.062, 18, 14).scale(1, 1.06, 0.4), s, EY - NECK * H, -0.004).toNonIndexed(), c => c.set('#1a1412')));
  for (const [r, y, l] of [
    [0.04, 0.165, 0.17],
    [0.032, 0.125, 0.13],
  ])
    P.push(
      paint(
        new T.ConeGeometry(r, l, 14)
          .rotateX(Math.PI / 2)
          .translate(0, y, 0.25)
          .toNonIndexed(),
        c => c.set('#d8c9a4'),
      ),
    );
  return mergeGeometries(P);
}
function skelArm() {
  return mergeGeometries([
    bone(0.024, 0.2, 0, -0.12, 0),
    bone(0.021, 0.18, 0, -0.37, -0.02, 0.15),
    ...[-1, 0, 1].map(i => bone(0.013, 0.09, i * 0.032, -0.55, -0.05, 0.25, i * 0.25)),
  ]);
}
function headGloss() {
  const g = mergeGeometries(beakG());
  g.translate(0, -NECK * H, 0);
  // the end inside the head stays short, or a long beak would come out of the back
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getZ(i) < 0.185) p.setZ(i, 0.185 - (0.185 - p.getZ(i)) * 0.12);
  return g;
}

// ---- hats: each one is a single painted shape sitting on the head ------------------
const TOP = 0.372;
function hat(id, ci) {
  // every hat is made in its owner's colour
  if (!id || id === 'none') return null;
  if (HAT_IDS.includes(id)) return newHat(id, ci);
  if (HAT2.includes(id)) return dripHat(id, ci);
  const parts = [],
    add = (g, col, x = 0, y = 0, z = 0.03) => {
      g.translate(x, y, z);
      parts.push(paint(g, typeof col === 'function' ? col : c => c.set(col)));
    };
  const M = new T.Color(COLORS[ci]),
    W = new T.Color('#f4f1ea'),
    mix = (o, k) => M.clone().lerp(new T.Color(o), k),
    deep = mix('#05070c', 0.45),
    night = mix('#07080c', 0.82),
    light = mix('#ffffff', 0.35),
    gold = '#c9952e';
  const dome = (r, sy, y0) => {
      const g = new T.SphereGeometry(r, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2);
      g.scale(1, sy, 1);
      g.translate(0, y0, 0);
      return g;
    },
    tor = (r, t) => new T.TorusGeometry(r, t, 12, 40).rotateX(Math.PI / 2);
  const pom = r => {
    const g = new T.SphereGeometry(r, 22, 16),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / r,
        y = p.getY(i) / r,
        z = p.getZ(i) / r,
        k = 1 + 0.13 * Math.sin(x * 11 + 1) * Math.sin(y * 12) * Math.sin(z * 10 + 2) + 0.07 * Math.sin(x * 23 + z * 19);
      p.setXYZ(i, x * r * k, y * r * k, z * r * k);
    }
    g.computeVertexNormals();
    return g;
  };
  if (id === 'beanie') {
    add(dome(0.196, 0.98, 0.235), (c, x, y) => c.copy(Math.sin(y * 62) > 0.55 ? W : M));
    add(tor(0.19, 0.031).scale(1, 1.45, 1), deep, 0, 0.24);
    add(pom(0.052), W, 0, 0.458);
  }
  if (id === 'santa') {
    const g = new T.ConeGeometry(0.185, 0.36, 30, 14),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = (p.getY(i) + 0.18) / 0.36,
        f = 1 + 0.05 * Math.sin(k * 16) * (1 - k);
      p.setX(i, p.getX(i) * f + 0.2 * k * k);
      p.setZ(i, p.getZ(i) * f);
      p.setY(i, p.getY(i) - 0.1 * k * k * k);
    }
    g.computeVertexNormals();
    add(g, M, 0, 0.43);
    add(tor(0.186, 0.042), W, 0, 0.255);
    add(pom(0.052), W, 0.205, 0.515);
  }
  if (id === 'bow') {
    for (const s of [-1, 1]) {
      const g = new T.SphereGeometry(0.085, 20, 14),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const k = Math.abs(p.getX(i)) / 0.085,
          q = s * p.getX(i) < 0 ? 1 - 0.55 * k : 1;
        p.setY(i, p.getY(i) * 0.8 * q);
        p.setZ(i, p.getZ(i) * 0.42 * q);
      }
      g.computeVertexNormals();
      g.rotateZ(s * 0.32);
      add(g, (c, x, y) => c.copy(M).lerp(deep, 0.5 * Math.max(0, Math.sin(y * 160)) ** 6), s * 0.083, 0.378, 0.07);
    }
    add(new T.SphereGeometry(0.031, 14, 12), deep, 0, 0.372, 0.092);
  }
  if (id === 'party') {
    add(new T.ConeGeometry(0.115, 0.33, 30, 24), (c, x, y) => c.copy(Math.sin(y * 52) > 0.1 ? M : W), 0, 0.485);
    add(pom(0.04), W, 0, 0.652);
  }
  if (id === 'prop') {
    add(dome(0.194, 0.8, 0.245), (c, x, y, z) => c.copy(Math.floor((Math.atan2(z - 0.03, x) / Math.PI + 1) * 3 + 0.001) % 2 ? M : W));
    add(new T.CylinderGeometry(0.19, 0.2, 0.018, 28, 1).scale(1, 1, 0.8), deep, 0, 0.25, 0.14);
    add(new T.CylinderGeometry(0.009, 0.009, 0.07, 8), '#8a8f96', 0, 0.43);
  }
  if (id === 'phones') {
    add(new T.TorusGeometry(0.205, 0.018, 10, 34, Math.PI), '#202329', 0, 0.19);
    for (const s of [-1, 1]) {
      const g = new T.CylinderGeometry(0.07, 0.064, 0.05, 26);
      g.rotateZ((Math.PI / 2) * -s);
      add(g, M, s * 0.205, 0.19);
      const q = new T.TorusGeometry(0.052, 0.017, 10, 26).rotateY(Math.PI / 2);
      add(q, '#17191e', s * 0.185, 0.19);
    }
  }
  if (id === 'top') {
    add(new T.CylinderGeometry(0.225, 0.225, 0.016, 40), night, 0, 0.3);
    add(new T.TorusGeometry(0.225, 0.009, 8, 44).rotateX(Math.PI / 2), night, 0, 0.3);
    add(new T.CylinderGeometry(0.152, 0.134, 0.25, 40), night, 0, 0.43);
    add(new T.CylinderGeometry(0.1405, 0.1375, 0.055, 40), M, 0, 0.34);
  }
  if (id === 'viking') {
    add(dome(0.198, 0.85, 0.24), mix('#8f979f', 0.35));
    add(tor(0.195, 0.021), gold, 0, 0.245);
    const strap = new T.TorusGeometry(0.2, 0.013, 8, 30, Math.PI).scale(1, 0.86, 1).rotateY(Math.PI / 2);
    add(strap, gold, 0, 0.24);
    for (const s of [-1, 1]) {
      const g = new T.ConeGeometry(0.045, 0.22, 16, 10),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const k = (p.getY(i) + 0.11) / 0.22;
        p.setX(i, p.getX(i) + s * -0.09 * k * k);
      }
      g.computeVertexNormals();
      g.rotateZ(-s * 0.85);
      add(g, '#e6d8b8', s * 0.24, 0.345);
    }
  }
  if (id === 'crown') {
    add(new T.CylinderGeometry(0.155, 0.145, 0.07, 36, 1), gold, 0, 0.345);
    add(dome(0.142, 0.55, 0.355), M);
    for (let n = 0; n < 6; n++) {
      const a = (n / 6) * 6.283;
      add(new T.ConeGeometry(0.042, 0.11, 10), gold, Math.cos(a) * 0.137, 0.42, 0.03 + Math.sin(a) * 0.137);
      add(new T.SphereGeometry(0.019, 12, 10), light, Math.cos(a) * 0.137, 0.482, 0.03 + Math.sin(a) * 0.137);
    }
  }
  if (id === 'chef') {
    add(new T.CylinderGeometry(0.185, 0.19, 0.15, 36), (c, x, y) => c.copy(y < 0.285 ? M : W), 0, 0.3);
    for (let n = 0; n < 7; n++) {
      const a = (n / 7) * 6.283;
      add(new T.SphereGeometry(0.105, 18, 14), W, Math.cos(a) * 0.125, 0.44 + 0.015 * Math.sin(n * 2), 0.03 + Math.sin(a) * 0.125);
    }
    add(new T.SphereGeometry(0.15, 20, 16), W, 0, 0.48);
  }
  if (id === 'cowboy') {
    const brim = new T.CylinderGeometry(0.33, 0.33, 0.016, 44, 1),
      p = brim.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / 0.33;
      p.setY(i, p.getY(i) + 0.13 * x * x * x * x + 0.03 * Math.abs(x));
      p.setX(i, p.getX(i) * 0.92);
    }
    brim.computeVertexNormals();
    const hide = mix('#6b4323', 0.62);
    add(brim, hide, 0, 0.27);
    const cr = new T.CylinderGeometry(0.13, 0.175, 0.2, 36, 6),
      q = cr.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const k = (q.getY(i) + 0.1) / 0.2;
      q.setY(i, q.getY(i) - 0.05 * k * Math.exp(-((q.getX(i) / 0.05) ** 2)));
      q.setX(i, q.getX(i) * (1 - 0.12 * k));
    }
    cr.computeVertexNormals();
    add(cr, hide, 0, 0.37);
    add(new T.CylinderGeometry(0.168, 0.176, 0.04, 36, 1, true), M, 0, 0.3);
    add(new T.SphereGeometry(0.022, 12, 8), gold, 0, 0.305, 0.205);
  }
  if (id === 'pirate') {
    const brim = new T.CylinderGeometry(0.3, 0.3, 0.018, 48, 1),
      p = brim.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i)),
        e = Math.hypot(p.getX(i), p.getZ(i)) / 0.3;
      p.setY(i, p.getY(i) + e * e * (0.075 + 0.085 * Math.cos(3 * a - Math.PI / 2 + Math.PI)));
    }
    brim.computeVertexNormals();
    add(brim, (c, x, y, z) => c.copy(Math.hypot(x, z - 0.03) > 0.275 ? M : night), 0, 0.27);
    add(dome(0.18, 0.85, 0.27), night);
    add(new T.SphereGeometry(0.045, 16, 12).scale(1, 0.95, 0.4), W, 0, 0.345, 0.2);
    for (const s of [-1, 1]) {
      add(new T.SphereGeometry(0.0115, 8, 8), '#0a0a0c', s * 0.017, 0.35, 0.219);
      add(new T.CylinderGeometry(0.009, 0.009, 0.13, 6).rotateZ(s * 0.95), W, 0, 0.305, 0.205);
    }
  }
  if (id === 'wizard') {
    const g = new T.ConeGeometry(0.17, 0.5, 34, 18),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = (p.getY(i) + 0.25) / 0.5;
      p.setX(i, p.getX(i) * (1 + 0.05 * Math.sin(k * 24)) - 0.13 * k * k * k);
      p.setZ(i, p.getZ(i) * (1 + 0.05 * Math.sin(k * 24)) - 0.05 * k * k);
    }
    g.computeVertexNormals();
    const robe = mix('#0b0a26', 0.5);
    add(g, robe, 0, 0.5);
    add(new T.CylinderGeometry(0.3, 0.31, 0.016, 44), robe, 0, 0.262);
    add(new T.CylinderGeometry(0.163, 0.172, 0.045, 34, 1, true), gold, 0, 0.292);
    for (let n = 0; n < 9; n++) {
      const a = n * 2.4,
        h = 0.36 + n * 0.032,
        q = 0.172 * (1 - (h - 0.25) / 0.5) + 0.006;
      add(new T.OctahedronGeometry(0.017), '#ffe27a', Math.cos(a) * q - 0.13 * ((h - 0.25) / 0.5) ** 3, h, 0.03 + Math.sin(a) * q);
    }
  }
  if (id === 'shark') {
    const skin = mix('#5d7384', 0.55),
      g = new T.SphereGeometry(0.235, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.56),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i) / 0.235;
      p.setZ(i, p.getZ(i) * (z > 0 ? 1.28 : 1.1));
      p.setY(i, p.getY(i) * (0.98 - 0.2 * Math.max(0, z)));
    }
    g.computeVertexNormals();
    add(g, skin, 0, 0.235);
    const fin = new T.ConeGeometry(0.085, 0.2, 4).scale(0.25, 1, 1);
    fin.rotateX(-0.45);
    add(fin, skin, 0, 0.52, -0.05);
    for (const s of [-1, 1]) {
      add(new T.SphereGeometry(0.03, 14, 10), W, s * 0.165, 0.345, 0.15);
      add(new T.SphereGeometry(0.016, 10, 8), '#0a0a0c', s * 0.181, 0.35, 0.17);
    }
    for (let n = 0; n < 15; n++) {
      const a = -0.35 + (n / 14) * 3.84;
      add(
        new T.ConeGeometry(0.021, 0.062, 6).rotateX(Math.PI),
        '#ffffff',
        Math.cos(a) * 0.218,
        0.178,
        0.03 + Math.sin(a) * (Math.sin(a) > 0 ? 0.285 : 0.24),
      );
    }
  }
  if (id === 'halo') {
    add(new T.TorusGeometry(0.17, 0.024, 14, 48).rotateX(Math.PI / 2).rotateZ(0.1), '#ffd96b', 0, 0.56);
    add(new T.TorusGeometry(0.17, 0.012, 8, 48).rotateX(Math.PI / 2).rotateZ(0.1), light, 0, 0.572);
  }
  if (id === 'duck') {
    const y = '#ffd02e';
    add(new T.SphereGeometry(0.125, 26, 18).scale(1, 0.78, 1.2), y, 0, 0.4, 0.02);
    const tail = new T.ConeGeometry(0.05, 0.11, 14).rotateX(-0.9);
    add(tail, y, 0, 0.46, -0.13);
    add(new T.SphereGeometry(0.083, 24, 18), y, 0, 0.545, 0.1);
    add(new T.SphereGeometry(0.034, 16, 10).scale(1.15, 0.45, 1.3), '#ff7a1c', 0, 0.532, 0.19);
    for (const s of [-1, 1]) {
      add(new T.SphereGeometry(0.0145, 10, 8), '#0a0a0c', s * 0.04, 0.568, 0.166);
      add(new T.SphereGeometry(0.055, 16, 12).scale(0.35, 0.7, 1.15), '#f2b90f', s * 0.118, 0.415, 0.0);
    }
    add(tor(0.128, 0.02), M, 0, 0.345, 0.02);
  }
  if (id === 'cake') {
    add(new T.CylinderGeometry(0.175, 0.175, 0.13, 40, 6), (c, x, y) => c.copy(y > 0.335 && y < 0.36 ? W : M), 0, 0.345);
    add(new T.CylinderGeometry(0.18, 0.18, 0.02, 40), W, 0, 0.415);
    add(new T.CylinderGeometry(0.112, 0.112, 0.095, 34, 4), mix('#ffffff', 0.55), 0, 0.47);
    for (let n = 0; n < 10; n++)
      add(new T.SphereGeometry(0.02, 12, 8), W, Math.cos(n * 0.628) * 0.17, 0.405 - (n % 2) * 0.022, 0.03 + Math.sin(n * 0.628) * 0.17);
    for (let n = 0; n < 5; n++) {
      const x = Math.cos(n * 1.257) * 0.07,
        z = 0.03 + Math.sin(n * 1.257) * 0.07;
      add(new T.CylinderGeometry(0.009, 0.009, 0.085, 8), n % 2 ? '#58c7ff' : '#ff6fa5', x, 0.56, z);
      add(new T.SphereGeometry(0.015, 10, 8).scale(0.8, 1.5, 0.8), '#ffc53a', x, 0.62, z);
    }
  }
  if (id === 'cactus') {
    const rib = (g, r) => {
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const a = Math.atan2(p.getZ(i), p.getX(i)),
            k = 1 + 0.1 * Math.cos(a * 9);
          p.setX(i, p.getX(i) * k);
          p.setZ(i, p.getZ(i) * k);
        }
        g.computeVertexNormals();
        return g;
      },
      leaf = '#2f8f4a';
    add(new T.CylinderGeometry(0.15, 0.115, 0.12, 30), M, 0, 0.345);
    add(tor(0.15, 0.018), light, 0, 0.405);
    add(rib(new T.CapsuleGeometry(0.075, 0.2, 8, 36)), leaf, 0, 0.53);
    for (const s of [-1, 1]) {
      add(new T.CapsuleGeometry(0.032, 0.07, 6, 16).rotateZ(1.571), leaf, s * 0.1, 0.5 + s * 0.035);
      add(new T.CapsuleGeometry(0.034, 0.08, 6, 16), leaf, s * 0.145, 0.555 + s * 0.035);
    }
    for (let n = 0; n < 5; n++)
      add(new T.SphereGeometry(0.024, 10, 8), '#ff7ab8', Math.cos(n * 1.257) * 0.027, 0.71, 0.03 + Math.sin(n * 1.257) * 0.027);
    add(new T.SphereGeometry(0.018, 10, 8), '#ffd83d', 0, 0.722);
  }
  if (id === 'ufo') {
    add(new T.SphereGeometry(0.21, 40, 16).scale(1, 0.24, 1), '#aab4bd', 0, 0.56);
    add(new T.SphereGeometry(0.1, 28, 18).scale(1, 0.95, 1), light, 0, 0.6);
    add(new T.CylinderGeometry(0.075, 0.12, 0.04, 30), M, 0, 0.51);
    for (let n = 0; n < 8; n++)
      add(new T.SphereGeometry(0.021, 12, 8), n % 2 ? '#fff27a' : M, Math.cos(n * 0.785) * 0.188, 0.562, 0.03 + Math.sin(n * 0.785) * 0.188);
    add(new T.CylinderGeometry(0.006, 0.006, 0.09, 6), '#5d666e', 0, 0.72);
    add(new T.SphereGeometry(0.018, 12, 8), '#ff4d4d', 0, 0.77);
  }
  if (!parts.length) return null; // something from a newer version of the game
  const g = weld(parts);
  if (id !== 'phones') {
    g.translate(0, -0.24, 0);
    g.rotateX(-0.13);
    g.translate(
      0,
      0.24 +
        ({
          beanie: 0.052,
          santa: 0.052,
          prop: 0.05,
          viking: 0.045,
          crown: -0.012,
          bow: -0.01,
          chef: 0.02,
          cowboy: 0.035,
          pirate: 0.035,
          wizard: 0.035,
          shark: 0.01,
        }[id] || 0),
      -0.008,
    );
  }
  return g;
}
const weld = P => mergeGeometries(P.some(g => !g.index) ? P.map(g => (g.index ? g.toNonIndexed() : g)) : P);
// Gear is worn on the face or the back.
// How far forward the belly is at x, y: the same sums as in skin(), for things that lie flat on it.
export function bellyAt(x, y) {
  const t = y / H,
    r = Math.max(0.002, curve(RAD, t)),
    k = Math.sqrt(Math.max(0, 1 - (x / (r * 1.02)) ** 2)),
    belly = 1 + 0.1 * sm(0.03, 0.22, t) * (1 - sm(0.45, 0.68, t)) * k,
    keel = 1 + 0.025 * sm(0.35, 0.55, t) * (1 - sm(0.6, 0.7, t)) * k ** 8;
  return curve(FWD, t) + k * r * belly * keel * 0.97;
}
export const girth = y => curve(RAD, y / H),
  front = y => curve(FWD, y / H) + girth(y);
function gear(id, ci) {
  if (!id || id === 'none') return null;
  if (BACK_IDS.includes(id)) return newBack(id, ci, girth);
  if (BACK2.includes(id)) return dripBack(id, ci, girth);
  const parts = [],
    add = (g, col, x = 0, y = 0, z = 0) => {
      g.translate(x, y, z);
      parts.push(paint(g, typeof col === 'function' ? col : c => c.set(col)));
    },
    M = new T.Color(COLORS[ci]),
    W = new T.Color('#f6f4ee'),
    mix = (o, k) => M.clone().lerp(new T.Color(o), k),
    deep = mix('#05070c', 0.5),
    can = (r1, r2, h, ...a) => new T.CylinderGeometry(r1, r2, h, 26, ...a);
  if (id === 'shades') {
    for (const s of [-1, 1]) {
      const f = new T.TorusGeometry(0.06, 0.0125, 10, 30),
        l = new T.SphereGeometry(0.06, 22, 14).scale(1, 1, 0.3);
      for (const g of [f, l]) {
        g.scale(1.12, 0.95, 1);
        g.rotateY(s * 0.68);
        g.translate(s * 0.127, 0.19, 0.188);
      }
      add(f, M);
      add(l, '#07080b');
      const arm = new T.BoxGeometry(0.012, 0.016, 0.2);
      arm.rotateY(s * 0.12);
      add(arm, M, s * 0.2, 0.2, 0.06);
    }
    const br = new T.TorusGeometry(0.062, 0.011, 8, 16, Math.PI);
    add(br, M, 0, 0.185, 0.232);
  }
  if (id === 'pack') {
    const b = new RoundedBoxGeometry(0.4, 0.46, 0.22, 4, 0.08);
    add(b, M, 0, 0.62, -0.43);
    add(new RoundedBoxGeometry(0.3, 0.2, 0.1, 3, 0.04), deep, 0, 0.52, -0.56);
    add(new RoundedBoxGeometry(0.42, 0.13, 0.24, 3, 0.06), mix('#fff', 0.25), 0, 0.82, -0.43);
    add(new T.SphereGeometry(0.022, 10, 8), '#d9b24a', 0, 0.56, -0.615);
    for (const s of [-1, 1]) {
      const st = new T.TorusGeometry(0.24, 0.024, 8, 26, Math.PI * 1.1);
      st.rotateY(Math.PI / 2);
      st.rotateX(-0.1);
      add(st, deep, s * 0.2, 0.73, -0.14);
    }
  }
  if (id === 'cape') {
    const U = 26,
      V = 16,
      g = new T.PlaneGeometry(1, 1, U, V),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) * 2,
        v = 0.5 - p.getY(i),
        h = 0.97 - v * 0.88,
        a = u * (1.12 + 0.25 * v),
        q = Math.max(0.235 + 0.3 * Math.pow(v, 0.55), girth(h / 0.95) + 0.05) + 0.035 * (1 + Math.sin(u * 13)) * v; // never inside its owner
      p.setXYZ(i, Math.sin(a) * q, h, -Math.cos(a) * q * 1.02 - 0.01);
    }
    g.computeVertexNormals();
    add(g, (c, x, y) => c.copy(M).lerp(W, y < 0.14 ? 0.8 : 0));
    add(new T.TorusGeometry(0.235, 0.03, 8, 34).rotateX(Math.PI / 2), mix('#fff', 0.3), 0, 0.965);
  }
  if (id === 'shell') {
    const g = new T.SphereGeometry(0.42, 84, 60),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i);
      p.setXYZ(i, p.getX(i) * 0.93, p.getY(i) * 1.02, z > 0 ? z * 0.1 : z * 0.72);
    }
    g.computeVertexNormals();
    add(
      g,
      (c, x, y, z) => {
        const a = Math.atan2(y - 0.56, x),
          r = Math.hypot(x, y - 0.56),
          seam = r < 0.17 ? Math.abs(r - 0.16) < 0.012 : Math.abs(Math.sin(a * 3)) < 0.07 || Math.abs(r - 0.33) < 0.014;
        c.copy(seam ? deep : M).lerp(W, seam ? 0 : 0.12 * (r < 0.16 ? 1 : 0));
      },
      0,
      0.56,
      -0.24,
    );
    add(new T.TorusGeometry(0.4, 0.04, 12, 46).scale(0.95, 1.03, 1), '#e9dcae', 0, 0.56, -0.225);
  }
  if (id === 'jet') {
    for (const s of [-1, 1]) {
      add(can(0.1, 0.1, 0.4), M, s * 0.125, 0.62, -0.44);
      add(new T.SphereGeometry(0.1, 22, 12, 0, 6.2832, 0, 1.5708).scale(1, 1.25, 1), W, s * 0.125, 0.82, -0.44);
      add(can(0.06, 0.1, 0.09), '#4b5058', s * 0.125, 0.375, -0.44);
      add(can(0.103, 0.103, 0.035), W, s * 0.125, 0.52, -0.44);
    }
    add(new RoundedBoxGeometry(0.14, 0.26, 0.12, 3, 0.03), '#3a3f47', 0, 0.62, -0.42);
    add(new T.SphereGeometry(0.03, 12, 10), '#ffd23f', 0, 0.68, -0.485);
  }
  if (id === 'tube') {
    add(
      new T.TorusGeometry(0.47, 0.105, 18, 60).rotateX(Math.PI / 2),
      (c, x, y, z) => c.copy(Math.floor(((Math.atan2(z, x) / Math.PI + 1) * 4) % 8) % 2 ? W : M),
      0,
      0.42,
      0,
    );
  }
  if (id === 'fish') {
    // nearly as big as its owner, slung over the back
    const lay = g => g.rotateZ(0.95).translate(0, 0.62, -0.4),
      scale = mix('#9fc3d6', 0.35),
      body = new T.SphereGeometry(1, 34, 22).scale(0.15, 0.4, 0.1),
      pale = W;
    add(lay(body), (c, x, y, z) => c.copy(scale).lerp(pale, Math.sin(x * 60) * Math.sin(y * 60) > 0.35 ? 0.35 : 0));
    for (const s of [-1, 1])
      add(
        lay(
          new T.ConeGeometry(0.085, 0.2, 16)
            .scale(1, 1, 0.3)
            .rotateZ(Math.PI + s * 0.5)
            .translate(s * 0.06, -0.46, 0),
        ),
        deep,
      );
    add(lay(new T.ConeGeometry(0.07, 0.2, 14).scale(1, 1, 0.25).rotateZ(-1.2).translate(0.16, 0.02, 0)), deep);
    for (const s of [-1, 1]) {
      add(lay(new T.SphereGeometry(0.032, 14, 10).translate(-0.045, 0.25, s * 0.075)), W);
      add(lay(new T.SphereGeometry(0.018, 10, 8).translate(-0.045, 0.25, s * 0.099)), '#0a0a0c');
    }
  }
  if (id === 'wings') {
    for (const s of [-1, 1])
      for (let row = 0; row < 2; row++)
        for (let n = 0; n < 7; n++) {
          const L = (row ? 0.34 : 0.56) * (1 - n * 0.075),
            g = new T.SphereGeometry(1, 12, 10).scale(0.055, L / 2, 0.016);
          g.translate(0, -L / 2, 0);
          g.rotateZ(s * (2.15 - n * 0.235));
          add(g, (c, x, y) => c.copy(W).lerp(M, row ? 0.55 : 0.12), s * (0.09 + n * 0.012), 0.86 - n * 0.012, -0.37 - row * 0.022);
        }
  }
  return parts.length ? weld(parts) : null;
}
const propeller = ci => {
  const g = new T.SphereGeometry(1, 14, 8);
  g.scale(0.17, 0.008, 0.03);
  return paint(g, c => c.set(COLORS[ci]).lerp(new T.Color('#fff'), 0.25));
};
function swimRing(col) {
  const g = new T.TorusGeometry(0.4, 0.125, 14, 44);
  g.rotateX(Math.PI / 2);
  const a = new T.Color(col),
    w = new T.Color('#fffaf0');
  return paint(g, (c, x, y, z) => c.copy(Math.sin(Math.atan2(z, x) * 5) > 0 ? a : w));
}
function star() {
  const s = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.035 : 0.08,
      a = (i / 10) * 6.283 + Math.PI / 2;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  return new T.ShapeGeometry(s);
}
// One foot, standing on its own spot. s: which side, -1 or 1
export function foot(s) {
  const parts = [],
    pad = new T.SphereGeometry(1, 14, 10),
    p = pad.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 0.085, Math.max(-0.01, p.getY(i) * 0.05), p.getZ(i) * 0.11);
  pad.translate(0, 0.014, 0);
  pad.computeVertexNormals();
  parts.push(paint(pad, c => c.set('#a87a6c')));
  for (const [a, l] of [
    [-0.36, 0.17],
    [0, 0.205],
    [0.36, 0.17],
  ]) {
    const toe = new T.CapsuleGeometry(0.024, l, 4, 8);
    toe.rotateX(Math.PI / 2);
    toe.scale(1, 0.75, 1);
    toe.translate(0, 0.017, l / 2 + 0.04);
    toe.rotateY(a + s * 0.1);
    parts.push(paint(toe, (c, x, y, z) => c.set('#c0907f').lerp(new T.Color('#5a3f39'), sm(0.03, 0, y) * 0.6)));
    const claw = new T.ConeGeometry(0.013, 0.06, 6);
    claw.rotateX(Math.PI / 2 + 0.3);
    claw.translate(0, 0.014, l + 0.085);
    claw.rotateY(a + s * 0.1);
    parts.push(paint(claw, c => c.set('#1b1615')));
  }
  return mergeGeometries(parts);
}
export function tailOf() {
  const tail = new T.ConeGeometry(0.1, 0.34, 12);
  tail.scale(1, 1, 0.32);
  tail.rotateX(-2.2);
  tail.translate(0, 0.1, -0.37);
  return paint(tail, c => c.copy(dark));
}
const TALL = [
  'cone',
  'wizard',
  'party',
  'chef',
  'top',
  'cactus',
  'cake',
  'freeze',
  'plunger',
  'lights',
  'driver',
  'octo',
  'santa',
  'ufo',
  'antlers',
  'space',
];
const pair = (id, ci) =>
  mergeGeometries(
    [
      ...[-1, 1].map(s =>
        shoe(id, ci, s)
          .scale(...Array(3).fill(id === 'clown' ? 1.04 : 1.2))
          .translate(s * 0.155, 0, 0.1),
      ),
      tailOf(),
    ].map(g => (g.deleteAttribute('uv'), g)),
  );
const feet = () => mergeGeometries([...[-1, 1].map(s => foot(s).translate(s * 0.15, 0, 0.14)), tailOf()]);
function knit(pat) {
  const n = 128,
    d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const u = (x % 16) / 16,
        v = ((y + Math.abs(u - 0.5) * 18) % 10) / 10,
        k =
          120 +
          130 * Math.pow(Math.sin(v * Math.PI), 0.7) * (0.45 + 0.55 * Math.abs(Math.sin(u * Math.PI * 2))) +
          ((Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1) * 14;
      const i = (y * n + x) * 4;
      const X = x / n,
        Y = y / n,
        lit =
          pat === 'stripe'
            ? Math.floor(X * 4) % 2
            : pat === 'dots'
              ? Math.hypot(((X * 4) % 1) - 0.5, ((Y * 2) % 1) - 0.5) < 0.27
              : pat === 'check'
                ? (Math.floor(X * 4) + Math.floor(Y * 2)) % 2
                : pat === 'zig'
                  ? (Y * 3 + Math.abs(((X * 4) % 1) - 0.5) * 1.4) % 1 < 0.42
                  : pat === 'candy'
                    ? (X * 3 + Y * 2) % 1 < 0.45
                    : pat === 'race'
                      ? Math.abs(((Y * 2) % 1) - 0.5) < 0.2
                      : 0;
      d[i] = d[i + 1] = d[i + 2] = Math.min(255, k);
      d[i + 3] = lit ? 0 : 255;
    }
  const t = new T.DataTexture(d, n, n);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(7, 1);
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
function scarf(d = 1) {
  const wrap = new T.TorusGeometry(0.205, 0.06, (12 * d) | 0, (36 * d) | 0);
  {
    const p = wrap.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        a = Math.atan2(y, x),
        f = 1 + 0.05 * Math.sin(a * 5 + p.getZ(i) * 30);
      p.setXYZ(i, x * f, y * f, p.getZ(i) * 1.45 + 0.012 * Math.sin(a * 3));
    }
  }
  wrap.rotateX(Math.PI / 2);
  wrap.translate(0, 1.045, 0.0);
  const parts = [wrap],
    tail = (l, x, tilt, z) => {
      const g = new T.BoxGeometry(0.125, l, 0.032, 4, 8, 1),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const k = 0.5 - p.getY(i) / l;
        const t = (1.02 - k * l) / H,
          r = curve(RAD, t);
        p.setZ(
          i,
          p.getZ(i) +
            curve(FWD, t) +
            r * 0.97 * (1 + 0.1 * (1 - sm(0.45, 0.68, t))) * Math.cos(Math.min(1, x / r)) +
            0.034 +
            0.008 * Math.sin(k * 9 + x * 20),
        );
        p.setX(i, p.getX(i) * (1 + 0.12 * k));
      }
      g.rotateZ(tilt);
      g.translate(x, 1.02 - l / 2, z);
      parts.push(g);
      if (d === 1)
        for (let n = 0; n < 6; n++) {
          const f = new T.CylinderGeometry(0.007, 0.009, 0.07, 5);
          const te = (1.0 - l) / H;
          f.translate((n - 2.5) * 0.023, -l / 2 - 0.03, curve(FWD, te) + curve(RAD, te) * 1.04 + 0.04);
          f.rotateZ(tilt);
          f.translate(x, 1.02 - l / 2, z);
          parts.push(f);
        }
    };
  tail(0.36, 0.1, 0.14, 0);
  tail(0.25, 0.03, -0.1, 0.012);
  const g = mergeGeometries(parts);
  g.computeVertexNormals();
  return g;
}
let K;
// Clear in the middle, bright round the edge, like a real glass bowl
function glass() {
  const m = new T.MeshStandardMaterial({ color: '#d8f1ff', transparent: true, opacity: 1, roughness: 0.04, envMapIntensity: 1.6, depthWrite: false });
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'float gv = 1. - saturate(dot(normal, normalize(vViewPosition))); diffuseColor.a = .07 + .8 * pow(gv, 2.6) + .9 * smoothstep(.93, .97, dot(normal, normalize(vec3(-.45, .55, .7))));\n outgoingLight += .35 * pow(gv, 3.);\n#include <opaque_fragment>',
    );
  };
  return m;
}
function rim(m, k) {
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${k};\n#include <opaque_fragment>`,
    );
  };
  return m;
}
function kit() {
  if (K) return K;
  const sc = tex('skin_c', 1),
    sn = tex('skin_n'),
    g2 = g => {
      g.translate(0, -NECK * H, 0);
      return g;
    },
    stoneN = tex('ice_n');
  K = {
    body: { hi: skin(0, NECK + 0.035, 44, 44), lo: skin(0, NECK + 0.035, 20, 22) },
    head: { hi: g2(skin(NECK - 0.035, 1, 28, 38)), lo: g2(skin(NECK - 0.035, 1, 15, 22)) },
    hg: headGloss(),
    feet: feet(),
    fl: [-1, 1].map(n => ({ hi: flipper(n), lo: flipper(n, 8, 10) })),
    scarf: { hi: scarf(), lo: scarf(0.55) },
    eye: { hi: eyes(), lo: eyes('', 0.5) },
    happy: eyes('happy'),
    prop: {},
    star: star(),
    rings: {},
    hats: {},
    gear: {},
    pats: {},
    sheet: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: T.DoubleSide }),
    mstar: new T.MeshBasicMaterial({ color: '#ffd83d', side: T.DoubleSide, toneMapped: false }),
    ring: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.28 }),
    cloth: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }),
    wool: rim(new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, bumpMap: knit('solid'), bumpScale: 2.6 }), '.7'),
    yarn: rim(new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: T.DoubleSide }), '.6'),
    ball: new T.IcosahedronGeometry(0.36, 4),
    skin: soft(rim(new T.MeshStandardMaterial({ map: sc, normalMap: sn, normalScale: new T.Vector2(0.55, 0.55), roughness: 0.6 }), '1.1')),
    wing: rim(
      new T.MeshStandardMaterial({ vertexColors: true, normalMap: sn, normalScale: new T.Vector2(0.45, 0.45), roughness: 0.55, side: T.DoubleSide }),
      '.8',
    ),
    gloss: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.16 }),
    foot: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }),
    ghost: new T.MeshStandardMaterial({
      color: '#bff2ff',
      emissive: '#5fd4ff',
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.34,
      roughness: 0.2,
      depthWrite: false,
    }),
    coal: new T.MeshStandardMaterial({ color: '#161413', roughness: 1, normalMap: stoneN, normalScale: new T.Vector2(1.4, 1.4) }),
    stone: new T.MeshStandardMaterial({ color: '#8d949b', normalMap: stoneN, normalScale: new T.Vector2(2.2, 2.2), roughness: 0.92 }),
    mw: new T.MeshStandardMaterial({ color: '#f4f8fc', roughness: 0.92, normalMap: stoneN, normalScale: new T.Vector2(1.2, 1.2) }),
  };
  {
    const p = K.ball.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        s = 1 + 0.035 * Math.sin(x * 21 + 1) * Math.sin(y * 19) * Math.sin(z * 23 + 2);
      p.setXYZ(i, x * s, y * s, z * s);
    }
    K.ball.computeVertexNormals();
  }
  return K;
}
function scarfMat(ci, pat) {
  const k = kit(),
    key = ci + pat;
  if (k.pats[key]) return k.pats[key];
  const t = (k.pats['t' + pat] ||= knit(pat)),
    m = new T.MeshStandardMaterial({ color: COLORS[ci], map: t, bumpMap: t, bumpScale: 2.2, roughness: 0.95 });
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <map_fragment>',
      'vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;',
    );
  };
  return (k.pats[key] = m);
}
// Colored feathers: whatever is dark on a penguin takes on its color, and the white front stays white.
function coat(ci) {
  const k = kit(),
    K1 = (k.coats ||= {});
  if (K1[ci]) return K1[ci];
  const tint = new T.Color(COLORS[ci]),
    L = tint.r * 0.3 + tint.g * 0.59 + tint.b * 0.11,
    dye = (src, power) => {
      const m = src.map ? soft(src.clone()) : src.clone();
      m.onBeforeCompile = s => {
        s.uniforms.uTint = { value: tint };
        s.uniforms.uRim = { value: power };
        s.fragmentShader = s.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform vec3 uTint; uniform float uRim;')
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`,
          )
          .replace(
            '#include <opaque_fragment>',
            `float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;\n#include <opaque_fragment>`,
          );
      };
      m.customProgramCacheKey = () => 'coat';
      return m;
    };
  return (K1[ci] = { skin: dye(k.skin, 0.8), wing: dye(k.wing, 0.6), foot: dye(k.foot, 0) });
}
const LIFT = 0.05; // keeps a sliding belly on the ice, not in it
const HS = 1.2; // a touch more head than a real one, so faces still read from across the ice
function make(ci, look) {
  const k = kit(),
    dy = look.f === 0 ? coat(ci) : k,
    g = new T.Group(),
    tilt = new T.Group(),
    torso = new T.Group(),
    head = new T.Group();
  g.add(tilt);
  tilt.add(torso, head);
  torso.scale.set(1.02, 0.9, 1.02);
  head.position.y = 0.925;
  head.scale.setScalar(HS);
  const all = [];
  const m = (a, b, to = torso, o = {}) => {
      const x = stand(a, b, { receive: true, ...o });
      x.base = b;
      to.add(x);
      all.push(x);
      return x;
    },
    big = { cast: true, mirror: true };
  m(k.body, dy.skin, torso, big);
  const shod = SHOE_IDS.includes(look.sh);
  m(shod ? (k.gear['sh' + look.sh + ci] ||= pair(look.sh, ci)) : k.feet, k.foot, torso, shod ? { cast: true } : {}).scale.set(
    1.12,
    shod ? 1.12 : 1.3,
    1.12,
  );
  // index 2 is whatever is round the neck: other files count on the order of these parts
  const drip = NECK2.includes(look.p),
    neck = NECK_IDS.includes(look.p) || drip,
    wrap = WRAP_IDS.includes(look.p),
    nk = neck
      ? m(
          (k.gear[look.p + ci] ||= drip ? dripNeck(look.p, ci) : newNeck(look.p, ci, front)),
          look.p === 'medal' || drip ? k.ring : k.cloth,
          torso,
          big,
        )
      : wrap
        ? m(
            (k.gear[look.p + ci] ||= newWrap(look.p, ci, front, girth)),
            WOOLLY.includes(look.p) ? k.yarn : look.p === 'candy' ? k.ring : k.sheet,
            torso,
            big,
          )
        : m(k.scarf, scarfMat(ci, 'solid'), torso, { mirror: true });
  nk.scale.set(wrap ? 1.03 : drip ? 1 : 1.12, wrap ? 1.06 : 1, wrap ? 1.03 : drip ? 1 : 1.12);
  if (wrap) nk.position.y = -0.05;
  // a thick collar makes room for a moustache, and for the ring of a space helmet
  const thick = ['fair', 'check', 'leo', 'zig'].includes(look.p);
  if (thick && look.h === 'space') nk.position.y = -0.13;
  else if (thick && ['tache', 'dork'].includes(look.e)) nk.position.y = -0.1;
  nk.tuck = neck || wrap ? 0.08 : 0.45;
  m(k.head, dy.skin, head, big);
  m(k.hg, k.gloss, head, { mirror: true });
  const eye = m(k.eye, k.gloss, head, { mirror: true }),
    happy = m(k.happy, k.gloss, head);
  eye.position.y = happy.position.y = EY - NECK * H;
  happy.visible = false;
  const fl = [m(k.fl[0], dy.wing, torso, { cast: true }), m(k.fl[1], dy.wing, torso, { cast: true })];
  fl[0].position.set(-0.335, 0.9, 0.0);
  fl[1].position.set(0.335, 0.9, 0.0);
  fl.forEach(f => f.scale.set(1.1, 0.92, 1.1));
  const hg = look.h && look.h !== 'none' ? (k.hats[look.h + ci] ||= hat(look.h, ci)) : null;
  let prop = null,
    spec = null,
    nose = null;
  let hatM = null;
  const lidded = look.h === 'shark' && COVERS.includes(look.e); // the shark bites higher up when there is something to bite on
  if (hg) hatM = m(hg, ['beanie', 'santa', ...SOFT].includes(look.h) ? k.wool : k.cloth, head, big);
  const gg = look.x && look.x !== 'none' && look.x !== 'shades' ? (k.gear[look.x + ci] ||= gear(look.x, ci)) : null;
  if (gg) m(gg, look.x === 'cape' || look.x === 'wings' ? k.sheet : k.cloth, torso, look.x === 'cape' ? { ...big, ink: false } : big); // an outline would show through the folds
  if (gg && look.x === 'balloons' && TALL.includes(look.h)) {
    // lean the balloons back, or they float inside the hat
    const b = all[all.length - 1];
    b.rotation.x = -0.34;
    b.position.set(0, 0.07, 0.3);
  }
  if (lidded) hatM.position.set(0, 0.075, -0.02);
  // sunglasses used to be gear, so a look from before the face slot still works
  const fc = look.e && look.e !== 'none' ? look.e : look.x === 'shades' ? 'shades' : null;
  if (fc) {
    const q =
      fc === 'shades'
        ? (k.gear[fc + ci] ||= gear(fc, ci))
        : FACE_IDS.includes(fc)
          ? (k.gear[fc + ci] ||= newFace(fc, ci))
          : FACE2.includes(fc)
            ? (k.gear[fc + ci] ||= dripFace(fc, ci))
            : null;
    const on =
      q && m(q, ['shades', 'goggles', 'monocle', 'clownnose', 'googly', 'cukes', 'grill', 'laser'].includes(fc) ? k.gloss : k.cloth, head, big);
    if (COVERS.includes(fc)) spec = on;
    if (['carrot', 'clownnose', 'dork', 'grill'].includes(fc)) nose = on;
    if (on && fc === 'carrot' && look.h === 'space') {
      // it has to fit behind the glass
      on.scale.set(0.9, 0.9, 0.42);
      on.position.set(0, 0.014, 0.105);
    }
  }
  const bowl = look.h === 'space' ? m((k.bubble ||= bubble()), (k.glass ||= glass()), head, { order: 4 }) : null;
  let key = null;
  if (look.x === 'key') {
    key = m((k.keyG ||= keyBow()), k.gloss, torso, big);
    key.position.set(...KEY_AT);
  }
  if (look.h === 'prop') {
    prop = m((k.prop[ci] ||= propeller(ci)), k.cloth, head);
    prop.position.set(0, 0.515, 0.0);
  }
  const ey = EY - NECK * H,
    brows = [-1, 1].map(s => {
      const q = new T.Group(),
        b = m((k.brow ||= brow()), k.gloss, q);
      q.rotation.y = s * EA;
      q.position.set(s * Math.sin(EA) * 0.2, ey + 0.068, 0.03 + Math.cos(EA) * 0.2);
      head.add(q);
      q.visible = false;
      q.b = b;
      return q;
    });
  const ko = m((k.ko ||= knockout()), k.gloss, head),
    mouth = m((k.wail ||= wail()), k.gloss, head);
  ko.position.y = ey;
  ko.visible = false;
  mouth.position.set(0, ey - 0.118, 0.208);
  mouth.visible = false;
  const tears = [0, 1, 2, 3].map(() => {
    const x = m(
      (k.tear ||= new T.SphereGeometry(0.02, 10, 8).scale(1, 1.35, 1)),
      (k.drop ||= new T.MeshStandardMaterial({ color: '#7fd0ff', roughness: 0.05, emissive: '#2a86c8', emissiveIntensity: 0.35 })),
      head,
    );
    x.visible = false;
    return x;
  });
  const sk = [
    m((k.sb ||= skelBody()), (k.boneM ||= new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 })), torso, big),
    m((k.sh ||= skelHead()), k.boneM, head, big),
    ...fl.map(f => m((k.sa ||= skelArm()), k.boneM, f, { cast: true })),
  ];
  sk.forEach(x => {
    x.visible = false;
  });
  const ring = m((k.rings[ci] ||= swimRing(COLORS[ci])), k.ring, tilt);
  ring.position.y = 0.34;
  ring.visible = false;
  const stars = new T.Group();
  for (let i = 0; i < 4; i++) stars.add(stand(k.star, k.mstar));
  stars.position.y = 0.62;
  head.add(stars);
  stars.visible = false;
  const parts = { g, tilt, head, torso, fl, all, eye, happy, ring, prop, key, bowl, stars, brows, ko, mouth, tears, sk, spec, nose, hat: hatM };
  parts.drip = dripOn(parts, look, ci);
  return parts;
}
// ---- dances: 0 happy, 1 sad, 2 funny. d is seconds since it began. -------------------------------
const st = (a, b, x) => {
    const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return k * k * (3 - 2 * k);
  },
  arc = (a, b, x) => (x > a && x < b ? Math.sin(((x - a) / (b - a)) * Math.PI) : 0);
const FACE = {
  angry: { a: 0.5, y: -0.016, lid: 0.8 },
  sad: { a: -0.5, y: 0.006, lid: 0.9, m: 0.62 },
  shock: { a: -0.18, y: 0.034, e: 1.12, m: 1 },
  smug: { a: 0.12, y: 0.004, lid: 0.55 },
  ko: { a: -0.3, y: 0.02, m: 0.55 },
}; // a: tilt of the brows, y: their height, lid: how far the eyes close, m: how wide the mouth
export const DANCE = 3.5,
  lasts = m => LEN2[m] || ACT[m] || (m === HOT || m === COLD ? LONG : DANCE);
function dance(m, d) {
  const o = {
    flip: 0,
    z: 0,
    x: 0,
    y: 0,
    yaw: 0,
    roll: 0,
    pitch: 0,
    sq: 0,
    fl: 0.3,
    fr: 0.3,
    fx: 0,
    hx: 0,
    hy: 0,
    hz: 0,
    lie: 0,
    eye: 1,
    smile: false,
  };
  if (LEN2[m]) return pose2(m, o, d);
  if (ACT[m]) return moves2(m, o, d);
  if (m >= HOT) return moves(m, o, d);
  if (m === 0) {
    // bouncing on the beat, flippers up, with a jumping spin
    const b = d * 2.2 * Math.PI,
      hop = Math.abs(Math.sin(b)),
      spin = arc(1.5, 2.3, d),
      side = Math.sin(b);
    o.y = hop * 0.34 + spin * 0.55;
    o.sq = hop < 0.3 ? -(0.3 - hop) * 0.75 : 0.07;
    o.roll = 0.26 * side * (1 - spin);
    o.x = 0.12 * side;
    o.yaw = 6.28318 * st(1.5, 2.3, d);
    o.fl = 1.75 + 0.75 * side;
    o.fr = 1.75 - 0.75 * side;
    if (spin) o.fl = o.fr = 2.5;
    o.hz = -0.35 * side;
    o.hx = -0.12;
    o.smile = true;
  } else if (m === 1) {
    // head down, sobbing, then flat on the ice having a tantrum
    const sob = Math.sin(d * 14),
      down = st(1.55, 1.8, d) * (1 - st(2.95, 3.25, d));
    o.pitch = 0.1 * (1 - down);
    o.hx = 0.1 + 0.1 * Math.sin(d * 2.6) - 0.45 * down + 0.05 * sob;
    o.hy = 0.3 * Math.sin(d * 3.2);
    o.sq = -0.12 + 0.05 * sob;
    o.roll = 0.06 * Math.sin(d * 2.4) + down * 0.1 * Math.sin(d * 21);
    o.fl = 0.06 + down * (1.5 + 0.8 * Math.sin(d * 21));
    o.fr = 0.06 + down * (1.5 - 0.8 * Math.sin(d * 21));
    o.lie = down;
    o.eye = 0.42;
  } else if (m === 3) {
    // crouch, one big backflip, then a second with a twist, and stick the landing
    const a = st(0.35, 1.05, d),
      b = st(1.5, 2.25, d),
      air = arc(0.35, 1.05, d),
      air2 = arc(1.5, 2.25, d),
      dip = arc(0.1, 0.38, d) + arc(1.2, 1.52, d),
      land = arc(1.03, 1.3, d) + arc(2.23, 2.55, d);
    o.y = 1.25 * air + 1.7 * air2;
    o.flip = -6.28318 * (a + b);
    o.yaw = 6.28318 * b;
    o.sq = -0.32 * dip - 0.3 * land + 0.1 * (air + air2);
    o.fl = o.fr = 0.3 + 2 * Math.max(air, air2) + 2.1 * st(2.4, 2.65, d);
    o.smile = d > 2.4;
    o.eye = 1.25;
    o.hx = -0.15 * st(2.4, 2.6, d);
  } else if (m === 4) {
    // flat on the ice, a wave rolling through it from beak to tail
    const down = st(0.05, 0.3, d) * (1 - st(3.05, 3.35, d)),
      w = d * 8.6;
    o.lie = down;
    o.flip = 0.42 * Math.sin(w) * down;
    o.y = 0.16 * Math.abs(Math.sin(w)) * down;
    o.z = (0.55 * Math.sin(d * 1.9) - 0.1) * down;
    o.sq = 0.16 * Math.sin(w + 1.2) * down;
    o.fl = o.fr = 1.5 + 0.5 * Math.sin(w + 2);
    o.hx = -0.35 * Math.sin(w - 0.8) * down - 0.15;
    o.eye = 1.15;
    o.smile = d % 1.2 > 0.75;
    o.yaw = 0.9 * Math.sin(d * 1.1) * down;
  } else if (m === 5) {
    // side on, gliding backwards with a sly nod, then a spin and a freeze
    const g = st(0.1, 0.35, d) * (1 - st(2.35, 2.5, d)),
      sp = st(2.35, 2.85, d),
      step = Math.sin(d * 11);
    o.yaw = 1.5708 * g + 12.56637 * sp;
    o.z = (0.85 - 1.7 * st(0.3, 2.35, d)) * g;
    o.pitch = (-0.13 + 0.05 * step) * g;
    o.roll = 0.05 * step * g;
    o.hx = (0.16 * Math.sin(d * 5.5) + 0.06) * g;
    o.sq = -0.05 * Math.abs(step) * g;
    o.fl = 0.25 + 0.35 * g * (step > 0 ? 1 : 0);
    o.fr = 0.25 + 0.35 * g * (step > 0 ? 0 : 1) + 2.45 * st(2.8, 2.95, d);
    o.hz = -0.28 * st(2.8, 2.95, d);
    o.smile = d > 2.85;
    o.y = 0.28 * arc(2.35, 2.85, d);
    o.feet = 0.5 * step * g;
  } else if (m === 6) {
    // tips onto its head, spins like a top with its feet kicking, then pops back up
    const up = st(0.25, 0.6, d) * (1 - st(2.55, 2.95, d)),
      fast = st(0.5, 1.3, d) + st(1.0, 2.6, d) * 3;
    o.flip = Math.PI * up;
    o.y = 0.3 * arc(0.2, 0.62, d) + 0.35 * arc(2.5, 3, d) + 0.02 * up * Math.abs(Math.sin(d * 16));
    o.yaw = 6.28318 * fast;
    o.sq = -0.2 * arc(0.05, 0.3, d) - 0.25 * arc(2.92, 3.2, d);
    o.fl = o.fr = 0.4 + 1.1 * up + 2 * st(2.95, 3.1, d);
    o.feet = 0.7 * Math.sin(d * 13) * up;
    o.eye = 1.3;
    o.smile = d > 2.95;
  } else if (m === 7) {
    // the front crawl, a dive under, and a wave from the water
    const swim = st(0.1, 0.35, d) * (1 - st(2.5, 2.7, d)),
      w = d * 7.5,
      dive = arc(1.35, 2.35, d),
      wave = st(2.65, 2.85, d);
    o.pitch = 0.42 * swim;
    o.yaw = 1.1 * Math.sin(d * 1.6) * swim;
    o.roll = 0.2 * Math.sin(w) * swim;
    o.fl = 0.4 + 1.35 * swim * (1 + Math.sin(w)) + 0.1;
    o.fr = 0.4 + 1.35 * swim * (1 - Math.sin(w)) + 2.1 * wave + 0.35 * wave * Math.sin(d * 22);
    o.sq = -0.62 * dive;
    o.x = 0.16 * Math.sin(w * 0.5) * swim;
    o.hy = 0.55 * Math.sin(w * 0.5) * swim;
    o.hx = -0.2 * swim;
    o.y = 0.05 * Math.abs(Math.sin(w)) * swim + 0.22 * arc(2.4, 2.75, d);
    o.eye = dive > 0.5 ? 0.5 : 1.1;
    o.smile = wave > 0.5;
  } else if (m === 8) {
    // belly laugh: points at somebody, shakes, goes over backwards and kicks
    const down = st(1.25, 1.55, d) * (1 - st(2.95, 3.25, d)),
      ha = Math.sin(d * 27),
      pt = st(0.05, 0.2, d) * (1 - st(1.1, 1.3, d));
    o.yaw = 1.05 * down;
    o.flip = -1.42 * down;
    o.y = -0.2 * down + 0.05 * Math.abs(ha) * (1 - down) + 0.03 * Math.abs(ha) * down;
    o.pitch = -0.2 * pt + 0.07 * ha * pt;
    o.sq = 0.09 * ha;
    o.fr = 0.25 + 1.45 * pt + down * 0.35;
    o.fl = 0.15 + down * (0.3 + 0.25 * Math.abs(ha));
    o.swing = -1.25 * pt;
    o.hx = -0.3 * pt - 0.1 * ha;
    o.hz = 0.12 * Math.sin(d * 9);
    o.roll = 0.2 * Math.sin(d * 7) * down;
    o.feet = 0.5 * Math.sin(d * 19) * down;
    o.smile = true;
  } else if (m === 9) {
    // snow angel: tips over backwards, sweeps wide, hops up to admire it
    const down = st(0.3, 0.62, d) * (1 - st(2.7, 2.95, d)),
      w = Math.sin((d - 0.7) * 6.2);
    o.yaw = 1.2 * down;
    o.flip = -1.5 * down;
    o.y = -0.23 * down + 0.45 * arc(2.66, 3.05, d) + 0.1 * arc(0.3, 0.6, d);
    o.sq = -0.2 * arc(0.58, 0.85, d);
    o.fl = o.fr = 0.3 + (0.95 + 0.85 * w) * down + 2.2 * st(2.8, 3, d);
    o.feet = 0.3 * w * down;
    o.hz = 0.1 * w * down;
    o.smile = d > 0.7;
    o.hx = -0.15 * st(2.8, 3, d);
  } else if (m === 10) {
    // robot: every joint snaps to the beat, then the power runs out
    const B = 0.32,
      P = [
        [0, 1.57, 0.2, 0, 0],
        [0.6, 1.57, 1.57, 0.7, 0],
        [0.6, 0.2, 1.57, -0.7, 0],
        [-0.6, 0.2, 2.6, -0.7, 0.22],
        [-0.6, 1.57, 2.6, 0.5, -0.22],
        [0, 2.6, 1.57, 0, 0],
        [0, 1.57, 1.57, 0.8, 0.2],
        [0, 1.57, 1.57, -0.8, -0.2],
      ],
      n = Math.min(7, Math.floor(d / B)),
      a = P[Math.max(0, n - 1)],
      b = P[n],
      k = st(0, 0.09, d - n * B),
      off = st(2.62, 3.05, d),
      at = i => a[i] + (b[i] - a[i]) * k;
    o.yaw = at(0);
    o.fl = at(1) * (1 - off) + 0.05 * off;
    o.fr = at(2) * (1 - off) + 0.05 * off;
    o.hy = at(3) * (1 - off);
    o.hz = at(4) * (1 - off);
    o.sq = 0.06 * arc(0, 0.12, d - n * B) - 0.12 * off;
    o.hx = 0.62 * off;
    o.pitch = 0.24 * off;
    o.eye = off > 0.5 ? 0.12 : 1.1;
  } else if (m === 11) {
    // plays dead: clutches its chest, staggers, topples, one last kick, peeks
    const fall = st(1.15, 1.5, d) * (1 - st(3.05, 3.3, d)),
      st2 = st(0, 0.15, d) * (1 - st(1.05, 1.2, d)),
      peek = d > 2.55 && d < 3.05;
    o.yaw = 6.28318 * st(0.25, 1.15, d);
    o.roll = 0.24 * Math.sin(d * 9) * st2 + 1.5 * fall;
    o.x = 0.1 * Math.sin(d * 9) * st2;
    o.y = 0.4 * fall + 0.13 * arc(1.48, 1.68, d) + 0.35 * arc(3, 3.3, d);
    o.fr = 0.1 + 2.3 * st2 + 0.6 * fall + 0.7 * arc(1.95, 2.2, d);
    o.fl = 0.1 + 0.2 * fall;
    o.hx = -0.4 * st2 - 0.15 * fall;
    o.feet = 0.5 * arc(1.95, 2.2, d);
    o.sq = -0.16 * arc(1.48, 1.72, d);
    o.face = d < 1.2 ? 'shock' : d > 1.4 && !peek && d < 3.05 ? 'ko' : '';
    o.hy = peek ? 0.5 * Math.sin((d - 2.55) * 12) : 0;
    o.smile = d > 3.1;
  } else if (m === 12) {
    // blast off: shakes, launches out of sight, comes down beak first and gets stuck
    const load = st(0, 0.5, d) * (1 - st(0.75, 0.82, d)),
      goes = d > 0.75 && d < 1.75,
      stuck = d >= 1.75 && d < 2.8,
      out = st(2.8, 3.12, d);
    o.sq = -0.34 * load + (d > 0.8 && d < 1.2 ? 0.25 : 0) - 0.16 * arc(1.75, 1.95, d);
    o.x = 0.03 * Math.sin(d * 70) * load;
    o.y = goes ? 5.2 * Math.sin((Math.PI * (d - 0.75)) / 1) : 0;
    o.flip = 3.14159 * (st(1.15, 1.45, d) + out);
    if (d > 1.45 && d < 2.8) o.y += -0.12;
    o.y += 0.75 * arc(2.78, 3.15, d) - (d >= 2.8 ? 0.12 * (1 - out) : 0);
    o.fl = o.fr = stuck ? 1.2 + 0.7 * Math.sin(d * 24) : goes ? (d < 1.2 ? 0.05 : 2.4) : 0.3 + 0.5 * load + 2.2 * st(3.05, 3.2, d);
    if (stuck) {
      o.fr = 1.2 - 0.7 * Math.sin(d * 24);
      o.roll = 0.13 * Math.sin(d * 17);
      o.feet = 0.6 * Math.sin(d * 24);
    }
    o.eye = 1.3;
    o.face = goes ? 'shock' : '';
    o.smile = d > 3.1;
  } else {
    // turns round and wiggles its tail, spins on its belly, ta-da
    const wig = 1 - st(1.4, 1.6, d),
      bel = st(1.42, 1.62, d) * (1 - st(2.6, 2.78, d)),
      tada = st(2.72, 2.9, d),
      w = Math.sin(d * 19);
    o.yaw = Math.PI * st(0, 0.25, d) + Math.PI * 3 * st(1.45, 2.8, d);
    o.roll = 0.36 * w * wig;
    o.x = -0.13 * w * wig;
    o.y = 0.08 * Math.abs(w) * wig + 0.6 * arc(2.66, 3.02, d);
    o.pitch = 0.28 * wig;
    o.lie = bel;
    o.fl = 1.1 * wig + 1.5 * bel + 2.45 * tada;
    o.fr = o.fl;
    o.hy = 1.15 * wig * (d % 0.9 < 0.45 ? 1 : -1) * st(0.2, 0.35, d);
    o.hz = 0.2 * w * wig;
    o.smile = tada > 0.5 || (d > 0.3 && d < 1.4 && d % 0.9 > 0.3);
    o.eye = bel > 0.5 ? 1.3 : 1;
    o.hx = -0.2 * tada;
  }
  return o;
}
// Some emotes have a clean twin, for rooms without ultra violence and phones that are kept clean. Which one shows is up to each phone.
export const asSeen = m => (taste.dirty ? m : m === HOT ? COLD : m >= TACO && m <= SHAME ? m + CLEAN : m);
export const hatOf = (h, ci) => (!h || h === 'none' ? null : (kit().hats[h + ci] ||= hat(h, ci)));
// What moves by itself on a penguin, and where. main.js and brawl.js set these for the game that is on.
// steps: feet that are put down and stay there, for flat ice. cloth: loose clothes swing. off: none of it, which is what Testburg
// asks for, because it tries out newer versions of the same things on these very penguins
export const lively = { steps: false, cloth: true, off: false, breath: null };
const flock = new Set(),
  BR = new T.Vector3(),
  RV = new T.Vector3(),
  RA = new T.Quaternion(),
  RB = new T.Quaternion();
// Where everybody is, for things that lie about to be kicked by
export const about = () => [...flock].filter(k => !k.hidden && !k.spook && k.p.g.visible && k.y > -0.4).map(k => [k.x, k.y, k.z]);
// Once everybody is where the game wants them, and just before the picture is taken: eyes, beaks, bellies and clothes
before.push(() => {
  for (const k of flock) k.dressed();
});
export class Penguin {
  constructor(ci, look = {}) {
    if (COLORS[look.c]) ci = look.c;
    this.p = make(ci, look);
    this.wear = { ci, ...look };
    this.dye = look.f === 0 ? COLORS[ci] : null;
    track3(this.p.g);
    this.loose = lively.off ? null : new Sway(this, look);
    if (!lively.off && real) {
      this.i = ci;
      shape((this.build = { i: ci, k: this }), true);
      this.alive = new Actor(this, look, ci);
    }
    if (!lively.off) flock.add(this);
    Object.assign(this, {
      x: 0,
      y: 0,
      z: 0,
      yaw: 0,
      lie: 0,
      seed: Math.random() * 99,
      spin: 0,
      hy: 0,
      look: null,
      cheer: 0,
      fx: '',
      big: 1,
      bigTo: 1,
      sq: 0,
      sv: 0,
      dizzy: 0,
      scared: 0,
      mood: 0,
      moodT: 0,
      face: 0,
      dk: 0,
      ringOn: false,
      floating: false,
    });
  }
  // Out for good, and not taking it well: see-through, with a halo, hanging about over the water.
  haunt(on) {
    if (!on === !this.spook) return;
    this.spook = false;
    this.effect('');
    if (!on) {
      if (this.p.halo) this.p.halo.visible = false;
      return;
    }
    this.bare(false);
    this.whole();
    this.effect('ghost');
    this.spook = true;
    const k = kit();
    this.dizzy = 0;
    const h = (this.p.halo ||= (() => {
      const x = stand((k.hats['halo' + this.wear.ci] ||= hat('halo', this.wear.ci)), k.gloss, {});
      this.p.head.add(x);
      return x;
    })());
    h.visible = true;
  }
  whole() {
    this.p.head.visible = true;
    if (this.p.hat) this.p.hat.visible = true;
    if (this.p.prop) this.p.prop.visible = true;
  }
  effect(name) {
    if (this.fx === name || this.spook) return;
    this.fx = name;
    const mat = name && kit()[name];
    this.p.all.forEach((m, i) => {
      if (m === this.p.bowl) return; // glass stays glass, or nobody could see in
      m.mat =
        mat && !(name === 'stone' && i === 2) && !(name === 'coal' && (i === 5 || i === 6 || m.base === K.gloss || m.base === K.drop)) ? mat : m.base;
    });
    this.p.g.mirror = name !== 'ghost';
  }
  // How it feels: angry, sad, shock, smug, ko. Lasts a moment, then the face relaxes.
  feel(name, secs = 1.6) {
    this.mind = name;
    this.mindT = secs;
  }
  // Down to the bones. The hat, the scarf and the eyes stay on, which is the funny part.
  bare(on) {
    if (!!this.bones === !!on) return;
    this.bones = on;
    const p = this.p;
    p.sk.forEach(x => {
      x.visible = on;
    });
    for (const i of [0, 1, 3, 4]) p.all[i].visible = !on;
    for (const f of p.fl) {
      if (on) {
        f.g0 = f.geo;
        f.geo = null;
      } else if (f.g0) f.geo = f.g0;
    }
  }
  // f: how hard. dx, dz: which way it is pushed. h: 0 at the feet, 1 at the crown. Without a direction, luck decides
  bonk(f, dx, dz, h = 0.5) {
    if (dx === undefined) {
      const a = Math.random() * 6.283;
      dx = Math.cos(a);
      dz = Math.sin(a);
    }
    if (f > 1.4 && !lively.off && !this.spook && !this.floating && this.fx !== 'stone') {
      if (this.lie > 0.4) this.twirl = (Math.random() < 0.5 ? -1 : 1) * Math.min(9, f * 0.9); // on its belly it spins instead
      else if (!(this.dk > 0.5 && f < 4)) takeHit(this, { x: dx, z: dz }, h, Math.min(1, f / 9));
    }
    this.sv -= Math.min(9, f * 1.5);
    if (f > 4) this.dizzy = Math.min(2.2, f * 0.22);
  }
  // Feet and hat, for emotes that swap them for something else. Snowbrawl draws feet that step on their own (steps), and hats get
  // knocked off there (hatless), so putting things back has to mind both.
  feetOn(on) {
    const p = this.p;
    if (p.steps) p.steps.visible = on;
    p.all[1].visible = on && !p.steps && !this.bones;
  }
  hatOn(on) {
    for (const x of [this.p.hat, this.p.prop, this.p.bowl]) if (x) x.visible = on && !this.hatless;
  }
  // Stop whatever it is doing, and take away what earlier emotes left behind.
  calm() {
    this.moodT = this.buzz = 0;
    if (this.acts2?.mark) this.acts2.t = 1e9;
  }
  emote(m, face) {
    m = asSeen(m);
    this.mood = m;
    this.moodT = lasts(m);
    if (face !== undefined) this.face = face;
  }
  pose(t, dt, vx = 0, vz = 0) {
    const v = Math.hypot(vx, vz),
      slide = v > 1.2 && !this.floating ? 1 : 0;
    if (slide && !this.was) this.leap = 0.3;
    this.was = slide;
    this.leap = Math.max(0, (this.leap || 0) - dt);
    this.lie += (slide - this.lie) * Math.min(1, dt * (slide ? 15 : 4.5));
    if (v > 0.4) this.yaw += wrapAng(Math.atan2(vx, vz) - this.yaw) * Math.min(1, dt * 12);
    const stone = this.fx === 'stone',
      still = stone ? 0 : 1,
      s = t * still + this.seed,
      flail = this.spin > 0 || this.scared > 0.5;
    this.moodT = Math.max(0, this.moodT - dt);
    const on = (this.moodT > 0 || this.cheer) && !stone && !slide && !this.spin ? 1 : 0,
      D = this.moodT > 0 || (!this.cheer && this.dk > 0.004) ? dance(this.mood, lasts(this.mood) - this.moodT) : dance(0, t % 2.7273);
    this.dk += ((this.moodT > 0.25 || (this.cheer && on) ? on : 0) - this.dk) * Math.min(1, dt * 11);
    const k = this.dk < 0.004 ? 0 : this.dk > 0.97 ? 1 : this.dk;
    if (k < 1) {
      D.flip = wrapAng(D.flip);
      D.yaw = wrapAng(D.yaw);
    }
    const q = 1 - k,
      lieD = this.floating ? 0 : D.lie * k,
      L = Math.min(1, this.lie + lieD),
      up = 1 - L;
    for (let n = 0; n < 2; n++) {
      this.sv += ((-this.sq * 190 - this.sv * 11) * dt) / 2;
      this.sq += (this.sv * dt) / 2;
    }
    this.sq = Math.max(-0.42, Math.min(0.42, this.sq)); // jelly wobble after a bump
    this.big += (this.bigTo - this.big) * Math.min(1, dt * 7);
    this.dizzy = Math.max(0, this.dizzy - dt);
    const wad = Math.sin(s * 2.1),
      breathe = Math.sin(s * 2.1) * 0.014,
      sway = (Math.sin(s * 1.05) * 0.055 + (flail ? Math.sin(t * 24) * 0.08 : 0) + (this.dizzy ? Math.sin(t * 7) * 0.16 : 0)) * up * q,
      hop = Math.pow(Math.max(0, Math.sin(s * 0.41)), 60) * Math.abs(Math.sin(s * 9)) * 0.12 * still * up * q;
    let hy = this.look
      ? T.MathUtils.clamp(wrapAng(Math.atan2(this.look[0] - this.x, this.look[1] - this.z) - this.yaw), -1.2, 1.2)
      : Math.sin(s * 0.37) * Math.sin(s * 0.23 + 2) * 0.9;
    this.hy += (hy * up - this.hy) * Math.min(1, dt * 5) * still;
    this.doze = (this.doze || 0) + ((this.nap ? 1 : 0) - (this.doze || 0)) * Math.min(1, dt * 3);
    const nod = Math.sin(s * 0.53 + 1) * 0.06 * up * q - L * 0.9 + D.hx * k + this.doze * (0.42 + 0.07 * Math.sin(t * 1.6)),
      cock = Math.sin(s * 0.31 + 2) * 0.16 * up * q,
      blink = this.doze > 0.5 || !still || (s * 0.37) % 1 < 0.045 || (s * 0.23 + 0.4) % 1 < 0.03 ? 0.08 : 1 + (D.eye - 1) * k,
      wide = flail || this.scared ? 1.22 : 1,
      smile = k > 0.5 && D.smile && !flail;
    const sc = this.big,
      Q = this.sq + D.sq * k,
      sy = 1 + Q * 0.8 - breathe,
      sx = 1 - Q * 0.55 + breathe,
      yaw = this.yaw + (wrapAng(this.face - this.yaw) + D.yaw) * k,
      side = D.x * k;
    {
      const p = this.p;
      p.g.position.set(
        this.x + Math.cos(yaw) * side,
        this.y + hop + D.y * k + Math.sin((Math.PI * this.leap) / 0.3) * 0.16,
        this.z - Math.sin(yaw) * side,
      );
      p.g.rotation.y = yaw;
      p.g.scale.setScalar(sc);
      p.tilt.rotation.set(
        L * 1.42 + this.spin + D.pitch * k,
        0,
        sway + D.roll * k + this.lie * Math.min(1, v / 5) * Math.sin(t * 9 + this.seed) * 0.07,
      );
      p.tilt.position.set(0, L * (0.37 + LIFT + Math.max(0, sx - 1) * 0.5), -L * 0.55);
      p.tilt.scale.set(sx, sy, sx);
      p.head.rotation.set(nod, this.hy * q + D.hy * k, cock - sway * 0.9 + D.hz * k);
      this.mindT = Math.max(0, (this.mindT || 0) - dt);
      const e =
          this.mindT > 0
            ? this.mind
            : D.face && k > 0.5
              ? D.face
              : flail || this.scared
                ? 'shock'
                : k > 0.5 && this.moodT > 0 && this.mood === 1
                  ? 'sad'
                  : '',
        ko = e === 'ko',
        F = FACE[e];
      p.ko.visible = ko;
      p.eye.visible = !smile && !ko;
      p.happy.visible = smile && !ko;
      p.eye.scale.set(wide * (F?.e || 1), blink * wide * (F?.e || 1) * (F?.lid || 1), 1);
      p.brows.forEach((b, i) => {
        b.visible = !!F && !smile;
        if (F) {
          const s = i ? 1 : -1;
          b.b.rotation.z += (s * F.a - b.b.rotation.z) * Math.min(1, dt * 16);
          b.b.position.y += (F.y + (e === 'smug' && i ? 0.022 : 0) - b.b.position.y) * Math.min(1, dt * 16);
        }
      });
      p.mouth.visible = !!F?.m && !this.bones;
      if (F?.m) p.mouth.scale.set(F.m, F.m * (1 + 0.22 * Math.sin(t * 27)), 1);
      p.tears.forEach((d, i) => {
        const on = e === 'sad' && !this.bones,
          u = (t * 1.5 + i * 0.5 + (i > 1 ? 0.25 : 0)) % 1,
          s = i % 2 ? 1 : -1;
        d.visible = on;
        if (on) d.position.set(s * (0.128 + 0.07 * u), 0.19 - 0.02 + 0.05 * u - 0.3 * u * u, 0.17 + 0.09 * u);
      });
      p.all[1].rotation.x = L * 1.25;
      p.all[1].position.y = L * 0.17;
      p.all[1].position.z = -L * 0.03;
      p.all[2].scale.z = p.all[2].scale.x - L * p.all[2].tuck; // feet trail behind, scarf tucks in
      if (D.flip || this.roll) {
        const a = D.flip * k + (this.roll || 0),
          b = p.tilt.rotation.x;
        p.tilt.rotation.x += a;
        p.tilt.position.y += 0.62 * (Math.cos(b) - Math.cos(b + a));
        p.tilt.position.z += 0.62 * (Math.sin(b) - Math.sin(b + a));
      }
      if (D.z) {
        p.g.position.x += Math.sin(this.face) * D.z * k * (this.mood === 5 ? 0 : 1) + (this.mood === 5 ? Math.cos(this.face) * D.z * k : 0);
        p.g.position.z += Math.cos(this.face) * D.z * k * (this.mood === 5 ? 0 : 1) - (this.mood === 5 ? Math.sin(this.face) * D.z * k : 0);
      }
      if (D.go) {
        p.g.position.x += Math.sin(yaw) * D.go * k;
        p.g.position.z += Math.cos(yaw) * D.go * k;
      }
      p.all[1].rotation.y = (D.feet || 0) * k;
      p.all[1].scale.x = 1.12 * (1 + (D.wide || 0) * k);
      const f =
          (0.3 +
            0.1 * Math.max(0, wad) * up +
            this.lie * (0.55 + 0.12 * Math.sin(t * 9 + this.seed)) +
            (flail ? 1.2 + 0.8 * Math.sin(t * 34) : 0) +
            (this.floating ? 0.5 : 0)) *
          q,
        wave = this.floating && Math.sin(s * 0.5) > 0.3 ? (1.4 + 0.4 * Math.sin(t * 11)) * q : 0;
      p.fl[0].rotation.z = -f - D.fl * k;
      p.fl[1].rotation.z = f + wave + D.fr * k;
      p.fl[0].rotation.x = p.fl[1].rotation.x = this.lie * 0.35;
      p.fl[1].rotation.x += (D.swing || 0) * k;
      p.fl[0].rotation.x += (D.swingL || 0) * k;
      p.all[1].rotation.z = D.wide ? -D.roll * k : 0; // both feet stay on the ground
      p.fl[0].scale.y = 0.92 * (1 + (D.long || 0) * k);
      p.fl[1].scale.y = 0.92 * (1 - (D.short || 0) * k);
      const puffed = (D.puff || 0) * k;
      const blown = 1 + (D.blow || 0) * k;
      p.head.scale.set(HS * (1 + 0.2 * puffed) * blown, HS * (1 - 0.03 * puffed) * blown, HS * (1 + 0.1 * puffed) * blown);
      // a beak can get longer. A lot longer
      const long = Math.max(1 + ((D.beak || 1) - 1) * k, this.long || 1);
      const thick = 1 + 0.17 * (long - 1);
      p.all[4].scale.set(thick, thick, long);
      p.all[4].position.set(0, 0.137 * (1 - thick), 0.185 * (1 - long));
      if (p.nose) p.nose.visible = long < 1.2;
      const act = this.moodT > 0 && ACT[this.mood] && k > 0.02;
      if (LEN2[this.mood] ? this.moodT > 0 || this.acts2 : this.acts2?.on || this.acts2?.mark)
        tick2(this, this.mood, LEN2[this.mood] && this.moodT > 0 && k > 0.02 ? LEN2[this.mood] - this.moodT : -1, dt, D);
      if (act || p.act) props2(this, this.mood, act ? ACT[this.mood] - this.moodT : -1, dt, D);
      const hot = this.moodT > 0 && (this.mood === HOT || this.mood === COLD) && k > 0.02;
      if (hot || this.buzz > 0 || p.hot) ride(this, hot ? LONG - this.moodT : -1, dt, EA, EY - NECK * H, this.wear.f === 0 && COLORS[this.wear.ci]);
      if (p.drip) dripTick(p.drip, this, t, dt);
      p.ring.visible = (this.ringOn || this.floating) && !this.spook;
      if (p.prop) p.prop.rotation.y = t * (6 + v * 5);
      if (p.key) p.key.rotation.z = -t * (1.6 + v * 2) - 0.5 * Math.sin(t * 6);
      p.stars.visible = this.dizzy > 0;
      if (this.dizzy)
        p.stars.children.forEach((x, n) => {
          const a = t * 5 + n * 1.571;
          x.position.set(Math.cos(a) * 0.24, 0.03 * Math.sin(t * 8 + n), Math.sin(a) * 0.24);
          x.rotation.y = t * 4 + n;
        });
    }
    this.after(t, dt, vx, vz);
  }
  // On top of the pose: what a hit does to it, the steps it takes, and the clothes that arrive a moment later.
  after(t, dt, vx, vz) {
    if (lively.off) return;
    const p = this.p,
      flat = this.lie < 0.12,
      go = hitTick(this, dt);
    // shoved a little way, and back again: where it really stands is the game's to say
    const back = Math.exp(-4 * dt);
    this.kx = ((this.kx || 0) + (go ? go[0] * dt : 0)) * back;
    this.kz = ((this.kz || 0) + (go ? go[1] * dt : 0)) * back;
    if (this.twirl) {
      this.turned = (this.turned || 0) + this.twirl * dt;
      this.twirl *= Math.exp(-2.2 * dt);
      if (Math.abs(this.twirl) < 0.25) {
        // it comes to rest facing the way it should
        this.twirl = 0;
        this.turned = wrapAng(this.turned);
      }
    } else if (this.turned) this.turned = Math.abs(this.turned) < 0.01 ? 0 : this.turned * Math.exp(-5 * dt);
    if (this.turned) p.g.rotation.y += this.turned;
    p.g.position.x += this.kx;
    p.g.position.z += this.kz;
    const still = this.dk < 0.05 && !this.floating && !this.nap && !this.roll && !this.spin && !this.spook && !this.bones && this.fx !== 'stone',
      steps = lively.steps && !p.steps && still && p.g.visible;
    if (steps && !this.gait) (this.gait = new Gait(this)), this.form && (this.gait.form = this.form);
    const G = this.gait;
    if (steps) {
      G.ox = this.kx;
      G.oz = this.kz;
      if (!this.stepping) G.reset();
      if (flat && dt > 0) {
        G.leash = this.hitR ? 0.22 : 0;
        G.walk(dt, vx, vz);
        G.body(t);
      }
    }
    const o = flat ? hitPose(this, t) : ((this.hitR = null), null);
    if (steps) {
      G.sit = o?.sit || 0;
      G.lift = o?.lift || 0;
      G.hop = this.hitR?.K.foot && o ? o.up * this.hitR.a : 0;
      G.liftS = this.hitR?.m || 1;
      G.place(!flat || this.hitR?.K.air || this.leap > 0 || this.y > 0.02 || this.y < -0.02 ? 1 : 0, true);
    } else if (this.stepping) G.hide(this.bones);
    this.stepping = steps;
    if (this.alive) {
      this.build.sp = Math.hypot(vx, vz);
      bearing(this.build, flat && still && !this.hitR ? 1 - Math.min(1, this.dk || 0) : 0);
    }
    this.due = (this.due || 0) + dt;
    this.atT = t;
  }
  // Nobody holds it up any more: off it goes, v how it was moving, in metres a second. For show only: the game knows where it is
  fall(v, land) {
    if (!real || lively.off || this.spook || this.bones || this.fx === 'stone') return null;
    return (this.doll = new Ragdoll(this, v, land));
  }
  tumble(t, dt) {
    const p = this.p,
      R = this.doll;
    if (this.stepping) this.gait.hide(this.bones), (this.stepping = false);
    this.hitR = null;
    R.tick(dt);
    this.x = R.x;
    this.y = R.y;
    this.z = R.z;
    p.eye.visible = !this.bones;
    p.happy && (p.happy.visible = false);
    if (this.alive) this.alive.fear = Math.max(this.alive.fear, R.still > 0 || !R.awake ? 0 : 0.95);
    this.due = dt;
    this.atT = t;
    return R;
  }
  // Back in the game's hands: it gets up from the heap it was in
  rise() {
    if (!this.doll) return;
    const p = this.p,
      y = this.doll.yaw();
    this.doll = null;
    this.up = { t: 0, q: p.tilt.quaternion.clone(), p: p.tilt.position.clone(), f: p.fl.map(f => f.quaternion.clone()), h: p.head.quaternion.clone() };
    return y;
  }
  rising(dt) {
    const p = this.p,
      U = this.up;
    U.t += dt;
    const u = Math.min(1, U.t / 0.5),
      e = u * u * (3 - 2 * u);
    if (u >= 1) this.up = null;
    // blend about its middle, in the measure of the ice
    RA.copy(p.g.quaternion).multiply(p.tilt.quaternion);
    RV.set(0, 0.45, 0).applyQuaternion(p.tilt.quaternion).add(p.tilt.position).applyQuaternion(p.g.quaternion).add(p.g.position);
    U.w ??= new T.Vector3(0, 0.45, 0).applyQuaternion(U.q).add(U.p);
    if (U.w.distanceTo(RV) > 3) return void (this.up = null);
    RV.lerp(U.w, 1 - e);
    RV.y += Math.sin(u * Math.PI) * 0.25;
    RB.copy(U.q).slerp(RA, e);
    p.g.position.set(0, 0, 0);
    p.g.quaternion.identity();
    p.tilt.quaternion.copy(RB);
    p.tilt.position.copy(RV).sub(BR.set(0, 0.45, 0).applyQuaternion(RB));
    p.fl.forEach((f, i) => f.quaternion.slerp(U.f[i], 1 - e));
    p.head.quaternion.slerp(U.h, 1 - e);
  }
  // See flock: called just before the picture is taken
  dressed() {
    if (this.due === undefined) return;
    const dt = Math.min(0.05, this.due),
      t = this.atT,
      p = this.p,
      plain = !this.spook && !this.bones && !this.fx;
    this.due = undefined;
    if (this.up && !this.doll) this.rising(dt);
    p.g.updateMatrixWorld(true);
    if (this.alive) {
      const on = k => (k === 'faces' ? plain : k === 'costume' ? plain && lively.cloth : k === 'hat' ? !this.dk || this.dk < 0.05 : true);
      if (this.scared > 0.5 || this.mind === 'shock') this.alive.fear = Math.max(this.alive.fear, 0.9);
      this.alive.tick(dt, t, on);
      p.g.updateMatrixWorld(true);
    }
    this.loose.tick(dt, t, lively.cloth && !this.spook && !this.bones && this.fx !== 'ghost');
    const E = this.alive?.ends;
    if (E && !this.hidden && lively.cloth && plain) {
      const o = (this.space = shapeOf(this, this.space));
      for (const c of E) (c.bodies = [o]), this.unseen ? c.reset() : c.tick(dt, t);
      this.unseen = false;
    } else this.unseen = true;
    // breath in the cold
    if (this.alive && lively.breath && !this.hidden && plain && p.g.visible) {
      this.br = (this.br ?? Math.random() * 2.6) - dt;
      if (this.br < 0) {
        this.br = 2 + Math.random() * 1.2;
        BR.set(0, 0.06, 0.62).applyMatrix4(p.head.matrixWorld);
        const r = () => Math.random() - 0.5;
        for (let i = 0; i < 5; i++)
          lively.breath(BR.x, BR.y, BR.z, Math.sin(this.yaw) * 0.55 + r() * 0.1 + 0.15, 0.12 + Math.random() * 0.12, Math.cos(this.yaw) * 0.55 + r() * 0.1, 0.06 + i * 0.03, 0.9 + Math.random() * 0.4);
      }
    }
  }
  // What the dance is throwing off right now, if anything.
  bits() {
    if (this.dk < 0.5 || this.hidden) return -1;
    const d = DANCE - this.moodT,
      m = this.mood;
    if (m >= HOT) return -1; // sees to its own smoke
    if (!this.moodT) return this.cheer ? 0 : -1;
    return m < 2
      ? m
      : m === 2
        ? d > 1.6 && d < 2.6
          ? 2
          : -1
        : m === 3
          ? d > 2.25
            ? 0
            : -1
          : m === 4
            ? d > 0.3 && d < 3
              ? 2
              : -1
            : m === 7
              ? d > 0.3 && d < 2.4
                ? 2
                : -1
              : m === 8
                ? d > 0.3 && d < 2.9
                  ? 2
                  : -1
                : m === 11
                  ? -1
                  : d > 2.8
                    ? 0
                    : -1;
  }
  show(v) {
    this.hidden = !v;
    this.p.g.visible = v;
  }
  dispose() {
    flock.delete(this);
    this.loose?.drop();
    this.alive?.drop();
    drop3(this.p.g);
  }
}
// The body in two pieces, for when it has to be. [below, above]
export const halves = () => (kit().cut ||= [skin(0, 0.36, 24, 34), skin(0.36, NECK + 0.035, 26, 34)]);
export const snowball = () => {
  const m = new T.Mesh(kit().ball, kit().mw);
  m.castShadow = true;
  return m;
};
export const warmMats = () => {
  const k = kit();
  return [
    k.skin,
    k.wing,
    k.gloss,
    k.foot,
    k.cloth,
    k.wool,
    k.yarn,
    k.sheet,
    k.ring,
    k.ghost,
    k.stone,
    k.mstar,
    k.mw,
    (k.glass ||= glass()),
    scarfMat(0, 'solid'),
  ];
};
outfit({ girth, front, home: getHome });

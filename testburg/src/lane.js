// The snowman range: a hillside of snowmen behind the town, where nobody lives. They come apart where they are hit, and a few seconds
// later they rise out of the snow again. The round targets fold back and swing up, and what breaks in the town is mended in the end.
import * as T from 'three';
import { scene, hAt, norm, puff } from './world.js';
import { mats, all, up, ob, rb } from './town.js';
import { prop } from './props.js';
import { V, r2 } from './util.js';
import { paint } from './game/brawl-kit.js';
import { drum } from './solids.js';
import { wall } from './heavy.js';
const { sin, cos, min, max, hypot, PI, random } = Math,
  ICE = new T.Color('#ffffff');
export const LINE = { x: -1.5, z: 8.6 }; // where you stand. It looks up the hill
export const BACK = 4, // seconds until a target is up again
  MEND = 20;
// x, z, scarf, how far it slides to each side and how fast
export const MEN = [
  [-5.2, 13.3, '#d8321e'],
  [1.9, 13.6, '#3d8fc0'],
  [-1.06, 18.6, '#2f9e5b', 0.7, 0.9],
  [3.6, 17.6, '#8a4fc0'],
  [-6.6, 22.7, '#d8321e', 0.8, 0.7],
  [-5.1, 23.2, '#e0a21c'],
  [-11.8, 28, '#3d8fc0'],
  [5.55, 25, '#2f9e5b', 0.35, 1.2],
  [-17.4, 34, '#d8321e'],
];
const ball = (r, y) => ob('#ffffff', r, 0, y, 0, 1, 0.94, 1),
  hatG = () => [up('#22303c', 0.25, 0.04, 0, 0.19), up('#22303c', 0.16, 0.26, 0, 0.33), up('#d8321e', 0.165, 0.06, 0, 0.23)],
  faceG = () => [ball(0.24, 0), paint(new T.ConeGeometry(0.045, 0.26, 8).rotateX(PI / 2).translate(0, 0, 0.32), '#ff8a2f'), ...[-1, 1].map(s => ob('#16202b', 0.032, s * 0.085, 0.07, 0.205)), ...[-0.1, -0.05, 0, 0.05, 0.1].map(x => ob('#16202b', 0.016, x, -0.09 + x * x * 3, 0.215))],
  chestG = c => [
    ball(0.33, 0),
    paint(new T.TorusGeometry(0.235, 0.062, 8, 20).rotateX(PI / 2).translate(0, 0.27, 0), c),
    rb(c, 0.11, 0.34, 0.05, 0.1, 0.1, 0.315, 0.02),
    ...[0.1, -0.02, -0.14].map(y => ob('#16202b', 0.026, 0, y, Math.sqrt(0.108 - y * y) + 0.01)),
    ...[-1, 1].flatMap(s => [paint(new T.CylinderGeometry(0.018, 0.026, 0.56, 6).rotateZ(s * -1.05).translate(s * 0.52, 0.16, 0), '#6d4124'), paint(new T.CylinderGeometry(0.01, 0.014, 0.16, 5).rotateZ(s * -0.3).translate(s * 0.7, 0.33, 0), '#6d4124')]),
  ];
const men = [];
let hat, face, bits;
export let posts; // flags and blocks
const LUMPS = 60,
  loose = [], // heads, hats and lumps of snow, rolling about
  O = new T.Object3D(),
  N = V(),
  AX = V(),
  Q = new T.Quaternion();
export function build(town) {
  face = all(faceG());
  hat = all(hatG());
  const head = all([...faceG(), ...hatG()]),
    base = all([ball(0.46, 0.38)]),
    sled = all([ball(0.46, 0.46), rb('#8a4b22', 1.0, 0.06, 0.74, 0, 0.06, 0, 0.02), ...[-1, 1].map(s => rb('#6d4124', 1.16, 0.07, 0.06, 0, -0.01, s * 0.3, 0.02))]);
  for (const [x, z, c, amp = 0, speed = 0] of MEN) {
    const y = hAt(x, z) - 0.04,
      a = Math.atan2(LINE.x - x, LINE.z - z),
      k = amp ? 0.08 : 0,
      o = { m: mats.indoor, a, line: false },
      parts = [
        prop('snowman', 'snowman', 'snow', amp ? sled : base, x, z, { ...o, hp: 3, kg: 45, tough: 100, y, body: drum(x, z, 0.42, y - 1, y + 0.8), r: 0.5 }),
        prop('snowman', 'snowman', 'snow', all(chestG(c)), x, z, { ...o, hp: 2, kg: 20, tough: 66, y: y + 0.98 + k, r: 0.4 }),
        prop('snowhead', 'snowman', 'snow', head, x, z, { ...o, hp: 1, kg: 6, tough: 35, y: y + 1.5 + k, r: 0.3 }),
      ];
    men.push(man(parts, { x, z, amp, speed, lane: true }));
  }
  men.push(man(town, { x: town[0].x, z: town[0].z, amp: 0 }));
  // posts with flags along both sides, so that you can see how far the hill goes
  const P = [];
  for (const [d, c] of [[6, '#ffc51f'], [10, '#d8321e'], [15, '#3d8fc0'], [22, '#ffc51f']])
    for (const s of [-1, 1]) {
      const a = s * 0.62,
        x = LINE.x + sin(a) * d,
        z = LINE.z + cos(a) * d,
        y = hAt(x, z);
      P.push(up('#6d4124', 0.035, 1.5, x, y + 0.7, z, 0.03, 8), paint(new T.ConeGeometry(0.17, 0.5, 3).rotateZ(PI / 2 + PI).scale(1, 1, 0.12).translate(x + 0.27, y + 1.28, z), c));
    }
  // and a low wall of snow blocks to shoot over
  for (let i = -3; i <= 3; i++) {
    const x = LINE.x + i * 0.82,
      z = LINE.z + 1.75 - i * i * 0.05;
    P.push(rb('#ffffff', 0.76, 0.42, 0.42, x, hAt(x, z) + 0.12 + (i % 2) * 0.02, z, 0.09));
    wall(x, hAt(x, z) + 0.12, z, [0.38, 0.21, 0.21]);
  }
  const m = (posts = new T.Mesh(all(P), mats.indoor));
  m.castShadow = m.receiveShadow = true;
  scene.add(m);
  bits = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), mats.snow, LUMPS);
  bits.castShadow = true;
  bits.frustumCulled = false;
  bits.count = 0;
  scene.add(bits);
}
const man = (parts, o) => {
  const m = { parts, t: 0, up: 1, hurt: false, ...o };
  parts.forEach(p => ((p.man = m), (p.dy = p.y - parts[0].y)));
  return m;
};
export const list = men;
export { loose };
// ---- coming apart --------------------------------------------------------------------------------------------------------------
function throwBit(x, y, z, vx, vy, vz, r, geo) {
  if (!geo && loose.filter(q => !q.m).length >= LUMPS) loose.splice(loose.findIndex(q => !q.m), 1);
  const q = { x, y, z, vx, vy, vz, r, t: 0, q: new T.Quaternion().setFromEuler(new T.Euler(random() * 3, random() * 3, 0)), m: null };
  if (geo) {
    q.m = new T.Mesh(geo, mats.indoor);
    q.m.castShadow = true;
    q.q.identity();
    scene.add(q.m);
  }
  loose.push(q);
  return q;
}
// d: which way the hit went, f: how hard, about 1 to 8
export function burst(p, d, f = 3) {
  const { x, y, z } = p.m.position,
    k = 0.8 + f * 0.55,
    town = !p.man.lane;
  p.man.t = 0;
  p.man.hurt = true;
  if (p.kind === 'snowhead') {
    const a = throwBit(x, y, z, d.x * k * 1.5 + r2() * 0.4, 1.6 + f * 0.35, d.z * k * 1.5 + r2() * 0.4, 0.22, face);
    a.q.setFromEuler(new T.Euler(0, p.a, 0));
    const b = throwBit(x, y + 0.3, z, d.x * k * 0.7 + r2() * 0.8, 3.4 + f * 0.3, d.z * k * 0.7 + r2() * 0.8, 0.12, hat);
    b.spin = 9;
    b.hat = true;
    for (let i = 0; i < 6; i++) throwBit(x + r2() * 0.1, y + r2() * 0.1, z, d.x * k + r2() * 1.6, 1 + random() * 2.4, d.z * k + r2() * 1.6, 0.03 + random() * 0.05);
  } else {
    const R = p === p.man.parts[0] ? 0.44 : 0.31,
      y0 = y + (p === p.man.parts[0] ? 0.4 : 0);
    for (let i = 0; i < 13; i++) {
      const a = random() * 6.3,
        h = r2();
      throwBit(x + cos(a) * R * 0.6, y0 + h * R * 0.6, z + sin(a) * R * 0.6, d.x * k * (0.4 + random()) + cos(a) * 1.3, 0.6 + random() * 2.2 + f * 0.1, d.z * k * (0.4 + random()) + sin(a) * 1.3, R * (0.12 + random() * 0.26));
    }
  }
  return town;
}
// a hit that does not break it still counts: it is whole again when it comes back
export const touched = p => ((p.man.hurt = true), (p.man.t = 0));
function roll(q, dt) {
  q.t += dt;
  q.vy -= 12 * dt;
  q.x += q.vx * dt;
  q.y += q.vy * dt;
  q.z += q.vz * dt;
  const g = hAt(q.x, q.z) + q.r * 0.8;
  if (q.y < g) {
    norm(q.x, q.z, N);
    const into = q.vx * N.x + q.vy * N.y + q.vz * N.z;
    if (into < 0) {
      const b = into < -1.5 ? 1.3 : 1;
      if (into < -2 && q.r > 0.1) for (let i = 0; i < 5; i++) puff(q.x, g - q.r * 0.6, q.z, r2(), 0.6 + random(), r2(), 0.1, 0.4, ICE);
      q.vx -= N.x * into * b;
      q.vy -= N.y * into * b;
      q.vz -= N.z * into * b;
    }
    q.y = g;
    // big ones roll on, small ones stop where they fall
    const s = Math.exp(-(q.hat ? 5 : 0.5 / (q.r + 0.02)) * dt);
    q.vx *= s;
    q.vz *= s;
  }
  const v = hypot(q.vx, q.vz);
  if (v > 0.05) q.q.premultiply(Q.setFromAxisAngle(AX.set(q.vz / v, 0, -q.vx / v), ((q.hat ? 1.5 : 1) * v * dt) / max(0.12, q.r)));
}
const LIFE = 5.2;
let was = 0;
export function tick(dt, t, on) {
  for (const m of men) {
    const [b, c, h] = m.parts;
    if (m.amp && !b.dead && m.up >= 1) {
      // on its sled, slower at both ends
      m.go = (m.go || 0) + dt * m.speed;
      const s = sin(m.go) * m.amp;
      for (const p of m.parts) {
        if (p.dead || p.fall !== undefined || p.fell) continue;
        p.x = m.x + s;
        p.y = hAt(p.x, m.z) - 0.04 + p.dy;
        p.m.position.set(p.x, p.y, m.z);
        p.m.updateMatrixWorld();
      }
      b.body.x = b.x;
    }
    if (!on('popup')) continue;
    if (m.up < 1) {
      // out of the snow, a hair too far, and down again
      m.up = min(1, m.up + dt / 0.75);
      const u = m.up,
        e = 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2;
      for (const p of m.parts) p.m.position.y = p.y - (1 - e) * 2.1;
      if (random() < 0.7) puff(b.x + r2() * 0.5, hAt(b.x, b.z) + 0.05, b.z + r2() * 0.5, r2() * 1.2, 1 + random() * 1.8, r2() * 1.2, 0.16, 0.45, ICE);
      if (u >= 1 && b.body) b.body.off = false;
      continue;
    }
    if (!m.hurt || (m.t += dt) < BACK) continue;
    m.hurt = false;
    m.t = 0;
    m.up = 0;
    for (const p of m.parts) {
      Object.assign(p, { dead: false, hp: p.max, fall: undefined, fell: false, wob: 0, melt: 0 });
      p.x = m.parts[0].x;
      p.m.visible = true;
      p.m.position.set(p.x, p.y - 2.1, p.z);
      p.m.rotation.set(0, p.a, 0);
    }
    if (b.body) (b.body.off = true), (b.body.x = b.x);
    m.hello = true;
  }
  for (let i = loose.length; i--; ) {
    const q = loose[i];
    if (dt > 0) roll(q, dt);
    if (q.t > LIFE) q.m && scene.remove(q.m), loose.splice(i, 1);
  }
  let n = 0;
  for (const q of loose) {
    const k = min(1, (LIFE - q.t) / 0.7);
    if (q.m) q.m.position.set(q.x, q.y - (1 - k) * 0.4, q.z), q.m.quaternion.copy(q.q);
    else {
      O.position.set(q.x, q.y - (1 - k) * q.r, q.z);
      O.quaternion.copy(q.q);
      O.scale.setScalar(q.r * max(0.01, k));
      O.updateMatrix();
      bits.setMatrixAt(n++, O.matrix);
    }
  }
  if (n || was) (bits.count = n), (bits.instanceMatrix.needsUpdate = true);
  was = n;
}
export function reset() {
  for (const q of loose.splice(0)) if (q.m) scene.remove(q.m);
  for (const m of men) Object.assign(m, { t: 0, up: 1, hurt: false }), m.parts.forEach(p => (p.fell = false));
  if (bits) bits.count = 0;
}
export const count = () => loose.length;
// a round target folds back on its post and swings up again. u: seconds since it was hit
export const fold = u => (u < BACK ? 1.5 * min(1, (u / 0.16) ** 2) - (u > 0.16 ? 0.12 * Math.exp(-7 * (u - 0.16)) * Math.abs(sin((u - 0.16) * 16)) : 0) : 1.5 * (1 - min(1, (u - BACK) / 0.18)) - 0.16 * Math.exp(-6 * max(0, u - BACK - 0.18)) * sin(max(0, u - BACK - 0.18) * 20));

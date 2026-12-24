// The wolves of Crash Valley, drawn: a painted body, a head that looks where it is going, four legs that gallop, and a tail.
// Where they are and what they want is decided in brawl-pack.js.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { stand, track3, drop3 } from './batch.js';
import { puff } from './world.js';
import { M } from './brawl-kit.js';
const { sin, cos, max, min } = Math,
  GREY = '#66727f',
  DARK = '#39424d',
  PALE = '#d5dde3';
const paint = (g, f) => {
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute('uv');
  const p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    k = new T.Color();
  for (let i = 0; i < p.count; i++) {
    k.set(typeof f === 'function' ? f(p.getX(i), p.getY(i), p.getZ(i)) : f);
    c.set([k.r, k.g, k.b], i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  return g;
};
const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1) => new T.SphereGeometry(r, 18, 13).scale(sx, sy, sz).translate(x, y, z);
let kit = null;
const parts = () =>
  (kit ||= (() => {
    // shaggy along the back, pale underneath
    const coat = (x, y) => (y < -0.07 ? PALE : y > 0.13 ? DARK : GREY),
      shag = g => {
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i),
            y = p.getY(i),
            z = p.getZ(i),
            k = 1 + 0.05 * sin(z * 34 + x * 21) * cos(y * 29 + x * 13);
          p.setXYZ(i, x * k, y * k, z);
        }
        g.computeVertexNormals();
        return g;
      };
    const body = mergeGeometries([
      paint(shag(new T.CapsuleGeometry(0.19, 0.5, 8, 20).rotateX(Math.PI / 2).scale(0.92, 1.05, 1)), coat),
      paint(shag(ball(0.245, 0, 0.03, 0.25, 0.95, 1.05, 1)), coat),
      paint(ball(0.2, 0, 0.12, 0.42, 0.85, 1, 1), (x, y) => (y > 0.2 ? DARK : GREY)),
    ]);
    const cone = (r, h, x, y, z, rx = 0, rz = 0) => new T.ConeGeometry(r, h, 10).rotateX(rx).rotateZ(rz).translate(x, y, z);
    const head = mergeGeometries([
      paint(ball(0.165, 0, 0.02, 0, 1, 0.95, 1.05), (x, y, z) => (y < -0.03 ? PALE : y > 0.1 ? DARK : GREY)),
      paint(ball(0.085, 0, -0.035, 0.17, 0.9, 0.75, 1.7), (x, y) => (y > -0.005 ? GREY : PALE)),
      paint(ball(0.033, 0, -0.005, 0.305), '#14181d'),
      ...[-1, 1].flatMap(s => [
        paint(cone(0.058, 0.16, s * 0.095, 0.2, -0.02, -0.12, -s * 0.2), DARK),
        paint(ball(0.027, s * 0.083, 0.055, 0.137), '#ffd23f'),
        paint(ball(0.013, s * 0.085, 0.055, 0.161), '#0a0a0c'),
        paint(cone(0.013, 0.05, s * 0.045, -0.095, 0.25, Math.PI), '#ffffff'),
      ]),
    ]);
    const leg = mergeGeometries([
      paint(new T.CapsuleGeometry(0.057, 0.15, 5, 12).translate(0, -0.09, 0), GREY),
      paint(new T.CapsuleGeometry(0.038, 0.18, 5, 10).translate(0, -0.29, 0.012), PALE),
      paint(ball(0.052, 0, -0.41, 0.03, 0.9, 0.55, 1.25), DARK),
    ]);
    const tail = paint(new T.CapsuleGeometry(0.066, 0.27, 6, 14).translate(0, -0.2, 0), (x, y) => (y < -0.3 ? PALE : GREY));
    return { body, head, leg, tail };
  })());
const H = 0.46,
  scarfG = paint(new T.TorusGeometry(0.2, 0.06, 8, 20).translate(0, 0.17, 0.46), '#ffffff'),
  scarfM = new Map();
function wolf(own) {
  const K = parts(),
    g = track3(new T.Group()),
    o = { cast: true },
    b = new T.Group(),
    head = stand(K.head, M.prop, o),
    tail = stand(K.tail, M.prop, o),
    legs = [
      [-0.115, 0.27],
      [0.115, 0.27],
      [-0.115, -0.27],
      [0.115, -0.27],
    ].map(([x, z]) => {
      const l = stand(K.leg, M.prop, o);
      l.position.set(x, -0.02, z);
      return l;
    });
  head.position.set(0, 0.24, 0.6);
  tail.position.set(0, 0.1, -0.42);
  b.add(stand(K.body, M.prop, o), head, tail, ...legs);
  if (own) {
    // somebody who was knocked out is running this one: it wears their colour
    if (!scarfM.has(own)) scarfM.set(own, new T.MeshStandardMaterial({ color: own, roughness: 0.8 }));
    b.add(stand(scarfG, scarfM.get(own), o));
    g.scale.setScalar(1.18);
  }
  b.position.y = H;
  g.add(b);
  return { g, b, head, tail, legs, ph: Math.random() * 6, x: 0, z: 0, v: 0 };
}
const seen = new Map();
export const sample = () => {
  const K = parts(),
    g = track3(new T.Group());
  for (const k in K) g.add(stand(K[k], M.prop, { cast: true }));
  return g;
};
export function wolfTick(s, t, dt, tint) {
  const L = [
    ...(s.W || []).filter(w => !w.big),
    ...s.P.filter(p => p.wolf > 0 && p.out).map(p => ({ id: 1000 + p.i, x: p.x, z: p.z, yaw: p.yaw, st: p.lunge > 0 ? 1 : 0, own: tint(p.i) })),
  ];
  for (const [id, w] of seen)
    if (!L.some(q => q.id === id)) {
      drop3(w.g);
      seen.delete(id);
    }
  for (const q of L) {
    let w = seen.get(q.id);
    if (!w) {
      seen.set(q.id, (w = wolf(q.own)));
      w.x = q.x;
      w.z = q.z;
    }
    const sp = dt > 0 ? Math.hypot(q.x - w.x, q.z - w.z) / dt : 0;
    w.v += (min(12, sp) - w.v) * min(1, dt * 10);
    w.x = q.x;
    w.z = q.z;
    const run = min(1, w.v / 4),
      leap = q.st === 1;
    w.ph += dt * (3 + w.v * 2.5);
    const c = w.ph,
      f = 0.95 * run;
    w.g.position.set(q.x, 0, q.z);
    w.g.rotation.y = q.yaw;
    w.b.position.y = H + 0.07 * run * Math.abs(sin(c)) + (leap ? 0.22 : 0);
    w.b.rotation.x = leap ? -0.28 : 0.13 * run * sin(c + 0.6);
    // a gallop: back legs together, front legs one after the other
    w.legs[0].rotation.x = leap ? -1.25 : f * sin(c);
    w.legs[1].rotation.x = leap ? -1.1 : f * sin(c + 0.55);
    w.legs[2].rotation.x = leap ? 1.1 : f * sin(c + 3);
    w.legs[3].rotation.x = leap ? 1.2 : f * sin(c + 3.35);
    w.head.rotation.x = leap ? 0.1 : q.st === 3 ? 0.35 + 0.08 * sin(t * 13) : 0.12 * sin(c + 1) * run;
    w.head.rotation.z = q.st === 3 ? 0.12 * sin(t * 2) : 0;
    w.tail.rotation.x = q.st === 2 ? 0.05 : 0.95 + 0.2 * sin(c * 0.5);
    w.tail.rotation.z = q.st === 3 ? 0.4 * sin(t * 9) : 0.12 * sin(c);
    if (run > 0.7 && Math.random() < dt * 14) puff(q.x - sin(q.yaw) * 0.4, 0.08, q.z - cos(q.yaw) * 0.4, 0, 0.9, 0, 0.16, 0.45);
  }
}
export const clearWolves = () => {
  for (const w of seen.values()) drop3(w.g);
  seen.clear();
};

// Boxes and balls that stand about on the floe in the menu and in rooms, for penguins to walk into (js/heavy.js moves them).
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { real, madeOf, snowy } from './look.js';
import { puff } from './world.js';
import { all } from './trees.js';
import * as Heavy from './heavy.js';
let L = null,
  G = null,
  was = '';
const CRATE = [0.33, 0.33, 0.33],
  BOX = [0.21, 0.21, 0.21],
  AT = [
    ['crate', 3.5, 0.33, -3.9, 0.2],
    ['crate', 4.25, 0.33, -3.75, -0.4],
    ['crate', 3.85, 1.0, -3.85, 0.5],
    ['box', -4.3, 0.21, 1.0, 0.1],
    ['box', -4.3, 0.21, 1.5, -0.1],
    ['box', -4.3, 0.64, 1.25, 0.3],
    ['ball', 4.7, 0.36, 0.4, 0],
  ];
function stripes() {
  const g = new T.SphereGeometry(0.36, 24, 16).toNonIndexed(),
    p = g.attributes.position,
    a = new Float32Array(p.count * 3),
    c = new T.Color();
  for (let i = 0; i < p.count; i += 3) {
    const x = p.getX(i) + p.getX(i + 1) + p.getX(i + 2),
      z = p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2);
    c.set(['#e5392b', '#ffffff', '#ffc51f', '#ffffff', '#2f86d6', '#ffffff'][Math.floor(((Math.atan2(z, x) + Math.PI) / (2 * Math.PI)) * 6) % 6]);
    for (let j = 0; j < 3; j++) c.toArray(a, (i + j) * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
}
const paint = (g, c) => {
  const q = g.index ? g.toNonIndexed() : g,
    n = q.attributes.position.count,
    k = new T.Color(c),
    a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) k.toArray(a, i * 3);
  q.setAttribute('color', new T.BufferAttribute(a, 3));
  return q;
};
// boards on every side, held by a frame
function crate(s) {
  const P = [],
    bar = (c, w, h, d, x, y, z) => P.push(paint(new RoundedBoxGeometry(w, h, d, 1, 0.012).translate(x, y, z), c));
  bar('#8a5a30', s * 0.94, s * 0.94, s * 0.94, 0, 0, 0);
  for (let i = 0; i < 4; i++)
    for (const d of [-1, 1]) {
      const u = (i - 1.5) * s * 0.225,
        c = i % 2 ? '#a06c3b' : '#8f5b31';
      bar(c, s * 0.86, s * 0.205, 0.03, 0, u, d * s * 0.472);
      bar(c, 0.03, s * 0.205, s * 0.86, d * s * 0.472, u, 0);
      bar(c, s * 0.86, 0.03, s * 0.205, 0, d * s * 0.472, u);
    }
  const e = s / 2 - 0.035;
  for (const a of [-1, 1])
    for (const b of [-1, 1]) bar('#6d4124', s, 0.09, 0.09, 0, a * e, b * e), bar('#6d4124', 0.09, s, 0.09, a * e, 0, b * e), bar('#6d4124', 0.09, 0.09, s, a * e, b * e, 0);
  return all(P);
}
function make(deck) {
  G = new T.Group();
  const kinds = {
    crate: [crate(0.66), snowy(madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), 1.4), '.8'), CRATE, { kg: 14, grip: 0.35 }],
    box: [new RoundedBoxGeometry(0.42, 0.42, 0.42, 2, 0.05), madeOf(new T.MeshStandardMaterial({ color: '#f2f8fd', roughness: 0.95 })), BOX, { kg: 4, grip: 0.3 }],
    ball: [stripes(), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 }), [0.36, 0.36, 0.36], { kg: 0.4, round: 'ball', bounce: 0.7, float: 6 }],
  };
  L = AT.map(([k, x, y, z, a]) => {
    const [g, m, half, o] = kinds[k],
      M = new T.Mesh(g, m);
    M.castShadow = M.receiveShadow = true;
    G.add(M);
    return { M, half, o, x, y, z, a, b: null };
  });
  deck.add(G);
}
const Q = new T.Quaternion(),
  UP = new T.Vector3(0, 1, 0);
const home = q => {
  Heavy.drop(q.b);
  q.M.position.set(q.x, q.y, q.z);
  q.M.quaternion.setFromAxisAngle(UP, q.a);
  q.b = Heavy.add({ ...q.o, half: q.half, x: q.x, y: q.y + 0.01, z: q.z, q: q.M.quaternion });
};
export function toys(on, deck, bounce) {
  if (!real || (!on && !L)) return;
  if (!L) make(deck);
  G.visible = on;
  const now = on && Heavy.running() ? 'on' : on ? 'still' : '';
  if (now !== was) {
    was = now;
    for (const q of L) now ? home(q) : (Heavy.drop(q.b), (q.b = null));
  }
  if (!on) return;
  for (const q of L) {
    if (!q.b) continue;
    q.M.position.set(q.b.x, q.b.y, q.b.z);
    q.M.quaternion.copy(q.b.q);
    if (q.b.jump > 1.6) bounce?.(q.b);
    if (q.b.wet > 9 || q.b.y < -6) {
      home(q);
      for (let i = 0; i < 10; i++) puff(q.x, q.y, q.z, (Math.random() - 0.5) * 3, Math.random() * 2, (Math.random() - 0.5) * 3, 0.2, 0.6);
    }
  }
}

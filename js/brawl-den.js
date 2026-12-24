// The Yeti and its golden chest, and the gadgets penguins put down: mines, instant walls and decoys. Pictures only.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { stand, track3, drop3 } from './batch.js';
import { paint, M } from './brawl-kit.js';
import { puff, snowM } from './world.js';
const { sin, cos, min, max, abs, hypot, PI } = Math;
const bx = (c, w, h, d, x, y, z, rx = 0, rz = 0) => paint(new T.BoxGeometry(w, h, d).rotateX(rx).rotateZ(rz).translate(x, y, z), c),
  ob = (c, r, x, y, z, a = 1, b = 1, d = 1) => paint(new T.SphereGeometry(r, 18, 13).scale(a, b, d).translate(x, y, z), c),
  up = (c, r, l, x, y, z, q = r, n = 18) => paint(new T.CylinderGeometry(q, r, l, n).translate(x, y, z), c),
  all = L => mergeGeometries(L.map(g => (g.index ? g.toNonIndexed() : g)));
const FUR = '#eef6fb',
  FUR2 = '#c9e0ee',
  SKIN = '#5f8fb5';
// a ball with tufts all over it
const tuft = (c, r, x, y, z, a, b, d, n = 9) => {
  const g = new T.SphereGeometry(r, 26, 18).scale(a, b, d),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i),
      Y = p.getY(i),
      Z = p.getZ(i),
      k = 1 + 0.075 * sin(Math.atan2(Z, X) * n + Y * 5) * cos(Y * 9 + X * 2);
    p.setXYZ(i, X * k, Y, Z * k);
  }
  g.computeVertexNormals();
  return paint(g.translate(x, y, z), c);
};
export const KIT = {
  mine: all([
    up('#3a6f94', 0.3, 0.14, 0, 0.1, 0, 0.24),
    up('#8fd8f0', 0.2, 0.05, 0, 0.19, 0, 0.17),
    ...[0, 1, 2, 3, 4, 5].map(i =>
      paint(
        new T.ConeGeometry(0.055, 0.2, 6)
          .rotateZ(-PI / 2)
          .translate(0.32, 0.1, 0)
          .rotateY(i * 1.047),
        '#dff6fd',
      ),
    ),
  ]),
  wallkit: all([
    ...[0, 1].flatMap(y => [-0.17, 0.17].map(x => bx(y ? '#ffffff' : '#e3f1f8', 0.32, 0.2, 0.34, x + (y ? 0.04 : 0), 0.13 + y * 0.21, 0))),
    bx('#ff7a2f', 0.1, 0.47, 0.38, 0, 0.24, 0),
    bx('#ff7a2f', 0.74, 0.08, 0.38, 0, 0.24, 0),
  ]),
  decoy: all([
    ob('#23282e', 0.27, 0, 0.3, 0, 1, 1.15, 0.95),
    ob('#f7f4ec', 0.22, 0, 0.27, 0.1, 0.85, 1.05, 0.8),
    ob('#23282e', 0.18, 0, 0.62, 0),
    ob('#ff9a3d', 0.06, 0, 0.6, 0.19, 1, 0.7, 1.4),
    ob('#ffffff', 0.05, -0.07, 0.67, 0.14),
    ob('#ffffff', 0.05, 0.07, 0.67, 0.14),
    bx('#ffc51f', 0.5, 0.05, 0.5, 0, 0.03, 0),
  ]),
  sled: all([
    bx('#d8321e', 0.52, 0.06, 0.9, 0, 0.24, 0),
    bx('#d8321e', 0.52, 0.06, 0.26, 0, 0.31, 0.54, -0.7),
    bx('#ffc51f', 0.12, 0.065, 0.92, 0, 0.245, 0),
    ...[-1, 1].flatMap(s => [
      bx('#c79a68', 0.06, 0.06, 1.1, s * 0.2, 0.05, 0.05),
      bx('#c79a68', 0.05, 0.18, 0.05, s * 0.2, 0.14, 0.3),
      bx('#c79a68', 0.05, 0.18, 0.05, s * 0.2, 0.14, -0.3),
    ]),
  ]),
};
// A penguin with nobody in it, close enough to fool somebody in a hurry
const fakeG = all([
    ob('#23282e', 0.48, 0, 0.55, 0, 0.95, 1.12, 0.9),
    ob('#f7f4ec', 0.4, 0, 0.5, 0.15, 0.9, 1.08, 0.82),
    ob('#23282e', 0.35, 0, 1.12, 0, 1, 0.95, 1),
    ob('#f7f4ec', 0.13, -0.13, 1.16, 0.24, 1, 1.25, 0.7),
    ob('#f7f4ec', 0.13, 0.13, 1.16, 0.24, 1, 1.25, 0.7),
    ob('#111418', 0.05, -0.12, 1.17, 0.335),
    ob('#111418', 0.05, 0.12, 1.17, 0.335),
    ob('#ff9a3d', 0.09, 0, 1.05, 0.36, 1.1, 0.7, 1.4),
    ...[-1, 1].flatMap(s => [ob('#23282e', 0.2, s * 0.47, 0.66, 0, 0.35, 1.5, 0.8), ob('#ff9a3d', 0.15, s * 0.18, 0.05, 0.14, 1, 0.4, 1.5)]),
    up('#d8321e', 0.34, 0.16, 0, 1.34, 0, 0.32),
    ob('#d8321e', 0.32, 0, 1.4, 0, 1, 0.75, 1),
    ob('#ffffff', 0.1, 0, 1.68, 0),
    paint(new T.TorusGeometry(0.33, 0.07, 8, 22).rotateX(PI / 2).translate(0, 0.86, 0), '#2f7db8'),
  ]),
  wallG = (() => {
    const L = [];
    for (let y = 0; y < 4; y++)
      for (let i = -2; i <= 2; i++)
        if (!(y % 2) || i < 2)
          L.push(
            paint(
              new T.BoxGeometry(0.5, 0.27, 0.42).translate(i * 0.52 + (y % 2 ? 0.26 : 0), 0.14 + y * 0.28, 0),
              (i + y) % 2 ? '#ffffff' : '#dcedf6',
            ),
          );
    return all(L);
  })(),
  ledG = new T.SphereGeometry(0.06, 10, 8),
  ledM = M.basic('#ff3b2a');
const chestG = all([
    bx('#8a4b22', 1.1, 0.5, 0.7, 0, 0.27, 0),
    bx('#ffc51f', 1.14, 0.09, 0.74, 0, 0.07, 0),
    ...[-0.5, 0, 0.5].map(x => bx('#ffc51f', 0.1, 0.52, 0.75, x, 0.27, 0)),
    bx('#ffe9a0', 0.2, 0.2, 0.06, 0, 0.42, 0.37),
  ]),
  lidG = all([
    paint(
      new T.CylinderGeometry(0.36, 0.36, 1.1, 16, 1, false, 0, PI)
        .rotateZ(PI / 2)
        .rotateX(0)
        .translate(0, 0, 0.35),
      '#9a5a2a',
    ),
    ...[-0.5, 0, 0.5].map(x =>
      paint(new T.CylinderGeometry(0.385, 0.385, 0.1, 16, 1, false, 0, PI).rotateZ(PI / 2).translate(x, 0, 0.35), '#ffc51f'),
    ),
  ]),
  gleamM = M.basic('#ffd83d'),
  gleamG = new T.RingGeometry(1.5, 1.7, 40).rotateX(-PI / 2),
  pryG = new T.RingGeometry(1.18, 1.42, 48, 1, PI / 2, -PI * 2).rotateX(-PI / 2);
let kit = null;
const parts = () =>
  (kit ||= {
    body: all([
      tuft(FUR, 0.78, 0, 1.25, 0, 1.12, 1.18, 0.95),
      tuft(FUR2, 0.55, 0, 1.05, 0.32, 1.05, 1.1, 0.8),
      tuft(FUR, 0.62, 0, 1.95, -0.05, 1.35, 0.7, 0.95),
    ]),
    head: all([
      tuft(FUR, 0.46, 0, 0.12, 0, 1.05, 1.05, 0.98, 11),
      ob(SKIN, 0.34, 0, 0.06, 0.2, 0.95, 1, 0.75),
      ob('#4a769b', 0.17, 0, -0.12, 0.4, 1.35, 0.75, 0.8),
      ob('#ffe14a', 0.075, -0.14, 0.15, 0.42),
      ob('#ffe14a', 0.075, 0.14, 0.15, 0.42),
      ob('#101418', 0.035, -0.135, 0.15, 0.485),
      ob('#101418', 0.035, 0.135, 0.15, 0.485),
      bx(FUR, 0.42, 0.09, 0.14, 0, 0.26, 0.4),
      ...[-0.09, 0.09].map(x => paint(new T.ConeGeometry(0.035, 0.13, 7).translate(x, -0.13, 0.52), '#ffffff')),
      ...[-1, 1].map(s => paint(new T.ConeGeometry(0.1, 0.42, 9).rotateZ(-s * 0.7).translate(s * 0.42, 0.45, 0), '#7f6a58')),
    ]),
    arm: all([
      tuft(FUR, 0.27, 0, -0.35, 0, 0.95, 2, 0.95),
      tuft(FUR, 0.26, 0, -0.95, 0.06, 1, 1.35, 1),
      ob(SKIN, 0.23, 0, -1.3, 0.12, 1, 0.9, 1.1),
      ...[-0.12, 0, 0.12].map(x => paint(new T.ConeGeometry(0.045, 0.17, 7).rotateX(2.6).translate(x, -1.46, 0.25), '#ffffff')),
    ]),
    leg: all([tuft(FUR2, 0.31, 0, -0.25, 0, 1, 1.3, 1), ob(SKIN, 0.26, 0, -0.55, 0.14, 1, 0.45, 1.45)]),
  });
function build() {
  const K = parts(),
    o = { cast: true },
    g = track3(new T.Group()),
    b = new T.Group(),
    head = stand(K.head, M.prop, o),
    arms = [-1, 1].map(s => {
      const a = stand(K.arm, M.prop, o);
      a.position.set(s * 0.92, 2.05, 0);
      return a;
    }),
    legs = [-1, 1].map(s => {
      const a = stand(K.leg, M.prop, o);
      a.position.set(s * 0.38, 0.66, 0);
      return a;
    });
  head.position.set(0, 2.32, 0.3);
  b.add(stand(K.body, M.prop, o), head, ...arms);
  g.add(b, ...legs);
  return { g, b, head, arms, legs, ph: 0, v: 0, up: 0, x: 0, z: 0 };
}
let Y = null,
  box = null;
const put = new Map();
export const clear = () => {
  if (Y) drop3(Y.g);
  if (box) drop3(box);
  put.forEach(o => drop3(o));
  put.clear();
  Y = box = null;
};
// One of everything, for warming up.
export const samples = () => {
  const g = track3(new T.Group()),
    K = parts();
  for (const k in K) g.add(stand(K[k], M.prop, { cast: true }));
  for (const q of [fakeG, wallG, chestG, lidG]) g.add(stand(q, q === wallG ? snowM : M.prop, { cast: true }));
  g.add(stand(gleamG, gleamM, { order: 3 }), stand(ledG, ledM));
  return g;
};
export function denTick(s, t, dt, me) {
  // ---- the Yeti
  const w = (s.W || []).find(w => w.big);
  if (!w && Y) {
    drop3(Y.g);
    Y = null;
  }
  if (w) {
    if (!Y) {
      Y = build();
      Y.x = w.x;
      Y.z = w.z;
      for (let i = 0; i < 40; i++)
        puff(
          w.x + (Math.random() - 0.5) * 2,
          Math.random() * 2,
          w.z + (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 7,
          2 + Math.random() * 5,
          (Math.random() - 0.5) * 7,
          0.4,
          0.8,
        );
    }
    const sp = dt > 0 ? hypot(w.x - Y.x, w.z - Y.z) / dt : 0;
    Y.v += (min(9, sp) - Y.v) * min(1, dt * 8);
    Y.x = w.x;
    Y.z = w.z;
    Y.ph += dt * (1.6 + Y.v * 1.5);
    Y.up += ((w.st === 1 ? 1 : 0) - Y.up) * (1 - Math.exp(-(w.st === 1 ? 9 : 22) * dt));
    const run = min(1, Y.v / 3),
      c = sin(Y.ph),
      down = w.st === 3 ? min(1, max(0, w.u ?? 1)) : 0;
    Y.g.visible = !me || hypot(w.x - me.x, w.z - me.z) < 60;
    Y.g.position.set(w.x, 0, w.z);
    Y.g.rotation.y = w.yaw;
    Y.b.position.y = 0.06 * abs(c) * run + 0.03 * sin(t * 2) + 0.16 * Y.up - 0.25 * down;
    Y.b.rotation.set(0.12 * run - 0.25 * Y.up + 0.5 * down, 0, 0.05 * c * run);
    Y.head.rotation.set(-0.3 * Y.up, 0.25 * sin(t * 0.9) * (1 - run), 0);
    Y.arms.forEach((a, i) =>
      a.rotation.set((i ? -1 : 1) * 0.7 * c * run - 2.7 * Y.up - 1.1 * down, 0, (i ? 1 : -1) * (0.16 + 0.04 * sin(t * 2 + i))),
    );
    Y.legs.forEach((a, i) => a.rotation.set((i ? 1 : -1) * 0.75 * c * run, 0, 0));
    if (Math.random() < dt * 5) puff(w.x + sin(w.yaw) * 0.9, 2.3, w.z + cos(w.yaw) * 0.9, sin(w.yaw), 0.3, cos(w.yaw), 0.2, 0.7);
  }
  // ---- its chest
  const D = s.den;
  if (!D && box) {
    drop3(box);
    box = null;
  }
  if (D) {
    if (!box) {
      box = track3(new T.Group());
      box.lid = stand(lidG, M.prop, { cast: true });
      box.lid.position.set(0, 0.52, -0.35);
      box.ring = stand(gleamG, gleamM, { order: 3 });
      box.ring.position.y = 0.04;
      box.pry = stand(pryG, gleamM, { order: 3 });
      box.pry.position.y = 0.05;
      box.add(stand(chestG, M.prop, { cast: true }), box.lid, box.ring, box.pry);
      box.k = 0;
    }
    box.position.set(D.x, 0, D.z);
    box.k += ((D.open ? 1 : 0) - box.k) * (1 - Math.exp(-7 * dt));
    box.lid.rotation.x = -1.9 * box.k;
    const p = s.P.find(p => p.pry > 0.05);
    box.ring.visible = !D.open;
    box.pry.visible = !D.open && !!p;
    if (p) box.pry.scale.setScalar(max(0.05, min(1, p.pry / 2.4)));
    if (!D.open) {
      box.ring.scale.setScalar(1 + 0.05 * sin(t * 4));
      if (Math.random() < dt * 6)
        puff(D.x + (Math.random() - 0.5), 0.6, D.z + (Math.random() - 0.5) * 0.6, 0, 1.2, 0, 0.09, 0.7, new T.Color('#ffd83d'), -0.5);
    }
  }
  // ---- what penguins have put down
  const live = new Set();
  for (const d of s.D || []) {
    live.add(d.id);
    let o = put.get(d.id);
    if (!o) {
      o = track3(new T.Group());
      if (d.k === 'mine') {
        o.add(stand(KIT.mine, M.prop, { cast: true }));
        o.led = stand(ledG, ledM);
        o.led.position.y = 0.24;
        o.add(o.led);
      } else o.add(stand(d.k === 'wallkit' ? wallG : fakeG, d.k === 'wallkit' ? M.prop : M.prop, { cast: true, receive: true }));
      o.position.set(d.x, 0, d.z);
      o.rotation.y = d.a;
      put.set(d.id, o);
      o.t0 = t;
    }
    const u = min(1, (t - o.t0) * 5);
    if (d.k === 'mine') {
      // sunk in the snow: yours are plain to see, other people's only blink
      const ours = me && s.P[d.by]?.team === me.team;
      o.children[0].position.y = ours ? 0 : -0.13;
      o.led.position.y = ours ? 0.24 : 0.1;
      o.led.visible = sin(t * (d.t < 0.9 ? 30 : 5)) > (ours ? -0.2 : 0.55);
      o.visible = !me || hypot(d.x - me.x, d.z - me.z) < (ours ? 40 : 16);
    } else if (d.k === 'wallkit') o.scale.set(1, u * (1 + 0.25 * sin(u * PI)), 1);
    else {
      o.scale.set(1, u, 1);
      o.rotation.set(0.05 * sin(t * 2.2), d.a + 0.5 * sin(t * 0.8), 0.07 * sin(t * 3));
      o.position.y = 0.05 * abs(sin(t * 3));
    }
  }
  for (const [id, o] of put)
    if (!live.has(id)) {
      drop3(o);
      put.delete(id);
    }
}

// What stands on the island outside the town square, and what moves there: the snow lab and its crew, the chairlift, Old Fin at his fire, six
// homes, the card cabin with its dock, and the signs. Where everything goes is in island.js. This is the first round: you can walk to all of
// it and the outdoor parts work. The rooms behind the doors are still to come.
import * as T from 'three';
import { BoxGeometry, ConeGeometry, CylinderGeometry, SphereGeometry } from 'three';
import { all, rb, up, ob, add, mats, tree, stems, wood2, fire } from './town.js';
import { scene, hAt, puff, trails, over } from './world.js';
import { HOMES, LAB, LIFT, RUNS, JUMPS, HEAD, swing, pier, plot, inLab, place } from './island.js';
import { wide, here, wall, stem, sign, letters, P as K, Plot } from './build.js';
import { houses, turning, POOL, SAYS } from './homes.js';
import { HOUSE } from './island.js';
import * as card from './cardhouse.js';
export { wide };
import { SPAN } from '../snowlab/snow.mjs';
import { Surface, uPlot } from '../snowlab/surface.mjs';
import { pieces, grid } from './cull.js';
import { Crew, HEIGHTS } from '../snowlab/crew.mjs';
import { SPARE } from './craft.js';
import { out as crossing } from './breakable.js';
import { Penguin } from './game/penguin.js';
import { Gait } from './gait.js';
import { ink } from './look.js';
import { paint } from './game/brawl-kit.js';
import { ICY, SMOKE, HOT } from './palette.js';
import { V, r2 } from './util.js';
const { sin, cos, PI, min, max, abs, hypot, atan2, random } = Math;
const put = (L, m, x, z, ry = 0, y = hAt(x, z), line = true) => {
  const o = add(all(L), m, x, y, z, ry, line);
  here.push(o);
  return o;
};
const bx = (c, w, h, d, x = 0, y = 0, z = 0) => paint(new BoxGeometry(w, h, d).translate(x, y, z), c),
  slab = (c, w, h, d, x, y, z, rz) => paint(new BoxGeometry(w, h, d).rotateZ(rz).translate(x, y, z), c);
// ---- signs ---------------------------------------------------------------------------------------------------------------------------------
for (const [id, x, z, yaw] of [['lab', -18.2, 5.6, 1.25], ['village', -36.9, 0.4, 1.4], ['woods', -22.6, 16.6, 0.9], ['cards', -6.4, -11.6, 0.5], ['lake', -11.2, -10.6, 0.5], ['hill', -40.5, -14.6, 0.3], ...(place('deep') ? [['deep', -25.4, -101.6, PI - 0.35], ['deep', -33.3, -15.2, 0.35]] : [])]) sign(place(id).name, x, z, yaw, { edge: place(id).color });
for (const q of RUNS) sign(q.name, q.x + 3, HEAD + 2.2, PI, { h: 1.5, w: 1.5, edge: q.color });
{
  // the green in the middle of the village: a tree with lamps on it, benches round it
  const { x, z } = place('village'),
    p = new Plot(x, z),
    C = ['#ffd23d', '#ff6a55', '#6fd0ff', '#ffffff'];
  for (let i = 0; i < 6; i++) p.add('tree', K.cone(i % 2 ? '#2c6a4a' : '#235940', 1.45 - i * 0.22, 1.15, 13, 0, 1.05 + i * 0.6, 0), K.cone('#eef6fb', 1.12 - i * 0.18, 0.42, 13, 0, 1.47 + i * 0.6, 0));
  for (let i = 0; i < 34; i++) p.add('glass', K.ball(C[i % 4], 0.075, cos(i * 2.4) * (1.42 - i * 0.038), 0.7 + i * 0.105, sin(i * 2.4) * (1.42 - i * 0.038)));
  p.add('wood', K.cup('#4a3524', 0.2, 0.17, 0.9, 0, 0.35, 0), ...[0.5, 2.6, 4.7].flatMap(a => [K.soft('#b57b45', 1.5, 0.08, 0.4, cos(a) * 2.5, 0.44, -sin(a) * 2.5, 0, a + PI / 2), ...[-1, 1].map(s => K.soft('#4a3524', 0.1, 0.42, 0.34, cos(a) * 2.5 + sin(a) * s * 0.55, 0.21, -sin(a) * 2.5 + cos(a) * s * 0.55, 0, a + PI / 2))]));
  p.add('pack', ...[0.5, 2.6, 4.7].map(a => K.egg('#f4f9fd', 0.6, 1, 0.1, 0.28, cos(a) * 2.5, 0.49, -sin(a) * 2.5, 0, a + PI / 2)));
  p.add('metal', K.cone('#ffd23d', 0.22, 0.34, 5, 0, 4.95, 0), K.cone('#ffd23d', 0.22, 0.34, 5, 0, 4.85, 0, PI));
  for (const a of [0.5, 2.6, 4.7]) p.solid(cos(a) * 2.5, -sin(a) * 2.5, 0.78, 0.22, a + PI / 2);
  p.solid(0, 0, 1.35);
  p.done();
}
// ---- the hill: poles down each run, the jump, the lift --------------------------------------------------------------------------------------
const lift = { chairs: null, y: [] };
{
  // in three pieces, so that the half behind you is not drawn. Each pole stands where the run really goes
  for (let part = 0; part < 3; part++) {
    const L = [];
    for (const q of RUNS)
      for (let i = part * 5; i < part * 5 + 5; i++)
        for (const s of [-1, 1]) {
          const z = HEAD + 5 + i * 5.1,
            x = q.x + (q.name === 'Switchback' ? swing(z) : 0) + s * (q.name === 'Switchback' ? 3.5 : q.wide),
            y = hAt(x, z);
          L.push(up(q.color, 0.05, 1.7, x, y + 0.75, z, 0.05, 6), bx(q.color, 0.55, 0.3, 0.04, x + 0.28, y + 1.42, z), bx('#ffffff', 0.55, 0.08, 0.045, x + 0.28, y + 1.42, z));
          stem(x, z, 0.06, -1, 99);
        }
    // two flags on the lip of each jump, and a stripe of blue across it, so you see it coming
    for (const [q, lip, , half] of JUMPS)
      if (Math.floor((lip - HEAD - 2) / 25.5) === part || (part === 2 && lip - HEAD > 76)) {
        const x = RUNS[q].x;
        for (const s of [-1, 1]) stem(x + s * (half + 0.7), lip, 0.08, -1, 99), L.push(up('#ff7a1c', 0.045, 1.3, x + s * (half + 0.7), hAt(x + s * (half + 0.7), lip) + 0.55, lip, 0.045, 6), bx('#ff7a1c', 0.1, 0.62, 0.3, x + s * (half + 0.7), hAt(x + s * (half + 0.7), lip) + 0.9, lip));
        for (let i = 0; i < 9; i++) {
          const a = x + (i - 4) * (half / 4.5);
          L.push(bx('#3f8fd8', half / 4.6, 0.02, 0.16, a, hAt(a, lip - 0.35) + 0.012, lip - 0.35));
        }
      }
    put(L, mats.roof, 0, 0, 0, 0, false).whole = true;
  }
  // the lift: pylons, a rope that sags a little, twelve chairs going round
  const P = [],
    X = LIFT.x,
    A = LIFT.z0,
    B = LIFT.z1,
    top = z => {
      const u = (A - z) / (A - B);
      return hAt(X, A) + 3.8 + (hAt(X, B) - hAt(X, A)) * (0.35 * u + 0.65 * u * u * (3 - 2 * u)) + 0.9 * sin(u * PI);
    };
  lift.top = top;
  for (const z of [A - 0.6, ...[1, 2, 3, 4, 5, 6, 7].map(i => A + ((B - A) * i) / 8), B + 0.6]) {
    const y = hAt(X, z),
      h = top(z) - y;
    P.push(up('#5b6b7a', 0.13, h + 0.2, X, y + h / 2, z, 0.09, 9), bx('#5b6b7a', 2.2, 0.13, 0.16, X, y + h + 0.12, z), ...[-1, 1].map(s => paint(new CylinderGeometry(0.15, 0.15, 0.1, 10).rotateZ(PI / 2).translate(X + s * 0.95, y + h + 0.02, z), '#2b3947')));
    stem(X, z, 0.2, -1, 99);
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 40; i++) {
      const z0 = A + ((B - A) * i) / 40,
        z1 = A + ((B - A) * (i + 1)) / 40,
        y0 = top(z0),
        y1 = top(z1),
        l = hypot(z1 - z0, y1 - y0);
      P.push(paint(new CylinderGeometry(0.025, 0.025, l, 5).rotateX(PI / 2 + atan2(y1 - y0, z0 - z1)).translate(X + s * 0.95, (y0 + y1) / 2, (z0 + z1) / 2), '#26333f'));
    }
  // where you get on, with a roof over it
  for (const [z, d] of [[A + 1.6, 1], [B - 1.5, -1]]) {
    const y = hAt(X, z);
    for (const s of [-1, 1]) stem(X + s * 1.5, z + d * 0.7, 0.1, -1, 99);
    P.push(bx('#b98a5c', 3.4, 0.12, 2, X, y + 0.05, z), ...[-1.5, 1.5].map(s => up('#6d4124', 0.08, 2.5, X + s, y + 1.25, z + d * 0.7, 0.08, 7)), paint(new BoxGeometry(3.9, 0.12, 2.1).rotateX(d * 0.16).translate(X, y + 2.6, z + d * 0.3), '#c23b32'), paint(new BoxGeometry(3.7, 0.16, 1.9).rotateX(d * 0.16).translate(X, y + 2.73, z + d * 0.3), '#f3f8fd'));
  }
  const q = put(P, mats.roof, 0, 0, 0, 0, false);
  q.whole = true;
  const chair = all([up('#2b3947', 0.03, 1.5, 0, -0.75, -0.28, 0.03, 6), bx('#e9a13b', 1.25, 0.08, 0.5, 0, -1.72, 0), bx('#e9a13b', 1.25, 0.5, 0.07, 0, -1.45, -0.26), bx('#2b3947', 0.06, 0.5, 0.06, 0, -1.62, -0.28)]);
  const c = new T.InstancedMesh(chair, mats.plain, 20);
  c.castShadow = true;
  c.boundingSphere = new T.Sphere(V(X, 16, (A + B) / 2), 46);
  scene.add(c);
  lift.chairs = c;
}
const LM = new T.Matrix4(),
  LQ = new T.Quaternion(),
  UPV = V(0, 1, 0),
  LV = V(0, 0, 0),
  L1 = V(1, 1, 1);
export const LEN = LIFT.z0 - LIFT.z1,
  SPEED = 5.6;
const SEATS = 20;
// chair number i: up on the left side, back down on the right
function chairs(t) {
  for (let i = 0; i < SEATS; i++) {
    const u = (((t * SPEED) / LEN + (i / SEATS) * 2) % 2 + 2) % 2,
      going = u < 1,
      z = going ? LIFT.z0 - u * LEN : LIFT.z1 + (u - 1) * LEN;
    LM.compose(LV.set(LIFT.x + (going ? 0.95 : -0.95), lift.top(z), z), LQ.setFromAxisAngle(UPV, going ? PI : 0), L1);
    lift.chairs.setMatrixAt(i, LM);
  }
  lift.chairs.instanceMatrix.needsUpdate = true;
}
// the next empty chair at the bottom: when it is there, as a clock time
export const nextChair = t => {
  const gap = (LEN * 2) / SEATS / SPEED;
  return Math.ceil(t / gap + 1e-6) * gap;
};
export const seatY = z => lift.top(z) - 1.68;
// ---- the woods: Old Fin's fire ----------------------------------------------------------------------------------------------------------------
export const CAMP = place('woods');
const fin = { k: null, tale: null, i: -1, n: -1 };
{
  const { x, z } = CAMP,
    L = [];
  for (let i = 0; i < 9; i++) L.push(ob('#77838f', 0.17 + (i % 3) * 0.02, cos((i / 9) * 6.283) * 0.6, 0.07, sin((i / 9) * 6.283) * 0.6, 1.1, 0.8, 1));
  for (let i = 0; i < 5; i++) L.push(paint(new CylinderGeometry(0.055, 0.07, 0.8, 8).rotateZ(0.8).rotateY((i / 5) * 6.283).translate(cos((i / 5) * 6.283) * 0.14, 0.2, -sin((i / 5) * 6.283) * 0.14), '#5d3d24'));
  // logs to sit on, a kettle, a tent
  for (const [a, l] of [[0.7, 1.9], [2.35, 1.7], [3.95, 1.9]]) wall(x + cos(a) * 2.1, z + sin(a) * 2.1, l / 2, 0.25, -1, 99, PI / 2 - a), L.push(paint(new CylinderGeometry(0.24, 0.26, l, 10).rotateZ(PI / 2).rotateY(-a + PI / 2).translate(cos(a) * 2.1, 0.2, sin(a) * 2.1), '#6d4124'), paint(new CylinderGeometry(0.16, 0.16, l * 0.8, 8).rotateZ(PI / 2).rotateY(-a + PI / 2).scale(1, 0.5, 1).translate(cos(a) * 2.1, 0.41, sin(a) * 2.1), '#f3f8fd'));
  L.push(ob('#3c4753', 0.2, 0.95, 0.18, -0.5), up('#3c4753', 0.03, 0.2, 1.17, 0.22, -0.5, 0.03, 6));
  L.push(paint(new ConeGeometry(1.5, 2.1, 4).rotateY(0.9).translate(-3.6, 1.02, -2.2), '#c9553f'), paint(new ConeGeometry(0.62, 1.3, 3).rotateY(0.3).translate(-2.95, 0.62, -1.55), '#5a2720'), up('#6d4124', 0.04, 0.6, -3.6, 2.2, -2.2, 0.03, 6));
  put(L, mats.plain, x, z);
  stem(x + 0.98, z - 0.5, 0.2, -1, 99);
  stem(x, z, 0.75, -1, 99);
  stem(x - 3.6, z - 2.2, 1.2, -1, 99);
  for (const [a, b, k, i] of [[-5.5, 1.5, 1.4, 1], [-4.6, 5, 1.25, 2], [0.6, 6.2, 1.5, 3], [4.8, 3.6, 1.3, 4], [-1.8, -5.6, 1.35, 5], [-6.4, -3.4, 1.2, 6]]) tree(x + a, z + b, k, i, false), stem(x + a, z + b, 0.3, -1, 99);
}
for (const [x, z] of stems) stem(x, z, 0.28, -1, 99);
// the same flames as in the town
const blaze = fire.now?.clone?.();
if (blaze) {
  // its own, because the town's thins out when it is in front of your eyes
  blaze.material = fire.now.material.clone();
  blaze.material.uniforms = { ...fire.now.material.uniforms, left: { value: 1 } };
  blaze.position.set(CAMP.x, hAt(CAMP.x, CAMP.z), CAMP.z);
  scene.add(blaze);
}
// All of these are his own. Tall, short, and never the same one twice running
export const TALES = [
  ['I caught a fish so big, the only way I could eat it is if I was twins.', 'So I went and asked my reflection.', 'He said he had already eaten.'],
  ['Winter of the long wind, it blew so hard my shadow left without me.', 'Came back in April.', 'With a tan.'],
  ['I had a sled dog once. Turned out he was a very polite walrus.', 'Fastest sled in the north, mind you.', 'Downhill.'],
  ['It got so cold one night, our words froze in the air.', 'We had to fry them in a pan to hear who was asking for the salt.'],
  ['I taught an iceberg to sit.', 'Took me nine years.', 'It has been the best-behaved iceberg ever since.'],
  ['They say I once missed a snowman from two steps away.', 'That is a lie.', 'It was one step, and he ducked.'],
  ['This old guitar has only one song in it.', 'I have been looking for the hole it goes out by.', 'Till then, I just play all the others.'],
  ['The Baron offered me a chair made of ice, real fancy.', 'I sat down a cowboy.', 'I stood up a lollipop.'],
];
{
  const k = (fin.k = new Penguin(1, { h: 'cowboy', p: 'solid' }));
  const a = 2.35;
  Object.assign(k, { x: CAMP.x + cos(a) * 1.72, z: CAMP.z + sin(a) * 1.72 });
  k.yaw = k.face = atan2(CAMP.x - k.x, CAMP.z - k.z);
  k.y = hAt(k.x, k.z);
  fin.gait = new Gait(k, () => {});
  const G = new T.Mesh(all([ob('#b8752f', 0.23, 0, 0, 0, 1, 1, 0.42), ob('#b8752f', 0.17, 0.27, 0.02, 0, 1, 1, 0.5), ob('#4a2c16', 0.075, 0.1, 0.01, 0.085, 1, 1, 0.3), bx('#5d3520', 0.6, 0.06, 0.05, 0.68, 0.05, 0.02), bx('#3a2415', 0.15, 0.09, 0.05, 1.02, 0.05, 0.02), bx('#f7e6c4', 0.85, 0.012, 0.012, 0.42, 0.03, 0.105)]), mats.indoor);
  G.position.set(-0.06, 0.52, 0.45);
  G.rotation.set(0, 0, 0.32);
  G.castShadow = true;
  ink(G);
  k.p.torso.add(G);
  k.show(false);
  fin.guitar = G;
}
// ---- the snow lab ---------------------------------------------------------------------------------------------------------------------------------
export const surface = new Surface(plot, LAB.x, LAB.z);
surface.update();
uPlot.value.set(LAB.x, LAB.z, 1);
plot.dirty = null;
scene.add(surface.mesh);
{
  // flags at the corners, and a low rope fence with a gate in each side: inside it you can build, outside you cannot
  const L = [];
  for (let side = 0; side < 4; side++)
    for (let i = 0; i <= 8; i++) {
      const q = -LAB.e - 0.35 + (i * (LAB.e * 2 + 0.7)) / 8,
        e = LAB.e + 0.35,
        [x, z] = [[q, -e], [e, q], [-q, e], [-e, -q]][side],
        y = hAt(LAB.x + x, LAB.z + z);
      if (i < 8 && i !== 4) L.push(up(i % 2 ? '#ffffff' : '#2f7df0', 0.05, 0.75, x, y + 0.27, z, 0.05, 7), ob('#f3f8fd', 0.075, x, y + 0.66, z, 1, 0.6, 1));
      if (i > 7 || i === 3 || i === 4) continue; // the gate
      const w = (LAB.e * 2 + 0.7) / 8,
        [x1, z1] = [[q + w, -e], [e, q + w], [-q - w, e], [-e, -q - w]][side],
        y1 = hAt(LAB.x + x1, LAB.z + z1);
      wall(LAB.x + (x + x1) / 2, LAB.z + (z + z1) / 2, side & 1 ? 0.06 : w / 2, side & 1 ? w / 2 : 0.06, -1, 99);
      for (let j = 0; j < 4; j++) {
        const at = v => V(x + (x1 - x) * v, y + (y1 - y) * v + 0.5 - 0.14 * sin(v * PI), z + (z1 - z) * v),
          a = at(j / 4),
          b = at((j + 1) / 4);
        L.push(paint(new CylinderGeometry(0.02, 0.02, a.distanceTo(b), 5).rotateX(PI / 2 + atan2(a.y - b.y, hypot(b.x - a.x, b.z - a.z))).rotateY(atan2(b.x - a.x, b.z - a.z)).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), '#e9a13b'));
      }
    }
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const x = a * (LAB.e + 0.1),
        z = b * (LAB.e + 0.1),
        y = hAt(LAB.x + x, LAB.z + z);
      L.push(up('#6d4124', 0.05, 1.7, x, y + 0.75, z, 0.05, 7), bx('#2f7df0', 0.62, 0.36, 0.04, x + 0.32, y + 1.4, z));
    }
  put(L, mats.roof, LAB.x, LAB.z, 0, 0, false);
}
// far away the same snow is drawn with a sixteenth of the triangles
const LOD = (() => {
  const n = Math.sqrt(plot.h.length),
    s = 5,
    c = i => min(n - 1, i),
    I = [];
  for (let z = 0; z < n - 1; z += s) for (let x = 0; x < n - 1; x += s) {
    const a = z * n + x, b = z * n + c(x + s), d = c(z + s) * n + x, e = c(z + s) * n + c(x + s);
    I.push(a, d, b, b, d, e);
  }
  return new T.BufferAttribute(new Uint32Array(I), 1);
})();
const near1 = pieces(surface.mesh, surface.g.index, (x, y, z) => grid(SPAN / 3.999, -SPAN / 2, -SPAN / 2)(x, z), [-1.2, 6]); // close by: in sixteen pieces, whole only from afar
surface.g.setIndex(LOD);
let told = () => {};
export const crew = new Crew(plot, [[-1.6, 5.4, 1.9], [-6.4, -2.6, 1.2], [1.6, -6, 1.2]], (k, v) => {
  if (k === 'say') told(v);
  if (k === 'thrown' || k === 'scooped') told.snow?.();
  if (k === 'landed') for (let i = 0; i < 5; i++) puff(LAB.x + v.x1 + r2() * 0.2, v.y1 + 0.1, LAB.z + v.z1 + r2() * 0.2, r2(), 0.6 + random(), r2(), 0.08, 0.5, ICY[i % 2]);
});
export const onTell = f => (told = f);
const LOOKS = [[5, { h: 'beanie', p: 'dots', f: 0 }], [0, { h: 'bucket', p: 'stripe', f: 0 }], [4, { h: 'party', p: 'solid', f: 0 }]];
const men = crew.men.map((m, i) => {
  const k = new Penguin(...LOOKS[i]);
  const g = new Gait(k, f => trails.add(f.x, f.z, 0.25, PI / 2 - f.yaw, [1, 1, 1], 0.6, -1, 0.56));
  return { m, k, g };
});
const lumps = new T.InstancedMesh(new SphereGeometry(0.21, 10, 8), mats.snow, 16);
lumps.frustumCulled = false;
lumps.castShadow = true;
lumps.count = 0;
scene.add(lumps);
// a line of wall across your way, a tower, or a whole fort, in the lab's own measure
export const spotAt = (x, z, yaw, d = 3) => [max(1.1 - LAB.e, min(LAB.e - 1.1, x - LAB.x + sin(yaw) * d)), max(1.1 - LAB.e, min(LAB.e - 1.1, z - LAB.z + cos(yaw) * d))];
const keep = v => max(1 - LAB.e, min(LAB.e - 1, v));
export function build(kind, x, z, yaw) {
  const [a, b] = spotAt(x, z, yaw),
    s = cos(yaw) * 1.9,
    c = -sin(yaw) * 1.9;
  if (kind === 'wall' || kind === 'low') return crew.wall(keep(a - s), keep(b - c), keep(a + s), keep(b + c), kind === 'low' ? HEIGHTS.low : HEIGHTS.tall);
  if (kind === 'tower') return crew.tower(a, b, HEIGHTS.tall);
  // the castle always goes in the same place: it takes most of the snow there is
  for (const X of [-3.1, 3.1]) crew.tower(X, -3.6, HEIGHTS.giant * 0.85);
  crew.wall(-3.1, -3.6, 3.1, -3.6, HEIGHTS.tall);
  crew.wall(-3.1, -3.6, -3.1, 0.1, 1.9);
  return crew.wall(3.1, -3.6, 3.1, 0.1, 1.9);
}
// where it would go: a blue shape in front of you, in the building zone only
const ghost = new T.Group(),
  foot = new T.Mesh(new BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new T.MeshBasicMaterial({ color: '#2f9bff', transparent: true, opacity: 0.4, depthWrite: false })),
  frame = new T.LineSegments(new T.EdgesGeometry(foot.geometry), new T.LineBasicMaterial({ color: '#1c6fd0', transparent: true, opacity: 0.75 }));
ghost.add(foot, frame);
foot.frustumCulled = frame.frustumCulled = false;
ghost.visible = false;
ghost.whole = true;
scene.add(ghost);
export function plan(kind, me) {
  if (kind === 'fort') kind = null;
  ghost.visible = !!kind;
  if (!kind) return;
  const [a, b] = kind === 'scoop' || kind === 'pack' ? [me.x - LAB.x + sin(me.yaw), me.z - LAB.z + cos(me.yaw)] : spotAt(me.x, me.z, me.yaw);
  const [w, h, d] = { wall: [3.8, HEIGHTS.tall, 0.7], block: [3.6, 2.4, 0.55], low: [3.8, HEIGHTS.low, 0.7], tower: [1.9, HEIGHTS.tall, 1.9], scoop: [0.5, 0.06, 0.5], pack: [0.5, 0.06, 0.5] }[kind];
  ghost.position.set(LAB.x + a, hAt(LAB.x + a, LAB.z + b) + 0.02, LAB.z + b);
  ghost.rotation.y = me.yaw;
  foot.scale.set(w, min(h, 0.14), d);
  frame.scale.set(w, h, d);
}
// something hits the snow hard: what was built breaks and slides down, and a blast leaves a hole
export function wreck(x, z, r, hole = 0) {
  if (!inLab(x, z, -r)) return 0;
  const a = x - LAB.x,
    b = z - LAB.z,
    n = plot.smash(a, b, r);
  if (hole && abs(a) < LAB.e - 1 && abs(b) < LAB.e - 1) {
    const v = plot.dig(a, b, hole, false, min(1.2, r * 0.6));
    for (let i = 0; i < 4; i++) plot.spill(max(-6.8, min(6.8, a + cos(i * 1.6) * r)), max(-6.8, min(6.8, b + sin(i * 1.6) * r)), v / 4, 0.5);
  }
  return n;
}
// a snowball that stays where it lands
export const stick = (x, z) => inLab(x, z, 1) && plot.put(x - LAB.x, z - LAB.z, 0.01);
// the crew and Old Fin: over they go, up they get, and on with it
const HEY = { crew: ['Hey! Working here!', 'Mind the wall!', 'I am on a break, then.', 'That goes in the report.'], fin: ['Easy, partner.', 'Right in the middle of a verse!', 'Had worse from a herring.'] };
export function bump(k, dx, dz, f = 1) {
  if (k.down) return;
  k.down = { t: 0, f, side: dx * cos(k.yaw) - dz * sin(k.yaw) > 0 ? 1 : -1, back: dx * sin(k.yaw) + dz * cos(k.yaw) > 0 ? 1 : -1 };
  const L = k === fin.k ? HEY.fin : HEY.crew;
  told.hey?.(L[(random() * L.length) | 0], k.x, k.y + 1.7, k.z);
}
export function hitFolk(x, z, r, dx, dz, f) {
  for (const k of people()) {
    const d = hypot(k.x - x, k.z - z);
    if (d < r) bump(k, dx || (k.x - x) / (d || 1), dz || (k.z - z) / (d || 1), f);
  }
}
// tips them over and back again, on top of whatever they were doing
function topple(k, dt) {
  const q = k.down;
  if (!q) return;
  const long = 0.9 + q.f * 0.5,
    u = (q.t += dt) / long;
  if (u >= 1) return void (k.down = null);
  const a = u < 0.18 ? sin((u / 0.18) * PI * 0.5) : u < 0.6 ? 1 + sin(u * 60) * 0.03 : 0.5 + 0.5 * cos(((u - 0.6) / 0.4) * PI);
  k.p.tilt.rotation.x += q.back * a * min(1.45, 0.75 + q.f * 0.5);
  k.p.tilt.rotation.z += q.side * a * 0.25;
  for (const s of [0, 1]) k.p.fl[s].rotation.z += (s ? 1 : -1) * a * (1 + sin(u * 40) * 0.3);
}
export const packed = (x, z) => inLab(x, z) && plot.pack[plot.at(x - LAB.x, z - LAB.z)] > 0.5;
export function clean() {
  crew.reset();
  plot.reset();
}
// ---- every picture ----------------------------------------------------------------------------------------------------------------------------------
// what is too small to make out from where you are is left out. Penguins and bigger things are listed once, by size
const far = [];
export function list(skip) {
  for (const o of scene.children) {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isLand || o.whole || o === surface.mesh || !o.frustumCulled || !o.geometry.attributes.position || o.geometry.attributes.position.count < 9 || skip(o)) continue;
    o.geometry.computeBoundingSphere();
    const s = o.geometry.boundingSphere;
    if (s.radius * o.scale.x > 12 || o.material.isShaderMaterial) continue;
    far.push({ o, c: s.center.clone(), r: s.radius * o.scale.x, out: false });
  }
}
let beat = 0;
const eye0 = new T.Vector3(1e4, 0, 0);
// the crew walks round a wall of blocks, not through it
const round1 = k => crossing(k, 0.3, k.y);
export const shown = { left: 0 };
const LQ1 = new T.Vector3();
export function thin(eye, now = false) {
  // now and then is enough, but somewhere else all at once (the map, a hole) it cannot wait: everything far away was drawn for a moment
  if (beat++ % 12 && !now && eye.distanceToSquared(eye0) < 36) return;
  eye0.copy(eye);
  shown.left = 0;
  // a clump of trees you can hardly make out has a fraction of the triangles
  for (const o of wood2) {
    if (o.geometry !== SPARE) o.near1 = o.geometry;
    o.boundingSphere || o.computeBoundingSphere();
    const g = LQ1.copy(o.boundingSphere.center).distanceTo(eye) - o.boundingSphere.radius > 16 ? SPARE : o.near1;
    if (o.geometry !== g) o.geometry = g;
  }
  for (const q of far) {
    const d = LQ1.copy(q.c).multiply(q.o.scale).applyQuaternion(q.o.quaternion).add(q.o.position).distanceTo(eye),
      out = d > min(q.o.near ?? 999, 12 + q.r * 34) - (q.out ? 1 : 0);
    if (out !== q.out) {
      q.out = out;
      q.o.traverse(c => c.layers.set(out ? 9 : 0));
    }
    shown.left += out;
  }
}
const near = (p, me, d) => hypot(p.x - me.x, p.z - me.z) < d;
const eye1 = { x: 0, z: 0 };
export let camp = false; // the fire in the woods is lit
export function tick(dt, t, me, dark, wind) {
  eye1.x = me.x;
  eye1.z = me.z;
  // the lab
  const lab = near(LAB, me, 24);
  if (lab || crew.busy || crew.air.length || plot.falling.length) crew.tick(dt);
  if (plot.dirty) surface.touch(plot.dirty), (plot.dirty = null);
  surface.tick(dt);
  const close = near(LAB, me, 15);
  near1.whole(!close);
  for (const { m, k, g } of men) {
    if (k.hidden !== !lab) k.show(lab);
    if (!lab) continue;
    if (!k.down) Object.assign(k, { x: LAB.x + m.x, z: LAB.z + m.z, y: m.y, yaw: m.yaw, face: m.yaw }), round1(k);
    g.walk(dt, k.down ? 0 : m.vx, k.down ? 0 : m.vz, m.ice);
    k.pose(t, dt);
    g.body(t);
    const a = m.act;
    if (a) {
      // down to the snow, then up and over
      const u = min(1, a.t / a.long),
        f = u < 0.45 ? sin((u / 0.45) * PI * 0.5) : 1 - (u - 0.45) / 0.55,
        up1 = a.k === 'build' || a.k === 'pack';
      k.p.tilt.rotation.x += up1 ? -0.12 * f : 0.5 * f;
      for (const s of [0, 1]) k.p.fl[s].rotation.set(up1 ? -2.6 * f : -0.9 * f, 0, (s ? 1 : -1) * 0.25);
    } else if (m.load) for (const s of [0, 1]) k.p.fl[s].rotation.set(-1.15, 0, (s ? 1 : -1) * 0.12);
    topple(k, dt);
    g.place(k.down ? 1 : 0, true);
  }
  let n = 0;
  if (lab) {
    for (const q of crew.air) {
      const u = q.t;
      LM.makeScale(1, 1, 1).setPosition(LAB.x + q.x, q.y, LAB.z + q.z);
      if (n < 16 && u >= 0) lumps.setMatrixAt(n++, LM);
    }
    for (const { m } of men) if (m.load && n < 16) lumps.setMatrixAt(n++, LM.makeScale(1, 1, 1).setPosition(LAB.x + m.x + sin(m.yaw) * 0.52, m.y + 0.62, LAB.z + m.z + cos(m.yaw) * 0.52));
  }
  lumps.count = n;
  lumps.visible = n > 0;
  if (n) lumps.instanceMatrix.needsUpdate = true;
  // the lift
  if (hypot(me.x - LIFT.x, max(0, LIFT.z1 - me.z, me.z - LIFT.z0)) < 60) chairs(t);
  // steam over the pool
  for (const q of turning) if (near(q.o.position, me, 26)) q.o.rotation.z += dt * q.v * (1 + abs(wind));
  card.tick(dt, t, me);
  // smoke from every chimney with somebody at home, and off the grill
  for (const k in houses) {
    const q = houses[k];
    if (!near(q, me, 32)) continue;
    if (q.smoke && random() < dt * 2.6) puff(q.smoke[0] + r2() * 0.06, q.smoke[2], q.smoke[1] + r2() * 0.06, 0.12 + wind * 0.35, 0.75, r2() * 0.08, 0.2, 2.6, SMOKE[random() < 0.7 ? 0 : 1], -0.1, 0.25);
    if (q.grill && random() < dt * 4) puff(q.grill[0] + r2() * 0.2, q.y + 0.95, q.grill[1] + r2() * 0.2, wind * 0.3, 0.7, r2() * 0.1, 0.07, 1.1, SMOKE[0], -0.1, 0.3);
  }
  if (near(POOL, me, 24) && random() < dt * 9) puff(POOL.x + r2() * 1.3, POOL.y + 0.1, POOL.z + r2() * 1.1, wind * 0.2, 0.5, r2() * 0.1, 0.32, 1.8, SMOKE[0], -0.1, 0.2);
  // Old Fin
  const by = near(CAMP, me, 30);
  camp = dark && by;
  if (blaze) blaze.visible = camp;
  if (fin.k.hidden !== !camp) fin.k.show(camp);
  if (camp) {
    const k = fin.k,
      telling = !!fin.tale;
    k.look = telling && near(CAMP, me, 7) ? [me.x, me.z] : null;
    k.pose(t, dt);
    k.p.tilt.rotation.z += sin(t * 1.6) * 0.045;
    k.p.fl[0].rotation.set(-1.0, 0, -0.95);
    k.p.fl[1].rotation.set(-0.95 + (telling ? sin(t * 2.2) * 0.12 : sin(t * 9.5) * 0.2), 0, 0.5 + (telling ? 0 : sin(t * 9.5) * 0.12));
    topple(k, dt);
    fin.gait.place(k.down ? 1 : 0, true);
    if (random() < dt * 12) puff(CAMP.x + r2() * 0.2, 0.7, CAMP.z + r2() * 0.2, r2() * 0.2 + wind * 0.3, 1.8 + random(), r2() * 0.2, 0.05, 0.8, HOT[1], -0.3, 0.9);
    if (random() < dt * 3) puff(CAMP.x, 1.4, CAMP.z, 0.3 * wind + r2() * 0.1, 1, r2() * 0.1, 0.3, 2, SMOKE[1], -0.15, 0.2);
    const T1 = fin.tale;
    if (T1) {
      T1.t += dt;
      if (T1.t > T1.long) {
        T1.n++;
        T1.t = 0;
        if (T1.n >= T1.L.length) (fin.tale = null), told.tale?.('');
        else (T1.long = 1.9 + T1.L[T1.n].length * 0.05), told.tale?.(T1.L[T1.n]);
      }
      if (T1 && !near(CAMP, me, 11)) (fin.tale = null), told.tale?.('');
    } else if (near(CAMP, me, 12)) {
      // a slow waltz of his own, two chords, one plucked string at a time
      fin.beat = (fin.beat || 0) - dt;
      if (fin.beat < 0) {
        fin.beat = 0.34;
        fin.n++;
        const bar = Math.floor(fin.n / 6) % 4,
          root = [196, 147, 165, 147][bar];
        told.pluck?.(root * [1, 1.5, 2, 2.5, 2, 1.5][fin.n % 6] * (fin.n % 24 === 23 ? 1.125 : 1), max(0, 1 - hypot(CAMP.x - me.x, CAMP.z - me.z) / 12));
      }
    }
  } else if (fin.tale) (fin.tale = null), told.tale?.('');
}
export function story() {
  fin.i = (fin.i + 1 + ((random() * (TALES.length - 1)) | 0)) % TALES.length;
  const L = TALES[fin.i];
  fin.tale = { L, n: 0, t: 0, long: 1.9 + L[0].length * 0.05 };
  told.tale?.(L[0]);
}
export const telling = () => !!fin.tale;
// what you can do right where you are
export function offer(me, dark) {
  if (hypot(me.x - LIFT.x, me.z - LIFT.z0 - 1.2) < 2.3) return ['lift', 'Ride up'];
  if (near(CAMP, me, 4.2) && dark && !fin.tale) return ['tale', 'Hear a tale'];
  if (near(CAMP, me, 4.2) && !dark) return ['dusk', 'Wait for dusk'];
  const way = card.offer(me);
  if (way) return way;
  for (const k in houses) {
    if (HOUSE && k === 'cards') continue; // that door opens
    const q = houses[k],
      [x, z] = q.at(k === 'chef' ? -1.35 : k === 'skids' ? 1.45 : k === 'rosie' ? -0.4 : k === 'scarlet' ? -1.15 : 0, k === 'baron' ? 2.9 : 2.7);
    if (hypot(x - me.x, z - me.z) < 1.15) return ['knock', 'Knock', { id: k, who: HOMES.find(h => h.id === k)?.who }];
  }
  return null;
}
export const floor = (x, z) => {
  const p = pier(x, z);
  if (p) return max(0, p.y - hAt(x, z));
  // the boards of the porch
  const q = houses.cards;
  if (HOUSE) {
    // the porch to the street and the one to the sea
    const u = z - q.z,
      v = x - q.x;
    return u > -4.7 && u < 1.5 && ((v > -1.52 && v < 0.1 && u < 0.6) || (v > 5.1 && v < 6.5)) ? max(0, q.y + 0.16 - hAt(x, z)) : 0;
  }
  return abs(x - q.x) < 2.65 && z > q.z + 1.8 && z < q.z + 4.1 ? max(0, q.y + 0.16 - hAt(x, z)) : 0;
};
over.f = floor;
let knocks = 0;
export const answer = id => SAYS[id][knocks++ % SAYS[id].length];
// a door that slams or a good knock shakes the eave over it
export const shake = id => {
  const q = houses[id].roof;
  if (!q || random() < 0.45) return 0;
  return (q.dirty = true), (q.still = 0), q.release(0, r2() * 0.4, q.L1 - 1.3, 0.5);
};
letters();
export { here, houses, card };
export const parts = { men, fin, lift, far, here };
export const people = () => (hypot(LAB.x - eye1.x, LAB.z - eye1.z) < 24 ? [...men.map(q => q.k), ...(camp ? [fin.k] : [])] : camp ? [fin.k] : []);

// What stands on the island outside the town square, and what moves there: the snow lab and its crew, the chairlift, Old Fin at his fire, six
// homes, the card cabin with its dock, and the signs. Where everything goes is in island.js. This is the first round: you can walk to all of
// it and the outdoor parts work. The rooms behind the doors are still to come.
import * as T from 'three';
import { BoxGeometry, ConeGeometry, CylinderGeometry, SphereGeometry } from 'three';
import { all, rb, up, ob, add, mats, tree, stems, fire } from './town.js';
import { scene, hAt, puff, trails } from './world.js';
import { PLACES, HOMES, LAB, LIFT, DOCK, RUNS, LAKE, plot, inLab, place, onDock } from './island.js';
import { Surface, uPlot } from '../snowlab/surface.mjs';
import { Crew, HEIGHTS } from '../snowlab/crew.mjs';
import { Penguin } from './game/penguin.js';
import { Gait } from './gait.js';
import { solids, box, drum } from './solids.js';
import { ink } from './look.js';
import { paint } from './game/brawl-kit.js';
import { ICY, SMOKE, HOT } from './palette.js';
import { V, r2 } from './util.js';
const { sin, cos, PI, min, max, abs, hypot, atan2, random } = Math;
export const wide = []; // what you can walk into out here. The town's own list is gone through by every body in it, so these are kept apart
const wall = (...a) => (wide.push(box(...a)), solids.pop()),
  stem = (...a) => (wide.push(drum(...a)), solids.pop());
const here = []; // everything built here, for the shots and for leaving out what is too far to see
const put = (L, m, x, z, ry = 0, y = hAt(x, z), line = true) => {
  const o = add(all(L), m, x, y, z, ry, line);
  here.push(o);
  return o;
};
const bx = (c, w, h, d, x = 0, y = 0, z = 0) => paint(new BoxGeometry(w, h, d).translate(x, y, z), c),
  slab = (c, w, h, d, x, y, z, rz) => paint(new BoxGeometry(w, h, d).rotateZ(rz).translate(x, y, z), c);
// ---- signs: one picture with every name on it, one draw for all of them ------------------------------------------------------------------
{
  const W = 512,
    H = 72,
    names = [...PLACES.map(p => [p.name, p.color]), ...RUNS.map(r => [r.name, r.color]), ...HOMES.map(h => [h.who[0].toUpperCase() + h.who.slice(1), h.wall])],
    c = document.createElement('canvas');
  c.width = W;
  c.height = H * names.length;
  const q = c.getContext('2d'),
    t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  const draw = () => {
    names.forEach(([n, k], i) => {
      q.fillStyle = '#f7e6c4';
      q.fillRect(0, i * H, W, H);
      q.fillStyle = k;
      q.fillRect(0, i * H, 26, H);
      q.fillStyle = '#3a2415';
      q.textBaseline = 'middle';
      q.textAlign = 'center';
      for (let s = 50; s > 20; s -= 2) {
        q.font = s + 'px Bagel, sans-serif';
        if (q.measureText(n).width < W - 70) break;
      }
      q.fillText(n, W / 2 + 13, i * H + H / 2 + 2);
    });
    t.needsUpdate = true;
  };
  draw();
  document.fonts.load('40px Bagel').then(draw, () => {});
  const faces = [],
    posts = [];
  const M = new T.Matrix4(),
    Q = new T.Quaternion(),
    ONE = V(1, 1, 1);
  const sign = (n, x, z, yaw, h = 1.45, w = 1.7) => {
    const i = names.findIndex(q => q[0] === n),
      tall = (w * H) / W + 0.02;
    M.compose(V(x, hAt(x, z), z), Q.setFromAxisAngle(V(0, 1, 0), yaw), ONE);
    for (const s of [1, -1]) {
      const g = new T.PlaneGeometry(w, tall),
        u = g.attributes.uv;
      for (let k = 0; k < 4; k++) u.setY(k, 1 - (i + 1 - u.getY(k)) / names.length);
      if (s < 0) g.rotateY(PI);
      faces.push(g.translate(0, h, s * 0.045).applyMatrix4(M).toNonIndexed());
    }
    posts.push(...[bx('#8a5a33', w + 0.1, tall + 0.1, 0.07, 0, h, 0), up('#6d4124', 0.055, h, -w * 0.36, h / 2 - 0.1, 0, 0.05, 7), up('#6d4124', 0.055, h, w * 0.36, h / 2 - 0.1, 0, 0.05, 7)].map(g => g.applyMatrix4(M)));
    return i;
  };
  sign('Snow lab', -18.2, 5.6, 1.25);
  sign('Village', -37.8, 0.2, 1.4);
  sign("Old Fin's camp", -22.6, 16.6, 0.9);
  sign('Card cabin', -3.4, -12.4, 0.7);
  sign('Frozen lake', -11.2, -10.6, 0.5);
  sign('Slide hill', -29, -14.9, 0.2);
  for (const r of RUNS) sign(r.name, r.x + 2.6, -47.4, PI, 1.5, 1.5);
  for (const h of HOMES) sign(h.who[0].toUpperCase() + h.who.slice(1), h.x + sin(h.yaw + 0.75) * 2.7, h.z + cos(h.yaw + 0.75) * 2.7, h.yaw, 0.95, 0.95);
  const g = new T.BufferGeometry(),
    N = faces.length * 6;
  for (const [k, n] of [['position', 3], ['normal', 3], ['uv', 2]]) {
    const a = new Float32Array(N * n);
    faces.forEach((f, i) => a.set(f.attributes[k].array, i * 6 * n));
    g.setAttribute(k, new T.BufferAttribute(a, n));
  }
  const o = new T.Mesh(g, new T.MeshStandardMaterial({ map: t, roughness: 0.85 }));
  o.receiveShadow = true;
  scene.add(o);
  const p = add(all(posts), mats.plain, 0, 0, 0, 0, false);
  p.whole = o.whole = true; // all over the island: never left out as one far thing
}
// ---- six homes ------------------------------------------------------------------------------------------------------------------------------
const glass = [],
  POOL = { x: 0, z: 0 };
function house(x, z, yaw, wallC, roofC, extra = [], [w, d, h] = [3.5, 3, 2], trim = '#f4ead6') {
  const L = [],
    dark = new T.Color(wallC).multiplyScalar(0.82).getStyle(),
    y0 = hAt(x, z);
  for (let i = 0; i < 6; i++) L.push(rb(i % 2 ? wallC : dark, w, h / 6 + 0.015, d, 0, (i + 0.5) * (h / 6) + 0.12, 0, 0.05));
  L.push(bx('#8d99a6', w + 0.16, 0.3, d + 0.16, 0, 0.02, 0));
  // gables
  for (const s of [-1, 1]) {
    const g = new T.CylinderGeometry(0, w * 0.5, 1.15, 4, 1, false, PI / 4).scale(1.414, 1, 0.09).translate(0, h + 0.68, s * (d / 2 - 0.12));
    L.push(paint(g, wallC));
  }
  const a = atan2(1.15, w / 2 + 0.1),
    l = hypot(w / 2 + 0.5, 1.3);
  for (const s of [-1, 1]) {
    const cx = (s * (w / 2 + 0.36)) / 2,
      cy = h + 0.66;
    L.push(slab(roofC, l, 0.13, d + 0.7, cx, cy, 0, -s * a));
    // snow on it, thicker towards the ridge, with the eaves showing
    L.push(paint(new SphereGeometry(1, 14, 8).scale(l * 0.44, 0.17, d / 2 + 0.22).rotateZ(-s * a).translate(cx - s * 0.12, cy + 0.12, 0), '#f3f8fd'));
  }
  L.push(paint(new CylinderGeometry(0.17, 0.17, d + 0.62, 8).rotateX(PI / 2).translate(0, h + 1.32, 0), '#f3f8fd'));
  L.push(bx('#8a6f62', 0.42, 1, 0.42, w * 0.28, h + 1.15, -d * 0.2), ob('#f3f8fd', 0.27, w * 0.28, h + 1.68, -d * 0.2, 1, 0.45, 1));
  // door, step, window frames
  const f = d / 2;
  L.push(rb(trim, 0.98, 1.6, 0.1, 0, 0.92, f + 0.02, 0.05), rb('#5d3520', 0.8, 1.46, 0.12, 0, 0.88, f + 0.06, 0.05), ob('#f2b61f', 0.05, 0.27, 0.9, f + 0.15), bx('#a9b6c4', 1.2, 0.16, 0.6, 0, 0.08, f + 0.3));
  for (const s of [-1, 1]) {
    L.push(rb(trim, 0.72, 0.72, 0.08, s * w * 0.33, 1.25, f + 0.02, 0.04), ob('#f3f8fd', 0.36, s * w * 0.33, 0.9, f + 0.08, 1, 0.24, 0.4));
    for (const [px, pz, r] of [[s * w * 0.33, f + 0.07, 0], [s * (w / 2 + 0.01), 0, PI / 2]]) {
      if (r) L.push(rb(trim, 0.08, 0.76, 0.76, px, 1.25, pz, 0.04));
      glass.push(new BoxGeometry(0.54, 0.54, 0.05).rotateY(r).translate(px + (r ? s * 0.04 : 0), 1.25, pz).applyMatrix4(new T.Matrix4().makeRotationY(yaw).setPosition(x, y0, z)));
    }
  }
  put([...L, ...extra], mats.plain, x, z, yaw, y0);
  wall(x, z, w / 2 + 0.05, d / 2 + 0.05, -1, 99, yaw);
}
const HOW = {
  // a rack of fish and an open fire pit
  chef: () => [...[-1, 1].map(s => up('#6d4124', 0.05, 1.5, 2.7 + s * 0.7, 0.75, 0.9, 0.05, 7)), bx('#6d4124', 1.6, 0.06, 0.06, 2.7, 1.45, 0.9), ...[0, 1, 2, 3].map(i => ob(['#7fb2c9', '#e08a6a'][i % 2], 0.13, 2.15 + i * 0.36, 1.12, 0.9, 0.55, 1.9, 0.35)), up('#4b5663', 0.3, 0.3, 2.7, 0.15, 2, 0.36, 12)],
  // a sled, and a jump made of planks
  skids: () => [bx('#c8453c', 0.75, 0.08, 1.7, 2.7, 0.34, 1.3), ...[-1, 1].map(s => bx('#4b5663', 0.07, 0.1, 1.9, 2.7 + s * 0.3, 0.1, 1.3)), ...[-1, 1].map(s => bx('#6d4124', 0.07, 0.24, 0.07, 2.7 + s * 0.3, 0.22, 1.7)), paint(new BoxGeometry(1.2, 0.09, 1.7).rotateX(-0.34).translate(-2.9, 0.36, 1), '#b57b45'), bx('#7a4a2a', 1.2, 0.55, 0.12, -2.9, 0.3, 0.25)],
  // pillars of ice, and a ball on the ridge
  baron: () => [...[-1, 1].flatMap(s => [up('#a9dcf0', 0.17, 2, s * 1.05, 1, 2.05, 0.15, 10), ob('#cdeefa', 0.2, s * 1.05, 2.1, 2.05)]), bx('#a9dcf0', 2.6, 0.2, 0.75, 0, 2.3, 1.95), ob('#cdeefa', 0.24, 0, 3.6, 1.6)],
  // tubs with winter berries, a bench to read on
  rosie: () => [...[-2.5, 2.5].flatMap(x => [up('#9c6b45', 0.3, 0.45, x, 0.22, 1.7, 0.36, 10), ob('#2f6b48', 0.38, x, 0.62, 1.7, 1, 0.85, 1), ...[0, 1, 2, 3, 4].map(i => ob('#e0405a', 0.07, x + cos(i * 1.3) * 0.33, 0.68 + sin(i * 2) * 0.12, 1.7 + sin(i * 1.3) * 0.33))]), bx('#b57b45', 1.3, 0.08, 0.42, 2.9, 0.42, -0.2), bx('#b57b45', 1.3, 0.4, 0.07, 2.9, 0.75, -0.42), bx('#4a3524', 0.08, 0.4, 0.36, 2.4, 0.2, -0.2), bx('#4a3524', 0.08, 0.4, 0.36, 3.4, 0.2, -0.2), bx('#c8453c', 0.24, 0.05, 0.3, 2.7, 0.49, -0.15)],
  // a big paper sun over the door
  sunny: () => [paint(new CylinderGeometry(0.4, 0.4, 0.08, 18).rotateX(PI / 2).translate(0, 2.5, 1.62), '#ffd23d'), ...Array.from({ length: 10 }, (_, i) => paint(new ConeGeometry(0.1, 0.28, 5).rotateZ(-(i * PI) / 5).translate(sin((i * PI) / 5) * 0.58, 2.5 + cos((i * PI) / 5) * 0.58, 1.62), '#ff9f2e')), ob('#ff7a5c', 0.36, 2.7, 0.36, 1.4), ob('#4fb3e8', 0.22, 2.25, 0.22, 1.9)],
  // a telescope and a rucksack ready to go
  scarlet: () => [...[0, 2.1, 4.2].map(a => paint(new CylinderGeometry(0.03, 0.03, 1.1, 6).rotateZ(0.3).rotateY(a).translate(2.7 + cos(a) * 0.16, 0.5, 1.3 - sin(a) * 0.16), '#4a3524')), paint(new CylinderGeometry(0.09, 0.13, 1.1, 10).rotateX(1.1).translate(2.7, 1.15, 1.35), '#c79a3a'), ob('#b0483f', 0.32, -2.5, 0.32, 1.6, 0.9, 1.1, 0.7), up('#e7d3a1', 0.08, 0.7, -2.5, 0.75, 1.6, 0.08, 8)],
};
for (const h of HOMES) house(h.x, h.z, h.yaw, h.wall, h.roof, HOW[h.id]());
{
  // the green in the middle: a tree with lamps on it
  const { x, z } = place('village'),
    L = [];
  for (let i = 0; i < 5; i++) L.push(paint(new ConeGeometry(1.25 - i * 0.22, 1.05, 11).translate(0, 0.95 + i * 0.55, 0), i % 2 ? '#2c6a4a' : '#235940'), paint(new ConeGeometry(1.0 - i * 0.18, 0.4, 11).translate(0, 1.33 + i * 0.55, 0), '#eef6fb'));
  for (let i = 0; i < 26; i++) L.push(ob(['#ffd23d', '#ff6a55', '#6fd0ff', '#ffffff'][i % 4], 0.075, cos(i * 2.4) * (1.22 - i * 0.041), 0.62 + i * 0.106, sin(i * 2.4) * (1.22 - i * 0.041)));
  L.push(up('#4a3524', 0.16, 0.8, 0, 0.3, 0, 0.14, 8), ob('#ffd23d', 0.17, 0, 3.75, 0));
  put(L, mats.plain, x, z);
  stem(x, z, 0.9, -1, 99);
}
// ---- the card cabin: red roof, blue walls, a deck, a pool somebody keeps warm, a dock out over the sea ----------------------------------------
{
  const { x, z } = place('cards');
  house(x, z, 0.35, '#4c86b8', '#c23b32', [bx('#b98a5c', 5.6, 0.14, 1.5, 0, 0.07, 2.2), ...[-2.6, 2.6].map(s => up('#8a5a33', 0.07, 1, s, 0.5, 2.85, 0.07, 7)), bx('#8a5a33', 0.9, 0.06, 0.9, 1.7, 0.72, 2.3), up('#6d4124', 0.07, 0.6, 1.7, 0.42, 2.3, 0.07, 7), ...[0, 1, 2].map(i => bx(['#ffffff', '#e8574a', '#ffffff'][i], 0.16, 0.012, 0.22, 1.5 + i * 0.2, 0.757, 2.25 + (i % 2) * 0.12))], [4.6, 3.4, 2.3]);
  const px = x - 0.9,
    pz = z + 5.4;
  put([paint(new T.TorusGeometry(1, 0.2, 8, 26).rotateX(PI / 2).scale(1.7, 1, 1.05).translate(0, 0.1, 0), '#c9d6e2')], mats.plain, px, pz);
  const water = new T.Mesh(new T.CircleGeometry(1, 26).rotateX(-PI / 2).scale(1.65, 1, 1), new T.MeshStandardMaterial({ color: '#35b7c9', roughness: 0.06, emissive: '#0c5e70', emissiveIntensity: 0.55 }));
  water.position.set(px, hAt(px, pz) + 0.13, pz);
  scene.add(water);
  here.push(water);
  stem(px, pz, 1.45, -1, 99);
  POOL.x = px;
  POOL.z = pz;
  const L = [];
  for (let i = 0; i * 0.42 < DOCK.x1 - DOCK.x0; i++) L.push(bx(i % 3 ? '#a87a4c' : '#b98a5c', 0.38, 0.09, DOCK.w * 2, DOCK.x0 + i * 0.42 + 0.2, DOCK.y - 0.045, 0));
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) L.push(up('#6d4124', 0.09, 2.6, DOCK.x0 + 0.8 + i * 1.95, -0.75, s * (DOCK.w + 0.02), 0.08, 8), ob('#f3f8fd', 0.11, DOCK.x0 + 0.8 + i * 1.95, 0.56, s * (DOCK.w + 0.02), 1, 0.5, 1));
  put(L, mats.plain, 0, DOCK.z, 0, 0);
}
{
  const g = new T.BufferGeometry(),
    N = glass.map(q => q.toNonIndexed());
  for (const k of ['position', 'normal']) {
    const a = new Float32Array(N.reduce((s, q) => s + q.attributes[k].array.length, 0));
    let i = 0;
    for (const q of N) a.set(q.attributes[k].array, i), (i += q.attributes[k].array.length);
    g.setAttribute(k, new T.BufferAttribute(a, 3));
  }
  const o = new T.Mesh(g, mats.glass);
  o.whole = true;
  scene.add(o);
}
// ---- the hill: poles down each run, the jump, the lift --------------------------------------------------------------------------------------
const lift = { chairs: null, y: [] };
{
  const L = [];
  for (const r of RUNS)
    for (let i = 0; i < 6; i++)
      for (const s of [-1, 1]) {
        const x = r.x + s * 3.1,
          z = -45 + i * 4.6,
          y = hAt(x, z);
        L.push(up(r.color, 0.045, 1.5, x, y + 0.7, z, 0.045, 6), bx(r.color, 0.5, 0.26, 0.04, x + 0.26, y + 1.3, z));
      }
  const o = put(L, mats.plain, 0, 0, 0, 0, false);
  o.whole = true;
  // the lift: pylons, a rope that sags a little, twelve chairs going round
  const P = [],
    X = LIFT.x,
    A = LIFT.z0,
    B = LIFT.z1,
    top = z => {
      const u = (A - z) / (A - B);
      return hAt(X, A) + 3.5 + (hAt(X, B) - hAt(X, A)) * u + 1.5 * sin(u * PI);
    };
  lift.top = top;
  for (const z of [A - 0.6, A - 8.5, A - 16, A - 23.5, B + 0.6]) {
    const y = hAt(X, z),
      h = top(z) - y;
    P.push(up('#5b6b7a', 0.13, h + 0.2, X, y + h / 2, z, 0.09, 9), bx('#5b6b7a', 2.2, 0.13, 0.16, X, y + h + 0.12, z), ...[-1, 1].map(s => paint(new CylinderGeometry(0.15, 0.15, 0.1, 10).rotateZ(PI / 2).translate(X + s * 0.95, y + h + 0.02, z), '#2b3947')));
    stem(X, z, 0.2, -1, 99);
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 16; i++) {
      const z0 = A + ((B - A) * i) / 16,
        z1 = A + ((B - A) * (i + 1)) / 16,
        y0 = top(z0),
        y1 = top(z1),
        l = hypot(z1 - z0, y1 - y0);
      P.push(paint(new CylinderGeometry(0.025, 0.025, l, 5).rotateX(PI / 2 + atan2(y1 - y0, z0 - z1)).translate(X + s * 0.95, (y0 + y1) / 2, (z0 + z1) / 2), '#26333f'));
    }
  // where you get on, with a roof over it
  for (const [z, d] of [[A + 1.6, 1], [B - 1.5, -1]]) {
    const y = hAt(X, z);
    P.push(bx('#b98a5c', 3.4, 0.12, 2, X, y + 0.05, z), ...[-1.5, 1.5].map(s => up('#6d4124', 0.08, 2.5, X + s, y + 1.25, z + d * 0.7, 0.08, 7)), paint(new BoxGeometry(3.9, 0.12, 2.1).rotateX(d * 0.16).translate(X, y + 2.6, z + d * 0.3), '#c23b32'), paint(new BoxGeometry(3.7, 0.16, 1.9).rotateX(d * 0.16).translate(X, y + 2.73, z + d * 0.3), '#f3f8fd'));
  }
  const q = put(P, mats.plain, 0, 0, 0, 0, false);
  q.whole = true;
  const chair = all([up('#2b3947', 0.03, 1.5, 0, -0.75, -0.28, 0.03, 6), bx('#e9a13b', 1.25, 0.08, 0.5, 0, -1.72, 0), bx('#e9a13b', 1.25, 0.5, 0.07, 0, -1.45, -0.26), bx('#2b3947', 0.06, 0.5, 0.06, 0, -1.62, -0.28)]);
  const c = new T.InstancedMesh(chair, mats.plain, 12);
  c.castShadow = true;
  c.boundingSphere = new T.Sphere(V(X, 8, (A + B) / 2), 22);
  scene.add(c);
  lift.chairs = c;
}
const LM = new T.Matrix4(),
  LQ = new T.Quaternion(),
  UPV = V(0, 1, 0),
  LV = V(0, 0, 0),
  L1 = V(1, 1, 1);
export const LEN = LIFT.z0 - LIFT.z1,
  SPEED = 2.9;
// chair number i: up on the left side, back down on the right
function chairs(t) {
  for (let i = 0; i < 12; i++) {
    const u = (((t * SPEED) / LEN + (i / 12) * 2) % 2 + 2) % 2,
      going = u < 1,
      z = going ? LIFT.z0 - u * LEN : LIFT.z1 + (u - 1) * LEN;
    LM.compose(LV.set(LIFT.x + (going ? 0.95 : -0.95), lift.top(z), z), LQ.setFromAxisAngle(UPV, going ? PI : 0), L1);
    lift.chairs.setMatrixAt(i, LM);
  }
  lift.chairs.instanceMatrix.needsUpdate = true;
}
// the next empty chair at the bottom: when it is there, as a clock time
export const nextChair = t => {
  const gap = (LEN * 2) / 12 / SPEED;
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
  for (const [a, l] of [[0.7, 1.9], [2.35, 1.7], [3.95, 1.9]]) L.push(paint(new CylinderGeometry(0.24, 0.26, l, 10).rotateZ(PI / 2).rotateY(-a + PI / 2).translate(cos(a) * 2.1, 0.2, sin(a) * 2.1), '#6d4124'), paint(new CylinderGeometry(0.16, 0.16, l * 0.8, 8).rotateZ(PI / 2).rotateY(-a + PI / 2).scale(1, 0.5, 1).translate(cos(a) * 2.1, 0.41, sin(a) * 2.1), '#f3f8fd'));
  L.push(ob('#3c4753', 0.2, 0.95, 0.18, -0.5), up('#3c4753', 0.03, 0.2, 1.17, 0.22, -0.5, 0.03, 6));
  L.push(paint(new ConeGeometry(1.5, 2.1, 4).rotateY(0.9).translate(-3.6, 1.02, -2.2), '#c9553f'), paint(new ConeGeometry(0.62, 1.3, 3).rotateY(0.3).translate(-2.95, 0.62, -1.55), '#5a2720'), up('#6d4124', 0.04, 0.6, -3.6, 2.2, -2.2, 0.03, 6));
  put(L, mats.plain, x, z);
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
  // flags at the corners, a rack of shovels
  const L = [];
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const x = a * (LAB.e + 0.1),
        z = b * (LAB.e + 0.1),
        y = hAt(LAB.x + x, LAB.z + z);
      L.push(up('#6d4124', 0.05, 1.7, x, y + 0.75, z, 0.05, 7), bx('#2f7df0', 0.62, 0.36, 0.04, x + 0.32, y + 1.4, z));
    }
  put(L, mats.plain, LAB.x, LAB.z, 0, 0, false);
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
const FULL = surface.g.index;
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
export function build(kind, x, z, yaw) {
  const a = x - LAB.x + sin(yaw) * 3,
    b = z - LAB.z + cos(yaw) * 3,
    s = cos(yaw),
    c = -sin(yaw);
  if (kind === 'wall') return crew.wall(a - s * 1.9, b - c * 1.9, a + s * 1.9, b + c * 1.9, HEIGHTS.tall);
  if (kind === 'low') return crew.wall(a - s * 1.9, b - c * 1.9, a + s * 1.9, b + c * 1.9, HEIGHTS.low);
  if (kind === 'tower') return crew.tower(a, b, HEIGHTS.tall);
  // the fort always goes in the same place: it takes most of the snow there is
  for (const X of [-3.1, 3.1]) crew.tower(X, -3.6, HEIGHTS.giant * 0.85);
  crew.wall(-3.1, -3.6, 3.1, -3.6, HEIGHTS.tall);
  crew.wall(-3.1, -3.6, -3.1, 0.1, 1.9);
  return crew.wall(3.1, -3.6, 3.1, 0.1, 1.9);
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
    if (!o.isMesh || o.isInstancedMesh || o.isLand || o.whole || o === surface.mesh || !o.frustumCulled || !o.geometry.attributes.position || o.geometry.attributes.position.count < 9 || skip(o)) continue;
    o.geometry.computeBoundingSphere();
    const s = o.geometry.boundingSphere;
    if (s.radius * o.scale.x > 12 || o.material.isShaderMaterial) continue;
    far.push({ o, c: s.center.clone(), r: s.radius * o.scale.x, out: false });
  }
}
let beat = 0;
export const shown = { left: 0 };
const LQ1 = new T.Vector3();
export function thin(eye) {
  if (beat++ % 12) return;
  shown.left = 0;
  for (const q of far) {
    const d = LQ1.copy(q.c).multiply(q.o.scale).applyQuaternion(q.o.quaternion).add(q.o.position).distanceTo(eye),
      out = d > (q.out ? 11 : 12) + q.r * 34;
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
  if (surface.g.index !== (close ? FULL : LOD)) surface.g.setIndex(close ? FULL : LOD);
  for (const { m, k, g } of men) {
    if (k.hidden !== !lab) k.show(lab);
    if (!lab) continue;
    Object.assign(k, { x: LAB.x + m.x, z: LAB.z + m.z, y: m.y, yaw: m.yaw, face: m.yaw });
    g.walk(dt, m.vx, m.vz, m.ice);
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
    g.place(0, true);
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
  if (hypot(me.x - LIFT.x, max(0, -me.z - 50, me.z + 10)) < 46) chairs(t);
  // steam over the pool
  if (near(POOL, me, 24) && random() < dt * 7) puff(POOL.x + r2(), 0.3, POOL.z + r2() * 0.6, wind * 0.2, 0.5, r2() * 0.1, 0.32, 1.8, SMOKE[0], -0.1, 0.2);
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
    fin.gait.place(0, true);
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
  const h = HOMES.find(h => hypot(h.x + sin(h.yaw) * 2.3 - me.x, h.z + cos(h.yaw) * 2.3 - me.z) < 1.1);
  if (h) return ['knock', 'Knock', h];
  const c = place('cards');
  if (hypot(c.x + sin(0.35) * 2.9 - me.x, c.z + cos(0.35) * 2.9 - me.z) < 1.3) return ['knock', 'Knock', { who: 'the card cabin' }];
  return null;
}
export const floor = (x, z) => (onDock(x, z) ? max(0, DOCK.y - hAt(x, z)) : 0);
export const parts = { men, fin, lift, far, here };
export const people = () => (hypot(LAB.x - eye1.x, LAB.z - eye1.z) < 24 ? [...men.map(q => q.k), ...(camp ? [fin.k] : [])] : camp ? [fin.k] : []);

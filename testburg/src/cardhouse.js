// The card house: a lake house with a red roof on its own point in the sea, with a pool, a pavilion and a long dock. Outside it is 9 by 8
// metres. Inside it is one open room of 22 by 24, which could never fit: it stands by itself far from the island (INN in world.js), and a
// short cut at the door takes you there. What is drawn goes by layers. Inside, the camera sees only layer IN, so the island costs nothing.
import * as T from 'three';
import { mats, fire } from './town.js';
import { scene, cam, INN } from './world.js';
import { HOUSE, place, DOCK, SLIP } from './island.js';
import { Plot, P, wall, stem } from './build.js';
import { Roof } from './roof.js';
import { scenery } from './clear.js';
import { WOOD, PAINT, STONE } from './craft.js';
import { houses, POOL } from './homes.js';
import { Penguin } from './game/penguin.js';
import { Gait } from './gait.js';
import { V } from './util.js';
const { sin, cos, PI, min, max, abs, hypot, atan2, round } = Math;
export const IN = 3; // the layer of everything that can be seen in the house
const RED = ['#c43a2e', '#b93429', '#cb4033'],
  BOARD = ['#3a4454', '#353f4e', '#3f4959'],
  TRIM = '#f1ede4',
  SNOW = '#f4f9fd',
  on = (n, f) => Array.from({ length: n }, (_, i) => f(i, n > 1 ? i / (n - 1) : 0));
// u: to the right as you look at the front. v: away from you, towards the sea
const B = (c, u0, u1, v0, v1, y0, y1) => P.box(c, u1 - u0, y1 - y0, v1 - v0, (u0 + u1) / 2, (y0 + y1) / 2, -(v0 + v1) / 2),
  S = (c, u0, u1, v0, v1, y0, y1) => P.soft(c, u1 - u0, y1 - y0, v1 - v0, (u0 + u1) / 2, (y0 + y1) / 2, -(v0 + v1) / 2),
  rod = (c, r, u, v, y0, y1, r2 = r) => P.cup(c, r, r2, y1 - y0, u, (y0 + y1) / 2, -v),
  ball = (c, r, u, v, y, ...k) => P.ball(c, r, u, y, -v, ...k);
// Only some sides of a shape: keep says which, by the way they look. A wall without its far side is not there for a camera behind it, so
// with your back to a wall the camera stays where it was and looks through, instead of being pushed into your neck
const sides = (g, keep) => {
  g.deleteAttribute('uv');
  const h = g.index ? g.toNonIndexed() : g, N = h.attributes.normal, pick = [];
  for (let i = 0; i < N.count; i += 3) if (keep(N.getX(i), N.getY(i), N.getZ(i))) pick.push(i, i + 1, i + 2);
  const o = new T.BufferGeometry();
  for (const k of ['position', 'normal', 'color']) {
    const a = h.attributes[k], n = a.itemSize, v = new Float32Array(pick.length * n);
    pick.forEach((p, i) => { for (let j = 0; j < n; j++) v[i * n + j] = a.array[p * n + j]; });
    o.setAttribute(k, new T.BufferAttribute(v, n));
  }
  return o;
};
const upright = (x, y) => abs(y) < 0.5;
// a block of boards lying on one another, white at the corners
const boards = (u0, u1, v0, v1, y0, y1, c = BOARD) => {
  const n = round((y1 - y0) / 0.2),
    h = (y1 - y0) / n;
  return [
    ...on(n, i => sides(B(c[(i * 2) % 3], u0, u1, v0, v1, y0 + i * h, y0 + (i + 1) * h), upright)),
    ...[u0, u1].flatMap(u => [v0, v1].map(v => S(TRIM, u - 0.07, u + 0.07, v - 0.07, v + 0.07, y0, y1))),
  ];
};
let plain = false; // the same house for far away: no seams, no boards
// one slope of a metal roof: panels with a raised seam between them. a, b along the eave, d over a
const slope = (a, b, d, eave = true) => {
  const A = V(a[0], a[2], -a[1]),
    X = V(b[0], b[2], -b[1]).sub(A),
    Y = V(d[0], d[2], -d[1]).sub(A),
    w = X.length(),
    l = Y.length(),
    n = plain ? 1 : max(1, round(w / 0.42));
  X.normalize();
  Y.normalize();
  const N = X.clone().cross(Y);
  if (N.y < 0) N.negate();
  const M = new T.Matrix4().makeBasis(X, N, X.clone().cross(N)),
    at = (x, y, up) => A.clone().addScaledVector(X, x).addScaledVector(Y, y).addScaledVector(N, up),
    put = (c, x, y, up, W, H, L) => {
      const g = P.box(c, W, H, L);
      g.applyMatrix4(M);
      const p = at(x, y, up);
      return g.translate(p.x, p.y, p.z);
    };
  return [
    ...on(n, i => put(RED[i % 3], ((i + 0.5) * w) / n, l / 2, 0, w / n + 0.002, 0.07, l)),
    ...on(plain ? 0 : n + 1, i => put('#a22c22', min(w - 0.02, max(0.02, (i * w) / n)), l / 2, 0.055, 0.035, 0.06, l)),
    ...(eave ? [put(TRIM, w / 2, 0.02, -0.08, w, 0.12, 0.07)] : []),
  ];
};
// a gable roof over a block. along: the ridge runs from left to right. Returns roof, boards and snow
const gable = (u0, u1, v0, v1, y, h, along, o = 0.28, roofOnly = false) => { // roofOnly: open underneath, so its ends are seen from both sides
  const roof = [],
    W = [],
    snow = [],
    half = along ? (v1 - v0) / 2 : (u1 - u0) / 2,
    b = y - (h * o) / half,
    top = y + h,
    n = plain ? 7 : round(h / 0.13);
  const fake = (k, f) => on(n, i => [k, ((i + 0.5) / n) * half, y + (i * h) / n, y + ((i + 1) * h) / n, f]);
  if (along) {
    const m = (v0 + v1) / 2;
    roof.push(slope([u0 - o, v0 - o, b], [u1 + o, v0 - o, b], [u0 - o, m, top]), slope([u0 - o, v1 + o, b], [u1 + o, v1 + o, b], [u0 - o, m, top]));
    for (const u of [u0, u1]) for (const [, d, a, c] of fake()) W.push(sides(B(BOARD[(round(a * 10) * 2) % 3], u - 0.05, u + 0.05, v0 + d, v1 - d, a, c), x => x * (u === u0 ? -1 : 1) > 0.5));
    snow.push(...on(round((u1 - u0) / 0.5), (i, k) => P.egg(SNOW, 0.34, 1.15, 0.28 + (i % 3) * 0.05, 0.5, u0 + 0.05 + k * (u1 - u0 - 0.1), top + 0.05, -m)));
  } else {
    const m = (u0 + u1) / 2;
    roof.push(slope([u0 - o, v0 - o, b], [u0 - o, v1 + o, b], [m, v0 - o, top]), slope([u1 + o, v0 - o, b], [u1 + o, v1 + o, b], [m, v0 - o, top]));
    for (const v of [v0, v1]) for (const [, d, a, c] of fake()) W.push(sides(B(BOARD[(round(a * 10) * 2) % 3], u0 + d, u1 - d, v - 0.05, v + 0.05, a, c), (x, y, z) => roofOnly ? abs(z) > 0.5 : z * (v === v0 ? 1 : -1) > 0.5));
    snow.push(...on(round((v1 - v0) / 0.5), (i, k) => P.egg(SNOW, 0.34, 0.5, 0.28 + (i % 3) * 0.05, 1.15, m, top + 0.05, -(v0 + 0.05 + k * (v1 - v0 - 0.1)))));
  }
  return { roof, W, snow };
};
const FAR = 42;
let lite = null;
const leaf = []; // the halves of the four pairs of doors. which: the pair they belong to
// two halves that hang at the sides of a doorway and swing away from whoever goes through. yaw: which way the doorway looks
const swing = (which, [x, z], y0, yaw, { w, h, y, off, c, layer = 0 }) => {
  for (const s of [-1, 1]) {
    const g = new T.Group(),
      f = (k, a, b, W, H, d, m = 'roof') => {
        const o = new T.Mesh(P.soft(k, W, H, d, -s * a, b, 0), layer && m === 'roof' ? mats.floor : mats[m]);
        o.castShadow = !layer && m !== 'glass';
        g.add(o);
      };
    const m = y + h / 2,
      pw = w * 0.57,
      ph = h * 0.58,
      pm = y + h * 0.58;
    f(c, w / 2, m, w - 0.01, h, 0.06);
    f('#ffffff', w / 2, pm, pw, ph, 0.075, 'glass');
    f(c, w / 2, pm, 0.04, ph, 0.085);
    f(c, w / 2, pm, pw, 0.04, 0.085);
    f(PAINT.brass, w * 0.87, y + h * 0.46, 0.05, 0.16, 0.13);
    g.position.set(x + cos(yaw) * s * w + sin(yaw) * off, y0, z - sin(yaw) * s * w + cos(yaw) * off);
    g.rotation.y = yaw;
    scene.add(g);
    if (layer) g.traverse(o => o.layers.set(layer));
    leaf.push({ g, s, yaw, which });
  }
};
export let front = null, // [x, z] in front of each door
  back = null;
// ---- outside ---------------------------------------------------------------------------------------------------------------------------------
if (HOUSE) {
  const p = (houses.cards = new Plot(4, place('cards').z, -PI / 2, undefined, true)),
    red = (...L) => p.add('indoor', L),
    wood = (...L) => p.add('wood', L),
    roofed = q => (red(q.roof), wood(q.W), p.add('pack', q.snow));
  // porches, posts and the pavilion: you walk under them, so they make way for the camera and never push it about
  const open = new Plot(p.x, p.z, p.yaw, p.y, true);
  const gz = (u, v) => p.dip(u, -v); // how the snow lies there
  // stones under everything
  for (const [u0, u1, v0, v1] of [[-4.6, 1.5, 0, 5.2], [1.5, 4.6, -1.3, 6.4]]) p.add('rock', on(round((u1 - u0) / 0.5), i => [v0, v1].map(v => P.soft(STONE[(i * 3) & 3], 0.5, 0.3, 0.24, u0 + 0.25 + i * ((u1 - u0) / round((u1 - u0) / 0.5)), 0.02, -v))));
  // the main block: two floors, its ridge along the street, three dormers that break the eave
  wood(boards(-4.6, 0.5, 0, 2.8, 0.1, 3.55));
  roofed(gable(-4.6, 0.5, 0, 2.8, 3.55, 1.95, true));
  for (const [u, w] of [[-3.7, 1.0], [-2.05, 0.66], [-0.4, 1.0]]) {
    wood(boards(u - w / 2 - 0.16, u + w / 2 + 0.16, -0.06, 1.1, 3.2, 4.38));
    red(slope([u - w / 2 - 0.3, -0.34, 4.36], [u + w / 2 + 0.3, -0.34, 4.36], [u - w / 2 - 0.3, 1.2, 5.02]));
    p.add('pack', P.egg(SNOW, 0.4, (w + 0.5) / 0.8, 0.2, 0.5, u, 4.96, -0.98));
    p.window(u, 3.95, 0.06, w, 0.58, 0, TRIM);
  }
  // the porch across the front, with the two red chairs
  p.add('rock', on(13, i => P.soft(['#a4523f', '#96483a', '#ad5c48'][i % 3], 0.44, 0.24, 0.16, -4.52 + i * 0.41, 0.02, 1.52)));
  p.add('path', on(8, i => S(i % 2 ? '#8d6a4e' : '#846247', -4.66, 0.56, -1.5 + i * 0.187, -1.5 + (i + 1) * 0.187 - 0.012, 0.06, 0.16)));
  open.add('wood', [-4.5, -3.15, -0.95, 0.4].map(u => [S(TRIM, u - 0.09, u + 0.09, -1.42, -1.24, 0.1, 2.06), S(TRIM, u - 0.13, u + 0.13, -1.46, -1.2, 0.1, 0.24), S(TRIM, u - 0.13, u + 0.13, -1.46, -1.2, 1.96, 2.06)]), S(TRIM, -4.62, 0.52, -1.42, -1.26, 2.04, 2.2));
  open.add('indoor', slope([-4.85, -1.72, 2.1], [0.75, -1.72, 2.1], [-4.85, 0.02, 2.66]));
  p.add('pack', on(9, i => P.egg(SNOW, 0.36, 1.1, 0.16 + (i % 2) * 0.07, 0.4, -4.5 + i * 0.6, 2.66, -0.16)));
  p.add('ice', on(18, i => P.cone('#cfeffa', 0.02 + (i % 3) * 0.006, 0.1 + ((i * 0.618) % 1) * 0.18, 6, -4.7 + i * 0.31, 1.98, 1.74, PI)));
  p.window(-3.82, 1.3, 0.02, 0.95, 1.15, 0, TRIM).window(-0.28, 1.3, 0.02, 0.9, 1.15, 0, TRIM);
  for (const u of [-3.1, -0.99]) p.lamp(u, 1.62, 0.16);
  for (const u of [-0.72, -0.05]) red(S('#d23a30', u - 0.22, u + 0.22, -0.95, -0.5, 0.42, 0.48), on(4, i => P.soft('#d23a30', 0.095, 0.62, 0.035, u - 0.165 + i * 0.11, 0.76, 0.5, -0.2)), [-1, 1].map(s => [S('#c2342b', u + s * 0.25 - 0.035, u + s * 0.25 + 0.035, -0.98, -0.46, 0.6, 0.64), S('#c2342b', u + s * 0.22 - 0.03, u + s * 0.22 + 0.03, -0.95, -0.89, 0.16, 0.62), S('#c2342b', u + s * 0.22 - 0.03, u + s * 0.22 + 0.03, -0.56, -0.5, 0.16, 0.62)])), p.solid(u, 0.72, 0.28, 0.27);
  // the front doors. Their two halves are things of their own, so they can swing
  const door = -2.05;
  wood(S(TRIM, door - 0.77, door - 0.63, -0.12, 0.02, 0.12, 1.9), S(TRIM, door + 0.63, door + 0.77, -0.12, 0.02, 0.12, 1.9), S(TRIM, door - 0.85, door + 0.85, -0.14, 0.02, 1.84, 2.0), B('#11161e', door - 0.64, door + 0.64, -0.02, 0, 0.14, 1.86));
  swing('outside', p.at(door, 0), p.y, p.yaw, { w: 0.63, h: 1.72, y: 0.14, off: 0.05, c: '#1f2732' });
  front = p.at(door, 0.95);
  // the piece between, set back
  wood(boards(0.5, 1.5, 0.6, 2.8, 0.1, 2.45));
  red(slope([0.4, 0.4, 2.42], [1.62, 0.4, 2.42], [0.4, 2.3, 3.6]));
  p.window(1, 1.35, -0.58, 0.62, 0.7, 0, TRIM);
  // the long wing on the right: gable to the street with black shutters, and a bay of brick towards the sea
  wood(boards(1.5, 4.6, -1.3, 6.4, 0.1, 2.6));
  roofed(gable(1.5, 4.6, -1.3, 6.4, 2.6, 1.75, false));
  p.window(3.05, 1.2, 1.32, 0.74, 1.0, 0, TRIM, { shut: '#1b2027' }).window(3.05, 2.95, 1.35, 0.6, 0.72, 0, TRIM, { shut: '#1b2027' });
  for (const v of [0.6, 4.6]) p.window(v, 1.4, 4.62, 0.8, 0.8, 1, TRIM);
  // doors of the garage on the drive side
  wood(S(TRIM, 4.58, 4.7, 1.5, 3.6, 0.1, 1.96), S('#59616d', 4.62, 4.74, 1.62, 3.48, 0.1, 1.84), on(4, i => S('#4d5560', 4.7, 4.76, 1.66, 3.44, 0.2 + i * 0.42, 0.54 + i * 0.42)));
  p.add('rock', on(4, r => on(7, i => P.soft(['#a4523f', '#96483a', '#ad5c48'][(i + r) % 3], 0.27, 0.13, 0.1, 2.16 + ((r % 2) * 0.13 + i * 0.275), 0.14 + r * 0.14, -6.95))), B('#8f4436', 2.05, 4.05, 6.4, 6.93, 0.05, 0.64));
  wood(S(TRIM, 2.02, 4.08, 6.4, 6.96, 0.62, 0.74), S(TRIM, 2.02, 4.08, 6.4, 6.96, 1.82, 1.98), S(TRIM, 2.05, 2.2, 6.4, 6.94, 0.7, 1.9), S(TRIM, 3.9, 4.05, 6.4, 6.94, 0.7, 1.9), S('#4a2f1a', 2.15, 3.95, 6.4, 6.86, 0.7, 1.9), [2.72, 3.38].map(u => S(TRIM, u - 0.05, u + 0.05, 6.8, 6.95, 0.7, 1.9)));
  p.add('glass', B('#ffffff', 2.2, 3.9, 6.88, 6.91, 0.74, 1.84));
  red(slope([1.9, 7.15, 1.98], [4.2, 7.15, 1.98], [1.9, 6.4, 2.3]));
  // towards the sea: a low room under one long slope, a porch, and a gable looking over it
  wood(boards(-4.6, 1.5, 2.8, 5.2, 0.1, 2.5));
  open.add('indoor', slope([-4.85, 6.65, 2.06], [1.56, 6.65, 2.06], [-4.85, 5.2, 2.596]));
  red(slope([-4.85, 5.2, 2.596], [1.56, 5.2, 2.596], [-4.85, 2.75, 3.5], false));
  open.add('wood', [-4.48, -2.85, -0.72, 1.36].map(u => [S(TRIM, u - 0.09, u + 0.09, 6.16, 6.34, 0.1, 2.02), S(TRIM, u - 0.13, u + 0.13, 6.12, 6.38, 0.1, 0.24)]), S(TRIM, -4.62, 1.5, 6.17, 6.33, 1.98, 2.14));
  p.add('path', on(7, i => S(i % 2 ? '#8d6a4e' : '#846247', -4.66, 1.5, 5.2 + i * 0.19, 5.2 + (i + 1) * 0.19 - 0.012, 0.05, 0.15)));
  wood(boards(-3.7, -0.6, 2.4, 5.0, 2.3, 3.85));
  roofed(gable(-3.7, -0.6, 2.4, 5.0, 3.85, 1.4, false));
  p.window(2.15, 3.35, 5.02, 1.55, 0.7, 2, TRIM).window(3.85, 1.35, 5.2, 0.8, 0.95, 2, TRIM).window(0.35, 1.35, 5.2, 0.8, 0.95, 2, TRIM).window(-0.9, 1.35, 5.2, 0.7, 0.95, 2, TRIM);
  const sea = -1.75;
  wood([-1, 1].map(s => S(TRIM, sea + s * 0.7 - 0.07, sea + s * 0.7 + 0.07, 5.18, 5.34, 0.1, 1.9)), S(TRIM, sea - 0.85, sea + 0.85, 5.18, 5.36, 1.84, 2.0), B('#11161e', sea - 0.64, sea + 0.64, 5.2, 5.23, 0.14, 1.86));
  swing('terrace', p.at(sea, -5.28), p.y, p.yaw + PI, { w: 0.63, h: 1.72, y: 0.14, off: 0.02, c: '#28303c' });
  back = p.at(sea, -6.5);
  // the chimney of the big fireplace
  p.chimney(-4.2, -3.5, 2.4, 5.8, 0.3);
  // what you walk into
  p.solid(-1.55, -2.6, 3.1, 2.62).solid(3.05, -2.55, 1.6, 3.88).solid(3.05, -6.66, 1.05, 0.32);
  for (const u of [-4.5, -3.15, -0.95, 0.4]) p.solid(u, 1.33, 0.13);
  for (const u of [-4.48, -2.85, -0.72, 1.36]) p.solid(u, -6.25, 0.13);
  // garden: shrubs with caps of snow, two cypresses, the big magnolia, a stone penguin
  const shrubs = [[-4.5, -2.0], [-3.75, -2.15], [-3.05, -2.0], [-1.0, -2.0], [-0.3, -2.15], [0.45, -2.0], [1.0, -1.2], [2.55, -1.85], [3.1, -1.95], [3.65, -1.85]];
  shrubs.forEach(([u, v], i) => {
    const y = gz(u, v), r = 0.27 + (i % 3) * 0.03;
    p.add('tree', P.ball(i % 2 ? '#4a7444' : '#5d8348', r, u, y + r * 0.72, -v, 1, 0.9, 1));
    p.add('pack', P.egg(SNOW, r * 0.86, 1, 0.42, 1, u, y + r * 1.32, -v));
    p.solid(u, -v, r * 0.9);
  });
  for (const u of [1.95, 4.2]) p.add('tree', P.cup('#2b5f45', 0.24, 0.3, 0.9, u, 0.5, 1.78), P.cone('#2f6a4c', 0.31, 1.9, 9, u, 1.85, 1.78), P.cone(SNOW, 0.1, 0.5, 9, u, 2.6, 1.78)), p.solid(u, 1.78, 0.28);
  p.add('tree', P.ball('#33523a', 0.72, -5.55, 0.85, -1.3, 1, 1.2, 0.95), P.ball('#3d6044', 0.5, -5.15, 0.55, -0.75), P.ball('#2f4c36', 0.5, -5.9, 0.6, -0.8)), p.add('pack', P.egg(SNOW, 0.56, 1, 0.42, 0.9, -5.55, 1.56, -1.3)), p.solid(-5.5, -1.1, 0.75);
  p.add('rock', P.cup('#a3adb8', 0.2, 0.17, 0.16, 1.45, 0.06, 2.15), P.egg('#b3b9bf', 0.17, 1, 1.35, 0.95, 1.45, 0.36, 2.15), P.ball('#b3b9bf', 0.12, 1.45, 0.64, 2.15), P.cone('#9aa3ac', 0.035, 0.1, 6, 1.45, 0.63, 2.29, PI / 2)), p.solid(1.45, 2.15, 0.2);
  // the walk and the drive, swept
  const slab = (u0, u1, v0, v1) => on(round((v1 - v0) / 0.6), i => {
    const a = v0 + i * 0.6 + 0.3, u = (u0 + u1) / 2;
    return P.soft(['#b9c3cd', '#adb8c3', '#c2cbd3'][(i * 2) % 3], u1 - u0, 0.08, 0.57, u, gz(u, a) + 0.005, -a);
  });
  p.add('path', slab(-2.6, -1.5, -3.9, -1.5), slab(4.95, 6.9, 0.6, 4.8));
  // the shed: snow lies on its roof as on all the others, and comes off the same way
  const sh = p.at(7.2, 1.2), sy = p.dip(7.2, 1.2);
  {
    const a = 0.6, half = 0.575, y = 1.68 + sy;
    wood(boards(6.5, 7.9, -2.1, -0.3, sy - 0.1, 1.5 + sy), on(8, i => [-2.1, -0.3].map(v => B(BOARD[i % 3], 6.5 + i * 0.085, 7.9 - i * 0.085, v - 0.05, v + 0.05, 1.5 + sy + i * 0.06, 1.56 + sy + i * 0.06))));
    for (const s of [-1, 1]) red(on(5, i => P.box(RED[i % 3], half * 2, 0.07, 0.46, 7.2 + s * half * cos(a), y, 0.28 + i * 0.46, 0, 0, -s * a)));
    wood(S(TRIM, 6.85, 7.55, -2.2, -2.1, sy, 1.36 + sy), S(RED[1], 6.92, 7.48, -2.24, -2.12, sy, 1.28 + sy));
    p.roof = new Roof({ x: sh[0], z: sh[1], len: 2.34, half, a, top: p.y + y + 0.03, yaw: p.yaw + PI / 2 });
    p.solid(7.2, 1.2, 0.78, 0.98);
  }
  // ---- the terrace, the pool, the pavilion
  p.add('path', on(14, i => on(9, j => {
    const u = -4.9 + i * 0.75, v = 6.95 + j * 0.62;
    if (hypot((u - 0.1) / 5.7, (v - 9.2) / 3.5) > 1 || (u > 1.9 && u < 4.2 && v < 7.2) || (u > -0.5 && u < 3 && v > 8.3 && v < 10.4)) return [];
    return P.soft(['#e0d6c4', '#d8cdb9', '#e6ddcd'][(i * 2 + j) % 3], 0.73, 0.07, 0.6, u, gz(u, v) + 0.015, -v);
  })));
  const pu = 1.25, pv = 9.35;
  p.add('rock', [[-0.7, 3.2, 8.0, 8.22], [-0.7, 3.2, 10.48, 10.7], [-0.7, -0.48, 8.22, 10.48], [2.98, 3.2, 8.22, 10.48]].map(q => S('#eee7da', ...q, -0.05, 0.16)));
  const water = new T.Mesh(new T.PlaneGeometry(3.5, 2.3).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: '#35b7c9', roughness: 0.06, emissive: '#0c5e70', emissiveIntensity: 0.55 })),
    [px, pz] = p.at(pu, -pv);
  water.position.set(px, p.y + 0.13, pz);
  water.rotation.y = p.yaw;
  scene.add(water);
  Object.assign(POOL, { x: px, z: pz, y: p.y + 0.1 });
  p.add('plain', P.ring('#ff7ab0', 0.3, 0.12, 2.1, 0.17, -8.9, PI / 2), P.ball('#ffd84d', 0.16, -0.1, 0.24, -9.9));
  p.solid(pu, -pv, 1.98, 1.38);
  for (let i = 0; i < 4; i++) {
    const v = 8.25 + i * 0.72;
    wood(S('#fbfaf6', 3.65, 4.7, v, v + 0.46, 0.26, 0.33), P.soft('#fbfaf6', 0.62, 0.06, 0.46, 4.86, 0.48, -v - 0.23, 0, 0, 0.62), [3.75, 4.6].map(u => S('#dfe3e6', u, u + 0.06, v + 0.03, v + 0.43, 0.02, 0.28)));
    red(S(['#58c3d6', '#d23a30'][i % 2], 3.7, 4.55, v + 0.04, v + 0.42, 0.33, 0.36));
  }
  p.solid(4.3, -9.56, 0.85, 1.36);
  const pav = [-4.7, -2.5, 8.0, 11.0];
  for (const u of [-4.55, -2.65]) for (const v of [8.15, 10.85]) {
    p.add('rock', on(4, i => P.soft(STONE[(i * 3 + (u > -3.5 ? 1 : 0)) & 3], 0.42 - (i % 2) * 0.03, 0.2, 0.42 - (i % 2) * 0.03, u, 0.1 + i * 0.19, -v)));
    open.add('wood', S(TRIM, u - 0.1, u + 0.1, v - 0.1, v + 0.1, 0.75, 2.2), [-1, 1].map(s => P.soft(TRIM, 0.09, 0.09, 0.66, u, 1.95, -v - (v > 9 ? -1 : 1) * 0.24, (v > 9 ? -1 : 1) * 0.78)));
    p.solid(u, -v, 0.25);
  }
  {
    const g = gable(...pav, 2.25, 1.1, false, 0.3, true);
    open.add('indoor', g.roof).add('wood', g.W).add('pack', g.snow);
  }
  open.add('wood', S(TRIM, -4.65, -2.55, 8.07, 8.23, 2.12, 2.28), S(TRIM, -4.65, -2.55, 10.77, 10.93, 2.12, 2.28), S(TRIM, -4.63, -4.47, 8.1, 10.9, 2.12, 2.28), S(TRIM, -2.73, -2.57, 8.1, 10.9, 2.12, 2.28));
  p.add('rock', on(5, i => [0, 1, 2, 3].map(j => P.soft(STONE[(i * 3 + j) & 3], 0.5, 0.21, 0.44, -4.5, 0.12 + j * 0.2, -8.6 - i * 0.45)))), wood(S('#c9b48e', -4.82, -4.18, 8.35, 10.65, 0.86, 0.93));
  p.add('metal', S('#39414b', -4.7, -4.22, 9.1, 9.9, 0.92, 1.1), P.cup('#2c333c', 0.24, 0.24, 0.78, -4.47, 1.1, -9.5, PI / 2), S('#8f9aa5', -4.24, -4.2, 9.2, 9.8, 1.1, 1.14));
  p.grill = p.at(-4.47, -9.5);
  p.solid(-4.5, -9.5, 0.34, 1.2);
  for (const v of [8.9, 9.5, 10.1]) wood(rod(WOOD.dark, 0.06, -3.55, v, 0.05, 0.5), rod('#c43a2e', 0.18, -3.55, v, 0.5, 0.58)), p.solid(-3.55, -v, 0.18);
  p.lamp(-3.6, 1.9, -9.5);
  // brick steps over the lawn to the dock, with lamps
  p.add('path', on(9, i => { const v = 12.1 + i * 0.5, u = 1.2 + sin(i * 0.75) * 0.28; return [-0.27, 0, 0.27].map((d, j) => P.soft(['#a4523f', '#96483a', '#ad5c48'][(i + j) % 3], 0.26, 0.09, 0.42, u + d, gz(u, v) + 0.03, -v)); }));
  for (const v of [12.3, 14.3]) for (const s of [-1, 1]) p.add('metal', P.rod('#30373d', 0.025, 0.5, 1.2 + s * 0.8, gz(1.2, v) + 0.25, -v)), p.add('glass', P.ball('#ffffff', 0.07, 1.2 + s * 0.8, gz(1.2, v) + 0.54, -v)), p.solid(1.2 + s * 0.8, -v, 0.09);
  p.done();
  open.done();
  for (const o of open.meshes) (o.airy = true), p.meshes.push(o);
  for (const o of p.meshes) o.airy = true;
  // from far off a plain one stands in for it, with a hundredth of the triangles
  for (const o of p.meshes) o.near = FAR;
  plain = true;
  lite = new Plot(p.x, p.z, p.yaw, p.y, true);
  lite.add('wood', [[-4.6, 0.5, 0, 2.8, 3.55], [0.5, 1.5, 0.6, 2.8, 2.45], [1.5, 4.6, -1.3, 6.4, 2.6], [-4.6, 1.5, 2.8, 5.2, 2.5], [-3.7, -0.6, 2.4, 5.0, 3.85]].map(([a, b, c, d, h]) => B(BOARD[0], a, b, c, d, 0, h)), [-4.48, -2.85, 0.4, 1.36].map((u, i) => B(TRIM, u - 0.1, u + 0.1, i % 2 ? 6.2 : -1.4, i % 2 ? 6.4 : -1.2, 0, 2.05)), [-4.55, -2.65].flatMap(u => [8.15, 10.85].map(v => B(TRIM, u - 0.12, u + 0.12, v - 0.12, v + 0.12, 0, 2.2))));
  for (const q of [[-4.6, 0.5, 0, 2.8, 3.55, 1.95, true], [1.5, 4.6, -1.3, 6.4, 2.6, 1.75, false], [-3.7, -0.6, 2.4, 5.0, 3.85, 1.4, false], [-4.7, -2.5, 8, 11, 2.25, 1.1, false]]) { const g = gable(...q); lite.add('indoor', g.roof), lite.add('wood', g.W); }
  lite.add('indoor', slope([-4.85, -1.72, 2.1], [0.75, -1.72, 2.1], [-4.85, 0.02, 2.66]), slope([0.4, 0.4, 2.42], [1.62, 0.4, 2.42], [0.4, 2.3, 3.6]), slope([-4.85, 6.65, 2.06], [1.56, 6.65, 2.06], [-4.85, 2.75, 3.5]));
  lite.add('glass', [[-3.82, -0.05, 1.3], [-0.28, -0.05, 1.3], [3.05, -1.35, 1.2], [3.05, -1.35, 2.95], [3.05, 6.92, 1.3], [-2.15, 5.05, 3.35]].map(([u, v, y]) => B('#ffffff', u - 0.45, u + 0.45, v - 0.02, v + 0.02, y - 0.5, y + 0.5)));
  lite.done();
  plain = false;
  for (const o of lite.meshes) (o.whole = true), (o.near = undefined), (o.visible = false), (o.castShadow = false); // and nothing ever hits it
  // ---- the dock: a long walk out, a square end with a boat in it
  const w = new Plot(0, 0, 0, 0),
    Y = DOCK.y,
    legs = (a, b) => (stem(a, b, 0.13, -1, 99), w.add('wood', P.rod(WOOD.dark, 0.1, 3.4, a, Y - 1.25, b), P.cup(WOOD.dark, 0.13, 0.13, 0.05, a, Y + 0.44, b)), w.add('pack', P.dome(SNOW, 0.12, 0.08, a, Y + 0.45, b)));
  const planks = ({ x0, x1, z0, z1 }, along) => {
    (x0 += 0.02), (x1 -= 0.02), (z0 += 0.02), (z1 -= 0.02);
    const l = along ? z1 - z0 : x1 - x0, n = round(l / 0.3);
    w.add('path', on(n, i => along ? P.soft(['#a87a4c', '#b98a5c', '#9c7043'][(i * 2) % 3], x1 - x0, 0.09, l / n - 0.015, (x0 + x1) / 2, Y - 0.045, z0 + ((i + 0.5) * l) / n) : P.soft(['#a87a4c', '#b98a5c', '#9c7043'][(i * 2) % 3], l / n - 0.015, 0.09, z1 - z0, x0 + ((i + 0.5) * l) / n, Y - 0.045, (z0 + z1) / 2)));
  };
  planks({ ...DOCK, x1: SLIP[0].x0 }, false);
  planks(SLIP[0], true);
  for (const s of SLIP.slice(1)) planks({ ...s, x0: SLIP[0].x1 }, false);
  for (let a = 19.4; a < 27.4; a += 2) for (const b of [DOCK.z0 - 0.02, DOCK.z1 + 0.02]) legs(a, b);
  for (const a of [28.2, 31.6]) for (const b of [-22.6, -18]) legs(a, b);
  for (const b of [-21.55, -19.05]) legs(31.6, b);
  // the boat
  const bz = -20.3;
  for (let i = 0; i < 9; i++) {
    const k = i / 8, r = 0.72 * Math.sqrt(1 - max(0, k - 0.45) ** 2 * 3.1);
    w.add('plain', [-1, 1].map(s => P.soft(i % 2 ? '#c43a2e' : '#b93429', 0.36, 0.42, 0.09, 29.2 + i * 0.29, -0.14, bz + s * r, 0, s * max(0, k - 0.45) * 1.05)));
    w.add('wood', P.box(i % 2 ? WOOD.pale : WOOD.light, 0.285, 0.05, r * 2, 29.2 + i * 0.29, -0.27, bz));
  }
  w.add('wood', [29.7, 30.7].map(x => P.soft(WOOD.warm, 0.24, 0.06, 1.3, x, -0.02, bz)), P.rod(WOOD.pale, 0.025, 1.7, 30.2, 0.06, bz + 0.3, 0, 0, PI / 2));
  w.add('plain', P.box('#b93429', 0.08, 0.42, 1.44, 29.05, -0.14, bz));
  w.add('plain', P.ring('#f4f1ea', 0.24, 0.08, 28.2, Y + 0.3, -22.62), ...on(4, i => P.arc('#e8402f', 0.24, 0.085, 0.5, 28.2, Y + 0.3, -22.62, 0, 0, i * 1.571)));
  w.add('metal', P.cup('#8fa0ad', 0.12, 0.16, 0.26, 31.2, Y + 0.13, -18.35), P.fish('#8fbccf', 0.34, 31.2, Y + 0.3, -18.35, 0, 0.6, 1.1));
  stem(31.2, -18.35, 0.18, -1, 99);
  w.done();
  for (const o of w.meshes) (o.near = 60), (o.airy = true);
}
// ---- inside ----------------------------------------------------------------------------------------------------------------------------------
// a: from left to right, 0 to 22. b: from the front door to the sea, 0 to 24
export const TABLE = { x: INN.x + 12, z: INN.z, y: -0.3 },
  SEATS = 6,
  seatAt = (i, r = 2.6) => [TABLE.x - cos((i * PI) / 3) * r, TABLE.z - sin((i * PI) / 3) * r]; // 0 is yours: its back is to the front door
export const room = []; // everything drawn in here
export const guests = [];
let flame = null;
if (HOUSE) {
  const shell = new Plot(INN.x, INN.z, -PI / 2, 0),
    q = new Plot(INN.x, INN.z, -PI / 2, 0);
  shell.small = q.small = true;
  scenery(mats.timber, true);
  const A = a => a - 11,
    bx = (c, a, b, w, d, y0, y1) => S(c, A(a), A(a + w), b, b + d, y0, y1),
    block = (a, b, w, d) => q.solid(A(a + w / 2), -(b + d / 2), w / 2, d / 2);
  // floorboards, cut round the pit
  const F = ['#cf9a66', '#c38d5a', '#d8a571', '#bb8553'];
  for (let i = 0; i < 44; i++) {
    const a = i * 0.5, d = a + 0.25 - 11, r = abs(d) < 4.28 ? Math.sqrt(4.28 ** 2 - d * d) : 0;
    let b = -((i * 7) % 5) * 0.8;
    for (let k = 0; b < 24; k++) {
      const e = b + 4;
      for (const [s, t] of r ? [[max(0, b), min(e, 12 - r)], [max(b, 12 + r), min(e, 24)]] : [[max(0, b), min(e, 24)]]) if (t - s > 0.05) shell.add('ground', B(F[(i * 3 + k) % 4], A(a) + 0.006, A(a + 0.5) - 0.006, s + 0.006, t - 0.006, -0.12, 0));
      b = e;
    }
  }
  shell.add('ground', B('#6d4a2e', -11, 11, 0, 24, -0.5, -0.44));
  const disc = (c, r0, r1, y, n = 48) => paintIt(new T.RingGeometry(r0, r1, n).rotateX(-PI / 2).translate(0, y, -12), c);
  const paintIt = (g, c) => {
    const k = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) k.toArray(a, i * 3);
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    return g;
  };
  const rim = (c, r, y0, y1) => {
    const g = new T.CylinderGeometry(r, r, y1 - y0, 56, 1, true).scale(-1, 1, 1).translate(0, (y0 + y1) / 2, -12), N = g.attributes.normal; // seen from the inside
    for (let i = 0; i < N.count; i++) N.setXYZ(i, -N.getX(i), 0, -N.getZ(i));
    return paintIt(g, c);
  };
  shell.add('ground', disc('#8d5a34', 4.25, 4.5, 0.008, 56), rim('#7a4a2a', 4.3, -0.16, 0.01), disc('#9a6238', 3.8, 4.32, -0.15, 56), rim('#7a4a2a', 3.85, -0.31, -0.15), disc('#8e2a24', 0, 3.87, -0.3, 56), disc('#c9a24a', 3.3, 3.42, -0.294, 56), disc('#c9a24a', 1.95, 2.0, -0.294, 56));
  // walls: cream boards over a dark panel. The ceiling is high along the middle
  const CREAM = ['#e9dfcc', '#e3d8c3', '#eee5d4'];
  const wallAt = (a0, a1, b0, b1, y0, y1) => {
    const along = a1 - a0 > b1 - b0, l = along ? a1 - a0 : b1 - b0, n = round(l / 0.5);
    const to = along ? (x, y, z) => z < -0.5 || y < -0.5 : a0 < 11 ? x => x > 0.5 : x => x < -0.5;
    shell.add('floor', on(n, i => sides(along ? B(CREAM[(i * 2) % 3], A(a0) + (i * l) / n, A(a0) + ((i + 1) * l) / n, b0, b1, y0, y1) : B(CREAM[(i * 2) % 3], A(a0), A(a1), b0 + (i * l) / n, b0 + ((i + 1) * l) / n, y0, y1), to)));
  };
  const base = (a0, a1, b0, b1) => {
    const to = a1 - a0 > b1 - b0 ? (x, y, z) => z < -0.3 || y > 0.5 : a0 < 11 ? (x, y) => x > 0.3 || y > 0.5 : (x, y) => x < -0.3 || y > 0.5;
    shell.add('timber', sides(S('#7a5335', A(a0), A(a1), b0, b1, 0, 0.9), to), sides(S('#8d6240', A(a0) - 0.02, A(a1) + 0.02, b0 - 0.02, b1 + 0.02, 0.88, 0.97), to));
  };
  wallAt(-0.2, 0, 0, 24, 0, 4.1), wallAt(22, 22.2, 0, 24, 0, 4.1);
  base(0, 0.06, 0, 10.4), base(0, 0.06, 13.6, 24), base(21.94, 22, 0, 24);
  wallAt(0, 9.9, -0.2, 0, 0, 4.1), wallAt(12.1, 22, -0.2, 0, 0, 4.1), wallAt(9.9, 12.1, -0.2, 0, 2.3, 4.1);
  base(0, 9.8, 0, 0.06), base(12.2, 22, 0, 0.06);
  for (let i = 0; i < 20; i++) { // the front gable, closed above the loft
    const k = (i + 0.5) / 20;
    shell.add('floor', sides(B(CREAM[i % 3], A(k * 11 - 0.4), A(22.4 - k * 11), -0.2, 0, 4.1 + i * 0.21, 4.1 + (i + 1) * 0.21), (x, y, z) => z < -0.5));
  }
  const pitch = atan2(4.2, 11), L = hypot(11, 4.2);
  for (const s of [-1, 1]) shell.add('timber', on(24, i => sides(P.box(['#cfa373', '#c59868', '#d8ad7e'][(i * 2) % 3], L, 0.1, 1, s * 5.5, 6.25, -i - 0.5, 0, 0, -s * pitch), (x, y) => y < -0.5)));
  for (const b of [6.3, 12, 17.8, 23.7]) q.add('timber', [-1, 1].map(s => P.soft('#8a5c39', L, 0.28, 0.24, s * 5.5, 6.02, -b, 0, 0, -s * pitch)), P.soft('#8a5c39', 12.4, 0.24, 0.24, 0, 5.62, -b), P.soft('#8a5c39', 0.2, 2.5, 0.2, 0, 6.8, -b));
  q.add('timber', P.soft('#8a5c39', 0.3, 0.3, 24, 0, 8.1, -12));
  // the wall of glass towards the sea, doors in the middle
  for (let i = 0; i <= 8; i++) q.add('floor', S(TRIM, A(i * 2.75) - 0.09, A(i * 2.75) + 0.09, 23.86, 24.06, i === 4 ? 2.5 : 0, i === 0 || i === 8 ? 4.1 : 4.1 + (1 - abs(i - 4) / 4) * 4.1));
  q.add('floor', S(TRIM, -11, 11, 23.88, 24.04, 2.44, 2.6), S(TRIM, -11, 11, 23.88, 24.04, 4.1, 4.24), S(TRIM, -11, -1.38, 23.86, 24.06, 0, 0.26), S(TRIM, 1.38, 11, 23.86, 24.06, 0, 0.26));
  shell.add('clear', B('#dff4fb', -11, 11, 23.95, 23.97, 0.2, 4.15));
  swing('sea', [INN.x + 23.9, INN.z], 0, -PI / 2, { w: 1.3, h: 2.4, y: 0.02, off: 0.02, c: '#2d3644', layer: IN });
  // the front doors from the inside, a mat, pegs with caps
  q.add('timber', S('#8a5c39', -1.12, -0.98, -0.08, 0.06, 0, 2.34), S('#8a5c39', 0.98, 1.12, -0.08, 0.06, 0, 2.34), S('#8a5c39', -1.16, 1.16, -0.08, 0.08, 2.24, 2.42));
  shell.add('floor', sides(B('#0d1118', -1.15, 1.15, -0.24, -0.16, -0.1, 2.4), (x, y, z) => z < -0.5)); // the dark behind them
  swing('hall', [INN.x, INN.z], 0, PI / 2, { w: 0.98, h: 2.22, y: 0.02, off: 0, c: '#28303c', layer: IN });
  shell.add('ground', S('#7c2a24', -1.1, 1.1, 0.35, 1.7, 0, 0.03), S('#d9a441', -1.0, 1.0, 0.45, 0.5, 0.028, 0.034), S('#d9a441', -1.0, 1.0, 1.55, 1.6, 0.028, 0.034));
  q.add('timber', bx('#8a5c39', 6.6, 0.02, 2.6, 0.06, 1.45, 1.62));
  for (let i = 0; i < 5; i++) { const a = A(6.95 + i * 0.48), c = ['#d23a30', '#2f6db0', '#e9a13b', '#3b8a62', '#8d78c9'][i]; q.add('floor', P.rod('#c79a3a', 0.02, 0.14, a, 1.54, -0.14, PI / 2), P.dome(c, 0.15, 0.17, a, 1.4, -0.2), P.ball('#ffffff', 0.05, a, 1.58, -0.2)); }
  // the loft over the door: a floor, a rail, three bunks behind it, and stairs. To look at; you cannot go up yet
  q.add('timber', on(11, i => B(['#8f5f3a', '#875835'][i % 2], A(i * 2) + 0.005, A(i * 2 + 2) - 0.005, 0, 6.2, 3.14, 3.28)), S('#8a5c39', -11, 11, 6.08, 6.32, 3.02, 3.34), S('#8a5c39', -11, 9.2, 6.16, 6.26, 4.1, 4.18), on(44, i => S(TRIM, -10.95 + i * 0.465, -10.9 + i * 0.465, 6.18, 6.23, 3.3, 4.12)));
  for (const a of [5, 11, 17]) { q.add('timber', S('#8a5c39', A(a) - 0.13, A(a) + 0.13, 6.06, 6.32, 0, 3.1)); if (a !== 11) q.solid(A(a), -6.2, 0.2); }
  q.L.timber = q.L.timber.filter(g => { g.computeBoundingBox(); const k = g.boundingBox; return !(abs(k.min.x + 0.13) < 0.06 && abs(k.max.x - 0.13) < 0.06 && k.max.y < 3.12 && k.min.z < -6); }); // no post in front of the door
  for (let i = 0; i < 3; i++) q.add('timber', bx('#734a2d', 2.6 + i * 6, 0.4, 2.6, 1.3, 3.28, 3.6)), q.add('floor', bx(['#2f6db0', '#d23a30', '#3b8a62'][i], 2.7 + i * 6, 0.5, 1.9, 1.1, 3.58, 3.8), bx('#f6f1e6', 4.65 + i * 6, 0.55, 0.5, 1.0, 3.6, 3.84));
  for (let i = 0; i < 9; i++) q.add('timber', bx(['#8f5f3a', '#9a6740'][i % 2], 20.4, 10 - i * 0.43, 1.5, 0.46, i * 0.36, 0.36 * (i + 1)));
  block(20.3, 6.2, 1.7, 4.3);
  q.add('floor', P.soft('#d9a441', 1.3, 0.04, 0.05, A(21.15), 0.72, -10.5)), q.add('timber', [20.45, 21.85].map(a => S('#8a5c39', A(a) - 0.04, A(a) + 0.04, 10.45, 10.55, 0, 0.8)));
  // trophy den, left of the door
  q.add('timber', bx('#5b3a24', 0.06, 0.9, 0.1, 3.8, 0, 2.3), ...[0.3, 0.95, 1.6, 2.25].map(y => bx('#7c5133', 0.06, 0.9, 0.5, 3.8, y, y + 0.07)));
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const b = 1.2 + i * 0.62, y = 0.37 + r * 0.65, c = ['#e2b23c', '#c9d1d8', '#c98a4e'][(i + r) % 3]; q.add('floor', (i + r) % 4 === 3 ? P.fish(c, 0.4, A(0.3), y + 0.16, -b, 0, PI / 2) : [P.cup(c, 0.05, 0.13, 0.2, A(0.3), y + 0.24, -b), P.rod(c, 0.022, 0.1, A(0.3), y + 0.11, -b), P.cup('#3a2415', 0.09, 0.08, 0.06, A(0.3), y + 0.04, -b)]); }
  block(0, 0.8, 0.62, 4);
  q.add('floor', bx('#c43a2e', 3.3, 0.08, 1.3, 0.75, 0, 1.25), P.cup('#c43a2e', 0.65, 0.65, 0.72, A(3.95), 1.25, -0.46, PI / 2), bx('#ffd66b', 3.5, 0.8, 0.9, 0.05, 0.25, 0.85), ...on(5, i => bx(['#2f6db0', '#3b8a62', '#e9a13b', '#8d78c9', '#58c3d6'][i], 3.52 + i * 0.18, 0.84, 0.13, 0.03, 0.3, 0.8))), q.add('glass', P.arc('#ffffff', 0.5, 0.05, PI, A(3.95), 1.25, -0.85));
  block(3.3, 0, 1.3, 0.85);
  // gear room, right of the door: a rail of capes, a bench, a mirror
  const CAPE = ['#8d3a9a', '#c43a2e', '#2f6db0', '#e9a13b', '#3b8a62', '#58c3d6', '#d95f8c'];
  q.add('timber', [1, 4.6].map(b => S('#8a5c39', A(21.4) - 0.05, A(21.4) + 0.05, b - 0.05, b + 0.05, 0, 1.9))), q.add('floor', P.rod('#c79a3a', 0.03, 3.7, A(21.4), 1.86, -2.8, PI / 2), ...on(14, i => P.soft(CAPE[i % 7], 0.55, 1.1 + (i % 3) * 0.12, 0.1, A(21.4), 1.22 - (i % 3) * 0.06, -1.2 - i * 0.245, 0.05, 0.12 * (i % 3) - 0.1)));
  block(21.05, 0.9, 0.9, 3.8);
  q.add('timber', bx('#8f5f3a', 16.2, 0.1, 2.9, 0.62, 0.38, 0.47), bx('#8a5c39', 16.3, 0.2, 0.12, 0.45, 0, 0.4), bx('#8a5c39', 18.9, 0.2, 0.12, 0.45, 0, 0.4)), q.add('floor', ...on(4, i => [P.soft(CAPE[i], 0.16, 0.13, 0.34, A(16.6 + i * 0.68), 0.06, -0.45), P.soft(CAPE[i], 0.16, 0.13, 0.34, A(16.84 + i * 0.68), 0.06, -0.45)]));
  block(16.2, 0, 2.9, 0.72);
  // ---- the fireplace, as high as the wall
  q.add('floor', on(20, r => on(8, i => { const y = r * 0.24, b = 10.5 + i * 0.4 + (r % 2) * 0.1 - 0.05; return y < 1.2 && b > 11.1 && b < 12.7 ? [] : P.soft(STONE[(i * 3 + r) & 3], 0.9 - (r > 9 ? 0.3 : 0), 0.235, 0.39, A(0.45) - (r > 9 ? 0.15 : 0), y + 0.12, -b); })), bx('#1b1512', 0.02, 11.2, 0.2, 1.7, 0, 1.3));
  q.add('timber', bx('#8a5c39', 0, 10.4, 1.15, 3.3, 1.3, 1.48), ...on(3, i => P.rod(['#5d3d24', '#6d4124', '#4a3524'][i], 0.09, 1.0, A(0.55) + (i - 1) * 0.16, 0.14 + (i === 1 ? 0.15 : 0), -12, PI / 2)));
  q.add('floor', P.fish('#8fbccf', 1.3, A(0.92), 2.35, -12, 0, PI / 2), bx('#7a4a2a', 0.78, 11.2, 0.06, 1.6, 2.0, 2.7));
  block(0, 10.3, 1.05, 3.4);
  const red2 = ['#a8342b', '#b93c32'];
  for (const [b, back] of [[8.5, 0], [14.5, 1]]) { q.add('floor', bx(red2[0], 1.5, b, 2.9, 1, 0.12, 0.45), ...on(3, i => bx(red2[1], 1.72 + i * 0.83, b + 0.06, 0.8, 0.85, 0.43, 0.58)), bx(red2[0], 1.5, back ? b + 0.78 : b, 2.9, 0.24, 0.3, 1.05), bx(red2[0], 1.42, b, 0.24, 1, 0.1, 0.72), bx(red2[0], 4.24, b, 0.24, 1, 0.1, 0.72), P.soft('#e9c46a', 0.42, 0.4, 0.14, A(1.95), 0.78, -b - 0.5, back ? 0.3 : -0.3)); block(1.42, b, 3.06, 1); }
  q.add('timber', bx('#8f5f3a', 2.35, 11.2, 1.2, 1.6, 0.34, 0.42), ...[[2.45, 11.3], [3.4, 11.3], [2.45, 12.6], [3.4, 12.6]].map(([a, b]) => bx('#8a5c39', a, b, 0.08, 0.08, 0, 0.36))), q.add('floor', P.cup('#f1ede4', 0.07, 0.09, 0.12, A(2.7), 0.48, -11.6), P.cup('#2f6db0', 0.07, 0.09, 0.12, A(3.1), 0.48, -12.2), bx('#3b8a62', 2.7, 12.3, 0.3, 0.22, 0.42, 0.47));
  block(2.35, 11.2, 1.2, 1.6);
  shell.add('ground', S('#d8c6a4', A(1.3), A(4.8), 9.7, 14.3, 0, 0.022), S('#a8342b', A(1.45), A(4.65), 9.85, 9.98, 0.02, 0.027), S('#a8342b', A(1.45), A(4.65), 14.02, 14.15, 0.02, 0.027));
  // ---- the fish kitchen: an island with stools, and along the wall a stove, a sink and a shelf
  q.add('timber', bx('#3d4858', 18.05, 11.9, 1.1, 4.8, 0, 0.92), ...on(6, i => bx('#46526a', 18.0, 12.0 + i * 0.78, 0.07, 0.7, 0.12, 0.84)), bx('#c79a63', 17.8, 11.7, 1.5, 5.2, 0.92, 1.02));
  q.add('floor', P.fish('#e08a6a', 0.55, A(18.5), 1.1, -13, 0, 0.4), P.fish('#8fbccf', 0.5, A(18.6), 1.1, -13.5, 0, -0.2), bx('#8f5f3a', 18.15, 12.5, 0.8, 1.5, 1.02, 1.06), P.cup('#f1ede4', 0.16, 0.24, 0.14, A(18.5), 1.09, -15.2), ...on(5, i => P.ball('#e9a13b', 0.075, A(18.42) + (i % 3) * 0.1, 1.18, -15.12 - (i % 2) * 0.12)));
  block(17.8, 11.7, 1.5, 5.2);
  for (let i = 0; i < 5; i++) { const b = 12.3 + i; q.add('timber', rod('#8a5c39', 0.05, A(17.2), b, 0.03, 0.6), P.cup('#8a5c39', 0.22, 0.16, 0.05, A(17.2), 0.03, -b)), q.add('floor', rod('#c43a2e', 0.2, A(17.2), b, 0.6, 0.7)); q.solid(A(17.2), -b, 0.2); }
  q.add('timber', bx('#3d4858', 21.1, 10.9, 0.86, 6.6, 0, 0.9), bx('#c79a63', 21.04, 10.85, 0.96, 6.7, 0.9, 0.99), bx('#8f5f3a', 21.5, 11, 0.46, 2.4, 1.9, 1.97), bx('#8f5f3a', 21.5, 15.2, 0.46, 2.2, 1.9, 1.97));
  q.add('floor', bx('#2a3038', 21.02, 13.6, 0.95, 1.3, 0.1, 1.02), P.cup('#c43a2e', 0.2, 0.22, 0.26, A(21.45), 1.15, -14.0), P.cup('#3b8a62', 0.17, 0.17, 0.18, A(21.5), 1.11, -14.55), bx('#4d5864', 21.2, 13.5, 0.8, 1.5, 2.15, 2.6), P.cup('#4d5864', 0.2, 0.2, 2.2, A(21.7), 3.5, -14.25), ...on(6, i => P.cup(['#f1ede4', '#c43a2e', '#2f6db0'][i % 3], 0.07, 0.09, 0.14, A(21.7), 2.04, -11.3 - i * 0.34)), ...on(5, i => P.cup('#e9dfcc', 0.13, 0.13, 0.02, A(21.9), 2.12, -15.5 - i * 0.38, 0, 0, PI / 2)), bx('#9fb0bd', 21.2, 11.6, 0.6, 1.0, 0.985, 1.0), P.arc('#c9d1d8', 0.13, 0.022, PI, A(21.75), 1.18, -12.1, 0, PI / 2));
  block(21.0, 10.85, 1, 6.75);
  for (const b of [12.9, 14.3, 15.7]) q.add('floor', P.rod('#2b3038', 0.014, 3, A(18.5), 3.9, -b), P.cone('#c43a2e', 0.26, 0.24, 14, A(18.5), 2.4, -b)), q.add('glass', P.ball('#ffffff', 0.1, A(18.5), 2.28, -b));
  // ---- the room by the sea: a long seat under the glass, chairs, a telescope
  q.add('timber', bx('#734a2d', 0.9, 22.5, 7.2, 1.1, 0, 0.4)), q.add('floor', bx('#3f6f96', 0.95, 22.5, 7.1, 1.05, 0.4, 0.56), ...on(5, i => P.soft(['#d23a30', '#f1ede4', '#e9c46a'][i % 3], 0.5, 0.42, 0.15, A(1.6 + i * 1.45), 0.76, -23.25, 0.3)));
  block(0.9, 22.5, 7.2, 1.2);
  for (const [a, b, t] of [[14.5, 20.9, 0.25], [16.8, 20.9, -0.25]]) { q.add('floor', P.soft('#c9b48e', 1.1, 0.34, 1.0, A(a), 0.28, -b, 0, t), P.soft('#b9a47e', 1.1, 0.75, 0.24, A(a), 0.66, -b + 0.42, 0.14, t), ...[-1, 1].map(s => P.soft('#b9a47e', 0.2, 0.6, 1.0, A(a) + s * 0.55 * cos(t), 0.36, -b - s * 0.55 * sin(t), 0, t))); q.solid(A(a), -b, 0.66); }
  q.add('timber', rod('#8f5f3a', 0.4, A(15.65), 21.5, 0.44, 0.5), rod('#8a5c39', 0.05, A(15.65), 21.5, 0, 0.46)), q.solid(A(15.65), -21.5, 0.36);
  q.add('timber', ...[0, 2.1, 4.2].map(t => P.rod('#8a5c39', 0.03, 1.15, A(19.6) + cos(t) * 0.2, 0.52, -22.3 + sin(t) * 0.2, sin(t) * 0.35, 0, -cos(t) * 0.35))), q.add('floor', P.cup('#c79a3a', 0.09, 0.13, 1.1, A(19.6), 1.2, -22.4, -1.25)), q.solid(A(19.6), -22.3, 0.35);
  for (const [a, b] of [[8.9, 23.2], [13.1, 23.2], [0.8, 20.6], [21.2, 19.4]]) q.add('floor', P.cup('#a4523f', 0.24, 0.32, 0.5, A(a), 0.25, -b), ...on(7, i => P.egg(i % 2 ? '#3d7350' : '#2f6144', 0.34, 0.35, 1.25, 0.14, A(a) + cos(i * 0.9) * 0.2, 0.92, -b + sin(i * 0.9) * 0.2, sin(i * 0.9) * 0.5, 0, -cos(i * 0.9) * 0.5))), q.solid(A(a), -b, 0.3);
  // pictures on the walls
  const pic = (b, a, y, w, h, c, d) => q.add('floor', S('#8a5c39', A(a) - 0.04, A(a) + 0.04, b - w / 2 - 0.07, b + w / 2 + 0.07, y - 0.07, y + h + 0.07), S(c, A(a) - 0.06, A(a) + 0.06, b - w / 2, b + w / 2, y, y + h), P.egg(d, w * 0.24, 0.3, 1, 1, A(a), y + h * 0.45, -b), P.egg('#ffffff', w * 0.14, 0.52, 1, 1, A(a), y + h * 0.38, -b));
  pic(7.6, 0.02, 1.7, 0.9, 1.2, '#9fc9d8', '#20242c'), pic(16.6, 0.02, 1.6, 1.4, 1.1, '#e7b04a', '#20242c'), pic(19, 21.98, 1.7, 1.2, 1.2, '#8bb39a', '#20242c');
  // ---- the table, six stumps round it, and over it a ring of lamps
  const ty = TABLE.y;
  q.add('timber', P.cup('#8a5c39', 0.55, 0.3, 0.5, 0, ty + 0.25, -12), P.cup('#8f5f3a', 1.42, 1.52, 0.12, 0, ty + 0.6, -12), ...on(SEATS, i => { const [x, z] = seatAt(i); return [P.cup('#7a4a2a', 0.27, 0.25, 0.3, z - INN.z, ty + 0.15, -(x - INN.x)), P.cup('#c79a63', 0.25, 0.25, 0.02, z - INN.z, ty + 0.305, -(x - INN.x))]; }));
  q.add('floor', P.cup('#1f6b4a', 1.34, 1.34, 0.02, 0, ty + 0.665, -12), P.ring('#d9a441', 1.0, 0.012, 0, ty + 0.675, -12, PI / 2));
  q.solid(0, -12, 1.5);
  q.add('floor', P.ring('#3a2a1c', 1.25, 0.07, 0, 4.4, -12, PI / 2), ...on(4, i => P.rod('#3a2a1c', 0.018, 3.75, cos(i * 1.571) * 0.62, 6.2, -12 + sin(i * 1.571) * 0.62, -sin(i * 1.571) * 0.33, 0, cos(i * 1.571) * 0.33)), ...on(8, i => P.cup('#3a2a1c', 0.09, 0.09, 0.1, cos(i * 0.785) * 1.25, 4.5, -12 + sin(i * 0.785) * 1.25)));
  q.add('glass', on(8, i => P.egg('#ffffff', 0.1, 1, 1.35, 1, cos(i * 0.785) * 1.25, 4.66, -12 + sin(i * 0.785) * 1.25)));
  for (const [a, b] of [[0.12, 8.3], [0.12, 15.6], [21.88, 9.0], [21.88, 18.2]]) q.add('floor', P.cup('#3a2a1c', 0.06, 0.1, 0.1, A(a), 1.95, -b)), q.add('glass', P.egg('#ffffff', 0.1, 1, 1.5, 1, A(a), 2.1, -b));
  // ---- what you see through the glass: the lawn, the dock, the sea
  const sea = new T.Mesh(new T.PlaneGeometry(260, 420).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: '#2f6f8c', roughness: 0.35, metalness: 0.1 }));
  sea.position.set(INN.x + 166, -1.3, INN.z);
  const v = new Plot(INN.x, INN.z, -PI / 2, 0);
  v.small = true;
  v.add('pack', P.egg(SNOW, 15, 1.4, 0.05, 0.62, 0, -0.72, -30), P.box(SNOW, 30, 0.3, 4, 0, -0.35, -26.2));
  v.add('rock', B('#e0d6c4', -7, 7, 24.2, 27, -0.2, -0.12));
  v.add('timber', on(30, i => P.soft(['#a87a4c', '#b98a5c', '#9c7043'][(i * 2) % 3], 1.9, 0.09, 0.5, 0, -0.1, -36.5 - i * 0.53)), on(8, i => [-1, 1].map(s => P.rod(WOOD.dark, 0.1, 2.2, s * 0.97, -0.6, -37.5 - i * 2))));
  v.add('pack', on(8, i => [-1, 1].map(s => P.dome(SNOW, 0.13, 0.09, s * 0.97, 0.5, -37.5 - i * 2))));
  for (const o of [[shell, 0], [v, 0], [q, 1]].flatMap(([k, c]) => (k.done(), k.meshes.map(m => ((m.castShadow = c && m.castShadow), m))))) room.push(o);
  room.push(sea);
  scene.add(sea);
  // walls you cannot walk through, in pieces: what is too far from you is not looked at
  const line = (a0, b0, a1, b1) => {
    const l = max(abs(a1 - a0), abs(b1 - b0)), n = Math.ceil(l / 4);
    for (let i = 0; i < n; i++) wall(INN.x + b0 + ((b1 - b0) * (i + 0.5)) / n, INN.z + a0 - 11 + ((a1 - a0) * (i + 0.5)) / n, b1 === b0 ? 0.3 : l / n / 2, b1 === b0 ? l / n / 2 : 0.3, -1, 99);
  };
  line(-0.3, 0, -0.3, 24), line(22.3, 0, 22.3, 24), line(0, -0.3, 22, -0.3), line(0, 24.1, 22, 24.1);
  // the fire
  flame = fire.now?.clone?.();
  if (flame) {
    flame.material = fire.now.material.clone();
    flame.material.uniforms = { ...fire.now.material.uniforms, left: { value: 1 } };
    flame.scale.multiplyScalar(0.62);
    flame.position.set(INN.x + 12, 0.1, INN.z - 10.4);
    scene.add(flame);
    room.push(flame);
  }
  for (const o of room) (o.whole = true), (o.solid = true), (o.airy = true), o.traverse(c => c.layers.set(IN));
  // ---- who is in: three to play with, one at the stove, one who has had enough and sits by the fire
  const LOOK = [[2, { h: 'top', p: 'solid' }, 2], [4, { h: 'party', p: 'dots', f: 0 }, 3], [6, { h: 'cowboy', p: 'stripe', f: 0 }, 4], [3, { h: 'chef', p: 'solid' }, [20.15, 14.2, 0]], [5, { h: 'beanie', p: 'stripe', f: 0 }, [3.2, 9.25, PI / 2 - 0.35, 0.42]]];
  for (const [c, look, w] of LOOK) {
    const k = new Penguin(c, look), seat = typeof w === 'number' ? w : -1, [x, z] = seat >= 0 ? seatAt(seat) : [INN.x + w[1], INN.z + w[0] - 11];
    Object.assign(k, { x, z, y: seat >= 0 ? TABLE.y + 0.3 : w[3] || 0 });
    k.yaw = k.face = seat >= 0 ? atan2(TABLE.x - x, TABLE.z - z) : w[2];
    const g = new Gait(k, () => {});
    guests.push({ k, g, seat, look: null, glad: 0 });
    k.show(false);
  }
}
let beat = 0;
// ---- the doors --------------------------------------------------------------------------------------------------------------------------------
export const cut = { t: 9, go: null, done: true, left: 0 }; // t: seconds since the door was pressed
const OPEN = 0.35,
  DARK = 0.25,
  LIGHT = 0.3;
let veil = null;
export const offer = me => {
  if (!HOUSE || cut.t < OPEN + DARK + LIGHT) return null;
  if (me.x > INN.from) {
    if (hypot(me.x - INN.x - 0.8, me.z - INN.z) < 1.5) return ['door', 'Go out', 'front'];
    if (hypot(me.x - INN.x - 23.2, me.z - INN.z) < 1.5) return ['door', 'Out to the pool', 'back'];
    return null;
  }
  if (hypot(me.x - front[0], me.z - front[1]) < 1.25) return ['door', 'Go in', 'in'];
  if (hypot(me.x - back[0], me.z - back[1]) < 1.2) return ['door', 'Go in', 'inback'];
  return null;
};
// where each way leads: x, z and which way you look
// Far enough from the wall behind you that the camera has its place. Out at the front you look down the path to town
export const WAY = { in: [INN.x + 4.9, INN.z, PI / 2], inback: [INN.x + 19.1, INN.z, -PI / 2], front: front && [-1.5, front[1] + 0.3, -0.75], back: back && [back[0] + 4.2, back[1], PI / 2] };
// the doorway you go into, and the pair of doors on either side of the cut
const SIDES = { in: ['outside', 'hall'], inback: ['terrace', 'sea'], front: ['hall', 'outside'], back: ['sea', 'terrace'] },
  SILL = { in: front && [front[0] + 0.95, front[1]], inback: back && [back[0] - 1.1, back[1]], front: [INN.x, INN.z], back: [INN.x + 24, INN.z] };
// [speed along x, along z, straight through] while the door has you, 0: stand still, null: you walk as you like
export const stroll = me => {
  const u = cut.t;
  if (u < OPEN + 0.08 && !cut.done) {
    const [x, z] = SILL[cut.way], d = hypot(x - me.x, z - me.z);
    return u < 0.12 || d < 0.25 ? 0 : [((x - me.x) / d) * 1.9, ((z - me.z) / d) * 1.9, true];
  }
  if (u < OPEN + DARK) return 0;
  const k = u < OPEN + DARK + LIGHT ? 1.7 : 0;
  return k ? [sin(WAY[cut.way][2]) * k, cos(WAY[cut.way][2]) * k] : null;
};
export function push(way, go) {
  if (cut.t < OPEN + DARK + LIGHT || !WAY[way]) return false;
  veil ||= Object.assign(document.body.appendChild(document.createElement('div')), { id: 'veil' });
  veil.style.cssText = 'position:fixed;inset:0;z-index:2;background:#0b1420;opacity:0;pointer-events:none';
  Object.assign(cut, { t: 0, done: false, way, go: () => go(...WAY[way]) });
  return true;
}
export const busy = () => cut.t < OPEN + DARK;
// taken somewhere else in the middle of it: the door lets go of you
export const leave = () => {
  if (cut.t > 2) return;
  cut.t = 9;
  cut.done = true;
  veil.style.opacity = 0;
  for (const l of leaf) l.g.rotation.y = l.yaw;
};
export function tick(dt, t, me) {
  if (!HOUSE) return;
  if (cut.t < 2) {
    cut.t += dt;
    const u = cut.t;
    if (!cut.done && u >= OPEN + 0.08) (cut.done = true), cut.go();
    veil.style.opacity = u < OPEN ? max(0, (u - 0.2) / 0.15) : u < OPEN + DARK ? 1 : max(0, 1 - (u - OPEN - DARK) / LIGHT);
    // the ones in front of you swing open, the ones behind you fall shut
    const k = min(1, u / 0.28), to = k * k * (3 - 2 * k), shut = max(0, min(1, 1 - (u - OPEN - DARK) / 0.55));
    for (const l of leaf) {
      const side = SIDES[cut.way].indexOf(l.which);
      l.g.rotation.y = l.yaw - l.s * 1.5 * (side === 0 && u < OPEN + DARK ? to : side === 1 && u >= OPEN ? shut : 0);
    }
  }
  const inside = me.x > INN.from;
  if (++beat % 12 === 1) {
    // the same distances as in thin(): from the camera to the middle of each piece
    const far = hypot(cam.position.x - lite.x - 3, cam.position.z - lite.z) > FAR;
    for (const o of lite.meshes) o.visible = far;
  }
  for (const q of guests) {
    if (q.k.hidden !== !inside) q.k.show(inside);
    if (!inside) continue;
    const k = q.k;
    q.glad = max(0, q.glad - dt);
    k.look = q.look || (hypot(me.x - k.x, me.z - k.z) < 3.4 ? [me.x, me.z] : null);
    k.pose(t, dt);
    if (q.seat >= 0) for (const s of [0, 1]) k.p.fl[s].rotation.set(-1.15 + sin(t * 1.3 + q.seat) * 0.04 - q.glad * 1.2, 0, (s ? -1 : 1) * 0.34); // holding its cards
    else if (q.k.y < 0.1) k.p.fl[1].rotation.set(-1.2 + sin(t * 3.1) * 0.12, 0, sin(t * 3.1) * 0.3); // stirring
    q.g.place(1, true);
  }
}

// One look for the whole town (switch: whole). Everything here is made by the same five habits, so that a new thing belongs at
// first sight. Follow them for anything added to a map:
//   1. Shape: soft and hand-made. Rounded edges, nothing perfectly straight or perfectly round
//   2. Surface: one of the shared materials in town.js (wood, rock, metal, pack, snow, ice, tree), never one of its own
//   3. Color: from WOOD, PAINT and STONE below. Loud color is for what matters in play: signs, doors, targets, penguins
//   4. Snow lies on top of whatever has a top, in a thick soft lip, not as a white stripe
//   5. It is built: posts have caps, windows have frames, walls meet
// It swaps the new shapes in for the old ones, so Before and the switch still show how it was.
import * as T from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { bump, corners } from './look.js';
import { scene, hAt, shoreX, onIce } from './world.js';
import { all, rb, up, ob, add, mats, trees, PINE, FIRE, CABIN, wood2, rnd } from './town.js';
import { solids } from './solids.js';
import { paint } from './game/brawl-kit.js';
import { V } from './util.js';
const { sin, cos, PI, max, min, abs, hypot } = Math;
export const WOOD = { deep: '#4a3524', dark: '#6d4124', mid: '#7a4a2a', warm: '#875433', light: '#8f5b31', pale: '#b57b45' },
  PAINT = { barn: '#a8402c', red: '#c23a22', cream: '#f0dcb4', brass: '#ffc53a', iron: '#30373d' },
  STONE = ['#8d99a6', '#a3adb8', '#7f90a4', '#b3b5b2'];
const swaps = [],
  only = [],
  old = [];
export const either = (o, g, m = o.material) => {
  corners(g);
  swaps.push({ o, was: [o.geometry, o.material], now: [g, m] });
};
const fresh = (...a) => (only.push(add(...a)), only.at(-1));
export function wear(v) {
  for (const { o, was, now } of swaps) {
    [o.geometry, o.material] = v ? now : was;
    for (const c of o.children) if (c.isInk) c.geometry = o.geometry;
  }
  for (const o of only) o.visible = v;
  for (const o of old) o.visible = !v;
}
// a ball, a slab or a heap that somebody patted into shape: s is a seed, k how lumpy
function lumpy(g0, k, s = 0, c1 = '#ffffff', c2 = '#dfeaf5') {
  for (const n of ['uv', 'normal']) g0.deleteAttribute(n);
  const g = mergeVertices(g0),
    p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    A = new T.Color(c1),
    B = new T.Color(c2),
    K = new T.Color();
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const h = bump(p.getX(i) * 0.31 + s + p.getY(i) * 0.17, p.getZ(i) * 0.31 + p.getY(i) * 0.23) - 0.47;
    p.setXYZ(i, p.getX(i) + n.getX(i) * h * k, p.getY(i) + n.getY(i) * h * k, p.getZ(i) + n.getZ(i) * h * k);
    K.copy(A).lerp(B, max(0, min(1, 0.5 - h * 3))).toArray(c, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  g.computeVertexNormals();
  return g;
}
const heap = (x, y, z, r, h, s) => lumpy(new T.SphereGeometry(r, 14, 8, 0, PI * 2, 0, PI / 2).scale(1, h / r, 1), r * 0.5, s).translate(x, y - 0.01, z);
const stone = (x, y, z, a, b, c, s, fine = 2) => lumpy(new T.IcosahedronGeometry(1, fine).scale(a, b, c), min(a, b, c) * 0.9, s, STONE[(s * 7) & 3], STONE[(s * 3) & 3]).translate(x, y, z);
// ---- trees: boughs that hang and carry snow, instead of paper points -----------------------------------------------------------
function fir(s0, tiers, seg) {
  const P = [up(WOOD.deep, 0.17, 0.9, 0, 0.4, 0, 0.12, 7)],
    dk = new T.Color('#1b4a35'),
    md = new T.Color('#34714f'),
    wh = new T.Color('#eef6fb'),
    q = new T.Color();
  for (let l = 0; l < tiers; l++) {
    const u = l / (tiers - 1),
      y0 = 0.62 + (l * 2.6) / (tiers - 1),
      r = 1.24 * (1 - u * 0.76),
      tip = y0 + (1 - u * 0.12) * (tiers < 6 ? 1.2 : 1),
      lobes = 7 - (l >> 1),
      pos = [],
      col = [],
      I = [];
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * PI * 2 + l * 0.9 + s0,
        w = 0.5 + 0.5 * cos(a * lobes + l),
        e = 0.5 + 0.5 * sin(a * 3 + s0 * 2 + l * 1.7),
        hem = r * (0.8 + 0.17 * w + 0.09 * e),
        c = cos(a),
        s = sin(a);
      // from the top down the outside, round the edge, and back in underneath
      for (const [R, y, k, dark] of [
        [0.02, tip, 0.3, 0],
        [r * 0.34, y0 + (tip - y0) * 0.5, 0.02 + 0.14 * w, 0],
        [hem * 0.76, y0 + 0.17 + 0.05 * w, 0.04 + 0.42 * w * e, 0],
        [hem, y0 - 0.04 - 0.13 * w, 0.12 + 0.75 * w * e, 0],
        [hem * 0.9, y0 - 0.1 - 0.1 * w, 0, 0.6],
        [r * 0.3, y0 + 0.16, 0, 1],
      ]) {
        pos.push(c * R, y, s * R);
        q.copy(md).lerp(dk, dark).lerp(wh, k);
        col.push(q.r, q.g, q.b);
      }
      if (i < seg) for (let j = 0; j < 5; j++) {
        const o = i * 6 + j;
        I.push(o, o + 6, o + 1, o + 1, o + 6, o + 7);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    g.setIndex(I);
    g.computeVertexNormals();
    // the seam, where the ring closes, leans the same way on both sides
    const n = g.attributes.normal;
    for (let j = 0; j < 6; j++) {
      const v = V(n.getX(j) + n.getX(seg * 6 + j), n.getY(j) + n.getY(seg * 6 + j), n.getZ(j) + n.getZ(seg * 6 + j)).normalize();
      for (const i of [j, seg * 6 + j]) n.setXYZ(i, v.x, v.y, v.z);
    }
    P.push(g);
  }
  return all(P);
}
const FIR = [fir(1, 6, 24), fir(4, 6, 24)],
  FAR = fir(2, 4, 11);
export const SPARE = fir(2, 3, 6); // for a wood on the other side of the valley
export const firs = p => FIR[PINE.indexOf(p)];
for (const o of trees) either(o, firs(o.geometry));
wood2.forEach(o => either(o, FAR));
// ---- the cabin: walls that meet, a door and windows with frames, a stone chimney, and a roof that carries its snow ------------------
{
  const { X, Z, W, D } = CABIN,
    L = [],
    log = (i, len, x, y, z, ry = 0) => {
      const g = paint(new T.CylinderGeometry(0.155, 0.155, len, 12, 1).rotateZ(PI / 2).rotateY(ry).translate(x, y, z), [WOOD.mid, WOOD.warm, WOOD.dark][i % 3]);
      L.push(g);
      // the sawn end, paler, on whichever ends stick out
      return g;
    },
    ends = (x, y, z, ry) => {
      for (const s of [-1, 1]) L.push(paint(new T.CylinderGeometry(0.135, 0.135, 0.02, 12).rotateZ(PI / 2).translate(s * x, 0, 0).rotateY(ry).translate(ry ? z : 0, y, ry ? 0 : z), WOOD.pale));
    };
  const E = 0.32; // how far the logs cross at the corners
  for (let i = 0; i < 7; i++) {
    const y = 0.16 + i * 0.3;
    log(i, (W + E) * 2, 0, y, -D);
    ends(W + E, y, -D, 0);
    const cut = (a, b) => log(i, b - a, (a + b) / 2, y, D);
    if (i < 1 || i > 5) log(i, (W + E) * 2, 0, y, D);
    else if (i < 3) cut(-W - E, -1.5), cut(-0.42, W + E);
    else cut(-W - E, -1.5), cut(-0.42, 0.26), cut(2.1, W + E);
    ends(W + E, y, D, 0);
    for (const s of [-1, 1]) log(i, (D + E) * 2, s * W, y + 0.15, 0, PI / 2), ends(D + E, y + 0.15, s * W, PI / 2);
  }
  // boards up in the gable, under a pair of rafters
  for (const s of [-1, 1])
    for (let i = -6; i <= 6; i++) {
      const z = i * 0.25,
        h = 1.32 * (1 - abs(z) / (D + 0.16)) + 0.1;
      L.push(rb([WOOD.warm, WOOD.mid, WOOD.light][(i + 6) % 3], 0.08, h, 0.235, s * (W - 0.02), 2.2 + h / 2, z, 0.02));
    }
  add2(L, mats.log);
  // door and window frames, the door in planks, bars across the panes
  const F = [],
    f = (c, w, h, d, x, y, z) => F.push(rb(c, w, h, d, x, y, z, 0.025));
  for (const s of [-1, 1]) f(WOOD.pale, 0.12, 1.82, 0.36, -0.96 + s * 0.52, 0.92, D);
  f(WOOD.pale, 1.3, 0.14, 0.4, -0.96, 1.8, D);
  f(PAINT.barn, 0.96, 1.72, 0.03, -0.96, 0.9, D - 0.03); // behind the planks, so nothing shows between them
  for (let i = 0; i < 4; i++) f(PAINT.red, 0.225, 1.72, 0.08, -1.31 + i * 0.234, 0.9, D);
  for (const y of [0.42, 1.36]) f(PAINT.barn, 0.9, 0.13, 0.05, -0.96, y, D + 0.06), f(PAINT.iron, 0.4, 0.05, 0.03, -1.18, y, D + 0.1);
  for (const x of [0.24, 1.18, 2.12]) f(WOOD.pale, 0.12, 0.98, 0.38, x, 1.33, D);
  f(WOOD.pale, 2.06, 0.12, 0.4, 1.18, 1.82, D);
  f(WOOD.pale, 2.14, 0.1, 0.5, 1.18, 0.86, D + 0.04);
  for (const x of [0.71, 1.65]) f(WOOD.pale, 0.045, 0.9, 0.05, x, 1.34, D + 0.07), f(WOOD.pale, 0.86, 0.045, 0.05, x, 1.36, D + 0.07);
  f(WOOD.warm, 1.3, 0.14, 0.6, -0.96, 0.05, D + 0.4);
  F.push(ob(PAINT.brass, 0.05, -0.6, 0.85, D + 0.09));
  // roof boards, laid like planks from ridge to eave
  for (const s of [-1, 1])
    for (let i = 0; i < 12; i++) F.push(paint(new T.BoxGeometry(0.445, 0.1, 2.5).rotateX(s * 0.62).translate(-2.48 + i * 0.451, 2.74, s * 1.02), i % 2 ? PAINT.barn : '#9a3826'));
  add2(F, mats.log);
  // snow on it: thick, soft, hanging a little over the edge
  const N = [];
  for (const s of [-1, 1]) {
    const g = new T.BoxGeometry(W * 2 + 1, 0.24, 2.7, 30, 2, 16),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i) * s,
        edge = max(abs(x) / (W + 0.5), z > 0 ? z / 1.35 : 0),
        r = max(0, edge - 0.86) / 0.14; // rounded off towards the edges, and sagging over the eave
      p.setXYZ(i, x + sin(z * 5) * 0.03, p.getY(i) * (1 - 0.5 * r * r) + 0.03 - (z > 1.1 ? (z - 1.1) * 0.3 * (0.6 + bump(x * 0.13, 0.3)) : 0), p.getZ(i));
    }
    N.push(lumpy(g, 0.3, s * 0.3 + 1).rotateX(s * 0.62).translate(0, 2.9, s * 1.03));
  }
  CABIN.snow = add2(N.splice(0), mats.drift); // on its own: roof.js takes its place
  N.push(heap(1.35, 3.98, -0.55, 0.36, 0.16, 0.4), heap(1.18, 0.9, D + 0.14, 0.2, 0.05, 0.7).scale(1, 1, 1));
  for (const [x, z, r, h] of [[-2.5, D + 0.25, 0.5, 0.2], [2.5, D + 0.3, 0.6, 0.26], [1.1, D + 0.3, 0.75, 0.16], [2.75, -0.8, 0.6, 0.3], [-2.75, 0.5, 0.55, 0.25], [0, -D - 0.35, 1.2, 0.3]]) N.push(heap(x, hAt(X + x, Z + z) - 0.02, z, r, h, x));
  add2(N, mats.drift);
  // icicles along both eaves
  const Y = [];
  for (const s of [-1, 1])
    for (let i = 0; i < 24; i++) {
      const l = 0.08 + 0.3 * rnd() ** 2;
      Y.push(paint(new T.ConeGeometry(0.018 + l * 0.05, l, 6).rotateX(PI).translate(-2.6 + i * 0.226 + rnd() * 0.08, 2.0 - l / 2, s * 2.12), i % 3 ? '#cfeffa' : '#a9def0'));
    }
  add2(Y, mats.icicle);
  // the chimney, stone by stone
  const C = [];
  for (let j = 0; j < 7; j++)
    for (const [x, z] of j % 2 ? [[-0.16, -0.14], [0.17, 0.13], [-0.15, 0.17], [0.16, -0.17]] : [[0, -0.19], [0, 0.19], [-0.2, 0], [0.2, 0]]) C.push(stone(1.35 + x, 2.75 + j * 0.18, -0.55 + z, 0.2, 0.12, 0.19, j * 1.3 + x, 1));
  add2(C, mats.rock);
  // a warm room behind the panes: a wall, a shelf with things on it, curtains
  const M = [rb('#a8662f', 1.96, 1.0, 0.04, 1.18, 1.34, D - 0.42, 0.01), rb(WOOD.dark, 1.8, 0.05, 0.16, 1.18, 1.22, D - 0.34, 0.01), rb('#3b2a22', W * 2 - 0.2, 0.1, D * 2 - 0.2, 0, 0.06, 0), up('#30373d', 0.018, 0.16, 0, 1.98, D + 0.35), up('#30373d', 0.15, 0.08, 0, 1.9, D + 0.35, 0.06), ob('#ffd98a', 0.11, 0, 1.8, D + 0.35)];
  for (const [x, h, c] of [[0.55, 0.2, '#2f7db8'], [0.8, 0.13, PAINT.brass], [1.5, 0.24, PAINT.red], [1.78, 0.15, '#f7f3e6']]) M.push(up(c, 0.07, h, x, 1.25 + h / 2, D - 0.34, 0.055));
  for (const x of [0.36, 1.06, 1.3, 2.0]) M.push(rb(PAINT.red, 0.16, 0.92, 0.05, x, 1.34, D - 0.2, 0.02));
  add2(M, mats.floor);
  function add2(P, m) {
    const o = fresh(all(P), m, X, 0, Z);
    o.solid = true;
    o.castShadow = m !== mats.icicle && m !== mats.floor; // icicles and the room inside throw no shadow anybody could see
    return o;
  }
  old.push(...CABIN.old);
}
// ---- posts, stones and heaps of snow ----------------------------------------------------------------------------------------
{
  const S = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * PI * 2;
    S.push(stone(cos(a) * 0.55, 0.05, sin(a) * 0.55, 0.19, 0.14, 0.17, i * 0.71));
  }
  fresh(all(S), mats.rock, FIRE[0], 0, FIRE[1]);
  const L = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2;
    L.push(paint(new T.CylinderGeometry(0.055, 0.07, 0.75, 8).rotateZ(0.8).rotateY(a).translate(cos(a) * 0.14, 0.2, -sin(a) * 0.14), i % 2 ? WOOD.dark : WOOD.deep));
  }
  fresh(all(L), mats.wood, FIRE[0], 0, FIRE[1]);
  old.push(FIRE.old);
}
// a wooden post with a cap of snow. h is how tall, r how thick
export const post = (h, r, s) => ({ g: all([up(WOOD.dark, r * 1.15, h, 0, h / 2 - 0.1, 0, r, 10)]), cap: heap(0, h - 0.11, 0, r * 1.5, r * 1.3, s) });
export function plant(o, h, r) {
  const q = post(h, r, h);
  either(o, q.g, mats.wood);
  const c = new T.Mesh(q.cap, mats.pack);
  c.castShadow = true;
  c.raycast = () => {};
  o.add(c);
  only.push(c);
}
// ---- the snowman: rolled and patted, with stick arms ----------------------------------------------------------------------------
const roll = (r, y, s) => lumpy(new T.SphereGeometry(r, 30, 22).scale(1, 0.94, 1), r * 0.24, s, '#ffffff', '#d3e2f0').translate(0, y, 0);
export const SNOWMAN = [
  roll(0.46, 0.38, 0.2),
  all([
    roll(0.33, 0, 1.3),
    ...[-1, 1].flatMap(s => [
      up(WOOD.dark, 0.016, 0.62, 0, 0.31, 0, 0.011, 6).rotateZ(-s * 1.05).translate(s * 0.27, 0.05, 0.02),
      up(WOOD.dark, 0.01, 0.17, 0, 0.08, 0, 0.007, 5).rotateZ(-s * 0.35).translate(s * 0.67, 0.27, 0.02),
      up(WOOD.dark, 0.01, 0.15, 0, 0.07, 0, 0.007, 5).rotateZ(-s * 1.75).translate(s * 0.7, 0.28, 0.02),
    ]),
    ...[0.12, 0, -0.12].map(y => ob('#27323d', 0.026, 0, y + 0.02, 0.325 - abs(y) * 0.25, 1, 1, 0.6)),
  ]),
  all([
    roll(0.24, 0, 2.6),
    paint(new T.ConeGeometry(0.045, 0.27, 9).rotateX(PI / 2 + 0.08).translate(0, 0, 0.33), '#e8792c'),
    ...[-1, 1].map(s => ob('#1b232b', 0.03, s * 0.085, 0.07, 0.212)),
    ...[-2, -1, 0, 1, 2].map(i => ob('#27323d', 0.015, i * 0.038, -0.085 + i * i * 0.008, 0.222 - i * i * 0.004)),
    up('#2a3540', 0.255, 0.035, 0, 0.19, 0, 0.245, 22),
    up('#2a3540', 0.16, 0.26, 0, 0.33, 0, 0.168, 22),
    up(PAINT.red, 0.167, 0.06, 0, 0.235, 0, 0.165, 22),
    heap(0, 0.455, 0, 0.16, 0.05, 1),
    // a scarf, wound once, with one end hanging
    paint(new T.TorusGeometry(0.2, 0.05, 8, 22).rotateX(PI / 2).scale(1, 1.15, 1).translate(0, -0.2, 0), '#3d8fc0'),
    rb('#3d8fc0', 0.09, 0.27, 0.035, 0.1, -0.33, 0.235, 0.015),
  ]),
];
// ---- the ground between things: small stones and dry grass, so no part of the map is an empty sheet ----------------------------------
{
  const free = (x, z, r) => x < shoreX(z) - 0.7 && !onIce(x, z) && hypot(x - FIRE[0], z - FIRE[1]) > 1.3 && !(abs(x - CABIN.X) < 3.2 && abs(z - CABIN.Z) < 2.6) && abs(z - 1.2 - sin(x * 0.4) * 0.5) > (abs(x) < 7 ? 1.6 : 0) && !solids.some(s => hypot(s.x - x, s.z - z) < r + 0.5),
    M = new T.Matrix4(),
    Q = new T.Quaternion(),
    UP = V(0, 1, 0),
    many = (g, m, n, near, far, r, size) => {
      const L = [];
      for (let i = 0; i < 4000 && L.length < n; i++) {
        // in little groups, the way they lie outside
        const a = rnd() * PI * 2,
          d = near + (far - near) * rnd(),
          x0 = cos(a) * d,
          z0 = sin(a) * d;
        for (let k = 0; k < 1 + ((rnd() * 4) | 0) && L.length < n; k++) {
          const x = x0 + (rnd() - 0.5) * 1.1 * (k > 0),
            z = z0 + (rnd() - 0.5) * 1.1 * (k > 0);
          if (free(x, z, r)) L.push([x, z, size * (0.5 + rnd() * 0.9) * (k ? 0.7 : 1), rnd() * 6]);
        }
      }
      const o = new T.InstancedMesh(g, m, L.length);
      L.forEach(([x, z, s, a], i) => o.setMatrixAt(i, M.compose(V(x, hAt(x, z) - s * 0.05, z), Q.setFromAxisAngle(UP, a), V(s, s, s))));
      o.receiveShadow = true;
      o.castShadow = m === mats.rock; // nobody sees the shadow of a blade of grass
      o.raycast = () => {};
      o.name = 'ground cover';
      scene.add(o);
      only.push(o);
    };
  // no stones where you walk: they would have to be solid
  many(stone(0, 0.09, 0, 0.19, 0.19, 0.16, 0.9, 1), mats.rock, 60, 7, 19, 0.2, 0.9);
  const B = [];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      l = 0.2 + 0.05 * (i % 4);
    B.push(up(i % 3 ? '#a08a58' : '#7d6b43', 0.011, l, 0, l / 2, 0, 0.002, 4).rotateZ(0.16 + 0.05 * (i % 4)).rotateY(a).translate(cos(a) * 0.035, 0, -sin(a) * 0.035));
  }
  many(all(B), mats.tree, 60, 5.5, 18, 0.1, 1);
}

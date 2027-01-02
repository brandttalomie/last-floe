// How a penguin holds each weapon. A flipper is one stiff paddle with no hand, so a weapon is held between the two of them: the right
// one presses the trigger grip, the left one carries the front. Every weapon has its own two places to hold, its own stance for
// carrying and for shooting, and its own thing to do after a shot. The flippers are not posed: they are laid onto the grips, so they
// stay there through recoil, leaning and pumping.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GUNS, paint, M as KM, MUZZLE } from './game/brawl-kit.js';
import { stand } from './game/batch.js';
import { ink } from './look.js';
import { SHAPE } from './arms.js';
const { sin, cos, PI, min, max, sqrt, hypot } = Math,
  V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  mix = (a, b, k) => a + (b - a) * k,
  ease = u => u * u * (3 - 2 * u),
  bell = u => (u > 0 && u < 1 ? sin(u * PI) : 0);
// ---- the models: the game's own, turned round for the right side, with stocks short enough for a penguin's chest, and with the
// parts that move taken off, so that they can
const flat = g => {
  g = g.index ? g.toNonIndexed() : g.clone();
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k);
  return g;
};
const mirror = g => {
  for (const n of ['position', 'normal', 'color']) {
    const a = g.attributes[n],
      s = n === 'color' ? 1 : -1;
    for (let i = 0; i < a.count; i += 3) {
      const q = [0, 1, 2].map(j => [a.getX(i + j) * s, a.getY(i + j), a.getZ(i + j)]);
      a.setXYZ(i, ...q[0]);
      a.setXYZ(i + 1, ...q[2]);
      a.setXYZ(i + 2, ...q[1]);
    }
  }
  return g;
};
const shorten = (g, z0, k) => {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getZ(i) < z0) p.setZ(i, z0 + (p.getZ(i) - z0) * k);
  return g;
};
const Q1 = new T.Color();
// triangles that belong to a moving part, by color and place
function split(g, test) {
  const L = [[], []],
    p = g.attributes.position,
    c = g.attributes.color;
  for (let i = 0; i < p.count; i += 3) {
    const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3,
      y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3,
      z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
    L[test(Q1.fromBufferAttribute(c, i).getHexString(), x, y, z) ? 1 : 0].push(i, i + 1, i + 2);
  }
  return L.map(I => {
    const o = new T.BufferGeometry();
    for (const n of ['position', 'normal', 'color']) {
      const a = g.attributes[n],
        b = new Float32Array(I.length * 3);
      I.forEach((v, j) => b.set([a.getX(v), a.getY(v), a.getZ(v)], j * 3));
      o.setAttribute(n, new T.BufferAttribute(b, 3));
    }
    return o;
  });
}
const bar = (c, r, l, x, y, z, rx = 0, rz = 0) => flat(paint(new T.CylinderGeometry(r, r, l, 12).rotateX(rx).rotateZ(rz).translate(x, y, z), c)),
  slab = (c, w, h, d, x, y, z, rx = 0) => flat(paint(new T.BoxGeometry(w, h, d).rotateX(rx).translate(x, y, z), c)),
  is = (...L) => h => L.includes(h);
const BUILD = {
  shotgun: () => split(shorten(mirror(flat(GUNS.shotgun)), -0.1, 0.5), (h, x, y, z) => h === '8a4b22' && z > 0.2),
  rifle: () => [shorten(mirror(flat(GUNS.rifle)), -0.1, 0.55)],
  sniper: () => split(shorten(mirror(flat(GUNS.sniper)), -0.2, 0.5), (h, x) => h === '565f67' && x < 0.01),
  // a grip behind the motor for the right flipper. The left one keeps the bar on top
  minigun: () => [mergeGeometries([mirror(flat(GUNS.minigun)), bar('#14181b', 0.045, 0.26, 0, 0.02, -0.37), slab('#30373d', 0.06, 0.05, 0.12, 0, 0.12, -0.31), slab('#30373d', 0.06, 0.05, 0.12, 0, -0.08, -0.31)])],
  // a second handle further forward
  bazooka: () => split(mergeGeometries([mirror(flat(GUNS.bazooka)), slab('#30373d', 0.05, 0.05, 0.1, 0.12, 0.1, 0.18), slab('#30373d', 0.07, 0.2, 0.09, 0, -0.2, 0.46),
    // the end you look at all the time: a round, light rim with a dark hole in it, and not a black disc with corners
    flat(paint(new T.TorusGeometry(0.2, 0.034, 10, 28).translate(0, 0, -0.665), '#8a9c66')), flat(paint(new T.CircleGeometry(0.185, 28).rotateY(PI).translate(0, 0, -0.674), '#12160f')), flat(paint(new T.TorusGeometry(0.12, 0.012, 6, 24).translate(0, 0, -0.68), '#4d5a38'))]), is('e8413c', 'f7f3e6')),
  flame: () => {
    // the tanks stay on the back. Only the lance is in the flippers
    const [a, tanks] = split(mirror(flat(GUNS.flame)), (h, x, y, z) => z < -0.5);
    return [split(a, (h, x) => h === '30373d' && x > 0.06)[0], null, tanks];
  },
  harpoon: () => split(shorten(mirror(flat(GUNS.harpoon)), -0.2, 0.55), is('dfe9ee')),
  mackerel: () => [flat(GUNS.mackerel)],
  ballista: () => ((a, b, c) => [a, b, null, c])(...SHAPE.ballista()),
  boomerang: SHAPE.boomerang,
  roller: SHAPE.roller,
};
// p: where it is, r: which way it points, turn: how far the chest is turned (a right-sided stance), lean: forward, head: [nod, turn, tilt]
// trig and fore are the two places held, on the weapon. palm: which way the flat of the flipper faces there
export const GRIP = {
  shotgun: {
    size: 1, how: 'Stock on the chest, left flipper on the pump',
    carry: { p: [-0.1, 0.62, 0.52], r: [0.42, 0.62, 0], turn: -0.5, lean: 0.05, head: [0, 0, 0] },
    ready: { p: [-0.17, 0.79, 0.55], r: [0, 0, 0], turn: -0.7, lean: 0.12, head: [0.02, 0, -0.1] },
    trig: { at: [-0.04, -0.07, -0.08], palm: [1, 0, 0] }, fore: { at: [0, -0.11, 0.3], palm: [0, 1, 0] },
  },
  rifle: {
    size: 1, how: 'Stock on the chest, left flipper under the barrel',
    carry: { p: [-0.12, 0.62, 0.5], r: [0.5, 0.7, 0], turn: -0.5, lean: 0.05, head: [0, 0, 0] },
    ready: { p: [-0.17, 0.83, 0.54], r: [0, 0, 0], turn: -0.7, lean: 0.1, head: [0.02, 0, -0.1] },
    trig: { at: [-0.035, -0.12, -0.05], palm: [1, 0, 0] }, fore: { at: [0, -0.06, 0.31], palm: [0, 1, 0] },
  },
  sniper: {
    size: 1, how: 'Up at the eye, head down to the scope',
    carry: { p: [-0.12, 0.66, 0.52], r: [0.4, 0.65, 0], turn: -0.5, lean: 0.05, head: [0, 0, 0] },
    ready: { p: [-0.16, 0.92, 0.6], r: [0, 0, 0], turn: -0.75, lean: 0.12, head: [0.1, 0, -0.2] },
    trig: { at: [-0.04, -0.07, -0.16], palm: [1, 0, 0] }, fore: { at: [0, -0.06, 0.28], palm: [0, 1, 0] },
    bolt: [-0.12, 0.06, -0.06],
  },
  minigun: {
    size: 0.95, how: 'On the hip, one flipper on top and one behind',
    carry: { p: [-0.1, 0.52, 0.69], r: [0.2, 0.14, 0], turn: -0.5, lean: 0.03, head: [0.04, 0, 0] },
    ready: { p: [-0.12, 0.56, 0.72], r: [0, 0, 0], turn: -0.45, lean: 0.03, head: [0, 0, 0] },
    trig: { at: [-0.045, 0.02, -0.37], palm: [1, 0, 0] }, fore: { at: [0.07, 0.35, 0], palm: [0, -1, 0] },
  },
  bazooka: {
    size: 1, how: 'On the right shoulder, both flippers on the handles',
    carry: { p: [-0.44, 1.02, 0.08], r: [-0.16, 0, 0], turn: -0.65, lean: 0.04, head: [0, 0, 0.08] },
    ready: { p: [-0.42, 1.06, 0.1], r: [0, 0, 0], turn: -0.7, lean: 0.1, head: [0.02, 0, 0.1] },
    trig: { at: [-0.04, -0.23, 0.2], palm: [1, 0, 0] }, fore: { at: [0.04, -0.24, 0.46], palm: [-1, 0, 0] },
  },
  flame: {
    size: 1, how: 'Low at the hip, tanks on the back',
    carry: { p: [-0.16, 0.6, 0.46], r: [0.42, 0.45, 0], turn: -0.5, lean: 0.04, head: [0, 0, 0] },
    ready: { p: [-0.2, 0.68, 0.47], r: [0, 0, 0], turn: -0.7, lean: 0.1, head: [0, 0, 0] },
    trig: { at: [-0.04, -0.14, 0.05], palm: [1, 0, 0] }, fore: { at: [0, -0.07, 0.24], palm: [0, 1, 0] },
  },
  harpoon: {
    size: 1, how: 'Stock on the chest, left flipper under the tube',
    carry: { p: [-0.12, 0.64, 0.52], r: [0.4, 0.6, 0], turn: -0.5, lean: 0.05, head: [0, 0, 0] },
    ready: { p: [-0.17, 0.82, 0.6], r: [0, 0, 0], turn: -0.7, lean: 0.12, head: [0.02, 0, -0.1] },
    trig: { at: [-0.045, -0.12, -0.16], palm: [1, 0, 0] }, fore: { at: [0, -0.09, 0.26], palm: [0, 1, 0] },
  },
  mackerel: {
    size: 1, how: 'By the tail in both flippers, like a bat',
    carry: { p: [-0.2, 0.66, 0.44], r: [-1.35, -0.25, 0], turn: -0.25, lean: 0, head: [0, 0, 0] },
    ready: { p: [-0.26, 0.74, 0.4], r: [-1.55, -0.6, 0], turn: -0.7, lean: 0.02, head: [0, 0, 0] },
    trig: { at: [-0.03, 0, 0.02], palm: [1, 0, 0] }, fore: { at: [0.03, 0, 0.13], palm: [-1, 0, 0] },
  },
  ballista: {
    size: 1, how: 'Stock on the chest, left flipper under the bow',
    carry: { p: [-0.12, 0.62, 0.52], r: [0.45, 0.6, 0], turn: -0.5, lean: 0.05, head: [0, 0, 0] },
    ready: { p: [-0.17, 0.8, 0.55], r: [0, 0, 0], turn: -0.7, lean: 0.11, head: [0.03, 0, -0.1] },
    trig: { at: [-0.04, -0.09, -0.05], palm: [1, 0, 0] }, fore: { at: [0, -0.07, 0.28], palm: [0, 1, 0] },
  },
  boomerang: {
    size: 1, how: 'By the tail in both flippers, drawn back from the hips',
    carry: { p: [-0.2, 0.62, 0.46], r: [-0.9, -0.3, 0], turn: -0.3, lean: 0, head: [0, 0, 0] },
    ready: { p: [-0.3, 0.84, 0.4], r: [0, 0, 0], turn: -0.6, lean: 0.03, head: [0, 0, 0] },
    trig: { at: [-0.05, 0, 0.02], palm: [1, 0, 0] }, fore: { at: [0.05, 0, 0.12], palm: [-1, 0, 0] },
  },
  roller: {
    size: 1, how: 'Both flippers on the yoke, the ball out in front',
    carry: { p: [0, 0.5, 0.52], r: [0.1, 0, 0], turn: 0, lean: 0.08, head: [0, 0, 0] },
    ready: { p: [0, 0.56, 0.56], r: [0, 0, 0], turn: 0, lean: 0.2, head: [-0.04, 0, 0] },
    trig: { at: [-0.2, 0, 0], palm: [0, 0, 1] }, fore: { at: [0.2, 0, 0], palm: [0, 0, 1] },
  },
  snowball: { size: 1, how: 'In the right flipper, the left one points' },
};
export const HELD = {};
const part = (g, on) => {
  const o = stand(g, KM.steel, { cast: true });
  on.add(o);
  return o;
};
export function make(kick, torso) {
  for (const w in BUILD) {
    const [body, move, back, slack] = BUILD[w](),
      root = new T.Group(),
      G = (HELD[w] = { root, geo: [body, move].filter(Boolean) });
    G.body = part(body, root);
    if (move) G.move = part(move, root);
    if (slack) G.slack = part(slack, root); // a string with nothing on it
    if (w === 'minigun') G.barrels = part(GUNS.barrels, root);
    if (back) {
      // tanks and a hose round the right side to the lance
      G.back = new T.Group();
      part(back.translate(-0.27, 0.62, 0.3), G.back);
      G.hose = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(), V(0, 0, 1)]), 18, 0.026, 7), new T.MeshStandardMaterial({ color: '#30373d', roughness: 0.5 }));
      G.hose.frustumCulled = false;
      G.hose.castShadow = true;
      G.hose.visible = false;
      torso.add(G.back);
      G.back.visible = false;
    }
    root.scale.setScalar(GRIP[w].size);
    root.visible = false;
    kick.add(root);
  }
}
// one for a penguin of its own: the same shapes, in a pair of groups to pose with
export function give(gun) {
  const hand = new T.Group(),
    kick = new T.Group(),
    root = new T.Group(),
    H = { root, eased: { yaw: 0, pitch: 0 } };
  HELD[gun].geo.forEach((g, i) => (H[i ? 'move' : 'body'] = part(g, root)));
  root.scale.setScalar(GRIP[gun].size);
  hand.add(kick.add(root));
  return { gun, hand, kick, H };
}
// ---- laying a flipper on a grip ------------------------------------------------------------------------------------------------
const A = V(), B = V(), X = V(), Y = V(), Z = V(), M1 = new T.Matrix4(), Q0 = new T.Quaternion(), Q2 = new T.Quaternion(), DOWN = V();
const REACH = 0.7; // the longest a flipper gets
export const stretch = [1, 1],
  gap = [0, 0]; // for the checks: how long each flipper had to be, and how far it still is from its grip
// f: the flipper, at: the place to hold, palm: the way its flat side faces there, both in the world. k: how much of it to take
export function lay(f, i, at, palm, k = 1, wide = 1.1) {
  const up = f.parent;
  up.worldToLocal(A.copy(at)).sub(f.position);
  const d = max(0.2, A.length()),
    n = wide * 0.09,
    s = min(1.22, max(0.62, sqrt(max(0.01, d * d - n * n)) / 0.576)); // held at nine tenths of its length. It gives a little, as feathers do
  DOWN.set(0, -0.576 * s, -n);
  const l = DOWN.length();
  gap[i] = max(0, d - l); // closer than its shortest, it holds with the middle instead of the tip
  stretch[i] = s / 0.92;
  Y.copy(A).divideScalar(-d);
  Q0.copy(up.getWorldQuaternion(Q2)).invert();
  X.copy(palm).applyQuaternion(Q0).addScaledVector(Y, -X.dot(Y));
  if (X.lengthSq() < 0.02) X.set(1, 0, 0).addScaledVector(Y, -Y.x);
  X.normalize();
  if (X.x < 0) X.negate(); // the same side of the flipper as when it hangs down
  Z.crossVectors(X, Y);
  Q2.setFromRotationMatrix(M1.makeBasis(X, Y, Z));
  // the paddle leans back a little on its own axis: take that out
  Q2.multiply(Q0.setFromUnitVectors(DOWN.divideScalar(l), A.set(0, -1, 0)));
  if (k < 1) f.quaternion.slerp(Q2, k);
  else f.quaternion.copy(Q2);
  f.scale.y = mix(f.scale.y, s, k);
}
let eased = { yaw: 0, pitch: 0 };
const mine = eased;
const S = { p: [0, 0, 0], r: [0, 0, 0], turn: 0, lean: 0, head: [0, 0, 0] },
  blend = (a, b, k) => {
    for (const n of ['p', 'r', 'head']) for (let i = 0; i < 3; i++) S[n][i] = mix(a[n][i], b[n][i], k);
    S.turn = mix(a.turn, b.turn, k);
    S.lean = mix(a.lean, b.lean, k);
  };
// m: { gun, up 0..1 carried or raised, wind 0..1 strength building, since seconds after the last shot, rec recoil, pitch, yaw, swing seconds into a swing, walk 0..1, t }
export function pose(p, hand, kick, m) {
  const G = GRIP[m.gun],
    H = m.H || HELD[m.gun],
    up = ease(min(1, max(0, m.up)));
  if (m.gun === 'snowball') return ball(p, hand, m);
  eased = m.H?.eased || mine;
  blend(G.carry, G.ready, up);
  if (m.side && !['mackerel', 'bazooka', 'roller'].includes(m.gun)) {
    // over the shoulder: held out on the side the camera is on, so that you can see what you have in your flippers
    S.p[0] -= 0.21 * m.side;
    S.p[2] -= 0.05 * m.side;
    S.turn -= 0.22 * m.side;
    S.r[1] *= 1 - 0.75 * m.side;
    S.r[0] *= 1 - 0.4 * m.side;
  }
  const bob = (1 - up) * m.walk;
  S.p[1] += sin(m.t * 9) * 0.018 * bob + sin(m.t * 1.7) * 0.006;
  S.r[1] += sin(m.t * 4.5) * 0.05 * bob;
  S.lean += 0.06 * m.wind * up;
  let trig = G.trig.at,
    fore = G.fore.at,
    slide = 0;
  if (m.gun === 'mackerel') {
    // drawn back further the longer it is held, then right round and through
    S.turn -= 0.35 * m.wind;
    S.r[1] -= 0.5 * m.wind;
    S.r[0] -= 0.25 * m.wind;
    if (m.swing >= 0 && m.swing < 0.6) {
      const u = ease(min(1, m.swing / 0.2)),
        o = m.swing > 0.34 ? ease((m.swing - 0.34) / 0.26) : 0,
        a = (b, c, q) => mix(mix(b, c, u), q, o);
      S.p[0] = a(-0.3, 0.06, S.p[0]);
      S.p[1] = a(0.82, 0.72, S.p[1]);
      S.p[2] = a(0.36, 0.42, S.p[2]);
      S.r[0] = a(-0.5, -0.05, S.r[0]);
      S.r[1] = a(-1.5, 1.35, S.r[1]);
      S.turn = a(-0.9, 0.35, S.turn);
      S.lean = a(0.05, 0.2, S.lean);
    }
  }
  if (H.move) H.move.position.set(0, 0, 0), (H.move.visible = true);
  const u = m.since;
  if (m.gun === 'ballista') {
    // the left flipper takes the string back, and the next icicle with it
    const q = ease(min(1, max(0, (u - 0.3) / 0.34))),
      w = ease(min(1, max(0, (u - 0.1) / 0.18))) * (1 - ease(min(1, max(0, (u - 0.66) / 0.14))));
    H.move.visible = u > 0.3;
    H.move.position.z = 0.26 * (1 - q);
    if (H.slack) H.slack.visible = u <= 0.3;
    fore = fore.map((v, i) => mix(v, [0.07, 0.02, 0.27 - 0.24 * q][i], w));
    S.p[2] -= 0.06 * w;
    S.r[0] += 0.2 * w;
  }
  if (m.gun === 'boomerang') {
    // back from the hips, then flat across. The flippers stay up while it is away, to catch it
    S.turn -= 0.45 * m.wind;
    S.p[0] -= 0.1 * m.wind;
    S.p[2] -= 0.14 * m.wind;
    if (u < 0.34) {
      const k = bell(u / 0.34);
      S.turn += 0.9 * k;
      S.r[1] += 0.9 * k;
      S.lean += 0.14 * k;
    }
    if (H.body) H.body.visible = !m.away;
  }
  if (m.gun === 'roller') {
    S.p[0] -= 0.14 * m.side;
    S.lean += 0.1 * m.wind;
    S.p[2] += 0.16 * bell(u / 0.3); // a shove sends it off
    S.lean += 0.16 * bell(u / 0.4);
  }
  if (m.gun === 'shotgun') {
    slide = bell((u - 0.2) / 0.32);
    H.move.position.z = -0.13 * slide;
    fore = [fore[0], fore[1], fore[2] - 0.13 * slide];
    S.r[0] -= 0.07 * slide;
  }
  if (m.gun === 'sniper') {
    // the right flipper leaves the grip, works the bolt, and goes back
    const go = u > 0.2 && u < 0.75 ? ease(min(1, (u - 0.2) / 0.12)) * (1 - ease(max(0, (u - 0.6) / 0.15))) : 0,
      pull = bell((u - 0.32) / 0.28);
    H.move.position.z = -0.1 * pull;
    trig = trig.map((v, i) => mix(v, G.bolt[i] - (i === 2 ? 0.1 * pull : 0), go));
    S.r[2] = 0.16 * go;
    S.p[2] -= 0.13 * go;
  }
  if (m.gun === 'bazooka' || m.gun === 'harpoon') {
    // empty until the left flipper has put the next one in
    const from = 0.18, on = 0.62, z0 = m.gun === 'bazooka' ? 0.34 : 0.3;
    if (u < on) {
      const q = max(0, (u - from) / (on - from));
      H.move.visible = u > from + 0.12;
      H.move.position.z = z0 * (1 - ease(q));
      const w = ease(min(1, max(0, (u - 0.05) / 0.14))) * (1 - ease(max(0, (u - 0.5) / 0.12))),
        a = m.gun === 'bazooka' ? [0.1, -0.08, 0.62 + H.move.position.z * 0.5] : [0.05, 0, 0.36 + H.move.position.z * 0.5];
      fore = fore.map((v, i) => mix(v, a[i], w));
      // the front comes back within reach
      S.p[2] -= (m.gun === 'bazooka' ? 0.36 : 0.2) * w;
      S.p[1] -= (m.gun === 'bazooka' ? 0.05 : 0) * w;
      S.r[1] += 0.16 * w;
    }
  }
  if (H.barrels) H.barrels.rotation.z = m.spin;
  hand.position.set(...S.p);
  // straight at the mark, from where the weapon is and not from the middle of the body
  let yaw = 0,
    pitch = 0;
  if (m.at && m.gun !== 'mackerel') {
    p.g.updateMatrixWorld(true);
    p.g.worldToLocal(A.copy(m.at)).sub(hand.position);
    const far = max(0.7, hypot(A.x, A.z));
    yaw = max(-0.6, min(0.6, Math.atan2(A.x, max(0.1, A.z))));
    pitch = max(-0.6, min(0.6, Math.atan2(A.y - 0.05, far)));
  }
  eased.yaw = m.snap ? yaw : mix(eased.yaw, yaw, m.ease);
  eased.pitch = m.snap ? pitch : mix(eased.pitch, pitch, m.ease);
  hand.rotation.set(S.r[0] - eased.pitch * up, S.r[1] + eased.yaw * up, S.r[2], 'YXZ');
  p.tilt.rotation.order = 'YXZ';
  p.tilt.rotation.y += S.turn;
  p.tilt.rotation.x += S.lean * cos(S.turn);
  p.tilt.rotation.z += S.lean * sin(S.turn); // forward is where the feet point, not the chest
  // carrying it, a penguin looks about. Raised, it looks where the weapon points
  p.head.rotation.y *= 1 - 0.95 * up;
  p.head.rotation.z *= 1 - 0.7 * up;
  p.head.rotation.x += S.head[0] - S.lean * 0.6 - eased.pitch * 0.5 * up;
  p.head.rotation.y += S.head[1] - S.turn * 0.92;
  p.head.rotation.z += S.head[2];
  p.g.updateMatrixWorld(true);
  // out of reach, at a steep angle or in a hard kick: the weapon comes closer, the flipper does not let go
  for (let n = 0; n < 5; n++) {
    let far = 0;
    for (const [i, q] of [[0, trig], [1, fore]]) {
      H.root.localToWorld(B.set(...q));
      p.torso.localToWorld(X.copy(p.fl[i].position)).sub(B);
      const over = X.length() - REACH;
      if (over < 0.002) continue;
      far = over;
      p.g.worldToLocal(B.addScaledVector(X.normalize(), over + 0.004));
      p.g.worldToLocal(H.root.localToWorld(A.set(...q)));
      hand.position.add(B.sub(A));
      hand.updateMatrixWorld(true);
    }
    if (!far) break;
  }
  if (H.hose) {
    // from the tanks, round the right hip, to the back of the lance, wherever that is
    const a = p.torso.localToWorld(V(-0.14, 0.4, -0.42)),
      b = p.torso.localToWorld(V(-0.5, 0.34, -0.2)),
      c = H.root.localToWorld(V(-0.1, -0.12, -0.2)),
      d = H.root.localToWorld(V(0, 0, -0.03)),
      g = new T.TubeGeometry(new T.CatmullRomCurve3([a, b, c, d]), 18, 0.026, 7);
    for (const n of ['position', 'normal']) H.hose.geometry.attributes[n].copy(g.attributes[n]).needsUpdate = true;
    g.dispose();
  }
  const size = H.root;
  for (const [i, q, a] of [[0, trig, G.trig.palm], [1, fore, G.fore.palm]]) {
    size.localToWorld(B.set(...q));
    lay(p.fl[i], i, B.clone(), V(...a).transformDirection(size.matrixWorld));
  }
}
// a snowball sits on the right flipper. The left one points where it is going
function ball(p, hand, m) {
  p.g.updateMatrixWorld(true);
  const w = hand.getWorldPosition(V());
  w.y -= 0.1;
  lay(p.fl[0], 0, w, V(0, 1, 0).transformDirection(p.g.matrixWorld), m.empty ? 0 : 1);
  if (m.wind > 0.05) lay(p.fl[1], 1, p.g.localToWorld(V(0.24, 0.95 + m.pitch * 0.5, 0.75)), V(0, 1, 0).transformDirection(p.g.matrixWorld), min(1, m.wind * 1.6));
}
export const muzzle = gun => (MUZZLE[gun] || 0.9) * (GRIP[gun]?.size || 1);
// the two flippers you see in first person, on the same grips
export function sight(view, wing, mat) {
  const L = [0, 1].map(i => {
    const o = new T.Mesh(wing[i], mat);
    ink(o);
    view.add(o);
    return o;
  });
  return (gun, held) => {
    const G = GRIP[gun],
      ok = !!G?.trig && gun !== 'mackerel';
    L.forEach((o, i) => {
      o.visible = ok || (gun === 'snowball' && i === 0) || gun === 'mackerel';
      if (!o.visible) return;
      o.position.set(i ? -0.16 : 0.3, -0.52, 0.02);
      o.scale.set(0.62, 0.6, 0.62);
      view.updateMatrixWorld(true);
      const g = G.trig ? (i ? G.fore : G.trig) : { at: [0, -0.08, 0], palm: [0, 1, 0] };
      held.localToWorld(B.set(...g.at));
      lay(o, i, B.clone(), V(...g.palm).transformDirection(held.matrixWorld), 1, 0.62);
    });
  };
}

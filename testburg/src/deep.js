// The Deep Run. Two holes in the island's snow lead into it; where everything lies is in deeprun.js. You dive in head first, ride a race of
// 1200 m with Downhill Dash's own steering, carving, jumps, tricks, boosts and gifts, and are shot out of the hole at the foot of the hill.
// The change from one space to the other happens halfway down a shaft that stands in both. The camera is kept as so far from you, never as
// a place, so it changes over with you, and what is more than FOG metres off in there is one blue light, so neither end can give it away.
import * as T from 'three';
import { scene, hAt, puff, trails } from './world.js';
import { all, mats, groundM } from './town.js';
import { paint } from './game/brawl-kit.js';
import { Penguin } from './game/penguin.js';
import { P } from './build.js';
import { ICY, HOT, PARTY } from './palette.js';
import { V, r2 } from './util.js';
import { K, C, DEEP, HOLES, PIPE, FALL, SEAM, LONG, START, END, IN, OUT, MOUTHS, along, spot, walls } from './deeprun.js';
const { sin, cos, min, max, abs, hypot, atan2, exp, round, floor, random, PI } = Math;
const clamp = (v, a, b) => min(b, max(a, v)),
  sm = (a, b, x) => ((x = clamp((x - a) / (b - a), 0, 1)), x * x * (3 - 2 * x));
export { DEEP };
export { below, height, find } from './deeprun.js';
export { C, K, along, IN, OUT, HOLES, SEAM, END, LONG };
const FOG = 9, // how far you see in a shaft while you change over
  DROP = 22, // how hard it pulls in there
  SPLIT = [300, 600, 900]; // where your time is held against your best
// ph: in, ride, out, fly. l: metres from the mouth of the shaft
export const S = { on: false, ph: '', l: 0, v: 0, t: 0, T: 0, r: null, bots: [], town: null, got: 0, close: 0, crossed: 0, last: null };
let W = null; // what main.js lends: me, walk, say, snd, hum, store, jolt, toast, done
export const wire = w => (W = w);
// ---- the shafts ------------------------------------------------------------------------------------------------------------------------
const uF = { value: 15 },
  GLOW = new T.Color('#8fdcf7'),
  ice = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { far: uF, glow: { value: GLOW } },
    vertexShader: 'attribute vec2 al;varying vec2 a;varying float d;void main(){a=al;vec4 m=modelViewMatrix*vec4(position,1.);d=length(m.xyz);gl_Position=projectionMatrix*m;}',
    fragmentShader: `varying vec2 a;varying float d;uniform float far;uniform vec3 glow;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){vec2 q=vec2(cos(a.x),sin(a.x));float b=n(vec2(a.y*1.3+q.x,q.y*1.7+3.)),c=n(vec2(q.x*5.+a.y*.35,q.y*5.+a.y*.2)),e=n(vec2(a.y*3.1,q.x*3.+q.y*2.));
        vec3 k=mix(vec3(.05,.27,.46),vec3(.22,.62,.82),b*.55+c*.45);k+=vec3(.5,.62,.66)*smoothstep(.72,.9,c)*.6;k*=.82+.3*e;
        k=mix(k,glow,smoothstep(far*.2,far,d));gl_FragColor=vec4(k,1.);
        #include <colorspace_fragment>
      }`,
  }),
  plug = new T.MeshBasicMaterial({ color: GLOW, side: T.DoubleSide, fog: false, transparent: true });
// one shaft as a net round its line, from l0 to l1. Its wall is uneven, and just as uneven in both places
function pipe(way, l0, l1, O) {
  const n = 22,
    m = Math.ceil((l1 - l0) / 0.5),
    Q = [],
    A = [],
    I = [],
    a = {},
    b = {};
  for (let i = 0; i <= m; i++) {
    const l = l0 + ((l1 - l0) * i) / m;
    along(way, l, 0, a);
    along(way, l, 1, b); // towards the outside of the bend
    const u = [b.x - a.x, b.y - a.y, b.z - a.z],
      w = [way.f[1], 0, -way.f[0]];
    for (let j = 0; j <= n; j++) {
      const g = (j / n) * 2 * PI,
        r = PIPE * (1 + 0.05 * sin(g * 3 + l * 0.9) + 0.035 * sin(g * 5 - l * 1.7)) * (way.up ? 1 + 0.45 * sm(LONG - 5, LONG, l) : 1 + 0.5 * sm(LONG - 4, LONG, l));
      Q.push(a.x - O.x + (u[0] * cos(g) + w[0] * sin(g)) * r, a.y - O.y + (u[1] * cos(g)) * r, a.z - O.z + (u[2] * cos(g) + w[2] * sin(g)) * r);
      A.push(g, l);
    }
  }
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const k = i * (n + 1) + j; I.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(Q, 3));
  g.setAttribute('al', new T.Float32BufferAttribute(A, 2));
  g.setIndex(I);
  const o = new T.Mesh(g, ice);
  o.position.set(O.x, O.y, O.z);
  return o;
}
const disc = (x, y, z, r = PIPE * 1.25) => {
  const o = new T.Mesh(new T.CircleGeometry(r, 24).rotateX(PI / 2), plug);
  o.whole = true; // never left out for being far away: it has to be there the moment you are
  o.position.set(x, y, z);
  return o;
};
// ---- putting it up -----------------------------------------------------------------------------------------------------------------------
const PARTS = [], // { o, s0, s1 }: drawn only when you are near
  town = { top: null, foot: null },
  group = new T.Group();
let fishM, boxM, rollM, fallM, markM, ballM, rockM, flameM, lid;
const M = new T.Matrix4(),
  Q = new T.Quaternion(),
  E3 = new T.Euler(),
  A = V(0, 0, 0),
  B = V(0, 0, 0),
  ONE = V(1, 1, 1),
  o1 = {},
  o2 = {};
const hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
function put(g, s, x, { up = 0, turn = 0, k = 1, lean = 0 } = {}) {
  spot(s, x, up, o1);
  return g.applyMatrix4(M.compose(A.set(o1.x, o1.y, o1.z), Q.setFromEuler(E3.set(lean, o1.h + turn, 0, 'YXZ')), B.set(k, k, k)));
}
// a strip that lies on the snow
function strip(s0, s1, x0, x1, c, up, rows, cols, h = () => 0, where = (u, v) => [s0 + (s1 - s0) * u, x0 + (x1 - x0) * v]) {
  const g = new T.PlaneGeometry(1, 1, cols, rows),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getY(i) + 0.5,
      v = p.getX(i) + 0.5;
    spot(...where(u, v), up + h(u), o1);
    p.setXYZ(i, o1.x, o1.y, o1.z);
  }
  g.computeVertexNormals();
  if (g.attributes.normal.getY(0) < 0) {
    const I = g.index.array;
    for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
    g.computeVertexNormals();
  }
  return paint(g, c);
}
const CH = 48, // metres in one piece
  COL = [0, 1.5, 3, 4.5, 5.8, 7, 8, 8.9, 9.6, 10.4, 11.4, 12.6, 14, 16, 19, 24, 32],
  COLS = [...COL.slice(1).map(x => -x).reverse(), ...COL];
function land(s0, s1) {
  const n = COLS.length,
    m = round((s1 - s0) / 2),
    Qs = [],
    H = [],
    I = [],
    O = spot((s0 + s1) / 2, 0),
    at = { x: O.x, y: O.y, z: O.z };
  for (let i = 0; i <= m; i++) {
    const s = s0 + ((s1 - s0) * i) / m,
      w = K.wide(C, s),
      k = walls(s);
    for (let j = 0; j < n; j++) {
      const a = max(0, abs(COLS[j]) - 8.9),
        x = COLS[j] * (abs(COLS[j]) <= 8.9 ? (w + 1.9) / 8.9 : 1) + (abs(COLS[j]) > 8.9 ? Math.sign(COLS[j]) * (w + 1.9 - 8.9) : 0),
        // crags: the same dice for the same place, so neighbouring pieces meet
        g = a > 0.5 && a < 12 ? k * (hash(round(s / 2), j) - 0.5) : 0;
      spot(s, x + g * 1.5, g * 1.3, o1);
      Qs.push(o1.x - at.x, o1.y - at.y, o1.z - at.z);
      // 1.4 is rock, -.2 bare ice, -9 snow (groundM in town.js)
      const t = hash(round(s / 14), j > n / 2 ? 1 : 0);
      H.push(a > 0.4 && a < 7.5 && k > 0.35 ? (t > 0.62 && s < 640 ? 0.85 : -0.3 + 0.35 * hash(round(s / 6), j)) : -9);
    }
  }
  for (let i = 0; i < m; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j; I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(Qs, 3));
  g.setAttribute('sh', new T.Float32BufferAttribute(H, 1));
  g.setIndex(I);
  g.computeVertexNormals();
  if (g.attributes.normal.getY(n >> 1) < 0) {
    for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
    g.setIndex(I);
    g.computeVertexNormals();
  }
  const o = new T.Mesh(g, groundM);
  o.position.set(at.x, at.y, at.z);
  o.receiveShadow = o.isLand = true;
  o.renderOrder = 1;
  return o;
}
const rib = (r, t) => new T.TorusGeometry(r, t, 7, 20, PI * 0.86).rotateZ(PI * 0.07);
const pine = (L, s, x, k, i) => {
  for (let j = 0; j < 4; j++) L.tree.push(put(P.cone(j % 2 ? '#2c6a4a' : '#235940', (1.25 - j * 0.25) * k, 1.25 * k, 9, 0, (0.95 + j * 0.72) * k, 0), s, x, { turn: i }));
  L.wood.push(put(P.cup('#4a3524', 0.17 * k, 0.13 * k, 0.9 * k, 0, 0.3 * k, 0), s, x));
};
const spire = (L, s, x, k, i) => {
  for (let j = 0; j < 3; j++) L.ice.push(put(P.cone(['#bfeaf7', '#8fd3ea', '#d9f4fb'][j], (0.5 - j * 0.11) * k, (2.5 - j * 0.6) * k, 5, (j ? 0.42 * (j > 1 ? -1 : 1) : 0) * k, (1.1 - j * 0.28) * k, j * 0.16 * k, 0.1 * (j - 1), i + j, j ? (j > 1 ? 0.28 : -0.28) : 0), s, x));
};
export function build() {
  if (!DEEP) return;
  // the holes on the island: a rim of pressed snow, ice standing round the back of it, and the shaft
  for (const k of ['top', 'foot']) {
    const h = HOLES[k],
      way = k === 'top' ? IN : OUT,
      mouth = k === 'top' ? MOUTHS.in : MOUTHS.out,
      y = hAt(h.x, h.z) + 0.12,
      by = (town[k] = { x: h.x - mouth.x, y: y - mouth.y, z: h.z - mouth.z, g: y }),
      tube = pipe(way, -0.25, FALL - 0.2, mouth),
      L = { pack: [], ice: [] };
    tube.position.add(A.set(by.x, by.y, by.z));
    scene.add(tube, disc(h.x, y - FALL + 0.3, h.z));
    {
      // one soft bank that lies on the snow as it is there, steep towards the hole and running out on the other side
      const g = new T.TorusGeometry(2.25, 0.85, 12, 48).rotateX(PI / 2),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const X = p.getX(i), Z = p.getZ(i), a = atan2(Z, X), r = hypot(X, Z), n = 1 + 0.16 * sin(a * 3 + 1) + 0.1 * sin(a * 7), q = r > 2.25 ? 2.25 + (r - 2.25) * 1.9 : r;
        p.setXYZ(i, h.x + cos(a) * q, hAt(h.x + cos(a) * max(1.6, q), h.z + sin(a) * max(1.6, q)) + p.getY(i) * 0.5 * n - (r > 2.9 ? 0.08 : 0), h.z + sin(a) * q);
      }
      g.computeVertexNormals();
      L.pack.push(paint(g, '#f4f9fd'));
    }
    for (let i = 0; i < 7; i++) {
      const a = (k === 'top' ? 0 : PI) + 0.35 + (i / 6) * (PI - 0.7), // behind the hole for whoever arrives
        x = h.x + cos(a) * 3.1,
        z = h.z + sin(a) * 3.1,
        t = 0.8 + 0.8 * hash(i, k.length);
      L.ice.push(P.cone(['#bfeaf7', '#8fd3ea', '#d9f4fb'][i % 3], 0.3, t * 1.5, 5, x, hAt(x, z) + t * 0.62, z, sin(a) * 0.24, i, -cos(a) * 0.24));
    }
    for (const m in L) {
      const o = new T.Mesh(all(L[m]), mats[m]);
      o.castShadow = o.receiveShadow = o.whole = true;
      scene.add(o);
    }
  }
  // the whole shafts, where the run is
  group.add(pipe(IN, 0, LONG, MOUTHS.in), pipe(OUT, 0, LONG, MOUTHS.out), disc(MOUTHS.in.x, MOUTHS.in.y, MOUTHS.in.z), disc(MOUTHS.out.x, MOUTHS.out.y, MOUTHS.out.z));
  // the light at the end: shuts the hole at the foot while you change over, and then lets the sky through
  lid = disc(HOLES.foot.x, town.foot.g - 0.1, HOLES.foot.z);
  lid.material = plug.clone();
  lid.visible = false;
  scene.add(lid);
  const Lof = {},
    piece = s => (Lof[floor((s + 48) / CH)] ||= { tree: [], wood: [], ice: [], rock: [], pack: [], plain: [], indoor: [] });
  for (const q of C.things) {
    const L = piece(q.s);
    if (q.t === K.TREE) walls(q.s) > 0.5 ? spire(L, q.s, q.x, 1, q.id) : pine(L, q.s, q.x, 0.8, q.id);
    if (q.t === K.ROCK) L.rock.push(put(P.egg(['#56636f', '#65727e', '#4b5762'][q.id % 3], 0.85, 1, 0.85, 1.05, 0, 0.3, 0), q.s, q.x, { turn: q.id }), put(P.egg('#f4f9fd', 0.62, 1, 0.35, 1, 0, 0.86, 0), q.s, q.x, { turn: q.id }));
    if (q.t === K.SNOWMAN) L.pack.push(put(P.ball('#f4f9fd', 0.55, 0, 0.45, 0), q.s, q.x), put(P.ball('#f4f9fd', 0.4, 0, 1.2, 0), q.s, q.x), put(P.ball('#f4f9fd', 0.28, 0, 1.78, 0), q.s, q.x)), L.indoor.push(put(P.cone('#f08a24', 0.07, 0.36, 7, 0, 1.78, -0.4, -PI / 2), q.s, q.x), put(P.cup('#23262e', 0.24, 0.21, 0.34, 0, 2.16, 0), q.s, q.x));
    if (q.t === K.ICE) L.ice.push(strip(q.s, q.s + 13, q.x - q.r, q.x + q.r, '#8fd3ea', 0.05, 8, 6));
    if (q.t === K.PAD)
      for (let i = 0; i < 3; i++) // three arrows that point the way
        for (const d of [-1, 1]) {
          const g = strip(0, 0, 0, 0, i === 2 ? '#ffd83d' : '#ff8a2b', 0.07, 1, 4, undefined, (u, v) => [q.s + i * 1.45 + 1.15 * (1 - v) + u * 0.62, q.x + d * v * q.r]);
          L.pad ||= [];
          L.pad.push(g);
        }
    if (q.t === K.RAMP) {
      const f = u => K.RAMPH * u ** 1.7;
      L.ice.push(strip(q.s, q.s + K.RAMPL, q.x - q.r, q.x + q.r, '#a9def0', 0.04, 12, 3, f));
      for (const d of [-1, 1]) {
        L.indoor.push(strip(q.s, q.s + K.RAMPL, q.x + d * q.r - 0.13, q.x + d * q.r + 0.13, '#ff7a1c', 0.08, 12, 1, f));
        const g = new T.PlaneGeometry(1, 1, 12, 1), // its sides
          p = g.attributes.position;
        for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5; spot(q.s + K.RAMPL * u, q.x + d * q.r, p.getY(i) > 0 ? f(u) + 0.03 : -0.4, o1); p.setXYZ(i, o1.x, o1.y, o1.z); }
        g.computeVertexNormals();
        L.side ||= [];
        L.side.push(paint(g, '#6fb9d6'));
      }
      const g = new T.PlaneGeometry(2 * q.r, K.RAMPH + 0.4);
      L.side.push(put(paint(g, '#4a93b3'), q.s + K.RAMPL, q.x, { up: K.RAMPH / 2 - 0.2 }));
      for (const d of [-1, 1]) L.indoor.push(put(P.rod('#ff7a1c', 0.06, 1.5, 0, RAMPTOP, 0), q.s + K.RAMPL, q.x + d * (q.r + 0.2)), put(P.box('#ffd83d', 0.08, 0.4, 0.62, 0, RAMPTOP + 0.5, -0.34), q.s + K.RAMPL, q.x + d * (q.r + 0.2)));
    }
  }
  for (let s = 0; s < C.L; s += 24) for (const d of [-1, 1]) {
    // poles with a lamp, so the bends can be read from far off
    const L = piece(s), x = d * (K.wide(C, s) + 1.2);
    L.indoor.push(put(P.rod(d > 0 ? '#e8413c' : '#2f7df0', 0.06, 1.9, 0, 0.7, 0), s, x));
    (L.glow ||= []).push(put(P.ball('#ffe2a0', 0.14, 0, 1.75, 0), s, x));
  }
  for (let s = 300; s < 690; s += 3.1) for (const d of [-1, 1]) {
    // woods out on the open slope
    const f = hash(s, d);
    if (walls(s) > 0.3 || f < 0.3) continue;
    const g = hash(s, d + 9);
    pine(piece(s), s, d * (K.wide(C, s) + 4.5 + g * g * 24), 0.9 + 0.9 * hash(s, d + 4), f * 6);
  }
  // somebody very large came to rest here. You go in at the head and out at the tail
  for (let i = 0; i < 13; i++) {
    const s = 424 + i * 6.2, r = (K.wide(C, s) + 1.6) * (1 - 0.018 * abs(i - 4)), L = piece(s);
    (L.bone ||= []).push(put(paint(rib(r, 0.34 - i * 0.012), i % 2 ? '#e9e1cd' : '#ded4bb'), s, 0, { lean: -0.16 }));
    (L.bone ||= []).push(put(P.egg('#e9e1cd', 0.7, 0.8, 0.7, 1.5, 0, r * 0.985, 0), s, 0), put(P.egg('#ded4bb', 0.5, 0.7, 0.7, 1.4, 0, r * 0.985, 3.1), s, 0));
  }
  {
    const s = 412, w = K.wide(C, s) + 1.3, L = piece(s);
    for (const d of [-1, 1]) (L.bone ||= []).push(put(P.egg('#e9e1cd', 3, 0.55, 0.9, 2.1, 0, 2, 0), s, d * w), put(P.egg('#1c2530', 0.8, 0.5, 1, 1, -d * 1.35, 3.2, 1.2), s, d * w));
    // its upper jaw, with teeth that hang down all along it
    for (const [d, r, t] of [[0, w, 1], [2.6, w * 0.97, 1.15], [5, w * 0.9, 0.95]]) (L.bone ||= []).push(put(paint(rib(r, t), '#e9e1cd'), s + d, 0, { lean: -0.12 }));
    for (let i = 0; i < 11; i++) { const a = PI * (0.14 + 0.072 * i); (L.bone ||= []).push(put(P.cone('#fffaf0', 0.26, 1.5, 6, cos(a) * (w - 1.5), sin(a) * (w - 1.5), 0, 0, 0, a + PI / 2), s, 0)); }
  }
  // the hall: arches of ice, and lamps on them
  for (let s = 715; s < END - 18; s += 17) {
    const r = K.wide(C, s) + 3.3 + 1.2 * hash(s), L = piece(s);
    L.ice.push(put(paint(new T.TorusGeometry(r, 0.85, 5, 16, PI), '#9fdcf0'), s, 0, { up: 1.5 }));
    for (let i = 1; i < 8; i++) { const a = (i / 8) * PI, l = 0.7 + 1.7 * hash(s, i); L.ice.push(put(P.cone('#c9eef9', 0.24, l, 5, cos(a) * (r - 0.6), 1.3 + sin(a) * (r - 0.6) - l / 2, 0, PI), s, 0)); }
    for (const i of [-1, 1]) (L.glow ||= []).push(put(P.ball(round(s / 17) % 2 ? '#ff9fd0' : '#9ff0ff', 0.28, i * (r - 1.1) * 0.9, 4, 0), s, 0));
  }
  // what falls hangs from a bridge of ice
  const over = [];
  for (const q of C.things) if (q.t === K.FALL && !over.some(s => abs(s - q.s) < 9)) {
    over.push(q.s);
    if (q.s < 700) piece(q.s).ice.push(put(paint(new T.TorusGeometry(K.wide(C, q.s) + 3.4, 1, 5, 14, PI), '#9fdcf0'), q.s, 0, { up: 3.5 }));
  }
  // start and finish
  for (const s of [C.L]) {
    const w = K.wide(C, s), L = piece(s);
    for (let i = 0; i < 14; i++) for (const j of [0, 1]) L.indoor.push(strip(s - 1 + j, s + j, -w + (i * w) / 7, -w + ((i + 1) * w) / 7, (i + j) % 2 ? '#ffffff' : '#23262e', 0.06, 1, 1));
    for (const d of [-1, 1]) L.indoor.push(put(P.rod('#e8413c', 0.18, 6.6, 0, 3, 0), s, d * (w + 0.9)));
    for (let i = 0; i < 16; i++) for (const j of [0, 1]) L.indoor.push(put(P.box((i + j) % 2 ? '#ffffff' : '#23262e', (2 * w + 1.8) / 16, 0.55, 0.14, ((i - 7.5) * (2 * w + 1.8)) / 16, 5.3 + j * 0.55, 0), s, 0));
  }
  // the wall at the end, with the way out in it
  {
    const f = new T.Shape().moveTo(-34, -3).lineTo(34, -3).lineTo(34, 30).lineTo(-34, 30).lineTo(-34, -3),
      h = new T.Path().absellipse(0, PIPE - 0.35, PIPE * 1.4, PIPE * 1.4, 0, 2 * PI);
    f.holes.push(h);
    const L = piece(END - 1);
    L.ice.push(put(paint(new T.ExtrudeGeometry(f, { depth: 1, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -0.5), '#8fd3ea'), END - 0.4, 0));
    for (let i = 0; i < 17; i++) { const a = (i / 16) * PI, t = 1.2 + 1.3 * hash(i, 8); L.ice.push(put(P.cone(i % 2 ? '#d9f4fb' : '#bfeaf7', 0.34, t * 2, 5, cos(a) * (PIPE * 1.4 + t * 0.8), PIPE - 0.35 + sin(a) * (PIPE * 1.4 + t * 0.8), -1, 0, 0, a - PI / 2), END - 0.6, 0)); }
  }
  const side = mats.ice.clone();
  side.side = T.DoubleSide;
  const glow = new T.MeshBasicMaterial({ vertexColors: true }),
    how = { ...mats, side, glow, pad: glow, tree: mats.plain, bone: mats.pack }; // the town's trees sway by how high they stand, and here that is 300 m
  for (let i = 0; i * CH - 48 < END; i++) {
    const s0 = max(START - 2, i * CH - 48),
      s1 = min(round(END) - 2, (i + 1) * CH - 48),
      add = o => (group.add(o), PARTS.push({ o, s0, s1 }));
    if (s1 > s0) add(land(s0, s1));
    for (const m in Lof[i] || {}) {
      if (!Lof[i][m].length) continue;
      const o = new T.Mesh(all(Lof[i][m]), how[m]);
      o.castShadow = !['glow', 'pad'].includes(m);
      o.receiveShadow = true;
      o.whole = true;
      add(o);
    }
  }
  // what moves or is picked up: many at a time
  const many = (g, m, n, cast = true) => {
    const o = new T.InstancedMesh(g, m, n);
    o.frustumCulled = false;
    o.castShadow = cast;
    o.count = 0;
    group.add(o);
    return o;
  };
  const gold = mats.indoor.clone();
  gold.emissive.set('#a86a08');
  gold.roughness = 0.35;
  fishM = many(all(P.fish('#ffc53a', 0.95, 0, 0, 0)), gold, 40);
  boxM = many(all([P.soft('#e8413c', 1.05, 1.05, 1.05), P.box('#ffe08a', 1.09, 1.09, 0.22), P.box('#ffe08a', 0.22, 1.09, 1.09), P.egg('#ffe08a', 0.24, 1, 0.7, 0.6, 0.2, 0.62, 0, 0, 0, 0.5), P.egg('#ffe08a', 0.24, 1, 0.7, 0.6, -0.2, 0.62, 0, 0, 0, -0.5)]), mats.indoor, 24);
  rollM = many(all([P.ball('#f4f9fd', 1), P.ball('#dbe7f1', 0.3, 0.75, 0.2, 0.3), P.ball('#dbe7f1', 0.34, -0.5, 0.6, -0.3), P.ball('#dbe7f1', 0.3, 0.1, -0.5, 0.76)]), mats.pack, 12);
  fallM = many(all([P.cone('#c9eef9', 0.55, 3, 6, 0, 1.5, 0, PI), P.cone('#8fd3ea', 0.3, 1.9, 5, 0.42, 2, 0.1, PI)]), mats.ice, 16);
  markM = many(new T.RingGeometry(0.72, 1, 24).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#d0392e', transparent: true, opacity: 0.8, depthWrite: false }), 16, false);
  ballM = many(all([P.ball('#ffffff', 0.24), ...[0, 1, 2, 3, 4, 5].map(i => P.ball(i % 2 ? '#e4eef7' : '#f4f9fd', 0.1, sin(i * 2.4) * 0.17, cos(i * 1.9) * 0.15, cos(i * 2.4) * 0.17))]), mats.pack, 12);
  // the rocket fish, strapped to a back: nose along z
  rockM = many(all([P.egg('#e8413c', 0.2, 0.8, 0.8, 2.5, 0, 0, 0), P.cone('#f4f2ec', 0.13, 0.3, 10, 0, 0, 0.5, PI / 2), ...[0, 1, 2].map(i => P.soft('#2f7df0', 0.03, 0.34, 0.26, sin(i * 2.09) * 0.17, cos(i * 2.09) * 0.17, -0.38, 0, 0, -i * 2.09)), P.cup('#30373d', 0.15, 0.1, 0.12, 0, 0, -0.52, PI / 2), P.ball('#ffffff', 0.06, 0.13, 0.08, 0.3), P.ball('#ffffff', 0.06, -0.13, 0.08, 0.3), P.ball('#1c2530', 0.032, 0.17, 0.09, 0.33), P.ball('#1c2530', 0.032, -0.17, 0.09, 0.33), P.ring('#8a5a33', 0.2, 0.035, 0, 0, 0.12), P.ring('#8a5a33', 0.19, 0.035, 0, 0, -0.16)]), mats.indoor, 4);
  flameM = many(all([P.cone('#ff7a1c', 0.17, 0.9, 9, 0, 0, -0.45, -PI / 2), P.cone('#ffe08a', 0.1, 0.55, 8, 0, 0, -0.28, -PI / 2)]), glow, 4, false);
  group.visible = false;
  scene.add(group);
  // the three you chase
  for (const [ci, look, name, line] of [[4, { h: 'chef', p: 'solid' }, 'Chef', 2], [2, { h: 'party', p: 'dots', f: 0 }, 'Sunny', 5], [6, { h: 'frog', p: 'solid', f: 0 }, 'Scarlet', 9]]) {
    const k = new Penguin(ci, look);
    k.show(false);
    S.bots.push({ k, name, line, r: null, out: true, thr: null, rock: 0, snow: 0 });
  }
}
const RAMPTOP = K.RAMPH + 0.5;
const mine = { me: 1, name: 'You', r: null, k: null, thr: null, rock: 0, snow: 0 }; // you, as one of the four
const folk = () => ((mine.r = S.r), (mine.k = W.me.k), mine.r ? [mine, ...S.bots] : S.bots.filter(b => b.r));
// ---- in you go --------------------------------------------------------------------------------------------------------------------------
const cam = { o: V(0, 0, 0), yaw: 0, pitch: 0, roll: 0, fov: 62, from: null, k: 1, x: 0, up: 1 };
const sees = { o: V(0, 0, 0), yaw: 0, pitch: 0, roll: 0, fov: 62 };
// the picture glides from how it is now to how it should be, while both of them go on moving
const blend = (secs, c) => {
  if (c) {
    E3.setFromQuaternion(c.quaternion, 'YXZ');
    Object.assign(cam, { yaw: E3.y, pitch: E3.x, roll: E3.z, fov: c.fov });
    cam.o.copy(c.position).sub(A.set(W.me.x, W.me.y, W.me.z));
  }
  cam.from = { o: cam.o.clone(), yaw: cam.yaw, pitch: cam.pitch, roll: cam.roll, fov: cam.fov };
  cam.k = 0;
  cam.secs = secs;
};
export const close = (me, r) => (DEEP ? Object.entries(HOLES).find(([, h]) => hypot(me.x - h.x, me.z - h.z) < r)?.[0] : null);
export function dive(which, c) {
  const me = W.me,
    h = HOLES[which];
  Object.assign(S, { on: true, ph: 'leap', l: 0, t: 0, T: 0, which, r: null, got: 0, close: 0, late: [], told: '', balls: [], felt: 0, blink: false, drag: 0, place: 4, from: [me.x, me.y ?? hAt(me.x, me.z), me.z], over: null });
  S.town = town[which];
  me.y = S.from[1];
  S.was = null;
  cam.yaw1 = atan2(h.x - me.x, h.z - me.z); // the way you are facing when you jump
  if (hypot(h.x - me.x, h.z - me.z) < 0.4) cam.yaw1 = me.yaw;
  blend(0.55, c);
  cam.x = 0;
  document.body.classList.add('deep');
  hud(true);
  W.snd.lob();
}
// Whoever takes you somewhere else (the map, Reset, a fight) ends the run: it shows in where you are
const moved = me => S.was && hypot(me.x - S.was[0], me.z - S.was[1]) > 0.01;
export function stop() {
  if (!S.on) return;
  S.on = false;
  S.ph = '';
  group.visible = lid.visible = false;
  uF.value = 15;
  for (const b of S.bots) b.k.show(false);
  const k = W.me.k,
    g = k.p.g;
  g.rotation.set(0, W.me.yaw, 0);
  Object.assign(k, { roll: 0, ringOn: false, bigTo: 1, big: 1, turned: 0, twirl: 0 });
  k.effect('');
  g.visible = true;
  S.blink = false;
  document.body.classList.remove('deep');
  hud(false);
}
// where you are in the shaft, in whichever of the two places it is
function inside(way, l, side) {
  along(way, l, side, o2);
  const d = S.town;
  if (d) (o2.x += d.x), (o2.y += d.y), (o2.z += d.z);
  return o2;
}
const turn = (a, b) => { const d = (b - a) % (2 * PI); return d > PI ? d - 2 * PI : d < -PI ? d + 2 * PI : d; };
const set = (x, y, z) => Object.assign(W.me, { x, y, z, x0: x, z0: z });
const pos = { pitch: 0, yaw: 0, roll: 0 };
const KEEP = [K.ROCKET, K.SHIELD, K.BIG, K.GHOST, K.SNOW], // the gifts that work here
  NAME = { [K.ROCKET]: 'Rocket', [K.SHIELD]: 'Life ring', [K.BIG]: 'Giant', [K.GHOST]: 'Ghost', [K.SNOW]: 'Snowball' };
function go() {
  // out of the shaft with all the speed it gave you, and the others already on their way
  S.ph = 'ride';
  S.T = 0;
  const r = (S.r = K.racer(1, 2));
  Object.assign(r, { s: START + 0.5, x: 0, v: max(20, S.v), skill: 1 });
  S.bots.forEach((b, i) => {
    b.r = K.racer(i + 2, 2);
    Object.assign(b.r, { s: 10 + i * 9, x: (i - 1) * 3, v: 19, off: b.line });
    Object.assign(b, { out: false, thr: null, rock: 0, snow: 0 });
    b.k.show(true);
  });
  Object.assign(mine, { thr: null, rock: 0, snow: 0 });
  blend(0.5);
  flash('Catch them!');
}
const rank = () => 1 + S.bots.filter(b => (b.r.fin || 1e9) < (S.r.fin || 1e9) || (!S.r.fin && !b.r.fin && b.r.s > S.r.s)).length;
function steer(r, u, h) {
  const k = u * r.u < r.u * r.u ? 11 : 7; // eases in, so a tap is not a swerve (slope.js)
  r.u += clamp(u - r.u, -h * k, h * k);
}
export function jump() {
  if (S.ph !== 'ride') return;
  const r = S.r;
  if (K.trick(r)) return W.snd.lob();
  if (K.hop(r)) W.snd.pop(0.3);
}
// Who a snowball goes for: the nearest ahead, or else whoever is close behind
const mark = r => {
  const L = folk().filter(b => b.r !== r && !b.out && !b.r.fin && !K.safe(b.r)),
    d = b => b.r.s - r.s;
  return L.filter(b => d(b) > 0 && d(b) < 75).sort((a, b) => d(a) - d(b))[0] || L.filter(b => d(b) <= 0 && d(b) > -30).sort((a, b) => d(b) - d(a))[0];
};
export function use(r = S.r, who = null) {
  if (S.ph !== 'ride' || r.item < 0 || r.fin) return;
  const b = folk().find(q => q.r === r),
    to = r.item === K.SNOW ? mark(r) : null;
  if (r.item === K.SNOW && (!to || b.thr)) return void (!who && !b.thr && flash('Nobody to hit')); // it stays in your flipper
  const i = K.useItem(r);
  if (i < 0) return;
  S.felt++;
  if (i === K.SNOW) (b.thr = { t: 0, to }), !who && W.snd.snow();
  if (i === K.ROCKET) (b.rock = 0.001), !who && (W.snd.bazooka(), W.jolt(0.25));
  if (i === K.BIG) b.k.bonk(5, 0, 1), (b.step = 0), !who && (W.snd.boom(), W.jolt(0.3));
  if (i === K.GHOST) wisps(r, 16), !who && W.snd.chirp(0.7);
  if (!who) flash(NAME[i] + '!');
}
const wisps = (r, n) => {
  spot(r.s, r.x, r.a + 0.5, o1);
  for (let i = 0; i < n; i++) puff(o1.x + r2() * 0.6, o1.y + r2() * 0.4, o1.z + r2() * 0.6, r2() * 0.8, 0.6 + random(), r2() * 0.8 + r.v * 0.8, 0.12 + random() * 0.14, 0.9, ICY[1], -0.4, 0.5);
};
const WIND = 0.2, // up and back
  LET = 0.3; // let go
function throws(dt) {
  for (const b of folk()) {
    const q = b.thr;
    if (q && (q.t += dt) >= LET && !q.gone) {
      q.gone = true;
      // it leaves from where the flipper is, with the speed the thrower has
      const g = Math.abs(q.to.r.s - b.r.s);
      S.balls.push({ s: b.r.s + 0.9, x: b.r.x - 0.3, v: b.r.v, y: b.r.a + 1.15, to: q.to, by: b, t: 0, long: 0.34 + min(0.5, g / 110) });
      if (b.me) W.snd.lob();
    }
    if (q && q.t > 0.62) b.thr = null;
    if (b.snow > 0 && (b.snow -= dt) <= 0) {
      spot(b.r.s, b.r.x, 0.7, o1);
      for (let i = 0; i < 34; i++) puff(o1.x + r2() * 0.5, o1.y + r2() * 0.5, o1.z + r2() * 0.5, r2() * 5, 1 + random() * 4, r2() * 5 + b.r.v * 0.6, 0.14 + random() * 0.24, 0.8, ICY[i % 3]);
      if (b.me) W.snd.poof(0.8);
    }
  }
  S.balls = S.balls.filter(b => {
    b.t += dt;
    b.s += b.v * dt;
    const u = b.t / b.long, q = b.to.r;
    b.S = b.s + (q.s - b.s) * u * u;
    b.X = b.x + (q.x - b.x) * u;
    b.Y = b.y + (q.a + 0.6 - b.y) * u + 1.5 * sin(min(1, u) * PI);
    spot(b.S, b.X, b.Y, o1);
    puff(o1.x + r2() * 0.1, o1.y + r2() * 0.1, o1.z + r2() * 0.1, r2() * 0.5, 0, r2() * 0.5 + b.v * 0.4, 0.07 + random() * 0.08, 0.4, ICY[0], 2);
    if (u < 1) return true;
    // what became of it is always told, hit or not
    const me = b.to.me, mine = b.by.me;
    S.felt++;
    if (q.a > 0.6 && !q.jmp) me ? flash('You hopped over it!') : mine && flash('Missed!');
    else {
      const ring = q.ring,
        hit = K.hurt(q, 'ball');
      for (let i = 0; i < 26; i++) puff(o1.x + r2() * 0.3, o1.y, o1.z + r2() * 0.3, r2() * 5, random() * 4, r2() * 5 + q.v * 0.5, 0.12 + random() * 0.2, 0.7, ICY[0]);
      if (hit) (b.to.snow = 1.05), b.to.k.bonk(6);
      if (me || mine) W.snd.splat();
      if (me) W.jolt(hit ? 0.6 : 0.2);
      if (mine) flash(hit ? `You got ${b.to.name}!` : ring ? 'Their ring took it' : 'It bounced off');
      else if (me && !ring) flash(hit ? `${b.by.name} got you!` : 'It bounced off');
    }
    return false;
  });
}
// ---- touching: rivals shove, and nobody goes through anything without a sign of it. The shoving is Dash's own (mates in slope.js) --------
function shove(dt) {
  const L = folk().filter(b => !b.out);
  for (const b of L) {
    const r = b.r;
    r.bump = max(0, (r.bump || 0) - dt);
    if (r.fin) continue;
    let draft = false;
    for (const c of L) {
      const q = c.r;
      if (q === r || q.fin) continue;
      const ds = q.s - r.s,
        dx = q.x - r.x,
        big = q.big > 0,
        w = 1.1 + (big ? 0.7 : 0) + (r.big > 0 ? 0.5 : 0);
      if (ds > 2 && ds < 15 && abs(dx) < 1.5 && r.a <= 0 && r.v > 15) draft = true;
      if (hypot(ds, dx) >= w || abs(q.a - r.a) >= 1.2 || r.tum > 0 || r.ghost > 0 || q.ghost > 0 || r.bump > 0) continue;
      const side = Math.sign(dx) || (b.me ? 1 : -1);
      r.vx -= side * (big ? 15 : r.big > 0 ? 1 : 6 + (q.boost > 0 || q.dr ? 5 : 0) - (r.boost > 0 || r.dr ? 2.5 : 0));
      r.bump = 0.4;
      if (big && !(r.big > 0)) K.hurt(r, 'slip');
      b.k.bonk(5, -side, 0);
      c.k.bonk(5, side, 0);
      b.k.feel('angry', 0.9);
      spot((r.s + q.s) / 2, (r.x + q.x) / 2, 0.5 + r.a, o1);
      for (let i = 0; i < 12; i++) puff(o1.x, o1.y, o1.z, r2() * 3.5, 1 + random() * 3, r2() * 3.5 + r.v * 0.5, 0.12 + random() * 0.1, 0.5, ICY[0]);
      if (b.me || c.me) W.snd.thud(0.7), W.jolt(0.22), S.felt++, b.me && flash('Bump!');
    }
    const was = r.line || 0;
    r.line = draft ? was + dt : max(0, was - dt * 2);
    if (r.line > 1) (r.line = -1.2), K.boost(r, 1.1), b.me && (flash('Slipstream!'), W.snd.chirp(1.6));
  }
}
// the lamp poles and the ribs of the whale stand where you can still get to
const POSTS = [];
for (let s = 0; s < C.L; s += 24) POSTS.push([s, 1.2]);
for (let i = 0; i < 13; i++) POSTS.push([424 + i * 6.2, 1.5]);
function knock(r, s0) {
  if (r.a > 1.5 || r.tum > 0 || r.ghost > 0 || r.fin) return;
  for (const [s, out] of POSTS) {
    if (s <= s0 || s > r.s) continue;
    const d = abs(abs(r.x) - K.wide(C, s) - out);
    if (d > 0.42) continue;
    r.vx = -Math.sign(r.x) * 8;
    r.v *= 0.8;
    W.me.k.bonk(5, -Math.sign(r.x), 0);
    W.snd.wood();
    W.jolt(0.35);
    S.felt++;
    flash('Clonk!');
  }
}
// what happened on the last little step
const TRICK = ['Backflip!', 'Barrel roll!', 'Helicopter!'],
  OUCH = { tree: 'Ouch!', rock: 'Ouch!', roll: 'Flattened!', fall: 'Iced!' };
function happened(r, e, b) {
  const near = b ? abs(r.s - S.r.s) < 40 : true;
  if (!near) return;
  spot(r.s, r.x, r.a + 0.4, o1);
  const burst = (n, v, c = ICY[0]) => { for (let i = 0; i < n; i++) puff(o1.x + r2() * 0.3, o1.y, o1.z + r2() * 0.3, r2() * v, random() * v, r2() * v + r.v * 0.35, 0.1 + random() * 0.16, 0.7, c); };
  if (e.k === 'crash' || e.k === 'ball' || e.k === 'slip') burst(18, 4), !b && (W.snd.smash(), W.jolt(0.5), e.why && e.why !== e.k && flash(OUCH[e.why] || 'Ouch!'));
  if (e.k === 'snowman' || e.k === 'smash') burst(26, 4.5), !b && (W.snd.splat(), W.jolt(0.25));
  if (e.k === 'crate') burst(12, 3, HOT[0]);
  if (e.k === 'land') burst(e.big ? 16 : 6, 2.4);
  if (e.k === 'pad' || e.k === 'carved') burst(8, 2, HOT[1]);
  if (b) return;
  if (e.k === 'fish') S.got++, W.snd.pop(0.35 + 0.05 * (S.got % 6));
  if (e.k === 'crate') W.snd.glass(), e.i >= 0 && flash(NAME[e.i] + (e.i === K.SHIELD ? ' is on' : ''));
  if (e.k === 'pad') W.snd.chirp(2), flash('Boost!');
  if (e.k === 'carved') W.snd.chirp(1.4), flash(['', 'Nice carve', 'Great carve!', 'Perfect carve!'][e.i]);
  if (e.k === 'jump') W.snd.lob(), flash('Tap Jump for a trick');
  if (e.k === 'trick') flash(TRICK[e.i]);
  if (e.k === 'land') W.snd.thud(e.big ? 0.6 : 0.3), e.big && W.jolt(0.16), e.n > 0 ? flash(e.n > 1 ? `${e.n} tricks landed!` : 'Landed it!') : e.n < 0 && flash('Not quite round');
  if (e.k === 'saved') {
    // it bursts, all the way round
    spot(r.s, r.x, 0.6, o1);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * PI; puff(o1.x + cos(a) * 0.5, o1.y, o1.z + sin(a) * 0.5, cos(a) * 5, 1.5, sin(a) * 5 + r.v * 0.6, 0.14, 0.7, i % 2 ? PARTY[0] : ICY[2]); }
    W.snd.pop(1), W.jolt(0.25), flash('The ring took it');
  }
  if (e.k === 'bank') W.snd.snow(), W.me.k.bonk(2.5, -Math.sign(r.x), 0), burst(8, 2.5);
  if (['crash', 'ball', 'slip', 'saved', 'smash', 'snowman', 'bank'].includes(e.k)) S.felt++;
}
// So close you feel it: Dash has nothing for that, here it pays a little push. And for a moment after a fall things cannot hurt you (you
// blink as long as that lasts), but you still feel them
function brush(r, s0) {
  if (r.a > 1 || r.tum > 0) return;
  for (const q of C.order) {
    if (q.s > r.s) break;
    if (q.s <= s0 || ![K.TREE, K.ROCK, K.ROLL].includes(q.t) || r.got[q.id] !== undefined) continue;
    const dx = r.x - (q.t === K.ROLL ? K.rollX(q, S.T) : q.x),
      d = abs(dx) - q.r - 0.48;
    if (d > 0 && d < 0.6 && r.v >= 17 && !(r.inv > 0)) (S.close++, K.boost(r, 0.4), flash('So close!'), W.snd.lob());
    else if (d <= 0 && r.inv > 0 && !(r.ghost > 0)) {
      r.vx += (Math.sign(dx) || 1) * 5;
      r.v *= 0.9;
      W.me.k.bonk(4, Math.sign(dx), 0);
      spot(q.s, r.x, 0.5, o1);
      for (let i = 0; i < 14; i++) puff(o1.x, o1.y, o1.z, r2() * 4, 1 + random() * 3, r2() * 4 + r.v * 0.4, 0.1 + random() * 0.14, 0.6, ICY[0]);
      W.snd.thud(0.6);
      W.jolt(0.25);
      S.felt++;
      flash('Lucky!');
    }
  }
}
function ride(dt, t) {
  const r = S.r,
    w = W.walk,
    K1 = w.keys;
  S.drag *= exp(-5 * dt);
  const u = clamp((w.x || (K1.d ? 1 : 0) - (K1.a ? 1 : 0) || keys.r - keys.l || lean.now()) + S.drag, -1, 1);
  for (let left = dt; left > 1e-5; ) {
    const h = min(left, 1 / 90);
    left -= h;
    S.T += h;
    const s0 = r.s;
    steer(r, u, h);
    if (r.fin) (r.v = max(r.v, 21)), (r.x *= exp(-3.2 * h)), (r.vx = 0), r.a <= 0 && (r.tum = 0);
    K.ride(C, r, h, S.T, () => KEEP[(random() * KEEP.length) | 0]);
    if (!r.fin) brush(r, s0), knock(r, s0);
    SPLIT.forEach((q, i) => {
      if (s0 < q && r.s >= q) {
        S.late[i] = +S.T.toFixed(2);
        const best = W.store.get('deep', {}).late?.[i];
        flash(best ? (S.T < best ? `${(best - S.T).toFixed(1)} s ahead of your best` : `${(S.T - best).toFixed(1)} s behind your best`) : `${q} m`);
      }
    });
    for (const b of S.bots) {
      if (b.out) continue;
      K.steer(C, b.r, S.T);
      // they wait a little for whoever falls behind, and give it all when they are behind
      b.r.skill = 0.87 + b.line * 0.004 + clamp((r.s - b.r.s) / 420, -0.1, 0.09);
      if (b.r.item >= 0 && (b.hold = (b.hold ?? 1 + random() * 4) - h) < 0) (b.hold = undefined), use(b.r, b.name);
      if (b.r.jmp && b.r.a > 1.5 && b.r.tr <= 0 && random() < h * 2) K.trick(b.r);
      if (b.r.fin) (b.r.v = max(b.r.v, 21)), (b.r.x *= exp(-3.2 * h));
      K.ride(C, b.r, h, S.T, () => KEEP[(random() * KEEP.length) | 0]);
      if (b.r.s > END - 0.5) (b.out = true), b.k.show(false);
    }
  }
  for (const e of r.ev.splice(0)) happened(r, e);
  for (const b of S.bots) for (const e of b.r.ev.splice(0)) b.out || happened(b.r, e, b);
  shove(dt);
  throws(dt);
  if (r.fin && !S.over) {
    const best = W.store.get('deep', {}),
      T1 = +r.fin.toFixed(2);
    S.over = { t: T1, place: rank(), best: best.t, fish: S.got, close: S.close };
    if (!best.t || T1 < best.t) W.store.set('deep', { t: T1, late: S.late });
    flash(['', 'First!', 'Second!', 'Third!', 'Fourth!'][S.over.place]);
    W.snd.chirp(3);
  }
  S.place = S.over?.place || rank();
  const up = K.lift(C, r);
  spot(r.s, r.x, up, o1);
  spot(r.s + 0.9, r.x + (r.vx / max(8, r.v)) * 0.9, r.a > 0 ? up : 0, o2);
  const y1 = r.a > 0 ? 0 : o2.y - (o1.y - up) + (up > 0 && r.a <= 0 ? 0.5 : 0);
  set(o1.x, o1.y, o1.z);
  pos.yaw = o1.h - (r.vx / max(8, r.v)) * 0.75 - r.dr * 0.3;
  const to = r.a > 0 ? clamp(-r.va * 0.06, -0.5, 0.5) : -atan2(y1, 0.9);
  pos.pitch += (to - pos.pitch) * min(1, dt * 12);
  pos.roll += (clamp(-r.vx * 0.045 - r.dr * 0.22, -0.6, 0.6) - pos.roll) * min(1, dt * 10);
  // snow off the belly, and specks that fly at you
  if (r.a <= 0) {
    // as many prints as it takes to close the gaps at this speed, or the track gets teeth
    const [x0, z0] = S.was || [W.me.x, W.me.z], far = hypot(W.me.x - x0, W.me.z - z0), n1 = far > 3 ? 1 : Math.ceil(far / 0.13) || 1;
    for (let i = 1; i <= n1; i++) trails.add(x0 + ((W.me.x - x0) * i) / n1, z0 + ((W.me.z - z0) * i) / n1, 0.27, PI / 2 - pos.yaw, [1, 1, 1], 0.4 / n1);
    const n = (abs(r.vx) > 5 || r.dr ? 6 : 2) * (random() < dt * 60 ? 1 : 0);
    for (let i = 0; i < n; i++) puff(o1.x + r2() * 0.3, o1.y + 0.1, o1.z + r2() * 0.3, r2() + cos(o1.h) * r.vx * 0.35, 1 + random() * 2, r2() + r.v * 0.3, 0.05 + random() * 0.1, 0.5, r.boost > 0 ? HOT[1] : ICY[0]);
  }
  if (r.v > 20 && random() < dt * (r.v - 18) * 3.4) {
    spot(r.s + 16 + random() * 8, r.x + r2() * 7, 0.5 + random() * 4.5, o2);
    puff(o2.x, o2.y, o2.z, 0, 0, 0, 0.05, 1, ICY[2], 0, 0.8);
  }
  if (r.s >= END - 0.2) (S.ph = 'out'), (S.v = max(22, r.v)), (S.l = LONG - 0.2), (S.town = null), (uF.value = 30), blend(0.35);
}
export function tick(dt, t) {
  const me = W.me;
  if (moved(me)) return stop();
  S.t += dt;
  W.walk.vx = W.walk.vz = 0;
  if (S.ph === 'leap') {
    // up and over, and head first into the hole
    const u = min(1, S.t / 0.62),
      h = HOLES[S.which],
      y0 = S.from[1],
      y1 = S.town.g - 0.1;
    set(S.from[0] + (h.x - S.from[0]) * sm(0, 0.9, u), y0 + (y1 - y0) * u + 5.2 * u * (1 - u) , S.from[2] + (h.z - S.from[2]) * sm(0, 0.9, u));
    pos.yaw = cam.yaw1;
    pos.pitch = -0.5 + 2.07 * sm(0.15, 0.85, u);
    pos.roll = 0;
    if (u === 1) (S.ph = 'in'), (S.l = 0.1), (S.v = 8), W.snd.snow();
  } else if (S.ph === 'in') {
    const was = S.l;
    if (S.l < FALL) S.v = min(25, S.v + DROP * dt);
    S.l += S.v * dt;
    if (was < SEAM && S.l >= SEAM) cross(null);
    const side = (PIPE - 0.35) * sm(FALL - 5, FALL + 6, S.l),
      q = inside(IN, S.l, side);
    set(q.x, q.y, q.z);
    pos.pitch = -q.pitch;
    pos.yaw += turn(pos.yaw, IN.h) * min(1, dt * 7); // round its own length on the way down
    uF.value = S.town ? FOG : min(40, uF.value + dt * 34);
    if (S.l >= LONG) go();
  } else if (S.ph === 'ride') ride(dt, t);
  else if (S.ph === 'out') {
    const was = S.l;
    if (S.l < FALL + 6) S.v = max(11, S.v - DROP * 0.8 * dt);
    S.l -= S.v * dt;
    if (!S.town) uF.value = max(FOG, uF.value - dt * 50);
    if (was > SEAM && S.l <= SEAM) cross(town.foot), (lid.visible = true), (lid.material.opacity = 1);
    const q = inside(OUT, S.l, (PIPE - 0.35) * sm(FALL - 5, FALL + 6, S.l));
    set(q.x, q.y, q.z);
    pos.pitch = -q.pitch;
    pos.roll *= exp(-6 * dt);
    if (S.town) (uF.value = min(15, uF.value + dt * 30)), (lid.material.opacity = max(0, lid.material.opacity - dt * 5)), (pos.yaw += turn(pos.yaw, 0) * min(1, dt * 12));
    if (S.l <= 0) {
      S.ph = 'fly';
      S.t = 0;
      S.g = S.town.g;
      W.snd.boom();
      W.jolt(0.3);
      for (let i = 0; i < 46; i++) { const a = random() * 7, v = 1 + random() * 3; puff(me.x + cos(a), S.g + 0.2, me.z + sin(a), cos(a) * v, 3 + random() * 6, sin(a) * v, 0.16 + random() * 0.3, 1.1, ICY[i % 3]); }
    }
  } else if (S.ph === 'fly') {
    const w = S.t;
    pos.yaw += turn(pos.yaw, 0) * min(1, dt * 14);
    set(HOLES.foot.x, S.g + 10 * w - 9.5 * w * w, HOLES.foot.z + 6.5 * w);
    pos.pitch = -1.5 + 1.9 * sm(0, 0.75, w);
    lid.visible = false;
    if (w > 0.62) {
      const over = S.over;
      stop();
      Object.assign(me, { yaw: 0, sa: 0, sl: 0.01, sv: 6.5, slCool: 0, air: true, flown: w, vy: 10 - 19 * w, run: null, fast: false });
      return W.done(over);
    }
  }
  S.was = [me.x, me.z];
  me.yaw = pos.yaw;
  W.sound(S.ph === 'ride' ? S.r.v / 30 : 0.8, S.ph);
  show(t, dt);
}
function cross(to) {
  S.town = to;
  S.crossed++;
  group.visible = !to;
}
// ---- what it looks like --------------------------------------------------------------------------------------------------------------------
function one(k, x, y, z, yaw, pitch, roll, v, r, t, dt) {
  Object.assign(k, { x, y, z, yaw, face: yaw, look: null });
  const u = r && r.tr > 0 ? 1 - r.tr / 0.46 : 0,
    f = r && r.tum > 0 ? 1 - r.tum / (r.full || 1) : 0;
  k.bigTo = r && r.big > 0 ? 2 : 1;
  // what is in use shows on the body
  const b = r ? folk().find(q => q.k === k) : null;
  k.ringOn = !!r?.ring;
  k.effect(r?.ghost > 0 ? 'ghost' : '');
  if (r?.boost > 0.3 && !(f > 0) && !(k.mindT > 0)) k.feel('smug', 0.3);
  k.roll = u && r.tt === 0 ? -2 * PI * u : f ? 4 * PI * (1 - (1 - f) ** 2) : 0;
  k.pose(t, dt, sin(yaw) * v, cos(yaw) * v);
  if (f && f < 0.9) k.dizzy = max(k.dizzy, 0.5);
  const g = k.p.g;
  g.rotation.order = 'YXZ';
  const q = b?.thr,
    wind = q ? sm(0, WIND, q.t) * (1 - sm(WIND, LET + 0.03, q.t)) : 0, // up and back, and round
    over = q ? sm(WIND, LET, q.t) * (1 - sm(LET + 0.06, 0.62, q.t)) : 0, // over the top, and a slow way home
    fire = b?.rock > 0 ? min(1, b.rock / 0.15) * min(1, max(0, (2 - b.rock) / 0.3)) : 0;
  g.rotation.set((pitch - wind * 0.42 + over * 0.14 - fire * 0.13) * k.lie, yaw + (k.turned || 0) + wind * 0.42 - over * 0.34 + (u && r.tt === 2 ? 2 * PI * u : 0), 0);
  k.p.tilt.rotation.z += roll + (u && r.tt === 1 ? 2 * PI * u : 0);
  if (f) g.position.y += 0.9 * sin(min(1, f * 1.4) * PI);
  if (S.ph === 'leap' || S.ph === 'in') for (const s of [0, 1]) k.p.fl[s].rotation.set(0.2, 0, (s ? 1 : -1) * 0.35); // flippers back, like a swimmer
  if (q) {
    // the flipper that throws goes up behind and comes over past the head; the other one props him up
    const A1 = k.p.fl[0].rotation, B1 = k.p.fl[1].rotation, m = min(1, wind + over), w = wind / max(0.01, wind + over);
    A1.x += (1.85 * w + 3.3 * (1 - w) - A1.x) * m; // straight up is 1.6, past the head is 3.1
    A1.z += (-0.5 * w - 0.25 * (1 - w) - A1.z) * m;
    B1.x += (-0.55 - B1.x) * m * 0.8;
    k.p.tilt.rotation.z += wind * 0.34 - over * 0.3;
    k.p.head.rotation.x -= wind * 0.25;
  } else if (fire) {
    // arms in, chin down, and everything rattles
    for (const s of [0, 1]) k.p.fl[s].rotation.set(0.5, 0, (s ? 1 : -1) * (0.16 + 0.05 * sin(t * 61 + s)));
    k.p.tilt.rotation.z += 0.035 * sin(t * 73) * fire;
    g.position.y += 0.03 * sin(t * 57) * fire;
  } else if (r?.big > 0) for (const s of [0, 1]) k.p.fl[s].rotation.z = (s ? 1 : -1) * (1.15 + 0.3 * sin(t * 15)); // rowing along
  // nothing can hurt him for a moment: he blinks, so you know why
  const blink = !!r && r.inv > 0 && !(r.tum > 0) && !(r.ghost > 0) && !r.fin && sin(t * 30) < -0.25;
  if (b?.me) S.blink = blink;
  g.visible = !blink;
}
export function pose(dt, t) {
  const me = W.me,
    r = S.ph === 'ride' ? S.r : null;
  one(me.k, me.x, me.y, me.z, pos.yaw, pos.pitch, pos.roll, S.ph === 'leap' ? 9 : max(6, r ? r.v : 20), r, t, dt);
  me.gait.place(1, true, 0);
  if (group.visible) gifts(t, dt); // last: they hang on a body, so it has to be where it is going to be
}
function show(t, dt) {
  if (S.ph === 'ride') hudTick();
  if (!group.visible) return;
  const s = S.r ? (S.ph === 'in' ? 0 : S.r.s) : 0;
  for (const q of PARTS) q.o.visible = q.s1 > s - 26 && q.s0 < s + 215;
  for (const b of S.bots) {
    if (b.out || !b.r) continue;
    const r = b.r,
      up = K.lift(C, r),
      near = abs(r.s - s) < 170;
    // one you have just passed would fill the whole picture with its back
    if (b.k.hidden !== !near) b.k.show(near);
    const gap = S.r ? S.r.s - r.s : 0;
    if (!near) continue;
    spot(r.s, r.x, up, o1);
    spot(r.s + 0.9, r.x, r.a > 0 ? up : 0, o2);
    const p = r.a > 0 ? clamp(-r.va * 0.06, -0.5, 0.5) : -atan2(o2.y - o1.y + (up > 0 ? 0.4 : 0), 0.9);
    b.p = (b.p ?? p) + (p - (b.p ?? p)) * min(1, dt * 10);
    one(b.k, o1.x, o1.y, o1.z, o1.h - (r.vx / max(8, r.v)) * 0.75, b.p, -r.vx * 0.04, max(5, r.v), r, t, dt);
    b.k.p.g.visible = gap < 1.5 || gap > 9 || abs(r.x - cam.x) > 2.6;
    if (r.a <= 0 && random() < dt * 22) puff(o1.x + r2() * 0.3, o1.y + 0.1, o1.z, r2(), 1 + random() * 1.5, r2() + r.v * 0.3, 0.1 + random() * 0.12, 0.45, r.boost > 0 ? HOT[1] : ICY[0]);
  }
  let f = 0, b = 0, w = 0, i = 0;
  const r = S.r || { got: {} };
  const at = (m, n, s, x, up, ry, k = 1, rx = 0, rz = 0) => (spot(s, x, up, o1), m.setMatrixAt(n, M.compose(A.set(o1.x, o1.y, o1.z), Q.setFromEuler(E3.set(rx, o1.h + ry, rz, 'YXZ')), B.set(k, k, k))));
  for (const q of C.order) {
    if (q.s < s - 12) continue;
    if (q.s > s + 130) break;
    if (q.t === K.FISH && f < 40 && r.got[q.id] === undefined) at(fishM, f++, q.s, q.x, q.up, t * 2.6 + q.s);
    if (q.t === K.CRATE && b < 24 && !(S.T - (r.got[q.id] ?? -9) < 3)) at(boxM, b++, q.s, q.x, 0.8 + 0.12 * sin(t * 3 + q.id), t * 0.9 + q.id);
    if (q.t === K.ROLL && w < 12 && r.got[q.id] === undefined) at(rollM, w++, q.s, K.rollX(q, S.T), q.r * 0.9, 0, q.r, 0, -K.rollX(q, S.T) / q.r);
    if (q.t === K.FALL && i < 16) {
      const c = K.fallIn(q, S.T), y = c < 0.55 ? 11 * (c / 0.55) ** 0.6 : c > K.CYCLE - 0.5 ? 0 : 11;
      at(fallM, i, q.s, q.x, y, q.id, c > K.CYCLE - 0.5 ? max(0.05, (c - K.CYCLE + 0.5) * 2) : min(1, (K.CYCLE - 0.5 - c) * 1.5));
      at(markM, i++, q.s, q.x, 0.08, 0, q.r * (c < 1.3 ? 1 : 0.55));
    }
  }
  for (const [m, n] of [[fishM, f], [boxM, b], [rollM, w], [fallM, i], [markM, i]]) (m.count = n), (m.visible = n > 0), (m.instanceMatrix.needsUpdate = true);
}
// gifts in use: the snowball in a flipper and in the air, somebody rolled up in one, the rocket on a back, what a giant does to the ground
const G1 = new T.Matrix4(), TURN = new T.Euler();
export const giftMeshes = () => ({ ball: ballM, rock: rockM });
function gifts(t, dt) {
  let n = 0, m = 0;
  const ball = (x, y, z, k, a) => n < 12 && ballM.setMatrixAt(n++, M.compose(A.set(x, y, z), Q.setFromEuler(TURN.set(a, a * 0.3, 0)), B.set(k, k, k)));
  for (const b of S.balls || []) spot(b.S ?? b.s, b.X ?? b.x, b.Y ?? b.y, o1), ball(o1.x, o1.y, o1.z, 1, b.t * 16);
  for (const b of S.r ? folk() : []) {
    if (b.out || b.k.hidden) continue;
    const k = b.k, g = k.p.g, r = b.r;
    if (b.thr && !b.thr.gone) {
      // it is pressed together in the flipper, and goes wherever the flipper goes
      k.p.fl[0].updateWorldMatrix(true, false);
      A.set(0, -0.46, 0.04).applyMatrix4(k.p.fl[0].matrixWorld);
      ball(A.x, A.y, A.z, min(1, b.thr.t / 0.1) * 0.8, 0);
    }
    if (b.snow > 0) ball(g.position.x, g.position.y + 0.62, g.position.z, 4.1 * min(1, (1.05 - b.snow) / 0.1) * min(1, b.snow / 0.12 + 0.55), t * 13);
    if (b.rock > 0) {
      b.rock += dt;
      const on = b.rock, u = min(1, on / 0.22), back = 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2, // in with a snap, a little too far and back
        off = sm(2, 2.3, on);
      g.updateWorldMatrix(true, false);
      G1.compose(A.set(0.02 * sin(t * 70), 0.84 + off * 1.6, -0.02 - off * 1.4), Q.setFromEuler(TURN.set(-0.04 - off * 2.6, 0, 0)), B.setScalar(max(0.01, back * 1.1 * (1 - off * 0.6)))).premultiply(g.matrixWorld);
      rockM.setMatrixAt(m, G1);
      const f = on > 0.12 && on < 2 ? sm(0.12, 0.2, on) * (0.85 + 0.35 * sin(t * 83) + 0.2 * random()) : 0.001;
      flameM.setMatrixAt(m++, M.copy(G1).multiply(G1.compose(A.set(0, 0, -0.56), Q.identity(), B.set(0.9 + 0.3 * f, 0.9 + 0.3 * f, 1.5 * f))));
      if (f > 0.1) {
        A.set(0, 0, -1.3).applyMatrix4(rockM.instanceMatrix.array ? new T.Matrix4().fromArray(rockM.instanceMatrix.array, (m - 1) * 16) : g.matrixWorld);
        for (let i = 0; i < 2; i++) if (random() < dt * 70) puff(A.x + r2() * 0.1, A.y + r2() * 0.1, A.z + r2() * 0.1, r2(), r2() * 0.6 + 0.5, r2() + r.v * 0.25, 0.12 + random() * 0.16, 0.4, HOT[i + 1], -1);
      }
      if (on > 2.3) b.rock = 0;
    }
    if (r.big > 0 && r.a <= 0 && (b.step = (b.step || 0) + dt) > 0.3) {
      // the ground knows he is coming
      b.step = 0;
      spot(r.s, r.x, 0.1, o1);
      for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI; puff(o1.x + cos(a) * 0.9, o1.y, o1.z + sin(a) * 0.9, cos(a) * 4, 1 + random(), sin(a) * 4 + r.v * 0.7, 0.16 + random() * 0.14, 0.55, ICY[0]); }
      if (b.me) W.jolt(0.1), W.snd.thud(0.35);
    }
    if (r.ghost > 0 && random() < dt * 24) wisps(r, 1);
  }
  for (const [o, c] of [[ballM, n], [rockM, m], [flameM, m]]) (o.count = c), (o.visible = c > 0), (o.instanceMatrix.needsUpdate = true);
}
// ---- steering by leaning the phone ------------------------------------------------------------------------------------------------------------
// How far it leans to the side, worked out from gravity, so it does not matter how upright you hold it. The sum is the game's (v1/js/main.js)
export const lean = { on: false, u: 0, at: -9, state: '', now: () => (lean.on && performance.now() / 1000 - lean.at < 1.5 ? lean.u : 0) };
addEventListener('deviceorientation', e => {
  if (e.beta === null || e.gamma === null) return;
  const b = (e.beta * PI) / 180,
    c = (e.gamma * PI) / 180,
    a = ((screen.orientation?.angle ?? window.orientation ?? 0) * PI) / 180,
    to = (Math.asin(clamp(cos(b) * sin(c) * cos(a) + sin(b) * sin(a), -1, 1)) * 180) / PI;
  lean.u += (Math.sign(to) * min(1, (max(0, abs(to) - 2) / 20) ** 0.85) - lean.u) * 0.5;
  lean.at = performance.now() / 1000;
});
const tell = s => (S.on ? flash(s) : W.toast(s, 5)),
  drawLean = () => H.lean && (H.lean.setAttribute('aria-pressed', String(lean.on)), (H.lean.textContent = lean.on ? 'Tilt on' : 'Tilt'));
// Only ever from a tap: an iPhone asks then, and only then
export async function setLean(v) {
  lean.on = v;
  W.store.set('lean', v);
  drawLean();
  if (!v) return tell('Steer with the pad');
  const D = window.DeviceOrientationEvent;
  let ok = true;
  try {
    if (D?.requestPermission) ok = (await D.requestPermission()) === 'granted';
  } catch {
    ok = false;
  }
  if (!ok || !(await heard())) {
    // inside claude.ai the page has to be allowed first. Saying yes there loads it again
    try {
      const p = await Promise.race([window.claude?.use?.('permissions'), new Promise(f => setTimeout(f, 4000))]);
      if (p) await p.request(['motion']);
      if (D?.requestPermission) await D.requestPermission().catch(() => {});
    } catch {}
    ok = await heard();
  }
  if (!lean.on) return;
  if (ok) return tell('Lean your phone to steer');
  lean.on = false;
  W.store.set('lean', false);
  drawLean();
  tell('No tilt here. Open this page in your phone’s browser');
}
const heard = async () => {
  for (let i = 0; i < 12; i++) {
    if (performance.now() / 1000 - lean.at < 1) return true;
    await new Promise(f => setTimeout(f, 100));
  }
  return false;
};
// ---- the camera: so far from you, and which way it looks ------------------------------------------------------------------------------------
const look = (o, yaw, x, y, z) => {
  // from so far off to a point that far from you. Which way is on is given, so it can look straight down without spinning
  const dx = x - o.x, dy = y - o.y, dz = z - o.z;
  sees.yaw = yaw + PI;
  sees.pitch = atan2(dy, dx * sin(yaw) + dz * cos(yaw));
};
export function view(c, dt, tall, calm) {
  const me = W.me,
    o = sees.o,
    wide = tall ? 76 : 60;
  sees.roll = 0;
  sees.fov = wide + 8;
  if (S.ph === 'leap') {
    const u = min(1, S.t / 0.62), s = sin(cam.yaw1), k = cos(cam.yaw1), b = 3.4 - 1.9 * u;
    o.set(-s * b, 1.3 + 1.5 * u, -k * b);
    look(o, cam.yaw1, s * 1.2 * u, -1.5 * u, k * 1.2 * u);
  } else if (S.ph === 'in') {
    const l = S.l - 3.4,
      q = inside(IN, max(0, l), l > FALL ? -0.5 : 0);
    o.set(q.x - me.x, q.y - me.y + max(0, -l), q.z - me.z);
    const p = inside(IN, S.l + 2.5, 0.3);
    look(o, pos.yaw, p.x - me.x, p.y - me.y, p.z - me.z);
    if (l > FALL - 1) sees.yaw = IN.h + PI;
  } else if (S.ph === 'ride') {
    const r = S.r, b = (tall ? 5.2 : 4.5) - 0.7 * sm(24, 38, r.v) + 1.2 * (me.k.big - 1); // a giant needs more room
    const room = tall ? 0.75 : 1.5; // how far off the middle you may drift before the camera comes along at once
    cam.x += (r.x - cam.x) * (1 - exp(-7 * dt));
    cam.x = clamp(cam.x, r.x - room, r.x + room);
    // a tree, a rock or a pole never goes through the lens: the camera leans out of its way
    let off = 0;
    const at = r.s - b;
    for (const q of C.order) {
      if (q.s < at - 7) continue;
      if (q.s > at + 7) break;
      if (q.t !== K.TREE && q.t !== K.ROCK && q.t !== K.SNOWMAN) continue;
      const d = cam.x - q.x;
      off += Math.sign(d || 1) * max(0, q.r + 1.15 - abs(d)) * sm(7, 1, abs(q.s - at));
    }
    cam.off = (cam.off || 0) + (clamp(off, -1.9, 1.9) - (cam.off || 0)) * (1 - exp(-14 * dt));
    cam.a = (cam.a || 0) + (r.a - (cam.a || 0)) * (1 - exp(-6 * dt));
    spot(max(START - 1, at), cam.x + cam.off, 1.75 + cam.a * 0.75, o1);
    o.set(o1.x - me.x, o1.y - me.y, o1.z - me.z);
    const h = o1.h;
    spot(r.s + 7, r.x * 0.72 + cam.x * 0.2, 0.7 + cam.a * 0.4, o1);
    sees.yaw = atan2(o1.x - me.x - o.x, o1.z - me.z - o.z) + PI;
    look(o, sees.yaw - PI, o1.x - me.x, o1.y - me.y, o1.z - me.z);
    sees.fov = wide + 13 * sm(18, 38, r.v);
    sees.roll = calm ? 0 : clamp(-(r.vx * 0.011) - K.bend(C, r.s) * 3.5, -0.16, 0.16);
  } else if (S.ph === 'out') {
    const l = min(LONG + 2, S.l + 3.3), q = inside(OUT, min(l, LONG), 0);
    const f = l > LONG ? l - LONG : 0;
    o.set(q.x - me.x - OUT.f[0] * f, q.y - me.y, q.z - me.z - OUT.f[1] * f);
    const p = inside(OUT, max(-1, S.l - 3), 0.2);
    look(o, S.town ? pos.yaw : OUT.h, p.x - me.x, p.y - me.y, p.z - me.z);
  } else if (S.ph === 'fly') {
    const w = S.t, y = S.g - 3.3 + 11 * w;
    o.set(HOLES.foot.x - me.x, y - me.y, HOLES.foot.z - 0.9 * sm(0.3, 0.6, w) - me.z);
    look(o, 0, 0, 0.9 * sm(0.1, 0.5, w), 1.2 + 2 * w);
  }
  // high in the air you went up behind the numbers at the top, or out of the picture: the camera looks up after you
  if (S.ph === 'ride' || S.ph === 'fly') sees.pitch = max(sees.pitch, atan2(0.55 - o.y, hypot(o.x, o.z)) - ((sees.fov * PI) / 360) * 0.4);
  cam.k = min(1, cam.k + dt / (cam.secs || 0.5));
  const u = cam.from && !calm ? cam.k * cam.k * (3 - 2 * cam.k) : 1,
    F = cam.from || sees;
  cam.o.copy(F.o).lerp(o, u);
  cam.yaw = F.yaw + turn(F.yaw, sees.yaw) * u;
  cam.pitch = F.pitch + turn(F.pitch, sees.pitch) * u;
  cam.roll = F.roll + turn(F.roll, sees.roll) * u;
  cam.fov = F.fov + (sees.fov - F.fov) * u;
  c.position.set(me.x + cam.o.x, me.y + cam.o.y, me.z + cam.o.z);
  c.rotation.set(cam.pitch, cam.yaw, cam.roll, 'YXZ');
  c.fov = cam.fov;
}
// ---- buttons and numbers ---------------------------------------------------------------------------------------------------------------------
const keys = { l: 0, r: 0 };
const H = {};
let flashT = 0;
function flash(s) {
  if (!s) return;
  H.say.textContent = s;
  H.say.classList.remove('go');
  void H.say.offsetWidth;
  H.say.classList.add('go');
  flashT = S.t;
}
const nth = ['', '1st', '2nd', '3rd', '4th'];
function hudTick() {
  const r = S.r,
    a = `${nth[S.place]}`,
    b = `${(S.over?.t ?? S.T).toFixed(1)} s`,
    c = `${max(0, round(C.L - r.s))} m to go`,
    i = r.item >= 0 ? NAME[r.item] : 'No gift';
  if (H.a.textContent !== a) H.a.textContent = a;
  if (H.b.textContent !== b) H.b.textContent = b;
  if (H.c.textContent !== c) H.c.textContent = c;
  H.bar.style.transform = `scaleX(${clamp(r.s / C.L, 0, 1)})`;
  const j = r.jmp && r.a > 0.25 ? 'Trick' : 'Jump';
  if (H.jump.textContent !== j) H.jump.textContent = j;
  if (H.item.textContent !== i) (H.item.textContent = i), (H.item.disabled = r.item < 0);
}
function hud(v) {
  if (!H.box) {
    const e = (H.box = document.body.appendChild(document.createElement('div')));
    e.id = 'dRun';
    e.innerHTML = '<div id="dTop"><b></b><span></span><span></span><i><u></u></i></div><div id="dSay" role="status"></div><button id="dItem" disabled>No gift</button><button id="dJump">Jump</button><button id="dQuit">Leave</button><button id="dLean" aria-pressed="false">Tilt</button>';
    const s = document.head.appendChild(document.createElement('style'));
    s.textContent = `#dRun{position:fixed;inset:0;pointer-events:none;z-index:1;color:#fff;font:700 16px Archivo,sans-serif}#dRun[hidden]{display:none}
#dTop{position:absolute;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:2px 14px;background:rgba(10,30,52,.62);border-radius:14px;padding:8px 16px 12px;position:absolute;white-space:nowrap;font-variant-numeric:tabular-nums}
#dTop b{font:400 24px Bagel,sans-serif;color:#ffd83d;min-width:42px}#dTop span{min-width:58px}#dTop i{position:absolute;left:12px;right:12px;bottom:5px;height:4px;border-radius:2px;background:rgba(255,255,255,.28);overflow:hidden}#dTop u{display:block;height:100%;background:#ffd83d;transform-origin:left;transform:scaleX(0)}
#dSay{position:absolute;left:0;right:0;top:57%;text-align:center;font:400 clamp(24px,7vw,40px) Bagel,sans-serif;text-shadow:0 2px 0 #0d2c49,0 0 12px rgba(10,30,52,.7);opacity:0}#dSay.go{animation:dsay 1.25s ease-out}@keyframes dsay{0%{opacity:0;transform:scale(.6)}12%{opacity:1;transform:scale(1.08)}22%{transform:none}70%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}
#dRun button{pointer-events:auto;touch-action:none;position:absolute;border:3px solid #0d2c49;font:400 18px Bagel,sans-serif;color:#0d2c49;cursor:pointer;-webkit-user-select:none;user-select:none}#dJump{right:max(14px,env(safe-area-inset-right));bottom:calc(max(14px,env(safe-area-inset-bottom)) + 12px);width:104px;height:104px;border-radius:50%;background:#ffc53a}#dItem{right:calc(max(14px,env(safe-area-inset-right)) + 4px);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 130px);width:84px;height:84px;border-radius:50%;background:#fff;font-size:15px!important;line-height:1.05;padding:4px}#dItem:disabled{opacity:.45}#dRun button:active{filter:brightness(.88)}
#dRun #dQuit{left:max(12px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));min-height:44px;padding:0 14px;border-radius:12px;background:rgba(10,30,52,.5);color:#fff;border:0;font:700 15px Archivo,sans-serif}#dRun #dLean{left:max(12px,env(safe-area-inset-left));top:calc(max(10px,env(safe-area-inset-top)) + 52px);min-height:44px;min-width:64px;padding:0 14px;border-radius:12px;background:rgba(10,30,52,.5);color:#fff;border:0;font:700 15px Archivo,sans-serif}#dRun #dLean[aria-pressed=true]{background:#ffc53a;color:#0d2c49}#dRun #dLean[hidden]{display:none}
.deep :is(#top,#bDo,#tale,#hint,#cross,#guns,#kit,#bThrow,#bFast,#bSlide,#bAim,#bSide,#tools,#words){display:none!important}.bare #dRun{display:none}
@media(max-width:400px){#dTop{left:auto;right:max(10px,env(safe-area-inset-right));transform:none}}@media(max-width:350px){#dTop{gap:0 8px;padding:8px 10px 12px;font-size:13px}#dTop b{font-size:19px;min-width:32px}#dTop span{min-width:0}}@media(max-height:480px){#dJump{width:88px;height:88px}#dItem{right:calc(max(14px,env(safe-area-inset-right)) + 104px);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 12px);width:72px;height:72px}#dSay{top:24%}}
@media(prefers-reduced-motion:reduce){#dSay.go{animation:dsay2 1.25s}@keyframes dsay2{0%,80%{opacity:1}100%{opacity:0}}}`;
    const q = x => e.querySelector(x);
    Object.assign(H, { a: q('b'), b: q('span'), c: q('span+span'), bar: q('u'), say: q('#dSay'), jump: q('#dJump'), item: q('#dItem'), quit: q('#dQuit'), lean: q('#dLean') });
    H.lean.onclick = () => setLean(!lean.on);
    H.lean.hidden = !matchMedia('(pointer:coarse)').matches;
    const on = (b, f) => (b.addEventListener('pointerdown', v => (v.preventDefault(), f())), b.addEventListener('click', v => v.detail === 0 && f()), b.addEventListener('contextmenu', v => v.preventDefault()));
    on(H.jump, jump);
    on(H.item, () => use());
    H.quit.onclick = () => W.leave();
    addEventListener('keydown', v => {
      if (!S.on || v.ctrlKey || v.metaKey) return;
      if (v.key === 'ArrowLeft') keys.l = 1;
      else if (v.key === 'ArrowRight') keys.r = 1;
      else if (!v.repeat && (v.key === ' ' || v.key === 'ArrowUp' || v.key === 'w')) jump();
      else if (!v.repeat && (v.key === 'Shift' || v.key === 'e' || v.key === 'ArrowDown')) use();
      else return;
      v.preventDefault();
    });
    addEventListener('keyup', v => (v.key === 'ArrowLeft' && (keys.l = 0), v.key === 'ArrowRight' && (keys.r = 0)));
  }
  H.box.hidden = !v;
  drawLean();
  if (v) (H.a.textContent = '4th'), (H.b.textContent = '0.0 s'), (H.c.textContent = C.L + ' m to go'), (H.bar.style.transform = 'scaleX(0)'), (H.say.textContent = ''), H.say.classList.remove('go');
}
// a finger on the picture steers as well
export const drag = dx => (S.drag = clamp(S.drag + dx * 0.03, -1, 1));
// everything in here drawn once behind the loading screen, so the first dive does not stop to make it
export function rehearse(draw, at) {
  if (!DEEP) return;
  group.visible = true;
  S.r = K.racer(1, 2);
  for (const b of S.bots) b.k.effect(b.line === 2 ? 'ghost' : ''), (b.k.ringOn = true);
  for (const s of [90, 440, 800]) {
    S.r.s = s;
    show(0, 0.016);
    for (const m of [fishM, boxM, rollM, fallM, markM, ballM, rockM, flameM]) (m.count = max(1, m.count)), (m.visible = true);
    for (const b of S.bots) b.k.show(true);
    spot(s, 0, 0, o1);
    at(o1.x, o1.z);
    draw();
  }
  for (const b of S.bots) b.k.show(false), b.k.effect(''), (b.k.ringOn = false);
  S.r = null;
  group.visible = false;
}

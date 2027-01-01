// Crash Valley on screen: snow, forest, the wreck, loot on the ground, footprints, pedestals and the storm wall.
import { fir } from './trees.js';
import { lite } from './frail.js';
import * as Air from './air.js';
import { real as REAL, snowy, windy } from './look.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { story, unink, madeOf, lying } from './look.js';
import { deck, scene, cam, view, renderer, alps, puff, snowM } from './world.js';
import { stand, track3, drop3, quality } from './batch.js';
import { tex } from './assets.js';
import { paint, ballG, fishG, GUNS, DEBRIS, M, RARM } from './brawl-kit.js';
import { KIT, denTick, clear as clearDen } from './brawl-den.js';
import { isDark } from './brawl-ride.js';
import { PED, TIER, zone, elapsed } from './brawl-games.js';
export { nook, diggable, TIER } from './brawl-games.js';
import { LAND, stack } from './brawl-maps.js';
import { twistOn, twistOf, slide, BAND, TWIST } from './brawl-extra.js';
import { camp, uncamp, campTick, show, chute, lowView } from './brawl-camp.js';
export { clearFor } from './brawl-camp.js';
import { DYE } from './brawl-town.js';
export { rattle } from './brawl-camp.js';
const { sin, cos, abs, min, max, PI, hypot } = Math,
  N = tex('ice_n'),
  rnd = Math.random,
  O = new T.Object3D(),
  C = c => new T.Color(c),
  sm = (a, b, x) => {
    x = min(1, max(0, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
const LOOK = {
  day: { sky: 'day', fog: '#cfe0ec', near: 34, far: 120 },
  dusk: { sky: 'dusk', fog: '#d9b6ae', near: 30, far: 110 },
  night: { sky: 'night', fog: '#24405c', near: 26, far: 100 },
};
if (story) {
  LOOK.day.fog = '#cbe7f6';
  LOOK.dusk.fog = '#f2cdb2';
  LOOK.night.fog = '#245084';
}
export const uZ = { value: new T.Vector4(0, 0, 60, 0) },
  uT = { value: 0 },
  uMe = { value: new T.Vector4(0, 0, 1, 0) };
// Trees and wreckage go see-through right in front of your own penguin, and only there.
const peek = m => {
  m.onBeforeCompile = q => {
    q.uniforms.uMe = uMe;
    q.fragmentShader = q.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec4 uMe;')
      .replace(
        '#include <clipping_planes_fragment>',
        '#include <clipping_planes_fragment>\n{ float qd = distance(gl_FragCoord.xy, uMe.xy) / uMe.z; if (1. / gl_FragCoord.w < uMe.w && qd < 1.) { float h = mod(floor(gl_FragCoord.x) + 2. * floor(gl_FragCoord.y), 4.) * .25 + .1; if (h > qd * qd * 1.1 - .1) discard; } }',
      );
  };
  return m;
};
const treeM = windy(peek(snowy(madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: T.DoubleSide }), 0.7), '.28'))),
  wreckM = peek(madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15, side: T.DoubleSide }), .7));
const groundM = lying(new T.MeshStandardMaterial({ vertexColors: true, normalMap: N, normalScale: new T.Vector2(0.55, 0.55), roughness: 0.92 }));
groundM.onBeforeCompile = q => {
  Object.assign(q.uniforms, { uZ, uT });
  q.vertexShader = q.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec2 vW;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xz;');
  q.fragmentShader = q.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec2 vW; uniform vec4 uZ; uniform float uT;')
    .replace(
      '#include <color_fragment>',
      '#include <color_fragment>\nfloat zd = distance(vW, uZ.xy) - uZ.z, zo = smoothstep(0., 1.2, zd); float zs = sin(vW.x * 1.7 + vW.y * .8 + uT * 5. + sin(vW.y * 1.3 + uT * 2.)) * .5 + .5; diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.16, .36, .60), vec3(.62, .80, .94), zs * zs), zo * .74); float zl = 1. - smoothstep(.05, .22, abs(zd));',
    )
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(.25, .75, 1.) * zl * 1.3;');
};
const wallM = new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  uniforms: { uT, uZ },
  vertexShader:
    'varying vec3 vP;varying float vD;uniform vec4 uZ;void main(){vP=vec3(position.x*uZ.z,position.y,position.z*uZ.z);vec4 m=viewMatrix*vec4(vP.x+uZ.x,vP.y,vP.z+uZ.y,1.);vD=-m.z;gl_Position=projectionMatrix*m;}',
  fragmentShader:
    'varying vec3 vP;varying float vD;uniform float uT;uniform vec4 uZ;void main(){float a=atan(vP.z,vP.x)*uZ.z;float n=sin(a*1.1+uT*3.+vP.y*1.6)*.5+.5;n*=sin(a*2.7-uT*5.+vP.y*2.9)*.35+.65;float k=(1.-smoothstep(.2,6.5,vP.y))*(.28+.5*n)*smoothstep(7.,17.,vD);gl_FragColor=vec4(mix(vec3(.55,.78,.95),vec3(1.),n),k*.85*uZ.w);}',
});
const cylX = (c, r1, r2, l, x, n = 26, open = true) => paint(new T.CylinderGeometry(r2, r1, l, n, 1, open).rotateZ(-PI / 2).translate(x, 0, 0), c),
  bx = (c, w, h, d, x, y, z, rz = 0, ry = 0) => paint(new T.BoxGeometry(w, h, d).rotateZ(rz).rotateY(ry).translate(x, y, z), c),
  ob = (c, r, x, y, z, a = 1, b = 1, d = 1) => paint(new T.SphereGeometry(r, 16, 12).scale(a, b, d).translate(x, y, z), c),
  upc = (c, r, l, x, y, z, r2 = r, n = 14) => paint(new T.CylinderGeometry(r2, r, l, n).translate(x, y, z), c);
function pine(sd) {
  // short and bushy, so the camera can see over it
  const P = [upc('#4a3524', 0.2, 0.9, 0, 0.4, 0, 0.14, 7)].map(g => {
      g.deleteAttribute('uv');
      return g;
    }),
    dark = C('#143524'),
    mid = C('#2f6244'),
    white = C('#f4f9fc');
  for (let l = 0; l < 5; l++) {
    const u = l / 4,
      y0 = 0.62 + l * 0.55,
      r = 1.18 * (1 - u * 0.72),
      m = 10,
      pos = [],
      c = [],
      tip = y0 + 1.02 - u * 0.15;
    const A = k => {
      const j = k % m,
        s = sin(j * 12.9 + l * 7.7 + sd) * 0.5 + 0.5,
        a = (j / m) * 6.2832 + l,
        R = r * (k % 2 ? 0.66 + 0.1 * s : 0.95 + 0.2 * s);
      return [cos(a) * R, y0 - (k % 2 ? 0 : 0.14 + 0.1 * s), sin(a) * R];
    };
    for (let i = 0; i < m; i++) {
      const a = A(i),
        b = A(i + 1);
      pos.push(...a, 0, tip, 0, ...b, ...a, ...b, 0, y0 + 0.2, 0);
      for (const w of [0.34, 1, 0.34]) {
        const q = mid.clone().lerp(white, min(1, w * (0.6 + 0.42 * sin(i * 5.1 + l * 3 + sd))));
        c.push(q.r, q.g, q.b);
      }
      for (let k = 0; k < 3; k++) c.push(dark.r, dark.g, dark.b);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    const n = g.attributes.normal,
      p = g.attributes.position;
    for (let i = 0; i < n.count; i++)
      if (i % 6 < 3) {
        const v = new T.Vector3(p.getX(i), 0.5, p.getZ(i)).normalize();
        n.setXYZ(i, v.x, max(0.35, v.y), v.z);
      }
    g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    P.push(g);
  }
  return mergeGeometries(P);
}
const rise = (d, x, z) =>
  d <= 0
    ? 0
    : (sm(0, 3.2, d) * 2.4 + max(0, d - 2) * 0.62) * (1 + 0.28 * sin(x * 0.33 + z * 0.21) * cos(z * 0.27 - x * 0.12)) +
      0.3 * sin(x * 1.1) * sin(z * 0.9) * sm(0.6, 3, d);
function land() {
  const { reach, wreck } = LAND,
    dye = DYE[LAND.id];
  const NA = 220,
    K = [0, 0.05, 0.1, 0.15, 0.2, 0.26, 0.32, 0.39, 0.46, 0.53, 0.6, 0.67, 0.74, 0.81, 0.88, 0.95, 1],
    D = [0.35, 0.8, 1.4, 2.1, 3, 4.2, 6, 9, 13, 20, 32, 55],
    P = [],
    L = [],
    U = [],
    I = [],
    c = new T.Color(),
    snow = C(dye.snow),
    shade = C(dye.shade),
    rock = C(dye.rock),
    other = new T.Color(),
    soot = C('#59616a'),
    rows = K.length + D.length;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i <= NA; i++) {
      const a = (i / NA) * 6.28318531,
        R = reach(cos(a), sin(a)),
        r = j < K.length ? R * K[j] : R + D[j - K.length],
        x = cos(a) * r,
        z = sin(a) * r,
        d = r - R,
        y = rise(d, x, z) * dye.hill;
      P.push(x, y, z);
      U.push(x / 7, z / 7);
      const n = sin(x * 0.55 + 1) * sin(z * 0.47) * 0.5 + 0.5;
      c.copy(snow).lerp(shade, n * 0.75);
      const o = dye.spot && d < 1 && dye.spot(x, z);
      if (o) c.lerp(other.set(o[0]), o[1]);
      if (d > 0.2 && d < 7) c.lerp(rock, min(0.85, max(0, sin(x * 1.3 + z * 0.7) * sin(z * 1.9 - x * 0.4) * 1.5 - 0.1)) * sm(0.2, 1, d));
      const near = (X, Z, q) => c.lerp(soot, 0.62 * (1 - sm(q * 0.45, q, hypot(x - X, z - Z))) * (0.6 + 0.4 * sin(x * 5 + z * 4)));
      if (wreck) {
        near(0, 0, 5);
        near(wreck.ENGINE[0][0], wreck.ENGINE[0][1], 3);
      }
      L.push(c.r, c.g, c.b);
    }
  for (let j = 0; j < rows - 1; j++)
    for (let i = 0; i < NA; i++) {
      const a = j * (NA + 1) + i,
        b = a + NA + 1;
      I.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(L, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
}
function plane(g) {
  // broken in two, with its cargo thrown out between the halves
  const a = Math.atan2(-1.75, 3.5),
    W = '#f4f1e8',
    R = '#d8481e',
    B = '#1f5f8f',
    K = '#1a242c',
    nose = mergeGeometries([
      cylX(W, 1.28, 1.28, 2.5, -2.75),
      cylX(R, 1.295, 1.295, 0.3, -1.72),
      cylX(R, 1.295, 1.295, 0.14, -2.1),
      ob(W, 1.28, -4, 0, 0, 0.95),
      ob(K, 0.5, -5.05, -0.02, 0, 0.5, 1, 1),
      ob(K, 0.78, -4.62, 0.52, 0, 0.7, 0.55, 1.12),
      paint(new T.CircleGeometry(1.22, 22).rotateY(PI / 2).translate(-1.7, 0, 0), K),
      ...[-3.6, -3, -2.45].flatMap(x => [-1, 1].map(q => ob('#7fc6e6', 0.17, x, 0.42, q * 1.2, 1, 1, 0.4))),
      ...[0, 1, 2, 3, 4, 5, 6].map(i => bx(W, 0.5, 0.3, 0.06, -1.35 + (i % 2) * 0.12, cos(i * 0.9) * 1.2, sin(i * 0.9) * 1.2, 0.3 * ((i % 3) - 1))),
    ]),
    tail = mergeGeometries([
      cylX(W, 1.2, 0.5, 3.3, 3.5),
      cylX(R, 1.215, 1.13, 0.34, 2.05),
      ob(W, 0.5, 5.15, 0, 0, 1.3),
      bx(R, 1.25, 1.9, 0.14, 4.8, 1.5, 0, -0.24),
      bx(W, 0.95, 0.1, 3.3, 4.75, 0.25, 0),
      bx(R, 0.96, 0.11, 0.5, 4.75, 0.25, 1.45),
      bx(R, 0.96, 0.11, 0.5, 4.75, 0.25, -1.45),
      paint(new T.CircleGeometry(1.12, 22).rotateY(-PI / 2).translate(1.86, 0, 0), K),
      ...[0, 1, 2, 3, 4, 5, 6].map(i =>
        bx(i % 2 ? B : W, 0.5, 0.3, 0.06, 1.62 - (i % 2) * 0.1, cos(i * 0.9) * 1.12, sin(i * 0.9) * 1.12, 0.3 * ((i % 3) - 1)),
      ),
    ]);
  for (const [q, y, r] of [
    [nose, 0.72, 0.09],
    [tail, 0.62, -0.12],
  ]) {
    const m = new T.Mesh(q, wreckM);
    m.position.y = y;
    m.rotation.set(0, a + PI * 0, 0);
    m.rotateZ(r * 0.6);
    m.rotateX(r * 2);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
  }
  const wing = new T.Mesh(
    mergeGeometries([
      bx(W, 5.9, 0.2, 1.45, 0, 0.5, 0),
      bx(R, 0.9, 0.21, 1.46, 2, 0.5, 0),
      bx(B, 5.9, 0.12, 0.3, 0, 0.5, 0.78),
      bx('#aeb9c0', 0.5, 0.5, 1.1, -1.2, 0.3, 0.2),
      ob('#f4f9fc', 0.8, -1.4, 0.55, -0.1, 1.6, 0.25, 0.8),
      ob('#f4f9fc', 0.6, 1.1, 0.55, 0.1, 1.5, 0.25, 0.8),
    ]),
    wreckM,
  );
  wing.position.set(8.6, 0.06, 14.45);
  wing.rotation.set(0.1, -0.415, 0.03);
  wing.castShadow = wing.receiveShadow = true;
  g.add(wing);
  const eng = new T.Mesh(
    mergeGeometries([
      cylX('#aeb9c0', 0.72, 0.78, 1.3, 0),
      cylX(R, 0.8, 0.8, 0.2, 0.6),
      ob(K, 0.6, 0.62, 0, 0, 0.25),
      ob('#dfe6ea', 0.24, 0.85, 0, 0, 1.4),
      ...[0, 1, 2].map(i =>
        paint(
          new T.BoxGeometry(0.07, 1.5, 0.24)
            .translate(0, 0.75, 0)
            .rotateX(i * 2.094 + 0.5)
            .translate(0.9, 0, 0),
          '#3a444d',
        ),
      ),
      paint(new T.CircleGeometry(0.72, 18).rotateY(-PI / 2).translate(-0.62, 0, 0), K),
    ]),
    wreckM,
  );
  eng.position.set(-6.6, 0.62, -13.6);
  eng.rotation.set(0.3, 0.7, 0.16);
  eng.castShadow = eng.receiveShadow = true;
  g.add(eng);
  const lug = new T.Mesh(
    mergeGeometries(
      [
        [-1.6, -4.6, '#b5651d'],
        [4.7, 3.7, '#1f78b4'],
        [-5.2, 2.6, '#d8481e'],
        [5.8, -1, '#b5651d'],
        [1.4, 4.9, '#1fa574'],
        [-4, -4, '#c98c00'],
      ].flatMap(([x, z, c], i) => [bx(c, 0.5, 0.3, 0.34, x, 0.13, z, 0.12, i * 1.3), bx('#f4f1e8', 0.1, 0.31, 0.35, x, 0.13, z, 0.12, i * 1.3)]),
    ),
    M.prop,
  );
  lug.castShadow = true;
  g.add(lug);
  // a striped parachute caught on the slope
  const ch = new T.SphereGeometry(3, 24, 9, 0, 6.2832, 0, 1.25),
    p = ch.attributes.position,
    cc = [];
  for (let i = 0; i < p.count; i++) {
    const an = Math.atan2(p.getZ(i), p.getX(i));
    p.setY(i, (p.getY(i) - 1.2) * 0.5 + 0.16 * sin(an * 8));
    const q = C((((an / 6.2832) * 12 + 24) | 0) % 2 ? '#ff7a2f' : '#fdfdf9');
    cc.push(q.r, q.g, q.b);
  }
  ch.setAttribute('color', new T.Float32BufferAttribute(cc, 3));
  ch.computeVertexNormals();
  const para = new T.Mesh(ch, wreckM);
  para.position.set(-29.5, 1.6, -19.5);
  para.rotation.set(-0.25, 0, -0.5);
  para.castShadow = true;
  g.add(para);
}
let G = null,
  wall = null,
  peds = null,
  prints = null,
  pn = 0,
  loot = new Map(),
  ringO = null;
const moved = new Map();
let look = '';
const PRINTS = 3200,
  FADE = 40; // seconds until a footprint has gone
const printG = mergeGeometries(
    [-1, 1].map(s =>
      new T.CircleGeometry(0.125, 6)
        .scale(0.8, 1.35, 1)
        .rotateX(-PI / 2)
        .translate(s * 0.15, 0, s * 0.16),
    ),
  ),
  printM = new T.MeshBasicMaterial({ color: '#5f87a5', transparent: true, opacity: 0.8, depthWrite: false });
// Each footprint knows when it was made and fades from then on, so the clearest ones are the freshest.
printM.onBeforeCompile = q => {
  q.uniforms.uT = uT;
  q.vertexShader = q.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float born; uniform float uT; varying float vAge;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>\nvAge = clamp((uT - born) / ${FADE}., 0., 1.); if (vAge >= 1.) transformed *= 0.;`);
  q.fragmentShader = q.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vAge;')
    .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a *= (1. - vAge) * (.45 + .55 * step(vAge, .3));');
};
export const inside = () => !!G?.parent,
  spot = n => LAND.hides[n];
export function enter(sky) {
  if (inside() && built !== LAND.id) leave();
  if (!inside()) {
    alps(true, LOOK[sky]);
    if (built !== LAND.id) {
      raze();
      build();
    }
    deck.add(G);
    show(true);
    look = '';
  }
  time(sky);
  quality.mirror = false;
  for (let i = 0; i < prints.count; i++) {
    O.position.set(0, -9, 0);
    O.updateMatrix();
    prints.setMatrixAt(i, O.matrix);
  }
  prints.instanceMatrix.needsUpdate = true;
  prints.geometry.attributes.born.array.fill(-999);
  prints.geometry.attributes.born.needsUpdate = true;
  moved.clear();
  clear();
  clearDen();
}
export function leave() {
  if (!inside()) return;
  clear();
  clearDen();
  show(false);
  deck.remove(G);
  alps(false);
  quality.mirror = true;
}
export function time(sky) {
  if (look === sky) return;
  look = sky;
  const L = LOOK[sky];
  scene.fog.color.set(L.fog);
  scene.fog.near = L.near;
  scene.fog.far = L.far;
}
let built = '';
// Only one place is kept at a time: phones do not have the room for four.
function raze() {
  if (!G) return;
  uncamp();
  for (const o of [wall, peds, prints]) G.remove(o);
  unink(G);
  G.traverse(o => o.geometry && o.geometry.dispose());
  G.traverse(o => o.isInstancedMesh && o.dispose());
  G = null;
}
function build() {
  const { reach, trees: TREES, drifts: DRIFTS, wreck } = LAND,
    hill = DYE[LAND.id].hill;
  built = LAND.id;
  G = new T.Group();
  const ground = new T.Mesh(land(), groundM);
  ground.receiveShadow = true;
  ground.frustumCulled = false;
  G.add(ground);
  const far = REAL && fir(2, 4, 9), // the wood behind is never seen from close by
    A = REAL ? (lite ? [fir(1, 4, 11), fir(4, 4, 11)] : [fir(1, 6, 14), fir(4, 6, 14)]) : [pine(1), pine(4)],
    out = [];
  let q = 991;
  const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let n = 0; n < 9000 && out.length < 420; n++) {
    const x = (r() - 0.5) * 130,
      z = (r() - 0.5) * 182,
      d = hypot(x, z) - reach(x, z);
    if (
      d < 1.6 ||
      d > 24 ||
      (wreck && ((abs(z) < 12 && d < 5 && r() < 0.8) || hypot(x + 29.5, z + 19.5) < 4)) ||
      out.some(o => hypot(o[0] - x, o[1] - z) < 1.7)
    )
      continue;
    out.push([x, z, rise(d, x, z) * hill - 0.15, 1 + r() * 0.7]);
  }
  // in strips from north to south, so that only what is near you gets drawn
  const strips = (L, g, m, put, sh, cut = 14) => {
    const B = new Map();
    for (const q of L) {
      const k = Math.floor(q[1] / cut) * 9 + Math.floor(q[0] / (cut * 1.5));
      B.has(k) ? B.get(k).push(q) : B.set(k, [q]);
    }
    for (const l of B.values()) {
      const o = new T.InstancedMesh(g, m, l.length);
      l.forEach((q, i) => {
        put(q);
        O.updateMatrix();
        o.setMatrixAt(i, O.matrix);
      });
      O.scale.setScalar(1);
      O.rotation.set(0, 0, 0);
      o.computeBoundingSphere();
      o.castShadow = o.receiveShadow = sh;
      G.add(o);
    }
  };
  A.forEach((g, v) => {
    for (const [L, sh] of [
      [TREES.map(([x, z, , k]) => [x, z, 0, k]), true],
      [out, false],
    ])
      strips(
        L.filter((_, i) => i % 2 === v),
        far && !sh ? far : g,
        treeM,
        ([x, z, y, k]) => {
          O.position.set(x, y, z);
          O.rotation.set(0, x * 3 + z, 0);
          O.scale.set(k, k * (1 + 0.12 * sin(x * 7)), k);
        },
        sh,
      );
  });
  // boulders all along the edge, so it is plain to see where the valley ends
  const bg = new T.IcosahedronGeometry(1, 2),
    bp = bg.attributes.position,
    bc = [];
  for (let i = 0; i < bp.count; i++) {
    const x = bp.getX(i),
      y = bp.getY(i),
      z = bp.getZ(i),
      k = 1 + 0.2 * sin(x * 4 + 1) * cos(z * 3.6) + 0.1 * sin(y * 8 + x * 5);
    bp.setXYZ(i, x * k, y * k * 0.8, z * k);
  }
  bg.computeVertexNormals();
  for (let i = 0; i < bp.count; i++) {
    const q =
      bg.attributes.normal.getY(i) > 0.5 + 0.1 * sin(bp.getX(i) * 9)
        ? C('#f4f8fb')
        : C('#7d8c9a').lerp(C('#5d6b79'), 0.5 + 0.5 * sin(bp.getX(i) * 7 + bp.getZ(i) * 5));
    bc.push(q.r, q.g, q.b);
  }
  bg.setAttribute('color', new T.Float32BufferAttribute(bc, 3));
  const edge = [];
  for (let i = 0; i < 300; i++) {
    const a = (i / 300) * 6.2832,
      R = reach(cos(a), sin(a));
    for (let n = 0; n < (R > 44 ? 2 : 1); n++) {
      const b = a + (n * 0.5 + r() * 0.3) * 0.0209,
        q = reach(cos(b), sin(b)),
        k = 0.42 + r() * 0.62;
      edge.push([cos(b) * (q + 0.3 + k * 0.75), sin(b) * (q + 0.3 + k * 0.75), k, r() * 6]);
    }
  }
  strips(
    edge,
    bg,
    peek(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, normalMap: N, normalScale: new T.Vector2(0.9, 0.9) })),
    ([x, z, k, a]) => {
      O.position.set(x, k * 0.3, z);
      O.rotation.set(0, a, 0);
      O.scale.set(k * 1.15, k, k);
    },
    true,
    18,
  );
  const dr = mergeGeometries(
      [
        [0, 0, 1, 0.82],
        [0.5, 0.2, 0.55, 0.7],
        [-0.45, 0.35, 0.5, 0.62],
        [0.1, -0.5, 0.52, 0.66],
      ].map(([x, z, k, h]) => new T.SphereGeometry(k, 20, 9, 0, 6.2832, 0, PI / 2).scale(1, h, 1).translate(x, -0.02, z)),
    ),
    D = new T.InstancedMesh(dr, snowM, DRIFTS.length);
  DRIFTS.forEach(([x, z, k], i) => {
    O.position.set(x, 0, z);
    O.rotation.set(0, i * 2.1, 0);
    O.scale.set(k, 0.95, k);
    O.updateMatrix();
    D.setMatrixAt(i, O.matrix);
  });
  O.scale.setScalar(1);
  O.rotation.set(0, 0, 0);
  D.castShadow = D.receiveShadow = true;
  D.frustumCulled = false;
  G.add(D);
  if (wreck) {
    const pond = new T.Mesh(
      new T.CircleGeometry(wreck.POND[2], 40).rotateX(-PI / 2),
      new T.MeshStandardMaterial({
        color: '#7fc4de',
        roughness: 0.12,
        normalMap: N,
        normalScale: new T.Vector2(0.35, 0.35),
        polygonOffset: true,
        polygonOffsetFactor: -1,
      }),
    );
    pond.position.set(wreck.POND[0], 0.012, wreck.POND[1]);
    pond.receiveShadow = true;
    G.add(pond);
    plane(G);
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 6.283 + 0.2,
      R = 122 + 16 * sin(i * 5),
      h = 34 + 18 * abs(sin(i * 3.3)),
      k = new T.ConeGeometry(30 + 8 * sin(i), h, 6, 3).toNonIndexed(),
      p = k.attributes.position,
      c = [];
    for (let n = 0; n < p.count; n++) {
      const y = p.getY(n) / h + 0.5;
      const q = C(y > 0.42 + 0.16 * sin(n * 2.7) ? '#f1f6fa' : '#71859a');
      c.push(q.r, q.g, q.b);
    }
    k.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    k.computeVertexNormals();
    const m = new T.Mesh(k, M.prop);
    m.position.set(cos(a) * R, h / 2 + 6, sin(a) * R);
    m.rotation.y = i;
    G.add(m);
  }
  wall ||= new T.Mesh(new T.CylinderGeometry(1, 1, 7, 96, 1, true).translate(0, 3.5, 0), wallM);
  wall.frustumCulled = false;
  wall.renderOrder = 4;
  G.add(wall);
  peds ||= new T.InstancedMesh(
    mergeGeometries([
      upc('#a9e2f4', 0.98, 0.34, 0, -0.17, 0, 0.86, 28),
      upc('#ffffff', 0.86, 0.02, 0, 0.005, 0, 0.82, 28),
      paint(new T.TorusGeometry(0.84, 0.035, 8, 36).rotateX(PI / 2), '#ffc51f'),
    ]),
    M.prop,
    12,
  );
  for (let i = 0; i < 12; i++) {
    const [x, z] = PED(i);
    O.position.set(x, 0, z);
    O.updateMatrix();
    peds.setMatrixAt(i, O.matrix);
  }
  peds.castShadow = peds.receiveShadow = true;
  peds.frustumCulled = false;
  G.add(peds);
  camp(G, wreckM);
  prints ||= new T.InstancedMesh(printG, printM, PRINTS);
  if (!prints.geometry.attributes.born) prints.geometry.setAttribute('born', new T.InstancedBufferAttribute(new Float32Array(PRINTS).fill(-999), 1));
  prints.frustumCulled = false;
  prints.renderOrder = 1;
  G.add(prints);
}
// ---- loot --------------------------------------------------------------------------------------------------
const kitG = {
    herring: fishG,
    pouch: mergeGeometries([
      ob('#a8672f', 0.3, 0, 0.24, 0, 1, 0.85, 0.8),
      paint(new T.TorusGeometry(0.2, 0.045, 8, 20).rotateX(PI / 2).translate(0, 0.45, 0), '#6d4a2c'),
      ob('#ffffff', 0.13, -0.08, 0.5, 0),
      ob('#ffffff', 0.13, 0.1, 0.52, 0.04),
      ob('#ffffff', 0.12, 0, 0.6, -0.03),
    ]),
    boots: mergeGeometries(
      [-1, 1].flatMap(s => [
        upc('#d8321e', 0.13, 0.36, s * 0.18, 0.3, -0.04, 0.14),
        ob('#d8321e', 0.15, s * 0.18, 0.13, 0.08, 1, 0.75, 1.5),
        bx('#fdfdf9', 0.28, 0.06, 0.46, s * 0.18, 0.03, 0.06),
        paint(new T.TorusGeometry(0.14, 0.05, 8, 16).rotateX(PI / 2).translate(s * 0.18, 0.49, -0.04), '#fdfdf9'),
      ]),
    ),
    vest: mergeGeometries(
      [0, 1, 2, 3].map(i =>
        paint(
          new T.TorusGeometry(0.2, 0.115, 10, 22)
            .scale(1.05, 0.8, 1)
            .rotateX(PI / 2)
            .translate(0, 0.14 + i * 0.155, 0),
          i % 2 ? '#ff9a2f' : '#f27a2c',
        ),
      ),
    ),
    cocoa: mergeGeometries([
      upc('#e8413c', 0.2, 0.4, 0, 0.22, 0, 0.22, 20),
      paint(new T.TorusGeometry(0.12, 0.035, 8, 18).translate(0.27, 0.23, 0), '#e8413c'),
      upc('#5a3018', 0.18, 0.02, 0, 0.42, 0),
      ob('#fff', 0.07, -0.05, 0.45, 0.04),
      ob('#fff', 0.06, 0.07, 0.45, -0.03),
    ]),
    rapid: mergeGeometries([-0.25, 0, 0.25].map((x, i) => ob('#ffffff', 0.13, x, 0.2 + i * 0.14, 0))),
    triple: mergeGeometries(
      [
        [-0.2, 0.2, 0],
        [0.2, 0.2, 0],
        [0, 0.52, 0],
      ].map(([x, y, z]) => ob('#ffffff', 0.2, x, y, z)),
    ),
    giant: ob('#ffffff', 0.46, 0, 0.46, 0),
    shield: mergeGeometries([ob('#7fd8f5', 0.34, 0, 0.38, 0, 1, 1.15, 0.28), ob('#ffffff', 0.14, 0, 0.4, 0.07, 1, 1, 0.4)]),
  },
  tierM = ['#ffffff', '#4fc3ff', '#ffc51f'].map(c => M.basic(c)),
  ringG = new T.RingGeometry(0.5, 0.62, 32).rotateX(-PI / 2),
  beamG = (() => {
    const g = new T.CylinderGeometry(0.34, 0.5, 5, 20, 1, true).translate(0, 2.5, 0),
      p = g.attributes.position,
      c = [];
    for (let i = 0; i < p.count; i++) c.push(1, 0.78, 0.16, p.getY(i) > 1 ? 0 : 0.5);
    g.setAttribute('color', new T.Float32BufferAttribute(c, 4));
    return g;
  })(),
  beamM = new T.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    toneMapped: false,
    blending: T.AdditiveBlending,
  });
Object.assign(kitG, KIT);
function thing(k, r = 0) {
  const g = new T.Group(),
    gun = GUNS[k],
    o = stand(gun || kitG[k], gun ? RARM[r] : M.prop, { cast: true }),
    q = stand(ringG, tierM[gun ? r : (TIER[k] ?? 0)], { order: 2 });
  q.position.y = 0.03;
  if (gun) o.scale.setScalar(k === 'grenade' ? 1.9 : 1.25);
  g.add(o, q);
  g.o = o;
  if (r === 2 || (TIER[k] === 2 && (!gun || r))) g.add(stand(beamG, beamM, { order: 4 }));
  return track3(g);
}
let low = false;
const BEAM = beamM.color.clone();
export const VAL = LAND;
export const ground = on => {
  if (low !== on) beamM.color.setScalar(on ? 0.3 : 1).multiply(BEAM);
  low = on;
  lowView(on);
};
export const samples = () => [...Object.keys(kitG), ...Object.keys(GUNS).filter(k => TIER[k] !== undefined)].map(k => thing(k));
export const toss = L => L.forEach(drop3);
function clear() {
  loot.forEach(drop3);
  loot.clear();
}
// Crates that come down on parachutes: where, and when they were let go.
let sky = [];
export const fall = (x, z, t) => {
  sky = sky.filter(q => t - q[2] < 9);
  sky.push([x, z, t]);
};
function goods(s, t, me, demo) {
  const live = new Set();
  for (const c of s.X) {
    live.add(c);
    let g = loot.get(c);
    if (!g) {
      g = thing(c.k, c.r);
      g.t0 = t;
      g.position.set(c.x, c.y || 0, c.z);
      loot.set(c, g);
      if (c.k === 'herring') {
        g.fish = true;
        g.o.position.y = 12;
      }
      if (c.n === undefined && c.k !== 'herring' && sky.some(q => hypot(q[0] - c.x, q[1] - c.z) < 3 && t - q[2] < 6)) {
        g.drop = 3.3;
        g.add((g.chute = chute()));
      }
    }
    g.visible = demo ? hypot(c.x, c.z) < 26 : !me || hypot(c.x - me.x, c.z - me.z) < (low ? 42 : 27);
    if (!g.visible) continue;
    if (g.fish) {
      const k = min(1, (t - g.t0) / 0.7);
      g.o.position.y = 12 * (1 - k * k) + 0.35;
      g.o.rotation.set(0, t * 7, k * 6);
      if (k < 1) continue;
      g.fish = false;
      for (let i = 0; i < 9; i++) puff(c.x, 0.2, c.z, (rnd() - 0.5) * 4, 1 + rnd() * 2, (rnd() - 0.5) * 4, 0.14, 0.4);
      g.t0 = t - 9;
    }
    if (g.chute) {
      const k = min(1, (t - g.t0) / g.drop),
        y = 13 * (1 - k);
      g.o.position.y = y + 0.5;
      g.o.rotation.set(0, t, 0);
      g.chute.position.set(0.25 * sin(t * 2.2), y + 2.3, 0);
      g.chute.rotation.z = 0.14 * sin(t * 2.2);
      g.chute.scale.setScalar(k < 1 ? 1 : max(0.01, 1 - (t - g.t0 - g.drop) * 2));
      if (k < 1) continue;
      if (t - g.t0 > g.drop + 0.6) {
        g.remove(g.chute);
        g.chute = null;
        g.t0 = t - 9;
      }
    }
    const u = min(1, (t - g.t0) * 3),
      hop = u < 1 ? sin(u * PI) * 0.9 : 0;
    g.o.position.y = (GUNS[c.k] ? 0.52 : 0.12) + hop + 0.06 * sin(t * 2.6 + c.x);
    g.o.rotation.set(GUNS[c.k] ? -0.25 : 0, t * 1.1 + c.z, 0);
  }
  for (const [c, g] of loot)
    if (!live.has(c)) {
      drop3(g);
      loot.delete(c);
    }
}
// ---- the surprise of the match, as it looks ------------------------------------------------------------
export let black = 0;
let mist = 0,
  front = null;
function weather(s, t, dt, me, demo) {
  // a whiteout closes in to an arm's length and lifts again
  // somebody threw the switch: the lamps go out and you see a few steps
  black += ((isDark(s) && !demo ? 1 : 0) - black) * (1 - Math.exp(-5 * dt));
  const L = LOOK[look] || LOOK.day,
    want = !demo && twistOn(s, 'whiteout') ? 1 : 0;
  mist += (want - mist) * (1 - Math.exp(-1.6 * dt));
  if (REAL) Air.sky.kind = want ? 'blizzard' : look === 'dusk' ? 'snow' : 'breezy';
  if (black > 0.004) {
    const d = me ? cam.position.distanceTo(V2.set(me.x, 0.8, me.z)) : 12;
    scene.fog.near = L.near + (max(0.1, d - 2) - L.near) * black;
    scene.fog.far = L.far + (d + 9 - L.far) * black;
    scene.fog.color.set(L.fog).lerp(NIGHT, black);
  } else if (mist > 0.004) {
    const d = me ? cam.position.distanceTo(V2.set(me.x, 0.8, me.z)) : 12;
    scene.fog.near = L.near + (max(0.1, d - 3) - L.near) * mist;
    scene.fog.far = L.far + (d + 7 - L.far) * mist;
    scene.fog.color.set(L.fog).lerp(WHITE, mist * 0.75);
    if (me)
      for (let i = 0; i < 3; i++)
        puff(me.x + (rnd() - 0.5) * 16, rnd() * 4, me.z + (rnd() - 0.5) * 16, 11, -1 + rnd(), 3, 0.08 + rnd() * 0.16, 0.7, undefined, 0.4);
  } else if (mist > 0 || black > 0) {
    mist = black = 0;
    scene.fog.color.set(L.fog);
    scene.fog.near = L.near;
    scene.fog.far = L.far;
  }
  // the avalanche: a rolling wall of snow across one strip of the valley
  const on = !demo && twistOn(s, 'avalanche');
  if (on && !front) {
    front = new T.Group();
    for (let i = 0; i < 26; i++) {
      const o = stand(ballG, snowM, { cast: true });
      o.q = [rnd() * 3 - 1.5, ((i + 0.5) / 26 - 0.5) * BAND * 2, 0.9 + rnd() * 1.1, rnd() * 6];
      front.add(o);
    }
    track3(front);
  }
  if (!front) return;
  front.visible = on;
  if (!on) return;
  const a = slide(s);
  front.position.set(a.x, 0, a.z);
  for (const o of front.children) {
    const [x, z, r, p] = o.q;
    o.position.set(x + sin(t * 3 + p) * 0.5, r * 0.55 + 0.3 * abs(sin(t * 5 + p)), z);
    o.rotation.set(0, p, -a.d * t * 5);
    o.scale.setScalar(r);
  }
  if (abs(a.x) < 48)
    for (let i = 0; i < 9; i++)
      puff(
        a.x + rnd() * 2 * a.d,
        rnd() * 2.6,
        a.z + (rnd() - 0.5) * BAND * 2,
        a.d * (4 + rnd() * 6),
        1 + rnd() * 3,
        (rnd() - 0.5) * 3,
        0.4 + rnd() * 0.7,
        0.8,
        undefined,
        1,
      );
}
const WHITE = new T.Color('#f3f8fb'),
  NIGHT = new T.Color('#0a1d33');
// Where the pedestals stand: up out of the snow for the countdown, then away again.
export const lift = s => (s.wait > 0 ? 0.34 * min(1, max(0, (14.6 - s.wait) / 1.3)) : 0);
let sinkT = 9;
export function tick(s, t, dt, me, demo) {
  uT.value = t;
  denTick(s, t, dt, demo ? null : me);
  const Z = zone(s),
    k = 1 - Math.exp(-6 * dt);
  weather(s, t, dt, me, demo);
  uZ.value.set(Z.x, Z.z, uZ.value.z + (Z.r - uZ.value.z) * (abs(Z.r - uZ.value.z) > 12 ? 1 : k), Z.r < LAND.wide - 1 ? 1 : 0);
  wall.visible = Z.r < LAND.wide - 1 && Z.r > 0.05;
  goods(s, t, me, demo);
  campTick(s, t, dt, me, demo);
  sinkT = s.wait > 0 ? 0 : sinkT + dt;
  const up = s.wait > 0 ? lift(s) : 0.34 - sinkT * 0.5;
  peds.visible = up > -0.02;
  peds.position.y = up;
  for (const p of s.P) {
    if (!(p.y < 0.2) || p.dug || p.dead || p.out || p.frozen || s.wait > 0 || p.nest >= 0 || (me && !demo && hypot(p.x - me.x, p.z - me.z) > 60))
      continue;
    let m = moved.get(p.i);
    if (!m) moved.set(p.i, (m = { x: p.x, z: p.z }));
    const dx = p.x - m.x,
      dz = p.z - m.z,
      d = hypot(dx, dz);
    if (d < 0.62) continue;
    m.x = p.x;
    m.z = p.z;
    if (d > 2) continue;
    O.position.set(p.x - (dx / d) * 0.3, 0.014 + (pn % 7) * 0.0006, p.z - (dz / d) * 0.3);
    O.rotation.set(0, Math.atan2(dx, dz), 0);
    O.updateMatrix();
    prints.setMatrixAt((pn = (pn + 1) % PRINTS), O.matrix);
    // only the footprints that are new go to the graphics chip
    const A = prints.instanceMatrix,
      B = prints.geometry.attributes.born;
    B.array[pn] = t;
    A.addUpdateRange(pn * 16, 16);
    B.addUpdateRange(pn, 1);
    A.needsUpdate = B.needsUpdate = true;
  }
  O.rotation.set(0, 0, 0);
  if (LAND.wreck && rnd() < dt * 14)
    puff(
      -6.6 + (rnd() - 0.5) * 0.6,
      1.2,
      -13.6 + (rnd() - 0.5) * 0.6,
      0.5 + rnd() * 0.4,
      1.8 + rnd(),
      rnd() - 0.5,
      0.9 + rnd() * 0.7,
      2.6,
      SMOKE[(rnd() * 2) | 0],
      -0.3,
    );
  if (LAND.wreck && rnd() < dt * 16)
    puff(-6.9 + (rnd() - 0.5) * 0.7, 0.8, -13.4 + (rnd() - 0.5) * 0.5, 0, 1.6 + rnd(), 0, 0.35 + rnd() * 0.3, 0.4, FIRE[(rnd() * 2) | 0], -1);
  if (Z.r < LAND.wide - 1 && !demo && me) {
    const d = hypot(me.x - Z.x, me.z - Z.z);
    if (d > Z.r - 9)
      for (let i = 0; i < 2; i++) {
        const a = Math.atan2(me.z - Z.z, me.x - Z.x) + ((rnd() - 0.5) * 14) / max(4, Z.r),
          q = Z.r + 0.3 + rnd() * 5;
        puff(Z.x + cos(a) * q, rnd() * 3, Z.z + sin(a) * q, -sin(a) * 9, rnd(), cos(a) * 9, 0.16 + rnd() * 0.3, 0.5, undefined, 0.5);
      }
  }
  if (me && !demo) {
    V.set(me.x, 0.8 + max(0, me.y), me.z).project(cam);
    const w = renderer.domElement.width,
      h = renderer.domElement.height,
      near = low && cam.position.distanceTo(V2.set(me.x, 0.8 + max(0, me.y), me.z)) > 1.4; // behind the shoulder, and not through your own eyes
    uMe.value.set(
      ((V.x + 1) / 2) * w,
      ((V.y + 1) / 2) * h,
      h * (near ? 0.19 : 0.085),
      low && !near ? 0 : cam.position.distanceTo(V2.set(me.x, 0.8 + max(0, me.y), me.z)) + (near ? -0.5 : 0.9), // close up, only what stands between the camera and you: the camera itself keeps to your side of a wall, but branches are wider than trunks
    );
    view.sunAt = [me.x, 0, me.z - 2];
  } else {
    uMe.value.w = 0;
    view.sunAt = [0, 0, 0];
  }
}
const V = new T.Vector3(),
  V2 = new T.Vector3(),
  SMOKE = ['#2f3338', '#55595f'].map(C),
  FIRE = ['#ffb53a', '#f2541b'].map(C);
// ---- the little map in the corner ------------------------------------------------------------------------------
let base = null,
  baseOf = '';
const PAPER = {
    valley: '#eef6fa',
    harbor: '#b9e2f0',
    station: '#e6edf2',
    village: '#f1e9e2',
    village2: '#f1e9e2',
    harbor2: '#b9e2f0',
    station2: '#e6edf2',
    valley2: '#eef6fa',
  },
  ROOFS = { container: '#c8432b', hull: '#27415c', lab: '#ff7a2f', tunnel: '#7f93a3', inn: '#a8472c', stall: '#e09a26' };
export function chart(c, s, p, dots) {
  const { reach, trees, houses, wreck, size, core, thin, hides, rides, tops, id, lane, roads, piles } = LAND;
  if (baseOf !== id) {
    // as tall as the place needs, and no wider than it was
    baseOf = id;
    base = null;
    const q = size[1] / size[0];
    c.width = 172;
    c.height = Math.round(172 * q);
    c.style.height = Math.round(86 * q) + 'px';
    document.documentElement.style.setProperty('--mh', Math.round(86 * q) + 'px'); // what sits under it moves along
  }
  const x = c.getContext('2d'),
    w = c.width,
    h = c.height,
    k = min(w / size[0], h / size[1]),
    X = v => w / 2 + v * k,
    Y = v => h / 2 + v * k;
  if (!base) {
    base = document.createElement('canvas');
    base.width = w;
    base.height = h;
    const b = base.getContext('2d'),
      disc = (col, a, z, r) => {
        b.fillStyle = col;
        b.beginPath();
        b.arc(X(a), Y(z), r, 0, 7);
        b.fill();
      },
      box = (col, q, hu = q.hu, hw = q.hw) => {
        b.fillStyle = col;
        b.save();
        b.translate(X(q.x), Y(q.z));
        b.rotate(-q.a);
        b.fillRect(-hu * k, -hw * k, hu * 2 * k, hw * 2 * k);
        b.restore();
      };
    b.beginPath();
    for (let i = 0; i <= 90; i++) {
      const a = (i / 90) * 6.2832,
        r = reach(cos(a), sin(a));
      b.lineTo(X(cos(a) * r), Y(sin(a) * r));
    }
    b.fillStyle = PAPER[id];
    b.fill();
    for (const [a, z] of trees) disc('#4f8565', a, z, k * 0.95);
    if (wreck) disc('#8cc7e0', wreck.POND[0], wreck.POND[1], wreck.POND[2] * k);
    for (const [a, z, r] of thin) disc('#6db4d6', a, z, r * k);
    const path = (L, col, wide) => {
      b.strokeStyle = col;
      b.lineWidth = wide * k;
      b.lineCap = b.lineJoin = 'round';
      b.beginPath();
      L.forEach(q => b.lineTo(X(q[0]), Y(q[1])));
      b.stroke();
    };
    roads.forEach((q, i) => path(q, 'rgba(190,165,140,.55)', i ? 2 : 3.4));
    if (lane) path(lane.pts, '#7cc4e0', lane.half * 2);
    for (const q of piles) for (const [a, z] of stack(q)) disc('#8a5530', a, z, 0.9 * k);
    for (const q of hides) if (q[2] === 'hole') disc('#0c3a5c', q[0], q[1], 1.3 * k);
    for (const r of rides) {
      if (r.k === 'ladder') continue;
      b.strokeStyle = r.loop ? 'rgba(90,110,125,.45)' : '#0b2b3c';
      b.lineWidth = r.loop ? 3 * k : 2;
      b.beginPath();
      r.pts.forEach(q => b.lineTo(X(q[0]), Y(q[1])));
      b.stroke();
    }
    for (const q of houses) box(ROOFS[q.kind] || '#7a4a2a', q);
    for (const q of tops) if (q.plank) box('#c79a68', q, q.hu - 3, 0.6);
    if (wreck) {
      b.fillStyle = '#d8481e';
      b.save();
      b.translate(X(0.3), Y(0.1));
      b.rotate(0.46);
      b.fillRect(-6.5 * k, -1.8 * k, 5.4 * k, 3.6 * k);
      b.fillRect(1.6 * k, -1.8 * k, 5.4 * k, 3.6 * k);
      b.restore();
    } else for (const [a, z, r] of core) disc('#d8481e', a, z, r * k);
  }
  x.clearRect(0, 0, w, h);
  x.drawImage(base, 0, 0);
  const Z = zone(s);
  x.save();
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = 'rgba(42,110,170,.62)';
  x.beginPath();
  x.rect(0, 0, w, h);
  x.moveTo(X(Z.x) + max(0, Z.r * k), Y(Z.z));
  x.arc(X(Z.x), Y(Z.z), max(0, Z.r * k), 0, 7, true);
  x.fill('evenodd');
  x.restore();
  if (twistOf(s) === 'avalanche' && elapsed(s) > TWIST - 9 && elapsed(s) < TWIST + 10) {
    const a = slide(s);
    x.save();
    x.globalCompositeOperation = 'source-atop';
    x.fillStyle = 'rgba(216,50,30,.45)';
    x.fillRect(0, Y(a.z - BAND), w, BAND * 2 * k);
    x.fillStyle = '#fff';
    if (a.e > 0) x.fillRect(X(a.x) - 2, Y(a.z - BAND), 5, BAND * 2 * k);
    x.restore();
  }
  if ((Z.next !== null && Z.to.r > 0) || Z.moving) {
    x.strokeStyle = '#0b2b3c';
    x.lineWidth = w * 0.016;
    x.setLineDash([w * 0.03, w * 0.025]);
    x.beginPath();
    x.arc(X(Z.to.x), Y(Z.to.z), max(0.5, Z.to.r * k), 0, 7);
    x.stroke();
    x.setLineDash([]);
  }
  for (const [a, b, col, big] of dots) {
    x.fillStyle = col;
    x.beginPath();
    x.arc(X(a), Y(b), w * (big ? 0.055 : 0.03), 0, 7);
    x.fill();
    if (big) {
      x.strokeStyle = '#0b2b3c';
      x.lineWidth = w * 0.02;
      x.stroke();
    }
  }
  if (p) {
    x.save();
    x.translate(X(p.x), Y(p.z));
    x.rotate(-p.yaw + PI);
    x.fillStyle = '#ffc51f';
    x.strokeStyle = '#0b2b3c';
    x.lineWidth = w * 0.02;
    x.beginPath();
    x.moveTo(0, -w * 0.062);
    x.lineTo(w * 0.045, w * 0.045);
    x.lineTo(-w * 0.045, w * 0.045);
    x.closePath();
    x.stroke();
    x.fill();
    x.restore();
  }
}

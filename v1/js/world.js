import * as T from 'three';
import { story, real, tune, inkOn, uPx, U, madeOf, scenic } from './look.js';
import * as Air from './air.js';
import { lite, tooMuch } from './frail.js';
import { develop, lens, use as film } from './film.js';
import { tex, pic, textures } from './assets.js';
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { reach, rocksOf, OWN } from './sim.js';
import { MAPS, RULES } from './config.js';
import { stand, track3, drop3, setHome, gather, quality, dim } from './batch.js';

const SKY = {
  day: { sun: [0.55, 0.52, 0.45], c: '#fff1dc', i: 3.6, env: 1.0, lit: 0.95, amb: '#dce8ea', water: '#06303f', shelf: '#2fb3bd' },
  dusk: { sun: [0.8, 0.3, -0.35], c: '#ffb27a', i: 3.8, env: 1.0, lit: 0.64, amb: '#ddd9e4', water: '#0b2434', shelf: '#3a9fb0' },
  night: { sun: [-0.4, 0.75, 0.6], c: '#a9c8ff', i: 1.5, env: 1.5, lit: 0.34, amb: '#93c0f4', water: '#0b3348', shelf: '#27b3a8' },
};
const ENV = { day: 1, dusk: 1, night: real ? 1.3 : 1.5 }; // the photographs' own brightness, which scenes set their light against
if (real)
  // Testburg's times of day: the sun that throws the shadows is the one you see in the sky
  Object.assign(SKY, {
    day: { sun: Air.TIMES.day.sun, c: '#fff3dc', i: 3.7, env: 1, lit: 1, amb: '#e6f4ff', water: '#0a5b8f', shelf: '#38d0e6' },
    dusk: { sun: Air.TIMES.dusk.sun, c: '#ffc98a', i: 4.7, env: 1, lit: 0.8, amb: '#f0c6b4', water: '#2f4f86', shelf: '#5fb0c8' },
    night: { sun: Air.TIMES.night.sun, c: '#a9c8ff', i: 1.6, env: 1.3, lit: 0.4, amb: '#8fbcf5', water: '#0a3558', shelf: '#2cc0b8' },
  });
else if (story)
  Object.assign(SKY, {
    day: { sun: [-0.5, 0.62, 0.5], c: '#fff3dc', i: 3.7, env: 1, lit: 0.95, amb: '#e6f4ff', water: '#0a5b8f', shelf: '#38d0e6' },
    dusk: { sun: [-0.85, 0.46, 0.38], c: '#ffd49c', i: 4.6, env: 1, lit: 0.8, amb: '#ffd0ae', water: '#41539a', shelf: '#7ab4cc' },
    night: { sun: [-0.4, 0.75, 0.6], c: '#a9c8ff', i: 1.5, env: 1.5, lit: 0.4, amb: '#8fbcf5', water: '#0a3558', shelf: '#2cc0b8' },
  });
let TILE = 20;
export const setTile = n => {
  TILE = n;
}; // metres of ice one picture covers
const canvas = document.getElementById('view');
export const phone = matchMedia('(pointer:coarse)').matches;
export const renderer = new T.WebGLRenderer({ canvas, antialias: !real, // the real look smooths its edges in js/film.js, and twice would cost a phone its memory
  powerPreference: 'high-performance' });
const R = renderer;
R.toneMapping = story ? T.NoToneMapping : T.ACESFilmicToneMapping; // painted colours go to the screen as they are
R.toneMappingExposure = 0.95;
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFShadowMap;
R.shadowMap.autoUpdate = false;
export const scene = new T.Scene();
export const deck = new T.Group();
scene.add(deck);
setHome(deck); // everything standing on the ice bobs with it
export const cam = new T.PerspectiveCamera(50, 1, 0.3, 900);
scene.fog = new T.Fog('#dfeaf1', 1e5, 2e5);
const sun = new T.DirectionalLight();
sun.castShadow = true;
sun.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.03;
sun.shadow.radius = 3;
Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 5, far: 70 });
scene.add(sun, sun.target);

export function sunReach(r) {
  const c = sun.shadow.camera;
  c.left = c.bottom = -r;
  c.right = c.top = r;
  c.updateProjectionMatrix();
} // how far out from the middle shadows are drawn
const iceC = tex('ice_c', 1),
  iceD = tex('ice_d'),
  iceN = tex('ice_n'),
  watN = tex('water_n');

// ---- materials ------------------------------------------------------------
const topMat = new T.MeshStandardMaterial({
  map: iceC,
  roughnessMap: iceD,
  normalMap: iceN,
  normalScale: new T.Vector2(0.7, 0.7),
  roughness: 1,
  transparent: true,
});
const trk = document.createElement('canvas');
trk.width = trk.height = 512;
const tk = trk.getContext('2d');
tk.fillStyle = '#000';
tk.fillRect(0, 0, 512, 512);
tk.lineCap = 'round';
const trkT = new T.CanvasTexture(trk);
trkT.generateMipmaps = false;
trkT.minFilter = T.LinearFilter;
let trkN = 0,
  trkD = false;
export function track(x0, z0, x1, z1, w = 0.5, a = 0.1) {
  // slides scuff the ice and stay visible for the round
  const f = v => (v / TILE + 0.5) * 512;
  tk.strokeStyle = `rgba(255,255,255,${a})`;
  for (const [o, k] of [
    [0, w],
    [w * 0.28, 0.05],
    [-w * 0.22, 0.04],
  ]) {
    const l = Math.hypot(x1 - x0, z1 - z0) || 1,
      nx = (-(z1 - z0) / l) * o,
      nz = ((x1 - x0) / l) * o;
    tk.lineWidth = (k / TILE) * 512;
    tk.beginPath();
    tk.moveTo(f(x0 + nx), f(z0 + nz));
    tk.lineTo(f(x1 + nx), f(z1 + nz));
    tk.stroke();
  }
  trkD = true;
}
export function clearTracks() {
  tk.fillStyle = '#000';
  tk.fillRect(0, 0, 512, 512);
  trkD = true;
}
topMat.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float rimA; varying float vRim;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\n vRim = rimA;');
  s.uniforms.uTrk = { value: trkT };
  s.uniforms.uAmb = wu.amb;
  s.fragmentShader = s.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform sampler2D uTrk; uniform vec3 uAmb; varying float vRim;')
    .replace(
      '#include <map_fragment>',
      `#include <map_fragment>
      float sn = texture2D(roughnessMap, vRoughnessMapUv).b, scuff = texture2D(uTrk, vMapUv).r; vec4 fine = texture2D(map, vMapUv * 7.3);
      diffuseColor.rgb *= .86 + .32 * fine.g;${real ? ' diffuseColor.rgb = mix(vec3(.72, 1.02, 1.12) * diffuseColor.rgb, diffuseColor.rgb, smoothstep(.45, .9, sn));' : ''} diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .83, .89), scuff * .8);
      diffuseColor.a = mix(.72, 1., max(max(sn, scuff), smoothstep(0., .75, vRim)));`,
    )
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .62, scuff);')
    // The ice fills most of the screen, so it is lit by hand: sun with a soft shadow, one look at the sky, and even light from above.
    .replace(
      '#include <lights_physical_fragment>',
      `vec3 vw = normalize(vViewPosition); float nv = clamp(dot(normal, vw), 0., 1.), lit = 1.;
      #ifdef USE_SHADOWMAP
      { DirectionalLightShadow q = directionalLightShadows[0]; vec4 c = vDirectionalShadowCoord[0]; c.xyz /= c.w; c.z += q.shadowBias; if (c.x > 0. && c.x < 1. && c.y > 0. && c.y < 1. && c.z < 1.) { vec2 o = q.shadowRadius / q.shadowMapSize * .55; lit = (texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(-.94, -.35), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(.35, -.94), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(.94, .35), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(-.35, .94), c.z) + texture2DCompare(directionalShadowMap[0], c.xy, c.z)) * .2; } }
      #endif
      #if NUM_DIR_LIGHTS > 0
      vec3 ld = directionalLights[0].direction, hv = normalize(ld + vw); float nl = max(dot(normal, ld), 0.) * lit, nh = max(dot(normal, hv), 0.), ro = clamp(roughnessFactor, .06, 1.), a2 = ro * ro * ro * ro, dn = nh * nh * (a2 - 1.) + 1.;
      vec4 rr = ro * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a4 = min(rr.x * rr.x, exp2(-9.28 * nv)) * rr.x + rr.y, fr = .04 * (-1.04 * a4 + rr.z) + 1.04 * a4 + rr.w;
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb * mix(.6, 1., lit); reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.directSpecular = directionalLights[0].color * nl * min(.04 * a2 / (3.1416 * dn * dn) * .25 / max(mix(ro, 1., nv) * .5, .05), 4.);
      #ifdef ENVMAP_TYPE_CUBE_UV
      reflectedLight.indirectSpecular = textureCubeUV(envMap, inverseTransformDirection(normalize(mix(reflect(-vw, normal), normal, ro * ro)), viewMatrix), ro).rgb * envMapIntensity * fr;
      #endif
      #endif`,
    )
    .replace('#include <lights_fragment_begin>', '')
    .replace('#include <lights_fragment_maps>', '')
    .replace('#include <lights_fragment_end>', '')
    .replace(
      '#include <opaque_fragment>',
      `vec2 cell = floor(vMapUv * 2300.); float hh = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453); vec3 vd = normalize(vViewPosition);
      float glint = step(.988, fract(hh * 17. + dot(vd, vec3(5., 9., 3.)))) * smoothstep(.25, .9, sn) * smoothstep(30., 9., vViewPosition.z); outgoingLight += vec3(1.1, 1.15, 1.2) * glint;
      #include <opaque_fragment>`,
    );
};
const deepMat = new T.MeshBasicMaterial({ map: iceC }),
  DEEP = new T.Color('#4c8ea0'); // the dark layer far down in the ice: seen dimly, so it needs no lighting of its own
const sideMat = madeOf(new T.MeshStandardMaterial({
  vertexColors: true,
  normalMap: iceN,
  normalScale: new T.Vector2(1.6, 1.6),
  roughness: 0.32,
  emissive: '#0a4a5c',
  emissiveIntensity: 0.5,
  side: T.DoubleSide,
}));
const rockMat = madeOf(new T.MeshStandardMaterial({
  color: '#a9dbe8',
  normalMap: iceN,
  normalScale: new T.Vector2(1.4, 1.4),
  roughness: 0.16,
  emissive: '#0d5468',
  emissiveIntensity: 0.35,
  flatShading: false,
}));
const wu = {
  amb: { value: new T.Color() },
  t: { value: 0 },
  shelf: { value: new T.Color() },
  R: { value: 7 },
  hole: { value: 0 },
  sq: { value: 0 },
  own: { value: Array.from({ length: 8 }, () => new T.Vector2()) },
  on: { value: 0 },
  rip: { value: Array.from({ length: 4 }, () => new T.Vector4(0, 0, -99, 0)) },
};
const waterMat = scenic(new T.MeshStandardMaterial({
  roughness: 0.07,
  metalness: 0,
  normalMap: watN,
  transparent: true,
  normalScale: new T.Vector2(0.55, 0.55),
}));
waterMat.onBeforeCompile = s => {
  s.fragmentShader = s.fragmentShader.replace(
    '#include <roughnessmap_fragment>',
    '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));',
  );
  Object.assign(s.uniforms, {
    uT: wu.t,
    uShelf: wu.shelf,
    uR: wu.R,
    uHole: wu.hole,
    uSq: wu.sq,
    uOwn: wu.own,
    uRip: wu.rip,
    uRipOn: wu.on,
    uAmb: wu.amb,
  });
  s.vertexShader = s.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec2 vW;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\n vW = position.xz;');
  s.fragmentShader = s.fragmentShader
    .replace(
      '#include <common>',
      '#include <common>\nvarying vec2 vW; uniform float uT,uR,uHole,uSq; uniform vec2 uOwn[8]; uniform vec3 uShelf; uniform vec4 uRip[4]; uniform float uRipOn; uniform vec3 uAmb;',
    )
    .replace(
      '#include <map_fragment>',
      `float r = length(vW); vec2 d = vW / max(r, .001);
      float e = uSq > 4.5 ? 1.02 + .06 * ((d.y*d.y-d.x*d.x)*(d.y*d.y-d.x*d.x) - 4.*d.x*d.x*d.y*d.y) + .32 * (d.y*d.y-d.x*d.x)*d.x*d.y + .05 * (d.y*d.y-d.x*d.x) : uSq > 3.5 ? 1. / sqrt(sqrt(d.x*d.x*d.x*d.x / .4096 + d.y*d.y*d.y*d.y / 2.0736)) : uSq > 2.5 ? 1. + .2 * (d.y*d.y-d.x*d.x) : uSq > 1.5 ? .98 + .13 * (4.*d.y*d.y*d.y - 3.*d.y) : uSq > .5 ? min(.88 / max(abs(d.x), abs(d.y)), 1.12) : 1.;
      if (uSq > 5.5) { e = 0.; vec2 cs = vec2(1., 0.); for (int i = 0; i < 8; i++) { e += dot(uOwn[i], cs); cs = vec2(cs.x*d.x - cs.y*d.y, cs.y*d.x + cs.x*d.y); } }
      float q = max(r - uR * e, uHole > .01 ? uHole - r : -1.); if (q < -.22) discard;
      diffuseColor.rgb = mix(diffuseColor.rgb, uShelf, exp(-max(q, 0.) * 2.3) * .46 + exp(-max(q, 0.) * .5) * .05);
      vec2 fo = texture2D(normalMap, vW * .55 + uT * vec2(.02, -.014)).xy + texture2D(normalMap, vW * 1.3 - uT * vec2(.03, .02)).xy; float lap = .5 + .5 * sin(uT * .9 + d.x * 3. + d.y * 5.);
      float foam = smoothstep(.34 + .16 * lap, .0, q) * smoothstep(.93, 1.12, fo.x) * .8 + smoothstep(.05, .0, abs(q - .03)) * .35; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .94, .96), clamp(foam, 0., 1.));
      ${
        real
          ? `{ // light bent by the waves, dancing over the shelf of ice under the rim
        vec2 cb = (texture2D(uWarp, vW * .07 + uT * .012).rg - .5) * .5; float c1 = abs(texture2D(uWarp, vW * .23 + cb + uT * vec2(.016, .011)).b - .47), c2 = abs(texture2D(uWarp, vW * .283 - cb - uT * vec2(.013, .017)).b - .47);
        diffuseColor.rgb += vec3(.35, .8, .8) * smoothstep(.055, .0, max(c1, c2)) * exp(-max(q, 0.) * .9) * step(0., q) * uAmb; }`
          : ''
      }
      diffuseColor.a = 1. - smoothstep(34., 120., r);`,
    )
    .replace(
      '#include <normal_fragment_maps>',
      `vec2 a1 = texture2D(normalMap, vW * .085 + uT * vec2(.012, .017)).xy + texture2D(normalMap, vW * .19 - uT * vec2(.021, .009)).xy + texture2D(normalMap, vW * .021 + uT * vec2(-.004, .006)).xy - 1.5;
      float far = 1. / (1. + r * .045); vec2 wv = a1 * .5 * far; float sw = sin(vW.x * .35 + uT * .7) * .02 + sin(vW.y * .27 - uT * .55 + vW.x * .1) * .02; wv += sw * far;
      if (uRipOn > .5) for (int i = 0; i < 4; i++) { float w = uT - uRip[i].z; if (w < 4.) { vec2 rd = vW - uRip[i].xy; float rl = length(rd), rk = rl - w * 1.9; wv += rd / max(rl, .01) * cos(rk * 8.) * exp(-rk * rk * 2.2 - w * 1.1) * .55; } }
      vec3 wn = normalize(vec3(wv.x, 1., wv.y)); normal = normalize((viewMatrix * vec4(wn, 0.)).xyz);`,
    )
    // Water only needs three things: its own colour, one look at the sky, and the glint of the sun.
    .replace(
      '#include <lights_physical_fragment>',
      `vec3 vd = normalize(vViewPosition), ld = directionalLights[0].direction, hv = normalize(ld + vd); float nv = clamp(dot(normal, vd), 0., 1.), nl = max(dot(normal, ld), 0.), nh = max(dot(normal, hv), 0.);
      vec3 sky = vec3(.5);
      #ifdef ENVMAP_TYPE_CUBE_UV
      sky = textureCubeUV(envMap, inverseTransformDirection(reflect(-vd, normal), viewMatrix), roughnessFactor).rgb * envMapIntensity;
      #endif
      float fr = .04 + .9 * pow(1. - nv, 5.), a2 = max(pow(roughnessFactor, 4.), 1e-5), dn = nh * nh * (a2 - 1.) + 1.;
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`,
    )
    .replace('#include <lights_fragment_begin>', '')
    .replace('#include <lights_fragment_maps>', '')
    .replace('#include <lights_fragment_end>', '');
};
const water = new T.Mesh(new T.RingGeometry(0, 200, 96, 24).rotateX(-Math.PI / 2), waterMat);
water.position.y = -0.42;
water.receiveShadow = false;
water.renderOrder = -1;
scene.add(water);

// ---- floe -----------------------------------------------------------------
const h1 = x => {
  const s = Math.sin(x * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
const rag = th => 0.012 * Math.sin(th * 9 + 1) + 0.01 * Math.sin(th * 23 + 4) + 0.007 * Math.sin(th * 51);
// A full circle meets itself at angle 0. Its two ends share one normal there, so the light doesn't jump.
function seam(g, n, rows) {
  const N = g.attributes.normal,
    v = new T.Vector3(),
    q = new T.Vector3();
  for (let j = 0; j < rows; j++) {
    const a = j * n,
      b = a + n - 1;
    v.fromBufferAttribute(N, a).add(q.fromBufferAttribute(N, b)).normalize();
    N.setXYZ(a, v.x, v.y, v.z);
    N.setXYZ(b, v.x, v.y, v.z);
  }
}
function strip(shape, r0, r1, a0, a1, hole, full) {
  // slab of ice between two radii and two angles
  const na = Math.max(3, Math.ceil((a1 - a0) * 30)),
    nr = Math.max(1, Math.ceil((r1 - r0) / 0.6)),
    P = [],
    U = [],
    E = [], // 1 at the rim, 0 a step or two in: there the ice is solid, or the wall behind it shows through as a second edge
    I = [];
  const rad = (r, th, ed) => (r === hole ? r : r * reach(shape, Math.cos(th), Math.sin(th))) * (1 + (ed ? rag(th) : 0));
  for (let j = 0; j <= nr; j++)
    for (let i = 0; i <= na; i++) {
      const th = a0 + ((a1 - a0) * i) / na,
        r = rad(r0 + ((r1 - r0) * j) / nr, th, j === nr || (j === 0 && r0 > 0)),
        x = Math.cos(th) * r,
        z = Math.sin(th) * r;
      P.push(x, j === nr || (j === 0 && r0 > 0) ? -0.03 : 0, z);
      U.push(x / TILE + 0.5, -z / TILE + 0.5);
      E.push(Math.max(0, 1 - (nr - j) / 4, r0 > 0 ? 1 - j / 4 : 0));
      if (j < nr && i < na) {
        const a = j * (na + 1) + i,
          b = a + na + 1;
        I.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  const top = new T.BufferGeometry();
  top.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  top.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
  top.setAttribute('rimA', new T.Float32BufferAttribute(E, 1));
  top.setIndex(I);
  top.computeVertexNormals();
  if (full) seam(top, na + 1, nr + 1);
  const p = [],
    u = [],
    c = [],
    id = [];
  const wall = pts => {
    const L = [0, -0.09, -0.3, -0.55, -1.1],
      base = p.length / 3,
      n = pts.length;
    L.forEach((y, k) =>
      pts.forEach(([x, z, ox, oz, s], i) => {
        const j = k ? (h1(i * 7.3 + k * 3.1 + s) - 0.45) * 0.13 + (k > 2 ? 0.22 * (k - 2) : 0) : 0;
        p.push(x + ox * j, y - 0.03, z + oz * j);
        u.push(i * 0.05, y * 0.4);
        const w = [0.95, 0.72, 0.42, 0.3, 0.2][k];
        c.push(w * 0.62, w * 0.93, w);
        if (k && i < n - 1) {
          const a = base + (k - 1) * n + i,
            b = a + n;
          id.push(a, a + 1, b, b, a + 1, b + 1);
        }
      }),
    );
  };
  // every second point lies halfway along the edge of the top, not on the curve: off it, slivers of sea showed between the two
  const arc = (r, s) =>
    Array.from({ length: na * 2 + 1 }, (_, i) => {
      const th = a0 + ((a1 - a0) * i) / na / 2,
        at = n => {
          const t = a0 + ((a1 - a0) * n) / na,
            q = rad(r, t, true);
          return [Math.cos(t) * q, Math.sin(t) * q];
        },
        A = at(i >> 1),
        B = i % 2 ? at((i >> 1) + 1) : A;
      return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, s * Math.cos(th), s * Math.sin(th), i === na * 2 && full ? -i * 7.3 : 0];
    });
  wall(arc(r1, 1));
  if (r0 > 0) wall(arc(r0, -1));
  if (!full)
    for (const th of [a0, a1]) {
      const n = 6;
      wall(
        Array.from({ length: n }, (_, i) => {
          const r = rad(r0 + ((r1 - r0) * i) / (n - 1), th, i === 0 || i === n - 1);
          return [Math.cos(th) * r, Math.sin(th) * r, 0, 0, 0];
        }),
      );
    }
  const side = new T.BufferGeometry();
  side.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  side.setAttribute('uv', new T.Float32BufferAttribute(u, 2));
  side.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  side.setIndex(id);
  side.computeVertexNormals();
  if (full) seam(side, na * 2 + 1, 5);
  const g = new T.Group(),
    t = new T.Mesh(top, topMat),
    s = new T.Mesh(side, sideMat);
  t.receiveShadow = true;
  g.add(t, s);
  if (full) {
    const d = new T.Mesh(top, deepMat);
    d.position.y = -2.2;
    if (!(r0 > 0)) d.scale.set(1.3, 1, 1.3); // runs on out under the sea, so its own edge never shows through the ice
    g.add(d);
  }
  return g;
}
const free = g => {
  g.parent?.remove(g);
  g.traverse(o => o.geometry?.dispose());
};
let floe,
  rocks = [],
  warn,
  map = MAPS[0],
  curR = 7,
  chunks = [],
  curSky;
function rockMesh(k) {
  const g = new T.IcosahedronGeometry(1, 5),
    p = g.attributes.position,
    v = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = Math.sin(v.x * 4 + k.x * 5) * Math.sin(v.y * 5 + 1) * Math.sin(v.z * 4 + k.z * 3),
      f = Math.round((v.x * 0.7 + v.y + v.z * 0.5) * 3) / 3;
    const s = 1 + n * 0.16 + (f - (v.x * 0.7 + v.y + v.z * 0.5)) * 0.22;
    p.setXYZ(i, v.x * s * k.r, Math.max(-0.1, v.y * s * k.r * 1.25 + 0.1), v.z * s * k.r);
  }
  g.computeVertexNormals();
  const m = new T.Mesh(g, rockMat);
  m.position.set(k.x, 0, k.z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export function buildFloe(mapIx, R0, r, breaking) {
  showCracks(0);
  const old = curR,
    was = map;
  map = MAPS[mapIx];
  curR = r;
  if (floe) free(floe);
  floe = strip(map.shape, map.hole, r, 0, Math.PI * 2, map.hole, true);
  deck.add(floe);
  if (!breaking) clearTracks();
  rocks.forEach(m => {
    deck.remove(m);
    m.geometry.dispose();
  });
  rocks = rocksOf(map, R0, r).map(rockMesh);
  rocks.forEach(m => deck.add(m));
  if (breaking && was === map && old > r + 0.01) {
    let a = Math.random();
    const end = a + Math.PI * 2;
    while (a < end - 0.05) {
      let b = Math.min(end, a + 0.32 + Math.random() * 0.4);
      if (end - b < 0.2) b = end;
      const g = strip(map.shape, r, old, a, b, map.hole, false),
        m = (a + b) / 2;
      scene.add(g);
      chunks.push({
        g,
        t: -Math.random() * 0.25,
        dx: Math.cos(m),
        dz: Math.sin(m),
        s: 0.5 + Math.random() * 0.7,
        rx: Math.random() - 0.5,
        rz: Math.random() - 0.5,
        px: Math.cos(m) * r,
        pz: Math.sin(m) * r,
      });
      a = b;
    }
  }
  wu.R.value = r;
  wu.hole.value = map.hole;
  wu.sq.value = { circle: 0, square: 1, trefoil: 2, waist: 3, rink: 4, claw: 5 }[map.shape] ?? 6;
  OWN[map.shape]?.forEach(([a, b], i) => wu.own.value[i].set(a, b));
  if (!hidden) setSky(map.sky);
}
// The ice that goes next: cracks creep in from the edge while the clock runs, and the strip reddens as time runs out.
const crackMat = new T.MeshBasicMaterial({
    color: '#0d5279',
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    toneMapped: false,
    side: T.DoubleSide,
  }),
  bandMat = new T.MeshBasicMaterial({ color: '#ff4a2e', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: T.DoubleSide });
let cracks = null,
  band = null,
  crackK = '';
export function showCracks(r) {
  const k = r ? [r, curR, map.id].join() : '';
  if (k === crackK) return;
  crackK = k;
  for (const m of [cracks, band])
    if (m) {
      deck.remove(m);
      m.geometry.dispose();
    }
  cracks = band = null;
  if (!r || curR - r < 0.05) return;
  const at = (a, u) => (r + (curR - 0.03 - r) * u) * reach(map.shape, Math.cos(a), Math.sin(a)),
    geo = (P, I, mat, y, o) => {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
      g.setIndex(I);
      const m = new T.Mesh(g, mat);
      m.position.y = y;
      m.renderOrder = o;
      m.frustumCulled = false;
      deck.add(m);
      return m;
    };
  // jagged lines from the rim to the dashed ring, laid out step by step so that all of them grow at once
  const N = 30,
    S = 5,
    L = Array.from({ length: N }, (_, n) => {
      let a = ((n + Math.random() * 0.7) / N) * Math.PI * 2;
      const len = 0.7 + Math.random() * 0.3;
      return Array.from({ length: S + 1 }, (_, i) => {
        if (i) a += (Math.random() - 0.5) * 0.15;
        return [a, 1 - (i / S) * len, 0.085 * (1 - i / (S + 1.2))];
      });
    }),
    P = [],
    I = [];
  for (let i = 0; i < S; i++)
    for (const l of L) {
      const b = P.length / 3;
      for (const [a, u, w] of [l[i], l[i + 1]])
        for (const s of [-1, 1]) {
          const d = at(a, u),
            q = a + (s * w) / d;
          P.push(Math.cos(q) * d, 0, Math.sin(q) * d);
        }
      I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    }
  cracks = geo(P, I, crackMat, 0.011, 2);
  const Q = [],
    J = [],
    n = 120;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    for (const u of [0, 1]) {
      const d = at(a, u);
      Q.push(Math.cos(a) * d, 0, Math.sin(a) * d);
    }
    if (i < n) J.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  band = geo(Q, J, bandMat, 0.008, 1);
}
// p: how far along the turn is, 0 to 1
export function crackAt(p, t = 0) {
  if (!cracks) return;
  const n = cracks.geometry.index.count;
  cracks.geometry.setDrawRange(0, Math.ceil((0.3 + 0.7 * Math.min(1, p)) * (n / 6)) * 6);
  const k = Math.max(0, (p - 0.55) / 0.45);
  bandMat.opacity = 0.1 + 0.24 * k * (0.75 + 0.25 * Math.sin(t * (5 + 5 * k)));
}
const warnMat = new T.MeshBasicMaterial({ color: '#ff5a36', transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false });
export function showWarn(r) {
  if (warn) {
    deck.remove(warn);
    warn.geometry.dispose();
    warn = null;
  }
  if (!r) return;
  const P = [],
    I = [],
    n = 150;
  for (let i = 0; i < n; i++) {
    const b = P.length / 3;
    for (const q of [0, 0.55])
      for (const w of [-0.03, 0.03]) {
        const th = ((i + q) / n) * 2 * Math.PI,
          k = r * reach(map.shape, Math.cos(th), Math.sin(th)) + w * 0.8;
        P.push(Math.cos(th) * k, 0.012, Math.sin(th) * k);
      }
    I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setIndex(I);
  warn = new T.Mesh(g, warnMat);
  warnMat.side = T.DoubleSide;
  warn.renderOrder = 3;
  deck.add(warn);
}
const pm = new T.PMREMGenerator(R),
  skies = {};
let skyId = 'day';
export const skyNow = () => skyId;
export let skyReady = Promise.resolve();
export function setSky(id) {
  if (id === curSky) return;
  curSky = skyId = id;
  const s = SKY[id];
  sun.color.set(s.c);
  sun.intensity = s.i;
  sun.position
    .set(...s.sun)
    .normalize()
    .multiplyScalar(36);
  waterMat.color.set(s.water);
  wu.shelf.value.set(s.shelf);
  wu.amb.value.set(s.amb).multiplyScalar(s.lit);
  deepMat.color.copy(DEEP).multiplyScalar(s.lit);
  dim(s.lit * 0.8);
  scene.environmentIntensity = s.env;
  const use = k => {
    if (curSky !== id) return;
    if (!foggy) scene.background = view.bg || k.t;
    scene.environment = k.e;
  };
  if (real) {
    // no photograph: the sky is painted afresh every picture, with clouds that move
    scene.background = view.bg || null;
    scene.environment = Air.hour(id);
    return;
  }
  if (skies[id]) return use(skies[id]);
  if (!scene.background) scene.background = new T.Color('#8fb4d0');
  return (skyReady = pic(id).then(im => {
    const t = new T.Texture(im);
    t.needsUpdate = true;
    t.mapping = T.EquirectangularReflectionMapping;
    t.colorSpace = T.SRGBColorSpace;
    skies[id] = { t, e: pm.fromEquirectangular(t).texture };
    use(skies[id]);
  }));
}

// ---- drifting ice and nearby bergs -------------------------------------------
const seedR = (() => {
  let s = 7;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
})();
{
  const g = new T.IcosahedronGeometry(1, 1),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      s = 1 + 0.22 * Math.sin(x * 5 + 1) * Math.sin(z * 4) + 0.12 * Math.sin(y * 9 + x * 6);
    p.setXYZ(i, x * s, Math.min(y * 0.5, 0.34) * s, z * s);
  }
  g.computeVertexNormals();
  const m = madeOf(new T.MeshStandardMaterial({
    color: '#dff0f6',
    normalMap: iceN,
    normalScale: new T.Vector2(1.2, 1.2),
    roughness: 0.4,
    emissive: '#1b6a7c',
    emissiveIntensity: 0.22,
  }), .8);
  m.onBeforeCompile = s => {
    s.uniforms.uT = wu.t;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uT;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n#ifdef USE_INSTANCING\n transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;\n#endif',
      );
  };
  const n = phone ? 80 : 130,
    im = new T.InstancedMesh(g, m, n),
    o = new T.Object3D();
  for (let i = 0; i < n; i++) {
    const a = seedR() * 6.283,
      r = 13.5 + Math.pow(seedR(), 1.5) * 50,
      s = 0.12 + Math.pow(seedR(), 3) * 1.1;
    o.position.set(Math.cos(a) * r, -0.44, Math.sin(a) * r);
    o.scale.set(s, s * (0.6 + seedR() * 0.6), s * (0.6 + seedR() * 0.7));
    o.rotation.y = seedR() * 6;
    o.updateMatrix();
    im.setMatrixAt(i, o.matrix);
  }
  im.frustumCulled = false;
  scene.add(im);
}
{
  const m = madeOf(new T.MeshStandardMaterial({ vertexColors: true, normalMap: iceN, normalScale: new T.Vector2(1.5, 1.5), roughness: 0.5 }), 3),
    cA = new T.Color('#1f8ea0'),
    cB = new T.Color('#9fd3e6'),
    cC = new T.Color('#f3f8fb'),
    c = new T.Color();
  for (let b = 0; b < 6; b++) {
    let g = new T.IcosahedronGeometry(1, phone ? 13 : 20);
    g.deleteAttribute('uv');
    g.deleteAttribute('normal');
    g = mergeVertices(g, 1e-4);
    const p = g.attributes.position,
      col = [],
      k = b * 3.7,
      v = new T.Vector3(),
      uv = new T.BufferAttribute(new Float32Array(p.count * 2), 2);
    g.setAttribute('uv', uv);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      let h = 0,
        a = 1,
        f = 1.7;
      for (let q = 0; q < 5; q++) {
        h += a * (1 - Math.abs(Math.sin(v.x * f + k + q) * Math.cos(v.z * f * 1.1 + k * 2 - q) + 0.5 * Math.sin(v.y * f * 1.4 + q + k)));
        a *= 0.5;
        f *= 2.03;
      }
      const s = 0.62 + 0.34 * h,
        tall = 0.75 + 0.75 * Math.max(0, Math.sin(v.x * 1.9 + k) * 0.6 + 0.5),
        y = v.y > 0 ? v.y * s * tall : v.y * 0.03;
      p.setXYZ(i, v.x * s, y, v.z * s);
      const l = Math.round(y * 9 + Math.sin(v.x * 3) * 0.7) % 2 ? 0.06 : 0;
      c.copy(cA)
        .lerp(cB, T.MathUtils.smoothstep(y, -0.02, 0.05))
        .lerp(cC, T.MathUtils.smoothstep(y, 0.05, 0.3) - l);
      col.push(c.r, c.g, c.b);
      uv.setXY(i, v.x * s * 1.2 + v.z, y * 1.2);
    }
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    const a = (b / 6) * 6.283 + seedR() * 0.7,
      r = 62 + seedR() * 55,
      s = 5 + seedR() * 7,
      x = new T.Mesh(g, m);
    x.position.set(Math.cos(a) * r, -0.7, Math.sin(a) * r);
    x.scale.set(s, s * (0.7 + seedR() * 0.5), s);
    x.rotation.y = seedR() * 6;
    scene.add(x);
  }
}
// ---- soft contact shadows, power-ups and bumpers -------------------------------
const blobT = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d'),
    g = x.createRadialGradient(32, 32, 2, 32, 32, 31);
  g.addColorStop(0, 'rgba(2,16,26,.75)');
  g.addColorStop(0.45, 'rgba(2,16,26,.36)');
  g.addColorStop(1, 'rgba(2,16,26,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
})();
const blobM = new T.MeshBasicMaterial({ map: blobT, transparent: true, depthWrite: false, toneMapped: false }),
  blobG = new T.PlaneGeometry(1.25, 1.25).rotateX(-Math.PI / 2);
export function blob() {
  const m = track3(stand(blobG, blobM, { order: 1 }));
  m.position.y = 0.008;
  return m;
}
export const unblob = drop3;
let items = [],
  bumps = [],
  sealO = null,
  sealP = 0;
// ---- mystery boxes: clear rainbow cubes with a glowing question mark -------------
const qT = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.font = '900 104px Archivo, Arial Black, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.lineWidth = 16;
  x.lineJoin = 'round';
  x.strokeStyle = 'rgba(20,40,90,.85)';
  x.strokeText('?', 64, 70);
  x.fillStyle = '#fff';
  x.fillText('?', 64, 70);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
})();
// Mystery boxes are expedition crates: weathered planks, a red painted frame and a big white question mark,
// dusted with snow and sitting in a little drift.
const crateC = document.createElement('canvas');
crateC.width = crateC.height = 256;
const crateT = new T.CanvasTexture(crateC);
crateT.colorSpace = T.SRGBColorSpace;
crateT.anisotropy = 4;
function paintCrate() {
  const x = crateC.getContext('2d');
  let sd = 5;
  const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let n = 0; n < 4; n++) {
    x.fillStyle = ['#b98a58', '#c4976a', '#ae7f50', '#bd9060'][n];
    x.fillRect(0, n * 64, 256, 64);
    for (let m = 0; m < 26; m++) {
      x.strokeStyle = `rgba(70,42,20,${0.06 + r() * 0.16})`;
      x.lineWidth = 0.8 + r() * 1.6;
      const y = n * 64 + r() * 64;
      x.beginPath();
      x.moveTo(0, y);
      x.bezierCurveTo(80, y + r() * 8 - 4, 170, y + r() * 8 - 4, 256, y);
      x.stroke();
    }
    x.fillStyle = 'rgba(40,22,10,.6)';
    x.fillRect(0, n * 64 - 2, 256, 4);
  }
  const w = 34;
  x.fillStyle = '#d8321e';
  x.fillRect(0, 0, 256, w);
  x.fillRect(0, 256 - w, 256, w);
  x.fillRect(0, 0, w, 256);
  x.fillRect(256 - w, 0, w, 256);
  x.strokeStyle = 'rgba(80,10,4,.55)';
  x.lineWidth = 3;
  x.strokeRect(w, w, 256 - 2 * w, 256 - 2 * w);
  x.strokeRect(1.5, 1.5, 253, 253);
  for (let m = 0; m < 70; m++) {
    x.fillStyle = `rgba(196,150,104,${0.25 + r() * 0.5})`;
    const e = (r() * 4) | 0,
      a = r() * 256,
      b = r() * w,
      l = 2 + r() * 9;
    x.fillRect(e < 2 ? a : e === 2 ? b : 256 - b, e === 0 ? b : e === 1 ? 256 - b : a, e < 2 ? l : 1.6, e < 2 ? 1.6 : l);
  }
  for (const a of [17, 239])
    for (const b of [17, 239]) {
      x.fillStyle = '#5a1a10';
      x.beginPath();
      x.arc(a, b, 6.5, 0, 7);
      x.fill();
      x.fillStyle = '#d9d2c4';
      x.beginPath();
      x.arc(a - 1, b - 1, 4.6, 0, 7);
      x.fill();
    }
  x.font = '400 176px Bagel, Archivo, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'alphabetic';
  x.lineJoin = 'round';
  x.lineWidth = 22;
  x.strokeStyle = '#0b2b3c';
  x.strokeText('?', 128, 190);
  x.fillStyle = '#fffdf6';
  x.fillText('?', 128, 190);
  crateT.needsUpdate = true;
}
const qM = new T.SpriteMaterial({ map: qT, transparent: true, depthWrite: false, toneMapped: false }); // keeps the sprite shader ready
paintCrate();
document.fonts?.load?.('400 176px Bagel', '?').then(paintCrate, () => {});
export const crateM = new T.MeshStandardMaterial({ map: crateT, roughness: 0.72 }),
  snowM = madeOf(new T.MeshStandardMaterial({ color: '#f4f9fc', roughness: 0.85, normalMap: iceN, normalScale: new T.Vector2(0.5, 0.5) }));
const lump = (r, sx, sy, sz, x, y, z) => {
  const g = new T.SphereGeometry(r, 14, 10),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 1 + 0.1 * Math.sin((p.getX(i) / r) * 5 + x * 9) * Math.sin((p.getZ(i) / r) * 4 + z * 7);
    p.setXYZ(i, p.getX(i) * sx * k, p.getY(i) * sy * k, p.getZ(i) * sz * k);
  }
  g.computeVertexNormals();
  g.translate(x, y, z);
  return g;
};
const crateG = new RoundedBoxGeometry(0.78, 0.78, 0.78, 3, 0.045),
  S2 = 0.39;
const capG = mergeGeometries([
  lump(0.12, 1.5, 0.24, 0.7, -0.27, S2, -0.31),
  lump(0.1, 1.7, 0.2, 0.55, 0.02, S2, -0.34),
  lump(0.13, 1.1, 0.3, 0.9, 0.3, S2, -0.29),
  lump(0.09, 0.6, 0.26, 1.5, 0.345, S2, -0.04),
  lump(0.08, 0.6, 0.22, 1.3, -0.35, S2, -0.06),
  lump(0.075, 1.4, 0.24, 0.7, -0.26, S2, 0.335),
  lump(0.055, 0.5, 1.5, 0.4, 0.385, S2 - 0.06, -0.2),
  lump(0.05, 0.5, 1.4, 0.4, -0.18, S2 - 0.05, -0.385),
  lump(0.045, 0.9, 1.5, 0.4, -0.29, S2 - 0.05, 0.385),
]);
const driftG = mergeGeometries(
  Array.from({ length: 11 }, (_, n) => {
    const a = (n / 11) * 6.283,
      q = 0.5 + 0.05 * Math.sin(n * 2.4);
    return lump(0.2 + 0.05 * Math.sin(n * 4.1), 1.15, 0.42, 1.15, Math.cos(a) * q, -0.02, Math.sin(a) * q);
  }),
);
export function setItems(I) {
  const want = (I || []).map(i => i[1] + ',' + i[2]);
  items = items.filter(o => want.includes(o.key) || (deck.remove(o), false));
  for (const [, x, z] of I || []) {
    if (items.some(o => o.key === x + ',' + z)) continue;
    const g = new T.Group(),
      box = new T.Group(),
      base = new T.Group(),
      c = new T.Mesh(crateG, crateM),
      cap = new T.Mesh(capG, snowM),
      d = new T.Mesh(driftG, snowM),
      b = new T.Mesh(blobG, blobM);
    for (const m of [c, cap]) {
      m.castShadow = m.receiveShadow = true;
      box.add(m);
    }
    d.receiveShadow = true;
    b.renderOrder = 1;
    b.position.y = 0.009;
    b.scale.setScalar(1.5);
    base.add(d, b);
    g.add(box, base);
    g.box = box;
    g.base = base;
    g.position.set(x, 0, z);
    g.key = x + ',' + z;
    g.born = wu.t.value + items.length * 0.12;
    g.tilt = Math.sin(x * 7 + z * 3) * 0.35;
    deck.add(g);
    items.push(g);
  }
}
const PARTY = ['#ff5fa2', '#ffb03a', '#fff06a', '#5fe08c', '#49c2ff', '#a98bff'].map(c => new T.Color(c));
let pops = []; // boxes that were just hit: they leap, spin and burst
export function takeItem(x, z) {
  const i = items.findIndex(o => o.key === x + ',' + z);
  if (i < 0) return;
  const g = items[i];
  items.splice(i, 1);
  g.t = 0;
  g.base.visible = false;
  g.box.position.y = 0.39;
  pops.push(g);
  burst(x, 0.4, z, 14, 2.6, CRATE);
}
const CRATE = ['#d8321e', '#c4976a', '#f4f9fc', '#ffc51f', '#b98a58', '#f4f9fc'].map(c => new T.Color(c));
export function burst(x, y, z, n, v, C = PARTY) {
  while (n--) puff(x, y, z, rn() * v * 1.6, 1.2 + Math.random() * v, rn() * v * 1.6, 0.13, 0.75, C[n % 6]);
}
// Little extras thrown off by the dances: 0 party bits, 1 tears, 2 snow from a belly spin.
export function danceBits(m, x, y, z) {
  if (m === 1)
    for (const s of [-1, 1]) puff(x + s * 0.2, y + 1.15, z, s * (1 + Math.random()), 1.4 + Math.random(), rn() * 0.8, 0.1, 0.7, PARTY[4], 9);
  else if (m === 0)
    puff(x + rn() * 0.8, y + 1.5, z + rn() * 0.8, rn() * 2, 2 + Math.random() * 1.5, rn() * 2, 0.1, 0.9, PARTY[(Math.random() * 6) | 0], 5);
  else {
    const a = Math.random() * 6.283;
    puff(x + Math.cos(a) * 0.6, y + 0.08, z + Math.sin(a) * 0.6, Math.cos(a) * 3, 1 + Math.random(), Math.sin(a) * 3, 0.14, 0.5);
  }
}
export function confetti(x = 0, z = 0, n = 70) {
  while (n--) puff(x + rn() * 7, 3 + Math.random() * 2.5, z + rn() * 7, rn() * 2, 1 + Math.random() * 2.5, rn() * 2, 0.16, 2.2, PARTY[n % 6], 2.2);
}
export function hearts(x, z) {
  for (let n = 0; n < 10; n++) puff(x, 1.4, z, rn() * 2, 1 + Math.random() * 2, rn() * 2, 0.12, 0.8, PARTY[0], 1);
}
// ---- swap: two arrows going round under each penguin that is trading places -----------------------------
const swirlT = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.translate(128, 128);
  x.lineCap = 'round';
  // two arrows, each running after the other round one circle
  for (const col of ['rgba(20,8,50,.55)', '#fff'])
    for (let n = 0; n < 2; n++) {
      x.rotate(Math.PI);
      x.strokeStyle = x.fillStyle = col;
      x.lineWidth = col === '#fff' ? 20 : 34;
      x.beginPath();
      x.arc(0, 0, 84, 0.45, 2.45);
      x.stroke();
      const k = col === '#fff' ? 1 : 1.3;
      x.save();
      x.rotate(0.45);
      x.translate(84, 0);
      x.beginPath();
      x.moveTo(-30 * k, 8);
      x.lineTo(30 * k, 8);
      x.lineTo(0, -40 * k);
      x.fill();
      x.restore();
    }
  const t = new T.CanvasTexture(c);
  return t;
})();
const swirlM = new T.MeshBasicMaterial({ map: swirlT, color: '#b78bff', transparent: true, depthWrite: false, toneMapped: false }),
  swirlG = new T.PlaneGeometry(2.7, 2.7).rotateX(-Math.PI / 2);
let swirls = [];
export function swirl(x, z, life) {
  const m = new T.Mesh(swirlG, swirlM);
  m.position.set(x, 0.022, z);
  m.renderOrder = 3;
  m.t = 0;
  m.life = life;
  m.scale.setScalar(0.01);
  deck.add(m);
  swirls.push(m);
}
export function sparkle(x, y, z, col) {
  puff(x + rn() * 0.5, y, z + rn() * 0.5, rn() * 1.2, rn(), rn() * 1.2, 0.15, 0.55, col, 1.5);
}
// ---- shockwave rings and the little ice rafts that latecomers ride in on --------------------
const ringBig = new T.RingGeometry(0.8, 1, 72).rotateX(-Math.PI / 2),
  waves = [];
export function boom(x, z, R = RULES.blastR, col = '#ffffff') {
  for (let n = 0; n < 2; n++) {
    const m = new T.Mesh(
      ringBig,
      new T.MeshBasicMaterial({ color: n ? '#ffb060' : col, transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide }),
    );
    m.position.set(x, 0.04 + n * 0.01, z);
    m.renderOrder = 5;
    m.t = -n * 0.07;
    m.R = R * (1 - n * 0.2);
    m.scale.setScalar(0.01);
    deck.add(m);
    waves.push(m);
  }
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * 6.283,
      v = 4 + Math.random() * 4;
    puff(x + Math.cos(a) * 0.4, 0.12, z + Math.sin(a) * 0.4, Math.cos(a) * v, 1 + Math.random() * 2.6, Math.sin(a) * v, 0.17, 0.7);
  }
}
const raftG = (() => {
  const g = new T.CylinderGeometry(0.95, 0.74, 0.42, 11, 2),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      a = Math.atan2(z, x),
      k = 1 + 0.09 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 7);
    p.setX(i, x * k);
    p.setZ(i, z * k);
    if (p.getY(i) > 0.1) p.setY(i, 0.21 + 0.02 * Math.sin(a * 4));
  }
  g.computeVertexNormals();
  return g;
})();
export function raft() {
  const g = new T.Group(),
    b = new T.Mesh(raftG, rockMat),
    t = new T.Mesh(raftG, snowM);
  t.scale.set(0.93, 0.3, 0.93);
  t.position.y = 0.16;
  b.castShadow = true;
  t.receiveShadow = true;
  g.add(b, t);
  scene.add(g);
  return g;
}
export const unraft = g => scene.remove(g);
// ---- a hole smashed through the ice ----------------------------------------------
// Seen from above and in front: cracks running out, a ragged broken rim, the thickness of the ice on the far side, dark
// water inside with bits floating in it, and slabs heaved up around the edge. It knits shut again when it closes.
const holeKit = {};
function holeArt(sd) {
  if (holeKit[sd]) return holeKit[sd];
  const n = 640,
    e = document.createElement('canvas');
  e.width = e.height = n;
  const x = e.getContext('2d'),
    R = k => {
      const v = Math.sin(k * 127.1 + sd * 311.7) * 43758.5453;
      return v - Math.floor(v);
    },
    N = 23,
    u = n / 5.2;
  x.translate(n / 2, n / 2);
  x.lineJoin = 'round';
  const rag = Array.from({ length: N }, (_, i) => {
      const a = ((i + (R(i) - 0.5) * 0.62) / N) * 6.2832;
      return [a, 1 + (i % 2 ? 0.13 : -0.07) + (R(i + 40) - 0.5) * 0.2];
    }),
    ring = (k, dy = 0) => {
      x.beginPath();
      rag.forEach(([a, r]) => x.lineTo(Math.cos(a) * r * k * u, Math.sin(a) * r * k * u + dy));
      x.closePath();
    };
  const frost = x.createRadialGradient(0, 0, u * 0.9, 0, 0, u * 2.4);
  frost.addColorStop(0, 'rgba(240,250,255,.85)');
  frost.addColorStop(0.35, 'rgba(225,243,250,.32)');
  frost.addColorStop(1, 'rgba(225,243,250,0)');
  x.fillStyle = frost;
  x.beginPath();
  x.arc(0, 0, u * 2.45, 0, 7);
  x.fill();
  for (let i = 0; i < 17; i++) {
    let a = ((i + R(i + 9) * 0.8) / 17) * 6.2832,
      r = 1,
      w = 5 + R(i + 3) * 5;
    const far = 1.45 + R(i + 70) * 1.05;
    x.strokeStyle = 'rgba(248,253,255,.95)';
    let px = Math.cos(a) * u,
      py = Math.sin(a) * u;
    while (r < far) {
      const q = r + 0.16 + R(i * 9 + r * 31) * 0.16;
      a += (R(i * 5 + r * 77) - 0.5) * 0.3;
      const X = Math.cos(a) * q * u,
        Y = Math.sin(a) * q * u;
      x.lineWidth = Math.max(1, w * (1 - (r - 1) / (far - 0.95)));
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(X, Y);
      x.stroke();
      if (R(i * 3 + r * 13) < 0.4) {
        const b = a + (R(i + r * 9) - 0.5) * 2.2;
        x.lineWidth *= 0.55;
        x.beginPath();
        x.moveTo(X, Y);
        x.lineTo(X + Math.cos(b) * u * 0.22, Y + Math.sin(b) * u * 0.22);
        x.stroke();
      }
      px = X;
      py = Y;
      r = q;
    }
  }
  ring(1.1);
  x.fillStyle = '#f5fbfe';
  x.fill();
  ring(1.02);
  x.fillStyle = '#cfeaf4';
  x.fill();
  x.save();
  ring(0.98);
  x.clip();
  const wall = x.createLinearGradient(0, -u * 1.15, 0, u * 0.1);
  wall.addColorStop(0, '#b9ecf5');
  wall.addColorStop(0.45, '#4db9cd');
  wall.addColorStop(1, '#127a92');
  x.fillStyle = wall;
  x.fillRect(-n, -n, n * 2, n * 2);
  x.strokeStyle = 'rgba(255,255,255,.35)';
  x.lineWidth = 3;
  for (let i = 0; i < 26; i++) {
    const a = Math.PI + ((i + R(i)) / 26) * Math.PI,
      r = u * 1.1;
    x.beginPath();
    x.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    x.lineTo(Math.cos(a) * r * 0.96, Math.sin(a) * r + u * 0.34);
    x.stroke();
  }
  ring(0.95, u * 0.24);
  const sea = x.createRadialGradient(0, u * 0.35, 0, 0, u * 0.24, u * 1.05);
  sea.addColorStop(0, '#01161f');
  sea.addColorStop(0.7, '#042a38');
  sea.addColorStop(1, '#0b4a5c');
  x.fillStyle = sea;
  x.fill();
  x.lineWidth = 7;
  x.strokeStyle = 'rgba(214,243,250,.75)';
  x.stroke();
  x.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    x.strokeStyle = `rgba(150,215,230,${0.12 + 0.2 * R(i + 5)})`;
    x.beginPath();
    x.ellipse((R(i) - 0.5) * u, u * (0.05 + R(i + 20) * 0.7), u * (0.1 + R(i + 2) * 0.22), u * 0.03, 0, 0, 7);
    x.stroke();
  }
  x.restore();
  const t = new T.CanvasTexture(e);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return (holeKit[sd] = new T.MeshBasicMaterial({
    map: t,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
  }));
}
const slabG = [0, 1, 2].map(k => {
  const s = new T.Shape(),
    n = 5;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.2832 + k,
      r = 0.5 * (0.7 + 0.5 * Math.abs(Math.sin(i * 3.7 + k * 2.1)));
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r * 0.75);
  }
  const g = new T.ExtrudeGeometry(s, { depth: 0.15, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1 }).rotateX(
    -Math.PI / 2,
  );
  return g;
});
export function iceHole(R, sd = 1, slabs = 13) {
  const g = new T.Group(),
    art = new T.Mesh(new T.PlaneGeometry(5.2 * R, 5.2 * R).rotateX(-Math.PI / 2), holeArt(sd));
  art.position.y = 0.014;
  art.renderOrder = 1;
  g.add(art);
  g.slabs = [];
  g.bits = [];
  for (let i = 0; i < slabs; i++) {
    const a = ((i + Math.random() * 0.7) / slabs) * 6.2832,
      big = 0.55 + Math.random() * 0.75,
      m = new T.Mesh(slabG[i % 3], rockMat);
    m.castShadow = true;
    Object.assign(m, { a, big, r: R * (1.1 + Math.random() * 0.2), lean: 0.25 + Math.random() * 0.55, late: Math.random() * 0.12 });
    m.rotation.order = 'YXZ';
    m.rotation.y = Math.PI / 2 - a;
    g.add(m);
    g.slabs.push(m);
  }
  for (let i = 0; i < 6; i++) {
    const m = new T.Mesh(slabG[i % 3], rockMat);
    Object.assign(m, { a: i * 1.9, r: R * (0.35 + Math.random() * 0.4), k: (0.3 + Math.random() * 0.35) * R });
    m.scale.setScalar(m.k);
    g.add(m);
    g.bits.push(m);
  }
  // open: 0 shut to 1 wide open. d: seconds since it burst, for the slabs being thrown up
  g.set = (open, d, t) => {
    g.visible = open > 0.01;
    art.rotation.y = Math.PI / 2 - view.az;
    art.scale.setScalar(Math.max(0.01, open < 1 ? open * (1.4 - 0.4 * open) : 1));
    g.slabs.forEach(m => {
      const u = Math.min(1, Math.max(0, (d - m.late) / 0.34)),
        hop = Math.sin(u * Math.PI) * 0.7 * m.big,
        k = m.big * R * 0.74 * Math.min(1, u * 3) * open;
      m.visible = k > 0.02;
      m.scale.set(k, k, k);
      m.position.set(
        Math.cos(m.a) * m.r * (0.8 + 0.2 * u) * (0.5 + 0.5 * open),
        0.02 + hop,
        Math.sin(m.a) * m.r * (0.8 + 0.2 * u) * (0.5 + 0.5 * open),
      );
      m.rotation.x = -m.lean * (1 + (1 - u) * 2.4) * open;
    });
    g.bits.forEach((m, i) => {
      const a = m.a + t * 0.12 * (i % 2 ? 1 : -1),
        q = Math.max(0.01, m.k * Math.min(1, Math.max(0, (d - 0.9) * 2)) * open);
      m.scale.setScalar(q);
      m.position.set(Math.cos(a) * m.r * open, -0.05 * R + 0.03 * Math.sin(t * 2.1 + i * 2), Math.sin(a) * m.r * open);
      m.rotation.set(0.12 * Math.sin(t * 1.7 + i), a * 2, 0.12 * Math.cos(t * 1.4 + i));
    });
  };
  g.set(0, 0, 0);
  return g;
}
// ---- the seal -------------------------------------------------------------------
function makeSeal() {
  const g = new T.Group(),
    fur = new T.MeshStandardMaterial({ color: '#8d99a6', roughness: 0.35, normalMap: iceN, normalScale: new T.Vector2(0.25, 0.25) }),
    dk = new T.MeshStandardMaterial({ color: '#0b0a0c', roughness: 0.12 }),
    lt = new T.MeshStandardMaterial({ color: '#e9edf0', roughness: 0.5 }),
    wh = new T.MeshBasicMaterial({ color: '#fff' }),
    m = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, to = body) => {
      const o = new T.Mesh(geo, mat);
      o.position.set(x, y, z);
      o.scale.set(sx, sy, sz);
      o.castShadow = true;
      to.add(o);
      return o;
    },
    S = new T.SphereGeometry(1, 28, 22),
    body = new T.Group();
  m(S, fur, 0, -0.35, 0, 0.55, 0.95, 0.52);
  m(S, fur, 0, 0.62, 0.06, 0.43, 0.38, 0.42);
  m(S, lt, -0.13, 0.52, 0.4, 0.17, 0.13, 0.14);
  m(S, lt, 0.13, 0.52, 0.4, 0.17, 0.13, 0.14);
  m(S, dk, 0, 0.62, 0.49, 0.075, 0.055, 0.05);
  for (const s of [-1, 1]) {
    m(S, dk, s * 0.2, 0.72, 0.36, 0.085, 0.1, 0.06);
    m(S, wh, s * 0.2 - 0.025, 0.76, 0.41, 0.026, 0.03, 0.02);
    for (let i = 0; i < 3; i++) {
      const w = m(new T.CylinderGeometry(0.006, 0.003, 0.34, 5), lt, s * 0.32, 0.5 + i * 0.035, 0.43);
      w.rotation.z = Math.PI / 2 + s * (0.18 - i * 0.16);
    }
    const f = m(S, fur, s * 0.55, 0.02, 0.12, 0.1, 0.3, 0.18);
    f.rotation.z = s * 0.9;
  }
  const hole = iceHole(0.76, 2, 9);
  const warnR = new T.Mesh(
    new T.RingGeometry(RULES.sealR - 0.07, RULES.sealR, 60).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false }),
  );
  warnR.position.y = 0.013;
  warnR.renderOrder = 2;
  g.add(body, hole, warnR);
  g.body = body;
  g.hole = hole;
  g.warn = warnR;
  g.visible = false;
  deck.add(g);
  return g;
}
export function setSeal(Z) {
  if (Z && !sealO) sealO = makeSeal();
  if (!sealO) return;
  if (sealP > 0 && !Z) return;
  sealO.visible = !!Z;
  if (Z) {
    sealO.position.set(Z[0], 0, Z[1]);
    if (sealO.at !== Z[0] + ',' + Z[1]) {
      sealO.at = Z[0] + ',' + Z[1];
      sealO.t = 0;
    }
    sealO.soon = Z[2] === 0;
    sealO.warn.visible = true;
    sealP = 0;
  }
}
export function popSeal() {
  if (!sealO) return;
  sealO.visible = true;
  sealP = 2.6;
  sealO.warn.visible = false;
  const { x, z } = sealO.position;
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * 6.28;
    puff(x + Math.cos(a) * 0.5, 0.1, z + Math.sin(a) * 0.5, Math.cos(a) * 2.6, 2 + Math.random() * 5, Math.sin(a) * 2.6, 0.16, 0.9);
  }
}
export function hideSeal() {
  sealP = 0;
  if (sealO) sealO.visible = false;
}
// ---- weather ----------------------------------------------------------------------
let wx = 0;
const windU = { value: new T.Vector3(0, 0, 0) },
  fogC = new T.Color();
let blz = 0,
  foggy = false;
export function setWeather(type, w) {
  wx = type;
  windU.value.set(w ? w[0] * 3.2 : type === 2 ? 5 : 0, w ? w[1] * 3.2 : type === 2 ? 2 : 0, type === 2 ? 1 : w ? 0.35 : 0);
  snow.geometry.setDrawRange(0, type === 2 ? NS : type === 1 ? 420 : 240);
  if (real) Air.setWeather(type === 2 ? 'blizzard' : type === 1 ? 'snow' : 'breezy');
}
export const viewAz = () => c.az;
export function edgeAt(x, z) {
  const l = Math.hypot(x, z) || 1;
  return curR * reach(map.shape, x / l, z / l);
}
const bumpG = [
  new T.LatheGeometry(
    [
      [0, 0.42],
      [0.2, 0.43],
      [0.34, 0.4],
      [0.43, 0.34],
      [0.47, 0.25],
      [0.46, 0.16],
      [0.5, 0.08],
      [0.5, 0],
    ]
      .reverse()
      .map(([x, y]) => new T.Vector2(x, y)),
    40,
  ),
  new T.TorusGeometry(0.445, 0.045, 10, 40).rotateX(Math.PI / 2).translate(0, 0.24, 0),
  new T.CylinderGeometry(0.17, 0.19, 0.05, 28).translate(0, 0.435, 0),
];
const bumpM = [
  new T.MeshStandardMaterial({ color: '#d8203c', roughness: 0.42 }),
  new T.MeshStandardMaterial({ color: '#f3f3ef', roughness: 0.5 }),
  new T.MeshStandardMaterial({ color: '#f3f3ef', roughness: 0.5 }),
];
export function setBumpers(K) {
  const key = k => k[0] + ',' + k[1],
    keep = new Set((K || []).map(key));
  bumps = bumps.filter(b => keep.has(b.key) || (deck.remove(b), false));
  for (const k of K || []) {
    let b = bumps.find(b => b.key === key(k));
    if (b) continue;
    b = new T.Group();
    bumpG.forEach((g, i) => {
      const m = new T.Mesh(g, bumpM[i]);
      m.castShadow = m.receiveShadow = true;
      b.add(m);
    });
    const s = new T.Mesh(blobG, blobM);
    s.scale.setScalar(1.15);
    s.position.y = 0.009;
    s.renderOrder = 1;
    b.add(s);
    b.position.set(k[0], 0, k[1]);
    b.key = key(k);
    b.pop = 1;
    deck.add(b);
    bumps.push(b);
  }
}
export function boing(x, z) {
  const b = bumps.find(b => Math.hypot(b.position.x - x, b.position.z - z) < 0.1);
  if (b) b.pop = 1;
}
function bob(t, dt) {
  for (let i = waves.length; i--;) {
    const m = waves[i];
    m.t += dt;
    const k = m.t / 0.5;
    if (k >= 1) {
      deck.remove(m);
      m.material.dispose();
      waves.splice(i, 1);
      continue;
    }
    if (k <= 0) continue;
    m.scale.setScalar(m.R * (1 - Math.pow(1 - k, 3)));
    m.material.opacity = 0.95 * (1 - k * k);
  }
  swirls = swirls.filter(m => {
    m.t += dt;
    if (m.t > m.life) {
      deck.remove(m);
      return false;
    }
    m.rotation.y += dt * 9;
    m.scale.setScalar(Math.max(0.01, Math.min(1, m.t * 6) * Math.min(1, (m.life - m.t) * 5)));
    return true;
  });
  pops = pops.filter(g => {
    g.t += dt;
    const k = g.t / 0.5;
    if (k >= 1) {
      deck.remove(g);
      burst(g.position.x, 1.7, g.position.z, 34, 3.4, CRATE);
      return false;
    }
    const s = k < 0.55 ? 1 + 0.5 * Math.sin((k / 0.55) * 1.571) : 1.5 * (1 - Math.pow((k - 0.55) / 0.45, 2));
    g.scale.setScalar(Math.max(0.01, s));
    g.box.position.y = (0.39 + 1.4 * Math.sin(Math.min(1, k * 1.3) * 1.571)) / Math.max(0.6, s);
    g.box.rotation.y += dt * (10 + 26 * k);
    g.box.rotation.x += dt * 7;
    return true;
  });
  items.forEach((g, i) => {
    // dropped from above, lands with a thump, then gives an impatient little hop now and then
    const a = t - g.born;
    g.visible = a > 0;
    const fall = Math.min(1, a / 0.42),
      air = 6 * (1 - fall * fall),
      b = Math.max(0, a - 0.42),
      w = (t * 0.55 + i * 0.37 + g.tilt) % 1,
      hop = b > 1 && w < 0.16 ? Math.sin((w / 0.16) * Math.PI) : 0,
      sq =
        b < 0.5
          ? -0.24 * Math.exp(-b * 9) * Math.cos(b * 26) * (fall < 1 ? 0 : 1)
          : w > 0.16 && w < 0.3
            ? -0.07 * Math.sin(((w - 0.16) / 0.14) * Math.PI)
            : 0;
    if (fall === 1 && !g.hit) {
      g.hit = true;
      for (let n = 0; n < 14; n++) {
        const q = Math.random() * 6.283;
        puff(
          g.position.x + Math.cos(q) * 0.45,
          0.08,
          g.position.z + Math.sin(q) * 0.45,
          Math.cos(q) * 2.4,
          0.8 + Math.random() * 1.4,
          Math.sin(q) * 2.4,
          0.15,
          0.5,
        );
      }
    }
    g.box.position.y = 0.39 * (1 + sq) + air + hop * 0.17;
    g.box.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    g.box.rotation.set(0, Math.PI / 2 - view.az + g.tilt + hop * 0.12 * Math.sin(t * 40), hop * 0.1 * Math.sin(t * 34));
    g.base.scale.setScalar(fall < 1 ? 0.01 : Math.min(1, 0.35 + b * 5));
  });
  if (sealO?.visible) sealO.hole.set(sealP > 0 ? Math.min(1, sealP * 1.6) : Math.min(1, 0.2 + (sealO.t = (sealO.t || 0) + dt) * 3), sealO.t || 1, t);
  if (sealO?.visible) {
    if (sealP > 0) {
      sealP -= dt;
      const k = Math.min(1, (2.6 - sealP) * 5) * Math.min(1, Math.max(0, sealP) * 2.2);
      sealO.body.position.y = -1.5 + 1.75 * k;
      sealO.body.rotation.y = Math.sin(t * 5) * 0.5;
      if (sealP <= 0) sealO.visible = false;
    } else {
      sealO.body.position.y = sealO.soon ? -0.78 + 0.07 * Math.sin(t * 9) : -1.12 + 0.05 * Math.sin(t * 3);
      sealO.warn.material.opacity = sealO.soon ? 0.55 + 0.4 * Math.sin(t * 11) : 0.3;
    }
    sealO.body.rotation.y ||= 0;
  }
  blz += ((wx === 2 ? 1 : 0) - blz) * Math.min(1, dt * 1.2);
  if (real) {
    // the air does it (js/air.js)
  } else if (blz > 0.02) {
    const d = cam.position.length(),
      night = curSky === 'night';
    fogC.set(
      story
        ? { day: '#cfeaf6', dusk: '#eccbb8', night: '#24486e' }[curSky] || '#cfeaf6'
        : night
          ? '#31506b'
          : curSky === 'dusk'
            ? '#cdbcc8'
            : '#dfeaf1',
    );
    foggy = true;
    scene.fog.color.copy(fogC);
    scene.fog.near = d - curR * 0.15 + (1 - blz) * 60;
    scene.fog.far = d + curR * 0.72 + (1 - blz) * 160;
    scene.background = fogC;
  } else if (foggy) {
    foggy = false;
    scene.fog.near = 1e5;
    scene.fog.far = 2e5;
    scene.background = skies[curSky]?.t || scene.background;
  }
  bumps.forEach(b => {
    b.pop = Math.max(0, b.pop - dt * 2.2);
    const s = 1 + 0.28 * Math.sin(b.pop * 14) * b.pop;
    b.scale.set(s, 2 - s, s);
  });
}

// ---- particles --------------------------------------------------------------
const NP = 1200,
  pp = new Float32Array(NP * 3).fill(-99),
  pa = new Float32Array(NP * 2),
  pv = [];
let pi = 0;
for (let i = 0; i < NP; i++) pv.push([0, 0, 0, 0, 1]);
const pg = new T.BufferGeometry();
pg.setAttribute('position', new T.BufferAttribute(pp, 3));
pg.setAttribute('k', new T.BufferAttribute(pa, 2));
const pc = new Float32Array(NP * 3).fill(1);
pg.setAttribute('c', new T.BufferAttribute(pc, 3));
const scale = { value: 600 };
const pts = new T.Points(
  pg,
  new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { s: scale },
    vertexShader:
      'attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader: 'varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}',
  }),
);
pts.frustumCulled = false;
pts.renderOrder = 5;
scene.add(pts);
const SNOWC = new T.Color(0.93, 0.97, 1);
export function puff(x, y, z, vx, vy, vz, size, life, col = view.dust || SNOWC, g = 7, al = 0.85) {
  const i = (pi = (pi + 1) % NP);
  pp.set([x, y, z], i * 3);
  pv[i] = [vx, vy, vz, life, life, g, al];
  col.toArray(pc, i * 3);
  pa[i * 2] = size;
  pa[i * 2 + 1] = 0.8;
}
const rn = () => Math.random() - 0.5;
export function spray(x, z, vx, vz, n = 1, f = 1) {
  while (n--)
    puff(
      x + rn() * 0.4,
      0.05,
      z + rn() * 0.4,
      vx * 0.25 + rn() * 2 * f,
      0.4 + Math.random() * 1.7 * f,
      vz * 0.25 + rn() * 2 * f,
      0.05 + Math.random() * 0.13,
      0.35 + Math.random() * 0.4,
    );
}
let rpi = 0,
  lastRip = -99;
export function ripple(x, z) {
  lastRip = wu.t.value;
  wu.rip.value[(rpi = (rpi + 1) % 4)].set(x, z, wu.t.value, 0);
}
export function splash(x, z) {
  ripple(x, z);
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * 6.28,
      r = 0.2 + Math.random() * 0.35;
    puff(
      x + Math.cos(a) * r,
      -0.35,
      z + Math.sin(a) * r,
      Math.cos(a) * 1.5,
      2 + Math.random() * 4.2,
      Math.sin(a) * 1.5,
      0.08 + Math.random() * 0.2,
      0.6 + Math.random() * 0.6,
    );
  }
}
const NS = 1100,
  sp = new Float32Array(NS * 3);
for (let i = 0; i < NS; i++) sp.set([rn() * 34, Math.random() * 14, rn() * 34], i * 3);
const sg = new T.BufferGeometry();
sg.setAttribute('position', new T.BufferAttribute(sp, 3));
const snow = new T.Points(
  sg,
  new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { t: wu.t, s: scale, w: windU },
    vertexShader:
      'uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}',
    fragmentShader: 'varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}',
  }),
);
snow.frustumCulled = false;
sg.setDrawRange(0, 240);
snow.renderOrder = 6;
if (real) Air.begin(R, scene);
else scene.add(snow);

// ---- camera and frame loop ---------------------------------------------------
const mixN = (a, b, u) => a + (b - a) * u;
const pd = { t: 0, b: 0, r: 0 },
  trackV = new T.Vector3(),
  trackL = new T.Vector3();
export const view = { chase: null, track: null, intro: 1, dip: 0, dv: 0, mode: 'home', az: Math.PI / 2, shake: 0, focus: null };
const c = { p: 0.16, d: 13, az: 1.2, fov: 50, ty: 1, tx: 0, tz: 0 };
let W = 0,
  Hh = 0,
  pr = 1;
export const stats = { fps: 60, scale: 1 };
// ---- picture quality: four steps, and "auto" finds the best one this phone can hold ------
const dpr = devicePixelRatio || 1,
  STEPS = [
    { pr: 2, sh: 2048, mir: 1, ev: 1 },
    { pr: 1.75, sh: 1024, mir: 1, ev: 1 },
    { pr: 1.5, sh: 1024, mir: 1, ev: 1 },
    { pr: 1.25, sh: 1024, mir: 1, ev: 2 },
    { pr: 1, sh: 512, mir: 0, ev: 2 },
  ],
  LOW = STEPS.length - 1;
let lvl = 1,
  mode = 'auto',
  avg = 0.016,
  slow = 0,
  warm = 0,
  was = 0,
  dud = 0,
  fixed = false,
  nf = 0;
function level(n) {
  lvl = Math.max(0, Math.min(LOW, n));
  const q = STEPS[lvl];
  pr = Math.min(dpr, q.pr);
  quality.mirror = !!q.mir;
  if (sun.shadow.mapSize.x !== q.sh) {
    sun.shadow.mapSize.set(q.sh, q.sh);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
  stats.level = lvl;
  film.soft = lvl < 3 && !lite;
  film.samples = lite ? 0 : phone ? 2 : 4;
  quality.ink = lvl < 3 && !real;
  inkOn(quality.ink);
}
export function setGraphics(m, start) {
  mode = m;
  fixed = false;
  dud = was = slow = 0;
  avg = 0.016;
  warm = 1;
  if (lite && m !== 'sharp') return level(LOW - 1);
  level(m === 'sharp' ? 0 : m === 'smooth' ? LOW - 1 : start !== undefined ? Math.max(phone ? 1 : 0, start - 1) : phone ? 1 : 0);
}
// Behind the loading screen: time a few real frames and settle on the sharpest picture this phone draws with room to spare.
async function measure() {
  if (mode !== 'auto') return;
  const gl = R.getContext(),
    px = new Uint8Array(4),
    one = () => {
      const t = performance.now();
      frame(t / 1000, 0);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      return performance.now() - t;
    };
  for (;;) {
    one();
    const a = [one(), one(), one(), one()].sort((x, y) => x - y),
      ms = a[1];
    stats.ms = ms;
    if (ms < 10.5 || lvl === LOW) break;
    level(ms > 60 ? LOW : lvl + (ms > 19 ? 2 : 1));
    await new Promise(r => setTimeout(r, 8));
  }
  stats.onLevel?.(lvl);
  avg = 0.016;
  slow = 0;
  warm = 0;
}
function pace(dt) {
  if (mode !== 'auto' || dt > 0.24 || fixed || !dt) return;
  avg += (dt - avg) * 0.08;
  if ((warm += dt) < 0.8) return;
  slow = avg > 0.0188 ? slow + dt : Math.max(0, slow - dt * 2);
  if (slow < 0.6) return;
  slow = 0;
  warm = -0.4;
  if (was && avg > was * 0.93 && avg < 0.036 && ++dud > 1) {
    level(phone ? 1 : 0);
    fixed = true;
    return;
  } // no gain: the phone itself is capping the rate, so stay sharp
  was = avg;
  if (lvl < LOW) {
    level(lvl + 1);
    stats.onLevel?.(lvl);
  } else fixed = true;
}
function size() {
  const w = innerWidth,
    h = innerHeight;
  if (w === W && h === Hh && R.getPixelRatio() === pr) return;
  W = w;
  Hh = h;
  R.setPixelRatio(pr);
  R.setSize(w, h, false);
  uPx.value.set(w, h);
  cam.aspect = w / h;
}
// A second little window in the corner, looking at something far away (the hawk's victim).
const eye2 = new T.PerspectiveCamera(60, 1, 0.3, 260);
function window2(q) {
  const [x, y, w, h] = q.r,
    Y = Hh - y - h;
  eye2.position.set(...q.p);
  eye2.lookAt(...q.l);
  eye2.aspect = w / h;
  eye2.updateProjectionMatrix();
  const s = scale.value;
  scale.value = (h * pr) / (2 * Math.tan((eye2.fov * Math.PI) / 360));
  R.setScissorTest(true);
  R.setScissor(x, Y, w, h);
  R.setViewport(x, Y, w, h);
  R.info.render.frame++;
  R.render(scene, eye2);
  R.setScissorTest(false);
  R.setViewport(0, 0, W, Hh);
  scale.value = s;
}
export function frame(t, dt) {
  size();
  wu.t.value = t;
  const asp = W / Hh,
    lobby = view.mode === 'lobby',
    home = view.mode === 'home' || lobby,
    wide = asp > 1 && innerHeight < 560,
    tight = home && !wide ? Math.max(0, 780 - innerHeight) / 116 : 0;
  const close = view.mode === 'replay' || view.mode === 'dress',
    want =
      view.mode === 'replay'
        ? { p: 0.34, fov: asp < 1 ? 58 : 40 }
        : view.mode === 'dress'
          ? { p: 0.16, fov: real ? (asp < 1 ? 30 : 22) : asp < 1 ? 50 : 36 }
          : view.mode === 'cards'
            ? real
              ? { p: asp < 1 ? 0.56 : 0.5, fov: asp < 1 ? 46 : 36 } // from over your own shoulder
              : { p: asp < 1 ? 0.92 : 0.8, fov: asp < 1 ? 46 : 38 }
            : home
              ? { p: real ? (lobby ? 0.4 : 0.085) : lobby ? 0.47 : 0.315, fov: real ? (asp < 1 ? 30 : 22) : asp < 1 ? 56 : 42 } // a long lens, as in Testburg
              : view.mode === 'aim'
                ? { p: 0.92, fov: asp < 1 ? 50 : 38 }
                : view.chase
                  ? { p: view.chase[3] ?? 0.34, fov: asp < 1 ? 52 : 40 }
                  : { p: asp < 1 ? 0.5 : 0.42, fov: asp < 1 ? 58 : 42 };
  view.intro = Math.min(1, view.intro + dt / 2);
  const e = 1 - Math.exp(-dt * (view.mode === 'replay' ? 7 : 2.6 * Math.min(1, 0.3 + view.intro * 1.6)));
  c.p += (want.p - c.p) * e;
  c.fov += (want.fov - c.fov) * e;
  for (const k in pd) pd[k] += ((view.pad ? view.pad[k] : 0) - pd[k]) * Math.min(1, dt * 5);
  const tv = Math.tan((c.fov * Math.PI) / 360),
    hw = Math.max(curR, 4.2) * (map.shape === 'square' ? 1.08 : 1.06) + 0.5;
  const fit =
    view.mode === 'cards'
      ? Math.max((real ? 3.75 : 4.05) / (tv * asp), (real ? 3.9 : 4.6) / tv) * 1.02
      : view.chase && view.mode === 'slide'
        ? view.chase[2]
        : view.mode === 'replay'
        ? asp < 1
          ? 8.5
          : 7
        : view.mode === 'dress'
          ? real
            ? (4.6 * Math.tan(((asp < 1 ? 50 : 36) * Math.PI) / 360)) / tv
            : 4.6
          : home
            ? lobby
              ? Math.max(8.6 / (2 * tv * asp) + 1.5, asp < 1 ? 12 : 14) * (real ? 1.1 : 1)
              : (Math.max(7 / (2 * tv * asp), asp < 1 ? 11 : 13.5) + Math.min(2, tight) * 2) * (real ? 1.16 : 1)
            : Math.max(
                (hw * W) / (W - pd.r) / (tv * asp),
                (hw * Math.sin(c.p) * (view.pad ? (1.2 * Hh) / Math.max(120, Hh - pd.t - pd.b) : 1.42)) / tv,
              ) +
              hw * 0.1;
  c.d += (fit - c.d) * e;
  let az = home ? Math.PI / 2 + Math.sin(t * 0.23) * (lobby ? 0.05 : 0.11) : view.az;
  {
    let d = ((((az - c.az + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
    c.az += d * e;
  }
  c.ty +=
    ((view.mode === 'dress'
      ? asp < 1
        ? 0.75 - (view.dressUp || 0.5) * 2.35
        : 0.6
      : view.chase && view.mode === 'slide'
        ? 0.8
      : close
        ? 0.4
        : home
          ? lobby
            ? asp < 1
              ? -1.15 - (view.lift || 0) * 0.0062 - Math.max(0, 780 - innerHeight) * 0.0062
              : -0.2
            : (asp < 1 ? -3 : wide ? 1.15 : 0) - Math.min(2, tight) * 0.5
          : 0) -
      c.ty) *
    e;
  const run = view.mode === 'slide' && view.chase;
  c.tx += ((run ? run[0] : close && view.focus ? view.focus[0] : lobby && view.follow ? view.follow[0] : 0) - c.tx) * e;
  c.tz += ((run ? run[1] : close && view.focus ? view.focus[1] : lobby && view.follow ? view.follow[1] : 0) - c.tz) * e;
  view.shake *= Math.exp(-dt * 7);
  view.punch = Math.max(0, (view.punch || 0) * Math.exp(-dt * 9) - dt * 0.01);
  cam.fov = c.fov * (1 - view.punch);
  const menu = 1 - (view.track?.focus ? view.track.w : 0); // the opening film uses the whole picture, the menu makes room for its buttons
  if (view.mode === 'race') {
    if (cam.view?.enabled) cam.clearViewOffset();
  } else if (home && wide) cam.setViewOffset(W, Hh, W * 0.2 * menu, 0, W, Hh);
  else if (view.mode === 'cards') cam.setViewOffset(W, Hh, 0, Hh * (asp < 1 ? 0.075 : 0.1), W, Hh);
  else if (view.mode === 'home' && tight > 1)
    cam.setViewOffset(W, Hh, 0, -Hh * 0.09 * Math.min(1, tight - 1) * menu, W, Hh); // short phones: the name clears the top bar
  else if (view.pad) cam.setViewOffset(W, Hh, pd.r / 2, (pd.b - pd.t) / 2, W, Hh);
  else if (cam.view?.enabled) cam.clearViewOffset();
  cam.position.set(
    c.tx + Math.cos(c.az) * Math.cos(c.p) * c.d + rn() * view.shake,
    Math.sin(c.p) * c.d + rn() * view.shake,
    c.tz + Math.sin(c.az) * Math.cos(c.p) * c.d,
  );
  {
    const k = view.track;
    if (k) {
      cam.position.lerp(trackV.set(...k.p), k.w);
      trackL.set(c.tx, c.ty, c.tz).lerp(trackV.set(...k.l), k.w);
      cam.lookAt(trackL);
      cam.fov = view.mode === 'race' ? (view.fovR || 60) * (1 - view.punch) : k.fov ? c.fov + (k.fov - c.fov) * k.w : c.fov + 9 * k.w;
      if (k.roll) cam.rotateZ(k.roll * k.w);
    } else cam.lookAt(c.tx, c.ty, c.tz);
  }
  cam.updateProjectionMatrix();
  if (hidden) {
    Air.place.squeeze = Math.min(1, Math.max(0, 1 - scene.fog.far / fogRest) * 1.6);
    Air.place.low = view.sunAt ? view.sunAt[1] : 0;
    deck.position.set(0, view.tilt?.[2] || 0, 0);
    deck.rotation.set(view.tilt?.[0] || 0, 0, view.tilt?.[1] || 0);
    if (view.sunAt) {
      const [x, y, z] = view.sunAt;
      sun.target.position.set(x, y, z);
      sun.position
        .set(...SKY[curSky].sun)
        .normalize()
        .multiplyScalar(36)
        .add(sun.target.position);
    }
  }
  scale.value = (Hh * pr) / (2 * (hidden ? Math.tan((cam.fov * Math.PI) / 360) : tv));
  for (let i = 0; i < NP; i++) {
    const q = pv[i];
    if (q[3] <= 0) continue;
    const pd = dt * (view.slow ?? 1);
    q[3] -= pd;
    q[1] -= (q[5] || 7) * pd;
    const k = i * 3;
    pp[k] += q[0] * pd;
    pp[k + 1] += q[1] * pd;
    pp[k + 2] += q[2] * pd;
    pa[i * 2 + 1] = Math.max(0, q[3] / q[4]) * (q[6] ?? 0.85);
    if (q[3] <= 0) pp[k + 1] = -99;
  }
  pg.attributes.position.needsUpdate = pg.attributes.k.needsUpdate = pg.attributes.c.needsUpdate = true;
  chunks = chunks.filter(k => {
    k.t += dt;
    const u = Math.max(0, k.t);
    if (u > 3.4) {
      free(k.g);
      return false;
    }
    const s = u * k.s;
    k.g.position.set(k.dx * s * 0.9, -0.02 * u - Math.max(0, u - 0.5) ** 2 * 0.22, k.dz * s * 0.9);
    k.g.rotation.set(k.rx * 0.12 * u, 0, k.rz * 0.12 * u);
    return true;
  });
  for (let n = 0; n < 2; n++) {
    view.dv += ((-view.dip * 70 - view.dv * 7) * dt) / 2;
    view.dip += (view.dv * dt) / 2;
  }
  if (!hidden) deck.position.y = Math.sin(t * 0.7) * 0.022 + Math.max(-0.16, view.dip);
  if (!hidden) deck.rotation.set(Math.sin(t * 0.53) * 0.0045, 0, Math.sin(t * 0.61 + 1) * 0.0045);
  if (trkD && ++trkN % 3 === 0) {
    trkT.needsUpdate = true;
    trkD = false;
  }
  bob(t, dt);
  if (warn) warnMat.opacity = 0.42 + 0.16 * Math.sin(t * 3);
  wu.on.value = t - lastRip < 4 ? 1 : 0;
  quality.near = home || close;
  gather();
  R.shadowMap.needsUpdate = ++nf % STEPS[lvl].ev === 0;
  U.uF1.value.y = hidden ? 0 : 1; // shade round things that touch the ice: only where the ground is flat
  if (story) tune(skyId, sun.intensity, scene.environmentIntensity / ENV[skyId]);
  if (real) for (const n of ['x', 'y', 'z']) U.uLkK.value[n] *= Air.sky.dim; // clouds of snow take some of the sun
  // A big hit holds the picture for an instant (js/big.js). What is on screen simply stays there
  if (view.hold > 0 && !view.film) {
    view.hold -= dt || 0.016;
    return pace(dt);
  }
  R.info.render.frame++;
  if (real) {
    if (!hidden) Air.place.skip = home || view.mode === 'dress' ? Math.max(0, c.d - 9) : 0;
    // what is far behind the subject goes softly out of focus. Never while you aim or read cards
    const bl = hidden ? (view.close ?? 0.004) : home || view.mode === 'dress' ? 0.013 : view.chase && view.mode === 'slide' ? 0.004 : view.mode === 'replay' ? 0.009 : 0;
    lens.blur += (bl - lens.blur) * Math.min(1, dt * 3);
    if (lens.blur < 0.0006 && !bl) lens.blur = 0;
    lens.focus = hidden ? view.near3 || 5 : c.d;
    if (view.track?.focus) {
      // a film shot says for itself what is sharp, and how soft the rest is
      lens.focus = mixN(lens.focus, view.track.focus, view.track.w);
      lens.blur = mixN(bl, view.track.blur, view.track.w);
    }
    // loose snow running along the ground with the wind
    if (dt > 0 && (!hidden || Air.place.far > 1) && Math.random() < dt * 9 * Air.wind()) {
      const a = Math.random() * 6.28,
        r = (hidden ? 4 : 1) + Math.random() * (hidden ? 13 : curR),
        q = view.sunAt || [0, 0, 0],
        high = Math.random() < 0.4;
      puff(q[0] + Math.cos(a) * r - 2, q[1] + (high ? 1.5 + Math.random() * 3 : 0.15 + Math.random() * 0.4), q[2] + Math.sin(a) * r, 0.5 + Air.wind() * (high ? 1.1 : 2.4), high ? -0.5 : 0, rn() * 0.4, high ? 0.05 : 0.26, high ? 5 : 1.5, undefined, 0, high ? 0.85 : 0.16);
    }
    Air.airTick(t, dt, cam, scale.value, scene.fog, lvl > 4);
    develop(R, scene, cam, t);
  } else R.render(scene, cam);
  if (view.pip) window2(view.pip); // the extra count matters: without it three.js skips moving shadow-casters on frames that reuse the old shadow, and bodies trail a frame behind
  // keep the frame rate up: drop internal resolution when a phone can't keep pace
  pace(dt);
}
export const ray = new T.Raycaster();
const plane = new T.Plane(new T.Vector3(0, 1, 0), 0),
  hit = new T.Vector3();
export function toIce(px, py) {
  ray.setFromCamera({ x: (px / innerWidth) * 2 - 1, y: 1 - (py / innerHeight) * 2 }, cam);
  return ray.ray.intersectPlane(plane, hit) ? [hit.x, hit.z] : null;
}
// Hand the graphics memory back as soon as this page is left, so the next one does not have to share it. (Coming back reloads.)
let gone = false;
addEventListener('pagehide', () => {
  gone = true;
  renderer.forceContextLoss();
});
canvas.addEventListener('webglcontextlost', e => {
  e.preventDefault();
  if (gone) return;
  tooMuch();
  setTimeout(() => location.reload(), 400);
});

// Downhill Dash swaps the sea for a mountain: everything of the floe is put away, then brought back exactly as it was.
let hidden = null,
  fogRest = 0;
const mist = new T.Color();
export function alps(on, look) {
  if (on === !!hidden) return;
  if (on) {
    view.bg = look.bg ? look.bg() : null;
    view.dust = look.dust ? new T.Color(look.dust) : null;
    curSky = '';
    setSky(look.sky);
    if (look.sun) sun.color.set(look.sun);
    if (look.i) sun.intensity = look.i;
    if (look.env) scene.environmentIntensity = look.env;
    if (view.bg) scene.background = view.bg;
    if (look.water) {
      waterMat.color.set(look.water);
      wu.shelf.value.set(look.shelf);
    }
    if (look.seaY !== undefined) water.position.y = look.seaY;
    if (look.amb) wu.amb.value.set(look.amb);
    hidden = look.stay
      ? []
      : [...scene.children, ...deck.children].filter(
          o =>
            o.visible &&
            !(look.water && o === water) &&
            o !== deck &&
            !o.isLight &&
            o !== sun.target &&
            o !== pts &&
            o !== snow &&
            !(o.parent === deck && o.isInstancedMesh),
        );
    hidden.forEach(o => {
      o.visible = false;
    });
    scene.fog.color.set(look.fog);
    scene.fog.near = look.near;
    scene.fog.far = look.far;
    Object.assign(Air.place, { sky: !look.bg, far: look.far > 180 ? 2.6 : 1, haze: look.far > 180 ? 0.9 : 1, rise: look.far > 180 ? 0.012 : 0.06, squeeze: 0, at: null, skip: 0 });
    fogRest = look.far;
    view.mode = 'race';
  } else {
    hidden.forEach(o => {
      o.visible = true;
    });
    hidden = null;
    Object.assign(Air.place, { sky: true, far: 1, haze: 1, rise: 0.06, squeeze: 0, low: 0, at: [0, 0, -1] });
    view.tilt = null;
    water.position.y = -0.42;
    view.bg = view.dust = null;
    {
      const was = map.sky;
      curSky = '';
      setSky(was);
    }
    scene.fog.near = 1e5;
    scene.fog.far = 2e5;
    view.sunAt = null;
    sun.target.position.set(0, 0, 0);
    sun.position
      .set(...SKY[curSky].sun)
      .normalize()
      .multiplyScalar(36);
    c.d = 14;
  }
}
// Opening shot: the camera is already waiting in its final place; the stage flies it in along view.track.
export function flyIn() {
  view.intro = 0;
}
// Everything slow happens here, behind the loading screen: pictures go to the graphics chip one by one,
// every shader is built, and one frame of each kind is drawn, so nothing stutters later.
export async function prewarm(extra = [], step = () => {}) {
  const rest = () => new Promise(r => setTimeout(r, 12));
  await skyReady;
  let k = 0;
  for (const t of textures) {
    R.initTexture(t);
    step((++k / textures.length) * 0.5);
    await rest();
  }

  const g = new T.Group(),
    tri = new T.BoxGeometry(0.01, 0.01, 0.01);
  g.position.y = -30;
  for (const m of [
    crateM,
    snowM,
    swirlM,
    new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide }),
    blobM,
    warnMat,
    rockMat,
    holeArt(1),
    holeArt(2),
    ...bumpM,
    ...extra,
  ]) {
    const a = new T.Mesh(tri, m),
      i = new T.InstancedMesh(tri, m, 1);
    a.castShadow = i.castShadow = !m.transparent;
    g.add(a, i);
  }
  g.add(
    new T.Sprite(qM),
    new T.Sprite(new T.SpriteMaterial({ map: qT, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, fog: false })),
    new T.Mesh(tri, new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, toneMapped: false })),
    new T.Mesh(tri, new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false })),
  );
  scene.add(g);
  makeSealOnce();
  sealO.visible = true;
  const was = view.mode;
  size();
  for (const m of ['aim', was]) {
    view.mode = m;
    quality.near = m !== 'aim';
    gather();
  }
  step(0.55);
  try {
    await Promise.race([R.compileAsync(scene, cam), new Promise(r => setTimeout(r, 5000))]);
  } catch {}
  step(0.8);
  await rest();
  g.position.y = 0;
  for (const o of g.children) o.frustumCulled = false;
  for (const m of ['aim', was]) {
    view.mode = m;
    frame(performance.now() / 1000, 0);
    step(m === 'aim' ? 0.9 : 1);
    await rest();
  }
  scene.remove(g);
  sealO.visible = false;
  view.mode = was;
  view.shake = 0;
  await measure();
}
function makeSealOnce() {
  if (!sealO) sealO = makeSeal();
  sealO.visible = false;
}
export const sunTo = (k, c) => {
  sun.intensity = k;
  if (c) sun.color.set(c);
};

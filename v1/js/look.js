// How everything on the island is lit and what it is made of. Three looks, chosen before anything is drawn (Menu, Look):
//   Real       the look worked out in Testburg: light that falls off softly, feathers and stitches you can see, wood with grain,
//              rock with cracks, snow with hollows and glints, and film that turns loud colours down. No ink. This is what everybody gets.
//   Storybook  two clean bands of light, flat colour and ink outlines (lf-look = 'ink')
//   Classic    three.js as it comes, with photographs for skies (lf-look = 'classic')
// It works by rewording three.js's own lighting text before any material is built, so no game has to know about it. Changing it
// needs a reload. Tune colours here; skies are in world.js.
import * as T from 'three';
const look = (() => {
  try {
    return localStorage.getItem('lf-look');
  } catch {
    return '';
  }
})();
export const story = look !== 'classic', // painted light of our own, in either of the first two looks
  real = story && look !== 'ink';
export const LOOK = real ? 'real' : story ? 'ink' : 'classic';
// Shared by every material: how strongly the sun lands, the colour of shade, and the soft light on the bright side.
const v3 = (x, y, z) => ({ x, y, z }); // plain on purpose: three.js copies real vectors per material, and these must stay shared
export const uK = { value: v3(0.2, 0.2, 0.2) },
  uS = { value: v3(0.16, 0.31, 0.62) },
  uL = { value: v3(0.24, 0.29, 0.36) };
export const PAL = real
  ? {
      day: { i: 3.6, s: [0.27, 0.36, 0.52], l: [0.27, 0.31, 0.36] },
      dusk: { i: 3.8, s: [0.32, 0.29, 0.44], l: [0.3, 0.27, 0.29] },
      night: { i: 1.5, s: [0.13, 0.2, 0.38], l: [0.2, 0.26, 0.37] },
    }
  : {
      day: { i: 3.6, s: [0.16, 0.31, 0.62], l: [0.24, 0.29, 0.36] },
      dusk: { i: 3.8, s: [0.29, 0.25, 0.52], l: [0.27, 0.26, 0.3] },
      night: { i: 1.5, s: [0.12, 0.2, 0.41], l: [0.22, 0.27, 0.37] },
    };
// Called every frame. env: how bright the scene asked its sky light to be, next to what is normal for this sky.
export function tune(sky, i, env) {
  const p = PAL[sky] || PAL.day,
    k = 0.205 * Math.min(2.2, (Math.max(0.2, i) / 3.6) ** -0.4),
    e = Math.max(0.2, env) ** 0.8;
  uK.value.x = uK.value.y = uK.value.z = k;
  ['x', 'y', 'z'].forEach((a, n) => {
    uS.value[a] = p.s[n] * e;
    uL.value[a] = p.l[n] * e;
  });
}
if (story && !real) {
  const C = T.ShaderChunk;
  for (const n of ['physical', 'standard']) Object.assign(T.ShaderLib[n].uniforms, { uLkK: uK, uLkS: uS, uLkL: uL });
  C.lights_pars_begin = 'uniform vec3 uLkK, uLkS, uLkL;\n' + C.lights_pars_begin;
  C.normal_fragment_maps = C.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale * .14;');
  // Materials that ask for it (userData.soft) read their picture a few sizes smaller, which turns fine texture into flat colour.
  C.map_fragment = C.map_fragment.replace(
    'vec4 sampledDiffuseColor = texture2D( map, vMapUv );',
    `#ifdef LKSOFT
	vec4 sampledDiffuseColor = texture2D( map, vMapUv, 3.5 );
#else
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
#endif`,
  );
  C.emissivemap_fragment += '\n totalEmissiveRadiance *= 1.35;'; // lamps and lit tiles lost the old film curve that made them shine
  C.lights_fragment_end += `
#if defined(STANDARD) && NUM_DIR_LIGHTS > 0
{
  vec3 kC = directionalLights[0].color, kD = diffuseColor.rgb;
  float kL = dot(kC, vec3(.3333)) + 1e-4, kA = dot(kD, vec3(.3333)) + 1e-3;
  float kQ = clamp(dot(reflectedLight.directDiffuse, vec3(.3333)) / kA * 3.14159 / kL, 0., 1.4);
  float kP = dot(reflectedLight.directSpecular, vec3(.3333)) / kL;
  float kR = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 3.);
  float kB = .45 * smoothstep(.08, .13, kQ) + .55 * smoothstep(.31, .38, kQ);
  kD = max(vec3(0.), mix(vec3(dot(kD, vec3(.3, .55, .15))), kD, 1.3));
  reflectedLight.directDiffuse = kD * kC * uLkK * kB;
  reflectedLight.indirectDiffuse = kD * mix(uLkS, uLkL, kB);
#ifdef LKSOFT
  reflectedLight.indirectDiffuse += uLkS * kR * .3 * (1. - kB);
#endif
  reflectedLight.directSpecular = kC * .045 * smoothstep(.10, .13, kP);
  reflectedLight.indirectSpecular *= .15 + .55 * metalnessFactor;
}
#endif`;
}
// ---- the Real look ----------------------------------------------------------------------------------
// From Testburg (testburg/src/look.js, lens.js), with every switch it was tried out behind settled, and with nothing left in that
// needs the picture drawn twice: phones pay for the light once, in the material itself.
// uWx: x how far shade gathers where things meet the ground (off on a mountain, where the ground is anywhere), z whether things show their grain
// uFire: a fire somewhere on the ice, and how brightly it burns
export const uWx = { value: { x: 1, y: 0, z: 1, w: 0 } },
  uFire = { value: { x: 0, y: 0, z: 0, w: 0 } };
// One repeating picture of noise that has been bent by more noise. Everything rough in this look is read from it.
export const uWarp = { value: null };
if (real) {
  const N = 256,
    rnd = (a, b, s) => {
      const q = Math.sin(a * 127.1 + b * 311.7 + s * 74.7) * 43758.5453;
      return q - Math.floor(q);
    },
    noise = (x, y, p, s) => {
      const i = Math.floor(x),
        j = Math.floor(y),
        u = (x - i) ** 2 * (3 - 2 * (x - i)),
        w = (y - j) ** 2 * (3 - 2 * (y - j)),
        m = n => ((n % p) + p) % p,
        q = (a, b) => rnd(m(i + a), m(j + b), s);
      return (q(0, 0) * (1 - u) + q(1, 0) * u) * (1 - w) + (q(0, 1) * (1 - u) + q(1, 1) * u) * w;
    },
    fbm = (x, y, p, s, n) => {
      let a = 0.5,
        o = 0;
      for (let i = 0; i < n; i++, a *= 0.5) o += a * noise(x * p * 2 ** i, y * p * 2 ** i, p * 2 ** i, s + i);
      return o;
    },
    D = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const u = x / N,
        w = y / N,
        h = fbm(u + 0.42 * (fbm(u, w, 3, 1, 2) - 0.4), w + 0.42 * (fbm(u, w, 3, 9, 2) - 0.4), 4, 20, 5) * 262;
      D.set([h, h, h, 255], (y * N + x) * 4);
    }
  const t = (uWarp.value = new T.DataTexture(D, N, N));
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.magFilter = T.LinearFilter;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  t.clone = () => t; // shared by every material

  const C = T.ShaderChunk;
  for (const n of ['physical', 'standard']) Object.assign(T.ShaderLib[n].uniforms, { uLkK: uK, uLkS: uS, uLkL: uL, uWx, uFire, uWarp });
  C.lights_pars_begin = 'uniform vec3 uLkK, uLkS, uLkL; uniform vec4 uFire;\n#ifndef LKWX\n#define LKWX\nuniform vec4 uWx;\n#endif\n' + C.lights_pars_begin;
  C.normal_fragment_maps = C.normal_fragment_maps.replace(
    'mapN.xy *= normalScale;',
    '#ifdef LKSOFT\n mapN.xy *= normalScale * 1.05;\n#else\n mapN.xy *= normalScale * .5;\n#endif',
  );
  C.map_fragment = C.map_fragment.replace(
    'vec4 sampledDiffuseColor = texture2D( map, vMapUv );',
    '#ifdef LKSOFT\n vec4 sampledDiffuseColor = texture2D( map, vMapUv, .2 );\n#else\n vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n#endif',
  );
  C.emissivemap_fragment += '\n totalEmissiveRadiance *= 1.35;';
  // What a painted thing is made of is told from its colour: pale is snow, brown is wood, grey is rock or metal, green is needles.
  // Measured on the thing itself, so the grain goes along when a crate flies.
  C.normal_pars_vertex += '\n#ifdef CRAFT\n varying vec3 vGP, vGN;\n#endif';
  C.beginnormal_vertex += '\n#ifdef CRAFT\n vGP = position; vGN = normal;\n#endif';
  C.normal_pars_fragment += '\n#ifdef CRAFT\n varying vec3 vGP, vGN; uniform sampler2D uWarp;\n#ifndef LKWX\n#define LKWX\n uniform vec4 uWx;\n#endif\n#endif';
  C.color_fragment += `
#ifdef CRAFT
if (uWx.z > .5) { // the first thing a slow phone goes without
  vec3 gn = abs(normalize(vGN)), gc = diffuseColor.rgb, gp = vGP * CRAFT;
  vec2 gq = gn.x > gn.z && gn.x > gn.y ? gp.zy : gn.y > gn.z ? gp.xz : gp.xy;
  float mx = max(gc.r, max(gc.g, gc.b)), mn = min(gc.r, min(gc.g, gc.b)), sat = (mx - mn) / max(mx, .02);
  float g1 = texture2D(uWarp, gq * .31).b, g2 = texture2D(uWarp, vec2(gq.x * 3.1, gq.y * .43) + .37).b, g3 = texture2D(uWarp, gq * 1.7).b;
  float snow = smoothstep(.42, .62, mn) * (1. - smoothstep(.3, .5, sat));
  float leaf = smoothstep(1.02, 1.3, gc.g / max(gc.r, .01)) * smoothstep(.98, 1.2, gc.g / max(gc.b, .01)) * (1. - smoothstep(.4, .6, mn));
  float wood = smoothstep(1.3, 2., gc.r / max(gc.b, .01)) * (1. - smoothstep(1.9, 3., gc.r / max(gc.g, .01))) * (1. - smoothstep(.45, .7, mx)) * (1. - leaf);
  float rock = (1. - smoothstep(.35, .6, sat)) * (1. - snow) * (1. - wood) * (1. - leaf);
  vec3 aS = gc * mix(vec3(.88, .935, 1.), vec3(1.015), smoothstep(.3, .6, g1 * .65 + g3 * .35));
  float ring = abs(fract(g2 * 5. + g1) - .5) * 2.;
  vec3 aW = gc * (.66 + .34 * smoothstep(0., .5, ring) + .45 * (g3 - .3)) * (1. - .4 * smoothstep(.64, .74, g1));
  vec3 aR = gc * (.7 + .5 * g3 + .36 * (g1 - .2)) * (.62 + .38 * smoothstep(0., .028, abs(g1 - .47)));
  vec3 aL = gc * (.62 + .6 * g2 + .5 * (g3 - .3));
  gc = mix(gc * (.93 + .16 * g3), aS, snow); gc = mix(gc, aW, wood); gc = mix(gc, aR, rock); gc = mix(gc, aL, leaf);
  diffuseColor.rgb = gc;
}
#endif`;
  C.lights_fragment_end += `
#if defined(STANDARD) && NUM_DIR_LIGHTS > 0
{
  vec3 kC = directionalLights[0].color, kD = diffuseColor.rgb, kSun = directionalLights[0].direction, kE = normalize(vViewPosition);
  float kL = dot(kC, vec3(.3333)) + 1e-4, kA = dot(kD, vec3(.3333)) + 1e-3;
  float kQ = clamp(dot(reflectedLight.directDiffuse, vec3(.3333)) / kA * 3.14159 / kL, 0., 1.4);
  vec3 kn = inverseTransformDirection(normal, viewMatrix), kM = cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz;
  float kU = kn.y, kR = pow(1. - clamp(dot(normal, kE), 0., 1.), 3.);
  // the sun's angle and the shadow falling on it are told apart, so soft shadows stay soft
  float kN = dot(normal, kSun), kS = clamp(kQ / max(kN, .05), 0., 1.);
#ifdef GROUND
  float kB = smoothstep(.04, .95, kN / max(inverseTransformDirection(kSun, viewMatrix).y, .3)) * kS;
#else
  float kB = kS * smoothstep(-.05, 1., kN);
#endif
  kD = max(vec3(0.), mix(vec3(dot(kD, vec3(.3, .55, .15))), kD, 1.06));
  reflectedLight.directDiffuse = kD * kC * uLkK * kB * 1.16;
  reflectedLight.indirectDiffuse = kD * mix(uLkS, uLkL, kB) * (.94 + .1 * kU);
  // light thrown back up by the snow, and the edge that glows with the sun behind it
  reflectedLight.indirectDiffuse += kD * (uLkL * vec3(.42, .5, .58) + kC * uLkK * .07) * smoothstep(.3, -.75, kU);
  float kH = smoothstep(-.1, .75, -dot(kE, kSun));
  reflectedLight.directSpecular = min(reflectedLight.directSpecular * .3, vec3(1.2)) + kC * uLkK * (kD * .6 + .12) * kR * kH * .75 * smoothstep(.95, .5, kU);
#ifdef LKSOFT
  reflectedLight.indirectDiffuse += uLkS * kR * .3 * (1. - kB);
#endif
  reflectedLight.indirectSpecular *= .15 + .55 * metalnessFactor;
#ifndef GROUND
  { float kT = uWx.x * smoothstep(.36, 0., kM.y) * smoothstep(-.3, -.02, kM.y) * smoothstep(.8, .3, kU); reflectedLight.indirectDiffuse *= 1. - .45 * kT; reflectedLight.directDiffuse *= 1. - .3 * kT; }
#endif
  if (uFire.w > .001) { vec3 kf = uFire.xyz - kM; float kfd = dot(kf, kf); reflectedLight.directDiffuse += kD * vec3(1., .42, .12) * uFire.w * (.3 + .7 * max(dot(kn, normalize(kf)), 0.)) / (1. + kfd * .5); }
}
#endif`;
  // Film: snow keeps its detail instead of burning out, dark goes a touch blue, and scenery is turned down a little. What players
  // have to find at a glance (penguins, cards, fish, boxes) is not scenery and keeps its colour.
  C.opaque_fragment =
    `#ifdef STANDARD
{
  vec3 fc = max(outgoingLight, vec3(0.)); float fl = dot(fc, vec3(.2126, .7152, .0722));
#if defined(CRAFT) || defined(GROUND) || defined(FAR)
  fc = max(vec3(0.), mix(vec3(fl), fc, .86));
#endif
  vec3 fh = 1.13 * (1. - exp(-fc * 1.5)); fc = mix(fc, fh, smoothstep(.0, .6, fl));
  outgoingLight = fc * mix(vec3(.95, 1., 1.06), vec3(1.003, 1., .996), smoothstep(.03, .7, fl));
}
#endif
` + C.opaque_fragment;
}
const def = (m, d) => {
  if (real) m.defines = { ...m.defines, ...d };
  return m;
};
// Made of something: wood, rock, snow and needles get their grain. n: how fine, against a thing about a metre across.
export const madeOf = (m, n = 1) => def(m, { CRAFT: n.toFixed(2) });
export const lying = m => def(m, { GROUND: '' }); // lies flat, so the sun's height is allowed for
export const scenic = m => def(m, { FAR: '' }); // scenery that has a picture of its own
export const soft = m => {
  if (story) m.defines = { ...m.defines, LKSOFT: '' };
  return m;
};
// ---- ink ------------------------------------------------------------------------------------------
// An outline is the same shape again, pushed out a hair along its corners, inside out and dark.
export const uPx = { value: new T.Vector2(400, 800) }; // screen size, for lines that are as thick near as far
export const inkM = new T.MeshBasicMaterial({ color: '#0d2c49', side: T.BackSide });
inkM.toneMapped = false;
inkM.onBeforeCompile = s => {
  s.uniforms.uPx = uPx;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 ink; uniform vec2 uPx;').replace(
    '#include <project_vertex>',
    `#include <project_vertex>
      vec3 iN = ink;
      #ifdef USE_INSTANCING
      iN = mat3(instanceMatrix) * iN;
      #endif
      vec2 iD = (projectionMatrix * vec4(normalMatrix * iN, 0.)).xy; float iL = length(iD);
      if (iL > 1e-6) gl_Position.xy += iD / iL * 2. / uPx * clamp(20. / gl_Position.w, .55, 1.7) * gl_Position.w;`,
  );
};
// Corners share one direction, or the outline would split open along every hard edge.
export function corners(g) {
  if (g.attributes.ink) return true;
  const p = g.attributes.position,
    n = g.attributes.normal;
  if (!p || !n || p.count > 24000) return false;
  const M = new Map(),
    K = new Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const k = Math.round(p.getX(i) * 500) + ',' + Math.round(p.getY(i) * 500) + ',' + Math.round(p.getZ(i) * 500);
    let q = M.get(k);
    if (!q) M.set(k, (q = [0, 0, 0]));
    q[0] += n.getX(i);
    q[1] += n.getY(i);
    q[2] += n.getZ(i);
    K[i] = q;
  }
  const a = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = K[i],
      l = Math.hypot(x, y, z);
    if (l > 0.01) a.set([x / l, y / l, z / l], i * 3);
    else a.set([n.getX(i), n.getY(i), n.getZ(i)], i * 3);
  }
  g.setAttribute('ink', new T.BufferAttribute(a, 3));
  return true;
}
const inked = [];
let on = !real;
// Outline a shape that is not drawn through batch.js. Follows its size, place and number of copies by itself.
export function ink(m) {
  if (!story || real || !corners(m.geometry)) return m;
  let o;
  if (m.isInstancedMesh) {
    o = new T.InstancedMesh(m.geometry, inkM, 1);
    o.instanceMatrix = m.instanceMatrix;
    Object.defineProperty(o, 'count', { get: () => m.count, set() {} });
  } else o = new T.Mesh(m.geometry, inkM);
  o.frustumCulled = m.frustumCulled;
  o.boundingSphere = m.boundingSphere;
  o.raycast = () => {};
  o.visible = on;
  o.isInk = true;
  inked.push(o);
  m.add(o);
  return m;
}
// Outlines of things that are about to be thrown away.
export function unink(root) {
  root.traverse(o => {
    const i = o.isInk ? inked.indexOf(o) : -1;
    if (i >= 0) inked.splice(i, 1);
  });
}
export function inkOn(k) {
  on = k;
  for (const o of inked) o.visible = k;
}

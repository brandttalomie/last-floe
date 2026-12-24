// The Storybook look: every lit surface gets two clean bands of light and coloured shadows, and solid things get an ink outline.
// It works by rewording three.js's own lighting text before any material is built, so no game has to know about it.
// "Classic look" in the menu switches it off for this phone (needs a reload). Tune colours here; skies are in world.js.
import * as T from 'three';
export const story = (() => {
  try {
    return localStorage.getItem('lf-look') !== 'classic';
  } catch {
    return true;
  }
})();
// Shared by every material: how strongly the sun lands, the colour of shade, and the soft light on the bright side.
const v3 = (x, y, z) => ({ x, y, z }); // plain on purpose: three.js copies real vectors per material, and these must stay shared
export const uK = { value: v3(0.2, 0.2, 0.2) },
  uS = { value: v3(0.16, 0.31, 0.62) },
  uL = { value: v3(0.24, 0.29, 0.36) };
export const PAL = {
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
if (story) {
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
let on = true;
// Outline a shape that is not drawn through batch.js. Follows its size, place and number of copies by itself.
export function ink(m) {
  if (!story || !corners(m.geometry)) return m;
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

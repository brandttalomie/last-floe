// Testburg's look: the game's Storybook light, plus every surface and air upgrade, each behind a number that can be switched live.
// The game's own files (src/game) import this in place of js/look.js, so real penguins and guns get all of it.
import * as T from 'three';
export const story = true;
const v = (x = 0, y = 0, z = 0, w = 0) => ({ x, y, z, w }); // plain on purpose: three.js copies real vectors per material
export const U = {
  uLkK: { value: v(0.2, 0.2, 0.2) },
  uLkS: { value: v(0.16, 0.31, 0.62) },
  uLkL: { value: v(0.24, 0.29, 0.36) },
  uF1: { value: v(1, 1, 1, 1) }, // new light, contact shade, warped drifts, snow on props
  uF2: { value: v(1, 1, 1, 1) }, // haze, edge wear, fabric threads, glow in ice
  uF3: { value: v(1, 1, 0, 0) }, // sparkle, wind, time
  uFlash: { value: v() }, // where a gun is flashing, and how strongly
  uFire: { value: v() }, // the same for the campfire
  uHc: { value: v(0.6, 0.8, 0.95) }, // haze away from the sun
  uHw: { value: v(1, 0.8, 0.6) }, // haze towards it
  uHz: { value: v(0.012, 0.06, 26, 120) }, // haze: how thick, how fast it thins out higher up. Old fog: near, far
  uSd: { value: v(0, 1, 0) },
  uOne: { value: 1 }, // one look for the whole town
  uFin: { value: 1 }, // the finished picture: rippled snow, feathers that catch the light, clouds with soft edges
  uLn: { value: v(0, 0, 1, 0) }, // src/lens.js: how far the camera stepped back, real surfaces, exposure, where trees thin out
};
// ---- one repeating picture of warped noise: rg is its slope, b its height, a a second finer noise --------------------
export const N = 256;
const H = new Float32Array(N * N);
export const warpT = (() => {
  const rnd = (a, b, s) => {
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
        q1 = fbm(u, w, 3, 1, 2) - 0.4,
        q2 = fbm(u, w, 3, 9, 2) - 0.4; // one noise bends the next: domain warping
      H[y * N + x] = fbm(u + 0.42 * q1, w + 0.42 * q2, 4, 20, 5);
    }
  const at = (x, y) => H[((y + N) % N) * N + ((x + N) % N)],
    c = f => Math.max(0, Math.min(255, 127.5 + f * 900));
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++)
      D.set([c(at(x - 1, y) - at(x + 1, y)), c(at(x, y - 1) - at(x, y + 1)), at(x, y) * 262, rnd(x, y, 5) * 255], (y * N + x) * 4);
  const t = new T.DataTexture(D, N, N);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.magFilter = T.LinearFilter;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  t.clone = () => t; // shared by every material
  return t;
})();
U.uWarp = { value: warpT };
export const bump = (x, z) => {
  const f = n => ((n % 1) + 1) % 1,
    a = f(x) * N,
    b = f(z) * N,
    i = Math.floor(a),
    j = Math.floor(b),
    q = (m, n) => H[((j + n) % N) * N + ((i + m) % N)],
    u = a - i,
    w = b - j;
  return (q(0, 0) * (1 - u) + q(1, 0) * u) * (1 - w) + (q(0, 1) * (1 - u) + q(1, 1) * u) * w;
};
const C = T.ShaderChunk;
// Soft shadows took 17 looks at the shadow picture for every dot. Five of them, the corners and the middle, say whether there is an edge
// anywhere near: only there the other twelve are needed. And the side away from the sun is dark whatever stands in front of it
{
  const S0 = 'shadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 )',
    i = C.shadowmap_pars_fragment.indexOf(S0),
    end = ') * ( 1.0 / 17.0 );',
    j = C.shadowmap_pars_fragment.indexOf(end, i),
    body = C.shadowmap_pars_fragment.slice(i, j + end.length),
    tap = (x, y) => `texture2DCompare( shadowMap, shadowCoord.xy + vec2( ${x}, ${y} ), shadowCoord.z )`,
    L = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap';
  if (i < 0 || j < 0 || !C.lights_fragment_begin.includes(L)) throw new Error('look.js: three.js draws shadows in another way now');
  C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace(
    body,
    `float five = ${[tap('dx0', 'dy0'), tap('dx1', 'dy0'), tap('dx0', 'dy1'), tap('dx1', 'dy1'), tap('0.', '0.')].join(' + ')};
    if (five < .5 || five > 4.5) shadow = five * .2; else { ${body} }`,
  );
  C.lights_fragment_begin = C.lights_fragment_begin.replace(L, L.replace('receiveShadow )', 'receiveShadow && dot( geometryNormal, directLight.direction ) > 0. )'));
}
// Snow, wool, wood and feathers do not mirror anything. three.js worked out what they would mirror all the same: the sun's gloss, and two
// looks into the picture of the sky, for every dot. Rough things skip it. Ice, metal, wet snow and glass go on as before
{
  const spec = 'reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );',
    dull = 'material.roughness > .62 && max(material.specularColor.r, max(material.specularColor.g, material.specularColor.b)) < .1',
    one = 'iblIrradiance += getIBLIrradiance( geometryNormal );',
    two = 'radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );';
  for (const [k, a] of [['lights_physical_pars_fragment', spec], ['lights_fragment_maps', one], ['lights_fragment_maps', two]]) {
    if (!C[k].includes(a)) throw new Error('look.js: three.js works gloss out in another way now');
    C[k] = C[k].replace(a, `if (!(${dull})) { ${a} }`);
  }
}
export const DECL = 'uniform vec3 uLkK, uLkS, uLkL, uHc, uHw, uSd; uniform vec4 uF1, uF2, uF3, uFlash, uFire, uHz; uniform sampler2D uWarp; uniform vec4 uLn; uniform float uOne, uFin;\n';
for (const n of ['physical', 'standard', 'basic', 'points', 'sprite']) Object.assign(T.ShaderLib[n].uniforms, U);
// ---- haze instead of flat fog. It is thicker low down, and glows towards the sun --------------------------------------
C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFV;\n#endif';
C.fog_vertex = '#ifdef USE_FOG\n vFV = mvPosition.xyz;\n#endif';
C.fog_pars_fragment = '';
export const HAZE = `
vec3 hazed(vec3 c, vec3 rel) {
  float d = length(rel); if (uF2.x <= 0.) return mix(c, uHc, smoothstep(uHz.z, uHz.w, d)); vec3 r = rel / max(d, .001); d = max(d - uLn.x, 0.);
  float k = uHz.y * r.y, camH = exp(-max(cameraPosition.y, 0.) * uHz.y);
  float q = clamp(d * k, -3., 60.); if (abs(q) < .002) q = .002; float a = 1. - exp(-uHz.x * camH * d * (1. - exp(-q)) / q);
  float g = pow(max(dot(r, normalize(uSd)), 0.), 5.);
  vec3 n = mix(c, mix(uHc, uHw, g), clamp(a * (1. + .5 * g), 0., .96));
  return mix(mix(c, uHc, smoothstep(uHz.z, uHz.w, d)), n, uF2.x);
}`;
C.common += '\n#define HAS_COMMON\n';
C.fog_pars_fragment = '#ifdef USE_FOG\n varying vec3 vFV;\n#ifndef LKDECL\n#define LKDECL\n' + DECL + '#endif\n' + HAZE + '\n#endif';
C.fog_fragment = '';
C.tonemapping_fragment = '#ifdef USE_FOG\n gl_FragColor.rgb = hazed(gl_FragColor.rgb, (vec4(vFV, 0.) * viewMatrix).xyz);\n#endif\n' + C.tonemapping_fragment;
// ---- surfaces -------------------------------------------------------------------------------------------------------
C.normal_pars_vertex += '\n#ifdef WEAR\n varying vec3 vON;\n#endif';
C.beginnormal_vertex += '\n#ifdef WEAR\n vON = normal;\n#endif';
C.normal_pars_fragment += '\n#ifdef WEAR\n varying vec3 vON;\n#endif';
C.color_fragment += `
#ifdef STANDARD
{
  vec3 wP = cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz;
#ifdef WEAR
  if (uF2.y > 0.) { // a part that is switched off is skipped, not worked out and thrown away: that is what makes the speed tests true
  // rounded corners are the only places whose normal leans between two sides, and corners are what gets rubbed bare
  vec3 oN = abs(normalize(vON)); float ew = smoothstep(.1, .26, 1. - max(oN.x, max(oN.y, oN.z)) + (texture2D(uWarp, wP.xz * .9 + wP.y).b - .5) * .22) * uF2.y;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.35 + vec3(.16, .15, .13), ew);
  diffuseColor.rgb *= 1. - .22 * uF2.y * smoothstep(.55, .72, texture2D(uWarp, wP.xy * .7 + wP.z * .4).b); }
#endif
#ifdef WEAVE
  if (uF2.z > 0.) { vec2 tq = vMapUv * WEAVE, tf = fwidth(tq); float tk = (1. - smoothstep(.25, .8, max(tf.x, tf.y))) * uF2.z, ov = mod(floor(tq.x) + floor(tq.y), 2.);
  vec2 ts = sin(fract(tq) * 3.1416); diffuseColor.rgb *= mix(1., mix(ts.x, ts.y, ov) * .55 + .62, tk); }
#endif
#ifdef SNOWCAP
  // snow stays where a surface faces the sky, measured in the world, so it sits right however a thing is turned
  if (uF1.w > 0.) { float cap = smoothstep(.5, .66, inverseTransformDirection(normalize(vNormal), viewMatrix).y + (texture2D(uWarp, wP.xz * .42 + wP.y * .2).b - .5) * .7) * uF1.w * SNOWCAP;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .93, 1.), cap); }
#endif
}
#endif`;
C.normal_fragment_maps = C.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale * mix(.14, .42, uF1.x);');
C.map_fragment = C.map_fragment.replace(
  'vec4 sampledDiffuseColor = texture2D( map, vMapUv );',
  `#ifdef LKSOFT
	vec4 sampledDiffuseColor = texture2D( map, vMapUv, 3.5 );
#else
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
#endif`,
);
C.emissivemap_fragment += '\n totalEmissiveRadiance *= 1.35;';
C.lights_pars_begin = '#ifndef LKDECL\n#define LKDECL\n' + DECL + '#endif\n' + C.lights_pars_begin;
C.lights_fragment_end += `
#if defined(STANDARD) && NUM_DIR_LIGHTS > 0
{
  vec3 kC = directionalLights[0].color, kD = diffuseColor.rgb, kSun = directionalLights[0].direction;
  float kL = dot(kC, vec3(.3333)) + 1e-4, kA = dot(kD, vec3(.3333)) + 1e-3;
  float kQ = clamp(dot(reflectedLight.directDiffuse, vec3(.3333)) / kA * 3.14159 / kL, 0., 1.4);
  float kP = dot(reflectedLight.directSpecular, vec3(.3333)) / kL;
  float kR = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 3.);
  float kB = .45 * smoothstep(.08, .13, kQ) + .55 * smoothstep(.31, .38, kQ);
  vec3 kM = cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz, kn = inverseTransformDirection(normal, viewMatrix);
  float kU = kn.y;
  if (uF1.x > .5) {
    // the sun's angle and the shadow falling on it are told apart, so soft shadows stay soft
    float kN = dot(normal, kSun), kS = clamp(kQ / max(kN, .05), 0., 1.);
#ifdef GROUND
    kB = smoothstep(.04, .95, kN / max(inverseTransformDirection(kSun, viewMatrix).y, .3)) * kS;
#else
    kB = (.45 * smoothstep(.03, .19, kN) + .55 * smoothstep(.22, .46, kN)) * mix(1., kS, smoothstep(0., .12, kN));
#endif
  }
  kD = max(vec3(0.), mix(vec3(dot(kD, vec3(.3, .55, .15))), kD, 1.3));
  // finished: the shadows of clouds drift over the town, so there is always something light against something dark
  if (uFin > 0.) kB *= 1. - uFin * .62 * smoothstep(.5, .4, texture2D(uWarp, kM.xz * .0165 + vec2(uF3.z * .0016, .31)).b + (texture2D(uWarp, kM.xz * .06 - uF3.z * .001).b - .5) * .16);
  reflectedLight.directDiffuse = kD * kC * uLkK * kB;
  reflectedLight.indirectDiffuse = kD * mix(uLkS, uLkL, kB);
#ifdef LKSOFT
  reflectedLight.indirectDiffuse += uLkS * kR * .3 * (1. - kB);
  // the outermost feathers stand up and let light through: cool from the sky all round, warm where the sun is behind. It lifts a penguin off
  // whatever is behind it, and stops it looking like plastic
  if (uFin > 0.) { float kf = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 2.2) * (.7 + .6 * texture2D(uWarp, vViewPosition.xy * 3.1).b);
    reflectedLight.indirectDiffuse += uFin * kf * ((kD * .55 + .1) * uLkL * 1.5 * (.6 + .4 * kU) + (kD * .5 + .08) * kC * uLkK * .3 * smoothstep(-.5, .6, dot(normal, kSun) + .35)); }
#endif
  reflectedLight.directSpecular = kC * .045 * smoothstep(.10, mix(.13, .2, uF1.x), kP);
  reflectedLight.indirectSpecular *= .15 + .55 * metalnessFactor;
  if (uF1.x > .5) {
    reflectedLight.indirectDiffuse *= .92 + .1 * kU;
    reflectedLight.indirectDiffuse += kD * (uLkL * vec3(.42, .5, .58) + kC * uLkK * .07) * smoothstep(.3, -.75, kU);
    float kH = smoothstep(-.1, .75, -dot(normalize(vViewPosition), kSun));
    reflectedLight.directSpecular += kC * uLkK * (kD * .6 + .12) * kR * kH * .75 * smoothstep(.95, .5, kU);
  }
#ifndef GROUND
  if (uF1.y > 0.) { float kT = uF1.y * smoothstep(.36, 0., kM.y) * smoothstep(-.3, -.02, kM.y) * smoothstep(.8, .3, kU);
  reflectedLight.indirectDiffuse *= 1. - .45 * kT; reflectedLight.directDiffuse *= 1. - .3 * kT; }
#endif
#ifdef ICE
  // light gets into ice and comes out blue: most where it is thin, and from behind
  if (uF2.w > 0.) { float kV = clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.);
  reflectedLight.indirectDiffuse += uF2.w * (vec3(.02, .3, .46) * pow(1. - kV, 1.5) + vec3(.05, .42, .55) * pow(max(dot(-normalize(vViewPosition), kSun), 0.), 3.) * .8 + vec3(.0, .07, .13)) * (.35 + kL * .3); }
#endif
  // a gun going off, and the campfire, light whatever is near them
  if (uFlash.w > .001) { vec3 kf = uFlash.xyz - kM; float kfd = dot(kf, kf); reflectedLight.directDiffuse += kD * vec3(1., .62, .24) * uFlash.w * (.35 + .65 * max(dot(kn, normalize(kf)), 0.)) / (1. + kfd * .55); }
  if (uFire.w > .001) { vec3 kf = uFire.xyz - kM; float kfd = dot(kf, kf); reflectedLight.directDiffuse += kD * vec3(1., .42, .12) * uFire.w * (.3 + .7 * max(dot(kn, normalize(kf)), 0.)) / (1. + kfd * .5); }
}
#endif`;
const def = (m, d) => ((m.defines = { ...m.defines, ...d }), m);
export const soft = m => def(m, { LKSOFT: '' });
export const snowy = (m, k = '1.') => def(m, { SNOWCAP: k });
export const worn = m => def(m, { WEAR: '' });
export const icy = m => def(m, { ICE: '' });
const white = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
white.needsUpdate = true;
export const woven = (m, n = '60.') => ((m.map = white), def(m, { WEAVE: n }));
// ---- ink, as in the game -----------------------------------------------------------------------------------------------
export const uPx = { value: new T.Vector2(400, 800) };
export const inkM = new T.MeshBasicMaterial({ color: '#0d2c49', side: T.BackSide });
inkM.onBeforeCompile = s => {
  s.uniforms.uPx = uPx;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 ink; uniform vec2 uPx;').replace(
    '#include <project_vertex>',
    `#include <project_vertex>
      vec3 iN = ink;
      #ifdef USE_INSTANCING
      iN = mat3(instanceMatrix) * iN;
      #endif
      #ifdef USE_SKINNING
      iN = mat3(skinMatrix) * iN;
      #endif
      vec2 iD = (projectionMatrix * vec4(normalMatrix * iN, 0.)).xy; float iL = length(iD);
      if (iL > 1e-6) gl_Position.xy += iD / iL * 2. / uPx * clamp(20. / gl_Position.w, .55, 1.7) * gl_Position.w;`,
  );
};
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
    a.set(l > 0.01 ? [x / l, y / l, z / l] : [n.getX(i), n.getY(i), n.getZ(i)], i * 3);
  }
  g.setAttribute('ink', new T.BufferAttribute(a, 3));
  return true;
}
export function ink(m) {
  if (!corners(m.geometry)) return m;
  const o = new T.Mesh(m.geometry, inkM);
  o.raycast = () => {};
  o.isInk = true;
  m.add(o);
  return m;
}
export const unink = () => {};
// Asked for by the game's own files (v1/js/look.js has the real ones). Here surfaces come from town.js and lens.js, so nothing is done
export const real = false;
export const madeOf = m => m;
export const lying = m => m;
export const scenic = m => m;
export const uFire = { value: v() };

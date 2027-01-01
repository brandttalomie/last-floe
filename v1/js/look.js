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
      day: { i: 3.7, s: [0.16, 0.31, 0.62], l: [0.24, 0.29, 0.36] },
      dusk: { i: 4.7, s: [0.29, 0.25, 0.52], l: [0.27, 0.26, 0.3] },
      night: { i: 1.6, s: [0.12, 0.2, 0.41], l: [0.22, 0.27, 0.37] },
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
// Testburg's own: the shader text below is testburg/src/look.js with the settled parts of lens.js worked in. Change it there first.
const v = (x = 0, y = 0, z = 0, w = 0) => ({ x, y, z, w }); // plain on purpose: three.js copies real vectors per material
export const U = {
  uLkK: uK,
  uLkS: uS,
  uLkL: uL,
  uF1: { value: v(1, 1, 1, 1) }, // new light, contact shade, warped drifts, snow on props
  uF2: { value: v(1, 1, 1, 1) }, // haze, edge wear, fabric threads, glow in ice
  uF3: { value: v(1, 1, 0, 1) }, // sparkle, wind, time, grain
  uFlash: { value: v() }, // where a gun is flashing, and how strongly
  uFire: { value: v() }, // the same for a campfire
  uHc: { value: v(0.6, 0.8, 0.95) }, // haze away from the sun
  uHw: { value: v(1, 0.8, 0.6) }, // haze towards it
  uHz: { value: v(0.0045, 0.06, 26, 120) }, // haze: how thick, how fast it thins out higher up. Old fog: near, far
  uSd: { value: v(0, 1, 0) },
  uOne: { value: 1 },
  uLn: { value: v(0, 1, 0.84, 0) }, // how far the camera stepped back, real surfaces, exposure
  uWarp: { value: null },
};
export const uFire = U.uFire;
const N = 256,
  H = real ? new Float32Array(N * N) : null;
U.uWarp.value = real && (() => {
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
export const bump = (x, z) => {
  if (!H) return 0.47;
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
export const DECL = 'uniform vec3 uLkK, uLkS, uLkL, uHc, uHw, uSd; uniform vec4 uF1, uF2, uF3, uFlash, uFire, uHz; uniform sampler2D uWarp; uniform vec4 uLn; uniform float uOne;\n';
export const HAZE = `
vec3 hazed(vec3 c, vec3 rel) {
  float d = length(rel); if (uF2.x <= 0.) return mix(c, uHc, smoothstep(uHz.z, uHz.w, d)); vec3 r = rel / max(d, .001); d = max(d - uLn.x, 0.);
  float k = uHz.y * r.y, camH = exp(-max(cameraPosition.y, 0.) * uHz.y);
  float q = clamp(d * k, -3., 60.); if (abs(q) < .002) q = .002; float a = 1. - exp(-uHz.x * camH * d * (1. - exp(-q)) / q);
  float g = pow(max(dot(r, normalize(uSd)), 0.), 5.);
  vec3 n = mix(c, mix(uHc, uHw, g), clamp(a * (1. + .5 * g), 0., .96));
  return mix(mix(c, uHc, smoothstep(uHz.z, uHz.w, d)), n, uF2.x);
}`;
if (real) {
const C = T.ShaderChunk;
for (const n of ['physical', 'standard', 'basic', 'points', 'sprite']) Object.assign(T.ShaderLib[n].uniforms, U);
// ---- haze instead of flat fog. It is thicker low down, and glows towards the sun --------------------------------------
C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFV;\n#endif';
C.fog_vertex = '#ifdef USE_FOG\n vFV = mvPosition.xyz;\n#endif';
C.fog_pars_fragment = '';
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
  if (uF1.w > 0.) { float cap = smoothstep(.5, .66, inverseTransformDirection(normalize(vNormal), viewMatrix).y + (texture2D(uWarp, wP.xz * .42 + wP.y * .2).b - .5) * .3) * uF1.w * SNOWCAP;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .93, 1.), cap); }
#endif
}
#endif`;
C.normal_fragment_maps = C.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale * (.85);');
C.map_fragment = C.map_fragment.replace(
  'vec4 sampledDiffuseColor = texture2D( map, vMapUv );',
  `#ifdef LKSOFT
	vec4 sampledDiffuseColor = texture2D( map, vMapUv, .3 );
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
    kB = kS * smoothstep(-.05, 1., kN);
#endif
  }
  kD = max(vec3(0.), mix(vec3(dot(kD, vec3(.3, .55, .15))), kD, 1.04));
  reflectedLight.directDiffuse = kD * kC * uLkK * kB;
  reflectedLight.indirectDiffuse = kD * mix(uLkS, uLkL, kB);
#ifdef LKSOFT
  reflectedLight.indirectDiffuse += uLkS * kR * .3 * (1. - kB);
#endif
  reflectedLight.directSpecular *= .3;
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
  // What a painted thing is made of is told from its colour: pale is snow, brown is wood, grey is rock or metal, green is needles.
  // Measured on the thing itself, so the grain goes along when a crate flies.
  C.normal_pars_vertex += '\n#ifdef CRAFT\n varying vec3 vGP, vGN;\n#endif';
  C.beginnormal_vertex += '\n#ifdef CRAFT\n vGP = position; vGN = normal;\n#endif';
  C.normal_pars_fragment += '\n#ifdef CRAFT\n varying vec3 vGP, vGN;\n#endif';
  C.color_fragment += `
#ifdef CRAFT
if (uF3.w > .5) { // the first thing a slow phone goes without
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
  // Snow you stand on, in the hollows the wind cut, with glints that come and go as you move (testburg/src/town.js)
  C.normal_fragment_maps += `
#ifdef GROUND
  { vec2 gq = (cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz).xz; vec4 a1 = texture2D(uWarp, gq * .058), a2 = texture2D(uWarp, gq.yx * .21 + .37), a3 = texture2D(uWarp, gq * .9);
  vec2 gSl = ((a1.xy - .5) * 1.5 + (a2.yx - .5) * .6 + (a3.xy - .5) * .22 * smoothstep(16., 3., length(vViewPosition))) * uF1.z * GROUND;
  normal = normalize(normal + (viewMatrix * vec4(gSl.x, 0., gSl.y, 0.)).xyz); diffuseColor.rgb *= 1. + (a1.b - .47) * .3 * uF1.z; }
#endif`;
  C.opaque_fragment = `#ifdef STANDARD
#ifdef GROUND
  { vec2 gq = (cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz).xz * 46.; vec2 cell = floor(gq), cf = fract(gq) - .5; float hh = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
  float lum = dot(diffuseColor.rgb, vec3(.333)); outgoingLight += vec3(1.1, 1.15, 1.25) * step(.975, fract(hh * 17. + dot(normalize(vViewPosition), vec3(5., 9., 3.)))) * smoothstep(.34, .1, length(cf)) * smoothstep(17., 5., vViewPosition.z) * uF3.x * smoothstep(.45, .7, lum); }
#endif
  outgoingLight *= uLn.z;
#endif
` + C.opaque_fragment;
}
const def = (m, d) => {
  if (real) m.defines = { ...m.defines, ...d };
  return m;
};
// Made of something: wood, rock, snow and needles get their grain. n: how fine, against a thing about a metre across.
export const madeOf = (m, n = 1) => def(m, { CRAFT: n.toFixed(2) });
export const lying = (m, k = 1) => def(m, { GROUND: k.toFixed(2) }); // ground: k how deep the wind has cut it
export const scenic = m => def(m, { FAR: '' }); // scenery that has a picture of its own
export const snowy = (m, k = '1.') => def(m, { SNOWCAP: k }); // carries snow on whatever faces the sky
let white = null;
export const woven = (m, n = '60.') => {
  white ||= new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  white.needsUpdate = true;
  if (real) m.map = white;
  return def(m, { WEAVE: n });
};
export const worn = m => def(m, { WEAR: '' }); // corners rubbed bare
export const icy = m => def(m, { ICE: '' }); // light gets in and comes out blue
// Bends in the wind, more the higher up. Works for one tree and for a wood drawn in one go
export const windy = (m, k = 1, thin = 0) => {
  if (!real) return m;
  const was = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    was?.call(m, s, r);
    // one that stands between you and your penguin thins out instead of filling the picture
    if (thin)
      s.fragmentShader = s.fragmentShader.replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
  if (smoothstep(${(thin * 0.72).toFixed(2)}, ${thin.toFixed(2)}, 1. / gl_FragCoord.w) < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) * .96 + .02) discard;`,
      );
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uF3;').replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
  {
#ifdef USE_INSTANCING
    vec3 b = (modelMatrix * instanceMatrix[3]).xyz;
#else
    vec3 b = modelMatrix[3].xyz;
#endif
    float h = position.y * position.y * ${(0.016 * k).toFixed(4)} * uF3.y; transformed.x += h * (.9 + 1.1 * sin(uF3.z * 1.3 + b.x * .6) + .5 * sin(uF3.z * 4.1 + b.z + position.y)); transformed.z += h * .5 * sin(uF3.z * 2.3 + b.x + position.x * 2.); }`,
    );
  };
  m.customProgramCacheKey = () => 'windy' + k + thin + (was || '');
  return m;
};
// Cloth on a pole: whatever is further than r from its middle ripples
export const flown = (m, r = 0.08) => {
  if (!real) return m;
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uF3;').replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
  { float d = max(0., length(position.xz) - ${r.toFixed(3)}), w = .35 + uF3.y * .5; vec3 b = vec3(0.);
#ifdef USE_INSTANCING
    b = instanceMatrix[3].xyz;
#endif
    transformed.z += d * w * .34 * sin(uF3.z * (5. + uF3.y) - d * 5. + b.x + b.z); transformed.y += d * d * w * .1 * sin(uF3.z * 3.1 + b.z) - d * d * max(0., .5 - w) * .3; }`,
    );
  };
  m.customProgramCacheKey = () => 'flown' + r;
  return m;
};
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

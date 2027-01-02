// Nothing in the way: whatever stands between the camera and what you are looking at thins out, as the trees already do.
// Over the shoulder that is everything nearer than your own penguin. In Town and Follow it is the place, never the penguins: those are
// what you are looking at. The snow itself never thins. All of it hangs on two numbers in the shader, and is skipped when they are nothing.
import * as T from 'three';
import { inkM } from './look.js';
import { mats, falls, fire, FIRE } from './town.js';
const { max, min, tan, PI } = Math,
  C = T.ShaderChunk;
// uCl: middle of the clear part (x, y, at one meter), how far it reaches, one over half the height of the view
// uCm: 1 for penguins too, thin when closer than y, whole again at z, wide by high
export const uCl = { value: { x: 0, y: 0, z: 0, w: 1 } },
  uCm = { value: { x: 0, y: 0, z: 0, w: 1 } };
for (const n of ['physical', 'standard', 'basic']) Object.assign(T.ShaderLib[n].uniforms, { uCl, uCm });
const DECL = `uniform vec4 uCl, uCm;
float seen(vec3 v, vec3 p, float scenery, bool whole) { // from the camera, z forwards: where the thing stands, and this point of it. How much is left
  float k = 1.;
  if (uCl.z > 0. && v.z > .1 && (uCm.x > .5 || scenery > .5)) {
    vec2 q = (v.xy / v.z - uCl.xy) * uCl.w / vec2(uCm.w, 1.); float r = length(q), wide = uCm.x < .5 ? .74 : whole ? 99.   : 1.7,
          reach = uCl.z + (whole || scenery > .5 ? 0. : .35); // capes and scarf ends hang in front of whoever wears them, and go when they go
    k = max(smoothstep(reach - .25, reach + .1, v.z), smoothstep(wide * .86, wide, r));
  }
  if (uCm.z > 0.) k = min(k, smoothstep(uCm.y, uCm.z, uCm.x > .5 ? length(p) : uCm.x < -.5 ? p.z : v.z));
  return k;
}
// what is whole stays whole: without the .996 one dot in 250 fell out of everything, and the snow behind showed as white specks
void thin(vec3 v, vec3 p, float scenery, bool whole) { if (uCl.z + uCm.z <= 0.) return; float k = seen(v, p, scenery, whole); if (k < .996 && k < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) + .004) discard; }
`;
C.color_pars_fragment += '\n#if defined(STANDARD) && !defined(GROUND) && !defined(KEEP)\n' + DECL + '#endif';
// a crate, a tree or a penguin goes as one thing, by where it stands. Only what is too large for that opens up in part
// Only the first half of a shader is told that it draws many at a time, so that half passes it on: vWho.w is 1 for one whole thing
const WHOLE = '#if defined(STANDARD) && !defined(GROUND) && !defined(LARGE) && !defined(KEEP)';
C.normal_pars_vertex += `\n${WHOLE}\n varying vec4 vWho;\n#endif`;
C.beginnormal_vertex += `\n${WHOLE}\n { vec4 wO = vec4(0., 0., 0., 1.); vWho.w = 0.;\n#ifdef SCENERY\n vWho.w = 1.;\n#endif\n#ifdef USE_INSTANCING\n wO = instanceMatrix * wO; vWho.w = 1.;\n#endif\n vWho.xyz = (modelViewMatrix * wO).xyz + (viewMatrix * vec4(0., .45, 0., 0.)).xyz; }\n#endif`;
C.normal_pars_fragment += `\n${WHOLE}\n varying vec4 vWho;\n#endif`;
C.color_fragment = `#if defined(STANDARD) && !defined(GROUND) && !defined(KEEP)
{
  vec3 cv = vec3(-vViewPosition.xy, vViewPosition.z), cw = cv; bool whole = false;
#ifndef LARGE
  whole = vWho.w > .5; if (whole) cw = vec3(vWho.xy, -vWho.z);
#endif
#ifdef SCENERY
  thin(cw, cv, 1., whole);
#else
  thin(cw, cv, 0., whole);
#endif
#ifdef TREE
  // A tree goes by its trunk, but its branches reach out a good way from there: one beside you, or just past the camera, filled the picture.
  // How far is the trunk from the line between the lens and you? Just beyond you it stays, but you show through
  if (uCl.z > 0.) { float to = uCl.z + .55, past = max(0., cw.z - to), d = length(vec2(cw.x - uCl.x * clamp(cw.z, 0., to), past + max(0., -cw.z)));
    float k = max(smoothstep(1.5, 2.3, d), .4 * smoothstep(.1, .6, past)); if (k < .996 && k < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) + .004) discard; }
#endif
}
#endif
${C.color_fragment}`;
for (const n in mats) mats[n].defines = { ...mats[n].defines, SCENERY: '' };
export const scenery = (m, large) => ((m.defines = { ...m.defines, SCENERY: '', ...(large && { LARGE: '' }) }), m);
[mats.log, mats.roof, mats.floor, mats.drift, mats.icicle, mats.rock, mats.iron, mats.glass, mats.clear].forEach(m => scenery(m, true));
// the outlines go with what they are drawn round. Penguins are drawn many at a time, the place one thing at a time
const was = inkM.onBeforeCompile;
inkM.onBeforeCompile = s => {
  was(s);
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec4 vInk;').replace('#include <project_vertex>', '#include <project_vertex>\n vInk = vec4(mvPosition.xyz, 1.);\n#ifdef USE_INSTANCING\n vInk = vec4((modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz + (viewMatrix * vec4(0., .45, 0., 0.)).xyz, 0.);\n#endif');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vInk;\n' + DECL).replace('#include <color_fragment>', '#include <color_fragment>\n thin(vec3(vInk.xy, -vInk.z), vec3(vInk.xy, -vInk.z), vInk.w, vInk.w < .5);');
};
const v = new T.Vector3();
const step = (a, b, x) => ((x = max(0, min(1, (x - a) / (b - a)))), x * x * (3 - 2 * x));
// the same sum for one place, for the fire and the waterfall, which have shaders of their own
function left(cam, x, y, z) {
  const { x: cx, y: cy, z: reach, w } = uCl.value,
    m = uCm.value;
  v.set(x, y, z).applyMatrix4(cam.matrixWorldInverse);
  if (-v.z < 0.1) return 0;
  const r = Math.hypot(((v.x / -v.z - cx) * w) / m.w, (v.y / -v.z - cy) * w),
    wide = m.x ? 2.6 : 0.74; // the fire is as wide as it is tall, so it goes sooner
  return reach > 0 ? max(step(reach - 0.25, reach + 0.1, -v.z), step(wide * 0.86, wide, r)) : 1;
}
// Leaving out dots can stop a phone from skipping what is hidden behind something, whether or not any are left out. So with the switch off
// it is taken out of every shader, and the speed test can say what it really costs
let kept = false;
export function keep(scene, v) {
  if (v === kept) return;
  kept = v;
  const seenM = new Set();
  scene.traverse(o => o.material && [o.material].flat().forEach(m => m.isMeshStandardMaterial && seenM.add(m)));
  for (const m of seenM) {
    if (v) m.defines = { ...m.defines, KEEP: '' };
    else if (m.defines) delete m.defines.KEEP;
    m.needsUpdate = true;
  }
}
// only what comes too close to the lens, and of that only the part that does: the other end of a whale stays
export function nearLens(a, b) {
  none();
  Object.assign(uCm.value, { x: -1, y: a, z: b });
}
export function none() {
  fire.k.value = falls.k.value = 1;
  uCl.value.z = uCm.value.y = uCm.value.z = 0;
}
// at: what the camera looks at. all: over the shoulder. own: how far the camera is from your own penguin
export function clear(cam, at, all, own, skip = 0, long = 0) { // long: on your belly you reach farther back
  v.copy(at).applyMatrix4(cam.matrixWorldInverse);
  const z = -v.z,
    m = uCm.value;
  if (z < 0.4) uCl.value.z = 0;
  else Object.assign(uCl.value, { x: v.x / z, y: v.y / z, z: max(0, z - (all ? 0.55 + long : 0.8)), w: 1 / tan((cam.fov * PI) / 360) });
  m.x = all ? 1 : 0;
  m.w = all ? max(0.6, cam.aspect) : max(0.6, min(1.25, cam.aspect));
  // close to the lens there is nothing worth seeing. When a wall leaves the camera no room, that is your own back
  const near = all ? max(0, min(1, (1.8 - own) / 0.5)) : 0;
  m.y = all ? 0.45 + 0.9 * near : skip;
  m.z = all ? 1 + 1.4 * near : skip && skip + 1.2; // and what the long lens stepped back past
  fire.k.value = all ? left(cam, FIRE[0], 0.7, FIRE[1]) : 1; // in Town the fire is something to look at
  falls.k.value = min(left(cam, 10.7, 1.6, -9.8), skip ? step(skip, skip + 1.2, -v.z) : 1);
}

// Weather, as one set of numbers everything else reads. It never jumps: it drifts from what it was to what it is going to be.
import * as T from 'three';
import { scene } from './world.js';
import { U } from './look.js';
const KINDS = {
  clear: { snow: 0, wind: 0.8, fog: 1, dim: 1, storm: 0 },
  snow: { snow: 0.45, wind: 1, fog: 2.6, dim: 0.84, storm: 0.25 },
  blizzard: { snow: 1, wind: 3.4, fog: 11, dim: 0.62, storm: 1 },
};
export const sky = { ...KINDS.clear, kind: 'clear' };
export const setWeather = k => (sky.kind = k);
const N = 3600,
  p = new Float32Array(N * 3);
for (let i = 0; i < N; i++) p.set([Math.random() * 18, Math.random() * 9, Math.random() * 18], i * 3);
const g = new T.BufferGeometry();
g.setAttribute('position', new T.BufferAttribute(p, 3));
const u = { ...U, off: { value: new T.Vector3() }, s: { value: 600 }, a: { value: 0 }, w: { value: 1 }, c: { value: new T.Vector3() } };
const flakes = new T.Points(
  g,
  new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: u,
    // a box of flakes that travels with the camera and wraps round, so it is always snowing where you look
    vertexShader:
      'uniform vec3 off,c;uniform float s;varying float f;varying float st;uniform float w;void main(){st=clamp((w-1.2)*.45,0.,1.);vec3 q=position+off*(.75+.5*fract(position.x*7.3));q.x+=sin(off.y*.9+position.z*3.)*.35;q=mod(q-c+vec3(9.,4.5,9.),vec3(18.,9.,18.))+c-vec3(9.,4.5,9.);vec4 m=viewMatrix*vec4(q,1.);float d=-m.z;f=smoothstep(.4,1.6,d)*smoothstep(9.,6.5,length(q-c));gl_PointSize=clamp((.03+.035*fract(position.y*5.))*s/d*(1.+1.6*st),1.,30.);gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform float a;varying float f;varying float st;void main(){vec2 p=gl_PointCoord-.5;p=vec2(p.x*.93+p.y*.37*st,p.y+p.x*.4*st);p.y*=1.+3.*st;gl_FragColor=vec4(.95,.98,1.,a*f*smoothstep(.5,.2,length(p)));\n#include <colorspace_fragment>\n}',
  }),
);
flakes.frustumCulled = false;
flakes.renderOrder = 9;
scene.add(flakes);
export function weatherTick(dt, on, cam, px, few) {
  const to = KINDS[on ? sky.kind : 'clear'],
    k = 1 - Math.exp(-dt * 0.7);
  for (const n in to) sky[n] += (to[n] - sky[n]) * k;
  u.off.value.x += dt * sky.wind * 1.5 * (U.uF3.value.y > 0 ? 1 : 0.2);
  u.off.value.y -= dt * (0.9 + sky.wind * 0.35);
  u.off.value.z += dt * Math.sin(u.off.value.x * 0.1) * 0.3;
  u.c.value.copy(cam.position);
  u.s.value = px;
  u.w.value = sky.wind;
  u.a.value = Math.min(1, sky.snow * 2.2);
  flakes.visible = sky.snow > 0.01;
  g.setDrawRange(0, Math.round(N * Math.min(1, sky.snow * 1.05) * (few ? 0.4 : 1)));
}

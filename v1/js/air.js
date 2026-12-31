// The air of the island: sky, mountains, wind, falling snow, haze and shafts of sun, worked out in Testburg and used by every game.
// Everything that moves in the wind reads the same number (uF3.y), so trees, flags, scarves, smoke and flakes always agree.
import * as T from 'three';
import { U, real, DECL } from './look.js';
import { S, heaven, peaks, uFar, uSt, aimTime, setTime, now, stormAir, TIMES } from './sky.js';
import { sky, setWeather, falling, weatherTick } from './weather.js';
import { lens } from './film.js';
export { TIMES, sky, heaven, falling };
const { min, max, sin, exp } = Math;
export const uAir = { value: 1 }; // how much of the shafts is there
const light = { color: new T.Color(), intensity: 1, dir: new T.Vector3(0, 1, 0) }; // what the sky says the sun is; games may say otherwise
let R, pm;
const envS = new T.Scene(),
  envs = {};
export function begin(renderer, scene) {
  R = renderer;
  pm = new T.PMREMGenerator(R);
  heaven.traverse(o => (o.raycast = () => {}));
  scene.add(heaven, ...falling, shafts);
}
// The time of day. Gives back one picture of the whole sky, for things to reflect
export function hour(id) {
  aimTime(id);
  setTime(1, light);
  aim(S.sd.value);
  if (!envs[id]) {
    const st = uSt.value,
      up = heaven.position.clone();
    uSt.value = 0;
    heaven.position.set(0, 0, 0);
    const d = heaven.children[0].clone();
    d.scale.setScalar(1);
    envS.add(d);
    envs[id] = pm.fromScene(envS, 0.02, 1, 400).texture;
    envS.remove(d);
    uSt.value = st;
    heaven.position.copy(up);
  }
  return envs[id];
}
// ---- light you can see in the air: sheets that lean along the sun, always a little way ahead of the camera ----------------------
export const shafts = new T.Group();
{
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    uniforms: { ...U, k: uAir, c: S.sunC },
    vertexShader: 'varying vec2 u;varying vec3 w,v;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;q=viewMatrix*q;v=q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader:
      'varying vec2 u;varying vec3 w,v;uniform float k;uniform vec3 c;' +
      DECL +
      'void main(){float e=smoothstep(0.,.45,u.x)*smoothstep(1.,.55,u.x)*smoothstep(0.,.25,u.y)*smoothstep(1.,.7,u.y);float n=texture2D(uWarp,w.xz*.09+vec2(uF3.z*.012,w.y*.05)).b;gl_FragColor=vec4(c*e*(.25+n)*k*.17*smoothstep(1.5,5.,length(v)),1.);}',
  });
  for (let i = 0; i < 7; i++)
    for (const r of [0, 1.57]) {
      const o = new T.Mesh(new T.PlaneGeometry(0.9 + (i % 3) * 0.45, 9), m);
      o.at = [-7 + i * 2.1, -5.6 - ((i * 37) % 5) * 1.7, r];
      o.renderOrder = 7;
      o.raycast = () => {};
      shafts.add(o);
    }
}
const UP = new T.Vector3(0, 1, 0),
  D = new T.Vector3();
function aim(d) {
  D.copy(d).setY(max(0.35, d.y)).normalize();
  for (const o of shafts.children) {
    o.position.set(o.at[0], 3, o.at[1]);
    o.quaternion.setFromUnitVectors(UP, D);
    o.rotateY(o.at[2]);
  }
}
// ---- every picture ----------------------------------------------------------------------------------------------------------------
const rest = { x: 0, y: 0, z: 0 };
export const wind = () => U.uF3.value.y;
export const place = {
  sky: true, // false: indoors, a cave, or somewhere with a sky of its own
  low: 0, // how high the ground is where the camera is looking
  far: 1, // how much further off the mountains stand
  haze: 1, // thicker than usual, or thinner
  rise: 0.06, // how fast haze thins out higher up
  shaft: 1,
  thick: 7, // a storm may close in, but never so far that nobody can play
  skip: 0, // how far the camera stepped back to use a longer lens
  at: [0, 0, -1], // where the shafts of sun fall
  squeeze: 0, // 0 to 1: a game's own whiteout or blackout closing in
  gust: 0, // extra wind for a moment, from a blast or an avalanche
};
const v = new T.Vector3();
export function airTick(t, dt, cam, px, fog, few) {
  U.uF3.value.z = t % 5000;
  place.gust *= exp(-dt * 1.4);
  weatherTick(dt, true, cam, px, few, cam);
  U.uF3.value.y = min(2.9, sky.wind / 0.8 + place.gust);
  U.uLn.value.z = 0.84 * now.expo;
  U.uLn.value.x = place.skip; // a long lens stands further back, but the air it looks through does not get thicker for that
  U.uHz.value.x = now.haze * min(place.thick, sky.fog) * place.haze;
  U.uHz.value.y = place.rise;
  uSt.value = sky.storm;
  S.k.value.z = t % 5000;
  S.k.value.w = 1;
  stormAir(sky.storm);
  // a game's own fog: a cave, a whiteout, the lights going out
  const q = place.sky ? place.squeeze : 1,
    F = fog.color;
  U.uF2.value.x = 1 - q;
  U.uHz.value.z = fog.near;
  U.uHz.value.w = fog.far;
  if (q > 0) for (const [n, c] of [['x', F.r], ['y', F.g], ['z', F.b]]) (U.uHc.value[n] += (c - U.uHc.value[n]) * q), (U.uHw.value[n] += (c - U.uHw.value[n]) * q);
  heaven.visible = place.sky;
  heaven.position.set(cam.position.x, min(cam.position.y, place.low + 2.2), cam.position.z);
  heaven.scale.setScalar(place.far);
  uFar.value = place.far;
  const k = min(1, place.skip / 14);
  peaks.scale.set(1 + 0.65 * k, 1 - 0.42 * k, 1 + 0.65 * k);
  cam.getWorldDirection(v);
  uAir.value = now.shaft * (1 - sky.storm) * place.shaft * (1 - q) * max(0, min(1, 1.6 + v.y * 2.6)); // from above they would only be streaks
  shafts.visible = uAir.value > 0.02 && place.sky;
  if (shafts.visible) {
    if (place.at) shafts.position.set(...place.at);
    else shafts.position.copy(cam.position).add(cam.getWorldDirection(v).setY(0).normalize().multiplyScalar(12)).setY(place.low);
  }
}
// ---- a fire that is alive: one sheet that always faces you, bent by moving noise and by the wind (testburg/src/town.js) ------------
export function blaze(size = 1.7) {
  const o = new T.Mesh(
    new T.PlaneGeometry(size, size).translate(0, size * 0.48, 0),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { ...U },
      vertexShader: 'varying vec2 q;void main(){q=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;p.xyz+=vec3(1.,0.,0.)*position.x+up*position.y;gl_Position=projectionMatrix*p;}',
      fragmentShader:
        'varying vec2 q;' +
        DECL +
        `void main(){float t=uF3.z;vec2 p=vec2((q.x-.5)*2.,q.y);vec2 w=(texture2D(uWarp,vec2(p.x*.16,p.y*.22-t*.34)).rg-.5)*vec2(1.5,.7)*p.y+(texture2D(uWarp,vec2(p.x*.34+.4,p.y*.4-t*.62)).rg-.5)*.9*p.y;p+=w+vec2(uF3.y*p.y*p.y*-.22,0.);
      float b=texture2D(uWarp,vec2(p.x*.24+.2,p.y*.28-t*.5)).b;float d=1.-abs(p.x)*(1.35+p.y*2.1)-p.y*.95+(b-.5)*1.5*smoothstep(0.,.35,p.y);d*=smoothstep(0.,.09,q.y);
      vec3 c=mix(vec3(.95,.14,.02),vec3(1.,.42,.04),smoothstep(.12,.17,d));c=mix(c,vec3(1.,.75,.18),smoothstep(.36,.41,d));c=mix(c,vec3(1.,.97,.72),smoothstep(.62,.67,d));
      gl_FragColor=vec4(c,smoothstep(.02,.07,d));
      #include <colorspace_fragment>
      }`,
    }),
  );
  o.renderOrder = 6;
  o.raycast = () => {};
  return o;
}
export { setWeather, lens, now };

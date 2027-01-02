// The machine behind the picture: the renderer, the sun with its shadows, the light of the sky, how sharp the picture is, and the loop that
// asks for the next one. What is in the picture is none of its business: main.js hands over what it needs with wire().
import * as T from 'three';
import { scene, cam, uAsp } from './world.js';
import { uPx } from './look.js';
import { dome } from './sky.js';
import { Pace } from './pace.js';
import { perf } from './perf.js';
import { bake, count as baked } from './shade.js';
const { min, round } = Math,
  $ = id => document.getElementById(id);
export const phone = matchMedia('(pointer:coarse)').matches;
export const R = new T.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' });
R.toneMapping = T.NoToneMapping;
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFShadowMap;
export const sun = new T.DirectionalLight();
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1536 : 2048);
Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 5, far: 60 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.035;
bake(R, sun);
scene.add(sun, sun.target);
sun.target.position.set(0, 0, -1);
const pm = new T.PMREMGenerator(R),
  envS = new T.Scene();
export const envs = {};
// the light that comes from the whole sky, one picture of it for each time of day
export function env(id) {
  if (!envs[id]) {
    const d = dome.clone();
    envS.add(d);
    envs[id] = pm.fromScene(envS, 0.02, 1, 400).texture;
    envS.remove(d);
  }
  return envs[id];
}
// the light inside the card house: a warm ceiling, a dark floor, and the wall of glass on one side. Made like the skies, so nothing has to be
// put together again when you go in
export function roomLight(id) {
  const k = 'in ' + id;
  if (!envs[k]) {
    const dark = id === 'night', glow = { day: [5, '#eef3f2'], dusk: [3, '#f6b98c'], alpen: [3.4, '#efb9c6'], night: [0.8, '#5f7fb4'] }[id],
      side = (c, v) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(v), side: T.BackSide }),
      b = new T.Mesh(new T.BoxGeometry(24, 9, 22), [side(glow[1], glow[0]), side('#e8b67c', 1.5), side('#ffd29a', dark ? 2.9 : 3.3), side('#b07a4c', 1.5), side('#f0c48c', 1.9), side('#f0c48c', 1.9)]);
    envS.add(b);
    envs[k] = pm.fromScene(envS, 0.03, 1, 400).texture;
    envS.remove(b);
    b.geometry.dispose();
  }
  return envs[k];
}
// ---- how sharp, and when -------------------------------------------------------------------------------------------------------
const PR = min(devicePixelRatio || 1, phone ? 1.5 : 2), // 1.5 is what version 3 was measured at; 1.75 was a third more to draw
  pace = new Pace(PR);
// What the rest reads and sets. pr: dots for each point of the screen. loading: still behind the loading screen. testing: a speed test is running
export const pic = { PR, pace, pr: pace.at, loading: true, testing: false, fps: 60 };
// Another size wipes the picture. So it waits until just before the next one is drawn: done at once, the page behind it showed for a moment,
// as a blue flash, each time a phone that could not keep up was given fewer pixels
let resized = true;
export const size = () => (resized = true);
// called right before drawing
export function fit() {
  if (!resized) return;
  resized = false;
  R.setPixelRatio(pic.pr);
  R.setSize(innerWidth, innerHeight, false);
  cam.aspect = innerWidth / innerHeight;
  uAsp.value = cam.aspect;
  uPx.value.set(innerWidth, innerHeight);
}
// ---- the loop --------------------------------------------------------------------------------------------------------------
let last = 0,
  acc = 0,
  frames = 0,
  still = 0,
  // parked: nothing moves and nothing is drawn. time: how much of a picture's time passes in the town. rest: how many pictures the shadows
  // wait. draw: the picture. eased: told after each half second whether the phone keeps up
  app = { parked: () => false, time: real => real, rest: () => 1, draw() {}, eased() {} };
export const wire = o => (app = o);
export function frame(ms) {
  requestAnimationFrame(frame);
  if (app.parked()) return void (last = ms);
  const took = min(1000, ms - last || 16),
    real = min(0.1, took / 1000);
  last = ms;
  const dt = app.time(real);
  const c0 = performance.now();
  // shadows are drawn every other picture: half the work of the second most expensive pass, and nobody can see a sixtieth of a second
  // While there is a lot of smoke to draw they wait a little longer, so the two never land on the same picture for long
  still++;
  const due = still > app.rest();
  if (due) still = 0;
  R.shadowMap.autoUpdate = due;
  const made = baked.made,
    programs = R.info.programs.length;
  app.draw(dt, real);
  R.shadowMap.autoUpdate = true;
  perf.frame(took, performance.now() - c0, (due ? 1 : 0) | (baked.made > made ? 2 : 0) | (R.info.programs.length > programs ? 4 : 0));
  acc += real;
  if (++frames && acc > 0.5) {
    pic.fps = frames / acc;
    $('fps').textContent = round(pic.fps) + ' fps';
    // a phone that cannot keep up gets fewer pixels before it gets fewer effects
    if (!document.hidden && !pic.testing && acc < 1.2 && pace.tick(pic.fps)) (pic.pr = pace.at), size();
    if (!pic.testing) app.eased(pace.at < pace.top * 0.8);
    acc = frames = 0;
  }
}

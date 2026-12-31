// SnowLab: snow you can dig, carry, pile and roll through, drawn with Testburg's look.
import * as T from 'three';
import { Penguin } from 'game/penguin.js';
import { gather, quality } from 'game/batch.js';
import { jobs } from 'game/assets.js';
import { U, uPx, snowy, ink } from '../src/look.js';
import { scene, cam, hAt, puff, puffs, uPt, uAsp, uShape, uLean, trails } from '../src/world.js';
import { mats, uG, PINE, tree, trees, barrelG, add, paint } from '../src/town.js';
import { setTime, aimTime, S, now, dome, uSt } from '../src/sky.js';
import { sky, setWeather, weatherTick } from '../src/weather.js';
import { lens, lean, stand, develop, choose, grain } from '../src/lens.js';
import { Gait } from '../src/gait.js';
import { shape, bearing } from '../src/bodies.js';
import { Actor } from '../src/actor.js';
import { Sway } from '../src/sway.js';
import { shapeOf } from '../src/cloth.js';
import { Pace } from '../src/pace.js';
import { bump } from '../src/look.js';
import { snow } from './field.mjs';
import { N, SPAN } from './snow.mjs';
import { Surface, beyond } from './surface.mjs';
import { makePhysics } from './physics.mjs';
const $ = id => document.getElementById(id),
  { sin, cos, PI, min, max, hypot, atan2, random } = Math,
  r2 = () => random() * 2 - 1,
  clamp = (x, a, b) => max(a, min(b, x)),
  canvas = $('view'),
  phone = matchMedia('(pointer:coarse)').matches,
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  SNOW = new T.Color('#eaf6ff'),
  WHITE = new T.Color('#ffffff');
quality.mirror = false;
// ---- picture: set up as in Testburg's main.js -----------------------------------------------------------------------------
const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
R.toneMapping = T.NoToneMapping;
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFShadowMap;
const sun = new T.DirectionalLight();
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1536 : 2048);
Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 5, far: 60 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.035;
scene.add(sun, sun.target);
const pm = new T.PMREMGenerator(R),
  envS = new T.Scene(),
  envs = {};
// ---- the place ------------------------------------------------------------------------------------------------------------
const surface = new Surface(snow),
  land = surface.mesh;
surface.update();
scene.add(land, beyond());
for (const [x, z, k] of [[-7.4, -6.6, 1.25], [-9.6, -3.4, 1.05], [-5.2, -9.4, 1.4], [-1.8, -11.5, 1.2], [3.2, -10.2, 1.45], [7.2, -7.4, 1.2], [9.4, -3.2, 1.35], [-10.4, 2.4, 1.3], [10.6, 2.6, 1.1], [-8.6, 7.8, 1.2], [9.2, 8.4, 1.35]]) tree(x, z, k, Math.abs((x * 7) | 0), false);
{
  // the wood behind, in one draw
  const L = [],
    m = new T.Matrix4(),
    up = new T.Vector3(0, 1, 0);
  for (let i = 0; L.length < 110; i++) {
    const a = i * 2.39996 + sin(i * 7.7) * 0.4,
      r = 15 + ((i * 0.618) % 1) * 24;
    L.push([cos(a) * r, sin(a) * r]);
  }
  const wood = snowy(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: T.DoubleSide }), '.6');
  const o = new T.InstancedMesh(PINE[0], grain(wood, 3), L.length);
  L.forEach(([x, z], i) => o.setMatrixAt(i, m.compose(new T.Vector3(x, hAt(x, z) - 0.1, z), new T.Quaternion().setFromAxisAngle(up, i), new T.Vector3(1, 1, 1).multiplyScalar(1.1 + (i % 7) * 0.13))));
  o.frustumCulled = false;
  scene.add(o);
}
const lumpy = (r, s, k, c1, c2, n = 4) => {
  // a ball pushed in and out by the same noise as the snow
  const g = new T.SphereGeometry(r, 12 * n, 8 * n),
    p = g.attributes.position,
    c = [],
    A = new T.Color(c1),
    B = new T.Color(c2),
    q = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / r,
      y = p.getY(i) / r,
      z = p.getZ(i) / r,
      f = 1 + (bump(x * 0.16 + s + y * 0.09, z * 0.16 + y * 0.12) - 0.47) * k;
    p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f);
    q.copy(A).lerp(B, bump(x * 0.3 + s, y * 0.5 + z * 0.2)).toArray(c, i * 3);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  g.computeVertexNormals();
  return g;
};
for (const [x, z, r, sx, sy, s] of [[-6.8, 4.6, 0.75, 1.3, 0.8, 0.1], [7.4, -0.6, 0.9, 1.1, 0.9, 0.4], [6.6, 6.4, 0.6, 1.4, 0.7, 0.7], [-3.6, -7.2, 0.95, 1.5, 0.8, 0.9], [0.9, -8.1, 0.55, 1.2, 0.9, 0.3]]) {
  const o = add(lumpy(r, s, 1.5, '#5c6f86', '#8496a8'), mats.rock, x, hAt(x, z) + r * 0.18, z, s * 9);
  o.scale.set(sx, sy, 1);
}
const ballM = grain(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), 4),
  ballOf = r => {
    const o = add(lumpy(r, 0.2, 0.34, '#eaf3fb', '#ffffff'), ballM);
    return o;
  };
const snowball = ballOf(0.38),
  carrying = ballOf(0.29),
  drum = add(barrelG('#3d8fc0', '#30373d').translate(0, -0.48, 0).scale(0.78, 0.76, 0.78), mats.wood);
const marker = new T.Mesh(new T.RingGeometry(0.27, 0.33, 48).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#ffc51f', transparent: true, opacity: 0.9, depthTest: false, fog: false }));
marker.visible = false;
scene.add(marker);
// ---- the look: Now is everything Testburg has, Before is the light and ink the game has today -----------------------------------
const look = { after: true, ink: false, hour: 'day', weather: 'clear' },
  on = () => look.after;
let base = { i: 1, haze: 0.0045, env: 1 },
  skyT = 1;
function env(id) {
  if (!envs[id]) {
    const d = dome.clone();
    envS.add(d);
    envs[id] = pm.fromScene(envS, 0.02, 1, 400).texture;
    envS.remove(d);
  }
  return envs[id];
}
function skySet(u) {
  setTime(u * u * (3 - 2 * u), sun);
  sun.position.copy(sun.dir).multiplyScalar(30);
  if (u >= 0.5 || !scene.environment) scene.environment = env(look.hour);
  base = { i: now.i, haze: now.haze, env: (look.hour === 'night' ? 1.3 : 1) * (1 - 0.3 * sin(PI * u)) };
}
function setHour(id, at) {
  look.hour = id;
  const was = now;
  if (!envs[id]) {
    // photograph the sky as it will be, then go back to where it was
    const st = uSt.value;
    aimTime(id);
    setTime(1, sun);
    uSt.value = 0;
    env(id);
    uSt.value = st;
  }
  aimTime(id, was);
  skySet((skyT = at || calm ? 1 : 0));
  press();
}
function apply() {
  const n = look.after ? 1 : 0;
  Object.assign(U.uF1.value, { x: n, y: n, z: n, w: n });
  Object.assign(U.uF2.value, { x: n, y: n, z: n, w: n });
  U.uF3.value.x = n;
  S.k.value.w = n;
  uG.k.value.set(0, 1, 0, 0); // footprints only: no street, blood or sea here
  uG.w.value.x = 0;
  uShape.value = uLean.value.x = n;
  sun.shadow.radius = n ? 4 : 2;
  choose(n, n, look.ink || !n);
  for (const b of birds) shape(b, !!n);
  press();
}
function press() {
  for (const b of document.querySelectorAll('[data-look]')) {
    const [k, v] = b.dataset.look.split(':');
    b.setAttribute('aria-pressed', String(String(look[k]) === v || (v === 'flip' && look[k])));
  }
}
for (const b of document.querySelectorAll('[data-look]'))
  b.onclick = () => {
    const [k, v] = b.dataset.look.split(':');
    if (k === 'hour') return setHour(v);
    if (k === 'weather') setWeather((look.weather = v));
    if (k === 'after') look.after = v === 'true';
    if (k === 'ink') look.ink = !look.ink;
    apply();
  };
$('bLook').onclick = () => $('bLook').setAttribute('aria-expanded', String(!($('look').hidden = !$('look').hidden)));
// ---- penguins, with Testburg's bodies, faces, scarves and walk -----------------------------------------------------------------
const START = [[0, 2.8], [-2.9, -1.7], [3.3, -1.7]];
let clock = 0,
  lastContact = 0;
const birds = [[5, { h: 'trapper', p: 'solid', f: 0 }, 0], [0, { h: 'beanie', p: 'stripe', f: 0 }, 1], [3, { h: 'santa', p: 'solid', f: 0 }, 3]].map(([ci, wear, i], n) => {
  const k = new Penguin(ci, wear),
    b = { k, i, n, sp: 0, act: new Actor(k, wear, ci), sway: new Sway(k, wear) };
  [k.x, k.z] = START[n];
  k.y = snow.sample(k.x, k.z);
  k.yaw = k.face = n ? [0, 0.7, -0.7][n] : PI;
  b.gait = new Gait(k, (f, v) => {
    if (n === 0 && v > 0.12) trails.add(f.x, f.z, 0.25, PI / 2 - f.yaw, [1, 1, 1], 0.6, -1, 0.56);
    if (n === 0 && v > 0.12 && clock - lastContact > 0.06) snow.stamp(f.x, f.z, 0.004), (lastContact = clock);
    if (n === 0 && v > 0.9) for (let q = 0; q < 2; q++) puff(f.x, hAt(f.x, f.z) + 0.04, f.z, r2() * 0.5, 0.4 + random() * 0.6, r2() * 0.5, 0.06, 0.4, SNOW);
  });
  return b;
});
const hero = birds[0].k;
// ---- what you can do -------------------------------------------------------------------------------------------------------------
let P, ball, barrel;
let lastRev = -1,
  colliderRev = -1,
  meshMs = 0,
  physicsMs = 0,
  commits = 0,
  maxErr = 0;
function commit() {
  if (snow.revision === lastRev) return;
  const t = performance.now();
  surface.update();
  meshMs = performance.now() - t;
  if (P) {
    P.update(snow.h);
    colliderRev = snow.revision;
    maxErr = 0;
    for (let z = 0; z < N; z += 8) for (let x = 0; x < N; x += 8) maxErr = max(maxErr, Math.abs(P.sample(x, z) - snow.h[z * N + x]));
  }
  physicsMs = performance.now() - t - meshMs;
  lastRev = snow.revision;
  commits++;
}
let mode = 'walk',
  target = null,
  action = null,
  queue = [],
  demo = false,
  carryDisplay = 0;
const say = text => ($('message').textContent = text);
function burst(x, z, up) {
  const y = hAt(x, z);
  for (let i = 0; i < 26; i++) puff(x + r2() * 0.22, y + 0.06 + random() * 0.12, z + r2() * 0.22, r2() * 0.9, 0.5 + random() * (up ? 2 : 1.1), r2() * 0.9, 0.05 + random() * 0.09, 0.5 + random() * 0.35, i % 3 ? SNOW : WHITE);
  for (let i = 0; i < 6; i++) puff(x + r2() * 0.2, y + 0.12, z + r2() * 0.2, r2() * 0.35 + U.uF3.value.y * 0.25, 0.25, r2() * 0.35, 0.5, 0.9, SNOW, -0.1, 0.16);
}
function setMode(v) {
  mode = v;
  demo = false;
  queue = [];
  target = null;
  action = null;
  marker.visible = false;
  for (const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
  say({ walk: 'Tap the snow to walk. Drag to look around.', scoop: 'Tap the snow to scoop some up.', deposit: 'Tap where to pack the snow you carry.', push: 'Tap where the ball should roll.' }[v]);
}
for (const b of document.querySelectorAll('[data-mode]')) b.onclick = () => setMode(b.dataset.mode);
function order(x, z, m = mode) {
  x = clamp(x, -4.4, 4.4);
  z = clamp(z, -4.4, 4.4);
  if (m === 'push') {
    if (!P) return;
    const pos = P.read(ball).p,
      d = new T.Vector2(x - pos[0], z - pos[2]);
    if (d.length() > 0.01) d.normalize(), P.impulse(ball, d.x * 13, 0.5, d.y * 13), say('Rolling.');
    return;
  }
  const a = new T.Vector2(hero.x - x, hero.z - z);
  if (a.length() < 0.03) a.set(0, 1);
  a.normalize().multiplyScalar(m === 'walk' ? 0 : 0.5);
  target = { x: x + a.x, z: z + a.y, ox: x, oz: z, mode: m };
  marker.position.set(x, hAt(x, z) + 0.04, z);
  marker.visible = !demo;
  action = null;
}
function runDemo() {
  demo = true;
  queue = [];
  target = null;
  action = null;
  marker.visible = false;
  say('Building a wall: scoop, carry, pack.');
  const sites = [[-0.9, -0.8], [-0.6, -1.12], [-0.25, -1.28], [0.1, -1.28], [0.45, -1.14], [0.75, -0.85]];
  for (let round = 0; round < 2; round++)
    for (let k = 0; k < sites.length; k++) {
      const [x, z] = sites[k];
      queue.push([-2.1 - (k % 2) * 0.45, -0.25 + Math.floor(k / 2) * 0.65, 'scoop'], [x, z, 'deposit']);
    }
  nextDemo();
}
function nextDemo() {
  if (queue.length) order(...queue.shift());
  else {
    demo = false;
    say('Wall finished. Scoop or add more.');
  }
}
$('demo').onclick = runDemo;
function reset() {
  snow.reset();
  target = action = null;
  demo = false;
  queue = [];
  trails.clear();
  birds.forEach((b, i) => {
    [b.k.x, b.k.z] = START[i];
    b.k.y = snow.sample(...START[i]);
    b.gait.reset();
  });
  commit();
  P.reset(ball, 2, 0.85, 2);
  P.reset(barrel, 3.8, 0.9, 0.4);
  setMode('walk');
}
$('reset').onclick = () => P && reset();
let rollX = 2,
  rollZ = 2,
  lastRoll = 0,
  lastCommit = 0;
const A = new T.Vector3();
function simulate(dt) {
  clock += dt;
  U.uF3.value.z = S.k.value.z = clock;
  let vx = 0,
    vz = 0;
  if (target && !action) {
    const dx = target.x - hero.x,
      dz = target.z - hero.z,
      d = hypot(dx, dz);
    if (d > 0.09) {
      const v = min(demo ? 1.55 : 1.08, d / dt);
      vx = (dx / d) * v;
      vz = (dz / d) * v;
      const nx = hero.x + vx * dt,
        nz = hero.z + vz * dt;
      if (snow.sample(nx, nz) - snow.sample(hero.x, hero.z) < 0.09 && snow.sample(nx, nz) < 0.81) (hero.x = nx), (hero.z = nz);
      else {
        target = null;
        marker.visible = false;
        say('Too steep. Walk around it.');
        if (demo) nextDemo();
      }
    } else {
      const q = target;
      target = null;
      marker.visible = false;
      if (q.mode !== 'walk') (action = { ...q, t: 0, done: false }), (hero.yaw = atan2(q.ox - hero.x, q.oz - hero.z));
      else if (demo) nextDemo();
    }
  }
  if (action) {
    action.t += dt;
    if (action.t > 0.32 && !action.done) {
      const up = action.mode === 'scoop',
        q = up ? snow.scoop(action.ox, action.oz) : snow.deposit(action.ox, action.oz);
      action.done = true;
      if (q > 0.0001) burst(action.ox, action.oz, up), demo || say(up ? 'Got some snow.' : 'Packed.');
      else say(up ? 'No loose snow left here.' : 'Scoop some snow first.');
    }
    if (action.t > 0.7) {
      action = null;
      if (demo) nextDemo();
    }
  }
  for (const b of birds) {
    const k = b.k,
      me = b.n === 0,
      x = me ? vx : 0,
      z = me ? vz : 0;
    k.y = snow.sample(k.x, k.z);
    if (me && hypot(x, z) > 0.01) {
      const w = atan2(x, z) - k.yaw;
      k.yaw += atan2(sin(w), cos(w)) * min(1, dt * 10);
    }
    if (!me) b.act.look(A.set(hero.x, hero.y + 0.9, hero.z), 0.3), (k.look = [hero.x, hero.z]);
    b.sp = hypot(x, z);
    b.gait.walk(dt, x, z, false);
    k.pose(clock, dt, x * 0.5, z * 0.5);
    bearing(b, look.after ? 1 : 0);
    b.gait.body(clock);
    b.gait.place(0, true, 0);
    if (me && action) {
      const f = sin(PI * min(1, action.t / 0.7));
      k.p.tilt.rotation.x += 0.25 * f;
      k.p.fl.forEach((o, i) => ((o.rotation.x -= 0.65 * f), (o.rotation.z += (i ? -0.25 : 0.25) * f)));
    }
    // clothes last, once everybody is where they are going to be
    k.p.g.updateMatrixWorld(true);
    b.act.tick(dt, clock, on);
    k.p.g.updateMatrixWorld(true);
    b.sway.carry(dt, clock, on());
    k.p.g.updateMatrixWorld(true);
    b.shape = shapeOf(k, b.shape);
    b.sway.hang(dt, clock, b.shape, on());
    for (const c of b.act.ends || []) (c.bodies = [b.shape]), c.tick(dt, clock);
  }
  carryDisplay += (snow.carried - carryDisplay) * min(1, dt * 10);
  carrying.visible = carryDisplay > 0.001;
  carrying.scale.setScalar(min(1.15, 0.35 + Math.cbrt(carryDisplay / 0.48) * 0.8));
  carrying.position.set(hero.x + sin(hero.yaw) * 0.46, hero.y + 0.66, hero.z + cos(hero.yaw) * 0.46);
  carrying.rotation.y = hero.yaw;
  P.step();
  for (const [b, m] of [[ball, snowball], [barrel, drum]]) {
    const s = P.read(b);
    m.position.fromArray(s.p);
    m.quaternion.fromArray(s.q);
    if (Math.abs(s.p[0]) > 4.95 || Math.abs(s.p[2]) > 4.95 || s.p[1] < -0.6) P.reset(b, b === ball ? 2 : 3.8, 0.85, b === ball ? 2 : 0.4);
  }
  // the rolling ball presses the snow in its path
  if (clock - lastRoll > 0.22) {
    const p = snowball.position;
    if (hypot(p.x - rollX, p.z - rollZ) > 0.15 && p.y - snow.sample(p.x, p.z) < 0.53) {
      snow.stamp(p.x, p.z, 0.006);
      for (let i = 0; i < 5; i++) puff(p.x + r2() * 0.15, hAt(p.x, p.z) + 0.05, p.z + r2() * 0.15, r2() * 0.5, 0.4 + random() * 0.6, r2() * 0.5, 0.07, 0.4, SNOW);
      lastRoll = clock;
      rollX = p.x;
      rollZ = p.z;
    }
  }
  // snow lifted by the wind
  if (random() < dt * 9) puff(-7 + random() * 12, 1 + random() * 3, r2() * 6, 0.5 + U.uF3.value.y * 1.1, -0.4, r2() * 0.3, 0.045, 5, WHITE, 0, 0.8);
  puffs(dt);
}
// ---- camera: goes round the plot, and stands back with Testburg's 85 mm lens ----------------------------------------------------
const orbit = { az: 0.3, el: innerWidth < innerHeight ? 0.33 : 0.36, zoom: 1 },
  eye = { ...orbit, x: 0, y: 0, z: 0 };
const tall = () => innerWidth < innerHeight;
function camera(dt) {
  const e = calm || !dt ? 1 : 1 - Math.exp(-10 * dt),
    near = clamp((orbit.zoom - 1.15) / 0.9, 0, 1); // closer in, it goes along with your penguin
  eye.az += (orbit.az - eye.az) * e;
  eye.el += (orbit.el - eye.el) * e;
  eye.zoom += (orbit.zoom - eye.zoom) * e;
  eye.x += (hero.x * near - eye.x) * e * 0.6;
  eye.z += (hero.z * near - eye.z) * e * 0.6;
  eye.y += ((tall() ? 1.75 : innerHeight < 480 ? 0.2 : 0.95) * (1 - near) + near * 0.8 - eye.y) * e;
  cam.fov = tall() ? 62 : 46;
  // far enough away to see the plot from side to side
  const wide = Math.tan((cam.fov * PI) / 360) * cam.aspect,
    d = max((tall() ? 4.5 : 6) / wide, tall() ? 0 : 7.2) / eye.zoom,
    el = look.after ? lean(eye.el, eye.x, eye.z, eye.az, d + lens.skip, dt) * 0.35 + eye.el * 0.65 : eye.el;
  cam.position.set(eye.x + sin(eye.az) * cos(el) * d, eye.y + sin(el) * d, eye.z + cos(eye.az) * cos(el) * d);
  cam.position.y = max(cam.position.y, hAt(cam.position.x, cam.position.z) + 0.4);
  cam.lookAt(eye.x, eye.y, eye.z);
  stand(cam, d, look.after ? 1 : 0, calm ? 0 : dt, tall(), null);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  uPt.value = (innerHeight * R.getPixelRatio() * 0.5) / Math.tan((cam.fov * PI) / 360);
  uLean.value.y = lens.skip + 1;
}
const fingers = new Map(),
  ray = new T.Raycaster(),
  mouse = new T.Vector2();
let moved = 0,
  apart = 0;
const spread = () => {
  const [a, b] = [...fingers.values()];
  return hypot(a.x - b.x, a.y - b.y);
};
canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture(e.pointerId);
  if (!fingers.size) moved = 0;
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (fingers.size === 2) (apart = spread()), (moved = 99);
});
canvas.addEventListener('pointermove', e => {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  const dx = e.clientX - f.x,
    dy = e.clientY - f.y;
  f.x = e.clientX;
  f.y = e.clientY;
  if (fingers.size === 2) {
    const s = spread();
    orbit.zoom = clamp((orbit.zoom * s) / (apart || s), 0.8, 3.2);
    apart = s;
    return;
  }
  moved += hypot(dx, dy);
  if (moved < 8) return;
  orbit.az -= dx * 0.006;
  orbit.el = clamp(orbit.el + dy * 0.004, 0.12, 1.1);
});
canvas.addEventListener('pointerup', e => {
  const tap = fingers.size === 1 && moved < 8;
  fingers.delete(e.pointerId);
  if (!tap || !P || demo) return;
  mouse.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
  ray.setFromCamera(mouse, cam);
  const p = ray.intersectObject(land)[0]?.point;
  if (p) order(p.x, p.z);
});
canvas.addEventListener('pointercancel', e => fingers.delete(e.pointerId));
canvas.addEventListener('wheel', e => (e.preventDefault(), (orbit.zoom = clamp(orbit.zoom * Math.exp(-e.deltaY * 0.0012), 0.8, 3.2))), { passive: false });
$('left').onclick = () => (orbit.az -= PI / 5);
$('right').onclick = () => (orbit.az += PI / 5);
$('close').onclick = () => (orbit.zoom = orbit.zoom > 1.5 ? 1 : 2.1);
// ---- drawing ----------------------------------------------------------------------------------------------------------------------
const pace = new Pace(min(devicePixelRatio || 1, phone ? 1.5 : 2));
function resize() {
  R.setPixelRatio(pace.at);
  R.setSize(innerWidth, innerHeight, false);
  cam.aspect = uAsp.value = innerWidth / innerHeight;
  uPx.value.set(innerWidth, innerHeight);
}
addEventListener('resize', resize);
let still = 0;
function render(dt) {
  if (skyT < 1) skySet((skyT = min(1, skyT + dt / 3.5)));
  camera(dt);
  weatherTick(dt, look.after, { position: lens.eye }, uPt.value, pace.at < pace.top * 0.8);
  U.uF3.value.y = look.after ? min(2.6, sky.wind / 0.8) : 0;
  sun.intensity = base.i * sky.dim;
  scene.environmentIntensity = base.env * (0.55 + 0.45 * sky.dim);
  U.uHz.value.x = base.haze * sky.fog;
  uSt.value = sky.storm;
  if (look.after && sky.snow > 0.05) {
    trails.fade(dt * sky.snow * 0.09); // fresh snow settles into old tracks, and on things
    U.uF1.value.w += (1 + sky.snow * 0.25 - U.uF1.value.w) * min(1, dt * 0.2);
  }
  if (clock - lastCommit > 0.14 && snow.revision !== lastRev) commit(), (lastCommit = clock);
  trails.draw(R);
  gather();
  R.shadowMap.autoUpdate = still++ % 2 === 0; // every other picture, as in Testburg
  develop(R, scene, cam, clock);
  R.shadowMap.autoUpdate = true;
}
let t0 = performance.now(),
  acc = 0,
  count = 0,
  since = 0;
function diagnostics() {
  $('carry').textContent = 'Carrying ' + Math.round(snow.carried * 1000) + ' L';
  $('fill').style.width = min(100, (100 * snow.carried) / 0.48) + '%';
  $('diag').textContent = `${R.info.render.triangles.toLocaleString()} triangles in ${R.info.render.calls} draws. Snow redrawn in ${meshMs.toFixed(1)} ms, physics in ${physicsMs.toFixed(1)} ms`;
}
function frame(ms) {
  const real = min(1, (ms - t0) / 1000),
    dt = min(0.05, real);
  t0 = ms;
  acc += dt;
  while (acc >= 1 / 60) simulate(1 / 60), (acc -= 1 / 60);
  render(dt);
  count++;
  if ((since += real) > 0.5) {
    const fps = count / since;
    $('fps').textContent = Math.round(fps) + ' fps';
    if (!document.hidden && since < 1.2 && pace.tick(fps)) resize();
    count = since = 0;
    diagnostics();
  }
  requestAnimationFrame(frame);
}
async function start() {
  resize();
  commit();
  P = await makePhysics(N, SPAN, snow.h);
  colliderRev = lastRev;
  ball = P.sphere(0.38, 2, 0.85, 2);
  barrel = P.barrel(3.8, 0.85, 0.4);
  await Promise.all(jobs);
  setHour(look.hour, true);
  apply();
  setMode('walk');
  simulate(1 / 60);
  lens.k = 1;
  render(0); // every shader is made behind the loading screen
  $('loading').hidden = true;
  const metrics = () => ({ tris: R.info.render.triangles, draws: R.info.render.calls, snowTris: surface.triangles, meshMs, physicsMs, commits, maxErr, revision: lastRev, physicsRevision: colliderRev, carry: snow.carried, total: snow.total(), ball: P.read(ball), barrel: P.read(barrel) });
  window.snowlab = { snow, P, hero, land, surface, ball, barrel, R, cam, lens, orbit, look, birds, trees, trails, commit, order, reset, simulate, render, runDemo, diagnostics, apply, setMode, hour: id => setHour(id, true), weather: k => (setWeather((look.weather = k)), press()), metrics };
  diagnostics();
  t0 = performance.now();
  requestAnimationFrame(frame);
}
start().catch(e => {
  $('loading').textContent = 'SnowLab could not start: ' + e.message;
  console.error(e);
});

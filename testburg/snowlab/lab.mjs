// SnowLab: snow you can dig, carry, pile and roll through, drawn with Testburg's look.
import * as T from 'three';
import { Penguin, lively } from 'game/penguin.js';
lively.off = true; // steps, hits and loose clothes are Testburg's own here
import { gather, quality } from 'game/batch.js';
import { jobs } from 'game/assets.js';
import { U, uPx, snowy, ink } from '../src/look.js';
import { scene, cam, hAt, puff, puffs, uPt, uAsp, uShape, uLean, trails } from '../src/world.js';
import { mats, uG, PINE, tree, trees, barrelG, add, air, uAir, aimAir } from '../src/town.js';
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
import { snow, walker } from './field.mjs';
import { N, SPAN, LOAD } from './snow.mjs';
import { Crew, HEIGHTS } from './crew.mjs';
import { Surface, beyond, uSnow } from './surface.mjs';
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
for (const [x, z, k] of [[-10.4, -8.6, 1.35], [-12.6, -3.4, 1.15], [-6.9, -12.4, 1.45], [-1.2, -14.5, 1.2], [8.4, -12.2, 1.5], [11.8, -7.4, 1.2], [13.4, -1.2, 1.35], [-13.4, 3.4, 1.3], [12.6, 5.6, 1.1], [-10.6, 10.8, 1.2], [11.2, 11.4, 1.35]]) tree(x, z, k, Math.abs((x * 7) | 0), false);
{
  // the wood behind, in one draw
  const L = [],
    m = new T.Matrix4(),
    up = new T.Vector3(0, 1, 0);
  for (let i = 0; L.length < 110; i++) {
    const a = i * 2.39996 + sin(i * 7.7) * 0.4,
      r = 19 + ((i * 0.618) % 1) * 26;
    if (Math.abs(((a + 1.9) % (2 * PI)) - PI) < 0.42) continue; // a gap to see the mountains through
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
for (const [x, z, r, sx, sy, s] of [[-9.6, 4.6, 0.95, 1.3, 0.8, 0.1], [10.2, -2.6, 1.1, 1.1, 0.9, 0.4], [9.4, 7.4, 0.8, 1.4, 0.7, 0.7], [-6.4, -9.6, 1.5, 1.5, 0.9, 0.9], [2.9, -10.1, 0.8, 1.2, 0.9, 0.3]]) {
  const o = add(lumpy(r, s, 1.5, '#5c6f86', '#8496a8'), mats.rock, x, hAt(x, z) + r * 0.18, z, s * 9);
  o.scale.set(sx, sy, 1);
}
// little flags along the edge of what can be dug
{
  const E = SPAN / 2 - 0.35,
    pole = new T.InstancedMesh(new T.CylinderGeometry(0.018, 0.022, 0.8, 6).translate(0, 0.3, 0), new T.MeshStandardMaterial({ color: '#5a4636', roughness: 0.9 }), 28),
    cloth = new T.InstancedMesh(new T.BufferGeometry().setFromPoints([[0, 0.68, 0], [0, 0.48, 0], [0.26, 0.58, 0.03]].map(p => new T.Vector3(...p))), new T.MeshStandardMaterial({ color: '#d8321e', roughness: 0.9, side: T.DoubleSide }), 28),
    m = new T.Object3D();
  cloth.geometry.computeVertexNormals();
  for (let i = 0; i < 28; i++) {
    const s = (i / 7) | 0,
      u = ((i % 7) / 7) * 2 * E - E,
      [x, z] = [[u, -E], [E, u], [-u, E], [-E, -u]][s];
    m.position.set(x, hAt(x, z), z);
    m.rotation.set(sin(i * 5) * 0.08, 0.5 + sin(i * 3) * 0.3, cos(i * 7) * 0.08);
    m.updateMatrix();
    pole.setMatrixAt(i, m.matrix);
    cloth.setMatrixAt(i, m.matrix);
  }
  pole.castShadow = cloth.castShadow = true;
  scene.add(pole, cloth);
}
const ballM = grain(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), 4),
  ballOf = r => {
    const o = add(lumpy(r, 0.2, 0.34, '#eaf3fb', '#ffffff'), ballM);
    return o;
  };
const snowball = ballOf(0.38),
  drum = add(barrelG('#3d8fc0', '#30373d').translate(0, -0.48, 0).scale(0.78, 0.76, 0.78), mats.wood);
// ---- loose snow you can see: lumps in the air, and crumbs left lying where somebody has been at work -----------------------------
const CRUMBS = 700,
  crumbG = lumpy(1, 0.6, 1.2, '#e6f0f9', '#ffffff', 0.7),
  crumbs = new T.InstancedMesh(crumbG, ballM, CRUMBS),
  lumpsM = new T.InstancedMesh(lumpy(1, 0.3, 0.45, '#e6f0f9', '#ffffff', 1.6), ballM, 40),
  lying = [],
  O = new T.Object3D();
for (const m of [crumbs, lumpsM]) (m.castShadow = m.receiveShadow = true), (m.frustumCulled = false), (m.count = 0), scene.add(m);
let nextCrumb = 0;
function crumb(x, z, r) {
  const c = { x: clamp(x, -7.4, 7.4), z: clamp(z, -7.4, 7.4), r, a: random() * 6, b: random() * 6 };
  lying[nextCrumb] = c;
  setCrumb(nextCrumb);
  nextCrumb = (nextCrumb + 1) % CRUMBS;
  crumbs.count = lying.length;
}
function setCrumb(i) {
  const c = lying[i];
  // never on the steep side of a wall
  const y = hAt(c.x, c.z),
    ok = snow.pack[snow.at(c.x, c.z)] < 0.5;
  O.position.set(c.x, y + c.r * 0.25, c.z);
  O.rotation.set(c.a, c.b, 0);
  O.scale.setScalar(ok ? c.r : 0.0001);
  O.updateMatrix();
  crumbs.setMatrixAt(i, O.matrix);
  crumbs.instanceMatrix.needsUpdate = true;
}
function scatter(x, z, n, wide, big = 0.07) {
  for (let i = 0; i < n; i++) {
    const a = random() * 6.28,
      d = wide * (0.35 + random() * 0.75);
    crumb(x + cos(a) * d, z + sin(a) * d, big * (0.25 + random() ** 2 * 0.9));
  }
}
const marker = new T.Mesh(new T.RingGeometry(0.27, 0.33, 48).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#ffc51f', transparent: true, opacity: 0.9, depthTest: false, fog: false }));
marker.visible = false;
scene.add(marker);
// what is about to be built, while you are drawing it and until it stands
const ghostM = new T.MeshBasicMaterial({ color: '#ffc51f', transparent: true, opacity: 0.3, depthWrite: false, fog: false }),
  ghostBox = new T.Mesh(new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), ghostM),
  ghostTube = new T.Mesh(new T.CylinderGeometry(1, 1.08, 1, 40).translate(0, 0.5, 0), ghostM);
ghostBox.visible = ghostTube.visible = false;
scene.add(ghostBox, ghostTube);
// ---- the look: Now is everything Testburg has, Before is the light and ink the game has today -----------------------------------
const [, hour0 = 'dusk', weather0 = 'clear'] = /^#(day|dusk|alpen|night)-(clear|snow|blizzard)$/.exec(location.hash) || []; // Testburg opens it with its own
const look = { after: true, ink: false, hour: hour0, weather: weather0 }, // dusk, as Testburg opens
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
  aimAir(S.sd.value);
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
  S.k.value.w = uSnow.value = n;
  air.visible = !!n;
  air.position.z = -7; // behind the plot: a beam that cuts into a wall shows its edge
  uG.k.value.set(0, 1, 0, 0); // footprints only: no street, blood or sea here
  uG.w.value.x = 1; // Testburg's pond ice, where surface.mjs says there is ice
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
const START = [[0.4, 1.6, PI], [-2.3, -0.9, 0.7], [2.6, -0.6, -0.7]];
let clock = 0;
const crew = new Crew(snow, START, tell),
  birds = [[5, { h: 'trapper', p: 'solid', f: 0 }, 0], [0, { h: 'beanie', p: 'stripe', f: 0 }, 1], [3, { h: 'santa', p: 'solid', f: 0 }, 3]].map(([ci, wear, i], n) => {
    const k = new Penguin(ci, wear),
      m = crew.men[n],
      b = { k, i, n, m, sp: 0, act: new Actor(k, wear, ci), sway: new Sway(k, wear), hold: ballOf(0.24), size: 0 };
    [k.x, k.z] = START[n];
    k.y = m.y;
    k.yaw = k.face = m.yaw;
    b.gait = new Gait(k, (f, v) => {
      if (v < 0.12 || m.y > hAt(m.x, m.z) + 0.1) return;
      trails.add(f.x, f.z, 0.25, PI / 2 - f.yaw, [1, 1, 1], 0.6, -1, 0.56);
      snow.stamp(f.x, f.z);
      if (v > 0.9) for (let q = 0; q < 2; q++) puff(f.x, hAt(f.x, f.z) + 0.04, f.z, r2() * 0.5, 0.4 + random() * 0.6, r2() * 0.5, 0.06, 0.4, SNOW);
      if (random() < 0.12) scatter(f.x, f.z, 1, 0.2, 0.035);
    });
    return b;
  });
const hero = birds[0].k;
// ---- what you can do -------------------------------------------------------------------------------------------------------------
let P, ball, barrel;
let bed = null;
let rolling = null, // where the ball was sent
  shownT = 0;
const was = [0, 0, 0];
let lastRev = -1,
  colliderRev = -1,
  meshMs = 0,
  physicsMs = 0,
  commits = 0,
  maxErr = 0;
function commit() {
  if (snow.revision === lastRev) return;
  const t = performance.now(),
    d = snow.dirty || [0, 0, N - 1, N - 1];
  surface.touch(d);
  const x0 = d[0] * (SPAN / (N - 1)) - SPAN / 2 - 0.2,
    x1 = d[2] * (SPAN / (N - 1)) - SPAN / 2 + 0.2,
    z0 = d[1] * (SPAN / (N - 1)) - SPAN / 2 - 0.2,
    z1 = d[3] * (SPAN / (N - 1)) - SPAN / 2 + 0.2;
  lying.forEach((c, i) => c.x > x0 && c.x < x1 && c.z > z0 && c.z < z1 && setCrumb(i));
  meshMs = performance.now() - t;
  if (P) {
    P.update(snow.h);
    colliderRev = snow.revision;
    maxErr = 0;
    for (let z = 0; z < N; z += 16) for (let x = 0; x < N; x += 16) maxErr = max(maxErr, Math.abs(P.sample(x, z) - snow.h[z * N + x]));
    // snow that rises under the ball or the barrel lifts it
    for (const [b, r] of [[ball, 0.38], [barrel, 0.32]]) {
      if (!b) continue;
      const [x, y, z] = P.read(b).p;
      if (y < hAt(x, z) + r * 0.4) P.reset(b, x, hAt(x, z) + r + 0.05, z);
    }
  }
  snow.dirty = null;
  physicsMs = performance.now() - t - meshMs;
  lastRev = snow.revision;
  commits++;
}
let fort = false;
let mode = 'walk',
  high = 'tall';
const say = text => ($('message').textContent = text);
function burst(x, z, up, y = hAt(x, z)) {
  for (let i = 0; i < 18; i++) puff(x + r2() * 0.25, y + 0.06 + random() * 0.12, z + r2() * 0.25, r2() * 1.1, 0.5 + random() * (up ? 2 : 1.2), r2() * 1.1, 0.05 + random() * 0.09, 0.5 + random() * 0.35, i % 3 ? SNOW : WHITE);
  for (let i = 0; i < 4; i++) puff(x + r2() * 0.2, y + 0.12, z + r2() * 0.2, r2() * 0.35 + U.uF3.value.y * 0.25, 0.25, r2() * 0.35, 0.5, 0.9, SNOW, -0.1, 0.16);
}
function tell(k, v) {
  if (k === 'say') say(v);
  else if (k === 'push') {
    const p = P.read(ball).p,
      l = hypot(v.x - p[0], v.z - p[2]) || 1;
    if (l > 0.05) rolling = { x: v.x, z: v.z, t: 0 };
    say('There it goes.');
  } else if (k === 'scooped') burst(v.x, v.z, true), scatter(v.x, v.z, 5, 0.75);
  else if (k === 'pat') {
    const m = birds.find(b => b.m.act === v)?.m;
    if (m) for (let i = 0; i < 6; i++) puff(m.x + sin(m.yaw) * 0.5 + r2() * 0.15, m.y + 0.7 + r2() * 0.2, m.z + cos(m.yaw) * 0.5 + r2() * 0.15, r2() * 0.5, 0.2, r2() * 0.5, 0.06, 0.4, SNOW);
  } else if (k === 'bump') {
    const b = birds.find(q => q.m === v.m);
    b.k.sv -= v.smash ? 5 : 3.4; // jelly
    b.k.dizzy = v.smash ? 0 : 0.9;
    for (let i = 0; i < (v.smash ? 46 : 12); i++) puff(v.x + r2() * 0.5, v.y + random() * (v.smash ? 2.2 : 1.6), v.z + r2() * 0.5, r2() * 1.6, random() * 1.4, r2() * 1.6, 0.07 + random() * 0.12, 0.7, SNOW);
    if (v.smash) for (let i = 0; i < 9; i++) puff(v.x + r2() * 0.8, v.y + random() * 1.4, v.z + r2() * 0.8, r2() * 0.7, 0.4, r2() * 0.7, 0.9, 1.5, SNOW, -0.1, 0.3);
    scatter(v.x, v.z, v.smash ? 26 : 5, v.smash ? 1.5 : 0.6, v.smash ? 0.12 : 0.06);
    if (v.smash) b.act.shout(0.5), say('Down it comes. The snow can be used again.');
  } else if (k === 'landed') splats.push({ x: v.x, y: v.y1, z: v.z, r: radius(v.volume), t: 0 }), splats.length > 14 && splats.shift(), burst(v.x1, v.z1, false, v.y1), scatter(v.x1, v.z1, 3, v.kind === 'pack' ? 0.6 : 0.95, 0.05);
  else if (k === 'built') (shown = v), (shownT = 0), crew.busy || finished(v);
}
// the camera stays on what has just been built, until you do something else
let shown = null;
const splats = [], // lumps that have just hit: they flatten and are gone into the wall
  radius = v => 0.24 * (0.5 + Math.cbrt(v) * 0.95);
function finished(v) {
  if (fort) shown = { x: 0, z: -1.9, w: 4, H: 3.2 };
  fort = false;
  (ghostBox.visible = ghostTube.visible = false), say(shown.H === 3.2 ? 'Fort finished.' : v.kind === 'tower' ? 'Tower finished.' : 'Wall finished.'), birds.forEach(b => b.act.shout(0.6)), busyButton();
}
const HINT = { walk: 'Tap to walk. Drag to look around.', scoop: 'Tap or drag to dig.', pack: 'Tap or drag to stack the snow you carry.', wall: 'Drag a line for a wall.', tower: 'Tap where the tower goes.', smash: 'Tap a wall or tower to knock it down.', push: 'Tap where the ball should roll.' };
function setMode(v) {
  mode = v;
  if (v === 'walk') shown = null;
  for (const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
  $('high').hidden = v !== 'wall' && v !== 'tower';
  say(HINT[tool()]);
}
// what a finger does now
const tool = () => ((mode === 'wall' || mode === 'tower') && high === 'smash' ? 'smash' : mode),
  percent = v => Math.max(1, Math.round(v * 100)) + '%',
  costs = (c, s) => (c > s ? `Takes ${percent(c)}, and only ${percent(s)} is left. It will stay lower.` : `Takes ${percent(c)} of the snow. Leaves ${percent(s - c)}.`);
for (const b of document.querySelectorAll('[data-mode]')) b.onclick = () => setMode(b.dataset.mode);
for (const b of document.querySelectorAll('[data-high]'))
  b.onclick = () => {
    high = b.dataset.high;
    for (const o of document.querySelectorAll('[data-high]')) o.setAttribute('aria-pressed', String(o === b));
    say(HINT[tool()]);
  };
const busyButton = () => ($('demo').textContent = crew.busy ? 'Stop' : 'Build a fort');
function order(x, z, m = mode, more = false) {
  if (m !== 'tower') shown = null;
  if (m === 'tower') return build(crew.tower(x, z, HEIGHTS[high]));
  crew.order(m, x, z, more);
  if (!more) marker.position.set(x, hAt(x, z) + 0.05, z);
}
function build(job) {
  if (job) {
    say(costs(snow.cost(crew.jobs.reduce((q, j) => q + (j === job ? j.price : j.missing()), 0)), snow.supply()));
  }
  else say('It already stands that high. Pick a taller one.');
  busyButton();
  return job;
}
function runDemo() {
  if (crew.busy) return crew.stop(), (fort = false), (ghostBox.visible = ghostTube.visible = false), busyButton(), say('Stopped.');
  const t = HEIGHTS.tall,
    w = 1.9,
    a = 3.1,
    b = -3.6,
    c = 0.1;
  for (const x of [-a, a]) crew.tower(x, b, HEIGHTS.giant * 0.85);
  crew.wall(-a, b, a, b, t);
  crew.wall(-a, b, -a, c, w);
  crew.wall(a, b, a, c, w);
  fort = true;
  busyButton();
  say('Building a fort. It takes a bit over a minute.');
}
$('demo').onclick = runDemo;
function reset() {
  shown = rolling = null;
  Object.assign(orbit, { az: 0.42, el: 0.36, zoom: 1 });
  fort = false;
  crew.reset();
  snow.reset();
  trails.clear();
  lying.length = nextCrumb = crumbs.count = 0;
  marker.visible = ghostBox.visible = ghostTube.visible = false;
  birds.forEach(b => {
    [b.k.x, b.k.z, b.k.y, b.k.yaw] = [b.m.x, b.m.z, b.m.y, b.m.yaw];
    b.gait.reset();
  });
  P.reset(ball, 2, 0.95, 2.6);
  P.reset(barrel, 3.9, 0.9, 1.6);
  commit();
  busyButton();
  setMode('walk');
}
$('reset').onclick = () => P && reset();
let rollX = 2,
  rollZ = 2.6,
  lastRoll = 0,
  lastCommit = 0;
const A = new T.Vector3(),
  MASS = (40 * 4 * PI * 0.38 ** 3) / 3;
// A ball that has been sent somewhere rolls there: quicker when it is far, slowing down as it gets near, whatever the bumps do to it.
// A wall in the way still stops it. And no ball rolls off the field
function roll(dt) {
  const p = P.read(ball).p,
    vx = (p[0] - was[0]) / dt,
    vz = (p[2] - was[2]) / dt;
  was[0] = p[0];
  was[2] = p[2];
  if (hypot(vx, vz) > 20) return; // it has just been put somewhere
  // soft snow holds a ball: it does not creep off down a gentle slope by itself
  const drag = snow.onIce(p[0], p[2]) && hypot(vx, vz) > 0.25 ? 0.985 : hypot(vx, vz) < 0.9 ? 0 : 0.92;
  let wx = vx * drag,
    wz = vz * drag;
  // at rest it has sunk in a little, and stays exactly there until something really moves it
  if (drag || rolling) bed = null;
  else if (!bed || hypot(bed[0] - p[0], bed[1] - p[2]) > 0.12) bed = [p[0], p[2]];
  else (wx = (bed[0] - p[0]) * 6), (wz = (bed[1] - p[2]) * 6);
  if (rolling) {
    const dx = rolling.x - p[0],
      dz = rolling.z - p[2],
      d = hypot(dx, dz) || 1e-6,
      v = d < 0.3 ? d * 1.5 : min(3.4, 0.3 + d * 1.9);
    rolling.t += dt;
    rolling.slow = hypot(vx, vz) < 0.15 ? (rolling.slow || 0) + dt : 0;
    (wx = (dx / d) * v), (wz = (dz / d) * v);
    if ((d < 0.3 && (rolling.near = (rolling.near || 0) + dt) > 0.7) || rolling.t > 11 || rolling.slow > 2.5) rolling = null;
  }
  const rim = SPAN / 2 - 1.1;
  if (Math.abs(p[0]) > rim && wx * p[0] > 0) wx = -Math.sign(p[0]) * 0.6;
  if (Math.abs(p[2]) > rim && wz * p[2] > 0) wz = -Math.sign(p[2]) * 0.6;
  const k = MASS * (rolling ? min(1, dt * 34) : drag ? min(1, dt * 9) : 1), // lying still it is held for good, also on a bank
    cap = rolling ? 4.5 + 6 * min(1, rolling.slow || 0) : 1.6; // in a rut it leans harder. it can be held up by a wall, not driven up one
  if (wx !== vx || wz !== vz) P.impulse(ball, clamp((wx - vx) * k, -cap, cap), 0, clamp((wz - vz) * k, -cap, cap));
}
// ---- how a penguin moves while it works: the game's own pose first, then what its job asks for ----------------------------------------
const DOWN = new T.Vector3(0, -1, 0),
  TG = new T.Vector3(),
  TV = new T.Vector3(),
  SH = new T.Vector3(),
  TQ = new T.Quaternion(),
  smooth = (a, b, x) => ((x = clamp((x - a) / (b - a), 0, 1)), x * x * (3 - 2 * x));
// A flipper is one stiff paddle on a shoulder: turn it so that it points at a place in the world
function reach(b, i, x, y, z, w) {
  if (w <= 0.01) return;
  const o = b.k.p.fl[i];
  o.parent.updateWorldMatrix(true, false);
  TV.set(x, y, z);
  o.parent.worldToLocal(TV).sub(o.position).normalize();
  o.quaternion.slerp(TQ.setFromUnitVectors(DOWN, TV), min(1, w));
}
// what stands beside a penguin that has nothing to do: which way, how far, how high, and whether it ends there
function beside(m) {
  let best = null;
  for (let i = 0; i < 16; i++) {
    const a = (i * PI) / 8;
    for (let r = 0.3; r < 0.95; r += 0.1) {
      const x = m.x + sin(a) * r,
        z = m.z + cos(a) * r;
      if (snow.pack[snow.at(x, z)] < 0.5 || snow.sample(x, z) < m.y + 0.5) continue;
      if (!best || r < best.r) best = { a, r };
      break;
    }
  }
  if (!best) return null;
  const { a, r } = best,
    high = (s, t = r + 0.25) => snow.sample(m.x + sin(a) * t + cos(a) * s, m.z + cos(a) * t - sin(a) * s) - m.y;
  best.h = max(high(0), high(0, r + 0.12));
  best.end = high(0.85) < 0.4 ? 1 : high(-0.85) < 0.4 ? -1 : 0;
  return best;
}
// Feet go along with the body while it slides or falls, and stand on the ground otherwise. Between the two they move over in a moment
const FM = new T.Matrix4(),
  FP = new T.Vector3();
function feet(b, mode, dt) {
  const { gait, k, m } = b,
    g = k.p.g;
  if (mode !== b.feetMode) {
    if (b.feetAt && b.feetMode !== undefined) (b.feetFrom = b.feetAt.map(v => v.clone())), (b.feetT = 0);
    if (!mode) gait.reset(), g.updateMatrixWorld(true);
    b.feetMode = mode;
  }
  gait.place(mode, true, 0);
  b.feetT = min(1, (b.feetT ?? 1) + dt / 0.1);
  b.feetAt ||= gait.feet.map(() => new T.Vector3());
  gait.feet.forEach((f, i) => {
    FM.multiplyMatrices(g.matrixWorld, f.o.matrix);
    FP.setFromMatrixPosition(FM);
    FP.x -= m.x;
    FP.y -= m.y;
    FP.z -= m.z;
    const over = b.feetT < 1;
    if (over) FP.lerpVectors(b.feetFrom[i], FP, b.feetT);
    // a foot is quick, but it is never somewhere else in one picture
    let held = false;
    if (b.feetWas) {
      const q = b.feetWas[i],
        dx = FP.x + m.x - q.x,
        dy = FP.y + m.y - q.y,
        dz = FP.z + m.z - q.z,
        l = Math.sqrt(dx * dx + dy * dy + dz * dz),
        most = 8.4 * dt + b.sp * dt;
      if (l > most && l < 1.6) FP.set(q.x + (dx * most) / l - m.x, q.y + (dy * most) / l - m.y, q.z + (dz * most) / l - m.z), (held = true);
    }
    if (over || held) {
      FM.setPosition(FP.x + m.x, FP.y + m.y, FP.z + m.z);
      f.o.matrix.copy(g.matrixWorld).invert().multiply(FM);
      f.o.matrixWorldNeedsUpdate = true;
    }
    b.feetAt[i].copy(FP);
  });
  b.feetWas ||= gait.feet.map(() => new T.Vector3());
  b.feetAt.forEach((v, i) => b.feetWas[i].set(v.x + m.x, v.y + m.y, v.z + m.z));
}
function pose(b, dt) {
  const { k, m } = b,
    a = m.act,
    u = a ? min(1, a.t / a.long) : 0,
    at = a ? a.at / a.long : 0,
    p = k.p,
    air = m.y > snow.sample(m.x, m.z) + 0.09 || a?.k === 'climb';
  k.x = m.x;
  k.z = m.z;
  k.y = m.y;
  const still = !m.vx && !m.vz;
  // nothing to do beside a wall: keep it company
  if (m.idle > 1.1 && (b.look0 = (b.look0 || 0) - dt) < 0) (b.look0 = 0.4), (b.wall = beside(m));
  if (!(m.idle > 1.1)) b.wall = null;
  const W = b.wall,
    kind = W ? (W.h < 1.35 ? 'duck' : W.end && b.n !== 1 ? 'peek' : (b.n + Math.floor(clock / 14)) % 2 ? 'lean' : 'touch') : null;
  b.cosy = (b.cosy || 0) + ((W ? 1 : 0) - (b.cosy || 0)) * min(1, dt * 4);
  if (W) {
    const side = sin(W.a - m.yaw) >= 0 ? 1 : -1,
      to = kind === 'lean' ? W.a + PI : kind === 'touch' ? W.a - (side * PI) / 2 : W.a,
      w = Math.atan2(sin(to - m.yaw), cos(to - m.yaw));
    m.yaw += w * min(1, dt * 3.5);
    b.kind = kind;
  }
  k.yaw = m.yaw;
  if (b.n && still && !a && !W) b.act.look(A.set(hero.x, hero.y + 0.9, hero.z), 0.3), (k.look = [hero.x, hero.z]);
  else k.look = null;
  b.sp = hypot(m.vx, m.vz);
  const go = m.belly ? 1 : 0.5;
  walker.y = m.y;
  if (!m.belly && !air) b.gait.walk(dt, m.vx, m.vz, m.ice);
  k.pose(clock, dt, m.vx * go, m.vz * go);
  bearing(b, look.after && k.lie < 0.12 ? 1 : 0);
  if (k.lie < 0.12) b.gait.body(clock);
  p.tilt.position.y -= 0.12 * min(1, k.lie); // the game's sliding pose is made for thick ice: here the belly touches
  // a wall right in front of its face: it leans back from it instead of putting its beak in
  if (k.lie < 0.5 && a?.k !== 'climb') {
    let r = 0.1;
    while (r < 0.62 && !(snow.pack[snow.at(m.x + sin(m.yaw) * r, m.z + cos(m.yaw) * r)] > 0.5 && snow.sample(m.x + sin(m.yaw) * r, m.z + cos(m.yaw) * r) > m.y + 0.95)) r += 0.04;
    b.shy = (b.shy || 0) + (max(0, 0.6 - r) - (b.shy || 0)) * min(1, dt * 14);
    p.tilt.rotation.x -= b.shy * 0.95;
  }
  const has = (b.n === 0 ? snow.carried : 0) + m.load,
    c = b.cosy;
  if (m.belly && !still) {
    trails.add(m.x, m.z, 0.27, 0, [1, 1, 1], 0.16);
    if (random() < dt * (m.ice ? 9 : 26)) puff(m.x - sin(m.yaw) * 0.3, m.y + 0.06, m.z - cos(m.yaw) * 0.3 + r2() * 0.2, r2(), 0.5 + random(), r2(), 0.08 + random() * 0.08, 0.45, SNOW);
  }
  // a big load pulls it back on its heels and makes it waddle
  b.heavy = (b.heavy || 0) + ((has > 0.2 ? min(1, 0.55 + has * 0.5) : 0) - (b.heavy || 0)) * min(1, dt * 7);
  p.tilt.rotation.x -= 0.13 * b.heavy;
  if (!still) p.tilt.rotation.z += sin(clock * 11 + b.n) * 0.07 * b.heavy;
  const fx = sin(m.yaw),
    fz = cos(m.yaw);
  let hx = 0.36,
    hy = 0.6,
    tossed = 0,
    arms = has > 0.002 ? 1 : 0; // where the ball is held: how far in front, how high
  if (a) {
    if (a.k === 'scoop' || a.k === 'fetch') {
      // down on bent legs, both flippers in, and up with it
      const dip = smooth(0, at * 0.9, u) * (1 - smooth(at + 0.08, 0.95, u)),
        lift = smooth(at, 0.9, u);
      p.tilt.rotation.x += 0.78 * dip;
      p.tilt.position.y -= 0.13 * dip;
      hx = 0.62 - 0.26 * lift;
      hy = -0.06 + 0.66 * lift;
      arms = smooth(0, at * 0.7, u) * (has > 0.002 ? 1 : 1 - smooth(0.7, 1, u));
    } else if (a.k === 'pack' || a.k === 'build') {
      // up over the head and back, then everything goes into it
      const wind = smooth(0, at * 0.75, u) * (1 - smooth(at * 0.8, at + 0.07, u)),
        out = smooth(at * 0.8, at + 0.12, u),
        rest = smooth(at + 0.22, 1, u);
      p.tilt.rotation.x += -0.34 * wind + 0.46 * out * (1 - rest);
      p.tilt.position.y -= 0.07 * wind;
      // out in front of the face and up over it. Once it is gone the flippers follow through, and what is left is gathered up again
      const rise = smooth(0, at * 0.85, u);
      hx = u < at ? 0.36 + 0.24 * sin(PI * min(1, rise * 1.15)) - 0.04 * rise : 0.36;
      hy = u < at ? 0.6 + 0.92 * rise : 0.6;
      arms = u < at ? 1 : 0;
      if (u >= at) (tossed = 1 - rest), (b.empty = 0.16);
    } else if (a.k === 'bump') {
      const f = smooth(0, at, u) * (1 - smooth(at, at + 0.25, u)),
        back = smooth(at, at + 0.2, u) * (1 - smooth(at + 0.25, 1, u));
      // chest out and head back, so it is the belly that hits
      p.tilt.rotation.x += 0.1 * f - 0.36 * back;
      p.head.rotation.x -= 0.3 * f;
      for (const o of p.fl) o.rotation.x += 0.9 * f - 1.1 * back;
    } else if (a.k === 'climb') {
      const pull = smooth(0.15, 0.4, u) * (1 - smooth(0.7, 1, u));
      p.tilt.position.y -= 0.12 * smooth(0, 0.14, u) * (1 - smooth(0.14, 0.3, u));
      p.tilt.rotation.x += 0.62 * smooth(0.35, 0.6, u) * (1 - smooth(0.78, 1, u));
      for (const i of [0, 1]) reach(b, i, a.x + (i ? 1 : -1) * fz * 0.24, a.y + 0.02, a.z - (i ? 1 : -1) * fx * 0.24, pull);
    } else if (a.k === 'push') for (const i of [0, 1]) reach(b, i, m.x + fx * 0.7 + (i ? 1 : -1) * fz * 0.2, m.y + 0.55, m.z + fz * 0.7 - (i ? 1 : -1) * fx * 0.2, smooth(0, 0.35, u) * (1 - smooth(0.7, 1, u)));
    else if (a.k === 'pat') {
      const up = clamp(snow.sample(a.x, a.z) - m.y, 0.35, 0.95);
      p.tilt.rotation.x += 0.16 * sin(PI * u);
      for (const i of [0, 1]) reach(b, i, m.x + fx * 0.55 + (i ? 1 : -1) * fz * 0.17, m.y + up + 0.16 * max(0, sin(u * 13 + i * PI)), m.z + fz * 0.55 - (i ? 1 : -1) * fx * 0.17, sin(PI * u) * 1.6);
    }
  } else if (c > 0.02 && b.kind) {
    const w = W || b.wall0;
    if (W) b.wall0 = W;
    if (b.kind === 'lean') p.tilt.rotation.x -= 0.2 * c;
    else if (b.kind === 'peek') {
      // round the corner, and back
      const s = smooth(-0.2, 0.5, sin(clock * 0.9 + b.n)) * c;
      p.tilt.rotation.z -= 0.34 * w.end * s;
      p.head.rotation.z += 0.2 * w.end * s;
      p.head.rotation.y += 0.35 * w.end * s;
    } else if (b.kind === 'duck') {
      // behind something low: down, and now and then a look over the top
      const s = c * (1 - smooth(0.55, 0.8, sin(clock * 0.8 + b.n * 2)));
      p.tilt.position.y -= 0.2 * s;
      p.tilt.rotation.x += 0.3 * s;
      p.head.rotation.x -= 0.25 * s;
    }
    // a flipper on the wall, right on its face
    if (b.kind !== 'lean') {
      const both = b.kind === 'duck' || b.kind === 'peek';
      for (const i of [0, 1]) {
        const s = i ? 1 : -1;
        if (!both && s !== (sin(w.a - m.yaw) >= 0 ? 1 : -1)) continue;
        const ox = m.x + (both ? s * fz * 0.2 : 0),
          oz = m.z - (both ? s * fx * 0.2 : 0),
          y = m.y + (b.kind === 'duck' ? min(0.75, w.h) : 0.78);
        let r = 0.2;
        while (r < 0.95 && snow.sample(ox + sin(w.a) * r, oz + cos(w.a) * r) < y) r += 0.03;
        if (r > 0.9) continue;
        // a flipper has one length: slide it up or down the face until its tip lies on the snow and not in it
        const o = p.fl[i];
        o.updateWorldMatrix(true, false);
        SH.setFromMatrixPosition(o.matrixWorld);
        for (const e of [0, -0.1, -0.2, -0.3, -0.4]) {
          TG.set(ox + sin(w.a) * (r - 0.03), min(y, SH.y - 0.04) + e, oz + cos(w.a) * (r - 0.03));
          TV.copy(TG).sub(SH).setLength(0.5).add(SH);
          if (snow.sample(TV.x, TV.z) < TV.y + 0.02) break;
        }
        b.palm ||= [new T.Vector3(), new T.Vector3()];
        if (!b.palmOn) b.palm[i].copy(TG);
        b.palm[i].lerp(TG, min(1, dt * 10));
        reach(b, i, b.palm[i].x, b.palm[i].y, b.palm[i].z, c);
      }
    }
  }
  b.palmOn = c > 0.02 && !a;
  feet(b, m.belly || air ? 1 : 0, dt);
  walker.y = null;
  // the ball in its flippers
  if (b.empty > 0) (b.empty -= dt), (b.size = 0);
  const want = has > 0.002 && !(b.empty > 0) ? 0.5 + Math.cbrt(has) * 0.95 : 0;
  b.size += (want - b.size) * min(1, dt * (want > b.size ? 9 : 30));
  const r = 0.24 * b.size;
  // the ball never jumps: it takes the same way up and down whatever comes next
  if (b.size < 0.08 || b.hx === undefined) (b.hx = hx), (b.hy = hy);
  b.hx += clamp(hx - b.hx, -dt * 5, dt * 5);
  b.hy += clamp(hy - b.hy, -dt * 7, dt * 7);
  hx = b.hx;
  hy = b.hy;
  b.hold.visible = b.size > 0.06;
  b.hold.scale.setScalar(max(0.01, b.size));
  b.hold.position.set(m.x + fx * (hx + r * 0.5), p.g.position.y + hy, m.z + fz * (hx + r * 0.5));
  b.hold.rotation.set(b.n + b.sp * 0.02, m.yaw, 0);
  b.arms = (b.arms || 0) + (arms - (b.arms || 0)) * min(1, dt * 16);
  if (b.arms > 0.02 && k.lie < 0.3) {
    const wide = max(0.15, r * 0.82);
    for (const i of [0, 1]) reach(b, i, b.hold.position.x + (i ? 1 : -1) * fz * wide, b.hold.position.y - r * 0.3, b.hold.position.z - (i ? 1 : -1) * fx * wide, b.arms);
  }
  if (tossed > 0.01) for (const i of [0, 1]) reach(b, i, m.x + fx * 0.75 + (i ? 1 : -1) * fz * 0.14, m.y + 0.95 - 0.35 * (1 - tossed), m.z + fz * 0.75 - (i ? 1 : -1) * fx * 0.14, tossed);
  // no flipper goes into a wall or a bank: it is laid along it instead
  if (!(a && (a.k === 'scoop' || a.k === 'fetch' || a.k === 'climb' || a.k === 'pat')))
    for (const i of [0, 1]) {
      const o = p.fl[i];
      o.updateWorldMatrix(true, false);
      TG.set(0, -0.5, 0);
      o.localToWorld(TG);
      const deep = snow.sample(TG.x, TG.z) - TG.y;
      if (deep > 0.01) {
        SH.setFromMatrixPosition(o.matrixWorld);
        const long = SH.distanceTo(TG);
        let ok = false;
        // closer to the body bit by bit
        for (let q = 1; q <= 12 && !ok; q++) {
          if (q <= 7) TV.set(TG.x + (m.x - TG.x) * q * 0.13, TG.y, TG.z + (m.z - TG.z) * q * 0.13);
          else {
            // then along the body, to the front or the back, and at last just folded down against it. Never up in the air
            const [ahead, down] = [[0.3, 0.4], [-0.3, 0.4], [0.45, 0.2], [-0.45, 0.2], [0.05, 0.5]][q - 8];
            TV.set(SH.x + fx * ahead, SH.y - down, SH.z + fz * ahead);
          }
          TV.sub(SH).setLength(long).add(SH);
          ok = snow.sample(TV.x, TV.z) < TV.y + 0.01;
        }
        TG.copy(TV);
      }
      b.off ||= [0, 0];
      b.off[i] += ((deep > 0.01 ? 1 : 0) - b.off[i]) * min(1, dt * (deep > 0.01 ? 60 : 9));
      if (deep > 0.01) b.away ||= [new T.Vector3(), new T.Vector3()], b.away[i].copy(TG).sub(A.set(m.x, m.y, m.z));
      if (b.off[i] > 0.02 && b.away) reach(b, i, m.x + b.away[i].x, m.y + b.away[i].y, m.z + b.away[i].z, b.off[i]);
    }
  // clothes last, once everybody is where they are going to be
  p.g.updateMatrixWorld(true);
  b.act.tick(dt, clock, on);
  p.g.updateMatrixWorld(true);
  b.sway.carry(dt, clock, on());
  p.g.updateMatrixWorld(true);
  b.shape = shapeOf(k, b.shape);
  b.sway.hang(dt, clock, b.shape, on());
  for (const e of b.act.ends || []) (e.bodies = [b.shape]), e.tick(dt, clock);
}
function simulate(dt) {
  clock += dt;
  U.uF3.value.z = S.k.value.z = clock;
  crew.tick(dt);
  const o = crew.me.orders[0];
  marker.visible = !!(o || crew.me.path || crew.me.act) && !crew.busy && !drawing;
  if (o && o.k !== 'walk') marker.position.set(o.x, hAt(o.x, o.z) + 0.05, o.z);
  for (const b of birds) pose(b, dt);
  for (let i = splats.length - 1; i >= 0; i--) if ((splats[i].t += dt) > 0.32) splats.splice(i, 1);
  lumpsM.count = min(40, crew.air.length + splats.length);
  crew.air.slice(0, 24).forEach((q, i) => {
    O.position.set(q.x, q.y, q.z);
    O.rotation.set(q.t * 9, q.t * 7, 0);
    O.scale.setScalar(radius(q.volume));
    O.updateMatrix();
    lumpsM.setMatrixAt(i, O.matrix);
    if (random() < 0.35) puff(q.x, q.y, q.z, r2() * 0.3, 0.1, r2() * 0.3, 0.05, 0.4, SNOW);
  });
  splats.forEach((q, i) => {
    // flat and wide in a blink, then sinking in while the wall grows to where it was
    const u = q.t / 0.32,
      f = 1 - (1 - min(1, u * 3)) ** 2;
    O.position.set(q.x, q.y + q.r * (0.5 - 0.45 * u), q.z);
    O.rotation.set(0, i * 2, 0);
    O.scale.set(q.r * (1 + 0.55 * f) * (1 - 0.25 * u), q.r * (1 - 0.62 * f) * (1 - 0.4 * u), q.r * (1 + 0.55 * f) * (1 - 0.25 * u));
    O.updateMatrix();
    lumpsM.setMatrixAt(min(39, crew.air.length + i), O.matrix);
  });
  lumpsM.instanceMatrix.needsUpdate = true;
  roll(dt);
  P.step();
  for (const [b, m, r] of [[ball, snowball, 0.38], [barrel, drum, 0.32]]) {
    const s = P.read(b);
    m.position.fromArray(s.p);
    m.quaternion.fromArray(s.q);
    if (Math.abs(s.p[0]) > SPAN / 2 - 0.5 || Math.abs(s.p[2]) > SPAN / 2 - 0.5 || s.p[1] < -0.7) P.reset(b, b === ball ? 2 : 3.9, 2, b === ball ? 2.6 : 1.6);
    // penguins push what they walk into, and are not walked through
    for (const { m: q } of birds) {
      const dx = s.p[0] - q.x,
        dz = s.p[2] - q.z,
        d = hypot(dx, dz),
        w = r + 0.27;
      if (b === ball && (rolling || crew.me.orders[0]?.k === 'push' || crew.me.act?.k === 'push')) {
        // getting behind it to push must not set it off, and nobody stands in its way
        if (d < w - 0.04 && d > 0.01 && q.act?.k !== 'push') (q.x -= (dx / d) * (w - d) * 0.3), (q.z -= (dz / d) * (w - d) * 0.3);
        continue;
      }
      if (d < w && d > 0.01 && Math.abs(s.p[1] - q.y - 0.4) < 0.7) {
        P.impulse(b, (dx / d) * (w - d) * 70, 0, (dz / d) * (w - d) * 70);
        // and what will not budge, because a wall is behind it, stops the penguin
        if (w - d > 0.05) (q.x -= (dx / d) * (w - d) * 0.3), (q.z -= (dz / d) * (w - d) * 0.3);
      }
    }
  }
  // the rolling ball presses the snow in its path
  if (clock - lastRoll > 0.08) {
    const p = snowball.position;
    if (hypot(p.x - rollX, p.z - rollZ) > 0.12 && p.y - snow.sample(p.x, p.z) < 0.53) {
      // behind it, not under it: a hollow of its own making would hold it fast
      const l = hypot(p.x - rollX, p.z - rollZ);
      snow.stamp(p.x - ((p.x - rollX) / l) * 0.3, p.z - ((p.z - rollZ) / l) * 0.3, 0.004, 0.24);
      for (let i = 0; i < 3; i++) puff(p.x + r2() * 0.15, hAt(p.x, p.z) + 0.05, p.z + r2() * 0.15, r2() * 0.5, 0.4 + random() * 0.6, r2() * 0.5, 0.07, 0.4, SNOW);
      lastRoll = clock;
      rollX = p.x;
      rollZ = p.z;
    }
  }
  if (sky.snow > 0.05) snow.fall(dt, sky.snow); // it snows: what was dug fills up again
  // snow lifted by the wind
  if (random() < dt * 9) puff(-7 + random() * 12, 1 + random() * 3, r2() * 6, 0.5 + U.uF3.value.y * 1.1, -0.4, r2() * 0.3, 0.045, 5, WHITE, 0, 0.8);
  puffs(dt);
}
// ---- camera: Testburg's, low and close behind a long lens. It goes along with your penguin, and rises to look over a wall -------------
const orbit = { az: 0.42, el: 0.36, zoom: 1 },
  eye = { ...orbit, x: 0, y: 1, z: 0, over: 0 };
const tall = () => innerWidth < innerHeight;
function camera(dt) {
  const e = calm || !dt ? 1 : 1 - Math.exp(-10 * dt),
    slow = calm || !dt ? 1 : 1 - Math.exp(-3.5 * dt),
    job = crew.jobs[0],
    J = job || ((shownT += dt) < 4 ? shown : (shown = null)), // a good look at what was built, then back to you
    G = J ? [hero.x * 0.25 + J.x * 0.75, max(0.95, J.H * 0.5), hero.z * 0.25 + J.z * 0.75] : [hero.x, hero.y * 0.6 + 0.8, hero.z];
  eye.az += (orbit.az - eye.az) * e;
  eye.el += (orbit.el - eye.el) * e;
  eye.zoom += (orbit.zoom / (J ? max(1 + J.H * 0.09, (J.w + 0.9) / (tall() ? 2.35 : 6)) : 1) - eye.zoom) * slow;
  eye.x += (G[0] - eye.x) * slow;
  eye.y += (G[1] - eye.y) * slow;
  eye.z += (G[2] - eye.z) * slow;
  cam.fov = tall() ? 62 : 46;
  const d = (tall() ? 8.8 : 9.8) / eye.zoom;
  let el = look.after ? lean(eye.el, eye.x, eye.z, eye.az, d + lens.skip, dt) : eye.el;
  // something stands between: look over it. While building that is measured to the building, otherwise to your penguin's chest and head,
  // from where the long lens really stands
  let need = 0;
  if (J) for (let s = 0.9; s < d; s += 0.25) need = max(need, Math.atan((hAt(eye.x + sin(eye.az) * s, eye.z + cos(eye.az) * s) + 0.1 - eye.y + J.H * 0.35) / s));
  else {
    const far = d + lens.skip;
    seek: for (need = min(el, 1.4); need < 1.42; need += 0.05) {
      const X = eye.x + sin(eye.az) * cos(need) * far,
        Y = eye.y + sin(need) * far,
        Z = eye.z + cos(eye.az) * cos(need) * far;
      let clear = true;
      for (const up of [0.45, 1.05])
        for (let s = 0.3; s < 9 && clear; s += 0.12) {
          const u = s / far,
            y = hero.y + up + (Y - hero.y - up) * u;
          if (y > 5.3) break;
          if (hAt(hero.x + (X - hero.x) * u, hero.z + (Z - hero.z) * u) > y - 0.06) clear = false;
        }
      if (clear) break seek;
    }
    if (need <= el + 0.001) need = 0;
  }
  eye.over += (min(J ? 1.15 : 1.42, need) - eye.over) * (calm || !dt ? 1 : 1 - Math.exp(-4 * dt));
  el = max(el, eye.over);
  cam.position.set(eye.x + sin(eye.az) * cos(el) * d, eye.y + sin(el) * d, eye.z + cos(eye.az) * cos(el) * d);
  cam.position.y = max(cam.position.y, hAt(cam.position.x, cam.position.z) + 0.4);
  cam.lookAt(eye.x, eye.y, eye.z);
  // the buttons cover the lower part of an upright phone: slide the picture up into what is left to see
  const lift = tall() ? innerHeight * 0.02 : innerHeight * 0.03;
  cam.setViewOffset(innerWidth, innerHeight, 0, lift, innerWidth, innerHeight);
  stand(cam, d, look.after ? 1 : 0, calm ? 0 : dt, tall(), null);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  uPt.value = (innerHeight * R.getPixelRatio() * 0.5) / Math.tan((cam.fov * PI) / 360);
  uLean.value.y = lens.skip + 1;
  clearView();
}
// where a finger points: walked along the ray over the snow itself, so it is right on a wall as well
// a tree between the camera and your penguin steps aside, as in Testburg
function clearView() {
  const p = cam.position;
  for (const o of trees) {
    const dx = hero.x - p.x,
      dz = hero.z - p.z,
      u = clamp(((o.position.x - p.x) * dx + (o.position.z - p.z) * dz) / (dx * dx + dz * dz || 1), 0, 1);
    o.visible = u > 0.97 || hypot(p.x + dx * u - o.position.x, p.z + dz * u - o.position.z) > 1.2 * o.scale.x;
  }
}
const mouse = new T.Vector2(),
  dir = new T.Vector3(),
  ray = new T.Raycaster();
function pick(cx, cy) {
  mouse.set((cx / innerWidth) * 2 - 1, 1 - (cy / innerHeight) * 2);
  ray.setFromCamera(mouse, cam);
  const o = ray.ray.origin,
    v = dir.copy(ray.ray.direction);
  let a = max(cam.near, v.y < 0 ? (5.4 - o.y) / v.y : 0),
    b = a;
  for (; b < 120; a = b, b += 0.05) if (o.y + v.y * b < hAt(o.x + v.x * b, o.z + v.z * b)) break;
  if (b >= 120) return null;
  for (let i = 0; i < 8; i++) {
    const m = (a + b) / 2;
    o.y + v.y * m < hAt(o.x + v.x * m, o.z + v.z * m) ? (b = m) : (a = m);
  }
  const x = o.x + v.x * b,
    z = o.z + v.z * b;
  return { x, z, y: o.y + v.y * b, out: max(Math.abs(x), Math.abs(z)) > SPAN / 2 - 0.4 };
}
// ---- fingers: one draws with the tool in hand, or looks around while walking. Two always look around and zoom ---------------------
const fingers = new Map();
let moved = 0,
  apart = 0,
  drawing = null;
const spread = () => {
  const [a, b] = [...fingers.values()];
  return hypot(a.x - b.x, a.y - b.y);
};
const DRAWS = { scoop: 0.42, pack: 0.42, wall: 0 };
function sketch(p) {
  const { a } = drawing,
    l = hypot(p.x - a.x, p.z - a.z),
    H = HEIGHTS[high];
  drawing.b = p;
  ghostBox.visible = l > 0.3;
  ghostBox.position.set((a.x + p.x) / 2, 0.2, (a.z + p.z) / 2);
  ghostBox.rotation.y = -atan2(p.z - a.z, p.x - a.x);
  ghostBox.scale.set(l + 0.8, H, 0.5 + H * 0.12);
  // what it will cost, while the finger is still down
  if (l > 0.3 && performance.now() - (drawing.told || 0) > 90) {
    const c = snow.cost(crew.planWall(a.x, a.z, p.x, p.z, H).price),
      s = snow.supply();
    drawing.told = performance.now();
    ghostM.color.set(c > s ? '#ff4a2e' : '#ffc51f');
    say(costs(c, s));
  }
}
function turn(dx, dy) {
  orbit.az -= dx * 0.006;
  orbit.el = clamp(orbit.el + dy * 0.004, 0.1, 1.2);
}
canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture?.(e.pointerId);
  if (!fingers.size) moved = 0;
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (fingers.size === 2) {
    apart = spread();
    moved = 99;
    if (drawing?.mode === 'wall') ghostBox.visible = false;
    drawing = null;
  } else if (fingers.size === 1 && tool() in DRAWS && e.button !== 2 && P) {
    const p = pick(e.clientX, e.clientY);
    if (p) drawing = { mode: tool(), a: p, b: p, last: p, n: 0 }, p.out && say('The flags mark the edge. It starts from there.');
    else say('Nothing but sky there.');
  }
});
canvas.addEventListener('pointermove', e => {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  const dx = e.clientX - f.x,
    dy = e.clientY - f.y;
  f.x = e.clientX;
  f.y = e.clientY;
  if (fingers.size > 1) {
    const s = spread();
    orbit.zoom = clamp((orbit.zoom * s) / (apart || s), 0.45, 2.6);
    apart = s;
    return turn(dx * 0.5, dy * 0.5);
  }
  moved += hypot(dx, dy);
  if (moved < 8) return;
  if (!drawing) return mode === 'walk' && turn(dx, dy);
  const p = pick(e.clientX, e.clientY);
  if (!p) return;
  if (drawing.mode === 'wall') return sketch(p);
  if (!drawing.n) order(drawing.a.x, drawing.a.z), (drawing.n = 1);
  for (let l = hypot(p.x - drawing.last.x, p.z - drawing.last.z); l >= DRAWS[drawing.mode]; l = hypot(p.x - drawing.last.x, p.z - drawing.last.z)) {
    const k = DRAWS[drawing.mode] / l;
    drawing.last = { x: drawing.last.x + (p.x - drawing.last.x) * k, z: drawing.last.z + (p.z - drawing.last.z) * k };
    order(drawing.last.x, drawing.last.z, drawing.mode, true);
  }
});
canvas.addEventListener('pointerup', e => {
  const tap = fingers.size === 1 && moved < 8,
    d = drawing;
  fingers.delete(e.pointerId);
  drawing = null;
  if (!P) return;
  if (d?.mode === 'wall') {
    let { a, b } = d;
    if (tap || hypot(a.x - b.x, a.z - b.z) < 0.4) {
      // just a tap: a wall straight across the picture
      const x = cos(eye.az) * 1.3,
        z = -sin(eye.az) * 1.3;
      b = { x: a.x + x, z: a.z + z };
      a = { x: a.x - x, z: a.z - z };
      drawing = { a, b };
      sketch(b);
      drawing = null;
    }
    if (!build(crew.wall(a.x, a.z, b.x, b.z, HEIGHTS[high]))) ghostBox.visible = false;
    return;
  }
  if (!tap) return;
  const p = pick(e.clientX, e.clientY);
  if (!p) return say('Nothing but sky there.');
  if (p.out && max(Math.abs(p.x), Math.abs(p.z)) > SPAN / 2 + 3) return say('That is outside the flags.');
  order(p.x, p.z, tool(), mode === 'pack' || mode === 'scoop');
  if (tool() === 'tower' && crew.busy) {
    const H = HEIGHTS[high],
      R1 = 0.62 + H * 0.11;
    ghostTube.position.set(p.x, 0.2, p.z);
    ghostTube.scale.set(R1, H, R1);
    ghostTube.visible = true;
  }
});
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('pointercancel', e => (fingers.delete(e.pointerId), (drawing = null), (ghostBox.visible = crew.busy && ghostBox.visible)));
canvas.addEventListener('wheel', e => (e.preventDefault(), (orbit.zoom = clamp(orbit.zoom * Math.exp(-e.deltaY * 0.0012), 0.45, 2.6))), { passive: false });
$('left').onclick = () => (orbit.az -= PI / 5);
$('right').onclick = () => (orbit.az += PI / 5);
$('close').onclick = () => {
  // whole field, usual, close
  orbit.zoom = orbit.zoom > 1.4 ? 0.5 : orbit.zoom > 0.8 ? 1.9 : 1;
  orbit.el = orbit.zoom < 0.8 ? 0.42 : 0.2;
};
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
  uAir.value = now.shaft * (1 - sky.storm);
  if (look.after && sky.snow > 0.05) {
    trails.fade(dt * sky.snow * 0.09); // fresh snow settles into old tracks, and on things
    U.uF1.value.w += (1 + sky.snow * 0.25 - U.uF1.value.w) * min(1, dt * 0.2);
  }
  if (clock - lastCommit > 0.05 && snow.revision !== lastRev) commit(), (lastCommit = clock);
  surface.tick(dt);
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
  $('carry').textContent = 'You ' + Math.round((100 * snow.carried) / LOAD) + '%';
  const left = snow.supply();
  $('field').textContent = 'Field ' + Math.round(min(1, left) * 100) + '%';
  $('stock').style.width = min(100, left * 100) + '%';
  $('stock').className = left < 0.2 ? 'low' : '';
  $('fill').style.width = min(100, (100 * snow.carried) / LOAD) + '%';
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
  if (parent !== self)
    try {
      const was = parent.parkSnow; // opened from Testburg before: what was built then still stands
      if (was) snow.h.set(was.h), snow.pack.set(was.pack), (snow.dirty = [0, 0, N - 1, N - 1]), snow.revision++;
    } catch {} // a page that may not look at the other starts with fresh snow
  commit();
  P = await makePhysics(N, SPAN, snow.h);
  colliderRev = lastRev;
  ball = P.sphere(0.38, 2, 0.95, 2.6);
  barrel = P.barrel(3.9, 0.95, 1.6);
  crew.ball = () => {
    const p = P.read(ball).p;
    return [p[0], p[2]];
  };
  await Promise.all(jobs);
  setHour(look.hour, true);
  setWeather(look.weather);
  apply();
  setMode('walk');
  busyButton();
  simulate(1 / 60);
  lens.k = 1;
  render(0); // every shader is made behind the loading screen
  $('loading').hidden = true;
  const metrics = () => ({ tris: R.info.render.triangles, draws: R.info.render.calls, snowTris: surface.triangles, meshMs, physicsMs, commits, maxErr, revision: lastRev, physicsRevision: colliderRev, carry: snow.carried, total: snow.total(), ball: P.read(ball), barrel: P.read(barrel) });
  window.snowlab = { shownOff: () => (shown = null), camera, snow, crew, pick, eye, HEIGHTS, high: h => (high = h), P, hero, land, surface, ball, barrel, R, cam, lens, orbit, look, birds, trees, trails, commit, order, reset, simulate, render, runDemo, diagnostics, apply, setMode, hour: id => setHour(id, true), weather: k => (setWeather((look.weather = k)), press()), metrics };
  diagnostics();
  t0 = performance.now();
  requestAnimationFrame(frame);
}
start().catch(e => {
  $('loading').textContent = 'SnowLab could not start: ' + e.message;
  console.error(e);
});

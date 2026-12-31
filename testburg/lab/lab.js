// A small page of its own that answers one question: does the Jolt physics engine run on a phone, in this page, fast enough?
// Only the things people push and throw: beach balls, snow boxes, crates and barrels. Nothing here is used by Testburg or the game.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const $ = i => document.getElementById(i),
  { min, max, sin, cos, PI, random, round } = Math,
  say = s => ($('say').textContent = s);
// ---- the picture
const R = new T.WebGLRenderer({ canvas: $('view'), antialias: true });
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(50, 1, 0.1, 120);
scene.background = new T.Color('#8fb4dc');
scene.fog = new T.Fog('#b9cfe6', 25, 70);
scene.add(new T.HemisphereLight('#dcecff', '#9fb2cf', 1.7));
const sun = new T.DirectionalLight('#ffe2b8', 2.6);
sun.position.set(-9, 13, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13 });
scene.add(sun);
const paint = (g, f) => {
  g = g.index ? g.toNonIndexed() : g;
  g.deleteAttribute('uv');
  const p = g.attributes.position,
    a = new Float32Array(p.count * 3),
    c = new T.Color();
  for (let i = 0; i < p.count; i += 3) {
    const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
    c.set(typeof f === 'string' ? f : f(x, y, z));
    for (let j = 0; j < 3; j++) c.toArray(a, (i + j) * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
};
const STR = ['#e5392b', '#ffffff', '#ffc51f', '#ffffff', '#2f86d6', '#ffffff'];
// kg: how heavy. grip: friction. bounce: 0 to 1. n: how many at the start
const KIND = {
  ball: { name: 'Beach ball', kg: 0.3, grip: 0.5, bounce: 0.72, slow: 0.12, r: 0.42, geo: paint(new T.SphereGeometry(0.42, 24, 16), (x, y, z) => STR[Math.floor(((Math.atan2(z, x) + PI) / (2 * PI)) * 6) % 6]) },
  small: { name: 'Small snow box', kg: 4, grip: 0.35, bounce: 0.05, slow: 0.05, h: [0.25, 0.25, 0.25], geo: paint(new RoundedBoxGeometry(0.5, 0.5, 0.5, 2, 0.06), '#f2f8fd') },
  large: { name: 'Large snow box', kg: 25, grip: 0.4, bounce: 0.02, slow: 0.05, h: [0.5, 0.4, 0.5], geo: paint(new RoundedBoxGeometry(1, 0.8, 1, 2, 0.09), '#dceaf6') },
  crate: { name: 'Crate', kg: 20, grip: 0.5, bounce: 0.05, slow: 0.05, h: [0.42, 0.42, 0.42], geo: mergeGeometries([paint(new T.BoxGeometry(0.76, 0.76, 0.76), '#b57b45'), ...[-1, 1].flatMap(s => [-1, 1].flatMap(q => [[0.84, 0.12, 0.12, 0, s * 0.36, q * 0.36], [0.12, 0.84, 0.12, s * 0.36, 0, q * 0.36], [0.12, 0.12, 0.84, s * 0.36, q * 0.36, 0]].map(([a, b, c, x, y, z]) => paint(new T.BoxGeometry(a, b, c).translate(x, y, z), '#8f5b31'))))]) },
  barrel: { name: 'Barrel', kg: 35, grip: 0.45, bounce: 0.05, slow: 0.05, cyl: [0.45, 0.36], geo: mergeGeometries([paint(new T.CylinderGeometry(0.34, 0.34, 0.9, 18), '#3d8fc0'), ...[-0.28, 0.28].map(y => paint(new T.CylinderGeometry(0.365, 0.365, 0.06, 18).translate(0, y, 0), '#30373d'))]) },
  snow: { name: 'Snowball', kg: 0.8, grip: 0.6, bounce: 0.02, slow: 0.05, r: 0.13, geo: paint(new T.SphereGeometry(0.13, 14, 10), '#ffffff') },
};
const MAXN = 220,
  mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });
for (const k in KIND) {
  const o = (KIND[k].mesh = new T.InstancedMesh(KIND[k].geo, mat, MAXN));
  o.castShadow = o.receiveShadow = true;
  o.frustumCulled = false;
  o.count = 0;
  scene.add(o);
}
const floor = new T.Mesh(new T.BoxGeometry(60, 1, 60).translate(0, -0.5, 0), new T.MeshStandardMaterial({ color: '#eaf2fa', roughness: 0.95 }));
floor.receiveShadow = true;
const ice = new T.Mesh(new T.CircleGeometry(3.2, 40).rotateX(-PI / 2).translate(4.2, 0.012, 0), new T.MeshStandardMaterial({ color: '#a7dcf2', roughness: 0.15 }));
ice.receiveShadow = true;
const RAMP = { x: -5, z: -1.5, a: 0.3 },
  ramp = new T.Mesh(new T.BoxGeometry(3, 0.4, 5), new T.MeshStandardMaterial({ color: '#d5e5f3', roughness: 0.9 }));
ramp.position.set(RAMP.x, 0.72, RAMP.z);
ramp.rotation.x = RAMP.a;
ramp.castShadow = ramp.receiveShadow = true;
scene.add(floor, ice, ramp);
// ---- the engine: the quick form first. Where the page does not allow that, the slower form that needs no permission
let J, jolt, B, S, how = '', loadMs = 0;
async function engine() {
  const t = performance.now();
  try {
    if (/[?&#]plain/.test(location.href)) throw new Error('asked for the plain one');
    J = await (await import('./jolt.js')).default({ locateFile: () => new URL('jolt.wasm', import.meta.url).href });
    how = 'quick form (WebAssembly)';
  } catch (e) {
    why = String(e?.message || e).slice(0, 140);
    say('The quick form is blocked here. Trying the plain one…');
    J = await (await import('./jolt-plain.js')).default();
    how = 'plain form (slower)';
  }
  loadMs = round(performance.now() - t);
}
let why = '';
const bodies = [];
function world() {
  const s = new J.JoltSettings(),
    f = new J.ObjectLayerPairFilterTable(2),
    b = new J.BroadPhaseLayerInterfaceTable(2, 2);
  f.EnableCollision(0, 1);
  f.EnableCollision(1, 1);
  b.MapObjectToBroadPhaseLayer(0, new J.BroadPhaseLayer(0));
  b.MapObjectToBroadPhaseLayer(1, new J.BroadPhaseLayer(1));
  s.mObjectLayerPairFilter = f;
  s.mBroadPhaseLayerInterface = b;
  s.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(b, 2, f, 2);
  jolt = new J.JoltInterface(s);
  B = jolt.GetPhysicsSystem().GetBodyInterface();
  S = {};
  for (const k in KIND) {
    const o = KIND[k];
    S[k] = o.r ? new J.SphereShape(o.r) : o.cyl ? new J.CylinderShape(o.cyl[0], o.cyl[1], 0.03) : new J.BoxShape(new J.Vec3(...o.h), 0.03);
    S[k].AddRef();
  }
  fixed(new J.BoxShape(new J.Vec3(30, 0.5, 30)), [0, -0.5, 0], [0, 0, 0, 1], 0.6);
  fixed(new J.BoxShape(new J.Vec3(1.5, 0.2, 2.5)), [RAMP.x, 0.72, RAMP.z], [sin(RAMP.a / 2), 0, 0, cos(RAMP.a / 2)], 0.35);
}
function fixed(shape, p, q, grip) {
  const c = new J.BodyCreationSettings(shape, new J.RVec3(...p), new J.Quat(...q), J.EMotionType_Static, 0);
  c.mFriction = grip;
  B.CreateAndAddBody(c, J.EActivation_DontActivate);
  J.destroy(c);
}
function put(k, x, y, z, yaw = 0, side = false) {
  const o = KIND[k],
    p = new J.RVec3(x, y, z),
    q = side ? new J.Quat(0, 0, sin(PI / 4), cos(PI / 4)) : new J.Quat(0, sin(yaw / 2), 0, cos(yaw / 2)),
    c = new J.BodyCreationSettings(S[k], p, q, J.EMotionType_Dynamic, 1);
  c.mOverrideMassProperties = J.EOverrideMassProperties_CalculateInertia;
  c.mMassPropertiesOverride.mMass = o.kg;
  c.mFriction = o.grip;
  c.mRestitution = o.bounce;
  c.mLinearDamping = o.slow;
  c.mAngularDamping = 0.15;
  if (k === 'snow') c.mMotionQuality = J.EMotionQuality_LinearCast; // small and fast: it must not skip through a crate
  const b = B.CreateBody(c);
  B.AddBody(b.GetID(), J.EActivation_Activate);
  for (const d of [p, q, c]) J.destroy(d);
  const r = { k, b, t: 0 };
  bodies.push(r);
  return r;
}
function drop(r) {
  const id = r.b.GetID();
  B.RemoveBody(id);
  B.DestroyBody(id);
  bodies.splice(bodies.indexOf(r), 1);
}
function setOut() {
  while (bodies.length) drop(bodies[0]);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4 - i; j++) put('small', -1.6 + j * 0.53 + i * 0.265, 0.26 + i * 0.51, -3);
  for (let i = 0; i < 3; i++) put('large', 1.6 + (i % 2) * 1.06, 0.41 + (i > 1 ? 0.81 : 0), -3.6, 0.03);
  for (const [x, y, z, a] of [[-0.6, 0.43, -5.4, 0.1], [0.35, 0.43, -5.4, -0.1], [-0.1, 1.28, -5.4, 0.2], [4.4, 0.43, -1.2, 0.4]]) put('crate', x, y, z, a);
  for (const [x, y, z, s] of [[3.4, 0.46, -5.6], [-3, 0.46, -5.4], [-5, 2.1, -2.6, true]]) put('barrel', x, y, z, 0, s);
  for (const [x, y, z] of [[-2.4, 0.43, -0.6], [0.2, 0.43, -1.2], [2.6, 0.43, -0.4], [4.9, 0.43, 0.8]]) put('ball', x, y, z);
}
// ---- throwing: a tap is quick, a hold is harder, as in Testburg
const ray = new T.Raycaster(),
  P2 = new T.Vector2();
let held = null;
function toss(x, y, s) {
  P2.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2);
  ray.setFromCamera(P2, cam);
  const k = min(1, max(0, (s - 0.15) / 0.45)),
    v = 15 + 14 * k,
    from = cam.position.clone().addScaledVector(ray.ray.direction, 1).add(new T.Vector3(0.25, -0.35, 0)),
    hit = ray.intersectObjects([...Object.values(KIND).map(o => o.mesh), floor], false)[0],
    to = hit ? hit.point : ray.ray.at(20, new T.Vector3()),
    far = to.distanceTo(from),
    d = to.sub(from).normalize(),
    r = put('snow', from.x, from.y, from.z),
    vel = new J.Vec3(d.x * v, d.y * v + (4.9 * far) / v, d.z * v);
  B.SetLinearVelocity(r.b.GetID(), vel);
  J.destroy(vel);
  const L = bodies.filter(q => q.k === 'snow');
  if (L.length > 25) drop(L[0]);
}
$('view').addEventListener('pointerdown', e => (held = { x: e.clientX, y: e.clientY, t: performance.now() }));
$('view').addEventListener('pointerup', e => held && jolt && (toss(e.clientX, e.clientY, (performance.now() - held.t) / 1000), (held = null)));
$('view').addEventListener('pointercancel', () => (held = null));
// ---- each picture
const M = new T.Matrix4(), PP = new T.Vector3(), QQ = new T.Quaternion(), ONE = new T.Vector3(1, 1, 1);
let last = 0,
  left = 0;
const took = [], gaps = [];
function step(dt) {
  left = min(left + dt, 0.05);
  const t = performance.now();
  while (left >= 1 / 60) jolt.Step(1 / 60, 1), (left -= 1 / 60);
  took.push(performance.now() - t);
  if (took.length > 240) took.shift();
}
function show() {
  const n = {};
  for (const k in KIND) n[k] = 0;
  for (let i = bodies.length; i--; ) {
    const r = bodies[i],
      p = r.b.GetPosition(),
      y = p.GetY();
    if (y < -8) { drop(r); continue; }
    PP.set(p.GetX(), y, p.GetZ());
    const q = r.b.GetRotation();
    QQ.set(q.GetX(), q.GetY(), q.GetZ(), q.GetW());
    KIND[r.k].mesh.setMatrixAt(n[r.k]++, M.compose(PP, QQ, ONE));
  }
  for (const k in KIND) (KIND[k].mesh.count = n[k]), (KIND[k].mesh.instanceMatrix.needsUpdate = true), (KIND[k].mesh.boundingSphere = null);
  R.render(scene, cam);
}
function size() {
  R.setPixelRatio(min(2, devicePixelRatio));
  R.setSize(innerWidth, innerHeight, false);
  cam.aspect = innerWidth / innerHeight;
  cam.fov = cam.aspect < 1 ? 68 : 46;
  cam.position.set(0, 2.7, 6.2);
  cam.lookAt(0, 0.7, -3);
  cam.updateProjectionMatrix();
}
addEventListener('resize', size);
const mid = (L, k = 0.5) => [...L].sort((a, b) => a - b)[min(L.length - 1, Math.floor(L.length * k))] || 0;
let shown = 0;
function frame(ms) {
  requestAnimationFrame(frame);
  const g = ms - last;
  last = ms;
  if (g > 0 && g < 1000) gaps.push(g), gaps.length > 240 && gaps.shift();
  step(min(0.05, g / 1000 || 0));
  show();
  if (ms - shown > 400) (shown = ms), ($('read').textContent = `${round(1000 / mid(gaps))} fps · physics ${mid(took).toFixed(1)} ms · ${bodies.length} things`);
}
// ---- the speed test: more and more things dropped in, and what each step costs
const rest = s => new Promise(f => setTimeout(f, s * 1000));
async function test() {
  $('go').disabled = true;
  $('out').hidden = true;
  setOut();
  const L = [];
  for (const n of [30, 60, 120, 200]) {
    while (bodies.length < n) put(['small', 'crate', 'small', 'ball', 'small', 'barrel'][bodies.length % 6], (random() - 0.5) * 7, 4 + random() * 5, -3 + (random() - 0.5) * 5, random() * 3);
    say(`Testing with ${n} things. Please leave the phone alone for a moment.`);
    await rest(0.6);
    gaps.length = took.length = 0;
    await rest(3);
    L.push({ n, fps: round(1000 / mid(gaps)), low: round(1000 / mid(gaps, 0.95)), ms: mid(took).toFixed(1), top: mid(took, 0.95).toFixed(1) });
  }
  const t = ['Jolt phone test', `${how}, ready in ${loadMs} ms${why ? '. ' + why : ''}`, ...L.map(o => `${o.n} things: ${o.fps} fps, slowest ${o.low}. Physics ${o.ms} ms, at most ${o.top}`), `${innerWidth} x ${innerHeight}, sharpness ${min(2, devicePixelRatio)}`].join('\n');
  $('res').textContent = t;
  $('out').hidden = false;
  $('go').disabled = false;
  say('Done. Copy the result and paste it in the chat.');
  setOut();
  return L;
}
$('go').onclick = test;
$('again').onclick = setOut;
$('more').onclick = () => {
  for (let i = 0; i < 10 && bodies.length < 200; i++) put(['ball', 'small', 'crate', 'large', 'barrel'][i % 5], (random() - 0.5) * 6, 5 + random() * 4, -3 + (random() - 0.5) * 4, random() * 3);
};
$('copy').onclick = () => navigator.clipboard?.writeText($('res').textContent).then(() => ($('copy').textContent = 'Copied'), () => ($('copy').textContent = 'Press and hold the text to copy'));
window.lab = { test, toss, bodies, KIND, step, show, put, setOut, get how() { return how; }, get B() { return B; }, get J() { return J; } };
size();
engine()
  .then(() => (world(), setOut(), say('Tap to throw a snowball. Hold for a harder one.'), document.querySelectorAll('button').forEach(b => (b.disabled = false)), requestAnimationFrame(frame)))
  .catch(e => say('Jolt could not start here: ' + String(e?.message || e).slice(0, 200)));

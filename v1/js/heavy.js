// (Tried out in testburg/src/heavy.js.)
// Things with weight. Jolt, a physics engine, moves whatever has come loose: hats, planks, bricks, balls, boxes in the lobby. They
// lie where they fall, lean on each other, roll, float, and get kicked aside by whoever walks into them. For show only: every phone
// has its own, and nothing here decides a game. The engine arrives once the island is on the screen; until then, or where a page
// does not allow it, each game's own simple falling is used.
import * as T from 'three';
import { lite } from './frail.js';
const { min, max, hypot, exp } = Math;
let J = null,
  jolt = null,
  B = null,
  t1, t2, r1, q1,
  land = null,
  key = '',
  wallKey = '',
  fixed = [],
  walls = [];
const ROOM = 1024, // how many bodies there is room for: a town of buildings is 350 before anything moves
  LOOSE = 140, // and how many of them may be lying about
  L = { still: 0, moves: 1, walker: 2 },
  bodies = new Set(),
  walkers = [],
  shapes = new Map();
export let state = 'not yet';
export const running = () => !!B && !!land;
export const awake = () => (B ? [...bodies].filter(b => B.IsActive(b.id)).length : 0);
export async function load() {
  if (lite) state = 'left out';
  if (J || state !== 'not yet') return !!B;
  state = 'loading';
  try {
    const at = n => new URL(n, document.baseURI).href,
      m = await import(at('jolt.js'));
    J = await m.default({ locateFile: () => at('jolt.wasm') });
    begin();
    state = 'ready';
  } catch (e) {
    J = B = jolt = null;
    state = 'blocked: ' + String(e?.message || e).slice(0, 120);
  }
  return !!B;
}
function begin() {
  const s = new J.JoltSettings(),
    f = new J.ObjectLayerPairFilterTable(3),
    b = new J.BroadPhaseLayerInterfaceTable(3, 2);
  for (const [a, c] of [[0, 1], [1, 1], [1, 2]]) f.EnableCollision(a, c);
  for (let i = 0; i < 3; i++) b.MapObjectToBroadPhaseLayer(i, new J.BroadPhaseLayer(i ? 1 : 0));
  s.mMaxBodies = ROOM;
  s.mMaxBodyPairs = 2048;
  s.mMaxContactConstraints = 1024;
  s.mObjectLayerPairFilter = f;
  s.mBroadPhaseLayerInterface = b;
  s.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(b, 2, f, 3);
  jolt = new J.JoltInterface(s);
  J.destroy(s);
  B = jolt.GetPhysicsSystem().GetBodyInterface();
  t1 = new J.Vec3(0, -12, 0);
  t2 = new J.Vec3(0, 0, 0);
  r1 = new J.RVec3(0, 0, 0);
  q1 = new J.Quat(0, 0, 0, 1);
  jolt.GetPhysicsSystem().SetGravity(t1);
  for (let i = 0; i < 8; i++) {
    const id = make(new J.CapsuleShape(0.35, 0.3), 0, -40 - i * 3, 0, I, J.EMotionType_Kinematic, L.walker, c => (c.mFriction = 0.2));
    B.AddBody(id, J.EActivation_DontActivate);
    walkers.push({ id, x: 0, y: 0, z: 0, live: false });
  }
}
const I = new T.Quaternion(),
  Q = new T.Quaternion(),
  UP = new T.Vector3(0, 1, 0);
function make(shape, x, y, z, q, moves, layer, f) {
  r1.Set(x, y, z);
  q1.Set(q.x, q.y, q.z, q.w);
  const c = new J.BodyCreationSettings(shape, r1, q1, moves, layer);
  f?.(c);
  const b = B.CreateBody(c);
  J.destroy(c);
  if (!b || !J.getPointer(b)) return null; // full. Going on with nothing in hand is what hangs a page
  return b.GetID();
}
// What it all lies on. id: changes when the ground does. o: { flat } or { h(x, z), size }, boxes [x, y, z, half sizes, turn], sea, wet(x, z)
export function ground(id, o) {
  if (!B || id === key) return;
  key = id;
  for (const b of [...bodies]) B.ActivateBody(b.id); // nothing stays asleep on a floor that is gone
  for (const f of fixed) B.RemoveBody(f), B.DestroyBody(f);
  fixed = [];
  land = o;
  wallKey = '';
  if (!o) return;
  const put = (shape, x, y, z, q, k) => {
    const id = make(shape, x, y, z, q, J.EMotionType_Static, L.still, c => (c.mFriction = k));
    if (!id) return;
    B.AddBody(id, J.EActivation_DontActivate);
    fixed.push(id);
  };
  if (o.flat) t1.Set(150, 1, 150), put(new J.BoxShape(t1, 0.02), 0, -1, 0, I, 0.4);
  else if (o.h) {
    const N = 96,
      D = (o.size * 2) / (N - 1),
      g = new J.HeightFieldShapeSettings();
    g.mOffset.Set(-o.size, 0, -o.size);
    g.mScale.Set(D, 1, D);
    g.mSampleCount = N;
    g.mHeightSamples.resize(N * N);
    const at = J.getPointer(g.mHeightSamples.data()) / 4;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) J.HEAPF32[at + j * N + i] = o.h(i * D - o.size, j * D - o.size);
    const r = g.Create();
    if (!r.HasError()) put(r.Get(), 0, 0, 0, I, o.grip ?? 0.25);
    J.destroy(g);
  }
  if (o.boxes) stand(id, o.boxes);
}
// What stands on it, apart from the ground, because snow walls lose a brick every few seconds and the ground stays
export function stand(id, list) {
  if (!B || id === wallKey) return;
  wallKey = id;
  for (const f of walls) B.RemoveBody(f), B.DestroyBody(f);
  walls = [];
  const put = (shape, x, y, z, q, k) => {
    const id = make(shape, x, y, z, q, J.EMotionType_Static, L.still, c => (c.mFriction = k));
    if (!id) return;
    B.AddBody(id, J.EActivation_DontActivate);
    walls.push(id);
  };
  for (const [x, y, z, h, a] of list) t1.Set(...h.map(v => max(0.03, v))), put(new J.BoxShape(t1, 0.01), x, y, z, a?.isQuaternion ? a : new T.Quaternion().setFromAxisAngle(UP, a || 0), 0.4);
}
const shapeOf = (half, round) => {
  const k = half.map(v => v.toFixed(2)) + (round || '');
  let s = shapes.get(k);
  if (!s) {
    t1.Set(...half);
    s = round === 'ball' ? new J.SphereShape(half[0]) : round === 'drum' ? new J.CylinderShape(half[1], half[0], 0.02) : new J.BoxShape(t1, min(0.03, min(...half) * 0.5));
    s.AddRef();
    shapes.set(k, s);
  }
  return s;
};
// Something has come loose. o: { x, y, z, q, v: [x, y, z], w: [x, y, z], half, round: 'ball' or 'drum', kg, grip, bounce, float }
export function add(o) {
  if (!running() || bodies.size >= LOOSE) return null;
  // one number that is not a number, and the engine never comes back
  if (![o.x, o.y, o.z, ...o.half, ...(o.v || []), ...(o.w || []), ...(o.q ? [o.q.x, o.q.y, o.q.z, o.q.w] : [])].every(Number.isFinite)) return null;
  const { half } = o,
    kg = o.kg || 4;
  const id = make(shapeOf(half, o.round), o.x, o.y, o.z, o.q || I, J.EMotionType_Dynamic, L.moves, s => {
    s.mOverrideMassProperties = J.EOverrideMassProperties_CalculateInertia;
    s.mMassPropertiesOverride.mMass = kg;
    s.mFriction = o.grip ?? 0.4;
    s.mRestitution = o.bounce ?? 0.1;
    s.mMaxLinearVelocity = 16;
    s.mMaxAngularVelocity = 24;
    s.mLinearDamping = o.round === 'ball' ? 0.22 : 0.06;
    s.mAngularDamping = o.round === 'ball' ? 0.7 : 0.2;
    s.mMotionQuality = J.EMotionQuality_LinearCast;
  });
  if (!id) return null;
  B.AddBody(id, J.EActivation_Activate);
  if (o.v) t1.Set(...o.v), B.SetLinearVelocity(id, t1);
  if (o.w) t2.Set(...o.w), B.SetAngularVelocity(id, t2);
  const b = { id, kg, half, float: o.float || 1.5, x: o.x, y: o.y, z: o.z, q: (o.q || I).clone(), wet: 0, jump: 0, vx: 0, vy: 0, vz: 0 };
  bodies.add(b);
  return b;
}
export function drop(b) {
  if (!b || !bodies.delete(b) || !B) return;
  B.RemoveBody(b.id);
  B.DestroyBody(b.id);
}
export function kick(b, vx, vy, vz) {
  if (!B || !bodies.has(b) || !Number.isFinite(vx + vy + vz)) return;
  t1.Set(vx * b.kg, vy * b.kg, vz * b.kg);
  r1.Set(b.x + (Math.random() - 0.5) * 0.2, b.y + 0.1, b.z + (Math.random() - 0.5) * 0.2);
  B.ActivateBody(b.id);
  B.AddImpulse(b.id, t1, r1);
}
export function blast(x, y, z, R, f = 7) {
  for (const b of bodies) {
    const dx = b.x - x,
      dz = b.z - z,
      d = hypot(dx, b.y - y, dz) || 0.1;
    if (d < R) kick(b, (dx / d) * f * (1 - d / R), f * (1 - d / R) * 0.9, (dz / d) * f * (1 - d / R));
  }
}
// folk: [[x, y, z] or null, ...]: who is about, and in the way
export function step(dt, folk) {
  try {
    run(dt, folk);
  } catch (e) {
    // for show only: if it ever breaks, the game goes on without it
    console.warn('heavy', e);
    B = jolt = null;
    bodies.clear();
    fixed = walls = [];
    state = 'stopped';
  }
}
function run(dt, folk) {
  if (!running() || dt <= 0) return;
  walkers.forEach((w, i) => {
    let f = folk?.[i];
    if (f && !(Number.isFinite(f[0]) && Number.isFinite(f[1]) && Number.isFinite(f[2]))) f = null;
    if (!f) {
      if (w.live) (w.live = false), r1.Set(0, -40 - i * 3, 0), t1.Set(0, 0, 0), B.SetLinearVelocity(w.id, t1), B.SetPosition(w.id, r1, J.EActivation_DontActivate);
      return;
    }
    const d = hypot(f[0] - w.x, f[2] - w.z);
    r1.Set(f[0], f[1] + 0.66, f[2]);
    q1.Set(0, 0, 0, 1);
    if (!w.live || d > 0.9) B.SetPosition(w.id, r1, J.EActivation_DontActivate), (w.live = w.go = true);
    else if (d > 1e-4 || w.go) B.MoveKinematic(w.id, r1, q1, dt), (w.go = d > 1e-4);
    w.x = f[0];
    w.z = f[2];
  });
  if (!bodies.size) return;
  for (const b of bodies) {
    if (!B.IsActive(b.id)) continue;
    const s = land.wet?.(b.x, b.z) ? max(0, min(1, (land.sea + b.half[1] - b.y) / (2 * b.half[1]))) : 0;
    if (s > 0) {
      t1.Set(0.4 * b.kg * s * dt, b.kg * 12 * b.float * s * dt, 0);
      B.AddImpulse(b.id, t1);
      const v = B.GetLinearVelocity(b.id),
        k = exp(-2.4 * s * dt);
      t1.Set(v.GetX() * k, v.GetY() * exp(-4 * s * dt), v.GetZ() * k);
      B.SetLinearVelocity(b.id, t1);
      b.wet += dt;
    }
  }
  jolt.Step(dt, dt > 1 / 45 ? 2 : 1);
  for (const b of bodies) {
    b.jump = 0;
    if (!B.IsActive(b.id)) continue;
    const c = B.GetPosition(b.id),
      r = B.GetRotation(b.id);
    b.x = c.GetX();
    b.y = c.GetY();
    b.z = c.GetZ();
    b.q.set(r.GetX(), r.GetY(), r.GetZ(), r.GetW());
    const v = B.GetLinearVelocity(b.id),
      x = v.GetX(),
      y = v.GetY(),
      z = v.GetZ();
    b.jump = hypot(x - b.vx, y - b.vy, z - b.vz);
    (b.vx = x), (b.vy = y), (b.vz = z);
  }
}

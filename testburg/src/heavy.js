// Things with weight. Crates, barrels, beach balls and snow boxes are moved by Jolt, a physics engine: shots, blasts, walking and
// tumbling penguins push them, and how far they go depends on what they weigh. Everything else in the town only stands in their way.
// Jolt arrives after the town is on the screen. Until then, where a page does not allow it, and with the switch off, crates and
// barrels stand still the way they did before.
import * as T from 'three';
import { hAt, shoreX, onIce, SEA, puff } from './world.js';
import { solids, moving } from './solids.js';
import { carry } from './fx.js';
import { mats, all, rb, up, add } from './town.js';
import { prop } from './props.js';
import { V } from './util.js';
import { paint } from './game/brawl-kit.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const { sin, cos, min, max, hypot, PI, exp, abs } = Math;
// kg, grip, bounce, half: half its size. float: how strongly water lifts it, 1 is just enough. cap: the fastest one hit can send it off
export const KIND = {
  crate: { kg: 20, grip: 0.5, bounce: 0.05, half: [0.455, 0.455, 0.455], float: 1.7, cap: 9 },
  fish: { kg: 35, grip: 0.45, bounce: 0.05, half: [0.37, 0.46, 0.37], drum: true, float: 1.6, cap: 8 },
  ball: { kg: 0.3, grip: 0.5, bounce: 0.72, half: [0.42, 0.42, 0.42], ball: true, light: true, float: 6, cap: 13 },
  boxS: { kg: 4, grip: 0.35, bounce: 0.04, half: [0.25, 0.25, 0.25], light: true, float: 2, cap: 10 },
  boxL: { kg: 25, grip: 0.4, bounce: 0.02, half: [0.5, 0.4, 0.5], float: 1.5, cap: 8 },
};
const STRIPE = ['#e5392b', '#ffffff', '#ffc51f', '#ffffff', '#2f86d6', '#ffffff'],
  ballG = () => {
    const g = new T.SphereGeometry(0.42, 24, 16).toNonIndexed().translate(0, 0.42, 0),
      p = g.attributes.position,
      a = new Float32Array(p.count * 3),
      c = new T.Color();
    g.deleteAttribute('uv');
    for (let i = 0; i < p.count; i += 3) {
      const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3,
        z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
      c.set(STRIPE[Math.floor(((Math.atan2(z, x) + PI) / (2 * PI)) * 6) % 6]);
      for (let j = 0; j < 3; j++) c.toArray(a, (i + j) * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    return g;
  },
  boxG = (w, h, c) => all([paint(new RoundedBoxGeometry(w, h, w, 2, w * 0.1).translate(0, h / 2, 0), c)]);
const things = [], // props that Jolt moves
  fixed = []; // walls only Jolt knows about: [x, y, z, half sizes, turn]
export const list = things;
// A low shelf at the snowman range, with things to knock off it, and a few in the town
const SHELF = { x: -2.9, z: 12.3, w: 1.5, d: 0.4, a: 0 };
export function build(props) {
  for (const p of props) if (KIND[p.kind]) take(p);
  const S = boxG(0.5, 0.5, '#f2f8fd'),
    L = boxG(1, 0.8, '#dceaf6'),
    B = ballG(),
    put = (kind, x, z, y = hAt(x, z), a = 0) => {
      const g = { ball: B, boxS: S, boxL: L }[kind],
        p = prop(kind, { ball: 'beach ball', boxS: 'snow box', boxL: 'big snow box' }[kind], kind === 'ball' ? 'ball' : 'snow', g, x, z, { hp: { ball: 1, boxS: 4, boxL: 5 }[kind], y, a, kg: KIND[kind].kg, tough: { ball: 8, boxS: 70, boxL: 150 }[kind], m: kind === 'ball' ? mats.indoor : mats.snow, line: false, r: kind === 'boxL' ? 0.55 : 0.35 });
      p.extra = true;
      take(p);
    };
  // the town
  put('ball', 2.6, 3.9);
  put('ball', -2.6, 4.4);
  put('boxL', 5.4, 3.6, undefined, 0.3);
  for (const [x, y] of [[-0.26, 0], [0.26, 0], [0, 0.505]]) put('boxS', -4.4 + x, 4.6, y + hAt(-4.4, 4.6));
  // the range: a shelf of snow boxes, and a ball and a big box beside it
  const top = max(hAt(SHELF.x - SHELF.w, SHELF.z), hAt(SHELF.x + SHELF.w, SHELF.z), hAt(SHELF.x, SHELF.z + SHELF.d)) + 0.24;
  const m = add(all([rb('#8a4b22', SHELF.w * 2, 0.08, SHELF.d * 2, 0, -0.04, 0, 0.02), ...[-1, 1].flatMap(s => [-1, 1].map(q => up('#6d4124', 0.05, 0.9, s * (SHELF.w - 0.15), -0.5, q * (SHELF.d - 0.1))))]), mats.wood, SHELF.x, top, SHELF.z, 0, false);
  m.castShadow = true;
  fixed.push([SHELF.x, top - 0.04, SHELF.z, [SHELF.w, 0.04, SHELF.d], 0]);
  for (const [x, y] of [[-0.9, 0], [-0.38, 0], [0.14, 0], [-0.64, 0.505], [-0.12, 0.505]]) put('boxS', SHELF.x + x, SHELF.z, top + y);
  put('ball', SHELF.x + 0.95, SHELF.z, top);
  put('ball', 1.3, 11.6);
  put('boxL', -5, 11.3, undefined, 0.2);
  for (const p of things) if (p.extra) (p.dead = true), (p.m.visible = false);
  shelf = m;
}
let shelf;
export const wall = (x, y, z, half, a = 0) => fixed.push([x, y, z, half, a]);
function take(p) {
  const K = KIND[p.kind];
  p.w = { K, x: p.x, y: p.y, z: p.z, a: p.a, id: null, on: false, q: new T.Quaternion(), v: V(), hush: 0, wet: 0, ice: false, imp: [], was: new T.Matrix4() };
  p.w.solid = moving(p.m, K.half, K.ball, K.light);
  p.w.solid.off = true;
  p.w.solid.thing = p;
  things.push(p);
}
// ---- the engine ----------------------------------------------------------------------------------------------------------------
let J = null,
  jolt = null,
  B = null,
  shapes = {},
  t1, t2, r1, q1;
export let state = 'not yet';
const LAYER = { still: 0, heavy: 1, light: 2, walker: 3 },
  statics = [],
  walkers = [];
export async function load() {
  if (J) return true;
  try {
    const m = await import('./jolt.js');
    J = await m.default({ locateFile: () => new URL('jolt.wasm', import.meta.url).href });
    world();
    state = 'ready';
    return true;
  } catch (e) {
    J = B = jolt = null;
    state = 'blocked: ' + String(e?.message || e).slice(0, 120);
    return false;
  }
}
const make = (shape, x, y, z, q, moves, layer, f) => {
  r1.Set(x, y, z);
  q1.Set(q.x, q.y, q.z, q.w);
  const c = new J.BodyCreationSettings(shape, r1, q1, moves, layer);
  f?.(c);
  const b = B.CreateBody(c);
  J.destroy(c);
  return b.GetID();
};
function world() {
  const s = new J.JoltSettings(),
    f = new J.ObjectLayerPairFilterTable(4),
    b = new J.BroadPhaseLayerInterfaceTable(4, 2);
  for (const [a, c] of [[0, 1], [0, 2], [1, 1], [1, 2], [2, 2], [2, 3]]) f.EnableCollision(a, c);
  for (let i = 0; i < 4; i++) b.MapObjectToBroadPhaseLayer(i, new J.BroadPhaseLayer(i ? 1 : 0));
  s.mObjectLayerPairFilter = f;
  s.mBroadPhaseLayerInterface = b;
  s.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(b, 2, f, 4);
  jolt = new J.JoltInterface(s);
  J.destroy(s);
  B = jolt.GetPhysicsSystem().GetBodyInterface();
  t1 = new J.Vec3(0, -12, 0);
  t2 = new J.Vec3(0, 0, 0);
  r1 = new J.RVec3(0, 0, 0);
  q1 = new J.Quat(0, 0, 0, 1);
  jolt.GetPhysicsSystem().SetGravity(t1);
  for (const k in KIND) {
    const h = KIND[k].half;
    t1.Set(...h);
    shapes[k] = KIND[k].ball ? new J.SphereShape(h[0]) : KIND[k].drum ? new J.CylinderShape(h[1], h[0], 0.03) : new J.BoxShape(t1, 0.03);
    shapes[k].AddRef();
  }
  // the ground, from the same heights the penguins walk on
  const N = 136,
    D = 0.5,
    X0 = -30,
    Z0 = -20,
    g = new J.HeightFieldShapeSettings();
  g.mOffset.Set(X0, 0, Z0);
  g.mScale.Set(D, 1, D);
  g.mSampleCount = N;
  g.mHeightSamples.resize(N * N);
  const at = J.getPointer(g.mHeightSamples.data()) / 4;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) J.HEAPF32[at + j * N + i] = hAt(X0 + i * D, Z0 + j * D);
  const r = g.Create();
  if (r.HasError()) throw new Error('ground: ' + r.GetError().c_str());
  const I = new T.Quaternion(),
    put = (shape, x, y, z, q, k) => {
      const id = make(shape, x, y, z, q, J.EMotionType_Static, LAYER.still, c => (c.mFriction = k));
      B.AddBody(id, J.EActivation_DontActivate);
      return id;
    };
  put(r.Get(), 0, 0, 0, I, 0.6);
  J.destroy(g);
  const turn = a => new T.Quaternion().setFromAxisAngle(V(0, 1, 0), a);
  for (const [x, y, z, h, a] of fixed) t1.Set(...h), put(new J.BoxShape(t1, 0.01), x, y, z, turn(a), 0.5);
  // whatever else stands in the way. A few of them break or slide, so they are kept in step
  for (const o of solids) {
    if (o.thing || (o.owner && KIND[o.owner.kind]) || !o.y1) continue;
    const h = (o.y1 - o.y0) / 2;
    let sh;
    if (o.R) sh = new J.CylinderShape(h, o.R, 0.02);
    else t1.Set(o.hw, h, o.hd), (sh = new J.BoxShape(t1, 0.02));
    statics.push({ o, id: put(sh, o.x, o.y0 + h, o.z, turn(o.a || 0), 0.4), y: o.y0 + h, x: o.x, off: false });
  }
  for (let i = 0; i < 7; i++) {
    const id = make(new J.CapsuleShape(0.35, 0.3), 0, -40 - i * 3, 0, I, J.EMotionType_Kinematic, LAYER.walker, c => (c.mFriction = 0.2));
    B.AddBody(id, J.EActivation_DontActivate);
    walkers.push({ id, x: 0, y: -40 - i * 3, z: 0, live: false });
  }
}
let allowed = false;
export const live = p => !!p.w?.on;
export const running = () => !!B && allowed;
// ---- in and out of the engine ----------------------------------------------------------------------------------------------------
const Q = new T.Quaternion(),
  UP = V(0, 1, 0),
  O = V(),
  M = new T.Matrix4();
function enter(p) {
  const w = p.w,
    K = w.K,
    c = O.set(0, K.half[1], 0).applyQuaternion(p.m.quaternion).add(p.m.position);
  leave(p);
  w.id = make(shapes[p.kind], c.x, c.y, c.z, p.m.quaternion, J.EMotionType_Dynamic, K.light ? LAYER.light : LAYER.heavy, s => {
    s.mOverrideMassProperties = J.EOverrideMassProperties_CalculateInertia;
    s.mMassPropertiesOverride.mMass = K.kg;
    s.mFriction = K.grip;
    s.mMaxLinearVelocity = K.cap * 1.5; // many kicks at once do not add up to a cannon
    s.mMaxAngularVelocity = 22;
    s.mRestitution = K.bounce;
    s.mLinearDamping = K.ball ? 0.22 : 0.05;
    s.mAngularDamping = K.ball ? 0.7 : 0.15;
    s.mMotionQuality = J.EMotionQuality_LinearCast;
  });
  B.AddBody(w.id, J.EActivation_Activate);
  w.on = true;
  w.solid.off = false;
  w.wet = 0;
  w.ice = false;
  if (p.body) p.body.off = true;
  p.m.updateMatrixWorld();
  w.was.copy(p.m.matrixWorld);
}
function leave(p) {
  const w = p.w;
  w.solid.off = true;
  w.imp.length = 0;
  if (!w.on) return;
  const c = B.GetPosition(w.id),
    x = c.GetX(),
    y = c.GetY(),
    z = c.GetZ();
  B.RemoveBody(w.id);
  B.DestroyBody(w.id);
  w.on = false;
  w.id = null;
  // what leaned on it finds out
  for (const q of things) if (q.w.on && hypot(q.x - x, q.m.position.y - y, q.z - z) < 2) B.ActivateBody(q.w.id);
}
// broken: the way back is home
export function gone(p) {
  leave(p);
  p.x = p.w.x;
  p.z = p.w.z;
}
// whole again, where it belongs
export function home(p) {
  Object.assign(p, { x: p.w.x, y: p.w.y, z: p.w.z, a: p.w.a });
  p.m.position.set(p.x, p.y, p.z);
  p.m.rotation.set(0, p.a, 0);
  if (running()) enter(p);
  else if (p.extra) (p.dead = true), (p.m.visible = false);
}
export const taken = p => things.find(q => q !== p && q.w.on && hypot(q.m.position.x - p.w.x, q.m.position.z - p.w.z) < 0.85 && abs(q.m.position.y - p.w.y) < 0.7);
// ---- being pushed ----------------------------------------------------------------------------------------------------------------
// d: which way, n: how hard, in kilograms times meters a second. at: where
export function hit(p, d, n, at) {
  const w = p.w;
  if (!w?.on) return;
  const k = min(n, w.K.kg * w.K.cap);
  t1.Set(d.x * k, max(d.y, w.K.ball ? 0.22 : 0.06) * k, d.z * k);
  B.ActivateBody(w.id);
  // not quite where it hit, but between there and the middle, or light things only spin
  const c = B.GetPosition(w.id),
    u = w.K.light ? 0.35 : 0.8;
  if (at) r1.Set(c.GetX() + (at.x - c.GetX()) * u, c.GetY() + (at.y - c.GetY()) * u, c.GetZ() + (at.z - c.GetZ()) * u), B.AddImpulse(w.id, t1, r1);
  else B.AddImpulse(w.id, t1);
}
export function blast(x, y, z, R) {
  for (const p of things) {
    if (!p.w.on) continue;
    const q = p.m.position,
      h = p.w.K.half[1],
      dx = q.x - x,
      dy = q.y + h - y,
      dz = q.z - z,
      D = hypot(dx, dy, dz) || 0.1;
    if (D > R * 2) continue;
    const f = 1 - D / (R * 2),
      s = O.set(dx / D, max(0.25, dy / D) + 0.45, dz / D).normalize();
    hit(p, s, 240 * f * f + p.w.K.kg * 1.5 * f, { x: q.x, y: q.y + h * 0.6, z: q.z });
  }
}
// somebody walks into something too heavy to kick away: a steady push, F in newtons, and it moves if that is enough
export function lean(s, dx, dz, F, dt) {
  const p = s.thing,
    l = hypot(dx, dz);
  if (!p?.w.on || l < 1e-4 || dt <= 0) return;
  const v = B.GetLinearVelocity(p.w.id),
    go = (v.GetX() * dx + v.GetZ() * dz) / l;
  if (go > 1.5) return;
  const c = B.GetPosition(p.w.id);
  r1.Set(c.GetX(), min(c.GetY() + 0.25, hAt(p.x, p.z) + 0.75), c.GetZ());
  t1.Set(((dx / l) * F * dt), 0, ((dz / l) * F * dt));
  B.ActivateBody(p.w.id);
  B.AddImpulse(p.w.id, t1, r1);
}
// ---- every picture ---------------------------------------------------------------------------------------------------------------
// folk: who is standing, as { x, y, z } or null
export function tick(dt, on, folk, knock, lost) {
  const ok = !!B && on('jolt');
  shelf.visible = ok && on('lane');
  if (ok !== allowed) {
    allowed = ok;
    for (const p of things) {
      if (!ok) leave(p);
      if (p.extra) (p.dead = !ok), (p.m.visible = ok);
      if (p.dead) continue;
      if (p.extra || !ok) home(p), (p.m.visible = ok || !p.extra), (p.hp = p.max);
      else enter(p);
      if (!ok && p.body) p.body.off = false;
    }
  }
  if (!ok || dt <= 0) return;
  for (const s of statics) {
    const off = !!s.o.off;
    if (off !== s.off) (s.off = off), off ? B.RemoveBody(s.id) : B.AddBody(s.id, J.EActivation_DontActivate);
    if (!off && abs(s.o.x - s.x) > 0.004) (s.x = s.o.x), r1.Set(s.x, s.y, s.o.z), B.SetPosition(s.id, r1, J.EActivation_DontActivate);
  }
  q1.Set(0, 0, 0, 1);
  walkers.forEach((w, i) => {
    const f = folk[i];
    if (!f) {
      if (w.live) (w.live = false), r1.Set(0, -40 - i * 3, 0), t1.Set(0, 0, 0), B.SetLinearVelocity(w.id, t1), B.SetPosition(w.id, r1, J.EActivation_DontActivate);
      return;
    }
    const d = hypot(f.x - w.x, f.z - w.z);
    r1.Set(f.x, f.y + 0.66, f.z);
    if (!w.live || d > 0.6) B.SetPosition(w.id, r1, J.EActivation_DontActivate), (w.live = true), (w.go = true);
    else if (d > 1e-4 || w.go) B.MoveKinematic(w.id, r1, q1, dt), (w.go = d > 1e-4);
    w.x = f.x;
    w.z = f.z;
  });
  for (const p of things) {
    const w = p.w;
    if (!w.on) continue;
    // tumbling bodies that ran into it
    for (const [x, y, z, a, b, c] of w.imp.splice(0)) r1.Set(x, y, z), t1.Set(a, b, c), B.ActivateBody(w.id), B.AddImpulse(w.id, t1, r1);
    if (!B.IsActive(w.id)) continue;
    // it floats
    const h = w.K.half[1],
      y = p.m.position.y + h,
      sea = p.x > shoreX(p.z) - 1 ? max(0, min(1, (SEA + h - y) / (2 * h))) : 0;
    if (sea > 0) {
      t1.Set(0.6 * w.K.kg * sea * dt, w.K.kg * 12 * w.K.float * sea * dt, 0);
      B.AddImpulse(w.id, t1);
      const v = B.GetLinearVelocity(w.id),
        s = exp(-2.4 * sea * dt);
      t1.Set(v.GetX() * s, v.GetY() * exp(-4 * sea * dt), v.GetZ() * s);
      B.SetLinearVelocity(w.id, t1);
      if ((w.wet += dt) > 14) lost(p);
    } else if (w.wet) w.wet = max(0, w.wet - dt);
    const ice = onIce(p.x, p.z) && y < 0.8;
    if (ice !== w.ice) (w.ice = ice), B.SetFriction(w.id, ice ? 0.03 : w.K.grip);
  }
  const n = dt > 1 / 45 ? 2 : 1;
  jolt.Step(dt, n);
  for (const p of things) {
    const w = p.w;
    if (!w.on) continue;
    w.hush -= dt;
    if (!B.IsActive(w.id)) {
      w.v.set(0, 0, 0);
      continue;
    }
    const c = B.GetPosition(w.id),
      x = c.GetX(),
      z = c.GetZ(),
      g = hAt(x, z) + min(...w.K.half) * 0.35;
    let y = c.GetY();
    if (y < g) {
      // the ground is a thin skin. Whatever was hammered through it comes back up on top
      y = g + w.K.half[1] * 0.7;
      const v = B.GetLinearVelocity(w.id);
      t1.Set(v.GetX() * 0.5, max(0, v.GetY()), v.GetZ() * 0.5);
      r1.Set(x, y, z);
      B.SetPosition(w.id, r1, J.EActivation_Activate);
      B.SetLinearVelocity(w.id, t1);
    }
    const r = B.GetRotation(w.id);
    Q.set(r.GetX(), r.GetY(), r.GetZ(), r.GetW());
    const v = B.GetLinearVelocity(w.id),
      vx = v.GetX(),
      vy = v.GetY(),
      vz = v.GetZ(),
      jump = hypot(vx - w.v.x, vy - w.v.y, vz - w.v.z);
    w.v.set(vx, vy, vz);
    p.m.quaternion.copy(Q);
    p.m.position.set(x, y, z).sub(O.set(0, w.K.half[1], 0).applyQuaternion(Q));
    p.x = x;
    p.z = z;
    p.m.updateMatrixWorld();
    // bullet marks go along
    if (p.marked) carry(p, M.copy(w.was).invert().premultiply(p.m.matrixWorld));
    w.was.copy(p.m.matrixWorld);
    w.solid.moved(x, y, z);
    if (jump > 1.6 && w.hush < 0) (w.hush = 0.14), knock(p, jump);
    if (y < SEA - 2 || hypot(x, z - 8) > 42 || !(abs(x) < 99)) lost(p);
  }
}
// where a kick of a tumbling body lands: kept until the next step
export const bump = (p, x, y, z, a, b, c) => p.w.imp.length < 24 && p.w.imp.push([x, y, z, a, b, c]);
export const awake = () => (B ? things.filter(p => p.w.on && B.IsActive(p.w.id)).length : 0);
// ---- pieces of buildings (breakable.js): boxes that come and go, and what stands in their way ------------------------------------------------------
export const rubble = {
  ready: () => running(),
  // big ones you climb over, small ones are kicked aside
  add(half, p, q, kg, v, w, big, grip) {
    t1.Set(...half);
    const sh = new J.BoxShape(t1, min(0.02, ...half.map(h => h * 0.5))),
      id = make(sh, p.x, p.y, p.z, q, J.EMotionType_Dynamic, big ? LAYER.heavy : LAYER.light, s => {
        s.mOverrideMassProperties = J.EOverrideMassProperties_CalculateInertia;
        s.mMassPropertiesOverride.mMass = kg;
        s.mFriction = grip;
        s.mRestitution = 0.06;
        s.mMaxLinearVelocity = 13;
        s.mMaxAngularVelocity = 14;
        s.mLinearDamping = 0.08;
        s.mAngularDamping = 0.4;
      });
    B.AddBody(id, J.EActivation_Activate);
    t1.Set(v.x, v.y, v.z);
    B.SetLinearVelocity(id, t1);
    t1.Set(w.x, w.y, w.z);
    B.SetAngularVelocity(id, t1);
    rubble.n++;
    return id;
  },
  // many boxes that move as one
  group(L, p, kg, v, w) {
    const s = new J.StaticCompoundShapeSettings();
    for (const b of L) {
      t1.Set(...b.h.map(x => max(0.02, x)));
      const sh = new J.BoxShape(t1, 0.01);
      t1.Set(b.p.x, b.p.y, b.p.z);
      q1.Set(b.q.x, b.q.y, b.q.z, b.q.w);
      s.AddShapeShape(t1, q1, sh, 0);
    }
    const id = make(s.Create().Get(), p.x, p.y, p.z, { x: 0, y: 0, z: 0, w: 1 }, J.EMotionType_Dynamic, LAYER.heavy, c => {
      c.mOverrideMassProperties = J.EOverrideMassProperties_CalculateInertia;
      c.mMassPropertiesOverride.mMass = kg;
      c.mFriction = 0.6;
      c.mRestitution = 0.03;
      c.mMaxLinearVelocity = 12;
      c.mMaxAngularVelocity = 5;
      c.mLinearDamping = 0.05;
      c.mAngularDamping = 0.35;
    });
    J.destroy(s);
    B.AddBody(id, J.EActivation_Activate);
    t1.Set(v.x, v.y, v.z);
    B.SetLinearVelocity(id, t1);
    t1.Set(w.x, w.y, w.z);
    B.SetAngularVelocity(id, t1);
    rubble.n++;
    return id;
  },
  spin(id, o) {
    const a = B.GetAngularVelocity(id);
    return o.set(a.GetX(), a.GetY(), a.GetZ());
  },
  still(half, p, q) {
    t1.Set(...half);
    const id = make(new J.BoxShape(t1, 0.01), p.x, p.y, p.z, q, J.EMotionType_Static, LAYER.still, s => (s.mFriction = 0.6));
    B.AddBody(id, J.EActivation_DontActivate);
    rubble.n++;
    return id;
  },
  drop(id) {
    if (!B) return;
    B.RemoveBody(id);
    B.DestroyBody(id);
    rubble.n--;
  },
  // where it is now. Nothing is given back when it lies still
  read(id, p, q, v) {
    if (!B.IsActive(id)) return false;
    const a = B.GetPosition(id);
    let y = a.GetY();
    const g = hAt(a.GetX(), a.GetZ()) - 0.05;
    if (y < g) (y = g + 0.15), r1.Set(a.GetX(), y, a.GetZ()), t1.Set(0, 0, 0), B.SetLinearVelocity(id, t1), B.SetPosition(id, r1, J.EActivation_Activate);
    p.set(a.GetX(), y, a.GetZ());
    const b = B.GetRotation(id);
    q.set(b.GetX(), b.GetY(), b.GetZ(), b.GetW());
    const c = B.GetLinearVelocity(id);
    v.set(c.GetX(), c.GetY(), c.GetZ());
    return true;
  },
  sleep: id => B.DeactivateBody(id),
  wake: id => B.ActivateBody(id),
  push(id, f) {
    B.ActivateBody(id);
    t1.Set(f.x, f.y, f.z);
    B.AddImpulse(id, t1);
  },
  n: 0,
};

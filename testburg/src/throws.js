// Snowballs, the way Pen Island is going to throw them: a tap is quick, a hold goes further and hits harder, and they fly in an arc.
// The numbers are the game's own (TUNE and power() on the branch snowball-throw), with what the Flipper Games add: a fifth faster,
// 40% further, a quarter colder. Change them there and here together. WAS is how the game throws until that branch is in.
import * as T from 'three';
import { scene } from './world.js';
const { min, max, hypot, atan2, sin, cos } = Math,
  big = o => ({ v: o.v * 1.2, r: o.r * 1.4, cold: o.cold * 1.25 });
export const NEW = { tap: 0.15, full: 0.6, win: [0.6, 0.8], cool: 0.17, g: 15, slow: 0.72, quick: big({ v: 16.2, r: 10, cold: 20 }), hard: big({ v: 22, r: 17, cold: 38 }), best: big({ v: 24, r: 20, cold: 54 }) },
  WAS = { tap: 0, full: 0.55, win: [0.5, 0.7], cool: 0.22, g: 6, slow: 0.72, quick: big({ v: 11.5, r: 6, cold: 20 }), hard: big({ v: 19, r: 12, cold: 36 }), best: big({ v: 23, r: 13, cold: 55 }) };
export const CARRY = 3,
  RELOAD = 1.05;
// How good a throw is after holding for s seconds. k: 0 for a tap, 1 for full strength
export function power(s, N = NEW) {
  if (s >= N.win[0] && s <= N.win[1]) return { ...N.best, k: 1, best: true };
  const k = max(0, min(1, (s - N.tap) / (N.full - N.tap))),
    m = q => N.quick[q] + (N.hard[q] - N.quick[q]) * k;
  return { v: m('v'), r: m('r'), cold: m('cold'), k };
}
// The speed to let go with so that it comes down on `to`, or as far that way as this strength reaches
export function arc(from, to, w, N = NEW) {
  const dx = to.x - from.x,
    dz = to.z - from.z,
    d = hypot(dx, dz) || 0.01,
    D = max(0.6, min(d, w.r)),
    y = from.y + (to.y - from.y) * (D / d),
    s = D / w.v;
  return new T.Vector3((dx / d) * w.v, (y - from.y) / s + (N.g * s) / 2, (dz / d) * w.v);
}
// Dots along the way it will really go, and a ring where it lands. meets(from, direction, distance) says what is in the way.
const N1 = 11,
  dotM = new T.MeshBasicMaterial({ color: '#ffffff', depthTest: true, toneMapped: false }),
  dots = new T.InstancedMesh(new T.SphereGeometry(0.03, 10, 8), dotM, N1),
  ring = new T.Mesh(new T.RingGeometry(0.34, 0.45, 32).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffc51f', transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide })),
  O = new T.Object3D();
dots.frustumCulled = false;
dots.visible = ring.visible = false;
ring.renderOrder = 4;
scene.add(dots, ring);
export const shown = () => dots.visible;
export function hide() {
  dots.visible = ring.visible = false;
}
export function path(from, vel, g, meets) {
  const P = [from.clone()],
    p = from.clone(),
    v = vel.clone(),
    dt = 1 / 18;
  for (let i = 0; i < 40; i++) {
    const s = v.clone();
    s.y -= (g * dt) / 2;
    const l = s.length() * dt,
      h = meets(p, s.clone().normalize(), l);
    if (h) return P.push(h.p.clone()), { P, end: h };
    p.addScaledVector(s, dt);
    v.y -= g * dt;
    P.push(p.clone());
  }
  return { P, end: null };
}
export function show({ P, end }, w) {
  dots.visible = true;
  dotM.color.set(w.best ? '#ff8a1f' : '#17324d'); // dark, to be seen on snow
  for (let i = 0; i < N1; i++) {
    const u = (0.16 + (0.8 * i) / (N1 - 1)) * (P.length - 1),
      k = min(P.length - 2, u | 0);
    O.position.lerpVectors(P[k], P[k + 1], u - k);
    O.scale.setScalar((0.8 + 0.3 * w.k) * (1 + O.position.distanceTo(P[0]) * 0.12)); // further away, a little larger, so that all of them can be seen
    O.updateMatrix();
    dots.setMatrixAt(i, O.matrix);
  }
  dots.instanceMatrix.needsUpdate = true;
  ring.visible = !!end;
  if (!end) return;
  ring.position.copy(end.p).addScaledVector(end.n, 0.05);
  ring.quaternion.setFromUnitVectors(O.up, end.n);
  ring.scale.setScalar(0.65 + 0.5 * w.k);
}
export const heading = (a, b) => atan2(b.x - a.x, b.z - a.z);
export const beside = (p, yaw, f, r, y) => new T.Vector3(p.x + sin(yaw) * f + cos(yaw) * r, y, p.z + cos(yaw) * f - sin(yaw) * r);

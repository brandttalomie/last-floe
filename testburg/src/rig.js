// How a penguin moves its body to work something. It has no hands and its flippers do not bend, so everything comes from:
// the shoulders (a flipper is one stiff paddle that swings), the neck and beak, leaning from the feet, and the weight of the belly.
// Every joint is on a spring: a weapon says where a joint should go, and it gets there with some weight, a little late and a little too far.
import { T, V, clamp, wear, sin, cos, PI, max, min } from './parts.js';
import { Penguin } from './game/penguin.js';
import { Gait } from './gait.js';
import { puff, hAt } from './world.js';
class Spring {
  constructor(k, d) {
    Object.assign(this, { x: 0, v: 0, to: 0, k, d });
  }
  tick(dt) {
    this.v += ((this.to - this.x) * this.k - this.v * this.d) * dt;
    this.x += this.v * dt;
  }
}
const S0 = V(0.342, 0.81, 0), // the shoulder, on the leaning body
  W = V(),
  A = V(),
  Q = new T.Quaternion();
export const REACH = 0.58;
const AXIS = V(0, -0.64, -0.1).normalize(); // from shoulder to flipper tip, on the model
export class Rig {
  constructor(color, look) {
    const k = (this.k = new Penguin(color, look));
    k.seed = 3;
    wear(k.p.all[0].geo.hi || k.p.all[0].geo);
    this.gait = new Gait(k, (f, v, ice) => this.step?.(f, v, ice));
    const s = (this.s = {
      pitch: new Spring(170, 17), // leaning forward, from the feet
      roll: new Spring(170, 16),
      yaw: new Spring(220, 22),
      hx: new Spring(260, 19), // nodding
      hy: new Spring(240, 22),
      hz: new Spring(240, 20),
    });
    this.all = Object.values(s);
    this.arm = [-1, 1].map(s => ({ s, on: 0, want: 0, p: V(s * 0.45, 0.4, 0.2), v: V(), to: V(s * 0.45, 0.4, 0.2), stiff: 420, damp: 30 }));
    this.y = this.vy = 0;
    this.x0 = this.z0 = 0; // where the weapon has carried it, from its spot
    this.vz = 0;
    // the tip of the beak
    const g = k.p.all[4].geo.hi || k.p.all[4].geo,
      p = g.attributes.position;
    this.tip = V();
    for (let i = 0; i < p.count; i++) if (p.getZ(i) > this.tip.z) this.tip.set(0, p.getY(i), p.getZ(i));
    this.tip.z -= 0.02;
  }
  // lean, twist and head, all in radians
  set(o) {
    for (const n in o) this.s[n].to = o[n];
  }
  kick(o) {
    for (const n in o) this.s[n].v += o[n];
  }
  // point a flipper at a spot on the body (left -1, right 1), or let it hang
  hold(side, p, stiff = 420, damp = 30) {
    const a = this.arm[side > 0 ? 1 : 0];
    a.want = p ? 1 : 0;
    if (p) a.to.copy(p);
    a.stiff = stiff;
    a.damp = damp;
  }
  both(x, y, z, stiff, damp) {
    this.hold(-1, V(-x, y, z), stiff, damp);
    this.hold(1, V(x, y, z), stiff, damp);
  }
  hop(v) {
    if (this.y <= 0) this.vy = v;
  }
  rest() {
    for (const s of this.all) s.to = 0;
    this.hold(-1);
    this.hold(1);
  }
  tick(t, dt, walk) {
    const k = this.k,
      n = max(1, Math.ceil(dt / 0.006));
    for (let i = 0; i < n; i++) {
      for (const s of this.all) s.tick(dt / n);
      for (const a of this.arm) {
        a.v.addScaledVector(W.copy(a.to).sub(a.p), (a.stiff * dt) / n).multiplyScalar(Math.exp((-a.damp * dt) / n));
        a.p.addScaledVector(a.v, dt / n);
      }
    }
    const was = this.y;
    this.vy -= 13 * dt;
    this.y = max(0, this.y + this.vy * dt);
    if (this.y <= 0 && was > 0) {
      k.sv -= min(5, -this.vy * 1.1); // lands soft: the belly takes it
      this.vy = 0;
      for (let i = 0; i < 6; i++) puff(k.x + sin(i) * 0.25, 0.05, k.z + cos(i) * 0.25, sin(i), 0.6, cos(i), 0.09, 0.4);
    }
    if (this.y <= 0) this.vy = max(0, this.vy);
    const ox = k.x,
      oz = k.z,
      yw = walk.way;
    k.x = walk.x + sin(yw) * this.z0;
    k.z = walk.z + cos(yw) * this.z0;
    k.yaw = walk.yaw;
    k.y = hAt(k.x, k.z) + this.y + (this.base || 0);
    const vx = (k.x - ox) / max(dt, 0.001),
      vz = (k.z - oz) / max(dt, 0.001),
      air = this.y > 0.02;
    if (!air) this.gait.walk(dt, clamp(vx, -2, 2), clamp(vz, -2, 2));
    k.pose(t, dt, 0, 0);
    if (!air) this.gait.body(t);
    const p = k.p,
      s = this.s;
    p.tilt.rotation.order = 'YXZ';
    p.tilt.rotation.x += s.pitch.x;
    p.tilt.rotation.y += s.yaw.x;
    p.tilt.rotation.z += s.roll.x;
    p.head.rotation.x += s.hx.x - s.pitch.x * 0.55; // the eyes stay level while the body leans
    p.head.rotation.y = p.head.rotation.y * 0.35 + s.hy.x - s.yaw.x * 0.55;
    p.head.rotation.z += s.hz.x - s.roll.x * 0.6;
    this.k.p.g.updateMatrixWorld(true);
    for (const a of this.arm) {
      a.on += (a.want - a.on) * min(1, dt * 12);
      if (a.on < 0.01) continue;
      const f = p.fl[a.s > 0 ? 1 : 0];
      p.torso.worldToLocal(p.tilt.localToWorld(W.copy(a.p)));
      A.copy(W).sub(f.position).normalize();
      Q.setFromUnitVectors(AXIS, A);
      f.quaternion.slerp(Q, a.on);
    }
    p.g.updateMatrixWorld(true);
    this.gait.place(air ? 1 : 0, true, air ? 0.35 : 0);
    p.g.updateMatrixWorld(true);
  }
  beak(out = V()) {
    return this.k.p.head.localToWorld(out.copy(this.tip));
  }
  // where a joint is, for the labels
  joint(n) {
    const p = this.k.p,
      T1 = (x, y, z) => p.tilt.localToWorld(V(x, y, z));
    return n === 'beak' ? this.beak() : n === 'neck' ? T1(0, 0.93, 0) : n === 'shR' ? T1(0.342, 0.81, 0) : n === 'shL' ? T1(-0.342, 0.81, 0) : n === 'tipR' ? p.fl[1].localToWorld(V(0, -0.6, -0.1)) : n === 'tipL' ? p.fl[0].localToWorld(V(0, -0.6, -0.1)) : n === 'belly' ? T1(0, 0.42, 0.4) : n === 'feet' ? V(this.k.x, this.k.p.g.position.y + 0.03, this.k.z) : T1(0, 0.5, -0.36);
  }
  free() {
    this.k.dispose();
  }
}

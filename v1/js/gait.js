// (Tried out in testburg/src/gait.js. Here the ground is flat: it is used on the ice of the menu, the room and the card table.
// Snowbrawl has stepping feet of its own.)
// Walking. Each foot is put down somewhere in the world and stays exactly there until it is its turn to move, so feet cannot skate.
// The body is what moves over them: weight goes onto the standing foot, the free side swings through, the head stays level.
import * as T from 'three';
import { stand } from './batch.js';
const { sin, cos, min, max, hypot, PI } = Math,
  M = new T.Matrix4(),
  I = new T.Matrix4(),
  L = new T.Matrix4(),
  Q = new T.Quaternion(),
  Q2 = new T.Quaternion(),
  E = new T.Euler(),
  P = new T.Vector3(),
  S = new T.Vector3(),
  U1 = new T.Vector3(0, 1, 0),
  NV = new T.Vector3();
const PLAIN = { roll: 1, pace: 1, lift: 1, bob: 1, toe: 0 };
const X = 0.17,
  Z = 0.2, // the middle of a foot on the standing model
  KX = 1.142;
// ---- walking feet: the penguin's one-piece feet cut into left, right and tail ----------------------
const feetK = new Map();
export function feetOf(g) {
  if (feetK.has(g)) return feetK.get(g); // bare feet, and one for each kind of shoe
  const src = g.index ? g.toNonIndexed() : g,
    P = src.attributes.position,
    C0 = src.attributes.color,
    Nn = src.attributes.normal,
    L = [[], [], []];
  for (let i = 0; i < P.count; i += 3) {
    const x = (P.getX(i) + P.getX(i + 1) + P.getX(i + 2)) / 3,
      z = (P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)) / 3;
    L[z < -0.12 ? 2 : x < 0 ? 0 : 1].push(i, i + 1, i + 2);
  }
  const out = L.map(I => {
    const q = new T.BufferGeometry();
    for (const [k, a] of [
      ['position', P],
      ['color', C0],
      ['normal', Nn],
    ]) {
      const f = new Float32Array(I.length * 3);
      I.forEach((n, j) => {
        f[j * 3] = a.getX(n);
        f[j * 3 + 1] = a.getY(n);
        f[j * 3 + 2] = a.getZ(n);
      });
      q.setAttribute(k, new T.BufferAttribute(f, 3));
    }
    return q;
  });
  feetK.set(g, out);
  return out;
}
const turn = (a, b) => ((((b - a + PI) % (2 * PI)) + 2 * PI) % (2 * PI)) - PI;
// a left and a right foot of each shoe, made once: a new pair for every change of clothes was never thrown away
const pairs = new Map();
const footOf = (g, i) => {
  const k = g.id + '.' + i;
  if (!pairs.has(k)) pairs.set(k, g.clone().translate(i ? -X : X, 0, -Z));
  return pairs.get(k);
};
export class Gait {
  // step(foot, x, z, yaw, side, weight): a foot has just come down
  constructor(k, step) {
    this.k = k;
    this.step = step;
    const F = k.p.all[1];
    this.old = F;
    this.ky = F.scale.y * 0.9; // shoes are not as tall as bare feet
    this.feet = feetOf(F.geo).slice(0, 3).map((g, i) => {
      if (i < 2) g = footOf(g, i);
      const o = stand(g, F.mat, { cast: i < 2, receive: true });
      o.base = F.mat;
      o.matrixAutoUpdate = false;
      k.p.g.add(o);
      k.p.all.push(o); // so soot and ghosts reach the feet too
      return { o, s: i ? 1 : -1, x: 0, z: 0, yaw: 0, y: 0, a: null };
    });
    this.tail = this.feet.pop();
    this.roll = this.rv = this.bob = 0;
    this.last = 0;
    this.form = PLAIN;
    this.ox = this.oz = 0; // where the body has been knocked to, away from where it stands
    this.leash = 0; // while it is being knocked about: how far a foot may trail before it is dragged along
    this.far = 0; // how far a planted foot has ever slipped, for the tests
    this.reset();
  }
  home(f, x, z, yaw, lead = 0, out = 0) {
    const c = cos(yaw),
      s = sin(yaw),
      u = f.s * (X * KX + out),
      w = Z * KX + lead;
    return [x + u * c + w * s, z - u * s + w * c];
  }
  reset() {
    const { yaw } = this.k,
      x = this.k.x + this.ox,
      z = this.k.z + this.oz;
    for (const f of this.feet) {
      [f.x, f.z] = this.home(f, x, z, yaw);
      f.yaw = yaw;
      f.a = null;
      f.y = 0;
    }
    this.roll = this.rv = 0;
  }
  // before the pose: decide which foot goes where. v: speed over the ground
  walk(dt, vx, vz, onIce) {
    dt = min(dt, 1 / 30); // the spring below flies apart in one long picture
    const { yaw } = this.k,
      s = this.form,
      x = this.k.x + this.ox,
      z = this.k.z + this.oz,
      v = hypot(vx, vz),
      behind = Math.max(...this.feet.map(f => hypot(f.x - x, f.z - z))),
      T1 = min(0.3, max(0.13, 0.3 - v * 0.055 - max(0, behind - 0.42) * 0.6)) * s.pace, // quicker steps when it hurries
      lead = v * T1 * 0.8;
    let up = this.feet.find(f => f.a);
    if (up) {
      up.t += dt / T1;
      const [hx, hz] = this.home(up, x + vx * T1 * (1 - min(1, up.t)), z + vz * T1 * (1 - min(1, up.t)), yaw, lead * 0.55),
        u = min(1, up.t),
        e = u * u * (3 - 2 * u);
      up.x = up.a[0] + (hx - up.a[0]) * e;
      up.z = up.a[1] + (hz - up.a[1]) * e;
      up.yaw = up.a[2] + turn(up.a[2], yaw + up.s * (0.12 + s.toe)) * e;
      // a leg is short: never further from the body than it can reach
      const [bx, bz] = this.home(up, x, z, yaw),
        far = hypot(up.x - bx, up.z - bz),
        reach = 0.17 + v * 0.04;
      if (far > reach) (up.x = bx + ((up.x - bx) * reach) / far), (up.z = bz + ((up.z - bz) * reach) / far);
      up.y = sin(u * PI) * (0.055 + min(0.06, v * 0.035)) * s.lift;
      up.pitch = sin(u * PI * 2) * 0.32 * min(1, v + 0.3);
      if (u >= 1) {
        up.a = null;
        up.y = up.pitch = 0;
        this.last = up.s;
        this.step?.(up, v, onIce);
      }
    } else {
      // whose turn: the one furthest from where it ought to be, never the same twice while walking
      let best = null,
        D = 0;
      for (const f of this.feet) {
        const [hx, hz] = this.home(f, x, z, yaw, lead * 0.35),
          d = hypot(hx - f.x, hz - f.z) + Math.abs(turn(f.yaw, yaw + f.s * s.toe)) * 0.12 - (f.s === this.last && v > 0.2 ? 0.16 : 0);
        if (d > D) (D = d), (best = f);
      }
      if (best && D > (v > 0.2 ? 0.045 : 0.085)) {
        best.a = [best.x, best.z, best.yaw];
        best.t = 0;
      }
      if (this.feet.some(f => hypot(f.x - x, f.z - z) > 1)) this.reset(); // put somewhere else in one go
    }
    // knocked further than its legs reach: the feet skid along under it, they are not left behind
    this.skid = 0;
    if (this.leash)
      for (const f of this.feet) {
        const [hx, hz] = this.home(f, x, z, yaw),
          far = hypot(f.x - hx, f.z - hz);
        if (far <= this.leash) continue;
        this.skid = max(this.skid, far - this.leash);
        f.x = hx + ((f.x - hx) * this.leash) / far;
        f.z = hz + ((f.z - hz) * this.leash) / far;
      }
    up = this.feet.find(f => f.a);
    // weight over the standing foot, on a spring so it arrives a little late
    const go = up ? min(1, v * 0.9 + 0.25) : 0,
      want = up ? up.s * 0.17 * go * s.roll : 0;
    this.rv += ((want - this.roll) * 260 - this.rv * 21) * dt;
    this.roll += this.rv * dt;
    this.bob = up ? sin(min(1, up.t) * PI) * 0.035 * go * s.bob : this.bob * Math.exp(-14 * dt);
    this.sway = up ? up.s : (this.sway || 0) * Math.exp(-6 * dt);
    this.v = v;
  }
  // after the pose, before the feet: lean the body over the feet
  body(t) {
    const p = this.k.p,
      r = this.roll,
      v = min(1.4, this.v || 0),
      c = cos(this.k.yaw),
      s = sin(this.k.yaw);
    p.tilt.rotation.z += r;
    p.tilt.rotation.y += r * 0.9;
    p.tilt.rotation.x += v * 0.1;
    p.g.position.x -= r * 0.42 * c;
    p.g.position.z += r * 0.42 * s;
    p.g.position.y += this.bob - min(1, this.v || 0) * 0.03;
    p.head.rotation.z -= r * 0.85;
    p.head.rotation.y -= r * 0.7;
    p.fl[0].rotation.z -= v * 0.32 + r * 0.8;
    p.fl[1].rotation.z += v * 0.32 - r * 0.8;
    p.fl[0].rotation.x += r * 1.5 * v;
    p.fl[1].rotation.x -= r * 1.5 * v;
  }
  // last of all. mode: 0 on the ground, 1 carried by the body (sliding, falling, limp)
  place(mode, show, dangle = 0) {
    const p = this.k.p,
      si = this.sit || 0;
    this.old.visible = false;
    p.g.updateWorldMatrix(true, false);
    I.copy(p.g.matrixWorld).invert();
    p.torso.updateWorldMatrix(true, false);
    for (const f of this.feet) {
      f.o.visible = show;
      if (mode) {
        E.set(this.old.rotation.x + dangle * f.s, 0, 0);
        L.compose(P.set(f.s * X * 1.12, this.old.position.y, Z * 1.12 + this.old.position.z), Q.setFromEuler(E), S.copy(this.old.scale));
        M.multiplyMatrices(p.torso.matrixWorld, L);
        P.setFromMatrixPosition(M);
        f.x = P.x;
        f.z = P.z;
        f.yaw = this.k.yaw;
        f.a = null;
      } else {
        NV.set(0, 1, 0);
        Q.setFromUnitVectors(U1, NV);
        Q2.setFromEuler(E.set((f.pitch || 0) - si * 0.75, f.yaw, 0, 'YXZ'));
        M.compose(P.set(f.x + sin(f.yaw) * si * 0.13, f.y + (f.lift || 0) + 0.004 + si * 0.07 + (this.hop || 0) + (this.lift && f.s === this.liftS ? this.lift : 0), f.z + cos(f.yaw) * si * 0.13), Q.multiply(Q2), S.set(KX, this.ky, KX));
      }
      f.o.matrix.multiplyMatrices(I, M);
      f.o.matrixWorldNeedsUpdate = true;
    }
    this.tail.o.visible = show;
    L.compose(P.set(0, this.old.position.y, this.old.position.z), Q.setFromEuler(this.old.rotation), S.copy(this.old.scale));
    M.multiplyMatrices(p.torso.matrixWorld, L);
    this.tail.o.matrix.multiplyMatrices(I, M);
  }
  // out of the scene for good
  drop() {
    for (const f of [...this.feet, this.tail]) f.o.removeFromParent();
  }
  hide(bare) {
    // back to the game's own one-piece feet
    for (const f of [...this.feet, this.tail]) f.o.visible = false;
    this.old.visible = !bare;
  }
}

// (Tried out in testburg/src/ragdoll.js.)
// A penguin with nobody holding it up. Seven points joined by sticks (Verlet, after Jakobsen's Hitman paper), which is enough for a
// bird that is mostly belly: hips, neck, crown, two shoulders and two flipper tips. Looks only: the game would still decide
// who was hit and where the body ends up, and each phone would draw its own tumble.
import * as T from 'three';
import { PLAIN } from './bodies.js';
const HIP = 0,
  NECK = 1,
  CROWN = 2,
  SL = 3,
  SR = 4,
  TL = 5,
  TR = 6;
// where each point sits on a standing penguin, how fat it is, and how hard it is to shove (1 / weight)
const REST = [
    [0, 0.3, 0],
    [0, 0.86, 0],
    [0, 1.36, 0.02],
    [-0.34, 0.82, 0],
    [0.34, 0.82, 0],
    [-0.52, 0.42, 0],
    [0.52, 0.42, 0],
  ],
  FAT = [0.31, 0.27, 0.25, 0.1, 0.1, 0.06, 0.06],
  LIGHT = [0.55, 0.7, 1, 1, 1, 1.8, 1.8];
const len = (a, b, h = 1, w = 1) => Math.hypot((REST[a][0] - REST[b][0]) * w, (REST[a][1] - REST[b][1]) * h, (REST[a][2] - REST[b][2]) * w);
// [a, b, length, give]: give 0 holds exactly; 1 only pushes apart when closer than that (a joint's limit)
const STICKS = [
  [HIP, NECK],
  [NECK, CROWN],
  [HIP, SL],
  [HIP, SR],
  [NECK, SL],
  [NECK, SR],
  [SL, SR],
  [SL, TL],
  [SR, TR],
].map(([a, b]) => [a, b, len(a, b), 0]);
STICKS.push([HIP, CROWN, 0.94, 1], [SL, CROWN, 0.46, 1], [SR, CROWN, 0.46, 1], [TL, SR, 0.5, 1], [TR, SL, 0.5, 1], [TL, HIP, 0.46, 1], [TR, HIP, 0.46, 1], [TL, CROWN, 0.5, 1], [TR, CROWN, 0.5, 1]);
const STEP = 1 / 120,
  G = 15;
const X = new T.Vector3(),
  Y = new T.Vector3(),
  Z = new T.Vector3(),
  A = new T.Vector3(),
  M = new T.Matrix4(),
  Q = new T.Quaternion(),
  Q2 = new T.Quaternion(),
  DOWN = new T.Vector3(0, -1, 0);
// Everybody else in town as balls, [owner, x, y, z, radius], filled in once a frame by main.js
export const crowd = [];
export class Ragdoll {
  // land: what is under it, { h(x, z), n(x, z, out) or nothing for flat, sea: height of the water, wet(x, z), ice(x, z), solids }
  // k: the game's Penguin. v: how it was already moving, so it does not stop dead before it falls
  constructor(k, v, land) {
    this.k = k;
    this.land = land;
    const { h, w } = k.form || PLAIN; // tall ones have longer sticks, wide ones more belly
    this.rest = REST.map(r => [r[0] * w, r[1] * h, r[2] * w]);
    const S = k.p.g.scale.x || 1;
    this.fat = FAT.map(f => f * w * S);
    this.sticks = STICKS.map(([a, b, l, give]) => [a, b, (give ? l * h : len(a, b, h, w)) * S, give]);
    this.t = this.acc = this.still = 0;
    this.awake = true;
    this.sq = this.sv = 0; // squash and stretch
    this.rubber = 1;
    this.hard = 0; // hardest knock since last asked, for sounds and marks
    k.p.g.updateMatrixWorld(true);
    this.scale = S;
    this.P = this.rest.map((r, i) => {
      // start from the pose on screen, flippers included, so nothing jumps on the frame it lets go
      if (i > SR) {
        const f = k.p.fl[i - TL];
        A.set(0, -0.44, 0).applyMatrix4(f.matrixWorld);
      } else A.set(...r).applyMatrix4((i === CROWN ? k.p.tilt : k.p.tilt).matrixWorld);
      const p = { x: A.x, y: A.y, z: A.z };
      p.ox = p.x - v[0] * STEP;
      p.oy = p.y - v[1] * STEP;
      p.oz = p.z - v[2] * STEP;
      return p;
    });
    this.ease = k.p.fl.map(f => f.quaternion.clone());
    this.head = k.p.head.quaternion.clone();
  }
  // Shove: v metres a second at height h (0 feet, 1 crown), so a hit up high tips it over and a low one sweeps its feet
  push(vx, vy, vz, h = 0.5, side = 0) {
    this.awake = true;
    this.still = 0;
    this.P.forEach((p, i) => {
      const near = Math.max(0.12, 1 - Math.abs(REST[i][1] / 1.36 - h) * 1.7) * (side ? 1 + Math.sign(REST[i][0]) * side : 1) * LIGHT[i] ** 0.35;
      p.ox -= vx * near * STEP;
      p.oy -= vy * (0.6 + 0.4 * near) * STEP;
      p.oz -= vz * near * STEP;
    });
  }
  blast(x, y, z, f, R) {
    let m = 0;
    for (const p of this.P) {
      const dx = p.x - x,
        dy = p.y - y + 0.5,
        dz = p.z - z,
        d = Math.hypot(dx, dy, dz) || 1,
        q = (f * Math.max(0, 1 - d / R)) / d;
      p.ox -= dx * q * STEP;
      p.oy -= (dy * q + q * 0.7) * STEP;
      p.oz -= dz * q * STEP;
      m = Math.max(m, q);
    }
    if (m > 0) {
      this.awake = true;
      this.still = 0;
    }
  }
  get x() {
    return this.P[HIP].x;
  }
  get y() {
    return this.P[HIP].y;
  }
  get z() {
    return this.P[HIP].z;
  }
  get speed() {
    const p = this.P[HIP],
      q = this.P[CROWN];
    return Math.max(Math.hypot(p.x - p.ox, p.y - p.oy, p.z - p.oz), Math.hypot(q.x - q.ox, q.y - q.oy, q.z - q.oz)) / STEP;
  }
  tick(dt) {
    this.t += dt;
    if (this.awake) {
      this.acc = Math.min(this.acc + dt, 0.05);
      while (this.acc >= STEP) {
        this.acc -= STEP;
        this.step();
      }
      // once it has settled it costs nothing until something hits it
      if (this.speed < 0.22) this.still += dt;
      else this.still = 0;
      if (this.still > 0.6) this.awake = false;
    }
    // it flattens against whatever stops it, wobbles back, and draws out long when it is flying
    if (this.hard > 2.4) this.sv -= Math.min(9, this.hard * 1.05);
    const fly = this.still || !this.awake ? 0 : Math.min(0.26, Math.max(0, this.speed - 4) * 0.026);
    for (let n = 0; n < 2; n++) {
      const d = Math.min(dt, 0.033) / 2;
      this.sv += ((fly - this.sq) * 230 - this.sv * 11) * d;
      this.sq = Math.max(-0.42, Math.min(0.4, this.sq + this.sv * d));
    }
    this.show();
  }
  step() {
    const P = this.P,
      L = this.land,
      SEA = L.sea ?? -1e9;
    for (const p of P) {
      const wet = p.y < SEA && L.wet(p.x, p.z),
        d = wet ? 0.965 : 0.9985,
        x = p.x,
        y = p.y,
        z = p.z;
      let vx = (x - p.ox) * d,
        vy = (y - p.oy) * d,
        vz = (z - p.oz) * d;
      const s = Math.hypot(vx, vy, vz),
        top = 24 * STEP; // nothing goes faster than this, so nothing can be thrown through a wall
      if (s > top) {
        vx *= top / s;
        vy *= top / s;
        vz *= top / s;
      }
      p.x = x + vx;
      p.y = y + vy - (wet ? -5 * Math.min(1, (SEA - y) * 3) : G) * STEP * STEP;
      p.z = z + vz;
      p.ox = x;
      p.oy = y;
      p.oz = z;
    }
    for (let n = 0; n < 7; n++) {
      for (const [a, b, l, give] of this.sticks) {
        const p = P[a],
          q = P[b],
          dx = q.x - p.x,
          dy = q.y - p.y,
          dz = q.z - p.z,
          d = Math.hypot(dx, dy, dz) || 1e-4;
        if (give && d > l) continue;
        const w = LIGHT[a] + LIGHT[b],
          k = ((d - l) / d) * (give ? 0.5 : 1);
        p.x += (dx * k * LIGHT[a]) / w;
        p.y += (dy * k * LIGHT[a]) / w;
        p.z += (dz * k * LIGHT[a]) / w;
        q.x -= (dx * k * LIGHT[b]) / w;
        q.y -= (dy * k * LIGHT[b]) / w;
        q.z -= (dz * k * LIGHT[b]) / w;
      }
    }
    if (this.pin) Object.assign(P[NECK], this.pin); // nailed to something, or being carried off by it
    P.forEach((p, i) => {
      const r = this.fat[i],
        h = L.h(p.x, p.z, p.y) + r;
      if (p.y < h) {
        L.n ? L.n(p.x, p.z, A) : A.set(0, 1, 0);
        const deep = h - p.y,
          vx = p.x - p.ox,
          vy = p.y - p.oy,
          vz = p.z - p.oz,
          into = -(vx * A.x + vy * A.y + vz * A.z);
        if (into / STEP > this.hard && i < SL) this.hard = into / STEP;
        p.y = h;
        // bellies are slippery and flippers are not, so a body slides on and turns as it goes
        const grip = Math.min(1, L.ice?.(p.x, p.z) ? 0.003 + deep * 0.08 : (i < 2 ? 0.012 : 0.05) + deep * 0.6);
        p.ox = p.x - (vx + A.x * into) * (1 - grip);
        p.oz = p.z - (vz + A.z * into) * (1 - grip);
        p.oy = p.y - Math.max(0, into) * 0.24 * (into / STEP > 1.4 ? 1 : 0);
      }
      if (L.solids) for (const s of L.solids) s.off || s.out(p, r);
      if (i < SL)
        for (const [who, x, y, z, R] of crowd) {
          if (who === this.k) continue;
          const dx = p.x - x,
            dy = p.y - y,
            dz = p.z - z,
            d = dx * dx + dy * dy + dz * dz,
            w = r + R;
          if (d > w * w || d < 1e-6) continue;
          const q = Math.sqrt(d),
            m = ((w - q) / q) * 0.34;
          p.x += dx * m;
          p.y += dy * m;
          p.z += dz * m;
          this.bump = who;
        }
    });
  }
  // The game decides where the body is. Whatever it drifts from that is made up for a little at a time
  toward(x, y, z, k) {
    const P = this.P,
      dx = (x - P[0].x) * k,
      dy = (y - P[0].y) * k,
      dz = (z - P[0].z) * k;
    for (const p of P) (p.x += dx), (p.ox += dx), (p.y += dy), (p.oy += dy), (p.z += dz), (p.oz += dz);
  }
  // Turn the points back into the penguin's own parts
  show() {
    const P = this.P,
      p = this.k.p,
      ease = Math.min(1, this.t / 0.15);
    X.set(P[SR].x - P[SL].x, P[SR].y - P[SL].y, P[SR].z - P[SL].z).normalize();
    Y.set(P[NECK].x - P[HIP].x, P[NECK].y - P[HIP].y, P[NECK].z - P[HIP].z).normalize();
    Z.crossVectors(X, Y).normalize();
    X.crossVectors(Y, Z);
    M.makeBasis(X, Y, Z);
    p.g.position.set(0, 0, 0);
    p.g.rotation.set(0, 0, 0);
    p.g.scale.setScalar(this.scale);
    p.tilt.quaternion.setFromRotationMatrix(M);
    const q = this.sq * this.rubber,
      up = Math.min(1, Math.abs(Y.y) * 1.3), // standing on its head or feet it gets shorter; lying down it gets flatter
      sy = 1 + q * (0.25 + 0.75 * up) - (q < 0 ? q * 0.5 * (1 - up) : 0),
      sz = 1 - q * 0.5 * up + (q < 0 ? q * (1 - up) : -q * 0.35 * (1 - up)),
      sx = 1 - q * 0.5;
    p.tilt.scale.set(sx, sy, sz);
    p.tilt.position.set(P[HIP].x, P[HIP].y + (q < 0 ? q * 0.22 : 0), P[HIP].z).multiplyScalar(1 / this.scale).addScaledVector(Y, -this.rest[HIP][1] * sy);
    Q.copy(p.tilt.quaternion).invert();
    A.set(P[CROWN].x - P[NECK].x, P[CROWN].y - P[NECK].y, P[CROWN].z - P[NECK].z).normalize().applyQuaternion(Q);
    Q2.setFromUnitVectors(Y.set(0, 1, 0), A);
    p.head.quaternion.copy(this.head).slerp(Q2, ease);
    [TL, TR].forEach((t, n) => {
      const s = P[SL + n],
        e = P[t];
      A.set(e.x - s.x, e.y - s.y, e.z - s.z).normalize().applyQuaternion(Q);
      // a flipper may lie along the belly but never in it
      const sd = n ? 1 : -1;
      if (this.rubber && A.x * sd < 0.2) (A.x = 0.2 * sd), A.normalize();
      Q2.setFromUnitVectors(DOWN, A);
      p.fl[n].quaternion.copy(this.ease[n]).slerp(Q2, ease);
    });
    const f = Math.sin(this.t * 11) * Math.min(0.5, this.speed * 0.07);
    p.all[1].rotation.set(f, 0, 0);
  }
  // Which way it ended up facing, for standing up again
  yaw() {
    const p = this.P[NECK],
      q = this.P[HIP];
    return Math.atan2(p.x - q.x, p.z - q.z);
  }
}

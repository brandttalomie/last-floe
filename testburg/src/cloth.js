// Cloth as a grid of points held together by fixed lengths: capes, scarf ends, the flag and the washing.
// Anything worn is kept outside the penguin's true shape (its own outline from the game, plus head and flippers), not a few balls.
import * as T from 'three';
import { hAt } from './world.js';
import { U } from './look.js';
import { girth as girth0, front as front0 } from './game/penguin.js';
// a penguin's outline is asked for thousands of times a picture, so it is worked out once and looked up
const TALL = 1.42,
  LOOK = 512,
  look = f => Float32Array.from({ length: LOOK + 2 }, (_, i) => f((i / LOOK) * TALL)),
  GIRTH = look(girth0),
  FRONT = look(front0),
  from = (T1, y) => {
    const u = Math.max(0, Math.min(LOOK, (y / TALL) * LOOK)),
      i = u | 0;
    return T1[i] + (T1[i + 1] - T1[i]) * (u - i);
  };
// out of a ball
function out(p, bx, by, bz, r) {
  const dx = p.x - bx,
    dy = p.y - by,
    dz = p.z - bz,
    d = dx * dx + dy * dy + dz * dz;
  if (d > r * r) return;
  const q = Math.sqrt(d) || 1e-3,
    k = (r - q) / q;
  p.x += dx * k;
  p.y += dy * k;
  p.z += dz * k;
}
const STEP = 1 / 60,
  A = new T.Vector3();
export const cloths = [];
// a flipper is a paddle, wider than it is thick: a row of balls down each edge and the middle
const PADDLE = [[-0.05, 0], [-0.17, -0.05], [-0.17, 0.05], [-0.3, -0.07], [-0.3, 0.05], [-0.43, -0.06], [-0.43, 0.04], [-0.54, 0]];
// The space one penguin takes up right now. Worked out once a frame and shared by every cloth near it.
export function shapeOf(k, o = { fl: [] }) {
  const p = k.p;
  o.m = p.torso.matrixWorld.elements;
  o.i = (o.inv ||= new T.Matrix4()).copy(p.torso.matrixWorld).invert().elements;
  A.set(0, 0.17, 0.01).applyMatrix4(p.head.matrixWorld);
  o.hx = A.x;
  o.hy = A.y;
  o.hz = A.z;
  o.hr = 0.285 * (k.form?.hs || 1);
  o.fat = Math.max(1, p.all[0].scale.x, p.all[0].scale.z); // a jiggling belly takes more room
  o.fl.length = 0;
  for (const f of p.fl)
    for (const [y, z] of PADDLE) {
      A.set(0, y, z).applyMatrix4(f.matrixWorld);
      o.fl.push(A.x, A.y, A.z);
    }
  for (const [y, z] of [[0.13, -0.36], [0.06, -0.45], [0, -0.53]]) A.set(0, y, z).applyMatrix4(p.torso.matrixWorld), o.fl.push(A.x, A.y, A.z); // the tail
  A.setFromMatrixPosition(p.torso.matrixWorld);
  o.x = A.x;
  o.y = A.y;
  o.z = A.z;
  return o;
}
const sm = (a, b, x) => ((x = Math.max(0, Math.min(1, (x - a) / (b - a)))), x * x * (3 - 2 * x));
cloths.heavy = 1; // 0: everything falls like thin silk, as it did up to version 3
cloths.ease = 1; // slower phones do fewer rounds of tidying up
export class Cloth {
  // at(i, j, v): where point i, j rests, in the world (threads take their lengths from it). pin(i, j): is it held
  constructor(nx, ny, mat, at, pin, o = {}) {
    Object.assign(this, { nx, ny, at, acc: 0, balls: [], bodies: null, gap: 0.035, air: 1, turns: 5, fall: 9 }, o); // fall: how hard it is pulled down
    this.g = new T.PlaneGeometry(1, 1, nx, ny);
    this.m = new T.Mesh(this.g, mat);
    this.m.castShadow = this.m.receiveShadow = true;
    this.m.frustumCulled = false;
    this.P = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) this.P.push({ i, j, held: pin(i, j), x: 0, y: 0, z: 0, ox: 0, oy: 0, oz: 0 });
    this.reset();
    const id = (i, j) => j * (nx + 1) + i,
      far = (a, b) => [a, b, Math.hypot(this.P[a].x - this.P[b].x, this.P[a].y - this.P[b].y, this.P[a].z - this.P[b].z)];
    this.S = [];
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        if (i < nx) this.S.push(far(id(i, j), id(i + 1, j)));
        if (j < ny) this.S.push(far(id(i, j), id(i, j + 1)));
        if (i < nx && j < ny) this.S.push(far(id(i, j), id(i + 1, j + 1)), far(id(i + 1, j), id(i, j + 1)));
      }
    // a leash from each point to the nearest place it is held, so nothing stretches like rubber however hard it is yanked
    this.S = this.S.map(([a, b, l]) => ({ p: this.P[a], q: this.P[b], l })).filter(s => !(s.p.held && s.q.held));
    const H = this.P.map((p, i) => (p.held ? i : -1)).filter(i => i >= 0);
    this.P.forEach((p, i) => {
      if (p.held) return;
      const [, b, l] = H.map(h => far(i, h)).sort((a, b) => a[2] - b[2])[0];
      p.leash = b;
      p.max = l * 1.06;
    });
    cloths.push(this);
  }
  reset() {
    const v = new T.Vector3();
    for (const p of this.P) {
      this.at(p.i, p.j, v);
      p.x = p.ox = v.x;
      p.y = p.oy = v.y;
      p.z = p.oz = v.z;
    }
    this.show();
  }
  hold(v) {
    for (const p of this.P)
      if (p.held) {
        this.at(p.i, p.j, v);
        p.x = v.x;
        p.y = v.y;
        p.z = v.z;
      }
  }
  // Out of the way of whoever is inside it
  clear(p) {
    for (const [bx, by, bz, r] of this.balls) {
      const dx = p.x - bx,
        dy = p.y - by,
        dz = p.z - bz,
        d = Math.hypot(dx, dy, dz);
      if (d < r) {
        const k = (r - d) / (d || 1);
        p.x += dx * k;
        p.y += dy * k;
        p.z += dz * k;
      }
    }
    if (!this.bodies) return;
    for (const b of this.bodies) {
      if (Math.abs(p.x - b.x) > 1.8 || Math.abs(p.z - b.z) > 1.8 || Math.abs(p.y - b.y) > 1.9) continue;
      const i = b.i,
        x = i[0] * p.x + i[4] * p.y + i[8] * p.z + i[12],
        y = i[1] * p.x + i[5] * p.y + i[9] * p.z + i[13],
        z = i[2] * p.x + i[6] * p.y + i[10] * p.z + i[14];
      if (y > -0.12 && y < 1.12) {
        const h = Math.max(0.03, y),
          r0 = from(GIRTH, h),
          c = from(FRONT, h) - r0,
          dz = z - c,
          d = Math.hypot(x, dz) || 1e-3,
          t = h / 1.42,
          fat = dz > 0 ? 1 + 0.12 * sm(0.03, 0.22, t) * (1 - sm(0.45, 0.68, t)) * (dz / d) : 1,
          r = r0 * 1.02 * fat * b.fat + this.gap;
        if (d < r) {
          // a cape stays behind, whatever happens: it is never let round to the front of the middle
          const ux = x / d,
            uz = this.back && dz > 0 && Math.abs(ux) < 0.8 ? -Math.abs(dz / d) : dz / d,
            X = ux * r,
            Z = c + uz * r,
            m = b.m,
            nx = m[0] * X + m[4] * y + m[8] * Z + m[12],
            ny = m[1] * X + m[5] * y + m[9] * Z + m[13],
            nz = m[2] * X + m[6] * y + m[10] * Z + m[14];
          // cloth drags a little on feathers
          p.ox += (nx - p.x) * 0.9 + (nx - p.ox) * 0.06;
          p.oy += (ny - p.y) * 0.9 + (ny - p.oy) * 0.06;
          p.oz += (nz - p.z) * 0.9 + (nz - p.oz) * 0.06;
          p.x = nx;
          p.y = ny;
          p.z = nz;
        }
      }
      if (!this.collar || p.j > 1) out(p, b.hx, b.hy, b.hz, b.hr);
      const F = b.fl,
        r1 = 0.075 + this.gap;
      for (let n = 0; n < F.length; n += 3) out(p, F[n], F[n + 1], F[n + 2], r1);
    }
  }
  tick(dt, t) {
    const v = A.clone(),
      top = this.P.find(p => p.held);
    this.at(top.i, top.j, v);
    if (Math.hypot(v.x - top.x, v.y - top.y, v.z - top.z) > 1.2) return this.reset(); // moved in one go: a respawn
    this.acc = Math.min(this.acc + dt, 0.05);
    while (this.acc >= STEP) {
      this.acc -= STEP;
      this.step(t, v);
    }
    // the penguin may have moved since the last step: make sure of the picture that is about to be drawn
    this.hold(v);
    for (const p of this.P) p.held || (this.clear(p), this.clear(p)); // twice: a flipper can push it back into the belly
    this.show();
  }
  step(t, v) {
    const fall = 9 + (this.fall - 9) * cloths.heavy,
      wind = U.uF3.value.y * this.air * (9 / fall); // heavier cloth also flaps less
    this.hold(v);
    for (const p of this.P) {
      if (p.held) continue;
      const x = p.x,
        y = p.y,
        z = p.z,
        gust = wind * (0.6 + 0.5 * Math.sin(t * 1.3 + x * 0.6) + 0.55 * Math.sin(t * 5.1 + x * 3 + y * 5) + 0.4 * Math.sin(t * 8.3 + z * 4 - y * 3));
      let vx = (x - p.ox) * 0.975,
        vy = (y - p.oy) * 0.975,
        vz = (z - p.oz) * 0.975;
      const s = Math.hypot(vx, vy, vz);
      if (s > 0.22) (vx *= 0.22 / s), (vy *= 0.22 / s), (vz *= 0.22 / s);
      p.x += vx + gust * 4.2 * STEP * STEP;
      p.y += vy - fall * STEP * STEP;
      p.z += vz + (gust - 0.5 * wind) * 1.7 * Math.sin(t * 3.1 + y * 6 + x * 4) * STEP * STEP;
      p.ox = x;
      p.oy = y;
      p.oz = z;
      p.g = hAt(p.x, p.z) + 0.03; // the ground under it: it does not get far in one step, so once is enough
    }
    const S = this.S,
      many = S.length;
    for (let n = 0; n < (this.turns * cloths.ease + 0.5) | 0; n++) {
      for (let i = 0; i < many; i++) {
        const s = S[i],
          p = s.p,
          q = s.q,
          dx = q.x - p.x,
          dy = q.y - p.y,
          dz = q.z - p.z,
          d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-4,
          k = (d - s.l) / d / (p.held || q.held ? 1 : 2);
        if (!p.held) {
          p.x += dx * k;
          p.y += dy * k;
          p.z += dz * k;
        }
        if (!q.held) {
          q.x -= dx * k;
          q.y -= dy * k;
          q.z -= dz * k;
        }
      }
      for (const p of this.P) {
        if (p.held) continue;
        const h = this.P[p.leash],
          dx = p.x - h.x,
          dy = p.y - h.y,
          dz = p.z - h.z,
          d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d > p.max) {
          const k = p.max / d;
          p.x = h.x + dx * k;
          p.y = h.y + dy * k;
          p.z = h.z + dz * k;
        }
        if (p.y < p.g) {
          p.y = p.g;
          p.ox += (p.x - p.ox) * 0.5;
          p.oz += (p.z - p.oz) * 0.5;
        }
        if (n % 2 === 0) this.clear(p); // last, so a body lying on its cape hides it in the snow and not in its belly
      }
    }
  }
  // a bullet or a blast going by
  poke(a, d, f, r = 0.3) {
    for (const p of this.P) {
      if (p.held) continue;
      const x = p.x - a.x,
        y = p.y - a.y,
        z = p.z - a.z,
        u = x * d.x + y * d.y + z * d.z,
        q = Math.hypot(x - d.x * u, y - d.y * u, z - d.z * u);
      if (u < 0 || q > r) continue;
      const k = f * (1 - q / r) * STEP;
      p.ox -= d.x * k;
      p.oy -= d.y * k;
      p.oz -= d.z * k;
    }
  }
  blast(x, y, z, f, R) {
    for (const p of this.P) {
      if (p.held) continue;
      const dx = p.x - x,
        dy = p.y - y,
        dz = p.z - z,
        d = Math.hypot(dx, dy, dz) || 1,
        k = (f * Math.max(0, 1 - d / R) * STEP) / d;
      p.ox -= dx * k;
      p.oy -= dy * k;
      p.oz -= dz * k;
    }
  }
  show() {
    const a = this.g.attributes.position;
    this.P.forEach((p, i) => a.setXYZ(i, p.x, p.y, p.z));
    a.needsUpdate = true;
    this.g.computeVertexNormals();
  }
}

// Cloth as a grid of points held together by fixed lengths. Used for capes and flags.
import * as T from 'three';
import { hAt } from './world.js';
import { U } from './look.js';
const STEP = 1 / 60;
export class Cloth {
  // at(i, j, v): where point i, j rests, in the world (threads take their lengths from it). pin(i, j): is it held
  constructor(nx, ny, mat, at, pin) {
    this.nx = nx;
    this.ny = ny;
    this.at = at;
    this.acc = 0;
    this.balls = [];
    this.g = new T.PlaneGeometry(1, 1, nx, ny);
    this.m = new T.Mesh(this.g, mat);
    this.m.castShadow = true;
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
  tick(dt, t) {
    const v = new T.Vector3(),
      top = this.P[0];
    this.at(0, 0, v);
    if (Math.hypot(v.x - top.x, v.y - top.y, v.z - top.z) > 1.2) return this.reset(); // moved in one go: a respawn
    this.acc = Math.min(this.acc + dt, 0.05);
    while (this.acc >= STEP) {
      this.acc -= STEP;
      this.step(t, v);
    }
    this.show();
  }
  step(t, v) {
    const wind = U.uF3.value.y;
    for (const p of this.P) {
      if (p.held) {
        this.at(p.i, p.j, v);
        p.x = v.x;
        p.y = v.y;
        p.z = v.z;
        continue;
      }
      const x = p.x,
        y = p.y,
        z = p.z,
        gust = wind * (0.6 + 0.5 * Math.sin(t * 1.3 + x * 0.6) + 0.55 * Math.sin(t * 5.1 + x * 3 + y * 5) + 0.4 * Math.sin(t * 8.3 + z * 4 - y * 3)) * (this.air || 1);
      p.x += (x - p.ox) * 0.975 + gust * 4.2 * STEP * STEP;
      p.y += (y - p.oy) * 0.975 - 9 * STEP * STEP;
      p.z += (z - p.oz) * 0.975 + (gust - 0.5 * wind) * 1.7 * Math.sin(t * 3.1 + y * 6 + x * 4) * STEP * STEP;
      p.ox = x;
      p.oy = y;
      p.oz = z;
    }
    for (let n = 0; n < 5; n++) {
      for (const [a, b, l] of this.S) {
        const p = this.P[a],
          q = this.P[b];
        if (p.held && q.held) continue;
        const dx = q.x - p.x,
          dy = q.y - p.y,
          dz = q.z - p.z,
          d = Math.hypot(dx, dy, dz) || 1e-4,
          k = (d - l) / d / (p.held || q.held ? 1 : 2);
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
        const h = hAt(p.x, p.z) + 0.03;
        if (p.y < h) {
          p.y = h;
          p.ox += (p.x - p.ox) * 0.5;
          p.oz += (p.z - p.oz) * 0.5;
        }
      }
    }
  }
  show() {
    const a = this.g.attributes.position;
    this.P.forEach((p, i) => a.setXYZ(i, p.x, p.y, p.z));
    a.needsUpdate = true;
    this.g.computeVertexNormals();
  }
}

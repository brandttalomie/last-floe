// Who does the work: finding a way over the snow, scooping, carrying, throwing, and building walls and towers course by course.
// Nothing here draws anything, so check.mjs can build a whole fort in a second.
import { N, SPAN, DX, AREA, FLOOR, LOAD } from './snow.mjs';
const { min, max, abs, hypot, atan2, sin, cos, PI, floor, sqrt } = Math,
  random = () => Math.random(), // looked up each time, so that check.mjs can load the dice
  clamp = (x, a, b) => max(a, min(b, x));
export const HEIGHTS = { low: 1.2, tall: 2.4, giant: 3.8 }; // a penguin is about 1.3 m
const EDGE = SPAN / 2 - 0.9,
  STEP = 0.32,
  G = floor((2 * EDGE) / STEP) + 1,
  BITE = 0.24;
const px = i => i * STEP - EDGE,
  cell = x => clamp(Math.round((x + EDGE) / STEP), 0, G - 1);
export const inside = (x, m = 0) => clamp(x, -EDGE + m, EDGE - m);
// The way to the nearest place whose distance from the goal lies between lo and hi. Up slopes a penguin can climb, down any.
export function route(snow, x, z, gx, gz, lo = 0, hi = 0.2, keepOff = null) {
  const cost = new Float64Array(G * G).fill(1e9),
    from = new Int32Array(G * G).fill(-1),
    heap = [],
    H = new Float32Array(G * G);
  const W = new Uint8Array(G * G);
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) (H[j * G + i] = snow.sample(px(i), px(j))), (W[j * G + i] = snow.pack[snow.at(px(i), px(j))] > 0.5);
  // a wall right beside: go round it with an elbow's room to spare, where there is any
  const near1 = (i, j) => {
    const k = j * G + i;
    return (i && W[k - 1] && H[k - 1] > H[k] + 0.4) || (i < G - 1 && W[k + 1] && H[k + 1] > H[k] + 0.4) || (j && W[k - G] && H[k - G] > H[k] + 0.4) || (j < G - 1 && W[k + G] && H[k + G] > H[k] + 0.4);
  };
  const push = (k, c) => {
      let i = heap.push([c, k]) - 1;
      for (; i; ) {
        const p = (i - 1) >> 1;
        if (heap[p][0] <= heap[i][0]) break;
        [heap[p], heap[i]] = [heap[i], heap[p]];
        i = p;
      }
    },
    pop = () => {
      const r = heap[0],
        e = heap.pop();
      if (heap.length) {
        heap[0] = e;
        for (let i = 0; ; ) {
          let c = 2 * i + 1;
          if (c >= heap.length) break;
          if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
          if (heap[i][0] <= heap[c][0]) break;
          [heap[c], heap[i]] = [heap[i], heap[c]];
          i = c;
        }
      }
      return r;
    };
  const s = cell(z) * G + cell(x);
  cost[s] = 0;
  push(s, 0);
  let goal = -1,
    near = s,
    nd = 1e9;
  while (heap.length) {
    const [c, k] = pop();
    if (c > cost[k]) continue;
    const i = k % G,
      j = (k / G) | 0,
      d = hypot(px(i) - gx, px(j) - gz),
      free = !keepOff || !keepOff(px(i), px(j)),
      miss = d < lo ? lo - d : max(0, d - hi);
    if (free && miss <= 0.17) {
      goal = k;
      break;
    }
    if (free && miss < nd - 0.01) (nd = miss), (near = k);
    for (let a = -1; a < 2; a++)
      for (let b = -1; b < 2; b++) {
        const I = i + a,
          J = j + b;
        if ((!a && !b) || I < 0 || J < 0 || I >= G || J >= G) continue;
        const l = hypot(a, b),
          m = snow.sample(px(i) + a * STEP * 0.5, px(j) + b * STEP * 0.5),
          k2 = J * G + I,
          up = max(m - H[k], H[k2] - m, (H[k2] - H[k]) * 0.55) / (STEP * 0.5 * l);
        // loose snow can be waded through however rough it is. Packed snow is a wall, unless it is a low step or a ramp
        if (up > 1.6 && (W[k2] || snow.pack[snow.at(px(i) + a * STEP * 0.5, px(j) + b * STEP * 0.5)] > 0.5)) continue;
        const c2 = c + l * STEP * (1 + max(0, up) * 1.5 + (H[k] - H[k2] > 0.7 ? 6 : 0) + (near1(I, J) ? 4 : 0));
        if (c2 < cost[k2]) (cost[k2] = c2), (from[k2] = k), push(k2, c2);
      }
  }
  const path = [];
  for (let k = goal < 0 ? near : goal; k >= 0 && k !== s; k = from[k]) path.unshift([px(k % G), px((k / G) | 0)]);
  if (goal >= 0 && lo === 0 && hi <= 0.2) path.pop(), path.push([gx, gz]); // walking: right to the point
  path.ok = goal >= 0;
  return path;
}
class Job {
  constructor(snow, kind, g, H, dist, top) {
    Object.assign(this, { snow, kind, H, dist, cells: [], tries: 0 });
    for (let j = 8; j < N - 8; j++)
      for (let i = 8; i < N - 8; i++) {
        const x = i * DX - SPAN / 2,
          z = j * DX - SPAN / 2,
          d = dist(x, z), // from the outline: below 0 is inside
          t = clamp(0.5 - d / (0.2 + H * 0.05), 0, 1), // a little wider at the foot, as anything built of snow is
          y = g + top(x, z, d) * t;
        if (t > 0 && y > snow.h[j * N + i] + 0.02) this.cells.push({ k: j * N + i, x, z, y });
      }
    this.volume = this.left = this.missing();
    const n = this.cells.length || 1;
    this.x = this.cells.reduce((q, c) => q + c.x, 0) / n;
    this.z = this.cells.reduce((q, c) => q + c.z, 0) / n;
    this.w = this.cells.reduce((q, c) => max(q, hypot(c.x - this.x, c.z - this.z)), 0);
  }
  missing() {
    let v = 0;
    for (const c of this.cells) v += max(0, c.y - this.snow.h[c.k]);
    return v * AREA;
  }
  // where the next lump goes: always the lowest course, and there the nearest
  site(m) {
    let best = null,
      s = 1e9;
    for (const c of this.cells) {
      const h = this.snow.h[c.k];
      if (c.y - h < 0.04) continue;
      const v = floor(h / 0.3) * 6 + hypot(c.x - m.x, c.z - m.z);
      if (v < s) (s = v), (best = c);
    }
    return best;
  }
  raise(at, volume) {
    const { h, pack } = this.snow;
    let left = volume,
      r = 0.5,
      cap = h[at.k] + 0.32;
    for (let n = 0; n < 9 && left > 1e-5; n++) {
      const L = [];
      let s = 0;
      for (const c of this.cells) {
        const room = min(c.y, cap) - h[c.k],
          d = hypot(c.x - at.x, c.z - at.z) / r;
        if (room > 0 && d < 1) L.push([c.k, room]), (s += room * AREA);
      }
      const f = s > left ? left / s : 1;
      for (const [k, room] of L) (h[k] += room * f), (pack[k] = 1);
      left -= s * f;
      if (n % 2) cap += 0.3;
      r *= 1.35;
    }
    this.snow.settle(at.x, at.z, 0.9, 3);
    this.snow.touch(this.snow.box(at.x, at.z, r));
    return left;
  }
}
export class Crew {
  // tell(what, ...): scooped, thrown, landed, step, say
  constructor(snow, starts, tell = () => {}) {
    Object.assign(this, { snow, starts, tell, jobs: [], air: [], t: 0 });
    this.men = starts.map(([x, z, yaw], n) => ({ n, x, z, yaw, y: snow.sample(x, z), vy: 0, vx: 0, vz: 0, path: null, act: null, load: 0, orders: [], wait: 0 }));
    this.me = this.men[0];
  }
  reset() {
    this.stop();
    this.air.length = 0;
    this.men.forEach((m, i) => {
      [m.x, m.z, m.yaw] = this.starts[i];
      Object.assign(m, { y: this.snow.sample(m.x, m.z), vy: 0, vx: 0, vz: 0, path: null, act: null, load: 0, orders: [], task: null });
    });
  }
  ball = () => [99, 99]; // where it is: the physics knows
  get busy() {
    return this.jobs.length > 0;
  }
  stop() {
    // whatever is in the crew's flippers is put down where they stand
    for (const m of this.men) {
      if (m.load) this.snow.spill(inside(m.x, 0.3), inside(m.z, 0.3), m.load), (this.snow.hold -= m.load), (m.load = 0);
      m.orders = [];
      m.path = m.act = m.task = null;
    }
    this.jobs = [];
  }
  order(k, x, z, more = false) {
    const m = this.me;
    x = inside(x);
    z = inside(z);
    if (!more) (m.orders = []), (m.path = m.act = m.task = null), m.load && (this.snow.spill(inside(m.x, 0.3), inside(m.z, 0.3), m.load), (this.snow.hold -= m.load), (m.load = 0));
    if (m.orders.length < 60) m.orders.push({ k, x, z });
  }
  wall(ax, az, bx, bz, H = HEIGHTS.tall) {
    [ax, az, bx, bz] = [ax, az, bx, bz].map(v => inside(v, 0.5));
    const vx = bx - ax,
      vz = bz - az,
      l2 = vx * vx + vz * vz || 1e-6,
      half = 0.24 + H * 0.05,
      dist = (x, z) => {
        const u = clamp(((x - ax) * vx + (z - az) * vz) / l2, 0, 1);
        return hypot(x - ax - vx * u, z - az - vz * u) - half;
      };
    return this.add(new Job(this.snow, 'wall', this.snow.sample((ax + bx) / 2, (az + bz) / 2, this.snow.base), H, dist, () => H));
  }
  tower(x, z, H = HEIGHTS.tall) {
    x = inside(x, 0.9);
    z = inside(z, 0.9);
    const R = 0.62 + H * 0.11,
      rim = 0.34;
    // a floor to stand on, and teeth round the edge
    const top = (X, Z, d) => H + (d > -rim ? 0.36 * clamp(sin(atan2(Z - z, X - x) * 6) * 2.5 + 0.6, 0, 1) * clamp((d + rim) / 0.1, 0, 1) : 0);
    return this.add(new Job(this.snow, 'tower', this.snow.sample(x, z, this.snow.base), H, (X, Z) => hypot(X - x, Z - z) - R, top));
  }
  add(job) {
    if (job.volume < 0.02) return null;
    this.jobs.push(job);
    return job;
  }
  go(m, x, z, lo, hi, keepOff) {
    const p = route(this.snow, m.x, m.z, x, z, lo, hi, keepOff);
    m.path = p.length ? p : null;
    return p.ok;
  }
  // loose snow to take, close by but not from under anything that stands
  source(m, job) {
    let best = null,
      s = -1e9;
    const far = 2.6 + job.tries * 0.5;
    for (let i = 0; i < 26; i++) {
      const c = job.cells[(random() * job.cells.length) | 0],
        a = random() * 2 * PI,
        r = 0.8 + random() * far,
        x = c.x + cos(a) * r,
        z = c.z + sin(a) * r;
      if (abs(x) > EDGE - 0.3 || abs(z) > EDGE - 0.3 || this.snow.pack[this.snow.at(x, z)] > 0.3) continue;
      if (this.jobs.some(j => j.dist(x, z) < 0.62)) continue;
      const deep = this.snow.sample(x, z) - FLOOR;
      if (deep < 0.32) continue;
      const v = deep * 2.2 - hypot(x - m.x, z - m.z) * 0.6 - this.men.reduce((q, o) => q + (o !== m && o.task && hypot(o.task.x - x, o.task.z - z) < 0.9 ? 1.5 : 0), 0);
      if (v > s) (s = v), (best = { x, z });
    }
    return best;
  }
  act(m, k, x, z, more) {
    m.act = { k, x, z, t: 0, done: false, long: k === 'scoop' ? 0.42 : 0.36, at: 0.18, ...more };
    m.aim = atan2(x - m.x, z - m.z);
  }
  throwTo(m, x, z, volume, kind, job, site) {
    const y1 = this.snow.sample(x, z),
      y0 = m.y + 0.8,
      l = hypot(x - m.x, z - m.z);
    this.snow.hold += volume;
    this.air.push({ x0: m.x + sin(m.yaw) * 0.4, y0, z0: m.z + cos(m.yaw) * 0.4, x1: x, y1, z1: z, x: m.x, y: y0, z: m.z, t: 0, T: 0.26 + l * 0.05 + max(0, y1 - y0) * 0.07, volume, kind, job, site });
    this.tell('thrown', m);
  }
  land(q) {
    const { snow } = this;
    snow.hold -= q.volume;
    if (q.kind === 'pack') {
      const done = snow.put(q.x1, q.z1, q.volume);
      if (q.volume - done > 1e-6) snow.carried += q.volume - done;
    } else {
      const left = q.job.raise(q.site, q.volume);
      if (left > 1e-6) {
        // the last lump is always a bit too big: what is over falls beside it
        for (let i = 0, a = random() * 7; ; i++, a += 0.8) {
          const x = inside(q.x1 + cos(a) * (1.1 + i * 0.1), 0.3),
            z = inside(q.z1 + sin(a) * (1.1 + i * 0.1), 0.3);
          if (snow.pack[snow.at(x, z)] < 0.3 || i > 20) {
            snow.spill(x, z, left);
            break;
          }
        }
      }
    }
    this.tell('landed', q);
  }
  // what to do next, once standing still with empty flippers
  think(m) {
    const { snow } = this,
      o = m.orders[0];
    if (o) {
      if (o.k === 'walk') {
        o.tried = (o.tried || 0) + 1;
        if (o.tried > 9 && hypot(o.x - m.x, o.z - m.z) > 0.4) this.tell('say', 'No way through there.');
        if (hypot(o.x - m.x, o.z - m.z) < 0.1 || o.tried > 9) return m.orders.shift();
        if (!this.go(m, o.x, o.z, 0, 0.1)) {
          m.orders.shift();
          this.tell('say', m.path ? 'Too steep to reach. This is as close as it gets.' : 'Boxed in. Scoop a way out.');
        }
        return;
      }
      if (o.k === 'push') {
        // to the far side of the ball first, then a shove with the whole belly
        const [bx, bz] = this.ball(),
          l = hypot(o.x - bx, o.z - bz) || 1,
          x = inside(bx - ((o.x - bx) / l) * 0.98),
          z = inside(bz - ((o.z - bz) / l) * 0.98);
        o.tried = (o.tried || 0) + 1;
        if (hypot(x - m.x, z - m.z) < 0.2 || o.tried > 6) {
          m.orders.shift();
          if (hypot(x - m.x, z - m.z) > 0.6) return this.tell('say', 'No way to get behind the ball.');
          return this.act(m, 'push', o.x, o.z);
        }
        this.go(m, x, z, 0, 0.1, (X, Z) => hypot(X - bx, Z - bz) < 0.86);
        return;
      }
      const [lo, hi] = o.k === 'scoop' ? [0.4, 0.85] : [0.85, 2.1],
        d = hypot(o.x - m.x, o.z - m.z);
      if (o.k === 'scoop' && snow.carried > LOAD - 0.01) return (m.orders = []), this.tell('say', 'Flippers full. Pack it somewhere.');
      if (o.k === 'pack' && snow.carried < 0.005) return (m.orders = []), this.tell('say', 'Scoop some snow first.');
      if ((d >= lo - 0.02 && d <= hi + 0.05) || o.tried) {
        m.orders.shift();
        // a flipper reaches a wall from its foot, and snow can be thrown up; but not across the whole field
        if (d > 2.7) return this.tell('say', 'No way to get there.');
        return this.act(m, o.k, o.x, o.z);
      }
      o.tried = true;
      this.go(m, o.x, o.z, lo, hi);
      return;
    }
    const job = this.jobs[0];
    if (!job) return (m.task = null);
    const off = (x, z) => this.jobs.some(j => j.dist(x, z) < 0.42);
    if (off(m.x, m.z) && !m.fled) return (m.fled = true), this.go(m, m.x, m.z, 0.3, 0.6, off); // out from under it
    m.fled = false;
    if (!m.load) {
      if (job.left < 0.01 || !job.site(m)) return;
      const s = m.task && !m.task.site ? m.task : this.source(m, job);
      if (!s) {
        if (++job.tries > 14) this.jobs.shift(), this.tell('say', 'No loose snow left near enough. It stays this high.');
        m.wait = 0.1;
        return;
      }
      const d = hypot(s.x - m.x, s.z - m.z);
      if (d < 0.95 || s.tried) {
        m.task = null;
        if (d < 1.4) this.act(m, 'fetch', s.x, s.z);
        return;
      }
      s.tried = true;
      m.task = s;
      this.go(m, s.x, s.z, 0.4, 0.8, off);
      return;
    }
    const c = job.site(m);
    if (!c) return;
    const d = hypot(c.x - m.x, c.z - m.z);
    if (d < 3.1 || m.task?.site) return (m.task = null), this.act(m, 'build', c.x, c.z, { job, site: c });
    m.task = { x: c.x, z: c.z, site: true };
    this.go(m, c.x, c.z, 0.8, 2.6, off);
  }
  tick(dt) {
    const { snow } = this;
    this.t += dt;
    for (const m of this.men) {
      m.vx = m.vz = 0;
      if (m.act) {
        const a = m.act;
        a.t += dt;
        const w = atan2(sin(m.aim - m.yaw), cos(m.aim - m.yaw));
        m.yaw += w * min(1, dt * 16);
        if (a.k === 'push' && a.t < a.at) (m.x = inside(m.x + sin(m.yaw) * dt * 1.4)), (m.z = inside(m.z + cos(m.yaw) * dt * 1.4)); // leans into it
        if (a.t > a.at && !a.done) {
          a.done = true;
          if (a.k === 'scoop') {
            const q = snow.scoop(a.x, a.z);
            q > 0.002 ? this.tell('scooped', a) : this.tell('say', 'Hard ice underneath. Try next to it.');
          } else if (a.k === 'fetch') {
            m.load = snow.dig(a.x, a.z, BITE, false, 0.62);
            snow.hold += m.load;
            if (m.load > 0.002) this.tell('scooped', a);
          } else if (a.k === 'push') this.tell('push', a);
          else if (a.k === 'pack') {
            const q = min(0.16, snow.carried);
            snow.carried -= q;
            this.throwTo(m, a.x, a.z, q, 'pack');
          } else if (m.load) {
            snow.hold -= m.load;
            this.throwTo(m, a.x, a.z, m.load, 'build', a.job, a.site);
            m.load = 0;
          }
        }
        if (a.t > a.long) m.act = null;
      } else if (m.path) {
        const [x, z] = m.path[0],
          dx = x - m.x,
          dz = z - m.z,
          d = hypot(dx, dz);
        if (d < 0.07) {
          m.path.shift();
          if (!m.path.length) m.path = null;
        } else {
          const v = min(m === this.me && m.orders.length + this.jobs.length === 0 ? 1.7 : 2.3, d / dt),
            nx = m.x + (dx / d) * v * dt,
            nz = m.z + (dz / d) * v * dt,
            l = 0.12,
            rise = snow.sample(m.x + (dx / d) * l, m.z + (dz / d) * l) - snow.sample(m.x, m.z);
          if (rise > (snow.pack[snow.at(m.x, m.z)] > 0.5 ? 0.55 : 0.3) && snow.pack[snow.at(m.x + (dx / d) * 0.16, m.z + (dz / d) * 0.16)] > 0.5) (m.path = null), (m.wait = 0.05), (m.x = inside(m.x - (dx / d) * 0.05 + (random() - 0.5) * 0.06)), (m.z = inside(m.z - (dz / d) * 0.05 + (random() - 0.5) * 0.06)); // built up since: a step back, and think again
          else (m.vx = (nx - m.x) / dt), (m.vz = (nz - m.z) / dt), (m.x = nx), (m.z = nz);
          const w = atan2(dx, dz) - m.yaw;
          m.yaw += atan2(sin(w), cos(w)) * min(1, dt * 11);
        }
      } else if ((m.wait -= dt) <= 0) this.think(m);
      // nobody stands in anybody else
      for (const o of this.men) {
        const dx = m.x - o.x,
          dz = m.z - o.z,
          d = hypot(dx, dz);
        if (o === m || d > 0.6 || d < 1e-4) continue;
        if (!m.path && o.path) continue; // whoever is walking goes round
        // and keeps to one side, or two that meet head on would stand there for ever
        const s = ((0.6 - d) / d) * min(1, dt * 5),
          X = inside(m.x + (dx * 0.5 - dz * 1.1) * s),
          Z = inside(m.z + (dz * 0.5 + dx * 1.1) * s);
        if (snow.sample(X, Z) - snow.sample(m.x, m.z) < 0.05) (m.x = X), (m.z = Z);
      }
      let slides = false;
      // nobody can stand on the steep side of a wall: down it goes, on its belly
      if (snow.pack[snow.at(m.x, m.z)] > 0.5) {
        const gx = snow.sample(m.x + 0.1, m.z) - snow.sample(m.x - 0.1, m.z),
          gz = snow.sample(m.x, m.z + 0.1) - snow.sample(m.x, m.z - 0.1),
          g = hypot(gx, gz);
        slides = g > 0.3 && snow.sample(m.x - (gx / g) * 0.4, m.z - (gz / g) * 0.4) < m.y - 0.6; // not off the teeth of a tower, back onto its floor
        if (slides) (m.x = inside(m.x - (gx / g) * dt * 2)), (m.z = inside(m.z - (gz / g) * dt * 2)), (m.path = null), (m.wait = 0.05), m.orders[0]?.k === 'walk' && (m.orders[0].tried = 0);
      }
      // room for a round belly beside a wall. All of it together is slower than a walk, or a penguin between two walls would hang there
      if (!slides && !(m.squeeze > 0)) {
        let px = 0,
          pz = 0,
          deep = 0;
        for (let i = 0; i < 16; i++) {
          const a = (i * PI) / 8,
            r = i % 2 ? 0.17 : 0.32,
            x = m.x + cos(a) * r,
            z = m.z + sin(a) * r;
          if (snow.pack[snow.at(x, z)] > 0.5 && snow.sample(x, z) > m.y + (i % 2 ? 0.6 : 0.45)) (px -= cos(a)), (pz -= sin(a)), i % 2 && deep++;
        }
        const l = hypot(px, pz);
        if (l > 0.1) {
          const v = deep ? 1.3 : 0.8,
            X = inside(m.x + (px / l) * dt * v),
            Z = inside(m.z + (pz / l) * dt * v);
          if (snow.pack[snow.at(X, Z)] < 0.5 || snow.sample(X, Z) < m.y + 0.1) (m.x = X), (m.z = Z);
        }
      }
      // on its way but getting nowhere for a second: look for the way again, and squeeze through
      m.squeeze = max(0, (m.squeeze || 0) - dt);
      if (!m.path) m.mark = null;
      else if (!m.mark || hypot(m.x - m.mark.x, m.z - m.mark.z) > 0.3) m.mark = { x: m.x, z: m.z, t: 0 };
      else if ((m.mark.t += dt) > 1) {
        m.path = m.mark = null;
        m.wait = 0;
        m.squeeze = 1.2;
        if (m.orders[0]?.k === 'walk' && (m.orders[0].again = (m.orders[0].again || 0) + 1) < 8) m.orders[0].tried = 0;
      }
      const y = snow.sample(m.x, m.z);
      if (m.y > y + 0.03) (m.vy -= 14 * dt), (m.y = max(y, m.y + m.vy * dt));
      else (m.vy = 0), (m.y += (y - m.y) * min(1, dt * 14));
    }
    for (let i = this.air.length - 1; i >= 0; i--) {
      const q = this.air[i],
        u = min(1, (q.t += dt) / q.T),
        rise = 0.35 + max(0, q.y1 - q.y0) * 0.25;
      q.x = q.x0 + (q.x1 - q.x0) * u;
      q.z = q.z0 + (q.z1 - q.z0) * u;
      q.y = q.y0 + (q.y1 - q.y0) * u + 4 * rise * u * (1 - u);
      if (u >= 1) this.air.splice(i, 1), this.land(q);
    }
    const job = this.jobs[0];
    if (job && (job.wait = (job.wait || 0) - dt) < 0) {
      job.wait = 0.2;
      job.left = job.missing();
      if (job.left < (job.best ?? 1e9) - 0.01) (job.best = job.left), (job.idle = 0);
      job.idle = (job.idle || 0) + 0.2;
      // done when nothing is missing, or when what is missing at the edges will not stay
      if ((!job.site(this.me) || (job.idle > 4 && job.left < job.volume * 0.05)) && !this.air.some(q => q.job === job)) {
        this.jobs.shift();
        for (const m of this.men) m.task = null;
        if (!this.jobs.length) for (const m of this.men) if (m.load) this.throwDown(m);
        this.tell('built', job);
      }
    }
  }
  throwDown(m) {
    this.snow.hold -= m.load;
    this.snow.spill(inside(m.x + sin(m.yaw) * 0.6, 0.3), inside(m.z + cos(m.yaw) * 0.6, 0.3), m.load);
    m.load = 0;
  }
}

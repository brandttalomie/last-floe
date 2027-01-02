// The snow: how high it lies at each point of a fine grid, and how hard it is packed there. Loose snow slides when it is too steep;
// packed snow stands nearly upright, so walls and towers hold. Nothing is made or lost: what is built was dug somewhere.
export const N = 192, // even, for the physics
  SPAN = 16,
  DX = SPAN / (N - 1),
  AREA = DX * DX,
  FLOOR = -0.78, // where the snow is deep: solid ice under it, no digging below
  ICE = 0.02, // how high the ice of the ponds lies
  TOP = 5.2,
  LOAD = 0.96, // cubic metres a penguin can carry
  THIN = 0.2, // a layer thinner than this is not worth bending down for
  RIM = 6; // points along the edge that never move, so the drifts outside join on
const { min, max, abs, floor, ceil, hypot, sin, cos } = Math,
  clamp = (x, a, b) => max(a, min(b, x));
const rnd = (i, j) => {
    const q = sin(i * 127.1 + j * 311.7) * 43758.5453;
    return q - floor(q);
  },
  noise = (x, y) => {
    const i = floor(x),
      j = floor(y),
      u = (x - i) ** 2 * (3 - 2 * (x - i)),
      w = (y - j) ** 2 * (3 - 2 * (y - j));
    return (rnd(i, j) * (1 - u) + rnd(i + 1, j) * u) * (1 - w) + (rnd(i, j + 1) * (1 - u) + rnd(i + 1, j + 1) * u) * w;
  };
// Wind-packed drifts: long soft swells, and across them the ridges the wind cuts, steep on one side
export function drift(x, z) {
  const u = x * 0.92 + z * 0.39,
    v = z * 0.92 - x * 0.39 + 0.9 * noise(x * 0.5, z * 0.5),
    r = 1 - abs(2 * noise(u * 0.42 + 9, v * 1.35) - 1);
  return 0.25 + 0.2 * (noise(x * 0.32 + 3, z * 0.32) - 0.5) + 0.1 * r * r * noise(x * 0.4, z * 0.4 + 7) + 0.025 * (noise(x * 2.1, z * 2.1) - 0.5);
}
// The frozen ponds. How far outside one a point is, in metres: below 0 is on the ice. No snow lies there and none can be dug
export const PONDS = [[2.7, -1.5, 3.9, 3.0], [-4.5, 3.7, 2.7, 2.1]];
export function shore(x, z) {
  let d = 99;
  for (const [a, b, r, s] of PONDS) d = min(d, (hypot((x - a) / r, (z - b) / s) - 1) * min(r, s));
  return d + (noise(x * 0.7 + 5, z * 0.7) - 0.5) * 1.1 + (noise(x * 2.3, z * 2.3 + 4) - 0.5) * 0.25;
}
const ease = (a, b, x) => ((x = clamp((x - a) / (b - a), 0, 1)), x * x * (3 - 2 * x));
// everywhere else the snow lies deep, in banks round the ponds
function bank(x, z, d) {
  const rim = 1 - ease(5.6, 7.6, max(abs(x), abs(z)));
  return drift(x, z) + 0.06 + rim * (0.26 + 0.3 * noise(x * 0.45 + 11, z * 0.45) + 0.14 * ease(3.2, 1.2, d));
}
export class Snow {
  constructor() {
    for (const n of ['h', 'base', 'pack', 'low']) this[n] = new Float32Array(N * N);
    for (let z = 0; z < N; z++)
      for (let x = 0; x < N; x++) {
        const X = x * DX - SPAN / 2,
          Z = z * DX - SPAN / 2,
          d = shore(X, Z),
          k = z * N + x,
          b = bank(X, Z, d);
        this.base[k] = b + (ICE - b) * (1 - ease(0, 1.5, d));
        this.low[k] = min(this.base[k], FLOOR + (ICE - FLOOR) * (1 - ease(0, 0.8, d))); // nothing can be dug below this
      }
    this.stock = 1;
    this.revision = this.carried = this.hold = 0;
    this.h.set(this.base);
    this.stock = this.supply();
    this.revision = 0;
    this.reset();
  }
  reset() {
    this.h.set(this.base);
    this.pack.fill(0);
    this.carried = this.hold = this.loose = 0;
    this.falling = []; // in your penguin's flippers, on its way through the air or the crew's, and dust
    this.dirty = [0, 0, N - 1, N - 1];
    this.revision++;
  }
  sample(x, z, f = this.h) {
    const u = clamp((x + SPAN / 2) / DX, 0, N - 1.001),
      v = clamp((z + SPAN / 2) / DX, 0, N - 1.001),
      i = floor(u),
      j = floor(v),
      a = u - i,
      b = v - j,
      k = j * N + i;
    return (f[k] * (1 - a) + f[k + 1] * a) * (1 - b) + (f[k + N] * (1 - a) + f[k + N + 1] * a) * b;
  }
  at(x, z) {
    return clamp(Math.round((z + SPAN / 2) / DX), 0, N - 1) * N + clamp(Math.round((x + SPAN / 2) / DX), 0, N - 1);
  }
  total() {
    let s = 0;
    for (let k = 0; k < N * N; k++) s += this.h[k] - this.low[k];
    return s * AREA + this.carried + this.hold + this.loose;
  }
  box(x, z, r) {
    const f = v => (v + SPAN / 2) / DX;
    return [max(RIM, floor(f(x - r))), max(RIM, floor(f(z - r))), min(N - 1 - RIM, ceil(f(x + r))), min(N - 1 - RIM, ceil(f(z + r)))];
  }
  touch(b) {
    const d = this.dirty;
    this.dirty = d ? [min(d[0], b[0]), min(d[1], b[1]), max(d[2], b[2]), max(d[3], b[3])] : [...b];
    this.revision++;
  }
  // moves volume in (+) or out (-) round a point. w(d): how much of it goes where. Points that are full or empty pass it on to the others
  move(x, z, r, volume, sign, w, only) {
    const b = this.box(x, z, r),
      L = [];
    for (let j = b[1]; j <= b[3]; j++)
      for (let i = b[0]; i <= b[2]; i++) {
        const d = hypot(i * DX - SPAN / 2 - x, j * DX - SPAN / 2 - z) / r,
          k = j * N + i;
        if (d < 1 && (!only || only(k))) L.push([k, w(d)]);
      }
    let left = volume;
    for (let n = 0; n < 5 && left > 1e-7; n++) {
      let s = 0;
      for (const [k, q] of L) if (sign > 0 ? this.h[k] < TOP : this.h[k] > this.low[k]) s += q;
      if (s < 1e-6) break;
      const per = left / (s * AREA);
      for (const [k, q] of L) {
        const was = this.h[k];
        this.h[k] = clamp(was + sign * per * q, this.low[k], TOP);
        left -= abs(this.h[k] - was) * AREA;
      }
    }
    this.touch(b);
    return volume - left;
  }
  // too steep to stand: slides to its neighbours until it holds
  settle(x, z, r, n = 10) {
    const [i0, j0, i1, j1] = this.box(x, z, r),
      { h, pack, low } = this;
    for (let k = 0; k < n; k++) {
      let moved = 0;
      for (let j = j0; j < j1; j++)
        for (let i = i0; i < i1; i++) {
          const a = j * N + i;
          for (let q = 0; q < 3; q++) {
            const b = q === 0 ? a + 1 : q === 1 ? a + N : a + N + 1,
              g = h[a] - h[b],
              up = g > 0 ? a : b,
              p = pack[up],
              over = abs(g) - (0.8 + 24 * p * p) * DX * (q > 1 ? 1.414 : 1);
            if (over > 1e-4) {
              const q = min(over * 0.24, h[up] - low[up]), // ice does not slide
                m = g > 0 ? q : -q;
              h[a] -= m;
              h[b] += m;
              moved += abs(m);
            }
          }
        }
      if (moved < 2e-3) break;
    }
    this.touch([i0, j0, i1, j1]);
  }
  // loose snow has no sharp tips or edges: peaks give a little to what lies round them. Nothing is lost
  soften(x, z, r, n = 4) {
    const [i0, j0, i1, j1] = this.box(x, z, r),
      { h, pack } = this;
    for (let k = 0; k < n; k++)
      for (let j = j0 + 2; j <= j1 - 2; j++)
        for (let i = i0 + 2; i <= i1 - 2; i++) {
          const a = j * N + i;
          if (pack[a] > 0.4) continue;
          const over = h[a] - (h[a - 2] + h[a + 2] + h[a - 2 * N] + h[a + 2 * N]) / 4;
          if (over < 0.035 || h[a] - this.low[a] < over) continue;
          for (const b of [a - 1, a + 1, a - N, a + N]) if (pack[b] < 0.4 && h[b] < h[a]) (h[a] -= over * 0.09), (h[b] += over * 0.09);
        }
    this.touch([i0, j0, i1, j1]);
  }
  // snow lying about loose, as a part of what there was at the start: what can still be built with
  supply() {
    if (this.seen === this.revision && this.known) return this.known;
    let s = 0;
    const e = 14; // the last metre before the flags is out of reach
    for (let j = e; j < N - e; j++) for (let k = j * N + e; k < j * N + N - e; k++) if (this.pack[k] < 0.4) s += max(0, this.h[k] - this.low[k] - THIN);
    this.seen = this.revision;
    return (this.known = (s * AREA + this.carried + this.hold) / this.stock);
  }
  cost = volume => volume / this.stock;
  onIce(x, z) {
    const k = this.at(x, z);
    return this.low[k] > ICE - 0.06 && this.h[k] - this.low[k] < 0.05;
  }
  // a wall that has been knocked loose. It slides down over the next second, see tick()
  smash(x, z, r = 0.8) {
    const [i0, j0, i1, j1] = this.box(x, z, r);
    let n = 0;
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const k = j * N + i;
        if (this.pack[k] > 0.4 && hypot(i * DX - SPAN / 2 - x, j * DX - SPAN / 2 - z) < r * (0.85 + 0.3 * rnd(i >> 1, j >> 1))) (this.pack[k] = 0), n++;
      }
    if (n) this.falling.push({ x, z, r: r + 0.9, t: 0 }), (this.shaky = true);
    return n;
  }
  // After a hit: whatever is left standing too thin to hold itself comes down as well. First everything narrower than a flipper, then every
  // piece that is tall for the ground it stands on. Otherwise a blast leaves needles of snow in the air
  topple() {
    const { pack, h } = this,
      R = Math.round(0.2 / DX),
      solid = new Uint8Array(N * N),
      keep = new Uint8Array(N * N),
      seen = new Uint8Array(N * N);
    let n = 0;
    const drop = k => {
      pack[k] = 0;
      n++;
      const x = (k % N) * DX - SPAN / 2,
        z = ((k / N) | 0) * DX - SPAN / 2;
      if (!this.falling.some(f => f.t < 0.3 && hypot(f.x - x, f.z - z) < 0.7)) this.falling.push({ x, z, r: 1.3, t: 0 });
    };
    for (let j = R; j < N - R; j++)
      for (let i = R; i < N - R; i++) {
        if (pack[j * N + i] < 0.4) continue;
        let all = 1;
        for (let b = -R; b <= R && all; b++) for (let a = -R; a <= R; a++) if (a * a + b * b <= R * R && pack[(j + b) * N + i + a] < 0.4) { all = 0; break; }
        solid[j * N + i] = all;
      }
    const E = R + 1;
    for (let j = E; j < N - E; j++) for (let i = E; i < N - E; i++) if (solid[j * N + i]) for (let b = -E; b <= E; b++) for (let a = -E; a <= E; a++) if (a * a + b * b <= E * E + 1) keep[(j + b) * N + i + a] = 1;
    for (let k = 0; k < N * N; k++) if (pack[k] > 0.4 && !keep[k] && h[k] - this.base[k] > 0.5) drop(k);
    for (let k = 0; k < N * N; k++) {
      if (seen[k] || pack[k] < 0.4) continue;
      const Q = [k];
      let top = 0;
      seen[k] = 1;
      for (let q = 0; q < Q.length; q++) {
        const c = Q[q];
        top = max(top, h[c] - this.base[c]);
        for (const d of [1, -1, N, -N]) if (pack[c + d] > 0.4 && !seen[c + d]) (seen[c + d] = 1), Q.push(c + d);
      }
      if (top > 0.8 && Q.length * DX * DX < 0.13 * top * top) Q.forEach(drop);
    }
    return n;
  }
  falling = [];
  tick(dt) {
    if (this.shaky && (this.wait = (this.wait || 0) + dt) > 0.12) (this.shaky = false), (this.wait = 0), this.topple();
    for (const f of this.falling) {
      f.t += dt;
      f.r = min(3, f.r + dt * 1.2);
      this.settle(f.x, f.z, f.r, 2);
      if (f.t > 1.6) this.soften(f.x, f.z, f.r, 8);
    }
    if (this.falling.length) this.falling = this.falling.filter(f => f.t <= 1.6);
  }
  // It snows: dug places fill up again, a strip at a time, up to how they were. The wind keeps the ponds bare
  fall(dt, k) {
    this.due = (this.due || 0) + dt;
    if (this.due < 0.12) return;
    const rows = 12,
      add = this.due * (N / rows) * 0.0075 * k,
      j0 = (this.strip = ((this.strip ?? -rows) + rows) % N);
    this.due = 0;
    let any = false;
    for (let j = max(RIM, j0); j < min(N - RIM, j0 + rows); j++)
      for (let i = RIM; i < N - RIM; i++) {
        const a = j * N + i,
          room = this.base[a] - this.h[a];
        if (room > 1e-3 && this.pack[a] < 0.4) (this.h[a] += min(add, room)), (this.fallen = (this.fallen || 0) + min(add, room) * AREA), (any = true);
      }
    if (any) this.touch([RIM, max(RIM, j0), N - RIM, min(N - 1 - RIM, j0 + rows)]);
  }
  // one bite of a flipper. packed: walls may be bitten too
  dig(x, z, volume, packed = true, r = 0.5) {
    const q = this.move(x, z, r, volume, -1, d => (1 - d * d) ** 2, packed ? null : k => this.pack[k] < 0.4);
    this.settle(x, z, r + 0.5);
    this.soften(x, z, r + 0.6);
    return q;
  }
  scoop(x, z) {
    const q = this.dig(x, z, max(0, min(0.12, LOAD - this.carried)));
    this.carried += q;
    return q;
  }
  // one load patted down by hand: a stout flat lump, about half a metre high, that can be put on top of another
  put(x, z, volume, r = 0.38) {
    const q = this.move(x, z, r, volume, 1, d => 1 - d ** 8 * 0.9),
      [i0, j0, i1, j1] = this.box(x, z, r + DX);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (hypot(i * DX - SPAN / 2 - x, j * DX - SPAN / 2 - z) < r + DX * 0.5) this.pack[j * N + i] = 1;
    this.settle(x, z, r + 0.4);
    return q;
  }
  deposit(x, z) {
    const q = this.put(x, z, min(0.16, this.carried));
    this.carried = max(0, this.carried - q);
    return q;
  }
  // loose snow dropped in a heap
  spill(x, z, volume, r = 0.5) {
    this.loose += volume - this.move(x, z, r, volume, 1, d => (1 - d * d) ** 2, k => this.pack[k] < 0.4);
    this.settle(x, z, r + 0.5);
    this.soften(x, z, r + 0.7, 8);
  }
  // a foot or a rolling ball: presses a hollow and pushes up a low rim. Hard snow does not take it
  stamp(x, z, strength = 0.0016, r = 0.15) {
    const soft = k => this.pack[k] < 0.4,
      q = this.move(x, z, r, strength, -1, d => 1 - d * d, soft);
    this.loose += q - this.move(x, z, r * 1.9, q, 1, d => max(0, 1 - abs(d - 0.76) / 0.24), soft);
    this.settle(x, z, r * 2, 3);
    return q;
  }
}

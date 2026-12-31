// The snow: how high it lies at each point of a fine grid, and how hard it is packed there. Loose snow slides when it is too steep;
// packed snow stands nearly upright, so walls and towers hold. Nothing is made or lost: what is built was dug somewhere.
export const N = 192, // even, for the physics
  SPAN = 16,
  DX = SPAN / (N - 1),
  AREA = DX * DX,
  FLOOR = -0.6, // hard old snow: no digging below it
  TOP = 5.2,
  LOAD = 0.96, // cubic metres a penguin can carry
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
export class Snow {
  constructor() {
    for (const n of ['h', 'base', 'pack']) this[n] = new Float32Array(N * N);
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) this.base[z * N + x] = drift(x * DX - SPAN / 2, z * DX - SPAN / 2);
    this.revision = 0;
    this.reset();
  }
  reset() {
    this.h.set(this.base);
    this.pack.fill(0);
    this.carried = this.hold = this.loose = 0; // in your penguin's flippers, on its way through the air or the crew's, and dust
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
    for (const v of this.h) s += v - FLOOR;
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
      for (const [k, q] of L) if (sign > 0 ? this.h[k] < TOP : this.h[k] > FLOOR) s += q;
      if (s < 1e-6) break;
      const per = left / (s * AREA);
      for (const [k, q] of L) {
        const was = this.h[k];
        this.h[k] = clamp(was + sign * per * q, FLOOR, TOP);
        left -= abs(this.h[k] - was) * AREA;
      }
    }
    this.touch(b);
    return volume - left;
  }
  // too steep to stand: slides to its neighbours until it holds
  settle(x, z, r, n = 10) {
    const [i0, j0, i1, j1] = this.box(x, z, r),
      { h, pack } = this;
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
              const m = (g > 0 ? over : -over) * 0.24;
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
          if (over < 0.035) continue;
          for (const b of [a - 1, a + 1, a - N, a + N]) if (pack[b] < 0.4 && h[b] < h[a]) (h[a] -= over * 0.09), (h[b] += over * 0.09);
        }
    this.touch([i0, j0, i1, j1]);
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

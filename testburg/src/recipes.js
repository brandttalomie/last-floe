// What to build: each recipe gives a list of parts in the building's own measure. x to the right of somebody who looks at its front... its
// front is towards -z, y up from the floor. Sizes, doors, windows, roof and material are all there is to a house; the rest follows.
import { V } from './util.js';
const { min, max, abs, round, hypot, sign } = Math;
const WOOD = ['#7a4a2a', '#875433', '#6d4124', '#80502e'],
  STONE = ['#8d99a6', '#a3adb8', '#7f90a4', '#b3b5b2'],
  TINT = { snow: ['#f4f9fd', '#e9f2fa', '#f0f6fc'], ice: ['#bfeafa', '#a9def0', '#cdf1fb'], stone: STONE };
export const NAMES = { wood: 'Logs', snow: 'Snow', ice: 'Ice', stone: 'Stone' };
// w, d: half its width and depth. openings: for each wall [from, to, bottom, top] in metres along it and up, and what goes in
export function house(mat = 'wood', { w = 3.2, d = 2.4, h = 2.43, open = { front: [[-1.75, -0.75, 0, 1.94, 'door'], [0.65, 1.95, 0.81, 1.7]], back: [[-0.65, 0.65, 0.81, 1.7]], left: [[-0.65, 0.65, 0.81, 1.7]], right: [[-0.65, 0.65, 0.81, 1.7]] } } = {}) {
  const wood = mat === 'wood', H = wood ? 0.27 : 0.405, rows = round(h / H), f = () => {
    const L = [], R = 0.148;
    for (const [wall, half, at] of [['front', w, t => [t, -d]], ['back', w, t => [t, d]], ['left', d, t => [-w, t]], ['right', d, t => [w, t]]]) {
      const side = wall === 'left' || wall === 'right', out = wood ? 0.27 : side ? -0.21 : 0.21;
      for (let i = 0; i < rows; i++) {
        const y = (wood ? R : H / 2) + i * H + (side && wood ? H / 2 : 0);
        let S = [[-half - out, half + out]];
        for (const [p, q, lo, hi] of open[wall]) if (y > lo && y < hi) S = S.flatMap(([a, b]) => [[a, min(b, p)], [max(a, q), b]].filter(s => s[1] - s[0] > 0.1));
        for (const [a, b] of S) {
          const l = b - a, n = max(1, round(l / (wood ? 1.75 : 0.62))), C = [a];
          for (let j = 1; j < n; j++) C.push(a + (l * (j + (wood || n < 2 ? 0 : i % 2 ? 0.25 : -0.25))) / n + (wood ? (i % 2 ? 0.28 : -0.28) : 0));
          C.push(b);
          for (let j = 0; j < n; j++) {
            const [x0, z0] = at(C[j]), [x1, z1] = at(C[j + 1]);
            L.push({ role: 'wall', wall, row: i, mat, a: V(x0, y, z0), b: V(x1, y, z1), ...(wood ? { k: 'log', r: R, c: WOOD[(i + j) % 4] } : { k: 'block', w: 0.42, h: H, c: TINT[mat][(i * 5 + j * 3) % TINT[mat].length] }) });
          }
        }
      }
    }
    const top = h + 0.1, k = 0.72, over = 0.5, ridge = top + w * k, E = w + over;
    for (const z of [-d, d]) for (let i = 0, n = round((w * 2) / 0.256); i < n; i++) {
      const x = -w + 0.13 + i * 0.256, t = (w - abs(x)) * k;
      if (t > 0.1) L.push({ k: 'board', a: V(x, top - 0.1, z), b: V(x, top + t - 0.03, z), w: 0.25, h: 0.08, c: ['#a8402c', '#9a3826', '#b04a34'][i % 3], role: 'gable', wall: z < 0 ? 'front' : 'back', hard: 0.35 });
    }
    const D = d + over;
    for (let i = 0; i < 4; i++) L.push({ k: 'log', a: V(0, ridge - 0.12, -D + (i * D) / 2), b: V(0, ridge - 0.12, -D + ((i + 1) * D) / 2), r: 0.11, c: WOOD[2], role: 'ridge', hard: 0.8 });
    for (const s of [-1, 1]) {
      for (let i = 0; i < 7; i++) { const z = -D + 0.15 + (i * (2 * D - 0.3)) / 6; L.push({ k: 'board', a: V(s * E, top - over * k, z), b: V(s * 0.05, ridge, z), w: 0.12, h: 0.16, c: WOOD[2], role: 'rafter', s, z, hard: 0.6 }); }
      const at = u => [s * E * (1 - u), top - over * k + E * k * u];
      for (let i = 0; i < 20; i++) for (let j = 0; j < 2; j++) {
        const z = -D + 0.145 + (i * 2 * D) / 20, p = u => V(at(u)[0], at(u)[1] + 0.13, z);
        L.push({ k: 'board', a: p(j / 2 + 0.005), b: p((j + 1) / 2 - 0.005), w: 0.28, h: 0.07, c: ['#8f5b31', '#7a4a2a', '#996338'][(i + j) % 3], role: 'plank', s, z, hard: 0.3 });
      }
      const hl = hypot(E, E * k) / 8, n = V(-s, k, 0).normalize();
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
        const u = (j + 0.5) / 4, z = -D + D / 6 + (i * D) / 3, m = V(at(u)[0], at(u)[1] + 0.29, z);
        L.push({ k: 'slab', mat: 'snow', a: m.clone().addScaledVector(n, -hl), b: m.clone().addScaledVector(n, hl), w: D / 3 + 0.1, h: 0.3, fat: 0.26, c: '#f4f9fd', role: 'snow', s, z });
      }
    }
    // the chimney, from its hearth to over the roof
    for (let i = 0; i < 26; i++) {
      const low = i < 11, y = 0.08 + i * 0.16, W = low ? 0.4 : 0.3;
      for (const q of [-1, 1]) L.push({ k: 'stone', mat: 'stone', a: V(1.75 + (i & 1 ? q * W * 0.5 - 0.16 : -W), y, 1.5 + (i & 1 ? 0 : q * 0.17)), b: V(1.75 + (i & 1 ? q * W * 0.5 + 0.16 : W), y, 1.5 + (i & 1 ? 0 : q * 0.17)), w: i & 1 ? 0.64 : 0.33, h: 0.155, c: STONE[(i * 3 + (q > 0)) & 3], role: 'chimney', row: i, hard: 0.6 });
    }
    // round every opening a frame, a pane in the windows, and the door standing open
    for (const wall in open) {
      const u = wall === 'left' || wall === 'right', o = { front: -1, back: 1, left: -1, right: 1 }[wall], F = o * (u ? w : d), P = (t, y, e = 0) => (u ? V(F + o * e, y, t) : V(t, y, F + o * e)),
        trim = (a, b, x, z, c = '#f4ead6') => L.push({ k: 'board', a, b, w: x, h: z, c, role: 'trim', wall, hard: 0.3 });
      for (const [p, q, lo, hi, door] of open[wall]) {
        for (const t of [p, q]) trim(P(t, lo + (door ? 0 : 0.02)), P(t, hi), ...(u ? [0.36, 0.12] : [0.12, 0.36]));
        trim(P(p - 0.12, hi), P(q + 0.12, hi), 0.38, 0.11);
        if (door) {
          // open, against the wall inside
          for (let i = 0; i < 4; i++) trim(V(p + 0.06, 0.04, -d + 0.3 + i * 0.22), V(p + 0.06, 1.86, -d + 0.3 + i * 0.22), 0.07, 0.215, '#c23a22');
          for (const y of [0.45, 1.5]) trim(V(p + 0.11, y, -d + 0.22), V(p + 0.11, y, -d + 1.06), 0.04, 0.13, '#30373d');
          continue;
        }
        trim(P(p - 0.12, lo), P(q + 0.12, lo), 0.38, 0.1);
        const m = (p + q) / 2, y = (lo + hi) / 2;
        trim(P(m, lo), P(m, hi), 0.06, 0.06);
        trim(P(p, y), P(q, y), 0.06, 0.06);
        for (const s of [-1, 1]) L.push({ k: 'glass', mat: 'glass', a: P(m + s * 0.32 - 0.29, y), b: P(m + s * 0.32 + 0.29, y), w: 0.03, h: hi - lo - 0.06, c: '#ffe2a0', role: 'trim', wall });
        if (wall === 'front') for (const s of [-1, 1]) for (const e of [-1, 1]) trim(P(m + s * 0.95 + e * 0.11, lo, 0.2), P(m + s * 0.95 + e * 0.11, hi, 0.2), 0.21, 0.05, '#2f6f8f');
      }
    }
    // inside
    for (let i = 0; i < 20; i++) L.push({ k: 'board', a: V(-w + 0.1, -0.012, -d + 0.14 + i * 0.238), b: V(w - 0.1, -0.012, -d + 0.14 + i * 0.238), w: 0.23, h: 0.06, c: ['#8f5b31', '#9c673b', '#845230'][i % 3], role: 'floor' });
    for (const [x, z] of [[1, -1], [2.1, -1], [1, -0.2], [2.1, -0.2]]) L.push({ k: 'board', a: V(x, 0.02, z), b: V(x, 0.48, z), w: 0.1, h: 0.1, c: WOOD[2], role: 'leg', hard: 0.3 });
    for (let i = 0; i < 4; i++) L.push({ k: 'board', a: V(0.85, 0.52, -1 + i * 0.27), b: V(2.25, 0.52, -1 + i * 0.27), w: 0.26, h: 0.07, c: '#b57b45', role: 'top', hard: 0.3 });
    L.push({ k: 'board', a: V(-2.9, 0.2, 1.5), b: V(-0.9, 0.2, 1.5), w: 1, h: 0.38, c: '#f0dcb4', role: 'bed', hard: 0.7 }, { k: 'board', a: V(-2.3, 0.44, 1.5), b: V(-0.88, 0.44, 1.5), w: 1.04, h: 0.1, c: '#3f6fa8', role: 'bed', hard: 0.3 });
    // a footing of stones, and a step
    for (const [half, at] of [[w, t => [t, -d]], [w, t => [t, d]], [d, t => [-w, t]], [d, t => [w, t]]]) for (let i = 0, n = round((half * 2 + 0.4) / 0.5); i < n; i++) { const t = -half - 0.2 + i * 0.5, [x0, z0] = at(t), [x1, z1] = at(t + 0.49); L.push({ k: 'stone', mat: 'stone', a: V(x0, -0.11, z0), b: V(x1, -0.11, z1), w: 0.44, h: 0.22, c: STONE[(i * 3) & 3], role: 'floor' }); }
    L.push({ k: 'board', a: V(-2, -0.02, -d - 0.5), b: V(-0.5, -0.02, -d - 0.5), w: 0.5, h: 0.12, c: '#8f5b31', role: 'floor' });
    return L;
  };
  return Object.assign(f, { half: { front: w, back: w, left: d, right: d }, rows, mat });
}
// A wall of packed snow with a slot to shoot through: 6 blocks wide, 4 high
export function battleWall(mat = 'snow') {
  const f = () => {
    const L = [], B = 0.6;
    for (let r = 0; r < 4; r++) {
      const C = r === 2 ? [[-1.8, -1.2], [-1.2, -0.6], [0.6, 1.2], [1.2, 1.8]] : r % 2 ? [[-1.8, -1.5], [-1.5, -0.9], [-0.9, -0.3], [-0.3, 0.3], [0.3, 0.9], [0.9, 1.5], [1.5, 1.8]] : Array.from({ length: 6 }, (_, i) => [-1.8 + i * B, -1.2 + i * B]);
      for (const [p, q] of C) L.push({ k: 'block', mat, role: 'wall', wall: 'front', row: r, a: V(p, 0.3 + r * B, 0), b: V(q, 0.3 + r * B, 0), w: 0.52, h: B, fat: 0.02, c: TINT[mat][abs(round(p * 7) + r) % 3] });
    }
    return L;
  };
  return Object.assign(f, { rows: 4 });
}

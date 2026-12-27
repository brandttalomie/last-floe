// The look of the place: painted floors, walls and snow, soft shading where things meet, and lamps that light what is near them.
// Everything here is drawn once when the game loads, so it costs next to nothing while playing.
import { Texture, Colour } from './three-names.js';
import { ROOMS, PROPS, SITES, PIPES, DOORS, TABLE, LARDER, POND, DEPOT } from './rules.js';
const TAU = Math.PI * 2;
let seed = 7;
const R = (a = 1, b = 0) => b + (a - b) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pickOf = L => L[(R() * L.length) | 0];

// ---- colour helpers ------------------------------------------------------------------------------------------------------
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const css = (c, a = 1) => `rgba(${c.map(v => Math.max(0, Math.min(255, v | 0))).join()},${a})`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const vary = (c, k) => c.map(v => v * (1 + k));
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.round(w), height: Math.round(h) });
export const toTexture = (c, aniso = 4) => {
  const t = new Texture(c);
  t.colorSpace = 'srgb';
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
};
// a line drawn by hand: it wobbles, and swells in the middle
const stroke = (g, x1, y1, x2, y2, w, col, wob = 1) => {
  const mx = (x1 + x2) / 2 + R(wob, -wob),
    my = (y1 + y2) / 2 + R(wob, -wob);
  g.strokeStyle = col;
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo(mx, my, x2, y2);
  g.stroke();
};
const blob = (g, x, y, rx, ry, col0, col1) => {
  g.save();
  g.translate(x, y);
  g.scale(rx, ry);
  const q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  q.addColorStop(0, col0);
  q.addColorStop(1, col1);
  g.fillStyle = q;
  g.fillRect(-1, -1, 2, 2);
  g.restore();
};

// ---- floors --------------------------------------------------------------------------------------------------------------
const S = 72; // dots a metre
// kind, base colour, second colour
const LOOK = [
  ['plank', '#a86a3c'], ['tile', '#a9d3df', '#e9f5f6'], ['plank', '#4f7d84'], ['plank', '#8576b4'], ['plank', '#d8929c'], ['plank', '#94664a'],
  ['tile', '#f3e6cb', '#d2664b'], ['plate', '#8a5f50'], ['plank', '#bf9250'], ['plank', '#6797ae'], ['ice', '#a5d9ec'], ['tile', '#5fb0ae', '#86c9c2'],
  ['plate', '#a9814f'], ['slab', '#8fb06a'], ['plank', '#7c5a40'], ['none', '#46325e'], ['plank', '#7d5b36'], ['ice', '#6fa6e6'],
];
const RUGS = {
  0: [[9.2, 12.6, 2, 1.4, '#a63d2f', '#f0b85e', '#fff1d6']],
  2: [[24, 10, 1.7, 1.2, '#17505c', '#59b7b3', '#f3e0b8']],
  3: [[34.4, 10.4, 2, 1.3, '#5b4d95', '#a99be0', '#fff1d6']],
  5: [[TABLE.x + 30, TABLE.z + 25.5, 3.05, 3.05, '#b5402c', '#f0a04a', '#fff1d6']],
  8: [[50.8, 10.6, 1.75, 1.75, '#7c4a1c', '#ffd685', '#fff5dc']],
  6: [[23, 27.4, 1.75, 1.5, '#2c6f8a', '#8fd0dd', '#fff1d6']],
};
function planks(g, W, H, base) {
  const row = 0.46 * S;
  for (let y = 0, k = 0; y < H; y += row, k++) {
    let x = -R(2.4 * S);
    while (x < W) {
      const L = R(3.4, 1.7) * S,
        c = vary(mix(base, pickOf([[255, 214, 150], [90, 60, 70], base]), 0.09), R(0.1, -0.12));
      g.fillStyle = css(c);
      g.fillRect(x, y, L, row);
      // grain
      for (let i = 0; i < 9; i++) {
        const gy = y + R(row - 4, 4);
        stroke(g, x + R(L * 0.3), gy, x + L - R(L * 0.3), gy + R(3, -3), R(2.4, 0.8), css(vary(c, i % 3 ? -0.22 : 0.2), 0.34), 3);
      }
      if (R() < 0.35) {
        const kx = x + R(L * 0.8, L * 0.2),
          ky = y + row / 2;
        for (let r = 7; r > 1; r -= 2.4) {
          g.strokeStyle = css(vary(c, -0.38), 0.5);
          g.lineWidth = 1.4;
          g.beginPath();
          g.ellipse(kx, ky, r * 1.7, r, 0, 0, TAU);
          g.stroke();
        }
      }
      // lit upper edge, dark seam, nails
      stroke(g, x, y + 3, x + L, y + 3, 2.4, css(vary(c, 0.3), 0.5), 1);
      stroke(g, x + L, y, x + L, y + row, 2.6, css(vary(base, -0.62), 0.85), 0.6);
      for (const nx of [x + 7, x + L - 8]) for (const ny of [y + 10, y + row - 8]) {
        g.fillStyle = css(vary(base, -0.6), 0.75);
        g.beginPath();
        g.arc(nx, ny, 1.9, 0, TAU);
        g.fill();
      }
      x += L;
    }
    stroke(g, 0, y, W, y, 3.2, css(vary(base, -0.62), 0.9), 1.2);
  }
}
function tiles(g, W, H, a, b) {
  const s = 0.72 * S;
  g.fillStyle = css(vary(a, -0.32));
  g.fillRect(0, 0, W, H);
  for (let y = 0, j = 0; y < H; y += s, j++)
    for (let x = 0, i = 0; x < W; x += s, i++) {
      const c = vary((i + j) % 2 ? a : b, R(0.05, -0.07));
      g.fillStyle = css(c);
      g.beginPath();
      g.roundRect(x + 1.8, y + 1.8, s - 3.6, s - 3.6, 6);
      g.fill();
      stroke(g, x + 6, y + 5, x + s - 8, y + 5, 2.6, css(vary(c, 0.2), 0.75), 1);
      stroke(g, x + 6, y + s - 5, x + s - 6, y + s - 5, 2.4, css(vary(c, -0.25), 0.5), 1);
      if (R() < 0.3) blob(g, x + s * R(0.8, 0.2), y + s * R(0.8, 0.2), s * 0.3, s * 0.22, css(vary(c, -0.2), 0.35), css(c, 0));
      if (R() < 0.06) {
        const q = [x + R(s), y + 4];
        for (let k = 0; k < 4; k++) {
          const n = [q[0] + R(12, -12), q[1] + s / 4.4];
          stroke(g, ...q, ...n, 1.6, css(vary(a, -0.55), 0.8), 2);
          [q[0], q[1]] = n;
        }
      }
    }
}
function plates(g, W, H, base) {
  const s = 1.7 * S;
  for (let y = 0, j = 0; y < H; y += s, j++)
    for (let x = -((j % 2) * s) / 2; x < W; x += s) {
      const c = vary(base, R(0.07, -0.09));
      g.fillStyle = css(c);
      g.fillRect(x, y, s, s);
      g.lineCap = 'round';
      for (let v = 11; v < s - 6; v += 17) for (let u = 11 + ((v / 17) & 1) * 8; u < s - 8; u += 17) {
        const d = ((u / 17) | 0) % 2 ? 1 : -1;
        stroke(g, x + u - 3, y + v - 3 * d, x + u + 3, y + v + 3 * d, 2.8, css(vary(c, 0.2), 0.5), 0.2);
      }
      stroke(g, x, y + 2, x + s, y + 2, 3, css(vary(c, 0.32), 0.65), 1);
      stroke(g, x + s, y, x + s, y + s, 3.4, css(vary(base, -0.6), 0.9), 0.8);
      stroke(g, x, y + s, x + s, y + s, 3.4, css(vary(base, -0.6), 0.9), 0.8);
      for (const [u, v] of [[10, 10], [s - 11, 10], [10, s - 11], [s - 11, s - 11]]) {
        g.fillStyle = css(vary(base, -0.45));
        g.beginPath();
        g.arc(x + u, y + v, 4.4, 0, TAU);
        g.fill();
        g.fillStyle = css(vary(base, 0.45));
        g.beginPath();
        g.arc(x + u - 1, y + v - 1.2, 2.4, 0, TAU);
        g.fill();
      }
      if (R() < 0.6) blob(g, x + R(s), y + R(s), s * 0.4, s * 0.28, 'rgba(60,32,24,.32)', 'rgba(60,32,24,0)');
    }
}
function iceFloor(g, W, H, base) {
  g.fillStyle = css(base);
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 34; i++) blob(g, R(W), R(H), R(110, 30), R(70, 20), css(vary(base, R(0.3, -0.24)), 0.45), css(base, 0));
  cracks(g, W, H, 9, 0.75);
}
function cracks(g, W, H, n, a) {
  for (let i = 0; i < n; i++) {
    let x = R(W),
      y = R(H),
      d = R(TAU);
    for (let k = 0; k < 7; k++) {
      const l = R(46, 16),
        nx = x + Math.cos(d) * l,
        ny = y + Math.sin(d) * l;
      stroke(g, x, y + 1.6, nx, ny + 1.6, 3.4 - k * 0.3, `rgba(40,110,160,${a * 0.35})`, 3);
      stroke(g, x, y, nx, ny, 2.3 - k * 0.25, `rgba(255,255,255,${a})`, 3);
      [x, y] = [nx, ny];
      d += R(0.8, -0.8);
    }
  }
}
function slabs(g, W, H, base) {
  g.fillStyle = css(vary(base, -0.36));
  g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 0.78 * S) {
    let x = -R(40);
    while (x < W) {
      const w = R(1.3, 0.7) * S,
        c = vary(mix(base, [205, 205, 170], 0.3), R(0.09, -0.1));
      g.fillStyle = css(c);
      g.beginPath();
      g.roundRect(x + 3, y + 3, w - 6, 0.78 * S - 6, 13);
      g.fill();
      stroke(g, x + 13, y + 7, x + w - 14, y + 7, 3, css(vary(c, 0.2), 0.7), 2);
      for (let k = 0; k < 3; k++) blob(g, x + R(w), y + R(50), 16, 9, css(vary(c, -0.2), 0.4), css(c, 0));
      x += w;
    }
  }
  for (let i = 0; i < 150; i++) {
    const x = R(W),
      y = R(H);
    stroke(g, x, y, x + R(6, -6), y - R(11, 5), 2.2, pickOf(['#5d9a45', '#7fbb58', '#48803a']), 1);
  }
}
function rug(g, x, y, rx, ry, a, b, c) {
  g.save();
  g.translate(x, y);
  blob(g, 3, 7, rx * 1.1, ry * 1.12, 'rgba(24,14,40,.5)', 'rgba(24,14,40,0)');
  for (let i = 0; i < 84; i++) {
    const t = (i / 84) * TAU;
    stroke(g, Math.cos(t) * rx * 0.97, Math.sin(t) * ry * 0.97, Math.cos(t + R(0.02, -0.02)) * (rx + 9), Math.sin(t) * (ry + 9), 3, c, 1);
  }
  const ringOf = (k, col) => {
    g.fillStyle = col;
    g.beginPath();
    g.ellipse(0, 0, rx * k, ry * k, 0, 0, TAU);
    g.fill();
  };
  const A = rgb(a);
  ringOf(1, a);
  ringOf(0.9, c);
  ringOf(0.86, a);
  // a zigzag, a ring of diamonds
  g.strokeStyle = b;
  g.lineWidth = Math.max(4, rx * 0.045);
  g.lineJoin = 'round';
  g.beginPath();
  for (let i = 0; i <= 64; i++) {
    const t = (i / 64) * TAU,
      k = i % 2 ? 0.81 : 0.7;
    g[i ? 'lineTo' : 'moveTo'](Math.cos(t) * rx * k, Math.sin(t) * ry * k);
  }
  g.stroke();
  ringOf(0.62, b);
  ringOf(0.58, css(vary(A, -0.12)));
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * TAU,
      q = rx * 0.055;
    g.fillStyle = i % 2 ? c : b;
    g.beginPath();
    const cx = Math.cos(t) * rx * 0.46,
      cy = Math.sin(t) * ry * 0.46;
    g.moveTo(cx, cy - q * 1.5);
    g.lineTo(cx + q, cy);
    g.lineTo(cx, cy + q * 1.5);
    g.lineTo(cx - q, cy);
    g.fill();
  }
  ringOf(0.3, c);
  ringOf(0.25, a);
  // the weave
  g.globalAlpha = 0.13;
  for (let i = 0; i < 46; i++) {
    const v = -ry + (i / 46) * ry * 2,
      h = rx * Math.sqrt(Math.max(0, 1 - (v / ry) ** 2));
    stroke(g, -h, v, h, v, 1.8, i % 2 ? '#fff' : '#200', 1);
  }
  g.restore();
}
const solids = [
  ...PROPS.filter(p => p[0] !== 'turbine').map(p => [p[1], p[2], p[3]]),
  ...SITES.map(s => [s.x, s.z, 0.72]),
  ...PIPES.map(p => [p.x, p.z, 0.86]),
  [TABLE.x, TABLE.z, 1.5],
  [LARDER.x, LARDER.z, 0.8],
  [DEPOT.x, DEPOT.z, 0.8],
];
export function floorOf(i) {
  seed = 91 + i * 137;
  const r = ROOMS[i],
    W = r.w * S,
    H = r.d * S,
    c = canvas(W, H),
    g = c.getContext('2d'),
    [kind, a, b] = LOOK[i],
    A = rgb(a);
  g.lineCap = 'round';
  if (kind === 'plank') planks(g, W, H, A);
  else if (kind === 'tile') tiles(g, W, H, A, rgb(b));
  else if (kind === 'plate') plates(g, W, H, A);
  else if (kind === 'ice') iceFloor(g, W, H, A);
  else if (kind === 'slab') slabs(g, W, H, A);
  else ((g.fillStyle = a), g.fillRect(0, 0, W, H));
  const at = (x, z) => [(x - r.x) * S, (z - r.z) * S];
  if (i === 4)
    // straw round the nests
    for (const z of [15.4, 18.2, 21]) {
      const [x, y] = at(20.1 - 30, z - 25.5);
      blob(g, x, y, 92, 84, 'rgba(120,70,20,.55)', 'rgba(120,70,20,0)');
      for (let k = 0; k < 210; k++) {
        const t = R(TAU),
          q = R(76, 18),
          e = t + R(1.6, -1.6);
        stroke(g, x + Math.cos(t) * q, y + Math.sin(t) * q * 0.92, x + Math.cos(t) * q + Math.cos(e) * 21, y + Math.sin(t) * q * 0.92 + Math.sin(e) * 21, R(3.6, 1.8), pickOf(['#f3cf6e', '#dba93f', '#ffe39a', '#b98529']), 4);
      }
    }
  if (i === 12)
    // tyre marks and an oil stain
    for (const z of [40.6, 41.5]) {
      const [, y] = at(0, z - 25.5);
      for (let x = 20; x < W - 20; x += 13) stroke(g, x, y - 6, x + 7, y + 6, 4, 'rgba(40,24,18,.4)', 1);
    }
  for (const [x, z, rx, rz, a, b, c] of RUGS[i] || []) rug(g, ...at(x - 30, z - 25.5), rx * S, rz * S, a, b, c);
  if (i === 8) {
    const [x, y] = at(50.8 - 30, 10.6 - 25.5);
    for (let k = 0; k < 8; k++) {
      const t = (k * TAU) / 8 - Math.PI / 2,
        l = k % 2 ? 44 : 78;
      for (const s of [-1, 1]) {
        g.fillStyle = s > 0 ? '#8a2f1f' : k % 2 ? '#e79a4a' : '#e2452f';
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(t + s * 0.39) * 19, y + Math.sin(t + s * 0.39) * 19);
        g.lineTo(x + Math.cos(t) * l, y + Math.sin(t) * l);
        g.fill();
      }
    }
  }
  // soft shade: along the walls, deepest under the back one, and under everything that stands here
  g.globalCompositeOperation = 'multiply';
  const edge = (x0, y0, x1, y1, w, h, x, y, k) => {
    const q = g.createLinearGradient(x0, y0, x1, y1);
    q.addColorStop(0, `rgba(48,30,78,${k})`);
    q.addColorStop(0.35, `rgba(48,30,78,${k * 0.42})`);
    q.addColorStop(1, 'rgba(48,30,78,0)');
    g.fillStyle = q;
    g.fillRect(x, y, w, h);
  };
  edge(0, 0, 0, 1.5 * S, W, 1.5 * S, 0, 0, 0.72);
  edge(0, H, 0, H - 0.8 * S, W, 0.8 * S, 0, H - 0.8 * S, 0.5);
  edge(0, 0, 1.1 * S, 0, 1.1 * S, H, 0, 0, 0.58);
  edge(W, 0, W - 1.1 * S, 0, 1.1 * S, H, W - 1.1 * S, 0, 0.58);
  for (const [x, z, q] of solids)
    if (x > r.x && x < r.x + r.w && z > r.z && z < r.z + r.d) {
      const [u, v] = at(x, z);
      blob(g, u + 5, v + 9, q * S * 1.75, q * S * 1.6, 'rgba(40,24,70,.8)', 'rgba(40,24,70,0)');
    }
  // lamplight in the middle
  g.globalCompositeOperation = 'soft-light';
  blob(g, W / 2, H * 0.52, W * 0.62, H * 0.68, 'rgba(255,236,190,.75)', 'rgba(255,220,160,0)');
  g.globalCompositeOperation = 'source-over';
  return toTexture(c, 8);
}

// ---- the back walls: boards, a rail, a skirting, and here and there a window on the dusk ---------------------------------
const PAPER = ['#a5523c', '#3f8ea6', '#2b6a72', '#6a5aa6', '#c46a7c', '#1f7d86', '#d08b3c', '#7a4638', '#2f6f9a', '#37708c', '#5aa0c4', '#1c8f95', '#a56a2c', '#5b8f4a', '#5d4634', '#7a3f8a', '#6a4a28', '#4a74b8'];
const PANES = { 0: [8.9], 3: [31.5], 4: [22.9, 26], 6: [26.4], 7: [33.4], 8: [54.2], 9: [45.4], 11: [20.8], 12: [41], 13: [9.6] };
export function wallOf(i, x0, w) {
  seed = 517 + i * 71 + ((x0 * 10) | 0);
  const s = 88,
    W = w * s,
    H = 1.7 * s,
    c = canvas(W, H),
    g = c.getContext('2d'),
    base = rgb(PAPER[i]),
    low = mix(base, [40, 26, 40], 0.34);
  g.lineCap = 'round';
  g.fillStyle = css(base);
  g.fillRect(0, 0, W, H);
  // brushed paper with a small motif
  for (let k = 0; k < w * 26; k++) {
    const x = R(W),
      y = R(H);
    stroke(g, x, y, x + R(26, -26), y + R(5, -5), R(7, 3), css(vary(base, R(0.16, -0.16)), 0.3), 3);
  }
  for (let x = 20, a = 0; x < W; x += 38, a++)
    for (let y = 18 + (a % 2) * 17; y < H * 0.6; y += 34) {
      g.fillStyle = css(vary(base, 0.36), 0.55);
      g.beginPath();
      g.arc(x, y, 3.4, 0, TAU);
      g.fill();
    }
  // boards up to the rail
  const rail = H * 0.62;
  for (let x = 0; x < W; x += 31) {
    const k = vary(low, R(0.12, -0.1));
    g.fillStyle = css(k);
    g.fillRect(x, rail, 31, H - rail);
    stroke(g, x + 2.5, rail, x + 2.5, H, 2, css(vary(k, 0.4), 0.6), 0.6);
    stroke(g, x, rail, x, H, 2.6, css(vary(low, -0.6)), 0.6);
  }
  g.fillStyle = '#f3dfb6';
  g.fillRect(0, rail - 7, W, 11);
  stroke(g, 0, rail + 5, W, rail + 5, 3, 'rgba(30,16,30,.6)', 1);
  g.fillStyle = css(vary(low, -0.35));
  g.fillRect(0, H - 13, W, 13);
  for (const px of PANES[i] || []) {
    const x = (px - 30 - x0) * s,
      y = H * 0.3,
      q = 37;
    if (x < q + 8 || x > W - q - 8) continue;
    g.fillStyle = 'rgba(20,10,30,.4)';
    g.beginPath();
    g.arc(x + 3, y + 5, q + 7, 0, TAU);
    g.fill();
    g.fillStyle = '#f3dfb6';
    g.beginPath();
    g.arc(x, y, q + 6, 0, TAU);
    g.fill();
    g.save();
    g.beginPath();
    g.arc(x, y, q, 0, TAU);
    g.clip();
    const k = g.createLinearGradient(0, y - q, 0, y + q);
    k.addColorStop(0, '#4a4f9c');
    k.addColorStop(0.55, '#f08a6a');
    k.addColorStop(0.75, '#ffd08a');
    g.fillStyle = k;
    g.fillRect(x - q, y - q, q * 2, q * 2);
    g.fillStyle = '#dfe9f7';
    g.beginPath();
    g.moveTo(x - q, y + q);
    g.lineTo(x - q, y + 14);
    g.lineTo(x - 14, y - 3);
    g.lineTo(x + 3, y + 13);
    g.lineTo(x + 18, y + 4);
    g.lineTo(x + q, y + 19);
    g.lineTo(x + q, y + q);
    g.fill();
    g.restore();
    stroke(g, x, y - q, x, y + q, 5, '#f3dfb6', 0.5);
    stroke(g, x - q, y, x + q, y, 5, '#f3dfb6', 0.5);
    g.strokeStyle = '#1c1430';
    g.lineWidth = 2.4;
    g.beginPath();
    g.arc(x, y, q + 7, 0, TAU);
    g.stroke();
  }
  // dark in the corners and along the floor, lamplight on the upper half
  g.globalCompositeOperation = 'multiply';
  const d = g.createLinearGradient(0, 0, 0, H);
  d.addColorStop(0, 'rgba(60,40,90,.35)');
  d.addColorStop(0.3, 'rgba(60,40,90,0)');
  d.addColorStop(0.7, 'rgba(60,40,90,.1)');
  d.addColorStop(1, 'rgba(50,30,80,.62)');
  g.fillStyle = d;
  g.fillRect(0, 0, W, H);
  return toTexture(c, 4);
}

// ---- the snow: one big painting of the whole island ------------------------------------------------------------------------
export const ISLE = { w: 66, d: 52 };
const WAYS = [[[40.4, 10], [47, 10.4]], [[37.9, 28], [43.8, 27.2]], [[22.4, 30.3], [22, 35.8]], [[13.4, 29.6], [22, 31.6]], [[44.6, 34.2], [45, 38.2]], [[14.4, 14], [16.6, 13.7]], [[14.3, 18.7], [16.8, 18.6]], [[38.4, 27.6], [40, 35], [44.6, 37.8]], [[16.9, 14], [16.6, 22], [14.8, 30]], [[40.5, 10.4], [40.6, 20], [39, 27.4]], [[13.6, 30.5], [12.4, 36]]];
export function snowMap(px, shore) {
  seed = 4242;
  const s = px,
    W = ISLE.w * s,
    H = ISLE.d * s,
    c = canvas(W, H),
    g = c.getContext('2d'),
    X = x => (x + ISLE.w / 2) * s,
    Z = z => (z + ISLE.d / 2) * s;
  g.lineCap = g.lineJoin = 'round';
  g.fillStyle = '#edf3fb';
  g.fillRect(0, 0, W, H);
  // big soft drifts, blue in the hollows
  for (let i = 0; i < 260; i++) blob(g, R(W), R(H), R(6, 2) * s, R(2.6, 0.9) * s, pickOf(['rgba(190,208,240,.5)', 'rgba(205,198,238,.42)', 'rgba(255,255,255,.75)', 'rgba(255,246,232,.6)']), 'rgba(237,243,251,0)');
  // wind ripples
  for (let i = 0; i < 900; i++) {
    const x = R(W),
      z = R(H),
      l = R(2.2, 0.6) * s,
      b = R(0.24, 0.1) * s;
    g.lineWidth = R(0.07, 0.03) * s;
    g.strokeStyle = i % 2 ? 'rgba(150,176,222,.2)' : 'rgba(255,255,255,.7)';
    g.beginPath();
    g.moveTo(x, z);
    g.bezierCurveTo(x + l * 0.3, z - b, x + l * 0.6, z + b, x + l, z - b * 0.3);
    g.stroke();
  }
  // trodden ways. No prints painted here: prints on the snow are evidence, and only real ones may show
  for (const L of WAYS)
    for (let i = 1; i < L.length; i++) {
      const [x1, z1] = L[i - 1],
        [x2, z2] = L[i],
        n = Math.hypot(x2 - x1, z2 - z1) / 0.5;
      for (let k = 0; k <= n; k++)
        blob(g, X(x1 - 30 + ((x2 - x1) * k) / n + R(0.4, -0.4)), Z(z1 - 25.5 + ((z2 - z1) * k) / n + R(0.4, -0.4)), R(1.7, 1.1) * s, R(1.5, 1) * s, 'rgba(150,166,212,.17)', 'rgba(150,166,212,0)');
    }
  // shade where the buildings stand, and a bank of swept snow outside it
  for (const r of ROOMS) {
    g.save();
    g.shadowColor = 'rgba(70,72,140,.75)';
    g.shadowBlur = 1.5 * s;
    g.fillStyle = '#8f9cc8';
    g.fillRect(X(r.x), Z(r.z), r.w * s, r.d * s);
    g.restore();
  }
  for (const [x, z, q] of solids) blob(g, X(x) + 0.08 * s, Z(z) + 0.14 * s, q * 1.6 * s, q * 1.5 * s, 'rgba(86,90,160,.62)', 'rgba(86,90,160,0)');
  // melted round the fires
  for (const f of SITES) if (f.k === 'fire') blob(g, X(f.x), Z(f.z), 1.9 * s, 1.7 * s, 'rgba(104,92,104,.6)', 'rgba(170,176,205,0)');
  // the pond
  {
    const x = X(POND.x),
      z = Z(POND.z),
      rx = POND.rx * s,
      rz = POND.rz * s;
    g.save();
    g.shadowColor = 'rgba(90,110,180,.8)';
    g.shadowBlur = 0.35 * s;
    g.fillStyle = '#fff';
    g.beginPath();
    g.ellipse(x, z, rx + 0.3 * s, rz + 0.3 * s, 0, 0, TAU);
    g.fill();
    g.restore();
    g.save();
    g.beginPath();
    g.ellipse(x, z, rx, rz, 0, 0, TAU);
    g.clip();
    const q = g.createRadialGradient(x, z, 0, x, z, rx);
    q.addColorStop(0, '#2c7fb4');
    q.addColorStop(0.6, '#55a9d2');
    q.addColorStop(1, '#a8dcf0');
    g.fillStyle = q;
    g.fillRect(x - rx, z - rz, rx * 2, rz * 2);
    // the sky in it
    for (let i = 0; i < 9; i++) blob(g, x + R(rx, -rx), z + R(rz, -rz), R(1.3, 0.5) * s, R(0.35, 0.12) * s, pickOf(['rgba(255,214,170,.6)', 'rgba(255,255,255,.55)', 'rgba(20,80,140,.4)']), 'rgba(120,190,225,0)');
    g.translate(x, z);
    for (let k = 0; k < 9; k++) {
      let a = (k * TAU) / 9 + R(0.3),
        u = 0.1 * s * Math.cos(a),
        v = 0.1 * s * Math.sin(a);
      for (let j = 0; j < 5; j++) {
        const l = R(0.6, 0.25) * s,
          nu = u + Math.cos(a) * l,
          nv = v + Math.sin(a) * l * 0.8;
        stroke(g, u, v + 0.03 * s, nu, nv + 0.03 * s, 0.07 * s, 'rgba(16,70,130,.4)', 2);
        stroke(g, u, v, nu, nv, (0.07 - j * 0.01) * s, 'rgba(255,255,255,.92)', 2);
        if (R() < 0.5) stroke(g, nu, nv, nu + Math.cos(a + 1) * l * 0.6, nv + Math.sin(a + 1) * l * 0.5, 0.03 * s, 'rgba(255,255,255,.8)', 1);
        [u, v] = [nu, nv];
        a += R(0.5, -0.5);
      }
    }
    for (let i = 0; i < 12; i++) stroke(g, R(rx, -rx), R(rz, -rz), R(rx, -rx), R(rz, -rz), 0.02 * s, 'rgba(255,255,255,.4)', 0.8 * s);
    g.restore();
  }
  // the shore turns to blue ice
  const e = canvas(W / 4, H / 4),
    f = e.getContext('2d'),
    D = f.createImageData(e.width, e.height);
  for (let j = 0; j < e.height; j++)
    for (let i = 0; i < e.width; i++) {
      const x = (i / e.width - 0.5) * ISLE.w,
        z = (j / e.height - 0.5) * ISLE.d,
        q = shore(x, z) + Math.sin(x * 1.3 + z) * 0.008 + Math.sin(z * 2.1 - x * 0.7) * 0.007,
        t = Math.max(0, Math.min(1, (q - 0.86) / 0.1)),
        k = (j * e.width + i) * 4;
      D.data[k] = 120;
      D.data[k + 1] = 196;
      D.data[k + 2] = 230;
      D.data[k + 3] = (t > 0.62 ? 1 : t > 0.3 ? 0.62 : t * 1.3) * 215;
    }
  f.putImageData(D, 0, 0);
  g.imageSmoothingQuality = 'high';
  g.drawImage(e, 0, 0, W, H);
  return toTexture(c, 8);
}

// ---- the painter's touch on every surface: brush marks, dark feet, boards on the walls, and lamplight that falls off ---------
export const GLOW = { p: { value: new Float32Array(24) }, c: { value: new Float32Array(18) } };
export function brushed(mat, kind = 'thing') {
  mat.defines = { ...mat.defines, ['PAINT_' + kind.toUpperCase()]: '' };
  mat.customProgramCacheKey = () => 'paint-' + kind;
  mat.onBeforeCompile = s => {
    s.uniforms.uGP = GLOW.p;
    s.uniforms.uGC = GLOW.c;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPw, vPn;').replace(
      '#include <project_vertex>',
      `#include <project_vertex>
      vec4 pw = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
      pw = instanceMatrix * pw;
      #endif
      vPw = (modelMatrix * pw).xyz; vPn = mat3(modelMatrix) * objectNormal;`,
    );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
      varying vec3 vPw, vPn; uniform vec4 uGP[6]; uniform vec3 uGC[6];
      float ph(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
      float pn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(ph(i), ph(i + vec2(1., 0.)), f.x), mix(ph(i + vec2(0., 1.)), ph(i + 1.), f.x), f.y); }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
      {
        vec3 q = normalize(vPn); vec3 k = diffuseColor.rgb;
        float flatness = abs(q.y);
        #ifdef PAINT_THING
        vec2 uv = flatness > .6 ? vPw.xz : vec2(abs(q.x) > abs(q.z) ? vPw.z : vPw.x, vPw.y);
        float pale = smoothstep(.62, .8, min(k.r, min(k.g, k.b)));
        // wide strokes with a crisp edge, and thin ones over them
        float wide = smoothstep(.38, .62, pn(uv * vec2(1.5, 5.) + 7.3)), thin = pn(uv * vec2(5., 27.));
        vec3 dry = k * (1. + (wide - .5) * .2 + (thin - .5) * .24);
        vec3 snow = mix(k, vec3(.60, .69, .90), .42 * smoothstep(.45, .7, pn(uv * vec2(.7, 1.1) + 3.)) * (.5 + .5 * thin));
        k = mix(dry, snow, pale);
        // boards on the station's own walls
        float side = 1. - smoothstep(.4, .6, flatness);
        float outer = 1. - smoothstep(.0, .05, distance(diffuseColor.rgb, vec3(.0049, .1144, .1470))), inner = 1. - smoothstep(.0, .05, distance(diffuseColor.rgb, vec3(.0116, .2747, .3005)));
        float b1 = fract(vPw.y / .34), b2 = fract((abs(q.x) > abs(q.z) ? vPw.z : vPw.x) / .42);
        k *= 1. - side * outer * (.55 * (1. - smoothstep(.0, .13, b1)) - .28 * smoothstep(.84, .95, b1));
        k *= 1. - side * inner * .5 * (1. - smoothstep(.0, .09, b2));
        // feet in the dark, tops in the light
        k *= mix(vec3(1.), mix(vec3(.50, .44, .62), vec3(1.), smoothstep(.02, .75, vPw.y)), side * step(.0, vPw.y));
        k *= 1. + .10 * smoothstep(.7, .95, q.y) * (1. - pale);
        diffuseColor.rgb = k;
        #endif
        #ifdef PAINT_SNOW
        float g1 = pn(vPw.xz * 5.5), g2 = pn(vPw.xz * vec2(17., 21.));
        k *= vec3(.80, .835, .90) * (.955 + .06 * g1 + .045 * g2);
        diffuseColor.rgb = k;
        #endif
      }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
      {
        vec3 lamp = vec3(0.);
        for (int i = 0; i < 6; i++) { float d = distance(vPw.xz, uGP[i].xy) / uGP[i].z; float f = max(0., 1. - d * d); lamp += uGC[i] * f * f * uGP[i].w; }
        totalEmissiveRadiance += diffuseColor.rgb * lamp;
        #ifdef PAINT_SNOW
        vec2 cell = floor(vPw.xz * 26.); float h = ph(cell); vec3 vd = normalize(vViewPosition);
        totalEmissiveRadiance += vec3(.9, .95, 1.) * step(.985, h) * smoothstep(.72, 1., fract(h * 91. + dot(vd, vec3(3., 7., 5.)) * 3.)) * (1. - smoothstep(.10, .38, length(fract(vPw.xz * 26.) - .5)));
        #endif
      }`,
      );
  };
  return mat;
}
// lamps: [x, z, reach, strength, colour]. The six that matter most right now.
const tint = {};
export function setGlow(L) {
  for (let i = 0; i < 6; i++) {
    const l = L[i];
    if (!l) {
      GLOW.p.value[i * 4 + 2] = 1;
      GLOW.p.value[i * 4 + 3] = 0;
      continue;
    }
    GLOW.p.value.set([l[0], l[1], l[2], l[3]], i * 4);
    const q = (tint[l[4]] ||= new Colour(l[4]));
    GLOW.c.value.set([q.r, q.g, q.b], i * 3);
  }
}
// a box with its edges rubbed off, so they catch the light
export function chamfer(Geometry, Attr, w, h, d) {
  const b = Math.min(0.055, Math.min(w, h, d) * 0.22),
    P = [],
    N = [],
    I = [],
    H = [w / 2, h / 2, d / 2],
    id = {};
  for (let a = 0; a < 3; a++)
    for (const s of [-1, 1])
      for (const u of [-1, 1])
        for (const v of [-1, 1]) {
          const p = [0, 0, 0],
            n = [0, 0, 0],
            B = (a + 1) % 3,
            C = (a + 2) % 3;
          p[a] = s * H[a];
          p[B] = u * (H[B] - b);
          p[C] = v * (H[C] - b);
          n[a] = s;
          const q = [0, 0, 0];
          q[a] = s;
          q[B] = u;
          q[C] = v;
          id[a + ':' + q] = P.length / 3;
          P.push(...p);
          N.push(...n);
        }
  const tri = (i, j, k) => {
    // wind it so that it faces out
    const g = t => [P[t * 3], P[t * 3 + 1], P[t * 3 + 2]],
      [A, B, C] = [g(i), g(j), g(k)],
      e = B.map((v, t) => v - A[t]),
      f = C.map((v, t) => v - A[t]),
      n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    n[0] * (A[0] + B[0] + C[0]) + n[1] * (A[1] + B[1] + C[1]) + n[2] * (A[2] + B[2] + C[2]) > 0 ? I.push(i, j, k) : I.push(i, k, j);
  };
  for (let a = 0; a < 3; a++) {
    const B = (a + 1) % 3,
      C = (a + 2) % 3,
      at = (k, x, y, z) => {
        const q = [0, 0, 0];
        q[a] = x;
        q[B] = y;
        q[C] = z;
        return id[k + ':' + q];
      };
    for (const s of [-1, 1]) {
      tri(at(a, s, -1, -1), at(a, s, 1, -1), at(a, s, 1, 1));
      tri(at(a, s, -1, -1), at(a, s, 1, 1), at(a, s, -1, 1));
      // the edge between this side and the next, running along C
      for (const u of [-1, 1]) {
        tri(at(a, s, u, -1), at(a, s, u, 1), at(B, s, u, 1));
        tri(at(a, s, u, -1), at(B, s, u, 1), at(B, s, u, -1));
      }
    }
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri(id['0:' + [x, y, z]], id['1:' + [x, y, z]], id['2:' + [x, y, z]]);
  const g = new Geometry();
  g.setAttribute('position', new Attr(new Float32Array(P), 3));
  g.setAttribute('normal', new Attr(new Float32Array(N), 3));
  g.setIndex(I);
  return g;
}

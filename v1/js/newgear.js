// New gear for Pen Island, built the same way as the gear in penguin.js: painted shapes in the owner's color, one mesh each.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { COLORS } from './config.js';
const PI = Math.PI,
  V = (x, y, z) => new T.Vector3(x, y, z);
const sm = (a, b, x) => {
  x = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
export function warp(g, fn) {
  const p = g.attributes.position,
    v = V(0, 0, 0);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    fn(v);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
export function bench(ci) {
  const parts = [],
    c0 = new T.Color();
  const add = (g, col, x = 0, y = 0, z = 0) => {
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
    g.translate(x, y, z);
    const p = g.attributes.position,
      a = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      if (typeof col === 'function') col(c0, p.getX(i), p.getY(i), p.getZ(i));
      else c0.set(col);
      c0.toArray(a, i * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    for (const k in g.attributes) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    parts.push(g);
  };
  const M = new T.Color(COLORS[ci]),
    W = new T.Color('#f4f1ea'),
    mix = (o, k) => M.clone().lerp(new T.Color(o), k);
  return {
    parts,
    add,
    M,
    W,
    mix,
    deep: mix('#05070c', 0.45),
    light: mix('#ffffff', 0.4),
    gold: '#d9a336',
    ball: (r, a = 20, b = 14) => new T.SphereGeometry(r, a, b),
    dome: (r, sy, a = 32, b = 18) => new T.SphereGeometry(r, a, b, 0, 2 * PI, 0, PI / 2).scale(1, sy, 1),
    tor: (r, t, n = 40) => new T.TorusGeometry(r, t, 12, n).rotateX(PI / 2),
    tube: (pts, r0, r1 = r0, n = 24, m = 9) => {
      const c = new T.CatmullRomCurve3(pts.map(p => V(...p))),
        g = new T.TubeGeometry(c, n, 1, m),
        p = g.attributes.position;
      for (let i = 0; i <= n; i++) {
        const o = c.getPointAt(i / n),
          r = r0 + (r1 - r0) * (i / n);
        for (let j = 0; j <= m; j++) {
          const q = i * (m + 1) + j;
          p.setXYZ(q, o.x + (p.getX(q) - o.x) * r, o.y + (p.getY(q) - o.y) * r, o.z + (p.getZ(q) - o.z) * r);
        }
      }
      return g;
    },
    fuzz: (r, sx = 1, sy = 1, sz = 1) =>
      warp(new T.SphereGeometry(r, 26, 20), v => {
        const x = v.x / r,
          y = v.y / r,
          z = v.z / r,
          k = 1 + 0.07 * Math.sin(x * 13 + 1) * Math.sin(y * 14) * Math.sin(z * 12 + 2) + 0.05 * Math.sin(x * 25 + z * 21 + y * 17);
        v.set(v.x * k * sx, v.y * k * sy, v.z * k * sz);
      }),
    done: () => mergeGeometries(parts),
  };
}
// ---- hats, in the head's own space: y .25 is the brow, the face looks along +z ---------------------
export const HAT_IDS = ['cone', 'trapper', 'frog', 'freeze', 'pan', 'igloo', 'antlers', 'octo', 'knight', 'space'];
export const SOFT = ['trapper', 'frog'];
export function newHat(id, ci) {
  const { add, M, W, mix, deep, light, gold, ball, dome, tor, tube, fuzz, done } = bench(ci),
    Z = 0.03;
  if (id === 'cone') {
    add(new RoundedBoxGeometry(0.42, 0.034, 0.42, 3, 0.015), mix('#14161a', 0.75), 0, 0.29, Z);
    add(new T.CylinderGeometry(0.028, 0.165, 0.44, 34, 40), (c, x, y) => c.copy((y > 0.42 && y < 0.5) || (y > 0.58 && y < 0.63) ? W : M), 0, 0.52, Z);
    add(tor(0.026, 0.008, 24), deep, 0, 0.74, Z);
  }
  if (id === 'trapper') {
    const hide = mix('#5a3a22', 0.35);
    add(dome(0.205, 0.92), hide, 0, 0.245, Z);
    add(
      warp(fuzz(0.1, 1.9, 0.62, 0.42), v => {
        const a = v.x / 0.205,
          q = 0.2 + v.z;
        v.x = Math.sin(a) * q;
        v.z = Math.cos(a) * q;
      }),
      W,
      0,
      0.292,
      Z,
    );
    for (const s of [-1, 1]) {
      add(fuzz(0.1, 0.42, 1.55, 0.95), W, s * 0.206, 0.14, Z - 0.035);
      add(ball(0.09).scale(0.4, 1.5, 0.85), hide, s * 0.226, 0.16, Z - 0.035);
      add(
        tube(
          [
            [s * 0.225, 0.02, Z - 0.03],
            [s * 0.235, -0.06, Z],
            [s * 0.21, -0.13, Z + 0.02],
          ],
          0.008,
        ),
        hide,
      );
    }
    add(fuzz(0.1, 1.7, 1, 0.5), W, 0, 0.2, Z - 0.175);
  }
  if (id === 'frog') {
    add(dome(0.212, 0.98), M, 0, 0.235, Z);
    add(tor(0.203, 0.024), deep, 0, 0.24, Z);
    for (const s of [-1, 1]) {
      add(ball(0.07), M, s * 0.105, 0.43, Z + 0.055);
      add(ball(0.053), W, s * 0.112, 0.442, Z + 0.09);
      add(ball(0.03), '#101317', s * 0.115, 0.446, Z + 0.121);
      add(ball(0.011), '#ffffff', s * 0.108, 0.46, Z + 0.146);
      add(ball(0.026).scale(1, 0.65, 0.5), '#ff8fa3', s * 0.135, 0.312, Z + 0.152);
    }
    const mouth = [];
    for (let i = 0; i <= 8; i++) {
      const a = -0.55 + (i / 8) * 1.1,
        y = 0.335 + 0.03 * (a / 0.55) ** 2,
        r = 0.212 * Math.sqrt(1 - ((y - 0.235) / 0.208) ** 2) + 0.004;
      mouth.push([Math.sin(a) * r, y, Z + Math.cos(a) * r]);
    }
    add(tube(mouth, 0.009), '#12241a');
  }
  if (id === 'freeze') {
    add(
      warp(new T.SphereGeometry(0.215, 48, 26, 0, 2 * PI, 0, PI * 0.55), v => {
        const a = Math.atan2(v.z, v.x),
          k = Math.max(0, 0.1 - v.y) / 0.1;
        v.y -= k * (0.03 * Math.sin(a * 5) + 0.018 * Math.sin(a * 9 + 1));
        const f = 1 + 0.02 * Math.sin(v.y * 40 + a * 3);
        v.x *= f;
        v.z *= f;
      }),
      (c, x, y) => c.copy(M).lerp(W, 0.25),
      0,
      0.265,
      Z,
    );
    add(tor(0.142, 0.017), '#b8792f', 0, 0.475, Z);
    add(
      warp(new T.ConeGeometry(0.15, 0.4, 72, 46), v => {}),
      (c, x, y, z) => {
        const a = Math.atan2(z - Z, x) / (2 * PI),
          g1 = Math.abs(((((a * 12 + y * 11) % 1) + 1) % 1) - 0.5),
          g2 = Math.abs(((((a * 12 - y * 11) % 1) + 1) % 1) - 0.5);
        c.set('#e0a65a').lerp(new T.Color('#9c5f22'), Math.max(sm(0.38, 0.47, g1), sm(0.38, 0.47, g2)));
      },
      0.0,
      0.675,
      Z,
    );
    const dots = ['#ffd23f', '#ff5fa2', '#4fd1ff', '#ffffff', '#7be05a'];
    for (let n = 0; n < 26; n++) {
      const a = n * 2.4,
        y = 0.05 + (((n * 7) % 26) / 26) * 0.1,
        r = Math.sqrt(0.215 ** 2 - y * y) + 0.003;
      if (Math.sin(a) > 0.2 && y < 0.07) continue;
      add(new T.CapsuleGeometry(0.0065, 0.022, 3, 6).rotateZ(n), dots[n % 5], Math.cos(a) * r, 0.265 + y, Z + Math.sin(a) * r);
    }
  }
  if (id === 'pan') {
    const steel = mix('#1b1e23', 0.55);
    add(new T.CylinderGeometry(0.25, 0.215, 0.022, 44), steel, 0, 0.335, Z);
    add(new T.CylinderGeometry(0.275, 0.245, 0.06, 44, 1, true), M, 0, 0.362, Z);
    add(tor(0.275, 0.011, 48), M, 0, 0.392, Z);
    add(new T.CylinderGeometry(0.268, 0.238, 0.056, 44, 1, true).scale(-1, 1, 1), steel, 0, 0.363, Z);
    add(new RoundedBoxGeometry(0.055, 0.028, 0.34, 3, 0.013).rotateX(0.16), steel, 0, 0.405, Z - 0.405);
    add(
      warp(new T.SphereGeometry(0.2, 60, 16), v => {
        const a = Math.atan2(v.z, v.x),
          k = 1 + 0.1 * Math.sin(a * 3 + 0.6) + 0.06 * Math.sin(a * 5 + 2);
        v.set(v.x * k, v.y * 0.13, v.z * k);
      }),
      '#fffdf6',
      0,
      0.368,
      Z,
    );
    add(ball(0.082, 28, 18).scale(1, 0.72, 1), '#ffb515', 0.015, 0.393, Z + 0.015);
    add(ball(0.017).scale(1.4, 0.5, 1), '#fff3c4', -0.012, 0.442, Z + 0.045);
    for (let n = 0; n < 9; n++)
      add(ball(0.0055, 6, 5), '#2a2420', Math.cos(n * 2.4) * (0.1 + 0.008 * n), 0.392, Z + Math.sin(n * 2.4) * (0.1 + 0.006 * n));
  }
  if (id === 'igloo') {
    const seam = new T.Color('#86b4cf'),
      ice = new T.Color('#f2f9fd');
    add(
      dome(0.225, 1.02, 150, 60),
      (c, x, y, z) => {
        const h = (y - 0.265) / 0.23,
          row = h * 4.6,
          a = Math.atan2(z - Z, x) / (2 * PI) + 0.5,
          n = [15, 14, 12, 9, 5][Math.min(4, Math.floor(row))],
          u = a * n + (Math.floor(row) % 2) * 0.5;
        const e = Math.min(Math.abs(row - Math.round(row)) * 1.0, Math.abs(u - Math.round(u)) * 1.0);
        c.copy(ice).lerp(seam, 1 - sm(0.03, 0.1, e));
      },
      0,
      0.265,
      Z,
    );
    add(new T.CylinderGeometry(0.088, 0.088, 0.12, 28, 1, false, -PI / 2, PI).rotateX(-PI / 2).scale(1, 1.15, 1), ice, 0, 0.27, Z + 0.22);
    add(new T.TorusGeometry(0.082, 0.017, 10, 26, PI).scale(1, 1.15, 1), seam, 0, 0.27, Z + 0.28);
    add(new T.CircleGeometry(0.068, 24, 0, PI).scale(1, 1.15, 1), '#0d2334', 0, 0.272, Z + 0.2825);
    add(new T.CylinderGeometry(0.007, 0.007, 0.2, 8), '#7b5a3a', 0, 0.58, Z);
    add(
      warp(new T.BoxGeometry(0.16, 0.095, 0.007, 12, 4, 1), v => {
        v.z += 0.014 * Math.sin((v.x + 0.08) * 40);
        v.y *= 1 - (0.25 * (v.x + 0.08)) / 0.16;
      }),
      M,
      0.085,
      0.63,
      Z,
    );
  }
  if (id === 'antlers') {
    add(new T.TorusGeometry(0.2, 0.02, 10, 40, PI).scale(1, 1, 1.6), M, 0, 0.2, Z);
    const bulbs = ['#ff4b4b', '#ffd23f', '#4fd1ff', '#6fe07a'];
    let q = 0;
    for (const s of [-1, 1]) {
      const main = [
        [s * 0.1, 0.345, Z],
        [s * 0.2, 0.52, Z - 0.02],
        [s * 0.33, 0.62, Z],
        [s * 0.38, 0.78, Z + 0.03],
      ];
      add(tube(main, 0.026, 0.012, 26), '#8a5b34');
      add(
        tube(
          [
            [s * 0.185, 0.5, Z - 0.015],
            [s * 0.16, 0.6, Z + 0.01],
            [s * 0.17, 0.68, Z + 0.03],
          ],
          0.019,
          0.009,
          14,
        ),
        '#8a5b34',
      );
      add(
        tube(
          [
            [s * 0.32, 0.615, Z],
            [s * 0.41, 0.63, Z + 0.02],
            [s * 0.47, 0.69, Z + 0.03],
          ],
          0.017,
          0.009,
          14,
        ),
        '#8a5b34',
      );
      add(
        tube(
          [
            [s * 0.355, 0.69, Z + 0.01],
            [s * 0.3, 0.75, Z + 0.02],
            [s * 0.285, 0.81, Z + 0.03],
          ],
          0.014,
          0.008,
          12,
        ),
        '#8a5b34',
      );
      add(ball(0.035).scale(1, 0.6, 1), M, s * 0.103, 0.375, Z);
      const c = new T.CatmullRomCurve3(main.map(p => V(...p))),
        wire = [];
      for (let i = 0; i <= 40; i++) {
        const p = c.getPointAt(i / 40),
          a = i * 0.75,
          r = 0.028 - i * 0.0003;
        wire.push([p.x + Math.cos(a) * r, p.y + Math.sin(a) * r * 0.5, p.z + Math.sin(a) * r]);
        if (i % 7 === 3) add(ball(0.0205, 12, 10).scale(1, 1.3, 1), bulbs[q++ % 4], p.x + Math.cos(a) * 0.03, p.y - 0.012, p.z + 0.036);
      }
      add(tube(wire, 0.0045, 0.0045, 110, 5), '#1d5a35');
    }
  }
  if (id === 'octo') {
    add(
      warp(ball(0.165, 34, 26), v => {
        v.y *= v.y > 0 ? 1.18 : 0.8;
        const k = 1 - 0.12 * sm(0.02, -0.12, v.y);
        v.x *= k;
        v.z *= k;
      }),
      (c, x, y, z) => c.copy(M).lerp(light, 0.5 * sm(0.5, 0.62, y)),
      0,
      0.46,
      Z,
    );
    for (let n = 0; n < 8; n++) {
      const a = ((n + 0.5) / 8) * 2 * PI,
        X = Math.cos(a),
        S = Math.sin(a),
        up = S > 0.3 ? 0.07 : 0,
        tw = n % 2 ? 0.25 : -0.25,
        P = (r, y, b = 0) => [Math.cos(a + b) * r, y, Z + Math.sin(a + b) * r];
      add(
        tube(
          [
            P(0.07, 0.38),
            P(0.17, 0.365),
            P(0.225, 0.29 + up * 0.7),
            P(0.262, 0.215 + up, tw * 0.5),
            P(0.315, 0.2 + up, tw),
            P(0.335, 0.25 + up, tw * 1.3),
            P(0.3, 0.268 + up, tw * 1.4),
          ],
          0.042,
          0.013,
          30,
          10,
        ),
        M,
      );
      for (let i = 0; i < 4; i++)
        add(ball(0.013 - i * 0.0015, 8, 6), light, ...P(0.235 + i * 0.026, 0.245 + up - i * 0.012 + (i > 2 ? 0.012 : 0), tw * i * 0.25));
    }
    for (const s of [-1, 1]) {
      add(ball(0.044), W, s * 0.064, 0.46, Z + 0.128);
      add(ball(0.023), '#101317', s * 0.066, 0.457, Z + 0.156);
      add(ball(0.008, 8, 6), '#ffffff', s * 0.06, 0.468, Z + 0.176);
    }
    add(new T.TorusGeometry(0.017, 0.007, 8, 18), deep, 0, 0.405, Z + 0.143);
  }
  if (id === 'knight') {
    const steel = mix('#a9b2bb', 0.82),
      dk = mix('#3c444c', 0.8);
    add(dome(0.222, 1.02, 40, 22), steel, 0, 0.235, Z);
    add(tor(0.219, 0.017), gold, 0, 0.24, Z);
    add(warp(new T.SphereGeometry(0.226, 26, 14, PI * 0.72, PI * 1.56 - PI * 0.0, PI * 0.5, PI * 0.26), v => {}).rotateY(PI * 0), steel, 0, 0.245, Z); // neck guard, open at the face
    const vis = new T.SphereGeometry(0.238, 40, 14, PI * 0.12, PI * 0.76, PI * 0.36, PI * 0.2);
    vis.rotateX(-0.72);
    add(vis, dk, 0, 0.255, Z);
    for (let n = -3; n <= 3; n++) {
      const a = n * 0.2;
      add(
        new T.CapsuleGeometry(0.006, 0.035, 3, 6).rotateX(-0.95),
        '#0d1013',
        Math.sin(a) * 0.232,
        0.41 - Math.abs(n) * 0.006,
        Z + Math.cos(a) * 0.182,
      );
    }
    for (const s of [-1, 1]) add(new T.CylinderGeometry(0.027, 0.027, 0.025, 18).rotateZ(PI / 2), gold, s * 0.226, 0.27, Z + 0.01);
    for (let n = 0; n < 11; n++) {
      const k = n / 10,
        a = 1.35 + k * 2.1,
        r = 0.17 + 0.05 * Math.sin(k * PI);
      add(
        fuzz(0.066 * (1 - 0.45 * k), 0.62, 1, 1),
        n % 2 ? M : mix('#fff', 0.14),
        0,
        0.42 + Math.sin(a) * r - 0.02 * k,
        Z - 0.1 + Math.cos(a) * r * 1.35,
      );
    }
    add(new T.CylinderGeometry(0.018, 0.026, 0.06, 12), gold, 0, 0.475, Z - 0.04);
  }
  if (id === 'space') {
    add(tor(0.232, 0.036, 48).scale(1, 0.9, 1), M, 0, 0.0, 0.03);
    add(tor(0.24, 0.016, 48), '#dfe5ea', 0, 0.035, 0.03);
    for (let n = 0; n < 8; n++) add(ball(0.013, 8, 6), '#8b949c', Math.cos(n * 0.785 + 0.4) * 0.268, 0.0, 0.03 + Math.sin(n * 0.785 + 0.4) * 0.268);
    for (const s of [-1, 1])
      (add(new T.CylinderGeometry(0.055, 0.062, 0.05, 24).rotateZ(PI / 2), M, s * 0.34, 0.2, 0.05),
        add(new T.CylinderGeometry(0.034, 0.034, 0.02, 20).rotateZ(PI / 2), '#dfe5ea', s * 0.37, 0.2, 0.05));
    add(
      tube(
        [
          [0.37, 0.22, 0.05],
          [0.395, 0.36, 0.04],
          [0.4, 0.5, 0.03],
        ],
        0.007,
      ),
      '#8b949c',
    );
    add(ball(0.026), '#ff4b3a', 0.4, 0.515, 0.03);
  }
  const g = done();
  if (id === 'pan') g.translate(0, -0.34, -0.0).rotateX(0.5).translate(0, 0.405, 0.0);
  if (id !== 'space') {
    g.translate(0, -0.24, 0)
      .rotateX(-0.13)
      .translate(
        0,
        0.24 + ({ cone: 0.045, trapper: 0.045, frog: 0.045, freeze: 0.02, pan: 0.03, igloo: 0.02, antlers: 0.0, octo: 0.0, knight: 0.035 }[id] || 0),
        -0.008,
      );
  }
  return g;
}
export const bubble = () => new T.SphereGeometry(0.335, 40, 28).scale(1, 0.98, 1.02).translate(0, 0.21, 0.055);
// ---- face, same space as hats: eyes at y .19, beak from y .145 ---------------------------------------
export const FACE_IDS = ['tache', 'carrot', 'goggles', 'monocle'];
export function newFace(id, ci) {
  const { add, M, W, mix, deep, light, gold, ball, tor, tube, done } = bench(ci);
  if (id === 'tache') {
    const hair = mix('#1d120b', 0.72);
    for (const s of [-1, 1])
      for (let n = 0; n < 5; n++) {
        const o = (n - 2) * 0.011;
        add(
          tube(
            [
              [s * 0.008, 0.098 + o * 0.7, 0.236],
              [s * 0.07, 0.088 + o, 0.25],
              [s * 0.135, 0.066 + o * 0.7, 0.222],
              [s * 0.19, 0.085 + o * 0.3, 0.18],
              [s * 0.2, 0.128, 0.17],
              [s * 0.172, 0.14, 0.186],
            ],
            0.0185,
            0.0055,
            26,
            8,
          ),
          hair,
        );
      }
  }
  if (id === 'carrot') {
    add(
      warp(new T.ConeGeometry(0.056, 0.4, 26, 40).rotateX(PI / 2), v => {
        const k = (v.z + 0.2) / 0.4,
          f = 1 + 0.05 * Math.sin(k * 60) * (1 - k);
        v.x *= f;
        v.y = v.y * f + 0.035 * k * k;
        v.x += 0.012 * Math.sin(k * 4);
      }),
      (c, x, y, z) => c.set('#ff7f1e').lerp(new T.Color('#c94f08'), Math.max(0, Math.sin((z - 0.17) * 150)) ** 8 * 0.7),
      0,
      0.142,
      0.385,
    );
  }
  if (id === 'goggles') {
    const band = (r, h, a) => new T.CylinderGeometry(r, r, h, 40, 6, true, -a, 2 * a);
    const bulge = (g, k) =>
      warp(g, v => {
        const f = 1 + k * (1 - (v.y / 0.065) ** 2);
        v.x *= f;
        v.z *= f;
      });
    add(
      bulge(band(0.232, 0.118, 1.2), 0.05),
      (c, x, y, z) =>
        c
          .set('#ff6a2b')
          .lerp(new T.Color('#7a3bff'), sm(0.15, 0.26, y))
          .lerp(new T.Color('#ffd36b'), 0.65 * sm(0.03, 0, Math.abs(x + 0.09 - (y - 0.2) * 0.8))),
      0,
      0.205,
      0.03,
    );
    for (const y of [-0.062, 0.062])
      add(new T.TorusGeometry(0.236, 0.016, 10, 44, 2.44).rotateX(PI / 2).rotateY(-(PI / 2 - 1.22) - 0.0), M, 0, 0.205 + y, 0.03);
    for (const s of [-1, 1]) add(new T.CapsuleGeometry(0.018, 0.11, 4, 10), M, s * 0.222, 0.205, 0.03 + 0.085);
    add(new T.CylinderGeometry(0.221, 0.221, 0.06, 40, 1, true, 1.15, 2 * PI - 2.3), deep, 0, 0.205, 0.03);
    add(new T.CylinderGeometry(0.2225, 0.2225, 0.016, 40, 1, true, 1.15, 2 * PI - 2.3), W, 0, 0.205, 0.03);
  }
  if (id === 'monocle') {
    const s = 1,
      place = g => g.rotateY(s * 0.68).translate(s * 0.13, 0.19, 0.192);
    add(place(new T.TorusGeometry(0.068, 0.012, 12, 40)), gold);
    add(place(new T.TorusGeometry(0.058, 0.004, 8, 40).translate(0, 0, 0.004)), M);
    add(ball(0.014), gold, 0.185, 0.137, 0.15);
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const k = i / 12;
      pts.push([0.185 + 0.035 * Math.sin(k * PI), 0.137 - 0.2 * k - 0.07 * Math.sin(k * PI), 0.155 + 0.02 * k]);
    }
    const c = new T.CatmullRomCurve3(pts.map(p => V(...p)));
    for (let i = 0; i < 30; i++) {
      const p = c.getPointAt(i / 29);
      add(new T.TorusGeometry(0.0095, 0.0035, 6, 10).rotateY(i % 2 ? 1.57 : 0), gold, p.x, p.y, p.z);
    }
  }
  return done();
}
// ---- neck pieces that replace the scarf. front(y) is how far the chest sticks out at that height -----
export const NECK_IDS = ['bowtie', 'medal', 'lei'];
export function newNeck(id, ci, front) {
  const { add, M, W, mix, deep, light, gold, ball, tor, tube, done } = bench(ci);
  if (id === 'bowtie') {
    add(tor(0.222, 0.04, 44).scale(1, 1.25, 1), W, 0, 1.03, 0);
    const z = front(0.99) + 0.045;
    for (const s of [-1, 1])
      add(
        warp(ball(0.1, 26, 18), v => {
          const k = (s * v.x) / 0.1,
            f = 0.42 + 0.58 * sm(-1, 0.75, k);
          v.x *= 1.05;
          v.y *= 0.95 * f;
          v.z *= 0.4 * f;
          v.z += 0.008 * Math.sin(v.y * 95) * sm(0.6, -0.6, k);
        }),
        (c, x, y) => c.copy(Math.hypot(((((x * 24) % 1) + 1) % 1) - 0.5, ((((y * 24) % 1) + 1) % 1) - 0.5) < 0.24 ? W : M),
        s * 0.105,
        1.0,
        z,
      );
    add(ball(0.038).scale(0.9, 1.1, 0.8), deep, 0, 1.0, z + 0.018);
  }
  if (id === 'medal') {
    const y1 = 0.7;
    add(tor(0.222, 0.034, 44).scale(1, 1.35, 1), M, 0, 1.035, 0);
    for (const s of [-1, 1]) {
      const g = new T.BoxGeometry(0.058, 1, 0.012, 2, 14, 1);
      add(
        warp(g, v => {
          const k = 0.5 - v.y,
            y = 1.04 - k * (1.04 - y1),
            off = v.x;
          v.set(s * 0.17 * (1 - k) + off, y, front(y) * Math.cos(Math.min(1, (0.2 * (1 - k)) / 0.3)) + 0.02 + v.z - 0.03 * (1 - k));
        }),
        (c, x, y) => {
          const e = Math.abs(x - s * 0.17 * (1 - (1.04 - y) / (1.04 - y1)));
          c.copy(e < 0.013 ? W : M);
        },
      );
    }
    const z = front(0.62) + 0.035,
      t = -0.05;
    const disc = (r, h, col, dz) => add(new T.CylinderGeometry(r, r, h, 44).rotateX(PI / 2 + t), col, 0, 0.62, z + dz);
    disc(0.115, 0.03, gold, 0);
    add(new T.TorusGeometry(0.108, 0.014, 10, 44).rotateX(t), '#f0c35a', 0, 0.62, z + 0.014);
    add(ball(0.055, 22, 14).scale(1.05, 0.62, 0.32), '#fff0b8', -0.015, 0.62, z + 0.02);
    add(new T.ConeGeometry(0.036, 0.05, 4).rotateZ(PI / 2).scale(1, 1, 0.35), '#fff0b8', 0.052, 0.62, z + 0.02);
    add(ball(0.007, 8, 6), '#6b4708', -0.045, 0.628, z + 0.036);
    add(tor(0.02, 0.007, 18).rotateX(PI / 2), gold, 0, 0.742, z - 0.005);
  }
  if (id === 'lei') {
    const cols = [M, W, light, mix('#ffd23f', 0.75)],
      N = 15;
    for (let ring = 0; ring < 2; ring++)
      for (let n = 0; n < N; n++) {
        const a = ((n + ring * 0.5) / N) * 2 * PI,
          r = 0.235 + ring * 0.035,
          sag = 0.055 * Math.max(0, Math.sin(a)) + ring * 0.055,
          col = cols[(n + ring * 2) % 4],
          P = [];
        const X = Math.cos(a) * r,
          Zz = Math.sin(a) * r,
          q = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), V(Math.cos(a), 0.3 - ring * 0.45, Math.sin(a)).normalize());
        for (let k = 0; k < 5; k++) {
          const b = (k / 5) * 2 * PI + n;
          const g = ball(0.031, 10, 8).scale(1, 0.72, 0.4).translate(0.03, 0, 0).rotateZ(b).applyQuaternion(q);
          add(g, col, X, 1.065 - sag, Zz);
        }
        add(ball(0.014, 8, 6).translate(0, 0, 0.012).applyQuaternion(q), '#ffc531', X, 1.065 - sag, Zz);
      }
  }
  return done();
}
// ---- the shop's scarves: each its own shape. radius(y) is the body's half width, front(y) the chest ---
export const WRAP_IDS = ['stripe', 'dots', 'check', 'zig', 'candy', 'race', 'fair', 'leo'];
export const WOOLLY = ['stripe', 'check', 'zig', 'fair', 'leo'];
export function newWrap(id, ci, front, radius) {
  const { add, M, W, mix, deep, light, ball, tor, tube, fuzz, done } = bench(ci);
  // a strip hanging down the chest from y0 to y1, x0 at the top and x1 at the bottom
  const hang = (x0, x1, y0, y1, w, col, o = {}) => {
    const g = warp(new T.BoxGeometry(1, 1, 1, 8, 40, 1), v => {
      const k = 0.5 - v.y,
        y = y0 + (y1 - y0) * k,
        u = v.x * w * (1 + (o.flare || 0) * k),
        x = x0 + (x1 - x0) * k + u,
        r = radius(y);
      v.set(
        x,
        y,
        front(y) - r + Math.sqrt(Math.max(0.001, r * r - x * x)) + 0.03 + v.z * (o.thick || 0.034) + (o.off || 0) + 0.006 * Math.sin(k * 11 + x * 9),
      );
    });
    add(g, col);
  };
  const fringe = (x, y, w, n, col, len = 0.085) => {
    for (let i = 0; i < n; i++) {
      const X = x + ((i + 0.5) / n - 0.5) * w,
        r = radius(y);
      add(
        new T.CylinderGeometry(0.0085, 0.011, len, 6),
        col,
        X,
        y - len / 2 + 0.008,
        front(y) - r + Math.sqrt(Math.max(0.001, r * r - X * X)) + 0.03,
      );
    }
  };
  if (id === 'stripe') {
    // football scarf: draped open, two long straight ends in fat bars
    const bars = (y, k) => (Math.floor((y - 0.02) / 0.105) % 2 ? W : M);
    add(
      warp(new T.TorusGeometry(0.215, 0.05, 14, 72).rotateX(PI / 2), v => {
        v.y = v.y * 1.7 - 0.03 * Math.max(0, v.z / 0.2);
      }),
      (c, x, y, z) => c.copy(Math.sin(Math.atan2(z, x) * 7) > 0 ? M : W),
      0,
      1.045,
      0,
    );
    for (const s of [-1, 1]) {
      const y1 = s > 0 ? 0.42 : 0.36;
      hang(s * 0.125, s * 0.15, 1.05, y1, 0.165, (c, x, y) => c.copy(bars(y)), { thick: 0.036 });
      fringe(s * 0.15, y1, 0.16, 8, W);
    }
  }
  if (id === 'dots') {
    // cowhand's bandana: a triangle on the chest, knotted behind
    const dot = (c, x, y) => {
      const Y = y / 0.066,
        X = x / 0.076 + (Math.floor(Y) & 1) * 0.5;
      c.copy(Math.hypot(X - Math.floor(X) - 0.5, (Y - Math.floor(Y) - 0.5) * 0.87) < 0.27 ? W : M);
    };
    add(
      warp(new T.TorusGeometry(0.222, 0.036, 14, 60).rotateX(PI / 2), v => {
        const a = Math.atan2(v.z, v.x);
        v.y = v.y * 1.5 + 0.007 * Math.sin(a * 9);
      }),
      M,
      0,
      1.035,
      0,
    );
    const g = warp(new T.PlaneGeometry(2, 1, 60, 56), v => {
      const k = 0.5 - v.y,
        y = 1.045 - 0.4 * k - 0.035 * (1 - k) * (1 - v.x * v.x),
        a = v.x * 1.25 * Math.pow(1 - k, 0.8),
        r = Math.max(0.24, radius(y));
      v.set(Math.sin(a) * r, y, front(y) - radius(y) + Math.cos(a) * r + 0.034 + 0.011 * Math.sin(a * 9) * (1 - k) + 0.02 * k);
    });
    add(g, dot);
    add(
      warp(g.clone(), v => {
        v.z -= 0.012;
      }).scale(1, 1, 1),
      deep,
    );
    add(ball(0.045).scale(1.1, 0.9, 0.8), M, 0, 1.03, -0.25);
    for (const s of [-1, 1])
      add(
        warp(new T.ConeGeometry(0.06, 0.2, 14, 6), v => {
          v.z *= 0.3;
        }).rotateZ(s * 0.75),
        M,
        s * 0.075,
        0.95,
        -0.29,
      );
  }
  if (id === 'check') {
    // plaid snood: one long loop, twice round, big and squashy
    const dark = mix('#0a0c12', 0.62),
      pale = mix('#f7f0df', 0.72);
    const plaid = R0 => (c, x, y, z) => {
      const u = ((Math.atan2(z, x) / (2 * PI)) * 13 + 20) % 1,
        v = (y * 9.5 + 20) % 1,
        a = u < 0.42 ? 1 : 0,
        b = v < 0.42 ? 1 : 0;
      c.copy(a && b ? dark : a || b ? mix('#0a0c12', 0.3) : M);
      if (Math.abs(u - 0.71) < 0.045 || Math.abs(v - 0.71) < 0.05) c.copy(pale);
    };
    const roll = (r, t, y, tilt, sag) =>
      add(
        warp(new T.TorusGeometry(r, t, 26, 150).rotateX(PI / 2), v => {
          const a = Math.atan2(v.z, v.x),
            f = 1 + 0.035 * Math.sin(a * 5 + tilt * 40) + 0.02 * Math.sin(a * 11);
          v.x *= f;
          v.z *= f;
          v.y = v.y * 1.12 + tilt * v.x - sag * Math.max(0, Math.sin(a));
        }),
        plaid(r),
        0,
        y,
        0.012,
      );
    roll(0.222, 0.068, 1.095, 0.1, 0.0);
    roll(0.272, 0.076, 1.0, -0.09, 0.05);
  }
  if (id === 'zig') {
    // poncho: covers the shoulders, comes to a point front and back
    const hem = a => 0.83 - 0.25 * Math.pow(Math.abs(Math.sin(a)), 2.2);
    const at = (a, k) => {
      const top = 1.075,
        y = top + (hem(a) - top) * k,
        r = Math.max(0.205 + 0.03 * k, radius(y) * 1.02 + 0.05 + 0.012 * Math.sin(a * 11) * k);
      return [Math.cos(a) * r, y, Math.sin(a) * r + (Math.sin(a) > 0 ? front(y) - radius(y) : 0) * Math.abs(Math.sin(a))];
    };
    const n = 132,
      m = 40;
    const shell = new T.PlaneGeometry(1, 1, n, m);
    const info = [];
    warp(shell, v => {
      const a = -(v.x + 0.5) * 2 * PI,
        k = 0.5 - v.y,
        q = at(a, k);
      info.push([a, k]);
      v.set(...q);
    });
    let j = 0;
    add(shell, c => {
      const [a, k] = info[j++];
      const z = k * 5.2 + 0.42 * Math.abs((((((a / (2 * PI)) * 18) % 1) + 1) % 1) - 0.5) * 2;
      c.copy([M, W, M, deep, M, W, light][Math.floor(z + 0.2) % 7]);
    });
    add(tor(0.21, 0.034).scale(1, 1.3, 1), deep, 0, 1.075, 0);
    for (let i = 0; i < 76; i++) {
      const a = (i / 76) * 2 * PI,
        q = at(a, 1);
      add(new T.CylinderGeometry(0.007, 0.0095, 0.062, 5), i % 2 ? W : M, q[0], q[1] - 0.026, q[2]);
    }
  }
  if (id === 'candy') {
    // twisted candy rope with two canes hanging off it
    const N = 7,
      ring = s => {
        const L = [];
        for (let i = 0; i <= 160; i++) {
          const a = (i / 160) * 2 * PI,
            b = a * N + s * PI,
            r = 0.232 + 0.031 * Math.cos(b);
          L.push([Math.cos(a) * r, 1.04 + 0.036 * Math.sin(b) - 0.045 * Math.max(0, Math.sin(a)), Math.sin(a) * r]);
        }
        return L;
      };
    add(tube(ring(0), 0.039, 0.039, 220, 10), M);
    add(tube(ring(1), 0.039, 0.039, 220, 10), '#fbf8f1');
    for (const s of [-1, 1]) {
      const y0 = 0.9,
        z = front(0.74) + 0.045,
        pts = [],
        X = s * 0.085;
      pts.push([X + s * 0.012, 0.56, z + 0.012], [X, 0.7, z], [X, 0.82, z - 0.02]);
      for (let i = 1; i <= 7; i++) {
        const a = (i / 7) * PI;
        pts.push([X + s * 0.062 * (1 - Math.cos(a)), 0.83 + 0.07 * Math.sin(a) - (i === 7 ? 0.02 : 0), z - 0.028]);
      }
      const g = tube(pts, 0.029, 0.029, 90, 12),
        col = [];
      for (let i = 0; i <= 90; i++) for (let q = 0; q <= 12; q++) col.push(((i / 90) * 8 + q / 12) % 1 < 0.5 ? 1 : 0);
      let j = 0;
      add(g, c => c.set(col[j++] ? M : '#fbf8f1'));
      for (const [p, i] of [
        [pts[0], 0],
        [pts[pts.length - 1], 1],
      ])
        add(ball(0.029, 12, 10), i ? M : '#fbf8f1', ...p);
      add(
        tube(
          [
            [X + s * 0.03, 1.0, front(0.98) + 0.03],
            [X + s * 0.05, 0.95, z - 0.02],
            [X + s * 0.06, 0.905, z - 0.03],
          ],
          0.008,
        ),
        deep,
      );
    }
  }
  if (id === 'race') {
    // aviator's scarf: tight at the neck, tails always flying in the wind
    add(
      warp(new T.TorusGeometry(0.218, 0.05, 16, 72).rotateX(PI / 2), v => {
        const a = Math.atan2(v.z, v.x);
        v.y = v.y * 1.25 + 0.008 * Math.sin(a * 8);
      }),
      (c, x, y, z) => c.copy(Math.abs(y - 1.04) < 0.017 ? W : M),
      0,
      1.04,
      0,
    );
    add(ball(0.066).scale(0.85, 1, 1), deep, 0.2, 1.03, -0.13);
    for (const [L, up, sp, ph] of [
      [0.62, 0.1, 0.5, 0],
      [0.48, -0.1, 0.66, 2],
    ]) {
      const cols = [],
        g = warp(new T.BoxGeometry(1, 1, 1, 60, 24, 1), v => {
          const k = v.x + 0.5,
            u = v.y,
            w = 0.125 + 0.085 * k,
            wave = 0.075 * k * Math.sin(k * 9 + ph);
          cols.push([k, u]);
          v.set(0.22 + sp * k * 0.75 + wave * 0.9 + v.z * 0.022, 1.03 + up * k + u * w + wave * 0.55, -0.14 - L * k * 0.9 + v.z * 0.012);
        });
      let j = 0;
      add(g, c => {
        const [k, u] = cols[j++];
        c.copy(
          k > 0.86 ? ((Math.floor((k - 0.86) / 0.047) + Math.floor((u + 0.5) * 4)) % 2 ? W : new T.Color('#15181d')) : Math.abs(u) < 0.13 ? W : M,
        );
      });
    }
  }
  if (id === 'fair') {
    // chunky Nordic cowl, snowflakes all round, two pompoms on cords
    const flake = (u, v) => {
      const x = Math.abs(u - 0.5),
        y = Math.abs(v - 0.5),
        a = Math.max(x, y),
        b = Math.min(x, y);
      return (a < 0.42 && (b < 0.055 || Math.abs(x - y) < 0.06)) || (Math.abs(a + b - 0.36) < 0.05 && b > 0.07);
    };
    const pts = [];
    for (let i = 0; i <= 34; i++) {
      const k = i / 34;
      pts.push(new T.Vector2(0.252 + 0.062 * Math.sin(k * PI) + 0.062 * (1 - k) ** 2, 0.885 + 0.285 * k));
    }
    add(
      new T.LatheGeometry(pts, 200),
      (c, x, y, z) => {
        const v = (y - 0.885) / 0.285,
          u = ((Math.atan2(z, x) / (2 * PI)) * 9 + 9.75) % 1;
        const band = v < 0.1 || v > 0.9;
        c.copy(band ? W : (v > 0.14 && v < 0.18) || (v > 0.82 && v < 0.86) ? W : v > 0.2 && v < 0.8 && flake(u, (v - 0.2) / 0.6) ? W : M);
      },
      0,
      0,
      0.012,
    );
    add(tor(0.256, 0.026, 60), W, 0, 1.165, 0.012);
    add(tor(0.314, 0.026, 60), W, 0, 0.89, 0.012);
    for (const [s, y] of [
      [-1, 0.66],
      [1, 0.59],
    ]) {
      const z = front(y) + 0.06;
      add(
        tube(
          [
            [s * 0.03, 0.93, 0.33],
            [s * 0.05, 0.82, front(0.82) + 0.04],
            [s * 0.075, y + 0.05, z],
          ],
          0.011,
        ),
        W,
      );
      add(fuzz(0.072), s > 0 ? W : M, s * 0.078, y, z + 0.012);
    }
  }
  if (id === 'leo') {
    // big fluffy stole with leopard spots, fastened with a gold clasp
    const cream = mix('#e8c48a', 0.45),
      dark = new T.Color('#1d130d'),
      S = [];
    for (let n = 0; n < 72; n++) S.push([((n * 0.7549) % 1) * 2 * PI, ((n * 0.5698 + 0.13) % 1) * 2 * PI, n]);
    const fur = (v, n) =>
      1 + 0.045 * Math.sin(v.x * 95 + n) * Math.sin(v.y * 88) * Math.sin(v.z * 97 + 1) + 0.04 * Math.sin(v.x * 51 + v.y * 63 + v.z * 47);
    const spots = (c, d, ang) => c.copy(d < 0.022 ? mix('#5a3413', 0.6) : d < 0.042 && Math.sin(ang * 2) > -0.7 ? dark : cream);
    const R = 0.275,
      t = 0.093,
      tor0 = new T.TorusGeometry(R, t, 40, 190).rotateX(PI / 2);
    add(
      warp(tor0, v => {
        const f = fur(v, 0),
          a = Math.atan2(v.z, v.x),
          cx = Math.cos(a) * R,
          cz = Math.sin(a) * R;
        v.set(cx + (v.x - cx) * f, v.y * f * 1.08 - 0.06 * Math.max(0, Math.sin(a)), cz + (v.z - cz) * f);
      }),
      (c, x, y, z) => {
        const a = Math.atan2(z, x),
          b = Math.atan2(y - 1.03 + 0.06 * Math.max(0, Math.sin(a)), Math.hypot(x, z) - R);
        let best = 9,
          g = 0;
        for (const [sa, sb, n] of S) {
          let da = a - sa,
            db = b - sb;
          da -= 2 * PI * Math.round(da / (2 * PI));
          db -= 2 * PI * Math.round(db / (2 * PI));
          const d = Math.hypot(da * R, db * t);
          if (d < best) {
            best = d;
            g = Math.atan2(db, da) + n;
          }
        }
        spots(c, best, g);
      },
      0,
      1.03,
      0,
    );
    for (const s of [-1, 1]) {
      const L = s > 0 ? 0.43 : 0.5,
        y0 = 0.96,
        g = warp(new T.SphereGeometry(1, 48, 60), v => {
          const y = y0 - L / 2 + (v.y * L) / 2,
            f = fur(v, s);
          v.set(s * 0.115 + v.x * 0.093 * f, y, front(Math.max(0.3, y)) + 0.012 + v.z * 0.062 * f);
        });
      add(g, (c, x, y) => {
        let best = 9,
          h = 0;
        for (let n = 0; n < 22; n++) {
          const dx = x - s * 0.115 - (((n * 0.7549 + 0.2) % 1) - 0.5) * 0.19,
            dy = y - (y0 - L * ((n * 0.5698 + 0.1) % 1)),
            d = Math.hypot(dx, dy);
          if (d < best) {
            best = d;
            h = Math.atan2(dy, dx) + n;
          }
        }
        spots(c, best, h);
        if (y < y0 - L + 0.075) c.copy(dark);
      });
    }
    add(new T.TorusGeometry(0.036, 0.012, 10, 26), '#e0ac3c', 0, 0.96, 0.372);
  }
  return done();
}
// ---- worn on the back, in the body's own space ----------------------------------------------------
export const BACK_IDS = ['surf', 'balloons', 'guitar', 'key', 'sushi', 'chick'];
export const KEY_AT = [0, 0.64, -0.36];
export function newBack(id, ci, radius) {
  const { add, M, W, mix, deep, light, gold, ball, dome, tor, tube, fuzz, done } = bench(ci);
  const strap = s => {
    const st = new T.TorusGeometry(0.24, 0.02, 8, 26, PI * 1.1).rotateY(PI / 2).rotateX(-0.1);
    add(st, deep, s * 0.2, 0.73, -0.14);
  };
  if (id === 'surf') {
    const g = warp(ball(1, 40, 60), v => {
      const k = v.y,
        w = 0.205 * Math.pow(Math.max(0, 1 - k * k), 0.08) * (1 - 0.12 * k);
      v.set(v.x * w, k * 0.72, v.z * 0.032 + 0.05 * k * k);
    });
    add(
      g.rotateZ(0.22),
      (c, x, y, z) => {
        const u = x * Math.cos(0.22) + (y - 0.72) * Math.sin(0.22),
          h = (y - 0.72) * Math.cos(0.22) - x * Math.sin(0.22);
        c.copy(Math.abs(u) < 0.012 ? deep : (h > 0.36 && h < 0.42) || (h > 0.46 && h < 0.49) ? W : h < -0.3 ? W : M);
      },
      0,
      0.72,
      -0.475,
    );
    add(new T.ConeGeometry(0.07, 0.17, 4).scale(0.16, 1, 1).rotateX(-1.9).rotateZ(0.22), deep, 0.12, 0.2, -0.53);
    add(
      tube(
        [
          [-0.3, 0.92, -0.1],
          [-0.18, 0.95, -0.36],
          [0.0, 0.9, -0.53],
          [0.2, 0.8, -0.38],
          [0.33, 0.72, -0.12],
        ],
        0.017,
      ),
      deep,
    );
    for (const s of [-1, 1]) strap(s);
  }
  if (id === 'balloons') {
    const B = [
      [-0.27, 1.82, -0.5, M, 0.215],
      [0.25, 1.98, -0.56, light, 0.225],
      [0.02, 2.24, -0.42, mix('#05070c', 0.22), 0.21],
    ];
    for (const [x, y, z, col, r] of B) {
      add(
        warp(ball(r, 30, 24), v => {
          const k = Math.max(0, -v.y / r);
          v.x *= 1 - 0.32 * k * k;
          v.z *= 1 - 0.32 * k * k;
          v.y *= 1.16;
        }),
        col,
        x,
        y,
        z,
      );
      add(new T.ConeGeometry(0.026, 0.035, 12), col, x, y - r * 1.2, z);
      add(ball(r * 0.17).scale(0.7, 1.3, 0.3), '#ffffff', x - r * 0.42, y + r * 0.5, z + r * 0.78);
      add(
        tube(
          [
            [x, y - r * 1.2, z],
            [x * 0.75, y - r - 0.3, z + 0.03],
            [x * 0.2, 1.15, -0.46],
            [0, 0.82, -0.4],
          ],
          0.005,
          0.005,
          26,
          5,
        ),
        '#e9eef1',
      );
    }
    add(ball(0.045), gold, 0, 0.8, -0.4);
    for (const s of [-1, 1])
      (strap(s),
        add(
          tube(
            [
              [s * 0.2, 0.86, -0.32],
              [s * 0.1, 0.82, -0.39],
              [0, 0.8, -0.4],
            ],
            0.02,
          ),
          deep,
        ));
  }
  if (id === 'guitar') {
    const s = new T.Shape();
    s.moveTo(0, -0.24);
    s.bezierCurveTo(0.2, -0.26, 0.25, -0.05, 0.13, 0.02);
    s.bezierCurveTo(0.09, 0.06, 0.16, 0.12, 0.17, 0.24);
    s.bezierCurveTo(0.12, 0.2, 0.06, 0.17, 0, 0.17);
    s.bezierCurveTo(-0.06, 0.17, -0.12, 0.2, -0.17, 0.24);
    s.bezierCurveTo(-0.16, 0.12, -0.09, 0.06, -0.13, 0.02);
    s.bezierCurveTo(-0.25, -0.05, -0.2, -0.26, 0, -0.24);
    const P = [],
      ad = (g, c, x = 0, y = 0, z = 0) => {
        g.translate(x, y, z);
        P.push([g, c]);
      };
    ad(
      new T.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 3, curveSegments: 14 }),
      M,
    );
    ad(new RoundedBoxGeometry(0.056, 0.62, 0.032, 2, 0.01), '#3b2416', 0, 0.42, 0.08);
    ad(new RoundedBoxGeometry(0.1, 0.15, 0.03, 2, 0.012), deep, 0, 0.79, 0.075);
    for (const y of [-0.08, 0.0, 0.07]) ad(new RoundedBoxGeometry(0.1, 0.026, 0.016, 2, 0.006), '#14161a', 0, y, 0.07);
    ad(new RoundedBoxGeometry(0.12, 0.024, 0.026, 2, 0.008), '#dfe5ea', 0, -0.145, 0.074);
    for (let i = 0; i < 7; i++) ad(new T.BoxGeometry(0.056, 0.006, 0.004), '#d9c48a', 0, 0.26 + i * 0.062, 0.098);
    for (let i = 0; i < 4; i++) ad(new T.CylinderGeometry(0.0022, 0.0022, 0.88, 4), '#ffffff', (i - 1.5) * 0.012, 0.29, 0.1);
    for (const q of [-1, 1]) for (let i = 0; i < 3; i++) ad(ball(0.014, 8, 6), '#dfe5ea', q * 0.063, 0.745 + i * 0.045, 0.075);
    for (const [g, c] of P) {
      g.rotateY(PI).rotateZ(-0.7).translate(-0.07, 0.56, -0.41);
      add(g, c);
    }
    add(
      tube(
        [
          [-0.22, 0.44, -0.42],
          [-0.4, 0.62, -0.12],
          [-0.3, 0.82, 0.24],
          [0.02, 0.98, 0.29],
          [0.24, 1.0, 0.06],
          [0.24, 0.94, -0.3],
          [0.2, 0.86, -0.42],
        ],
        0.018,
        0.018,
        50,
      ),
      W,
    );
  }
  if (id === 'key') {
    add(new T.CylinderGeometry(0.075, 0.095, 0.045, 26).rotateX(PI / 2), M, 0, 0.64, -0.4);
    add(new T.TorusGeometry(0.075, 0.012, 10, 28), gold, 0, 0.64, -0.425);
  }
  if (id === 'sushi') {
    {
      // bend the slab over the back
      const g0 = new T.BoxGeometry(1, 1, 1, 44, 60, 4);
      const g = warp(g0, v => {
        const u = v.x * 2,
          h = v.y * 2,
          t = v.z + 0.5,
          edge = Math.pow(Math.max(0, 1 - Math.abs(u) ** 6), 0.35) * Math.pow(Math.max(0, 1 - Math.abs(h) ** 7), 0.35),
          y = 0.62 + h * 0.52,
          a = u * 1.08,
          r = radius(y) * 0.98 + 0.03 + (1 - t) * 0.13 * (0.25 + 0.75 * edge);
        v.set(Math.sin(a) * r, y, -Math.cos(a) * r - 0.0);
      });
      add(g, (c, x, y, z) => {
        const w = Math.sin((y + 0.55 * Math.abs(x)) * 46);
        c.set('#ff7f4a').lerp(new T.Color('#ffd9c2'), sm(0.72, 0.92, w));
      });
    }
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const y = 0.5 + (i / 12) * 0.2;
      pts.push(new T.Vector2(radius(y), y));
    }
    const nori = new T.LatheGeometry(pts, 72);
    add(
      warp(nori, v => {
        const a = Math.atan2(v.x, -v.z),
          back = sm(1.35, 0.95, Math.abs(a)),
          k = 1 + (0.025 + back * 0.155) / Math.hypot(v.x, v.z);
        v.x *= k;
        v.z = v.z * k + 0.05 * (1 - back);
      }),
      (c, x, y, z) => c.set('#17301f').lerp(new T.Color('#2c5236'), 0.5 + 0.5 * Math.sin(x * 70 + y * 120) * Math.sin(z * 90)),
    );
  }
  if (id === 'chick') {
    const grey = new T.Color('#aab4bd'),
      soft = new T.Color('#c9d1d8');
    add(fuzz(0.2, 0.95, 1.15, 0.85), (c, x, y) => c.copy(grey).lerp(soft, sm(0.6, 0.85, y)), 0, 0.74, -0.47);
    add(
      ball(0.135, 30, 22),
      (c, x, y, z) => {
        const fx = Math.abs(x),
          dz = -(z + 0.49),
          face = dz > 0.03 && y < 1.075 && fx < 0.12 && Math.hypot(fx - 0.05, y - 1.02) < 0.075;
        c.set(face ? '#f3f4f2' : '#22272d');
      },
      0,
      1.02,
      -0.49,
    );
    for (const s of [-1, 1]) {
      add(ball(0.02, 12, 10), '#0c0e11', s * 0.052, 1.035, -0.612);
      add(ball(0.0065, 6, 5), '#ffffff', s * 0.048, 1.043, -0.63);
      add(fuzz(0.07, 0.4, 1.2, 0.8).rotateZ(s * 0.55), grey, s * 0.2, 0.86, -0.47);
    }
    add(new T.ConeGeometry(0.022, 0.055, 12).rotateX(-PI / 2), '#2a2622', 0, 1.005, -0.64);
    add(
      warp(new T.SphereGeometry(0.265, 36, 20, 0, 2 * PI, PI * 0.45, PI * 0.55), v => {
        v.y *= 1.2;
        v.z *= 0.88;
      }),
      M,
      0,
      0.75,
      -0.45,
    );
    add(tor(0.262, 0.022, 44).scale(1, 1, 0.88), light, 0, 0.765, -0.45);
    for (const s of [-1, 1]) strap(s);
  }
  return done();
}
export function keyBow() {
  const { add, gold, ball, done } = bench(0),
    hi = '#f0c35a';
  add(new T.CylinderGeometry(0.024, 0.024, 0.24, 16).rotateX(PI / 2), gold, 0, 0, -0.14);
  for (const s of [-1, 1]) add(new T.TorusGeometry(0.088, 0.03, 12, 34).scale(1, 0.9, 0.8), hi, s * 0.115, 0, -0.29);
  add(ball(0.045), gold, 0, 0, -0.28);
  return done();
}

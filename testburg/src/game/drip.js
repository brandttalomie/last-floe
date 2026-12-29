// The third wave of gear: shoes, and the silliest hats, faces, collars and backpacks. Built like newgear.js: painted shapes in
// the owner's color. Things that move (googly pupils, the traffic light, laser beams, the little driver) are extra pieces,
// added in dripOn() and moved in dripTick().
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { bench, warp } from './newgear.js';
import { stand } from './batch.js';
const { sin, cos, PI, min, max, abs, hypot } = Math,
  V = (x, y, z) => new T.Vector3(x, y, z),
  EYE = 0.68, // how far round the head the eyes sit
  lens = (g, s, out = 0) => g.rotateY(s * EYE).translate(s * (0.127 + out * sin(EYE)), 0.19, 0.188 + out * cos(EYE));

// ---- shoes. One at a time, standing on its own spot, toes along +z. s: which side, -1 or 1 ----------------
export const SHOE_IDS = ['clogs', 'sandals', 'bunny', 'clown', 'heels'];
export function shoe(id, ci, s) {
  const { add, M, W, mix, deep, light, ball, tor, tube, fuzz, done } = bench(ci);
  if (id === 'clogs') {
    add(
      warp(ball(1, 30, 22), v => {
        const z = v.z;
        v.set(v.x * (0.105 + 0.022 * z), v.y > 0 ? v.y * (0.085 + 0.02 * z) : v.y * 0.03, z * 0.19);
      }),
      M,
      0,
      0.032,
      0.07,
    );
    add(new T.CylinderGeometry(0.066, 0.06, 0.05, 24).scale(1, 1, 1.1), deep, 0, 0.095, -0.03);
    add(ball(1).scale(0.121, 0.016, 0.2), light, 0, 0.012, 0.07);
    for (const [x, z] of [
      [-0.05, 0.1],
      [0, 0.1],
      [0.05, 0.1],
      [-0.028, 0.15],
      [0.028, 0.15],
      [0, 0.195],
    ])
      add(ball(0.0125, 10, 8).scale(1, 0.7, 1), deep, x, 0.03 + 0.1 * Math.sqrt(max(0, 1 - ((z - 0.07) / 0.19) ** 2 - (x / 0.12) ** 2)), z);
    add(new T.TorusGeometry(0.088, 0.017, 8, 24, PI).rotateX(-PI / 2 - 0.35).rotateY(0), light, 0, 0.085, -0.045);
    for (const k of [-1, 1]) add(ball(0.02, 10, 8), W, k * 0.09, 0.085, -0.04);
  }
  if (id === 'sandals') {
    // white socks, pulled up with pride
    add(ball(1, 26, 18).scale(0.082, 0.06, 0.16), W, 0, 0.066, 0.07);
    add(new T.CylinderGeometry(0.062, 0.07, 0.1, 24, 6), (c, x, y) => c.copy(y > 0.125 && y < 0.145 ? M : W), 0, 0.11, -0.03);
    add(tor(0.063, 0.012, 26), W, 0, 0.16, -0.03);
    add(new RoundedBoxGeometry(0.2, 0.036, 0.4, 3, 0.017), '#6b4327', 0, 0.018, 0.07);
    for (const z of [0.0, 0.12]) add(new T.TorusGeometry(0.086, 0.021, 8, 26, PI).scale(1, 0.92, 1.5), '#8a5a34', 0, 0.03, z);
    add(new RoundedBoxGeometry(0.03, 0.03, 0.02, 2, 0.005), '#d9b24a', s * 0.075, 0.09, 0.12);
  }
  if (id === 'bunny') {
    const fur = mix('#ffffff', 0.62);
    add(fuzz(0.13, 0.88, 0.62, 1.38), fur, 0, 0.066, 0.08);
    for (const k of [-1, 1]) {
      add(
        ball(1, 14, 18)
          .scale(0.026, 0.1, 0.018)
          .rotateX(-0.7)
          .rotateZ(k * -0.28),
        fur,
        k * 0.045,
        0.185,
        0.125,
      );
      add(
        ball(1, 12, 14)
          .scale(0.014, 0.075, 0.01)
          .rotateX(-0.7)
          .rotateZ(k * -0.28),
        '#ff9db3',
        k * 0.047,
        0.194,
        0.139,
      );
      add(ball(0.0165, 12, 10), '#14161a', k * 0.045, 0.112, 0.2);
      add(ball(0.0055, 8, 6), '#ffffff', k * 0.041, 0.119, 0.2145);
      add(ball(0.02, 10, 8).scale(1, 0.6, 0.5), '#ffc2cf', k * 0.074, 0.083, 0.214);
    }
    add(ball(0.0175, 12, 10).scale(1.2, 0.8, 1), '#ff6f91', 0, 0.09, 0.252);
    add(fuzz(0.05), W, 0, 0.09, -0.12);
  }
  if (id === 'clown') {
    add(
      warp(ball(1, 34, 24), v => {
        const z = v.z,
          k = 0.5 + 0.5 * z;
        v.set(v.x * (0.082 + 0.06 * k * k), v.y > 0 ? v.y * (0.07 + 0.05 * k * k) : v.y * 0.03, z * 0.31);
      }),
      (c, x, y, z) => (z > 0.24 ? c.set('#ffd23f') : c.copy(M)),
      0,
      0.034,
      0.17,
    );
    add(new T.CylinderGeometry(0.07, 0.08, 0.09, 24), M, 0, 0.1, -0.03);
    add(tor(0.07, 0.016, 26), W, 0, 0.148, -0.03);
    add(ball(1).scale(0.15, 0.015, 0.325), '#2a1c18', 0, 0.01, 0.17);
    for (const z of [0.045, 0.09, 0.135])
      add(new T.CapsuleGeometry(0.0085, 0.075, 4, 8).rotateZ(PI / 2 + 0.2 * ((z * 100) % 2 > 1 ? 1 : -1)), W, 0, 0.125 - z * 0.12, z);
    for (const k of [-1, 1])
      add(
        new T.TorusGeometry(0.026, 0.0085, 8, 18)
          .scale(1.3, 0.8, 1)
          .rotateX(-0.5)
          .rotateZ(k * 0.3),
        W,
        k * 0.036,
        0.142,
        0.05,
      );
  }
  if (id === 'heels') {
    const red = '#e0142f';
    // the sole: high at the back, flat at the front
    add(
      warp(new T.BoxGeometry(1, 1, 1, 8, 1, 26), v => {
        const k = v.z + 0.5, // 0 at the heel
          h = 0.135 * (1 - sm(0.12, 0.72, k)),
          w = 0.058 + 0.032 * sin(min(1, k * 1.15) * PI * 0.62) - 0.055 * sm(0.72, 1, k);
        v.set(v.x * 2 * w, h + 0.012 + v.y * 0.022, -0.1 + k * 0.4);
      }),
      '#1c1014',
    );
    add(
      warp(ball(1, 24, 16), v => {
        const z = v.z;
        v.set(v.x * (0.078 - 0.03 * max(0, z)), max(0, v.y) * 0.062, z * 0.11);
      }),
      red,
      0,
      0.018,
      0.2,
    );
    add(
      warp(new T.CylinderGeometry(0.07, 0.068, 0.085, 24, 4, true, PI * 0.42, PI * 1.16), v => {
        v.z *= 1.15;
      }),
      red,
      0,
      0.185,
      -0.03,
    );
    add(ball(1, 16, 10).scale(0.066, 0.02, 0.075), red, 0, 0.148, -0.03);
    add(new T.CylinderGeometry(0.03, 0.0085, 0.14, 14), red, 0, 0.07, -0.085);
    add(new T.TorusGeometry(0.066, 0.009, 8, 26).rotateX(PI / 2 - 0.15), red, 0, 0.225, -0.03);
    add(ball(0.017, 10, 8), '#ffd76a', s * 0.067, 0.226, -0.02);
  }
  return done();
}
const sm = (a, b, x) => {
  x = min(1, max(0, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

// ---- hats, in the head's own space: y .25 is the brow, the face looks along +z ---------------------------
export const HAT2 = ['plunger', 'mullet', 'lights', 'driver'];
export function dripHat(id, ci) {
  const { add, M, W, mix, deep, light, gold, ball, dome, tor, tube, fuzz, done } = bench(ci),
    Z = 0.03;
  if (id === 'plunger') {
    const rub = mix('#c0261d', 0.55);
    add(
      warp(new T.SphereGeometry(1, 36, 20, 0, 2 * PI, 0, PI / 2), v => {
        const r = hypot(v.x, v.z),
          k = 0.196 * (1 + 0.1 * sm(0.75, 1, r));
        v.set(v.x * k, v.y * 0.17 + 0.02 * sin(r * 6), v.z * k);
      }),
      rub,
      0,
      0.29,
      Z,
    );
    add(tor(0.21, 0.022, 44), mix('#7d1510', 0.6), 0, 0.29, Z);
    add(new T.CylinderGeometry(0.045, 0.062, 0.06, 20), rub, 0, 0.48, Z);
    const w = new T.CylinderGeometry(0.021, 0.024, 0.46, 16);
    add(w.rotateZ(-0.1), '#c98f55', 0.022, 0.71, Z);
    add(ball(0.026, 14, 10), '#b47a43', 0.045, 0.94, Z);
  }
  if (id === 'mullet') {
    const hair = new T.Color('#8a5a2b'),
      lock = (c, x, y, z) => c.copy(hair).lerp(new T.Color('#c78d4a'), 0.5 + 0.5 * sin(x * 95 + z * 30));
    // business in the front
    add(
      warp(dome(0.212, 0.86, 44, 20), v => v.multiplyScalar(1 + 0.022 * sin(Math.atan2(v.x, v.z) * 17))),
      lock,
      0,
      0.24,
      Z,
    );
    for (let i = 0; i < 7; i++) {
      const a = (i / 6 - 0.5) * 1.5;
      add(
        new T.ConeGeometry(0.036, 0.13, 10).rotateX(0.9).translate(0, 0.045, 0).rotateY(a),
        lock,
        sin(a) * 0.17,
        0.335 + 0.03 * cos(a * 2),
        Z + cos(a) * 0.15,
      );
    }
    // party in the back: one thick curtain, flicked out at the ends
    add(
      warp(new T.SphereGeometry(1, 60, 34), v => {
        const u = (1 - v.y) / 2,
          r0 = Math.sqrt(max(1e-6, 1 - v.y * v.y)),
          c = v.x / r0,
          s = v.z / r0,
          a = c * (1.28 - 0.42 * u) * min(1, 0.55 + 6 * u),
          q =
            0.206 +
            0.05 * sm(0.3, 0.55, u) +
            0.09 * u * u +
            0.12 * sm(0.72, 1, u) +
            (s > 0 ? 0.045 : 0.0) * min(1, 9 * (1 - u) + 0.3) +
            (s > 0 ? 0.012 * sin(c * 17) : 0),
          y = 0.36 - u * (0.6 + 0.05 * cos(c * 17) - 0.1 * c * c);
        v.set(sin(PI + a) * q, y, Z + cos(PI + a) * q);
      }),
      lock,
    );
    add(tor(0.214, 0.014, 44).scale(1, 1.7, 1), M, 0, 0.292, Z);
  }
  if (id === 'lights') {
    add(new T.CylinderGeometry(0.09, 0.15, 0.05, 24), '#3a3f47', 0, 0.36, Z);
    add(new RoundedBoxGeometry(0.2, 0.52, 0.17, 4, 0.04), mix('#1d2126', 0.75), 0, 0.64, Z);
    for (let i = 0; i < 3; i++) {
      const y = 0.8 - i * 0.16;
      add(new T.CylinderGeometry(0.066, 0.066, 0.02, 24).rotateX(PI / 2), '#0f1114', 0, y, Z + 0.084);
      add(new T.TorusGeometry(0.068, 0.011, 8, 22, PI).scale(1, 1, 4), M, 0, y, Z + 0.112);
      add(ball(1, 18, 12).scale(0.052, 0.052, 0.02), ['#541a18', '#54441a', '#1b4a26'][i], 0, y, Z + 0.094);
    }
  }
  if (id === 'driver') {
    // a little seat and a steering column. The driver is a separate piece, so he can lean into the corners
    add(tor(0.13, 0.03, 34), deep, 0, 0.37, Z);
    add(new T.CylinderGeometry(0.13, 0.16, 0.05, 30), M, 0, 0.35, Z);
    add(new T.CylinderGeometry(0.011, 0.011, 0.2, 10).rotateX(-0.6), '#4b5058', 0, 0.44, Z + 0.17);
  }
  return done();
}
function driver(ci) {
  const { add, M, W, ball, tor, tube, done } = bench(ci);
  add(
    ball(1, 26, 20).scale(0.1, 0.125, 0.095),
    (c, x, y, z) => c.set(z > 0.03 && hypot(x, (y - 0.09) * 0.8) < 0.07 ? '#f6f8fa' : '#1c2026'),
    0,
    0.11,
    0,
  );
  add(ball(0.078, 24, 18), '#1c2026', 0, 0.265, 0);
  for (const s of [-1, 1]) {
    add(ball(0.019, 12, 10), '#ffffff', s * 0.034, 0.278, 0.064);
    add(ball(0.0095, 10, 8), '#0b0c0e', s * 0.034, 0.279, 0.0795);
    add(
      tube(
        [
          [s * 0.095, 0.17, 0.01],
          [s * 0.115, 0.15, 0.07],
          [s * 0.07, 0.15, 0.165],
        ],
        0.026,
        0.017,
        12,
        8,
      ),
      '#1c2026',
    );
    add(ball(1, 12, 8).scale(0.035, 0.016, 0.055), '#f0932b', s * 0.05, 0.0, 0.085);
  }
  add(new T.ConeGeometry(0.019, 0.055, 12).rotateX(PI / 2), '#f0932b', 0, 0.25, 0.095);
  add(tor(0.074, 0.02, 26), M, 0, 0.2, 0);
  // his own cap, worn backwards
  add(new T.SphereGeometry(0.083, 22, 10, 0, 2 * PI, 0, PI / 2), M, 0, 0.283, 0);
  add(ball(1, 14, 8).scale(0.05, 0.01, 0.05), M, 0, 0.285, -0.1);
  return done();
}
function wheel(ci) {
  const { add, M, W, ball, tor, done } = bench(ci);
  add(new T.TorusGeometry(0.075, 0.0135, 10, 30), '#22262c');
  for (const a of [0, 2.09, 4.19]) add(new T.CylinderGeometry(0.008, 0.008, 0.07, 8).translate(0, 0.037, 0).rotateZ(a), '#8d99a6');
  add(ball(0.02, 12, 10), M);
  return done();
}

// ---- faces ---------------------------------------------------------------------------------------------
export const FACE2 = ['clownnose', 'googly', 'cukes', 'dork', 'grill', 'laser'];
export const COVERS = ['shades', 'goggles', 'googly', 'cukes', 'dork']; // these hide the eyes
export function dripFace(id, ci) {
  const { add, M, W, mix, deep, gold, ball, tor, tube, fuzz, done } = bench(ci);
  if (id === 'clownnose') {
    add(ball(0.077, 28, 20), '#ff2f2f', 0, 0.142, 0.325);
    add(ball(0.016, 10, 8).scale(1.3, 0.8, 0.6), '#ffd9d9', -0.027, 0.177, 0.383);
  }
  if (id === 'googly')
    for (const s of [-1, 1]) {
      const r = s < 0 ? 0.092 : 0.076; // never the same size
      add(lens(ball(1, 26, 18).scale(r, r, 0.034), s, 0.012), '#ffffff');
      add(lens(new T.TorusGeometry(r, 0.0065, 8, 34), s, 0.012), '#22262c');
    }
  if (id === 'cukes')
    for (const s of [-1, 1]) {
      const put = (g, x = 0, y = 0, z = 0) => lens(g.translate(x, y, z), s, 0.012);
      add(put(new T.CylinderGeometry(0.08, 0.08, 0.026, 30).rotateX(PI / 2)), '#2f7d32');
      add(put(new T.CylinderGeometry(0.071, 0.071, 0.03, 30).rotateX(PI / 2)), '#c9ec9f');
      add(put(new T.CylinderGeometry(0.043, 0.043, 0.033, 6).rotateX(PI / 2)), '#e4f7c6');
      for (let i = 0; i < 6; i++)
        add(
          put(
            ball(1, 8, 6)
              .scale(0.005, 0.0125, 0.004)
              .translate(0, 0.031, 0)
              .rotateZ((i / 6) * 2 * PI),
            0,
            0,
            0.0165,
          ),
          '#9cc66b',
        );
    }
  if (id === 'dork') {
    // round glasses with a nose, eyebrows and a moustache attached. A perfect disguise
    for (const s of [-1, 1]) {
      add(lens(new T.TorusGeometry(0.07, 0.0135, 10, 32), s, 0.006), '#a86a35');
      add(new T.BoxGeometry(0.012, 0.016, 0.2).rotateY(s * 0.12), '#a86a35', s * 0.205, 0.2, 0.06);
      for (let i = 0; i < 5; i++)
        add(
          lens(
            ball(1, 10, 8)
              .scale(0.024, 0.019, 0.02)
              .translate((i - 2) * 0.026, 0.098 - abs(i - 2) * 0.006, 0.012),
            s,
          ),
          '#7a4a26',
        );
      for (let i = 0; i < 6; i++)
        add(ball(1, 10, 8).scale(0.024, 0.03, 0.02), '#7a4a26', s * (0.012 + i * 0.022), 0.052 - i * 0.004, 0.292 - i * i * 0.0035);
    }
    add(new T.TorusGeometry(0.045, 0.012, 8, 16, PI), '#a86a35', 0, 0.19, 0.236);
    add(ball(1, 22, 16).scale(0.052, 0.062, 0.1), '#ffb39a', 0, 0.137, 0.32);
    for (const s of [-1, 1]) add(ball(0.03, 14, 10), '#ff9f85', s * 0.036, 0.115, 0.335);
  }
  if (id === 'grill') {
    add(
      warp(new T.ConeGeometry(0.066, 0.2, 26, 12).rotateX(PI / 2), v => {
        const k = (v.z + 0.1) / 0.2;
        v.y = v.y * 0.86 - 0.018 * k * k;
      }),
      (c, x, y, z) => c.set('#ffcf40').lerp(new T.Color('#b8860b'), abs(y - 0.138 + 0.01) < 0.0075 ? 0.9 : 0),
      0,
      0.144,
      0.302,
    );
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const k = 0.15 + i * 0.17,
          r = 0.066 * (1 - k);
        add(new T.OctahedronGeometry(0.0145 - i * 0.0015), i % 2 ? '#bdf3ff' : '#ffffff', s * r * 0.92, 0.158 - i * 0.004, 0.202 + k * 0.2);
      }
    add(new T.OctahedronGeometry(0.02), '#ff5470', 0, 0.188, 0.24);
  }
  if (id === 'laser') for (const s of [-1, 1]) add(lens(new T.TorusGeometry(0.058, 0.011, 10, 28), s, 0.01), '#30343c');
  return done();
}

// ---- round the neck ------------------------------------------------------------------------------------
export const NECK2 = ['shame', 'seat'];
export function dripNeck(id, ci) {
  const { add, M, W, mix, deep, ball, tor, tube, done } = bench(ci);
  if (id === 'shame') {
    add(tor(0.23, 0.03, 44), M, 0, 1.0, 0);
    add(tor(0.47, 0.0135, 60), W, 0, 1.4, 0.02);
    for (let i = 0; i < 3; i++) add(new T.BoxGeometry(0.035, 0.05, 0.012).translate(0, 1.07, 0.275).rotateY(PI + (i - 1) * 0.35), M);
  }
  if (id === 'seat') {
    const tilt = g => g.rotateX(0.2);
    add(tilt(warp(new T.TorusGeometry(0.31, 0.075, 14, 54).rotateX(PI / 2), v => ((v.y *= 0.42), (v.z *= v.z > 0 ? 1.2 : 1)))), W, 0, 0.99, 0.02);
    // the lid, up at the back
    add(
      warp(ball(1, 36, 24), v => v.set(v.x * 0.33, v.y * 0.4, v.z * 0.022)).rotateX(-0.16),
      (c, x, y) => c.copy(hypot(x / 0.33, (y - 1.42) / 0.4) > 0.86 ? mix('#ffffff', 0.55) : W),
      0,
      1.42,
      -0.4,
    );
    for (const s of [-1, 1]) add(new T.CylinderGeometry(0.022, 0.022, 0.06, 12).rotateZ(PI / 2), '#aab5c0', s * 0.12, 1.06, -0.32);
  }
  return done();
}

// ---- on the back ---------------------------------------------------------------------------------------
export const BACK2 = ['kickme', 'tp', 'potty'];
const FONT = {
  K: '101,110,100,110,101',
  I: '111,010,010,010,111',
  C: '111,100,100,100,111',
  M: '10001,11011,10101,10001,10001',
  E: '111,100,110,100,111',
};
const lay = g => g.rotateZ(0.09).rotateX(0.1).translate(0, 0.63, -0.455);
function kickMe() {
  // the writing is a piece of its own, or every letter would get an ink outline
  const { add, done } = bench(0);
  ['KICK', 'ME'].forEach((w, row) => {
    const P = 0.0245,
      rows = [...w].map(l => FONT[l].split(',')),
      wide = rows.reduce((n, r) => n + r[0].length + 1, -1);
    let x0 = -wide / 2;
    for (const r of rows) {
      r.forEach((line, y) =>
        [...line].forEach((b, x) => {
          if (b !== '1') return;
          const X = (x0 + x + 0.5) * P; // seen from behind, so it runs the other way
          add(
            lay(new T.BoxGeometry(P * 1.04, P * 1.04, 0.01).translate(-X, 0.155 - row * 0.175 - y * P, 1.1 * X * X - 0.009)),
            row ? '#d8232a' : '#1a1a1a',
          );
        }),
      );
      x0 += r[0].length + 1;
    }
  });
  return done();
}
export function dripBack(id, ci, radius) {
  const { add, M, W, mix, deep, light, ball, tor, tube, done } = bench(ci);
  if (id === 'kickme') {
    // taped on by a friend
    add(lay(warp(new T.BoxGeometry(0.5, 0.4, 0.012, 14, 10, 1), v => (v.z += 1.1 * v.x * v.x))), '#fffdf2');
    add(lay(new T.BoxGeometry(0.13, 0.05, 0.012).rotateZ(-0.3).translate(0, 0.2, 0)), '#e8d48a');
  }
  if (id === 'tp') {
    // the roll, on a belt, and what it has been leaving behind
    add(
      new T.CylinderGeometry(0.115, 0.115, 0.19, 34).rotateZ(PI / 2),
      (c, x, y, z) => c.set(abs(x) > 0.09 && hypot(y - 0.5, z + 0.5) < 0.045 ? '#a9835a' : '#ffffff'),
      0,
      0.5,
      -0.5,
    );
    for (const s of [-1, 1]) add(new T.CylinderGeometry(0.041, 0.041, 0.012, 22).rotateZ(PI / 2), '#a9835a', s * 0.096, 0.5, -0.5);
    add(tor(0.43, 0.02, 50), deep, 0, 0.5, -0.01);
    const N = 60,
      g = new T.PlaneGeometry(1, 1, 6, N),
      p = g.attributes.position,
      c = new T.CatmullRomCurve3([
        V(0, 0.5, -0.617),
        V(0.0, 0.3, -0.625),
        V(0.02, 0.09, -0.65),
        V(0.05, 0.03, -0.78),
        V(-0.03, 0.045, -0.95),
        V(0.07, 0.025, -1.12),
        V(0.0, 0.05, -1.3),
      ]);
    for (let i = 0; i < p.count; i++) {
      const u = 0.5 - p.getY(i),
        o = c.getPoint(u),
        rag = u > 0.99 ? 0.02 * sin(p.getX(i) * 40) : 0;
      p.setXYZ(i, o.x + p.getX(i) * 0.185, o.y + 0.006 * sin(p.getX(i) * 7 + u * 22), o.z + rag);
    }
    g.computeVertexNormals();
    const back = g.clone();
    back.setIndex([...back.index.array].reverse());
    back.computeVertexNormals();
    const sheet = (c, x, y, z) => c.set(abs(((((z * 6.2) % 1) + 1) % 1) - 0.5) < 0.05 && z < -0.7 ? '#c9d3dc' : '#ffffff');
    add(g, sheet);
    add(back, sheet);
  }
  if (id === 'potty') {
    const box = (w, h, d, x, y, z, c, r = 0.02) => add(new RoundedBoxGeometry(w, h, d, 3, r), c, x, y, z);
    box(0.56, 0.94, 0.42, 0, 0.72, -0.58, M, 0.03);
    box(0.6, 0.07, 0.46, 0, 1.2, -0.58, W, 0.03);
    add(ball(1, 26, 12).scale(0.27, 0.07, 0.2), W, 0, 1.23, -0.58);
    box(0.6, 0.06, 0.46, 0, 0.26, -0.58, deep);
    box(0.4, 0.76, 0.03, 0, 0.7, -0.79, light, 0.012);
    box(0.24, 0.07, 0.012, 0, 0.99, -0.808, deep, 0.004);
    box(0.04, 0.1, 0.03, -0.15, 0.66, -0.812, '#8d99a6', 0.01);
    // the moon on the door
    add(new T.CylinderGeometry(0.062, 0.062, 0.012, 28).rotateX(PI / 2), '#ffe08a', 0, 0.84, -0.81);
    add(new T.CylinderGeometry(0.052, 0.052, 0.014, 28).rotateX(PI / 2), light, -0.028, 0.853, -0.812);
    add(new T.CylinderGeometry(0.022, 0.022, 0.2, 12), '#4b5058', 0.2, 1.33, -0.66);
    for (const s of [-1, 1]) add(new T.TorusGeometry(0.24, 0.024, 8, 26, PI * 1.1).rotateY(PI / 2).rotateX(-0.1), deep, s * 0.2, 0.73, -0.14);
  }
  return done();
}

// ---- the pieces that move. p is the parts list from make() in penguin.js -----------------------------------
let kit = null;
const cache = {};
export function dripOn(p, look, ci) {
  kit ||= {
    pupil: (() => {
      const { add, ball, done } = bench(0);
      add(ball(1, 18, 12).scale(1, 1, 0.3), '#0b0c0e');
      add(ball(0.24, 10, 8), '#ffffff', -0.3, 0.35, 0.22);
      return done();
    })(),
    ink: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 }),
    lamps: ['#ff3b30', '#ffc21f', '#38e06b'].map(c => new T.MeshBasicMaterial({ color: c, toneMapped: false })),
    lamp: new T.SphereGeometry(1, 20, 14).scale(0.054, 0.054, 0.03),
    eye: new T.SphereGeometry(1, 20, 14).scale(0.052, 0.052, 0.026),
    beam: new T.CylinderGeometry(0.013, 0.02, 1, 10, 1, true).translate(0, 0.5, 0).rotateX(PI / 2),
    halo: new T.CylinderGeometry(0.034, 0.05, 1, 12, 1, true).translate(0, 0.5, 0).rotateX(PI / 2),
    red: new T.MeshBasicMaterial({ color: '#ff2a1f', toneMapped: false }),
    aura: new T.MeshBasicMaterial({
      color: '#ff4a2a',
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      toneMapped: false,
      blending: T.AdditiveBlending,
    }),
    plastic: new T.MeshStandardMaterial({
      color: '#eefaff',
      transparent: true,
      opacity: 0.36,
      roughness: 0.2,
      side: T.DoubleSide,
      depthWrite: false,
    }),
    cone: new T.CylinderGeometry(0.47, 0.235, 0.4, 48, 1, true).translate(0, 1.2, 0.01),
  };
  const d = {},
    add = (to, g, m, o = {}) => {
      const x = stand(g, m, o);
      to.add(x);
      return x;
    };
  if (look.e === 'googly' && p.spec) d.pupils = [-1, 1].map(s => add(p.spec, kit.pupil, kit.ink));
  if (look.e === 'laser') {
    d.eyes = [-1, 1].map(s => {
      const x = add(p.head, kit.eye, kit.red);
      x.rotation.y = s * EYE;
      x.position.set(s * (0.127 + 0.008 * sin(EYE)), 0.19, 0.188 + 0.008 * cos(EYE));
      return x;
    });
    d.beams = [-1, 1].map(s => {
      const x = new T.Group();
      x.position.set(s * 0.133, 0.19, 0.2);
      x.rotation.y = s * 0.1;
      add(x, kit.beam, kit.red);
      add(x, kit.halo, kit.aura, { order: 5 });
      p.head.add(x);
      return x;
    });
  }
  if (look.h === 'lights' && p.hat) d.lamp = add(p.hat, kit.lamp, kit.lamps[0]);
  if (look.h === 'driver' && p.hat) {
    d.man = new T.Group();
    d.man.position.set(0, 0.37, 0.02);
    p.hat.add(d.man);
    add(d.man, (cache['d' + ci] ||= driver(ci)), kit.ink, { cast: true, mirror: true });
    d.wheel = add(p.hat, (cache['w' + ci] ||= wheel(ci)), kit.ink, { cast: true });
    d.wheel.position.set(0, 0.535, 0.235);
  }
  if (look.x === 'kickme') add(p.torso, (cache.kick ||= kickMe()), kit.ink);
  if (look.p === 'shame') add(p.torso, kit.cone, kit.plastic, { order: 4 });
  return Object.keys(d).length ? d : null;
}
export function dripTick(d, k, t, dt) {
  const v = min(4, hypot(k.x - (d.x ?? k.x), k.z - (d.z ?? k.z)) / max(0.001, dt)),
    turn = max(-6, min(6, (sin(k.yaw - (d.yaw ?? k.yaw)) || 0) / max(0.001, dt)));
  d.x = k.x;
  d.z = k.z;
  d.yaw = k.yaw;
  const T0 = t + (k.seed || 0) * 3;
  if (d.pupils) {
    // they roll about on their own, and rattle when shaken
    d.sh = (d.sh || 0) + (min(1, v * 0.5 + abs(k.sv || 0) * 0.3 + (k.moodT > 0 ? 0.7 : 0)) - (d.sh || 0)) * min(1, dt * 6);
    d.a = (d.a || 0) + dt * (0.7 + 13 * d.sh);
    d.pupils.forEach((x, i) => {
      const s = i ? 1 : -1,
        r = i ? 0.076 : 0.092,
        a = i ? -d.a * 1.27 + 1 : d.a,
        q = r * 0.47,
        u = cos(a) * q,
        w = (d.sh > 0.15 ? sin(a) : -0.55 + 0.45 * sin(a)) * q,
        o = 0.04 - (0.35 * (u * u + w * w)) / r;
      x.scale.setScalar(r * 0.45);
      x.rotation.y = s * EYE;
      x.position.set(s * 0.127 + u * cos(EYE) + s * o * sin(EYE), 0.19 + w, 0.188 - s * u * sin(EYE) + o * cos(EYE));
    });
  }
  if (d.beams) {
    // a short burst every few seconds, and all through a dance
    const c = (T0 % 5.5) / 5.5,
      on = (k.moodT > 0 ? sin(T0 * 9) > -0.2 : c < 0.16) && !(k.doze > 0.5);
    d.on = (d.on || 0) + ((on ? 1 : 0) - (d.on || 0)) * min(1, dt * 22);
    for (const b of d.beams) {
      b.visible = d.on > 0.04;
      b.scale.set(1 + 0.25 * sin(t * 60), 1 + 0.25 * sin(t * 60), 1.15 * d.on);
    }
    for (const e of d.eyes) e.scale.setScalar(1 + 0.12 * sin(T0 * 7) + 0.25 * d.on);
  }
  if (d.lamp) {
    const c = T0 % 7,
      i = c < 3 ? 0 : c < 6 ? 2 : 1; // red, green, amber
    d.lamp.mat = kit.lamps[i];
    d.lamp.position.set(0, 0.8 - i * 0.16, 0.03 + 0.099);
  }
  if (d.man) {
    d.lean = (d.lean || 0) + (max(-0.5, min(0.5, turn * 0.16)) - (d.lean || 0)) * min(1, dt * 7);
    const idle = 0.16 * sin(T0 * 1.7);
    d.man.rotation.set(0.03 * sin(T0 * 11) * min(1, v), 0.5 * idle, -d.lean - idle * 0.4);
    d.man.position.y = 0.37 + 0.02 * abs(sin(T0 * 10)) * min(1, v);
    d.wheel.rotation.set(-0.6, 0, (d.lean * 2.4 + idle * 2.6) * -1);
  }
}

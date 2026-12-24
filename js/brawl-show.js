// What frames a Flipper Games match: the vote for a map before it, the replay of a knockout, and the podium at the end.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { stand, track3 } from './batch.js';
import { paint, M } from './brawl-kit.js';
import { SPOTS } from './brawl-lands.js';
const { sin, cos, min, max, hypot, atan2, PI } = Math;
export const PLACES = Object.keys(SPOTS);
// ---- the vote --------------------------------------------------------------------------------------------------------------------
// tally: { choice: votes }. The most votes win; a tie, or a win for the surprise, is settled by lot.
export function decide(votes, rnd = Math.random) {
  const n = {};
  for (const v of votes) if (v === 'random' || PLACES.includes(v)) n[v] = (n[v] || 0) + 1;
  const top = max(0, ...Object.values(n)),
    L = Object.keys(n).filter(k => n[k] === top);
  const k = L.length ? L[(rnd() * L.length) | 0] : 'random';
  return k === 'random' ? PLACES[(rnd() * PLACES.length) | 0] : k;
}
export const VOTE = 9; // seconds
// ---- the replay ------------------------------------------------------------------------------------------------------------------
const KEEP = [
  'x',
  'y',
  'z',
  'yaw',
  'vx',
  'vz',
  'gun',
  'gunR',
  'chg',
  'chill',
  'hits',
  'hp',
  'frozen',
  'dug',
  'nest',
  'dash',
  'stun',
  'burn',
  'house',
  'hid',
  'sledT',
  'firing',
  'flat',
  'out',
  'dead',
];
export function recorder() {
  let L = [],
    ko = null;
  return {
    clear() {
      L = [];
      ko = null;
    },
    // Called after every tick of the match; keeps the last five seconds, twenty pictures a second.
    keep(s) {
      if (L.length && s.t - L[L.length - 1].t < 0.049) return;
      L.push({
        t: s.t,
        P: s.P.map(p => KEEP.map(k => p[k])),
        B: s.B.map(b => ({ id: b.id, k: b.k, x: b.x, y: b.y, z: b.z, vx: b.vx, vy: b.vy, vz: b.vz, r: b.r, lv: b.lv, t: b.t })),
      });
      if (L.length > 100) L.shift();
    },
    // Somebody was knocked out by somebody else: worth keeping, in case it was the last one.
    mark(s, i, by) {
      if (by < 0 || by === i || !s.P[by]) return;
      ko = { i, by, t: s.t, L: L.filter(q => q.t > s.t - 2.6) };
    },
    get: i => (ko && (i === undefined || ko.i === i) && ko.L.length > 12 ? ko : null),
    drop() {
      ko = null;
    },
  };
}
// The penguins as they were at a moment u (seconds from the start of the clip): stand-ins that borrow everything else from the real ones.
export function then(ko, u, s) {
  const L = ko.L,
    t = L[0].t + u;
  let n = 1;
  while (n < L.length - 1 && L[n].t < t) n++;
  const a = L[n - 1],
    b = L[n],
    f = max(0, min(1, (t - a.t) / (b.t - a.t || 1))),
    P = s.P.map((p, i) => {
      const o = Object.create(p),
        A = a.P[i],
        B = b.P[i];
      KEEP.forEach((k, j) => {
        o[k] = A[j];
      });
      if (hypot(A[0] - B[0], A[2] - B[2]) < 3) for (const j of [0, 1, 2]) o[KEEP[j]] = A[j] + (B[j] - A[j]) * f;
      o.yaw = A[3] + atan2(sin(B[3] - A[3]), cos(B[3] - A[3])) * f;
      o.wolf = 0;
      return o;
    });
  return { P, B: a.B, end: t >= ko.t, over: t > ko.t + 0.9 };
}
// Where to watch it from: over the shoulder of whoever did it, a little to the side.
export function watch(ko, P, tall) {
  const a = P[ko.by],
    b = P[ko.i],
    dx = b.x - a.x,
    dz = b.z - a.z,
    l = hypot(dx, dz) || 1,
    ux = dx / l,
    uz = dz / l,
    back = tall ? 4.4 : 3.6;
  return {
    p: [a.x - ux * back - uz * 1.5, a.y + 2.7, a.z - uz * back + ux * 1.5],
    l: [a.x + ux * min(l, 9) * 0.75, (a.y + b.y) / 2 + 0.7, a.z + uz * min(l, 9) * 0.75],
    w: 1,
  };
}
// ---- the podium ------------------------------------------------------------------------------------------------------------------
export const HIGH = 46; // up above the clouds, out of everybody's way
const SPOT = [
  [0, 1.5, 0],
  [-1.75, 0.95, 0.15],
  [1.75, 0.6, 0.15],
];
const bx = (c, w, h, d, x, y, z) => paint(new T.BoxGeometry(w, h, d).translate(x, y, z), c),
  num = (n, x, y, z) => {
    // 1, 2 and 3 out of little bars
    const S = {
      1: [[0, 0, 0.12, 0.62]],
      2: [
        [0, 0.27, 0.36, 0.11],
        [0.12, 0.14, 0.11, 0.3],
        [0, 0, 0.36, 0.11],
        [-0.12, -0.14, 0.11, 0.3],
        [0, -0.27, 0.36, 0.11],
      ],
      3: [
        [0, 0.27, 0.36, 0.11],
        [0.12, 0, 0.11, 0.62],
        [0.02, 0, 0.28, 0.11],
        [0, -0.27, 0.36, 0.11],
      ],
    }[n];
    return S.map(([a, b, w, h]) => bx('#0b2b3c', w, h, 0.05, x + a, y + b, z));
  };
let stage = null;
export function podium(on) {
  if (!stage) {
    const L = [
      paint(new T.CylinderGeometry(4.6, 3.4, 1.5, 40).translate(0, -0.78, 0), '#cfe6f2'),
      paint(new T.CylinderGeometry(4.62, 4.62, 0.12, 40).translate(0, -0.05, 0), '#ffffff'),
    ];
    SPOT.forEach(([x, y, z], i) => {
      L.push(
        bx(['#ffc51f', '#c9d6de', '#d98f4e'][i], 1.6, y, 1.6, x, y / 2, z),
        bx('#ffffff', 1.7, 0.1, 1.7, x, y, z),
        ...num(i + 1, x, y * 0.5, z + 0.82),
      );
    });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * 2 * PI;
      L.push(paint(new T.SphereGeometry(0.5 + 0.18 * sin(i * 5), 14, 10).scale(1.2, 0.7, 1).translate(cos(a) * 4.2, 0, sin(a) * 4.2), '#ffffff'));
    }
    for (const s of [-1, 1])
      L.push(
        paint(new T.CylinderGeometry(0.05, 0.05, 3.4, 8).translate(s * 3.1, 1.7, -1.4), '#5f7688'),
        bx('#d8321e', 1.1, 0.7, 0.04, s * 3.1 + 0.58, 3, -1.4),
        bx('#ffffff', 1.1, 0.16, 0.05, s * 3.1 + 0.58, 3, -1.4),
      );
    stage = stand(mergeGeometries(L.map(g => (g.index ? g.toNonIndexed() : g))), M.prop, { cast: true, receive: true });
    stage.position.y = HIGH;
    track3(stage);
  }
  stage.visible = on;
}
export const step = n => SPOT[n];
// Two winners share the top step.
export const places = (s, team) => {
  const L = [...s.P].sort((a, b) => (a.place || 13) - (b.place || 13));
  if (s.pairs) {
    const A = s.P.filter(p => p.team === team),
      B = L.filter(p => p.team !== team);
    return [A[0], B[0], B[1], A[1]].map(p => p?.i);
  }
  return L.slice(0, 3).map(p => p.i);
};
export const podiumCam = (t, tall) => {
  const a = 0.34 * sin(t * 0.45);
  return { p: [sin(a) * (tall ? 8.6 : 7), HIGH + 2.7, cos(a) * (tall ? 8.6 : 7)], l: [0, HIGH + (tall ? 1.35 : 1.7), 0], w: 1 };
};
// The awards, read out loud, unless the sound is off.
export function speak(text, mute) {
  try {
    if (mute || !window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.08;
    u.pitch = 1.25;
    u.volume = 0.9;
    speechSynthesis.speak(u);
  } catch {}
}
export const quiet = () => {
  try {
    window.speechSynthesis?.cancel();
  } catch {}
};

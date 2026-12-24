// The island the board is on: a snowy horseshoe round a mountain, with a frozen lake, a whale's skeleton, shops and a lighthouse.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { puff } from './world.js';
import { kit, morePlaces } from './places.js';
import { SPACES, LOOP, STORE } from './trip.js';
const { col, box, cyl, orb, donut, paper, skyOf, add, M, mat, glow, floor, many, crowd, soft, paint, gloss, lit, clamp, rn, C, rnd, TAU } = kit;
export const BOARD = 99;
const all = L => mergeGeometries(L.map(g => (g.index ? g.toNonIndexed() : g)));
// Where every space is. The shore road first, then the two short cuts.
export const SPOT = SPACES.map((s, i) => {
  if (i < LOOP) {
    const a = Math.PI / 2 + (i / LOOP) * TAU;
    return [Math.cos(a) * (8.6 + 0.8 * Math.sin(a * 3)), Math.sin(a) * (10.6 + 0.7 * Math.cos(a * 2))];
  }
  return null;
});
for (const [first, a, b, bend] of [
  [28, 6, 13, 0.24],
  [31, 19, 26, 0.24],
])
  for (let i = 0; i < 3; i++) {
    const u = (i + 1) / 4,
      [x0, z0] = SPOT[a],
      [x1, z1] = SPOT[b],
      k = 1 - bend * 0 + 0.1 * Math.sin(u * Math.PI);
    SPOT[first + i] = [(x0 + (x1 - x0) * u) * k, (z0 + (z1 - z0) * u) * k];
  }
const near = (x, z, d) => SPOT.some(([a, b]) => Math.hypot(a - x, b - z) < d);
const rim = a => 1 + 0.045 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7) + 0.02 * Math.sin(a * 13 + 2);
const FACE = [
  ['#2f8bff', '#1b5fc0', '+'],
  ['#ff4b3e', '#b5281e', '−'],
  ['#38c95f', '#1f8a3f', '?'],
  ['#ffb21f', '#c97f00', 's'],
  ['#a45cff', '#6f2fc4', 'x'],
];
const icon = k =>
  paper(256, 256, x => {
    const [a, b, s] = FACE[k];
    x.fillStyle = b;
    x.fillRect(0, 0, 256, 256);
    x.fillStyle = a;
    x.beginPath();
    x.arc(128, 128, 112, 0, 7);
    x.fill();
    x.strokeStyle = '#fff';
    x.lineWidth = 11;
    x.beginPath();
    x.arc(128, 128, 104, 0, 7);
    x.stroke();
    x.strokeStyle = x.fillStyle = '#fff';
    x.lineCap = x.lineJoin = 'round';
    if (s === '+' || s === '−' || s === '?') {
      x.font = `400 ${s === '?' ? 168 : 190}px Bagel, Impact, sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(s, 128, s === '?' ? 138 : 132);
    } else if (s === 's') {
      x.beginPath();
      x.moveTo(78, 104);
      x.lineTo(178, 104);
      x.lineTo(188, 188);
      x.lineTo(68, 188);
      x.closePath();
      x.fill();
      x.lineWidth = 13;
      x.beginPath();
      x.arc(128, 106, 30, Math.PI, 0);
      x.stroke();
    } else {
      x.lineWidth = 20;
      x.beginPath();
      x.moveTo(76, 76);
      x.lineTo(180, 180);
      x.moveTo(180, 76);
      x.lineTo(76, 180);
      x.stroke();
      x.lineWidth = 13;
      for (const d of [-1, 1]) {
        x.beginPath();
        x.moveTo(128 + d * 26, 186);
        x.lineTo(128 + d * 62, 150);
        x.stroke();
      }
    }
  });

const BUILD = {
  [BOARD]() {
    // the ground: flat where people walk, rising to the mountain, falling into the sea
    {
      const g = new T.PlaneGeometry(34, 38, 120, 134),
        p = g.attributes.position,
        K = new Float32Array(p.count * 3),
        q = new T.Color(),
        lake = [(SPOT[29][0] + SPOT[28][0]) / 2, SPOT[29][1]];
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          z = -p.getY(i),
          a = Math.atan2(z, x),
          d = Math.hypot(x / 11.6, z / 13.6) / rim(a),
          peak = Math.max(0, 1 - Math.hypot(x - 0.3, (z + 0.6) * 0.92) / 4.6),
          rough = Math.sin(x * 2.1) * Math.sin(z * 1.9 + x) * 0.5 + Math.sin(x * 5 + z * 3) * 0.25;
        let y = peak ** 1.25 * 5.6 * (1 + 0.14 * rough);
        if (d > 0.93) y -= clamp((d - 0.93) * 5) ** 1.5 * 2.4;
        p.setZ(i, y);
        q.set('#eef6fb');
        if (peak > 0.02) q.lerp(C('#7d92ab'), clamp(0.75 * rough + 0.45 - y * 0.05) * clamp(peak * 5));
        if (d > 0.95) q.lerp(C('#8fd0e4'), clamp((d - 0.95) * 9));
        const L = Math.hypot((x - lake[0]) * 0.8, z - lake[1]);
        if (L < 2.5) q.lerp(C('#8fd4ef'), clamp((2.5 - L) * 3));
        K.set([q.r, q.g, q.b], i * 3);
      }
      g.setAttribute('color', new T.BufferAttribute(K, 3));
      g.computeVertexNormals();
      floor(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }));
    }
    // the road: a dotted line of flat stones between the spaces
    const road = [];
    for (const s of SPACES)
      for (const n of s.next) {
        const [x0, z0] = SPOT[s.i],
          [x1, z1] = SPOT[n];
        for (const u of [0.38, 0.5, 0.62]) road.push([x0 + (x1 - x0) * u, z0 + (z1 - z0) * u]);
      }
    many(cyl(0.13, 0.15, 0.05, 0, 0.02, 0, '#c4a57a', 9), paint, road.length, (o, i) => o.position.set(road[i][0], 0, road[i][1]));
    // the spaces
    const pads = [0, 1, 2, 3, 4].map(k => {
      const L = SPACES.filter(s => s.k === k),
        top = mat(new T.MeshStandardMaterial({ map: icon(k), roughness: 0.45 })),
        side = mat(new T.MeshStandardMaterial({ color: FACE[k][1], roughness: 0.6 })),
        g = new T.CircleGeometry(0.7, 30).rotateX(-Math.PI / 2).translate(0, 0.121, 0),
        put = (o, i) => o.position.set(SPOT[L[i].i][0], 0, SPOT[L[i].i][1]);
      const rimM = many(new T.CylinderGeometry(0.72, 0.8, 0.12, 30).translate(0, 0.06, 0), side, L.length, put, 1),
        m = many(g, top, L.length, put);
      m.receiveShadow = rimM.receiveShadow = true;
      return { L, m };
    });
    // things round about, never on the road
    const P = [],
      r = rnd(11),
      igloo = (x, z, ry, c) => {
        const g = all([
          col(new T.SphereGeometry(1.05, 20, 10, 0, TAU, 0, Math.PI / 2), (q, X, y, Z) => q.set(Math.sin(y * 17) > 0.86 || (Math.sin(Math.atan2(Z, X) * 9 + Math.floor(y * 2.7) * 1.6) > 0.96 && y < 0.95) ? '#a9cfe0' : '#f6fbfe')),
          cyl(0.46, 0.46, 0.8, 0, 0.32, 1.02, '#e4f2f8', 16, Math.PI / 2),
          cyl(0.34, 0.34, 0.04, 0, 0.32, 1.43, '#23323e', 16, Math.PI / 2),
          box(1.5, 0.12, 0.7, 0, 1.0, 1.15, c, 0.35),
          ...[0, 1, 2].map(i => box(0.26, 0.13, 0.72, -0.5 + i * 0.5, 1.005, 1.155, '#ffffff', 0.35)),
        ]);
        P.push(g.rotateY(ry).translate(x, 0, z));
      };
    SPACES.filter(s => s.k === STORE).forEach((s, i) => {
      const [x, z] = SPOT[s.i],
        l = Math.hypot(x, z),
        out = [x - (x / l) * 2.3, z - (z / l) * 2.3];
      igloo(out[0], out[1], Math.atan2(x - out[0], z - out[1]), ['#ff4b3e', '#2f8bff', '#ffb21f'][i % 3]);
    });
    for (let i = 0; i < 120; i++) {
      const a = r() * TAU,
        d = 0.42 + r() * 0.5,
        x = Math.cos(a) * 11.4 * d,
        z = Math.sin(a) * 13.4 * d,
        k = 0.55 + r() * 0.5;
      if (near(x, z, 1.25) || Math.hypot(x - 0.3, z + 0.6) < 3.4 || Math.hypot(x - SPOT[29][0], z - SPOT[29][1]) < 2.6 || P.length > 74) continue;
      if (SPOT.some(([a, b]) => Math.abs(a - x) < 1.5 && z > b && z - b < 4.2)) continue; // nothing tall between a space and the camera
      P.push(cyl(0.1 * k, 0.13 * k, 0.5 * k, x, 0.2 * k, z, '#6b4526', 7));
      for (let j = 0; j < 3; j++) P.push(col(new T.ConeGeometry((0.72 - j * 0.18) * k, 0.95 * k, 9).translate(x, (0.8 + j * 0.52) * k, z), (q, X, y) => q.set('#1f7a5a').lerp(C('#f2fbff'), clamp((y - (0.8 + j * 0.52) * k) / k + 0.3))));
    }
    // the whale's bones over the second short cut
    {
      const [x0, z0] = SPOT[31],
        [x1, z1] = SPOT[33],
        a = Math.atan2(x1 - x0, z1 - z0);
      for (let i = 0; i < 6; i++) {
        const u = -0.12 + i * 0.25,
          R = 1.25 - Math.abs(i - 2.5) * 0.12;
        P.push(col(new T.TorusGeometry(R, 0.1, 8, 20, Math.PI).scale(1, 1.25, 1).rotateY(a).translate(x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u), '#f4ecd6'));
      }
      for (let i = 0; i < 12; i++) {
        const u = -0.16 + i * 0.12;
        P.push(orb('#e8dcc0', x0 + (x1 - x0) * u, 1.52 - Math.abs(i - 5.5) * 0.03, z0 + (z1 - z0) * u, 0.17, 0.14, 0.17, 9));
      }
    }
    // lighthouse out on the point, and a jetty
    P.push(
      ...[0, 1, 2, 3, 4].map(i => cyl(0.78 - i * 0.09, 0.87 - i * 0.09, 1.1, 0, 0.55 + i * 1.1, -14.6, i % 2 ? '#e8402f' : '#fffaf0', 20)),
      cyl(0.62, 0.62, 0.14, 0, 5.6, -14.6, '#22323e', 20),
      cyl(0.3, 0.3, 0.7, 0, 6, -14.6, '#ffe28a', 14),
      col(new T.ConeGeometry(0.5, 0.6, 16).translate(0, 6.65, -14.6), '#e8402f'),
      cyl(2.1, 2.6, 1.2, 0, -0.5, -14.6, '#8a9bb0', 9),
    );
    M(P);
    // a gate over the start
    M([
      ...[-1, 1].map(s => cyl(0.12, 0.15, 3.3, s * 1.75, 1.65, SPOT[0][1] - 1.5, '#e8402f', 12)),
      ...[-1, 1].map(s => orb('#ffd62e', s * 1.75, 3.4, SPOT[0][1] - 1.5, 0.2, 0.2, 0.2, 12)),
    ]);
    const flag = add(
      new T.Mesh(
        new T.PlaneGeometry(3.5, 0.8),
        mat(
          new T.MeshBasicMaterial({
            toneMapped: false,
            side: T.DoubleSide,
            map: paper(512, 118, (x, w, h) => {
              x.fillStyle = '#0b2b3c';
              x.fillRect(0, 0, w, h);
              x.fillStyle = '#ffd62e';
              x.font = '400 74px Bagel, Impact, sans-serif';
              x.textAlign = 'center';
              x.textBaseline = 'middle';
              x.fillText('PEN ISLAND', w / 2, h / 2 + 5);
            }),
          }),
        ),
      ),
    );
    flag.position.set(0, 3.05, SPOT[0][1] - 1.5);
    const beam = add(new T.Mesh(new T.ConeGeometry(1.5, 11, 18, 1, true).translate(0, -5.5, 0).rotateX(-Math.PI / 2), glow('#ffe9a0', 0.16)));
    beam.position.set(0, 6, -14.6);
    const bergs = many(
      col(new T.IcosahedronGeometry(1, 0).scale(1, 0.75, 1), (q, x, y) => q.set('#ffffff').lerp(C('#6fc4e4'), clamp(0.4 - y * 0.8))),
      paint,
      16,
      (o, i) => {
        const a = (i / 16) * TAU + r() * 0.3,
          d = 19 + r() * 16;
        o.position.set(Math.cos(a) * d, -0.7, Math.sin(a) * d);
        o.rotation.y = r() * 6;
        o.scale.setScalar(0.7 + r() * 2);
      },
    );
    const whale = M(
      [
        orb((q, x, y) => q.set(y < -0.2 ? '#e8f4f6' : '#3f78a0'), 0, 0, 0, 1.5, 1.05, 2.6, 24),
        ...[-1, 1].flatMap(s => [orb('#14202a', s * 1.28, 0.1, 1.2, 0.09, 0.12, 0.1, 8), col(new T.SphereGeometry(1, 10, 8).scale(0.85, 0.12, 0.4).rotateZ(s * -0.5).translate(s * 1.6, -0.3, 0.4), '#3f78a0'), col(new T.SphereGeometry(1, 10, 8).scale(0.7, 0.1, 0.4).rotateY(s * 0.5).translate(s * 0.6, 0.3, -2.9), '#3f78a0')]),
      ],
      gloss,
    );
    const cheer = crowd([
      [-2.4, 0, SPOT[0][1] - 1.9, 0.3, 0.8],
      [2.4, 0, SPOT[0][1] - 1.9, -0.3, 0.8],
      [3.1, 0, SPOT[0][1] - 2.2, -0.3, 0.75],
      [-3.1, 0, SPOT[0][1] - 2.3, 0.3, 0.75],
    ]);
    return (t, dt, S) => {
      beam.rotation.y = t * 0.7;
      cheer(t, 0.5);
      const u = (t * 0.045) % 1,
        a = u * TAU,
        up = Math.sin(t * 0.55);
      whale.position.set(Math.cos(a) * 17.5, -1.5 + 1.1 * up, Math.sin(a) * 19.5);
      whale.rotation.set(-0.35 * Math.cos(t * 0.55), -a, 0, 'YXZ');
      if (up > 0.86 && Math.random() < dt * 30) puff(whale.position.x, 0.5, whale.position.z, rn(), 4 + Math.random() * 2, rn(), 0.22, 1, undefined, 6);
      if (Math.random() < dt * 5) puff(rn() * 1.2, 5.3, -0.6 + rn(), 1 + rn(), 0.3, rn() * 0.5, 0.25 + Math.random() * 0.2, 1.8, undefined, 0);
      // the spaces somebody is about to walk over light up
      pads.forEach(p =>
        p.L.forEach((s, i) => {
          const on = S.lit?.has(s.i),
            was = p['l' + i] || 0,
            now = was + ((on ? 1 : 0) - was) * Math.min(1, dt * 12);
          if (Math.abs(now - was) < 1e-3 && !on) return;
          p['l' + i] = now;
          p.m.at(i, o => {
            o.position.set(SPOT[s.i][0], 0.03 * now, SPOT[s.i][1]);
            o.scale.setScalar(1 + now * (0.1 + 0.05 * Math.sin(t * 9)));
          });
        }),
      );
    };
  },
};
morePlaces(BUILD, {
  [BOARD]: { sky: 'day', bg: () => skyOf('p_peaks'), sun: '#fff4dc', i: 3.2, env: 0.95, fog: '#cfe6f2', near: 60, far: 200, water: '#1583a8', shelf: '#4fc4d6', seaY: -0.75, dust: '#ffffff' },
});

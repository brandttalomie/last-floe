// Settings for the fourth box of mini games: Christmas morning, a shooting stall and a fishing hole under the northern lights.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { puff } from './world.js';
import { kit, morePlaces } from './places.js';
import { TANKS, SHOP, FISHING, TW, TD, POND } from './minis.js';
const { col, box, cyl, orb, donut, paper, img, add, M, mat, glow, floor, many, ray, crowd, soft, paint, gloss, lit, clamp, rn, C, rnd, TAU } = kit;
const all = L => mergeGeometries(L.map(g => (g.index ? g.toNonIndexed() : g)));
const wood = (a, b) => (q, x, y, z) => q.set(a).lerp(C(b), clamp(0.4 + 0.3 * Math.sin(x * 9 + z * 2) + 0.25 * Math.sin(y * 23 + x)));
const letters = (s, w, h, bg, fg) =>
  mat(
    new T.MeshStandardMaterial({
      roughness: 0.55,
      map: paper(1024, Math.round((1024 * h) / w), (x, W, H) => {
        x.fillStyle = bg;
        x.fillRect(0, 0, W, H);
        x.fillStyle = fg;
        x.font = `400 ${H * 0.74}px Bagel, Impact, sans-serif`;
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText(s, W / 2, H / 2 + H * 0.04);
      }),
    }),
  );

const BUILD = {
  // ---- Christmas morning, on the living room floor ----------------------------------------------------------------
  [TANKS]() {
    floor(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ map: img('p_parquet', 1, 7), roughness: 0.45, color: '#c99a78' }), -0.3);
    // a red rug, and on it the battlefield: a snowy play mat
    floor(new T.PlaneGeometry(TW + 5, TD + 5), new T.MeshStandardMaterial({ color: '#a82a2a', roughness: 0.95 }), -0.2);
    const flake = (x, a, b, r, c) => {
      x.strokeStyle = c;
      x.lineWidth = 5;
      for (let k = 0; k < 6; k++) {
        const q = (k * Math.PI) / 3,
          at = (d, o = 0) => [a + Math.cos(q + o) * d, b + Math.sin(q + o) * d];
        x.beginPath();
        x.moveTo(a, b);
        x.lineTo(...at(r));
        x.moveTo(...at(r * 0.95, 0.32));
        x.lineTo(...at(r * 0.62));
        x.lineTo(...at(r * 0.95, -0.32));
        x.stroke();
      }
    };
    const snow = paper(TW * 80, TD * 80, (x, W, H) => {
      x.fillStyle = '#d3e8f3';
      x.fillRect(0, 0, W, H);
      for (let j = 0; j < TD; j++)
        for (let i = 0; i < TW; i++) {
          x.fillStyle = (i + j) % 2 ? 'rgba(255,255,255,.38)' : 'rgba(90,150,190,.08)';
          x.fillRect(i * 80, j * 80, 80, 80);
        }
      x.lineCap = 'round';
      const r = rnd(12);
      for (let i = 0; i < 22; i++) flake(x, (0.3 + ((r() * TW) | 0) + r() * 0.4) * 80, (0.3 + ((r() * TD) | 0) + r() * 0.4) * 80, 15 + r() * 12, i % 3 ? 'rgba(255,255,255,.95)' : 'rgba(110,175,215,.5)');
      x.strokeStyle = '#ffffff';
      x.lineWidth = 14;
      x.strokeRect(7, 7, W - 14, H - 14);
    });
    floor(new T.PlaneGeometry(TW, TD), new T.MeshStandardMaterial({ map: snow, roughness: 0.85 }), 0);
    // candy canes all the way round, with fairy lights on top
    const L = [],
      B = [],
      FAIRY = ['#ff4a3a', '#ffd23a', '#3ddc6a', '#4ab4ff'];
    const cane = (n, len, put) => {
      for (let i = 0; i < n; i++) L.push(put(-len / 2 + ((i + 0.5) * len) / n, len / n, i % 2 ? '#fff8f0' : '#d8261f'));
    };
    for (const s of [-1, 1]) {
      cane(32, TD + 0.8, (z, d, c) => cyl(0.24, 0.24, d, s * (TW / 2 + 0.26), 0.14, z, c, 14, Math.PI / 2));
      cane(23, TW + 1.2, (x, d, c) => cyl(0.27, 0.27, d, x, 0.14, s * (TD / 2 + 0.29), c, 14, 0, Math.PI / 2));
      for (let i = 0; i < 12; i++) B.push(orb(FAIRY[i % 4], s * (TW / 2 + 0.26), 0.43, -TD / 2 + 0.6 + i * 1.07, 0.1, 0.13, 0.1, 10));
      for (let i = 0; i < 8; i++) B.push(orb(FAIRY[(i + 2) % 4], -TW / 2 + 0.75 + i * 1.07, 0.46, s * (TD / 2 + 0.29), 0.1, 0.13, 0.1, 10));
    }
    // teddies in Santa hats
    const bear = (x, z, k, c, c2, ry) =>
      all([
        orb(c, 0, 0.75, 0, 0.72, 0.8, 0.62, 18),
        orb(c, 0, 1.85, 0.05, 0.58, 0.54, 0.52, 18),
        orb(c2, 0, 1.72, 0.48, 0.24, 0.18, 0.18, 12),
        orb('#1a1310', 0, 1.8, 0.65, 0.07, 0.05, 0.04, 8),
        donut('#fffaf2', 0.4, 0.11, 0, 2.22, 0, Math.PI / 2 - 0.12, 24),
        col(new T.ConeGeometry(0.4, 0.85, 20).rotateZ(-0.25).translate(0.1, 2.62, 0), '#d8261f'),
        orb('#fffaf2', 0.24, 3.05, 0, 0.13, 0.13, 0.13, 10),
        ...[-1, 1].flatMap(s => [
          orb(c, s * 0.5, 2.18, 0, 0.2, 0.2, 0.12, 12),
          orb(c, s * 0.74, 0.95, 0.15, 0.22, 0.45, 0.22, 12),
          orb(c, s * 0.42, 0.18, 0.55, 0.25, 0.25, 0.45, 12),
          orb('#1a1310', s * 0.2, 1.96, 0.5, 0.055, 0.065, 0.04, 8),
        ]),
      ])
        .scale(k, k, k)
        .rotateY(ry)
        .translate(x, -0.25, z);
    L.push(bear(-4.2, -10, 1.25, '#b57a45', '#ecc490', 0.25), bear(4.3, -10.1, 1.1, '#f1ede4', '#ffd6e6', -0.3));
    // the tree
    const TX = 0.1,
      TZ = -12.4;
    L.push(cyl(0.4, 0.5, 1.4, TX, 0.4, TZ, '#6b4226', 12), cyl(1.0, 0.8, 0.8, TX, 0.1, TZ, '#c23a2a', 20));
    for (let i = 0; i < 5; i++) {
      const y = 1.9 + i * 1.25,
        r = 3.1 - i * 0.56;
      L.push(col(new T.ConeGeometry(r, 2.1, 26).translate(TX, y, TZ), (q, X, Y) => q.set('#14663a').lerp(C('#2f9a55'), clamp((y + 0.4 - Y) * 0.7))));
      for (let k = 0; k < 9 - i; k++) {
        const a = (k / (9 - i)) * TAU + i * 0.7;
        (k % 2 ? L : B).push(orb(k % 2 ? ['#d8261f', '#ffc531', '#4a8ae0'][(k + i) % 3] : FAIRY[(k + i) % 4], TX + Math.cos(a) * r * 0.86, y - 0.78, TZ + Math.sin(a) * r * 0.86, k % 2 ? 0.24 : 0.13, k % 2 ? 0.24 : 0.13, k % 2 ? 0.24 : 0.13, 12));
      }
    }
    B.push(orb('#ffe27a', TX, 8.4, TZ, 0.42, 0.42, 0.42, 5));
    // more presents than anybody needs
    const gift = (x, z, w, h, c, c2) => L.push(box(w, h, w, x, h / 2 - 0.25, z, c), box(w * 0.2, h + 0.06, w + 0.08, x, h / 2 - 0.23, z, c2), box(w + 0.1, h + 0.1, w * 0.18, x, h / 2 - 0.21, z, c2), ...[-1, 1].map(s => orb(c2, x + s * w * 0.16, h - 0.1, z, w * 0.17, w * 0.1, w * 0.1, 10)));
    gift(-1.7, -9.7, 1.3, 1.2, '#2f6fc4', '#fff3d0');
    gift(0.0, -9.5, 1.0, 0.8, '#ffcf3f', '#d8261f');
    gift(1.6, -9.8, 1.4, 1.5, '#1f8a4c', '#ffcf3f');
    gift(-7.6, -3.6, 1.5, 1.3, '#8a3fb0', '#ffcf3f');
    gift(7.7, 2.4, 1.7, 1.2, '#d8261f', '#fff3d0');
    gift(7.9, -4.6, 1.2, 1.6, '#2f6fc4', '#ffffff');
    // baubles that rolled off
    for (const [x, z, c, r] of [
      [-7.4, 3.2, '#d8261f', 0.7],
      [7.3, 6, '#ffc531', 0.55],
      [-7.2, 6.2, '#2f8bff', 0.5],
    ])
      L.push(orb(c, x, r - 0.25, z, r, r, r, 26), cyl(r * 0.24, r * 0.24, r * 0.3, x, 2 * r - 0.2, z, '#e0b040', 14));
    // milk and cookies for Santa
    L.push(cyl(1.0, 0.8, 0.12, 2.3, -0.12, 8.5, '#ffffff', 30), ...[0, 1, 2].map(i => cyl(0.36, 0.36, 0.12, 2.3 + Math.cos(i * 2.1) * 0.42, 0.02 + i * 0.05, 8.5 + Math.sin(i * 2.1) * 0.42, '#c98a48', 18)), cyl(0.34, 0.28, 0.9, 0.7, 0.2, 8.5, '#f6fbff', 20));
    M(L);
    M(B, lit, 0);
    // the fireplace
    M([box(24, 9, 1.4, 0, 4, -17.4, '#a5473a'), box(9.4, 0.6, 2.4, 0, 6.6, -16.8, '#f4efe2'), ...[-3, -1, 1, 3].flatMap(x => [box(0.6, 1.4, 0.3, x, 5.4, -15.7, x % 3 ? '#d8261f' : '#1f8a4c'), box(0.76, 0.36, 0.36, x, 6.1, -15.7, '#fffaf2')])], paint, 0);
    // the train, on its track
    const T2 = [];
    for (let i = 0; i < 40; i++) T2.push(box(0.25, 0.05, 1.5, -19 + i, -0.17, -7.95, '#7a4a28'));
    for (const s of [-1, 1]) T2.push(box(40, 0.08, 0.09, 0, -0.1, -7.95 + s * 0.45, '#aab4ba'));
    M(T2, paint, 0);
    const train = many(all([box(0.9, 0.55, 1.3, 0, 0.45, 0, '#ffffff'), ...[-1, 1].flatMap(s => [-0.4, 0.4].map(z => cyl(0.2, 0.2, 0.12, s * 0.46, 0.18, z, '#22282e', 12, 0, Math.PI / 2)))]), gloss, 4, (o, i, im) => im.setColorAt(i, C(['#d8261f', '#1f8a4c', '#ffc531', '#d8261f'][i])), 1);
    return (t, dt) => {
      for (let i = 0; i < 4; i++)
        train.at(i, o => {
          const u = ((t * 0.05 - i * 0.045 + 2) % 1) * 34 - 17;
          o.position.set(u, -0.05, -7.95);
          o.rotation.set(0, Math.PI / 2, 0);
          if (!i && Math.random() < dt * 6) puff(u, 1, -7.95, rn() * 0.3, 0.9, rn() * 0.3, 0.2, 1.2, undefined, -0.3);
        });
    };
  },
  // ---- roll up, roll up --------------------------------------------------------------------------------------------
  [SHOP]() {
    floor(new T.PlaneGeometry(50, 40), new T.MeshStandardMaterial({ map: img('p_planks', 1, 7), normalMap: img('p_planks_n', 0, 7), color: '#b98a62', roughness: 0.75 }));
    const back = paper(512, 512, (x, w) => {
      const g = x.createLinearGradient(0, 0, 0, w);
      g.addColorStop(0, '#3a86c8');
      g.addColorStop(0.7, '#8ad0ee');
      g.addColorStop(1, '#d8f2f4');
      x.fillStyle = g;
      x.fillRect(0, 0, w, w);
      x.fillStyle = 'rgba(255,255,255,.85)';
      for (const [a, b, s] of [
        [90, 110, 34],
        [330, 70, 44],
        [430, 190, 26],
        [210, 200, 24],
      ])
        for (let i = 0; i < 4; i++) {
          x.beginPath();
          x.arc(a + (i - 1.5) * s * 0.8, b - (i % 2) * s * 0.35, s * (0.75 + (i % 2) * 0.3), 0, 7);
          x.fill();
        }
      x.fillStyle = '#6ab86a';
      x.beginPath();
      x.moveTo(0, w);
      for (let i = 0; i <= 20; i++) x.lineTo((i / 20) * w, w * 0.8 - 26 * Math.sin(i * 0.8) - 14 * Math.sin(i * 1.9));
      x.lineTo(w, w);
      x.fill();
    });
    const bk = add(new T.Mesh(new T.PlaneGeometry(6.6, 5.4), mat(new T.MeshBasicMaterial({ map: back, toneMapped: false }))));
    bk.position.set(0, 2.9, -4.7);
    const wave = (y, c, z) => {
      // a strip of painted water for the ducks to swim behind
      const s = new T.Shape();
      s.moveTo(-3.1, -0.42);
      s.lineTo(-3.1, 0);
      for (let i = 0; i <= 62; i++) s.lineTo(-3.1 + i * 0.1, 0.09 * Math.abs(Math.sin(i * 0.31)) + 0.02);
      s.lineTo(3.1, -0.42);
      s.closePath();
      return col(new T.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false }).translate(0, y, z), (q, x, Y) => q.set(c).lerp(C('#ffffff'), clamp((Y - y - 0.03) * 6)));
    };
    const L = [
      ...[-3.35, 3.35].flatMap(x => [box(0.42, 6.4, 0.6, x, 3.1, -3.1, '#c9302a'), ...[0, 1, 2, 3, 4].map(i => box(0.44, 0.42, 0.62, x, 0.7 + i * 1.25, -3.1, '#fff4dc'))]),
      box(7.1, 0.5, 0.6, 0, 6.05, -3.1, '#c9302a'),
      box(6.4, 0.12, 0.7, 0, 1.68, -3.5, wood('#a5662f', '#7a4a24')),
      box(6.4, 0.14, 0.9, 0, 0.36, -3.5, wood('#a5662f', '#7a4a24')),
      box(7.2, 0.95, 0.5, 0, 0.47, 0.6, (q, x) => q.set(Math.sin(x * 5.2) > 0 ? '#c9302a' : '#fff4dc')),
      box(7.5, 0.14, 0.95, 0, 1.0, 0.6, wood('#c08a52', '#8a5a30')),
    ];
    M(L);
    const w1 = M([wave(0.92, '#2f8bd0', -3.05)], paint, 0),
      w2 = M([wave(3.12, '#2f8bd0', -3.05)], paint, 0);
    // awning
    const A = [];
    for (let i = 0; i < 12; i++) {
      const x = -3.57 + i * 0.65,
        c = i % 2 ? '#fff4dc' : '#c9302a';
      A.push(box(0.65, 0.08, 1.9, x, 6.62, -2.3, c, 0.38), cyl(0.325, 0.325, 0.09, x, 6.24, -1.42, c, 18, Math.PI / 2));
    }
    M(A);
    const s = add(new T.Mesh(new T.PlaneGeometry(4.2, 0.9), letters('POP SHOP', 4.2, 0.9, '#14202a', '#ffd62e')));
    s.position.set(0, 7.35, -2.7);
    const bulbs = many(orb('#ffffff', 0, 0, 0, 0.1, 0.1, 0.1, 8), lit, 34, (o, i, im) => im.setColorAt(i, C('#ffe9a0')));
    // prizes nobody has ever won
    const PR = [];
    for (const sd of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const x = sd * (4.5 + (i % 2) * 0.85),
          y = 1.1 + (i >> 1) * 1.7,
          c = ['#ff8ad0', '#7dd0ff', '#ffd23a', '#a0f0a0', '#c49aff', '#ff9a5a', '#8affea', '#ff6a6a'][i + (sd > 0 ? 4 : 0)];
        PR.push(orb(c, x, y, -2.6, 0.36, 0.42, 0.32, 14), orb(c, x, y + 0.56, -2.5, 0.29, 0.28, 0.27, 14), ...[-1, 1].flatMap(q => [orb(c, x + q * 0.2, y + 0.82, -2.5, 0.1, 0.1, 0.07, 8), orb('#14202a', x + q * 0.1, y + 0.6, -2.24, 0.035, 0.04, 0.02, 6)]));
      }
    PR.push(...[-1, 1].flatMap(q => [0, 1].map(i => box(2, 0.12, 0.8, q * 4.9, 0.64 + i * 1.7, -2.6, wood('#a5662f', '#7a4a24')))), ...[-1, 1].map(q => box(0.16, 5, 0.8, q * 5.9, 2.5, -2.6, '#7a4a24')));
    M(PR);
    // the fair behind
    M(
      [
        [-9, '#ff4b3e', -9],
        [9.5, '#24b3ff', -10],
        [-5, '#ffc21f', -14],
        [6, '#a45cff', -15],
      ].flatMap(([x, c, z]) => [col(new T.CylinderGeometry(2, 2, 3, 14).translate(x, 1.5, z), (o, X, y, Z) => o.set(((Math.atan2(Z - z, X - x) / TAU + 1) * 14) % 2 < 1 ? c : '#fffaf0')), col(new T.ConeGeometry(2.5, 2.4, 14).translate(x, 4.2, z), (o, X, y, Z) => o.set(((Math.atan2(Z - z, X - x) / TAU + 1) * 14) % 2 < 1 ? c : '#fffaf0'))]),
      paint,
      0,
    );
    const cheer = crowd([-1, 1].flatMap(q => [0, 1, 2].map(i => [q * (4.2 + i * 0.7), 0, 1.6 + i * 1.1, -q * 2, 0.95])));
    return t => {
      w1.position.x = 0.09 * Math.sin(t * 2.1);
      w2.position.x = -0.09 * Math.sin(t * 1.9);
      for (let i = 0; i < 34; i++)
        bulbs.at(i, o => {
          const u = i / 33;
          o.position.set(-3.5 + 7 * u, 6.05, -2.76);
          o.scale.setScalar(Math.floor(t * 4 + i) % 3 ? 0.75 : 1.35);
        });
      cheer(t, 0.5);
    };
  },
  // ---- a hole in the ice, late in the evening --------------------------------------------------------------------------
  [FISHING]() {
    const top = paper(1024, 1024, (x, w) => {
      x.fillStyle = '#dcecf6';
      x.fillRect(0, 0, w, w);
      const r = rnd(17);
      for (let i = 0; i < 160; i++) {
        const a = r() * w,
          b = r() * w,
          s = 40 + r() * 150,
          g = x.createRadialGradient(a, b, 0, a, b, s);
        g.addColorStop(0, `rgba(${r() < 0.5 ? '255,255,255' : '130,175,215'},${0.1 + r() * 0.22})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g;
        x.fillRect(0, 0, w, w);
      }
    });
    const flat = (a, b, n) => {
      const g = new T.RingGeometry(a, b, n, 6),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i),
          d = Math.hypot(x, y),
          k = d < a + 0.05 ? 1 + 0.018 * Math.sin(Math.atan2(y, x) * 9) + 0.012 * Math.sin(Math.atan2(y, x) * 23) : 1;
        p.setXYZ(i, x * k, y * k, d > 7 ? 0.22 * Math.sin(x * 0.9) * Math.sin(y * 0.8) * clamp((d - 7) / 4) : 0);
        g.attributes.uv.setXY(i, x / 12, y / 12);
      }
      g.computeVertexNormals();
      return g;
    };
    floor(flat(POND, 34, 96), new T.MeshStandardMaterial({ map: top, roughness: 0.75 }));
    M([
      col(new T.CylinderGeometry(POND + 0.03, POND - 0.1, 0.8, 96, 3, true).scale(-1, 1, 1).translate(0, -0.4, 0), (q, x, y) => q.set('#e8f8ff').lerp(C('#2f8fb8'), clamp(-y * 1.5))),
      donut('#f6fcff', POND + 0.06, 0.09, 0, 0.0, 0, Math.PI / 2, 96),
    ]);
    floor(
      new T.CircleGeometry(POND + 0.1, 64),
      new T.MeshBasicMaterial({
        toneMapped: false,
        map: paper(512, 512, (x, w) => {
          const g = x.createRadialGradient(256, 256, 20, 256, 256, 256);
          g.addColorStop(0, '#0d5f96');
          g.addColorStop(0.7, '#1583b0');
          g.addColorStop(1, '#48b8d2');
          x.fillStyle = g;
          x.fillRect(0, 0, w, w);
        }),
      }),
      -1.0,
    );
    const nm = img('water_n', 0, 2),
      water = floor(new T.CircleGeometry(POND, 64), new T.MeshPhysicalMaterial({ color: '#3fb0d8', transparent: true, opacity: 0.17, roughness: 0.08, clearcoat: 1, normalMap: nm, normalScale: new T.Vector2(0.4, 0.4), depthWrite: false }), -0.1);
    water.renderOrder = 1;
    // a hut with its stove going, pines, and a sledge full of fish
    const P = [
      box(3.2, 2.2, 2.6, 0, 1.1, -10.4, wood('#a8552f', '#7a3a20')),
      ...[-1, 1].map(s => box(2.35, 0.2, 3.1, s * 0.92, 2.75, -10.4, '#f4fbff', 0, 0, -s * 0.62)),
      box(0.9, 1.5, 0.1, 0, 0.75, -9.06, '#5a2f1a'),
      ...[-1, 1].map(s => box(0.55, 0.55, 0.08, s * 1.05, 1.3, -9.08, '#ffd98a')),
      cyl(0.16, 0.16, 1.3, 0.9, 3.4, -10.6, '#3b434b', 10),
    ];
    const r = rnd(5);
    for (let i = 0; i < 26; i++) {
      const a = Math.PI + (i / 25) * Math.PI + (r() - 0.5) * 0.15,
        d = 12 + r() * 7,
        k = 1.1 + r() * 1.1,
        x = Math.cos(a) * d,
        z = Math.sin(a) * d - 1;
      if (Math.abs(x) < 3 && z > -14) continue;
      P.push(cyl(0.14 * k, 0.18 * k, 0.8 * k, x, 0.3 * k, z, '#5a3a24', 7));
      for (let j = 0; j < 3; j++) P.push(col(new T.ConeGeometry((1.05 - j * 0.26) * k, 1.3 * k, 9).translate(x, (1.1 + j * 0.75) * k, z), (q, X, y) => q.set('#1f5a4a').lerp(C('#e8f6fb'), clamp((y - (1.1 + j * 0.75) * k) / k + 0.25))));
    }
    for (const s of [-1, 1]) P.push(cyl(0.06, 0.08, 2.6, s * 5.6, 1.3, -4.4, '#5a3a24', 8), box(0.5, 0.06, 0.06, s * 5.4, 2.55, -4.4, '#5a3a24'));
    P.push(...[0, 1, 2].map(i => box(0.32, 0.08, 1.8, -5.9 + i * 0.36, 0.42, 1.2, '#c9302a')), ...[-1, 1].map(s => box(0.08, 0.3, 2.1, -5.54 + s * 0.5, 0.16, 1.2, '#7a4a24')));
    M(P);
    const lamps = M(
      [-1, 1].map(s => orb('#ffd98a', s * 5.15, 2.25, -4.4, 0.2, 0.26, 0.2, 12)),
      lit,
      0,
    );
    [-1, 1].forEach(s => {
      const g = floor(new T.PlaneGeometry(6, 6), glow('#ffb45a', 0.32, soft()), 0.03);
      g.position.x = s * 5.15;
      g.position.z = -4.2;
    });
    // northern lights
    const veil = paper(512, 128, (x, w, h) => {
      for (let i = 0; i < w; i += 2) {
        const a = 0.25 + 0.35 * Math.sin(i * 0.04) ** 2 + 0.3 * Math.sin(i * 0.013 + 1) ** 2,
          g = x.createLinearGradient(0, h, 0, 0);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(0.25, `rgba(${70 * a},${255 * a},${170 * a},1)`);
        g.addColorStop(0.7, `rgba(${110 * a},${90 * a},${220 * a},1)`);
        g.addColorStop(1, 'rgba(0,0,0,1)');
        x.fillStyle = g;
        x.fillRect(i, 0, 2, h);
      }
    });
    const sky = [0, 1].map(i => {
      const m = add(new T.Mesh(new T.CylinderGeometry(40 + i * 6, 40 + i * 6, 17, 40, 1, true, Math.PI * 0.62, Math.PI * 0.76), mat(new T.MeshBasicMaterial({ map: veil.clone(), transparent: true, opacity: 0.7, blending: T.AdditiveBlending, side: T.DoubleSide, depthWrite: false, fog: false, toneMapped: false }))));
      m.position.y = 13 + i * 4;
      m.material.map.needsUpdate = true;
      return m;
    });
    const stars = many(orb('#ffffff', 0, 0, 0, 0.09, 0.09, 0.09, 5), lit, 90, (o, i) => {
      const a = Math.PI + ((i * 0.618) % 1) * Math.PI,
        h = 5 + ((i * 0.377) % 1) * 26;
      o.position.set(Math.cos(a) * 46, h, Math.sin(a) * 46);
      o.scale.setScalar(0.6 + ((i * 0.73) % 1) * 1.4);
    });
    const moon = add(new T.Mesh(new T.SphereGeometry(2.4, 24, 18), mat(new T.MeshBasicMaterial({ color: '#fff8e0', fog: false, toneMapped: false }))));
    moon.position.set(13, 21, -42);
    return (t, dt) => {
      nm.offset.set(t * 0.02, t * 0.013);
      sky.forEach((m, i) => {
        m.material.map.offset.x = (i ? -1 : 1) * t * 0.006;
        m.material.opacity = 0.62 + 0.25 * Math.sin(t * 0.5 + i * 2);
      });
      lamps.position.y = 0.03 * Math.sin(t * 1.6);
      if (Math.random() < dt * 5) puff(0.9 + rn() * 0.1, 4.2, -10.6, 0.4, 0.8, rn() * 0.3, 0.25 + Math.random() * 0.2, 2.4, undefined, -0.3);
    };
  },
};
morePlaces(BUILD, {
  [TANKS]: { sky: 'day', bg: () => C('#8a4a3a'), sun: '#fff0d6', i: 3, env: 0.85, fog: '#8a4a3a', near: 34, far: 80, dust: '#ffffff' },
  [SHOP]: { sky: 'dusk', bg: () => C('#2a2348'), sun: '#ffeccb', i: 3.4, env: 1.5, fog: '#2a2348', near: 26, far: 70, dust: '#ffe8c4' },
  [FISHING]: { sky: 'night', bg: () => C('#0e1c3a'), sun: '#e6efff', i: 2.9, env: 1.5, fog: '#1a2c50', near: 40, far: 90, dust: '#ffffff' },
});

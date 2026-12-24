// Settings for the third box of mini games: a pirate cove, a lava mine, a Wild West street, a harbor fair and an aquarium.
import * as T from 'three';
import { puff } from './world.js';
import { kit, morePlaces } from './places.js';
import { CANNON, CART, DUEL, TUBS, EEL, DOCK, dock } from './minis.js';
const { col, box, cyl, orb, donut, paper, img, skyOf, add, M, mat, glow, floor, many, ray, crowd, soft, paint, gloss, metal, lit, clamp, rn, C, rnd, TAU } = kit;
const wood = (a, b) => (q, x, y, z) => q.set(a).lerp(C(b), clamp(0.4 + 0.3 * Math.sin(x * 9 + z * 2) + 0.25 * Math.sin(y * 23 + x)));
const sign = (text, w, h, bg, fg, font = 'Bagel') =>
  new T.MeshStandardMaterial({
    roughness: 0.7,
    map: paper(512, Math.round((512 * h) / w), (x, W, H) => {
      x.fillStyle = bg;
      x.fillRect(0, 0, W, H);
      x.strokeStyle = fg;
      x.lineWidth = 8;
      x.strokeRect(12, 12, W - 24, H - 24);
      x.fillStyle = fg;
      let s = H * 0.6;
      x.font = `900 ${s}px ${font}, sans-serif`;
      s *= Math.min(1, (W * 0.84) / x.measureText(text).width);
      x.font = `900 ${s}px ${font}, sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(text, W / 2, H / 2 + s * 0.05);
    }),
  });
const plate = (m, w, h, x, y, z, ry = 0) => {
  const q = add(new T.Mesh(new T.PlaneGeometry(w, h), mat(m)));
  q.position.set(x, y, z);
  q.rotation.y = ry;
  return q;
};
// lumpy rock: a ball pushed about, darker underneath
const rock = (x, y, z, a, b, d, top, low, sd, n = 14) => {
  const g = new T.SphereGeometry(1, n, (n * 0.7) | 0),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i),
      Y = p.getY(i),
      Z = p.getZ(i),
      k = 1 + 0.2 * Math.sin(X * 3.1 + sd) * Math.cos(Z * 2.7 + sd * 2) + 0.13 * Math.sin(Y * 6 + X * 4 + sd) + 0.07 * Math.sin(Z * 11 + Y * 9 + sd);
    p.setXYZ(i, X * k * a, Y * k * b, Z * k * d);
  }
  g.computeVertexNormals();
  return col(g.translate(x, y, z), (q, X, Y) => q.set(low).lerp(C(top), clamp((Y - y) / b / 1.6 + 0.5)));
};

const BUILD = {
  // ---- a pirate cove, late in the afternoon ------------------------------------------------------------------
  [CANNON]() {
    // barrels hold the raft up
    many(
      (() => {
        const g = new T.LatheGeometry(
          [
            [0.001, -0.6],
            [0.3, -0.6],
            [0.42, 0],
            [0.3, 0.6],
            [0.001, 0.6],
          ].map(q => new T.Vector2(...q)),
          18,
        ).rotateZ(Math.PI / 2);
        return col(g, wood('#9a5f2e', '#5d3614'));
      })(),
      paint,
      14,
      (o, i) => o.position.set(i < 7 ? -2.3 : 2.3, -0.42, -2.7 + (i % 7) * 0.9),
    );
    // the ship: a round-bellied thing with a grin
    const hull = new T.Shape();
    hull.moveTo(-7.4, 2.5);
    hull.quadraticCurveTo(-6.6, -0.6, -4.6, -1.2);
    hull.lineTo(4.6, -1.2);
    hull.quadraticCurveTo(6.8, -0.4, 7.6, 3.1);
    hull.lineTo(4.9, 2.7);
    hull.lineTo(4.7, 1.5);
    hull.lineTo(-4.2, 1.5);
    hull.lineTo(-4.4, 2.5);
    hull.closePath();
    M([
      col(new T.ExtrudeGeometry(hull, { depth: 3, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.5, bevelSegments: 4 }).translate(0, -0.05, -11), (q, x, y) =>
        q.set(y > 1.15 && y < 1.4 ? '#f4c542' : y < 0.1 ? '#b8402f' : Math.sin(y * 17) > 0.86 ? '#7a4a24' : '#c08048'),
      ),
      box(9, 0.1, 3.6, 0.2, 1.46, -9.5, wood('#b98a55', '#8f6636')),
      ...[-3.6, -1.9, 1.9, 3.6].map(x => box(0.14, 0.75, 0.14, x, 1.85, -7.62, '#6b3f1c')),
      ...[-1, 1].map(s => box(2.1, 0.12, 0.2, s * 2.75, 2.24, -7.62, '#6b3f1c')),
      ...[-3.6, 3.7].map(x => cyl(0.16, 0.22, 11, x, 7, -10.2, '#7a4a24', 14)),
      ...[-3.6, 3.7].map(x => cyl(0.08, 0.08, 5.2, x, 9.6, -10.1, '#6b3f1c', 10, 0, Math.PI / 2)),
      box(1.6, 2, 2.2, -5.7, 3.2, -9.8, wood('#a5662f', '#7a4a24')),
      box(2.1, 0.16, 2.7, -5.7, 4.25, -9.8, '#f4c542'),
      ...[-1, 1].map(s => box(0.5, 0.6, 0.05, -5.7 + s * 0.4, 3.35, -8.68, '#ffd98a')),
    ]);
    // sails with somebody's lunch on them
    const cloth = paper(256, 256, (x, w) => {
      x.fillStyle = '#efe3c6';
      x.fillRect(0, 0, w, w);
      x.fillStyle = 'rgba(200,60,48,.92)';
      for (let i = 0; i < 4; i++) x.fillRect(i * 64, 0, 32, w);
      x.fillStyle = '#1d242b';
      x.beginPath();
      x.ellipse(128, 128, 74, 74, 0, 0, 7);
      x.fill();
      x.strokeStyle = x.fillStyle = '#fffdf4';
      x.lineWidth = 9;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(84, 128);
      x.lineTo(160, 128);
      for (let i = 0; i < 4; i++) {
        x.moveTo(98 + i * 16, 128 - 22 + i * 3);
        x.lineTo(98 + i * 16, 128 + 22 - i * 3);
      }
      x.moveTo(80, 128);
      x.lineTo(66, 108);
      x.moveTo(80, 128);
      x.lineTo(66, 148);
      x.stroke();
      x.beginPath();
      x.ellipse(170, 128, 20, 17, 0, 0, 7);
      x.fill();
      x.fillStyle = '#1d242b';
      x.beginPath();
      x.arc(174, 123, 5, 0, 7);
      x.fill();
    });
    const sailM = mat(new T.MeshStandardMaterial({ map: cloth, roughness: 0.9, side: T.DoubleSide }));
    const sails = [-3.6, 3.7].map(x => {
      const g = new T.PlaneGeometry(4.8, 4.4, 12, 10),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.9 * Math.cos((p.getX(i) / 4.8) * Math.PI) * Math.cos((p.getY(i) / 4.4) * Math.PI * 0.8));
      g.computeVertexNormals();
      const m = add(new T.Mesh(g, sailM));
      m.position.set(x, 7.2, -10);
      m.castShadow = true;
      return m;
    });
    // cliffs either side, with an arch
    const R = [];
    for (const [x, z, a, b, sd] of [
      [-13, -17, 4.6, 9, 1],
      [-9.5, -21, 4, 6, 2],
      [13, -18, 5, 10, 3],
      [9, -23, 4, 7, 4],
      [-15, -6, 4, 6, 5],
      [15.5, -5, 4, 5, 6],
      [0, -28, 9, 4.6, 7],
    ])
      R.push(rock(x, b * 0.25, z, a, b, a, '#e0b98c', '#7d5a48', sd, 26));
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) R.push(rock(s * (5.5 + (i % 3) * 1.4), -0.9, -4 + i * 1.7, 0.7 + (i % 2) * 0.4, 0.6, 0.7, '#cfa47c', '#5d473c', i + s * 9));
    M(R);
    const palm = [];
    for (const [x, y, z, k] of [
      [-10.5, 8.6, -16, 1.2],
      [12, 10, -16, 1.3],
      [-14.5, 5, -5, 1],
      [14.6, 4, -4, 1],
    ]) {
      palm.push(cyl(0.16 * k, 0.24 * k, 3.4 * k, x, y + 1.3 * k, z, '#8c6842', 9, 0, 0.14));
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        palm.push(col(new T.ConeGeometry(0.34 * k, 2.5 * k, 5).scale(1, 1, 0.2).rotateX(2.05).translate(0, 0.1, 1.05 * k).rotateY(a).translate(x - 0.45 * k, y + 3 * k, z), i % 2 ? '#3f9a4c' : '#2f7f3e'));
      }
    }
    M(palm);
    const lamps = M(
      [-6.9, 7.1].map((x, i) => orb('#ffd98a', x, i ? 3.7 : 3.1, -8.9, 0.22, 0.28, 0.22, 10)),
      lit,
      0,
    );
    return (t, dt) => {
      sails.forEach((m, i) => {
        m.scale.z = 1 + 0.14 * Math.sin(t * 1.3 + i * 2);
        m.rotation.z = 0.02 * Math.sin(t * 0.9 + i);
      });
      lamps.position.y = 0.05 * Math.sin(t * 1.7);
    };
  },
  // ---- the lava mine -----------------------------------------------------------------------------------------------
  [CART]() {
    const lava = paper(512, 512, (x, w) => {
      x.fillStyle = '#c42a08';
      x.fillRect(0, 0, w, w);
      const r = rnd(6);
      for (let i = 0; i < 200; i++) {
        const a = r() * w,
          b = r() * w,
          s = 18 + r() * 70,
          c = r() < 0.55 ? '255,176,32' : '92,16,8';
        for (const X of [a - w, a, a + w])
          for (const Y of [b - w, b, b + w]) {
            if (X < -s || Y < -s || X > w + s || Y > w + s) continue;
            const g = x.createRadialGradient(X, Y, 0, X, Y, s);
            g.addColorStop(0, `rgba(${c},.62)`);
            g.addColorStop(1, `rgba(${c},0)`);
            x.fillStyle = g;
            x.fillRect(X - s, Y - s, s * 2, s * 2);
          }
      }
    });
    lava.repeat.set(5, 14);
    const river = floor(new T.PlaneGeometry(44, 120), new T.MeshBasicMaterial({ map: lava, toneMapped: false }), -3.4);
    river.position.z = -44;
    river.receiveShadow = false;
    // walls: a stretch of cave that comes round again and again
    const SEG = 16,
      wall = [];
    for (const s of [-1, 1])
      for (let i = 0; i < 9; i++) {
        const y = -3 + (i % 3) * 3.6;
        wall.push(rock(s * (7.4 + ((i * 7) % 3) * 0.7 - (i % 3 === 2 ? 1.1 : 0)), y, -((i / 3) | 0) * 5.4 - 2.6, 2.6, 2.6, 3.4, '#8a5a52', '#3a1d22', i * 2 + s * 5, 12));
      }
    for (let i = 0; i < 7; i++) {
      const h = 1.2 + ((i * 5) % 4) * 0.5;
      wall.push(col(new T.ConeGeometry(0.42, h, 8, 3).rotateX(Math.PI).translate(-4.6 + ((i * 3.7) % 9.4), 8.2 - h / 2, -i * 2.2 - 1), (q, x, y) => q.set('#4a2a30').lerp(C('#a8705c'), clamp((8 - y) * 0.4))));
    }
    // timber frames with a lamp
    wall.push(...[-1, 1].map(s => box(0.42, 10, 0.42, s * 5.2, 2.4, -8, wood('#7a5430', '#4f331a'))), box(11, 0.46, 0.5, 0, 7.3, -8, wood('#8a6238', '#573a1e')));
    const walls = many(
      M(wall).geometry.clone(),
      paint,
      6,
      (o, i) => o.position.set(0, 0, -i * SEG),
      0,
    );
    walls.parent.children[walls.parent.children.indexOf(walls) - 1].visible = false;
    const lamps = many(orb('#ffd98a', 0, 0, 0, 0.24, 0.32, 0.24, 10), lit, 12, () => {}),
      gems = many(
        col(new T.OctahedronGeometry(0.42).scale(0.6, 1.5, 0.6), (q, x, y) => q.set('#ffffff').lerp(C('#c9f4ff'), clamp(0.5 - y))),
        lit,
        36,
        (o, i, im) => im.setColorAt(i, C(['#1fc8ff', '#a45cff', '#38f0a0'][i % 3])),
      );
    // piles of rock and lava bubbles far below
    const glowM = floor(new T.PlaneGeometry(26, 90), glow('#ff5a1a', 0.34, soft()), -2.9);
    glowM.position.z = -30;
    return (t, dt, S) => {
      const at = S.cam || 0,
        off = at % SEG;
      lava.offset.set(0.02 * Math.sin(t * 0.3), (at / (120 / 14)) % 1);
      for (let i = 0; i < 6; i++) walls.at(i, o => (o.position.set(0, 0, 12 + off - i * SEG), o.rotation.set(0, 0, 0), o.scale.setScalar(1)));
      for (let i = 0; i < 12; i++)
        lamps.at(i, o => {
          o.scale.setScalar(1 + 0.12 * Math.sin(t * 9 + i * 3));
          o.position.set(i % 2 ? 4.7 : -4.7, 6.2, 12 + off - (i >> 1) * SEG - 8);
        });
      for (let i = 0; i < 36; i++)
        gems.at(i, o => {
          const r = Math.sin(i * 91.7) * 0.5 + 0.5;
          o.scale.setScalar(0.6 + r);
          o.rotation.set(0.4 * Math.sin(i * 5), i, 0.5 * Math.cos(i * 3));
          o.position.set((i % 2 ? 1 : -1) * (5 + r * 0.9), -1.2 + ((i * 1.7) % 6), 12 + ((at + i * 2.6) % 96) - 88);
        });
      if (Math.random() < dt * 26) puff(rn() * 10, -3.2, -Math.random() * 30, rn(), 2.5 + Math.random() * 3, rn() + 3, 0.06 + Math.random() * 0.07, 1.8, EMBER, 0.6);
    };
  },
  // ---- the main street, one minute to twelve ---------------------------------------------------------------------------
  [DUEL]() {
    floor(new T.PlaneGeometry(70, 60), new T.MeshStandardMaterial({ map: img('p_sand', 1, 10), normalMap: img('p_sand_n', 0, 10), color: '#e8b98a', roughness: 1 }));
    // mesas a long way off
    M(
      [
        [-24, -46, 9, 11],
        [-8, -56, 7, 8],
        [13, -52, 8, 13],
        [30, -48, 9, 9],
      ].map(([x, z, r, h], i) =>
        col(new T.CylinderGeometry(r * 0.72, r, h, 14, 7).translate(x, h / 2 - 0.5, z), (q, X, y) => q.set(['#c4623c', '#d98a5a', '#b8543a', '#e0a070'][((y * 1.1) | 0) % 4])),
      ),
      paint,
      0,
    );
    const P = [],
      house = (x, w, h, d, c, trim, porch = 1) => {
        const z = -7.4;
        P.push(box(w, h, d, x, h / 2, z - d / 2, wood(c, '#8a6a4a')), box(w + 0.3, 0.3, 0.4, x, h + 0.02, z, trim), box(w * 0.5, 0.7, 0.3, x, h + 0.45, z, trim));
        if (porch) {
          P.push(box(w, 0.16, 1.7, x, 2.75, z + 0.8, trim), box(w, 0.18, 1.7, x, 0.09, z + 0.8, wood('#a87845', '#7a5430')));
          for (const s of [-1, 0, 1]) P.push(cyl(0.08, 0.08, 2.7, x + s * (w / 2 - 0.15), 1.4, z + 1.5, '#7a5430', 8));
        }
        for (const s of [-1, 1]) P.push(box(0.95, 1.2, 0.08, x + s * w * 0.27, h - 1.35, z + 0.04, '#5d3f26'), box(0.75, 1, 0.1, x + s * w * 0.27, h - 1.35, z + 0.06, '#ffe2a0'));
      };
    house(-5.4, 3.9, 5.4, 3, '#c9824e', '#7a2f2a');
    house(5.5, 3.9, 5.1, 3, '#7fa8a0', '#2f5a5a');
    house(-10.2, 4.6, 4.4, 3, '#d9b36a', '#8a5a2a');
    house(10.4, 4.8, 4.6, 3, '#b86a5a', '#5a2f3a');
    // the church, whose bell decides everything
    P.push(
      box(3.4, 5.2, 3.6, 0, 2.6, -10.6, wood('#f4ead6', '#d9c7a8')),
      ...[-0.85, 0.85].flatMap(x => [-0.85, 0.85].map(z => box(0.24, 2.1, 0.24, x, 6.25, -10 + z, '#e6d8bc'))),
      box(2.1, 0.2, 2.1, 0, 5.3, -10, '#7a5430'),
      col(new T.ConeGeometry(1.75, 2.1, 4).rotateY(Math.PI / 4).translate(0, 8.35, -10), '#a83a2e'),
      box(1.1, 2, 0.1, 0, 1, -8.76, '#7a3f22'),
      donut('#5d3f26', 0.62, 0.09, 0, 3.7, -8.78, 0, 30),
      cyl(0.6, 0.6, 0.08, 0, 3.7, -8.8, '#fffaf0', 30, Math.PI / 2),
      box(0.07, 0.46, 0.05, 0, 3.9, -8.72, '#1d242b'),
      box(0.06, 0.34, 0.05, -0.02, 3.86, -8.72, '#1d242b'),
    );
    for (const [x, z, k] of [
      [-4.4, -3.6, 1],
      [4.7, -2.6, 1.2],
      [-7.5, 0.6, 0.9],
      [7.8, 1.4, 1.1],
    ])
      P.push(
        col(new T.CapsuleGeometry(0.26 * k, 1.7 * k, 6, 12).translate(x, 1.05 * k, z), CACT),
        ...[-1, 1].flatMap(s => [
          col(new T.CapsuleGeometry(0.15 * k, 0.4 * k, 5, 10).rotateZ(Math.PI / 2).translate(x + s * 0.42 * k, (1 + s * 0.22) * k, z), CACT),
          col(new T.CapsuleGeometry(0.15 * k, 0.6 * k, 5, 10).translate(x + s * 0.7 * k, (1.35 + s * 0.22) * k, z), CACT),
        ]),
        orb('#ff6aa0', x, 2.2 * k, z, 0.12 * k, 0.09 * k, 0.12 * k, 8),
      );
    P.push(...[-3.1, 3.2].flatMap(x => [cyl(0.36, 0.36, 0.8, x, 0.4, -5.4, '#a5662f', 16), donut('#3b434b', 0.37, 0.03, x, 0.2, -5.4), donut('#3b434b', 0.37, 0.03, x, 0.62, -5.4)]));
    M(P);
    plate(sign('SALOON', 3, 0.7, '#7a2f2a', '#ffd98a'), 3, 0.7, -5.4, 3.4, -7.33);
    plate(sign('FISH BANK', 3, 0.7, '#2f5a5a', '#fff2d0'), 3, 0.7, 5.5, 3.4, -7.33);
    plate(sign('SHERIFF', 3, 0.7, '#8a5a2a', '#fff2d0'), 3, 0.7, -10.2, 3.2, -7.33);
    const bell = new T.Group();
    add(bell);
    bell.position.set(0, 7.1, -10);
    const bm = new T.Mesh(
      col(
        new T.LatheGeometry(
          [
            [0.02, 0],
            [0.3, -0.05],
            [0.4, -0.5],
            [0.62, -0.95],
            [0.68, -1.05],
          ].map(q => new T.Vector2(...q)),
          26,
        ),
        '#e8b23a',
      ),
      metal,
    );
    bm.material.side = T.FrontSide;
    bm.castShadow = true;
    bell.add(bm);
    const cheer = crowd([
      ...[-6.6, -5.6, -4.4].map(x => [x, 0.18, -6.3, 0, 0.95]),
      ...[4.4, 5.6, 6.7].map(x => [x, 0.18, -6.3, 0, 0.95]),
      [-9.5, 0.18, -6.2, 0.3, 0.95],
      [9.6, 0.18, -6.2, -0.3, 0.95],
    ]);
    // tumbleweed
    const weed = many(
      (() => {
        const L = [];
        for (let i = 0; i < 9; i++) L.push(col(new T.TorusGeometry(0.42, 0.022, 4, 18).rotateX(i * 0.7).rotateY(i * 1.3), i % 2 ? '#a5793f' : '#c9a05a'));
        return mergeAll(L);
      })(),
      paint,
      2,
      () => {},
      1,
    );
    return (t, dt, S) => {
      const v = S.ring || 0;
      bell.rotation.z = 1.05 * v * Math.sin(t * 11);
      cheer(t, 0.15 + 0.95 * v);
      for (let i = 0; i < 2; i++)
        weed.at(i, o => {
          const u = ((t * (0.09 + i * 0.03) + i * 0.5) % 1) * 30 - 15;
          o.position.set(i ? -u : u, 0.42 + 0.35 * Math.abs(Math.sin(u * 1.4)), -3.4 - i * 1.5);
          o.rotation.set(0.4, 0, (i ? 1 : -1) * u * 2);
          o.scale.setScalar(1);
        });
      if (Math.random() < dt * 5) puff(-9, 0.3 + Math.random(), rn() * 14 - 2, 3 + Math.random() * 2, 0.2, rn(), 0.2 + Math.random() * 0.3, 3, DUSTY, 0);
    };
  },
  // ---- the harbor fair --------------------------------------------------------------------------------------------------
  [TUBS]() {
    // the dock is made of rings, so the outside can drop off
    const rings = DOCK.map(([, r], i) => {
      const r1 = r,
        r0 = DOCK[i + 1]?.[1] ?? 0,
        n = 44,
        L = [];
      if (r0) {
        for (let k = 0; k < n; k++) {
          const a0 = (k / n) * TAU + 0.004,
            a1 = ((k + 1) / n) * TAU - 0.004,
            s = new T.Shape();
          s.absarc(0, 0, r1, a0, a1, false);
          s.absarc(0, 0, r0 + 0.01, a1, a0, true);
          s.closePath();
          const c = k % 2 ? ['#d9553f', '#f4efe2', '#2f7fb0', '#f4c542', '#d9553f'][i] : ['#f4efe2', '#e2a24a', '#f4efe2', '#d9553f', '#f4efe2'][i];
          L.push(col(new T.ExtrudeGeometry(s, { depth: 0.26, bevelEnabled: false, curveSegments: 3 }).rotateX(-Math.PI / 2).translate(0, -0.265, 0), (q, x, y, z) => q.set(c).lerp(C('#7a5430'), y < -0.05 ? 0.7 : 0.1 + 0.1 * Math.sin(x * 13 + z * 11))));
        }
      } else {
        for (let k = 0; k < 6; k++) L.push(cyl(r1 * (1 - k / 6), r1 * (1 - k / 6), 0.26 + k * 0.002, 0, -0.135 + k * 0.001, 0, k % 2 ? '#d9553f' : '#f4efe2', 44));
      }
      L.push(...(i < 4 ? [donut('#6b4526', r1 - 0.03, 0.07, 0, -0.16, 0, Math.PI / 2, 60)] : []));
      const m = M(L, gloss);
      m.t = 0;
      m.gone = DOCK[i + 1]?.[0] ?? 1e9;
      return m;
    });
    M(
      [...Array(9)].map((_, i) => {
        const a = (i / 9) * TAU;
        return cyl(0.13, 0.13, 4, Math.cos(a) * 1.3, -2.2, Math.sin(a) * 1.3, '#6b4526', 10);
      }),
    );
    // big wheel
    const wheel = new T.Group();
    add(wheel);
    wheel.position.set(-3.6, 6.4, -21);
    {
      const L = [donut('#ff5ab0', 5.6, 0.16, 0, 0, 0.6, 0, 60), donut('#ff5ab0', 5.6, 0.16, 0, 0, -0.6, 0, 60), cyl(0.5, 0.5, 1.8, 0, 0, 0, '#ffd62e', 20, Math.PI / 2)];
      for (let i = 0; i < 10; i++) L.push(col(new T.BoxGeometry(0.14, 5.6, 0.14).translate(0, 2.8, 0).rotateZ((i / 10) * TAU), i % 2 ? '#ffffff' : '#24b3ff'));
      const m = new T.Mesh(mergeAll(L), gloss);
      wheel.add(m);
    }
    const cabs = many(mergeAll([box(1.3, 0.75, 1.1, 0, -0.85, 0, '#ffffff'), col(new T.ConeGeometry(0.95, 0.6, 6).translate(0, 0.35, 0), '#ffffff'), cyl(0.04, 0.04, 1, 0, -0.1, 0.5, '#888888', 6)]), gloss, 10, (o, i, im) => im.setColorAt(i, C(['#ff4b3e', '#ffc21f', '#24b3ff', '#38c95f', '#a45cff'][i % 5])));
    M([-1, 1].map(s => cyl(0.18, 0.24, 9, -3.6 + s * 2.3, 2.2, -21, '#d9dfe4', 10, 0, s * 0.5)));
    // tents and stalls along the quay
    const Q = [box(60, 2.4, 6, 0, -1, -19, '#8a7a6a'), box(60, 0.2, 6.2, 0, 0.25, -19, '#c9b79c')];
    for (const [x, c, k] of [
      [-10.5, '#ff4b3e', 1.1],
      [4.4, '#24b3ff', 1.2],
      [9.6, '#ffc21f', 1],
      [14, '#a45cff', 1.2],
      [-15, '#38c95f', 1.2],
    ]) {
      const n = 14,
        g = new T.CylinderGeometry(1.9 * k, 1.9 * k, 2 * k, n, 1).translate(x, 1.3 * k, -17.4),
        h = new T.ConeGeometry(2.25 * k, 1.9 * k, n, 1).translate(x, 3.2 * k, -17.4);
      for (const q of [g, h]) Q.push(col(q, (o, X, y, z) => o.set(((Math.atan2(z + 17.4, X - x) / TAU + 1) * n) % 2 < 1 ? c : '#fffaf0')));
      Q.push(cyl(0.05, 0.05, 1, x, 4.5 * k, -17.4, '#6b4526', 6), box(0.6, 0.34, 0.03, x + 0.32, 4.8 * k, -17.4, c));
    }
    M(Q);
    const cheer = crowd(Array.from({ length: 26 }, (_, i) => [(i - 12.5) * 0.98 + rn() * 0.2, 0.35, -16.2 - (i % 2) * 0.5, rn() * 0.4, 0.95]));
    const bulbs = many(orb('#ffffff', 0, 0, 0, 0.13, 0.13, 0.13, 8), lit, 46, (o, i, im) => {
      const u = i / 45;
      o.position.set(-14 + 28 * u, 6 - 1.1 * Math.sin(((u * 4) % 1) * Math.PI), -15.8);
      im.setColorAt(i, C(['#ff4b3e', '#ffd62e', '#24b3ff', '#7dff5a'][i % 4]));
    });
    M([0, 1, 2, 3, 4].map(i => cyl(0.08, 0.1, 6.2, -14 + i * 7, 3, -15.8, '#d9dfe4', 8)));
    // balloons and a few rubber ducks bobbing about
    const duck = many(
      mergeAll([orb('#ffd21f', 0, 0.2, 0, 0.42, 0.3, 0.52, 16), orb('#ffd21f', 0, 0.62, 0.26, 0.27, 0.27, 0.27, 14), orb('#ff8a1f', 0, 0.58, 0.55, 0.13, 0.05, 0.12, 8), ...[-1, 1].map(s => orb('#14202a', s * 0.12, 0.7, 0.48, 0.045, 0.045, 0.03, 8))]),
      gloss,
      7,
      () => {},
    );
    return (t, dt, S) => {
      const c = S.now ?? 0;
      rings.forEach((m, i) => {
        const left = m.gone - c;
        if (left > 0) {
          m.position.set(left < 2.6 ? rn() * 0.05 : 0, left < 2.6 ? -0.04 + 0.04 * Math.sin(t * 40) : 0, 0);
          m.visible = true;
        } else if (m.visible) {
          const u = -left;
          m.position.y = -4 * u * u;
          m.rotation.set(0.12 * u, 0, 0.16 * u);
          if (u < 0.1) for (let k = 0; k < 6; k++) puff(Math.cos(k + t) * DOCK[i][1], 0, Math.sin(k + t) * DOCK[i][1], rn() * 3, 3 + Math.random() * 3, rn() * 3, 0.2, 0.9);
          if (u > 1.3) m.visible = false;
        }
      });
      wheel.rotation.z = t * 0.16;
      for (let i = 0; i < 10; i++)
        cabs.at(i, o => {
          const a = (i / 10) * TAU + t * 0.16;
          o.position.set(-3.6 + Math.cos(a) * 5.6, 6.4 + Math.sin(a) * 5.6, -21);
          o.rotation.z = 0.1 * Math.sin(t * 1.4 + i);
          o.scale.setScalar(1);
        });
      for (let i = 0; i < 7; i++)
        duck.at(i, o => {
          const a = i * 0.9 + t * 0.05,
            d = 7 + (i % 3) * 1.2;
          o.position.set(Math.cos(a) * d, -0.5 + 0.09 * Math.sin(t * 1.8 + i * 2), Math.sin(a) * d);
          o.rotation.set(0, i * 2 + t * 0.3, 0.1 * Math.sin(t * 1.5 + i));
          o.scale.setScalar(0.9);
        });
      cheer(t, 0.6);
    };
  },
  // ---- after closing time at the aquarium ------------------------------------------------------------------------------------
  [EEL]() {
    const tile = paper(256, 256, x => {
      x.fillStyle = '#0f3a4a';
      x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          x.fillStyle = ['#1f6f80', '#1a6374', '#277d8c'][(i * 3 + j * 2) % 3];
          x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60);
        }
    });
    tile.repeat.set(7, 7);
    floor(new T.PlaneGeometry(26, 26), new T.MeshPhysicalMaterial({ map: tile, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.1 }));
    // the big window
    const deep = paper(256, 256, (x, w) => {
      const g = x.createLinearGradient(0, 0, 0, w);
      g.addColorStop(0, '#7fe6f4');
      g.addColorStop(0.35, '#1f9ec4');
      g.addColorStop(1, '#073a63');
      x.fillStyle = g;
      x.fillRect(0, 0, w, w);
    });
    plate(new T.MeshBasicMaterial({ map: deep, toneMapped: false, fog: false }), 22, 11, 0, 5.6, -10.6);
    const beams = [-5, -1.5, 2.4, 6].map((x, i) => {
      const m = ray('#c9f8ff', 1.5, 11, 0.2);
      m.position.set(x, 11, -9.6);
      m.rotation.z = 0.2 - i * 0.05;
      return m;
    });
    const coral = [],
      r = rnd(23),
      CS = ['#ff6a8a', '#ff9a4a', '#ffd24a', '#c46aff', '#4affc0'];
    for (let i = 0; i < 26; i++) {
      const x = -10 + i * 0.8 + r() * 0.5,
        z = -8.8 - r() * 1.4,
        c = CS[(r() * 5) | 0],
        k = 0.6 + r() * 0.9;
      if (i % 3 === 0) coral.push(rock(x, 0.7, z, 0.8 * k, 0.8 * k, 0.6, '#5a7f8a', '#1a3a4a', i, 10));
      for (let j = 0; j < 4; j++) coral.push(col(new T.CapsuleGeometry(0.09 * k, 0.9 * k, 4, 7).translate(0, 0.5 * k, 0).rotateZ((r() - 0.5) * 1.5).rotateX((r() - 0.5) * 0.8).translate(x, 0.6, z), c));
    }
    coral.push(rock(0, 0.05, -9.4, 11, 0.7, 1.2, '#e0cfa0', '#8a7a5a', 3, 20));
    M(coral);
    // the frame round the glass
    M([box(24, 0.8, 0.7, 0, 0.2, -7.8, '#1c3440'), box(24, 1.1, 0.9, 0, 9.6, -7.8, '#1c3440'), ...[-9, -4.6, 4.6, 9].map(x => box(0.42, 10, 0.6, x, 5, -7.8, '#1c3440'))]);
    const glass = plate(new T.MeshPhysicalMaterial({ color: '#bfeffc', transparent: true, opacity: 0.1, roughness: 0.03, depthWrite: false }), 22, 9, 0, 5, -7.7);
    glass.renderOrder = 6;
    plate(sign('DO NOT TAP THE GLASS', 3.4, 0.6, '#ffc531', '#14202a'), 3.4, 0.6, 0, 9.6, -7.3);
    const fishG = mergeAll([orb('#ffffff', 0, 0, 0, 0.16, 0.24, 0.42, 12), col(new T.ConeGeometry(0.2, 0.3, 4).rotateX(Math.PI / 2).scale(0.3, 1, 1).translate(0, 0, -0.5), '#ffffff'), ...[-1, 1].map(s => orb('#0d1418', s * 0.13, 0.06, 0.24, 0.04, 0.05, 0.05, 6))]),
      shoal = many(fishG, gloss, 40, (o, i, im) => im.setColorAt(i, C(['#ff9a2e', '#ffe14a', '#4ad8ff', '#ff6aa0', '#8affa0'][i % 5])));
    const whale = M([orb((q, x, y) => q.set(y < -0.1 ? '#e8f4f6' : '#4a7f9f'), 0, 0, 0, 2.2, 0.8, 0.8, 24), col(new T.ConeGeometry(0.8, 1.2, 4).scale(1, 1, 0.2).rotateZ(Math.PI / 2).rotateX(Math.PI / 2).translate(-2.4, 0.1, 0), '#4a7f9f'), orb('#0d1418', 1.5, 0.1, 0.62, 0.08, 0.1, 0.06, 8)], gloss, 0);
    M([-1, 1].flatMap(s => [box(0.5, 9, 14, s * 8.4, 4.5, -1, '#173844'), ...[0, 1].map(i => box(0.2, 2.6, 3, s * 8.1, 3.6, -4 + i * 4.6, '#0c242e'))]));
    const jelly = many(mergeAll([col(new T.SphereGeometry(0.5, 16, 8, 0, TAU, 0, Math.PI / 2), '#ffffff'), ...[0, 1, 2, 3, 4].map(i => cyl(0.025, 0.01, 1, Math.cos(i * 1.26) * 0.26, -0.5, Math.sin(i * 1.26) * 0.26, '#ffffff', 5))]), lit, 4, (o, i, im) => im.setColorAt(i, C(['#ff8ae0', '#8affea', '#c49aff', '#ffd98a'][i])));
    const pool = floor(new T.PlaneGeometry(11, 9), glow('#38d8ff', 0.3, soft()), 0.02);
    pool.position.z = -3;
    const cheer = crowd([-1, 1].flatMap(s => [0, 1, 2, 3].map(i => [s * (5.2 + (i % 2) * 0.9), 0, -4.6 + i * 1.5, -s * 1.2, 0.9])));
    // caught ones sit on a bench under the window
    M([box(8, 0.18, 0.9, 0, 0.46, -4.3, '#d9a441'), ...[-3, 0, 3].map(x => box(0.2, 0.44, 0.7, x, 0.22, -4.3, '#1c3440'))]);
    return (t, dt) => {
      for (let i = 0; i < 40; i++)
        shoal.at(i, o => {
          const g = i % 4,
            d = g % 2 ? 1 : -1,
            u = ((t * (0.045 + g * 0.012) + (i >> 2) * 0.021 + g * 0.27) % 1) * 24 - 12;
          o.position.set(d * u, 2.6 + g * 1.7 + 0.5 * Math.sin(i * 7.3) + 0.2 * Math.sin(t * 2 + i), -9 + 0.4 * Math.sin(i * 3.1));
          o.rotation.set(0, (d * Math.PI) / 2 + 0.16 * Math.sin(t * 9 + i), 0);
          o.scale.setScalar(0.75 + 0.3 * Math.sin(i * 1.9) ** 2);
        });
      const w = ((t * 0.022) % 1) * 34 - 17;
      whale.position.set(w, 6.3 + 0.3 * Math.sin(t * 0.7), -10);
      whale.rotation.z = 0.05 * Math.sin(t * 0.9);
      for (let i = 0; i < 4; i++)
        jelly.at(i, o => {
          o.position.set(-6 + i * 4, 3.4 + 2.4 * Math.sin(t * 0.25 + i * 1.7), -8.9);
          const s = 0.85 + 0.12 * Math.sin(t * 2.4 + i);
          o.scale.set(s, 1.7 - s, s);
        });
      beams.forEach((m, i) => (m.material.opacity = 0.13 + 0.07 * Math.sin(t * 0.8 + i * 1.7)));
      pool.material.opacity = 0.24 + 0.07 * Math.sin(t * 1.4);
      cheer(t, 0.5);
    };
  },
};
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
function mergeAll(L) {
  return mergeGeometries(L.map(g => (g.index ? g.toNonIndexed() : g)));
}
const EMBER = C('#ff9a2e'),
  DUSTY = C('#e8c49a'),
  CACT = (q, x, y, z) => q.set('#3f8f4c').lerp(C('#1f5a34'), 0.5 + 0.5 * Math.sin(Math.atan2(z, x) * 9 + x * 18));
morePlaces(BUILD, {
  [CANNON]: { sky: 'dusk', bg: () => skyOf('p_beach'), sun: '#ffd9a0', i: 3.1, env: 0.9, fog: '#cfeaf4', near: 80, far: 300, water: '#128a9c', shelf: '#2fb4b8', seaY: -0.75 },
  [CART]: { sky: 'night', bg: () => C('#2a0d10'), sun: '#ffb27a', i: 2.5, env: 1.25, fog: '#3a1210', near: 26, far: 74, dust: '#d9b8a0' },
  [DUEL]: { sky: 'dusk', bg: () => C('#f2b27a'), sun: '#ffdca0', i: 3.3, env: 0.85, fog: '#f2b27a', near: 34, far: 120, dust: '#e8c49a' },
  [TUBS]: { sky: 'dusk', bg: () => skyOf('p_harbour'), sun: '#ffd0a0', i: 2.9, env: 0.95, fog: '#d98a78', near: 60, far: 300, water: '#1d5f7c', shelf: '#1d5f7c', seaY: -0.9 },
  [EEL]: { sky: 'night', bg: () => C('#04202c'), sun: '#d6f4ff', i: 2.3, env: 1.4, fog: '#04202c', near: 28, far: 60, dust: '#c9f4ff' },
});

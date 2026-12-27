// Everything that makes Frostwatch feel lived in. Nothing here changes the rules: it can all be left out and the game still plays.
// decorate(kit) builds it once; the function it returns moves it every frame.
import { Mesh, Group, Basic, Lit, Texture, Plane, Instanced, Colour, Matrix } from './three-names.js';
import { ROOMS, POND, roomOf, dist, SITES } from './rules.js';
const X = x => x - 30,
  Z = z => z - 25.5,
  Q = Math.PI / 2,
  TAU = Math.PI * 2;

// ---- pictures painted on a canvas: roof signs, posters, light pools ----------------------------------------------------
const paint = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  f(c.getContext('2d'), w, h);
  const t = new Texture(c);
  t.colorSpace = 'srgb';
  t.needsUpdate = true;
  return t;
};
const words = (g, s, x, y, size, col, max, font = 'Bagel') => {
  g.font = `${size}px ${font}, sans-serif`;
  g.fillStyle = col;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(s, x, y, max);
};
const POSTERS = {
  wanted: ['#f3e0b8', '#7a2a1c', 'WANTED', 'ONE SEAL', 'smells of herring'],
  wash: ['#bfe8f2', '#0f5f6b', 'WASH YOUR', 'FLIPPERS', 'yes, both'],
  toy: ['#ffd0c4', '#9c1d0f', 'THE HERRING', 'IS NOT A TOY', 'it is a bit'],
  hang: ['#d8efc4', '#24592b', 'HANG IN', 'THERE', "it's only winter"],
  warm: ['#ffe3a0', '#8a4a00', 'STAY WARM', 'STAY ALIVE', 'huddle up'],
  zip: ['#d9d2f5', '#3b2a7a', 'CHECK FOR', 'ZIPPERS', 'be polite about it'],
  fish: ['#c4dcf7', '#114c77', 'FISH FRIDAY', 'IS EVERY DAY', 'also breakfast'],
  belt: ['#ffd9b0', '#7a3a10', 'NO SLEDDING', 'INDOORS', '(again, Gus)'],
};
const poster = k =>
  paint(256, 190, (g, w, h) => {
    const [bg, ink, a, b, c] = POSTERS[k];
    g.fillStyle = '#fff';
    g.fillRect(0, 0, w, h);
    g.fillStyle = bg;
    g.fillRect(9, 9, w - 18, h - 18);
    words(g, a, w / 2, 48, 36, ink, 226);
    words(g, b, w / 2, 98, 43, ink, 226);
    words(g, c, w / 2, 152, 25, ink, 220, 'Archivo');
  });

export function decorate(kit) {
  const { Build, C, box, cyl, ball, ring, cone, scene, interiors, roofs, turnGroup } = kit;
  const move = []; // things that move: [room or -1 for outside, function(clock, dt)]
  const inRoom = ROOMS.map(r => new Build());
  const add = (parent, x, y, z) => {
    const g = new Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };
  const flat = (parent, tex, x, y, z, w, h, wall, o = {}) => {
    const m = new Mesh(
      new Plane(w, h),
      new Basic({
        map: tex,
        transparent: !!o.clear,
        toneMapped: false,
        depthWrite: !o.clear,
        ...(o.glow ? { blending: 2 } : {}),
        opacity: o.a ?? 1,
        color: o.c || '#ffffff',
      }),
    );
    if (!wall) m.rotation.x = -Q;
    m.position.set(x, y, z);
    m.renderOrder = o.clear ? 2 : 0;
    parent.add(m);
    return m;
  };

  // ---- roofs you can read from outside: a painted sign, icicles, and a few that wear something of their own ------------
  for (const r of ROOMS) {
    if (r.secret) continue;
    const w = Math.min(r.w - 1.6, 0.42 * r.n.length + 0.9),
      t = paint(512, 128, (g, W, H) => {
        g.fillStyle = 'rgba(40,40,90,.38)';
        g.beginPath();
        g.roundRect(10, 26, W - 14, H - 34, 18);
        g.fill();
        for (let i = 0; i < 3; i++) {
          g.fillStyle = ['#a5683a', '#96592f', '#8a4f2a'][i];
          g.beginPath();
          g.roundRect(8 + (i % 2) * 6, 14 + i * 32, W - 26, 31, 7);
          g.fill();
          g.lineWidth = 2;
          for (let k = 0; k < 7; k++) {
            g.strokeStyle = k % 2 ? 'rgba(60,28,12,.4)' : 'rgba(255,214,150,.28)';
            g.beginPath();
            g.moveTo(24 + ((k * 97) % 200), 19 + i * 32 + k * 3.4);
            g.lineTo(W - 40 - ((k * 61) % 170), 20 + i * 32 + k * 3.4);
            g.stroke();
          }
        }
        words(g, r.n, W / 2, H / 2 + 5, 64, 'rgba(50,20,10,.75)', W - 70);
        words(g, r.n, W / 2, H / 2 + 1, 64, '#fff1d6', W - 70);
      });
    flat(roofs[r.i].r, t, r.cx, 0.6, r.cz + 0.35, w, w / 4, 0, { clear: 1 });
    const b = new Build();
    for (let x = r.x + 0.4, k = 0; x < r.x + r.w - 0.3; x += 0.42 + (k % 3) * 0.13, k++)
      b.add(cone(0.07, 0.22 + ((k * 7) % 5) * 0.09, 5), '#dff4fc', x, 0.02 - ((k * 7) % 5) * 0.04, r.z + r.d - 0.02, [Math.PI, 0, 0]);
    if (r.i === 2) {
      b.add(cyl(0.05, 0.05, 1.3, 6), C.metal, r.x + 1.6, 1.1, r.z + 1.7);
      b.add(ball(0.75, 14, 8), C.cream, r.x + 1.6, 1.8, r.z + 1.7, [0.9, 0.4, 0], [1, 0.28, 1]);
    }
    if (r.i === 9)
      b.add(ball(0.5), C.blue, r.x + r.w - 1.7, 0.9, r.z + 1.4, [0, 0.5, 0], [1.9, 0.8, 0.6]).add(
        cone(0.42, 0.7, 4),
        C.blue,
        r.x + r.w - 2.8,
        0.9,
        r.z + 1.95,
        [0, 0.5, Q],
        [1, 1, 0.4],
      );
    if (r.i === 8)
      b.add(ball(1.1, 16, 9), C.red, r.x + r.w - 1.9, 0.5, r.z + 1.7, [0, 0, 0], [1, 0.8, 1]).add(
        box(0.34, 0.9, 1),
        C.dark,
        r.x + r.w - 1.9,
        1,
        r.z + 2.3,
        [-0.5, 0, 0],
      );
    if (r.i === 5) {
      b.add(cyl(0.05, 0.05, 2.4, 6), C.metal, r.x + 1.3, 1.5, r.z + 1.2);
    }
    b.done(roofs[r.i].r);
  }
  // the station flag
  const flag = add(roofs[5].r, ROOMS[5].x + 1.35, 2.35, ROOMS[5].z + 1.2);
  const strips = [0, 1, 2, 3, 4].map(i => {
    const g = add(flag, 0.16 + i * 0.3, 0, 0);
    new Build().add(box(0.31, 0.8, 0.05), i % 2 ? C.cream : C.red, 0, 0, 0).done(g);
    return g;
  });
  move.push([-1, t => strips.forEach((s, i) => (s.position.z = Math.sin(t * 5 - i * 0.9) * 0.05 * (i + 1)))]);

  // ---- a pool of lamplight in every room -------------------------------------------------------------------------------
  const pool = paint(128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,255,255,1)');
    r.addColorStop(0.45, 'rgba(255,255,255,.5)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, w, w);
  });
  const TINT = [
    '#ffb45e',
    '#8fe0ff',
    '#7ff0de',
    '#c9a8ff',
    '#ff9ab4',
    '#ffc070',
    '#ffc46a',
    '#ff7a3a',
    '#ffd37a',
    '#8fd0ff',
    '#7fd4ff',
    '#6fe8d8',
    '#ffc070',
    '#c8f07a',
    '#ffb45e',
    '#ff8ae0',
    '#ffcf5a',
    '#7fb4ff',
  ];
  const pools = ROOMS.map(r =>
    flat(interiors[r.i], pool, r.cx, 0.155, r.cz, r.w * 1.05, r.d * 1.1, 0, { clear: 1, glow: 1, a: r.secret ? 0.3 : 0.12, c: TINT[r.i] }),
  );
  move.push([7, t => (pools[7].material.opacity = 0.16 + Math.sin(t * 9) * 0.03 + Math.sin(t * 23) * 0.02)]);

  // ---- the walls: posters, framed fish, shelves, lamps and bunting ------------------------------------------------------
  const hang = (room, k, x, y = 1.05, w = 1.35) => flat(interiors[room], poster(k), X(x), y, ROOMS[room].z + 0.18, w, w * 0.74, 1);
  hang(0, 'warm', 12.2);
  hang(1, 'wash', 6.4);
  hang(2, 'hang', 27.6);
  hang(3, 'belt', 38.6);
  hang(4, 'warm', 19.7);
  hang(6, 'fish', 20);
  hang(7, 'zip', 29.6);
  hang(8, 'wanted', 48.1);
  hang(9, 'fish', 48.8);
  hang(11, 'toy', 18);
  hang(12, 'belt', 42);
  hang(13, 'hang', 11.3);
  hang(5, 'wanted', 36.4);
  // bunting on the back wall of the friendlier rooms
  for (const i of [0, 4, 6, 12]) {
    const r = ROOMS[i];
    for (let x = 0.5, k = 0; x < r.w - 0.4; x += 0.45, k++)
      inRoom[i].add(
        cone(0.15, 0.27, 3),
        [C.red, C.yel, C.blue, C.teal][k % 4],
        r.x + x,
        1.62 - Math.abs(Math.sin(x * 1.05)) * 0.16,
        r.z + 0.2,
        [Math.PI, 0, 0],
        [1, 1, 0.2],
      );
  }

  // ---- room by room -----------------------------------------------------------------------------------------------------
  const R = i => inRoom[i];
  // Bunkhouse: a sleeper who never wakes, slippers, a record player
  R(0).add(ball(0.42), '#22333d', X(6), 0.98, Z(8.3), [0, 0, 0], [1.1, 0.75, 1.3]).add(ball(0.2), C.red, X(6), 1.15, Z(7.9));
  for (const [x, a] of [
    [7.3, 0.2],
    [7.65, -0.1],
  ])
    R(0).add(ball(0.15, 8, 6), C.pink, X(x), 0.2, Z(9.9), [0, a, 0], [0.8, 0.5, 1.5]);
  R(0)
    .add(box(0.9, 0.55, 0.6), C.brown, X(12.7), 0.42, Z(14.6))
    .add(cyl(0.3, 0.3, 0.06, 20), '#14222b', X(12.7), 0.74, Z(14.6))
    .add(cone(0.42, 0.62, 14), C.yel, X(13), 1.15, Z(14.45), [2.3, 0, -0.5]);
  move.push([0, (t, dt) => Math.random() < dt * 1.1 && kit.word(X(6.3), 1.5, Z(8), 'z', '#dff4fc')]);
  // Laundry: drums that turn, a line of drying scarves, soap bubbles, a duck
  const drums = [
    [5.6, 17],
    [12.6, 16.7],
    [11.8, 20.7],
  ].map(([x, z]) => {
    const g = add(interiors[1], X(x), 0.7, Z(z) + 0.66);
    new Build()
      .add(ball(0.1, 8, 6), C.red, 0.12, 0, 0)
      .add(ball(0.09, 8, 6), C.yel, -0.1, 0.09, 0)
      .add(ball(0.08, 8, 6), C.snow, -0.04, -0.13, 0)
      .done(g, false);
    return g;
  });
  [C.red, C.yel, C.blue, C.pink, C.teal, C.org].forEach((c, i) =>
    R(1).add(box(0.34, 0.75 - (i % 2) * 0.2, 0.05), c, X(7.6 + i * 0.62), 1.25, Z(15.85)),
  );
  R(1).add(box(4, 0.03, 0.03), C.cream, X(9.2), 1.64, Z(15.85));
  move.push([
    1,
    (t, dt) => {
      drums.forEach((d, i) => (d.rotation.z = -t * (4 + i)));
      if (Math.random() < dt * 5)
        kit.puff(
          X(5 + Math.random() * 8),
          0.9,
          Z(17 + Math.random() * 4),
          (Math.random() - 0.5) * 0.3,
          0.5,
          0,
          0.09 + Math.random() * 0.1,
          2.2,
          BUBBLE,
          -0.2,
        );
    },
  ]);
  // Radio loft: reels, a wall of lights, a map with a pin in it
  const reels = [21.6, 22.5].map(x => {
    const g = add(interiors[2], X(x), 1.12, Z(6.5) + 0.42);
    new Build()
      .add(cyl(0.34, 0.34, 0.06, 18), C.cream, 0, 0, 0, [Q, 0, 0])
      .add(box(0.56, 0.1, 0.08), C.dark, 0, 0, 0.02)
      .add(box(0.1, 0.56, 0.08), C.dark, 0, 0, 0.02)
      .done(g);
    return g;
  });
  R(2).add(box(2.2, 1.35, 0.3), '#2b4a55', X(22.05), 0.82, Z(6.5) + 0.24);
  const blink = (room, x, y, z, cols, nx, ny, dx = 0.2, dy = 0.17) =>
    move.push([
      room,
      (() => {
        const g = add(interiors[room], x, y, z),
          L = [];
        for (let i = 0; i < nx * ny; i++) {
          const m = new Mesh(box(0.1, 0.09, 0.04), new Basic({ color: cols[i % cols.length], toneMapped: false }));
          m.position.set((i % nx) * dx, ((i / nx) | 0) * dy, 0);
          g.add(m);
          L.push(m);
        }
        return t => L.forEach((m, i) => (m.visible = Math.sin(t * (1.6 + ((i * 7) % 5) * 0.8) + i * 2.1) > -0.25));
      })(),
    ]);
  blink(2, X(21.15), 0.4, Z(6.5) + 0.42, ['#ff6a3a', '#7ff0de', '#ffdf7a'], 9, 2);
  move.push([2, t => reels.forEach((r, i) => (r.rotation.z = -t * (1.7 + i * 0.4)))]);
  // Gear room: snowshoes, skis and helmets on the wall, footprints on the mat
  for (const [i, x] of [29.8, 30.4].entries())
    R(3)
      .add(ring(0.24, 0.05), C.wood, X(x), 0.95, Z(6.5) + 0.2, [0, 0, 0.1 * (i ? -1 : 1)], [0.7, 1.35, 1])
      .add(box(0.32, 0.03, 0.03), C.cream, X(x), 0.95, Z(6.5) + 0.2);
  [C.red, C.blue, C.yel].forEach((c, i) => R(3).add(box(0.13, 1.45, 0.07), c, X(36.9 + i * 0.26), 0.88, Z(6.5) + 0.22, [0, 0, 0.05]));
  // Egg nursery: heat lamps, straw, and a chick for every few eggs saved
  R(4)
    .add(cyl(0.03, 0.03, 1, 6), C.dark, X(24.8), 1.2, Z(13.5) + 0.2)
    .add(cone(0.4, 0.34, 14), C.red, X(24.8), 0.75, Z(13.5) + 0.35)
    .lit(ball(0.17, 8, 6), '#fff0a8', X(24.8), 0.6, Z(13.5) + 0.35);
  const chicks = [0, 1, 2, 3, 4, 5].map(i => {
    const g = add(interiors[4], X(22.6), 0.14, Z(19));
    new Build()
      .add(ball(0.17, 10, 7), i % 2 ? '#c9d3d9' : '#ffe27a', 0, 0.17, 0)
      .add(ball(0.13, 10, 7), i % 2 ? '#e7edf0' : '#ffeaa0', 0, 0.38, 0.03)
      .add(cone(0.04, 0.1, 5), C.org, 0, 0.37, 0.18, [Q, 0, 0])
      .add(ball(0.02, 5, 4), C.dark, 0.06, 0.42, 0.13)
      .add(ball(0.02, 5, 4), C.dark, -0.06, 0.42, 0.13)
      .done(g);
    return { g, a: i, x: X(21.6 + (i % 3) * 1.1), z: Z(16.4 + ((i / 3) | 0) * 2.8), k: i };
  });
  move.push([
    4,
    (t, dt, G, me) => {
      const n = G ? Math.min(6, 1 + Math.floor(((G.shown || 0) / (G.goal || 1)) * 6)) : 2;
      for (const c of chicks) {
        c.g.visible = c.k < n;
        // they follow whoever comes in, like chicks do
        const near = me && !me.out && roomOf(me) === 4,
          tx = near ? me.x + Math.sin(c.k * 1.05) * 1.1 : c.x + Math.sin(t * 0.5 + c.k * 2) * 0.7,
          tz = near ? me.z + Math.cos(c.k * 1.05) * 1 : c.z + Math.cos(t * 0.4 + c.k) * 0.7,
          dx = tx - c.g.position.x,
          dz = tz - c.g.position.z,
          d = Math.hypot(dx, dz);
        if (d > 0.12) {
          const v = Math.min(d, dt * (near ? 2.6 : 0.8));
          c.g.position.x += (dx / d) * v;
          c.g.position.z += (dz / d) * v;
          c.g.rotation.y = Math.atan2(dx, dz);
          c.g.position.y = 0.14 + Math.abs(Math.sin(t * 14 + c.k)) * 0.07;
        }
      }
    },
  ]);
  // Command room: a radar that sweeps, a big screen, and the incident board
  const radar = add(interiors[5], X(28.6), 1.05, Z(13.5) + 0.32),
    hand = add(radar, 0, 0, 0.06);
  new Build()
    .add(cyl(0.62, 0.62, 0.1, 26), C.dark, 0, 0, 0, [Q, 0, 0])
    .lit(cyl(0.54, 0.54, 0.11, 26), '#0f4a3e', 0, 0, 0.01, [Q, 0, 0])
    .lit(ring(0.34, 0.012), '#3fbf9a', 0, 0, 0.07)
    .done(radar);
  new Build().lit(box(0.05, 0.5, 0.02), '#7ff0de', 0, 0.25, 0.02).done(hand, false);
  const blips = [
    [0.2, 0.25],
    [-0.3, 0.1],
    [0.1, -0.32],
  ].map(([x, y]) => {
    const m = new Mesh(ball(0.05, 6, 5), new Basic({ color: '#eaffd0', toneMapped: false }));
    m.position.set(x, y, 0.08);
    radar.add(m);
    return m;
  });
  move.push([
    5,
    t => {
      hand.rotation.z = -t * 1.4;
      blips.forEach((b, i) => {
        const a = Math.atan2(b.position.y, b.position.x) - Q,
          d = (((a + t * 1.4) % TAU) + TAU) % TAU;
        b.scale.setScalar(Math.max(0.05, 1.3 - d * 0.5 + i * 0.1));
      });
    },
  ]);
  blink(5, X(30.1), 0.75, Z(13.5) + 0.26, ['#7ff0de', '#ffdf7a', '#ff9a8c', '#7ff0de'], 6, 4, 0.19, 0.19);
  let board,
    said = '';
  const incident = paint(320, 150, () => {});
  board = flat(interiors[5], incident, X(31.4), 1.95, Z(13.5) + 0.12, 2.5, 1.17, 1);
  const sign = n => {
    const s = n < 1 ? 'TODAY!' : n + ' min';
    if (s === said) return;
    said = s;
    const c = incident.image,
      g = c.getContext('2d');
    g.fillStyle = '#fff1d6';
    g.fillRect(0, 0, 320, 150);
    g.fillStyle = '#0b2b3c';
    g.fillRect(7, 7, 306, 136);
    words(g, 'SINCE LAST INCIDENT', 160, 36, 27, '#fff1d6', 280);
    words(g, s, 160, 96, 64, n < 1 ? '#ff6b57' : '#ffc51f', 280);
    incident.needsUpdate = true;
  };
  // Galley: a stew that never stops, pans, a checked floor by the stove
  for (let i = 0; i < 12; i++)
    R(6).add(
      box(0.62, 0.02, 0.62),
      i % 2 ? '#fff1d6' : '#c94a35',
      X(24 + (i % 4) * 0.62),
      0.143,
      Z(25.2 + ((i / 4) | 0) * 0.62) + (i % 8 > 3 ? 0 : 0),
    );
  for (let i = 0; i < 4; i++)
    R(6)
      .add(cyl(0.2 - i * 0.02, 0.2 - i * 0.02, 0.05, 14), [C.copper, C.metal, C.dark, C.copper][i], X(22.8 + i * 0.55), 1.3, Z(22.5) + 0.2, [Q, 0, 0])
      .add(box(0.05, 0.3, 0.04), C.dark, X(22.8 + i * 0.55), 1.55, Z(22.5) + 0.2);
  R(6)
    .add(cyl(0.36, 0.3, 0.42, 16), C.metal, X(26.25), 1.32, Z(23.8))
    .add(cyl(0.33, 0.33, 0.03, 16), '#c96a2c', X(26.25), 1.53, Z(23.8));
  move.push([
    6,
    (t, dt) => {
      if (Math.random() < dt * 5) kit.puff(X(26.25) + (Math.random() - 0.5) * 0.3, 1.6, Z(23.8), 0.1, 0.9, 0, 0.16, 1.6, STEAM, -0.5);
    },
  ]);
  // Boiler room: pistons, a gauge with the jitters, pipes along the wall, a puddle of light from the grate
  const pistons = [31.2, 31.9, 32.6].map(x => {
    const g = add(interiors[7], X(x + 1.9), 0.9, Z(22.5) + 0.32);
    new Build()
      .add(cyl(0.16, 0.16, 0.5, 12), C.metal, 0, 0, 0)
      .add(cyl(0.22, 0.22, 0.16, 12), C.yel, 0, 0.3, 0)
      .done(g);
    R(7).add(cyl(0.24, 0.24, 0.6, 12), C.dark, X(x + 1.9), 0.4, Z(22.5) + 0.32);
    return g;
  });
  for (const y of [0.45, 0.8]) R(7).add(cyl(0.09, 0.09, 3.2, 8), y > 0.5 ? C.copper : C.metal, X(29.5), y, Z(22.5) + 0.22, [0, 0, Q]);
  const needle = add(interiors[7], X(36.7), 1.15, Z(22.5) + 0.3);
  R(7).add(cyl(0.34, 0.34, 0.1, 20), C.cream, X(36.7), 1.15, Z(22.5) + 0.2, [Q, 0, 0]);
  new Build().add(box(0.05, 0.27, 0.03), C.red, 0, 0.12, 0).done(needle, false);
  move.push([
    7,
    (t, dt) => {
      pistons.forEach((p, i) => (p.position.y = 0.95 + Math.sin(t * 5 + i * 2.1) * 0.2));
      needle.rotation.z = -0.6 + Math.sin(t * 1.3) * 0.5 + Math.sin(t * 31) * 0.05;
      if (Math.random() < dt * 3) kit.puff(X(29 + Math.random() * 8), 0.6, Z(23.2), (Math.random() - 0.5) * 0.6, 1.3, 0.4, 0.2, 1.4, STEAM, -0.4);
      if (Math.random() < dt * 4) kit.puff(X(34.9), 0.9, Z(26), (Math.random() - 0.5) * 1.2, 0.9 + Math.random(), 0.7, 0.06, 0.8, EMBER, 1);
    },
  ]);
  // Lookout: a chart table, stars on the floor, a ship's bell
  for (let i = 0; i < 8; i++)
    R(8).add(
      cone(0.12, i % 2 ? 0.6 : 1.1, 4),
      i % 2 ? C.org : C.red,
      X(50.8) + Math.sin(i * 0.785) * (i % 2 ? 0.3 : 0.55),
      0.165,
      Z(10.6) + Math.cos(i * 0.785) * (i % 2 ? 0.3 : 0.55),
      [Q, 0, -i * 0.785],
      [1, 1, 0.08],
    );
  const bell = add(interiors[8], X(51.7), 1.5, Z(6.5) + 0.4);
  new Build()
    .add(cone(0.3, 0.42, 16), C.yel, 0, -0.18, 0)
    .add(ball(0.08, 8, 6), C.dark, 0, -0.42, 0)
    .done(bell);
  // Fish shed: a line of fish that never ends, nets and a wet floor
  const belt = Array.from({ length: 7 }, (_, i) => {
    const g = add(interiors[9], 0, 0.82, Z(23.5) + 0.42);
    new Build()
      .add(ball(0.17, 10, 7), [C.metal, '#7fb6d6', '#e79a6c'][i % 3], 0, 0, 0, [0, 0, 0], [1.7, 0.7, 0.8])
      .add(cone(0.13, 0.2, 4), [C.metal, '#7fb6d6', '#e79a6c'][i % 3], -0.33, 0, 0, [0, 0, -Q], [1, 1, 0.4])
      .done(g);
    return g;
  });
  R(9)
    .add(box(5.6, 0.62, 0.55), C.dark, X(50), 0.36, Z(23.5) + 0.4)
    .add(box(5.6, 0.06, 0.62), '#46606e', X(50), 0.7, Z(23.5) + 0.4);
  move.push([
    9,
    t =>
      belt.forEach((b, i) => {
        const u = (t * 0.09 + i / 7) % 1;
        b.position.x = X(47.4 + u * 5.2);
        b.position.y = 0.82 + Math.abs(Math.sin(t * 6 + i * 2)) * 0.03 * (i % 3);
      }),
  ]);
  // Ice cellar: a carved penguin, hanging icicles, mist round your feet
  R(10)
    .add(ball(0.42), '#c8ecfa', X(51.2), 0.6, Z(32), [0, 0, 0], [1, 1.35, 0.9])
    .add(ball(0.32), '#dff4fc', X(51.2), 1.3, Z(32))
    .add(cone(0.08, 0.24, 6), '#a9dcf2', X(51.2), 1.3, Z(32.36), [Q, 0, 0])
    .add(box(1.1, 0.24, 0.8), '#a9dcf2', X(51.2), 0.2, Z(32));
  for (let i = 0; i < 15; i++)
    R(10).add(cone(0.08, 0.3 + (i % 4) * 0.13, 5), '#dff4fc', ROOMS[10].x + 0.5 + i * 0.52, 1.5 - (i % 4) * 0.06, ROOMS[10].z + 0.22, [
      Math.PI,
      0,
      0,
    ]);
  move.push([
    10,
    (t, dt) =>
      Math.random() < dt * 6 &&
      kit.puff(X(47 + Math.random() * 7.4), 0.25, Z(31.6 + Math.random() * 5), (Math.random() - 0.5) * 0.4, 0.05, 0, 0.36, 2.4, MIST, 0),
  ]);
  // Dive lab: the moon pool, with something swimming round in it
  R(11).add(ring(1.08, 0.13), C.yel, X(22.4), 0.84, Z(41.3), [Q, 0, 0]);
  const swim = add(interiors[11], X(22.4), 0.85, Z(41.3));
  new Build()
    .add(ball(0.15, 10, 7), C.org, 0.6, 0, 0, [0, 0, 0], [0.7, 0.6, 1.6])
    .add(cone(0.12, 0.18, 4), C.org, 0.6, 0, 0.3, [-Q, 0, 0], [0.4, 1, 1])
    .done(swim, false);
  [C.yel, C.metal].forEach((c, i) =>
    R(11)
      .add(ball(0.32), c, X(24.6 + i * 1.1), 1.0, Z(36) + 0.42, [0, 0, 0], [1, 1, 0.9])
      .lit(cyl(0.18, 0.18, 0.08, 14), '#59c6e6', X(24.6 + i * 1.1), 1.0, Z(36) + 0.72, [Q, 0, 0])
      .add(box(0.62, 0.7, 0.4), i ? C.blue : C.org, X(24.6 + i * 1.1), 0.42, Z(36) + 0.38),
  );
  move.push([
    11,
    (t, dt) => {
      swim.rotation.y = -t * 1.1;
      if (Math.random() < dt * 4)
        kit.puff(X(22.4) + (Math.random() - 0.5) * 1.3, 0.95, Z(41.3) + (Math.random() - 0.5), 0, 0.7, 0, 0.09, 0.9, BUBBLE, 1);
    },
  ]);
  // Sled garage: tyre marks, a tool wall, work lights and a horn
  for (let i = 0; i < 5; i++)
    R(12)
      .add(box(0.08, 0.5 + (i % 2) * 0.2, 0.06), C.metal, X(47.6 + i * 0.45), 1.05, Z(38.5) + 0.2, [0, 0, 0.12 * (i - 2)])
      .add(box(0.24, 0.16, 0.08), [C.red, C.dark][i % 2], X(47.6 + i * 0.45), 1.35, Z(38.5) + 0.2);
  R(12)
    .add(cone(0.2, 0.5, 14), C.yel, X(43.4), 1.0, Z(43.0), [0, 0, 1.9])
    .add(ball(0.13), C.red, X(43.1), 1.1, Z(43.0));
  // Greenhouse: beds of green, a sun lamp, fireflies
  for (const [x, z] of [
    [6.1, 30.2],
    [8.2, 26.8],
  ]) {
    R(13)
      .add(box(1.7, 0.36, 0.55), C.wood, X(x), 0.3, Z(z))
      .add(box(1.55, 0.06, 0.42), '#5a3a22', X(x), 0.5, Z(z));
    for (let i = 0; i < 6; i++)
      R(13).add(ball(0.13, 7, 5), ['#58b368', '#3f9a4f', '#e2452f'][i % 3], X(x) - 0.62 + i * 0.25, 0.62, Z(z) + (i % 2 ? 0.08 : -0.08));
  }
  const vines = [4.9, 5.6, 6.4, 7.2].map((x, i) => {
    const g = add(interiors[13], X(x), 1.68, ROOMS[13].z + 0.22),
      b = new Build();
    for (let k = 0; k < 4 + (i % 2) * 2; k++)
      b.add(ball(0.11, 6, 5), k % 2 ? '#3f9a4f' : '#6cc26f', Math.sin(k) * 0.05, -k * 0.19, 0, [0, 0, 0], [1.2, 0.8, 0.5]);
    b.done(g);
    return g;
  });
  move.push([
    13,
    (t, dt) => {
      vines.forEach((v, i) => (v.rotation.z = Math.sin(t * 1.2 + i) * 0.09));
      if (Math.random() < dt * 2.4)
        kit.puff(
          X(5 + Math.random() * 7.5),
          0.6 + Math.random(),
          Z(27 + Math.random() * 5),
          (Math.random() - 0.5) * 0.5,
          0.15,
          (Math.random() - 0.5) * 0.4,
          0.07,
          2.2,
          FIREFLY,
          -0.05,
        );
    },
  ]);
  // The hidden rooms are worth finding
  R(14)
    .add(box(1.3, 0.5, 0.5), C.wood, X(16.8), 0.35, Z(9.35))
    .add(ball(0.2), '#ffd84a', X(16.5), 0.75, Z(9.35))
    .add(ball(0.16), C.red, X(17), 0.72, Z(9.35));
  const disco = add(interiors[15], X(16.5), 1.65, Z(25.6));
  new Build().add(new kit.Ico(0.34, 1), '#e8f6ff', 0, 0, 0).done(disco);
  const tiles = Array.from({ length: 16 }, (_, i) => {
    const m = new Mesh(box(0.82, 0.02, 0.82), new Basic({ color: '#fff', toneMapped: false }));
    m.position.set(ROOMS[15].x + 0.5 + (i % 4) * 0.98, 0.15, ROOMS[15].z + 0.5 + ((i / 4) | 0) * 0.98);
    interiors[15].add(m);
    return m;
  });
  const DISCO = ['#ff5aa8', '#ffc51f', '#4ad6ff', '#8a6bff', '#5fe08a'].map(c => new Colour(c));
  move.push([
    15,
    t => {
      disco.rotation.y = t * 1.6;
      tiles.forEach((m, i) => m.material.color.copy(DISCO[(((t * 2.4) | 0) * 3 + i * 7) % 5]).multiplyScalar(0.8));
    },
  ]);
  for (let i = 0; i < 9; i++)
    R(16).add(ball(0.16, 9, 6), '#ffd84a', X(38.4 + (i % 5) * 0.34), 0.25 + (i > 4 ? 0.2 : 0), Z(15.7) + (i % 2) * 0.12, [0, i, 0], [1.6, 0.7, 0.7]);
  R(16)
    .add(box(0.95, 0.5, 0.6), C.brown, X(41.8), 0.35, Z(15.7))
    .add(box(1, 0.12, 0.65), C.yel, X(41.8), 0.62, Z(15.7));
  const gems = [
    [28.3, 37.8, 0.9],
    [29.3, 37.5, 1.3],
    [32.6, 37.7, 1.1],
    [28.5, 40.3, 0.8],
    [31.2, 37.5, 0.7],
  ].map(([x, z, h], i) => {
    const m = new Mesh(cone(0.24, h, 5), new Basic({ color: ['#7fe0ff', '#b79cff', '#7ff0de'][i % 3], toneMapped: false }));
    m.position.set(X(x), h / 2 + 0.1, Z(z));
    m.rotation.z = (i - 2) * 0.12;
    interiors[17].add(m);
    return [m, m.material.color.clone()];
  });
  move.push([17, t => gems.forEach(([m, c], i) => m.material.color.copy(c).multiplyScalar(0.72 + 0.28 * Math.sin(t * 1.8 + i * 1.3)))]);
  inRoom.forEach((b, i) => b.done(interiors[i]));

  // the parcel shelf in the garage: where the long delivery ends
  {
    const g = add(scene, 16.8, 0, 18.4);
    new Build()
      .add(box(1.3, 0.8, 0.8), C.org, 0, 0.5, 0)
      .add(box(0.55, 0.42, 0.5), C.wood, -0.25, 1.1, 0)
      .add(box(0.36, 0.3, 0.4), '#d59a5c', 0.35, 1.05, 0)
      .lit(box(0.8, 0.1, 0.05), C.yel, 0, 0.6, 0.42)
      .done(g);
    move.push([-2, (t, dt, G, me, room) => (g.visible = room === 12)]);
  }

  // ---- outside -------------------------------------------------------------------------------------------------------------
  const yard = new Build();
  // duckboards between the doors people really use
  const WAYS = [
    [
      [40.4, 10],
      [47, 10.4],
    ],
    [
      [37.9, 28],
      [43.8, 27.2],
    ],
    [
      [22.4, 30.3],
      [22, 35.8],
    ],
    [
      [13.4, 29.6],
      [22, 31.6],
    ],
    [
      [44.6, 34.2],
      [45, 38.2],
    ],
    [
      [14.4, 14],
      [16.6, 13.7],
    ],
    [
      [14.3, 18.7],
      [16.8, 18.6],
    ],
  ];
  const posts = [];
  for (const [[x1, z1], [x2, z2]] of WAYS) {
    const L = Math.hypot(x2 - x1, z2 - z1),
      a = Math.atan2(x2 - x1, z2 - z1);
    for (let d = 0.2, k = 0; d < L; d += 0.56, k++)
      yard.add(
        box(1.5, 0.06, 0.42),
        k % 3 ? '#a9764a' : '#b98856',
        X(x1 + ((x2 - x1) * d) / L),
        0.125 + (k % 2) * 0.012,
        Z(z1 + ((z2 - z1) * d) / L),
        [0, a + Math.sin(k * 2.7) * 0.05, 0],
      );
    if (L > 4)
      for (const d of [0.12, 0.5, 0.88]) posts.push([X(x1 + (x2 - x1) * d) + Math.cos(a) * 1.05, Z(z1 + (z2 - z1) * d) - Math.sin(a) * 1.05]);
  }
  // lantern posts, with a halo on the snow
  const halo = new Instanced(
      new Plane(4.4, 4.4).rotateX(-Q),
      new Basic({ map: pool, transparent: true, blending: 2, depthWrite: false, toneMapped: false, color: '#ffb45e', opacity: 0.2 }),
      posts.length,
    ),
    mat = new Matrix();
  posts.forEach(([x, z], i) => {
    yard
      .add(cyl(0.06, 0.09, 1.7, 7), C.brown, x, 0.85, z)
      .add(box(0.34, 0.08, 0.34), C.dark, x, 1.98, z)
      .lit(box(0.24, 0.3, 0.24), '#ffdf7a', x, 1.78, z)
      .add(ball(0.2, 8, 5), C.snow, x, 2.05, z, [0, 0, 0], [1, 0.45, 1])
      .add(ball(0.3, 8, 5), C.snow, x, 0.06, z, [0, 0, 0], [1.2, 0.5, 1.2]);
    halo.setMatrixAt(i, mat.makeTranslation(x, 0.178, z));
  });
  halo.frustumCulled = false;
  halo.renderOrder = 2;
  scene.add(halo);
  // light from the windows, lying on the snow
  const glowT = [];
  for (const r of ROOMS) if (!r.secret) for (let x = 1; x < r.w - 0.6; x += 2.2) glowT.push([r.x + x, r.z + r.d + 0.75]);
  const spill = new Instanced(
    new Plane(1.5, 1.7).rotateX(-Q),
    new Basic({ map: pool, transparent: true, blending: 2, depthWrite: false, toneMapped: false, color: '#ffc56a', opacity: 0.2 }),
    glowT.length,
  );
  glowT.forEach(([x, z], i) => spill.setMatrixAt(i, mat.makeTranslation(x, 0.12, z)));
  spill.frustumCulled = false;
  spill.renderOrder = 2;
  scene.add(spill);
  // the skating pond, cracked where it is thinnest
  const P = POND;
  yard.add(cyl(0.05, 0.05, 1, 6), C.brown, P.x + P.rx + 0.35, 0.5, P.z - 1.7).add(box(1, 0.55, 0.06), C.yel, P.x + P.rx + 0.35, 1.1, P.z - 1.68);
  flat(
    scene,
    paint(200, 110, (g, w, h) => {
      g.fillStyle = '#ffc51f';
      g.fillRect(0, 0, w, h);
      words(g, 'THIN ICE', w / 2, 38, 40, '#0b2b3c', 180);
      words(g, '(probably fine)', w / 2, 80, 22, '#0b2b3c', 180, 'Archivo');
    }),
    P.x + P.rx + 0.35,
    1.1,
    P.z - 1.63,
    0.96,
    0.52,
    1,
  );
  // a snowman, a woodpile, crates, skis stuck in a drift, a signpost
  yard
    .add(ball(0.72), C.snow, X(13.8), 0.55, Z(35.5))
    .add(ball(0.5), C.snow, X(13.8), 1.4, Z(35.5))
    .add(cone(0.07, 0.36, 6), C.org, X(13.8), 1.42, Z(36), [Q, 0, 0])
    .add(cyl(0.36, 0.36, 0.06, 16), C.dark, X(13.8), 1.82, Z(35.5))
    .add(cyl(0.25, 0.25, 0.32, 16), C.dark, X(13.8), 2, Z(35.5));
  for (const h of [-1, 1]) yard.add(ball(0.05, 6, 5), C.dark, X(13.8) + h * 0.16, 1.52, Z(35.96));
  for (let i = 0; i < 6; i++)
    yard.add(cyl(0.16, 0.16, 1.2, 9), i % 2 ? C.brown : C.wood, X(12.6 + (i % 3) * 0.33 + (i > 2 ? 0.16 : 0)), 0.24 + (i > 2 ? 0.28 : 0), Z(23.4), [
      Q,
      0,
      0,
    ]);
  [C.red, C.yel].forEach((c, i) => yard.add(box(0.14, 1.7, 0.06), c, X(43.6 + i * 0.32), 0.85, Z(8.2), [0.12, 0, i ? 0.16 : -0.12]));
  yard.add(cyl(0.07, 0.09, 2, 7), C.brown, X(38.5), 1, Z(33.6));
  [
    ['#f27a2c', 0.4, 1.7],
    ['#1c8f95', -0.5, 1.35],
    ['#ffc51f', 2.6, 1],
  ].forEach(([c, a, y]) => yard.add(box(1, 0.24, 0.07), c, X(38.5) + Math.cos(a) * 0.4, y, Z(33.6) - Math.sin(a) * 0.4, [0, a, 0]));
  // a rowing boat tied up at the edge
  const boat = add(scene, 30.9, -0.55, 6);
  new Build()
    .add(ball(1, 14, 8), C.red, 0, 0, 0, [0, 0, 0], [0.75, 0.5, 1.7])
    .add(ball(0.9, 14, 8), C.brown, 0, 0.16, 0, [0, 0, 0], [0.7, 0.42, 1.65])
    .add(box(1.1, 0.08, 0.3), C.wood, 0, 0.52, 0.3)
    .add(box(0.08, 0.08, 2.2), C.wood, 0.45, 0.6, -0.2, [0.1, 0.4, 0])
    .done(boat);
  yard.done(scene);
  // ice floes and a fin that circles the island
  const bergs = Array.from({ length: 9 }, (_, i) => {
    const a = i * 0.7 + 0.2,
      g = add(scene, Math.cos(a) * (35.5 + (i % 3) * 2.5), -0.9, Math.sin(a) * (28 + (i % 2) * 2.5)),
      s = 0.8 + (i % 4) * 0.5;
    new Build()
      .add(cyl(s * 1.2, s * 1.05, 0.5, 9), C.snow, 0, 0, 0)
      .add(new kit.Ico(s * 0.6, 0), '#dff4fc', s * 0.2, 0.45, -0.1)
      .done(g);
    return g;
  });
  const fin = add(scene, 0, -1, 0);
  new Build().add(cone(0.5, 1.3, 4), '#14222b', 0, 0.35, 0, [0.35, 0, 0], [0.28, 1, 1]).done(fin);
  move.push([
    -1,
    t => {
      bergs.forEach((b, i) => ((b.position.y = -0.95 + Math.sin(t * 0.9 + i) * 0.12), (b.rotation.z = Math.sin(t * 0.7 + i * 2) * 0.05)));
      boat.position.y = -0.55 + Math.sin(t * 1.3) * 0.1;
      boat.rotation.z = Math.sin(t * 1.1) * 0.08;
      const a = t * 0.11;
      fin.position.set(Math.cos(a) * 33.5, -1.05 + Math.sin(t * 0.6) * 0.45, Math.sin(a) * 26.4);
      fin.rotation.y = -a;
    },
  ]);
  // smoke from the chimneys
  const stacks = [0, 3, 6, 7].map(i => [ROOMS[i].x + ROOMS[i].w - 1.5, ROOMS[i].z + 1.5]);
  // the ball: anybody can kick it
  const beach = add(scene, X(41.6), 0.45, Z(24.4)),
    B = { x: beach.position.x, z: beach.position.z, y: 0, vx: 0, vz: 0, vy: 0 };
  {
    const b = new Build();
    b.add(ball(0.42, 18, 12), C.cream, 0, 0, 0);
    for (let i = 0; i < 3; i++) b.add(ball(0.426, 18, 12), [C.red, C.blue, C.yel][i], 0, 0, 0, [0, i * 1.05, 0], [0.28, 1, 1.004]);
    b.done(beach);
  }
  const duck = add(interiors[1], X(9.6), 0.14, Z(19));
  new Build()
    .add(ball(0.2), C.yel, 0, 0.17, 0, [0, 0, 0], [1, 0.8, 1.25])
    .add(ball(0.14), C.yel, 0, 0.42, 0.12)
    .add(cone(0.06, 0.13, 6), C.org, 0, 0.4, 0.28, [Q, 0, 0])
    .add(ball(0.025, 5, 4), C.dark, 0.08, 0.47, 0.22)
    .add(ball(0.025, 5, 4), C.dark, -0.08, 0.47, 0.22)
    .done(duck);

  const BUBBLE = new Colour('#c8f2ff'),
    STEAM = new Colour('#eef6fa'),
    MIST = new Colour('#cfeaf6'),
    EMBER = new Colour('#ff8a3a'),
    FIREFLY = new Colour('#f0ff8a'),
    SMOKE = new Colour('#c9d6de');

  // ---- things to press. at: how close. They sit behind every real job on the button. ------------------------------------
  const TOYS = [
    { room: 0, x: X(12.7), z: Z(14.6), t: 'Play a record', do: () => ((kit.party = 12), kit.song()) },
    {
      room: 8,
      x: X(51.7),
      z: Z(7.4),
      t: 'Ring the bell',
      do: () => ((swing = 1), kit.beep(1240, 1.1, 'sine', 0.12), kit.beep(1870, 0.7, 'sine', 0.05)),
    },
    { room: 12, x: X(43.2), z: Z(42.6), at: 2.3, t: 'Honk!', do: () => (kit.beep(233, 0.4, 'sawtooth', 0.09), kit.beep(294, 0.4, 'sawtooth', 0.07)) },
    {
      room: 11,
      x: X(22.4),
      z: Z(41.3),
      at: 2.3,
      t: 'Pet the fish',
      do: () => (kit.beep(700, 0.12, 'sine', 0.08, 1100), kit.word(X(22.4), 1.3, Z(41.3), 'blub', '#7fe0ff')),
    },
  ];
  let swing = 0,
    squeak = 0;
  // which lamps light the scene: the room's own, or the fires and lanterns nearest to whoever we follow
  const flick = (t, k) => 0.9 + Math.sin(t * 9 + k) * 0.06 + Math.sin(t * 23 + k * 2) * 0.04;
  const lamps = (G, me, t) => {
    const at = me || { x: 0, z: 0 },
      room = me ? roomOf(me) : -1,
      L = [];
    if (G) for (const s of G.sites) if (s.lit > 0 && roomOf(s) === room) L.push([s.x, s.z, 5.4, 1.15 * flick(t, s.x), '#ff9a4a']);
    if (room >= 0) {
      const r = ROOMS[room];
      L.unshift([r.cx, r.cz, Math.max(r.w, r.d) * 0.82, (r.secret ? 0.55 : 0.4) * (room === 7 ? flick(t, 1) : 1), TINT[room]]);
    } else for (const [x, z] of posts) L.push([x, z, 3.6, 0.75 * flick(t, x * 3), '#ffab52']);
    return L.sort((a, b) => dist({ x: a[0], z: a[1] }, at) - a[2] - dist({ x: b[0], z: b[1] }, at) + b[2]).slice(0, 6);
  };
  return {
    lamps,
    toy: me => (me.out || me.pipe || me.frozen ? null : TOYS.find(t => roomOf(me) === t.room && dist(me, t) < (t.at || 1.7))),
    // G: the round, or nothing on the menu. me: whoever the camera follows
    tick(t, dt, G, me) {
      const room = me ? roomOf(me) : -1;
      for (const [r, f] of move) if (r === -2 || r === room || (r === -1 && true)) f(t, dt, G, me, room);
      sign(G ? Math.floor((G.t - (G.sad ?? -60)) / 60) : 3);
      swing = Math.max(0, swing - dt * 0.6);
      bell.rotation.z = Math.sin(t * 13) * 0.6 * swing;
      if (me && room < 0 && Math.random() < dt * 5) {
        const [x, z] = stacks[(Math.random() * stacks.length) | 0];
        if (Math.abs(x - me.x) < 16 && Math.abs(z - me.z) < 14) kit.puff(x, 3.7, z, 0.5, 0.9, 0.1, 0.4, 2.6, SMOKE, -0.3);
      }
      // the ball
      if (G) {
        const slow = Math.exp(-dt * 0.8);
        for (const p of G.p)
          if (!p.out && !p.pipe) {
            const dx = B.x - p.x,
              dz = B.z - p.z,
              d = Math.hypot(dx, dz);
            if (d < 0.88 && d > 0.001 && B.y < 0.9) {
              const v = Math.hypot(p.vx, p.vz);
              B.x = p.x + (dx / d) * 0.88;
              B.z = p.z + (dz / d) * 0.88;
              if (v > 1) {
                B.vx = (dx / d) * v * 1.7 + p.vx * 0.4;
                B.vz = (dz / d) * v * 1.7 + p.vz * 0.4;
                B.vy = 2 + v * 0.35;
                if (dist(p, me) < 12 && roomOf(me) < 0) kit.beep(190, 0.1, 'sine', 0.12, 90);
              }
            }
          }
        const ox = B.x,
          oz = B.z;
        B.x += B.vx * dt;
        B.z += B.vz * dt;
        const q = { x: B.x, z: B.z };
        kit.pushOut(q, kit.allDoors);
        if (Math.hypot(q.x - B.x, q.z - B.z) > 0.01) {
          // off a wall: turn back the way it was pushed
          const nx = q.x - B.x,
            nz = q.z - B.z,
            n = Math.hypot(nx, nz),
            k = (B.vx * nx + B.vz * nz) / n;
          if (k < 0) ((B.vx -= (1.7 * k * nx) / n), (B.vz -= (1.7 * k * nz) / n));
          B.x = q.x;
          B.z = q.z;
        }
        if (roomOf(B) >= 0) ((B.x = ox), (B.z = oz), (B.vx *= -0.5), (B.vz *= -0.5));
        B.vx *= slow;
        B.vz *= slow;
        B.vy -= 11 * dt;
        B.y += B.vy * dt;
        if (B.y < 0) ((B.y = 0), (B.vy = Math.abs(B.vy) > 1 ? -B.vy * 0.55 : 0));
        beach.position.set(B.x, 0.5 + B.y, B.z);
        beach.rotation.z -= (B.x - ox) * 2.3;
        beach.rotation.x += (B.z - oz) * 2.3;
        // the duck
        squeak -= dt;
        const p = G.p.find(p => !p.out && !p.pipe && Math.hypot(p.x - duck.position.x, p.z - duck.position.z) < 0.6);
        if (p && squeak < 0) {
          squeak = 1.2;
          if (room === 1) (kit.beep(900, 0.09, 'square', 0.05, 1500), setTimeout(() => kit.beep(1400, 0.12, 'square', 0.04, 800), 100));
        }
        duck.scale.y = squeak > 0.9 ? 0.45 : Math.min(1, duck.scale.y + dt * 4);
      }
    },
  };
}

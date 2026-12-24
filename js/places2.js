// Settings for the second box of mini games: an ice arena, a frozen harbor, a bear's cave and a paint factory.
import * as T from 'three';
import { puff, sunTo } from './world.js';
import { kit, morePlaces, onPodium } from './places.js';
import { ZAM, HOCKEY, BEAR, PAINT, RW, RD, RC } from './minis.js';
const {
  col,
  box,
  cyl,
  orb,
  donut,
  paper,
  img,
  skyOf,
  add,
  M,
  mat,
  glow,
  floor,
  many,
  ray,
  crowd,
  soft,
  paint,
  gloss,
  metal,
  lit,
  clamp,
  rn,
  C,
  rnd,
  TAU,
} = kit;
// the outline of the rink, grown by g
const outline = (g = 0, S = T.Shape) => {
  const s = new S(),
    w = RW + g,
    d = RD + g,
    r = RC + g;
  s.absarc(w - r, d - r, r, 0, Math.PI / 2);
  s.absarc(-w + r, d - r, r, Math.PI / 2, Math.PI);
  s.absarc(-w + r, -d + r, r, Math.PI, Math.PI * 1.5);
  s.absarc(w - r, -d + r, r, Math.PI * 1.5, TAU);
  s.closePath();
  return s;
};
const ringOf = (g0, g1, h, y, c) => {
  const s = outline(g1);
  s.holes.push(outline(g0, T.Path));
  return col(new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 14 }).rotateX(-Math.PI / 2).translate(0, y, 0), c);
};
const iceTop = (lines, tint) => {
  const S = 100,
    w = (RW + 0.4) * 2,
    d = (RD + 0.4) * 2;
  return paper(w * S, d * S, (x, W, H) => {
    x.fillStyle = tint;
    x.fillRect(0, 0, W, H);
    const r = rnd(31);
    for (let i = 0; i < 60; i++) {
      const a = r() * W,
        b = r() * H,
        q = 60 + r() * 200,
        g = x.createRadialGradient(a, b, 0, a, b, q);
      g.addColorStop(0, `rgba(${r() < 0.5 ? '255,255,255' : '120,180,215'},${0.1 + r() * 0.16})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
    }
    lines(x, W, H, S);
    x.lineCap = 'round';
    for (let i = 0; i < 320; i++) {
      x.strokeStyle = `rgba(255,255,255,${0.1 + r() * 0.35})`;
      x.lineWidth = 0.6 + r() * 1.4;
      x.beginPath();
      x.arc(r() * W, r() * H, 30 + r() * 320, r() * 6.3, r() * 6.3 + 0.2 + r() * 0.5);
      x.stroke();
    }
  });
};
const iceMat = map => new T.MeshPhysicalMaterial({ map, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 });
const sheet = m => floor(new T.PlaneGeometry((RW + 0.4) * 2, (RD + 0.4) * 2), m);

const BUILD = {
  // ---- Saturday night at the rink ---------------------------------------------------------------
  [ZAM]() {
    sheet(
      iceMat(
        iceTop((x, W, H, S) => {
          const line = (y, c, w) => {
            x.fillStyle = c;
            x.fillRect(0, y - w / 2, W, w);
          };
          line(H / 2, '#d8343a', 26);
          line(H * 0.33, '#2b63c4', 26);
          line(H * 0.67, '#2b63c4', 26);
          x.strokeStyle = '#2b63c4';
          x.lineWidth = 9;
          x.beginPath();
          x.arc(W / 2, H / 2, 1.5 * S, 0, 7);
          x.stroke();
          x.strokeStyle = '#d8343a';
          for (const sx of [-1, 1])
            for (const sz of [-1, 1]) {
              x.beginPath();
              x.arc(W / 2 + sx * 2.3 * S, H / 2 + sz * 4.2 * S, 1.05 * S, 0, 7);
              x.stroke();
              x.fillStyle = '#d8343a';
              x.beginPath();
              x.arc(W / 2 + sx * 2.3 * S, H / 2 + sz * 4.2 * S, 0.16 * S, 0, 7);
              x.fill();
            }
        }, '#e4f1f7'),
      ),
    );
    M([ringOf(0.02, 0.24, 0.82, -0.02, '#f5f8f9'), ringOf(0.0, 0.03, 0.2, 0, '#ffc531'), ringOf(-0.01, 0.3, 0.09, 0.8, '#d8343a')], gloss);
    // the glass, round the far half only so it never gets in the way
    {
      const s = outline(0.14),
        p = s.getPoints(16).filter(q => q.y > 1.5 && (Math.abs(q.x) > 0 || 1)),
        g = new T.BufferGeometry(),
        V = [],
        I = [];
      p.forEach((q, i) => {
        V.push(q.x, 0.88, -q.y, q.x, 1.95, -q.y);
        if (i) I.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1);
      });
      g.setAttribute('position', new T.Float32BufferAttribute(V, 3));
      g.setIndex(I);
      g.computeVertexNormals();
      const m = add(
        new T.Mesh(
          g,
          mat(
            new T.MeshPhysicalMaterial({
              color: '#cfeaf5',
              transparent: true,
              opacity: 0.16,
              roughness: 0.05,
              side: T.DoubleSide,
              depthWrite: false,
            }),
          ),
        ),
      );
      m.renderOrder = 5;
    }
    const ads = ['KRILL COLA', 'FISH & SHIPS', 'EGG BANK', 'SQUID INK'].map((s, i) => {
      const t = paper(512, 96, (x, w, h) => {
        x.fillStyle = ['#d8343a', '#1f5aa8', '#ffc531', '#1f9a5f'][i];
        x.fillRect(0, 0, w, h);
        x.fillStyle = i === 2 ? '#14202a' : '#fff';
        x.font = '900 62px Bagel, sans-serif';
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText(s, w / 2, h / 2 + 4);
      });
      return new T.MeshStandardMaterial({ map: t, roughness: 0.4 });
    });
    ads.forEach(mat);
    const ad = (i, x, z, ry) => {
      const m = add(new T.Mesh(new T.PlaneGeometry(2.6, 0.46), ads[i]));
      m.position.set(x, 0.46, z);
      m.rotation.y = ry;
    };
    ad(0, -1.35, -RD + 0.01, 0);
    ad(1, 1.35, -RD + 0.01, 0);
    ad(2, -RW + 0.01, -2.4, Math.PI / 2);
    ad(3, -RW + 0.01, 1.2, Math.PI / 2);
    ad(1, RW - 0.01, -1.2, -Math.PI / 2);
    ad(0, RW - 0.01, 2.4, -Math.PI / 2);
    floor(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ color: '#2a3340', roughness: 0.9 }), -0.03);
    const sp = [],
      steps = [];
    for (let r = 0; r < 4; r++) {
      const z = -RD - 1.5 - r * 1.15,
        y = 0.35 + r * 0.62;
      steps.push(box(20, 0.62, 1.15, 0, y - 0.31, z, r % 2 ? '#31507f' : '#27416a'));
      for (let i = 0; i < 16; i++) sp.push([(i - 7.5) * 1.12 + rn() * 0.15, y, z, rn() * 0.4, 0.95 + Math.random() * 0.15]);
    }
    for (const s of [-1, 1])
      for (let r = 0; r < 3; r++) {
        const x = s * (RW + 1.4 + r * 1.1),
          y = 0.3 + r * 0.55;
        steps.push(box(1.1, 0.55, 17, x, y - 0.27, -0.5, r % 2 ? '#31507f' : '#27416a'));
        for (let i = 0; i < 9; i++) sp.push([x, y, -6 + i * 1.35 + rn() * 0.2, s * -Math.PI * 0.5, 0.95]);
      }
    M(steps);
    const cheer = crowd(sp);
    const board = paper(512, 192, (x, w, h) => {
      x.fillStyle = '#05080c';
      x.fillRect(0, 0, w, h);
      x.fillStyle = '#ffb21f';
      x.font = '900 92px Bagel, sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText('RUN!', w / 2, h / 2 + 6);
    });
    const jb = add(new T.Mesh(new T.PlaneGeometry(5, 1.9), mat(new T.MeshBasicMaterial({ map: board, toneMapped: false }))));
    jb.position.set(0, 5.6, -11.2);
    M([box(5.5, 2.3, 0.5, 0, 5.6, -11.5, '#1a222c')]);
    const L = [-1, 1].map(s => {
      const m = ray(s < 0 ? '#ffe9b8' : '#b8dcff', 2.4, 15, 0.13);
      m.position.set(s * 8, 11, -6);
      return m;
    });
    return (t, dt, S) => {
      const mad = S.cap !== undefined && S.now > 0 ? 1 : 0.35;
      cheer(t, 0.4 + 0.6 * mad);
      jb.material.color.setScalar(Math.sin(t * 7) > -0.3 ? 1 : 0.25);
      L.forEach((m, i) => m.rotation.set(-0.45 + 0.2 * Math.sin(t * 0.8 + i * 2), 0, (i ? 1 : -1) * (-0.5 + 0.22 * Math.sin(t * 0.6 + i))));
    };
  },
  // ---- the harbor, frozen solid ------------------------------------------------------------------
  [HOCKEY]() {
    sheet(
      iceMat(
        iceTop((x, W, H, S) => {
          x.strokeStyle = 'rgba(30,80,120,.55)';
          x.lineWidth = 12;
          x.setLineDash([40, 22]);
          x.beginPath();
          x.moveTo(0, H / 2);
          x.lineTo(W, H / 2);
          x.stroke();
          x.beginPath();
          x.arc(W / 2, H / 2, 1.3 * S, 0, 7);
          x.stroke();
          x.setLineDash([]);
          for (const [y, c] of [
            [0, 'rgba(47,139,255,.38)'],
            [H, 'rgba(255,75,62,.38)'],
          ]) {
            x.fillStyle = c;
            x.beginPath();
            x.arc(W / 2, y + (y ? -40 : 40), 2.1 * S, 0, 7);
            x.fill();
          }
        }, '#86bdd8'),
      ),
    );
    // snow piled all the way round, with barrels and a rope of floats
    {
      const s = outline(9);
      s.holes.push(outline(0.02, T.Path));
      const g = new T.ShapeGeometry(s, 20),
        f = floor(g, new T.MeshStandardMaterial({ color: '#cfdfea', roughness: 0.95 }), -0.01);
      f.receiveShadow = true;
      const L = [],
        P = outline(0.5).getSpacedPoints(74),
        r = rnd(9);
      for (const q of P)
        L.push(
          orb(
            (c, x, y) => c.set('#cfe3ee').lerp(C('#ffffff'), clamp(y * 2.4)),
            q.x + (r() - 0.5) * 0.25,
            0.06,
            q.y + (r() - 0.5) * 0.25,
            0.5 + r() * 0.25,
            0.3 + r() * 0.24,
            0.5 + r() * 0.2,
            9,
          ),
        );
      M(L);
    }
    many(orb('#ffffff', 0, 0, 0, 0.13, 0.13, 0.2, 10), paint, 60, (o, i, im) => {
      const q = outline(0.12).getPointAt(i / 60);
      o.position.set(q.x, 0.42, -q.y);
      im.setColorAt(i, C(['#ff6a3a', '#ffffff', '#ffc531'][i % 3]));
    });
    const hut = (x, z, ry, c, roof, s = 1) => {
      const m = M([
        box(3, 2.4, 2.4, 0, 1.2, 0, c),
        ...[0, 1, 2, 3, 4].map(i => box(3.04, 0.05, 2.44, 0, 0.35 + i * 0.48, 0, '#3b3f46')),
        col(
          (() => {
            const S = new T.Shape();
            S.moveTo(-1.75, 0);
            S.lineTo(0, 1.35);
            S.lineTo(1.75, 0);
            S.lineTo(1.55, -0.12);
            S.lineTo(0, 1.05);
            S.lineTo(-1.55, -0.12);
            return new T.ExtrudeGeometry(S, { depth: 2.9, bevelEnabled: false }).translate(0, 2.42, -1.45);
          })(),
          roof,
        ),
        col(
          (() => {
            const S = new T.Shape();
            S.moveTo(-1.8, 0.08);
            S.lineTo(0, 1.5);
            S.lineTo(1.8, 0.08);
            S.lineTo(1.7, -0.02);
            S.lineTo(0, 1.33);
            S.lineTo(-1.7, -0.02);
            return new T.ExtrudeGeometry(S, { depth: 3, bevelEnabled: false }).translate(0, 2.46, -1.5);
          })(),
          '#ffffff',
        ),
        col(
          new T.ConeGeometry(1.5, 1.2, 3)
            .rotateY(Math.PI / 2)
            .scale(1, 1, 0.05)
            .translate(0, 2.95, 1.2),
          c,
        ),
        box(0.75, 1.45, 0.08, -0.7, 0.74, 1.22, '#f2f2ee'),
        cyl(0.17, 0.17, 1, 0.9, 3.5, -0.4, '#6b4a3a', 10),
      ]);
      m.position.set(x, 0, z);
      m.rotation.y = ry;
      m.scale.setScalar(s);
      const w = M([box(0.72, 0.68, 0.1, 0.65, 1.35, 1.2, '#ffdf8a')], lit, 0);
      w.position.copy(m.position);
      w.rotation.copy(m.rotation);
      w.scale.copy(m.scale);
    };
    hut(-3.4, -10.3, 0.12, '#c23b30', '#3a4652');
    hut(0.3, -10.9, -0.03, '#e8b23a', '#4a3a34');
    hut(3.9, -10.2, -0.16, '#2f6f9a', '#3a4652');
    hut(-7.6, -5.4, 0.95, '#2f8a6a', '#4a3a34', 1.05);
    hut(7.8, -4.8, -1, '#d8d2c2', '#7a2f2a', 1.05);
    M([
      ...[0, 1, 2, 3, 4].map(i => cyl(1.05 - i * 0.12, 1.15 - i * 0.12, 1.75, 9.4, 0.9 + i * 1.75, -12.5, i % 2 ? '#ffffff' : '#d8343a', 24)),
      cyl(0.95, 0.95, 0.16, 9.4, 9.1, -12.5, '#2a3036', 24),
      col(new T.ConeGeometry(0.75, 0.8, 20).translate(9.4, 10.6, -12.5), '#d8343a'),
    ]);
    M([cyl(0.5, 0.5, 1, 9.4, 9.7, -12.5, '#fff2b8', 18)], lit, 0);
    const beamM = [0, 1].map(i => {
        const b = ray('#fff0b0', 2.6, 24, 0.16);
        b.position.set(9.4, 9.7, -12.5);
        b.rotation.order = 'YXZ';
        b.off = i * Math.PI;
        return b;
      }),
      boat = (x, z, ry, rz, c) => {
        const S = new T.Shape();
        S.moveTo(-1.9, 0.9);
        S.quadraticCurveTo(-1.8, -0.1, -1.1, -0.15);
        S.lineTo(1.2, -0.15);
        S.quadraticCurveTo(1.9, 0.1, 2.5, 1.25);
        S.closePath();
        const m = M([
          col(
            new T.ExtrudeGeometry(S, { depth: 1.1, bevelEnabled: true, bevelSize: 0.22, bevelThickness: 0.35, bevelSegments: 4 }).translate(
              0,
              0,
              -0.55,
            ),
            (q, X, Y) => q.set(Y > 0.72 ? '#ffffff' : c),
          ),
          box(1.3, 1, 1, -0.55, 1.35, 0, '#f2efe6'),
          box(1.5, 0.12, 1.2, -0.55, 1.9, 0, c),
          box(0.5, 0.4, 1.03, -0.25, 1.5, 0, '#2a3a46'),
          cyl(0.05, 0.06, 2.6, 0.7, 2, 0, '#8a6a4a', 8),
        ]);
        m.position.set(x, 0.05, z);
        m.rotation.set(0, ry, rz, 'YXZ');
      };
    boat(-7.4, 0.8, 1.35, 0.16, '#1f5a78');
    boat(7.4, 1.9, 1.75, -0.14, '#c9402f');
    boat(-7.2, 6.3, 1.7, -0.1, '#e8b23a');
    M(
      [
        [-5.6, -7.6],
        [5.6, -7.5],
        [-5.7, 4],
        [5.8, 5],
      ].flatMap(([x, z]) => [cyl(0.07, 0.1, 2.9, x, 1.45, z, '#2a3036', 10), box(0.36, 0.12, 0.36, x, 3.2, z, '#2a3036')]),
    );
    M(
      [
        [-5.6, -7.6],
        [5.6, -7.5],
        [-5.7, 4],
        [5.8, 5],
      ].map(([x, z]) => box(0.26, 0.36, 0.26, x, 2.98, z, '#ffe09a')),
      lit,
      0,
    );
    many(orb('#ffd27a', 0, 0, 0, 0.1, 0.12, 0.1, 8), lit, 30, (o, i) => {
      const u = i / 29;
      o.position.set(-5.6 + 11.2 * u, 3.1 - 0.7 * Math.sin(((u * 3) % 1) * Math.PI), -7.55);
    });
    return (t, dt) => {
      beamM.forEach(b => b.rotation.set(-Math.PI / 2 + 0.16, t * 0.55 + b.off, 0));
      if (Math.random() < dt * 5) puff(-3.4 + 0.9 + rn() * 0.2, 4.2, -10.7, 0.5, 0.9, rn() * 0.3, 0.3 + Math.random() * 0.3, 2.4, undefined, -0.3);
      if (Math.random() < dt * 5) puff(1.2 + rn() * 0.2, 4.2, -11.3, 0.5, 0.9, rn() * 0.3, 0.3 + Math.random() * 0.3, 2.4, undefined, -0.3);
    };
  },
  // ---- somebody's bedroom -------------------------------------------------------------------------
  [BEAR]() {
    const wave = (a, b, c) =>
      Math.sin(a * 1.7 + b * 2.3) * 0.5 +
      Math.sin(a * 3.9 - c * 3.1) * 0.27 +
      Math.sin(b * 6.3 + c * 5.7) * 0.15 +
      Math.sin(a * 11 + b * 9 + c * 7) * 0.06;
    {
      const g = new T.PlaneGeometry(26, 22, 90, 76),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i),
          d = Math.hypot(x / 4.6, (y + 0.4) / 4.4);
        p.setZ(i, wave(x, y, 1) * 0.35 * clamp((d - 0.8) * 1.6));
      }
      g.computeVertexNormals();
      const f = floor(
        g,
        new T.MeshStandardMaterial({ map: img('p_sand', 1, 5), normalMap: img('p_sand_n', 0, 5), color: '#8d8fa3', roughness: 0.95 }),
      );
      f.name = 'cave';
    }
    {
      const g = new T.SphereGeometry(1, 96, 60, 0, TAU, 0, Math.PI * 0.56),
        p = g.attributes.position,
        K = new Float32Array(p.count * 3),
        q = new T.Color();
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i),
          k = 1 + 0.2 * wave(x * 3, y * 3, z * 3) + 0.05 * wave(x * 11, y * 10, z * 11);
        p.setXYZ(i, x * 8.4 * k, y * 7.6 * k - 0.4, z * 8.6 * k + 1.5);
        q.set('#3d4056').lerp(C('#8b8fae'), clamp(0.35 + 0.9 * (1 - k) * 2 + y * 0.1 + 0.25 * wave(x * 9, y * 14, z * 8)));
        K.set([q.r, q.g, q.b], i * 3);
      }
      g.setAttribute('color', new T.BufferAttribute(K, 3));
      g.computeVertexNormals();
      // open at the front, where we look in from
      const I = [...g.index.array],
        J = [];
      for (let i = 0; i < I.length; i += 3) if ((p.getZ(I[i]) + p.getZ(I[i + 1]) + p.getZ(I[i + 2])) / 3 < 5.6) J.push(I[i], I[i + 1], I[i + 2]);
      g.setIndex(J);
      const m = add(new T.Mesh(g, mat(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, side: T.DoubleSide }))));
      m.receiveShadow = true;
    }
    const r = rnd(41),
      spikes = [];
    for (let i = 0; i < 26; i++) {
      const a = Math.PI + (i / 25) * Math.PI,
        d = 4.2 + r() * 2.2,
        h = 0.8 + r() * 2;
      spikes.push(
        col(
          new T.ConeGeometry(0.16 + h * 0.13, h, 9, 5)
            .rotateX(Math.PI)
            .translate(Math.cos(a) * d, 6.1 - d * 0.28 - h / 2, Math.sin(a) * d * 0.8 + 0.5),
          (q, x, y) => q.set('#5a5e7c').lerp(C('#b8c6e0'), clamp((6 - y) * 0.3)),
        ),
      );
      if (i % 2)
        spikes.push(
          col(
            new T.ConeGeometry(0.2 + h * 0.12, h * 0.8, 9, 4).translate(Math.cos(a) * (d + 0.7), h * 0.35, Math.sin(a) * (d + 0.4) * 0.8 + 0.6),
            '#5d6180',
          ),
        );
    }
    M(spikes);
    const crystal = [];
    for (const [x, z, k, c] of [
      [-4.9, -1.6, 1.1, 0],
      [4.8, -2.2, 1.2, 1],
      [-3.7, -4.6, 0.9, 1],
      [4.2, -4.4, 0.8, 0],
      [-5.3, 1.6, 0.8, 1],
      [5.3, 1.3, 0.7, 0],
    ])
      for (let i = 0; i < 6; i++) {
        const a = r() * 6.3,
          h = (0.6 + r() * 1.1) * k;
        crystal.push(
          col(
            new T.CylinderGeometry(0.02, 0.15 * k, h, 6)
              .translate(0, h / 2, 0)
              .rotateX((r() - 0.5) * 0.9)
              .rotateZ((r() - 0.5) * 0.9)
              .translate(x + Math.cos(a) * 0.3 * k, 0, z + Math.sin(a) * 0.3 * k),
            (q, X, Y) => q.set(c ? '#1fc8ff' : '#a45cff').lerp(C('#f2fdff'), clamp(Y * 0.75)),
          ),
        );
      }
    M(crystal, lit, 0);
    const pools = [
      [-4.9, -1.6, '#a45cff'],
      [4.8, -2.2, '#1fc8ff'],
      [-5.3, 1.6, '#1fc8ff'],
      [5.3, 1.3, '#a45cff'],
    ].map(([x, z, c]) => {
      const m = floor(new T.PlaneGeometry(5, 5), glow(c, 0.4, soft()), 0.03);
      m.position.x = x;
      m.position.z = z;
      return m;
    });
    const moon = ray('#bcd8ff', 3.3, 11, 0.17);
    moon.position.set(2.4, 8.6, -4.6);
    moon.rotation.z = 0.26;
    moon.rotation.x = -0.12;
    const bone = (x, z, a, l) => [
      cyl(0.055, 0.055, l, x, 0.08, z, '#efe6cd', 8, Math.PI / 2, 0).rotateY(0),
      ...[-1, 1].flatMap(s => [
        orb('#efe6cd', x + 0.06, 0.09, z + (s * l) / 2, 0.09, 0.08, 0.08, 8),
        orb('#efe6cd', x - 0.06, 0.09, z + (s * l) / 2, 0.09, 0.08, 0.08, 8),
      ]),
    ];
    M([...bone(-3.5, 1.4, 0, 0.9), ...bone(3.7, 0.6, 0, 0.7), ...bone(-3.1, -1.9, 0, 0.8)]);
    // his things: a lamp, a rug, a teddy bear of his own
    const rug = floor(
      new T.CircleGeometry(2.6, 60),
      new T.MeshStandardMaterial({
        roughness: 1,
        map: paper(512, 512, x => {
          const cs = ['#7a2f3a', '#d9a441', '#2f5a6b', '#efe2c4', '#7a2f3a'];
          cs.forEach((c, i) => {
            x.fillStyle = c;
            x.beginPath();
            x.arc(256, 256, 256 - i * 44, 0, 7);
            x.fill();
          });
        }),
      }),
      0.01,
    );
    rug.scale.set(1.25, 1, 0.8);
    rug.position.z = -2.2;
    const ted = M([
      orb('#a8713f', 0, 0.34, 0, 0.3, 0.34, 0.26),
      orb('#a8713f', 0, 0.82, 0, 0.25),
      orb('#d9a96a', 0, 0.76, 0.2, 0.12, 0.09, 0.09),
      orb('#1a1310', 0, 0.8, 0.29, 0.04),
      ...[-1, 1].flatMap(s => [
        orb('#a8713f', s * 0.2, 1.02, 0, 0.09),
        orb('#a8713f', s * 0.32, 0.45, 0.08, 0.1, 0.2, 0.1),
        orb('#a8713f', s * 0.2, 0.1, 0.24, 0.12, 0.12, 0.2),
        orb('#1a1310', s * 0.09, 0.88, 0.22, 0.03),
      ]),
    ]);
    ted.position.set(-2.7, 0, -1.6);
    ted.rotation.y = 0.5;
    return (t, dt, S) => {
      const u = S.u || 0;
      pools.forEach((p, i) => (p.material.opacity = 0.34 + 0.1 * Math.sin(t * 1.3 + i * 2) + 0.2 * u));
      sunTo(1.9 + u * 1.5, u > 0.3 ? '#ff9a7a' : '#a9c0ff');
      moon.material.opacity = 0.15 + 0.03 * Math.sin(t * 0.7);
      if (Math.random() < dt * 4) puff(rn() * 8, 3.5 + rn(), -3 + rn() * 4, rn() * 0.2, -0.25, rn() * 0.2, 0.05, 3.5, C('#dfe9ff'), 0.02);
    };
  },
  // ---- the paint factory ---------------------------------------------------------------------------
  [PAINT](R) {
    const tiles = paper(256, 256, x => {
      x.fillStyle = '#c3ccd2';
      x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 2; j++) {
          x.fillStyle = (i + j) % 2 ? '#f4f6f7' : '#eaeef0';
          x.fillRect(i * 128 + 2, j * 128 + 2, 124, 124);
        }
    });
    tiles.repeat.set(5, 5);
    floor(new T.CircleGeometry(R, 72), new T.MeshPhysicalMaterial({ map: tiles, roughness: 0.3, clearcoat: 0.6 }));
    floor(new T.RingGeometry(R - 0.02, 26, 72), new T.MeshStandardMaterial({ color: '#4d5a66', roughness: 0.8 }), -0.02);
    {
      const t = paper(256, 32, x => {
        x.fillStyle = '#ffc531';
        x.fillRect(0, 0, 256, 32);
        x.fillStyle = '#1a2026';
        for (let i = -1; i < 9; i++) {
          x.beginPath();
          x.moveTo(i * 32, 32);
          x.lineTo(i * 32 + 16, 32);
          x.lineTo(i * 32 + 32, 0);
          x.lineTo(i * 32 + 16, 0);
          x.fill();
        }
      });
      t.repeat.set(9, 1);
      const m = add(
        new T.Mesh(new T.CylinderGeometry(R + 0.3, R + 0.3, 0.34, 72, 1, true), mat(new T.MeshStandardMaterial({ map: t, roughness: 0.6 }))),
      );
      m.position.y = 0.15;
      const i = add(
        new T.Mesh(
          new T.CylinderGeometry(R + 0.02, R + 0.02, 0.34, 72, 1, true),
          mat(new T.MeshStandardMaterial({ map: t, roughness: 0.6, side: T.BackSide })),
        ),
      );
      i.position.y = 0.15;
      floor(new T.RingGeometry(R + 0.01, R + 0.31, 72), new T.MeshStandardMaterial({ color: '#2a3138', roughness: 0.6 }), 0.32);
    }
    M([box(46, 13, 0.5, 0, 5, -12.4, '#7c8d99'), ...[-3, -2, -1, 0, 1, 2, 3].map(i => box(0.5, 13, 0.7, i * 5, 5, -12.2, '#5f707c'))], paint, 0);
    const COL = ['#ff3f6c', '#ffc21f', '#24b3ff', '#38c95f'],
      vats = [
        [-4.6, -8.1],
        [-1.5, -8.8],
        [1.6, -8.8],
        [4.7, -8.1],
      ];
    M(
      vats.flatMap(([x, z], i) => [
        cyl(1.35, 1.2, 2.5, x, 1.2, z, '#c5ced4', 34),
        donut('#eef2f4', 1.36, 0.09, x, 2.46, z),
        donut('#8b98a1', 1.31, 0.06, x, 1.3, z),
        cyl(0.2, 0.2, 6, x, 7, z - 1.2, '#93a1ab', 14),
        cyl(0.3, 0.3, 0.3, x, 4.2, z - 1.2, '#5f6d77', 14),
      ]),
      metal,
      0,
    );
    const brew = M(
      vats.flatMap(([x, z], i) => [
        cyl(1.26, 1.26, 0.1, x, 2.34, z, COL[i], 34),
        ...[0, 1, 2, 3, 4].map(k => {
          const a = 0.5 + k * 0.62 + i * 0.4,
            l = 0.5 + ((k * 7 + i * 3) % 5) * 0.28;
          return col(new T.CapsuleGeometry(0.11, l, 4, 10).translate(x + Math.cos(a) * 1.33, 2.42 - l / 2, z + Math.sin(a) * 1.33), COL[i]);
        }),
        cyl(0.11, 0.13, 1.7, x, 3.3, z - 0.0, COL[i], 12),
      ]),
      gloss,
    );
    const blob = many(orb('#ffffff', 0, 0, 0, 0.3, 0.2, 0.3, 14), gloss, 16, (o, i, im) => im.setColorAt(i, C(COL[i >> 2])));
    // cans going by on a belt down each side
    M(
      [-1, 1].flatMap(s => [
        box(1.5, 0.5, 26, s * 7.3, 0.7, -1, '#2f3a43'),
        box(1.7, 0.16, 26, s * 7.3, 0.98, -1, '#8b98a1'),
        ...[0, 1, 2, 3, 4, 5].map(i => box(0.2, 0.8, 1.2, s * 7.3, 0.2, -11 + i * 4, '#5f6d77')),
      ]),
    );
    const cans = many(cyl(0.44, 0.44, 0.95, 0, 0.47, 0, '#ffffff', 20), gloss, 22, (o, i, im) => im.setColorAt(i, C(COL[(i * 3) % 4])), 1);
    M(
      [-1, 1].flatMap(s => [
        cyl(0.24, 0.24, 26, s * 5.9, 7.4, -2, s < 0 ? '#ff3f6c' : '#24b3ff', 14, Math.PI / 2),
        cyl(0.18, 0.18, 26, s * 6.6, 7.9, -2, s < 0 ? '#ffc21f' : '#38c95f', 14, Math.PI / 2),
      ]),
      gloss,
      0,
    );
    const r = rnd(14),
      sp = [];
    for (let i = 0; i < 46; i++) {
      const a = r() * TAU,
        d = R + 0.8 + r() * 3,
        s = 0.12 + r() * 0.42;
      sp.push(
        col(new T.SphereGeometry(1, 16, 8).scale(s * (1 + r()), 0.03, s * (1 + r())).translate(Math.cos(a) * d, 0, Math.sin(a) * d), COL[i % 4]),
      );
    }
    M(sp, gloss, 0);
    onPodium(() => {});
    return (t, dt) => {
      for (let i = 0; i < 16; i++)
        blob.at(i, o => {
          const [x, z] = vats[i >> 2],
            u = (t * 0.55 + i * 0.37) % 1,
            a = i * 2.4 + Math.floor(t * 0.55 + i * 0.37) * 1.9;
          o.position.set(x + Math.cos(a) * 0.75, 2.36, z + Math.sin(a) * 0.75);
          o.scale.setScalar(u < 0.85 ? 0.2 + u * 0.95 : 0.01);
        });
      for (let i = 0; i < 22; i++)
        cans.at(i, o => {
          const s = i % 2 ? 1 : -1,
            u = ((t * 0.045 + (i >> 1) / 11) % 1) * 26;
          o.position.set(s * 7.3, 1.06, s > 0 ? -14 + u : 12 - u);
        });
      if (Math.random() < dt * 3) {
        const [x, z] = vats[(Math.random() * 4) | 0];
        puff(x + rn(), 2.6, z + rn(), rn() * 0.4, 0.9, rn() * 0.4, 0.3, 1.6, undefined, -0.4);
      }
    };
  },
};
morePlaces(BUILD, {
  [ZAM]: { sky: 'night', bg: () => C('#10192a'), sun: '#f2f7ff', i: 2.7, env: 1.5, fog: '#10192a', near: 26, far: 70, dust: '#ffffff' },
  [HOCKEY]: { sky: 'dusk', bg: () => skyOf('p_harbour'), sun: '#ffc79a', i: 2.2, env: 0.8, fog: '#d98a78', near: 60, far: 300, dust: '#ffffff' },
  [BEAR]: { sky: 'night', bg: () => C('#0b0d18'), sun: '#a9c0ff', i: 1.9, env: 1.35, fog: '#0b0d18', near: 18, far: 46, dust: '#cfd4e6' },
  [PAINT]: { sky: 'day', bg: () => C('#8fa0ab'), sun: '#fff6e6', i: 2.7, env: 0.85, fog: '#8fa0ab', near: 40, far: 90, dust: '#ffffff' },
});

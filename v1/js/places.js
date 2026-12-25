// Where each Penguin Party game happens: a frying pan, a storm, a museum at night, a circus, a trawler, a nest, a beach
// and a disco. Looks only. The floor is always at y = 0 and the players always stand inside the circle the game uses.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { puff, view, sunTo, splash } from './world.js';
import { pic, tex } from './assets.js';
import { HERRING, WHALE, STATUE, BOUNCE, FISH, EGG, TUG, COPY, beam } from './minis.js';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  rn = () => Math.random() - 0.5,
  C = s => new T.Color(s),
  rnd = sd => () => (sd = (sd * 16807) % 2147483647) / 2147483647,
  TAU = 6.28319;
const col = (g, f) => {
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute('uv');
  const p = g.attributes.position,
    a = new Float32Array(p.count * 3),
    q = new T.Color();
  if (typeof f === 'string') q.set(f);
  for (let i = 0; i < p.count; i++) {
    if (typeof f !== 'string') f(q, p.getX(i), p.getY(i), p.getZ(i));
    q.toArray(a, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
};
const box = (w, h, d, x, y, z, c, rx = 0, ry = 0, rz = 0) =>
    col(new T.BoxGeometry(w, h, d).rotateX(rx).rotateZ(rz).rotateY(ry).translate(x, y, z), c),
  cyl = (a, b, h, x, y, z, c, n = 20, rx = 0, rz = 0) => col(new T.CylinderGeometry(a, b, h, n).rotateX(rx).rotateZ(rz).translate(x, y, z), c),
  orb = (c, x, y, z, a, b = a, d = a, n = 22) => col(new T.SphereGeometry(1, n, (n * 0.7) | 0).scale(a, b, d).translate(x, y, z), c),
  donut = (c, R, r, x, y, z, rx = Math.PI / 2, n = 48) => col(new T.TorusGeometry(R, r, 10, n).rotateX(rx).translate(x, y, z), c);
const paper = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  f(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  return t;
};
// Pictures for the places are fetched the first time somebody picks Penguin Party, not when the game starts.
const have = {};
const img = (n, srgb, kx = 1, ky = kx) => {
  const k = n + kx + ky;
  if (have[k]) return have[k];
  const t = (have[k] = new T.Texture());
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(kx, ky);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  (have['.' + n] ||= pic(n)).then(
    im => {
      t.image = im;
      t.needsUpdate = true;
    },
    () => {
      delete have['.' + n];
    },
  );
  return t;
};
const skyOf = n =>
  (have['s' + n] ||= (() => {
    const t = img(n, 1).clone();
    t.mapping = T.EquirectangularReflectionMapping;
    t.wrapS = T.RepeatWrapping;
    have['.' + n].then(
      im => {
        t.image = im;
        t.needsUpdate = true;
      },
      () => {},
    );
    return t;
  })());
export const fetchPlaces = () => {
  for (const n of ['p_planks', 'p_sand', 'p_parquet', 'p_twigs', 'p_beach', 'p_storm', 'p_harbour', 'p_peaks']) img(n, 1);
  for (const n of ['p_planks_n', 'p_sand_n', 'p_twigs_n']) img(n);
};
const paint = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 }),
  gloss = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.15 }),
  metal = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.7 }),
  lit = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
export const placeMats = () => [paint, gloss, metal, lit];
let G = null,
  own = [],
  tickF = null,
  pod = null;
const add = (o, to = G) => {
    to.add(o);
    return o;
  },
  M = (parts, m = paint, cast = 1) => {
    const x = new T.Mesh(Array.isArray(parts) ? mergeGeometries(parts) : parts, m);
    x.castShadow = !!cast;
    x.receiveShadow = m !== lit;
    return add(x);
  },
  mat = m => {
    own.push(m);
    return m;
  },
  glow = (c, op, map) =>
    mat(
      new T.MeshBasicMaterial({
        color: c,
        transparent: true,
        opacity: op,
        blending: T.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
        side: T.DoubleSide,
        map: map || null,
        fog: false,
      }),
    );
const floor = (geo, m, y = 0) => {
    const x = new T.Mesh(geo.rotateX(-Math.PI / 2), mat(m));
    x.position.y = y;
    x.receiveShadow = true;
    return add(x);
  },
  many = (geo, m, n, f, cast = 0) => {
    const im = new T.InstancedMesh(geo, m, n),
      o = new T.Object3D();
    for (let i = 0; i < n; i++) {
      o.position.set(0, 0, 0);
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(1);
      f(o, i, im);
      o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
    }
    im.castShadow = !!cast;
    im.frustumCulled = false;
    add(im);
    im.at = (i, f) => {
      f(o);
      o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
      im.instanceMatrix.needsUpdate = true;
    };
    return im;
  };
let softT = null;
const soft = () =>
  (softT ||= paper(128, 128, x => {
    const g = x.createRadialGradient(64, 64, 2, 64, 64, 63);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.45, '#777');
    g.addColorStop(1, '#000');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
  }));
let beamT = null;
const shine = () =>
  (beamT ||= paper(8, 128, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#fff');
    g.addColorStop(1, '#000');
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  }));
const ray = (c, r, h, op) => {
  const m = new T.Mesh(new T.CylinderGeometry(0.12, r, h, 22, 1, true).translate(0, -h / 2, 0), glow(c, op, shine()));
  m.renderOrder = 6;
  return add(m);
};

// ---- a crowd of penguins ----------------------------------------------------------------
function crowd(spots) {
  const g = mergeGeometries([
      orb((q, x, y, z) => q.set(z > 0.16 && y < 0.75 ? '#f1f4f4' : '#1a222b'), 0, 0.5, 0, 0.36, 0.55, 0.34, 14),
      orb('#1a222b', 0, 1.08, 0.02, 0.22, 0.22, 0.21, 12),
      ...[-1, 1].flatMap(s => [
        orb('#ffffff', s * 0.09, 1.13, 0.17, 0.06, 0.065, 0.05, 8),
        orb('#0a0d10', s * 0.09, 1.13, 0.215, 0.028, 0.032, 0.02, 6),
        orb('#1a222b', s * 0.38, 0.62, 0, 0.07, 0.3, 0.13, 8),
      ]),
      col(new T.ConeGeometry(0.06, 0.16, 8).rotateX(Math.PI / 2).translate(0, 1.05, 0.26), '#f0963a'),
    ]),
    sc = mergeGeometries([donut('#ffffff', 0.2, 0.075, 0, 0.9, 0.02, Math.PI / 2, 16)]),
    cs = ['#e8413c', '#2f7df0', '#f4b52a', '#1f9a5f', '#8a4fe0', '#ff7ab0'].map(C),
    put = (o, i) => {
      const [x, y, z, r, k] = spots[i];
      o.position.set(x, y, z);
      o.rotation.y = r;
      o.scale.setScalar(k);
    };
  const a = many(g, paint, spots.length, put),
    b = many(sc, paint, spots.length, (o, i, im) => {
      put(o, i);
      im.setColorAt(i, cs[(i * 7) % 6]);
    });
  return (t, v = 1) => {
    for (let i = 0; i < spots.length; i++) {
      const h = Math.abs(Math.sin(t * (4 + (i % 3) * 0.7) + i * 1.7)) * 0.22 * v,
        f = o => {
          put(o, i);
          o.position.y += h;
          o.rotation.z = 0.1 * Math.sin(t * 3 + i);
        };
      a.at(i, f);
      b.at(i, f);
    }
  };
}
const BUILD = {
  // ---- a frying pan on a very big stove --------------------------------------------------
  [HERRING](R) {
    floor(
      new T.PlaneGeometry(60, 60),
      new T.MeshStandardMaterial({
        roughness: 0.42,
        metalness: 0.35,
        map: paper(1024, 1024, (x, w) => {
          x.fillStyle = '#59636c';
          x.fillRect(0, 0, w, w);
          const r = rnd(3);
          for (let i = 0; i < 2600; i++) {
            x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '10,16,22'},${r() * 0.05})`;
            x.fillRect(0, r() * w, w, 1 + r() * 2);
          }
          for (const [a, b] of [
            [0.5, 0.5],
            [0.27, 0.3],
            [0.74, 0.27],
          ]) {
            x.strokeStyle = 'rgba(16,20,24,.8)';
            x.lineWidth = 12;
            x.beginPath();
            x.arc(a * w, b * w, 108, 0, 7);
            x.stroke();
            x.strokeStyle = 'rgba(255,255,255,.2)';
            x.lineWidth = 3;
            x.beginPath();
            x.arc(a * w, b * w, 117, 0, 7);
            x.stroke();
          }
        }),
      }),
      -1.3,
    );
    {
      const t = paper(512, 256, (x, w, h) => {
        for (let i = 0; i < 8; i++)
          for (let j = 0; j < 4; j++) {
            x.fillStyle = (i * 3 + j) % 5 === 0 ? '#e9764a' : ['#f3efe4', '#ebe6d8', '#f7f4ec'][(i + j * 2) % 3];
            x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60);
            x.fillStyle = 'rgba(255,255,255,.35)';
            x.fillRect(i * 64 + 6, j * 64 + 6, 52, 5);
          }
      });
      t.repeat.set(5, 3);
      const m = add(new T.Mesh(new T.PlaneGeometry(60, 18), mat(new T.MeshStandardMaterial({ map: t, roughness: 0.25 }))));
      m.position.set(0, 7.5, -14.5);
    }
    floor(
      new T.CircleGeometry(R + 0.3, 64),
      new T.MeshPhysicalMaterial({
        roughness: 0.3,
        clearcoat: 0.8,
        clearcoatRoughness: 0.2,
        map: paper(1024, 1024, (x, w) => {
          x.fillStyle = '#f1e3c4';
          x.fillRect(0, 0, w, w);
          const r = rnd(8),
            c = w / 2;
          for (let i = 0; i < 420; i++) {
            const a = r() * 7,
              d = Math.sqrt(r()) * c,
              s = 12 + r() * 80,
              g = x.createRadialGradient(c + Math.cos(a) * d, c + Math.sin(a) * d, 0, c + Math.cos(a) * d, c + Math.sin(a) * d, s);
            g.addColorStop(0, `rgba(${r() < 0.5 ? '146,86,32' : '214,160,84'},${0.05 + r() * 0.12})`);
            g.addColorStop(1, 'rgba(180,120,50,0)');
            x.fillStyle = g;
            x.fillRect(0, 0, w, w);
          }
          const e = x.createRadialGradient(c, c, c * 0.55, c, c, c);
          e.addColorStop(0, 'rgba(120,62,20,0)');
          e.addColorStop(1, 'rgba(112,54,18,.62)');
          x.fillStyle = e;
          x.fillRect(0, 0, w, w);
          for (let i = 0; i < 900; i++) {
            x.fillStyle = `rgba(80,42,14,${0.15 + r() * 0.4})`;
            x.fillRect(r() * w, r() * w, 1 + r() * 4, 1 + r() * 4);
          }
          for (let i = 0; i < 26; i++) {
            const a = r() * 7,
              d = Math.sqrt(r()) * c * 0.85,
              s = 10 + r() * 46;
            x.fillStyle = 'rgba(255,214,92,.3)';
            x.strokeStyle = 'rgba(255,248,214,.6)';
            x.lineWidth = 2;
            x.beginPath();
            x.ellipse(c + Math.cos(a) * d, c + Math.sin(a) * d, s, s * (0.6 + r() * 0.4), r() * 3, 0, 7);
            x.fill();
            x.stroke();
          }
        }),
      }),
    );
    const L = new T.LatheGeometry(
      [
        [R + 0.25, 0],
        [R + 0.42, 0.12],
        [R + 0.58, 0.5],
        [R + 0.72, 0.56],
        [R + 0.8, 0.46],
        [R + 0.66, 0.02],
        [R + 0.3, -0.62],
        [R - 0.4, -0.8],
      ].map(q => new T.Vector2(...q)),
      72,
    );
    M(
      [
        col(L, (q, x, y, z) =>
          q.set(Math.hypot(x, z) < R + 0.6 && y > -0.01 && y < 0.52 ? '#ecd9b2' : '#d8491f').lerp(C('#7e2410'), clamp(-y * 1.1)),
        ),
      ],
      gloss,
    );
    {
      const a = -0.72,
        g = new T.Group();
      g.rotation.y = -a;
      add(g);
      const h = add(
        new T.Mesh(
          mergeGeometries([
            box(1.9, 0.3, 0.8, R + 1.5, 0.22, 0, '#b8bec4'),
            box(6.4, 0.5, 0.95, R + 5.2, 0.3, 0, '#22282d'),
            cyl(0.475, 0.475, 0.5, R + 8.4, 0.3, 0, '#22282d'),
            orb('#b8bec4', R + 1, 0.5, 0.2, 0.12),
            orb('#b8bec4', R + 1, 0.5, -0.2, 0.12),
          ]),
          gloss,
        ),
        g,
      );
      h.castShadow = true;
    }
    const F = many(
        col(new T.ConeGeometry(0.2, 1.35, 9, 6).translate(0, 0.52, 0), (q, x, y) => q.set('#0a3cff').lerp(C('#ff6a10'), clamp((y - 0.1) * 1.5))),
        mat(new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.78, depthWrite: false, toneMapped: false })),
        90,
        () => {},
      ),
      ring = floor(new T.RingGeometry(R - 0.6, R + 3.2, 60), glow('#ff6a1c', 0.3, null), -1.27);
    ring.material.opacity = 0.22;
    M(
      [
        cyl(2.6, 2.4, 2.6, -8.6, 0, -8, '#3d8f9c', 40),
        donut('#e8eef0', 2.6, 0.13, -8.6, 1.3, -8),
        cyl(2.62, 2.62, 0.16, -8.6, 1.42, -8, '#e8eef0', 40),
        orb('#22282d', -8.6, 1.8, -8, 0.35),
      ],
      gloss,
    );
    M(
      [
        cyl(0.75, 0.85, 2.2, 7.3, -0.2, -8.3, '#f4f6f6', 24),
        orb('#c3cbd0', 7.3, 0.95, -8.3, 0.75, 0.45, 0.75),
        cyl(0.75, 0.85, 2.2, 9.3, -0.2, -7.6, '#33302e', 24),
        orb('#c3cbd0', 9.3, 0.95, -7.6, 0.75, 0.45, 0.75),
        orb((q, x, y) => q.set('#d92f20').lerp(C('#ff7a4a'), clamp(y)), 8.7, -0.3, -3.2, 1.05, 0.88, 1.05),
        cyl(0.05, 0.1, 0.5, 8.7, 0.65, -3.2, '#2f7a34', 6),
        ...[0, 1, 2, 3, 4].map(i =>
          box(0.6, 0.05, 0.16, 8.7 + Math.cos(i * 1.257) * 0.28, 0.56, -3.2 + Math.sin(i * 1.257) * 0.28, '#2f8a3a', 0, -i * 1.257),
        ),
        orb('#f6d838', -8.3, -0.4, -2.2, 1.15, 0.88, 0.88),
        orb('#f6d838', -7.15, -0.4, -2.2, 0.25, 0.2, 0.2),
      ],
      gloss,
    );
    {
      const m = floor(
        new T.PlaneGeometry(26, 9),
        new T.MeshStandardMaterial({
          roughness: 0.95,
          map: paper(256, 256, x => {
            x.fillStyle = '#f6f1e6';
            x.fillRect(0, 0, 256, 256);
            x.fillStyle = 'rgba(214,52,42,.55)';
            for (let i = 0; i < 4; i++) {
              x.fillRect(i * 64, 0, 32, 256);
              x.fillRect(0, i * 64, 256, 32);
            }
          }),
        }),
        -1.24,
      );
      m.material.map.repeat.set(5, 1.8);
      m.position.z = 11.4;
      m.rotation.y = 0.06;
    }
    return (t, dt, S) => {
      const hot = S.heat || 0;
      for (let i = 0; i < 90; i++)
        F.at(i, o => {
          const a = (i / 90) * TAU;
          o.position.set(Math.cos(a) * (R + 0.55), -1.25, Math.sin(a) * (R + 0.55));
          o.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
          const k = 0.75 + 0.35 * Math.sin(t * 13 + i * 2.1) + 0.2 * Math.sin(t * 23 + i * 5) + hot * 0.7;
          o.scale.set(1, k, 1);
        });
      ring.material.opacity = 0.2 + 0.12 * hot + 0.03 * Math.sin(t * 17);
      if (Math.random() < dt * (7 + hot * 16)) {
        const a = Math.random() * 7,
          d = Math.sqrt(Math.random()) * R;
        puff(Math.cos(a) * d, 0.05, Math.sin(a) * d, rn() * 0.4, 1.2 + Math.random(), rn() * 0.4, 0.3 + Math.random() * 0.3, 1.1, undefined, -0.6);
      }
      if (Math.random() < dt * 9) puff(-8.6 + rn() * 3, 1.6, -8 + rn() * 3, rn(), 1.6, rn(), 0.5, 1.3, undefined, -0.5);
    };
  },
  // ---- a storm, a wreck, and something circling ------------------------------------------------
  [WHALE](R) {
    const W = '#5a4632',
      wreck = M([
        ...Array.from({ length: 9 }, (_, i) => {
          const z = i * 0.95 - 3.8,
            w = 2.5 * Math.sqrt(1 - ((i - 4) / 5.2) ** 2);
          return donut(i % 2 ? '#4a3a2a' : W, w, 0.13, 0, 0.4, z, 0, 20);
        }),
        ...[-1, 1].flatMap(s =>
          [0, 1, 2, 3].map(i =>
            box(0.12, 0.5, 5.6 - i * 0.6, s * (2.3 - i * 0.33), -0.55 - i * 0.42, i * 0.3, i % 2 ? '#6b5338' : '#57432e', 0, 0, s * (0.35 + i * 0.2)),
          ),
        ),
        cyl(0.13, 0.2, 6.4, 0, 2.8, 0.4, '#6b5338', 10, 0.18, 0.1),
        box(3.4, 0.12, 0.12, -0.25, 4.5, 0.9, '#6b5338', 0, 0, 0.3),
        box(0.7, 0.06, 7, 0, -0.9, 0, '#4a3a2a'),
      ]);
    wreck.position.set(-2.4, -0.1, -R - 5.2);
    wreck.rotation.set(-0.42, 0.75, 0.3);
    wreck.scale.setScalar(1.15);
    {
      const sail = paper(128, 128, x => {
          x.fillStyle = '#b9ac8f';
          x.fillRect(0, 0, 128, 128);
          x.fillStyle = 'rgba(60,45,30,.25)';
          for (let i = 0; i < 6; i++) x.fillRect(0, i * 22, 128, 3);
        }),
        g = new T.PlaneGeometry(2.8, 2.2, 8, 8),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.3 * Math.cos(p.getX(i)) + 0.12 * Math.sin(p.getY(i) * 4));
      g.computeVertexNormals();
      const m = add(new T.Mesh(g, mat(new T.MeshStandardMaterial({ map: sail, side: T.DoubleSide, roughness: 0.95 }))), wreck);
      m.position.set(-0.3, 3.1, 0.8);
      m.rotation.z = 0.3;
    }
    const n = 260,
      P = new Float32Array(n * 6),
      D = Array.from({ length: n }, () => [rn() * 26, Math.random() * 16, rn() * 26, 0.7 + Math.random() * 0.6]),
      g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(P, 3).setUsage(T.DynamicDrawUsage));
    const L = add(new T.LineSegments(g, mat(new T.LineBasicMaterial({ color: '#c9dbe6', transparent: true, opacity: 0.34, depthWrite: false }))));
    L.frustumCulled = false;
    let next = 3,
      flash = 0;
    const casks = [
      [-R - 1.9, 2.5, 0.4],
      [R + 2.2, -1.6, 1.9],
      [R + 1.6, 4, 1],
    ].map(([x, z, r]) => {
      const m = M([
        cyl(0.42, 0.42, 1.1, 0, 0, 0, '#7a5a38', 14, 0, Math.PI / 2),
        ...[-0.38, 0.38].map(q => cyl(0.45, 0.45, 0.09, q, 0, 0, '#2c3136', 14, 0, Math.PI / 2)),
      ]);
      m.position.set(x, -0.45, z);
      m.rotation.y = r;
      return m;
    });
    return (t, dt, S, snd) => {
      for (let i = 0; i < n; i++) {
        const d = D[i];
        d[1] -= 21 * d[3] * dt;
        if (d[1] < -0.4) {
          d[1] = 14 + Math.random() * 3;
          d[0] = rn() * 26;
          d[2] = rn() * 26;
        }
        P.set([d[0], d[1], d[2], d[0] - 0.16, d[1] + 0.75 * d[3], d[2]], i * 6);
      }
      g.attributes.position.needsUpdate = true;
      casks.forEach((m, i) => {
        m.position.y = -0.42 + 0.14 * Math.sin(t * 1.7 + i * 2);
        m.rotation.z = 0.25 * Math.sin(t * 1.3 + i);
      });
      wreck.position.y = -0.1 + 0.12 * Math.sin(t * 0.9);
      wreck.rotation.z = 0.3 + 0.04 * Math.sin(t * 0.7);
      if (t > next) {
        next = t + 5 + Math.random() * 7;
        flash = 1;
        snd.rumble(1.2);
      }
      flash = Math.max(0, flash - dt * 2.6);
      const f = flash > 0.75 || (flash > 0.4 && flash < 0.55) ? 1 : 0;
      sunTo(1.9 + f * 3.4, f ? '#e6f2ff' : '#b9cddb');
      view.tilt = [0.016 * Math.sin(t * 0.9), 0.022 * Math.sin(t * 0.7 + 1), 0.05 * Math.sin(t * 1.1)];
    };
  },
  // ---- the museum at night. Everything here is a statue, honest ---------------------------------
  [STATUE](R, H, Penguin) {
    floor(
      new T.PlaneGeometry(15, 32),
      new T.MeshPhysicalMaterial({ map: img('p_parquet', 1, 3.2, 6.8), roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.22 }),
    );
    const rug = floor(
      new T.PlaneGeometry(6.9, 15.4),
      new T.MeshStandardMaterial({
        roughness: 0.95,
        map: paper(256, 512, (x, w, h) => {
          x.fillStyle = '#8e1c26';
          x.fillRect(0, 0, w, h);
          x.strokeStyle = '#d9a441';
          x.lineWidth = 7;
          x.strokeRect(13, 13, w - 26, h - 26);
          x.lineWidth = 2;
          x.strokeRect(24, 24, w - 48, h - 48);
          x.fillStyle = 'rgba(217,164,65,.24)';
          for (let i = 0; i < 5; i++)
            for (let j = 0; j < 10; j++) {
              x.save();
              x.translate(52 + i * 38, 54 + j * 45);
              x.rotate(0.785);
              x.fillRect(-6, -6, 12, 12);
              x.restore();
            }
        }),
      }),
      0.008,
    );
    rug.position.z = 0.8;
    const wall = '#27483f',
      P = [
        box(0.4, 9, 32, -7.4, 4.5, 0, wall),
        box(0.4, 9, 32, 7.4, 4.5, 0, wall),
        box(15, 9, 0.4, 0, 4.5, -13, wall),
        box(0.5, 0.5, 32, -7.2, 0.25, 0, '#e8dfc8'),
        box(0.5, 0.5, 32, 7.2, 0.25, 0, '#e8dfc8'),
        box(15, 0.5, 0.5, 0, 0.25, -12.8, '#e8dfc8'),
      ];
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const z = 6 - i * 5.8,
          x = s * 6.5;
        P.push(
          cyl(0.42, 0.48, 7.2, x, 3.6, z, '#ece5d4', 20),
          cyl(0.72, 0.72, 0.3, x, 0.15, z, '#ddd4c0', 20),
          box(1.5, 0.3, 1.5, x, 7.3, z, '#ddd4c0'),
        );
      }
    M(P, paint, 0);
    const art = (x, y, z, ry, w, h, f) => {
      const m = add(
        new T.Mesh(
          new T.PlaneGeometry(w, h),
          mat(new T.MeshStandardMaterial({ map: paper(192, ((192 * h) / w) | 0, f), roughness: 0.7, emissive: '#ffffff', emissiveIntensity: 0.1 })),
        ),
      );
      m.position.set(x, y, z);
      m.rotation.y = ry;
      const g = M(
        [
          box(w + 0.5, 0.26, 0.18, 0, h / 2 + 0.1, 0, '#c9973a'),
          box(w + 0.5, 0.26, 0.18, 0, -h / 2 - 0.1, 0, '#c9973a'),
          box(0.26, h + 0.4, 0.18, w / 2 + 0.1, 0, 0, '#c9973a'),
          box(0.26, h + 0.4, 0.18, -w / 2 - 0.1, 0, 0, '#c9973a'),
        ],
        metal,
        0,
      );
      g.position.copy(m.position);
      g.rotation.y = ry;
    };
    const fish = (bg, c) => (x, w, h) => {
        x.fillStyle = bg;
        x.fillRect(0, 0, w, h);
        x.fillStyle = c;
        x.beginPath();
        x.ellipse(w * 0.45, h / 2, w * 0.27, h * 0.2, 0, 0, 7);
        x.fill();
        x.beginPath();
        x.moveTo(w * 0.68, h / 2);
        x.lineTo(w * 0.88, h * 0.3);
        x.lineTo(w * 0.88, h * 0.7);
        x.fill();
        x.fillStyle = '#fff';
        x.beginPath();
        x.arc(w * 0.3, h * 0.45, 9, 0, 7);
        x.fill();
        x.fillStyle = '#111';
        x.beginPath();
        x.arc(w * 0.29, h * 0.45, 4, 0, 7);
        x.fill();
      },
      face = (bg, hat) => (x, w, h) => {
        x.fillStyle = bg;
        x.fillRect(0, 0, w, h);
        x.fillStyle = '#161c22';
        x.beginPath();
        x.ellipse(w / 2, h * 1.02, w * 0.42, h * 0.42, 0, 0, 7);
        x.fill();
        x.beginPath();
        x.arc(w / 2, h * 0.43, w * 0.22, 0, 7);
        x.fill();
        x.fillStyle = '#f2efe6';
        x.beginPath();
        x.ellipse(w / 2, h * 1.05, w * 0.25, h * 0.36, 0, 0, 7);
        x.fill();
        for (const s of [-1, 1]) {
          x.fillStyle = '#fff';
          x.beginPath();
          x.arc(w / 2 + s * 17, h * 0.41, 10, 0, 7);
          x.fill();
          x.fillStyle = '#111';
          x.beginPath();
          x.arc(w / 2 + s * 14, h * 0.42, 4, 0, 7);
          x.fill();
        }
        x.fillStyle = '#e88a2c';
        x.beginPath();
        x.moveTo(w / 2 - 12, h * 0.48);
        x.lineTo(w / 2 + 12, h * 0.48);
        x.lineTo(w / 2, h * 0.56);
        x.fill();
        x.fillStyle = hat;
        x.fillRect(w / 2 - 34, h * 0.2, 68, 13);
        x.fillRect(w / 2 - 22, h * 0.06, 44, 30);
      };
    art(-7.15, 3.6, 3.1, Math.PI / 2, 2.2, 2.7, face('#6f5a3a', '#111'));
    art(-7.15, 3.6, -2.7, Math.PI / 2, 2.8, 2, fish('#d8c79c', '#c2452d'));
    art(7.15, 3.6, 3.1, -Math.PI / 2, 2.8, 2, fish('#234a6b', '#f0b53a'));
    art(7.15, 3.6, -2.7, -Math.PI / 2, 2.2, 2.7, face('#5b2f3c', '#c9973a'));
    const B = '#efe6cd',
      sk = [
        cyl(0.13, 0.09, 9, 0, 0, 0, B, 10, 0, Math.PI / 2),
        orb(B, -5, 0.1, 0, 0.95, 0.72, 0.5),
        orb('#1d342e', -5.2, 0.25, 0.4, 0.2, 0.2, 0.15),
        box(1.1, 0.12, 0.3, -5.4, -0.55, 0.1, B, 0, 0, -0.16),
      ];
    for (let i = 0; i < 11; i++) {
      const x = -3.7 + i * 0.68,
        l = 1.55 - Math.abs(i - 3.5) * 0.13;
      for (const s of [-1, 1]) sk.push(cyl(0.05, 0.08, l, x + 0.16, (s * l) / 2, 0, B, 7, 0, s * 0.2));
    }
    for (const s of [-1, 1]) sk.push(cyl(0.05, 0.11, 1.9, 5, s * 0.72, 0, B, 8, 0, s * -0.7));
    const bones = M(sk);
    bones.position.set(0, 5.6, -11.9);
    M(
      [-1, 1].flatMap(s =>
        [0, 1, 2, 3, 4]
          .flatMap(i => [
            cyl(0.05, 0.05, 1, s * 4.05, 0.5, 6 - i * 2.7, '#d9a441', 10),
            orb('#d9a441', s * 4.05, 1.05, 6 - i * 2.7, 0.09),
            cyl(0.2, 0.22, 0.06, s * 4.05, 0.03, 6 - i * 2.7, '#d9a441', 14),
          ])
          .concat(
            [0, 1, 2, 3].map(i =>
              col(
                new T.TorusGeometry(1.5, 0.045, 6, 14, 1.98)
                  .rotateZ(-Math.PI / 2 - 0.99)
                  .rotateY(Math.PI / 2)
                  .translate(s * 4.05, 2.12, 4.65 - i * 2.7),
                '#a81e2c',
              ),
            ),
          ),
      ),
      gloss,
      0,
    );
    const st = [
      [-5.5, 3, 0.9, 0],
      [5.5, 3, -0.9, 3],
      [-5.5, -2.8, 0.8, 5],
      [5.5, -2.8, -0.8, 2],
      [-4.6, -8.6, 0.4, 4],
      [4.6, -8.6, -0.4, 0],
    ].map(([x, z, r, m], i) => {
      M([box(1.5, 1, 1.5, x, 0.5, z, '#d9d2c2'), box(1.7, 0.16, 1.7, x, 1.05, z, '#ebe5d6')]);
      const k = new Penguin(i, { h: ['viking', 'none', 'top', 'none', 'pirate', 'crown'][i], p: 'solid' });
      k.p.g.mirror = false;
      k.effect('stone');
      Object.assign(k, { x, z, y: 1.13, yaw: r, face: r });
      k.emote(m, r);
      for (let q = 0; q < 38; q++) k.pose(q / 30, 1 / 30);
      k.moodT = 0;
      return k;
    });
    const w1 = ray('#ffe9a8', 2.1, 13.5, 0.32),
      pool = floor(new T.PlaneGeometry(1, 1), glow('#ffdf8a', 0.7, soft()), 0.03);
    pool.renderOrder = 5;
    for (const s of [-1, 1]) {
      const m = ray('#9cc3ff', 1.9, 9, 0.1);
      m.position.set(s * 4.6, 8.6, s * 2 - 2);
      m.rotation.z = s * -0.35;
    }
    const f = (t, dt, S) => {
      const on = S.on,
        y = S.wy ?? Math.PI,
        B = beam(on ? S.now - S.lookT : 0);
      w1.visible = pool.visible = y < 1.4;
      if (w1.visible) {
        const x = B[0] + y * 5,
          z = B[1],
          dir = new T.Vector3(x + 1.55, -1.5, z + 5.4);
        w1.position.set(-1.55, 1.5, -5.4);
        w1.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), dir.normalize());
        w1.scale.setScalar(Math.hypot(x + 1.55, 1.5, z + 5.4) / 13.5);
        pool.position.set(x, 0.03, z);
        pool.scale.set(5.4, 1, 6.4);
        const c = on ? '#ff5a3a' : '#ffe9a8';
        w1.material.color.set(c);
        pool.material.color.set(c);
      }
    };
    f.end = () => st.forEach(k => k.dispose());
    return f;
  },
  // ---- under the big top, on the biggest drum there is ---------------------------------------------
  [BOUNCE](R) {
    const low = -1.9,
      skin = floor(
        new T.CircleGeometry(R + 0.05, 72, 0, TAU),
        new T.MeshStandardMaterial({
          roughness: 0.7,
          map: paper(1024, 1024, (x, w) => {
            const c = w / 2;
            x.fillStyle = '#f3ead6';
            x.fillRect(0, 0, w, w);
            for (let i = 0; i < 16; i++) {
              x.fillStyle = i % 2 ? '#f3ead6' : '#d33a34';
              x.beginPath();
              x.moveTo(c, c);
              x.arc(c, c, c, (i / 16) * TAU, ((i + 1) / 16) * TAU);
              x.fill();
            }
            x.fillStyle = '#f3ead6';
            x.beginPath();
            x.arc(c, c, c * 0.6, 0, 7);
            x.fill();
            x.fillStyle = '#2f63c9';
            x.beginPath();
            for (let i = 0; i < 10; i++) {
              const a = (i / 10) * TAU - Math.PI / 2,
                r = i % 2 ? c * 0.25 : c * 0.55;
              x.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r);
            }
            x.fill();
            const r = rnd(4);
            for (let i = 0; i < 1800; i++) {
              x.fillStyle = `rgba(70,50,30,${r() * 0.07})`;
              x.fillRect(r() * w, r() * w, 2 + r() * 14, 1 + r() * 2);
            }
          }),
        }),
      );
    M(
      [
        col(new T.CylinderGeometry(R + 0.12, R - 0.1, -low, 72, 1, true).translate(0, low / 2 - 0.02, 0), '#c3322d'),
        donut('#e3aa3b', R + 0.1, 0.13, 0, -0.02, 0, Math.PI / 2, 72),
        donut('#e3aa3b', R - 0.02, 0.13, 0, low + 0.1, 0, Math.PI / 2, 72),
        ...Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * TAU,
            b = ((i + 1) / 24) * TAU,
            A = new T.Vector3(Math.cos(a) * (R + 0.16), i % 2 ? -0.12 : low + 0.15, Math.sin(a) * (R + 0.16)),
            B = new T.Vector3(Math.cos(b) * (R + 0.16), i % 2 ? low + 0.15 : -0.12, Math.sin(b) * (R + 0.16)),
            d = B.clone().sub(A);
          return col(
            new T.CylinderGeometry(0.045, 0.045, d.length(), 6)
              .applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()))
              .translate(...A.add(B).multiplyScalar(0.5).toArray()),
            '#f6ecd4',
          );
        }),
      ],
      gloss,
    );
    floor(
      new T.CircleGeometry(30, 48),
      new T.MeshStandardMaterial({ map: img('p_sand', 1, 9), normalMap: img('p_sand_n', 0, 9), color: '#d9a878', roughness: 0.95 }),
      low,
    );
    M(
      [
        donut('#d33a34', 9.4, 0.42, 0, low + 0.3, 0, Math.PI / 2, 72),
        ...Array.from({ length: 24 }, (_, i) =>
          orb('#ffd76a', Math.cos((i / 24) * TAU) * 9.4, low + 0.78, Math.sin((i / 24) * TAU) * 9.4, 0.13, 0.13, 0.13, 8),
        ),
      ],
      gloss,
    );
    {
      const t = paper(256, 16, x => {
        for (let i = 0; i < 2; i++) {
          x.fillStyle = i ? '#efe2c6' : '#b72a2c';
          x.fillRect(i * 128, 0, 128, 16);
        }
      });
      t.repeat.set(20, 1);
      const g = new T.LatheGeometry(
        [
          [21, low],
          [21, 8],
          [10, 14],
          [0.5, 17],
        ].map(q => new T.Vector2(...q)),
        80,
      );
      add(new T.Mesh(g, mat(new T.MeshStandardMaterial({ map: t, side: T.DoubleSide, roughness: 0.9, color: '#c9b8b0' }))));
    }
    const sp = [];
    for (let r = 0; r < 4; r++)
      for (let i = 0; i < 26 + r * 4; i++) {
        const n = 26 + r * 4,
          a = Math.PI * (1.02 + (0.96 * (i + 0.5)) / n) + rn() * 0.03,
          d = 11.6 + r * 1.55;
        sp.push([Math.cos(a) * d, low + 0.55 + r * 0.95, Math.sin(a) * d, Math.atan2(-Math.cos(a), -Math.sin(a)), 0.95 + Math.random() * 0.2]);
      }
    const cheer = crowd(sp);
    M(
      [0, 1, 2, 3]
        .map(r =>
          col(
            new T.CylinderGeometry(12.5 + r * 1.55, 12.5 + r * 1.55, 0.55 + r * 0.95, 60, 1, false, Math.PI * 0.98, Math.PI * 1.04).translate(
              0,
              low + (0.55 + r * 0.95) / 2,
              0,
            ),
            r % 2 ? '#3a4f8f' : '#2c3d73',
          ),
        )
        .slice(0, 0)
        .concat(
          [0, 1, 2, 3].map(r =>
            col(
              new T.RingGeometry(10.9 + r * 1.55, 12.45 + r * 1.55, 60, 1, 0, Math.PI).rotateX(-Math.PI / 2).translate(0, low + 0.55 + r * 0.95, 0),
              r % 2 ? '#3a4f8f' : '#2c3d73',
            ),
          ),
          [0, 1, 2, 3].map(r =>
            col(
              new T.CylinderGeometry(10.9 + r * 1.55, 10.9 + r * 1.55, 0.95, 60, 1, true, Math.PI / 2, Math.PI).translate(0, low + 0.1 + r * 0.95, 0),
              '#22305e',
            ),
          ),
        ),
      mat(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: T.DoubleSide })),
      0,
    );
    many(
      col(new T.ConeGeometry(0.26, 0.6, 3).rotateX(Math.PI), '#ffffff'),
      mat(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: T.DoubleSide })),
      40,
      (o, i, im) => {
        const u = (i / 39) * 2 - 1;
        o.position.set(u * 13, 7.2 - 1.6 * (1 - (((u * 2 + 2) % 1) * 2 - 1) ** 2), -11 + 4 * u * u);
        im.setColorAt(i, C(['#ffd23f', '#3dbcf0', '#ff6a8a', '#5fdc8b'][i % 4]));
      },
    );
    const L = [-1, 1].map(s => {
      const m = ray(s < 0 ? '#ffe2a0' : '#a9d8ff', 3.1, 17, 0.2);
      m.position.set(s * 9, 13, -7);
      return m;
    });
    let kick = 0,
      was = 0;
    const f = (t, dt, S) => {
      if ((S.bb ?? 0) !== was) {
        was = S.bb;
        kick = 1;
      }
      kick = Math.max(0, kick - dt * 4);
      skin.position.y = -0.12 * Math.sin(kick * Math.PI) * kick;
      cheer(t, 0.5 + kick);
      L.forEach((m, i) => {
        const s = i ? 1 : -1;
        m.rotation.set(-0.5 + 0.14 * Math.sin(t * 0.9 + i * 2), 0, s * (-0.55 + 0.2 * Math.sin(t * 0.7 + i)));
        m.material.opacity = 0.15 + 0.12 * kick;
      });
    };
    f.low = low;
    return f;
  },
  // ---- the back deck of a trawler, sun going down -----------------------------------------------------
  [FISH](R) {
    floor(
      new T.PlaneGeometry(13, 22),
      new T.MeshStandardMaterial({ map: img('p_planks', 1, 3.2, 5.4), normalMap: img('p_planks_n', 0, 3.2, 5.4), roughness: 0.72 }),
    ).position.z = -1;
    const w = '#eef1ee',
      b = '#1f5a78',
      P = [
        box(0.35, 3.6, 22, -6.6, -1.1, -1, b),
        box(0.35, 3.6, 22, 6.6, -1.1, -1, b),
        box(13.5, 3.6, 0.35, 0, -1.1, 10, b),
        box(0.5, 0.22, 22.4, -6.6, 0.8, -1, w),
        box(0.5, 0.22, 22.4, 6.6, 0.8, -1, w),
        box(13.6, 0.22, 0.5, 0, 0.8, 10, w),
        box(0.4, 0.3, 22.1, -6.66, 0.2, -1, '#c9402f'),
        box(0.4, 0.3, 22.1, 6.66, 0.2, -1, '#c9402f'),
      ];
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) P.push(cyl(0.06, 0.06, 0.9, s * 6.6, 1.25, -11 + i * 2.6, w, 8));
    for (const s of [-1, 1]) P.push(cyl(0.045, 0.045, 21, s * 6.6, 1.68, -1, w, 8, Math.PI / 2));
    P.push(
      box(7.4, 4.4, 3.4, 0, 2.2, -10.6, w),
      box(8.2, 0.3, 4.2, 0, 4.5, -10.6, '#c9402f'),
      box(7.5, 0.5, 3.5, 0, 0.5, -10.6, b),
      cyl(0.6, 0.7, 2.4, 2.2, 5.8, -11, '#c9402f', 20),
      cyl(0.62, 0.62, 0.5, 2.2, 6.6, -11, '#22282d', 20),
      box(1.2, 2.5, 0.1, -2.4, 1.4, -8.86, b),
      cyl(0.16, 0.2, 9, 0, 4.5, -7.6, '#caa46a', 12),
      cyl(0.1, 0.12, 7, 1.9, 6.6, -5.9, '#caa46a', 10, 1.05, -0.6),
    );
    M(P);
    M(
      [
        [-0.6, 0],
        [1, 0],
        [2.6, 0],
      ].map(([x]) => box(1.15, 1.1, 0.1, x, 2.9, -8.86, '#ffd98a')),
      lit,
      0,
    );
    M([
      donut('#d8b67a', R + 0.05, 0.13, 0, 0.1, 0, Math.PI / 2, 90),
      donut('#c9a462', R + 0.3, 0.12, 0, 0.09, 0, Math.PI / 2, 90),
      ...[0, 1, 2].map(i => donut('#d8b67a', 0.75 - i * 0.2, 0.11, -5.2, 0.1 + i * 0.13, 5.4)),
      ...[
        [5.3, -5.6, '#c9402f'],
        [5.3, -4.3, '#2f7d5a'],
        [-5.4, -5.8, '#2f5f9d'],
      ].flatMap(([x, z, c]) => [
        cyl(0.55, 0.5, 1.3, x, 0.65, z, c, 18),
        cyl(0.57, 0.57, 0.08, x, 1, z, '#2a3036', 18),
        cyl(0.56, 0.56, 0.08, x, 0.3, z, '#2a3036', 18),
      ]),
      donut('#f2f2ee', 0.55, 0.17, -6.35, 1.1, 1.6, Math.PI / 2, 24),
    ]);
    {
      const S = [],
        F = [];
      for (const [x, z, r] of [
        [5.35, 6.2, 0.1],
        [-5.5, -4, -0.12],
        [5.5, 7.8, -0.1],
      ]) {
        for (const s of [-1, 1]) {
          S.push(
            box(1.5, 0.3, 0.07, x, 0.2, z + s * 0.55, '#a87b48', 0, r),
            box(1.5, 0.3, 0.07, x, 0.58, z + s * 0.55, '#b98a54', 0, r),
            box(0.07, 0.3, 1.1, x + s * 0.75, 0.2, z, '#a87b48', 0, r),
            box(0.07, 0.3, 1.1, x + s * 0.75, 0.58, z, '#b98a54', 0, r),
          );
        }
        for (let i = 0; i < 7; i++)
          F.push(
            orb(
              (q, X, y) => q.set('#3f78bd').lerp(C('#eaf3f8'), clamp(1.1 - (y - 0.6) * 4)),
              x + rn() * 1,
              0.7 + rn() * 0.15,
              z + rn() * 0.7,
              0.34,
              0.12,
              0.13,
              10,
            ),
          );
      }
      M(S);
      M(F, gloss);
    }
    many(orb('#ffd27a', 0, 0, 0, 0.11, 0.13, 0.11, 8), lit, 22, (o, i) => {
      const u = i / 21;
      o.position.set(-6.4 + 12.8 * u, 5.4 - 1.4 * Math.sin(((u * 2) % 1) * Math.PI), -7.7);
    });
    const gulls = many(
      col(
        new T.BufferGeometry().setFromPoints(
          [
            [-1, 0.25, 0],
            [0, 0, 0.22],
            [0, 0, -0.2],
            [1, 0.25, 0],
            [0, 0, -0.2],
            [0, 0, 0.22],
          ].map(q => new T.Vector3(...q)),
        ),
        '#ffffff',
      ),
      mat(new T.MeshBasicMaterial({ color: '#f6e6dc', side: T.DoubleSide })),
      6,
      () => {},
    );
    return (t, dt) => {
      view.tilt = [0.02 * Math.sin(t * 0.8), 0.035 * Math.sin(t * 0.62), 0.12 * Math.sin(t * 0.8 + 1)];
      for (let i = 0; i < 6; i++)
        gulls.at(i, o => {
          const a = t * 0.3 + i * 1.1;
          o.position.set(Math.cos(a) * (6 + i), 7 + Math.sin(t + i) * 0.5, -7 + Math.sin(a) * 5);
          o.rotation.set(0, -a, 0.3 * Math.sin(t * 7 + i));
          o.scale.set(0.8, 0.8 + Math.sin(t * 9 + i) * 1.6, 0.8);
        });
    };
  },
  // ---- a nest, a very long way up -----------------------------------------------------------------
  [EGG](R) {
    const m = new T.MeshStandardMaterial({ map: img('p_twigs', 1, 3), normalMap: img('p_twigs_n', 0, 3), roughness: 0.9 });
    {
      const g = new T.CircleGeometry(R + 0.2, 64);
      floor(g, m);
    }
    M(
      col(
        new T.LatheGeometry(
          [
            [R + 0.1, 0],
            [R + 0.9, 0.55],
            [R + 1.4, 0.3],
            [R + 0.9, -1.4],
            [R - 1.6, -3],
          ].map(q => new T.Vector2(...q)),
          60,
        ),
        '#6b4d2e',
      ),
      mat(new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, normalMap: null })),
    );
    const r = rnd(6);
    many(
      col(new T.CylinderGeometry(0.028, 0.05, 2.3, 5), '#ffffff'),
      paint,
      760,
      (o, i, im) => {
        const a = r() * TAU,
          h = r();
        o.position.set(Math.cos(a) * (R + 0.45 + r() * 0.9), -0.35 + h * 1.05, Math.sin(a) * (R + 0.45 + r() * 0.9));
        o.rotation.set(Math.PI / 2 + (r() - 0.5) * 0.8, 0, 0);
        o.rotation.order = 'YXZ';
        o.rotation.y = -a + (r() - 0.5) * 1.1;
        o.scale.setScalar(0.7 + r() * 0.7);
        im.setColorAt(i, C(['#8a6237', '#a67c48', '#6e4b2a', '#c09a62', '#5b4128'][(r() * 5) | 0]));
      },
      1,
    );
    many(col(new T.SphereGeometry(1, 10, 6).scale(0.11, 0.02, 0.34), '#ffffff'), paint, 46, (o, i, im) => {
      const a = r() * TAU,
        d = Math.sqrt(r()) * R;
      o.position.set(Math.cos(a) * d, 0.03, Math.sin(a) * d);
      o.rotation.set((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5);
      o.scale.setScalar(0.7 + r() * 0.8);
      im.setColorAt(i, C(['#ffffff', '#dfe6ea', '#c9d4db'][(r() * 3) | 0]));
    });
    {
      const g = new T.SphereGeometry(1.9, 90, 50, 0, TAU, 1.35, 1.8),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.3) p.setY(i, 0.42 + 0.22 * Math.abs(Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 6.5)));
      g.computeVertexNormals();
      const s = M(
        col(g, (q, x, y, z) => q.set(Math.sin(x * 9) * Math.sin(y * 8) * Math.sin(z * 9 + 1) > 0.4 ? '#b9773a' : '#ffe6b4')),
        mat(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: T.DoubleSide })),
      );
      s.position.set(-2.6, 1.25, -3.9);
      s.rotation.set(0.3, 0, 0.35);
      const e = M(
        orb(
          (q, x, y, z) => q.set(Math.sin(x * 8) * Math.sin(y * 7) * Math.sin(z * 8 + 1) > 0.42 ? '#b9773a' : '#ffe6b4'),
          0,
          0,
          0,
          1.25,
          1.65,
          1.25,
          80,
        ),
        gloss,
      );
      e.position.set(2.7, 1.1, -3.8);
      e.rotation.z = -0.4;
    }
    M([
      cyl(0.7, 1.3, 14, 3.6, -8, -2.6, '#5b4128', 14, 0, 0.1),
      cyl(0.4, 0.8, 9, -6.4, -3.2, -4, '#5b4128', 12, 0.2, -0.7),
      ...Array.from({ length: 16 }, (_, i) =>
        orb(
          (q, x, y, z) => q.set('#2f6b3a').lerp(C('#8fc25a'), clamp(0.5 + 0.5 * Math.sin(x * 3 + z * 4 + y * 5))),
          -8.5 + rn() * 5 + (i % 2) * 17,
          -1.6 + rn() * 3,
          -6 + rn() * 7,
          1.3,
          1,
          1.3,
          9,
        ),
      ),
    ]);
    {
      const nA = 200,
        nD = 34,
        P = [],
        I = [],
        K = [],
        q = new T.Color(),
        wave = (x, z) => {
          let h = 0,
            a = 1,
            f = 0.052;
          for (let o = 0; o < 6; o++) {
            h +=
              a *
              (1 -
                Math.abs(
                  Math.sin(x * f + 1.7 * o + 1.3 * Math.sin(z * f * 0.7 + o)) * Math.cos(z * f * 1.13 - 2.1 * o + 1.1 * Math.sin(x * f * 0.8)),
                ));
            a *= 0.47;
            f *= 2.07;
          }
          return h / 1.9;
        }; // snowy peaks all round, one ridged sheet
      for (let j = 0; j <= nD; j++)
        for (let i = 0; i <= nA; i++) {
          const a = Math.PI + (i / nA) * Math.PI,
            d = 44 + j * 2.5,
            x = Math.cos(a) * d,
            z = Math.sin(a) * d,
            u = j / nD,
            e = Math.sin(Math.min(1, u * 1.35) * Math.PI * 0.5),
            n = wave(x, z),
            y = -24 + e * 56 * n ** 2.1;
          P.push(x, y, z);
          const g = clamp((y + 5 + 5 * Math.sin(x * 0.5) * Math.sin(z * 0.43)) / 7),
            s = clamp((n - 0.5) * 2.2);
          q.set('#48704a')
            .lerp(C('#6b7480'), g)
            .lerp(C('#fbfdff'), clamp((y - 3 + 4 * Math.sin(x * 0.31 + z * 0.27)) / 5) * (0.45 + 0.55 * s))
            .lerp(C('#bcd8ea'), 0.1 + u * 0.42);
          K.push(q.r, q.g, q.b);
          if (j < nD && i < nA) {
            const v = j * (nA + 1) + i,
              w = v + nA + 1;
            I.push(v, v + 1, w, w, v + 1, w + 1);
          }
        }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(K, 3));
      g.setIndex(I);
      g.computeVertexNormals();
      add(new T.Mesh(g, mat(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: T.DoubleSide }))));
    }
    const cl = many(
      col(new T.IcosahedronGeometry(1, 2), '#ffffff'),
      mat(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#9fb8cc', emissiveIntensity: 0.5 })),
      60,
      (o, i) => {
        const a = (i / 60) * TAU * 3.1,
          d = 15 + ((i * 7) % 13) * 1.7;
        o.position.set(Math.cos(a) * d, -5.5 + ((i * 5) % 7) * 0.22, Math.sin(a) * d - 4);
        o.scale.set(2.6 + (i % 4), 1 + (i % 3) * 0.3, 2 + (i % 3));
      },
    );
    const f = (t, dt) => {
      cl.position.x = Math.sin(t * 0.06) * 3;
      view.tilt = [0.012 * Math.sin(t * 0.7), 0.018 * Math.sin(t * 0.53), 0];
      if (Math.random() < dt * 1.5) puff(rn() * 9, 4, rn() * 6 - 1, 1.4, -0.4, rn(), 0.13, 3, C('#ffffff'), 0.12);
    };
    f.air = 1;
    return f;
  },
  // ---- the beach -----------------------------------------------------------------------------------
  [TUG](R) {
    const g = new T.CircleGeometry(17, 72, 0, TAU);
    {
      const h = new T.PlaneGeometry(38, 38, 76, 76),
        p = h.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i),
          a = Math.atan2(y, x),
          d = Math.hypot(x, y) / (1 + 0.1 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5));
        p.setZ(i, (d > 5.6 ? 0.11 * Math.sin(x * 0.9) * Math.sin(y * 0.8 + 1) * clamp((d - 5.6) / 2) : 0) - 1.7 * clamp((d - 8.6) / 5.5) ** 1.4);
      }
      h.computeVertexNormals();
      g.dispose();
      const f = floor(h, new T.MeshStandardMaterial({ map: img('p_sand', 1, 8), normalMap: img('p_sand_n', 0, 8), roughness: 0.95 }));
      f.name = 'sand';
    }
    const palm = (x, z, k, ry, lean) => {
      const P = [],
        n = 9;
      let px = 0,
        py = 0;
      for (let i = 0; i < n; i++) {
        const a = lean * (0.25 + i / n),
          l = 0.62;
        P.push(
          cyl(
            0.17 - i * 0.009,
            0.215 - i * 0.009,
            l + 0.06,
            px + (Math.sin(a) * l) / 2,
            py + (Math.cos(a) * l) / 2,
            0,
            i % 2 ? '#a07a50' : '#8c6842',
            10,
            0,
            -a,
          ),
        );
        px += Math.sin(a) * l;
        py += Math.cos(a) * l;
      }
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU,
          L = 2.7 + (i % 3) * 0.3,
          q = new T.PlaneGeometry(0.75, L, 6, 12).rotateX(-Math.PI / 2).translate(0, 0, L / 2),
          v = q.attributes.position;
        for (let j = 0; j < v.count; j++) {
          const X = v.getX(j),
            u = v.getZ(j) / L,
            w = Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.95)) ** 0.7,
            saw = 0.74 + 0.26 * Math.abs(Math.sin(u * 34));
          v.setXYZ(j, X * w * saw, 0.55 * Math.sin(u * 2.1) - 1.7 * u * u - Math.abs(X) * 0.7, v.getZ(j));
        }
        q.computeVertexNormals();
        P.push(
          col(q.rotateY(a).translate(px, py, 0), (c, X, Y, Z) =>
            c.set('#2c7a34').lerp(C('#9ccf4e'), clamp(0.35 + 0.4 * Math.sin(Math.hypot(X - px, Z) * 9) * 0.5 + (Y - py) * 0.4)),
          ),
        );
      }
      for (let i = 0; i < 3; i++) P.push(orb('#6b4526', px + Math.cos(i * 2.1) * 0.24, py - 0.2, Math.sin(i * 2.1) * 0.24, 0.19, 0.21, 0.19, 10));
      const m = M(P, mat(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: T.DoubleSide })));
      m.position.set(x, -0.1, z);
      m.scale.setScalar(k);
      m.rotation.y = ry;
      return m;
    };
    const T0 = [
      [-5.8, -5.2, 1.1, 0.3, 0.5],
      [6, -6, 1.2, 2.6, 0.55],
      [-6.4, 4.4, 1, -0.6, 0.5],
      [7.2, 1.2, 0.95, 2.9, 0.5],
      [3.2, -8.3, 0.9, 1.7, 0.4],
    ].map(q => palm(...q));
    const um = [];
    for (let i = 0; i < 10; i++)
      um.push(col(new T.ConeGeometry(1.75, 0.75, 5, 1, true, (i / 10) * TAU, TAU / 10).translate(0, 2.7, 0), i % 2 ? '#ffffff' : '#ff5a4a'));
    const U = M(
      [...um, cyl(0.05, 0.05, 3, 0, 1.5, 0, '#e8e2d4', 8), orb('#ffffff', 0, 3.1, 0, 0.09)],
      mat(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: T.DoubleSide })),
    );
    U.position.set(-4.5, 0, 1);
    U.rotation.z = 0.16;
    const mirror = U.clone();
    mirror.position.set(4.7, 0, -1.4);
    mirror.rotation.set(0, 1, -0.16);
    add(mirror);
    const towel = (x, z, r, a, b) => {
      const m = floor(
        new T.PlaneGeometry(1.3, 2.4),
        new T.MeshStandardMaterial({
          roughness: 1,
          map: paper(64, 128, c => {
            for (let i = 0; i < 8; i++) {
              c.fillStyle = i % 2 ? a : b;
              c.fillRect(0, i * 16, 64, 16);
            }
          }),
        }),
        0.02,
      );
      m.position.x = x;
      m.position.z = z;
      m.rotation.y = r;
    };
    towel(-4.1, 2.6, 0.3, '#2f9ad8', '#ffffff');
    towel(4.5, 0.6, -0.4, '#ffb52b', '#ff6a8a');
    const seg = ['#ffffff', '#e8413c', '#ffffff', '#2f7df0', '#ffffff', '#ffc531'],
      ballM = M(
        col(new T.SphereGeometry(0.48, 24, 18), (q, x, y, z) => q.set(seg[Math.floor((Math.atan2(z, x) / TAU + 1) * 6) % 6])),
        gloss,
      );
    ballM.position.set(3.7, 0.48, 3.4);
    M([
      cyl(0.42, 0.5, 0.6, -3.7, 0.3, -3.6, '#e0bd84', 16),
      cyl(0.42, 0.5, 0.6, -4.8, 0.3, -3.5, '#e0bd84', 16),
      box(1.2, 0.45, 0.5, -4.25, 0.22, -3.55, '#d9b57c'),
      ...[-3.7, -4.8].flatMap(x => [col(new T.ConeGeometry(0.5, 0.5, 16).translate(x, 0.85, x < -4 ? -3.5 : -3.6), '#cfa76c')]),
      col(new T.TetrahedronGeometry(0.2).translate(-4.8, 1.3, -3.5), '#e8413c'),
      ...[0, 1, 2, 3, 4].map(i =>
        box(0.3, 0.07, 0.13, 2.6 + Math.cos(i * 1.257) * 0.15, 0.04, 4.7 + Math.sin(i * 1.257) * 0.15, '#ff8a4c', 0, -i * 1.257),
      ),
    ]);
    const pool = add(new T.Group()),
      pm = floor(
        new T.CircleGeometry(1.75, 48),
        new T.MeshStandardMaterial({
          transparent: true,
          roughness: 1,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          map: paper(256, 256, x => {
            const g = x.createRadialGradient(128, 128, 60, 128, 128, 127);
            g.addColorStop(0, 'rgba(126,88,48,1)');
            g.addColorStop(0.55, 'rgba(150,108,62,.85)');
            g.addColorStop(1, 'rgba(180,140,90,0)');
            x.fillStyle = g;
            x.fillRect(0, 0, 256, 256);
          }),
        }),
        0.012,
      ),
      wm = floor(
        new T.CircleGeometry(1.12, 48),
        new T.MeshPhysicalMaterial({
          roughness: 0.08,
          clearcoat: 1,
          polygonOffset: true,
          polygonOffsetFactor: -5,
          normalMap: tex('water_n'),
          map: paper(256, 256, x => {
            const g = x.createRadialGradient(128, 128, 10, 128, 128, 128);
            g.addColorStop(0, '#03222e');
            g.addColorStop(0.7, '#0a5566');
            g.addColorStop(0.92, '#2fb3b8');
            g.addColorStop(1, '#d9fbf6');
            x.fillStyle = g;
            x.fillRect(0, 0, 256, 256);
          }),
        }),
        0.02,
      );
    pool.add(pm, wm);
    pod = () => {
      pool.visible = false;
    };
    return (t, dt) => {
      T0.forEach((m, i) => {
        m.rotation.z = 0.03 * Math.sin(t * 1.2 + i * 2);
        m.rotation.x = 0.02 * Math.sin(t * 0.9 + i);
      });
      wm.rotation.y = t * 0.05;
      ballM.rotation.z = -0.3 * Math.sin(t * 0.8);
      ballM.position.x = 3.7 + 0.14 * Math.sin(t * 0.8);
    };
  },
  // ---- the disco -----------------------------------------------------------------------------------
  [COPY](R) {
    const N = 12,
      D = new Uint8Array(N * N * 4).fill(255),
      tx = new T.DataTexture(D, N, N);
    tx.colorSpace = T.SRGBColorSpace;
    tx.magFilter = T.NearestFilter;
    tx.needsUpdate = true;
    own.push(tx);
    const grid = paper(128, 128, x => {
      x.fillStyle = '#000';
      x.fillRect(0, 0, 128, 128);
      const g = x.createRadialGradient(64, 64, 10, 64, 64, 84);
      g.addColorStop(0, '#fff');
      g.addColorStop(1, '#8a8a8a');
      x.fillStyle = g;
      x.fillRect(5, 5, 118, 118);
    });
    grid.repeat.set(N, N);
    own.push(grid);
    const fl = floor(
      new T.PlaneGeometry(15.6, 15.6),
      new T.MeshPhysicalMaterial({
        color: '#15121c',
        roughness: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        emissive: '#ffffff',
        emissiveIntensity: 1.15,
        emissiveMap: tx,
      }),
    );
    fl.material.onBeforeCompile = s => {
      s.uniforms.uGrid = { value: grid };
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D uGrid;')
        .replace(
          '#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\n totalEmissiveRadiance *= texture2D(uGrid, vEmissiveMapUv * 12.).r;',
        );
    };
    floor(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ color: '#17131f', roughness: 0.6 }), -0.03);
    M([
      box(34, 14, 0.4, 0, 6, -10.5, '#1b1530'),
      ...[-1, 1].flatMap(s => [box(2.3, 5, 1.8, s * 5.6, 2.5, -8.4, '#14161b'), box(2.5, 0.14, 2, s * 5.6, 5.05, -8.4, '#2a2e36')]),
    ]);
    const cones = [-1, 1].flatMap(s =>
      [1.3, 3.5].map(y => {
        const m = M(
          [
            cyl(0.85, 0.3, 0.34, 0, 0, 0, '#3a3f49', 28, Math.PI / 2),
            orb('#12141a', 0, 0, 0.12, 0.3, 0.3, 0.2, 14),
            donut('#8a93a3', 0.9, 0.07, 0, 0, 0.16, 0, 30),
          ],
          metal,
        );
        m.position.set(s * 5.6, y, -7.45);
        return m;
      }),
    );
    const bars = many(
      box(0.62, 1, 0.2, 0, 0.5, 0, '#ffffff'),
      mat(new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false })),
      26,
      (o, i, im) => {
        im.setColorAt(i, new T.Color().setHSL(0.55 + (i / 26) * 0.42, 0.9, 0.56));
      },
    );
    const ball = add(
      new T.Mesh(
        new T.IcosahedronGeometry(1.15, 4),
        mat(
          new T.MeshStandardMaterial({
            color: '#dfe8f2',
            metalness: 1,
            roughness: 0.12,
            flatShading: true,
            emissive: '#7788aa',
            emissiveIntensity: 0.35,
          }),
        ),
      ),
    );
    ball.position.set(0, 7.6, -4.6);
    M([cyl(0.03, 0.03, 5, 0, 10.6, -4.6, '#888', 6)]);
    const dots = floor(
      new T.PlaneGeometry(30, 30),
      glow(
        '#cfe4ff',
        0.5,
        paper(512, 512, x => {
          x.fillStyle = '#000';
          x.fillRect(0, 0, 512, 512);
          const r = rnd(12);
          for (let i = 0; i < 90; i++) {
            x.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.7})`;
            x.save();
            x.translate(r() * 512, r() * 512);
            x.rotate(r() * 3);
            x.fillRect(-4, -3, 8 + r() * 5, 6);
            x.restore();
          }
        }),
      ),
      0.012,
    );
    dots.renderOrder = 1;
    const RC = ['#ff3d8a', '#3dc8ff', '#ffd23f', '#6dff8a'],
      rays = RC.map((c, i) => {
        const m = ray(c, 1.7, 13, 0.2);
        m.position.set((i - 1.5) * 4, 11, -8);
        return m;
      });
    M([cyl(1.5, 1.7, 1.02, 0, 0.51, -2.7, '#2a2340', 40), donut('#ffd76a', 1.52, 0.07, 0, 1.02, -2.7)], gloss);
    const top = add(
      new T.Mesh(new T.CircleGeometry(1.46, 40).rotateX(-Math.PI / 2), mat(new T.MeshBasicMaterial({ color: '#fff', toneMapped: false }))),
    );
    top.position.set(0, 1.035, -2.7);
    pod = () => {};
    const KEY = ['#2f7df0', '#e8413c', '#1f9a5f', '#8a4fe0'].map(C),
      q = new T.Color(),
      h = new T.Color();
    const sp = [-1, 1].flatMap(s => Array.from({ length: 7 }, (_, i) => [s * (4.6 + (i % 2) * 0.9), 0, 2.4 - i * 1.25, s * -1.3, 0.95])),
      bop = crowd(sp);
    return (t, dt, S) => {
      const show = S.bm && S.bm.mt < 0.42,
        m = show ? KEY[S.bm.m] : null,
        bt = t * 2.1,
        pulse = 1 - (bt % 1);
      for (let j = 0; j < N; j++)
        for (let i = 0; i < N; i++) {
          const d = Math.hypot(i - 5.5, j - 7.5);
          h.setHSL(
            (0.6 + 0.1 * Math.sin(d * 0.8 - t * 2) + ((i * 7 + j * 13 + (bt | 0) * 5) % 11) * 0.035) % 1,
            0.8,
            0.2 + 0.16 * ((i + j + (bt | 0)) % 2 ? pulse : 0),
          );
          if (m) h.lerp(q.copy(m), 0.85 * clamp(1.4 - Math.abs(d - S.bm.mt * 16) * 0.3));
          const k = (j * N + i) * 4;
          D[k] = h.r * 255;
          D[k + 1] = h.g * 255;
          D[k + 2] = h.b * 255;
        }
      tx.needsUpdate = true;
      top.material.color.copy(m || q.setHSL((t * 0.08) % 1, 0.5, 0.62));
      ball.rotation.y = t * 0.7;
      dots.rotation.y = t * 0.16;
      cones.forEach((c, i) => c.scale.setScalar(1 + 0.07 * pulse * (i % 2 ? 1 : 0.6)));
      for (let i = 0; i < 26; i++)
        bars.at(i, o => {
          o.position.set((i - 12.5) * 0.82, 0.2, -10.2);
          o.scale.y = 0.5 + 2.6 * Math.abs(Math.sin(t * 2.3 + i * 0.9) * Math.sin(t * 1.4 + i * 0.37)) + pulse * 0.5;
        });
      rays.forEach((r, i) => {
        r.rotation.set(-0.62 + 0.16 * Math.sin(t * 0.9 + i), 0, 0.4 * Math.sin(t * 0.7 + i * 1.6));
        r.material.opacity = 0.13 + 0.12 * pulse;
      });
      bop(t * 1.3, 0.8);
    };
  },
};
// sky: which photo lights the scene. bg: what is behind it. dust: what gets kicked up.
export const LOOKS = {
  [HERRING]: { sky: 'day', bg: () => C('#8a7f70'), sun: '#ffe6c2', i: 2.7, env: 0.8, fog: '#8a7f70', near: 60, far: 200, dust: '#fff6e0' },
  [WHALE]: {
    stay: 1,
    sky: 'dusk',
    bg: () => skyOf('p_storm'),
    sun: '#b9cddb',
    i: 1.9,
    env: 0.95,
    fog: '#56646c',
    near: 1e5,
    far: 2e5,
    water: '#0d2a33',
    shelf: '#3d8f96',
    amb: '#93a9b4',
  },
  [STATUE]: { sky: 'night', bg: () => C('#0b1418'), sun: '#ffdca8', i: 1.7, env: 1.25, fog: '#0b1418', near: 24, far: 60, dust: '#e6d8c0' },
  [BOUNCE]: { sky: 'dusk', bg: () => C('#2a1218'), sun: '#ffe0b0', i: 3, env: 0.8, fog: '#2a1218', near: 40, far: 90, dust: '#e2b98c' },
  [FISH]: {
    sky: 'dusk',
    bg: () => skyOf('p_harbour'),
    sun: '#ffc08a',
    i: 3.1,
    env: 1,
    fog: '#d98a78',
    near: 60,
    far: 300,
    water: '#244a63',
    shelf: '#4d8ea6',
    seaY: -2.1,
  },
  [EGG]: { sky: 'day', bg: () => skyOf('p_peaks'), sun: '#fff1d2', i: 3, env: 0.75, fog: '#cfe3ee', near: 60, far: 200, dust: '#e9d9b8' },
  [TUG]: {
    sky: 'day',
    bg: () => skyOf('p_beach'),
    sun: '#fff0cf',
    i: 3.2,
    env: 0.8,
    fog: '#cfeaf4',
    near: 80,
    far: 300,
    water: '#129aa8',
    shelf: '#8ff0e2',
    dust: '#f3dcae',
  },
  [COPY]: { sky: 'night', bg: () => C('#0d0a16'), sun: '#e6deff', i: 2.7, env: 1.7, fog: '#0d0a16', near: 24, far: 70, dust: '#e8dcff' },
};
// For the places kept in other files.
export const kit = {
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
  shine,
  paint,
  gloss,
  metal,
  lit,
  clamp,
  rn,
  C,
  rnd,
  TAU,
};
export const morePlaces = (builds, looks) => {
  Object.assign(BUILD, builds);
  Object.assign(LOOKS, looks);
};
export const onPodium = f => (pod = f);
export function openPlace(k, R, H, Penguin) {
  closePlace();
  G = new T.Group();
  pod = null;
  tickF = BUILD[k](R, H, Penguin);
  return G;
}
export const placeTick = (t, dt, S, snd) => {
    if (G) tickF?.(t, dt, S, snd);
  },
  placeInfo = () => ({ low: tickF?.low, air: tickF?.air }),
  placeStand = () => pod?.();
export function closePlace() {
  if (!G) return;
  tickF?.end?.();
  G.parent?.remove(G);
  G.traverse(o => {
    if (o.geometry && !o.geo) o.geometry.dispose();
    if (o.isInstancedMesh) o.dispose();
  });
  const keep = new Set([...Object.values(have), softT, beamT]);
  for (const m of own) {
    for (const s of ['map', 'normalMap', 'emissiveMap']) {
      const t = m[s];
      if (t && !keep.has(t) && t.isCanvasTexture) t.dispose();
    }
    m.dispose();
  }
  own = [];
  G = null;
  tickF = null;
}

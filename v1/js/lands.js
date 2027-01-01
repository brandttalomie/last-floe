// The four mountains as they look: snow, ash or ice underfoot, what grows beside the piste, the sky, and the things that
// move. What any of it does to a racer is in course.js; here it is only drawn, from the same clock.
import * as T from 'three';
import { madeOf } from './look.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tex } from './assets.js';
import { puff, view, phone } from './world.js';
import * as K from './course.js';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  rn = () => Math.random() - 0.5,
  C = s => new T.Color(s),
  V = (x, y, z) => new T.Vector3(x, y, z);
const col = (g, f) => {
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute('uv');
  const p = g.attributes.position,
    a = new Float32Array(p.count * 3),
    q = new T.Color();
  for (let i = 0; i < p.count; i++) {
    typeof f === 'string' ? q.set(f) : f(q, p.getX(i), p.getY(i), p.getZ(i));
    q.toArray(a, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
};
const box = (w, h, d, x, y, z, c, rx = 0, ry = 0, rz = 0) =>
    col(new T.BoxGeometry(w, h, d).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z), c),
  cyl = (a, b, h, x, y, z, c, n = 12, rx = 0, rz = 0) => col(new T.CylinderGeometry(a, b, h, n).rotateX(rx).rotateZ(rz).translate(x, y, z), c),
  orb = (r, x, y, z, c) => col(new T.SphereGeometry(r, 16, 12).translate(x, y, z), c);
const lump = (r, sd, f, sy = 0.78, rough = 1) => {
  const g = new T.IcosahedronGeometry(r, 3),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      s = 1 + rough * (0.2 * Math.sin(x * 4 + sd) * Math.cos(z * 3.6 + sd * 2) + 0.1 * Math.sin(y * 8 + x * 5 + sd));
    p.setXYZ(i, x * s, y * s * sy, z * s);
  }
  const u = g.attributes.uv.clone();
  g.computeVertexNormals();
  const q = col(g, f);
  q.setAttribute('uv', u);
  return q;
};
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
// emissive light that follows the vertex colours; with `edge`, only where the ground is painted dark
const glowing = (m, edge) => {
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\n totalEmissiveRadiance *= ' + (edge ? 'smoothstep(.95, .45, vColor.r)' : 'vColor.rgb') + ';',
    );
  };
  m.customProgramCacheKey = () => 'glow' + !!edge;
  return m;
};
const rnd = sd => () => (sd = (sd * 16807) % 2147483647) / 2147483647;
let kit = null;
function make() {
  if (kit) return kit;
  const N = tex('ice_n'),
    ice = tex('ice_c').clone();
  ice.wrapS = ice.wrapT = T.MirroredRepeatWrapping;
  ice.repeat.set(0.4, 0.4);
  ice.needsUpdate = !!ice.image;
  const k = (kit = {});
  // ---- ice caverns
  k.caveG = new T.MeshStandardMaterial({
    map: ice,
    normalMap: N,
    normalScale: new T.Vector2(0.7, 0.7),
    vertexColors: true,
    color: '#9fdcff',
    roughness: 0.16,
    metalness: 0.05,
    emissive: '#0b5c94',
    emissiveIntensity: 0.34,
  });
  k.arch = glowing(
    new T.MeshStandardMaterial({
      map: ice,
      normalMap: N,
      normalScale: new T.Vector2(1.6, 1.6),
      vertexColors: true,
      roughness: 0.4,
      side: T.DoubleSide,
      emissive: '#ffffff',
      emissiveIntensity: 0.2,
    }),
  );
  k.crystalM = glowing(
    new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.12,
      metalness: 0.1,
      flatShading: true,
      emissive: '#ffffff',
      emissiveIntensity: 0.75,
    }),
  );
  const gem = (r, h, x, z, tx, tz, a, b) => {
    const g = mergeGeometries(
      [new T.CylinderGeometry(r * 0.82, r, h, 6).translate(0, h / 2, 0), new T.ConeGeometry(r * 0.82, r * 1.7, 6).translate(0, h + r * 0.85, 0)].map(
        q => q.toNonIndexed(),
      ),
    )
      .rotateX(tx)
      .rotateZ(tz)
      .translate(x, 0, z);
    return col(g, (q, X, y) => q.set(a).lerp(C(b), clamp(y / (h + r))));
  };
  k.crystals = [
    ['#0f5f9e', '#8df0ff'],
    ['#4b2a9e', '#e3a6ff'],
  ].map(([a, b]) =>
    mergeGeometries([
      gem(0.42, 2.5, 0, 0, 0, 0.06, a, b),
      gem(0.3, 1.6, 0.5, 0.1, 0.1, -0.42, a, b),
      gem(0.27, 1.4, -0.45, 0.18, 0.25, 0.4, a, b),
      gem(0.22, 1.1, 0.05, -0.5, -0.5, 0.1, a, b),
      gem(0.2, 0.9, 0.1, 0.55, 0.55, -0.1, a, b),
    ]),
  );
  k.icicle = col(new T.ConeGeometry(0.42, 2.7, 9, 5).rotateX(Math.PI).translate(0, 1.35, 0), (q, x, y) =>
    q.set('#5fb8e6').lerp(C('#eefaff'), clamp(y / 2.2)),
  );
  {
    const p = k.icicle.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      p.setX(i, p.getX(i) * (1 + 0.16 * Math.sin(y * 6)));
      p.setZ(i, p.getZ(i) * (1 + 0.16 * Math.cos(y * 5)));
    }
    k.icicle.computeVertexNormals();
  }
  k.iceRock = lump(1, 3, (q, x, y, z) => q.set('#4aa3d8').lerp(C('#d8f4ff'), clamp(0.3 + y * 0.8 + 0.2 * Math.sin(x * 9 + z * 7))));
  k.iceBall = lump(1, 5, (q, x, y) => q.set('#58b2e4').lerp(C('#eafaff'), 0.5 + 0.4 * Math.sin(x * 7 + y * 9)), 1, 0.5);
  // ---- volcano
  const cracks = (x, w) => {
    const r = rnd(77),
      P = Array.from({ length: 30 }, () => [r() * w, r() * w]),
      im = x.createImageData(w, w),
      D = im.data;
    for (let j = 0; j < w; j++)
      for (let i = 0; i < w; i++) {
        const X = i + 7 * Math.sin((j / w) * 25.13) + 3 * Math.sin((j / w) * 69.1 + 1),
          Y = j + 7 * Math.sin((i / w) * 18.85) + 3 * Math.sin((i / w) * 62.8);
        let a = 1e9,
          b = 1e9;
        for (const [u, v] of P) {
          let dx = Math.abs(X - u),
            dy = Math.abs(Y - v);
          if (dx > w / 2) dx = w - dx;
          if (dy > w / 2) dy = w - dy;
          const d = dx * dx + dy * dy;
          if (d < a) {
            b = a;
            a = d;
          } else if (d < b) b = d;
        }
        const e = Math.sqrt(b) - Math.sqrt(a),
          hot = Math.max(0, 1 - e / 2.6),
          warm = Math.max(0, 1 - e / 11) ** 2 * 0.3,
          o = (j * w + i) * 4;
        D[o] = 255 * Math.min(1, hot + warm);
        D[o + 1] = 255 * Math.min(1, hot * 0.62 + warm * 0.2);
        D[o + 2] = 60 * hot;
        D[o + 3] = 255;
      }
    x.putImageData(im, 0, 0);
  }; // cooled plates with fire showing between them
  k.ash = glowing(
    new T.MeshStandardMaterial({
      map: paper(512, 512, (x, w) => {
        x.fillStyle = '#5f5a5b';
        x.fillRect(0, 0, w, w);
        for (let i = 0; i < 9000; i++) {
          const v = (56 + Math.random() * 70) | 0;
          x.fillStyle = `rgba(${v + 8},${v},${v},.5)`;
          const s = 1 + Math.random() * 4;
          x.fillRect(Math.random() * w, Math.random() * w, s, s);
        }
        for (let i = 0; i < 32; i++) {
          x.fillStyle = 'rgba(20,16,18,.3)';
          x.fillRect(i * 16, 0, 5, w);
        }
      }),
      normalMap: N,
      normalScale: new T.Vector2(0.8, 0.8),
      vertexColors: true,
      roughness: 0.95,
      emissive: '#ff4a0c',
      emissiveIntensity: 2.6,
      emissiveMap: paper(256, 256, (x, w) => cracks(x, w)),
    }),
    true,
  );
  k.ash.emissiveMap.repeat.set(0.27, 0.27);
  const lavaT = paper(512, 512, (x, w) => {
    x.fillStyle = '#e8480c';
    x.fillRect(0, 0, w, w);
    const r = rnd(5);
    for (let i = 0; i < 160; i++) {
      const X = r() * w,
        Y = r() * w,
        s = 14 + r() * 46;
      for (const ox of [0, w, -w])
        for (const oy of [0, w, -w]) {
          const g = x.createRadialGradient(X + ox, Y + oy, 0, X + ox, Y + oy, s);
          const hot = r() < 0.55;
          g.addColorStop(0, hot ? 'rgba(255,214,90,.75)' : 'rgba(70,10,4,.75)');
          g.addColorStop(1, hot ? 'rgba(255,150,30,0)' : 'rgba(70,10,4,0)');
          x.fillStyle = g;
          x.fillRect(X + ox - s, Y + oy - s, s * 2, s * 2);
        }
    }
  });
  k.lavaT = lavaT;
  k.lava = new T.MeshBasicMaterial({ map: lavaT, color: '#ffd9c0', polygonOffset: true, polygonOffsetFactor: -3, side: T.DoubleSide });
  k.lavaRim = new T.MeshStandardMaterial({
    color: '#181214',
    roughness: 0.9,
    normalMap: N,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    emissive: '#7a1c04',
    emissiveIntensity: 0.7,
    side: T.DoubleSide,
  });
  const r1 = rnd(9),
    twig = (P, x, y, z, a, b, l, r, d) => {
      const dx = Math.sin(b) * Math.cos(a),
        dy = Math.cos(b),
        dz = Math.sin(b) * Math.sin(a),
        g = new T.CylinderGeometry(r * 0.55, r, l, 6)
          .translate(0, l / 2, 0)
          .applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), V(dx, dy, dz)))
          .translate(x, y, z);
      P.push(col(g, (q, X, Y) => q.set('#17110f').lerp(C('#4d1d0c'), clamp(0.8 - Y * 0.7))));
      if (d)
        for (let i = 0; i < 3; i++)
          twig(
            P,
            x + dx * l * (0.6 + 0.2 * i),
            y + dy * l * (0.6 + 0.2 * i),
            z + dz * l * (0.6 + 0.2 * i),
            a + 2.1 * i + r1(),
            b + 0.5 + r1() * 0.5,
            l * (0.62 - 0.1 * i),
            r * 0.5,
            d - 1,
          );
    };
  k.charred = [0, 1].map(() => {
    const P = [];
    twig(P, 0, -0.2, 0, r1() * 6, 0.08, 2.4, 0.24, 2);
    return mergeGeometries(P);
  });
  k.basalt = lump(1, 7, (q, x, y, z) => {
    q.set('#2a2426').lerp(C('#4b4042'), 0.5 + 0.5 * Math.sin(x * 7 + z * 5));
    if (y < -0.12 + 0.14 * Math.sin(x * 9 + z * 6)) q.set('#ff5a14');
  });
  k.basaltM = glowing(
    new T.MeshStandardMaterial({
      vertexColors: true,
      normalMap: N,
      normalScale: new T.Vector2(1.5, 1.5),
      roughness: 0.9,
      emissive: '#ffffff',
      emissiveIntensity: 0.32,
    }),
  );
  k.bomb = lump(0.9, 11, (q, x, y, z) => q.set('#2a1613').lerp(C('#ffb03a'), clamp(Math.sin(x * 6 + y * 5) * Math.cos(z * 6 + y * 3) * 1.6)), 1);
  k.bombM = glowing(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, emissive: '#ffffff', emissiveIntensity: 2.2 }));
  k.ventG = mergeGeometries([
    col(new T.CylinderGeometry(0.72, 1.55, 0.5, 18, 3, true).translate(0, 0.2, 0), (q, x, y) => q.set('#4a4042').lerp(C('#c9a05a'), clamp(y * 1.6))),
    col(new T.CircleGeometry(0.72, 18).rotateX(-Math.PI / 2).translate(0, 0.3, 0), '#120b0b'),
  ]);
  // ---- northern lights
  k.wood = madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }));
  k.lit = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: true });
  const lampPost = [
    cyl(0.07, 0.11, 2.9, 0, 1.45, 0, '#20262c', 10),
    cyl(0.2, 0.24, 0.22, 0, 0.1, 0, '#20262c', 10),
    cyl(0.05, 0.24, 0.2, 0, 3.42, 0, '#20262c', 6),
    cyl(0.19, 0.13, 0.08, 0, 2.92, 0, '#20262c', 6),
    orb(0.11, 0, 3.55, 0, '#eef6fb'),
  ];
  k.lamp = mergeGeometries(lampPost);
  k.lampLit = cyl(0.2, 0.14, 0.42, 0, 3.12, 0, '#ffcf6a', 6);
  const house = (w, h, d, wall, trim, sd) => {
    const r = Math.min(w, d) * 0.52,
      S = [box(w, h, d, 0, h / 2, 0, wall)],
      L = [];
    for (const s of [-1, 1]) {
      S.push(box(0.14, Math.hypot(w / 2 + 0.4, r), d + 0.9, s * (w / 4 + 0.12), h + r / 2 + 0.06, 0, '#eef5fa', 0, 0, s * Math.atan2(w / 2, r)));
      S.push(box(0.1, h, 0.12, (s * w) / 2, h / 2, d / 2, trim), box(0.1, h, 0.12, (s * w) / 2, h / 2, -d / 2, trim));
      const g = new T.Shape();
      g.moveTo(-w / 2, 0);
      g.lineTo(0, r);
      g.lineTo(w / 2, 0);
      S.push(col(new T.ShapeGeometry(g).translate(0, h, (s * d) / 2), wall));
      for (const x of [-0.27, 0.27]) {
        S.push(box(0.95, 1.15, 0.06, x * w, h * 0.52, s * (d / 2 + 0.01), trim));
        L.push(box(0.7, 0.9, 0.08, x * w, h * 0.52, s * (d / 2 + 0.03), '#ffc765'));
      }
      for (const z of [-0.25, 0.25]) {
        S.push(box(0.06, 1.15, 0.95, s * (w / 2 + 0.01), h * 0.52, z * d, trim));
        L.push(box(0.08, 0.9, 0.7, s * (w / 2 + 0.03), h * 0.52, z * d, '#ffb74f'));
      }
    }
    S.push(
      box(0.6, 1.7, 0.6, w * 0.22, h + r * 0.9, d * 0.18, '#6d4a40'),
      box(0.72, 0.16, 0.72, w * 0.22, h + r * 0.9 + 0.9, d * 0.18, '#f2f8fc'),
      box(1, 1.9, 0.1, 0, 0.95, d / 2 + 0.04, trim),
    );
    return [mergeGeometries(S), mergeGeometries(L)];
  };
  k.houses = [house(5.4, 3, 5, '#9e2f28', '#f3ece0', 1), house(4.8, 3.6, 6, '#d29a35', '#f7f1e4', 2), house(6, 2.8, 5, '#2f5f7d', '#eef3f4', 3)];
  {
    const W = [],
      L = [],
      wheel = (x, z, r) => W.push(cyl(r, r, 0.16, x, r, z, '#15181b', 16, 0, Math.PI / 2));
    W.push(
      box(1.7, 0.3, 7.6, 0, 0.75, -0.1, '#1b2024'),
      col(new T.CylinderGeometry(0.82, 0.82, 4.4, 20).rotateX(Math.PI / 2).translate(0, 1.75, 1.2), (q, x, y, z) =>
        q.set(Math.abs(z % 1.4) < 0.1 ? '#d8a53a' : '#173f34'),
      ),
      cyl(0.88, 0.88, 0.35, 0, 1.75, 3.45, '#101416', 20, Math.PI / 2),
      cyl(0.3, 0.22, 1, 0, 2.95, 2.7, '#101416', 14),
      cyl(0.42, 0.3, 0.28, 0, 3.5, 2.7, '#101416', 14),
      cyl(0.26, 0.3, 0.5, 0, 2.75, 1.2, '#d8a53a', 14),
      box(1.9, 2.2, 2.2, 0, 2, -2.2, '#a02a22'),
      box(2.2, 0.16, 2.7, 0, 3.15, -2.2, '#eef5fa'),
      box(1.7, 0.5, 0.7, 0, 0.5, 3.9, '#a02a22', -0.5),
    );
    for (const s of [-1, 1]) {
      wheel(s * 0.8, 2.6, 0.42);
      wheel(s * 0.8, 1.3, 0.6);
      wheel(s * 0.8, -0.1, 0.6);
      wheel(s * 0.8, -2.4, 0.5);
      L.push(box(0.06, 0.8, 1.2, s * 0.97, 2.25, -2.2, '#ffc765'));
    }
    L.push(cyl(0.26, 0.26, 0.2, 0, 2.55, 3.6, '#fff3c4', 16, Math.PI / 2));
    for (let i = 0; i < 3; i++) {
      const z = -7.2 - i * 6.6,
        c = ['#1f4c78', '#a02a22', '#1f4c78'][i];
      W.push(
        box(1.9, 1.9, 5.9, 0, 1.75, z, c),
        box(1.94, 0.22, 5.94, 0, 1.15, z, '#d8a53a'),
        box(2.1, 0.2, 6.2, 0, 2.82, z, '#eef5fa'),
        box(0.4, 0.2, 0.9, 0, 0.8, z + 3.3, '#15181b'),
      );
      for (const s of [-1, 1]) {
        for (const e of [-2, 2]) {
          wheel(s * 0.8, z + e - 0.4, 0.38);
          wheel(s * 0.8, z + e + 0.4, 0.38);
        }
        for (let j = 0; j < 4; j++) L.push(box(0.06, 0.75, 0.95, s * 0.97, 2.05, z - 2.1 + j * 1.4, '#ffc765'));
      }
    }
    k.train = [mergeGeometries(W), mergeGeometries(L)];
  }
  {
    const P = [];
    for (let i = 0; i <= 14; i++) {
      const a = (i / 14) * Math.PI;
      P.push(box(0.95, 0.8, 1, -Math.cos(a) * 2.35, 1.6 + Math.sin(a) * 2.35, 0, i % 2 ? '#7d858c' : '#666e75', 0, 0, -a));
    }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) P.push(box(0.95, 0.75, 1, s * 2.35, i * 0.78 - 0.1, 0, i % 2 ? '#7d858c' : '#666e75'));
    P.push(
      col(new T.CircleGeometry(2.2, 24).translate(0, 1.6, -0.1), '#030506'),
      box(4.2, 2, 0.05, 0, 0.7, -0.12, '#030506'),
      box(6, 0.5, 1.5, 0, 4.6, 0, '#eef5fa'),
    );
    k.portal = mergeGeometries(P);
  }
  k.bauble = [
    col(new T.SphereGeometry(1, 28, 20), (q, x, y) =>
      q.set(Math.abs(y) < 0.16 ? '#f2c14a' : Math.abs(Math.abs(y) - 0.5) < 0.06 ? '#fff4d8' : '#b8141f'),
    ),
  ][0];
  k.baubleM = new T.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.16,
    metalness: 0.25,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    emissive: '#5a0a10',
    emissiveIntensity: 0.5,
  });
  const dot = paper(128, 128, x => {
    const g = x.createRadialGradient(64, 64, 2, 64, 64, 63);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,.4)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
  });
  const add = c =>
    new T.MeshBasicMaterial({
      map: dot,
      color: c,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      side: T.DoubleSide,
    });
  k.warm = add('#c9771f');
  k.hot = add('#ff5a1e');
  k.cold = add('#5fd0ff');
  k.pool = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  k.mark = new T.MeshBasicMaterial({
    map: paper(256, 256, x => {
      x.strokeStyle = '#fff';
      x.lineWidth = 15;
      x.beginPath();
      x.arc(128, 128, 112, 0, 7);
      x.stroke();
      x.fillStyle = 'rgba(255,255,255,.35)';
      x.beginPath();
      x.arc(128, 128, 104, 0, 7);
      x.fill();
    }),
    color: '#ff2f1f',
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -5,
  });
  k.shaft = new T.MeshBasicMaterial({
    color: '#7fd4ff',
    transparent: true,
    opacity: 0.1,
    blending: T.AdditiveBlending,
    depthWrite: false,
    side: T.DoubleSide,
    toneMapped: false,
    map: paper(8, 128, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#fff');
      g.addColorStop(1, '#000');
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    }),
  });
  k.shaftG = new T.CylinderGeometry(1.1, 3.4, 11, 18, 1, true);
  k.big = madeOf(new T.MeshStandardMaterial({ color: '#f4f9fc', roughness: 0.92, normalMap: N, normalScale: new T.Vector2(1.1, 1.1) }), .4);
  k.bigG = new T.IcosahedronGeometry(1, 4);
  k.cloud = new T.MeshStandardMaterial({ color: '#f3f8fb', roughness: 1 });
  k.aurora = new T.ShaderMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    side: T.DoubleSide,
    fog: false,
    toneMapped: false,
    uniforms: { t: { value: 0 }, a: { value: 0.62 } },
    vertexShader:
      'varying vec2 u; uniform float t; void main(){ u = uv; vec3 p = position; p.x += sin(uv.x*9.+t*.35)*9. + sin(uv.x*23.-t*.5)*3.; p.z += sin(uv.x*6.-t*.22)*14.; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }',
    fragmentShader:
      'varying vec2 u; uniform float t,a; float h(float x){return fract(sin(x*127.1)*43758.5);} float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);} void main(){ float r = .45+.55*n(u.x*70.+t*.9)*n(u.x*26.-t*.5)*1.8; float v = smoothstep(0.,.07,u.y)*pow(1.-u.y,1.7); float e = smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x); vec3 c = mix(vec3(.12,1.,.5), mix(vec3(.1,.6,.95),vec3(.75,.2,.95),n(u.x*5.+t*.1)), smoothstep(.12,.75,u.y)); gl_FragColor = vec4(c*v*r*e*a*(.55+.6*n(u.x*8.+t*.25)), 1.); }',
  });
  k.volcanoSky = paper(2048, 1024, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    [
      [0, '#120a10'],
      [0.26, '#2c1218'],
      [0.4, '#6b2219'],
      [0.475, '#d9561f'],
      [0.5, '#ffa347'],
      [0.52, '#210f11'],
      [1, '#140809'],
    ].forEach(q => g.addColorStop(...q));
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    const r = rnd(31);
    for (let i = 0; i < 420; i++) {
      const X = r() * w,
        Y = h * (0.06 + 0.39 * Math.sqrt(r())),
        s = 50 + r() * 190,
        k = r();
      for (const ox of [0, w, -w]) {
        x.save();
        x.translate(X + ox, Y);
        x.scale(1, 0.24 + 0.14 * k);
        const q = x.createRadialGradient(0, 0, 0, 0, 0, s);
        q.addColorStop(0, k < 0.36 && Y > h * 0.3 ? 'rgba(255,120,40,.17)' : 'rgba(18,9,13,.3)');
        q.addColorStop(1, 'rgba(18,9,13,0)');
        x.fillStyle = q;
        x.fillRect(-s, -s, s * 2, s * 2);
        x.restore();
      }
    }
    for (const [c, a, b] of [
      ['#451a17', 0.03, 5],
      ['#210f11', 0.018, 9],
    ]) {
      x.fillStyle = c;
      x.beginPath();
      x.moveTo(0, h * 0.52);
      for (let i = 0; i <= 256; i++) {
        const u = (i / 256) * 6.2832;
        x.lineTo((i * w) / 256, h * (0.5 - a * (0.8 + Math.sin(u * b) * 0.5 + Math.sin(u * b * 3 + 1) * 0.3 + Math.abs(Math.sin(u * b * 7)) * 0.25)));
      }
      x.lineTo(w, h * 0.52);
      x.fill();
    }
  });
  k.volcanoSky.mapping = T.EquirectangularReflectionMapping;
  k.volcanoSky.wrapS = T.ClampToEdgeWrapping;
  {
    const cone = new T.CylinderGeometry(13, 92, 96, 64, 24, true),
      p = cone.attributes.position,
      c = new Float32Array(p.count * 3),
      q = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        a = Math.atan2(z, x),
        u = (y + 48) / 96,
        f = 1 + 0.1 * Math.sin(a * 9) * (1 - u) + 0.05 * Math.sin(a * 23 + y * 0.2) + 0.1 * Math.sin(u * 8 + a * 3) * (1 - u),
        run = Math.pow(Math.abs(Math.sin(a * 2.5 + 0.7 + Math.sin(y * 0.09) * 0.22)), 40) * clamp(0.25 + u * 1.1);
      p.setXYZ(i, x * f, y + 3 * Math.sin(a * 7) * u, z * f);
      q.set('#2b1816')
        .lerp(C('#4a2620'), clamp(u))
        .lerp(C('#ff7a22'), clamp(run * 1.2));
      if (u > 0.985) q.set('#ffb04a');
      q.toArray(c, i * 3);
    }
    cone.setAttribute('color', new T.BufferAttribute(c, 3));
    k.cone = cone;
    k.coneM = new T.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: true });
  }
  return k;
}
export const landMats = () => {
  const k = make();
  return [
    k.caveG,
    k.arch,
    k.crystalM,
    k.ash,
    k.lava,
    k.lavaRim,
    k.basaltM,
    k.bombM,
    k.wood,
    k.lit,
    k.baubleM,
    k.warm,
    k.mark,
    k.shaft,
    k.big,
    k.cloud,
    k.aurora,
    k.coneM,
  ];
};
// sky: which photograph lights it. bg: what is seen behind everything instead. sun, i: colour and strength. env: how bright the sky's own light is.
export const LOOK = [
  { sky: 'day', fog: '#d9e6ee', near: 90, far: 330 },
  { sky: 'night', bg: () => C('#04101d'), sun: '#a8e2ff', i: 1.15, env: 2.1, fog: '#04101d', near: 26, far: 135, cols: 14 },
  { sky: 'dusk', bg: () => make().volcanoSky, sun: '#ff9a5a', i: 3.3, env: 1.25, fog: '#7a2f1e', near: 60, far: 260, dust: '#6d5c58' },
  { sky: 'night', sun: '#a9c8ff', i: 1.7, env: 1.75, fog: '#0c2038', near: 55, far: 260 },
];
export function dress(land, base) {
  // what this mountain is built from; anything not given stays as on the first one
  if (!land) return base;
  const k = make();
  if (land === 1)
    return {
      ...base,
      snow: k.caveG,
      pines: k.crystals,
      tree: k.crystalM,
      stone: k.iceRock,
      rock: k.crystalM,
      thin: 0.55,
      near: 5, // crystals lean: closer than this they come between the camera and a penguin on the bank
      spread: 3.2,
      size: 1.05,
      shine: k.cold,
    };
  if (land === 2)
    return {
      ...base,
      snow: k.ash,
      pines: k.charred,
      tree: base.prop,
      stone: k.basalt,
      rock: k.basaltM,
      thin: 0.5,
      near: 2.8,
      spread: 4,
      size: 1.2,
      manOff: 1,
    };
  return { ...base, lamps: 1 };
}
export const shade = (land, q, a, s, x) => {
  // the ground's own colour, by how far from the middle it is
  if (land === 0) return q.set('#ffffff').lerp(C2, a > 9 && a < 12 ? 0.55 : a >= 12 ? 0.25 + 0.25 * Math.sin(s * 0.05 + x * 0.2) : 0);
  if (land === 1) {
    const h = 0.5 + 0.5 * Math.sin(s * 0.021);
    return q.setRGB(0.62 + 0.2 * h, 0.86, 1).multiplyScalar(a > 9 ? 0.55 : 0.92 + 0.08 * Math.sin(s * 0.3 + x));
  }
  if (land === 2) return q.setScalar(a > 9 ? 0.42 : a > 7.5 ? 0.72 : 1);
  return q.set('#e9f1ff').lerp(C2, a > 9 ? 0.5 : 0.1);
};
const C2 = C('#d3e3ee');
export function hills(land, s, x, w) {
  const a = Math.abs(x);
  if (land === 1) return 0;
  if (land === 2) {
    const e = a - w;
    return -clamp((e - 0.8) / 3.4) * (5 + 0.55 * Math.max(0, e - 2.6)) + Math.sin(s * 0.31 + x) * 0.35 * clamp(e / 2) * clamp(5 - e);
  }
  return (
    Math.sin(s * 0.021 + x * 0.05) * 1.6 * clamp((a - 12) / 20) +
    Math.sin(s * 0.07 + x * 0.19) * 0.5 * clamp((a - 10) / 8) +
    Math.max(0, a - 26) ** 1.25 * 0.16 * (1 + 0.5 * Math.sin(s * 0.013 + (x > 0 ? 2 : 0)))
  );
}
// ---- scenery that only one mountain has, and everything that moves --------------------------------------
export function furnish(g, c, ground, group, strip) {
  const k = make(),
    L = c.land,
    R = K.rng(c.seed + 77),
    W = s => K.wide(c, s),
    movers = (c.movers = []),
    put = (geo, mat, cast = true) => {
      const m = new T.Mesh(geo, mat);
      m.castShadow = cast;
      g.add(m);
      return m;
    },
    G = (s, x, up = 0) => ({ ...ground(s, x, up) });
  if (L === 1) {
    // a vault of ice over the whole course, with shafts of daylight and icicles
    const J = 15,
      CH = 24;
    for (let i0 = 0; i0 < c.N - 1; i0 += CH) {
      const m = Math.min(CH, c.N - 1 - i0) + 1,
        P = [],
        U = [],
        Q = [],
        I = [],
        q = new T.Color();
      for (let i = 0; i < m; i++) {
        const s = (i0 + i - c.n0) * K.DS,
          w = W(s) + 6.2,
          H = 11.6 + 1.6 * Math.sin(s * 0.045) + Math.sin(s * 0.13),
          f = i0 + i,
          h = c.h[f],
          hue = 0.5 + 0.5 * Math.sin(s * 0.021);
        for (let j = 0; j <= J; j++) {
          const a = (j / J) * Math.PI,
            n = 1 + 0.07 * Math.sin(s * 0.37 + j * 2.3) + 0.06 * Math.sin(s * 0.9 + j * 5.1),
            x = Math.cos(a) * w * n,
            y = Math.sin(a) ** 0.8 * H * n - 0.8;
          P.push(c.X[f] - Math.cos(h) * x, c.Y[f] + y, c.Z[f] + Math.sin(h) * x);
          U.push(j / 3, s / 9);
          q.setRGB(0.16 + 0.5 * (1 - hue), 0.42 + 0.25 * hue, 0.85).multiplyScalar(
            0.35 + 0.9 * (1 - Math.sin(a)) ** 1.5 + 0.16 * Math.sin(s * 0.5 + j * 1.7),
          );
          Q.push(q.r, q.g, q.b);
          if (i < m - 1 && j < J) {
            const o = i * (J + 1) + j;
            I.push(o, o + 1, o + J + 1, o + 1, o + J + 2, o + J + 1);
          }
        }
      }
      const b = new T.BufferGeometry();
      b.setAttribute('position', new T.Float32BufferAttribute(P, 3));
      b.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
      b.setAttribute('color', new T.Float32BufferAttribute(Q, 3));
      b.setIndex(I);
      b.computeVertexNormals();
      put(b, k.arch, false);
    }
    const teeth = [];
    for (let s = -40; s < c.L + 120; s += 3.4)
      if (R() < 0.75) teeth.push({ s, x: (R() - 0.5) * 13, y: 9.2 + R() * 1.2 - 0.02, r: R() * 6, k: 0.7 + R() * 1.3 });
    group(k.icicle, k.crystalM, teeth, 0);
    for (let s = 50; s < c.L + 60; s += 118) {
      const o = G(s, (R() - 0.5) * 8, 5.4),
        m = put(k.shaftG, k.shaft, false);
      m.position.set(o.x, o.y, o.z);
      const p = put(k.pool, k.cold, false),
        z = G(s, 0, 0.06);
      p.position.set(o.x, z.y, o.z);
      p.scale.setScalar(11);
    }
  }
  if (L === 2) {
    // a sea of lava either side, and the mountain that made it
    for (const d of [-1, 1])
      for (let s = -56; s < c.L + 170; s += 48) {
        const P = [],
          U = [],
          I = [];
        for (let i = 0; i <= 12; i++)
          for (let j = 0; j < 4; j++) {
            const S = Math.min(s + i * 4, c.L + 178),
              x = d * (W(S) + [2.8, 9, 24, 64][j]),
              o = K.spot(c, S, 0);
            o.y += K.bend(c, S) * 9.3 * d * (W(S) + 3);
            const h = K.head(c, S);
            P.push(o.x - Math.cos(h) * x, o.y - 1.1 - j * 0.15, o.z + Math.sin(h) * x);
            U.push(x / 11, S / 11);
            if (i && j) {
              const a = (i - 1) * 4 + j - 1;
              I.push(a, a + 1, a + 4, a + 1, a + 5, a + 4);
            }
          }
        const b = new T.BufferGeometry();
        b.setAttribute('position', new T.Float32BufferAttribute(P, 3));
        b.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
        b.setIndex(I);
        b.computeVertexNormals();
        put(b, k.lava, false);
      }
    const far = new T.Group();
    const m = new T.Mesh(k.cone, k.coneM);
    far.add(m);
    const h = new T.Mesh(new T.PlaneGeometry(1, 1), k.hot);
    h.scale.set(150, 110, 1);
    h.position.set(0, 58, -10);
    h.material.fog = false;
    far.add(h);
    g.add(far);
    c.far = far;
  }
  if (L === 3) {
    const H = [[], [], []],
      lamps = c.things.filter(q => q.t === K.TREE),
      beside = [];
    for (let s = 30; s < c.L + 90; s += 24)
      for (const d of [-1, 1])
        if (R() < 0.72)
          H[(R() * 3) | 0].push({
            s: s + R() * 8,
            x: d * (W(s) + 11 + R() * 7),
            r: K.head(c, s) + (d * Math.PI) / 2 + (R() - 0.5) * 0.4,
            k: 1,
            y: -0.9,
          });
    H.forEach((l, i) => {
      l.sort((a, b) => a.s - b.s);
      group(k.houses[i][0], k.wood, l, 1);
      group(k.houses[i][1], k.lit, l, 0);
    });
    for (let s = 10; s < c.L + 20; s += 44) for (const d of [-1, 1]) beside.push({ s, x: d * (W(s) + 1.9), r: 0, k: 1 });
    const all = [...lamps.map(q => ({ s: q.s, x: q.x, r: 0, k: 1, q })), ...beside].sort((a, b) => a.s - b.s);
    group(k.lamp, k.wood, all, 1);
    group(
      k.lampLit,
      k.lit,
      all.map(({ q, ...o }) => o),
      0,
    );
    group(
      k.pool,
      k.warm,
      all.map(({ q, ...o }) => ({ ...o, y: 0.07, k: 7 })),
      0,
    );
    const bulbs = [];
    for (let s = 32; s < c.L; s += 44) {
      const w = W(s) + 1.9,
        a = G(s, -w),
        b = G(s, w),
        top = Math.max(a.y, b.y) + 6.2;
      for (const e of [a, b]) {
        const p = put(
          new T.CylinderGeometry(0.07, 0.1, top - e.y + 1, 8).translate(0, (top - e.y) / 2 - 0.5, 0),
          (k.wire ||= new T.MeshStandardMaterial({ color: '#2a2320', roughness: 0.9 })),
        );
        p.position.set(e.x, e.y, e.z);
      }
      for (let i = 0; i <= 22; i++) {
        const u = i / 22;
        bulbs.push([a.x + (b.x - a.x) * u, top - 5.2 * u * (1 - u) + Math.abs(a.y - b.y) * 0, a.z + (b.z - a.z) * u, i % 4]);
      }
    }
    const im = new T.InstancedMesh(new T.SphereGeometry(0.13, 8, 6), new T.MeshBasicMaterial({ toneMapped: false, fog: false }), bulbs.length),
      M = new T.Matrix4();
    bulbs.forEach((b, i) => {
      im.setMatrixAt(i, M.makeTranslation(b[0], b[1], b[2]));
      im.setColorAt(i, C(['#ffd166', '#ff5a4f', '#5fd38a', '#62b6ff'][b[3]]));
    });
    im.computeBoundingSphere();
    g.add(im);
    const A = new T.Group();
    for (const [x, z, h, a] of [
      [-40, 250, 105, 0.25],
      [70, 300, 130, -0.35],
      [0, 210, 80, 0],
    ]) {
      const m = new T.Mesh(new T.PlaneGeometry(420, h, 140, 1).translate(0, h / 2 + 34, 0), k.aurora);
      m.position.set(x, 0, z);
      m.rotation.y = a;
      m.frustumCulled = false;
      A.add(m);
    }
    g.add(A);
    c.far = A;
  }
  for (const q of c.things) {
    if (q.t === K.LAVA) {
      const f = (r, up, mat) => {
        const P = [],
          U = [],
          I = [],
          n = 12;
        for (let i = 0; i <= n; i++)
          for (const e of [-1, 0, 1]) {
            const u = i / n,
              s = q.s - r + (q.l + 2 * r) * u,
              w = (q.r + r) * (0.5 + 0.5 * Math.sin(u * Math.PI)) * Math.min(1, u * 9, (1 - u) * 9 + 0.02),
              o = ground(s, q.x + e * w * (1 + 0.1 * Math.sin(u * 17 + q.id)), up);
            P.push(o.x, o.y, o.z);
            U.push((e * w) / 5, s / 5);
          }
        for (let i = 0; i < n; i++)
          for (let j = 0; j < 2; j++) {
            const a = i * 3 + j;
            I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3);
          }
        const b = new T.BufferGeometry();
        b.setAttribute('position', new T.Float32BufferAttribute(P, 3));
        b.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
        b.setIndex(I);
        b.computeVertexNormals();
        return put(b, mat, false);
      };
      f(0.55, 0.04, k.lavaRim);
      f(0, 0.07, k.lava);
    }
    if (q.t === K.VENT) {
      const m = put(k.ventG, k.wood),
        o = G(q.s, q.x);
      m.position.set(o.x, o.y, o.z);
      movers.push({ q, m, k: 'vent', y: o.y });
    }
    if (q.t === K.ROLL) {
      const m = L === 1 ? put(k.iceBall, k.crystalM) : L === 3 ? put(k.bauble, k.baubleM) : L === 2 ? put(k.bomb, k.bombM) : put(k.bigG, k.big);
      m.scale.setScalar(q.r * (L === 2 ? 1.12 : 1));
      const o = { q, m, k: 'roll' };
      if (q.hang) {
        o.rope = put(new T.CylinderGeometry(0.06, 0.06, 1, 6).translate(0, 0.5, 0), k.wood);
        o.rope.geometry = col(o.rope.geometry, '#9fd4ea');
      }
      movers.push(o);
      q.mover = o;
    }
    if (q.t === K.FALL) {
      const m = L === 1 ? put(k.icicle, k.crystalM) : put(k.bomb, k.bombM),
        o = G(q.s, q.x),
        t = put(k.pool, k.mark.clone(), false);
      t.position.set(o.x, o.y + 0.08, o.z);
      const n = G(q.s + 0.8, q.x);
      t.rotation.x = Math.atan2(o.y - n.y, 0.8) * 0.98;
      t.rotation.order = 'YXZ';
      t.rotation.y = o.h;
      movers.push({ q, m, t, o, k: 'fall' });
    }
    if (q.t === K.TRAIN) {
      const t = new T.Group();
      t.add(new T.Mesh(k.train[0], k.wood), new T.Mesh(k.train[1], k.lit));
      t.children[0].castShadow = true;
      g.add(t);
      const w = W(q.s) + 2.9,
        a = G(q.s, -w),
        b = G(q.s, w),
        h = K.head(c, q.s),
        dir = V(-Math.cos(h) * q.dir, 0, Math.sin(h) * q.dir),
        low = ground(q.s, 0).y;
      const tilt = ((G(q.s, 5).y - G(q.s, -5).y) / 10) * q.dir;
      for (const d of [-1, 1]) {
        const p = put(k.portal, k.wood),
          e = K.spot(c, q.s, d * w),
          y = low + d * w * tilt * q.dir;
        p.position.set(e.x, y, e.z);
        p.rotation.y = Math.atan2(d * Math.cos(h), -d * Math.sin(h));
      }
      for (const d of [-0.62, 0.62])
        strip(
          q.s + d - 0.05,
          q.s + d + 0.05,
          -w,
          w,
          (k.rail ||= new T.MeshStandardMaterial({ color: '#7e8a92', roughness: 0.35, metalness: 0.8, side: T.DoubleSide })),
          0.1,
          1,
          16,
        );
      strip(
        q.s - 1,
        q.s + 1,
        -w,
        w,
        (k.tie ||= new T.MeshStandardMaterial({
          alphaTest: 0.5,
          roughness: 0.95,
          side: T.DoubleSide,
          map: (t => {
            t.repeat.set(27, 1);
            return t;
          })(
            paper(64, 8, (x, W, H) => {
              x.fillStyle = '#4a3527';
              x.fillRect(0, 0, 24, H);
            }),
          ),
        })),
        0.06,
        1,
        16,
      );
      movers.push({ q, m: t, k: 'train', dir, low, tilt, base: G(q.s, 0), glow: t });
    }
  }
  return movers;
}
export function move(c, ground, t, dt, clock, at, eye, snd, me) {
  // everything that moves, drawn where course.js says it is
  if (!kit) return;
  const k = kit,
    L = c.land;
  if (L === 2) {
    k.lavaT.offset.y -= dt * 0.02;
    k.lavaT.offset.x = 0.04 * Math.sin(t * 0.3);
    k.ash.emissiveIntensity = 2.3 + 0.7 * Math.sin(t * 1.4);
  }
  if (L === 3) k.aurora.uniforms.t.value = t;
  if (c.far) {
    c.far.position.set(eye[0], eye[1] - (L === 2 ? 14 : 30), eye[2] + (L === 2 ? 285 : 0));
    if (L === 2) {
      const n = dt * 9;
      if (Math.random() < n)
        puff(
          eye[0] + rn() * 60,
          eye[1] + Math.random() * 14,
          eye[2] + 10 + Math.random() * 50,
          rn() * 2,
          1 + Math.random() * 2,
          rn() * 2,
          0.07 + Math.random() * 0.08,
          2.4,
          EMBER,
          -0.4,
        );
    }
  }
  for (const o of c.movers) {
    const q = o.q,
      d = q.s - at,
      on = d > -14 && d < (o.k === 'train' ? 190 : 125);
    o.m.visible = on;
    if (o.t) o.t.visible = on;
    if (o.rope) o.rope.visible = on;
    if (!on) continue;
    if (o.k === 'vent') {
      const up = K.venting(q, clock),
        n = up ? 70 : 6;
      for (let i = 0; i < 4; i++)
        if (Math.random() < (dt * n) / 2 && d < 70)
          puff(
            o.m.position.x + rn() * 0.8,
            o.y + 0.4,
            o.m.position.z + rn() * 0.8,
            rn() * 1.4,
            up ? 7 + Math.random() * 6 : 1.5,
            rn() * 1.4,
            up ? 0.42 : 0.22,
            0.8,
            STEAM,
            up ? 3 : 0,
          );
    }
    if (o.k === 'roll') {
      const x = K.rollX(q, clock),
        v = q.amp * q.w * Math.cos(clock * q.w + q.p),
        p = ground(q.s, x, q.hang ? 1.05 + (0.5 * Math.abs(x)) / q.amp : q.r * 0.93);
      if (q.gone) {
        o.m.visible = false;
        continue;
      }
      o.m.position.set(p.x, p.y, p.z);
      if (q.hang) {
        const y = 10;
        o.rope.position.set(p.x, p.y, p.z);
        const c0 = ground(q.s, 0);
        e.set(c0.x - p.x, c0.y + y - p.y, c0.z - p.z);
        const l = e.length();
        o.rope.scale.y = l;
        o.rope.quaternion.setFromUnitVectors(UP, e.divideScalar(l));
        o.m.rotation.y += dt;
      } else {
        o.a = (o.a || 0) - (v * dt) / q.r;
        e.set(Math.sin(p.h), 0, Math.cos(p.h));
        o.m.quaternion.setFromAxisAngle(e, -o.a);
        if (L !== 3 && Math.abs(v) > 2 && d < 70 && Math.random() < dt * 30)
          puff(p.x + rn(), p.y - q.r * 0.8, p.z + rn(), rn() * 2, 1 + Math.random() * 2, rn() * 2, 0.22, 0.5);
      }
    }
    if (o.k === 'fall') {
      const f = K.fallIn(q, clock),
        p = o.o,
        u = clamp(1 - f / 1.5);
      o.t.scale.setScalar(q.r * 2.3 * (1.5 - 0.5 * u));
      o.t.material.opacity = u > 0 ? 0.25 + 0.65 * u : 0;
      o.t.visible = u > 0;
      const h = f < 0.55 ? 30 * f * f + 9 * f : L === 1 ? 14 : 40;
      o.m.visible = f < 0.55 || (L === 1 && f < 1.5);
      o.m.position.set(p.x + (L === 1 && f >= 0.55 ? rn() * 0.06 : 0), p.y + Math.min(h, L === 1 ? 9.6 : 99), p.z);
      if (L === 2) {
        o.m.rotation.set(t * 5, t * 3, 0);
        if (o.m.visible)
          for (let i = 0; i < 2; i++)
            if (Math.random() < dt * 60) puff(p.x + rn() * 0.7, p.y + h + 0.7, p.z + rn() * 0.7, rn(), 2, rn(), 0.3, 0.5, FIRE, 0);
      }
      if (o.f !== undefined && f > o.f + 1) {
        for (let i = 0; i < 22; i++)
          puff(p.x + rn(), p.y + 0.3, p.z + rn(), rn() * 9, 2 + Math.random() * 6, rn() * 9, 0.22, 0.8, L === 2 && i % 2 ? FIRE : undefined);
        if (Math.abs(d) < 34) {
          view.shake = Math.max(view.shake, 0.1);
          snd.thud(4);
        }
      }
      o.f = f;
    }
    if (o.k === 'train') {
      const n = K.trainX(q, clock) * q.dir - 3.9,
        b = o.base,
        near = n > -40 && n < 45;
      o.m.visible = near;
      if (near) {
        o.m.position.set(b.x + o.dir.x * n, b.y + 0.12 + n * o.tilt, b.z + o.dir.z * n);
        o.m.rotation.set(-Math.atan(o.tilt), Math.atan2(o.dir.x, o.dir.z), 0, 'YXZ');
        if (d > 0 && d < 90 && Math.random() < dt * 22 && Math.abs(n) < 12)
          puff(o.m.position.x + o.dir.x * 2.7, o.m.position.y + 3.8, o.m.position.z + o.dir.z * 2.7, rn(), 4, rn(), 0.6, 1.6, undefined, -0.6);
        if (!o.hoot && d > 0 && d < 95) {
          o.hoot = 1;
          snd.train();
        }
      } else if (n < -40) o.hoot = 0;
    }
  }
}
const e = V(0, 0, 0),
  UP = V(0, 1, 0),
  STEAM = C('#e9e4e2'),
  EMBER = C('#ff8a2a'),
  FIRE = C('#ff7a1e');
export const billows = n => {
  const k = make(),
    im = new T.InstancedMesh(k.bigG, k.cloud, n);
  im.frustumCulled = false;
  im.castShadow = false;
  return im;
};

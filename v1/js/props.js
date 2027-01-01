// Everything Penguin Party puts on the ice besides the penguins: the walrus, the whale, the shark, eggs, chicks,
// anvils, boots and one very nervous herring. Built from painted shapes, one or two draws each.
import * as T from 'three';
import { madeOf } from './look.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const paint = (g, c) => {
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute('uv');
  const p = g.attributes.position,
    a = new Float32Array(p.count * 3),
    q = new T.Color();
  if (typeof c !== 'function') q.set(c);
  for (let i = 0; i < p.count; i++) {
    if (typeof c === 'function') c(q, p.getX(i), p.getY(i), p.getZ(i));
    q.toArray(a, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
};
const ball = (c, x, y, z, a, b = a, d = a, rx = 0, rz = 0, n = 26) =>
  paint(new T.SphereGeometry(1, n, (n * 0.75) | 0).scale(a, b, d).rotateX(rx).rotateZ(rz).translate(x, y, z), c);
const cone = (c, x, y, z, r, h, rx = 0, rz = 0, n = 10) => paint(new T.ConeGeometry(r, h, n).rotateX(rx).rotateZ(rz).translate(x, y, z), c);
const tube = (c, x, y, z, r1, r2, h, rx = 0, rz = 0, n = 20) =>
  paint(new T.CylinderGeometry(r1, r2, h, n).rotateX(rx).rotateZ(rz).translate(x, y, z), c);
const wet = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.3 }),
  dry = madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })),
  iron = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.3 }),
  gold = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.35, emissive: '#c26a00', emissiveIntensity: 0.35 }),
  hotM = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, emissive: '#ff2408', emissiveIntensity: 0 });
export const propMats = () => [wet, dry, iron, gold, hotM];
const G = {};
const geo = (id, f) => (G[id] ||= mergeGeometries(f()));
const mesh = (id, f, m = wet) => {
  const x = new T.Mesh(geo(id, f), m);
  x.castShadow = true;
  return x;
};
const mix = (q, a, b, k) => q.set(a).lerp(new T.Color(b), Math.min(1, Math.max(0, k)));

const fishy = (top, low, fin) => () => {
  const b = new T.SphereGeometry(0.42, 26, 18).scale(0.52, 0.72, 1.25),
    p = b.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i),
      k = z < 0 ? 1 + z * 0.95 : 1;
    p.setX(i, p.getX(i) * k);
    p.setY(i, p.getY(i) * k);
  }
  b.computeVertexNormals();
  const tail = s => {
    const q = new T.Shape();
    q.moveTo(0, 0);
    q.quadraticCurveTo(0.12, 0.3, 0.36, 0.36);
    q.quadraticCurveTo(0.24, 0, 0.36, -0.36);
    q.quadraticCurveTo(0.12, -0.3, 0, 0);
    return new T.ExtrudeGeometry(q, { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 })
      .translate(0, 0, -0.015)
      .scale(s, s, 1)
      .rotateY(Math.PI / 2);
  };
  return [
    paint(b, (q, x, y, z) => {
      mix(q, top, low, 0.5 - y * 2.4 + 0.14 * Math.sin(z * 26) * Math.sin(y * 26));
    }),
    paint(tail(1).translate(0, 0, -0.4), fin),
    paint(tail(0.5).rotateX(-1.2).translate(0, 0.25, 0.08), fin),
    ...[-1, 1].flatMap(d => [ball('#ffffff', d * 0.17, 0.09, 0.33, 0.075, 0.08, 0.06), ball('#0d1418', d * 0.215, 0.1, 0.355, 0.038, 0.044, 0.035)]),
    ball('#5b1a16', 0, -0.07, 0.5, 0.07, 0.035, 0.04),
  ];
};
export const herring = (k = 0) =>
  k ? mesh('gold', fishy('#ffd23a', '#ff9a12', '#ffb51f'), gold) : mesh('fish', fishy('#3f78bd', '#eaf3f8', '#2f5f9d'));
export function hotHerring() {
  // a herring with a fuse for a tail
  const g = new T.Group(),
    b = mesh('hot', fishy('#e23a22', '#ffb24a', '#a81e12'), hotM);
  g.add(b);
  const fz = mesh('fuse', () => [tube('#d9c39a', 0, 0.42, -0.05, 0.028, 0.028, 0.34, -0.35), ball('#8a7a58', 0, 0.27, 0, 0.07, 0.04, 0.07)], dry);
  g.add(fz);
  g.glow = v => {
    hotM.emissiveIntensity = v;
  };
  return g;
}
export const anvil = () =>
  mesh(
    'anvil',
    () => [
      paint(new T.BoxGeometry(0.62, 0.2, 0.4).translate(0, 0.1, 0), '#66717d'),
      paint(
        new T.CylinderGeometry(0.13, 0.24, 0.26, 4)
          .rotateY(Math.PI / 4)
          .scale(1.2, 1, 0.9)
          .translate(0, 0.32, 0),
        '#6f7b88',
      ),
      paint(new T.BoxGeometry(0.86, 0.26, 0.4).translate(0.02, 0.58, 0), '#8b97a4'),
      cone('#8b97a4', -0.62, 0.6, 0, 0.15, 0.5, 0, Math.PI / 2, 14),
    ],
    iron,
  );
export const boot = () =>
  mesh(
    'boot',
    () => {
      const S = new T.Shape();
      S.moveTo(-0.2, 0.06);
      S.lineTo(-0.2, 0.86);
      S.lineTo(0.16, 0.86);
      S.lineTo(0.17, 0.46);
      S.quadraticCurveTo(0.26, 0.36, 0.44, 0.34);
      S.quadraticCurveTo(0.6, 0.28, 0.56, 0.06);
      S.closePath();
      return [
        paint(
          new T.ExtrudeGeometry(S, { depth: 0.2, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4 }).translate(0, 0, -0.1),
          (q, x, y) => q.set(y > 0.78 ? '#caa06a' : Math.abs(y - 0.5) < 0.03 ? '#3a2214' : '#7a4a2a'),
        ),
        paint(new T.BoxGeometry(0.9, 0.1, 0.36).translate(0.17, 0, 0), '#1f1510'),
      ];
    },
    dry,
  );
export const egg = () =>
  mesh('egg', () => {
    const g = new T.SphereGeometry(0.27, 30, 22),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      p.setY(i, y * 1.24);
      const k = 1 - 0.16 * Math.max(0, y / 0.27);
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return [
      paint(g, (q, x, y, z) => {
        mix(q, '#ffdf9c', '#b9773a', Math.sin(x * 39 + 2) * Math.sin(y * 33) * Math.sin(z * 36 + 1) > 0.42 ? 1 : 0);
      }),
    ];
  });
export const shells = () =>
  [0, 1, 2, 3].map(i => mesh('shell' + i, () => [paint(new T.SphereGeometry(0.26, 8, 4, i * 1.57, 1.4, 0.5, 1.3), '#ffdf9c')], dry));
export function chick() {
  // small, furious, and faster than it looks
  const g = new T.Group(),
    b = mesh(
      'chick',
      () => [
        ball((q, x, y) => mix(q, '#b8c3cc', '#eef3f6', y * 2.4 - 0.3 + 0.2 * Math.sin(x * 60)), 0, 0.3, 0, 0.27, 0.29, 0.26),
        ball('#1a2027', 0, 0.62, 0.01, 0.2, 0.19, 0.19),
        ...[-1, 1].flatMap(s => [
          ball('#f4f7f8', s * 0.085, 0.62, 0.1, 0.105, 0.11, 0.1),
          ball('#0d1115', s * 0.085, 0.64, 0.19, 0.032, 0.042, 0.022),
          paint(new T.CapsuleGeometry(0.014, 0.08, 3, 8).rotateZ(Math.PI / 2 - s * 0.55).translate(s * 0.085, 0.72, 0.175), '#0d1115'),
          ball('#8f9ba5', s * 0.27, 0.3, 0, 0.05, 0.15, 0.09, 0, s * 0.35),
        ]),
        cone('#f2a13a', 0, 0.57, 0.24, 0.045, 0.11, Math.PI / 2),
      ],
      dry,
    );
  g.b = b;
  g.add(b);
  g.f = [-1, 1].map(s => {
    const f = mesh('chf', () => [ball('#f2a13a', 0, 0.03, 0.05, 0.07, 0.035, 0.12)], dry);
    f.position.x = s * 0.11;
    g.add(f);
    return f;
  });
  return g;
}
// ---- the walrus ----------------------------------------------------------------------
export function walrus(guard) {
  const g = new T.Group(),
    hide = (q, x, y, z) => {
      mix(q, '#8a5a45', '#c08f74', 0.35 + 0.28 * Math.sin(y * 9 + x * 2) * Math.sin(x * 7 + z * 5) + z * 0.16);
    },
    W = '#fff7e4';
  const body = mesh('wbody', () => [
    ball(hide, 0, 1.15, 0, 1.35, 1.5, 1.15),
    ball(hide, 0, 0.5, -0.35, 1.5, 0.62, 1.5),
    ball(hide, 0, 0.28, -1.75, 0.6, 0.22, 0.8),
    ...[-1, 1].flatMap(s => [
      ball('#75483a', s * 0.55, 0.16, -2.3, 0.5, 0.1, 0.38, 0, 0),
      ball('#7d4e3e', s * 1.28, 0.55, 0.7, 0.28, 0.16, 0.75, 0.5, s * 0.25),
    ]),
    ...[0, 1, 2].map(i =>
      paint(
        new T.TorusGeometry(1.02 - i * 0.1, 0.07, 8, 40)
          .rotateX(Math.PI / 2 + 0.12)
          .scale(1.05, 1, 0.95)
          .translate(0, 1.72 + i * 0.22, 0.08),
        '#9c6b55',
      ),
    ),
  ]);
  g.add(body);
  const head = new T.Group(),
    hm = mesh('whead', () => [
      ball(hide, 0, 0, 0, 0.82, 0.78, 0.76),
      ...[-1, 1].flatMap(s => [
        ball((q, x, y) => mix(q, '#d8ab90', '#e8c4aa', y + 0.6), s * 0.27, -0.2, 0.62, 0.38, 0.32, 0.36),
        ball('#ffffff', s * 0.33, 0.27, 0.58, 0.16, 0.17, 0.12),
        ball('#15100d', s * 0.3, 0.27, 0.685, 0.075, 0.09, 0.045),
        paint(new T.CapsuleGeometry(0.045, 0.26, 4, 10).rotateZ(Math.PI / 2 + s * 0.32).translate(s * 0.33, 0.47, 0.64), '#4a2a1e'),
        cone(W, s * 0.23, -0.92, 0.96, 0.115, 1.25, Math.PI - 0.12, s * -0.06, 16),
        ...Array.from({ length: 7 }, (_, i) =>
          ball('#6b4030', s * (0.2 + (i % 3) * 0.13), -0.14 - ((i / 3) | 0) * 0.1, 0.93 - (i % 3) * 0.07, 0.018),
        ),
      ]),
      ball('#3a2019', 0, 0.03, 0.93, 0.15, 0.1, 0.09),
    ]);
  head.add(hm);
  head.position.set(0, 2.62, 0.25);
  g.add(head);
  g.head = head;
  const jaw = mesh('wjaw', () => [ball('#5a1f1f', 0, 0, 0, 0.24, 0.16, 0.22), ball('#e0707a', 0, -0.05, 0.05, 0.15, 0.07, 0.16)]);
  jaw.position.set(0, -0.48, 0.55);
  head.add(jaw);
  g.jaw = jaw;
  g.arm = new T.Group();
  g.arm.position.set(1.15, 1.35, 0.35);
  g.arm.add(mesh('warm', () => [ball(hide, 0.55, 0, 0, 0.75, 0.24, 0.34), ball('#75483a', 1.2, 0, 0.05, 0.42, 0.14, 0.42)]));
  g.add(g.arm);
  if (guard) {
    const N = '#1f3a63';
    head.add(
      mesh('wcap', () => [
        tube(N, 0, 0.72, -0.02, 0.66, 0.72, 0.3, 0.02, 0, 32),
        ball(N, 0, 0.9, -0.05, 0.86, 0.2, 0.82),
        tube('#d9a441', 0, 0.62, 0, 0.735, 0.735, 0.07, 0.02, 0, 32),
        ball('#11161d', 0, 0.6, 0.62, 0.5, 0.05, 0.34),
        ball('#ffd76a', 0, 0.84, 0.7, 0.13, 0.13, 0.05),
      ]),
    );
    g.add(
      mesh('wtie', () => [
        ball('#1f3a63', 0, 1.92, 1.02, 0.2, 0.12, 0.1),
        ball('#1f3a63', 0, 1.5, 1.2, 0.17, 0.42, 0.07),
        ball('#ffd76a', -0.62, 1.72, 0.98, 0.15, 0.17, 0.05),
      ]),
    );
    const f = mesh('wtorch', () => [
      tube('#2a2f36', 0, 0, 0.1, 0.13, 0.13, 0.7, Math.PI / 2),
      tube('#3a4049', 0, 0, 0.56, 0.24, 0.15, 0.26, Math.PI / 2),
      tube('#fff6cf', 0, 0, 0.7, 0.2, 0.2, 0.03, Math.PI / 2),
    ]);
    f.position.set(-1.35, 1.25, 1.15);
    g.add(f);
  }
  return g;
}
// ---- the shark: jaws, mostly ------------------------------------------------------------
export function shark() {
  const g = new T.Group(),
    skin = (q, x, y, z) => mix(q, '#5d7384', '#8fa5b4', 0.5 + 0.3 * y + 0.1 * Math.sin(z * 9)),
    teeth = (n, y, dir) =>
      Array.from({ length: n }, (_, i) => {
        const a = Math.PI * (0.04 + (0.92 * i) / (n - 1));
        return cone('#ffffff', Math.cos(a) * 0.82, y, Math.sin(a) * 1.02, 0.1, 0.32, dir > 0 ? 0 : Math.PI, 0, 4);
      });
  const up = new T.Group(),
    a = mesh('sh1', () => [
      paint(new T.SphereGeometry(1, 34, 18, 0, 6.2832, 0, 1.5708).scale(1, 0.82, 1.32), skin),
      paint(
        new T.CircleGeometry(0.95, 34)
          .scale(1, 1.25, 1)
          .rotateX(Math.PI / 2)
          .translate(0, 0.01, 0),
        '#8a1f2d',
      ),
      ...teeth(11, -0.13, -1),
      ...[-1, 1].flatMap(s => [
        ball('#ffffff', s * 0.62, 0.5, 0.62, 0.16, 0.17, 0.12),
        ball('#0b1115', s * 0.67, 0.5, 0.72, 0.075, 0.1, 0.05),
        paint(new T.CapsuleGeometry(0.05, 0.26, 4, 8).rotateZ(Math.PI / 2 - s * 0.5).translate(s * 0.62, 0.7, 0.68), '#40525f'),
        ball('#22303a', s * 0.16, 0.5, 1.12, 0.04),
      ]),
    ]);
  const low = mesh('sh2', () => [
    paint(new T.SphereGeometry(1, 34, 18, 0, 6.2832, 1.5708, 1.5708).scale(0.98, 1.1, 1.26), '#e8eef1'),
    paint(
      new T.CircleGeometry(0.94, 34)
        .scale(1, 1.2, 1)
        .rotateX(-Math.PI / 2)
        .translate(0, -0.01, 0),
      '#b03243',
    ),
    ball('#e8808e', 0, 0.03, 0.25, 0.42, 0.12, 0.6),
    ...teeth(11, 0.13, 1),
  ]);
  a.position.z = 0.9;
  up.position.z = -0.9;
  up.add(a);
  g.add(low, up);
  g.open = v => {
    up.rotation.x = -v;
  };
  return g;
}
// ---- marks on the ice ------------------------------------------------------------------
const deco = (o = {}) => new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide, ...o });
export const disc = (c, op) => {
  const m = new T.Mesh((G.disc ||= new T.CircleGeometry(1, 56).rotateX(-Math.PI / 2)), deco({ color: c, opacity: op }));
  m.renderOrder = 2;
  m.position.y = 0.016;
  return m;
};
export const hoop = (c, w = 0.07, op = 1) => {
  const m = new T.Mesh(new T.RingGeometry(1 - w, 1, 64).rotateX(-Math.PI / 2), deco({ color: c, opacity: op }));
  m.renderOrder = 3;
  m.position.y = 0.02;
  m.own = 1;
  return m;
};
export function allBut(R, x, z, r, c, op) {
  const s = new T.Shape();
  s.absarc(0, 0, R, 0, 6.2832);
  const h = new T.Path();
  h.absarc(x, -z, r, 0, 6.2832, true);
  s.holes.push(h);
  const m = new T.Mesh(new T.ShapeGeometry(s, 48).rotateX(-Math.PI / 2), deco({ color: c, opacity: op }));
  m.renderOrder = 2;
  m.position.y = 0.016;
  m.own = 1;
  return m;
}
export function strip(w, d, c, op = 1) {
  const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), typeof c === 'string' ? deco({ color: c, opacity: op }) : deco({ map: c }));
  m.position.y = 0.016;
  m.renderOrder = 1;
  m.own = 1;
  return m;
}
export function checks() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const x = c.getContext('2d');
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 2; j++) {
      x.fillStyle = (i + j) % 2 ? '#14202a' : '#ffffff';
      x.fillRect(i * 16, j * 16, 16, 16);
    }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.magFilter = T.NearestFilter;
  return t;
}
export function rope(L) {
  const c = new T.CatmullRomCurve3([new T.Vector3(0, 0, -L / 2), new T.Vector3(0, 0, 0), new T.Vector3(0, 0, L / 2)]),
    g = paint(new T.TubeGeometry(c, 60, 0.055, 8), (q, x, y, z) => {
      mix(q, '#c9973f', '#8f6424', Math.sin(z * 34 + Math.atan2(y, x)) > 0.25 ? 1 : 0);
    }),
    m = new T.Mesh(g, dry),
    f = new T.Mesh(paint(new T.BoxGeometry(0.5, 0.02, 0.3).translate(0.28, 0, 0), '#e8302a'), dry);
  m.castShadow = true;
  m.add(f);
  m.own = 1;
  return m;
}

export const butter = k => {
  const g = new T.Group(),
    m = disc('#ffd54a', 0.78);
  m.scale.setScalar(k);
  m.position.y = 0.012;
  const b = new T.Mesh(
    geo('butter', () => [paint(new T.BoxGeometry(0.5, 0.2, 0.34, 2, 2, 2).translate(0, 0.1, 0), (q, x, y) => mix(q, '#ffd23a', '#fff1a8', y * 5))]),
    wet,
  );
  b.castShadow = true;
  b.rotation.y = k * 9;
  g.add(m, b);
  g.pat = b;
  return g;
};
export const net = () => {
  const m = mesh(
    'net',
    () => [
      paint(new T.TorusGeometry(0.72, 0.05, 8, 30).rotateX(Math.PI / 2), '#e8413c'),
      tube('#a87b48', 0, -0.55, 0.5, 0.045, 0.045, 1.3, 0.5),
      ...Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * 6.283;
        return paint(new T.CylinderGeometry(0.013, 0.013, 0.62, 4).translate(0, 0.3, 0).rotateX(0.95).translate(0, 0, -0.7).rotateY(a), '#f4efe2');
      }),
      ...[0.5, 0.28].map((r, i) => paint(new T.TorusGeometry(r, 0.013, 4, 24).rotateX(Math.PI / 2).translate(0, 0.14 + i * 0.14, 0), '#f4efe2')),
    ],
    dry,
  );
  return m;
};
const wingM = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: T.DoubleSide });
export function gull() {
  const g = new T.Group(),
    b = mesh('gull', () => [
      ball((q, x, y) => mix(q, '#ffffff', '#dfe6ea', -y * 3), 0, 0, 0, 0.3, 0.28, 0.62),
      ball('#ffffff', 0, 0.2, 0.56, 0.23, 0.22, 0.24),
      cone('#ffb52b', 0, 0.16, 0.9, 0.075, 0.42, Math.PI / 2),
      ball('#e8413c', 0, 0.1, 0.98, 0.035),
      ...[-1, 1].flatMap(s => [
        ball('#ffffff', s * 0.13, 0.26, 0.7, 0.07, 0.075, 0.06),
        ball('#0d1114', s * 0.155, 0.26, 0.745, 0.034, 0.04, 0.03),
        paint(new T.CapsuleGeometry(0.018, 0.1, 3, 8).rotateZ(Math.PI / 2 - s * 0.6).translate(s * 0.13, 0.36, 0.72), '#3a434b'),
        tube('#ffb52b', s * 0.12, -0.34, -0.1, 0.025, 0.025, 0.3),
      ]),
      paint(
        new T.ConeGeometry(0.26, 0.5, 3)
          .rotateX(-Math.PI / 2)
          .scale(1.2, 0.3, 1)
          .translate(0, 0.02, -0.75),
        '#e6ecef',
      ),
    ]);
  g.add(b);
  g.w = [-1, 1].map(s => {
    const w = mesh(
      'gwing' + s,
      () => {
        const S = new T.Shape();
        S.moveTo(0, 0.3);
        S.quadraticCurveTo(0.7, 0.5, 1.75, -0.1);
        S.quadraticCurveTo(0.9, -0.12, 0, -0.32);
        return [
          paint(
            new T.ExtrudeGeometry(S, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 2 })
              .rotateX(Math.PI / 2)
              .scale(s, 1, 1),
            (q, x) => mix(q, '#b9c5ce', '#22282e', Math.abs(x) * 2.4 - 3.1),
          ),
        ];
      },
      wingM,
    );
    w.position.set(s * 0.2, 0.1, 0.05);
    g.add(w);
    return w;
  });
  return g;
}
export const seat = () => {
  const g = new T.CylinderGeometry(0.62, 0.48, 0.34, 9, 1),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 1 + 0.1 * Math.sin(i * 7.1);
    p.setX(i, p.getX(i) * k);
    p.setZ(i, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  const m = new T.Mesh((G.seat ||= paint(g, (q, x, y) => mix(q, '#5fb4c6', '#f7fcff', y * 4 + 0.4))), dry);
  m.castShadow = m.receiveShadow = true;
  return m;
};
// ---- for the second box of games ---------------------------------------------------------------
const boxy = (c, w, h, d, x, y, z, r = 0.08, rx = 0, rz = 0) => {
  const s = new T.Shape(),
    a = w / 2 - r,
    b = h / 2 - r;
  s.absarc(a, b, r, 0, Math.PI / 2);
  s.absarc(-a, b, r, Math.PI / 2, Math.PI);
  s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5);
  s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
  return paint(
    new T.ExtrudeGeometry(s, {
      depth: Math.max(0.01, d - r),
      bevelEnabled: true,
      bevelSize: r * 0.5,
      bevelThickness: r * 0.5,
      bevelSegments: 2,
      curveSegments: 5,
    })
      .translate(0, 0, -(d - r) / 2)
      .rotateX(rx)
      .rotateZ(rz)
      .translate(x, y, z),
    c,
  );
};
// The ice machine: an angry face on the front, and a seat for one very smug penguin. It drives towards +z.
export function zamboni(colour) {
  const g = new T.Group(),
    body = new T.Group();
  g.add(body);
  body.add(
    mesh('zam', () => [
      boxy('#f3f6f7', 1.75, 0.95, 2.1, 0, 0.98, 0.35, 0.16),
      boxy('#dfe6ea', 1.55, 0.35, 1.3, 0, 1.6, 0.6, 0.12),
      boxy('#2c3640', 1.62, 0.3, 2.9, 0, 0.42, 0, 0.08),
      boxy('#f3f6f7', 1.5, 0.5, 0.75, 0, 0.8, -1.05, 0.12),
      boxy('#3a4652', 0.85, 0.7, 0.16, 0, 1.45, -1.32, 0.07, -0.12),
      tube('#39434d', 0.68, 1.95, -0.3, 0.07, 0.07, 1.1),
      tube('#1d242b', 0.68, 2.5, -0.3, 0.1, 0.1, 0.08),
      tube('#39434d', 0, 1.62, -0.28, 0.035, 0.035, 0.6, 0.6),
      paint(new T.TorusGeometry(0.24, 0.035, 8, 24).rotateX(-0.95).translate(0, 1.86, -0.42), '#1d242b'),
      boxy('#c9d3d9', 1.95, 0.42, 0.55, 0, 0.36, -1.62, 0.08),
      ...[-1, 1].flatMap(s => [
        ball('#ffffff', s * 0.42, 1.18, 1.42, 0.27, 0.29, 0.13),
        ball('#12181d', s * 0.36, 1.14, 1.53, 0.12, 0.14, 0.06),
        paint(new T.CapsuleGeometry(0.055, 0.42, 4, 8).rotateZ(Math.PI / 2 + s * 0.42).translate(s * 0.42, 1.5, 1.47), '#1d242b'),
        ball('#ffe9a0', s * 0.7, 0.72, 1.42, 0.12, 0.12, 0.07),
      ]),
      ...[-3, -2, -1, 0, 1, 2, 3].map(i => cone('#ffffff', i * 0.2, 0.86, 1.47, 0.09, 0.26, Math.PI, 0, 4)),
    ]),
  );
  const stripe = new T.Mesh(
    (G.zstripe ||= mergeGeometries([
      boxy('#ffffff', 1.94, 0.34, 2.02, 0, 0.92, 0.32, 0.06),
      boxy('#ffffff', 1.4, 0.1, 1.15, 0, 1.86, 0.6, 0.04),
      boxy('#ffffff', 1.62, 0.2, 0.6, 0, 0.92, -1.06, 0.06),
    ])),
    new T.MeshPhysicalMaterial({ color: colour, roughness: 0.3, clearcoat: 0.8 }),
  );
  stripe.castShadow = true;
  body.add(stripe);
  g.jaw = new T.Group();
  g.jaw.position.set(0, 0.52, 1.2);
  g.jaw.add(
    mesh('zjaw', () => [
      boxy('#39434d', 1.7, 0.26, 0.75, 0, -0.08, 0.3, 0.08),
      boxy('#a32430', 1.4, 0.05, 0.6, 0, 0.07, 0.28, 0.02),
      ...[-3, -2, -1, 0, 1, 2, 3].map(i => cone('#ffffff', i * 0.21, 0.17, 0.56, 0.09, 0.24, 0, 0, 4)),
    ]),
  );
  body.add(g.jaw);
  g.wheels = [
    [-0.82, 0.95],
    [0.82, 0.95],
    [-0.82, -0.85],
    [0.82, -0.85],
  ].map(([x, z]) => {
    const w = mesh(
      'zwheel',
      () => [
        tube('#1b2026', 0, 0, 0, 0.36, 0.36, 0.26, 0, Math.PI / 2, 24),
        tube('#c9d3d9', 0, 0, 0, 0.17, 0.17, 0.29, 0, Math.PI / 2, 14),
        ...[0, 1, 2, 3, 4, 5].map(i => paint(new T.BoxGeometry(0.28, 0.07, 0.07).translate(0, 0.35, 0).rotateX((i * Math.PI) / 3), '#2c343c')),
      ],
      dry,
    );
    w.position.set(x, 0.37, z);
    g.add(w);
    return w;
  });
  g.lamp = new T.Mesh((G.zlamp ||= new T.SphereGeometry(0.12, 14, 10)), new T.MeshBasicMaterial({ color: '#ffb000', toneMapped: false }));
  g.lamp.position.set(-0.6, 1.9, 0.5);
  body.add(g.lamp);
  g.body = body;
  return g;
}
export function puckFish() {
  // a fish frozen in a puck of ice
  const g = new T.Group(),
    f = herring();
  f.scale.setScalar(0.5);
  f.rotation.z = Math.PI / 2;
  g.add(f);
  const i = new T.Mesh((G.puck ||= new T.CylinderGeometry(0.46, 0.48, 0.36, 28)), icy);
  i.castShadow = true;
  i.renderOrder = 4;
  const rim = mesh('prim', () => [
    paint(new T.TorusGeometry(0.46, 0.028, 8, 36).rotateX(Math.PI / 2).translate(0, 0.17, 0), '#ffffff'),
    paint(new T.TorusGeometry(0.48, 0.028, 8, 36).rotateX(Math.PI / 2).translate(0, -0.17, 0), '#cfeaf5'),
  ]);
  g.add(i, rim);
  return g;
}
const icy = new T.MeshPhysicalMaterial({ color: '#aee3fb', roughness: 0.06, transparent: true, opacity: 0.45, clearcoat: 1, depthWrite: false });
export function goalNet(c) {
  // stands with its mouth towards -z
  const g = new T.Group(),
    w = 1.42,
    h = 1.15,
    post = new T.Mesh(
      mergeGeometries([
        new T.CylinderGeometry(0.075, 0.075, h, 14).translate(-w, h / 2, 0),
        new T.CylinderGeometry(0.075, 0.075, h, 14).translate(w, h / 2, 0),
        new T.CylinderGeometry(0.075, 0.075, w * 2 + 0.15, 14).rotateZ(Math.PI / 2).translate(0, h, 0),
      ]),
      new T.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.8 }),
    );
  post.castShadow = true;
  const L = [];
  for (let i = 0; i <= 14; i++) {
    const x = -w + (i / 14) * w * 2;
    L.push([x, h, 0, x * 0.92, h * 0.72, 0.6], [x * 0.92, h * 0.72, 0.6, x * 0.9, 0, 0.85]);
  }
  for (let j = 0; j <= 7; j++) {
    const u = j / 7,
      y = h * (1 - u) * (1 - 0.2 * u),
      z = 0.6 * Math.min(1, u * 2.2) + 0.25 * u;
    L.push([-w * 0.92, y, z, w * 0.92, y, z], [-w, y, 0, -w * 0.92, y, z], [w, y, 0, w * 0.92, y, z]);
  }
  const b = new T.BufferGeometry();
  b.setAttribute('position', new T.Float32BufferAttribute(L.flat(), 3));
  const net = new T.LineSegments(b, new T.LineBasicMaterial({ color: '#f4f8fa', transparent: true, opacity: 0.85 }));
  net.own = post.own = 1;
  g.add(post, net);
  g.net = net;
  return g;
}
export function pennant(c) {
  const m = new T.Mesh((G.penn ||= new T.OctahedronGeometry(0.17).scale(1, 1.35, 1)), new T.MeshBasicMaterial({ color: c, toneMapped: false }));
  return m;
}
// A fish for when there are dozens: a tenth of the triangles.
const lowG = k => () => {
  const [top, low, fin] = k ? ['#ffd23a', '#ff9a12', '#ffb51f'] : ['#3f78bd', '#eaf3f8', '#2f5f9d'],
    b = new T.SphereGeometry(0.42, 12, 8).scale(0.52, 0.72, 1.25),
    p = b.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i),
      q = z < 0 ? 1 + z * 0.95 : 1;
    p.setX(i, p.getX(i) * q);
    p.setY(i, p.getY(i) * q);
  }
  b.computeVertexNormals();
  const t = new T.Shape();
  t.moveTo(0, 0);
  t.lineTo(0.34, 0.36);
  t.lineTo(0.26, 0);
  t.lineTo(0.34, -0.36);
  t.closePath();
  return [
    paint(b, (q, x, y) => mix(q, top, low, 0.5 - y * 2.4)),
    paint(new T.ExtrudeGeometry(t, { depth: 0.05, bevelEnabled: false }).translate(0, 0, -0.025).rotateY(Math.PI / 2).translate(0, 0, -0.4), fin),
    ...[-1, 1].flatMap(d => [ball('#ffffff', d * 0.17, 0.09, 0.33, 0.075, 0.08, 0.06, 0, 0, 7), ball('#0d1418', d * 0.215, 0.1, 0.355, 0.038, 0.044, 0.035, 0, 0, 5)]),
  ];
};
export const lowFish = (k = 0) => (k ? mesh('lgold', lowG(1), gold) : mesh('lfish', lowG(0)));
export function fishPile() {
  const g = new T.Group();
  let s = 5;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) {
    const f = lowFish(i % 9 === 4 ? 1 : 0),
      a = r() * 6.283,
      l = i < 26 ? 0 : i < 39 ? 1 : 2,
      d = [1.45, 0.9, 0.35][l] * Math.sqrt(r());
    f.position.set(Math.cos(a) * d * 1.35, 0.14 + l * 0.24, Math.sin(a) * d * 0.62);
    f.rotation.set((r() - 0.5) * 0.4, r() * 6.283, Math.PI / 2 + (r() - 0.5) * 0.5);
    f.r0 = f.rotation.z;
    f.scale.setScalar(0.5);
    g.add(f);
  }
  return g;
}
export function armful() {
  // what one penguin has got away with so far, stacked on its head
  const g = new T.Group();
  for (let i = 0; i < 14; i++) {
    const f = lowFish(i % 7 === 6 ? 1 : 0);
    f.scale.setScalar(0.36);
    f.position.set(0.05 * Math.sin(i * 2.4), 0.1 + i * 0.15, 0.04 * Math.cos(i * 1.7));
    f.rotation.set(0, i * 1.9, Math.PI / 2);
    f.visible = false;
    g.add(f);
  }
  g.show = n => g.children.forEach((f, i) => (f.visible = i < n));
  return g;
}
export const paintCan = () =>
  mesh('can', () => [
    tube('#dfe5e9', 0, 0.42, 0, 0.4, 0.4, 0.8, 0, 0, 28),
    paint(new T.TorusGeometry(0.4, 0.035, 8, 30).rotateX(Math.PI / 2).translate(0, 0.82, 0), '#aab4bb'),
    paint(new T.TorusGeometry(0.4, 0.035, 8, 30).rotateX(Math.PI / 2).translate(0, 0.03, 0), '#aab4bb'),
    paint(new T.CylinderGeometry(0.405, 0.405, 0.42, 30, 1, true).translate(0, 0.42, 0), (q, x, y, z) =>
      q.setHSL((Math.atan2(z, x) / 6.283 + 1) % 1, 0.85, 0.55),
    ),
    tube('#ff5ab0', 0, 0.8, 0, 0.35, 0.35, 0.03, 0, 0, 28),
    paint(new T.TorusGeometry(0.4, 0.018, 6, 24, Math.PI).translate(0, 0.78, 0), '#7f8a92'),
    ball('#ff5ab0', 0.33, 0.7, 0.2, 0.07, 0.17, 0.07),
  ]);
// ---- the third box ---------------------------------------------------------------------
export const plank = () =>
  mesh(
    'plank',
    () =>
      [-1, 0, 1].flatMap(i => [
        paint(new T.BoxGeometry(0.31, 0.16, 0.97).translate(i * 0.325, -0.08, 0), (q, x, y, z) =>
          mix(q, ['#b98a55', '#a87845', '#c4965f'][i + 1], '#7a5430', 0.25 + 0.25 * Math.sin(x * 60 + Math.sin(z * 5) * 2) + (y < -0.1 ? 0.5 : 0)),
        ),
        ...[-0.36, 0.36].map(z => ball('#4a3a2c', i * 0.325, 0.002, z, 0.025, 0.01, 0.025, 0, 0, 8)),
      ]),
    dry,
  );
export const barrel = (c = '#a5662f') =>
  mesh('barrel' + c, () => [
    paint(
      new T.LatheGeometry(
        [
          [0.001, 0],
          [0.27, 0],
          [0.36, 0.42],
          [0.27, 0.84],
          [0.001, 0.84],
        ].map(q => new T.Vector2(...q)),
        22,
      ),
      (q, x, y, z) => mix(q, c, '#5d3614', Math.sin(Math.atan2(z, x) * 11) > 0.8 ? 0.7 : 0.1),
    ),
    ...[0.16, 0.68].map(y => paint(new T.TorusGeometry(0.325, 0.025, 6, 30).rotateX(Math.PI / 2).translate(0, y, 0), '#3b434b')),
  ]);
export function cannon() {
  // barrel along +z, turning about its trunnions
  const g = new T.Group(),
    up = new T.Group();
  g.add(
    mesh(
      'ccar',
      () => [
        ...[-1, 1].flatMap(s => [boxy('#7a4a24', 0.16, 0.5, 1.5, s * 0.42, 0.42, -0.1, 0.05), tube('#5d3614', s * 0.58, 0.24, 0.42, 0.24, 0.24, 0.14, 0, Math.PI / 2, 18), tube('#5d3614', s * 0.58, 0.2, -0.6, 0.2, 0.2, 0.14, 0, Math.PI / 2, 18)]),
        boxy('#8a5a30', 0.8, 0.12, 1.3, 0, 0.3, -0.1, 0.04),
      ],
      dry,
    ),
  );
  up.position.set(0, 0.78, 0.1);
  up.add(
    mesh(
      'cbar',
      () => [
        tube('#39424b', 0, 0, 0.35, 0.27, 0.36, 1.9, Math.PI / 2, 0, 28),
        paint(new T.TorusGeometry(0.29, 0.06, 10, 30).translate(0, 0, 1.27), '#48525c'),
        paint(new T.TorusGeometry(0.33, 0.045, 10, 30).translate(0, 0, 0.45), '#c9973f'),
        tube('#0b0e11', 0, 0, 1.31, 0.2, 0.2, 0.05, Math.PI / 2, 0, 24),
        ball('#39424b', 0, 0, -0.62, 0.36, 0.36, 0.26),
        ball('#48525c', 0, 0, -0.94, 0.12),
        ball('#ffffff', -0.16, 0.3, 0.98, 0.1, 0.11, 0.07),
        ball('#ffffff', 0.16, 0.3, 0.98, 0.1, 0.11, 0.07),
        ball('#0d1418', -0.15, 0.3, 1.05, 0.045),
        ball('#0d1418', 0.15, 0.3, 1.05, 0.045),
      ],
      iron,
    ),
  );
  g.add(up);
  g.up = up;
  return g;
}
export const cannonball = () => mesh('cball', () => [ball('#22282e', 0, 0, 0, 0.3), ball('#ff8a1f', 0, 0.3, 0, 0.05), tube('#c9b58a', 0, 0.3, 0, 0.02, 0.02, 0.16)], iron);
export function aimMark(c) {
  const g = new T.Group();
  g.add(hoop('#ffffff', 0.24, 0.95), hoop(c, 0.13, 0.95));
  g.children[1].position.y = 0.025;
  for (let i = 0; i < 4; i++) {
    const m = strip(0.13, 0.5, c, 0.95);
    m.rotation.y = (i * Math.PI) / 2;
    m.position.set(Math.sin((i * Math.PI) / 2) * 0.95, 0.02, Math.cos((i * Math.PI) / 2) * 0.95);
    g.add(m);
  }
  return g;
}
export function cart(colour) {
  const g = new T.Group(),
    body = new T.Group();
  g.add(body);
  const tub = new T.CylinderGeometry(0.62, 0.42, 0.62, 4, 1, true).rotateY(Math.PI / 4).scale(1, 1, 1.25);
  body.add(
    mesh(
      'cart',
      () => [
        paint(tub.clone().translate(0, 0.62, 0), (q, x, y) => mix(q, '#5b6670', '#39434b', 0.9 - y)),
        paint(tub.clone().scale(-0.93, 1, 0.93).translate(0, 0.63, 0), '#1d2329'),
        boxy('#2a3036', 0.62, 0.08, 0.82, 0, 0.32, 0, 0.02),
        ...[-1, 1].flatMap(s => [tube('#7d8891', s * 0.44, 0.94, 0, 0.045, 0.045, 1.14, Math.PI / 2, 0, 10), tube('#7d8891', 0, 0.94, s * 0.56, 0.045, 0.045, 0.9, 0, Math.PI / 2, 10)]),
        ...[-1, 1].flatMap(s => [-1, 1].map(z => ball('#aab4bb', s * 0.36, 0.72, z * 0.5, 0.035, 0.035, 0.035, 0, 0, 8))),
      ],
      iron,
    ),
  );
  const band = new T.Mesh((G.cband ||= new T.CylinderGeometry(0.6, 0.55, 0.2, 4, 1, true).rotateY(Math.PI / 4).scale(1.02, 1, 1.26).translate(0, 0.66, 0)), new T.MeshPhysicalMaterial({ color: colour, roughness: 0.35, clearcoat: 0.7 }));
  body.add(band);
  g.wheels = [
    [-0.34, 0.36],
    [0.34, 0.36],
    [-0.34, -0.36],
    [0.34, -0.36],
  ].map(([x, z]) => {
    const w = mesh('cwheel', () => [tube('#2a3036', 0, 0, 0, 0.17, 0.17, 0.09, 0, Math.PI / 2, 18), tube('#c9973f', 0, 0, 0, 0.06, 0.06, 0.12, 0, Math.PI / 2, 10), boxy('#7d8891', 0.1, 0.28, 0.04, 0, 0, 0, 0.01)], iron);
    w.position.set(x, 0.18, z);
    g.add(w);
    return w;
  });
  g.body = body;
  return g;
}
export function arrow(k) {
  // 0 up, 1 down, 2 left, 3 right
  const s = new T.Shape();
  s.moveTo(0, 0.62);
  s.lineTo(0.6, -0.02);
  s.lineTo(0.24, -0.02);
  s.lineTo(0.24, -0.6);
  s.lineTo(-0.24, -0.6);
  s.lineTo(-0.24, -0.02);
  s.lineTo(-0.6, -0.02);
  s.closePath();
  const back = (G.arrB ||= new T.ShapeGeometry(s).scale(1.32, 1.3, 1).translate(0, 0, -0.02)),
    m = new T.Mesh((G.arr ||= new T.ShapeGeometry(s)), new T.MeshBasicMaterial({ color: ['#7dff5a', '#ff7ae0', '#ffd62e', '#ffd62e'][k], toneMapped: false, fog: false })),
    b = new T.Mesh(back, new T.MeshBasicMaterial({ color: '#10161b', toneMapped: false, fog: false }));
  const g = new T.Group();
  g.add(b, m);
  g.rotation.z = [0, Math.PI, Math.PI / 2, -Math.PI / 2][k];
  const h = new T.Group(),
    c0 = m.material.color.clone(),
    c1 = new T.Color('#5dff7a');
  h.add(g);
  h.tint = ok => m.material.color.copy(ok ? c1 : c0);
  return h;
}
export function bathtub(colour) {
  const g = new T.Group(),
    prof = (r, a) => a.map(q => new T.Vector2(q[0] * r, q[1])),
    shell = new T.LatheGeometry(
      prof(1, [
        [0.001, 0.2],
        [0.42, 0.2],
        [0.6, 0.34],
        [0.68, 0.72],
        [0.76, 0.76],
        [0.76, 0.82],
        [0.66, 0.82],
        [0.58, 0.72],
        [0.5, 0.42],
        [0.001, 0.36],
      ]),
      34,
    ).scale(0.86, 1, 1.18),
    p = shell.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getZ(i) < -0.4 && p.getY(i) > 0.6) p.setY(i, p.getY(i) + 0.3 * Math.min(1, (-p.getZ(i) - 0.4) * 2.2));
  shell.computeVertexNormals();
  g.add(
    mesh('tub', () => [
      paint(shell, (q, x, y, z) => q.set('#fbfcfc')),
      ...[-1, 1].flatMap(s => [-1, 1].flatMap(z => [ball('#d9a441', s * 0.42, 0.13, z * 0.52, 0.1, 0.13, 0.1, 0, 0, 12), ball('#d9a441', s * 0.42, 0.24, z * 0.52, 0.06, 0.1, 0.06, 0, 0, 10)])),
      tube('#c9d3d9', 0, 1.0, 0.86, 0.045, 0.045, 0.45, 0, 0, 12),
      tube('#c9d3d9', 0, 1.2, 0.72, 0.045, 0.045, 0.32, Math.PI / 2, 0, 12),
      ball('#ff4b3e', -0.17, 0.92, 0.86, 0.07, 0.05, 0.07, 0, 0, 12),
      ball('#2f8bff', 0.17, 0.92, 0.86, 0.07, 0.05, 0.07, 0, 0, 12),
    ]),
  );
  const rim = new T.Mesh((G.tubrim ||= new T.TorusGeometry(0.7, 0.085, 10, 44).rotateX(Math.PI / 2).scale(0.92, 1, 1.26).translate(0, 0.46, 0)), new T.MeshPhysicalMaterial({ color: colour, roughness: 0.4, clearcoat: 0.5 }));
  rim.castShadow = true;
  g.add(rim);
  g.add(
    mesh('foam', () => {
      const L = [];
      for (let i = 0; i < 22; i++) {
        const a = i * 2.4,
          d = 0.12 + 0.38 * Math.sqrt(i / 22);
        L.push(ball('#ffffff', Math.cos(a) * d * 0.86, 0.68 + 0.05 * Math.sin(i * 3), Math.sin(a) * d * 1.18, 0.1 + 0.05 * Math.sin(i * 5), undefined, undefined, 0, 0, 10));
      }
      return L;
    }),
  );
  return g;
}
export const trout = () => {
  const f = mesh('trout', fishy('#ff8a4a', '#fff1dc', '#e2502a'));
  f.scale.set(1.1, 1.1, 1.75);
  return f;
};
export function eel(n) {
  // a string of beads close enough together to be a fish
  const g = new T.Group(),
    m = new T.InstancedMesh((G.bead ||= new T.SphereGeometry(1, 16, 12)), (G.eelM ||= new T.MeshPhysicalMaterial({ roughness: 0.2, clearcoat: 1, emissive: '#ffd21f', emissiveIntensity: 0.25 })), n),
    c = new T.Color();
  for (let i = 0; i < n; i++) m.setColorAt(i, c.set(i % 6 < 2 ? '#1c6f7a' : '#ffd21f'));
  m.frustumCulled = false;
  m.castShadow = true;
  g.add(m);
  g.beads = m;
  g.head = mesh('eelh', () => [
    ball('#ffd21f', 0, 0, 0, 0.2, 0.17, 0.26),
    ...[-1, 1].flatMap(s => [ball('#ffffff', s * 0.11, 0.12, 0.1, 0.08), ball('#0d1418', s * 0.12, 0.13, 0.17, 0.035), paint(new T.CapsuleGeometry(0.018, 0.12, 3, 6).rotateZ(Math.PI / 2 + s * 0.5).translate(s * 0.12, 0.23, 0.12), '#1c6f7a')]),
    ball('#5a1f1f', 0, -0.06, 0.24, 0.1, 0.03, 0.05),
  ]);
  g.add(g.head);
  return g;
}
export const crab = c =>
  mesh('crab' + c, () => [
    ball(c, 0, 0.55, 0, 0.62, 0.42, 0.45),
    ...[-1, 1].flatMap(s => [
      tube(c, s * 0.2, 1.05, 0.1, 0.04, 0.05, 0.3),
      ball('#ffffff', s * 0.2, 1.24, 0.12, 0.13),
      ball('#0d1418', s * 0.19, 1.24, 0.22, 0.06),
      ...[0, 1, 2].map(i => paint(new T.CapsuleGeometry(0.06, 0.45, 4, 8).rotateZ(s * (0.9 + i * 0.12)).translate(s * 0.62, 0.3, -0.25 + i * 0.25), c)),
    ]),
    ball('#5a1f1f', 0, 0.46, 0.42, 0.18, 0.05, 0.05),
  ]);
// ---- the mine: what a cart has to jump, duck or lean round. lanes: where each track runs; w: how far apart -----------
export function hazard(k, lanes, w) {
  const x0 = Math.min(...lanes) - w * 0.7,
    x1 = Math.max(...lanes) + w * 0.7,
    c = (x0 + x1) / 2,
    W = x1 - x0,
    g = new T.Group(),
    one = (L, m) => {
      const q = new T.Mesh(mergeGeometries(L), m);
      q.castShadow = true;
      q.own = 1;
      g.add(q);
      return q;
    };
  if (k === 0) {
    // broken rails and splintered sleepers either side of the hole
    one(
      lanes.flatMap(x => [
        ...[-1, 1].flatMap(s => [tube('#8d989f', x + s * 0.34, 0.2, 1.02, 0.035, 0.035, 0.5, 1.05), tube('#8d989f', x + s * 0.34, 0.2, -1.02, 0.035, 0.035, 0.5, -1.05)]),
        boxy('#7a5430', 0.9, 0.09, 0.16, x + 0.1, -0.02, 0.98, 0.02, 0, 0.2),
        boxy('#7a5430', 0.9, 0.09, 0.16, x - 0.1, -0.02, -0.98, 0.02, 0, -0.24),
      ]),
      dry,
    );
    const m = strip(W, 1.7, '#ffb03a', 0.4);
    m.position.set(c, -0.9, 0);
    g.add(m);
  } else if (k === 1) {
    one(
      [
        paint(new T.BoxGeometry(W + 0.5, 0.36, 0.34).translate(c, 1.62, 0), (q, x, y) => q.set(Math.sin(x * 5.2 + y * 5) > 0 ? '#ffd62e' : '#1b2026')),
        ...[x0 - 0.12, x1 + 0.12].map(x => boxy('#6d4a2a', 0.3, 2.9, 0.34, x, 0.6, 0, 0.04)),
      ],
      dry,
    );
  } else {
    const s = k === 2 ? -1 : 1;
    // a crate on a hook, over one half of every track
    const m = one(
      lanes.flatMap(x => [
        paint(new T.BoxGeometry(0.56, 0.95, 0.5).translate(x + s * 0.34, 1.55, 0), (q, X, y) => q.set(Math.sin((X + y * s) * 13) > 0 ? '#e8302a' : '#ffffff')),
        tube('#39434d', x + s * 0.34, 4.5, 0, 0.03, 0.03, 5),
      ]),
      dry,
    );
    g.sway = t => {
      m.position.y = 0.05 * Math.sin(t * 5);
    };
  }
  return g;
}
export function finishGate(lanes, w) {
  const x0 = Math.min(...lanes) - w,
    x1 = Math.max(...lanes) + w,
    g = new T.Group();
  const m = new T.Mesh(mergeGeometries([x0, x1].map(x => tube('#d9a441', x, 1.6, 0, 0.12, 0.14, 3.4))), wet),
    b = new T.Mesh(new T.PlaneGeometry(x1 - x0, 0.9), new T.MeshBasicMaterial({ map: checks(), toneMapped: false, side: T.DoubleSide }));
  b.position.set((x0 + x1) / 2, 3.1, 0);
  m.own = b.own = 1;
  g.add(m, b);
  return g;
}
export function rails(lanes) {
  const g = new T.Group(),
    STEP = 0.62,
    N = 92,
    unit = mergeGeometries(
      lanes.flatMap(x => [
        paint(new T.BoxGeometry(1.02, 0.1, 0.2).translate(x, -0.03, 0), (q, X, y, z) => mix(q, '#8a6238', '#573a1e', 0.4 + 0.4 * Math.sin(X * 40 + z * 9))),
        ...[-1, 1].map(s => paint(new T.BoxGeometry(0.075, 0.1, STEP + 0.02).translate(x + s * 0.34, 0.07, 0), '#aeb8bf')),
      ]),
    ),
    im = new T.InstancedMesh(unit, dry, N),
    o = new T.Object3D();
  im.frustumCulled = false;
  im.receiveShadow = true;
  im.own = 1;
  g.add(im);
  g.roll = (at, gaps) => {
    const first = Math.floor((at - 7) / STEP);
    for (let i = 0; i < N; i++) {
      const s = (first + i) * STEP,
        hole = gaps.some(q => Math.abs(q - s) < 0.8);
      o.position.set(0, hole ? -50 : 0, at - s);
      o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
  };
  return g;
}

// ---- High Noon ---------------------------------------------------------------------------------------------------
const board = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const t = new T.CanvasTexture(c),
    x = c.getContext('2d');
  t.colorSpace = T.SRGBColorSpace;
  t.draw = (...a) => {
    x.clearRect(0, 0, w, h);
    f(x, w, h, ...a);
    t.needsUpdate = true;
  };
  return t;
};
export function signal() {
  // a big hanging sign: dark, red or green
  const g = new T.Group();
  g.add(
    mesh('sigf', () => [boxy('#6d4526', 4.5, 1.66, 0.22, 0, 0, -0.14, 0.08), ...[-1.7, 1.7].map(x => tube('#3b434b', x, 2, -0.1, 0.035, 0.035, 2.6)), ...[-2.05, 2.05].flatMap(x => [-0.62, 0.62].map(y => ball('#d9a441', x, y, 0, 0.07, 0.07, 0.05, 0, 0, 10)))], dry),
  );
  const t = board(768, 272, (x, w, h, n) => {
    x.fillStyle = ['#3a2a20', '#d3251c', '#1fae4a'][n];
    x.fillRect(0, 0, w, h);
    x.lineWidth = 14;
    x.strokeStyle = ['#5a4434', '#ff8a7a', '#aaffb8'][n];
    x.strokeRect(12, 12, w - 24, h - 24);
    x.fillStyle = ['#8a7464', '#fff', '#fff'][n];
    x.font = '400 168px Bagel, Impact, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(['. . .', 'WAIT', 'SLAP!'][n], w / 2, h / 2 + 8);
  });
  const m = new T.Mesh(new T.PlaneGeometry(4.2, 1.42), new T.MeshBasicMaterial({ map: t, toneMapped: false, transparent: true }));
  m.own = 1;
  g.add(m);
  let was = -1;
  g.show = n => {
    if (n !== was) t.draw((was = n));
  };
  g.show(0);
  return g;
}
export function tag() {
  // what floats over a penguin's head: a few words, and how many hearts it has left
  const t = board(256, 128, (x, w, h, s, c, n, off) => {
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineJoin = 'round';
    if (s) {
      let f = 62;
      x.font = `400 ${f}px Bagel, Impact, sans-serif`;
      f = Math.min(f, (f * 226) / x.measureText(s).width);
      x.font = `400 ${f}px Bagel, Impact, sans-serif`;
      x.lineWidth = 14;
      x.strokeStyle = '#0b1a24';
      x.strokeText(s, w / 2, 36);
      x.fillStyle = c;
      x.fillText(s, w / 2, 36);
    }
    for (let i = 0; i < n; i++) {
      const X = w / 2 + (i - (n - 1) / 2) * 56,
        Y = 94;
      x.beginPath();
      x.moveTo(X, Y + 22);
      x.bezierCurveTo(X - 38, Y - 6, X - 20, Y - 30, X, Y - 10);
      x.bezierCurveTo(X + 20, Y - 30, X + 38, Y - 6, X, Y + 22);
      x.lineWidth = 9;
      x.strokeStyle = '#0b1a24';
      x.stroke();
      x.fillStyle = off && i === n - 1 ? '#ffffff' : '#ff3b46';
      x.fill();
    }
  });
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
  s.scale.set(1.06, 0.53, 1);
  s.renderOrder = 9;
  s.tex = t;
  let was = '';
  s.set = (...a) => {
    const id = a.join();
    if (id !== was) {
      was = id;
      t.draw(...a);
    }
  };
  return s;
}
// ---- the fourth box: tanks, a shooting stall and a fishing hole ---------------------------------------------------
export function tank(colour) {
  const g = new T.Group(),
    body = new T.Group(),
    gun = new T.Group();
  g.add(body, gun);
  const skin = new T.MeshPhysicalMaterial({ color: colour, roughness: 0.32, clearcoat: 0.8 });
  body.add(
    mesh('tkb', () => [
      ...[-1, 1].flatMap(s => [
        boxy('#262d34', 0.24, 0.3, 1.0, s * 0.35, 0.19, 0, 0.11),
        ...[-0.3, 0, 0.3].map(z => tube('#8b98a1', s * 0.475, 0.18, z, 0.095, 0.095, 0.02, 0, Math.PI / 2, 14)),
        ...Array.from({ length: 9 }, (_, i) => boxy('#3d4750', 0.25, 0.03, 0.05, s * 0.35, 0.35, -0.4 + i * 0.1, 0.01)),
      ]),
      ball('#fff3b0', -0.18, 0.36, 0.46, 0.055, 0.055, 0.03, 0, 0, 10),
      ball('#fff3b0', 0.18, 0.36, 0.46, 0.055, 0.055, 0.03, 0, 0, 10),
    ]),
  );
  const hull = new T.Mesh((G.tkh ||= mergeGeometries([boxy('#ffffff', 0.62, 0.24, 0.92, 0, 0.34, 0, 0.08), boxy('#ffffff', 0.5, 0.1, 0.7, 0, 0.48, -0.02, 0.04)])), skin);
  hull.castShadow = true;
  body.add(hull);
  const top = new T.Mesh((G.tkt ||= mergeGeometries([paint(new T.CylinderGeometry(0.24, 0.29, 0.2, 22, 1, true).translate(0, 0.6, 0), '#ffffff'), paint(new T.TorusGeometry(0.24, 0.035, 8, 26).rotateX(Math.PI / 2).translate(0, 0.7, 0), '#ffffff')])), skin);
  top.castShadow = true;
  gun.add(top, mesh('tkg', () => [tube('#39424b', 0, 0.6, 0.48, 0.055, 0.065, 0.5, Math.PI / 2, 0, 14), tube('#1d242b', 0, 0.6, 0.74, 0.085, 0.085, 0.12, Math.PI / 2, 0, 14)], iron));
  g.body = body;
  g.gun = gun;
  g.skin = skin;
  return g;
}
export const shell = () => mesh('shl', () => [ball('#ffd23a', 0, 0, 0.06, 0.1, 0.1, 0.17, 0, 0, 12), tube('#ff5a2a', 0, 0, -0.1, 0.09, 0.075, 0.12, Math.PI / 2, 0, 12)], wet);
export const target = k =>
  [
    () =>
      mesh('tduck', () => [
        ball('#ffd21f', 0, 0, 0, 0.36, 0.25, 0.14, 0, 0, 16),
        ball('#ffd21f', 0.24, 0.29, 0, 0.18, 0.18, 0.13, 0, 0, 14),
        ball('#ff8a1f', 0.44, 0.27, 0, 0.12, 0.05, 0.08, 0, 0, 8),
        ball('#14202a', 0.29, 0.34, 0.12, 0.035, 0.04, 0.02, 0, 0, 8),
        ball('#e8a90f', -0.06, 0.03, 0.12, 0.2, 0.12, 0.05, 0, 0, 10),
      ]),
    () =>
      mesh('tcan', () => [
        tube('#c9402f', 0, 0, 0, 0.23, 0.23, 0.56, 0, 0, 22),
        tube('#f4efe2', 0, 0, 0, 0.235, 0.235, 0.22, 0, 0, 22),
        ...[-0.28, 0.28].map(y => tube('#c5ced4', 0, y, 0, 0.21, 0.21, 0.03, 0, 0, 22)),
        ball('#3f78bd', 0, 0, 0.23, 0.12, 0.06, 0.02, 0, 0, 10),
      ]),
    () => mesh('tball', () => [ball('#ff5ab0', 0, 0, 0, 0.32, 0.38, 0.32, 0, 0, 18), cone('#ff5ab0', 0, -0.4, 0, 0.07, 0.1), tube('#ffffff', 0, -0.72, 0, 0.008, 0.008, 0.56, 0, 0, 5), ball('#ffc9e4', -0.11, 0.14, 0.24, 0.07, 0.1, 0.04, 0, 0, 8)]),
    () =>
      mesh(
        'tgold',
        () => [ball('#ffc21f', 0, 0, 0, 0.34, 0.24, 0.16, 0, 0, 16), ball('#ffc21f', 0.24, 0.27, 0, 0.17, 0.17, 0.13, 0, 0, 14), ball('#ff7a1f', 0.43, 0.25, 0, 0.12, 0.05, 0.08, 0, 0, 8), ball('#14202a', 0.29, 0.32, 0.12, 0.035, 0.04, 0.02, 0, 0, 8), cone('#fff2a0', 0.24, 0.52, 0, 0.13, 0.18, 0, 0, 5)],
        gold,
      ),
    () =>
      mesh('tgran', () => [
        ball((q, x, y, z) => q.set(z > 0.12 && y < 0.2 ? '#f1f4f4' : '#5a4a6a'), 0, 0, 0, 0.31, 0.42, 0.24, 0, 0, 18),
        ball('#2a323a', 0, 0.45, 0, 0.21, 0.2, 0.19, 0, 0, 16),
        ball('#eef0f2', 0, 0.6, -0.04, 0.2, 0.13, 0.19, 0, 0, 14),
        ball('#eef0f2', 0, 0.74, -0.06, 0.1, 0.1, 0.1, 0, 0, 10),
        ...[-1, 1].flatMap(s => [ball('#ffffff', s * 0.09, 0.47, 0.16, 0.06, 0.065, 0.04, 0, 0, 10), ball('#0d1418', s * 0.09, 0.47, 0.2, 0.025, 0.03, 0.015, 0, 0, 8), paint(new T.TorusGeometry(0.075, 0.013, 6, 18).translate(s * 0.09, 0.47, 0.2), '#d9a441')]),
        cone('#f0963a', 0, 0.38, 0.24, 0.05, 0.13, Math.PI / 2),
        paint(new T.TorusGeometry(0.24, 0.07, 8, 22).rotateX(Math.PI / 2 - 0.2).translate(0, 0.22, 0.02), '#e86a9a'),
        boxy('#7a3f22', 0.24, 0.2, 0.1, 0.32, -0.12, 0.16, 0.04),
        ...[0, 1, 2].map(i => ball(['#ff5a6a', '#ffd23a', '#ff8ad0'][i], -0.3 + i * 0.07, 0.02 + (i % 2) * 0.07, 0.24, 0.06, 0.06, 0.04, 0, 0, 8)),
      ]),
  ][k]();
export const popgun = () => mesh('pgun', () => [tube('#8a5228', 0, 0, 0, 0.05, 0.06, 0.7, Math.PI / 2, 0, 12), tube('#c5ced4', 0, 0, 0.42, 0.06, 0.06, 0.2, Math.PI / 2, 0, 12), ball('#d9a441', 0, 0, 0.55, 0.055, 0.055, 0.06, 0, 0, 10), boxy('#6b3f1c', 0.08, 0.2, 0.26, 0, -0.08, -0.36, 0.03)]);
export const cork = () => mesh('cork', () => [tube('#d9b07a', 0, 0, 0, 0.05, 0.06, 0.13, Math.PI / 2, 0, 10)], dry);
export function pondFish(k) {
  if (k === 4) {
    const b = boot();
    b.scale.setScalar(0.62);
    const g = new T.Group();
    g.add(b);
    return g;
  }
  const c = [
      ['#8ad0ff', '#f0fbff', '#4a9ad8'],
      ['#ff9a5a', '#fff0dc', '#e2622a'],
      ['#7a5ad8', '#e4dcff', '#5a34b0'],
      ['#ffd23a', '#ffae1f', '#ffc02a'],
    ][k],
    g = new T.Group(),
    m = mesh(
      'pf' + k,
      () => {
        const L = lowG(0)();
        const p = L[0].attributes.position,
          a = L[0].attributes.color,
          q = new T.Color();
        for (let i = 0; i < p.count; i++) mix(q, c[0], c[1], 0.5 - p.getY(i) * 2.4 + 0.2 * Math.sin(p.getZ(i) * 18)).toArray(a.array, i * 3);
        const f = L[1].attributes.color;
        q.set(c[2]);
        for (let i = 0; i < f.count; i++) q.toArray(f.array, i * 3);
        return L;
      },
      k === 3 ? gold : (G.pondM ||= new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, emissive: '#ffffff', emissiveIntensity: 0.12 })),
    );
  m.scale.setScalar([0.72, 1.1, 1.65, 0.9][k]);
  g.add(m);
  return g;
}
export const bobber = c => {
  const g = new T.Group(),
    m = new T.Mesh((G.bobT ||= new T.SphereGeometry(0.17, 18, 12, 0, 6.2832, 0, Math.PI / 2)), new T.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 1 }));
  g.add(m, mesh('bobB', () => [paint(new T.SphereGeometry(0.17, 18, 12, 0, 6.2832, Math.PI / 2, Math.PI / 2), '#ffffff'), tube('#1d242b', 0, 0.24, 0, 0.018, 0.018, 0.2, 0, 0, 8)]));
  m.castShadow = true;
  return g;
};
export const rod = () => mesh('rod', () => [tube('#b98a55', 0, 0.75, 0, 0.012, 0.03, 1.5, 0, 0, 8), tube('#3a2a20', 0, 0.12, 0, 0.04, 0.04, 0.26, 0, 0, 10), tube('#c5ced4', 0.05, 0.28, 0, 0.055, 0.055, 0.05, 0, Math.PI / 2, 12)], dry);
export const thread = () => {
  const m = new T.Mesh((G.thread ||= new T.CylinderGeometry(0.011, 0.011, 1, 4).translate(0, 0.5, 0)), (G.threadM ||= new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.75 })));
  m.span = (a, b) => {
    const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
      l = d.length() || 0.01;
    m.position.set(...a);
    m.scale.set(1, l, 1);
    m.quaternion.setFromUnitVectors(UP, d.divideScalar(l));
  };
  return m;
};
const UP = new T.Vector3(0, 1, 0);
// Presents and gingerbread for Tank Attack. Nothing here may share a face with anything else, or it flickers.
export const present = () => geo('xgift', () => [boxy('#ffffff', 0.9, 0.86, 0.9, 0, 0.43, 0, 0.05)]);
export const ribbon = () =>
  geo('xribbon', () => [
    boxy('#ffffff', 0.17, 0.89, 0.95, 0, 0.445, 0, 0.02),
    boxy('#ffffff', 0.95, 0.905, 0.16, 0, 0.4525, 0, 0.02),
    ...[-1, 1].map(s => paint(new T.TorusGeometry(0.12, 0.045, 8, 16).scale(1, 0.75, 1).rotateY(0.5 * s).rotateZ(-0.35 * s).translate(s * 0.14, 0.99, 0), '#ffffff')),
    ball('#ffffff', 0, 0.96, 0, 0.075, 0.06, 0.075, 0, 0, 10),
  ]);
export const ginger = () =>
  geo('xginger', () => [
    ...[0, 1, 2].map(j => boxy(j % 2 ? '#a9622c' : '#bb7136', 0.88, 0.24, 0.88, 0, 0.13 + j * 0.28, 0, 0.05)),
    ...[0, 1].map(j => boxy('#fff6ea', 0.8, 0.06, 0.8, 0, 0.265 + j * 0.28, 0, 0.02)),
    boxy('#fff6ea', 0.7, 0.05, 0.7, 0, 0.83, 0, 0.02),
    ...[0, 1, 2, 3].map(i => ball(['#e5341f', '#2fae5a', '#ffc531', '#e5341f'][i], (i % 2 ? 1 : -1) * 0.2, 0.88, (i > 1 ? 1 : -1) * 0.2, 0.075, 0.075, 0.075, 0, 0, 10)),
  ]);
export function rink(r) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#f7fcff';
  x.beginPath();
  x.arc(128, 128, 127, 0, 7);
  x.fill();
  const g = x.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, '#8fd3f0');
  g.addColorStop(1, '#5fb4de');
  x.fillStyle = g;
  x.beginPath();
  x.arc(128, 128, 114, 0, 7);
  x.fill();
  x.strokeStyle = 'rgba(255,255,255,.75)';
  x.lineCap = 'round';
  x.lineWidth = 5;
  for (const [a, b, d, e] of [
    [60, 96, 112, 60],
    [84, 116, 150, 62],
    [128, 196, 190, 142],
    [152, 206, 196, 170],
  ]) {
    x.beginPath();
    x.moveTo(a, b);
    x.lineTo(d, e);
    x.stroke();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  const m = new T.Mesh(new T.CircleGeometry(r, 48).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: t, roughness: 0.3 }));
  m.receiveShadow = true;
  return m;
}
// A tank that has just come back sits in a snow globe until it can be hit.
export function globe() {
  const m = new T.Mesh(new T.SphereGeometry(0.88, 24, 16), new T.MeshBasicMaterial({ color: '#dff4ff', transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false }));
  m.renderOrder = 5;
  return m;
}
// ---- the board ---------------------------------------------------------------------------------------------------
export function goldenEgg() {
  const g = new T.Group(),
    b = new T.SphereGeometry(0.42, 26, 20),
    p = b.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    p.setY(i, y * 1.28);
    const k = 1 - 0.32 * Math.max(0, y);
    p.setX(i, p.getX(i) * k);
    p.setZ(i, p.getZ(i) * k);
  }
  b.computeVertexNormals();
  const e = new T.Group();
  e.add(
    mesh('gegg', () => [
      paint(b, (q, x, y) => mix(q, '#ffd23a', '#fff0a0', y * 1.4 + 0.3)),
      ...[0, 1, 2, 3, 4].map(i => ball('#fff6c8', Math.cos(i * 1.257) * 0.36, 0.02, Math.sin(i * 1.257) * 0.36, 0.07, 0.1, 0.07, 0, 0, 10)),
    ], gold),
    mesh('geyes', () => [-1, 1].flatMap(s => [ball('#ffffff', s * 0.13, 0.16, 0.33, 0.085, 0.1, 0.05, 0, 0, 12), ball('#1a1310', s * 0.12, 0.15, 0.38, 0.04, 0.055, 0.025, 0, 0, 8)])),
  );
  g.add(
    mesh('gnest', () => [
      ...Array.from({ length: 16 }, (_, i) => tube(['#a5793f', '#8c6232', '#c9a05a'][i % 3], Math.cos(i * 0.785) * 0.42, 0.1 + (i % 2) * 0.09, Math.sin(i * 0.785) * 0.42, 0.05, 0.06, 0.62, Math.PI / 2, i * 0.785 + 1.3, 7)),
      tube('#8c6232', 0, 0.06, 0, 0.42, 0.36, 0.1, 0, 0, 18),
    ], dry),
  );
  e.position.y = 0.66;
  g.add(e);
  g.egg = e;
  return g;
}
const DOTS = 11; // question mark, then 1 to 10
let dieT = null;
const dieMap = () =>
  (dieT ||= (() => {
    const c = document.createElement('canvas');
    c.width = 128 * DOTS;
    c.height = 128;
    const x = c.getContext('2d');
    for (let i = 0; i < DOTS; i++) {
      x.fillStyle = i ? '#ffd62e' : '#ff8a2a';
      x.fillRect(i * 128, 0, 128, 128);
      x.strokeStyle = '#fff4c0';
      x.lineWidth = 12;
      x.strokeRect(i * 128 + 6, 6, 116, 116);
      x.font = `400 ${i === 10 ? 74 : 92}px Bagel, Impact, sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.lineJoin = 'round';
      x.lineWidth = 14;
      x.strokeStyle = '#0b2b3c';
      x.strokeText(i || '?', i * 128 + 64, 70);
      x.fillStyle = '#fff';
      x.fillText(i || '?', i * 128 + 64, 70);
    }
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  })());
export function die() {
  const m = new T.Mesh((G.die ||= Array.from({ length: DOTS }, (_, i) => {
    const g = new T.BoxGeometry(0.62, 0.62, 0.62),
      u = g.attributes.uv;
    for (let j = 0; j < u.count; j++) u.setX(j, (u.getX(j) + i) / DOTS);
    return g;
  }))[0], (G.dieM ||= new T.MeshStandardMaterial({ map: dieMap(), roughness: 0.4 })));
  m.castShadow = true;
  m.face = n => (m.geometry = G.die[n]);
  return m;
}
export const fishTrap = () =>
  mesh('ftrap', () => [
    paint(new T.TorusGeometry(0.4, 0.045, 8, 26).rotateX(Math.PI / 2).translate(0, 0.08, 0), '#7d8891'),
    ...Array.from({ length: 12 }, (_, i) => cone('#dfe5e9', Math.cos(i * 0.5236) * 0.4, 0.2, Math.sin(i * 0.5236) * 0.4, 0.06, 0.2, 0, 0, 5)),
    tube('#5b6670', 0, 0.05, 0, 0.14, 0.14, 0.05, 0, 0, 14),
  ], iron);

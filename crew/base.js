// Floe Station: the research base the crew runs. Six buildings in a ring on the floe, doors facing the sea,
// each crew penguin standing outside its own. Everything here is looks only; the game decides what happens.
import * as T from 'three';
import { deck, puff, burst, view, buildFloe, setSky, skyReady, showWarn, splash } from '../js/world.js';

const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: 0.68, ...o });
const RED = M('#e2452f'),
  WHITE = M('#eef3f5'),
  DARK = M('#2b3a44', { roughness: 0.5 }),
  YEL = M('#f2b61f'),
  SNOW = M('#f4f9fc', { roughness: 0.92 }),
  METAL = M('#9aa9b3', { metalness: 0.55, roughness: 0.35 }),
  WOOD = M('#a8743f'),
  BLUE = M('#2f7df0'),
  GREEN = M('#1fb574'),
  ORANGE = M('#f27a2c');
const glowMat = c => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.3, roughness: 0.4 });
const GREY = new T.Color('#8e9ba3'),
  WARM = new T.Color('#ffd36b');
export const RING = 2.85,
  STAND = 4.15,
  RMAX = 7.7;
export const angleOf = i => Math.PI / 2 - (i * Math.PI) / 3; // building 0 faces the default camera
export const spotOf = (i, r = RING) => {
  const a = angleOf(i);
  return [Math.cos(a) * r, Math.sin(a) * r];
};

function mesh(geo, mat, x = 0, y = 0, z = 0, p) {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  (p || null)?.add(m);
  return m;
}
const box = (w, h, d) => new T.BoxGeometry(w, h, d),
  cyl = (a, b, h, n = 14) => new T.CylinderGeometry(a, b, h, n);

// Each builder makes one building facing +z (the sea) and returns its moving parts.
const BUILD = [
  function command(g) {
    // Command Igloo
    const dome = mesh(new T.SphereGeometry(1.15, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), SNOW, 0, 0, 0, g);
    for (let k = 1; k < 4; k++)
      mesh(new T.TorusGeometry(1.15 * Math.cos(k * 0.38), 0.018, 6, 40), M('#d6e6ee'), 0, 1.15 * Math.sin(k * 0.38), 0, g).rotation.x = Math.PI / 2;
    mesh(cyl(0.46, 0.46, 0.9, 18), SNOW, 0, 0.02, 0.95, g).rotation.x = Math.PI / 2;
    mesh(new T.CircleGeometry(0.3, 16), DARK, 0, 0.16, 1.405, g);
    const pole = mesh(cyl(0.035, 0.04, 2.6), METAL, -0.95, 1.3, 0.2, g);
    void pole;
    const flag = new T.Group();
    flag.position.set(-0.95, 2.35, 0.2);
    g.add(flag);
    const cloth = mesh(
      new T.PlaneGeometry(0.75, 0.48, 8, 1),
      new T.MeshStandardMaterial({ color: '#f2b61f', side: T.DoubleSide, roughness: 0.8 }),
      0.38,
      0,
      0,
      flag,
    );
    const glow = glowMat('#ffd36b');
    mesh(new T.SphereGeometry(0.11, 12, 8), glow, 0, 1.17, 0, g);
    return {
      glow,
      tick(t, s) {
        const p = cloth.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i);
          p.setZ(i, Math.sin(t * (4 + s * 8) + x * 6) * 0.07 * (x + 0.38));
        }
        p.needsUpdate = true;
        flag.rotation.y = Math.sin(t * 0.7) * 0.3 + s * t * 6;
      },
      top: [0, 1.3, 0],
    };
  },
  function power(g) {
    // Generator Shed
    mesh(box(1.7, 1.1, 1.3), RED, 0, 0.55, 0, g);
    mesh(box(1.86, 0.12, 1.46), WHITE, 0, 1.16, 0, g);
    mesh(box(1.7, 0.1, 1.3), SNOW, 0.05, 1.27, -0.02, g);
    mesh(box(0.42, 0.72, 0.04), DARK, -0.3, 0.36, 0.66, g);
    const glow = glowMat('#ffd36b');
    mesh(box(0.42, 0.28, 0.04), glow, 0.42, 0.72, 0.66, g);
    mesh(cyl(0.12, 0.15, 0.75), DARK, -0.5, 1.55, -0.25, g);
    const tur = new T.Group();
    tur.position.set(1.05, 0, -0.55);
    g.add(tur);
    mesh(cyl(0.045, 0.06, 2.5), METAL, 0, 1.25, 0, tur);
    const hub = new T.Group();
    hub.position.set(0, 2.5, 0.08);
    tur.add(hub);
    mesh(new T.SphereGeometry(0.08, 10, 8), WHITE, 0, 0, 0, hub);
    for (let k = 0; k < 3; k++) {
      const b = mesh(box(0.09, 0.8, 0.03), WHITE, 0, 0.4, 0);
      const r = new T.Group();
      r.rotation.z = k * 2.094;
      r.add(b);
      hub.add(r);
    }
    let sm = 0,
      spin = 0;
    return {
      glow,
      tick(t, s, dt) {
        spin += dt * (2 + s * 14);
        hub.rotation.z = spin;
        if ((sm -= dt) < 0) {
          sm = s > 0.1 ? 0.05 : 0.35;
          const p = g.localToWorld(new T.Vector3(-0.5, 1.95, -0.25));
          deck.worldToLocal(p);
          puff(p.x, p.y, p.z, (Math.random() - 0.5) * 0.4, 1 + s * 2, (Math.random() - 0.5) * 0.4, 0.16 + s * 0.1, 1.4, s > 0.1 ? DARKS : GREY, -0.6);
        }
      },
      top: [0, 1.25, 0],
    };
  },
  function radio(g) {
    // Radio Mast
    mesh(box(1.1, 0.85, 1.0), WHITE, 0, 0.42, 0, g);
    mesh(box(1.12, 0.14, 1.02), RED, 0, 0.62, 0, g);
    mesh(box(1.05, 0.08, 0.95), SNOW, 0, 0.89, 0, g);
    mesh(box(0.36, 0.6, 0.04), DARK, 0, 0.3, 0.51, g);
    const m = new T.Group();
    m.position.set(0, 0.85, -0.15);
    g.add(m);
    for (const [x, z] of [
      [-0.16, -0.16],
      [0.16, -0.16],
      [-0.16, 0.16],
      [0.16, 0.16],
    ]) {
      const leg = mesh(cyl(0.025, 0.03, 3.1, 6), RED, x * 0.55, 1.55, z * 0.55, m);
      leg.rotation.z = -x * 0.1;
      leg.rotation.x = z * 0.1;
    }
    for (let y = 0.3; y < 3; y += 0.42) mesh(box(0.34 - y * 0.07, 0.035, 0.34 - y * 0.07), WHITE, 0, y, 0, m);
    const lamp = glowMat('#ff4b3a');
    mesh(new T.SphereGeometry(0.09, 10, 8), lamp, 0, 3.15, 0, m);
    const dish = new T.Group();
    dish.position.set(0, 2.0, 0.18);
    m.add(dish);
    mesh(
      new T.SphereGeometry(0.5, 18, 8, 0, Math.PI * 2, 0, 0.9),
      new T.MeshStandardMaterial({ color: '#eef3f5', side: T.DoubleSide, roughness: 0.5 }),
      0,
      -0.38,
      0,
      dish,
    ).rotation.x = 0;
    dish.rotation.x = 1.1;
    mesh(cyl(0.02, 0.02, 0.5, 6), METAL, 0, 0.1, 0, dish);
    const rings = [];
    const ringM = new T.MeshBasicMaterial({ color: '#7fe0ff', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    for (let k = 0; k < 3; k++) {
      const r = new T.Mesh(new T.TorusGeometry(0.3, 0.03, 6, 30), ringM.clone());
      r.position.set(0, 3.15, 0);
      r.rotation.x = Math.PI / 2;
      m.add(r);
      rings.push(r);
    }
    let aim = 1.1;
    return {
      glow: lamp,
      tick(t, s, dt, b) {
        lamp.emissiveIntensity = (Math.sin(t * 4) > 0 ? 1.6 : 0.2) + s * 3;
        dish.rotation.y += ((b.aim || 0) - dish.rotation.y) * Math.min(1, dt * 3);
        rings.forEach((r, k) => {
          const u = s * 3 - k * 0.25;
          const v = Math.max(0, Math.min(1, 1 - u));
          r.scale.setScalar(1 + (1 - v) * 5);
          r.material.opacity = s > 0 && u > 0 && u < 1 ? 0.8 * v : 0;
        });
        void aim;
      },
      top: [0, 4, -0.15],
    };
  },
  function depot(g) {
    // Fish Depot
    mesh(box(2.0, 1.2, 0.12), WOOD, 0, 0.6, -0.6, g);
    mesh(box(0.12, 1.2, 1.2), WOOD, -0.95, 0.6, 0, g);
    mesh(box(0.12, 1.2, 1.2), WOOD, 0.95, 0.6, 0, g);
    const roof = mesh(box(2.2, 0.1, 1.5), BLUE, 0, 1.28, 0, g);
    roof.rotation.x = 0.12;
    const C = [RED, BLUE, YEL, GREEN],
      crate = box(0.36, 0.36, 0.36);
    [
      [-0.55, 0.18, -0.25, 0],
      [-0.15, 0.18, -0.25, 1],
      [-0.35, 0.54, -0.25, 2],
      [0.45, 0.18, 0.1, 3],
      [0.45, 0.54, 0.1, 0],
    ].forEach(([x, y, z, c]) => (mesh(crate, C[c], x, y, z, g).rotation.y = (x * 7) % 0.4));
    for (const x of [0.1, 0.3]) mesh(cyl(0.14, 0.14, 0.34), ORANGE, x, 0.17, 0.35, g);
    const crane = new T.Group();
    crane.position.set(1.25, 0, 0.5);
    g.add(crane);
    mesh(cyl(0.06, 0.08, 1.9), YEL, 0, 0.95, 0, crane);
    const arm = new T.Group();
    arm.position.y = 1.85;
    crane.add(arm);
    mesh(box(1.2, 0.09, 0.09), YEL, -0.45, 0, 0, arm);
    mesh(cyl(0.008, 0.008, 0.5, 4), DARK, -0.95, -0.25, 0, arm);
    const load = mesh(crate, RED, -0.95, -0.62, 0, arm);
    const glow = glowMat('#ffd36b');
    mesh(box(0.5, 0.08, 0.08), glow, 0, 1.18, 0.55, g);
    return {
      glow,
      tick(t, s, dt, b) {
        arm.rotation.y += ((b.swing || 0) - arm.rotation.y) * Math.min(1, dt * 2.5);
        load.position.y = -0.62 + Math.sin(t * 1.3) * 0.03;
      },
      top: [0, 1.4, 0],
    };
  },
  function bunks(g) {
    // Bunkhouse
    const body = new T.Group();
    body.position.y = 0.55;
    g.add(body);
    mesh(box(2.1, 0.85, 1.0), RED, 0, 0.42, 0, body);
    mesh(box(2.12, 0.1, 1.02), WHITE, 0, 0.62, 0, body);
    mesh(box(2.16, 0.08, 1.06), WHITE, 0, 0.88, 0, body);
    mesh(box(2.0, 0.1, 0.95), SNOW, 0.02, 0.97, 0, body);
    for (const [x, z] of [
      [-0.9, -0.4],
      [0.9, -0.4],
      [-0.9, 0.4],
      [0.9, 0.4],
    ])
      mesh(cyl(0.05, 0.05, 0.55, 6), DARK, x, -0.27, z, body);
    const glow = glowMat('#ffd36b');
    for (const x of [-0.6, 0, 0.6]) mesh(box(0.32, 0.26, 0.04), glow, x, 0.36, 0.51, body);
    mesh(box(0.34, 0.65, 0.04), DARK, 0.85, 0.3, 0.51, body);
    for (let k = 0; k < 3; k++) mesh(box(0.4, 0.06, 0.16), METAL, 0.85, -0.1 - k * 0.15, 0.62 + k * 0.13, body);
    mesh(cyl(0.02, 0.02, 0.8, 5), METAL, -0.8, 1.3, -0.2, body);
    let sm = 0;
    return {
      glow,
      tick(t, s, dt) {
        if ((sm -= dt) < 0) {
          sm = 0.5;
          const p = g.localToWorld(new T.Vector3(0.5, 1.5, -0.3));
          deck.worldToLocal(p);
          puff(p.x, p.y, p.z, 0, 0.6, 0, 0.1, 1.2, GREY, -0.4);
        }
      },
      top: [0, 1.5, 0],
    };
  },
  function lab(g) {
    // Lab Dome
    const geo = new T.IcosahedronGeometry(1.05, 1);
    const dome = mesh(geo, new T.MeshStandardMaterial({ color: '#f4f8fa', flatShading: true, roughness: 0.5 }), 0, 0.05, 0, g);
    dome.scale.y = 0.92;
    mesh(cyl(1.0, 1.02, 0.22, 24), BLUE, 0, 0.11, 0, g);
    mesh(box(0.4, 0.62, 0.3), WHITE, 0, 0.31, 0.92, g);
    mesh(box(0.28, 0.5, 0.04), DARK, 0, 0.27, 1.08, g);
    const glow = glowMat('#8fe8ff');
    mesh(new T.SphereGeometry(0.16, 10, 8), glow, 0, 1.05, 0, g);
    const balloon = new T.Group();
    g.add(balloon);
    mesh(new T.SphereGeometry(0.32, 16, 12), WHITE, 0, 0, 0, balloon);
    mesh(box(0.12, 0.1, 0.12), ORANGE, 0, -0.42, 0, balloon);
    const line = mesh(cyl(0.006, 0.006, 1, 4), DARK, 0, 0, 0, g);
    return {
      glow,
      tick(t, s, dt, b) {
        b.fly = b.fly ? b.fly + dt : 0;
        const up = b.fly ? b.fly * b.fly * 1.4 : 0;
        balloon.position.set(1.15 + Math.sin(t * 0.8) * 0.06, 2.3 + Math.sin(t * 1.1) * 0.08 + up, -0.2);
        line.visible = !b.fly;
        line.position.set(1.15, 1.15 + 0.58, -0.2);
        line.scale.y = 1.15;
        if (b.fly > 7) b.fly = 0;
      },
      top: [0, 1.2, 0],
    };
  },
];
const DARKS = new T.Color('#4d5961');

let built = null;
const B = [];
export function buildBase() {
  if (built) return;
  built = new T.Group();
  deck.add(built);
  dress();
  for (let i = 0; i < 6; i++) {
    const g = new T.Group(),
      [x, z] = spotOf(i),
      a = angleOf(i);
    g.position.set(x, 0, z);
    g.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
    built.add(g);
    const inner = new T.Group();
    g.add(inner);
    const parts = BUILD[i](inner);
    B.push({ g, inner, ...parts, pulse: 0, shake: 0, s: 0, on: false });
  }
  // the signpost in the middle, pointing at everything
  const post = new T.Group();
  built.add(post);
  mesh(cyl(0.05, 0.06, 1.6, 8), WOOD, 0, 0.8, 0, post);
  for (let i = 0; i < 6; i++) {
    const a = angleOf(i),
      s = mesh(box(0.55, 0.13, 0.04), [RED, WHITE, YEL, BLUE, ORANGE, GREEN][i], 0.3, 1.45 - i * 0.17, 0);
    const r = new T.Group();
    r.rotation.y = Math.atan2(Math.cos(a), Math.sin(a)) - Math.PI / 2;
    r.add(s);
    post.add(r);
  }
  // string lights from the radio mast to every roof
  const mast = B[2],
    top = mast.g.localToWorld(new T.Vector3(0, 3.9, -0.15));
  built.worldToLocal(top);
  const wire = new T.LineBasicMaterial({ color: '#2b3a44' }),
    bulb = new T.SphereGeometry(0.045, 8, 6),
    cols = ['#ff5a4a', '#ffd36b', '#7fe0ff', '#9dff8a'].map(c => new T.MeshBasicMaterial({ color: c, toneMapped: false }));
  for (const i of [0, 1, 3, 4, 5]) {
    const to = B[i].g.localToWorld(new T.Vector3(...B[i].top));
    built.worldToLocal(to);
    const pts = [];
    for (let k = 0; k <= 12; k++) {
      const u = k / 12,
        p = top.clone().lerp(to, u);
      p.y -= Math.sin(u * Math.PI) * 0.55;
      pts.push(p);
      if (k && k < 12) {
        const m = new T.Mesh(bulb, cols[k % 4]);
        m.position.copy(p);
        m.position.y -= 0.05;
        built.add(m);
      }
    }
    built.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), wire));
  }
  // a few barrels and a sled about the place
  for (const [x, z] of [
    [1.2, -1.3],
    [1.45, -1.1],
    [-1.6, 1.0],
  ])
    mesh(cyl(0.17, 0.17, 0.42), ORANGE, x, 0.21, z, built);
}
// who works here: lit windows for buildings with a penguin at them
export function occupy(n) {
  B.forEach((b, i) => {
    b.on = i < n;
    b.glow.emissiveIntensity = b.on ? 1.3 : 0.12;
  });
}
export function react(i, ok) {
  const b = B[i];
  if (!b) return;
  const p = b.g.position;
  if (ok) {
    b.pulse = 1;
    b.s = 1;
    burst(p.x, 1.6, p.z, 10, 2.2);
    if (i === 3) b.swing = (b.swing || 0) + Math.PI / 2;
    if (i === 2) b.aim = (Math.random() - 0.5) * 2;
  } else {
    b.shake = 1;
    for (let k = 0; k < 12; k++)
      puff(
        p.x + (Math.random() - 0.5),
        1.2,
        p.z + (Math.random() - 0.5),
        (Math.random() - 0.5) * 2,
        1 + Math.random(),
        (Math.random() - 0.5) * 2,
        0.2,
        0.9,
        GREY,
        1,
      );
  }
}
export function launchBalloon() {
  const b = B[5];
  if (b && !b.fly) b.fly = 0.001;
}
export function cheerAll() {
  B.forEach((b, i) => {
    b.pulse = 1;
    b.s = 1.4;
    const p = b.g.position;
    burst(p.x, 2, p.z, 16, 3);
  });
}

// ---------- what each console game does to the base ----------
const fx = [],
  SPARK = new T.Color('#ffe27a'),
  ORANGEC = new T.Color('#ff9a4a'),
  WHITEC = new T.Color('#ffffff'),
  CYAN = new T.Color('#7fe0ff');
const ringM = new T.MeshBasicMaterial({ color: '#7fe0ff', transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false });
function topOf(i, up = 0) {
  const b = B[i];
  const p = b.g.localToWorld(new T.Vector3(b.top[0], b.top[1] + up, b.top[2]));
  deck.worldToLocal(p);
  return p;
}
function ring(p, col) {
  const r = new T.Mesh(new T.TorusGeometry(0.25, 0.035, 6, 32), ringM.clone());
  r.material.color.set(col);
  r.position.copy(p);
  r.rotation.x = Math.PI / 2;
  deck.add(r);
  fx.push({ k: 'ring', o: r, t: 0, T: 1 });
}
function rocket(p, col = '#ff6b57') {
  const m = new T.Mesh(new T.SphereGeometry(0.09, 8, 6), new T.MeshBasicMaterial({ color: col, toneMapped: false }));
  m.position.copy(p);
  deck.add(m);
  fx.push({ k: 'rocket', o: m, t: 0, T: 1.1, vy: 7, col });
}
export function fxKind(kind, i, v = 0) {
  const b = B[i];
  if (!b) return;
  const p = topOf(i),
    g0 = b.g.position;
  b.pulse = Math.max(b.pulse, 0.6);
  switch (kind) {
    case 'valve':
      for (let k = 0; k < 14; k++)
        puff(
          p.x + (Math.random() - 0.5) * 0.3,
          p.y,
          p.z + (Math.random() - 0.5) * 0.3,
          (Math.random() - 0.5) * 0.6,
          3 + Math.random() * 2,
          (Math.random() - 0.5) * 0.6,
          0.22,
          1.3,
          WHITEC,
          -0.5,
        );
      break;
    case 'fuse':
      burst(p.x, p.y, p.z, 14, 2.4);
      b.glow.emissiveIntensity = 4;
      setTimeout(() => {
        b.glow.emissiveIntensity = b.on ? 1.3 : 0.12;
      }, 160);
      break;
    case 'tuner':
    case 'morse':
    case 'dish':
      ring(p, kind === 'morse' ? '#ffd36b' : '#7fe0ff');
      setTimeout(() => ring(p, '#7fe0ff'), 160);
      if (kind === 'dish' && i === 2) b.aim = (v - 1) * 0.9;
      break;
    case 'catch':
      for (let k = 0; k < 3; k++) toss([g0.x, g0.z], [g0.x + (Math.random() - 0.5) * 1.6, g0.z + (Math.random() - 0.5) * 1.6]);
      break;
    case 'scale':
    case 'vault':
    case 'stamp':
      burst(p.x, p.y + 0.2, p.z, 12, 2);
      for (let k = 0; k < 6; k++) puff(p.x, p.y, p.z, (Math.random() - 0.5) * 3, 2 + Math.random() * 2, (Math.random() - 0.5) * 3, 0.08, 1, SPARK, 3);
      break;
    case 'bunk':
      b.glow.emissiveIntensity = 0.05;
      setTimeout(() => {
        b.glow.emissiveIntensity = b.on ? 1.3 : 0.12;
      }, 600);
      for (let k = 0; k < 3; k++) setTimeout(() => puff(p.x, p.y, p.z, 0.3, 0.8, 0, 0.12, 1.4, WHITEC, -0.3), k * 200);
      break;
    case 'heater':
      for (let k = 0; k < 10; k++)
        puff(p.x, p.y, p.z, (Math.random() - 0.5) * 0.4, 1.6 + Math.random(), (Math.random() - 0.5) * 0.4, 0.2, 1.4, ORANGEC, -0.6);
      break;
    case 'scope':
      b.glow.emissiveIntensity = 4;
      setTimeout(() => {
        b.glow.emissiveIntensity = b.on ? 1.3 : 0.12;
      }, 300);
      for (let k = 0; k < 8; k++)
        puff(p.x, p.y, p.z, (Math.random() - 0.5) * 2, 1 + Math.random() * 2, (Math.random() - 0.5) * 2, 0.07, 0.8, CYAN, 0);
      break;
    case 'drill':
      view.shake = Math.max(view.shake, 0.12);
      for (let k = 0; k < 16; k++)
        puff(
          g0.x + (Math.random() - 0.5),
          0.1,
          g0.z + (Math.random() - 0.5),
          (Math.random() - 0.5) * 3,
          1 + Math.random() * 2,
          (Math.random() - 0.5) * 3,
          0.07,
          0.7,
          WHITEC,
          4,
        );
      break;
    case 'key':
      rocket(p);
      break;
    case 'flags':
      burst(p.x, p.y + 0.4, p.z, 10, 2);
      break;
  }
}
// the all-hands beacon: a beam of light off the radio mast
let beam = null;
export function beacon() {
  if (!beam) {
    beam = new T.Mesh(
      new T.CylinderGeometry(0.12, 0.7, 30, 16, 1, true),
      new T.MeshBasicMaterial({
        color: '#fff3b0',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: T.AdditiveBlending,
        side: T.DoubleSide,
        toneMapped: false,
      }),
    );
    deck.add(beam);
  }
  const p = topOf(2);
  beam.position.set(p.x, p.y + 15, p.z);
  beam.t = 4;
  for (let k = 0; k < 5; k++) setTimeout(() => rocket(topOf(2), ['#ff6b57', '#ffd36b', '#7fe0ff', '#9dff8a', '#ff8fd0'][k]), k * 250);
}
// a cargo plane flies over and drops a crate when a mission succeeds
let air = null;
export function plane() {
  if (!air) {
    air = new T.Group();
    const body = mesh(new T.CylinderGeometry(0.28, 0.2, 2.6, 10), M('#f4f6f8'), 0, 0, 0, air);
    body.rotation.z = Math.PI / 2;
    mesh(box(0.5, 0.06, 3.2), RED, 0, 0.05, 0, air);
    mesh(box(0.12, 0.55, 0.05), RED, -1.15, 0.3, 0, air);
    mesh(box(0.3, 0.05, 1.1), RED, -1.15, 0.1, 0, air);
    air.visible = false;
    deck.add(air);
  }
  air.visible = true;
  air.t = 0;
  air.drop = false;
}
let crate = null;
// ---------- sky dressing: northern lights and searchlights at night ----------
let aurora = null,
  lights = null,
  skyNow = 'day';
function dress() {
  if (aurora) return;
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    uniforms: { t: { value: 0 }, a: { value: 0 } },
    vertexShader:
      'varying vec2 vUv; uniform float t; void main(){ vUv=uv; vec3 p=position; p.z+=sin(p.x*.12+t*.4)*3.0; p.y+=sin(p.x*.2+t*.7)*.6; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0); }',
    fragmentShader:
      'varying vec2 vUv; uniform float t; uniform float a; void main(){ float band=smoothstep(0.0,.25,vUv.y)*smoothstep(1.0,.35,vUv.y); float w=.55+.45*sin(vUv.x*40.0+t*1.3)*sin(vUv.x*13.0-t*.6); vec3 c=mix(vec3(.15,1.0,.55),vec3(.55,.35,1.0),vUv.y); gl_FragColor=vec4(c*band*w*a,band*w*a*.8); }',
  });
  aurora = new T.Group();
  for (let k = 0; k < 3; k++) {
    const m = new T.Mesh(new T.PlaneGeometry(90, 14, 60, 1), mat);
    m.position.set(Math.cos(k * 2.1) * 30, 9 + k * 2.5, Math.sin(k * 2.1) * 30);
    m.lookAt(0, 9, 0);
    aurora.add(m);
  }
  aurora.mat = mat;
  deck.add(aurora);
  lights = new T.Group();
  const lm = new T.MeshBasicMaterial({
    color: '#fff6d0',
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    toneMapped: false,
  });
  for (let k = 0; k < 2; k++) {
    const c = new T.Mesh(new T.CylinderGeometry(0.05, 1.6, 12, 16, 1, true), lm);
    c.geometry.translate(0, 6, 0);
    const piv = new T.Group();
    piv.add(c);
    lights.add(piv);
  }
  deck.add(lights);
}
// ---------- upgrade buildings between the stations, near the water ----------
const UPB = {},
  upSpot = j => spotOf(j + 0.5, 4.45);
const BUILDUP = {
  greenhouse(g) {
    mesh(box(1.1, 0.7, 0.8), new T.MeshStandardMaterial({ color: '#bff5d0', transparent: true, opacity: 0.55, roughness: 0.1 }), 0, 0.35, 0, g);
    mesh(box(1.14, 0.06, 0.84), WHITE, 0, 0.72, 0, g);
    for (const x of [-0.3, 0, 0.3]) mesh(new T.SphereGeometry(0.13, 8, 6), GREEN, x, 0.2, 0, g);
    const gl = glowMat('#9dff8a');
    gl.emissiveIntensity = 0.6;
    mesh(box(0.9, 0.04, 0.04), gl, 0, 0.66, 0.4, g);
  },
  helipad(g) {
    mesh(cyl(0.75, 0.75, 0.06, 24), DARK, 0, 0.03, 0, g);
    mesh(box(0.12, 0.02, 0.6), YEL, -0.18, 0.07, 0, g);
    mesh(box(0.12, 0.02, 0.6), YEL, 0.18, 0.07, 0, g);
    mesh(box(0.36, 0.02, 0.12), YEL, 0, 0.07, 0, g);
    for (let k = 0; k < 8; k++) {
      const a = k * 0.785;
      mesh(new T.SphereGeometry(0.04, 6, 4), glowMat('#ff6b57'), Math.cos(a) * 0.7, 0.08, Math.sin(a) * 0.7, g);
    }
  },
  lamp(g) {
    mesh(cyl(0.05, 0.07, 2.4), METAL, 0, 1.2, 0, g);
    const o = mesh(new T.SphereGeometry(0.24, 16, 12), glowMat('#b58cff'), 0, 2.5, 0, g);
    o.material.emissiveIntensity = 2;
  },
  rocket(g) {
    mesh(cyl(0.5, 0.55, 0.12, 16), DARK, 0, 0.06, 0, g);
    mesh(cyl(0.16, 0.2, 1.1, 14), WHITE, 0, 0.72, 0, g);
    mesh(new T.ConeGeometry(0.16, 0.35, 14), RED, 0, 1.44, 0, g);
    for (let k = 0; k < 3; k++) {
      const f = mesh(box(0.04, 0.3, 0.22), RED, Math.cos(k * 2.09) * 0.18, 0.3, Math.sin(k * 2.09) * 0.18, g);
      f.rotation.y = -k * 2.09;
    }
  },
  hotel(g) {
    const ice = new T.MeshStandardMaterial({ color: '#cfefff', transparent: true, opacity: 0.8, roughness: 0.15 });
    for (const [x, y, z, w] of [
      [-0.3, 0.25, 0, 0.55],
      [0.3, 0.25, 0, 0.55],
      [0, 0.72, 0, 0.6],
    ])
      mesh(box(w, 0.5, 0.6), ice, x, y, z, g);
    const gl = glowMat('#7fe0ff');
    gl.emissiveIntensity = 0.8;
    mesh(box(0.2, 0.3, 0.02), gl, 0, 0.2, 0.31, g);
  },
};
export function setUpgrades(list) {
  if (!built) return;
  const order = ['greenhouse', 'helipad', 'lamp', 'rocket', 'hotel'];
  order.forEach((id, j) => {
    const want = list.includes(id);
    if (want && !UPB[id]) {
      const g = new T.Group(),
        [x, z] = upSpot(j),
        a = angleOf(j + 0.5);
      g.position.set(x, 0, z);
      g.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
      BUILDUP[id](g);
      built.add(g);
      UPB[id] = g;
      g.scale.setScalar(0.01);
      g.grow = 0;
      burst(x, 1, z, 20, 3);
    }
    if (!want && UPB[id]) {
      built.remove(UPB[id]);
      delete UPB[id];
    }
  });
}
function tickExtras(t, dt) {
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i];
    f.t += dt;
    const u = f.t / f.T;
    if (f.k === 'ring') {
      f.o.scale.setScalar(1 + u * 6);
      f.o.material.opacity = 0.8 * (1 - u);
      f.o.position.y += dt * 0.6;
    }
    if (f.k === 'rocket') {
      f.o.position.y += f.vy * dt;
      f.vy -= 4 * dt;
      puff(f.o.position.x, f.o.position.y, f.o.position.z, 0, -0.5, 0, 0.07, 0.5, ORANGEC, 0);
      if (u >= 1) {
        const p = f.o.position;
        burst(p.x, p.y, p.z, 26, 4.2);
      }
    }
    if (u >= 1) {
      deck.remove(f.o);
      f.o.geometry.dispose();
      f.o.material.dispose?.();
      fx.splice(i, 1);
    }
  }
  if (beam) {
    beam.t = Math.max(0, (beam.t || 0) - dt);
    beam.material.opacity = Math.min(0.5, beam.t * 0.3) * (0.8 + 0.2 * Math.sin(t * 20));
    beam.visible = beam.t > 0;
  }
  if (air && air.visible) {
    air.t += dt;
    const u = air.t / 6;
    air.position.set(-26 + u * 52, 8.5 - Math.sin(u * Math.PI) * 1.2, -6 + u * 8);
    air.rotation.set(Math.sin(t * 2) * 0.05, -0.15, 0);
    if (!air.drop && air.position.x > -2) {
      air.drop = true;
      if (!crate) {
        crate = new T.Group();
        mesh(box(0.45, 0.45, 0.45), WOOD, 0, 0, 0, crate);
        const chute = mesh(
          new T.SphereGeometry(0.7, 14, 6, 0, 6.283, 0, 1.3),
          new T.MeshStandardMaterial({ color: '#ff8a3a', side: T.DoubleSide }),
          0,
          1.4,
          0,
          crate,
        );
        chute.castShadow = false;
        deck.add(crate);
      }
      crate.visible = true;
      crate.position.copy(air.position);
      crate.vy = 0;
    }
    if (u > 1) air.visible = false;
  }
  if (crate && crate.visible) {
    crate.vy = Math.min(crate.vy + dt * 4, 1.6);
    crate.position.y -= crate.vy * dt;
    crate.rotation.y += dt;
    if (crate.position.y < 0.25) {
      crate.visible = false;
      burst(crate.position.x, 0.6, crate.position.z, 30, 3.5);
      for (let k = 0; k < 10; k++)
        puff(crate.position.x, 0.3, crate.position.z, (Math.random() - 0.5) * 3, 1, (Math.random() - 0.5) * 3, 0.2, 0.9, WHITEC, 2);
    }
  }
  for (const id in UPB) {
    const g = UPB[id];
    if (g.grow < 1) {
      g.grow = Math.min(1, g.grow + dt * 1.6);
      const e = 1 + Math.sin(g.grow * Math.PI) * 0.25;
      g.scale.setScalar(g.grow * e);
    }
  }
  if (aurora) {
    const night = skyNow === 'night' ? 1 : skyNow === 'dusk' ? 0.35 : 0;
    aurora.mat.uniforms.t.value = t;
    aurora.mat.uniforms.a.value += (night - aurora.mat.uniforms.a.value) * Math.min(1, dt);
    aurora.visible = aurora.mat.uniforms.a.value > 0.01;
    const p = topOf(2);
    lights.position.set(p.x, p.y - 0.2, p.z);
    lights.children.forEach((c, k) => {
      c.rotation.set(1.0 + Math.sin(t * 0.5 + k) * 0.25, t * 0.45 + k * Math.PI, 0);
      c.children[0].material.opacity = 0.16 * aurora.mat.uniforms.a.value;
    });
    lights.visible = night > 0.3;
  }
}

// a fish flies from the penguin who did the job to the one who asked for it
const fishG = (() => {
  const a = new T.ConeGeometry(0.09, 0.32, 10);
  a.rotateZ(-Math.PI / 2);
  const tail = new T.ConeGeometry(0.08, 0.14, 3);
  tail.rotateZ(Math.PI / 2);
  tail.translate(-0.2, 0, 0);
  return [a, tail];
})();
const fishM = M('#3d8ee8', { roughness: 0.35, metalness: 0.2 }),
  flying = [];
export function toss(a, b, done) {
  const g = new T.Group();
  fishG.forEach(x => mesh(x, fishM, 0, 0, 0, g));
  g.position.set(a[0], 1.1, a[1]);
  deck.add(g);
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  flying.push({ g, a, b, t: 0, T: 0.55 + d * 0.06, h: 1.4 + d * 0.22, done });
}
// the station goes under at the end, and comes back up for the next game
let sunk = 0,
  sinkTo = 0;
export function sink(on) {
  sinkTo = on ? 1 : 0;
  if (on) {
    for (const b of B) {
      const p = b.g.position;
      splash(p.x, p.z);
    }
    buildFloe(0, RMAX, 2.4, true);
    iceNow = 2.4;
    view.shake = 0.5;
  }
}
export function tickBase(t, dt) {
  for (let i = flying.length - 1; i >= 0; i--) {
    const f = flying[i];
    f.t += dt;
    const u = Math.min(1, f.t / f.T);
    const x = f.a[0] + (f.b[0] - f.a[0]) * u,
      z = f.a[1] + (f.b[1] - f.a[1]) * u,
      y = 1.1 + Math.sin(u * Math.PI) * f.h;
    f.g.lookAt(x + (f.b[0] - f.a[0]) * 0.01, y + Math.cos(u * Math.PI) * f.h * 0.03, z + (f.b[1] - f.a[1]) * 0.01);
    f.g.position.set(x, y, z);
    f.g.rotateX(t * 20);
    if (Math.random() < 0.5) puff(x, y, z, 0, 0.2, 0, 0.06, 0.35, WARM, 0);
    if (u >= 1) {
      deck.remove(f.g);
      flying.splice(i, 1);
      burst(x, y, z, 8, 1.6);
      f.done?.();
    }
  }
  sunk += (sinkTo - sunk) * Math.min(1, dt * (sinkTo ? 0.7 : 3));
  B.forEach((b, i) => {
    b.g.position.y = -sunk * (1.2 + (i % 3) * 0.3);
    b.g.rotation.z = sunk * (i % 2 ? 0.25 : -0.2);
    b.g.rotation.x = sunk * 0.15 * ((i % 3) - 1);
  });
  tickExtras(t, dt);
  for (const b of B) {
    b.pulse = Math.max(0, b.pulse - dt * 2.2);
    b.shake = Math.max(0, b.shake - dt * 2.5);
    b.s = Math.max(0, b.s - dt * 0.7);
    const q = Math.sin(b.pulse * Math.PI * 2.5) * b.pulse;
    b.inner.scale.set(1 + q * 0.07, 1 - q * 0.09, 1 + q * 0.07);
    b.inner.rotation.z = Math.sin(t * 40) * 0.05 * b.shake;
    b.tick(t, b.s, dt, b);
  }
}
// the ice sheet: 10 is a full floe, 0 is gone
let iceNow = -1;
const SKIES = ['day', 'dusk', 'night'];
export const radiusOf = run => 4.75 + Math.max(0, run) * 0.295;
export function setIce(run, season = 1) {
  const r = radiusOf(run),
    sky = SKIES[(season - 1) % 3];
  showWarn(run > 0 && run <= 3 ? r : 0);
  if (sinkTo && run >= 10) sinkTo = 0;
  if (iceNow < 0 || Math.abs(r - iceNow) > 0.01) {
    const melt = iceNow > 0 && r < iceNow;
    buildFloe(0, RMAX, r, melt);
    if (melt) {
      view.shake = Math.max(view.shake, 0.25);
      view.dv -= 0.6;
    }
    iceNow = r;
  }
  setSky(sky);
  skyNow = sky;
}
export async function loadSkies() {
  for (const s of ['night', 'dusk', 'day']) {
    setSky(s);
    await skyReady;
  }
}
export { WARM };

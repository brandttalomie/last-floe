// Floe Station: the research base the crew runs. Six buildings in a ring on the floe, doors facing the sea,
// each crew penguin standing outside its own. Everything here is looks only; the game decides what happens.
import * as T from 'three';
import { deck, puff, burst, view, buildFloe, setSky, skyReady } from '../js/world.js';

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
export function tickBase(t, dt) {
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
}
export async function loadSkies() {
  for (const s of ['night', 'dusk', 'day']) {
    setSky(s);
    await skyReady;
  }
}
export { WARM };

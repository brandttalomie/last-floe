// Two long dances that share one button. With ultra violence on: a very small vape and a very long think. Without it, or on a
// phone that is kept clean: a slushie, drunk far too fast. Both leave a mark for a while, and neither changes how anybody plays.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { stand } from './batch.js';
import { puff } from '../world.js';
export const HOT = 13,
  COLD = 90, // never sent to anybody, so it stays clear of the numbers in EMOTES
  LONG = 6.8, // seconds, start to finish
  AFTER = 20; // and how long it shows on your face
const { sin, cos, PI, min, max, random } = Math,
  st = (a, b, x) => {
    const k = min(1, max(0, (x - a) / (b - a)));
    return k * k * (3 - 2 * k);
  },
  arc = (a, b, x) => (x > a && x < b ? sin(((x - a) / (b - a)) * PI) : 0),
  r2 = () => random() - 0.5;
const paint = (g, f) => {
  const p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    q = new T.Color();
  for (let i = 0; i < p.count; i++) {
    f(q, p.getX(i), p.getY(i), p.getZ(i));
    q.toArray(c, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  return g;
};
const flat = L => mergeGeometries(L.map(g => (g.index ? g.toNonIndexed() : g)));
let kit = null;
function make(EA) {
  const eye = put => {
    const P = [];
    for (const s of [-1, 1])
      for (const g of put(s)) {
        g.rotateY(s * EA);
        g.translate(s * sin(EA) * 0.181, 0, 0.03 + cos(EA) * 0.181);
        P.push(g);
      }
    return flat(P);
  };
  const ball = (r, f) => paint(new T.SphereGeometry(r, 26, 20).scale(1, 1, 0.5), f);
  return {
    mat: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.28 }),
    dull: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }),
    glow: new T.MeshBasicMaterial({ color: '#7dffb0', toneMapped: false }),
    ice: new T.MeshStandardMaterial({ color: '#bfeeff', roughness: 0.08, emissive: '#4fb8e8', emissiveIntensity: 0.25 }),
    // bloodshot
    red: eye(s => [
      ball(0.059, (c, x, y) => {
        const r = Math.hypot(x, y + 0.015),
          v = Math.abs(sin(Math.atan2(y, x) * 4.5 + s)) < 0.22 && r > 0.022;
        c.set(v ? '#c40d08' : '#ff9d92').lerp(new T.Color('#d8100a'), min(1, max(0, (Math.hypot(x, y) - 0.03) / 0.02)));
        if (r < 0.021) c.set('#120a0a');
      }),
      paint(new T.SphereGeometry(0.006, 8, 6).translate(-0.007, -0.009, 0.0292), c => c.set('#fff')),
    ]),
    // and the lids, halfway down
    lid: eye(s => [
      paint(
        new T.SphereGeometry(0.064, 26, 14, 0, PI * 2, 0, PI * 0.47)
          .scale(1, 1, 0.56)
          .rotateX(0.16)
          .rotateZ(s * -0.2)
          .translate(0, 0.005, 0),
        c => c.set('#ffffff'),
      ),
    ]),
    // both pupils have gone to look at the beak
    cross: eye(s => [
      ball(0.053, c => c.set('#f6fbff')),
      paint(new T.SphereGeometry(0.0165, 14, 10).scale(1, 1, 0.5).translate(-s * 0.021, -0.006, 0.0225), c => c.set('#0c0a0c')),
    ]),
    vape: flat([
      paint(new RoundedBoxGeometry(0.105, 0.19, 0.062, 3, 0.022), (c, x, y) =>
        c.set('#ff4fa0').lerp(new T.Color('#32d6ff'), min(1, max(0, 0.5 + y * 5))),
      ),
      paint(new T.CapsuleGeometry(0.02, 0.055, 4, 12).rotateX(0.5).translate(0, 0.125, -0.022), c => c.set('#20242c')),
    ]),
    led: new T.SphereGeometry(0.017, 12, 10).translate(0, -0.045, 0.034),
    cup: flat([
      paint(new T.CylinderGeometry(0.17, 0.115, 0.36, 28), (c, x, y) => c.set(Math.abs((y + 0.18) % 0.12) < 0.05 ? '#ff5a4a' : '#fff8ee')),
      paint(new T.SphereGeometry(0.158, 26, 14, 0, PI * 2, 0, PI / 2).scale(1, 0.75, 1).translate(0, 0.18, 0), (c, x, y, z) =>
        c.set(sin(x * 60) * sin(z * 60) > 0.2 ? '#8ae6ff' : '#2fb5ff'),
      ),
      paint(new T.CylinderGeometry(0.017, 0.017, 0.42, 10).rotateX(-0.3).translate(0, 0.33, -0.02), c => c.set('#ffd83d')),
    ]),
    icicles: flat(
      [
        [-0.03, 0.09, 0.3],
        [0.025, 0.12, 0.33],
        [0, 0.075, 0.37],
      ].map(([x, l, z]) => new T.ConeGeometry(0.0125, l, 8).rotateX(PI).translate(x, 0.105 - l / 2, z)),
    ),
  };
}
// The moves. o is the pose that dance() in penguin.js hands out, d the seconds since it began.
export function moves(m, o, d) {
  if (m === HOT) {
    const get = st(0.45, 0.95, d) * (1 - st(3.85, 4.3, d)),
      drag = st(1, 2.3, d) * (1 - st(2.75, 3, d)),
      cough = d > 2.75 && d < 3.75 ? Math.abs(sin((d - 2.75) * 9.4)) * (1 - (d - 2.75) * 0.7) : 0,
      gone = st(3.8, 4.5, d);
    o.hy = 1.05 * (arc(0.02, 0.3, d) - arc(0.28, 0.6, d)) + 0.62 * gone * st(4.5, 5, d) * (1 - st(6.1, 6.5, d));
    o.fr = 0.1 + (0.1 - 0.6) * get + 0.35 * cough;
    o.swing = -2.05 * get;
    o.hx = -0.34 * drag + 0.55 * cough + 0.16 * gone;
    o.sq = 0.17 * drag - 0.2 * cough;
    o.pitch = -0.13 * drag + 0.34 * cough - 0.1 * gone;
    o.x = d > 2.25 && d < 2.8 ? 0.018 * sin(d * 85) : 0.05 * gone * sin(d * 1.5);
    o.eye = d < 0.6 ? 1.15 : 1 + 0.45 * drag;
    o.puff = drag;
    o.roll = 0.13 * gone * sin((d - 3.8) * 1.7);
    o.hz = 0.2 * gone * sin((d - 3.8) * 1.7 + 0.8);
    // its own flipper. Look at it. LOOK at it
    const l = st(4.4, 4.95, d) * (1 - st(6.1, 6.5, d));
    o.fl = 0.1 + 0.05 * l;
    o.swingL = -1.75 * l + 0.1 * l * sin(d * 5);
    return o;
  }
  const up = st(0, 0.45, d) * (1 - st(2.45, 2.75, d)),
    sip = st(0.5, 2.1, d) * (1 - st(2.3, 2.5, d)),
    ow = st(2.6, 2.75, d) * (1 - st(5.1, 5.4, d)),
    ok = st(5.3, 5.6, d);
  o.fl = o.fr = 0.1 - 0.35 * up - 0.55 * ow + 1.3 * arc(5.35, 6.2, d);
  o.swing = o.swingL = -1.35 * up - 2.55 * ow;
  o.hx = -0.1 * sip + 0.3 * ow;
  o.sq = 0.12 * sip - 0.12 * ow;
  o.puff = 0.7 * sip;
  o.x = 0.045 * sin(d * 62) * ow;
  o.y = 0.13 * Math.abs(sin(d * 13)) * ow + 0.3 * arc(5.35, 5.75, d);
  o.yaw = 0.9 * sin((d - 2.7) * 3.1) * ow;
  o.roll = 0.15 * sin(d * 8) * ow;
  o.eye = 1 + 0.4 * st(2.3, 2.5, d);
  o.smile = ok > 0.5 || (sip > 0.3 && d < 1.9);
  return o;
}
const PINK = new T.Color('#e9e4f6'),
  MIST = new T.Color('#f6f7fb'),
  FROST = new T.Color('#9fe8ff');
// a fish, as a closed line: [x, y]
const FISH = [];
for (let i = 0; i < 26; i++) {
  const a = (i / 26) * PI * 2;
  FISH.push([cos(a) * 0.5 - 0.1, sin(a) * 0.29]);
}
for (let i = 0; i < 6; i++) FISH.push([0.4 + i * 0.07, 0.07 + i * 0.045], [0.4 + i * 0.07, -0.07 - i * 0.045], [0.78, -0.27 + i * 0.105]);
// Runs after the pose has been set. d is seconds into the dance, or -1 when it is only the after-effects.
export function ride(k, d, dt, EA, eyeY, hue) {
  const p = k.p;
  if (d < 0 && !(k.buzz > 0)) {
    if (p.hot) {
      for (const n in p.hot) p.hot[n].visible = false;
      p.eye.visible ||= !p.ko.visible && !p.happy.visible;
    }
    if (p.spec) {
      p.slip = 0;
      p.spec.position.set(0, 0, 0);
      p.spec.rotation.x = 0;
    }
    k.buzz = 0;
    return;
  }
  kit ||= make(EA);
  const h = (p.hot ||= (() => {
    const add = (g, m, to, y = 0) => {
      const x = stand(g, m, { cast: true });
      x.position.y = y;
      x.visible = false;
      to.add(x);
      return x;
    };
    return {
      red: add(kit.red, kit.dull, p.head, eyeY),
      lid: add(kit.lid, new T.MeshStandardMaterial({ color: hue || '#3a3f47', roughness: 0.8 }), p.head, eyeY),
      cross: add(kit.cross, kit.mat, p.head, eyeY),
      ice: add(kit.icicles, kit.ice, p.head),
      vape: add(kit.vape, kit.mat, p.tilt),
      led: add(kit.led, kit.glow, p.tilt),
      cup: add(kit.cup, kit.mat, p.tilt),
    };
  })());
  const hot = d >= 0 ? k.mood === HOT : k.buzzK === HOT;
  if (d < 0) k.buzz -= dt;
  else if (d > (hot ? 3.3 : 2.6)) {
    k.buzz = AFTER;
    k.buzzK = k.mood;
  } else if (d < 0.3) k.buzz = 0;
  const lit = k.buzz > 0,
    shut = p.ko.visible,
    pain = !hot && d > 2.6 && d < 5.2;
  h.red.visible = h.lid.visible = lit && hot && !shut;
  if (p.spec) {
    // glasses slip down the beak, or nobody would see the eyes
    p.slip = (p.slip || 0) + ((h.red.visible ? 1 : 0) - (p.slip || 0)) * min(1, dt * 5);
    p.spec.position.set(0, -0.085 * p.slip, 0.075 * p.slip);
    p.spec.rotation.x = 0.16 * p.slip;
  }
  h.cross.visible = pain && !shut;
  h.ice.visible = lit && !hot;
  if (h.red.visible || h.cross.visible) p.eye.visible = p.happy.visible = false;
  // now and then the lids win
  if (h.red.visible) h.red.scale.y = sin(k.buzz * 0.9) > 0.93 ? 0.3 : 1;
  if (h.cross.visible) h.cross.scale.setScalar(1 + 0.03 * sin(d * 40));
  h.vape.visible = h.led.visible = h.cup.visible = false;
  if (d < 0) return;
  const out = (up, z) => {
    // a point in front of the beak
    const a = p.g.rotation.y;
    return [k.x + sin(a) * z, k.y + up, k.z + cos(a) * z, sin(a), cos(a)];
  };
  if (hot) {
    const u = st(0.4, 0.95, d) * (1 - st(3.85, 4.3, d));
    if (u > 0.02) {
      h.vape.visible = true;
      h.vape.position.set(0.1 - 0.06 * u, 0.5 + 0.56 * u, 0.4 + 0.17 * u);
      h.vape.rotation.set(0.12 * u, 0, 0.5 * (1 - u));
      h.vape.scale.setScalar(0.5 + 0.5 * min(1, u * 2));
      h.led.visible = d > 1 && d < 2.4;
      h.led.position.copy(h.vape.position);
      h.led.scale.setScalar(1 + 0.35 * sin(d * 24));
    }
    if (d > 2.78 && d < 3.7) {
      // it was more than it looked
      const [x, y, z, a, b] = out(1.18, 0.5);
      for (let i = random() < dt * 150 ? 3 : 1; i--;) {
        const v = 1.1 + random() * 2.2;
        puff(
          x + r2() * 0.1,
          y,
          z + r2() * 0.1,
          a * v + r2() * 1.7,
          0.3 + random() * 0.9,
          b * v + r2() * 1.7,
          0.42 + random() * 0.5,
          1.7 + random() * 1.1,
          random() < 0.4 ? PINK : MIST,
          -0.35,
        );
      }
    }
    if (d > 3.72 && !k.fishy) {
      k.fishy = 1;
      const [x, y, z, a, b] = out(1.3, 0.62);
      for (const [u, v] of FISH)
        puff(x + b * u * 0.3, y + v * 0.3, z - a * u * 0.3, a * 0.32 + b * u * 0.34, 0.24 + v * 0.34, b * 0.32 - a * u * 0.34, 0.15, 2.9, MIST, 0);
    }
    if (d > 4 && random() < dt * 5) {
      const [x, y, z] = out(1.75, 0.1);
      puff(x, y, z, r2() * 0.2, 0.35, r2() * 0.2, 0.2, 1.5, MIST, -0.1);
    }
    if (d < 1) k.fishy = 0;
  } else {
    const u = st(0, 0.45, d) * (1 - st(2.5, 2.8, d));
    if (u > 0.02) {
      h.cup.visible = true;
      h.cup.position.set(0, 0.42 + 0.33 * u, 0.5 + 0.05 * u);
      h.cup.scale.setScalar(min(1, u * 1.6));
    }
    if (pain && random() < dt * 34) {
      const [x, y, z] = out(1.5, 0);
      puff(x + r2() * 0.5, y, z + r2() * 0.5, r2() * 1.6, 0.9 + random(), r2() * 1.6, 0.13 + random() * 0.12, 0.8, FROST, 2);
    }
  }
}

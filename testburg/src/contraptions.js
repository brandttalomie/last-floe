// The snow side's weapons, built from simple machines. Each one says how it is worn (build), how it is carried (idle) and how it is worked (use).
// Places are on the body: x to the side, y up, z forward, in metres. The shoulder is at (±0.34, 0.81, 0) and a flipper reaches 0.58.
// on(t) is true once, at that moment of a use. fx is what happens in the world: see main.js.
import * as T from 'three';
import { V, C, PI, sin, cos, min, max, abs, st, lerp, clamp, box, rod, orb, tube, ringAt, wrap, coil, part, group, ball, cube, bar, setBar, Rope, belt, braces, paint } from './parts.js';
import { hAt } from './world.js';
const TAU = PI * 2,
  X1 = V(1, 0, 0),
  Z1 = V(0, 0, 1),
  tilt = r => r.k.p.tilt,
  D = V(),
  span = (o, a, b) => {
    D.copy(b).sub(a);
    const l = max(0.01, D.length());
    o.position.copy(a);
    o.quaternion.setFromUnitVectors(V(0, 1, 0), D.divideScalar(l));
    o.scale.set(1, l, 1);
  },
  // a fresh snowball swells up out of a puff of snow
  grow = (w, dt, r) => {
    w.full = min(1, w.full + dt * 3.5);
    w.ball.visible = w.full > 0.02;
    w.ball.scale.setScalar(max(0.01, r * (w.full + 0.25 * sin(w.full * PI))));
  };

const slingshot = {
  id: 'slingshot',
  name: 'Slingshot',
  color: 0,
  look: { h: 'trapper', f: 1 },
  at: 2.3,
  dur: 2.3,
  worn: 'The fork hangs from a neck strap. To shoot, it drops and both feet stand on its bar.',
  works: 'The beak bites the pouch and the whole body leans back. Flippers go out for balance.',
  tags: [['beak', 'Beak bites the pouch'], ['neck', 'Body leans back'], ['feet', 'Feet pin the fork']],
  build(r, w) {
    w.fork = group(
      part('fork', () => [
        tube(C.wood, [V(0, 0.05, 0.4), V(0, 0.3, 0.47), V(0, 0.62, 0.52)], 0.055),
        ...[-1, 1].flatMap(s => [
          tube(C.wood, [V(0, 0.56, 0.515), V(s * 0.13, 0.72, 0.53), V(s * 0.23, 0.86, 0.54), V(s * 0.25, 1.05, 0.54)], 0.045),
          orb(C.light, 0.048, V(s * 0.25, 1.06, 0.54), [1, 0.5, 1]),
          ...wrap(C.red, V(s * 0.25, 1.0, 0.54), V(0, 1, 0), 0.05, 3, 0.017),
        ]),
        rod(C.dark, V(-0.33, 0.085, 0.37), V(0.33, 0.085, 0.37), 0.034),
        orb(C.brass, 0.045, V(-0.33, 0.085, 0.37)),
        orb(C.brass, 0.045, V(0.33, 0.085, 0.37)),
        ...wrap(C.rope, V(0, 0.36, 0.48), V(0, 1, 0.2), 0.06, 7),
        ...wrap(C.rope, V(0, 0.085, 0.385), X1, 0.045, 3),
      ]),
    );
    r.k.p.g.add(w.fork);
    w.strap = [new Rope(C.red, 5, 0.018, r.k.p.g), new Rope(C.red, 5, 0.018, r.k.p.g)];
    w.band = [bar(C.red), bar(C.red)];
    w.pouch = part('pouch', () => [orb(C.dark, 0.12, V(), [1, 0.8, 0.45])]);
    w.ball = ball(0.13);
    r.k.p.g.add(...w.band, w.pouch, w.ball);
    w.full = 1;
    w.down = 0;
    w.p = V(0, 1.0, 0.6);
    w.v = V();
  },
  idle(r, w, t, dt) {
    r.both(0.27, 0.6, 0.42);
    w.want = 0;
  },
  use(r, w, u, dt, on, fx) {
    const pull = st(0.3, 1.05, u),
      strain = pull * (u < 1.2 ? 1 : 0);
    w.want = u < 1.95 ? 1 : 0;
    if (on(0.05)) r.hop(1.7);
    if (u < 0.3) r.set({ pitch: 0.12, hx: 0.16 }), r.both(0.4, 0.55, 0.36);
    else if (u < 1.2) {
      r.set({ pitch: -0.62 * pull, hx: -0.1 * pull, roll: sin(u * 47) * 0.022 * strain, hz: sin(u * 39) * 0.03 * strain });
      r.both(0.82, 0.82 + 0.05 * sin(u * 21), 0.02, 160, 18);
      r.k.feel('angry', 0.3);
    } else if (u < 1.55) {
      r.set({ pitch: 0.2, hx: 0.05, roll: 0, hz: 0 });
      r.both(0.72, 1.15 + 0.12 * sin(u * 30), 0.1, 260, 16);
    } else r.rest(), this.idle(r, w), (w.want = u < 1.95 ? 1 : 0);
    w.bite = u > 0.26 && u < 1.2;
    if (on(1.2)) {
      const p = w.ball.getWorldPosition(V());
      fx.shoot(p, fx.aim(p, 0.42, 0.95), 0.13);
      w.full = 0;
      r.k.feel('smug', 1.4);
      r.kick({ pitch: 4 });
    }
    if (u > 1.7) grow(w, dt, 0.13);
  },
  after(r, w, dt) {
    const g = r.k.p.g,
      p = r.k.p;
    w.down += (w.want - w.down) * min(1, dt * 14);
    const q = 1 - w.down;
    // hanging from the neck it goes with the body; standing on it, it stays put
    w.fork.position.set(-r.s.roll.x * q * 0.6 - p.tilt.rotation.z * q * 0.9, 0.07 * q, 0.06 * q + p.tilt.rotation.x * q * 0.8);
    w.fork.rotation.set(p.tilt.rotation.x * q, p.tilt.rotation.y * q, p.tilt.rotation.z * q);
    w.fork.updateMatrix();
    const at = (x, y, z) => V(x, y, z).applyMatrix4(w.fork.matrix),
      rest = at(0, 0.99, 0.6);
    if (w.bite) {
      const b = g.worldToLocal(r.beak());
      w.p.lerp(b, min(1, dt * 30));
      w.v.set(0, 0, 0);
    } else {
      for (let i = 0; i < 4; i++) {
        w.v.addScaledVector(D.copy(rest).sub(w.p), (900 * dt) / 4).multiplyScalar(Math.exp((-9 * dt) / 4));
        w.p.addScaledVector(w.v, dt / 4);
      }
    }
    [-1, 1].forEach((s, i) => {
      const a = at(s * 0.25, 1.0, 0.54),
        L = a.distanceTo(w.p);
      setBar(w.band[i], a, V(w.p.x + s * 0.06, w.p.y, w.p.z), clamp(0.034 - 0.018 * (L - 0.25), 0.017, 0.034));
      const n = g.worldToLocal(p.tilt.localToWorld(V(s * 0.17, 0.86, 0.17)));
      w.strap[i].set(n, at(s * 0.13, 0.72, 0.53), 0.04 + 0.05 * w.down);
    });
    w.pouch.position.copy(w.p);
    D.copy(at(0, 1.0, 0.54)).sub(w.p);
    w.pouch.rotation.x = -Math.atan2(D.y, max(0.05, D.z)) * 0.8;
    D.normalize();
    w.ball.position.copy(w.p).addScaledVector(D, w.bite ? 0.13 : 0.06);
    w.ball.position.y += 0.02;
  },
};

const crank = {
  id: 'crank',
  name: 'Crank Slinger',
  color: 1,
  look: { h: 'prop', f: 1 },
  at: 2.3,
  dur: 3.1,
  worn: 'A belly belt and shoulder braces carry the weight, so it moves with the body.',
  works: 'One flipper sits in a loop on the crank and circles from the shoulder. The other steadies the frame.',
  tags: [['shR', 'Shoulder turns the crank'], ['tipR', 'Flipper sits in a loop'], ['belly', 'Belt carries the weight']],
  build(r, w) {
    const P = tilt(r);
    P.add(
      part('crankFrame', () => [
        belt(C.dark, 0.55, 0.03),
        ...braces(C.dark, 0.55),
        box(C.wood, 0.34, 0.24, 0.05, 0, 0.5, 0.44),
        ...[-1, 1].flatMap(s => [rod(C.wood, V(s * 0.17, 0.58, 0.42), V(s * 0.17, 0.5, 0.86), 0.034), rod(C.wood, V(s * 0.17, 0.4, 0.42), V(s * 0.17, 0.5, 0.86), 0.028), rod(C.brass, V(s * 0.14, 0.5, 0.84), V(s * 0.22, 0.5, 0.84), 0.06)]),
        rod(C.iron, V(-0.22, 0.5, 0.84), V(0.36, 0.5, 0.84), 0.024),
        // hopper on two posts, low enough to see over
        ...[-1, 1].map(s => rod(C.dark, V(s * 0.13, 0.56, 0.52), V(s * 0.12, 0.76, 0.6), 0.024)),
        paint(new T.CylinderGeometry(0.19, 0.09, 0.2, 20, 1, true).translate(0, 0.84, 0.66), C.blue),
        ringAt(C.brass, V(0, 0.94, 0.66), V(0, 1, 0), 0.19, 0.018),
        paint(new T.CylinderGeometry(0.17, 0.09, 0.02, 20).translate(0, 0.8, 0.66), C.dark),
        // the drive belt from crank to wheel
        tube(C.red, [V(0.31, 0.62, 0.3), V(0.31, 0.575, 0.6), V(0.31, 0.545, 0.84), V(0.31, 0.5, 0.89), V(0.31, 0.455, 0.84), V(0.31, 0.46, 0.6), V(0.31, 0.46, 0.3), V(0.31, 0.54, 0.215)], 0.014, true, 60),
        rod(C.iron, V(0.3, 0.54, 0.3), V(0.5, 0.54, 0.3), 0.024),
        rod(C.brass, V(0.295, 0.54, 0.3), V(0.33, 0.54, 0.3), 0.08),
        rod(C.brass, V(0.295, 0.5, 0.84), V(0.33, 0.5, 0.84), 0.046),
        rod(C.wood, V(0.24, 0.56, 0.42), V(0.3, 0.54, 0.3), 0.03),
        rod(C.rope, V(-0.2, 0.56, 0.42), V(-0.37, 0.56, 0.36), 0.034),
        ringAt(C.dark, V(-0.37, 0.56, 0.36), V(0.3, -0.8, 0.5), 0.085, 0.022),
      ]),
    );
    w.wheel = group(
      part('spoons', () => [
        ...Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * TAU,
            e = V(0, cos(a) * 0.25, sin(a) * 0.25),
            n = V(0, -sin(a) * 0.85 + cos(a) * 0.5, cos(a) * 0.85 + sin(a) * 0.5).normalize();
          return [
            rod(C.light, V(), e, 0.02),
            paint(new T.SphereGeometry(0.07, 16, 8, 0, TAU, PI / 2, PI / 2).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), n)).translate(0, e.y, e.z), C.brass),
          ];
        }).flat(),
        ...[-1, 1].map(s => ringAt(C.wood, V(s * 0.06, 0, 0), X1, 0.18, 0.022)),
      ]),
    );
    w.wheel.position.set(0, 0.5, 0.84);
    w.arm = group(part('crankArm', () => [rod(C.iron, V(0, 0, 0), V(0, 0.12, 0), 0.024), orb(C.brass, 0.036, V()), rod(C.red, V(-0.01, 0.12, 0), V(0.13, 0.12, 0), 0.032), orb(C.red, 0.042, V(0.13, 0.12, 0))]));
    w.arm.position.set(0.48, 0.54, 0.3);
    w.loop = part('loop', () => [ringAt(C.dark, V(), V(0, 1, 0), 0.085, 0.024)]);
    w.snow = [[0, 0.93, 0.66, 0.1], [0.09, 0.92, 0.64, 0.08], [-0.09, 0.92, 0.67, 0.085], [0.02, 0.92, 0.75, 0.08], [-0.02, 1.0, 0.66, 0.08]].map(([x, y, z, q]) => {
      const b = ball(q);
      b.position.set(x, y, z);
      b.y0 = y;
      return b;
    });
    P.add(w.wheel, w.arm, w.loop, ...w.snow);
    w.a = 2.4;
    w.om = 0;
    w.n = 0;
  },
  idle(r, w, t, dt) {
    w.om += (0 - w.om) * min(1, dt * 5);
  },
  use(r, w, u, dt, on, fx) {
    w.om = 19 * st(0.1, 0.8, u) * (1 - st(2.25, 2.9, u));
    const go = w.om / 19;
    // the whole body rows along with the crank
    r.set({ pitch: 0.1 * go + 0.05 * go * cos(w.a), roll: 0.075 * go * sin(w.a), yaw: 0.06 * go * cos(w.a), hx: 0.05 * go });
    if (go > 0.3) r.k.feel('angry', 0.3);
    if (on(2.5)) r.k.feel('smug', 1);
    const n = Math.floor(w.a / (TAU / 5));
    if (go > 0.85 && n !== w.n) {
      const p = tilt(r).localToWorld(V(0, 0.72, 0.98));
      const v = fx.aim(p, 0.4, 0.5 + Math.random() * 0.75);
      v.x += (Math.random() - 0.5) * 0.5;
      fx.shoot(p, v, 0.07);
      r.kick({ pitch: -0.5 });
      w.shake = 1;
    }
    w.n = n;
  },
  pre(r, w, dt) {
    w.a += w.om * dt;
    w.shake = max(0, (w.shake || 0) - dt * 9);
    const h = V(0.54, 0.54 + cos(w.a) * 0.12, 0.3 + sin(w.a) * 0.12);
    r.hold(1, h, 2600, 70);
    r.hold(-1, V(-0.38, 0.55, 0.37));
    w.h = h;
  },
  after(r, w) {
    w.wheel.rotation.x = w.a * 0.8;
    w.arm.rotation.x = w.a;
    // the loop slides along the flipper as the crank goes round, because the flipper cannot bend
    w.loop.position.copy(w.h).add(V(0.02, 0, 0));
    w.loop.quaternion.setFromUnitVectors(V(0, 1, 0), D.copy(w.h).sub(V(0.342, 0.81, 0)).normalize());
    w.snow.forEach((b, i) => (b.position.y = b.y0 + 0.03 * w.shake * sin(i * 2 + w.a * 3)));
  },
};

const catapult = {
  id: 'catapult',
  back: 0.75,
  name: 'Backpack Catapult',
  color: 3,
  look: { h: 'chef', f: 1 },
  at: 2.5,
  dur: 3.2,
  worn: 'Worn as a backpack on braces and a belt. The tail props it up, like a third leg.',
  works: 'The beak yanks a cord over the shoulder. A shimmy of the hips winds the arm back down.',
  tags: [['beak', 'Beak yanks the cord'], ['neck', 'Braces take the kick'], ['tail', 'Hips wind it back']],
  build(r, w) {
    const P = tilt(r);
    P.add(
      part('packFrame', () => [
        belt(C.red, 0.45, 0.028),
        ...braces(C.red, 0.45, 0.032),
        ...[-1, 1].flatMap(s => [rod(C.wood, V(s * 0.2, 0.2, -0.42), V(s * 0.2, 0.95, -0.46), 0.036), rod(C.wood, V(s * 0.2, 0.22, -0.8), V(s * 0.2, 0.95, -0.46), 0.03), rod(C.wood, V(s * 0.2, 0.24, -0.42), V(s * 0.2, 0.24, -0.78), 0.028), rod(C.brass, V(s * 0.16, 0.93, -0.46), V(s * 0.25, 0.93, -0.46), 0.058)]),
        rod(C.iron, V(-0.24, 0.93, -0.46), V(0.24, 0.93, -0.46), 0.026),
        rod(C.dark, V(-0.22, 0.24, -0.78), V(0.22, 0.24, -0.78), 0.032),
        box(C.light, 0.42, 0.24, 0.04, 0, 0.62, -0.39),
        rod(C.blue, V(-0.18, 0.36, -0.4), V(0.18, 0.36, -0.4), 0.08),
      ]),
    );
    w.arm = group(
      part('packArm', () => {
        const cup = new T.SphereGeometry(0.28, 24, 10, 0, TAU, PI * 0.52, PI * 0.48).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), Z1)).translate(0, 0.98, 0.24);
        return [rod(C.light, V(0, -0.18, 0), V(0, 0.92, 0), 0.05, 0.038), ...wrap(C.rope, V(0, 0.5, 0), V(0, 1, 0), 0.05, 6), ...wrap(C.rope, V(0, 0.02, 0), V(0, 1, 0), 0.058, 5), paint(cup, C.tin), ringAt(C.iron, V(0, 0.98, 0.24), Z1, 0.28, 0.022)];
      }),
    );
    w.arm.position.set(0, 0.93, -0.46);
    w.ball = ball(0.28);
    w.ball.position.set(0, 0.98, 0.3);
    w.arm.add(w.ball);
    w.spring = part('packSpring', () => [coil(C.brass, 1, 0.07, 7, 0.02)]);
    w.cord = new Rope(C.rope, 7, 0.014, P);
    w.tog = part('toggle', () => [rod(C.red, V(-0.07, 0, 0), V(0.07, 0, 0), 0.028), orb(C.red, 0.034, V(-0.07, 0, 0)), orb(C.red, 0.034, V(0.07, 0, 0))]);
    P.add(w.arm, w.spring, w.tog);
    w.a = 1.8;
    w.av = 0;
    w.full = 1;
    w.t = V(0.13, 0.84, 0.36);
  },
  idle(r, w) {
    w.bite = false;
    w.go = 0;
  },
  use(r, w, u, dt, on, fx) {
    w.bite = u > 0.36 && u < 0.82;
    if (u < 0.4) r.set({ pitch: 0.06, hx: 0.42, hy: 0.32, hz: 0.1 }), r.both(0.42, 0.42, -0.12);
    else if (u < 0.62) r.set({ pitch: -0.1, hx: 0.25, hy: 0.2 }), r.both(0.5, 0.45, -0.25);
    else if (u < 0.8) r.set({ pitch: 0.1, hx: -0.35, hy: -0.45, hz: -0.2 });
    else if (u < 1.35) {
      r.set({ pitch: 0.26, hx: 0, hy: 0, hz: 0 });
      r.both(0.62, 0.95, -0.35, 200, 15);
    } else if (u < 2.55) {
      // left hip, right hip: each wiggle is a click of the ratchet
      const q = st(1.35, 1.5, u) * (1 - st(2.4, 2.55, u));
      r.set({ pitch: 0.1 * q, roll: 0.16 * q * sin((u - 1.35) * 19), yaw: 0.16 * q * cos((u - 1.35) * 19), hx: 0, hy: 0 });
      r.both(0.5, 0.5, 0.05, 240, 20);
    } else r.rest();
    if (on(0.36)) r.k.sv -= 1.5;
    if (on(0.7)) (w.go = 1), (w.av = -9);
    if (on(0.72)) r.k.feel('shock', 0.6);
    if (w.go && w.a < 0.35 && w.full > 0.5) {
      const p = w.ball.getWorldPosition(V());
      fx.shoot(p, fx.aim(p, 0.72, 0.8), 0.28);
      w.full = 0;
      w.ball.visible = false;
      r.kick({ pitch: 6 });
      r.hop(2.1);
    }
    if (on(1.35)) w.go = 0;
    if (u > 2.45) grow(w, dt, 0.28);
    if (on(2.6)) r.k.feel('smug', 1);
  },
  after(r, w, dt, u) {
    for (let i = 0; i < 5; i++) {
      const h = dt / 5;
      if (w.go) w.av += ((-0.12 - w.a) * 420 - w.av * (w.a < 0.1 ? 13 : 2)) * h;
      else {
        const click = u > 1.35 ? 1.8 * min(1, Math.floor((u - 1.35) * 6.05) / 7) : 1.8;
        w.av += ((max(click, u > 1.35 && u < 2.6 ? 0 : 1.8) - w.a) * 300 - w.av * 24) * h;
      }
      w.a += w.av * h;
    }
    w.a = min(w.a, 1.86);
    w.arm.rotation.x = -w.a;
    span(w.spring, V(0, 0.3, -0.6), V(0, 0.93 + cos(w.a) * 0.3, -0.46 - sin(w.a) * 0.3));
    const P = tilt(r);
    if (w.bite) w.t.copy(P.worldToLocal(r.beak()));
    else {
      w.t.lerp(D.set(0.14, 0.8, 0.37), min(1, dt * 9));
    }
    w.tog.position.copy(w.t);
    // over the shoulder: one piece behind, one in front
    w.cord.set(V(0.2, 0.93, -0.4), w.t, -0.09);
  },
};

const squeeze = {
  id: 'squeezebox',
  name: 'Squeezebox Blower',
  color: 4,
  look: { h: 'bow', f: 1 },
  at: 1.9,
  dur: 2.4,
  worn: 'An accordion hung from shoulder braces, with a loop at each end for a flipper.',
  works: 'Flippers swing wide to fill it, then clap it shut. The same move a penguin swims with.',
  tags: [['tipL', 'Loop on each flipper'], ['shR', 'Swimming muscles squeeze'], ['belly', 'Horn rests on the belly']],
  build(r, w) {
    const P = tilt(r);
    P.add(
      part('sqBase', () => [
        ...braces(C.purple, 0.62),
        belt(C.purple, 0.5, 0.024),
        rod(C.brass, V(0, 0.58, 0.66), V(0, 0.6, 0.78), 0.05, 0.06),
        paint(new T.CylinderGeometry(0.17, 0.055, 0.2, 24, 1, true).rotateX(PI / 2).translate(0, 0.6, 0.87), C.brass),
        ringAt(C.brass, V(0, 0.6, 0.97), Z1, 0.17, 0.018),
      ]),
    );
    w.fold = part('folds', () => Array.from({ length: 13 }, (_, i) => box(i % 2 ? C.red : C.white, 0.155, i % 2 ? 0.3 : 0.36, i % 2 ? 0.17 : 0.22, (i / 12 - 0.5) * 2 * 0.925, 0, 0)));
    w.fold.position.set(0, 0.58, 0.54);
    w.end = [-1, 1].map(s =>
      group(
        part('sqEnd' + s, () => [
          box(C.purple, 0.055, 0.4, 0.26, 0, 0, 0),
          box(C.brass, 0.062, 0.03, 0.27, 0, 0.19, 0),
          box(C.brass, 0.062, 0.03, 0.27, 0, -0.19, 0),
          ringAt(C.dark, V(s * 0.045, 0.02, -0.02), V(s * 0.25, 1, -0.2), 0.085, 0.024),
          ...(s > 0 ? [0, 1, 2, 3].map(i => box(C.white, 0.07, 0.05, 0.05, 0.01, 0.12 - i * 0.08, 0.12)) : [0, 1, 2, 3, 4, 5].map(i => orb(C.white, 0.018, V(-0.03, 0.08 - (i % 3) * 0.07, 0.07 + (i > 2 ? 0.045 : 0))))),
        ]),
      ),
    );
    P.add(w.fold, ...w.end);
    w.w = 0.22;
    w.wv = 0;
    w.to = 0.22;
  },
  idle(r, w, t) {
    w.to = 0.23 + 0.015 * sin(t * 2.1);
  },
  use(r, w, u, dt, on, fx) {
    for (const [a, big] of [
      [0, 0],
      [0.85, 1],
    ]) {
      const v = u - a;
      if (v < 0 || v > 0.85) continue;
      if (v < 0.5) {
        w.to = lerp(0.22, 0.62, st(0, 0.42, v));
        r.set({ pitch: -0.2 * st(0, 0.4, v), hx: -0.22, roll: big ? 0.06 : -0.06 });
      } else {
        w.to = 0.17;
        r.set({ pitch: 0.24, hx: 0.12, roll: 0 });
        if (v < 0.78) fx.blow(tilt(r).localToWorld(V(0, 0.6, 1.0)), 0.8 + big * 0.5);
      }
      if (on(a + 0.5)) r.k.feel('angry', 0.5), (r.k.sv += 2.4), fx.word(big ? 'HONK!' : 'PFFT!', V(0.35, 1.15, 0.9));
    }
    if (u > 1.75) r.rest(), (w.to = 0.23);
    if (on(1.8)) r.k.feel('smug', 0.9);
  },
  pre(r, w, dt) {
    for (let i = 0; i < 4; i++) {
      w.wv += (((w.to - w.w) * 520 - w.wv * 30) * dt) / 4;
      w.w += (w.wv * dt) / 4;
    }
    w.w = clamp(w.w, 0.16, 0.7);
    r.both(w.w + 0.07, 0.6, 0.5, 2600, 70);
  },
  after(r, w) {
    w.fold.scale.set(w.w, 1 + (0.2 - w.w) * 0.15, 1);
    w.end.forEach((e, i) => {
      const s = i ? 1 : -1;
      e.position.set(s * (w.w + 0.03), 0.58, 0.54);
      e.rotation.set(0, 0, -s * (w.w - 0.2) * 0.35);
    });
  },
};

const stomper = {
  id: 'stomper',
  name: 'Ice Cube Stomper',
  color: 6,
  look: { h: 'phones', f: 1 },
  at: 2.3,
  dur: 3.1,
  worn: 'Twin drainpipes on a belly belt. A hose runs from each one to a pump strapped under a foot.',
  works: 'Every stomp squeezes a pump and pops an ice cube out of that side. Waddling works it too.',
  tags: [['belly', 'Pipes ride on the belt'], ['shR', 'Flippers steady the pipes'], ['feet', 'Feet stomp the pumps']],
  build(r, w) {
    const P = tilt(r);
    P.add(
      part('stBase', () => [
        belt(C.pink, 0.5, 0.03),
        ...braces(C.pink, 0.5),
        box(C.wood, 0.5, 0.1, 0.05, 0, 0.47, 0.44),
        // an ice tray between the pipes, tipped forward so it can be seen
        box(C.tin, 0.32, 0.03, 0.2, 0, 0.66, 0.53, 0.25),
        ...[-1, 1].map(s => box(C.tin, 0.025, 0.09, 0.2, s * 0.16, 0.7, 0.53, 0.25)),
        box(C.tin, 0.32, 0.08, 0.025, 0, 0.665, 0.63, 0.25),
        rod(C.iron, V(0, 0.48, 0.46), V(0, 0.65, 0.52), 0.025),
      ]),
    );
    w.tray = [[-0.09, 0.06], [0, 0.05], [0.09, 0.06], [-0.05, -0.03], [0.05, -0.03], [0, 0.0, 1]].map(([x, z, top], i) => {
      const o = cube(0.075);
      o.position.set(x, 0.72 - z * 0.25 + (top ? 0.075 : 0), 0.53 + z);
      o.rotation.set(0.25, i * 0.7, 0);
      o.y0 = o.position.y;
      P.add(o);
      return o;
    });
    w.pipe = [-1, 1].map(s => {
      const g = group(
        part('stPipe' + s, () => [
          tube(C.blue, [V(s * 0.21, 0.36, 0.42), V(s * 0.21, 0.37, 0.52), V(s * 0.21, 0.46, 0.575), V(s * 0.21, 0.58, 0.62), V(s * 0.205, 0.66, 0.72), V(s * 0.2, 0.7, 0.9)], 0.07),
          ringAt(C.brass, V(s * 0.21, 0.46, 0.575), V(0, 1, 0.25), 0.075, 0.018),
          ringAt(C.brass, V(s * 0.205, 0.66, 0.72), V(0, 0.4, 1), 0.075, 0.018),
          ringAt(C.brass, V(s * 0.2, 0.7, 0.9), V(0, 0.2, 1), 0.075, 0.024),
          orb('#16324a', 0.066, V(s * 0.2, 0.7, 0.895), [1, 1, 0.12]),
        ]),
      );
      P.add(g);
      return g;
    });
    // the pumps stand on the ice, not on the body
    w.world = new T.Group();
    w.pump = [-1, 1].map(s => {
      const foot = r.gait.feet[s > 0 ? 1 : 0],
        base = part('pumpBase', () => [paint(new T.CylinderGeometry(0.15, 0.16, 0.024, 22).scale(0.88, 1, 1.25).translate(0, 0.012, 0), C.dark)]),
        fold = part('pumpFold', () => [0, 1, 2, 3, 4].map(i => paint(new T.CylinderGeometry(i % 2 ? 0.105 : 0.14, i % 2 ? 0.105 : 0.14, 0.2, 22).scale(0.88, 1, 1.25).translate(0, 0.1 + i * 0.2, 0), i % 2 ? C.dark : C.pink))),
        top = part('pumpTop', () => [paint(new T.CylinderGeometry(0.15, 0.15, 0.02, 22).scale(0.88, 1, 1.25), C.wood), ...[-1, 1].map(a => rod(C.brass, V(a * 0.125, 0, 0.03), V(a * 0.12, 0.06, 0.02), 0.014)), tube(C.brass, [V(-0.12, 0.05, 0.02), V(-0.06, 0.085, 0.03), V(0.06, 0.085, 0.03), V(0.12, 0.05, 0.02)], 0.018)]);
      w.world.add(base, fold, top);
      return { s, foot, base, fold, top, h: 0.1, hv: 0, up: 0, rec: 0, hose: new Rope(C.dark, 8, 0.022, w.world) };
    });
    r.base = 0.05;
    w.n = 0;
  },
  // one foot has come down on its pump
  squash(r, w, i, fx, walking) {
    const q = w.pump[i];
    q.hv = -3.4;
    q.rec = 1;
    fx.sound('pump');
    const p = tilt(r).localToWorld(V(q.s * 0.2, 0.71, 0.98));
    fx.shoot(p, fx.aim(p, 0.42, 0.55 + Math.random() * 0.75), 0.075, 'cube');
    r.kick({ pitch: walking ? -0.5 : -1.1 });
    w.shake = 1;
  },
  idle(r, w) {
    w.go = false;
    for (const q of w.pump) q.up = 0;
  },
  use(r, w, u, dt, on, fx) {
    const T0 = 0.42,
      gap = 0.27,
      N = 8;
    w.go = true;
    r.k.feel(u < 2.5 ? 'angry' : 'smug', 0.2);
    let lean = 0;
    for (const q of w.pump) q.up = 0;
    for (let i = 0; i < N; i++) {
      const at = T0 + i * gap,
        q = w.pump[i % 2],
        // up slowly, down fast
        v = clamp((u - at + 0.24) / 0.24);
      if (u < at && v > 0) (q.up = 0.17 * (v < 0.7 ? st(0, 0.7, v) : 1 - ((v - 0.7) / 0.3) ** 2)), (lean += q.s * (q.up / 0.17));
      if (on(at)) this.squash(r, w, i % 2, fx), (r.k.sv -= 1.3);
    }
    if (u < 2.5) r.set({ roll: 0.17 * lean, pitch: 0.07, yaw: -0.05 * lean, hx: 0.05, hz: -0.05 * lean });
    else r.rest();
  },
  step(r, w, f, fx) {
    if (!w.go) this.squash(r, w, f.s > 0 ? 1 : 0, fx, true);
  },
  pre(r, w, dt) {
    r.both(0.33, 0.55, 0.47);
    for (const q of w.pump) {
      for (let i = 0; i < 4; i++) {
        q.hv += (((q.up > 0.01 ? 0.13 : 0.1) - q.h) * 260 - q.hv * 17) * (dt / 4);
        q.h = clamp(q.h + q.hv * (dt / 4), 0.026, 0.15);
      }
      q.foot.lift = q.up + q.h;
      q.rec = max(0, q.rec - dt * 6);
    }
    w.shake = max(0, (w.shake || 0) - dt * 6);
  },
  after(r, w) {
    w.pump.forEach((q, i) => {
      const f = q.foot,
        x = f.x + sin(f.yaw) * 0.045,
        z = f.z + cos(f.yaw) * 0.045,
        y = hAt(f.x, f.z) + f.y + q.up,
        t = y + 0.022 + q.h;
      q.base.position.set(x, y, z);
      q.fold.position.set(x, y + 0.02, z);
      q.fold.scale.set(1 + (0.1 - q.h) * 1.6, q.h - 0.01, 1 + (0.1 - q.h) * 1.6);
      q.top.position.set(x, t - 0.012, z);
      for (const o of [q.base, q.fold, q.top]) o.rotation.y = f.yaw;
      const back = V(f.x + cos(f.yaw) * q.s * 0.14, y + 0.05, f.z - sin(f.yaw) * q.s * 0.14),
        P = tilt(r).localToWorld(V(q.s * 0.21, 0.36, 0.42));
      q.hose.set(P, back, 0.03);
      w.pipe[i].position.set(0, -q.rec * 0.012, -q.rec * 0.06);
    });
    w.tray.forEach((o, i) => (o.position.y = o.y0 + abs(sin(i * 2.3 + w.shake * 9)) * 0.03 * w.shake));
  },
};

const glove = {
  id: 'glove',
  name: 'Spring Glove',
  color: 5,
  look: { h: 'party', f: 1 },
  melee: 1,
  at: 1.72,
  dur: 1.9,
  worn: 'A wooden plate belted flat on the belly, the strongest and steadiest part of a penguin.',
  works: 'Both flippers yank the side cords back. The scissor arm pops out and the belly follows it in.',
  tags: [['tipL', 'Flippers yank the cords'], ['belly', 'Belly takes the push'], ['tail', 'Tail stops a tumble']],
  build(r, w) {
    const P = tilt(r);
    P.add(
      part('glBase', () => [
        belt(C.green, 0.52, 0.032),
        ...braces(C.green, 0.52),
        box(C.wood, 0.36, 0.34, 0.05, 0, 0.5, 0.43),
        box(C.dark, 0.38, 0.05, 0.06, 0, 0.67, 0.43),
        box(C.dark, 0.38, 0.05, 0.06, 0, 0.33, 0.43),
        ...[-1, 1].flatMap(s => [orb(C.brass, 0.026, V(s * 0.14, 0.6, 0.46)), orb(C.brass, 0.026, V(s * 0.14, 0.4, 0.46)), ringAt(C.brass, V(s * 0.2, 0.5, 0.43), X1, 0.045, 0.014)]),
      ]),
    );
    w.links = Array.from({ length: 8 }, (_, i) => bar(i % 2 ? C.brass : C.light));
    w.pins = Array.from({ length: 5 }, () => part('pin', () => [rod(C.iron, V(-0.055, 0, 0), V(0.055, 0, 0), 0.026)]));
    w.fist = group(
      part('fist', () => [
        orb(C.red, 0.19, V(0, 0.01, 0.14), [1, 0.95, 1.05]),
        orb(C.red, 0.085, V(0.15, 0.06, 0.1), [0.8, 0.8, 1.4]),
        rod(C.red, V(0, 0, -0.08), V(0, 0, 0.06), 0.12, 0.14),
        ringAt(C.white, V(0, 0, -0.07), Z1, 0.12, 0.034),
        ...[-0.09, -0.03, 0.03, 0.09].map(x => orb('#c02a26', 0.012, V(x, 0.12, 0.29), [1, 1, 1])),
      ]),
    );
    w.cord = [new Rope(C.rope, 3, 0.013, P), new Rope(C.rope, 3, 0.013, P)];
    w.grip = [-1, 1].map(() => part('grip', () => [ringAt(C.dark, V(), V(0, 1, 0), 0.085, 0.024)]));
    P.add(...w.links, ...w.pins, w.fist, ...w.grip);
    w.e = 0.2;
    w.ev = 0;
    w.go = 0;
    w.sag = 0;
    w.hands = V(0.44, 0.5, 0.26);
  },
  idle(r, w) {
    w.go = 0;
    w.hands.lerp(D.set(0.44, 0.5, 0.26), 0.12);
  },
  use(r, w, u, dt, on, fx) {
    if (u < 0.38) r.set({ pitch: -0.2, yaw: 0, hx: 0.1 }), w.hands.lerp(D.set(0.42, 0.56, 0.36), min(1, dt * 14)), r.k.feel('angry', 0.2);
    else if (u < 0.8) r.set({ pitch: 0.03, hx: 0.05 }), w.hands.lerp(D.set(0.56, 0.5, -0.2), min(1, dt * 26));
    else {
      r.rest();
      w.hands.lerp(D.set(0.44, 0.5, 0.26), min(1, dt * 6));
    }
    if (on(0.2)) r.k.sv -= 1.6;
    if (on(0.42)) (w.go = 1), (w.ev = 9), (w.hit = 0), r.kick({ pitch: -2.4 });
    if (w.go && !w.hit && w.e > 0.72) (w.hit = 1), fx.smack(3.4, 0.62, 'BOING!');
    if (on(1.0)) w.go = 0;
    if (on(1.25)) r.k.feel('smug', 0.8);
  },
  pre(r, w) {
    r.both(w.hands.x, w.hands.y, w.hands.z, 900, 45);
  },
  after(r, w, dt) {
    for (let i = 0; i < 5; i++) {
      const h = dt / 5;
      w.ev += (((w.go ? 0.92 : 0.2) - w.e) * (w.go ? 620 : 46) - w.ev * (w.go ? 13 : 11)) * h;
      w.e += w.ev * h;
    }
    w.e = clamp(w.e, 0.14, 1.1);
    w.sag += ((w.go ? 0.03 : 0) - w.sag) * min(1, dt * 5);
    const n = 4,
      l = 0.31,
      dz = w.e / n,
      h = Math.sqrt(max(0.0009, l * l - dz * dz)) / 2,
      at = (i, s, x) => V(x, 0.5 + s * h - w.sag * (i / n) ** 2 * 1.4, 0.46 + i * dz);
    for (let i = 0; i < n; i++) {
      setBar(w.links[i * 2], at(i, 1, 0.028), at(i + 1, -1, 0.028), 0.021);
      setBar(w.links[i * 2 + 1], at(i, -1, -0.028), at(i + 1, 1, -0.028), 0.021);
    }
    w.pins.forEach((p, i) => p.position.copy(at(min(3.5, i + 0.5), 0, 0)));
    w.pins[4].visible = false;
    w.fist.position.copy(at(n, 0, 0)).add(V(0, 0, 0.1));
    w.fist.rotation.x = w.sag * 3 + clamp(w.ev * 0.02, -0.2, 0.2);
    [-1, 1].forEach((s, i) => {
      const a = r.arm[i].p,
        g = w.grip[i];
      g.position.copy(a);
      g.quaternion.setFromUnitVectors(V(0, 1, 0), D.copy(a).sub(V(s * 0.342, 0.81, 0)).normalize());
      w.cord[i].set(V(s * 0.2, 0.5, 0.45), a.clone(), 0.02);
    });
  },
};

const bumper = {
  id: 'bumper',
  name: 'Belly Bumper',
  color: 2,
  look: { h: 'cone', f: 1 },
  melee: 1,
  at: 1.75,
  dur: 2.1,
  worn: 'A pool ring round the belly, held up by braces so it cannot slip off the hips.',
  works: 'No flippers needed. Waddle, hop, and lead with the belly. The ring squashes and throws both sides apart.',
  tags: [['belly', 'Belly does the hitting'], ['shR', 'Braces hold the ring up'], ['feet', 'Feet do the run-up']],
  build(r, w) {
    const P = tilt(r);
    P.add(part('bumBraces', () => [...braces(C.blue, 0.52, 0.026)]));
    w.ring = group(
      part('bumRing', () => {
        const g = new T.TorusGeometry(0.47, 0.125, 18, 64).rotateX(PI / 2),
          q = g.toNonIndexed(),
          p = q.attributes.position,
          c = new Float32Array(p.count * 3),
          a = new T.Color(C.brass),
          b = new T.Color(C.white);
        for (let i = 0; i < p.count; i += 3) {
          const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3,
            z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3,
            k = Math.floor((Math.atan2(z, x) / TAU + 1) * 10) % 2 ? a : b;
          for (let n = 0; n < 3; n++) k.toArray(c, (i + n) * 3);
        }
        q.setAttribute('color', new T.BufferAttribute(c, 3));
        return [q, rod(C.red, V(0.42, 0.1, -0.33), V(0.43, 0.17, -0.34), 0.022)];
      }),
    );
    w.ring.position.set(0, 0.42, 0.03);
    P.add(w.ring);
    w.q = 0;
    w.qv = 0;
  },
  idle(r) {
    r.both(0.72, 0.66, 0.05, 130, 13);
  },
  use(r, w, u, dt, on, fx) {
    const hit = 0.92;
    r.z0 = (-0.12 * st(0, 0.3, u) + 0.8 * clamp((u - 0.36) / (hit - 0.36)) ** 1.6) * (1 - st(hit, hit + 0.42, u));
    if (u < 0.34) r.set({ pitch: -0.2, hx: 0.12 }), r.both(0.62, 0.55, -0.3), r.k.feel('angry', 0.4);
    else if (u < 0.72) r.set({ pitch: 0.2, hx: 0 }), r.both(0.6, 0.62, -0.42, 260, 18);
    else if (u < hit + 0.3) r.set({ pitch: -0.34, hx: 0.15 }), r.both(0.72, 1.12, -0.1, 260, 18);
    else r.rest(), this.idle(r, w);
    if (on(0.68)) r.hop(2.0);
    if (on(hit)) {
      fx.smack(4.6, 0.5, 'BA-DOINK!');
      w.qv = -9;
      r.vy = 1.9;
      r.k.sv -= 3;
      r.k.feel('shock', 0.5);
    }
    if (on(1.5)) r.k.feel('smug', 1);
  },
  after(r, w, dt) {
    for (let i = 0; i < 4; i++) {
      w.qv += ((-w.q * 330 - w.qv * 7 - (r.k.sv || 0) * 1.5) * dt) / 4;
      w.q += (w.qv * dt) / 4;
    }
    w.q = clamp(w.q, -0.35, 0.35);
    w.ring.scale.set(1 - w.q * 0.35, 1 - w.q * 0.7, 1 + w.q * 0.8);
    w.ring.position.y = 0.42 - r.vy * 0.012;
    w.ring.rotation.set(-r.s.pitch.v * 0.012, 0, -r.s.roll.v * 0.012);
  },
};

const hammer = {
  id: 'hammer',
  name: 'Snowball Hammer',
  color: 7,
  look: { h: 'top', f: 1 },
  melee: 1,
  at: 1.5,
  dur: 3.3,
  worn: 'Nothing to wear. A rope with a bite handle, and a snowball packed round the far end.',
  works: 'Bites the handle and spins like a hammer thrower, leaning away from the weight.',
  tags: [['beak', 'Beak holds the rope'], ['neck', 'Leans away from the weight'], ['feet', 'Feet patter round']],
  build(r, w) {
    w.g = new T.Group();
    w.rope = new Rope(C.rope, 9, 0.02, w.g);
    w.hand = part('bite', () => [rod(C.red, V(-0.09, 0, 0), V(0.09, 0, 0), 0.03), orb(C.brass, 0.036, V(-0.09, 0, 0)), orb(C.brass, 0.036, V(0.09, 0, 0))]);
    w.ball = ball(0.2);
    w.g.add(w.ball, w.hand);
    w.world = w.g;
    w.b = V(r.k.x + sin(r.k.yaw) * 0.85, 0.19, r.k.z + cos(r.k.yaw) * 0.85);
    w.on = 0;
  },
  idle(r, w) {
    w.on = 0;
    r.both(0.55, 0.4, 0.1, 140, 15);
  },
  use(r, w, u, dt, on, fx) {
    const go = st(0.25, 1.1, u) * (1 - st(2.25, 2.85, u));
    w.on = u > 0.2 && u < 2.9 ? 1 : 0;
    w.go = go;
    // five times round; the last bit slows down
    const s = clamp((u - 0.3) / 2.5);
    r.turn = -TAU * 4 * (s < 0.3 ? s * s * 1.4 : s < 0.75 ? 0.126 + (s - 0.3) * 1.5 : 0.801 + 0.199 * (1 - (1 - (s - 0.75) / 0.25) ** 2.0));
    r.set({ pitch: u < 0.3 ? 0.24 : -0.33 * go, hx: u < 0.3 ? 0.3 : -0.12 * go, roll: 0.05 * go * sin(u * 23) });
    r.both(0.55 + 0.3 * go, 0.45 + 0.42 * go, 0.05 - 0.2 * go, 220, 18);
    r.k.feel(u < 2.3 ? 'angry' : 'shock', 0.2);
    const a = ((r.turn % TAU) + TAU) % TAU,
      n = Math.floor(-r.turn / TAU + 0.04);
    if (n !== w.n && go > 0.6) fx.smack(1.6 + n * 0.5, 0.75, ['WHUMP!', 'WHAM!', 'BONK!', 'KAPOW!'][n % 4], -1);
    w.n = n;
    if (on(2.95)) (r.turn = 0), (r.k.dizzy = 1.6), r.k.feel('ko', 0.7);
  },
  after(r, w, dt) {
    const b = r.beak(),
      k = r.k;
    w.hand.position.copy(b);
    w.hand.rotation.set(0, k.yaw + r.s.yaw.x, 0);
    if (w.on) {
      const y = k.yaw + 0.12 * w.go,
        R = lerp(0.85, 1.12, w.go);
      D.set(k.x + sin(y) * R, lerp(0.2, 0.86, w.go), k.z + cos(y) * R);
      w.b.lerp(D, min(1, dt * lerp(12, 45, w.go)));
    } else {
      // it just drags along behind
      w.b.y += (0.19 - w.b.y) * min(1, dt * 9);
      const dx = w.b.x - k.x,
        dz = w.b.z - k.z,
        d = Math.hypot(dx, dz) || 1,
        q = clamp(d, 0.66, 0.92);
      w.b.x = k.x + (dx / d) * q;
      w.b.z = k.z + (dz / d) * q;
    }
    w.ball.position.copy(w.b);
    w.ball.rotation.y = k.yaw;
    const L = 1.12,
      d = b.distanceTo(w.b);
    w.rope.set(b, w.b, w.on ? 0.02 : clamp((L - d) * 0.35, 0, 0.16));
  },
};
export const WEAPONS = [slingshot, crank, catapult, squeeze, stomper, glove, bumper, hammer];

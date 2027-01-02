// Experimental: new weapons being tried out before anybody decides whether the game gets them.
// Same rules as contraptions.js, simple machines worked with the body, and the same paint, ink, snow and light as everything else.
// To add one: write it here, put it in TRIAL at the bottom, and it shows up under Experimental. "asks" is the question the test should answer.
import * as T from 'three';
import { V, C, sin, cos, PI, min, max, st, lerp, clamp, box, rod, orb, ringAt, wrap, part, group, ball, bar, setBar, Rope, belt, braces, paint } from './parts.js';
import { hAt } from './world.js';
const tilt = r => r.k.p.tilt,
  D = V(),
  A = V(),
  B = V(),
  iceM = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.12, emissive: '#1c7fb4', emissiveIntensity: 0.3 });
// what flies: made once, shared by the one that is held and the one in the air
export const icicleBits = () => [paint(new T.ConeGeometry(0.052, 0.46, 9).rotateX(PI / 2).translate(0, 0, 0.13), '#a4e3fb'), paint(new T.SphereGeometry(0.052, 9, 6).scale(1, 1, 0.8).translate(0, 0, -0.1), '#d6f4ff')];
export const icicle = () => part('icicle', icicleBits, { mat: iceM });
const FISH = '#6fb0d8',
  SILVER = '#dcecf5';
export const herringBits = () => [
  // frozen stiff in a bend: head one way, tail the other
  ...[-1, 1].map(s => paint(new T.SphereGeometry(0.17, 18, 10).scale(1.15, 0.34, 0.5).rotateY(s * 0.55).translate(s * 0.13, 0, -0.07), FISH)),
  ...[-1, 1].map(s => paint(new T.SphereGeometry(0.15, 14, 8).scale(1.1, 0.3, 0.42).rotateY(s * 0.55).translate(s * 0.13, -0.022, -0.055), SILVER)),
  paint(new T.ConeGeometry(0.1, 0.16, 4).scale(1, 1, 0.22).rotateX(PI / 2).rotateY(-PI / 2 - 0.55).translate(-0.36, 0, -0.2), '#3f7fae'),
  paint(new T.ConeGeometry(0.05, 0.12, 4).scale(1, 1, 0.3).rotateX(-PI / 2).translate(0, 0.01, 0.06), '#3f7fae'),
  ...[-1, 1].map(s => orb('#ffffff', 0.028, V(0.25, s * 0.034, -0.12))),
  ...[-1, 1].map(s => orb('#22303c', 0.015, V(0.262, s * 0.055, -0.118))),
];
export const herring = () => part('herring', herringBits);

const ballista = {
  id: 'ballista',
  name: 'Icicle Crossbow',
  test: true,
  color: 4,
  look: { h: 'chef', f: 1 },
  at: 2.7,
  dur: 1.9,
  worn: 'A wooden rail bolted to a chest plate, held on by braces.',
  works: 'Always loaded. A tug of the beak lets go at once, and then both flippers pump the next icicle in.',
  asks: 'In a fight it is quiet: nobody knows who shot. Is that worth the wait for the next icicle?',
  tags: [['beak', 'Beak tugs the trigger'], ['tipL', 'Flippers pump the levers'], ['belly', 'Chest plate takes the kick']],
  build(r, w) {
    const P = tilt(r);
    P.add(
      part('baBase', () => [
        ...braces(C.red, 0.52),
        belt(C.red, 0.52, 0.026),
        box(C.wood, 0.3, 0.28, 0.05, 0, 0.58, 0.41),
        box(C.dark, 0.32, 0.045, 0.06, 0, 0.71, 0.41),
        box(C.dark, 0.32, 0.045, 0.06, 0, 0.45, 0.41),
        rod(C.iron, V(0, 0.48, 0.43), V(0, 0.61, 0.74), 0.022),
        box(C.wood, 0.1, 0.075, 0.72, 0, 0.645, 0.76),
        box(C.light, 0.05, 0.02, 0.7, 0, 0.69, 0.76),
        ...wrap(C.rope, V(0, 0.645, 1.02), V(0, 0, 1), 0.075, 4),
        rod(C.brass, V(-0.12, 0.645, 0.5), V(0.12, 0.645, 0.5), 0.026),
        ringAt(C.brass, V(0, 0.76, 0.47), V(0, 0, 1), 0.035, 0.011),
      ]),
    );
    w.limb = [-1, 1].map(s => [s, bar(C.light), bar(C.light)]);
    w.string = [bar(C.white), bar(C.white)];
    w.lever = [-1, 1].map(s => [s, bar(C.iron), part('baKnob', () => [orb(C.red, 0.04, V())])]);
    w.cord = new Rope(C.rope, 5, 0.012, P);
    w.ice = icicle();
    P.add(...w.limb.flatMap(l => l.slice(1)), ...w.string, ...w.lever.flatMap(l => l.slice(1)), w.ice);
    Object.assign(w, { d: 1, dv: 0, want: 1, up: 1, full: 1, bite: 0 });
  },
  knob: (s, up) => V(s * 0.36, 0.66 + 0.2 * sin(lerp(-1.1, 0.8, up)), 0.4 + 0.15 * cos(lerp(-1.1, 0.8, up))),
  idle(r, w) {
    w.go = 1;
    const k = this.knob(1, w.up);
    r.both(k.x, k.y, k.z, 300, 26);
  },
  use(r, w, u, dt, on, fx) {
    // ready from the start: the work comes after the shot, not before it
    const n = 3,
      a = clamp((u - 0.45) / 1.15) * n,
      i = Math.floor(min(a, n - 0.001)),
      f = a - i,
      down = u > 0.45 && u < 1.6 ? (f < 0.55 ? st(0, 0.55, f) : 1 - st(0.55, 1, f)) : 0;
    w.go = 1 - down;
    if (u < 0.13) (w.bite = 1), r.set({ pitch: 0.1, hx: 0.34 }), r.k.feel('angry', 0.3);
    else if (u > 0.45 && u < 1.6) {
      w.want = (i + st(0.1, 0.55, f)) / n;
      r.set({ pitch: 0.06 + 0.2 * down, hx: -0.1 * down });
    } else r.rest();
    if (on(0.13)) {
      const p = w.ice.getWorldPosition(V());
      fx.bolt(p, fx.aim(p, 0.24, 0.95));
      Object.assign(w, { full: 0, want: 0, bite: 0, dv: -9 });
      r.kick({ pitch: -5, hx: -6 });
      r.k.feel('smug', 1.1);
    }
    for (let j = 0; j < n; j++) if (on(0.45 + ((j + 0.55) / n) * 1.15)) fx.tick();
    if (u > 1.35) w.full = min(1, w.full + dt * 3.4);
    const k = this.knob(1, w.up);
    r.both(k.x, k.y, k.z, 380, 26);
  },
  after(r, w, dt) {
    const P = tilt(r);
    w.up += ((w.go ?? 1) - w.up) * min(1, dt * 22);
    for (let i = 0; i < 4; i++) {
      w.dv += (((w.want - w.d) * 1500 - w.dv * 26) * dt) / 4;
      w.d += (w.dv * dt) / 4;
    }
    const d = w.d,
      nock = V(0, 0.705, 0.86 - 0.32 * d);
    w.limb.forEach(([s, a, b], i) => {
      const root = V(s * 0.05, 0.66, 1.02),
        mid = V(s * (0.29 - 0.01 * d), 0.675, 1.04 - 0.05 * d),
        tip = V(s * (0.5 - 0.09 * d), 0.7, 0.93 - 0.17 * d);
      setBar(a, root, mid, 0.034);
      setBar(b, mid, tip, 0.025);
      setBar(w.string[i], tip, nock, 0.009);
    });
    for (const [s, a, k] of w.lever) {
      const e = this.knob(s, w.up);
      setBar(a, V(s * 0.12, 0.645, 0.5), e, 0.017);
      k.position.copy(e);
    }
    w.ice.visible = w.full > 0.02;
    w.ice.scale.setScalar(max(0.01, w.full));
    w.ice.position.copy(nock).add(V(0, 0.02, 0.14));
    const b = P.worldToLocal(r.beak());
    if (w.bite) w.cord.set(V(0, 0.76, 0.47), b, 0);
    else w.cord.set(V(0, 0.76, 0.47), V(0.05, 0.6, 0.55), -0.02);
  },
};

const roller = {
  id: 'roller',
  name: 'Snow Roller',
  test: true,
  color: 2,
  look: { h: 'beanie', f: 1 },
  at: 3.2,
  dur: 2.5,
  worn: 'Nothing but a leather belly pad on braces. The weapon is whatever snow is lying about.',
  works: 'Flippers on top, belly behind. It grows while you push, and a belly bump sends it off like a bowling ball.',
  asks: 'In a fight the ball is your shield while it grows. Is a whole row at once worth walking up to them?',
  tags: [['tipL', 'Flippers steer it'], ['belly', 'Belly does the pushing'], ['feet', 'Feet dig in']],
  build(r, w) {
    tilt(r).add(part('rollPad', () => [...braces(C.dark, 0.5), belt(C.dark, 0.5, 0.024), paint(new T.SphereGeometry(0.27, 20, 12).scale(0.9, 0.85, 0.22).translate(0, 0.42, 0.36), C.wood), ...[-1, 1].flatMap(s => [orb(C.brass, 0.02, V(s * 0.17, 0.54, 0.405)), orb(C.brass, 0.02, V(s * 0.17, 0.32, 0.41))])]));
    w.world = group();
    w.ball = ball(0.2);
    w.world.add(w.ball);
    Object.assign(w, { R: 0.2, to: 0.2, on: 1, gap: 0, x: r.k.x, z: r.k.z });
  },
  idle(r, w) {
    w.to = 0.2;
    w.gap = 0;
    r.set({ pitch: 0.1 });
    r.both(0.3, 0.5, 0.38, 200, 20);
  },
  use(r, w, u, dt, on, fx) {
    u = u < 1.1 ? u * 1.9 : u + 0.99; // the push takes half as long as it did; the rest keeps its pace
    const push = st(0.3, 1.75, u);
    r.z0 = (push * 1.05 - 0.22 * st(1.78, 2.0, u) + 0.3 * st(2.02, 2.12, u)) * (1 - st(2.35, 3.2, u));
    w.gap = 0.2 * st(1.78, 2.0, u) * (u < 2.1 ? 1 : 0);
    if (u < 2.08) w.to = lerp(0.2, 0.43, push);
    if (u < 1.78) {
      r.set({ pitch: 0.16 + 0.2 * push + 0.03 * sin(u * 19), hx: -0.12, roll: 0.05 * sin(u * 9.5) });
      r.both(0.3, 0.5 + 0.2 * push, 0.42, 260, 20);
      r.k.feel('angry', 0.3);
      if (u > 0.35) fx.crumbs(w.ball.position, w.R);
    } else if (u < 2.02) r.set({ pitch: 0.24, hx: 0.05, roll: 0 }), r.both(0.62, 0.5, -0.4, 260, 18);
    else if (u < 2.35) r.set({ pitch: -0.32, hx: 0.12 }), r.both(0.7, 1.05, -0.1, 260, 18);
    else r.rest(), r.both(0.4, 0.5, 0.2);
    if (on(2.08)) {
      fx.roll(w.ball.position.clone(), w.R);
      w.on = w.R = 0;
      w.to = 0;
      r.k.sv -= 2.5;
      r.k.feel('smug', 1.2);
    }
    if (u > 2.9) (w.on = 1), (w.to = 0.2);
  },
  after(r, w, dt) {
    const k = r.k;
    w.R += (w.to - w.R) * min(1, dt * 9);
    const f = 0.4 + w.R + w.gap,
      x = k.x + sin(k.yaw) * f,
      z = k.z + cos(k.yaw) * f,
      b = w.ball;
    // it turns exactly as far as it is rolled
    D.set(x - w.x, 0, z - w.z);
    const go = D.length();
    if (go > 1e-4 && go < 0.5) b.quaternion.premultiply(Q.setFromAxisAngle(A.set(D.z, 0, -D.x).divideScalar(go), go / max(0.1, w.R)));
    w.x = x;
    w.z = z;
    b.visible = w.on > 0 && w.R > 0.02;
    b.scale.setScalar(max(0.01, w.R));
    b.position.set(x, hAt(x, z) + w.R * 0.95, z);
  },
};
const Q = new T.Quaternion();

const boomerang = {
  id: 'boomerang',
  name: 'Fish Boomerang',
  test: true,
  color: 5,
  look: { h: 'crown', f: 1 },
  at: 2.6,
  dur: 2.6,
  worn: 'A belt with two spare herring, frozen stiff in a bend.',
  works: 'Wind up from the hips, sling it flat, and catch it again. It can hit on the way out and on the way back.',
  asks: 'In a fight, hit somebody and the next throw is stronger. Does that make the wait exciting?',
  tags: [['tipR', 'One flipper throws and catches'], ['neck', 'Eyes follow the fish'], ['belly', 'Hips do the wind-up']],
  build(r, w) {
    const P = tilt(r);
    P.add(part('boBelt', () => [belt(C.blue, 0.42, 0.034), orb(C.brass, 0.045, V(0, 0.38, 0.435), [1, 1, 0.5])]));
    for (const s of [-1, 1]) {
      const f = herring();
      f.position.set(s * 0.36, 0.3, -0.16);
      f.rotation.set(PI / 2, s * 0.3, s * 1.35);
      f.scale.setScalar(0.72);
      P.add(f);
    }
    w.world = group();
    w.fish = herring();
    w.world.add(w.fish);
    w.held = 1;
  },
  idle(r) {
    r.hold(-1);
    r.hold(1, V(0.52, 0.55, 0.3), 200, 18);
  },
  use(r, w, u, dt, on, fx) {
    if (u < 0.24) {
      const q = st(0, 0.2, u);
      r.set({ yaw: 0.85 * q, pitch: 0.08 * q, hy: -0.75 * q, roll: -0.06 * q });
      r.hold(1, V(0.66, 0.74, -0.24), 260, 20);
      r.hold(-1, V(-0.5, 0.75, 0.3), 200, 20);
      r.k.feel('angry', 0.3);
    } else if (u < 0.52) {
      r.set({ yaw: -0.6, pitch: 0.16, hy: 0.5, roll: 0.05 });
      r.hold(1, V(0.2, 0.84, 0.5), 520, 24);
      r.hold(-1, V(-0.62, 0.6, -0.2), 260, 20);
    } else if (w.held) r.rest(), this.idle(r);
    else {
      // waiting, with a flipper up
      r.rest();
      r.set({ hx: -0.08, roll: 0.04 * sin(u * 6) });
      r.hold(1, V(0.6, 0.98, 0.22), 200, 18);
    }
    if (on(0.29)) {
      w.held = 0;
      fx.fling(w.fish.getWorldPosition(V()), () => r.k.p.fl[1].localToWorld(V(0, -0.6, -0.1)), () => {
        w.held = 1;
        r.k.sv -= 1.6;
        r.kick({ yaw: 5, pitch: -2 });
        r.k.feel('smug', 1.2);
      });
    }
  },
  after(r, w, dt) {
    w.fish.visible = !!w.held;
    if (!w.held) return;
    r.k.p.fl[1].localToWorld(B.set(0.02, -0.62, -0.1));
    w.fish.position.copy(B);
    w.fish.rotation.set(0.2, r.k.yaw + r.s.yaw.x + 0.6, 0.25);
  },
};
export const TRIAL = [ballista, roller, boomerang];

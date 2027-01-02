// Weapons testing: a roped-off stretch of the street where one penguin tries out the snow side's contraptions on a snowman.
// Town life goes on behind it. main.js hands over the camera and the taps while it is open.
import * as T from 'three';
import { V, C, sin, cos, PI, min, max, hypot, clamp, rod, orb, ringAt, part, group, ball, cube, paint } from './parts.js';
import { deck, cam, puff, hAt, trails } from './world.js';
import { track3 } from './game/batch.js';
import { box } from './solids.js';
import { Actor } from './actor.js';
import { snd } from './sound.js';
import { Rig } from './rig.js';
import { WEAPONS as SET } from './contraptions.js';
import { TRIAL, icicle, herring } from './trial.js';
import { said, judge, did } from './note.js';
import { score } from './arms.js';
// new ones go last, so a number always means the same weapon
const WEAPONS = [...SET, ...TRIAL];
const $ = i => document.getElementById(i),
  calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
  S = { i: 0, u: -1, wait: 0.8, loop: !calm, walk: false, tags: true, cam: 0 },
  // where the penguin stands and which way it faces; at(x, y, z) is a spot seen from there: x to its side, z ahead
  O = { x: 1.5, z: 4.75, yaw: -PI / 2 },
  at = (x, y, z) => V(O.x + cos(O.yaw) * x + sin(O.yaw) * z, y, O.z - sin(O.yaw) * x + cos(O.yaw) * z),
  root = track3(new T.Group()),
  fence = box(0.6, 4.5, 2.7, 1.4, -1, 1.6); // townsfolk walk round it
deck.add(root);
root.visible = false;
fence.off = true;
let r = null,
  w = null,
  W = null,
  t = 5,
  say = () => {},
  api = {},
  done = new Set();
const walk = { x: 0, z: 0, yaw: 0, v: 0 },
  home = () => Object.assign(walk, range.out ? { x: api.me.x, z: api.me.z, yaw: api.me.yaw, v: 0 } : { x: O.x, z: O.z, yaw: O.yaw, v: 0 }),
  // out of the range: waddling about, or taken into town
  loose = () => S.walk || range.out,
  goal = new T.Vector3(); // what was tapped, in town
// ---- the snowman: three balls on springs -------------------------------------------------------------------
const man = (() => {
  const base = group(),
    mid = group(),
    head = group(),
    b = [ball(0.4), ball(0.29), ball(0.21)];
  b[0].position.y = 0.34;
  b[1].position.y = 0.2;
  b[2].position.y = 0.17;
  base.add(b[0], mid);
  mid.position.y = 0.6;
  mid.add(b[1], head, part('manMid', () => [0.3, 0.18].map(y => orb('#22303c', 0.026, V(0, y, -0.285))).concat([-1, 1].flatMap(s => [rod(C.dark, V(s * 0.24, 0.26, 0), V(s * 0.6, 0.46, -0.05), 0.02), rod(C.dark, V(s * 0.48, 0.39, -0.03), V(s * 0.58, 0.32, -0.06), 0.014)]), [ringAt(C.red, V(0, 0.44, 0), V(0, 1, 0), 0.17, 0.05), rod(C.red, V(0.1, 0.42, -0.16), V(0.13, 0.18, -0.3), 0.045)])));
  head.position.y = 0.43;
  head.add(b[2], part('manHead', () => [rod('#f27a2c', V(0, 0.18, -0.18), V(0, 0.16, -0.42), 0.036, 0.006), orb('#22303c', 0.028, V(-0.075, 0.24, -0.185)), orb('#22303c', 0.028, V(0.075, 0.24, -0.185)), paint(new T.CylinderGeometry(0.13, 0.17, 0.2, 18).translate(0, 0.42, 0), C.tin), ringAt(C.iron, V(0, 0.33, 0), V(0, 1, 0), 0.17, 0.016)]));
  root.add(base);
  base.rotation.order = 'YXZ';
  return { base, mid, head, x: 0, z: 0, vx: 0, vz: 0, bx: 0, bz: 0, wx: 0, wz: 0, hy: 0, hv: 0, spin: 0, sv: 0, home: 2.9, since: 9 };
})();
function hit(dx, dz, f, up = 0) {
  man.wx += dx * f * 3.2;
  man.wz += dz * f * 3.2;
  if (up) {
    man.vx += dx * up;
    man.vz += dz * up;
    if (up > 1.4) man.hv = max(man.hv, 1.3 + up * 0.55);
    man.sv += up * 2;
  }
  man.since = 0;
}
function manTick(dt) {
  const m = man;
  m.since += dt;
  const n = 4,
    h = dt / n;
  for (let i = 0; i < n; i++) {
    m.wx += (-m.bx * 150 - m.wx * 5.5) * h;
    m.wz += (-m.bz * 150 - m.wz * 5.5) * h;
    m.bx = clamp(m.bx + m.wx * h, -0.75, 0.75);
    m.bz = clamp(m.bz + m.wz * h, -0.75, 0.75);
    if (m.hy > 0 || m.hv > 0) (m.hv -= 9 * h), (m.hy += m.hv * h);
    if (m.hy <= 0 && m.hv < 0) (m.hy = 0), (m.hv = 0), (m.wz += 0.8);
  }
  const back = m.since > 0.9 ? 1 : 0;
  m.vx += (-m.x * 14 * back - m.vx * (back ? 6 : 3.2)) * dt;
  m.vz += (-m.z * 14 * back - m.vz * (back ? 6 : 3.2)) * dt;
  m.x += m.vx * dt;
  m.z += m.vz * dt;
  m.base.position.copy(at(m.x, 0, m.home + m.z));
  m.base.rotation.set(m.bz * 0.12, O.yaw, -m.bx * 0.12);
  m.mid.rotation.set(m.bz * 0.4, 0, -m.bx * 0.4);
  m.spin += m.sv * dt;
  m.sv += (-m.spin * 30 - m.sv * 4) * dt;
  m.head.position.y = 0.43 + m.hy;
  m.head.rotation.set(m.bz * 0.6 + m.hy * 0.5, m.spin, -m.bx * 0.6);
}
// ---- what weapons do to the world --------------------------------------------------------------------------
const shots = [],
  G = 9.8,
  SNOW = new T.Color('#ffffff'),
  ICE = new T.Color('#a9e6ff'),
  splat = (p, n, v, c = SNOW) => {
    for (let i = 0; i < n; i++) puff(p.x, p.y, p.z, (Math.random() - 0.5) * v, Math.random() * v * 0.7, (Math.random() - 0.5) * v, 0.06 + Math.random() * 0.1, 0.35 + Math.random() * 0.35, c, 8);
  },
  yell = (s, p, c = '#ffd83d') => (S.cam < 3 || range.out) && say(s, p.x, p.y, p.z, c),
  target = y => at(man.x, y, man.home + man.z - 0.3),
  fx = {
    // the throw that comes down on the snowman after T seconds, at height y. Out walking, it just goes forward
    aim(p, T1, y) {
      if (range.out) {
        const d = hypot(goal.x - p.x, goal.z - p.z),
          T2 = clamp(d / (T1 < 0.3 ? 17 : 9), 0.12, 1.1);
        return V((goal.x - p.x) / T2, (goal.y - p.y) / T2 + (G * T2) / 2, (goal.z - p.z) / T2);
      }
      const f = S.walk ? V(sin(walk.yaw) * 3 + walk.x, y, cos(walk.yaw) * 3 + walk.z) : target(y);
      return V((f.x - p.x) / T1, (f.y - p.y) / T1 + (G * T1) / 2, (f.z - p.z) / T1);
    },
    shoot(p, v, q, kind) {
      const o = kind ? cube(q) : ball(q);
      o.position.copy(p);
      root.add(o);
      shots.push({ o, v, q, kind, t: 0 });
      splat(p, q > 0.2 ? 14 : kind ? 3 : 5, 1.6);
      if (!kind) snd.lob();
    },
    // an icicle: flies point first, sticks where it lands
    bolt(p, v) {
      const o = icicle();
      o.position.copy(p);
      root.add(o);
      shots.push({ o, v, q: 0.05, bolt: true, t: 0 });
      splat(p, 7, 1.8, ICE);
      snd.pop(0.7);
      snd.lob();
    },
    // a boulder of snow that keeps to the ground and goes through a crowd
    roll(p, q) {
      const o = ball(q),
        y = walk.yaw;
      o.position.copy(p);
      root.add(o);
      shots.push({ o, v: V(sin(y) * 7.5, 0, cos(y) * 7.5), q, roll: true, t: 0, got: new Set() });
      splat(p, 14, 2.4);
      snd.poof(1);
    },
    fling(p, back, caught) {
      const o = herring(),
        to = range.out ? goal.clone() : S.walk ? V(walk.x + sin(walk.yaw) * 3, 0.9, walk.z + cos(walk.yaw) * 3) : target(0.95),
        d = V(to.x - p.x, 0, to.z - p.z),
        D = clamp(d.length() * 1.06, 1.6, 9);
      o.position.copy(p);
      root.add(o);
      shots.push({ o, v: V(), q: 0.16, fish: true, t: 0, p0: p.clone(), y: clamp(to.y, 0.35, 1.3), d: d.normalize(), D, T: 0.85 + D * 0.13, back, caught, got: new Map() });
      snd.lob();
    },
    tick: () => snd.clink(0.7),
    crumbs(p, q) {
      if (Math.random() < 0.5) puff(p.x + (Math.random() - 0.5) * q, p.y - q * 0.8, p.z + (Math.random() - 0.5) * q, (Math.random() - 0.5) * 1.2, 0.5 + Math.random(), (Math.random() - 0.5) * 1.2, 0.05 + Math.random() * 0.07, 0.4, SNOW, 5);
    },
    sound(k) {
      if (k === 'pump') snd.poof(0.6);
    },
    smack(f, y, txt, side = 0) {
      if (range.out) {
        const n = strike(1.75, side ? -0.4 : 0.35, 0.25 + f * 0.24, y);
        if (n) snd.slap(), yell(txt, V(walk.x + sin(walk.yaw), 1.9, walk.z + cos(walk.yaw)));
        return;
      }
      if (S.walk) return;
      const p = target(y);
      hit(side * 0.6, 1, 1 + f * 0.35, f);
      splat(p, 16, 3);
      snd.slap();
      yell(txt, target(y + 0.75));
    },
    blow(p, k) {
      const y = walk.yaw;
      for (let i = 0; i < 3; i++) {
        const a = y + (Math.random() - 0.5) * 0.5,
          q = 3 + Math.random() * 3 * k;
        puff(p.x, p.y, p.z, sin(a) * q, 0.3 + Math.random() * 1.1, cos(a) * q, 0.12 + Math.random() * 0.16, 0.45 + Math.random() * 0.2, SNOW, 0.5);
      }
      if (Math.random() < 0.3) snd.poof(0.5);
      if (range.out) {
        for (const b of api.birds) {
          const q = ahead(b);
          if (b.st !== 'stand' || q.D > 3.6 || q.a < 0.8) continue;
          b.fvx += q.x * 0.55 * k;
          b.fvz += q.z * 0.55 * k;
          // one flinch for each squeeze. It used to be left to luck, and one time in four nobody reacted at all
          if (t - (b.blown ?? -9) > 0.6) (b.blown = t), api.landed({ bird: b, p: V(b.x, 0.7, b.z), h: 0.5, side: Math.random() - 0.5 }, V(q.x, 0, q.z), 0.35);
        }
      } else if (!S.walk) (man.vz += 0.13 * k), hit(0, 1, 0.11 * k);
    },
    word(s, p) {
      const q = r.k.p.g.localToWorld(p.clone());
      q.y += 0.35;
      yell(s, q);
    },
  };
// ---- in town: the same throws, but what they meet is real
const ahead = b => {
  const x = b.x - walk.x,
    z = b.z - walk.z,
    D = hypot(x, z) || 0.01;
  return { D, x: x / D, z: z / D, a: (x * sin(walk.yaw) + z * cos(walk.yaw)) / D };
};
function strike(far, cone, s, y) {
  let n = 0;
  for (const b of api.birds) {
    const q = ahead(b);
    if (b.st !== 'stand' || q.D > far || q.a < cone) continue;
    n++;
    api.landed({ bird: b, p: V(b.x - q.x * 0.3, y, b.z - q.z * 0.3), h: y / 1.36, side: Math.random() - 0.5 }, V(q.x, 0, q.z), s);
    splat(V(b.x - q.x * 0.3, y, b.z - q.z * 0.3), 16, 3);
  }
  const d = V(sin(walk.yaw), 0, cos(walk.yaw)),
    h = api.cast(V(walk.x, 0.55 + hAt(walk.x, walk.z), walk.z), d, far * 0.85);
  if (!n && h.prop) n++, api.landed(h, d, s), splat(h.p, 12, 2.5);
  return n;
}
const touch = (s, p, r, y, f) => {
  for (const b of api.birds) {
    if (b.st === 'gone' || b.k.hidden) continue;
    const x = b.rag ? b.rag.x : b.x,
      z = b.rag ? b.rag.z : b.z,
      D = hypot(x - p.x, z - p.z) || 0.01;
    if (D < r) f(b, { bird: b, p: V(x, y, z), h: clamp(y / 1.36), side: Math.random() - 0.5 }, V((x - p.x) / D, 0, (z - p.z) / D));
  }
};
// what a thrown thing runs into. Looked for from a little behind it, because the town overlooks whatever is right in front of the line
const meet = (p, d, far) => api.cast(p.clone().addScaledVector(d, -0.3), d, far + 0.3);
const near = (p, q) => !range.out && !S.walk && p.y < 1.5 + man.hy && hypot(p.x - man.base.position.x, p.z - man.base.position.z) < q + (p.y > 1 ? 0.2 : p.y > 0.6 ? 0.28 : 0.38);
const Fw = V(0, 0, 1),
  dir = V();
// each says true when it is over
const FLY = {
  bolt(s, dt) {
    const p = s.o.position;
    if (s.stuck !== undefined) {
      s.stuck += dt;
      if (s.stuck > 3.5) s.o.scale.multiplyScalar(Math.exp(-7 * dt));
      return s.stuck > 4;
    }
    s.v.y -= G * dt;
    const step = s.v.length() * dt;
    dir.copy(s.v).normalize();
    s.o.quaternion.setFromUnitVectors(Fw, dir);
    const h = range.out ? meet(p, dir, step + 0.2) : null;
    p.addScaledVector(dir, step);
    if (near(p, 0.05)) {
      hit((Math.random() - 0.5) * 0.3, 1, 2, 1.3);
      yell('Thunk!', V(p.x, p.y + 0.6, p.z));
      splat(p, 12, 2.6, ICE);
      snd.ice();
      root.updateMatrixWorld(true);
      (p.y > 1 ? man.head : p.y > 0.6 ? man.mid : man.base).attach(s.o);
      s.stuck = 0;
    } else if (h && h.mat !== 'sky') {
      const d = dir.clone();
      api.landed(h, d, h.bird ? 1.25 : 0.8);
      splat(h.p, h.bird ? 22 : 9, 3, ICE);
      snd.ice();
      if (h.bird || h.prop) return yell(h.bird ? 'Thunk!' : 'Crack!', V(h.p.x, h.p.y + 0.6, h.p.z)), true;
      p.copy(h.p).addScaledVector(d, 0.05);
      s.stuck = 0;
    } else if (!range.out && p.y < hAt(p.x, p.z) + 0.03) (s.stuck = 0), snd.ice(), splat(p, 9, 2, ICE);
    return s.t > 4 && s.stuck === undefined;
  },
  roll(s, dt) {
    const p = s.o.position,
      v = hypot(s.v.x, s.v.z),
      step = v * dt;
    dir.copy(s.v).normalize();
    const burst = () => {
      splat(p, 46, 5);
      snd.smash();
      return true;
    };
    if (range.out) {
      const h = meet(p, dir, step + s.q);
      if (h.mat !== 'sky' && h.mat !== 'ground' && !h.bird) {
        const thin = h.prop && s.q > 0.3;
        api.landed(h, dir.clone(), 1.6);
        if (!thin || !h.prop.dead) return burst();
      }
      touch(s, p, s.q + 0.34, 0.45, (b, h1) => {
        if (s.got.has(b)) return;
        s.got.add(b);
        api.landed(h1, dir.clone(), 1.5);
        splat(h1.p, 18, 3.4);
        snd.smash();
        yell(['Thwump!', 'Double!', 'Triple!', 'STRIKE!'][min(3, s.got.size - 1)], V(h1.p.x, 1.9, h1.p.z));
        s.v.multiplyScalar(0.86);
      });
    } else if (near(p, s.q * 0.8)) {
      hit((Math.random() - 0.5) * 0.4, 1, 2.6, 4.4);
      yell('STRIKE!', V(p.x, 1.7, p.z));
      return burst();
    }
    p.addScaledVector(dir, step);
    const g = hAt(p.x, p.z) + s.q * 0.95;
    p.y += (g - p.y) * min(1, dt * 14);
    s.o.quaternion.premultiply(Qr.setFromAxisAngle(V(dir.z, 0, -dir.x), step / s.q));
    s.v.multiplyScalar(Math.exp(-0.55 * dt));
    if (Math.random() < 0.7) puff(p.x, p.y - s.q * 0.8, p.z, -dir.x + Math.random() - 0.5, 0.7 + Math.random(), -dir.z + Math.random() - 0.5, 0.07 + Math.random() * 0.08, 0.45, SNOW, 3);
    trails.add(p.x, p.z, s.q * 0.55, 0, [1, 1, 1], 0.35);
    return s.t > (range.out ? 3.2 : 1.6) ? burst() : false;
  },
  fish(s, dt) {
    const p = s.o.position,
      u = min(1, s.t / s.T),
      a = sin(u * PI) * s.D,
      b = sin(u * 2 * PI) * s.D * 0.2,
      e = u > 0.75 ? ((u - 0.75) / 0.25) ** 2 : 0,
      was = V().copy(p);
    p.set(s.p0.x + s.d.x * a + s.d.z * b, s.p0.y + (s.y - s.p0.y) * sin(u * PI), s.p0.z + s.d.z * a - s.d.x * b).lerp(s.back(), e);
    p.y = max(p.y, hAt(p.x, p.z) + 0.12);
    s.o.rotation.set(0.12, s.t * -21, 0);
    const go = V().subVectors(p, was),
      L = go.length();
    if (L > 1e-4) go.divideScalar(L);
    if (near(p, 0.12) && s.t - (s.last ?? -9) > 0.45) {
      s.last = s.t;
      hit(go.x * 0.7, u < 0.5 ? 1 : -0.6, 1.7, 0.9);
      splat(p, 14, 2.6);
      snd.slap();
      yell(u < 0.5 ? 'Slap!' : 'And back!', V(p.x, p.y + 0.6, p.z));
    }
    if (range.out && L > 1e-4) {
      touch(s, p, 0.5, clamp(p.y, 0.3, 1.2), (q, h) => {
        if (q.rag || s.t - (s.got.get(q) ?? -9) < 0.5) return;
        const two = s.got.has(q);
        s.got.set(q, s.t);
        api.landed(h, go.clone().setY(0), two ? 1.1 : 0.7);
        splat(h.p, 14, 2.6);
        snd.slap();
        yell(two ? 'And back!' : 'Slap!', V(h.p.x, 1.9, h.p.z));
      });
      const h = u < 0.95 && !s.bump ? meet(was, go, L + 0.12) : null;
      if (h && h.mat !== 'sky' && h.mat !== 'ground' && !h.bird) {
        // it clatters off a wall and comes home early
        s.bump = 1;
        api.landed(h, go.clone(), 0.7);
        splat(h.p, 8, 2, ICE);
        snd.wood();
        s.p0.copy(was);
        s.D = 0.01;
        s.t = max(s.t, s.T * 0.62);
      }
    }
    if (u >= 1) {
      s.caught();
      snd.slap();
      if (!S.walk) yell('Caught it!', V(p.x, p.y + 0.55, p.z), '#9fe8ff');
      return true;
    }
    return false;
  },
};
const Qr = new T.Quaternion();
function shotsTick(dt) {
  for (let i = shots.length - 1; i >= 0; i--) {
    const s = shots[i],
      p = s.o.position,
      ice = !!s.kind,
      floor = hAt(p.x, p.z);
    s.t += dt;
    const own = s.bolt ? 'bolt' : s.roll ? 'roll' : s.fish ? 'fish' : null;
    if (own) {
      if (FLY[own](s, dt)) s.o.removeFromParent(), shots.splice(i, 1);
      continue;
    }
    if (range.out && !s.done) {
      dir.copy(s.v);
      const L = dir.length();
      const h = meet(p, dir.divideScalar(L), L * dt + s.q);
      if (h.mat !== 'sky') {
        const d = dir.clone();
        api.landed(h, d, s.q > 0.2 ? 1.5 : s.q > 0.1 ? 0.75 : 0.32);
        splat(h.p, s.q > 0.2 ? 46 : s.q > 0.1 ? 20 : 9, s.q > 0.2 ? 5 : 3, ice ? ICE : SNOW);
        ice ? snd.ice() : s.q > 0.2 ? snd.smash() : snd.splat();
        if (h.bird && s.q > 0.1) yell(s.q > 0.2 ? 'Thwump!' : 'Splat!', V(h.p.x, h.p.y + 0.6, h.p.z));
        s.o.removeFromParent();
        shots.splice(i, 1);
        continue;
      }
    }
    s.v.y -= G * dt;
    p.addScaledVector(s.v, dt);
    s.o.rotation.x += dt * (s.done ? 0 : 9);
    s.o.rotation.y += dt * (s.done ? hypot(s.v.x, s.v.z) * 2 : ice ? 6 : 0);
    if (s.q > 0.2 && Math.random() < 0.6) puff(p.x, p.y, p.z, 0, 0, 0, 0.07, 0.4, SNOW, 1);
    const c = man.base.position,
      on = !s.hit && !loose() && p.y < 1.5 + man.hy && hypot(p.x - c.x, p.z - c.z) < s.q + (p.y > 1 ? 0.2 : p.y > 0.6 ? 0.28 : 0.38),
      low = p.y < floor + s.q * 0.5;
    if (on) {
      const big = s.q > 0.2 ? 4 : s.q > 0.1 ? 1.9 : ice ? 0.22 : 0.12;
      hit((Math.random() - 0.5) * 0.4, 1, s.q > 0.2 ? 2.4 : s.q > 0.1 ? 1.6 : ice ? 0.75 : 0.42, big);
      if (s.q > 0.1) yell(s.q > 0.2 ? 'Thwump!' : 'Splat!', V(p.x, p.y + 0.6, p.z));
      ice ? snd.ice() : s.q > 0.2 ? snd.smash() : snd.splat();
    }
    if (ice && (on || low) && s.t < 2.2) {
      // a cube does not splat: it bounces off, clatters down and skids away
      if (on) {
        s.hit = 1;
        splat(p, 7, 2.4, ICE);
        s.v.set(-s.v.x * 0.28 + (Math.random() - 0.5) * 1.6, 1.4 + Math.random() * 1.4, -s.v.z * 0.28 + (Math.random() - 0.3) * 1.8);
      } else {
        p.y = floor + s.q * 0.5;
        if (s.v.y < -1.2) (s.v.y *= -0.35), snd.clink(0.8);
        else (s.v.y = 0), (s.done = 1), (s.o.rotation.x = 0);
        s.v.x *= Math.exp(-1.6 * dt);
        s.v.z *= Math.exp(-1.6 * dt);
      }
      continue;
    }
    if (ice ? s.t > 2.2 : on || low) {
      if (ice) {
        s.o.scale.multiplyScalar(Math.exp(-7 * dt));
        if (s.t < 2.7) {
          if (low) (p.y = floor + s.q * 0.4), (s.v.y = 0);
          continue;
        }
      } else splat(p, s.q > 0.2 ? 46 : s.q > 0.1 ? 20 : 9, s.q > 0.2 ? 5 : 3);
      s.o.removeFromParent();
      shots.splice(i, 1);
    }
  }
}
// ---- picking and using --------------------------------------------------------------------------------------
function pick(i) {
  if (r) r.free();
  w?.world?.removeFromParent();
  for (const s of shots.splice(0)) s.o.removeFromParent();
  S.i = i;
  W = WEAPONS[i];
  S.u = -1;
  S.wait = 0.7;
  home();
  r = new Rig(W.color, W.look);
  r.act = new Actor(r.k, {}, W.color);
  Object.assign(r.k, { x: walk.x, z: walk.z, yaw: walk.yaw, face: walk.yaw });
  r.turn = 0;
  r.gait.reset();
  w = {};
  W.build(r, w);
  if (w.world) root.add(w.world);
  r.step = (f, v, ice) => {
    if (!loose() || v < 0.2) return;
    trails.add(f.x, f.z, 0.25, PI / 2 - f.yaw, [1, 1, 1], 0.6, -1, 0.56);
    snd.step(0.7, ice);
    W.step?.(r, w, f, fx);
  };
  man.home = W.at;
  $('rName').textContent = W.name;
  $('rWorn').textContent = W.worn;
  $('rWorks').textContent = W.works;
  $('rPick').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.value === i)));
  $('rTake').textContent = W.test ? 'Fight with it' : 'Use in town';
  const sofar = W.test ? score(W.id) : '';
  $('rStat').hidden = !sofar;
  $('rStat').lastChild.textContent = sofar;
  $('rSay').hidden = !W.test; // only the undecided ones need deciding
  verdict();
  $('rTags').replaceChildren(
    ...W.tags.map(([, s]) => {
      const b = document.createElement('b');
      b.textContent = s;
      return b;
    }),
  );
}
const verdict = () => $('rSay').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(said[W.id] === b.value)));
function go() {
  if (S.u >= 0) return;
  did('used ' + W.name);
  S.u = 0;
  done = new Set();
}
function tick(dt, now, on) {
  t += dt;
  if (!r) return;
  if (range.out) {
    // where you are, walking or not; the stick and the camera are the town's
    const m = api.me;
    walk.v = 0;
    walk.x = m.x;
    walk.z = m.z;
    walk.yaw += Math.atan2(sin(m.yaw - walk.yaw), cos(m.yaw - walk.yaw)) * min(1, dt * 16);
    api.show(false);
  }
  if (S.walk && !range.out) {
    walk.v += (0.8 - walk.v) * min(1, dt * 3);
    walk.yaw += dt * walk.v * 0.95;
  }
  walk.x += sin(walk.yaw) * walk.v * dt;
  walk.z += cos(walk.yaw) * walk.v * dt;
  r.rest();
  r.z0 = 0;
  if (S.u >= 0) {
    const u = (S.u += dt);
    W.use(r, w, u, dt, a => u >= a && !done.has(a) && done.add(a), fx);
    if (S.walk && !range.out) r.z0 = 0;
    if (u > W.dur) {
      S.u = -1;
      r.turn = 0;
      S.wait = 0.9;
      W.idle(r, w, t, dt);
    }
  } else {
    W.idle(r, w, t, dt);
    if (S.loop && !range.out && (S.wait -= dt) < 0) go();
  }
  W.pre?.(r, w, dt);
  const f = target(1.1);
  const fish = shots.find(s => s.fish);
  r.k.look = fish ? [fish.o.position.x, fish.o.position.z] : loose() ? null : [f.x, f.z];
  r.tick(t, dt, { x: walk.x, z: walk.z, yaw: walk.yaw + r.turn, way: walk.yaw });
  W.after(r, w, dt, S.u < 0 ? 9 : S.u);
  r.act.tick(dt, now, on);
  r.k.p.head.visible = S.cam !== 3 || range.out;
  shotsTick(dt);
  manTick(dt);
}
// ---- camera ------------------------------------------------------------------------------------------------
const o1 = { az: 1.0, el: 0.13, d: 6, x: 0, z: 4.75 },
  VIEWS = [
    ['Side', 1.0, 0.13],
    ['Front', 0.42, 0.16],
    ['Back', 2.45, 0.3],
    ['Eyes', 0, 0],
  ];
let low = 300;
function look(dt) {
  const w1 = innerWidth,
    h1 = innerHeight,
    wide = w1 >= 900,
    pad = wide ? 0 : low,
    e = 1 - Math.exp(-9 * dt);
  if (S.cam === 3) {
    // the view leans and turns with the head, but only a third as much, and never spins: a full spin would make people sick
    const p = r.k.p.head.localToWorld(V(0, 0.36, 0.1)),
      d = r.k.p.head.localToWorld(V(0, 0.33, 3)).sub(p).normalize(),
      f = V(sin(walk.yaw), -0.1, cos(walk.yaw));
    d.applyAxisAngle(V(0, 1, 0), -(r.turn || 0));
    if (r.turn) p.set(walk.x, p.y, walk.z).addScaledVector(f, 0.2);
    d.lerp(f, 0.67);
    cam.position.copy(p);
    cam.fov = 78;
    cam.lookAt(p.clone().add(d));
  } else {
    const bk = W.back || 0,
      far = S.walk ? 0 : (W.at - bk) * 0.44,
      side = Math.abs(sin(o1.az)),
      asp = (wide ? w1 - 380 : w1) / (h1 - pad - 60),
      need = max(2.2, (S.walk ? 2.0 : 1.35 + (W.at + bk) * 0.9 * side) / max(0.3, asp)) * 0.5,
      c = cos(o1.el),
      az = O.yaw + o1.az;
    cam.fov = 38;
    o1.d += ((need / Math.tan((38 * PI) / 360)) * (h1 / (h1 - pad)) * (wide ? 1.24 : 1.1) - o1.d) * e;
    o1.x += (walk.x + sin(O.yaw) * far - o1.x) * e;
    o1.z += (walk.z + cos(O.yaw) * far - o1.z) * e;
    cam.position.set(o1.x + sin(az) * c * o1.d, 0.75 + sin(o1.el) * o1.d, o1.z + cos(az) * c * o1.d);
    cam.position.y = max(cam.position.y, hAt(cam.position.x, cam.position.z) + 0.35);
    cam.lookAt(o1.x, 0.75, o1.z);
  }
  cam.setViewOffset(w1, h1, wide && S.cam !== 3 ? -190 : 0, S.cam === 3 ? pad * 0.35 : pad / 2 - 34, w1, h1);
}
// ---- labels: each points at the joint that is doing the work -------------------------------------------------
function labels() {
  const show = S.tags && S.cam !== 3,
    b = $('rTags').children,
    w1 = innerWidth,
    wide = w1 >= 900;
  $('rTags').hidden = !show;
  $('rLines').style.display = show ? '' : 'none';
  if (!show) return;
  let d = '';
  const top = max(70, $('ba').getBoundingClientRect().bottom + 8); // clear of Before and After
  W.tags.forEach(([j], i) => {
    const v = r.joint(j).project(cam),
      x = ((v.x + 1) / 2) * w1,
      y = ((1 - v.y) / 2) * innerHeight,
      s = i === 1,
      ly = [top, top + 36, innerHeight - (wide ? 0 : low) - 46][i],
      bw = b[i].offsetWidth,
      lx = s ? w1 - bw - 12 : (wide ? 380 : 0) + 12;
    b[i].style.transform = `translate(${lx}px,${ly}px)`;
    d += `M${clamp(x, lx + 12, lx + bw - 12).toFixed(1)} ${ly < y ? ly + b[i].offsetHeight : ly}L${x.toFixed(1)} ${y.toFixed(1)}`;
    $('rDot' + i).setAttribute('cx', x);
    $('rDot' + i).setAttribute('cy', y);
  });
  $('rPath').setAttribute('d', d);
}
// ---- buttons -----------------------------------------------------------------------------------------------
let first = true;
function open(v) {
  leave();
  range.on = v;
  man.base.visible = true;
  root.visible = v;
  fence.off = !v;
  $('range').hidden = $('rTags').hidden = !v;
  $('rLines').style.display = v ? '' : 'none';
  document.body.classList.toggle('testing', v);
  if (v) {
    pick(first ? max(0, WEAPONS.findIndex(q => '#' + q.id === location.hash)) || WEAPONS.findIndex(q => q.test) : S.i);
    first = false;
    low = $('range').offsetHeight;
    Object.assign(o1, { az: VIEWS[0][1], el: VIEWS[0][2], d: 7.5, x: O.x - 1, z: O.z });
    S.cam = 0;
    $('rCam').textContent = 'View: Side';
  } else if (r) {
    r.free();
    r = null;
    w?.world?.removeFromParent();
  }
  api.changed(v);
}
// Take what you are trying into town: the same machine, on real penguins, crates and windows
function take() {
  const i = S.i;
  if (S.walk) $('rWalk').click();
  open(false);
  if (W.test && api.fight(W.id)) return;
  range.out = true;
  root.visible = true;
  man.base.visible = false;
  api.town();
  pick(i);
  $('outT').textContent = W.name;
  $('out').hidden = false;
  $('guns').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false'));
}
function leave() {
  if (!range.out) return;
  range.out = false;
  for (const s of shots.splice(0)) s.o.removeFromParent();
  if (r) r.free();
  r = null;
  w?.world?.removeFromParent();
  root.visible = false;
  $('out').hidden = true;
  api.show(true);
  api.lit();
}
export const range = {
  on: false,
  out: false,
  take,
  leave,
  shots,
  fire(p) {
    if (S.u >= 0) return;
    goal.copy(p);
    go();
  },
  tick,
  look,
  labels,
  far: () => (S.cam === 3 ? 0 : o1.d), // how far the camera is from what it shows, for the long lens
  open,
  go,
  pick,
  S,
  o1,
  WEAPONS,
  drag(dx, dy) {
    o1.az -= dx * 0.009;
    o1.el = clamp(o1.el + dy * 0.006, 0.02, 1.2);
  },
  start(a) {
    api = a;
    say = a.say;
    $('rPick').innerHTML = ['Experimental', 'Launchers', 'Close up'].map((h, m) => `<span>${h}</span>` + WEAPONS.map((q, i) => ((q.test ? 0 : q.melee ? 2 : 1) === m ? `<button value="${i}"${q.test ? ' class="new"' : ''}>${q.name}</button>` : '')).join('')).join('');
    $('rPick').onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      a.wake();
      if (S.walk) $('rWalk').click();
      pick(+b.value);
      b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' });
    };
    const on = (id, f) => ($(id).onclick = () => (a.wake(), f($(id))));
    $('rSay').onclick = e => e.target.value && (judge(W.id, e.target.value), verdict());
    on('bRange', () => open(true));
    on('rBack', () => open(false));
    on('rTake', take);
    on('outX', leave);
    on('outB', () => open(true));
    on('rUse', go);
    on('rSlow', b => b.setAttribute('aria-pressed', String(a.slow())));
    on('rTag', b => b.setAttribute('aria-pressed', String((S.tags = !S.tags))));
    on('rWalk', b => {
      b.setAttribute('aria-pressed', String((S.walk = !S.walk)));
      if (!S.walk) pick(S.i);
    });
    on('rCam', b => {
      S.cam = (S.cam + 1) % 4;
      const q = VIEWS[S.cam];
      b.textContent = 'View: ' + q[0];
      if (S.cam < 3) (o1.az = q[1]), (o1.el = q[2]);
    });
    new ResizeObserver(() => (low = $('range').offsetHeight || low)).observe($('range'));
    if (location.hash === '#weapons-testing' || WEAPONS.some(q => '#' + q.id === location.hash)) open(true);
  },
};

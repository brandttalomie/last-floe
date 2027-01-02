// A fight: everybody for themselves, the last one standing wins. With snowballs, each hit is colder, and at 100 somebody is frozen out.
// With weapons it is health. The penguins look for a clear line, wind up where you can see it, and lead what moves. They slide away too.
import { route, blocked, steer } from './life.js';
const { sin, cos, min, max, abs, hypot, random, exp, atan2, PI } = Math,
  r2 = () => random() * 2 - 1;
export const F = { on: false, kind: '', t: 0, hp: 100, over: '', place: 0, hitAt: -9, from: 0, out: 0 };
const GUNS = ['rifle', 'shotgun', 'rifle', 'sniper', 'shotgun', 'bazooka'],
  // how far away it likes to be, how long it rests between shots, how long you see it coming, how far off it aims
  STYLE = {
    snowball: { far: 6.2, rest: [1.5, 3], wind: 0.5, off: 0.34 },
    rifle: { far: 7, rest: [1.7, 3], wind: 0.75, off: 0.32 },
    shotgun: { far: 4, rest: [1.7, 2.8], wind: 0.65, off: 0.25 },
    sniper: { far: 9, rest: [3.6, 5.5], wind: 1.35, off: 0.2 },
    bazooka: { far: 7.5, rest: [4.5, 7], wind: 1, off: 0.7 },
    ballista: { far: 7.5, rest: [2.6, 4.2], wind: 0.9, off: 0.24 },
  };
let C;
export const TOUGH = 240, // health in a weapons battle, so that it lasts longer than a burst
  CHILL = 0.62; // and a snowball counts for less than outside one
export const init = c => (C = c);
export const standing = () => C.birds.filter(b => !b.out).length;
export function start(kind) {
  Object.assign(F, { on: true, kind, t: -3, hp: 100, over: '', place: 0, hitAt: -9, out: 0, end: 0, snowstorm: kind === 'snow' && C.storm(), pressure: false });
  C.me.out = false;
  C.birds.forEach((b, i) => {
    Object.assign(b, { out: false, cold: 0, hp: kind === 'snow' ? 100 : TOUGH, plan: null, arms: kind === 'snow' ? 'snowball' : i % 6 === 4 && C.fresh() ? 'ballista' : GUNS[i % 6] });
    b.f = { rest: 0.4 + random() * 2, move: 0, pick: 0, dodge: 1, at: null, up: 0 };
  });
}
export function stop() {
  F.on = false;
  C.me.out = false;
  C.birds.forEach(b => (b.out = false));
}
export function hurtMe(n, x, z) {
  if (!F.on || F.over || F.t < 0) return;
  F.hp = max(0, F.hp - n);
  F.hitAt = F.t;
  F.from = atan2(x - C.me.x, z - C.me.z);
  if (F.hp > 0) return;
  C.me.out = true;
  F.place = standing() + 1;
  F.over = 'lost';
}
// somebody was hit by `from`: it turns on them, and may jump aside
export function hit(b, from) {
  if (!F.on || !b.f || !from) return;
  if (from !== b && !from.out && (from !== C.me || random() < 0.5)) (b.f.at = from), (b.f.pick = 3);
  if (random() < 0.45) b.f.dodge = min(b.f.dodge, 0.15);
}
const inside = (x, z) => x > -7.4 && x < 6.6 && z > -2.8 && z < 5.2 && !blocked(x, z, 0.3);
function line(b, o) {
  const d = hypot(o.x - b.x, o.z - b.z),
    n = Math.ceil(d / 0.4);
  for (let i = 1; i < n; i++) if (blockedLow(b.x + ((o.x - b.x) * i) / n, b.z + ((o.z - b.z) * i) / n)) return false;
  return true;
}
// what stops a shot, not what stops a walk: you may stand on the hill or by the water
const blockedLow = (x, z) => z > -3 && z < 5.6 && x > -7.8 && x < 6.8 && blocked(x, z, 0.04);
function slip(b, dx, dz) {
  const d = hypot(dx, dz) || 1;
  dx /= d;
  dz /= d;
  if (!inside(b.x + dx * 1.6, b.z + dz * 1.6)) (dx = -dx), (dz = -dz);
  if (!inside(b.x + dx * 1.6, b.z + dz * 1.6)) return false;
  b.plan = { k: 'slip', go: 1, path: [], dx, dz, t: 0, secs: 9 };
  b.yaw = atan2(dx, dz);
  b.sp = 5.8;
  b.f.dodge = 2.2 + random() * 2.5;
  F.slips = (F.slips || 0) + 1;
  return true;
}
const turn = (a, b) => atan2(sin(b - a), cos(b - a));
// One penguin's go. Returns [vx, vz, how far its arm is back]
export function think(b, dt) {
  const f = b.f,
    S = STYLE[b.arms],
    { me, birds } = C,
    all = birds.filter(o => o !== b && !o.out && o.st !== 'gone');
  if (!me.out) all.push(me);
  f.up += ((b.plan?.k === 'throw' || b.plan?.k === 'aim' ? 1 : 0) - f.up) * min(1, dt * 12);
  if (F.t < 0 || F.over) {
    b.sp *= exp(-8 * dt);
    if (b.plan?.go || F.t < 0) b.plan = null;
    if (F.t < 0) b.yaw += turn(b.yaw, atan2(me.x - b.x, me.z - b.z)) * min(1, dt * 4);
    return [0, 0, 0];
  }
  for (const n of ['rest', 'move', 'pick', 'dodge']) f[n] -= dt;
  let P = b.plan;
  if (P?.k === 'slip') {
    P.t += dt;
    b.sp *= exp(-(C.onIce(b.x, b.z) ? 0.5 : 1.7) * dt);
    b.yaw = atan2(P.dx, P.dz);
    if (b.sp < 2 || P.t > 1.5 || !inside(b.x + P.dx * 0.5, b.z + P.dz * 0.5)) (b.plan = null), (b.sp *= 0.4), (f.rest = min(f.rest, 0.35)); // up, and straight back at them
    C.groove(b);
    return [P.dx * b.sp, P.dz * b.sp, 0];
  }
  // who to go for: whoever is near, but never more than a few at you at once
  if (!f.at || f.at.out || f.at.st === 'gone' || f.pick < 0) {
    const on = o => birds.filter(q => q !== b && !q.out && q.f.at === o).length,
      cap = all.length > 4 ? 1 : 2;
    let best = 1e9;
    for (const o of all) {
      const s = hypot(o.x - b.x, o.z - b.z) + random() * 4 + (o === me ? (on(me) >= cap ? 40 : -2.5) : on(o) * 2);
      if (s < best) (best = s), (f.at = o);
    }
    f.pick = 3 + random() * 3;
  }
  const o = f.at;
  if (!o) return [0, 0, 0];
  const D = hypot(o.x - b.x, o.z - b.z);
  if (P?.k === 'throw' || P?.k === 'aim') {
    P.t += dt;
    b.sp *= exp(-9 * dt);
    b.yaw += max(-5 * dt, min(5 * dt, turn(b.yaw, atan2(o.x - b.x, o.z - b.z))));
    if (P.t > S.wind && !P.done) {
      P.done = 1;
      const T1 = b.arms === 'snowball' ? D / 11 : b.arms === 'bazooka' ? D / 15 : b.arms === 'ballista' ? D / 24 : 0.12,
        lead = 0.5 + random() * 0.6,
        [vx, vz] = o === me ? [C.walk.vx, C.walk.vz] : [o.vx || 0, o.vz || 0],
        off = S.off * (0.6 + D * 0.08);
      C.fire(b, o, o.x + vx * T1 * lead + r2() * off, o.z + vz * T1 * lead + r2() * off);
      f.rest = S.rest[0] + random() * (S.rest[1] - S.rest[0]);
    }
    if (P.t > S.wind + 0.4) b.plan = null;
    return [0, 0, P.t < S.wind ? 1 : 0];
  }
  if (f.dodge < 0 && b.st === 'stand') {
    // out of the way of a ball that is coming, of somebody winding up at it, or just to be difficult
    const q = C.coming(b);
    if (q ? random() < 0.5 : f.dodge > -0.3 && random() < 0.5) {
      const d = q || { x: o.x - b.x, z: o.z - b.z },
        s = random() < 0.5 ? 1 : -1;
      if (slip(b, d.z * s, -d.x * s)) return [0, 0, 0];
    }
    f.dodge = q ? 0.5 : 1 + random() * 3;
  }
  const see = line(b, o);
  if (f.rest < 0 && see && D < S.far * 1.6 && !(b.hitR || b.slip > 0)) {
    b.plan = { k: b.arms === 'snowball' ? 'throw' : 'aim', mate: o, path: [], t: 0, late: S.wind - 0.45, secs: 9 };
    return [0, 0, 1];
  }
  if (!P?.path?.length || P.k !== 'go' || P.stuck > 0.8 || f.move < 0) {
    // close in, or round to another side of it
    const a = atan2(b.x - o.x, b.z - o.z);
    let to = null;
    for (let i = 0; i < 8 && !to; i++) {
      const q = a + r2() * (see ? 0.9 : 0.6 + i * 0.35),
        r = S.far * (0.6 + 0.4 * random()) * (see || i > 3 ? 1 : 0.7),
        x = max(-7.2, min(6.4, o.x + sin(q) * r)),
        z = max(-2.6, min(5, o.z + cos(q) * r));
      if (inside(x, z) && line({ x, z }, o)) to = [x, z];
    }
    const path = to && route(b.x, b.z, ...to);
    P = b.plan = path ? { k: 'go', path, x: to[0], z: to[1], secs: 9 } : null;
    f.move = 1 + random() * 1.6;
  }
  if (!P) return b.sp *= exp(-8 * dt), [sin(b.yaw) * b.sp, cos(b.yaw) * b.sp, 0];
  const v = steer(b, dt, birds, me, 2.1 / b.soul.speed ** 0.6);
  b.sp += (v - b.sp) * min(1, dt * (C.onIce(b.x, b.z) ? 3 : 7));
  return [sin(b.yaw) * b.sp, cos(b.yaw) * b.sp, 0];
}
export function tick(dt) {
  if (!F.on) return;
  F.t += dt;
  if (F.over) return;
  for (const b of C.birds)
    if (!b.out && ((b.rag && !b.wake) || b.old || b.st === 'burn' || b.st === 'dance')) {
      b.out = true;
      F.out++;
      C.gone(b);
    }
  const n = standing();
  F.pressure = F.snowstorm && (F.t >= 45 || n === 1);
  // The bots never heal. In the final duel or after 45 seconds, neither does the player.
  if (!F.pressure && F.t - F.hitAt > 5) F.hp = min(100, F.hp + 5 * dt);
  if (!n) (F.over = 'won'), (F.place = 1);
}

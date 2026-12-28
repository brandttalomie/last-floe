// The Yeti that wakes up half way through and sits on a golden chest, and the wolf you can come back as once you are out.
// The Yeti is run by the host, as one of the pack in s.W (big: true), so everything that can hit a wolf can hit it.
import { LAND, inside, route } from './brawl-maps.js';
import { active, tell, say, knock, hurt, TUNE, maul } from './brawl-sim.js';
import { reach, elapsed, zone, prize } from './brawl-games.js';
const hyp = Math.hypot,
  r1 = v => Math.round(v * 10) / 10,
  turn = (w, a, k) => {
    w.yaw += Math.atan2(Math.sin(a - w.yaw), Math.cos(a - w.yaw)) * k;
  };
export const YETI = 160, // when it wakes up
  YID = 900,
  OPEN = 2.4, // seconds beside the chest to open it
  SLAM = 2.9;
const clear = (s, x, z, q) =>
  hyp(x, z) < reach(x, z) - 4 &&
  hyp(x, z) > 9 &&
  inside(LAND, x, z) < 0 &&
  LAND.houses.every(h => hyp(h.x - x, h.z - z) > h.r + 1.5) &&
  !s.T.some(([X, Z, r]) => hyp(X - x, Z - z) < r + q) &&
  !LAND.thin.some(([X, Z, r]) => hyp(X - x, Z - z) < r + 2) &&
  !LAND.hides.some(h => hyp(h[0] - x, h[1] - z) < 1.6);
export function yeti(s, dt, e) {
  if (s.host && !s.den && e > YETI && e < YETI + 40 && !s.over) {
    const Z = zone(s, YETI + 45),
      R = Math.max(5, Z.r - 5);
    for (let n = 0; n < 300; n++) {
      const a = s.rnd() * 6.283,
        q = Math.sqrt(s.rnd()) * R,
        x = r1(Z.x + Math.cos(a) * q),
        z = r1(Z.z + Math.sin(a) * q);
      if (!clear(s, x, z, n < 200 ? 2 : 1.1)) continue;
      s.den = { x, z, open: 0 };
      s.W.push({ id: YID, big: 1, x: x + 1.6, z: z + 0.8, yaw: 0, st: 0, hp: 300, t: 999, u: 1.6, go: -1 });
      say(s, { k: 'yeti', x, z });
      break;
    }
  }
  const D = s.den;
  if (!D || D.open) return;
  if (s.host && hyp(D.x - s.zone.x, D.z - s.zone.z) > s.zone.r + 2) {
    // the storm got there first
    D.open = 2;
    const w = s.W.find(w => w.big);
    if (w) Object.assign(w, { st: 2, t: 5 });
    return say(s, { k: 'chest', x: D.x, z: D.z, gone: 1 });
  }
  for (const p of s.P) {
    if (!p.mine) continue;
    const on = active(p) && p.y < 0.4 && !p.dug && !(p.stun > 0) && hyp(p.x - D.x, p.z - D.z) < 1.7;
    p.pry = on ? (p.pry || 0) + dt : 0;
    if (p.pry > OPEN) {
      p.pry = 0;
      s.host ? spill(s, p.i) : tell(s, ['Z', p.i]);
    }
  }
}
export function spill(s, i) {
  const D = s.den;
  if (!s.host || !D || D.open) return;
  D.open = 1;
  prize(s, D.x, D.z);
  say(s, { k: 'chest', x: D.x, z: D.z, i });
}
// st: 0 looking for somebody, 1 arms up, about to slam, 2 going home, 3 catching its breath
export function stomp(s, w, dt) {
  const D = s.den || w;
  w.t = (w.t ?? 999) - dt;
  w.u = (w.u || 0) - dt;
  if (w.st !== 2 && (w.hp <= 0 || s.over || elapsed(s) > 296)) {
    if (w.hp <= 0) spill(s, w.lastBy ?? -1);
    Object.assign(w, { st: 2, t: 6 });
  }
  let v = 0;
  if (w.st === 2) {
    v = 6;
    w.to = Math.atan2(w.x - D.x || 0.1, w.z - D.z);
    if (w.t < 0) w.gone = true;
  } else {
    const T = s.P.filter(p => active(p) && !(p.nest >= 0) && !p.dug && p.y < 1.4 && hyp(p.x - D.x, p.z - D.z) < 13 && !(p.house >= 0))
        .map(p => [p, hyp(p.x - w.x, p.z - w.z) - (hyp(p.x - D.x, p.z - D.z) < 2 ? 6 : 0)])
        .sort((a, b) => a[1] - b[1])[0]?.[0],
      X = T || D,
      d = hyp(X.x - w.x, X.z - w.z);
    w.go = T ? T.i : -1;
    if (w.st === 0) {
      if (d > (T ? 1.5 : 2.2)) {
        const n = route(LAND, w.x, w.z, X.x, X.z) || X;
        w.to = Math.atan2(n.x - w.x, n.z - w.z);
        v = T ? 4.5 : 2.4;
      }
      if (T && d < 2.3 && w.u <= 0) {
        w.st = 1;
        w.u = 0.7;
      }
    } else if (w.st === 1 && w.u <= 0) {
      say(s, { k: 'slam', x: r1(w.x + Math.sin(w.yaw) * 0.9), z: r1(w.z + Math.cos(w.yaw) * 0.9) });
      slam(s, w.x + Math.sin(w.yaw) * 0.9, w.z + Math.cos(w.yaw) * 0.9);
      w.st = 3;
      w.u = 1.3;
    } else if (w.st === 3 && w.u <= 0) w.st = 0;
  }
  if (w.to !== undefined) turn(w, w.to, Math.min(1, dt * 5));
  const f = 1 - Math.exp(-dt * 6);
  w.vx = (w.vx || 0) + (Math.sin(w.yaw) * v - (w.vx || 0)) * f;
  w.vz = (w.vz || 0) + (Math.cos(w.yaw) * v - (w.vz || 0)) * f;
  w.x += w.vx * dt;
  w.z += w.vz * dt;
}
// Each phone looks after its own when the ground shakes.
export function slam(s, x, z) {
  for (const p of s.P) {
    if (!p.mine || !active(p) || p.y > 1 || p.nest >= 0) continue;
    const dx = p.x - x,
      dz = p.z - z,
      d = hyp(dx, dz) || 0.1;
    if (d > SLAM) continue;
    p.lastBy = -1;
    p.pry = 0;
    knock(p, (dx / d) * 8, (dz / d) * 8, 6, 0.8);
    hurt(s, p, 58, null, 'yeti');
  }
}
// ---- coming back as a wolf ---------------------------------------------------------------------------------
export const canHowl = (s, p) =>
  s.mode === 'games' &&
  !s.seek &&
  p.out &&
  !(p.again > 0) &&
  !(p.wolf > 0) &&
  !(p.wolfC > 0) &&
  !s.over &&
  s.zone &&
  s.zone.r > 5 &&
  elapsed(s) < 285;
export function howl(s, p) {
  if (!canHowl(s, p)) return false;
  const Z = s.zone,
    L = s.P.filter(active);
  let at = [Z.x, Z.z];
  for (let n = 0; n < 80; n++) {
    const a = s.rnd() * 6.283,
      q = Z.r * (0.5 + 0.45 * s.rnd()),
      x = Z.x + Math.cos(a) * q,
      z = Z.z + Math.sin(a) * q;
    if (hyp(x, z) > reach(x, z) - 2 || inside(LAND, x, z) >= 0 || (n < 60 && L.some(o => hyp(o.x - x, o.z - z) < 9))) continue;
    at = [x, z];
    break;
  }
  Object.assign(p, { wolf: 1, wolfHp: 60, x: at[0], z: at[1], y: 0, vx: 0, vz: 0, lunge: 0, cool: 1, stun: 0, tx: undefined });
  say(s, { k: 'howl', i: p.i, x: r1(at[0]), z: r1(at[1]) });
  return true;
}
export function prowl(s, p, m, dt) {
  // your own wolf, moved by your own flippers. Gives back whether there is one
  if (p.wolfC > 0) {
    p.wolfC -= dt;
    if (p.wolfC <= 0) howl(s, p);
    return false;
  }
  if (!(p.wolf > 0)) return false;
  if (s.over || !s.zone || s.zone.r < 1) return true;
  if (m.fire && p.cool <= 0) {
    p.lunge = 0.42;
    p.cool = 1.25;
    const l = hyp(m.fire[0], m.fire[1]) || 1;
    p.yaw = Math.atan2(m.fire[0] / l, m.fire[1] / l);
    say(s, { k: 'pounce', i: p.i });
  }
  const l = Math.min(1, hyp(m.mx, m.mz)),
    a = p.lunge > 0 ? p.yaw : Math.atan2(m.mx, m.mz),
    v = p.lunge > 0 ? 11 : l * (m.dash ? 9 : 6.3),
    e = 1 - Math.exp(-(p.lunge > 0 ? 20 : 9) * dt);
  p.vx += (Math.sin(a) * v - p.vx) * e;
  p.vz += (Math.cos(a) * v - p.vz) * e;
  if (p.lunge > 0) p.lunge -= dt;
  else if (l > 0.1) turn(p, a, Math.min(1, dt * 12));
  p.x += p.vx * dt;
  p.z += p.vz * dt;
  return true;
}
// Player wolves, seen as members of the pack by whatever is aiming at them.
export const packed = s =>
  s.anyWolf ? s.P.filter(p => p.wolf > 0).map(p => ({ id: 1000 + p.i, x: p.x, z: p.z, vx: p.vx, vz: p.vz, st: p.lunge > 0 ? 1 : 0, own: p })) : [];
export function shoo(s, i, n) {
  const p = s.P[i];
  if (!p) return;
  if (!p.mine) return tell(s, ['z', i, Math.round(n)]);
  if (!(p.wolf > 0)) return;
  p.wolfHp -= n;
  p.lunge = 0;
  p.cool = Math.max(p.cool, 0.7);
  say(s, { k: 'yelp', x: r1(p.x), z: r1(p.z), off: p.wolfHp <= 0 });
  if (p.wolfHp <= 0) {
    p.wolf = 0;
    p.wolfC = 9;
    s.events.push({ k: 'dewolf', i });
  }
}
// Did a player's wolf get one of ours?
export function fangs(s, p) {
  const w = s.anyWolf && s.P.find(q => q.wolf > 0 && q.lunge > 0 && hyp(q.x - p.x, q.z - p.z) < (q.mine ? 1.2 : 1.45)); // somebody else's wolf is drawn a moment late, so it gets a longer reach
  if (!w) return false;
  p.biteT = 1.5;
  p.lastBy = -1;
  const d = hyp(p.x - w.x, p.z - w.z) || 1;
  say(s, { k: 'bite', i: p.i, w: 1000 + w.i, n: 30 });
  knock(p, 0, 0, 0, 0.35);
  maul(s, p, 0.3, ((p.x - w.x) / d) * 6, ((p.z - w.z) / d) * 6);
  return true;
}
export { TUNE };

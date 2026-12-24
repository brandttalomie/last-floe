// Two extras for the Flipper Games: teaming up in pairs, and the wolves that come down from the woods.
// Teaming up simply puts both penguins on one team, so everything that already spares a teammate spares an ally too.
// Only the rules are here; brawl-wolf.js draws the wolves. The host's phone runs them, and each phone decides what bites its own.
import { twistOf, TWIST } from './brawl-extra.js';
import { active, tell, say, hurt } from './brawl-sim.js';
import { reach } from './brawl-games.js';
import { stomp, fangs, shoo, packed, YID } from './brawl-yeti.js';
import { LAND, inside, route } from './brawl-maps.js';
const hyp = Math.hypot,
  r1 = v => Math.round(v * 10) / 10;
// ---- teaming up ---------------------------------------------------------------------------------
export const OFFER = 7,
  NEAR = 5;
export const palOf = (s, p) => (s.mode === 'games' && s.P.find(q => q !== p && q.team === p.team)) || null;
const up = s => s.P.filter(active).length,
  tucked = p => p.dug || p.nest >= 0; // out of sight, and out of reach of teeth
export const canAsk = (s, p, q, near = NEAR) =>
  s.mode === 'games' &&
  !s.pairs &&
  p !== q &&
  !tucked(p) &&
  !tucked(q) &&
  !s.over &&
  s.wait <= 0 &&
  active(p) &&
  active(q) &&
  !palOf(s, p) &&
  !palOf(s, q) &&
  !((p.solo || 0) > s.t) &&
  !((q.solo || 0) > s.t) &&
  up(s) > 3 &&
  hyp(p.x - q.x, p.z - q.z) < near;
export function propose(s, p, q) {
  if (!canAsk(s, p, q)) return false;
  tell(s, ['A', p.i, q.i]);
  asked(s, p, q);
  return true;
}
export function asked(s, p, q) {
  q.askBy = p.i;
  q.askT = OFFER;
  s.events.push({ k: 'offer', i: p.i, to: q.i });
  if (q.bot && q.mine) q.brain.mull = s.t + 0.5 + s.rnd() * 0.8;
}
export function accept(s, q) {
  const p = s.P[q.askBy];
  if (!p || !(q.askT > 0) || !canAsk(s, p, q, 12)) return false;
  tell(s, ['T', p.i, q.i, 1]);
  join(s, p.i, q.i);
  return true;
}
export function join(s, i, j) {
  const p = s.P[i],
    q = s.P[j];
  q.team = p.team = i;
  p.askT = q.askT = 0;
  s.B.forEach(b => {
    if (b.by === j) b.team = i;
  });
  s.events.push({ k: 'pact', i, j });
}
export function part(s, i) {
  const q = palOf(s, s.P[i]);
  if (!q) return;
  tell(s, ['T', i, q.i, 0]);
  split(s, i, q.i);
}
export function split(s, i, j, end = false) {
  const p = s.P[i],
    q = s.P[j];
  p.team = p.i;
  q.team = q.i;
  p.solo = q.solo = s.t + 25;
  s.events.push({ k: 'split', i, j, end });
}
export function pacts(s, dt, e) {
  for (const p of s.P) {
    if (p.askT > 0) p.askT -= dt;
    const q = palOf(s, p);
    if (q && !active(q)) {
      p.team = p.i;
      q.team = q.i;
    }
  }
  const L = s.P.filter(active);
  if (L.length === 2 && L[0].team === L[1].team && !s.over) split(s, L[0].i, L[1].i, true); // only one can win
  for (const p of L) {
    if (!p.bot || !p.mine) continue;
    const b = p.brain;
    if (b.mull && s.t > b.mull) {
      b.mull = 0;
      if (s.rnd() < (p.lastBy === p.askBy ? 0.12 : 0.72)) accept(s, p);
      else if (p.askT > 0) {
        p.askT = 0;
        say(s, { k: 'refuse', i: p.i, to: p.askBy });
      }
    }
    b.pt = (b.pt ?? s.rnd()) - dt;
    if (b.pt > 0) continue;
    b.pt = 1;
    const pal = palOf(s, p);
    if (pal) {
      if (L.length <= 4 && s.rnd() < 0.05) part(s, p.i);
    } else if (!b.askd && e > 12 && e < 140) {
      const q = L.find(q => q !== p && p.lastBy !== q.i && canAsk(s, p, q, 4.6) && s.rnd() < (q.bot ? 0.02 : 0.16));
      if (q && propose(s, p, q)) {
        b.askd = 1;
        b.truce = s.t + OFFER;
        b.truceI = q.i;
      }
    }
  }
}
// ---- wolves -----------------------------------------------------------------------------------
// st: 0 hunting, 1 springing, 2 running away, 3 catching its breath
const COME = [78, 150],
  STAY = 27;
export function wolves(s, dt, e) {
  s.W ||= [];
  if (!s.host) {
    s.packN = COME.filter(t => e > t).length;
    const k = 1 - Math.exp(-dt * 12);
    for (const w of s.W) {
      w.x += (w.tx - w.x) * k;
      w.z += (w.tz - w.z) * k;
      w.yaw += Math.atan2(Math.sin(w.tyaw - w.yaw), Math.cos(w.tyaw - w.yaw)) * k;
    }
  } else {
    const n = s.packN || 0,
      big = e > TWIST && e < TWIST + 3 && !s.bigPack && twistOf(s) === 'pack';
    if (((n < COME.length && e > COME[n]) || big) && !s.over) {
      if (big) s.bigPack = s.round;
      else s.packN = n + 1;
      const Z = s.zone,
        out = s.P.filter(p => active(p) && !tucked(p)),
        near = out[(s.rnd() * out.length) | 0] || Z;
      // out of the woods some way from somebody, on open ground inside the ring
      let a, x, z, f;
      for (let k = 0; k < 40; k++) {
        a = s.rnd() * 6.283;
        x = near.x + Math.cos(a) * Math.min(17, Z.r);
        z = near.z + Math.sin(a) * Math.min(17, Z.r);
        f = Math.min(1, (reach(x, z) - 1) / (hyp(x, z) || 1));
        if (f === 1 && hyp(x - Z.x, z - Z.z) < Z.r && [0, 1.5].every(q => inside(LAND, x + q, z + q) < 0)) break;
      }
      for (let i = 0; i < (big ? 6 : 3 + n); i++)
        s.W.push({
          id: (big ? 50 : n * 10) + i,
          x: x * f + (i % 2) * 1.2 - 0.6,
          z: z * f + (i >> 1) * 1.3 - 0.6,
          yaw: a + 3.14,
          st: 0,
          hp: 40,
          t: STAY + i,
          u: 0,
          go: -1,
        });
      if (!big) say(s, { k: 'wolves', x: r1(x * f), z: r1(z * f) });
    }
    for (const w of s.W) {
      if (w.big) stomp(s, w, dt);
      else roam(s, w, dt);
      fence(s, w, w.big ? 1 : 0);
    }
    s.W = s.W.filter(w => !w.gone);
  }
  for (const p of s.P) {
    if (p.biteT > 0) p.biteT -= dt;
    if (!p.mine || !active(p) || p.biteT > 0 || p.dash > 0 || p.y > 0.6 || tucked(p) || s.over) continue;
    if (fangs(s, p)) continue;
    const w = s.W.find(w => !w.big && w.st < 2 && hyp(w.x - p.x, w.z - p.z) < 0.95);
    if (!w) continue;
    p.biteT = 1.5;
    p.lastBy = -1;
    const d = hyp(p.x - w.x, p.z - w.z) || 1;
    say(s, { k: 'bite', i: p.i, w: w.id });
    hurt(s, p, 46, null, 'wolf', ((p.x - w.x) / d) * 5, ((p.z - w.z) / d) * 5);
  }
}
function roam(s, w, dt) {
  w.hp ??= 40; // a phone that has just taken over as host fills in what it was never told
  w.t = (w.t ?? 14) - dt;
  w.u = (w.u || 0) - dt;
  if (w.st !== 2 && (w.t < 0 || w.hp <= 0 || s.over)) {
    w.st = 2;
    w.t = 5;
  }
  let v = 5.1;
  if (w.st === 2) {
    v = 7.8;
    w.to = Math.atan2(w.x, w.z);
    if (w.t < 0 || hyp(w.x, w.z) > reach(w.x, w.z) + 2.5) w.gone = true;
  } else {
    if (w.st === 0 && !(w.look > s.t)) {
      w.look = s.t + 0.5;
      const T = s.P.filter(p => active(p) && !p.hid && !tucked(p))
        .map(p => [p, hyp(p.x - w.x, p.z - w.z) + 3 * s.W.filter(o => o !== w && o.go === p.i).length - (p.i === w.go ? 1.5 : 0)])
        .sort((a, b) => a[1] - b[1])[0];
      w.go = T ? T[0].i : -1;
      w.via = T && T[1] > 1.5 ? route(LAND, w.x, w.z, T[0].x, T[0].z) : null; // round the corner, or in through the door
    }
    const p = s.P[w.go];
    if (p && active(p) && !tucked(p)) {
      const d = hyp(p.x - w.x, p.z - w.z),
        g = w.via || p;
      if (w.st !== 1) w.to = Math.atan2(g.x - w.x, g.z - w.z);
      if (w.st === 0 && d < 2.5 && !w.via) {
        w.st = 1;
        w.u = 0.42;
        w.to = Math.atan2(p.x + p.vx * 0.2 - w.x, p.z + p.vz * 0.2 - w.z);
      }
    } else if (w.st === 0) v = 2;
    if (w.st === 1) {
      v = 9.5;
      if (w.u <= 0) {
        w.st = 3;
        w.u = 1.15;
      }
    } else if (w.st === 3) {
      v = 1.6;
      if (w.u <= 0) w.st = 0;
    }
  }
  w.yaw += Math.atan2(Math.sin((w.to || 0) - w.yaw), Math.cos((w.to || 0) - w.yaw)) * Math.min(1, dt * (w.st === 1 ? 16 : 7));
  const f = 1 - Math.exp(-dt * 7);
  w.vx = (w.vx || 0) + (Math.sin(w.yaw) * v - (w.vx || 0)) * f;
  w.vz = (w.vz || 0) + (Math.cos(w.yaw) * v - (w.vz || 0)) * f;
  w.x += w.vx * dt;
  w.z += w.vz * dt;
}
// Keeps an animal out of trees, walls and its friends, and on the map. big: 1 for the Yeti.
export function fence(s, w, big = 0) {
  const off = (x, z, r) => {
    const dx = w.x - x,
      dz = w.z - z,
      d = hyp(dx, dz) || 0.01;
    if (d >= r) return;
    w.x = x + (dx / d) * r - (dz / d) * 0.05;
    w.z = z + (dz / d) * r + (dx / d) * 0.05;
  };
  for (const [x, z, r] of s.T) off(x, z, r + 0.42 + big * 0.35);
  for (const c of s.C) if (c.h) off(c.x, c.z, 0.72);
  for (const o of s.W) if (o !== w) off(o.x, o.z, 0.85 + big * 0.5);
  for (const b of s.wall) {
    const X = w.x - b.x,
      Z = w.z - b.z;
    if (hyp(X, Z) > b.hu + 1) continue;
    const co = Math.cos(b.a),
      si = Math.sin(b.a),
      u = X * co - Z * si,
      v = X * si + Z * co,
      du = u - Math.max(-b.hu, Math.min(b.hu, u)),
      dv = v - Math.max(-b.hw, Math.min(b.hw, v)),
      d = hyp(du, dv);
    if (d >= 0.4 + big * 0.35) continue;
    const nu = d > 1e-5 ? du / d : 0,
      nv = d > 1e-5 ? dv / d : v < 0 ? -1 : 1,
      m = d > 1e-5 ? 0.4 + big * 0.35 - d : 0.4 + b.hw - Math.abs(v);
    w.x += (nu * co + nv * si) * m;
    w.z += (-nu * si + nv * co) * m;
  }
  if (w.st !== 2) {
    const d = hyp(w.x, w.z),
      m = reach(w.x, w.z) - 0.6;
    if (d > m) {
      w.x *= m / d;
      w.z *= m / d;
    }
  }
}
// Somebody hit one. Two good snowballs see it off.
export function whack(s, id, n, ux = 0, uz = 0) {
  if (id >= 1000) return shoo(s, id - 1000, n);
  const w = s.W?.find(w => w.id === id);
  if (!w || w.st === 2) return;
  if (!s.host) return tell(s, ['W', id, Math.round(n), r1(ux), r1(uz)]);
  w.hp = (w.hp ?? 40) - n;
  if (w.big) return n > 8 && say(s, { k: 'grunt', x: r1(w.x), z: r1(w.z), hp: Math.max(0, Math.round(w.hp)) });
  w.vx = (w.vx || 0) + ux * 7;
  w.vz = (w.vz || 0) + uz * 7;
  if (w.st === 1) w.st = 3;
  w.u = Math.max(w.u || 0, 0.5);
  if (w.hp <= 0 || !w.cry) {
    w.cry = 1;
    say(s, { k: 'yelp', x: r1(w.x), z: r1(w.z), off: w.hp <= 0 });
  }
}
export const beasts = s => (s.anyWolf ? [...(s.W || []), ...packed(s)] : s.W || []);
export const wolfAt = (s, x, z, r) =>
  s.W?.length || s.anyWolf ? beasts(s).find(w => w.st !== 2 && hyp(w.x - x, w.z - z) < r + (w.big ? 0.65 : 0)) : undefined;
export const pack = s => s.W?.map(w => [w.id, Math.round(w.x * 100), Math.round(w.z * 100), Math.round(w.yaw * 100), w.st]);
export function unpack(s, L) {
  s.W = (Array.isArray(L) ? L : [])
    .filter(a => Array.isArray(a) && a.every(Number.isFinite))
    .map(([id, x, z, yaw, st]) => {
      const w = s.W?.find(w => w.id === id) || { id, x: x / 100, z: z / 100, yaw: yaw / 100, vx: 0, vz: 0 };
      if (id >= YID) w.big = 1;
      return Object.assign(w, { tx: x / 100, tz: z / 100, tyaw: yaw / 100, st });
    });
}

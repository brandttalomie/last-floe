// What makes a Flipper Games match worth finishing: one second chance, tracks in the snow and a price on the leader's head.
// Rules only, run by brawl-games.js on every phone. Whoever owns a penguin decides for it; the host decides for everyone.
import { active, tell, say, standing, spawn, hurt, knock } from './brawl-sim.js';
import { LAND, inside, floorAt } from './brawl-maps.js';
import { roofAt } from './brawl-solid.js';
import { elapsed, zone, reach, wear } from './brawl-games.js';
const hyp = Math.hypot,
  r1 = v => Math.round(v * 10) / 10;
// ---- a second chance ------------------------------------------------------------------------------
export const CHANCE = 90, // knocked out this early, you get one more go
  WAIT = 6; // seconds before you drop back in
export const chance = (s, p) =>
  s.mode === 'games' && !p.back && !(p.again > 0) && !s.over && elapsed(s) < CHANCE && s.P.filter(q => q !== p && standing(q)).length > 1;
// Down, but coming back. Every phone does this when it hears.
export function pause(s, p) {
  p.again = WAIT;
  p.out = p.dead || p.out;
  for (const q of s.P) if (q !== p && !s.pairs && q.team === p.team) q.team = q.i;
  if (!s.pairs) p.team = p.i;
  s.events.push({ k: 'again', i: p.i });
}
// Somewhere open, inside the next ring and away from the fighting.
function place(s, p) {
  const Z = (s.zone || zone(s)).to;
  let best = null,
    b = -1;
  for (let n = 0; n < 70; n++) {
    const a = s.rnd() * 6.283,
      q = Math.sqrt(s.rnd()) * Math.max(3, Math.min(Z.r, 44) - 4),
      x = r1(Z.x + Math.cos(a) * q),
      z = r1(Z.z + Math.sin(a) * q);
    if (hyp(x, z) > reach(x, z) - 4 || inside(LAND, x, z) >= 0 || s.T.some(([X, Y, r]) => hyp(X - x, Y - z) < r + 1.2)) continue;
    const mate = s.pairs && s.P.find(o => o !== p && o.team === p.team && active(o)),
      d = mate ? 40 - hyp(mate.x - x, mate.z - z) : Math.min(16, ...s.P.filter(o => o !== p && active(o)).map(o => hyp(o.x - x, o.z - z)));
    if (d > b) {
      b = d;
      best = [x, z];
    }
  }
  return best || [r1(Z.x), r1(Z.z)];
}
export function dropIn(s, i, x, z) {
  const p = s.P[i],
    team = p.team;
  spawn(s, p);
  Object.assign(p, { x, z, y: 13, vy: -3, team, back: true, again: 0, chute: true, safe: 5, tx: p.mine ? undefined : x, tz: z, ty: 13 });
  s.events.push({ k: 'dropin', i, x, z });
}
export function comebacks(s, dt) {
  for (const p of s.P) {
    if (p.chute && (p.out || p.dead || p.y <= floorAt(LAND, p.x, p.z, p.y) + 0.05 || p.y <= (roofAt(LAND, p.x, p.z)?.y ?? 0) + 0.05)) {
      p.chute = false;
      p.safe = Math.min(p.safe, 1.5);
    }
    if (!(p.again > 0) || !p.out) continue;
    p.again = Math.max(0.01, p.again - dt);
    if (!p.mine || p.again > 0.02) continue;
    const at = place(s, p);
    tell(s, ['B', p.i, ...at]);
    dropIn(s, p.i, ...at);
  }
}
// ---- tracks in the snow ----------------------------------------------------------------------------
// Where everybody has walked lately. The picture shows footprints; this is the same thing for the bots.
export const FRESH = 40;
export function tracks(s) {
  for (const p of s.P) {
    const L = (p.trail ||= []);
    if (L.length && s.t - L[0][2] > FRESH) L.shift();
    if (!active(p) || p.dug || p.nest >= 0 || p.y > 0.2 || p.house >= 0) continue;
    const o = L[L.length - 1];
    if (!o || hyp(o[0] - p.x, o[1] - p.z) > 1.8) L.push([p.x, p.z, s.t]);
  }
}
// The freshest end of a trail that crosses somebody's path: [x, z], or null.
export function scent(s, p) {
  for (const q of s.P) {
    if (q === p || q.team === p.team || !active(q) || !q.trail?.length) continue;
    const L = q.trail,
      n = L.findIndex(o => s.t - o[2] < 14 && hyp(o[0] - p.x, o[1] - p.z) < 3);
    if (n >= 0 && n < L.length - 1) return L[Math.min(L.length - 1, n + 4)];
    if (n >= 0 && (q.nest >= 0 || q.dug)) return [q.x, q.z, 1];
  }
  return null;
}
// ---- the bounty -------------------------------------------------------------------------------------
// From a minute in, whoever has the most knockouts (two or more) is on everyone's map, and carries a prize.
export function bounty(s, e) {
  s.bounty ??= -1;
  if (!s.host || s.over || e < 60) return;
  const now = s.P[s.bounty],
    top = s.P.filter(active).reduce((a, p) => (!a || p.kills > a.kills ? p : a), null);
  if (now && active(now) && !(top && top.kills > now.kills)) return;
  const i = top && top.kills > 1 ? top.i : -1;
  if (i === s.bounty) return;
  s.bounty = i;
  s.events.push({ k: 'bounty', i });
}

// ---- one surprise a match ---------------------------------------------------------------------------------
// Which one comes out of the match's own number, so every phone knows without being told. It starts at TWIST seconds.
export const TWIST = 128,
  TWISTS = ['avalanche', 'whiteout', 'fish', 'pack'];
export const twistOf = s => TWISTS[Math.floor((s.seed || 0) * 9973 + (s.round || 1)) % 4];
const LAST = { avalanche: 11, whiteout: 24, fish: 17, pack: 6 };
export const twistOn = (s, k) => twistOf(s) === k && elapsed(s) >= TWIST && elapsed(s) < TWIST + LAST[k];
export const FOG = 6.5; // how far anybody can see in a whiteout
export const BAND = 14; // half the width of an avalanche
// The avalanche: where its front is, which way it runs, and the middle of the strip it covers.
export function slide(s) {
  const e = elapsed(s) - TWIST,
    d = Math.floor((s.seed || 0) * 77) % 2 ? 1 : -1;
  s.avZ ??= r1(zone(s, TWIST).to.z);
  return { x: d * (46 - e * 9), d: -d, z: s.avZ, e };
}
export const buried = p => p.house >= 0 || p.dug || p.nest >= 0;
export function twists(s, dt, e) {
  const k = twistOf(s);
  if (e > TWIST - 9 && !s.warned) {
    s.warned = true;
    if (e < TWIST + 3) s.events.push({ k: 'omen', t: k });
  }
  if (e > TWIST && !s.twisted) {
    s.twisted = true;
    if (e < TWIST + 3) s.events.push({ k: 'twist', t: k });
  }
  if (!twistOn(s, k)) return;
  if (k === 'avalanche') {
    const a = slide(s);
    for (const p of s.P) {
      if (!p.mine || !active(p) || p.av === s.round || Math.abs(p.z - a.z) > BAND || Math.abs(p.x - a.x) > 1.4) continue;
      p.av = s.round;
      if (buried(p) || p.y > 1.5) continue;
      say(s, { k: 'swept', i: p.i });
      knock(p, a.d * 13, 0, 5, 0.7);
      hurt(s, p, s.uv ? 80 : 64, null, 'snow');
    }
  }
  if (k === 'fish' && s.host && (s.rainT = (s.rainT ?? 0) - dt) <= 0) {
    s.rainT = 0.8;
    const L = s.P.filter(active),
      q = L[(s.rnd() * L.length) | 0];
    if (q && s.X.filter(c => c.k === 'herring').length < 10) {
      const a = s.rnd() * 6.283,
        r = 1.5 + s.rnd() * 5,
        x = r1(q.x + Math.cos(a) * r),
        z = r1(q.z + Math.sin(a) * r);
      if (hyp(x, z) < reach(x, z) - 1.5 && inside(LAND, x, z) < 0 && !s.T.some(([X, Y, w]) => hyp(X - x, Y - z) < w + 0.5))
        s.X.push({ k: 'herring', x, z, t: -0.5 });
    }
  }
}
// ---- still in the game once you are out ----------------------------------------------------------------------
// k 'v': where should the next crate land? 0 north, 1 middle, 2 south. k 'c': a cocoa for somebody still standing.
export const GIFTS = 2;
export const canGive = (s, p) => p.out && !(p.again > 0) && !s.over && (p.gifts || 0) < GIFTS && s.t - (p.giftT ?? -99) > 25;
export function give(s, i, k, a, far = false) {
  const p = s.P[i];
  if (s.mode !== 'games' || !p?.out || p.again > 0 || s.over) return false;
  if (k === 'v') {
    if (![0, 1, 2].includes(a)) return false;
    (s.votes ||= {})[i] = a;
  } else {
    const q = s.P[a];
    if (!q || !active(q) || !canGive(s, p)) return false;
    p.gifts = (p.gifts || 0) + 1;
    p.giftT = s.t;
    if (s.host) {
      const u = s.rnd() * 6.283;
      s.X.push({ k: 'cocoa', x: r1(q.x + Math.cos(u) * 1.6), z: r1(q.z + Math.sin(u) * 1.6), t: -3.4 });
      say(s, { k: 'gift', i, to: a, x: r1(q.x + Math.cos(u) * 1.6), z: r1(q.z + Math.sin(u) * 1.6) });
    }
  }
  if (!s.host && !far) tell(s, ['Y', i, k, a]);
  return true;
}
// Is this spot where most of the votes want the crate? r: the ring it has to land in.
export function wanted(s, Z, z) {
  const n = [0, 0, 0];
  for (const v of Object.values(s.votes || {})) n[v]++;
  const top = Math.max(...n);
  if (!top) return true;
  const k = n.indexOf(top),
    u = (z - Z.z) / Math.max(1, Z.r);
  return k === 0 ? u < -0.25 : k === 2 ? u > 0.25 : Math.abs(u) <= 0.25;
}
// ---- a warm start for somebody who has had a rough time ---------------------------------------------------------
export function flask(s, p) {
  if (!p.flask || !p.mine || !active(p) || !(s.uv ? p.hp < 60 : p.chill > 65)) return;
  p.flask = false;
  wear(p, 'cocoa');
  say(s, { k: 'sip', i: p.i });
}

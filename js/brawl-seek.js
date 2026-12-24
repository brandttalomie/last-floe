// Hide and Seek: two hunters count while everybody else hides. Anyone they catch hunts too. Whoever is still hidden at the end wins.
// It is played on the same grounds as the Flipper Games, with s.seek set: no storm, no weapons, no wolves.
import { LAND } from './brawl-maps.js';
import { active, alive, tell, say } from './brawl-sim.js';
import { elapsed, inHides } from './brawl-games.js';
import { scent } from './brawl-extra.js';
const hyp = Math.hypot;
export const COUNT = 22, // how long the hunters keep their eyes shut
  SEEK = COUNT + 150, // the whole match
  PEEK = 90; // from here on, every now and then, the map gives everybody away for a moment
export const hiders = s => s.P.filter(p => p.team === 1 && alive(p));
export const counting = s => s.seek && s.wait <= 0 && elapsed(s) < COUNT;
export const peek = s => {
  const e = elapsed(s);
  return s.seek && e > PEEK && e < SEEK && (e - PEEK) % 20 < 2.5;
};
// Who starts as a hunter comes out of the match's own number. With friends, one of the two is a person.
export function sides(s) {
  const n = Math.floor((s.seed || 0) * 9973 + s.round),
    folk = s.humansIn?.length ? s.humansIn : s.P.filter(p => !p.bot).map(p => p.i),
    a = folk.length > 1 ? folk[n % folk.length] : n % 12,
    b = (a + 5 + (n % 3)) % 12;
  s.hunt0 = [a, b];
  for (const p of s.P) p.team = p.i === a || p.i === b ? 0 : 1;
}
export function caught(s, p, by) {
  if (!p.mine || p.team !== 1 || s.over || s.wait > 0) return;
  const m = ['S', p.i, by ? by.i : -1];
  tell(s, m);
  turn(s, ...m.slice(1));
}
export function turn(s, i, b) {
  const p = s.P[i],
    by = s.P[b];
  if (!p || p.team !== 1) return;
  p.place = hiders(s).length;
  p.team = 0;
  Object.assign(p, { nest: -1, dug: false, look: 0, chill: 0, hits: 0, stun: 1.2, stunSafe: 2, chg: 0, cap: 3, ammo: 3, trip: null, sledT: 0 });
  p.brain.go = null;
  if (by) by.kills++;
  s.events.push({ k: 'tagged', i, by: b, left: hiders(s).length });
}
// The winning team, or undefined while it is still going.
export const outcome = s => (!hiders(s).length ? 0 : s.clock <= 0 ? 1 : undefined);
export function settle(s, t) {
  for (const p of s.P) if (p.team === 1) p.place = 1;
  if (t === 0) for (const i of s.hunt0) s.P[i].place = 1;
}
// ---- bots ------------------------------------------------------------------------------------------------
export function wander(s, p, T) {
  const b = p.brain,
    e = elapsed(s),
    r = s.rnd;
  if (p.team === 1) {
    // hide well away from the start, and move on if somebody comes too close
    const H = s.P.filter(q => q.team === 0 && active(q)),
      near = H.reduce((m, q) => Math.min(m, hyp(q.x - p.x, q.z - p.z)), 99);
    if (T && near < 6 && e > COUNT) return { x: p.x + (p.x - T.x) * 2, z: p.z + (p.z - T.z) * 2, near: 0 };
    if (!b.den || (b.goT || 0) < e) {
      const L = inHides(s).filter(
        i => !s.P.some(q => q !== p && (q.nest === i || q.brain?.den === i)) && hyp(LAND.hides[i][0], LAND.hides[i][1]) > 15,
      );
      b.den = L.length ? L[(r() * L.length) | 0] : undefined;
      b.goT = e + 40;
    }
    const h = LAND.hides[b.den];
    if (!h) return { x: p.x, z: p.z, near: 1, hide: 1 };
    return { x: h[0], z: h[1], near: 1.2, hide: 1 };
  }
  if (e < COUNT) return { x: p.x, z: p.z, near: 9 };
  if (T) return null;
  if (!b.go || (b.goT || 0) < e) {
    const t = r() < 0.4 && scent(s, p);
    if (t) b.go = { x: t[0], z: t[1], near: t[2] === 1 ? 1.2 : 0.6, hide: t[2] === 1 ? 1 : undefined };
    else {
      const seenAt = (b.seen ||= {}),
        L = inHides(s)
          .filter(i => !(seenAt[i] > e - 45))
          .map(i => [i, hyp(LAND.hides[i][0] - p.x, LAND.hides[i][1] - p.z) + r() * 14])
          .sort((x, y) => x[1] - y[1]);
      if (!L.length) b.seen = {};
      else {
        seenAt[L[0][0]] = e;
        b.go = { x: LAND.hides[L[0][0]][0], z: LAND.hides[L[0][0]][1], near: 1.2, hide: 1 };
      }
    }
    b.goT = e + 11;
  }
  return b.go || { x: 0, z: 0, near: 2 };
}
export { say };

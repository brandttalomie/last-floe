// Getting about: ski lift, crane, zip line, ladders and the snowcat, crawling between vents and swim holes, thin ice, and the
// switch that turns the lights out. Rules only. A phone moves only its own penguins; the rest hear about it.
import { LAND, along, floorAt, RH } from './brawl-maps.js';
import { active, tell, say, knock, hurt, chillBy } from './brawl-sim.js';
import { elapsed, nook, diggable, flush, AIR, showdown } from './brawl-games.js';
const hyp = Math.hypot,
  r1 = v => Math.round(v * 10) / 10;
export const RIDES = { lift: 'Ride the lift', crane: 'Ride the crane', zip: 'Zip line', ladder: 'Climb up', snowcat: 'Hop on' };
// Where the snowcat is, worked out from the clock alone, so every phone agrees without a word.
export function cat(s) {
  const n = LAND.rides.findIndex(r => r.loop);
  if (n < 0 || s.wait > 0 || s.seek) return null;
  const r = LAND.rides[n],
    e = elapsed(s) - 8;
  if (e < 0) return null;
  const [x, z, , yaw] = along(r.pts, (e / r.T) % 1);
  return { x, z, yaw, n };
}
export function rideAt(s, p) {
  if (p.trip || p.dug || p.nest >= 0) return -1;
  const c = cat(s);
  if (c && hyp(c.x - p.x, c.z - p.z) < 2.5 && p.y < 0.5) return c.n;
  return LAND.rides.findIndex(r => !r.loop && hyp(r.pts[0][0] - p.x, r.pts[0][1] - p.z) < 1.15 && Math.abs(r.pts[0][2] - p.y) < 0.8);
}
export const DARK = 22;
export const isDark = s => !!s && s.dark > s.t;
const atSwitch = (s, p) => LAND.button && p.y < 0.5 && hyp(LAND.button[0] - p.x, LAND.button[1] - p.z) < 1.5 && !((s.darkC || 0) > s.t);
// What the Hide button would do right here: { k: 'nest' | 'ride' | 'switch' | 'dig', n }, or null.
export function nearby(s, p) {
  const r = rideAt(s, p);
  if (r >= 0 && LAND.rides[r].k !== 'ladder') return { k: 'ride', n: r };
  const n = nook(p);
  if (n >= 0 && !showdown(s)) return { k: 'nest', n };
  if (r >= 0) return { k: 'ride', n: r };
  if (atSwitch(s, p)) return { k: 'switch' };
  return diggable(p) && (p.air ?? AIR) > 2 && !showdown(s) ? { k: 'dig' } : null;
}
export function flip(s, p) {
  if (!atSwitch(s, p)) return;
  dark(s);
  say(s, { k: 'dark', i: p.i });
}
export function dark(s) {
  s.dark = s.t + DARK;
  s.darkC = s.t + 65;
}
export function board(s, p, n) {
  if (!LAND.rides[n] || p.trip) return;
  p.trip = { n, u: 0 };
  p.chg = 0;
  say(s, { k: 'hopon', i: p.i, n });
}
// Fly along a path of your own: the harpoon uses this to haul you in.
export function haul(p, pts, T) {
  p.trip = { pts, T, u: 0 };
}
export function travel(s, p, m, dt) {
  const t = p.trip,
    R = LAND.rides[t.n],
    off = () => {
      p.trip = null;
      p.dash = 0;
    };
  if (!active(p)) return off();
  if (R?.loop) {
    const c = cat(s);
    if (!c) return off();
    p.vx = (c.x - p.x) / dt;
    p.vz = (c.z - p.z) / dt;
    if (hyp(p.vx, p.vz) > 12) p.vx = p.vz = 0;
    p.x = c.x;
    p.z = c.z;
    p.y = 1.55;
    p.vy = 0;
    if (p.aim) p.yaw = Math.atan2(...p.aim);
    if (m.dash || m.hide) {
      off();
      const a = m.mx || m.mz ? Math.atan2(m.mx, m.mz) : c.yaw + 1.57;
      Object.assign(p, { vx: Math.sin(a) * 6, vz: Math.cos(a) * 6, vy: 4, kb: 0.4, catT: 1.5 });
    }
    return;
  }
  const pts = R ? R.pts : t.pts,
    T = R ? R.T : t.T;
  t.u += dt / T;
  const [x, z, y, yaw] = along(pts, t.u);
  p.vx = (x - p.x) / dt;
  p.vz = (z - p.z) / dt;
  if (hyp(p.vx, p.vz) > 30) p.vx = p.vz = 0;
  p.x = x;
  p.z = z;
  p.y = Math.max(0, y);
  p.vy = 0;
  p.yaw = p.aim ? Math.atan2(...p.aim) : yaw;
  if (t.u >= 1) {
    off();
    p.vx *= 0.25;
    p.vz *= 0.25;
    p.y = floorAt(LAND, x, z, y + 0.3) || (y > 0.4 ? y : 0);
    say(s, { k: 'hopoff', i: p.i });
  } else if ((m.dash || m.hide) && t.u > 0.06 && R && R.k !== 'ladder') {
    off();
    p.glide = s.t + 2.5; // a lift can hang out over the edge: edge() brings it back in gently
    p.vy = 1.5;
    p.vx *= 0.8;
    p.vz *= 0.8;
  }
}
// ---- under the floor and under the ice -----------------------------------------------------------------
export const ways = n => {
  const g = LAND.hides[n]?.[5];
  return g ? LAND.hides.map((h, i) => (h[5] === g && i !== n ? i : -1)).filter(i => i >= 0) : [];
};
// Go to whichever way out lies most nearly in this direction.
export function crawl(s, p, mx, mz) {
  if (p.crawl > 0) return true;
  const L = ways(p.nest).filter(i => !s.P.some(q => q.nest === i && active(q)));
  if (!L.length) return false;
  const [x, z] = LAND.hides[p.nest],
    l = hyp(mx, mz),
    v = i => {
      const [X, Z] = LAND.hides[i],
        d = hyp(X - x, Z - z) || 1;
      return (l > 0.15 ? 1 - ((X - x) * mx + (Z - z) * mz) / d / l : 0) * 24 + d * 0.35;
    };
  p.crawlTo = L.sort((a, b) => v(a) - v(b))[0];
  p.crawl = 0.5 + Math.min(1.6, hyp(LAND.hides[p.crawlTo][0] - x, LAND.hides[p.crawlTo][1] - z) * 0.03);
  say(s, { k: 'crawl', i: p.i, n: p.nest });
  return true;
}
// ---- every tick -------------------------------------------------------------------------------------------
export const THAW = 13; // seconds until broken ice has frozen over again
export const holeOpen = (s, n) => s.t - (s.ice?.[n] ?? -99) < THAW;
export function grounds(s, p, dt) {
  // p is one of this phone's own
  if (p.crawl > 0 && (p.crawl -= dt) <= 0 && p.nest >= 0) {
    const n = p.crawlTo;
    p.crawl = 0;
    if (!s.P.some(q => q !== p && q.nest === n && active(q))) {
      p.nest = n;
      [p.x, p.z] = LAND.hides[n];
      p.y = LAND.hides[n][4] || 0;
      say(s, { k: 'rattle', n, i: 0 });
      s.events.push({ k: 'surface', i: p.i, n });
    }
  }
  // the water is cold: nobody can stay in it for long
  if (p.nest >= 0 && LAND.hides[p.nest][2] === 'hole') {
    p.wet = (p.wet || 0) + dt;
    if (p.wet > 6) chillBy(s, p, 7 * dt);
  } else p.wet = 0;
  if (!active(p) || p.nest >= 0 || p.trip) return;
  const c = cat(s);
  if (p.catT > 0) p.catT -= dt;
  else if (c && p.y < 1.1 && hyp(c.x - p.x, c.z - p.z) < 1.55) {
    p.catT = 2.2;
    p.lastBy = -1;
    const a = Math.atan2(p.x - c.x, p.z - c.z);
    say(s, { k: 'flat', i: p.i });
    p.flat = 0.9;
    if (p.dug) flush(s, p);
    knock(p, Math.sin(a) * 9, Math.cos(a) * 9, 0, 0);
    hurt(s, p, 34, null, 'flat');
  }
  if (p.y > 0.1) return;
  const n = LAND.thin.findIndex(([x, z, r]) => hyp(x - p.x, z - p.z) < r);
  if (n < 0) {
    p.thinT = 0;
    return;
  }
  if (holeOpen(s, n)) {
    if (hyp(LAND.thin[n][0] - p.x, LAND.thin[n][1] - p.z) < LAND.thin[n][2] - 0.35) plunge(s, p, n);
    return;
  }
  const was = p.thinT || 0;
  p.thinT = was + dt * (p.dash > 0 ? 0.3 : 1);
  if (was < 0.6 && p.thinT >= 0.6) say(s, { k: 'creak', n });
  if (p.thinT > 1.7) {
    p.thinT = 0;
    say(s, { k: 'crack', n });
    (s.ice ||= {})[n] = s.t;
  }
}
function plunge(s, p, n) {
  // down through the ice, and up in the nearest swim hole
  const [x, z] = LAND.thin[n],
    L = LAND.hides
      .map((h, i) => [i, hyp(h[0] - x, h[1] - z), h[2]])
      .filter(q => q[2] === 'hole' && !s.P.some(o => o.nest === q[0] && active(o)))
      .sort((a, b) => a[1] - b[1]);
  say(s, { k: 'plunge', i: p.i, x: r1(p.x), z: r1(p.z) });
  p.dug = false;
  chillBy(s, p, 16);
  if (!active(p)) return;
  if (!L.length) return knock(p, 0, 0, 6, 0.6);
  p.nest = L[0][0];
  [p.x, p.z] = LAND.hides[p.nest];
  p.vx = p.vz = p.y = 0;
  p.wet = 0;
}
export { RH };

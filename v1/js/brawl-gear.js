// What penguins carry in the Flipper Games: two weapons at a time, common, rare and golden ones, the harpoon, and gadgets to
// put down: an ice mine, an instant wall, a decoy, and a sled for your belly. Rules only.
import { LAND, floorAt, RH } from './brawl-maps.js';
import { WEAPONS, active, alive, tell, say, knock, hurt, sight, seen } from './brawl-sim.js';
import { TIER } from './brawl-games.js';
import { haul } from './brawl-ride.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100;
// d: how much harder it hits. n: how much more it holds.
export const RAR = [
  { name: '', d: 1, n: 1 },
  { name: 'Rare', d: 1.18, n: 1.35 },
  { name: 'Golden', d: 1.4, n: 1.7 },
];
export const full = (k, r = 0) => WEAPONS[k].n * RAR[r].n;
export const worth = (k, r = 0) => (TIER[k] ?? 0) + r * 0.8;
// Something better than what is in your flippers, or room for a second one.
export const wantGun = (p, k, r = 0) =>
  !p.gun ||
  (p.spurn !== k && better(p, k, r));
const better = (p, k, r) =>
  (p.gun === k && r >= (p.gunR || 0) && (r > (p.gunR || 0) || p.gunN < full(k, r) * 0.6)) ||
  (p.gun !== k && p.gun2 !== k && (!p.gun2 || worth(k, r) > worth(p.gun, p.gunR))) ||
  (p.gun2 === k && (r > (p.gun2R || 0) || (r === (p.gun2R || 0) && p.gun2N < full(k, r) * 0.6)));
export function takeGun(s, p, k, r = 0, used = 0) {
  const n = full(k, r) * (used ? 0.5 : 1);
  if (p.spurn === k || (p.spurn && p.spurn !== p.gun)) p.spurn = null;
  if (p.gun === k) p.gunN = Math.max(n, p.gunN);
  else if (p.gun2 === k) {
    p.gun2N = Math.max(n, p.gun2N);
    p.gun2R = Math.max(r, p.gun2R);
    return;
  } else if (p.gun) {
    if (!p.gun2) Object.assign(p, { gun2: p.gun, gun2N: p.gunN, gun2R: p.gunR });
    else {
      const m = ['D', p.i, p.gun, p.gunR || 0, r2(p.x - Math.sin(p.yaw) * 1.3), r2(p.z - Math.cos(p.yaw) * 1.3)];
      s.host ? put(s, ...m.slice(2)) : tell(s, m);
    }
    p.gunN = n;
  } else p.gunN = n;
  p.gun = k;
  p.gunR = r;
  (p.mags ||= {})[k] = undefined; // a fresh one comes with a full magazine
  p.reT = 0;
  p.cool = 0.15;
  p.chg = 0;
}
export const put = (s, k, r, x, z) => WEAPONS[k] && s.X.push({ k, r: r || undefined, u: 1, x, z, t: -1.2 });
export function swap(s, p) {
  if (!p.gun2 || !active(p) || p.stun > 0) return false;
  [p.gun, p.gunN, p.gunR, p.gun2, p.gun2N, p.gun2R] = [p.gun2, p.gun2N, p.gun2R, p.gun, p.gunN, p.gunR];
  p.cool = 0.22;
  p.chg = 0;
  p.reT = 0;
  p.ads = false;
  s.events.push({ k: 'swap', i: p.i });
  return true;
}
// An empty weapon is thrown away, and the other one comes out.
export function next(p) {
  p.gun = p.gun2 || null;
  p.gunN = p.gun2N || 0;
  p.gunR = p.gun2R || 0;
  p.gun2 = null;
  p.gun2N = p.gun2R = 0;
}
// ---- the harpoon: brings them to you, or you to a wall, a tree or a roof --------------------------------------
export function hook(s, p, ux, uz, A) {
  const R = WEAPONS.harpoon.range,
    x0 = p.x + ux * 0.6,
    z0 = p.z + uz * 0.6;
  let d = R,
    hit = null;
  for (const q of s.P) {
    if (!alive(q) || q.team === p.team || q.dug || q.nest >= 0) continue;
    const u = (q.x - x0) * ux + (q.z - z0) * uz;
    if (u < -0.3 || u > d || Math.abs((q.x - x0) * uz - (q.z - z0) * ux) > (q.frozen ? 0.75 : 0.58)) continue;
    d = Math.max(0, u - 0.2);
    hit = q;
  }
  const w = sight(s, x0, z0, x0 + ux * d, z0 + uz * d, Math.max(p.y, hit?.y || 0) > 1.6 ? 3 : 0.8);
  if (w) {
    d = w.d;
    hit = null;
  }
  const X = x0 + ux * d,
    Z = z0 + uz * d;
  say(s, { k: 'hook', i: p.i, X: r2(X), Z: r2(Z), hit: hit ? hit.i : -1, wall: !!w });
  if (hit) return hurt(s, hit, 40 * A, p, 'hook', -ux * Math.min(17, 5 + d * 1.25), -uz * Math.min(17, 5 + d * 1.25), 3.2);
  if (!w || d < 1.6) return;
  const rx = X + ux * 1.3,
    rz = Z + uz * 1.3,
    up = floorAt(LAND, rx, rz, RH + 0.1) > 0;
  haul(
    p,
    up
      ? [
          [p.x, p.z, p.y],
          [X - ux * 0.5, Z - uz * 0.5, RH + 1],
          [rx, rz, RH + 0.05],
        ]
      : [
          [p.x, p.z, p.y],
          [p.x + ux * d * 0.5, p.z + uz * d * 0.5, p.y * 0.5 + 0.7],
          [X - ux * 0.62, Z - uz * 0.62, 0],
        ],
    0.22 + d * 0.045,
  );
}
// ---- gadgets ---------------------------------------------------------------------------------------------------
export const GAD = {
  mine: { n: 2, does: 'Drop a mine' },
  wallkit: { n: 2, does: 'Snow wall' },
  decoy: { n: 1, does: 'Decoy' },
  sled: { n: 1, does: 'Sled!' },
};
const LIFE = { mine: 100, wallkit: 24, decoy: 26 };
export function carry(p, k) {
  p.gadN = p.gad === k ? Math.min(4, (p.gadN || 0) + GAD[k].n) : GAD[k].n;
  p.gad = k;
}
export function gadget(s, p) {
  if (!p.gad || !(p.gadN > 0) || !active(p) || p.stun > 0 || p.trip || p.nest >= 0 || p.dug || s.wait > 0 || s.over) return false;
  const k = p.gad;
  if (k === 'sled') {
    p.sledT = 5.5;
    say(s, { k: 'sled', i: p.i });
    spend(p);
    return true;
  }
  // a roof is ground too. In the air, or a wall up on a roof: no, and say so
  const fl = floorAt(LAND, p.x, p.z, p.y);
  if (p.y > fl + 0.1 || (fl > 0 && k === 'wallkit')) {
    if (p.mine && !p.bot) s.events.push({ k: 'nogad', i: p.i, w: k, up: fl > 0 && p.y <= fl + 0.1 });
    return false;
  }
  const f = k === 'wallkit' ? 1.35 : 0,
    a = p.aim ? Math.atan2(...p.aim) : p.yaw,
    m = ['g', p.i, s.base + ++s.id, k, r2(p.x + Math.sin(a) * f), r2(p.z + Math.cos(a) * f), r2(a), r2(fl)];
  if (k === 'wallkit' && (sight(s, p.x, p.z, m[4], m[5], 0.8) || s.P.some(q => q !== p && active(q) && hyp(q.x - m[4], q.z - m[5]) < 0.7)))
    return false;
  tell(s, m);
  lay(s, ...m.slice(1));
  return true;
}
const spend = p => {
  if (--p.gadN <= 0) p.gad = null;
};
export function lay(s, i, id, k, x, z, a, y = 0) {
  const p = s.P[i];
  if (!p || !LIFE[k] || s.D.some(d => d.id === id)) return;
  if (p.gad === k) spend(p);
  const d = { id, k, x, z, y, a, by: i, team: p.team, t: 0, hp: k === 'wallkit' ? 5 : 1 };
  s.D.push(d);
  if (k === 'wallkit') s.wall.push({ x, z, a, hu: 1.3, hw: 0.22, low: 1, gid: id });
  s.events.push({ k: 'lay', i, w: k, x, z, y, id });
}
export function unlay(s, id, how = '') {
  const d = s.D.find(d => d.id === id);
  if (!d) return;
  s.D = s.D.filter(q => q !== d);
  if (d.k === 'wallkit') s.wall = s.wall.filter(w => w.gid !== id);
  s.events.push({ k: 'unlay', w: d.k, x: d.x, z: d.z, y: d.y || 0, id, how });
}
const away = (s, id, how) => {
  tell(s, ['gx', id, how]);
  unlay(s, id, how);
};
// Something hit a wall or a decoy. Whoever threw it says so, and the host keeps count.
export function dent(s, id, n = 1) {
  const d = s.D.find(d => d.id === id);
  if (!d) return;
  if (!s.host) return tell(s, ['gh', id, n]);
  d.hp -= n;
  if (d.hp <= 0) away(s, id, 'broken');
  else if (d.k === 'wallkit') say(s, { k: 'dent', x: d.x, z: d.z });
}
// y: only one on the same level, if it matters
export const fakeAt = (s, x, z, r, y) =>
  s.D.find(d => d.k === 'decoy' && hyp(d.x - x, d.z - z) < r && (y === undefined || (y > (d.y || 0) - 0.3 && y < (d.y || 0) + 1.7)));
export function devices(s, dt) {
  for (const d of [...s.D]) {
    d.t += dt;
    if (d.t > LIFE[d.k]) {
      unlay(s, d.id, 'old');
      continue;
    }
    if (d.k !== 'mine' || d.t < 0.9) continue;
    const by = s.P[d.by],
      p = s.P.find(
        p =>
          p.mine &&
          active(p) &&
          p.team !== by.team &&
          p !== by &&
          Math.abs(p.y - (d.y || 0)) < 0.4 &&
          !p.trip &&
          !(p.nest >= 0) &&
          hyp(p.x - d.x, p.z - d.z) < 0.95,
      );
    if (!p) continue;
    away(s, d.id, 'boom');
    const a = Math.atan2(p.x - d.x, p.z - d.z);
    knock(p, Math.sin(a) * 3, Math.cos(a) * 3, 6.5, 1);
    hurt(s, p, 125, by, 'mine');
  }
}
// What a bot does with its gadget, and when it changes weapons. T: who it is up against.
export function wits(s, p, T, hurtBy) {
  const b = p.brain;
  if (b.wit > s.t) return;
  b.wit = s.t + 0.5 + s.rnd() * 0.6;
  const d = T ? hyp(T.x - p.x, T.z - p.z) : 99,
    k = p.gad;
  if (p.gun2) {
    const want = g => Math.abs((WEAPONS[g].range ? 9 : WEAPONS[g].want) - Math.min(12, d));
    if (d < 13 && want(p.gun2) + 1.5 < want(p.gun)) swap(s, p);
  }
  if (!k || !T || !seen(p, T)) return;
  const lv = p.skill ?? s.skill,
    go =
      k === 'mine'
        ? d < 6 && hurtBy > 0.3
        : k === 'wallkit'
          ? d > 4 && d < 10 && (hurtBy > 0.4 || T.gun)
          : k === 'decoy'
            ? d < 9 && hurtBy > 0.35
            : d < 7 && (hurtBy > 0.5 || p.gun2 === null);
  if (!go || s.rnd() > [0.15, 0.35, 0.6][lv]) return;
  if (k === 'wallkit') p.yaw = Math.atan2(T.x - p.x, T.z - p.z);
  gadget(s, p);
}

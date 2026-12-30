// The Flipper Games: twelve penguins, one crashed cargo plane, one winner. The loot, the closing blizzard, hiding and searching,
// and how bots go about surviving. brawl-sim.js calls in here; nothing in here draws anything. The ground itself is in brawl-maps.js.
import { PLAIN, mix } from './spirit.js';
import { palOf, pacts, wolves } from './brawl-pack.js';
import { comebacks, tracks, scent, bounty, twists, twistOn, twistOf, slide, buried, wanted, flask, FOG, TWIST, BAND } from './brawl-extra.js';
import { grounds, nearby, board, flip, isDark, ways } from './brawl-ride.js';
import { devices, wantGun, carry, GAD, wits } from './brawl-gear.js';
import { yeti } from './brawl-yeti.js';
import { SEEK, wander, caught } from './brawl-seek.js';
import { standing, WEAPONS, POWERS, TUNE, LEN, active, alive, tell, say, knock, fallen, chillBy, VEST, sight } from './brawl-sim.js';
import { LAND, dice, inside, route, together, offWall, PEDR } from './brawl-maps.js';
export { LAND, PEDR };
export const PED = i => LAND.ped(i),
  reach = (x, z) => LAND.reach(x, z);
const hyp = Math.hypot,
  r1 = v => Math.round(v * 10) / 10;
export const GEAR = {
  pouch: { name: 'Snow pouch' },
  boots: { name: 'Quick boots' },
  vest: { name: 'Puffer vest' },
  cocoa: { name: 'Hot cocoa' },
  cloak: { name: 'Snow cloak' },
  herring: { name: 'Fresh herring' },
  mine: { name: 'Ice mine' },
  wallkit: { name: 'Instant wall' },
  decoy: { name: 'Decoy' },
  sled: { name: 'Belly sled' },
};
// The same weapons without ultra violence: they fire snow.
export const FROST = {
  shotgun: 'Slush shotgun',
  minigun: 'Snow blower',
  bazooka: 'Avalanche tube',
  flame: 'Frost sprayer',
  saw: 'Ice saw',
  katana: 'Icicle sword',
  grenade: 'Snow bombs',
  crossbow: 'Icicle crossbow',
  mackerel: 'Frozen mackerel',
  harpoon: 'Harpoon',
  rifle: 'Icicle rifle',
  smg: 'Hail blaster',
  sniper: 'Long icicle',
};
export const TIER = {
  pouch: 0,
  cocoa: 0,
  boots: 0,
  rapid: 0,
  mackerel: 0,
  scout: 0,
  smg: 0,
  mine: 0,
  wallkit: 0,
  sled: 0,
  decoy: 1,
  harpoon: 1,
  grenade: 1,
  shotgun: 1,
  katana: 1,
  crossbow: 1,
  cloak: 1,
  goggles: 1,
  vest: 1,
  triple: 1,
  shield: 1,
  saw: 1,
  rifle: 1,
  giant: 2,
  bazooka: 2,
  minigun: 2,
  flame: 2,
  sniper: 2,
};
const POOL = [
  ['pouch', 'pouch', 'pouch', 'cocoa', 'cocoa', 'boots', 'boots', 'rapid', 'grenade', 'mackerel', 'smg', 'smg', 'scout', 'mine', 'wallkit', 'sled'],
  [
    'shotgun',
    'shotgun',
    'rifle',
    'rifle',
    'rifle',
    'smg',
    'katana',
    'grenade',
    'vest',
    'vest',
    'crossbow',
    'crossbow',
    'cloak',
    'goggles',
    'triple',
    'shield',
    'harpoon',
    'decoy',
    'mine',
  ],
  ['bazooka', 'minigun', 'flame', 'giant', 'minigun', 'sniper', 'sniper'],
  ['pouch'],
];
// How often a weapon is rare or golden, by how good its place is.
const SHINE = [
    [0.16, 0],
    [0.3, 0.06],
    [0.45, 0.3],
    [0, 0],
  ],
  TOYS = ['boots', 'boots', 'cloak', 'cocoa', 'pouch', 'decoy', 'sled', 'sled', 'goggles', 'speed', 'mine', 'wallkit'];
const GUNK = ['shotgun', 'minigun', 'bazooka', 'flame', 'saw', 'katana', 'grenade', 'crossbow', 'mackerel', 'harpoon', 'rifle', 'smg', 'sniper'];
export const KINDS = [...GUNK, ...Object.keys(TIER).filter(k => !GUNK.includes(k)), 'herring'];

// ---- the closing blizzard --------------------------------------------------------------------------
// Worked out from the clock and the match's own number, so every phone draws the same storm. Each ring closes toward a random
// spot inside the last one, so the end can be anywhere. [starts, ends, radius it closes to, cold per second]
const STORM = [
    [75, 112, 42, 4],
    [150, 180, 26, 6],
    [212, 234, 14, 9],
    [250, 268, 7.5, 13],
    [286, 302, 0, 22],
  ],
  paths = new Map();
function path(seed) {
  const key = LAND.id + seed;
  let P = paths.get(key);
  if (P) return P;
  const r = dice(1 + Math.floor(seed * 1e6));
  for (let i = 0; i < 5; i++) r();
  P = [[0, 0]];
  let R = LAND.wide;
  for (const [i, [, , q]] of STORM.entries()) {
    const [X, Z] = P[i];
    let at = [X * 0.8, Z * 0.8];
    for (let n = 0; n < 200; n++) {
      const a = r() * 6.283,
        d = Math.sqrt(r()) * (R - q) * 0.96,
        x = X + Math.cos(a) * d,
        z = Z + Math.sin(a) * d;
      if (hyp(x, z) > reach(x, z) - 5 || (!i && hyp(x, z) < 16) || (i > 2 && inside(LAND, x, z) >= 0)) continue;
      at = [x, z];
      break;
    }
    P.push(at);
    R = q;
  }
  if (paths.size > 40) paths.clear();
  paths.set(key, P);
  return P;
}
// From here on nobody may hide: the last few are on everyone's map and have to settle it.
export const SHOW = 238,
  showdown = s => s.mode === 'games' && !s.seek && !s.over && elapsed(s) >= SHOW;
export const FEAST = 188,
  DROPS = [118, 252],
  elapsed = s => (s.wait > 0 ? 0 : (s.seek ? SEEK : LEN.games) - s.clock);
export function zone(s, e = elapsed(s)) {
  if (s.seek) return { x: 0, z: 0, r: LAND.wide, n: -1, moving: false, next: null, to: { x: 0, z: 0, r: LAND.wide }, cold: 0 };
  const P = path(s.seed || 0);
  let r = LAND.wide,
    n = -1,
    moving = false,
    next = null;
  for (const [i, [t0, t1, R]] of STORM.entries()) {
    if (e >= t1) {
      r = R;
      n = i;
      continue;
    }
    let k = 0;
    if (e >= t0) {
      k = (e - t0) / (t1 - t0);
      r += (R - r) * k;
      n = i;
      moving = true;
    } else next = t0 - e;
    const [x, z] = P[i],
      [X, Z] = P[i + 1];
    return { x: x + (X - x) * k, z: z + (Z - z) * k, r, n, moving, next, to: { x: X, z: Z, r: R }, cold: STORM[Math.max(0, n)][3] };
  }
  const [x, z] = P[STORM.length];
  return { x, z, r: 0, n: STORM.length - 1, moving: false, next: null, to: { x, z, r: 0 }, cold: 26 };
}
// ---- loot and gear ------------------------------------------------------------------------------------
// Every phone lays out the same loot from the match's number. s.L is that first list; c.n is an item's place in it.
export function stock(s) {
  const r = dice(17 + Math.floor((s.seed || 0) * 1e6) + s.round * 31);
  for (let i = 0; i < 4; i++) r();
  s.L = LAND.loot.map(([x, z, t, y], n) => {
    const L = s.seek ? TOYS : POOL[t];
    let k = L[(r() * L.length) | 0];
    if (s.uv && k === 'katana' && r() < 0.5) k = 'saw';
    const q = r(),
      [a, b] = SHINE[t],
      R = !WEAPONS[k] ? 0 : q < b ? 2 : q < a + b ? 1 : 0;
    return { k, x, z, y: y || undefined, r: R || undefined, t: 1, n };
  });
  s.X = s.L.slice();
}
export function useful(s, p, k, c) {
  if (GAD[k]) return !p.gad || (p.gad === k && p.gadN < 4);
  if (k === 'herring') return !p.bot || p.chill > 12 || p.hp < TUNE.hp;
  if (k === 'cocoa') return p.chill > 25 || p.hp < TUNE.hp * 0.8;
  if (k === 'pouch') return p.cap < 3;
  if (k === 'boots') return !p.boots;
  if (k === 'vest') return !p.vest;
  if (k === 'cloak') return !p.cloak;
  if (WEAPONS[k]) return wantGun(p, k, c?.r || 0);
  return !p.pows.some(o => o.k === k);
}
export function wear(p, k) {
  if (k === 'cocoa') {
    p.chill = Math.max(0, p.chill - 55);
    p.hp = Math.min(TUNE.hp, p.hp + 75);
    p.hits = p.chill >= 60 ? 2 : p.chill >= 12 ? 1 : 0;
  } else if (k === 'herring') {
    p.chill = Math.max(0, p.chill - 20);
    p.hp = Math.min(TUNE.hp, p.hp + 25);
    p.hits = p.chill >= 60 ? 2 : p.chill >= 12 ? 1 : 0;
  } else if (k === 'pouch') {
    p.cap = 3;
    p.ammo = 3;
  } else if (GAD[k]) carry(p, k);
  else p[k] = true;
  if (k === 'vest') p.vestN = VEST;
}
export function drops(s, p, gun) {
  if (!s.host) return;
  const at = (k, a) => s.X.push({ k, x: r1(p.x + Math.cos(a) * 0.7), z: r1(p.z + Math.sin(a) * 0.7), t: -1.5 });
  const a = s.rnd() * 6;
  if (gun) at(gun, a);
  if (p.gun2) at(p.gun2, a + 2.6);
  p.gun2 = null;
  if (s.bounty === p.i) {
    // the prize for the one everybody was after
    s.bounty = -1;
    at(POOL[2][(s.rnd() * POOL[2].length) | 0], a + 1);
    at('vest', a + 3);
    at('cocoa', a + 4);
    say(s, { k: 'paid', i: p.i, by: p.lastBy ?? -1 });
  }
  if (s.rnd() < 0.45) at('cocoa', a + 2);
}
// What was in the golden chest: the best of everything.
export function prize(s, x, z) {
  const L = [...POOL[2]].sort(() => s.rnd() - 0.5).slice(0, 3);
  [...L, 'vest', 'cocoa'].forEach((k, i) => {
    const a = i * 1.257;
    s.X.push({ k, r: WEAPONS[k] ? 2 : undefined, x: r1(x + Math.cos(a) * 1.8), z: r1(z + Math.sin(a) * 1.8), t: -0.6 });
  });
}
// ---- hiding -----------------------------------------------------------------------------------------
// Ways to hide: stand in a drift, hold still in a snow cloak, burrow anywhere there is snow (p.dug), climb into something (p.nest),
// or go indoors. Each gives itself away somehow: a lump on the move and puffs of breath, a rattle, wet footprints.
let s1 = null; // the match being played, for whoever only has two penguins to go by
export const seen = (p, q) => {
  if (p === q || p.team === q.team) return true;
  const d = hyp(q.x - p.x, q.z - p.z);
  if (d < 16 && p.pows?.some(o => o.k === 'goggles')) return true;
  if (d > FOG && s1 && (twistOn(s1, 'whiteout') || isDark(s1))) return false;
  if (s1 && showdown(s1)) return true;
  if (q.nest >= 0) return false;
  if (q.dug) return d < 1.5;
  if (q.house >= 0 && !together(LAND, q.house, p.house) && (d > 3.2 || p.y > 1.6)) return false;
  return !q.hid || d < 2.3;
};
export const FIDGET = 15; // seconds in one hiding place before it gives you away
export const AIR = 14; // how long a penguin can stay under the snow
export const nook = p => {
    let b = -1,
      m = 1.45;
    LAND.hides.forEach(([x, z, , h, y], i) => {
      const d = hyp(x - p.x, z - p.z);
      if (d < m && (h < 0 || h === p.house) && Math.abs((p.y || 0) - (y || 0)) < 0.8) {
        m = d;
        b = i;
      }
    });
    return b;
  },
  diggable = p => !(p.house >= 0) && !LAND.nodig(p.x, p.z) && p.y <= 0.01;
// Out into the open. Coming out by choice gives a moment in which the first hit is much stronger.
export function emerge(s, p, own = true) {
  if (!(p.nest >= 0) && !p.dug) return;
  if (p.nest >= 0) {
    const [x, z, k, h, y, g] = LAND.hides[p.nest],
      H = LAND.houses[k === 'chimney' ? +g.slice(1) : h]; // out of a chimney, onto the roof and not off it
    p.y = y || 0;
    p.vy = 0;
    p.crawl = 0;
    let a = p.aim ? Math.atan2(p.aim[0], p.aim[1]) : p.yaw;
    if (H) a = Math.atan2(H.x - x, H.z - z);
    p.x = x + Math.sin(a) * 0.98;
    p.z = z + Math.cos(a) * 0.98;
  }
  p.nest = -1;
  p.dug = false;
  p.loud = Math.max(p.loud || 0, 0.9);
  if (own) p.amb = 1.3;
  say(s, { k: 'emerge', i: p.i, x: r1(p.x), z: r1(p.z), own });
}
// Found, hit or stepped on: out they come, and dizzy with it.
export function flush(s, p) {
  if (!(p.nest >= 0) && !p.dug) return;
  emerge(s, p, false);
  p.stun = Math.max(p.stun, 0.55);
  p.stunSafe = Math.max(p.stunSafe, 1.6);
}
// The Hide button. By something you can climb into, it looks inside first, which takes a moment.
export function hide(s, p) {
  if (!active(p) || s.wait > 0 || s.over || p.stun > 0 || p.look > 0 || p.trip) return;
  if (p.nest >= 0 || p.dug) return emerge(s, p);
  const N = nearby(s, p),
    n = N?.k === 'nest' ? N.n : -1;
  if (N?.k === 'ride') board(s, p, N.n);
  else if (N?.k === 'switch') flip(s, p);
  else if (n >= 0) {
    p.look = 0.5;
    p.lookAt = n;
    p.chg = 0;
    say(s, { k: 'look', i: p.i, n });
  } else if (N) {
    p.dug = true;
    p.chg = 0;
    say(s, { k: 'dig', i: p.i, x: r1(p.x), z: r1(p.z) });
  }
}
function peekIn(s, p) {
  const n = p.lookAt,
    [x, z] = LAND.hides[n];
  if (hyp(x - p.x, z - p.z) > 1.9) return;
  const q = s.P.find(q => q !== p && alive(q) && q.nest === n);
  if (!q && p.bot && p.brain.snoop > s.t) return void (p.brain.snoop = 0);
  if (!q) {
    p.nest = n;
    p.vx = p.vz = 0;
    p.x = x;
    p.z = z;
    p.y = LAND.hides[n][4] || 0;
    p.vy = 0;
    p.hidAt = s.t;
    if (s.seek && p.team === 0) {
      // hunters only look
      p.nest = -1;
      p.x = x + Math.sin(p.yaw + 3.14) * 1.05;
      p.z = z + Math.cos(p.yaw + 3.14) * 1.05;
      return;
    }
    s.events.push({ k: 'climb', i: p.i, n });
    return;
  }
  if (q.team === p.team) return;
  say(s, { k: 'found', i: p.i, by: q.i, x, z });
  if (s.seek) return q.mine ? caught(s, q, p) : tell(s, ['Q', q.i, p.i]);
  if (q.mine) flush(s, q);
  else tell(s, ['P', q.i]);
}
// Runs every tick, once the countdown is over.
export function games(s, dt) {
  s1 = s;
  const e = elapsed(s),
    Z = (s.zone = zone(s, e)),
    left = s.P.filter(standing),
    men = s.P.some(p => !p.bot);
  devices(s, dt);
  if (s.seek) return body(s, dt, e, Z);
  if (e >= SHOW && !s.shown) {
    s.shown = true;
    s.events.push({ k: 'showdown', n: left.length });
    for (const p of s.P) if (p.mine && (p.nest >= 0 || p.dug)) flush(s, p);
  }
  if (men && !s.over && !left.some(p => !p.bot) && !s.P.some(p => !p.bot && (p.wolf > 0 || p.wolfC > 0))) s.clock -= dt * 2; // nobody left to play, so the storm hurries things along
  if (Z.moving && s.stormN !== Z.n) {
    s.stormN = Z.n;
    s.events.push({ k: 'storm', n: Z.n });
  }
  if (s.blow && !Z.moving) s.events.push({ k: 'calm' });
  s.blow = Z.moving;
  if (e > FEAST - 20 && !s.feast) {
    s.feast = 1;
    const at = zone(s, FEAST).to;
    s.feastAt = [r1(at.x), r1(at.z)];
    s.events.push({ k: 'feastsoon' });
  }
  if (e > FEAST && s.feast === 1) {
    s.feast = 2;
    s.events.push({ k: 'feast' });
    if (s.host)
      for (let i = 0; i < 5; i++) {
        const L = i < 3 ? [...POOL[2], 'giant'] : ['vest', 'cocoa', 'shield'];
        parcel(s, L[(s.rnd() * L.length) | 0], s.feastAt[0] + Math.cos(i * 1.257) * 1.7, s.feastAt[1] + Math.sin(i * 1.257) * 1.7);
      }
  }
  // crates on parachutes, for everyone to see and fight over
  if (s.host && s.drops < DROPS.length && e > DROPS[s.drops]) {
    s.drops++;
    for (let n = 0; n < 60; n++) {
      const a = s.rnd() * 6.283,
        q = Math.sqrt(s.rnd()) * Math.max(3, Z.to.r - 3),
        x = r1(Z.to.x + Math.cos(a) * q),
        z = r1(Z.to.z + Math.sin(a) * q);
      if (
        (n < 45 && !wanted(s, Z.to, z)) ||
        hyp(x, z) > reach(x, z) - 3 ||
        inside(LAND, x, z) >= 0 ||
        s.T.some(([X, Y, r]) => hyp(X - x, Y - z) < r + 0.7)
      )
        continue;
      parcel(s, POOL[2][(s.rnd() * POOL[2].length) | 0], x, z);
      parcel(s, POOL[1][(s.rnd() * POOL[1].length) | 0], x + 1.3, z);
      s.votes = {};
      say(s, { k: 'drop', x, z });
      break;
    }
  }
  comebacks(s, dt);
  tracks(s);
  bounty(s, e);
  twists(s, dt, e);
  if (!s.pairs) pacts(s, dt, e);
  yeti(s, dt, e);
  wolves(s, dt, e);
  body(s, dt, e, Z);
}
// What happens to every penguin, storm or no storm.
function body(s, dt, e, Z) {
  for (const p of s.P) {
    for (const k of ['loud', 'amb']) p[k] = Math.max(0, (p[k] || 0) - dt);
    const up = active(p),
      tucked = p.nest >= 0 || p.dug;
    if ((p.chg > 0 && !tucked) || p.firing > 0 || p.burn > 0 || p.dash > 0) p.loud = Math.max(p.loud, 0.9);
    p.still = hyp(p.vx, p.vz) < 0.7 ? (p.still || 0) + dt : 0;
    p.house = alive(p) && p.y < 1.6 ? inside(LAND, p.x, p.z) : -1;
    p.hid = !(p.loud > 0) && up && p.y < 0.5 && ((p.cloak && p.still > 0.9) || LAND.drifts.some(([x, z, r]) => hyp(x - p.x, z - p.z) < r * 0.82));
    p.outside = up && hyp(p.x - Z.x, p.z - Z.z) > Z.r;
    if (!p.mine) continue;
    flask(s, p);
    grounds(s, p, dt);
    if (p.outside && !s.over) chillBy(s, p, Z.cold * dt);
    if (p.look > 0 && (p.look -= dt) <= 0 && up && !(p.stun > 0)) peekIn(s, p);
    p.air = Math.min(AIR, Math.max(0, (p.air ?? AIR) + (p.dug ? -dt : dt * 1.6)));
    if (p.dug && (p.air <= 0 || !diggable(p))) {
      emerge(s, p, false);
      if (p.air <= 0) {
        s.events.push({ k: 'gasp', i: p.i });
        chillBy(s, p, 14);
      }
    }
    // nobody can sit still for ever: after a while in one place it starts to shake, and that carries
    if (p.nest >= 0 && !s.seek && s.t - (p.hidAt ?? s.t) > FIDGET && (p.itch = (p.itch || 0) - dt) <= 0) {
      p.itch = 3.5 + s.rnd() * 2;
      say(s, { k: 'rattle', n: p.nest, i: p.i, far: 1 });
      noise(s, p.nest, 15);
    }
    // whoever is inside something bumps about when a rival walks past
    if (p.nest >= 0 && (p.rat = (p.rat || 0) - dt) <= 0 && s.P.some(q => active(q) && q.team !== p.team && hyp(q.x - p.x, q.z - p.z) < 3.4)) {
      p.rat = 2.2 + s.rnd() * 1.6;
      say(s, { k: 'rattle', n: p.nest, i: 0 });
      noise(s, p.nest);
    }
  }
}
// Sharp-eared bots come and look when something rattles. far: how well it carries.
export function noise(s, n, far = 5) {
  const [x, z, , h] = LAND.hides[n],
    e = elapsed(s);
  for (const q of s.P)
    if (
      q.bot &&
      q.mine &&
      active(q) &&
      !(q.nest >= 0) &&
      !q.dug &&
      !(q.brain.target !== undefined && q.brain.go === null) &&
      hyp(q.x - x, q.z - z) < far &&
      (h < 0 || together(LAND, q.house, h) || far > 5) &&
      s.rnd() < [0.3, 0.55, 0.8][s.skill]
    ) {
      q.brain.go = { x, z, near: 1.2, hide: 1 };
      q.brain.goT = q.brain.sure = e + (far > 5 ? 7 : 4);
      if (far > 5) break; // one of them is enough
    }
}
// Which hiding places there are, by number. Holes and chimneys are only good for passing through.
export const inHides = () => LAND.hides.map((h, i) => (h[2] === 'chimney' ? -1 : i)).filter(i => i >= 0);
const parcel = (s, k, x, z) => s.X.push({ k, x: r1(x), z: r1(z), r: WEAPONS[k] ? (s.rnd() < 0.4 ? 2 : 1) : undefined, t: -3.4 });
// ---- the countdown ----------------------------------------------------------------------------------
// Everybody stands on a pedestal. Step off before zero and it throws you sky-high: you land late, dizzy and half frozen.
export function pedestals(s, p, m) {
  if (s.seek) return null;
  if (p.early || s.wait > 5) return null;
  if (p.bot && p.i === s.eager && s.wait < 2.2) m = { mx: p.ped[0] > 0 ? -1 : 1, mz: 0 };
  const d = hyp(p.x - p.ped[0], p.z - p.ped[1]);
  if (d > 0.82) {
    p.early = true;
    const a = Math.atan2(p.ped[1], p.ped[0]);
    p.vx = Math.cos(a) * 1.2;
    p.vz = Math.sin(a) * 1.2;
    p.vy = 13;
    p.y = 0.02;
    p.stun = s.wait + 1.8;
    p.stunSafe = p.stun + 1;
    if (s.uv) p.hp = TUNE.hp * 0.55;
    else {
      p.chill = 50;
      p.hits = 1;
    }
    say(s, { k: 'early', i: p.i, x: r1(p.x), z: r1(p.z) });
    return null;
  }
  return m && { mx: m.mx * 0.22, mz: m.mz * 0.22 };
}
// ---- where a bot goes ---------------------------------------------------------------------------------
// Bots know only what a player could see: seen() decides who, and lumps, rattles and noise decide where to look.
// how bold it feels: mostly who it is, partly the day it is having
const boldness = (s, p) =>
    p.soul && p.soul !== PLAIN
      ? 0.12 + p.soul.brave * 0.72 + 0.14 * Math.sin(p.i * 2.4 + s.seed * 9)
      : [0.95, 0.3, 0.6, 0.15, 0.8, 0.45][(p.i * 5 + s.round) % 6],
  inZone = (s, Z, x, z, k = 1) => hyp(x - Z.x, z - Z.z) < Z.r - k,
  ahead = s => {
    const Z = s.zone || zone(s);
    return (Z.next !== null && Z.next < 14) || Z.moving ? Z.to : Z;
  },
  tier = k => TIER[k] ?? 0;
// By way of a door or a corner, if there is a building in between.
function via(p, go) {
  const n = route(LAND, p.x, p.z, go.x, go.z);
  // standing on that very corner already: on to where it was going, instead of walking to where it is
  return n && hyp(n.x - p.x, n.z - p.z) > 0.45 ? { x: n.x, z: n.z, near: 0 } : go;
}
// A bot that is hidden: stay, strike or leave. Gives a move, or null if it is not hiding.
export function lurk(s, p) {
  if (!(p.nest >= 0) && !p.dug) return null;
  const b = p.brain,
    e = elapsed(s),
    N = ahead(s),
    T = s.P.filter(q => q.team !== p.team && active(q) && seen(p, q)).sort((a, c) => hyp(a.x - p.x, a.z - p.z) - hyp(c.x - p.x, c.z - p.z))[0],
    d = T ? hyp(T.x - p.x, T.z - p.z) : 99,
    o = { mx: 0, mz: 0 };
  if (s.seek) {
    // stay put, unless a hunter is sniffing about: then crawl off, or run for it
    if (T && d < 2.6 && s.rnd() < 0.02) return { ...o, hide: true };
    if (d < 7 && p.nest >= 0 && ways(p.nest).length && s.rnd() < 0.03) return { mx: p.x - T.x, mz: p.z - T.z, dash: true };
    return o;
  }
  b.lurk ??= e + (8 + s.rnd() * 16) * mix(p.soul.sly, 0.4, 1.6);
  if (p.nest >= 0 && ways(p.nest).length && !(p.crawl > 0) && s.rnd() < 0.006) return { mx: s.rnd() - 0.5, mz: s.rnd() - 0.5, dash: true };
  if (p.outside || !inZone(s, N, p.x, p.z, 0.5) || e > b.lurk || (p.dug && p.air < 1.2 && d > 5)) {
    b.lurk = undefined;
    b.rest = e + 22;
    b.go = null;
    return { ...o, hide: true };
  }
  if (d < 3 && s.rnd() < 0.013) {
    b.lurk = undefined;
    b.rest = e + 12;
    return { ...o, fire: [T.x - p.x, T.z - p.z] };
  }
  return o;
}
// Gives { x, z, near } to walk to, or null to stand and fight T. hide: press Hide on arrival.
export function plan(s, p, T) {
  const go = s.seek ? wander(s, p, T) : stung(s, p, T) || unstick(s, p) || scheme(s, p, T);
  return go && via(p, go);
}
// Shot at from far away. The bold ones with something that reaches shoot back, on the move. Everybody else puts something solid
// between themselves and whoever it was.
function stung(s, p, T) {
  const b = p.brain;
  if (!(b.stungT > s.t)) return (b.dive = null);
  const q = s.P[b.stung],
    dx = b.stungX - p.x,
    dz = b.stungZ - p.z,
    d = hyp(dx, dz) || 1,
    N = ahead(s);
  if (d < 11 || !active(q) || (T && T !== q && hyp(T.x - p.x, T.z - p.z) < 8) || !inZone(s, N, p.x, p.z, 1)) return null;
  const W = WEAPONS[p.gun];
  if (T === q && W?.range * 0.92 > d && boldness(s, p) > 0.42) {
    const f = Math.sin(s.t * 1.7 + p.i * 2) > 0 ? 1 : -1;
    return { x: p.x - (dz / d) * f * 3, z: p.z + (dx / d) * f * 3, near: 0 };
  }
  if (b.dive && b.diveOf === b.stung) return b.dive;
  let m = 99;
  const a0 = Math.atan2(-dx, -dz),
    f = b.side || 1;
  // nothing to hide behind: off to the side and away
  let to = { x: p.x + Math.sin(a0 + 0.9 * f) * 7, z: p.z + Math.cos(a0 + 0.9 * f) * 7, near: 0.4 };
  for (const l of [2.5, 4.5, 7, 9.5])
    for (let n = 0; n < 12; n++) {
      const a = a0 + (n / 12) * 6.283,
        x = p.x + Math.sin(a) * l,
        z = p.z + Math.cos(a) * l,
        c = l + (n > 3 && n < 9 ? 3 : 0); // rather not toward them
      if (c >= m || !inZone(s, N, x, z, 1) || hyp(x, z) > reach(x, z) - 1.5 || s.T.some(([X, Z, r]) => hyp(X - x, Z - z) < r + 0.5)) continue;
      if (!sight(s, b.stungX, b.stungZ, x, z, 1.2)) continue;
      m = c;
      to = { x, z, near: 0.4 };
    }
  b.diveOf = b.stung;
  return (b.dive = to);
}
// Nobody stands about doing nothing: after a few seconds in one spot with nobody to fight, go somewhere else.
function unstick(s, p) {
  const b = p.brain;
  if (!b.spot || hyp(b.spot[0] - p.x, b.spot[1] - p.z) > 1.4 || b.target !== undefined) {
    b.spot = [p.x, p.z];
    b.spotT = s.t;
    if (b.awayT > s.t && b.away) return b.away;
    return null;
  }
  if (b.awayT > s.t && b.away) return b.away;
  if (s.t - b.spotT < 3.5) return null;
  const N = ahead(s);
  for (let n = 0; n < 12; n++) {
    const a = s.rnd() * 6.283,
      q = 4 + s.rnd() * 7,
      x = p.x + Math.cos(a) * q,
      z = p.z + Math.sin(a) * q;
    if (
      hyp(x, z) > reach(x, z) - 1.5 ||
      inside(LAND, x, z) >= 0 ||
      s.T.some(([X, Z, r]) => hyp(X - x, Z - z) < r + 0.6) ||
      (N.r > 4 && !inZone(s, N, x, z, 1))
    )
      continue;
    b.away = { x, z, near: 0.8 };
    b.awayT = s.t + 3;
    b.spotT = s.t;
    b.go = null;
    return b.away;
  }
  b.spotT = s.t;
  return null;
}
function scheme(s, p, T) {
  const b = p.brain,
    e = elapsed(s),
    r = s.rnd,
    bold = boldness(s, p),
    N = ahead(s),
    dz = hyp(p.x - N.x, p.z - N.z),
    hurt = s.uv ? 1 - p.hp / TUNE.hp : p.chill / 100,
    d = T ? hyp(T.x - p.x, T.z - p.z) : 99,
    armed = p.gun || p.cap > 1,
    mate = s.pairs && s.P.find(q => q !== p && q.team === p.team && alive(q));
  if (mate?.down && !(d < 3 && bold > 0.5)) return { x: mate.x, z: mate.z, near: 1.2 };
  if (dz > Math.max(1, N.r - 1.5)) {
    const q = Math.max(0, N.r * 0.6) / (dz || 1);
    return { x: N.x + (p.x - N.x) * q, z: N.z + (p.z - N.z) * q, near: 0.6 };
  }
  // an avalanche on its way: get out of the strip, or get under something
  if (twistOf(s) === 'avalanche' && e > TWIST - 7 && e < TWIST + 10 && !buried(p)) {
    const a = slide(s);
    if (Math.abs(p.z - a.z) < BAND + 1 && (p.x - a.x) * a.d > -1) {
      if ((p.x - a.x) * a.d < 14 && diggable(p) && (p.air ?? AIR) > 3 && s.skill) return { x: p.x, z: p.z, near: 1, hide: 1 };
      const z = a.z + (p.z > a.z ? 1 : -1) * (BAND + 3);
      if (inZone(s, N, p.x, z, 0.5)) return { x: p.x, z, near: 0.6 };
    }
  }
  if (b.sure > e && b.go?.hide && d > 3) return b.go;
  if (mate && active(mate) && (!mate.bot || mate.i < p.i) && d > 6 && hyp(mate.x - p.x, mate.z - p.z) > (mate.bot ? 9 : 6))
    return { x: mate.x, z: mate.z, near: 2.6 };
  if (
    T &&
    d > 3 &&
    ((bold < 0.5 && e < 60) ||
      (e < 6 && !p.gun) ||
      s.P.some(q => q.team !== p.team && q !== T && q.bot && q.brain.target === T.i && active(q) && hyp(q.x - T.x, q.z - T.z) < 7))
  )
    T = null; // shy birds keep out of it early on, and nobody piles in on somebody else's fight
  const inZ = (x, z, k = 1) => inZone(s, N, x, z, k);
  let L = null,
    lb = 99;
  for (const c of s.X) {
    if (c.t <= -1) continue;
    const q = hyp(c.x - p.x, c.z - p.z);
    if (q > 30 || c.y || !useful(s, p, c.k, c) || !inZ(c.x, c.z, 0.3)) continue;
    const v =
      q -
      (tier(c.k) + (c.r || 0) * 0.8) * 5 * (p.soul === PLAIN ? bold : 0.4 * bold + 0.75 * p.soul.greed) -
      (c.k === 'cocoa' ? hurt * 12 : 0) +
      (e < 20 && hyp(c.x, c.z) < 6 ? (1 - bold) * 11 : 0);
    if (v < lb) {
      lb = v;
      L = c;
    }
  }
  if (T && hurt > 0.5 + bold * 0.2 && d < 8 && N.r > 7) {
    if (L?.k === 'cocoa' && lb < 0) return { x: L.x, z: L.z, near: 0 };
    if (r() < 0.8) return { x: p.x + (p.x - T.x), z: p.z + (p.z - T.z), near: 0 };
  }
  if (T) b.lost = { i: T.i, x: T.x, z: T.z, t: e };
  if (T && (d < 3.4 || (armed && d < 10)) && !(L && !p.gun && lb < 1.5)) return null;
  if (!T && b.sure > e && b.go) return b.go; // off to look where somebody just vanished: loot can wait
  // whoever was here a moment ago and is gone now is probably in there
  const lost = b.lost && s.P[b.lost.i];
  if (!T && lost && e - b.lost.t < 8 && active(lost) && (lost.nest >= 0 || lost.dug)) {
    const h = lost.nest >= 0 && hyp(lost.x - p.x, lost.z - p.z) < 12 && r() < [0.45, 0.8, 0.95][p.skill ?? s.skill];
    b.lost = null;
    if (h && inZ(lost.x, lost.z)) {
      b.go = { x: lost.x, z: lost.z, near: 1.2, hide: 1 };
      b.goT = b.sure = e + 5;
      return b.go;
    }
  }
  const pal = !s.pairs && palOf(s, p);
  if (pal && active(pal) && hyp(pal.x - p.x, pal.z - p.z) > 5 && inZ(pal.x, pal.z, 0.5) && !(L && lb < 4)) return { x: pal.x, z: pal.z, near: 2.4 };
  if (L && (lb < 16 || !armed)) return { x: L.x, z: L.z, near: 0 };
  if (T && armed) return null;
  // now and then, take the lift, the zip line or a ladder that happens to be close by, or put the lights out
  if (!T && !(b.jaunt > e) && e > 12 && e < SHOW) {
    b.jaunt = e + 9 + r() * 10;
    const R = [
      ...LAND.rides.filter(q => !q.loop && !(q.pts[0][2] > 1)).map(q => [q.pts[0], q.pts[q.pts.length - 1]]),
      ...(LAND.button && !(s.darkC > s.t) ? [[LAND.button, LAND.button]] : []),
    ]
      .filter(([a, z]) => hyp(a[0] - p.x, a[1] - p.z) < 9 && inZ(a[0], a[1]) && inZ(z[0], z[1], 3))
      .sort(() => r() - 0.5)[0];
    if (R && r() < 0.6) {
      b.go = { x: R[0][0], z: R[0][1], near: 0.75, hide: 1 };
      b.goT = e + 6;
    }
  }
  // a lump on the move, or the noise of a fight, is worth a look
  if (!(b.nosy > e)) {
    b.nosy = e + 2 + r() * 3;
    const q = s.P.find(
      q =>
        q.team !== p.team &&
        active(q) &&
        inZ(q.x, q.z) &&
        ((q.dug && !(q.still > 0) && hyp(q.x - p.x, q.z - p.z) < 8) ||
          (q.loud > 0.3 && !(q.nest >= 0) && hyp(q.x - p.x, q.z - p.z) < 24 && r() < bold)),
    );
    if (q && armed) {
      b.go = { x: q.x, z: q.z, near: 0.5 };
      b.goT = e + 6;
    } else if (armed && r() < 0.25 + bold * 0.5) {
      // fresh tracks: see where they go, and look inside whatever they lead to
      const t = scent(s, p);
      if (t && inZ(t[0], t[1])) {
        b.go = { x: t[0], z: t[1], near: t[2] === 1 ? 1.2 : 0.6, hide: t[2] === 1 ? 1 : undefined };
        b.goT = e + 5;
        b.nosy = e + 1.2;
      }
    }
  }
  // hurt or shy: find somewhere to lie low for a while
  if (!(b.rest > e) && e > 25 && e < SHOW - 6 && N.r > 5 && (hurt > 0.35 || r() < 0.02 * (1 - bold))) {
    let best = null,
      m = 26;
    LAND.hides.forEach(([x, z, , , y]) => {
      const q = hyp(x - p.x, z - p.z);
      if (!y && q < m && inZ(x, z, 2) && !(b.been === x)) {
        m = q;
        best = { x, z, near: 1.2, hide: 1 };
      }
    });
    if (r() < 0.4 && diggable(p)) best = { x: p.x, z: p.z, near: 1, hide: 1 };
    b.rest = e + 30;
    if (best) {
      b.been = best.x;
      b.go = best;
      b.goT = e + 12;
    }
  } else if (!(b.poke > e) && bold > 0.25 && e > 20) {
    // now and then, look inside whatever they are walking past
    b.poke = e + 2.5 + r() * 4;
    const h = LAND.hides.filter(([x, z, , , y]) => !y && hyp(x - p.x, z - p.z) < 5.5 && inZ(x, z) && b.poked !== x).sort(() => r() - 0.5)[0];
    if (h && r() < 0.7) {
      b.go = { x: h[0], z: h[1], near: 1.2, hide: 1 };
      b.goT = e + 5;
      b.poked = h[0];
      b.snoop = s.t + 6; // only looking
    }
  }
  if (!b.go || b.goT < e || !inZ(b.go.x, b.go.z, 0.4) || (!b.go.hide && hyp(b.go.x - p.x, b.go.z - p.z) < 1.4)) {
    const a = r() * 6.283,
      q = Math.sqrt(r()) * Math.max(0.5, Math.min(N.r - 1, 26)),
      near = N.r > 40,
      x = (near ? p.x : N.x) + Math.cos(a) * q,
      z = (near ? p.z : N.z) + Math.sin(a) * q,
      k = Math.min(1, (reach(x, z) - 2) / (hyp(x, z) || 1));
    const [X, Z] = offWall(LAND, x * k, z * k);
    b.go = { x: X, z: Z, near: 0.8 };
    b.goT = e + 11;
  }
  return b.go;
}

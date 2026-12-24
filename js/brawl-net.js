// Snowbrawl between phones: what each one sends about its own penguins, and how it takes in what the others send.
// Messages can be late, doubled or lost, so anything that matters is repeated for half a second and only acted on once.
import { MAPS, WEAPONS, POWERS, GEAR, hear, end, TUNE } from './brawl-sim.js';
import { KINDS } from './brawl-games.js';
import { pack, unpack } from './brawl-pack.js';
import { GAD } from './brawl-gear.js';
import { counting } from './brawl-seek.js';
const GK = Object.keys(WEAPONS),
  PK = Object.keys(POWERS),
  n2 = v => Math.round(v * 100),
  FLAGS = ['frozen', 'dead', 'out', 'fell'],
  TIMES = ['stun', 'burn', 'safe', 'catchT', 'firing', 'dash', 'flat', 'sledT', 'wolf', 'lunge'],
  TK = Object.keys(GAD);
const extra = p =>
  (p.gunR || 0) +
  3 * (p.gun2 ? GK.indexOf(p.gun2) + 1 : 0) +
  48 * (p.gun2R || 0) +
  144 * (p.gad ? TK.indexOf(p.gad) + 1 : 0) +
  864 * (p.gad ? p.gadN : 0);
const ROOM = 2650;
// Which of the loot everyone started with is still there: four items to a letter.
const left = s => {
  const on = new Set(s.X.map(c => c.n));
  let o = '';
  for (let i = 0; i < s.L.length; i += 4) o += [0, 1, 2, 3].reduce((a, k) => a | (on.has(i + k) ? 1 << k : 0), 0).toString(16);
  return o;
};
export function makeSync(s) {
  let mid = 0,
    q = 0,
    recent = [],
    heard = {},
    lastQ = {};
  return {
    send(now) {
      for (const m of s.out.splice(0)) recent.push({ t: now, m: [++mid, ...m] });
      recent = recent.filter(r => now - r.t < (r.m[1] === 'e' && s.P.length > 6 ? 0.22 : 0.5));
      const d = {
        r: s.round,
        q: ++q,
        p: s.P.filter(p => p.mine).map(p => [
          p.i,
          n2(p.x),
          n2(p.z),
          n2(Math.max(-2, p.y)),
          n2(p.vx),
          n2(p.vz),
          n2(p.yaw),
          FLAGS.reduce((a, k, i) => a | (p[k] ? 1 << i : 0), 0) | TIMES.reduce((a, k, i) => a | (p[k] > 0 ? 16 << i : 0), 0),
          Math.round(p.chill),
          Math.round(p.hp),
          n2(p.chg),
          p.ammo,
          p.gun ? GK.indexOf(p.gun) + 1 : 0,
          Math.round(p.gunN * 10),
          p.pows.map(o => [PK.indexOf(o.k), o.n, Math.round(o.t)]),
          n2(p.thaw),
          p.saver ?? -1,
          Math.round(p.deadT * 10),
          p.hot,
          (p.dug ? 1 : 0) | (p.down ? 2 : 0) | (p.saved ? 4 : 0) | (p.back ? 8 : 0) | (((p.nest ?? -1) + 1) * 16),
          // what else they carry: how good the weapon is, the second one, and the gadget
          ...(s.mode === 'games' ? [extra(p)] : []),
        ]),
        m: recent.map(r => r.m),
      };
      if (q % 8 === 0) d.c = s.C.map(c => c.h).join('');
      if (s.host)
        d.h = {
          cl: n2(s.clock),
          wt: n2(s.wait),
          ov: n2(s.over > 0 ? s.over : 0),
          w: s.winner ?? -1,
          mt: s.match ? 1 : 0,
          sc: s.score,
          wi: s.wins,
          ...(s.mode !== 'games'
            ? { x: s.X.map(c => [c.k, c.x, c.z]) }
            : q % 6 === 0
              ? {
                  l: left(s),
                  x: s.X.filter(c => c.n === undefined).map(c => [KINDS.indexOf(c.k), c.x, c.z, ...(c.r || c.u ? [(c.r || 0) + (c.u ? 3 : 0)] : [])]),
                }
              : {}),
          ...(s.mode === 'fish' ? { f: s.fish.map(o => [o.id, o.x, o.z]), pf: s.P.map(p => p.fish), ld: s.lead, hd: n2(s.hold) } : {}),
          ...(s.mode === 'games' && q % 6 === 3
            ? {
                bo: s.bounty ?? -1,
                ...(s.den ? { dn: [s.den.x, s.den.z, s.den.open] } : {}),
                ...(s.seek ? { hu: s.P.reduce((a, p, i) => a | (p.team === 0 ? 1 << i : 0), 0) } : {}),
              }
            : {}),
          ...(s.W?.length ? { wf: pack(s) } : {}),
          ...(q % 10 === 0 ? { st: s.P.map(p => [p.kills, p.saves, p.deaths, p.place || 0]) } : {}),
        };
      // Messages have a size limit. If this one is over it, drop sights and sounds first (oldest first, and those already sent once); never anything that counts.
      let n = JSON.stringify(d).length;
      if (n > ROOM) {
        const L = recent.filter(r => r.m[1] === 'e').sort((a, b) => (b.n || 0) - (a.n || 0)),
          cut = new Set();
        for (const r of L) {
          if (n <= ROOM) break;
          n -= JSON.stringify(r.m).length + 1;
          cut.add(r);
        }
        recent = recent.filter(r => !cut.has(r));
        d.m = recent.map(r => r.m);
      }
      recent.forEach(r => {
        r.n = (r.n || 0) + 1;
      });
      return d;
    },
    // from: the sending phone. host: whether it runs the room. Returns the round it is on, so a phone that is behind can catch up.
    recv(from, d, host) {
      if (!d || !Number.isInteger(d.q) || !Array.isArray(d.p) || !Array.isArray(d.m)) return;
      if (d.r !== s.round) return d.r;
      const old = d.q <= (lastQ[from] ?? -1);
      if (old && lastQ[from] - d.q > 40) {
        lastQ[from] = -1;
        heard[from] = null;
      } else if (old) return d.r;
      lastQ[from] = d.q;
      const H = (heard[from] ||= new Set());
      for (const m of d.m) {
        if (!Array.isArray(m) || H.has(m[0])) continue;
        H.add(m[0]);
        try {
          hear(s, m.slice(1));
        } catch {}
      }
      if (H.size > 600) heard[from] = new Set([...H].slice(-200));
      if (host && !s.host && d.h) this.fromHost(d.h);
      for (const a of d.p) {
        const p = s.P[a[0]];
        if (!p || p.mine || a.slice(1, 14).some(v => !Number.isFinite(v))) continue;
        const [, x, z, y, vx, vz, yaw, f, chill, hp, chg, ammo, gun, gunN, pows, thaw, saver, deadT, hot, st = 0, ex = 0] = a,
          F = FLAGS.map((_, i) => !!(f & (1 << i)));
        const wolf = f & (16 << TIMES.indexOf('wolf'));
        if (p.dead && !F[1]) {
          p.x = x / 100;
          p.z = z / 100;
          p.yaw = yaw / 100;
          p.out = false;
          p.dead = false;
          s.events.push({ k: 'arrive', i: p.i });
        } else if (!p.dead && F[1] && !wolf) {
          s.events.push({ k: 'burst', i: p.i, by: -1, x: p.x, z: p.z, gone: true });
        }
        if (F[0] && !p.frozen) s.events.push({ k: 'iced', i: p.i });
        if (!F[0] && p.frozen && !F[1]) s.events.push({ k: 'arrive', i: p.i });
        [p.frozen, p.dead, p.out, p.fell] = F;
        TIMES.forEach((k, i) => {
          const on = f & (16 << i);
          if (k === 'dash') {
            if (!on) p.dash = 0;
            else if (!(p.dash > 0)) p.dash = 0.12;
          } else p[k] = on ? 0.2 : 0;
        });
        const first = p.tx === undefined;
        p.age = 0;
        p.tx = x / 100;
        p.tz = z / 100;
        p.ty = y / 100;
        p.vx = vx / 100;
        p.vz = vz / 100;
        p.tyaw = yaw / 100;
        if (first) {
          p.x = p.tx;
          p.z = p.tz;
        }
        p.dx = Math.sin(p.tyaw);
        p.dz = Math.cos(p.tyaw);
        p.chill = chill;
        p.hits = chill >= 60 ? 2 : chill >= 12 ? 1 : 0;
        p.hp = hp;
        p.chg = chg / 100;
        p.ammo = ammo;
        p.gun = GK[gun - 1] || null;
        p.gunN = gunN / 10;
        p.pows = (pows || []).map(([k, n, t]) => ({ k: PK[k], n, t }));
        p.thaw = thaw / 100;
        p.saver = saver;
        p.deadT = deadT / 10;
        p.hot = hot;
        p.dug = !!(st & 1);
        p.down = !!(st & 2);
        p.saved = !!(st & 4);
        if (s.mode === 'games' && st & 8 && !p.back) Object.assign(p, { back: true, again: 0 });
        p.nest = (st >> 4) - 1;
        if (s.mode === 'games') {
          p.gunR = ex % 3;
          p.gun2 = GK[(((ex / 3) | 0) % 16) - 1] || null;
          p.gun2R = ((ex / 48) | 0) % 3;
          p.gad = TK[(((ex / 144) | 0) % 6) - 1] || null;
          p.gadN = (ex / 864) | 0;
        }
      }
      if (typeof d.c === 'string' && d.c.length === s.C.length)
        s.C.forEach((c, i) => {
          const h = +d.c[i];
          while (!c.solid && c.h > h) {
            c.h--;
            s.events.push({ k: 'brick', x: c.x, z: c.z, y: (c.h + 0.5) * 0.375, ux: 0, uz: 0, a: c.a });
          }
        });
      return d.r;
    },
    fromHost(h) {
      if (Math.abs(s.clock - h.cl / 100) > 0.2) s.clock = h.cl / 100;
      if (h.wt > 0 !== s.wait > 0 || Math.abs(s.wait - h.wt / 100) > 0.4) s.wait = h.wt / 100;
      s.wins = h.wi;
      if (s.mode !== 'freeze' && h.sc) s.score = h.sc;
      if (h.ov > 0 && !s.over) end(s, h.w, !!h.mt);
      if (s.mode === 'games') unpack(s, h.wf);
      if (Number.isInteger(h.bo) && h.bo !== s.bounty) {
        s.bounty = h.bo;
        if (s.P[h.bo]) s.events.push({ k: 'bounty', i: h.bo });
      }
      if (Array.isArray(h.dn)) s.den = { x: h.dn[0], z: h.dn[1], open: h.dn[2] };
      if (s.seek && Number.isInteger(h.hu)) s.P.forEach((p, i) => (!p.mine || !counting(s)) && (p.team = h.hu & (1 << i) ? 0 : 1));
      const had = s.X.length;
      if (h.x)
        s.X = h.x
          .map(c => (typeof c[0] === 'number' ? [KINDS[c[0]], c[1], c[2], c[3]] : c))
          .filter(c => WEAPONS[c[0]] || POWERS[c[0]] || GEAR[c[0]])
          .map(([k, x, z, r = 0]) => s.X.find(c => c.x === x && c.z === z) || { k, x, z, r: r % 3 || undefined, u: r > 2 ? 1 : undefined, t: 0 })
          .concat(typeof h.l === 'string' ? s.L.filter(c => parseInt(h.l[c.n >> 2], 16) & (1 << (c.n & 3))) : []);
      if (s.X.length !== had || s.X.some(c => !c.seen)) {
        s.X.forEach(c => {
          c.seen = 1;
        });
        s.events.push({ k: 'crate', x: 0, z: 0 });
      }
      if (h.f) {
        for (const [id, x, z] of h.f) if (!s.fish.some(o => o.id === id)) s.events.push({ k: 'fishup', x, z });
        s.fish = h.f.map(([id, x, z]) => s.fish.find(o => o.id === id) || { id, x, z, t: 0 });
        h.pf.forEach((n, i) => {
          if (n > s.P[i].fish) s.events.push({ k: 'fish', i });
          s.P[i].fish = n;
        });
        if (h.ld !== s.lead && h.ld >= 0) s.events.push({ k: 'lead', t: h.ld });
        s.lead = h.ld;
        s.hold = h.hd / 100;
      }
      if (h.st)
        h.st.forEach((a, i) => {
          [s.P[i].kills, s.P[i].saves, s.P[i].deaths] = a;
          if (a[3]) s.P[i].place = a[3];
        });
    },
  };
}
// Which phone speaks for which penguin. slots[i] is a phone's id, or null for a bot, which the host looks after.
export function assign(s, slots, me, host) {
  s.host = host;
  s.P.forEach((p, i) => {
    const mine = slots[i] ? slots[i] === me : host;
    p.bot = !slots[i];
    if (mine && !p.mine) {
      p.tx = undefined;
      p.kb = p.stun = p.catchT = p.flat = 0;
      p.y = Math.max(0, p.y);
      p.brain ||= { t: 0, mx: 0, mz: 0, side: 1, st: 0 };
    }
    p.mine = mine;
  });
}

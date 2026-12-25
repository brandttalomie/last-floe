// Penguin Party, second box: Zamboni!, Fish Hockey, Don't Wake the Bear and Paint Panic.
// party.js runs every mini game and calls in here for these four. E is its workbench: the players, the clock, the hooks.
import * as T from 'three';
import { view, puff, burst, spray, boom, confetti } from './world.js';
import { wrapAng } from './penguin.js';
import { gore, bones, feathers, loadBear } from './beasts.js';
import { COLORS } from './config.js';
import * as M from './minis.js';
import * as P from './props.js';
const { ZAM, HOCKEY, BEAR, PAINT, RW, RD } = M;
const rn = () => Math.random() - 0.5,
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  smooth = u => ((u = clamp(u)), u * u * (3 - 2 * u)),
  C = c => new T.Color(c);
export const TEAM = ['#ff4b3e', '#2f8bff'],
  TEAMN = ['Red', 'Blue'];

export function moreGames(E) {
  const { add, say, drives, hand, go, alive, say2, knocked } = E,
    snd = () => E.H.snd,
    LINE = (n, i) => i - (n - 1) / 2;
  // keeps somebody inside the rink
  const inRink = (r, m = 0.45) => {
    const [d, nx, nz] = M.rink(r.x, r.z),
      over = d + m;
    if (over <= 0) return;
    r.x -= nx * over;
    r.z -= nz * over;
    const n = r.vx * nx + r.vz * nz;
    if (n > 0) {
      r.vx -= nx * n;
      r.vz -= nz * n;
    }
  };
  const tall = () => innerWidth < innerHeight,
    rinkCam = (z, flip = 1) => {
      const asp = innerWidth / innerHeight,
        d = tall() ? 5.7 / (Math.tan((25 * Math.PI) / 180) * asp) : 17,
        a = tall() ? 1.02 : 0.9,
        z0 = tall() ? clamp(z * 0.16, -0.8, 0.8) - 0.55 * flip : 0.4 * flip;
      return { p: [0, Math.sin(a) * d, z0 + Math.cos(a) * d * flip], l: [0, 0, z0], fov: 50 };
    };
  const X = {};

  // ======== Zamboni! =====================================================================
  const truck = r => ({ x: r.x, z: r.z, s: Math.sin(r.a), c: Math.cos(r.a) });
  X[ZAM] = {
    roam: true,
    bound: r => inRink(r, r.o === E.S.cap ? 1.15 : 0.45),
    home(o, n) {
      const cap = M.captain(E.seed, n);
      if (o === cap) return [0, -4.6, 0];
      const i = o > cap ? o - 1 : o,
        a = Math.PI * (0.12 + (0.76 * (i + 0.5)) / Math.max(1, n - 1));
      return [Math.cos(a) * 3, Math.sin(a) * 4, Math.PI];
    },
    open(n) {
      const S = E.S;
      S.cap = M.captain(E.seed, n);
      const r = E.Rs[S.cap];
      r.ride = true;
      r.a = 0;
      r.v = 0;
      r.turbo = 0;
      S.zam = add(P.zamboni(COLORS[E.colour(S.cap)]), r.x, 0, r.z);
      S.trail = [];
      S.wet = new T.InstancedMesh(
        new T.CircleGeometry(0.95, 20).rotateX(-Math.PI / 2),
        new T.MeshBasicMaterial({ color: '#1c6f9c', transparent: true, opacity: 0.28, depthWrite: false }),
        46,
      );
      S.wet.own = 1;
      S.wet.count = 0;
      S.wet.frustumCulled = false;
      add(S.wet, 0, 0.014, 0);
      S.left = n - 1;
      if (E.me === S.cap) E.H.role('You’re driving! Flatten them all.');
      else E.H.role(`${E.H.name(S.cap)} is driving. RUN!`);
    },
    oil: r => r.o !== E.S.cap && E.S.trail.some(q => (q.x - r.x) ** 2 + (q.z - r.z) ** 2 < 0.8),
    // the driver steers a heavy machine; it can't stop on a fish
    step(r, ix, iz, dt) {
      if (r.o !== E.S.cap) return false;
      const l = Math.hypot(ix, iz),
        top = M.zamTop(E.clock) * (r.turbo > 0 ? 1.75 : 1);
      r.turbo = Math.max(0, r.turbo - dt);
      if (r.want && r.cd <= 0) {
        r.turbo = 0.75;
        r.cd = 3.4;
        snd().train();
        if (r.o === E.me) E.H.pop('TURBO!');
      }
      r.want = 0;
      if (l > 0.15) r.a += clamp(wrapAng(Math.atan2(ix, iz) - r.a), -1, 1) * dt * (r.turbo > 0 ? 1.4 : r.o === E.me ? 3 : 2.35);
      r.a = wrapAng(r.a);
      r.v += ((l > 0.15 ? top : 1.2) - r.v) * (1 - Math.exp(-dt * 3.2));
      r.vx = Math.sin(r.a) * r.v;
      r.vz = Math.cos(r.a) * r.v;
      r.x += r.vx * dt;
      r.z += r.vz * dt;
      const x = r.x,
        z = r.z;
      this.bound(r);
      if (Math.hypot(r.x - x, r.z - z) > 0.03 && r.v > 3 && !(r.bang > E.clock)) {
        r.bang = E.clock + 0.8;
        r.v *= 0.35;
        snd().thud(8);
        view.shake = Math.max(view.shake, 0.1);
      }
      return true;
    },
    brain(r) {
      const S = E.S,
        z = E.Rs[S.cap];
      if (r.o === S.cap) {
        let to = null,
          bd = 99;
        for (const q of alive()) {
          if (q === r) continue;
          const d = Math.hypot(q.x - r.x, q.z - r.z) + (q.o === S.prey ? 0 : 0.7) + Math.abs(wrapAng(Math.atan2(q.x - r.x, q.z - r.z) - r.a)) * 0.7;
          if (d < bd) {
            bd = d;
            to = q;
          }
        }
        if (!to) return [Math.sin(r.a + 0.5) * 0.9, Math.cos(r.a + 0.5) * 0.9];
        S.prey = to.o;
        const dx = to.x + to.vx * 0.3 - r.x,
          dz = to.z + to.vz * 0.3 - r.z,
          off = Math.abs(wrapAng(Math.atan2(dx, dz) - r.a));
        if (off < 0.2 && Math.hypot(dx, dz) < 4.5 && Math.random() < 0.02) r.want = 1;
        const l = Math.hypot(dx, dz) || 1;
        return [dx / l, dz / l];
      }
      const dx = r.x - z.x,
        dz = r.z - z.z,
        d = Math.hypot(dx, dz) || 1,
        s = Math.sin(z.a),
        c = Math.cos(z.a),
        ahead = -(-dx * s - dz * c),
        side = Math.sign(dx * c - dz * s) || 1,
        [w, nx, nz] = M.rink(r.x, r.z),
        wall = clamp((w + 1.7) / 1.4);
      if (d > 5.2) return go(r, -z.x * 0.6 + LINE(E.Rs.length, r.o) * 0.7, -z.z * 0.6, 0.5).map(v => v * 0.6);
      const dodge = ahead > 0 && d < 4.2 ? 1.9 : 0.3; // out of its path, not down it
      if (ahead > 0 && d < 1.9 && Math.random() < 0.05 * r.skill) r.want = 1;
      return [((dx / d) * 0.8 + c * side * dodge - nx * wall * 1.5) * r.skill, ((dz / d) * 0.8 - s * side * dodge - nz * wall * 1.5) * r.skill];
    },
    tick(t, dt) {
      const S = E.S,
        r = E.Rs[S.cap],
        T0 = truck(r);
      if (E.clock < 0) return;
      if (!S.trail.length || Math.hypot(S.trail.at(-1).x - r.x, S.trail.at(-1).z - r.z) > 0.42)
        S.trail.push({ x: r.x - T0.s * 1.2, z: r.z - T0.c * 1.2, t: E.clock });
      S.trail = S.trail.filter(q => E.clock - q.t < 3.4).slice(-46);
      const m = new T.Matrix4();
      S.trail.forEach((q, i) => {
        const k = 1 - smooth((E.clock - q.t - 2) / 1.4);
        S.wet.setMatrixAt(i, m.makeScale(k, 1, k).setPosition(q.x, i * 0.0002, q.z));
      });
      S.wet.count = S.trail.length;
      S.wet.instanceMatrix.needsUpdate = true;
      for (const q of alive()) {
        if (q === r || !drives(q.o)) continue;
        const dx = q.x - r.x,
          dz = q.z - r.z,
          lx = dx * T0.c - dz * T0.s,
          lz = dx * T0.s + dz * T0.c;
        if (Math.abs(lx) < 1.02 && lz > -1.3 && lz < 1.72) knocked(q, E.clock);
      }
      if (Math.random() < dt * 18) spray(r.x - T0.s * 1.5, r.z - T0.c * 1.5, -T0.s * 2, -T0.c * 2, 1);
      if (r.turbo > 0 && Math.random() < dt * 50)
        puff(r.x - T0.s * 1.5 + rn() * 0.5, 1, r.z - T0.c * 1.5 + rn() * 0.5, -T0.s * 3, 1, -T0.c * 3, 0.3, 0.7, C('#5a5f66'));
      const s = Math.max(0, Math.ceil(M.MINIS[ZAM].T - E.clock));
      E.H.timer(s, M.MINIS[ZAM].T);
      if (E.clock > M.MINIS[ZAM].T && !S.told) {
        S.told = 1;
        if (alive().length > 1) E.H.count('SAFE!');
      }
    },
    paint(t, dt) {
      const S = E.S,
        r = E.Rs[S.cap],
        z = S.zam,
        v = Math.hypot(r.vx, r.vz);
      z.position.set(r.x, 0.03 * Math.abs(Math.sin(t * 23)) * clamp(v / 4), r.z);
      z.rotation.y = r.a;
      z.roll = (z.roll || 0) + v * dt * 2.6;
      z.wheels.forEach(w => (w.rotation.x = z.roll));
      z.jaw.rotation.x = 0.22 + 0.2 * Math.sin(t * (r.turbo > 0 ? 26 : 9));
      z.body.rotation.x = -0.05 * clamp((r.v || v) / 6) - (r.turbo > 0 ? 0.07 : 0);
      z.lamp.material.color.set(Math.sin(t * 12) > 0 ? '#ffb000' : '#5a3000');
    },
    pose(r, k) {
      if (r.o !== E.S.cap) return false;
      const s = Math.sin(r.a),
        c = Math.cos(r.a);
      k.x = r.x - s * 0.72;
      k.z = r.z - c * 0.72;
      k.y = 1.18 + E.S.zam.position.y;
      k.yaw = r.a;
      return true;
    },
    sat(r, k, t) {
      if (r.o !== E.S.cap) return;
      k.p.fl[0].rotation.set(-1.3, 0, -0.3 + 0.2 * Math.sin(t * 5));
      k.p.fl[1].rotation.set(-1.3, 0, 0.3 + 0.2 * Math.sin(t * 5));
      k.feel(r.turbo > 0 ? 'angry' : 'smug', 0.2);
    },
    knock(r, k, g, mineOut) {
      r.fate = 'pan';
      const S = E.S,
        d = pensOf(S.cap);
      S.left--;
      say2(['SQUASH!', 'SPLAT!', 'FLAT!'][r.o % 3], Math.max(-2.6, Math.min(2.6, r.x)), 2.6, r.z, 2.5);
      snd().thud(9);
      snd().squeak(6);
      view.shake = mineOut ? 0.26 : 0.12;
      for (let i = 0; i < 24; i++) puff(r.x + rn(), 0.2, r.z + rn(), rn() * 7, 1 + Math.random() * 3, rn() * 7, 0.2, 0.7);
      feathers(r.x, 0.7, r.z, 12);
      d?.feel('happy', 1);
      if (g) {
        gore(r.x, 0.3, r.z, 46, 1);
        bones(r.x, 0.5, r.z, 5);
      }
      if (S.cap === E.me) E.H.pop(S.left > 0 ? `Flat! ${S.left} to go` : 'All of them!');
      E.H.tell('flat', S.cap, r.o);
    },
    fate(r, k, t) {
      // a rug for a bit, then it peels itself off the ice
      const u = r.t,
        f = u < 0.07 ? 1 - (u / 0.07) * 0.94 : 0.06 + 0.03 * Math.abs(Math.sin(u * 20)) * Math.exp(-u * 3),
        w = 1 + (1 - f) * 0.7;
      k.x = r.sx;
      k.z = r.sz;
      k.y = 0;
      k.feel('ko', 0.3);
      k.pose(t, 0.016);
      k.p.tilt.rotation.x -= 1.35 * smooth(u / 0.08);
      k.p.g.scale.set(w, Math.max(0.09, f * 0.9), w);
      if (u > 2.1) k.p.g.rotation.z += 0.5 * Math.sin((u - 2.1) * 14) * (u - 2.1);
    },
    bench: (i, n) => [LINE(n, i) * 1.15, 0.86, -RD - 0.18],
    aim() {
      const m = E.Rs[E.me];
      return rinkCam(m && !m.out ? m.z : 0);
    },
  };
  const pensOf = o => E.pens[o];

  // ======== Fish Hockey ==================================================================
  X[HOCKEY] = {
    roam: true,
    bound: r => inRink(r),
    home(o, n) {
      const s = M.side(o),
        k = o >> 1,
        m = [0, 1].map(q => Array.from({ length: n }, (_, i) => i).filter(i => M.side(i) === q).length)[s];
      return [LINE(m, k) * 1.7, (s ? -1 : 1) * (2.6 + (k % 2) * 1.1), s ? 0 : Math.PI];
    },
    open() {
      const S = E.S;
      S.puck = { x: 0, z: 0, vx: 0, vz: 0 };
      S.sc = [0, 0];
      S.won = -1;
      S.face = 0; // no play until the clock passes this
      S.flip = E.me >= 0 && M.side(E.me) === 1;
      S.size = [0, 1].map(s => E.Rs.filter(r => M.side(r.o) === s).length);
      S.fish = add(P.puckFish());
      S.shade = add(P.disc('#0a2c44', 0.35));
      S.nets = [1, -1].map((d, i) => {
        const g = add(P.goalNet(TEAM[i]), 0, 0, d * (RD - 0.12));
        g.rotation.y = d > 0 ? 0 : Math.PI;
        return g;
      });
      S.shake = [0, 0];
      for (const r of E.Rs) {
        const c = TEAM[M.side(r.o)];
        E.pens[r.o].ring.material.color.set(c);
        r.flag = add(P.pennant(c), 0, -9, 0);
      }
      if (E.me >= 0) E.H.role(`You’re on ${TEAMN[M.side(E.me)]}. Score at the far end!`);
    },
    quick: r => (E.S.size[M.side(r.o)] < E.S.size[1 - M.side(r.o)] ? 1.14 : 1), // a player short: a little faster
    frozen: () => E.clock < E.S.face,
    brain(r) {
      const S = E.S,
        k = S.puck,
        s = M.side(r.o),
        d0 = s ? -1 : 1, // which end is home
        mates = E.Rs.filter(q => M.side(q.o) === s),
        far = q => Math.hypot(q.x - k.x, q.z - k.z) + (d0 * (q.z - k.z) < 0 ? 1.4 : 0),
        first = mates.reduce((a, b) => (far(b) < far(a) ? b : a));
      const px = k.x + k.vx * 0.25,
        pz = k.z + k.vz * 0.25;
      if (r === first) {
        const gx = -px,
          gz = -d0 * RD - pz,
          l = Math.hypot(gx, gz) || 1,
          bx = px - (gx / l) * 0.95,
          bz = pz - (gz / l) * 0.95,
          near = Math.hypot(r.x - bx, r.z - bz);
        if (near < 0.55) {
          if (Math.random() < 0.09 * r.skill) r.want = 1;
          return [gx / l, gz / l];
        }
        // go round the fish, not through it
        const on = Math.hypot(r.x - px, r.z - pz) < 1.3 && d0 * (r.z - pz) < 0.2;
        return go(r, bx + (on ? (r.x < px ? -1.1 : 1.1) : 0), bz, 0.05).map(v => v * (0.82 + r.skill * 0.12));
      }
      const back = mates.filter(q => q !== first).indexOf(r) === 0;
      if (back) return go(r, clamp(px * 0.55, -1.2, 1.2), d0 * Math.max(2.6, Math.min(RD - 1.2, d0 * pz + 2.4)), 0.3).map(v => v * 0.85);
      return go(r, clamp(px + (r.o % 4 < 2 ? 2 : -2), -3.4, 3.4), clamp(pz - d0 * 1.4, -4.8, 4.8), 0.5).map(v => v * 0.8);
    },
    pack: () => {
      const { puck: k, sc, face } = E.S;
      return [k.x, k.z, k.vx, k.vz].map(v => Math.round(v * 100)).concat(sc, Math.round(face * 100));
    },
    unpack(h) {
      const S = E.S,
        [x, z, vx, vz] = h.map(v => v / 100);
      if (h.length < 7) return;
      S.host = { x: x + vx * 0.07, z: z + vz * 0.07, vx, vz, at: E.clock };
      S.face = h[6] / 100;
      for (const i of [0, 1]) if (h[4 + i] > S.sc[i]) this.goal(1 - i, h[4 + i]);
    },
    goal(into, n) {
      // into: the side whose net it went in
      const S = E.S,
        by = 1 - into,
        z = into ? -RD : RD,
        ours = E.me >= 0 && M.side(E.me) === by;
      S.sc[by] = n ?? S.sc[by] + 1;
      S.shake[into] = 1;
      S.goalT = E.clock;
      E.H.count('GOAL!');
      snd().win();
      snd().train();
      view.shake = 0.2;
      burst(0, 1.5, z * 0.9, 50, 6);
      confetti(0, z * 0.6, 70);
      for (const r of E.Rs) {
        E.pens[r.o].feel(M.side(r.o) === by ? 'happy' : 'sad', 1.6);
        if (M.side(r.o) === by) E.pens[r.o].emote(0, E.pens[r.o].yaw);
      }
      if (E.me >= 0) E.H.pop(ours ? 'Your team scored!' : 'They scored!');
      if (S.last !== undefined) E.H.tell(M.side(S.last) === by ? 'goal' : 'own', -1, S.last);
    },
    tick(t, dt) {
      const S = E.S,
        k = S.puck,
        T0 = M.MINIS[HOCKEY].T;
      if (E.clock < 0) return;
      if (S.reset && E.clock > S.reset) {
        S.reset = 0;
        Object.assign(k, { x: 0, z: 0, vx: 0, vz: 0 });
      }
      let left = Math.min(dt, 0.1);
      while (left > 1e-4 && S.won < 0) {
        const h = Math.min(left, 1 / 90);
        left -= h;
        if (E.clock < S.face) break;
        for (const r of E.Rs) {
          const dx = k.x - r.x,
            dz = k.z - r.z,
            d = Math.hypot(dx, dz) || 0.01;
          if (d > 0.86) continue;
          const nx = dx / d,
            nz = dz / d,
            hard = r.dash > 0,
            rel = (r.vx - k.vx) * nx + (r.vz - k.vz) * nz;
          k.x += nx * (0.86 - d);
          k.z += nz * (0.86 - d);
          if (rel > 0) {
            k.vx += nx * rel * (hard ? 1.55 : 1.18);
            k.vz += nz * rel * (hard ? 1.55 : 1.18);
            if (r.o === E.me) S.mine = E.clock;
            S.last = r.o;
            if (rel > 2.5 && !(S.tock > E.clock)) {
              S.tock = E.clock + 0.12;
              snd().thud(hard ? 8 : 4);
              spray(k.x, k.z, nx * 3, nz * 3, hard ? 12 : 4);
              if (hard) say2('WHACK!', k.x, 1.9, k.z, 1.8);
            }
          }
          if (rel < -7.5 && drives(r.o) && r.stun <= 0) {
            // a flying frozen fish is not a toy
            r.stun = 0.7;
            r.vx += -nx * 4;
            r.vz += -nz * 4;
            say('bonk', r.o);
          }
        }
        const into = M.slidePuck(k, h);
        if (into && E.host && !S.reset) {
          S.reset = E.clock + 1.7;
          S.face = E.clock + 2.4;
          this.goal(into - 1);
          const by = 2 - into;
          if (S.sc[by] >= M.GOALS || E.clock > T0) E.win(by);
        }
        if (into) k.vx = k.vz = 0;
      }
      if (!E.host && S.host) {
        // lean towards the host's fish, unless this phone has only just hit it
        const e = E.clock - (S.mine ?? -9) < 0.28 ? 0 : 1 - Math.exp(-dt * 7),
          q = S.host,
          far = Math.hypot(q.x - k.x, q.z - k.z) > 3.5;
        for (const i of ['x', 'z', 'vx', 'vz']) k[i] += (q[i] - k[i]) * (far ? 1 : e);
        q.x += q.vx * dt;
        q.z += q.vz * dt;
      }
      if (E.host && S.won < 0 && E.clock > T0 && S.sc[0] !== S.sc[1] && !S.reset) E.win(S.sc[0] > S.sc[1] ? 0 : 1);
      if (E.host && S.won < 0 && E.clock > T0 + M.SUDDEN) E.win(2);
      if (E.clock > T0 && S.sc[0] === S.sc[1] && !S.gold) {
        S.gold = 1;
        E.H.warn('NEXT GOAL WINS!');
        snd().clang();
      }
      E.H.score(S.sc, E.me >= 0 ? M.side(E.me) : -1, E.clock > T0 ? 'Next goal' : Math.max(0, Math.ceil(T0 - E.clock)));
    },
    paint(t, dt) {
      const S = E.S,
        k = S.puck,
        f = S.fish,
        v = Math.hypot(k.vx, k.vz);
      f.position.set(k.x, 0.2 + 0.04 * Math.sin(t * 9) * clamp(v / 4), k.z);
      f.spin = (f.spin || 0) + dt * (1.2 + v * 1.4);
      f.rotation.y = f.spin;
      f.visible = !(S.reset && E.clock > S.reset - 0.5);
      S.shade.position.set(k.x, 0.016, k.z);
      S.shade.scale.setScalar(0.62);
      S.shade.visible = f.visible;
      if (v > 5 && Math.random() < dt * 40) spray(k.x, k.z, 0, 0, 1);
      S.nets.forEach((g, i) => {
        S.shake[i] *= Math.exp(-dt * 3);
        g.net.scale.z = 1 + 0.5 * S.shake[i] * Math.sin(t * 30);
      });
      for (const r of E.Rs) {
        const p = E.pens[r.o];
        r.flag.position.set(p.x, p.y + 2.05 + 0.05 * Math.sin(t * 4 + r.o), p.z);
        r.flag.rotation.y = t * 1.6 + (S.flip ? Math.PI : 0);
      }
    },
    happen(k, r) {
      if (k !== 'bonk') return false;
      const p = E.pens[r.o];
      say2('BONK!', r.x, 2.6, r.z, 1.9);
      snd().clang();
      p.bonk(8);
      p.dizzy = 1.2;
      feathers(r.x, 1, r.z, 8);
      if (E.H.gore()) {
        gore(r.x, 1, r.z, 20, 0.7);
        bones(r.x, 1, r.z, 2);
      }
      if (r.o === E.me) {
        view.shake = 0.18;
        E.H.tag(r.o, 1);
      }
      return true;
    },
    aim() {
      const m = E.Rs[E.me],
        k = E.S.puck;
      return rinkCam((m ? m.z : 0) * 0.5 + k.z * 0.6, E.S.flip ? -1 : 1);
    },
  };

  // ======== Don't Wake the Bear ===========================================================
  const BIG = 1.95;
  // r.st: 0 waiting, 1 grabbing, 2 got away with it, 3 swatted. It travels inside r.mv.
  const setSt = (r, st) => {
    r.mv = (((r.mv >> 2) + 1) % 200) * 4 + st;
    X[BEAR].moved(r, r.mv);
  };
  X[BEAR] = {
    home: (o, n) => [LINE(n, o) * (tall() ? 0.84 : 1.15), 2.2 + (o % 2) * 0.35, Math.PI],
    open() {
      const S = E.S;
      S.N = M.naps(E.seed);
      S.ri = 0;
      S.plan = {};
      S.pile = add(P.fishPile(), 0, 0, 0.05);
      S.stack = E.Rs.map(() => add(P.armful(), 0, -9, 0));
      const G0 = E.G;
      loadBear().then(
        make => {
          if (E.G !== G0) return;
          const b = make();
          b.scale.setScalar(BIG);
          b.traverse(o => (o.frustumCulled = false));
          add(b, 0, 0, -3);
          S.b = b;
          S.up = 0;
        },
        () => {},
      );
      for (const r of E.Rs) r.st = 0;
    },
    moved(r, mv) {
      const S = E.S,
        st = mv & 3,
        q = S.N[S.ri],
        p = E.pens[r.o];
      const was = r.st;
      r.st = st;
      r.stT = E.clock;
      if (st === 1) {
        r.g0 = E.clock;
        p.sv += 2;
      }
      if (st === 2 && was === 1) {
        r.got = M.loot(E.clock - r.g0);
        p.feel('smug', 1.4);
        if (r.o === E.me) {
          E.H.pop(r.got ? `Kept ${r.got}!` : 'Nothing!');
          snd().fish(6);
        }
        if (r.got) burst(p.x, 1.6, p.z, 8, 3);
      }
      if (st === 3) {
        r.lost = M.loot(E.clock - (r.g0 ?? E.clock));
        r.swat = { t: 0, x: p.x, z: p.z, d: r.x > 0.1 || (Math.abs(r.x) <= 0.1 && r.o % 2) ? 1 : -1 };
        say2(['WHACK!', 'SWAT!', 'BOP!'][r.o % 3], p.x, 2.7, p.z, 2.4);
        snd().blast();
        p.feel('shock', 2);
        feathers(p.x, 1, p.z, 14);
        if (E.H.gore()) {
          gore(p.x, 1, p.z, 44);
          bones(p.x, 1, p.z, 5);
          p.bare(true);
        }
        if (r.o === E.me) {
          view.shake = 0.3;
          E.H.tag(r.o, 1);
          E.H.warn(r.lost ? `You lost ${r.lost} fish!` : 'Too slow!');
        }
        E.H.tell('bear', -1, r.o);
      }
      E.H.redraw();
      return q;
    },
    held: r => (r.st === 1 ? M.loot(E.clock - r.g0) : 0),
    tick(t) {
      const S = E.S,
        q = S.N[S.ri];
      if (E.clock < 0 || !q) return;
      const awake = E.clock >= q.wake;
      if (S.said !== S.ri && E.clock > q.a) {
        S.said = S.ri;
        E.H.pop(S.ri === S.N.length - 1 ? 'Last nap!' : `Nap ${S.ri + 1} of ${S.N.length}`);
      }
      if (S.go !== S.ri && E.clock > q.open) {
        S.go = S.ri;
        E.H.warn('Hold to grab!');
        snd().go();
      }
      const st = q.stirs.findIndex(s => E.clock >= s && E.clock < s + 0.6);
      S.stir = st >= 0 ? 1 - (E.clock - q.stirs[st]) / 0.6 : 0;
      if (st >= 0 && S.stirred !== S.ri + '.' + st) {
        S.stirred = S.ri + '.' + st;
        snd().rumble(0.7);
        view.shake = Math.max(view.shake, 0.05);
        for (const r of E.Rs) if (r.st === 1) E.pens[r.o].feel('shock', 0.6);
      }
      if (!awake && E.clock > S.zz) {
        S.zz = E.clock + 1.9;
        E.H.snore?.();
        say2('Z', 1.3 + rn() * 0.4, 2.5 + Math.random() * 0.6, -1.7, 1.1);
      }
      S.zz ??= 0;
      for (const r of E.Rs) {
        if (!drives(r.o)) continue;
        if (awake) {
          if (r.st === 1 && E.clock > q.wake + 0.16) setSt(r, 3);
          continue;
        }
        if (E.clock < q.open) continue;
        const id = S.ri + '.' + r.o;
        let hold = E.inp.hold;
        if (!hand(r)) {
          const p = (S.plan[id] ??= {
            from: q.open + 0.1 + Math.random() * 0.5,
            to: q.open + 1 + Math.random() ** 1.4 * 6.5 * r.skill,
            brave: Math.random(),
          });
          if (S.stir && !p.seen) {
            p.seen = 1;
            if (p.brave < 0.55) p.to = Math.min(p.to, E.clock + 0.25 + Math.random() * 0.3);
          }
          if (!S.stir) p.seen = 0;
          hold = E.clock > p.from && E.clock < p.to;
        }
        if (r.st === 0 && hold) setSt(r, 1);
        else if (r.st === 1 && !hold) {
          r.score += M.loot(E.clock - r.g0);
          setSt(r, 2);
        }
      }
      if (awake && S.roared !== S.ri) {
        S.roared = S.ri;
        S.up = 1;
        snd().beast(0);
        snd().rumble(1.6);
        view.shake = 0.32;
        E.H.count('ROAR!');
        for (let i = 0; i < 40; i++) puff(rn() * 3, 1.5 + rn(), -1, rn() * 5, rn() * 3, 5 + Math.random() * 5, 0.14, 0.7, C('#e8f4ff'));
        for (const r of E.Rs) if (r.st !== 1) E.pens[r.o].feel('shock', 1);
      }
      if (E.clock >= q.end) {
        S.ri++;
        if (S.ri >= S.N.length) S.over = E.clock;
        for (const r of E.Rs) {
          r.st = 0;
          r.swat = null;
          E.pens[r.o].bare(false);
          E.pens[r.o].spin = 0;
        }
      }
      const mine = E.Rs[E.me];
      E.H.haul(mine ? (mine.st === 1 ? this.held(mine) : mine.st === 2 ? mine.got || 0 : 0) : null, mine?.st ?? 0);
      if (mine?.st === 1 && this.held(mine) !== S.tk) {
        S.tk = this.held(mine);
        if (S.tk) snd().fish(Math.min(14, S.tk));
      }
    },
    finished: () => E.S.over && E.clock > E.S.over + 0.4,
    paint(t, dt) {
      const S = E.S,
        b = S.b,
        q = S.N[S.ri];
      S.pile.children.forEach((f, i) => (f.rotation.z = f.r0 + 0.03 * Math.sin(t * 2 + i)));
      if (!b) return;
      const up = E.clock > 0 && q && E.clock >= q.wake ? smooth((E.clock - q.wake) / 0.16) * (1 - smooth((E.clock - q.wake - 2) / 0.7)) : 0;
      S.u = up;
      bearPose(b, t, up, S.stir || 0, q ? clamp((E.clock - q.wake) / 0.6) : 0);
    },
    draw(r, k, t, dt) {
      const S = E.S,
        n = this.held(r),
        by = r.st === 1 ? 1 : 0;
      r.lean = (r.lean ?? 0) + (by - (r.lean ?? 0)) * (1 - Math.exp(-dt * 9));
      const L = S.stack[r.o];
      if (r.swat) {
        const s = r.swat,
          u = (s.t += dt);
        k.x = s.x + s.d * u * 6;
        k.z = s.z + u * 0.8;
        k.y = Math.max(0, 5.5 * u - 7 * u * u);
        k.spin = u * 13;
        k.pose(t, dt);
        L.show(0);
        if (u > 0.75 && !s.hit) {
          s.hit = 1;
          snd().thud(7);
        }
        k.show(u < 1.3);
        if (u >= 1.3) r.away = 1;
        return true;
      }
      if (r.away) {
        r.away = 0;
        k.show(true);
        k.spin = 0;
      }
      k.x = r.hx * (1 - 0.16 * r.lean);
      k.z = r.hz - (r.hz - 1.1) * r.lean;
      k.y = 0;
      k.yaw = r.st === 2 ? (k.yaw += wrapAng(0 - k.yaw) * Math.min(1, dt * 7)) : (k.yaw += wrapAng(Math.PI - k.yaw) * Math.min(1, dt * 9));
      k.scared = 0;
      k.pose(t, dt);
      if (r.st === 1) {
        const w = Math.sin(t * 15 + r.o);
        k.p.tilt.rotation.x += 0.42 + 0.1 * w;
        k.p.fl[0].rotation.set(-1.4 + 0.5 * w, 0, -0.3);
        k.p.fl[1].rotation.set(-1.4 - 0.5 * w, 0, 0.3);
      } else if (r.lean > 0.05) k.p.tilt.rotation.z += Math.sin(t * 16) * 0.18 * r.lean;
      const m = r.st === 1 ? n : r.st === 2 ? r.got || 0 : 0;
      L.show(m);
      L.position.set(k.x, k.y + 1.42 + (r.st === 1 ? -0.1 : 0), k.z);
      L.rotation.z = 0.05 * Math.sin(t * 7 + r.o) * Math.min(1, m / 4);
      L.rotation.y = k.yaw;
      return true;
    },
    aim: () => ({ p: [0, tall() ? 5.6 : 4.2, tall() ? 11.8 : 9.4], l: [0, tall() ? 1.3 : 1.4, -0.6], fov: 50 }),
  };
  function bearPose(b, t, up, stir, u) {
    // lies flat with its chin on the floor; when it wakes the front end rears up, mouth open, one paw swiping
    const K = b.k || (b.k = Object.fromEntries(b.skeleton ? b.skeleton.bones.map(q => [q.name, q]) : [])),
      br = Math.sin(t * 1.65) * (1 - up),
      set = (n, x = 0, y = 0, z = 0) => K[n]?.rotation.set(x, y, z),
      sw = Math.sin(clamp(u * 1.7) * Math.PI),
      R0 = K.root;
    if (!R0) return;
    R0.position.y = R0.rest.y - 0.56 * (1 - up) + 0.35 * up;
    R0.rotation.set(-0.72 * up + 0.012 * br, 0.16 * stir * Math.sin(t * 25), 0);
    set('hips', 0.55 * up);
    set('neck', 0.34 * (1 - up) + 0.35 * up - 0.12 * stir + 0.02 * br, 0.12 * up * Math.sin(t * 9));
    set('head', 0.12 * (1 - up) + 0.2 * up - 0.1 * stir, 0.08 * stir * Math.sin(t * 30), 0.16 * (1 - up));
    set('jaw', 0.08 + 0.05 * Math.max(0, br) + 0.62 * up * (0.85 + 0.15 * Math.sin(t * 28)));
    for (const [s, n] of [
      [-1, 'R'],
      [1, 'L'],
    ]) {
      const f = up * (n === 'R' ? sw : 0.35);
      set('fu' + n, -1.05 * (1 - up) - 1.5 * f, 0, s * (0.35 * (1 - up) + 0.5 * f - (n === 'R' ? 0.9 * Math.cos(u * 5) * up : 0)));
      set('fl' + n, -0.35 * (1 - up) - 0.3 * up);
      set('fp' + n, 0.2 * (1 - up));
      set('hu' + n, -1.0 * (1 - up) + 0.25 * up, 0, s * 0.42 * (1 - up));
      set('hl' + n, 1.5 * (1 - up));
      set('hp' + n, -0.6 * (1 - up));
    }
    b.scale.set(BIG * (1 + 0.014 * br), BIG * (1 + 0.035 * br), BIG);
  }

  // ======== Paint Panic ===================================================================
  X[PAINT] = {
    roam: true,
    open(n) {
      const S = E.S,
        N = M.PN;
      S.who = new Uint8Array(N * N);
      S.px = new Uint8Array(N * N * 4);
      S.cols = E.Rs.map(r => C(COLORS[E.colour(r.o)]).convertLinearToSRGB());
      S.tex = new T.DataTexture(S.px, N, N);
      S.tex.colorSpace = T.SRGBColorSpace;
      S.tex.magFilter = S.tex.minFilter = T.LinearFilter;
      S.tex.needsUpdate = true;
      S.coat = new T.Mesh(
        new T.PlaneGeometry(E.R * 2, E.R * 2).rotateX(-Math.PI / 2),
        new T.MeshPhysicalMaterial({
          map: S.tex,
          transparent: true,
          depthWrite: false,
          roughness: 0.2,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        }),
      );
      S.coat.receiveShadow = true;
      // soft, wet edges instead of the grid's steps: a small blur, then a clean cut
      S.coat.material.onBeforeCompile = sh => {
        sh.fragmentShader = sh.fragmentShader
          .replace(
            '#include <map_fragment>',
            `vec2 q = vec2(1.4 / ${M.PN}.0);
            vec4 pc = 0.25 * (texture2D(map, vMapUv + q) + texture2D(map, vMapUv - q) + texture2D(map, vMapUv + vec2(q.x, -q.y)) + texture2D(map, vMapUv + vec2(-q.x, q.y)));
            diffuseColor.rgb *= pc.rgb / max(pc.a, 0.01);
            diffuseColor.a = smoothstep(0.38, 0.62, pc.a);`,
          )
          .replace('#include <alphatest_fragment>', 'if (diffuseColor.a < 0.02) discard;');
      };
      add(S.coat, 0, 0.012, 0);
      S.cans = M.cans(E.seed, E.R);
      S.tins = S.cans.map(q => {
        const m = add(P.paintCan(), q.x, -9, q.z);
        return m;
      });
      S.gone = {};
      S.pct = new Array(n).fill(0);
    },
    close() {
      const { tex, coat } = E.S;
      tex.dispose();
      coat.geometry.dispose();
      coat.material.dispose();
    },
    dab(x, z, rad, o) {
      const S = E.S,
        c = S.cols[o],
        r = c.r * 255,
        g = c.g * 255,
        b = c.b * 255,
        n = M.dab(S.who, E.R, x, z, rad, o + 1, w => {
          // the picture runs top to bottom, the grid far to near
          const k = ((M.PN - 1 - ((w / M.PN) | 0)) * M.PN + (w % M.PN)) * 4;
          S.px[k] = r;
          S.px[k + 1] = g;
          S.px[k + 2] = b;
          S.px[k + 3] = 255;
        });
      if (n) S.dirty = 1;
      return n;
    },
    under(r) {
      const N = M.PN,
        k = N / (2 * E.R),
        i = Math.round(r.x * k + N / 2),
        j = Math.round(r.z * k + N / 2);
      return E.S.who[j * N + i] || 0;
    },
    quick(r) {
      const u = this.under(r);
      return !u ? 1 : u === r.o + 1 ? 1.1 : 0.84;
    },
    brain(r) {
      const S = E.S;
      if (!(r.next > E.clock) || Math.hypot(r.tx - r.x, r.tz - r.z) < 0.4) {
        r.next = E.clock + 0.7 + Math.random() * 0.9;
        let bs = -99;
        for (let i = 0; i < 16; i++) {
          const a = Math.random() * 6.283,
            d = Math.sqrt(Math.random()) * (E.R - 0.6),
            x = Math.cos(a) * d,
            z = Math.sin(a) * d,
            far = Math.hypot(x - r.x, z - r.z),
            u = this.under({ x, z }),
            m = this.under({ x: (x + r.x) / 2, z: (z + r.z) / 2 }),
            s = (u === r.o + 1 ? -2 : u ? 0.6 : 1) + (m === r.o + 1 ? -0.8 : 0) - Math.abs(far - 2.4) * 0.35;
          if (s > bs) {
            bs = s;
            r.tx = x;
            r.tz = z;
          }
        }
        S.cans.forEach((q, i) => {
          if (!S.gone[i] && E.clock > q.t - 0.4 && Math.hypot(q.x - r.x, q.z - r.z) < 3.2 * r.skill) {
            r.tx = q.x;
            r.tz = q.z;
          }
        });
      }
      if (Math.random() < 0.004) r.want = 1;
      return go(r, r.tx, r.tz, 0.1).map(v => v * (0.72 + r.skill * 0.2));
    },
    tick(t, dt) {
      const S = E.S,
        T0 = M.MINIS[PAINT].T;
      if (E.clock < 0) return;
      if (E.clock < T0) {
        const L = E.Rs.map((_, i) => E.Rs[(i + ((E.clock * 7) | 0)) % E.Rs.length]);
        for (const r of L) {
          const ox = r.px ?? r.x,
            oz = r.pz ?? r.z,
            n = Math.min(12, Math.max(1, Math.ceil(Math.hypot(r.x - ox, r.z - oz) / 0.25)));
          for (let i = 1; i <= n; i++) this.dab(ox + ((r.x - ox) * i) / n, oz + ((r.z - oz) * i) / n, r.dash > 0 ? 0.68 : 0.5, r.o);
          r.px = r.x;
          r.pz = r.z;
          if (Math.hypot(r.vx, r.vz) > 1.5 && Math.random() < dt * 14)
            puff(
              r.x + rn() * 0.4,
              0.1,
              r.z + rn() * 0.4,
              rn() * 2,
              1.5 + Math.random() * 1.5,
              rn() * 2,
              0.08,
              0.5,
              S.cols[r.o].clone().convertSRGBToLinear(),
              9,
            );
        }
      }
      S.cans.forEach((q, i) => {
        const m = S.tins[i];
        if (S.gone[i] || E.clock < q.t - 1) return;
        if (E.clock > T0) return (m.position.y = -9);
        const u = E.clock - q.t;
        m.position.y = u < 0 ? u * u * 9 : 0.08 * Math.abs(Math.sin(t * 5));
        m.rotation.y = t * 1.5;
        if (u >= 0 && !q.land) {
          q.land = 1;
          snd().thud(5);
        }
        if (u > 0) for (const r of E.Rs) if (drives(r.o) && Math.hypot(r.x - q.x, r.z - q.z) < 0.95) return say('tin', r.o, i);
      });
      if (S.dirty && !(S.up2 > E.clock)) {
        S.up2 = E.clock + 0.045;
        S.dirty = 0;
        S.tex.needsUpdate = true;
      }
      if (!(S.cnt > E.clock)) {
        S.cnt = E.clock + 0.3;
        const c = M.shares(S.who, E.Rs.length, E.R);
        S.own = c;
        const h = S.hAt > E.clock - 1.5 ? S.hs : null;
        E.Rs.forEach((r, i) => (r.score = h?.[i] ?? c[i]));
      }
      E.H.timer(Math.max(0, Math.ceil(T0 - E.clock)), T0);
      if (E.clock > T0 && !S.told) {
        S.told = 1;
        S.cnt = 0;
        E.H.count('TIME!');
        snd().clang();
      }
    },
    frozen: () => E.clock > M.MINIS[PAINT].T,
    ownScore: true, // every phone counts the floor for itself, but shows the host's count, which is the one that decides
    pack: () => E.S.own || [],
    unpack(a) {
      E.S.hs = a;
      E.S.hAt = E.clock;
    },
    happen(k, r, b) {
      if (k === 'shove') {
        const z = E.Rs[b];
        if (z) this.dab(z.x, z.z, 1.05, r.o);
        return false;
      }
      if (k !== 'tin') return false;
      const S = E.S,
        q = S.cans[b];
      if (!q || S.gone[b]) return true;
      S.gone[b] = 1;
      S.tins[b].position.y = -9;
      this.dab(q.x, q.z, 2.05, r.o);
      const c = S.cols[r.o].clone().convertSRGBToLinear();
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * 6.283 + rn();
        this.dab(q.x + Math.cos(a) * 2.3, q.z + Math.sin(a) * 2.3, 0.25 + Math.random() * 0.35, r.o);
      }
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * 6.283,
          v = 2 + Math.random() * 6;
        puff(q.x, 0.5, q.z, Math.cos(a) * v, 2 + Math.random() * 5, Math.sin(a) * v, 0.14 + Math.random() * 0.2, 0.9, c, 10);
      }
      say2('SPLOOSH!', q.x, 2.7, q.z, 2.4);
      snd().splash();
      view.shake = Math.max(view.shake, 0.12);
      if (r.o === E.me) E.H.pop('Paint bomb!');
      if (E.H.gore()) gore(q.x, 0.6, q.z, 20, 0.7);
      return true;
    },
  };
  return X;
}

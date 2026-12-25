// Penguin Party, third box: Cannon Captain, Minecart Mayhem, High Noon, Bumper Tubs and Eel Rope.
// Same arrangement as party2.js: party.js runs them, E is the workbench, every phone moves its own penguin.
import * as T from 'three';
import { view, puff, burst, spray, boom, confetti, splash } from './world.js';
import { wrapAng } from './penguin.js';
import { gore, bones, feathers } from './beasts.js';
import { COLORS } from './config.js';
import * as M from './minis.js';
import * as P from './props.js';
const { CANNON, CART, DUEL, TUBS, EEL } = M;
const rn = () => Math.random() - 0.5,
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  smooth = u => ((u = clamp(u)), u * u * (3 - 2 * u)),
  C = c => new T.Color(c),
  FIRE = ['#ffb21f', '#ff5a1f', '#3a3230'].map(C),
  SPARK = C('#fff2a0'),
  WOOD = C('#b98a55'),
  LINE = (n, i) => i - (n - 1) / 2,
  tall = () => innerWidth < innerHeight;
export const DECK = [0, 1.5, -9.1]; // where the cannon stands on the pirate ship

export function evenMore(E) {
  const { add, say, drives, hand, alive, say2, knocked } = E,
    snd = () => E.H.snd,
    X = {},
    blunder = () => [2.1, 1, 0.4][E.H.lvl()];
  // a ring of splinters, sparks or whatever
  const bits = (n, x, y, z, v, size, life, col) => {
    for (let i = 0; i < n; i++) puff(x + rn() * 0.5, y, z + rn() * 0.5, rn() * v, Math.random() * v * 0.9, rn() * v, size * (0.6 + Math.random() * 0.8), life, Array.isArray(col) ? col[i % col.length] : col);
  };
  const swoop = (r, k, at) => {
    // what ultra violence adds to any knockout
    if (!E.H.gore()) return;
    gore(r.x, 1, r.z, 44, 1);
    bones(r.x, 1, r.z, 5);
    k.bare(true);
  };

  // ======== Cannon Captain ================================================================
  const HALF = M.RAFT / 2;
  X[CANNON] = {
    roam: true,
    float: true,
    home(o, n) {
      const cap = M.captain(E.seed, n);
      if (o === cap) return [0, 0, 0];
      const i = o > cap ? o - 1 : o,
        a = 0.6 + (i / Math.max(1, n - 1)) * 6.283;
      return [Math.cos(a) * 1.7, Math.sin(a) * 1.7, Math.PI];
    },
    open(n) {
      const S = E.S,
        o3 = new T.Object3D();
      S.cap = M.captain(E.seed, n);
      const r = E.Rs[S.cap];
      r.ride = true;
      S.raft = new Uint8Array(M.RAFT ** 2);
      S.shots = [];
      S.falls = [];
      const p = P.plank();
      S.im = new T.InstancedMesh(p.geometry, p.material, M.RAFT ** 2);
      S.im.castShadow = S.im.receiveShadow = true;
      S.im.frustumCulled = false;
      S.o3 = o3;
      add(S.im);
      S.seen = -1;
      S.gun = add(P.cannon(), ...DECK);
      S.gun.scale.setScalar(1.35);
      S.mark = add(P.aimMark(COLORS[E.colour(S.cap)]), 0, 0.03, 0);
      S.kick = 0;
      S.left = n - 1;
      E.H.role(E.me === S.cap ? 'It’s your cannon! Drag to aim, tap to fire.' : `${E.H.name(S.cap)} has the cannon. Watch the shadows!`);
    },
    bound(r) {
      const L = r.o === E.S.cap ? HALF - 0.3 : HALF - 0.2;
      r.x = clamp(r.x, -L, L);
      r.z = clamp(r.z, -L, L);
    },
    step(r, ix, iz, dt) {
      const S = E.S;
      if (r.o !== S.cap) return false;
      const e = 1 - Math.exp(-dt * 10);
      r.vx += (ix * 6.4 - r.vx) * e;
      r.vz += (iz * 6.4 - r.vz) * e;
      r.x += r.vx * dt;
      r.z += r.vz * dt;
      this.bound(r);
      if (r.want && r.cd <= 0 && E.clock < M.MINIS[CANNON].T - 0.2) {
        r.cd = M.reload(E.clock);
        S.nth = (S.nth || 0) + 1;
        say('fire', r.o, S.nth, Math.round(r.x * 100), Math.round(r.z * 100));
      }
      r.want = 0;
      return true;
    },
    happen(k, r, b, x, y, at) {
      if (k !== 'fire') return false;
      const S = E.S;
      S.kick = 1;
      const q = { x: x / 100, z: y / 100, t: Math.min(at, E.clock) + M.FLY, a: Math.min(at, E.clock) };
      q.m = add(P.cannonball(), 0, -9, 0);
      q.shade = add(P.disc('#b01208', 0.5), q.x, 0.03, q.z);
      q.rim = add(P.hoop('#ff3b1f', 0.12, 0.95), q.x, 0.035, q.z);
      S.shots.push(q);
      snd().blast();
      const g = S.gun,
        a = g.rotation.y;
      for (let i = 0; i < 26; i++)
        puff(DECK[0] + Math.sin(a) * 2, DECK[1] + 1.5, DECK[2] + Math.cos(a) * 2, Math.sin(a) * 4 + rn() * 3, 1 + rn() * 2, Math.cos(a) * 5 + rn() * 3, 0.3 + Math.random() * 0.35, 0.9, i < 8 ? FIRE[i % 2] : undefined, -0.4);
      view.shake = Math.max(view.shake, r.o === E.me ? 0.1 : 0.06);
      return true;
    },
    brain(r) {
      const S = E.S;
      if (r.o === S.cap) {
        // pick somebody, lead them a little, and fire once the ring is nearly there
        if (!S.prey || S.prey.out || !(S.preyT > E.clock)) {
          const L = alive().filter(q => q !== r);
          S.prey = L[(Math.random() * L.length) | 0];
          S.preyT = E.clock + 1.6 + Math.random() * 1.5;
          S.off = [rn() * 1.5 * blunder(), rn() * 1.5 * blunder()];
        }
        const q = S.prey;
        if (!q) return [0, 0];
        const tx = clamp(q.x + q.vx * 0.55 + S.off[0], -2.7, 2.7),
          tz = clamp(q.z + q.vz * 0.55 + S.off[1], -2.7, 2.7),
          dx = tx - r.x,
          dz = tz - r.z,
          d = Math.hypot(dx, dz);
        if (d < 0.5 && r.cd <= 0 && Math.random() < 0.12) {
          r.want = 1;
          S.off = [rn() * 1.7 * blunder(), rn() * 1.7 * blunder()];
        }
        return d < 0.1 ? [0, 0] : [(dx / d) * Math.min(0.75, d), (dz / d) * Math.min(0.75, d)];
      }
      if (r.nextB > E.clock) return r.iv;
      r.nextB = E.clock + 0.12 + Math.random() * 0.16 * blunder();
      let best = [0, 0],
        bs = -1e9;
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7854,
          s = i < 8 ? 1 : 0,
          dx = Math.cos(a) * s,
          dz = Math.sin(a) * s;
        let v = Math.random() * 1.2 * blunder();
        for (const d of [0.55, 1.05]) {
          const c = M.cellOf(r.x + dx * d, r.z + dz * d);
          if (c < 0) v -= 3;
          else if (S.raft[c] === 2) v -= d < 0.8 ? 60 : 12;
          else if (S.raft[c]) v -= 0.6;
        }
        const x = r.x + dx * 1.3,
          z = r.z + dz * 1.3;
        for (const q of S.shots) if (!q.hit) v -= Math.max(0, 2 - Math.hypot(q.x - x, q.z - z)) * 12 * clamp((E.clock - q.a - 0.12 * blunder()) * 6);
        v -= Math.hypot(x, z) * 0.35;
        for (const q of alive()) if (q !== r && q.o !== S.cap) v -= Math.max(0, 1.1 - Math.hypot(q.x - x, q.z - z));
        if (v > bs) {
          bs = v;
          best = [dx, dz];
        }
      }
      if (Math.random() < 0.012) r.want = 1;
      return (r.iv = best);
    },
    wreck(c, x, z) {
      const S = E.S,
        [cx, cz] = M.cellAt(c);
      S.seen = -1;
      const m = P.plank();
      add(m, cx, 0, cz);
      m.v = [(cx - x) * 2 + rn() * 2, 4 + Math.random() * 2, (cz - z) * 2 + rn() * 2, rn() * 12, rn() * 12];
      S.falls.push(m);
    },
    land(q) {
      const S = E.S;
      q.hit = 1;
      const on = M.cellOf(q.x, q.z),
        solid = on >= 0 && S.raft[on] < 2,
        gone = M.smash(S.raft, q.x, q.z);
      S.seen = -1;
      gone.forEach(c => this.wreck(c, q.x, q.z));
      if (solid) {
        say2(['BOOM!', 'KRAK!', 'KABLAM!'][S.shots.length % 3], clamp(q.x, -1.8, 1.8), 2.2, q.z, 2);
        boom(q.x, q.z, 1.9, '#ffd23f');
        snd().crack();
        snd().thud(9);
        bits(26, q.x, 0.2, q.z, 9, 0.13, 0.8, WOOD);
      } else {
        splash(q.x, q.z);
        snd().splash();
      }
      view.shake = Math.max(view.shake, 0.16);
      for (const r of alive()) {
        if (r.o === S.cap || !drives(r.o)) continue;
        const dx = r.x - q.x,
          dz = r.z - q.z,
          d = Math.hypot(dx, dz) || 0.1;
        if (d < 0.8) {
          r.hot = 1;
          knocked(r, E.clock);
        } else if (d < 2) {
          r.vx += (dx / d) * 6.5 * (2.1 - d);
          r.vz += (dz / d) * 6.5 * (2.1 - d);
          r.stun = Math.max(r.stun, 0.22);
        }
      }
    },
    tick(t, dt) {
      const S = E.S,
        T0 = M.MINIS[CANNON].T;
      if (E.clock < 0) return;
      for (const q of S.shots) if (!q.hit && E.clock >= q.t) this.land(q);
      for (const r of alive()) {
        if (r.o === S.cap || !drives(r.o)) continue;
        const c = M.cellOf(r.x, r.z);
        r.over = c < 0 || S.raft[c] === 2 ? (r.over || 0) + dt : 0;
        if (r.over > 0.1 && r.dash <= 0) knocked(r, E.clock);
      }
      E.H.timer(Math.max(0, Math.ceil(T0 - E.clock)), T0);
      if (E.clock > T0 && !S.told) {
        S.told = 1;
        if (alive().length > 1) E.H.count('SAFE!');
      }
    },
    pack: () => {
      let a = 0,
        b = 0;
      E.S.raft.forEach((v, i) => {
        if (v === 2) i < 18 ? (a |= 1 << i) : (b |= 1 << (i - 18));
      });
      return [a, b];
    },
    unpack(h) {
      const S = E.S;
      if (h.length < 2) return;
      S.raft.forEach((v, i) => {
        if (v !== 2 && (h[i < 18 ? 0 : 1] >> (i % 18)) & 1) {
          S.raft[i] = 2;
          this.wreck(i, ...M.cellAt(i));
        }
      });
    },
    paint(t, dt) {
      const S = E.S,
        cap = E.Rs[S.cap];
      // planks bob; cracked ones sag and shiver
      const o = S.o3;
      for (let i = 0; i < S.raft.length; i++) {
        const [x, z] = M.cellAt(i),
          v = S.raft[i];
        o.position.set(x, v === 2 ? -40 : 0.02 * Math.sin(t * 1.6 + x * 0.7 + z * 0.5) - (v ? 0.06 + 0.02 * Math.sin(t * 19 + i) : 0), z);
        o.rotation.set(v === 1 ? 0.07 : 0, i % 2 ? 0 : Math.PI, v === 1 ? 0.09 : 0);
        o.updateMatrix();
        S.im.setMatrixAt(i, o.matrix);
      }
      S.im.instanceMatrix.needsUpdate = true;
      if (S.seen < 0) {
        S.seen = 1;
        S.raft.forEach((v, i) => S.im.setColorAt(i, v ? CRACK : i % 2 ? PALE : WHITE));
        S.im.instanceColor.needsUpdate = true;
      }
      S.falls = S.falls.filter(m => {
        m.v[1] -= 12 * dt;
        m.position.x += m.v[0] * dt;
        m.position.y += m.v[1] * dt;
        m.position.z += m.v[2] * dt;
        m.rotation.x += m.v[3] * dt;
        m.rotation.z += m.v[4] * dt;
        if (m.position.y > -0.9) return true;
        m.parent?.remove(m);
        return false;
      });
      const dx = cap.x - DECK[0],
        dz = cap.z - DECK[2];
      S.gun.rotation.y += wrapAng(Math.atan2(dx, dz) - S.gun.rotation.y) * Math.min(1, dt * 14);
      S.kick = Math.max(0, S.kick - dt * 3.4);
      S.gun.up.rotation.x = -0.38 - 0.03 * (cap.z + 3) - 0.3 * S.kick;
      S.gun.position.z = DECK[2] - 0.45 * S.kick * S.kick;
      const mine = E.me === S.cap,
        ready = cap.cd <= 0;
      S.mark.visible = E.clock > -2 && !S.told;
      S.mark.position.set(cap.x, 0.07, cap.z);
      S.mark.scale.setScalar((mine ? 0.85 : 0.5) * (ready ? 1 + 0.05 * Math.sin(t * 9) : 0.8));
      S.mark.rotation.y = t * (ready ? 0.8 : 3);
      S.mark.children.forEach(m => (m.material.opacity = mine ? (ready ? 0.95 : 0.4) : 0.5));
      for (const q of S.shots) {
        if (q.done) continue;
        const u = clamp(1 - (q.t - E.clock) / M.FLY),
          x0 = DECK[0] + Math.sin(S.gun.rotation.y) * 1.6,
          y0 = DECK[1] + 1.6,
          z0 = DECK[2] + 1.6;
        q.m.position.set(x0 + (q.x - x0) * u, y0 + (0.2 - y0) * u + Math.sin(u * Math.PI) * 3, z0 + (q.z - z0) * u);
        q.m.rotation.x += dt * 12;
        if (Math.random() < dt * 40) puff(q.m.position.x, q.m.position.y, q.m.position.z, 0, 0.3, 0, 0.16, 0.5, FIRE[2], -0.2);
        q.shade.scale.setScalar(0.25 + 0.6 * u);
        q.shade.material.opacity = 0.2 + 0.45 * u;
        q.rim.scale.setScalar(0.85 + 0.5 * (1 - u));
        if (q.hit) {
          q.done = 1;
          for (const m of [q.m, q.shade, q.rim]) m.parent?.remove(m);
          q.rim.geometry.dispose();
          q.rim.material.dispose();
          q.shade.material.dispose();
        }
      }
    },
    pose(r, k) {
      if (r.o !== E.S.cap) return false;
      const a = E.S.gun.rotation.y;
      k.x = DECK[0] - Math.cos(a) * 1.35 - Math.sin(a) * 0.5;
      k.z = DECK[2] + Math.sin(a) * 1.35 - Math.cos(a) * 0.5;
      k.y = DECK[1];
      k.yaw = a;
      return true;
    },
    sat(r, k, t) {
      if (r.o !== E.S.cap) return;
      const u = E.S.kick;
      k.p.fl[1].rotation.set(-0.6, 0, 1.2 + 0.9 * u);
      k.p.fl[0].rotation.set(-1.7 * u, 0, -0.4);
      k.feel(u > 0.1 ? 'smug' : 'angry', 0.2);
    },
    knock(r, k, g, mineOut) {
      const S = E.S;
      S.left--;
      k.feel('shock', 4);
      if (r.hot) {
        r.fate = 'sky';
        snd().fall(0.8);
        feathers(r.x, 1, r.z, 18);
        swoop(r, k);
        if (!g) k.effect('coal');
      } else r.fate = 'sea';
      view.shake = Math.max(view.shake, mineOut ? 0.28 : 0.14);
      E.pens[S.cap]?.feel('happy', 1);
      if (S.cap === E.me) E.H.pop(S.left > 0 ? `Got one! ${S.left} to go` : 'Sunk the lot!');
      E.H.tell('cannon', S.cap, r.o);
    },
    bench: (i, n) => [LINE(n, i) * 1.05, -0.2, -4.6],
    aim: () => (tall() ? { p: [0, 10.2, 9.9], l: [0, 0.6, -2.9], fov: 53 } : { p: [0, 8.6, 9.6], l: [0, 0.4, -2.6], fov: 50 }),
  };
  const WHITE = C('#ffffff'),
    PALE = C('#e6d6c0'),
    CRACK = C('#8a6a55');

  // ======== Minecart Mayhem ===============================================================
  const GAPW = 1.35,
    JUMP = 0.6;
  // The move a cart is making travels inside r.mv: 0 upright, 1 jump, 2 duck, 3 left, 4 right.
  const make = (r, m) => {
    r.mv = (((r.mv >> 3) + 1) % 120) * 8 + m;
    X[CART].moved(r, r.mv);
  };
  X[CART] = {
    roam: true,
    lane: (o, n) => {
      // mine goes down the middle on my own phone
      const me = Math.max(0, E.me),
        i = (o - me + n) % n;
      return (i % 2 ? 1 : -1) * Math.ceil(i / 2) * GAPW;
    },
    home(o, n) {
      return [this.lane(o, n), 0, Math.PI];
    },
    open(n) {
      const S = E.S;
      S.L = M.track(E.seed);
      S.snacks = M.snacks(E.seed, S.L);
      S.road = new T.Group();
      add(S.road);
      S.lanes = E.Rs.map((_, o) => this.lane(o, n));
      S.gaps = S.L.filter(q => q.k === M.GAP).map(q => q.s);
      S.cards = [];
      for (const q of S.L) {
        const m = P.hazard(q.k, S.lanes, GAPW);
        m.position.z = -q.s;
        S.road.add(m);
        q.m = m;
        const a = P.arrow([0, 1, 3, 2][q.k]);
        a.position.set(0, q.k === M.GAP ? 1.5 : 3.05, -q.s);
        a.scale.setScalar(0.95);
        S.road.add(a);
        q.a = a;
      }
      for (const g of S.snacks) {
        // on my own track only: everybody sees their own
        const f = P.lowFish(1);
        f.position.set([0, 0, 0, -0.62, 0.62][g.m], g.m === 1 ? 2.5 : 1.25, -g.s);
        f.scale.setScalar(0.62);
        S.road.add(f);
        g.f = f;
      }
      const end = P.finishGate(S.lanes, GAPW);
      end.position.z = -M.TRACK;
      S.road.add(end);
      S.rails = P.rails(S.lanes);
      add(S.rails);
      for (const r of E.Rs) {
        r.ride = true;
        r.v = 0;
        r.oi = 0;
        r.act = 0;
        r.actT = -9;
        r.cart = add(P.cart(COLORS[E.colour(r.o)]), S.lanes[r.o], 0, 0);
      }
    },
    moved(r, mv) {
      const m = mv & 7;
      r.act = m;
      r.actT = E.clock;
      if (m === 1) {
        E.pens[r.o].sv += 5;
        if (r.o === E.me) snd().whiff();
      } else if (m && r.o === E.me) snd().tick();
    },
    tap(r) {
      this.swipe(r, 1);
    },
    // a swipe, the moment the thumb makes it: 1 up, 2 down, 3 left, 4 right
    swipe(r, m) {
      r.req = m;
      r.reqT = E.clock;
    },
    step(r, ix, iz, dt) {
      const S = E.S,
        L = S.L,
        age = E.clock - r.actT,
        air = r.act === 1 && age < JUMP;
      if (hand(r)) {
        if (r.want) this.swipe(r, 1);
        r.want = 0;
        const held = E.inp.hold || Math.abs(ix) + Math.abs(iz) > 0.05;
        // in the air a lean waits for the landing; a duck slams the cart back down at once
        if (r.req && (!air || (r.req === 2 && age > 0.12))) {
          if (E.clock - r.reqT < 0.4) make(r, r.req);
          r.req = 0;
        }
        r.held = r.act > 1 && held;
        if (r.act > 1 && !held && E.clock - r.actT > 0.55) make(r, 0);
      } else {
        const q = L[r.oi];
        r.held = false;
        if (q) {
          const eta = (q.s - r.z) / Math.max(3, r.v);
          if (r.planned !== r.oi && eta < 0.6) {
            r.planned = r.oi;
            const bad = Math.random() < (0.17 - r.skill * 0.06) * blunder();
            r.do = bad ? (Math.random() < 0.6 ? 0 : 1 + ((Math.random() * 4) | 0)) : M.NEED[q.k];
            r.doAt = q.k === M.GAP ? 0.18 + Math.random() * 0.24 : 0.2 + Math.random() * 0.25;
          }
          if (r.planned === r.oi && r.do && eta < r.doAt && !air) {
            make(r, r.do);
            r.do = 0;
          }
        }
        if (r.act > 1 && E.clock - r.actT > 0.6) make(r, 0);
      }
      const lead = Math.max(...E.Rs.map(q => q.z)),
        top = M.cartTop(r.z) * (1 + 0.1 * clamp((lead - r.z - 4) / 26));
      r.slow = Math.max(0, (r.slow || 0) - dt);
      r.v += ((r.slow > 0 ? 1.4 : top + (r.boost || 0)) - r.v) * (1 - Math.exp(-dt * (r.v > top ? 1.4 : 1.9)));
      r.boost = Math.max(0, (r.boost || 0) - dt * 2.4);
      r.vx = 0;
      r.vz = r.v;
      r.z += r.v * dt;
      r.x = S.lanes[r.o];
      const g = S.snacks[r.si || 0];
      if (g && r.z >= g.s) {
        r.si = (r.si || 0) + 1;
        const a = r.act === 1 && E.clock - r.actT >= JUMP ? 0 : r.act;
        if (hand(r) ? a === g.m : Math.random() < 0.35 * r.skill) {
          r.boost = Math.min(4, (r.boost || 0) + 1.7);
          if (r.o === E.me) {
            g.got = 1;
            snd().pick();
            E.H.pop('Fish! Boost!');
            burst(0, g.m === 1 ? 2.4 : 1.3, 0, 10, 4);
          }
        }
      }
      const q = L[r.oi];
      if (q && r.z >= q.s) {
        r.oi++;
        const a2 = E.clock - r.actT;
        if (M.cleared(q.k, r.act, a2, r.held)) {
          const neat = a2 < 0.3;
          if (neat) r.boost = 2.6;
          r.run = (r.run || 0) + 1;
          if (r.o === E.me) {
            if (neat) {
              E.H.pop(r.run % 5 === 0 ? `${r.run} in a row!` : 'Perfect! Boost!');
              snd().pick();
            } else snd().fish(Math.min(12, r.run));
          }
        } else {
          r.run = 0;
          r.v = 1.5;
          r.slow = 0.75;
          r.boost = 0;
          say('crash', r.o, r.oi - 1);
        }
      }
      r.score = Math.min(999, Math.round((r.z / M.TRACK) * 1000));
      if (r.z >= M.TRACK) knocked(r, E.clock);
      return true;
    },
    brain: () => [0, 0],
    happen(k, r, b) {
      if (k !== 'crash') return false;
      const q = E.S.L[b],
        p = E.pens[r.o],
        mine = r.o === E.me;
      if (!q) return true;
      r.oops = { t: 0, k: q.k };
      p.bonk(9);
      p.feel('shock', 1);
      p.dizzy = 1.2;
      say2(q.k === M.GAP ? 'SIZZLE!' : ['BONK!', 'CLONK!', 'THWACK!'][r.o % 3], p.x, 2.9, p.z, mine ? 2 : 1.4);
      q.k === M.GAP ? snd().rumble(1) : snd().clang();
      snd().thud(8);
      if (mine) {
        view.shake = 0.24;
        E.H.tag(r.o, 1);
        E.H.tell('cart', -1, r.o);
      }
      if (q.k === M.GAP) {
        bits(26, p.x, -0.4, p.z, 6, 0.24, 0.8, FIRE);
        p.effect('coal');
        r.sooty = 1.7;
      } else feathers(p.x, 1.3, p.z, 12);
      if (E.H.gore()) {
        gore(p.x, 1.4, p.z, 34, 0.9);
        bones(p.x, 1.4, p.z, 3);
        p.bare(true);
        r.sooty = 1.7;
      }
      return true;
    },
    tick() {
      if (E.clock < 0) return;
      const m = E.Rs[E.me],
        T0 = M.MINIS[CART].T,
        order = [...E.Rs].sort((a, b) => (a.out || 1e4) - (b.out || 1e4) || b.z - a.z);
      E.H.timer(m ? Math.max(0, Math.ceil(M.TRACK - m.z)) : Math.max(0, Math.ceil(T0 - E.clock)), m ? M.TRACK : T0, m ? 'm' : '');
      if (m && !m.out) {
        const at = order.indexOf(m);
        if (at !== E.S.at) {
          if (E.S.at !== undefined && at === 0 && E.clock > 4) E.H.pop('You’re in front!');
          E.S.at = at;
        }
      }
    },
    paint(t, dt) {
      const S = E.S,
        m = E.Rs[E.me] || [...E.Rs].sort((a, b) => b.z - a.z)[0],
        at = Math.min(m.z, M.TRACK + 6);
      S.cam = at;
      S.road.position.z = at;
      S.rails.roll(at, S.gaps);
      // only the next hazard has an arrow, right in front of you; it goes green once you have done as it says
      const next = S.L.find(q => q.s > at + 0.3);
      for (const q of S.L) {
        const d = q.s - at;
        q.m.visible = d < 62 && d > -7;
        q.a.visible = q === next && d < 26;
        if (q.a.visible) {
          const need = M.NEED[q.k],
            ok = E.Rs[E.me] && m.act === need && (need !== 1 || E.clock - m.actT < JUMP),
            u = clamp(1 - d / 26);
          q.a.position.set(0, 2.9 + 0.1 * Math.sin(t * 10), -at - Math.max(3.4, d));
          q.a.scale.setScalar((0.8 + 0.12 * Math.sin(t * 10)) * (1.25 - 0.45 * u) * (ok ? 1.15 : 1));
          q.a.tint(ok);
        }
        q.m.sway?.(t);
      }
      for (const g of S.snacks) {
        const d = g.s - at;
        g.f.visible = !g.got && d < 40 && d > -1;
        g.f.rotation.y = t * 3 + g.s;
      }
    },
    draw(r, k, t, dt) {
      const S = E.S,
        age = E.clock - r.actT,
        z = -(r.z - (S.cam || 0)),
        jump = r.act === 1 && age < JUMP ? Math.sin((age / JUMP) * Math.PI) : 0;
      r.ln = (r.ln || 0) + ((r.act === 3 ? 1 : r.act === 4 ? -1 : 0) - (r.ln || 0)) * (1 - Math.exp(-dt * 16));
      r.dk = (r.dk || 0) + ((r.act === 2 ? 1 : 0) - (r.dk || 0)) * (1 - Math.exp(-dt * 18));
      let y = jump * 1.15,
        roll = r.ln * 0.42,
        pitch = -0.28 * jump * Math.cos((age / JUMP) * Math.PI);
      if (r.oops) {
        const q = r.oops;
        q.t += dt;
        const u = q.t / 0.85;
        if (u >= 1) r.oops = null;
        else if (q.k === M.GAP) {
          y = -1.1 * Math.sin(u * Math.PI);
          roll += Math.sin(u * 14) * 0.3;
        } else pitch += -0.5 * Math.sin(u * Math.PI) + 0.1 * Math.sin(u * 40);
      }
      if (r.sooty > 0) {
        r.sooty -= dt;
        if (r.sooty <= 0) {
          k.effect('');
          k.bare(false);
        } else if (Math.random() < dt * 24) puff(k.x + rn() * 0.4, k.y + 1.2, k.z, rn(), 1.4, 2, 0.2, 0.7, FIRE[2], -0.5);
      }
      const c = r.cart,
        far = z < -44 || z > 9;
      c.visible = !far;
      r.x = S.lanes[r.o]; // every phone lays the tracks out its own way round, with its own player in the middle
      c.position.set(r.x, y, z);
      c.body.rotation.set(pitch, 0, roll);
      c.body.position.y = 0.02 * Math.abs(Math.sin(r.z * 2.6));
      r.whl = (r.whl || 0) + (r.v || r.vz) * dt * 5;
      c.wheels.forEach(w => {
        w.rotation.x = -r.whl;
        w.visible = true;
      });
      if (!far && !jump && (r.vz > 6 || r.v > 6) && Math.random() < dt * (r.ln * r.ln > 0.3 ? 60 : 9)) puff(r.x + (r.ln > 0 ? -0.4 : 0.4), 0.12, z + 0.3, rn() * 2, 1 + Math.random() * 2, 5, 0.05, 0.35, SPARK, 7);
      k.x = r.x - Math.sin(roll) * 0.75;
      k.z = z + 0.05;
      k.y = y + 0.34 - 0.62 * r.dk;
      k.yaw = k.face = Math.PI;
      k.scared = 0;
      k.pose(t, dt);
      k.p.tilt.rotation.z -= roll * 1.5; // it faces away from us, so its left is ours
      k.p.tilt.rotation.x += pitch + 0.5 * r.dk;
      if (jump) {
        k.p.fl[0].rotation.z = -2.3;
        k.p.fl[1].rotation.z = 2.3;
      }
      if (far !== !!r.hid) {
        r.hid = far;
        k.show(!far);
      }
      return true;
    },
    knock(r, k, g, mineOut) {
      r.fate = 'goal';
      r.v = M.cartTop(M.TRACK);
      k.effect('');
      k.bare(false);
      r.act = 0;
      if (mineOut) {
        E.H.count(['1st!', '2nd!', '3rd!', '4th!', '5th!', '6th!'][E.Rs.filter(q => q.out && q !== r && q.out < r.out).length] || 'Done!');
        snd().win();
        burst(k.x, 2, k.z, 40, 6);
      } else E.H.feed(E.H.name(r.o) + ' made it out');
    },
    fate(r, k, t, dt) {
      // rolls on past the gate and stops
      r.v = Math.max(0, (r.v || 0) - dt * 9);
      r.z += r.v * dt;
      r.vz = 0;
      this.draw(r, k, t, dt);
      k.yaw = k.face = Math.PI;
      if (r.t > 0.4) {
        k.p.fl[0].rotation.z = -2.4 + 0.3 * Math.sin(t * 16);
        k.p.fl[1].rotation.z = 2.4 - 0.3 * Math.sin(t * 16);
      }
    },
    aim() {
      const m = E.Rs[E.me],
        l = m ? m.ln || 0 : 0,
        b = m ? clamp((m.boost || 0) / 3) : 0;
      E.S.fv = (E.S.fv || 0) + (b - (E.S.fv || 0)) * 0.08;
      return tall() ? { p: [-l * 0.25, 5.3, 7.3], l: [-l * 0.4, 0.8, -5.5], fov: 62 + 9 * E.S.fv } : { p: [-l * 0.25, 3.7, 6], l: [-l * 0.5, 1, -6], fov: 54 };
    },
  };

  // ======== High Noon =====================================================================
  // Red sign: wait. Green sign: slap. The slowest loses a heart, and so does anybody who slaps on red.
  X[DUEL] = {
    home: (o, n) => [LINE(n, o) * (tall() ? 0.86 : 1.3), 2 + (o % 2) * 0.4, 0],
    open(n) {
      const S = E.S;
      S.N = M.noons(E.seed);
      S.ri = 0;
      S.shots = S.N.map(() => ({}));
      S.air = [];
      S.plan = {};
      S.rod = E.Rs.map(() => add(P.trout(), 0, -9, 0));
      S.sign = add(P.signal(), 0, 4.15, -0.4);
      S.chick = add(P.chick(), 0, -9, 1);
      S.chick.scale.setScalar(2.2);
      for (const r of E.Rs) {
        r.hp = M.hearts(n);
        r.tag = add(P.tag(), 0, -9, 0);
      }
    },
    in: () => alive().map(r => r.o),
    tap(r) {
      const S = E.S,
        q = S.N[S.ri];
      if (!q || r.out || E.clock < q.a + 0.35 || E.clock > q.bell + M.DRAW || S.shots[S.ri][r.o] !== undefined || (S.done ?? -1) >= S.ri) return;
      say('draw', r.o, S.ri, E.clock < q.bell ? -1 : Math.max(1, Math.round((E.clock - q.bell) * 1000)));
    },
    happen(k, r, b, x) {
      if (k !== 'draw') return false;
      const S = E.S,
        q = S.shots[b],
        p = E.pens[r.o];
      if (!q || q[r.o] !== undefined || (S.done ?? -1) >= b) return true;
      q[r.o] = x;
      r.swing = 0.0001;
      if (x < 0) {
        this.whack(r);
        r.note = ['Too soon!', '#ff5a4a'];
        if (r.o === E.me) E.H.warn('That was red! Wait for green.');
        E.H.tell('early', -1, r.o);
      } else {
        snd().whiff();
        r.note = [(x / 1000).toFixed(2) + ' s', '#ffffff'];
      }
      return true;
    },
    whack(r) {
      const p = E.pens[r.o];
      r.smack = { t: 0, d: r.o % 2 ? 1 : -1 };
      snd().thud(9);
      snd().splash();
      p.bonk(10);
      p.feel('ko', 1.4);
      p.dizzy = 1.6;
      bits(16, p.x, 1.1, p.z, 6, 0.09, 0.6, WATERY);
      feathers(p.x, 1.1, p.z, 10);
      view.shake = Math.max(view.shake, r.o === E.me ? 0.26 : 0.1);
      if (r.o === E.me) E.H.tag(r.o, 1);
      if (E.H.gore()) {
        gore(p.x, 1.1, p.z, 40, 1);
        bones(p.x, 1.1, p.z, 4);
        p.bare(true);
      }
    },
    settle(i) {
      const S = E.S,
        res = M.slaps(S.shots[i], this.in());
      S.done = i;
      S.hitAt = E.clock;
      S.res = res;
      const w = res.best >= 0 ? E.pens[res.best] : null,
        mine = E.me;
      if (w) {
        E.Rs[res.best].swing = 0.0001;
        E.Rs[res.best].note = [(S.shots[i][res.best] / 1000).toFixed(2) + ' s', '#7dff5a'];
        w.feel('smug', 2);
        burst(w.x, 2, w.z, 14, 4);
      }
      for (const o of res.hit) {
        const r = E.Rs[o];
        r.lost = E.clock;
        if (res.early) continue; // has already slapped itself
        r.note = [S.shots[i][o] === undefined ? 'Asleep!' : (S.shots[i][o] / 1000).toFixed(2) + ' s', '#ff5a4a'];
        if (!w || w === E.pens[o]) {
          this.whack(r);
          continue;
        }
        const f = add(P.trout(), w.x, 1.2, w.z);
        S.air.push({ m: f, t: 0, x0: w.x, z0: w.z, to: E.pens[o], r });
      }
      if (!res.early && res.hit.length && w && res.hit[0] !== res.best) E.H.tell('slap', res.best, res.hit[0]);
      if (res.hit.includes(mine)) {
        const left = E.Rs[mine].hp - 1;
        if (!res.early) E.H.pop(left > 0 ? `Slowest! ${left} heart${left > 1 ? 's' : ''} left` : 'Slowest! You’re out');
      } else if (res.best === mine) E.H.pop('Fastest!');
      else if (mine >= 0 && !E.Rs[mine].out) E.H.pop('Safe!');
    },
    pack: () => [E.S.done ?? -1, ...E.Rs.map(r => r.hp)],
    unpack(h) {
      // the host's hearts are the ones that count
      if (h[0] === (E.S.done ?? -1) && E.S.paid === h[0]) E.Rs.forEach((r, i) => h[i + 1] >= 0 && h[i + 1] <= 3 && (r.hp = h[i + 1]));
    },
    tick(t, dt) {
      const S = E.S,
        q = S.N[S.ri];
      S.ring = 0;
      S.lamp = 0; // 0 off, 1 red, 2 green
      if (E.clock < 0 || !q) return;
      const D = S.done ?? -1;
      if (S.said !== S.ri && E.clock > q.a) {
        S.said = S.ri;
        snd().tick();
        E.H.pop(S.ri ? (alive().length === 2 ? 'Final two!' : `Round ${S.ri + 1}`) : 'Wait for green…');
      }
      if (D < S.ri) S.lamp = E.clock < q.a ? 0 : E.clock < q.bell ? 1 : 2;
      for (const f of q.tricks) {
        const u = E.clock - f[0];
        if (u >= 0 && !f.did) {
          f.did = 1;
          [() => snd().boing(), () => snd().beast(2), () => snd().thud(7)][f[1]]();
          if (f[1] === 2) view.shake = Math.max(view.shake, 0.12);
          for (const r of alive()) if (drives(r.o) && !hand(r) && Math.random() < 0.1 * blunder()) S.plan[S.ri + '.' + r.o] = E.clock + 0.25 + Math.random() * 0.2;
        }
        S.trick = u >= 0 && u < 0.9 ? [f[1], u] : S.trick && S.trick[1] < 0.9 && u < 0.9 ? S.trick : null;
      }
      if (E.clock >= q.bell && S.rang !== S.ri && D < S.ri) {
        S.rang = S.ri;
        S.trick = null;
        E.H.count('SLAP!');
        snd().clang();
        snd().go();
        view.shake = Math.max(view.shake, 0.08);
      }
      if (E.clock >= q.bell) S.ring = Math.max(0, 1 - (E.clock - q.bell) / 1.6);
      for (const r of alive()) {
        if (!drives(r.o) || hand(r) || S.shots[S.ri][r.o] !== undefined) continue;
        const id = S.ri + '.' + r.o;
        if (E.clock >= q.bell && !(S.plan[id] >= q.bell)) S.plan[id] = q.bell + (0.27 + Math.random() * 0.42) * (0.75 + 0.25 * blunder()) * (1.25 - 0.3 * r.skill);
        if (S.plan[id] && E.clock >= S.plan[id]) this.tap(r);
      }
      const L = alive(),
        early = L.some(r => S.shots[S.ri][r.o] < 0),
        all = L.every(r => S.shots[S.ri][r.o] !== undefined);
      if ((all || early) && !q.all) q.all = E.clock + (early ? 0.5 : 0.25);
      if (D < S.ri && ((q.all && E.clock > q.all) || E.clock > q.bell + M.DRAW + 0.15)) {
        this.settle(S.ri);
        q.end = Math.min(q.end, E.clock + M.SHOW);
      }
      // the heart goes once everybody has seen the slap
      if (S.hitAt && E.clock > S.hitAt + 0.95 && S.paid !== S.done) {
        S.paid = S.done;
        for (const o of S.res.hit) {
          const r = E.Rs[o];
          r.hp = Math.max(0, r.hp - 1);
          if (!r.hp && drives(o)) knocked(r, E.clock);
          else snd().crack();
        }
      }
      if (E.clock >= q.end && S.paid === S.ri && alive().length > 1) {
        // whatever is left of the plan moves up, so nobody waits about
        const next = S.N[S.ri + 1];
        if (next) {
          const d = next.a - q.end;
          for (let i = S.ri + 1; i < S.N.length; i++) {
            const n = S.N[i];
            n.a -= d;
            n.bell -= d;
            n.end -= d;
            n.tricks.forEach(f => (f[0] -= d));
          }
        }
        S.ri++;
        for (const r of E.Rs) {
          r.smack = null;
          r.swing = 0;
          r.note = null;
          if (!r.out) {
            E.pens[r.o].bare(false);
            E.pens[r.o].spin = 0;
          }
        }
      }
    },
    paint(t, dt) {
      const S = E.S;
      S.sign.show(S.lamp || 0);
      const k = S.trick;
      S.sign.rotation.z = (S.lamp === 2 ? 0.04 * Math.sin(t * 40) * S.ring : 0.015 * Math.sin(t * 1.3)) + (k?.[0] === 2 ? 0.22 * Math.sin(k[1] * 26) * (1 - k[1] / 0.9) : 0);
      S.sign.scale.setScalar(S.lamp === 2 ? 1 + 0.2 * S.ring : 1);
      S.chick.position.set(-1.4, k && k[0] !== 2 ? -0.9 + 1.5 * Math.sin((k[1] / 0.9) * Math.PI) : -9, 0.7);
      S.air = S.air.filter(q => {
        q.t += dt;
        const u = q.t / 0.3;
        q.m.position.set(q.x0 + (q.to.x - q.x0) * u, 1.25 + Math.sin(u * Math.PI) * 0.8, q.z0 + (q.to.z - q.z0) * u + 0.5 * Math.sin(u * Math.PI));
        q.m.rotation.x += dt * 26;
        if (u < 1) return true;
        q.m.parent?.remove(q.m);
        this.whack(q.r);
        say2(['SPLAT!', 'WHAP!', 'THWACK!'][q.r.o % 3], clamp(q.to.x, -1.6, 1.6), 3, q.to.z, 1.9);
        return false;
      });
      for (const r of E.Rs) {
        const p = E.pens[r.o];
        r.tag.visible = !r.out;
        r.tag.position.set(p.x, 2.0 + (r.o % 2) * 0.12, p.z + 0.1);
        r.tag.set(r.note?.[0] ?? '', r.note?.[1] ?? '', r.hp, r.lost && E.clock - r.lost < 1.6 && Math.sin(t * 24) > 0);
      }
    },
    draw(r, k, t, dt) {
      if (r.fate) return false;
      const S = E.S,
        q = S.N[S.ri],
        tense = S.lamp === 1;
      k.x = r.hx;
      k.z = r.hz;
      k.y = 0;
      k.face = 0;
      k.scared = 0;
      const s = r.smack,
        n = r.o - (E.Rs.length - 1) / 2;
      k.yaw += wrapAng((tense ? -n * 0.16 : 0) - k.yaw) * Math.min(1, dt * 8);
      if (tense && !(k.mindT > 0)) k.feel('angry', 0.2);
      if (s) {
        s.t += dt;
        const u = clamp(s.t / 0.5);
        k.spin = -u * 6.283 * (u < 1 ? 1 : 0);
        k.y = Math.sin(u * Math.PI) * 1.1;
        k.x += s.d * 0.12 * Math.sin(u * Math.PI);
      } else k.spin = 0;
      k.pose(t, dt);
      if (s && s.t > 0.5) k.p.tilt.rotation.x -= 1.35 * smooth((s.t - 0.5) / 0.12) * (1 - smooth((s.t - 1.7) / 0.35));
      // the fish hangs from one flipper, twitching, until it is swung
      if (r.swing) r.swing += dt;
      const w = r.swing ? Math.sin(clamp(r.swing / 0.3) * Math.PI) : 0,
        itch = tense ? 0.09 * Math.sin(t * 31 + r.o * 2) : 0;
      if (!s) {
        k.p.fl[1].rotation.z = 0.75 + itch + 1.9 * w;
        k.p.fl[1].rotation.x = -0.5 - 1.1 * w;
        k.p.fl[0].rotation.z = -0.75 - itch;
      }
      const f = S.rod[r.o],
        c = Math.cos(k.yaw),
        sn = Math.sin(k.yaw);
      f.position.set(k.x + c * 0.5 + sn * 0.2, k.y + 0.52 + 0.85 * w, k.z - sn * 0.5 + c * 0.2);
      f.rotation.set(1.35 - 2.3 * w + itch, k.yaw, 0);
      f.scale.set(0.7, 0.7, 1.15);
      f.visible = !s && !k.hidden;
      return true;
    },
    knock(r, k, g, mineOut) {
      r.fate = 'sky';
      E.S.rod[r.o].visible = false;
      snd().fall(0.8);
      k.feel('shock', 4);
      say2('BYE!', clamp(k.x, -1.6, 1.6), 3, k.z, 2);
      if (!mineOut) E.H.feed(E.H.name(r.o) + ' is out of town');
    },
    bench: (i, n) => [LINE(n, i) * 1.1, 0, -3.6],
    aim: () => ({ p: [0, tall() ? 3.6 : 2.9, tall() ? 13 : 9.8], l: [0, tall() ? 1.75 : 1.9, 0], fov: 50 }),
  };
  const WATERY = C('#cfe9f5');

  // ======== Bumper Tubs ===================================================================
  X[TUBS] = {
    roam: true,
    float: true,
    home(o, n) {
      const a = Math.PI / 2 + (o / n) * 6.283;
      return [Math.cos(a) * 3.1, Math.sin(a) * 3.1, Math.atan2(-Math.cos(a), -Math.sin(a))];
    },
    open() {
      for (const r of E.Rs) {
        r.ride = true;
        r.a = Math.atan2(-r.x, -r.z);
        r.tub = add(P.bathtub(COLORS[E.colour(r.o)]), r.x, 0, r.z);
      }
      E.S.lim = 5;
    },
    step(r, ix, iz, dt) {
      const l = Math.hypot(ix, iz),
        e = 1 - Math.exp(-dt * (r.stun > 0 ? 1.1 : l > 0.15 ? 2.3 : 1.4));
      if (r.stun <= 0) {
        r.vx += (ix * 4.6 - r.vx) * e;
        r.vz += (iz * 4.6 - r.vz) * e;
        if (l > 0.15) r.a = wrapAng(r.a + wrapAng(Math.atan2(ix, iz) - r.a) * Math.min(1, dt * 6));
      } else r.a = wrapAng(r.a + dt * 9 * (r.o % 2 ? 1 : -1) * Math.min(1, r.stun * 2));
      if (r.want && r.cd <= 0 && r.stun <= 0) {
        r.dash = 0.42;
        r.cd = 1.5;
        r.vx += Math.sin(r.a) * 4.8;
        r.vz += Math.cos(r.a) * 4.8;
        if (r.o === E.me) snd().whiff();
      }
      r.want = 0;
      r.x += r.vx * dt;
      r.z += r.vz * dt;
      r.met ||= {};
      for (const q of E.Rs) {
        if (q === r || q.out) continue;
        const dx = q.x - r.x,
          dz = q.z - r.z,
          d = Math.hypot(dx, dz) || 0.01;
        if (d > 1.5) continue;
        const nx = dx / d,
          nz = dz / d,
          p = (1.5 - d) * (drives(q.o) ? 0.5 : 0.8),
          rel = (r.vx - q.vx) * nx + (r.vz - q.vz) * nz;
        r.x -= nx * p;
        r.z -= nz * p;
        if (rel < 0.7 || r.met[q.o] > E.clock) continue;
        // whoever is quicker does the ramming; the other phone gets told how hard
        const mine = r.vx * nx + r.vz * nz,
          his = -(q.vx * nx + q.vz * nz);
        if (mine < his) continue;
        r.met[q.o] = E.clock + 0.35;
        const J = Math.min(7.6, rel * (r.dash > 0 ? 0.92 : 0.66) + 0.5);
        r.vx -= nx * rel * 0.62;
        r.vz -= nz * rel * 0.62;
        r.dash = 0;
        say('ram', r.o, q.o, Math.round(nx * J * 100), Math.round(nz * J * 100));
      }
      return true;
    },
    happen(k, r, b, x, y) {
      if (k !== 'ram') return false;
      const z = E.Rs[b];
      if (!z || z.out) return true;
      const vx = x / 100,
        vz = y / 100,
        J = Math.hypot(vx, vz);
      (z.met ||= {})[r.o] = E.clock + 0.35;
      if (drives(b)) {
        z.vx += vx;
        z.vz += vz;
        if (J > 4) z.stun = 0.24;
      }
      z.by = r.o;
      z.byT = E.clock;
      const mx = (r.x + z.x) / 2,
        mz = (r.z + z.z) / 2;
      snd().thud(Math.min(9, J * 1.3));
      if (J > 3) snd().boing();
      E.pens[b].bonk(J);
      E.pens[r.o].bonk(J * 0.5);
      bits(Math.round(J * 3), mx, 0.7, mz, 5, 0.13, 0.7, undefined);
      if (J > 5.2) {
        say2(['BONK!', 'BOING!', 'CRASH!'][(r.o + b) % 3], mx, 2.5, mz, 1.8);
        E.pens[b].feel('shock', 0.8);
      }
      if (b === E.me || r.o === E.me) view.shake = Math.max(view.shake, J * 0.02);
      return true;
    },
    brain(r) {
      const lim = E.S.lim,
        edge = Math.hypot(r.x, r.z),
        out = (r.vx * r.x + r.vz * r.z) / (edge || 1);
      if (edge + out * 0.5 > lim - 0.75 * r.skill) return [-r.x / (edge || 1), -r.z / (edge || 1)];
      if (!(r.nextB > E.clock)) {
        r.nextB = E.clock + 0.9 + Math.random() * 1.2 * blunder();
        const L = alive().filter(q => q !== r);
        r.foe = L.sort((a, b) => Math.hypot(a.x - r.x, a.z - r.z) - Math.hypot(b.x, b.z) * 0.5 - (Math.hypot(b.x - r.x, b.z - r.z) - Math.hypot(a.x, a.z) * 0.5))[Math.random() < 0.7 ? 0 : (Math.random() * L.length) | 0];
      }
      const q = r.foe;
      if (!q || q.out) return [-r.x * 0.3, -r.z * 0.3];
      const dx = q.x + q.vx * 0.25 - r.x,
        dz = q.z + q.vz * 0.25 - r.z,
        d = Math.hypot(dx, dz) || 1,
        head = Math.abs(wrapAng(Math.atan2(dx, dz) - r.a));
      if (d < 2.8 && head < 0.3 && Math.random() < 0.035 / blunder()) r.want = 1;
      return [(dx / d) * (0.6 + 0.3 * r.skill), (dz / d) * (0.6 + 0.3 * r.skill)];
    },
    tick(t, dt) {
      const S = E.S,
        T0 = M.MINIS[TUBS].T;
      if (E.clock < 0) return;
      S.lim = M.dock(E.clock);
      const next = M.DOCK.find(q => q[0] > E.clock),
        soon = next && next[0] - E.clock < 2.6;
      if (soon && S.told !== next[0]) {
        S.told = next[0];
        E.H.warn('The edge is going!');
        snd().rumble(1);
      }
      if (S.lim !== S.was) {
        if (S.was) {
          view.shake = 0.24;
          snd().crack();
          snd().splash();
        }
        S.was = S.lim;
      }
      for (const r of alive()) if (drives(r.o) && Math.hypot(r.x, r.z) > S.lim + 0.12) knocked(r, E.clock);
      E.H.timer(Math.max(0, Math.ceil(T0 - E.clock)), T0);
    },
    paint(t, dt) {
      for (const r of E.Rs) {
        const m = r.tub,
          k = E.pens[r.o];
        if (r.fate) {
          // over it goes, and down
          const u = r.t,
            a = Math.atan2(r.sx, r.sz);
          m.position.set(r.sx + Math.sin(a) * u * 2.6, 0.5 * u - 5.5 * u * u, r.sz + Math.cos(a) * u * 2.6);
          m.rotation.set(u * 2.6, a, 0, 'YXZ');
          if (m.position.y < -0.6 && !r.sunk) {
            r.sunk = 1;
            splash(m.position.x, m.position.z);
            snd().splash();
          }
          m.visible = u < 1.3;
          continue;
        }
        const v = Math.hypot(r.vx, r.vz);
        r.yw = (r.yw ?? r.a) + wrapAng(r.a - (r.yw ?? r.a)) * Math.min(1, dt * 14);
        m.position.set(r.x, 0.03 * Math.abs(Math.sin(t * 17 + r.o)) * clamp(v / 3), r.z);
        m.rotation.set(-0.05 * clamp(v / 4) - (r.dash > 0 ? 0.13 : 0), r.yw, 0.03 * Math.sin(t * 13 + r.o) * clamp(v / 3), 'YXZ');
        if (v > 2 && Math.random() < dt * 10) puff(r.x, 0.9, r.z, rn(), 1 + Math.random(), rn(), 0.1 + Math.random() * 0.1, 1.2, undefined, 0.6);
        if (r.dash > 0 && Math.random() < dt * 60) puff(r.x - Math.sin(r.yw), 0.3, r.z - Math.cos(r.yw), -Math.sin(r.yw) * 3, 1, -Math.cos(r.yw) * 3, 0.2, 0.6);
        k.sy0 = m.position.y;
      }
    },
    pose(r, k) {
      k.yaw = r.yw ?? r.a;
      k.y = 0.42 + (k.sy0 || 0);
      k.x = r.x - Math.sin(k.yaw) * 0.12;
      k.z = r.z - Math.cos(k.yaw) * 0.12;
      return true;
    },
    sat(r, k, t) {
      const row = Math.hypot(r.vx, r.vz) > 1 ? Math.sin(t * 15 + r.o) : 0;
      k.p.fl[0].rotation.set(-0.5 + 0.6 * row, 0, -1.1);
      k.p.fl[1].rotation.set(-0.5 + 0.6 * row, 0, 1.1);
      if (r.dash > 0) k.feel('angry', 0.3);
    },
    knock(r, k, g, mineOut) {
      r.fate = 'sea';
      k.feel('shock', 3);
      const by = r.byT > E.clock - 2.5 ? r.by : -1;
      say2('SPLOOSH!', clamp(r.x, -2.2, 2.2), 2.4, r.z, 2);
      view.shake = Math.max(view.shake, mineOut ? 0.26 : 0.12);
      if (g) swoop(r, k);
      if (by === E.me && by >= 0) {
        E.H.pop('Sunk ' + E.H.name(r.o) + '!');
        snd().pick();
      }
      by >= 0 ? E.H.tell('tub', by, r.o) : E.H.tell('tub', -1, r.o);
    },
    bench: (i, n) => {
      const a = -1.571 + LINE(n, i) * 0.24;
      return [Math.cos(a) * 6.6, -0.35, Math.sin(a) * 6.6];
    },
    aim() {
      const m = E.Rs[E.me],
        x = m && !m.out ? m.x : 0,
        z = m && !m.out ? m.z : 0;
      return tall() ? { p: [x * 0.55, 13.2, 8.6 + z * 0.3], l: [x * 0.55, 0, -0.5 + z * 0.3], fov: 48 } : { p: [0, 10.4, 8.4], l: [0, 0, 0.2], fov: 50 };
    },
  };

  // ======== Eel Rope ======================================================================
  const BEADS = 46;
  X[EEL] = {
    home: (o, n) => [LINE(n, o) * (tall() ? 0.8 : 1), 0, 0],
    open(n) {
      const S = E.S;
      S.L = M.sweeps(E.seed);
      S.i = 0;
      S.eel = add(P.eel(BEADS));
      S.half = tall() ? 2.75 : 3.6;
      S.crabs = [-1, 1].map(s => {
        const m = add(P.crab(s < 0 ? '#e8413c' : '#ff8a1f'), s * (S.half + 0.25), 0, 0);
        m.rotation.y = -s * 0.5;
        return m;
      });
      for (const r of E.Rs) {
        r.hp = 2;
        r.hopT = -9;
      }
    },
    moved(r, mv) {
      if (mv & 1) {
        r.hp = 1; // odd: this penguin has just been shocked
        this.zap(r);
        return;
      }
      r.hopT = E.clock;
      E.pens[r.o].sv += 4;
    },
    hop(r) {
      if (E.clock - r.hopT < M.HOP + 0.04 || r.shock > 0) return;
      r.mv = (r.mv + 2) % 200 & ~1;
      r.hopT = E.clock;
      E.pens[r.o].sv += 4;
      if (r.o === E.me) snd().squeak(3);
    },
    tap(r) {
      this.hop(r);
    },
    zap(r) {
      const p = E.pens[r.o];
      r.shock = 0.85;
      r.safe = E.clock + 1.7; // nobody gets fried twice for one mistake
      snd().zap?.();
      snd().thud(6);
      say2(['ZAP!', 'BZZZT!', 'FZAP!'][r.o % 3], clamp(p.x, -1.9, 1.9), 2.6, p.z, 2);
      bits(22, p.x, 0.6, p.z, 8, 0.07, 0.5, SPARK);
      view.shake = Math.max(view.shake, r.o === E.me ? 0.28 : 0.1);
      if (r.o === E.me) {
        E.H.tag(r.o, 1);
        E.H.warn('One more and you’re out!');
      }
    },
    tick(t, dt) {
      const S = E.S;
      if (E.clock < 0) return;
      for (const r of alive()) {
        if (!drives(r.o) || hand(r)) continue;
        const q = S.L[S.i];
        if (r.pl !== S.i) {
          r.pl = S.i;
          const wild = S.i > 1 ? Math.abs(S.L[S.i] - S.L[S.i - 1] - (S.L[S.i - 1] - S.L[S.i - 2])) : 0;
          r.at = q - 0.25 + rn() * (0.17 + 0.05 * blunder()) + (Math.random() < (0.02 + E.clock * 0.0016 + wild * 0.16) * blunder() * (1.5 - r.skill * 0.6) ? 0.3 : 0);
        }
        if (E.clock >= r.at) {
          r.at = 1e9;
          this.hop(r);
        }
      }
      while (S.L[S.i] !== undefined && E.clock >= S.L[S.i]) {
        const at = S.L[S.i++];
        spray(0, 0.2, 0, 3, 6, 1);
        if (S.i % 2) snd().whiff();
        for (const r of alive()) {
          if (!drives(r.o) || r.safe > at) continue;
          if (M.overEel(at - r.hopT)) {
            r.run = (r.run || 0) + 1;
            if (r.o === E.me && r.run % 10 === 0) E.H.pop(`${r.run} jumps!`);
            continue;
          }
          r.run = 0;
          if (r.hp > 1) {
            r.hp = 1;
            r.mv = ((r.mv + 2) % 200) | 1;
            this.zap(r);
          } else knocked(r, E.clock);
        }
      }
      const T0 = M.MINIS[EEL].T;
      E.H.timer(Math.max(0, Math.ceil(T0 - E.clock)), T0);
      for (const r of E.Rs) r.shock = Math.max(0, (r.shock || 0) - dt);
    },
    paint(t) {
      const S = E.S,
        L = S.L,
        c = E.clock,
        i = S.i,
        a = i ? L[i - 1] : L[0] - 1.4,
        b = L[i] ?? a + 1,
        th = clamp((c - a) / (b - a)) * 6.283, // nought when it is under everybody's feet
        lift = c < 0 ? 1 : 0;
      const m = S.eel.beads,
        o = (S.o3 ||= new T.Object3D()),
        ang = lift ? 2.4 + 0.12 * Math.sin(t * 3) : th;
      for (let j = 0; j < BEADS; j++) {
        const u = j / (BEADS - 1),
          h = Math.sin(u * Math.PI) ** 0.62,
          w = 0.07 * Math.sin(u * 26 - t * 11) * (0.4 + h),
          x = (u * 2 - 1) * S.half,
          y = 1.12 - Math.cos(ang) * h * 1.03 + (1 - h) * 0.12,
          z = -Math.sin(ang) * h * 1.35 + w,
          s = 0.055 + 0.075 * Math.sin(Math.min(1, u * 1.3 + 0.12) * Math.PI) ** 0.6;
        o.position.set(x, Math.max(0.11, y), z);
        o.scale.set(s * 1.25, s, s);
        o.updateMatrix();
        m.setMatrixAt(j, o.matrix);
        if (j === BEADS - 2) S.eel.head.position.set(x, Math.max(0.2, y), z);
      }
      m.instanceMatrix.needsUpdate = true;
      S.eel.head.rotation.set(0, Math.PI / 2 + 0.4 * Math.sin(ang), 0);
      m.material.emissiveIntensity = 0.3 + 0.35 * Math.max(0, Math.sin(t * 23)) * Math.max(0, Math.sin(t * 3.1));
      if (Math.random() < 0.25 && c > 0) {
        const u = Math.random(),
          h = Math.sin(u * Math.PI) ** 0.62;
        puff((u * 2 - 1) * S.half, 1.12 - Math.cos(ang) * h, -Math.sin(ang) * h * 1.35, rn() * 3, rn() * 3, rn() * 3, 0.05, 0.25, SPARK, 0);
      }
      S.crabs.forEach((q, k) => {
        q.position.y = 0.1 * Math.abs(Math.sin(ang));
        q.rotation.z = (k ? -1 : 1) * 0.12 * Math.cos(ang);
      });
      E.Rs.forEach(r => {
        if (r.out || r.hp > 1 || Math.random() > 0.03) return;
        const p = E.pens[r.o];
        puff(p.x + rn() * 0.5, 0.8 + rn(), p.z + 0.4, rn(), 1, rn(), 0.05, 0.3, SPARK, 0);
      });
    },
    draw(r, k, t, dt) {
      const age = E.clock - r.hopT,
        u = clamp(age / M.HOP);
      k.x = r.hx;
      k.z = r.hz;
      k.y = u < 1 ? 1.05 * 4 * u * (1 - u) : 0;
      k.yaw = k.face = 0;
      k.scared = 0;
      if (r.shock > 0) {
        // lit up like an X-ray
        const on = Math.sin(r.shock * 60) > 0;
        k.bare(on);
        k.x += 0.05 * Math.sin(t * 90);
        k.feel('shock', 0.2);
        r.lit = 1;
      } else if (r.lit) {
        r.lit = 0;
        k.bare(false);
        k.dizzy = 1;
      }
      k.pose(t, dt);
      if (u < 1) {
        k.p.fl[0].rotation.z = -0.4 - 2 * Math.sin(u * Math.PI);
        k.p.fl[1].rotation.z = 0.4 + 2 * Math.sin(u * Math.PI);
      } else if (r.wasUp) {
        spray(k.x, k.z, 0, 0, 3);
        k.sv -= 3;
      }
      r.wasUp = u < 1;
      return true;
    },
    knock(r, k, g, mineOut) {
      r.fate = 'fry';
      snd().zap?.();
      snd().blast();
      say2('KZZZAP!', clamp(k.x, -1.7, 1.7), 2.8, k.z, 2.6);
      bits(40, k.x, 0.8, k.z, 9, 0.08, 0.7, SPARK);
      view.shake = Math.max(view.shake, mineOut ? 0.32 : 0.14);
      feathers(k.x, 1, k.z, 14);
      if (g) {
        gore(k.x, 1, k.z, 40);
        bones(k.x, 1, k.z, 5);
      }
      E.H.tell('zap', -1, r.o);
    },
    fate(r, k, t, dt) {
      const u = r.t;
      k.x = r.hx + (u < 0.9 ? 0.07 * Math.sin(t * 90) : 0);
      k.z = r.hz;
      k.y = u < 0.9 ? 0.25 : Math.max(0, 0.25 - (u - 0.9) * 3);
      k.scared = u < 0.9 ? 1 : 0;
      k.bare(u < 0.9 && Math.sin(u * 60) > 0);
      if (u >= 0.9) {
        if (!r.crisp) {
          r.crisp = 1;
          k.effect('coal');
          snd().thud(7);
        }
        k.feel('ko', 0.3);
        if (Math.random() < dt * 26) puff(k.x + rn() * 0.4, 1, k.z, rn() * 0.5, 1.3, rn() * 0.5, 0.25, 1, FIRE[2], -0.6);
      }
      k.pose(t, dt);
      if (u >= 0.9) k.p.tilt.rotation.x -= 1.4 * smooth((u - 0.9) / 0.25);
      if (u > 1.9) k.y = 0;
    },
    bench: (i, n) => [LINE(n, i) * 1.05, 0.55, -4.3],
    aim: () => ({ p: [0, tall() ? 4.6 : 3.4, tall() ? 13.4 : 9.6], l: [0, tall() ? 1.1 : 1.2, -0.4], fov: 50 }),
  };
  return X;
}

// Several pretend phones play the same match over a bad connection. Run: node tools/tests/brawl-net.mjs
import { makeBrawl, step, round, active, alive, MAPS } from '../../js/brawl-sim.js';
import { makeSync, assign } from '../../js/brawl-net.js';
let bad = 0;
const ok = (c, m) => {
    if (!c) {
      bad++;
      console.log('FAIL', m);
    }
  },
  rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
function party({ phones, map, mode, uv, lag, loss, secs = 60, leave, pairs }) {
  const R = rng(9),
    slots = Array.from({ length: 6 }, (_, i) => (i < phones ? 'p' + i : null)),
    T = Array.from({ length: phones }, (_, n) => {
      const s = makeBrawl({ map, mode, uv, pairs, seed: 0.37, humans: [], rnd: rng(n * 7 + 3), net: true, host: !n, base: (n + 1) * 1e6, best: 9 });
      assign(s, slots, 'p' + n, !n);
      s.P.forEach(p => {
        if (slots[p.i]) p.skill = 1;
      });
      return { id: 'p' + n, s, y: makeSync(s), E: [] };
    }),
    wire = [];
  let off = 0,
    offN = 0,
    size = 0,
    sent = 0,
    mism = 0,
    checks = 0,
    froze = 0,
    hidN = 0,
    hidBad = 0,
    now = 0;
  const kills = T.map(() => ({}));
  for (let f = 0; f < secs * 60; f++) {
    now = f / 60;
    if (leave && f === ((secs * 30) | 0)) {
      T.shift();
      slots[0] = null;
      T.forEach((t, n) => assign(t.s, slots, t.id, !n));
    }
    T.forEach((t, n) => {
      t.s.P.forEach(p => {
        if (p.mine) p.bot = true;
      });
      step(t.s);
      for (const e of t.s.events.splice(0)) {
        if (e.k === 'kill' || e.k === 'freeze' || e.k === 'tagged') froze++;
      }
      if ((f + n) % 5 === 0) {
        const d = JSON.stringify(t.y.send(now));
        size = Math.max(size, d.length);
        sent++;
        T.forEach(o => {
          if (o === t) return;
          for (let copy = 0; copy < 3; copy++) if (R() > loss) wire.push({ at: now + lag * (0.6 + R() * 0.8), o, from: t.id, host: n === 0, d });
        });
      }
    });
    for (let i = wire.length; i--;)
      if (wire[i].at <= now) {
        const w = wire.splice(i, 1)[0];
        if (T.includes(w.o)) w.o.y.recv(w.from, JSON.parse(w.d), w.host);
      }
    if (f > 240 && f % 30 === 0 && T.length > 1)
      for (let i = 0; i < T[0].s.P.length; i++) {
        const own = T.find(t => (slots[i] ? t.id === slots[i] : t === T[0]));
        if (!own) continue;
        for (const t of T) {
          if (t === own) continue;
          const a = own.s.P[i],
            b = t.s.P[i];
          if (alive(a) && alive(b)) {
            hidN++;
            if ((a.nest ?? -1) !== (b.nest ?? -1) || !!a.dug !== !!b.dug || !!a.down !== !!b.down) hidBad++;
            off += Math.hypot(a.x - b.x, a.z - b.z);
            offN++;
          }
        }
      }
    if (T[0].s.done) break;
  }
  // let things settle, then every phone should agree
  for (let f = 0; f < 90; f++) {
    now += 1 / 60;
    T.forEach((t, n) => {
      if (f < 5) step(t.s);
      const d = JSON.stringify(t.y.send(now));
      T.forEach(o => {
        if (o !== t) o.y.recv(t.id, JSON.parse(d), n === 0);
      });
    });
  }
  const H = T[0].s;
  for (const t of T.slice(1)) {
    if (JSON.stringify(t.s.wins) !== JSON.stringify(H.wins) || (t.s.mode !== 'freeze' && JSON.stringify(t.s.score) !== JSON.stringify(H.score)))
      mism++;
    t.s.P.forEach((p, i) => {
      const o = T.find(q => q.s.P[i].mine)?.s.P[i];
      if (
        o &&
        (o.frozen !== p.frozen ||
          o.dead !== p.dead ||
          o.gun !== p.gun ||
          (o.gun2 || null) !== (p.gun2 || null) ||
          (o.gad || null) !== (p.gad || null))
      )
        mism++;
      if ((mode === 'games' && p.place !== H.P[i].place) || (H.mode === 'games' && p.team !== H.P[i].team)) {
        mism++;
      }
    });
    if (mode === 'games' && (t.s.winner !== H.winner || t.s.X.length !== H.X.length)) mism++;
    if (t.s.C.some((c, i) => c.h !== H.C[i].h)) mism++;
  }
  console.log(
    `${phones} phones ${map} ${mode}${uv ? ' ultra' : ''}${pairs ? ' pairs' : ''} lag ${lag * 1000}ms loss ${loss * 100}%${leave ? ' host leaves' : ''}: average gap ${(off / offN).toFixed(2)}m, biggest message ${size} bytes, knockouts ${froze}`,
  );
  ok(!mism, 'phones agree at the end, mismatches ' + mism);
  ok(off / offN < 0.9, 'penguins line up');
  ok(size < 2900, 'messages stay small');
  ok(froze > 0, 'a real fight');
  ok(hidBad / hidN < 0.03, `phones agree on who is hiding (${((100 * hidBad) / hidN).toFixed(1)}% out of step)`);
  if (mode === 'games' && process.env.V)
    console.log('   out of step on hiding', ((100 * hidBad) / hidN).toFixed(2) + '%', 'ended', !!H.over, 'at', (360 - H.clock) | 0);
}
for (const games of [
  { phones: 2, lag: 0.08, loss: 0.05 },
  { phones: 6, uv: true, lag: 0.12, loss: 0.1 },
  { phones: 3, lag: 0.2, loss: 0.2, leave: true },
  { phones: 6, pairs: true, lag: 0.12, loss: 0.1 },
  { phones: 4, pairs: true, uv: true, lag: 0.1, loss: 0.1 },
])
  party({ map: 'valley', mode: 'games', secs: 380, ...games });
for (const map of ['harbor', 'station', 'village'])
  party({ phones: 4, map, mode: 'games', secs: 380, uv: map === 'station', pairs: map === 'village', lag: 0.12, loss: 0.1 });
for (const map of ['valley', 'harbor']) party({ phones: 4, map, mode: 'seek', secs: 230, lag: 0.12, loss: 0.1 });
for (const map in MAPS) if (!MAPS[map].only) party({ phones: 2, map, mode: 'freeze', lag: 0.08, loss: 0.05 });
party({ phones: 6, map: 'bay', mode: 'dm', lag: 0.12, loss: 0.15 });
party({ phones: 4, map: 'ship', mode: 'dm', uv: true, lag: 0.12, loss: 0.1 });
party({ phones: 3, map: 'rink', mode: 'fish', lag: 0.2, loss: 0.2 });
party({ phones: 6, map: 'rink', mode: 'dm', uv: true, lag: 0.1, loss: 0.1 });
party({ phones: 3, map: 'bay', mode: 'dm', lag: 0.1, loss: 0.1, leave: true, secs: 90 });
console.log(bad ? bad + ' failed' : 'all good');
process.exit(bad ? 1 : 0);

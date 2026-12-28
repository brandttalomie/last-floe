// What the bots remember, how they weigh it, and what they say about it at a meeting.
// The seal goes through the very same steps as everybody else: it only fills in false places and picks who to blame.
import { alive, any, dist, FEET, line, rnd, roomOf, ROOMS, sees, skill, whereIs, YARD } from './rules.js';

// how much each thing counts. clear: saw them elsewhere. word: somebody else says so. lie: a story that fell apart
export const W = { clear: 26, near: 18, feet: 9, notFeet: 3, word: 5, yes: 3, lie: 7, lieOwn: 18, before: 28, after: 10, said: 9, fuzz: 20, bar: 34, bold: 9.5 };
const SPAN = [40, 70, 90]; // seconds a bot can look back, by level
export const spanOf = (t, h) => SPAN[skill(t, h)];

// ---- the diary: who was where, from when to when -------------------------------------------------------------------------
export function remember(t, h) {
  const D = (h.diary ||= []),
    now = t.t;
  for (const l of alive(t)) {
    if (l !== h && !sees(t, h, l)) continue;
    if (l.pipe) continue;
    const at = whereIs(l);
    let s = null;
    for (let k = D.length - 1; k >= 0; k--)
      if (D[k].i === l.i) {
        s = D[k];
        break;
      }
    if (s && s.at === at && now - s.b < 2.2) ((s.b = now), (s.x = l.x), (s.z = l.z));
    else D.push({ i: l.i, at, a: now, b: now, x: l.x, z: l.z });
  }
  const old = now - 90;
  while (D.length && D[0].b < old) D.shift();
}
const notes = (t, h, c) => (h.diary || []).filter(s => s.i === c && s.b > t.t - spanOf(t, h));
const during = (L, T, pad = 1) => L.find(s => s.a - pad <= T && s.b + pad >= T);
// where somebody really was at that moment
const truly = (t, h, T) => during((h.diary || []).filter(s => s.i === h.i), T)?.at || whereIs(h);

// ---- weighing: every doubt has a reason that can be said out loud -----------------------------------------------------------
// body: the one that was found, or null. Returns one entry a penguin: { s: how much, k: why, at }
export function weigh(t, h, body, tracks) {
  const out = {};
  for (const c of alive(t)) {
    if (c === h) continue;
    const L = notes(t, h, c.i),
      e = (out[c.i] = { s: 0, k: null });
    if (h.knows === c.i) {
      Object.assign(e, { s: 80, k: 'saw' });
      continue;
    }
    if (!body) continue;
    const T = body.t,
      room = roomOf(body) >= 0,
      place = whereIs(body),
      then = during(L, T);
    if ((body.wit?.[h.i] || []).includes(c.i)) Object.assign(e, { s: -W.clear, k: 'with' });
    else if (then && (room ? then.at !== place : Math.hypot(then.x - body.x, then.z - body.z) > 13)) Object.assign(e, { s: -W.clear, k: 'away', at: then.at });
    else {
      const n = L.find(s => s.b > T - W.before && s.a < T + W.after && (room ? s.at === place : Math.hypot(s.x - body.x, s.z - body.z) < 9));
      if (n) Object.assign(e, { s: W.near, k: 'near', at: place });
    }
    // tracks: four kinds of feet among seven, so they narrow it down and prove nothing
    if (tracks.length && skill(t, h) > 0) {
      if (tracks.includes(c.feet)) {
        e.s += W.feet;
        if (!e.k) e.k = 'feet';
      } else e.s -= W.notFeet;
    }
  }
  return out;
}

// ---- the seal's cover story ---------------------------------------------------------------------------------------------
function cover(t, h, not) {
  const seen = new Set(),
    mine = [];
  for (const s of h.diary || []) if (s.i === h.i) mine.push(s.at);
  else if (s.b > t.t - 25) seen.add(s.at);
  const rooms = ROOMS.slice(0, 14).map(r => r.n).filter(n => n !== not),
    lvl = skill(t, h);
  const past = mine.filter(n => n !== not && (rooms.includes(n) || n === YARD));
  if (lvl === 2) return any(past.filter(n => !seen.has(n))) || any(rooms.filter(n => !seen.has(n))) || any(rooms);
  if (lvl === 1 && past.length) return any(past);
  return any(rooms);
}

// ---- what gets said ----------------------------------------------------------------------------------------------------------
// what an honest penguin would bring up. The seal borrows this choice from somebody honest, so its kind of remark gives nothing away
function topic(t, h, V, body, tracks, used) {
  const of = k => Object.keys(V).filter(c => V[c].k === k).map(Number);
  if (h.knows >= 0 && !t.p[h.knows].out) return { k: 'saw', a: h.knows };
  const near = of('near');
  if (near.length && Math.random() < 0.85) return { k: 'near', a: near.sort((a, b) => V[b].s - V[a].s)[0] };
  if (tracks.length && !used.feet && skill(t, h) > 0 && Math.random() < 0.4) return { k: 'feet' };
  const clear = [...of('with'), ...of('away')];
  if (clear.length && Math.random() < 0.55) {
    const a = any(clear);
    return { k: V[a].k, a };
  }
  if (body && Math.random() < 0.62) return { k: 'mine' };
  const top = Object.keys(V).map(Number).sort((a, b) => h.sus[b] - h.sus[a])[0];
  if (h.sus[top] > 30) return { k: 'hunch', a: top };
  if (used.joke < 2) return { k: Math.random() < 0.35 ? 'tease' : 'idle' };
  return { k: 'pass' };
}
// a doubt, with its reason when there is one
export function because(t, h, c, soft = 'hunch') {
  const a = t.p[c].n,
    w = h.why?.[c];
  if (w?.k === 'near') return line('whyNear', { a, w: w.at });
  if (w?.k === 'feet') return line('whyFeet', { a, f: FEET[t.p[c].feet] });
  if (w?.k === 'lie') return line('whyLie', { a, w: w.at });
  if (w?.k === 'saw') return line('saw', { a });
  if (w?.k === 'vote') return line('whyVote', { a });
  return line(soft, { a });
}

// e called it, body is what was found (or null). Returns the remarks in order, and who was placed near the body
export function discuss(t, body, tracks) {
  const all = alive(t),
    bots = all.filter(p => p.bot),
    seal = t.p[t.seal],
    T = body ? body.t : t.t - 1,
    place = body && whereIs(body),
    view = {},
    used = { feet: 0, joke: 0 },
    blocks = [];
  let close;
  for (const h of bots) {
    const V = (view[h.i] = weigh(t, h, body, tracks));
    h.why ||= {};
    for (const c in V) {
      if (h !== seal) h.sus[c] += V[c].k === 'saw' ? Math.max(0, 80 - h.sus[c]) : V[c].s;
      if (V[c].s > 0 && V[c].k) h.why[c] = { k: V[c].k, at: V[c].at };
    }
  }
  const trust = (d, h) => Math.max(0.2, Math.min(1, 1.15 - d.sus[h.i] / 55)),
    cleared = (d, c) => ['with', 'away'].includes(view[d.i]?.[c]?.k),
    others = h => bots.filter(d => d !== h);
  for (const h of all.filter(p => p.bot).sort(() => Math.random() - 0.5)) {
    const lies = h === seal,
      V = view[h.i],
      model = lies ? any(bots.filter(b => b !== seal)) || h : h;
    let q = topic(t, model, view[model.i], body, tracks, used);
    if (lies) {
      // somebody to blame: whoever already looks worst, or fits the tracks
      const rest = all.filter(c => c !== h),
        look = c => bots.reduce((n, d) => n + (d === h || d === c ? 0 : d.sus[c.i]), 0) / bots.length + (tracks.includes(c.feet) ? 8 : 0) + rnd([30, 16, 6][skill(t, h)]),
        mark = [...rest].sort((a, b) => look(b) - look(a))[0];
      if (q.k === 'saw') q = Math.random() < 0.5 ? { k: 'saw', a: mark.i } : { k: 'mine' };
      if (['near', 'hunch'].includes(q.k)) ((q.b = q.a), (q.a = mark.i));
      if (q.k === 'with' || q.k === 'away') {
        const s = (h.diary || []).filter(s => s.i !== h.i && !t.p[s.i].out && s.at !== place).pop();
        q = s ? { k: q.k, a: s.i, at: s.at } : { k: 'mine' };
      }
    }
    if (q.k === 'pass') {
      const s = (h.diary || []).filter(s => s.i !== h.i && !t.p[s.i].out && s.b > t.t - 45);
      q = { k: 'idle' };
      if (s.length) {
        const pick = any(s);
        q = { k: 'pass', a: pick.i, at: pick.at };
      }
    }
    if (q.k === 'feet') {
      // the seal never points at its own feet
      const kinds = tracks.filter(f => FEET[f] && (!lies || f !== h.feet || all.some(c => c !== h && c.feet === f))),
        f = any(kinds),
        who = all.filter(c => c !== h && c.feet === f && !cleared(h, c.i)).sort((a, b) => h.sus[b.i] - h.sus[a.i])[0];
      q = who ? { k: 'feet', a: who.i, f } : { k: 'mine' };
    }
    if (q.k === 'mine' && !body) q = { k: 'idle' };
    if (q.k === 'tease') q.a = any(all.filter(c => c !== h)).i;
    if (q.k === 'idle' || q.k === 'tease') used.joke++;
    if (q.k === 'feet') used.feet = 1;
    if (q.k === 'near') close ??= q.a;
    const B = [],
      say = (p, s) => B.push({ p: p.i, t: s }),
      a = q.a >= 0 ? t.p[q.a].n : '';
    if (q.k === 'mine') {
      // and an honest one gets it wrong now and then, the muddled ones most, so a story that falls apart is a clue and not a proof
      const w = (h.said = lies ? cover(t, h, place) : Math.random() < [0.12, 0.07, 0.03][skill(t, h)] ? cover(t, h, place) : truly(t, h, T));
      say(h, line('mine', { w }));
      // does the story hold up?
      let no = null,
        yes = null;
      for (const d of others(h)) {
        const L = notes(t, d, h.i),
          then = L.find(s => s.a <= T - 1.2 && s.b >= T + 1.2),
          here = notes(t, d, d.i).find(s => s.at === w && s.a <= T - 2 && s.b >= T + 1);
        if (then && then.at !== w) no ||= { d, k: 'no', w: then.at };
        else if (then) yes ||= d;
        else if (here && w !== YARD && !L.some(s => s.at === w && Math.abs(s.b - T) < 6 + (s.b - s.a))) no ||= { d, k: 'notHere', w };
      }
      if (no) {
        say(no.d, line(no.k, { w: no.w }));
        for (const d of others(h)) ((d.sus[h.i] += d === no.d ? W.lieOwn : W.lie * trust(d, no.d)), (d.why[h.i] = { k: 'lie', at: w }));
      } else if (yes) {
        if (Math.random() < 0.6) say(yes, line('yes', { w }));
        for (const d of others(h)) d.sus[h.i] -= d === yes ? W.yes : W.yes * trust(d, yes);
      }
    } else if (q.k === 'feet') say(h, line('feet', { a, f: FEET[q.f] }));
    else if (q.k === 'hunch') {
      // the seal gives the sort of reason an honest penguin would have given, true or not
      if (lies) {
        const w = model.why[q.b];
        delete h.why[q.a];
        if (w?.k === 'near') h.why[q.a] = { k: 'near', at: w.at };
        else if (w && tracks.includes(t.p[q.a].feet)) h.why[q.a] = { k: 'feet' };
      }
      say(h, because(t, h, q.a));
    }
    else if (q.k === 'idle') say(h, line('idle', {}, t.ultra));
    else say(h, line(q.k, { a, w: q.k === 'near' ? place : q.at ?? V[q.a]?.at }));
    // and what the rest make of it. Nobody believes a thing they saw to be false
    for (const d of others(h)) {
      const b = trust(d, h);
      if (d.i === q.a) {
        if (['saw', 'near', 'feet'].includes(q.k)) d.sus[h.i] += q.k === 'saw' ? 40 : 5;
        continue;
      }
      if (q.k === 'saw') cleared(d, q.a) ? (d.sus[h.i] += 26) : (d.sus[q.a] += 38 * b);
      if (q.k === 'near') cleared(d, q.a) ? (d.sus[h.i] += 6) : (d.sus[q.a] += W.said * b);
      if (q.k === 'feet' && !cleared(d, q.a)) d.sus[q.a] += 4 * b;
      if (q.k === 'hunch' && !cleared(d, q.a)) d.sus[q.a] += 5 * b;
      if (q.k === 'with' || q.k === 'away') d.sus[q.a] -= (view[d.i][q.a]?.k === 'near' ? 0.35 : 1) * W.word * b;
    }
    blocks.push(B);
  }
  return { lines: blocks.sort(() => Math.random() - 0.5).flat(), close, view };
}

// where a bot says it was, when it is asked. It sticks to its story
export function whereabouts(t, h) {
  const T = t.c?.at ?? t.t - 1,
    lies = h.i === t.seal,
    w = (h.said ||= lies ? cover(t, h, t.c?.spot) : truly(t, h, T)),
    mate = (h.diary || []).filter(s => s.i !== h.i && !t.p[s.i].out && s.at === w && s.b > t.t - 60).pop();
  return mate ? line('back', { a: t.p[mate.i].n, w }) : line(Math.random() < 0.5 ? 'mine' : 'alone', { w });
}
// after a vote that threw out a friend: whoever pushed for it is trusted a little less
export function regret(t, e) {
  if (e < 0 || e === t.seal || !t.cfg.reveal) return;
  for (const [v, x] of t.votes || [])
    if (x === e)
      for (const d of alive(t))
        if (d.bot && d.i !== v && d.i !== t.seal) {
          d.sus[v] += 6;
          (d.why ||= {})[v] ||= { k: 'vote' };
        }
}

// What the bots remember, how they weigh it, and what they say about it at a meeting.
// The seal goes through the very same steps as everybody else: it only fills in false places and picks who to blame.
import { alive, any, dist, FEET, line, rnd, roomOf, ROOMS, sees, skill, the, whereIs, YARD } from './rules.js';

// how much each thing counts. clear: saw them elsewhere. word: somebody else says so. lie: a story that fell apart
export const W = { clear: 26, near: 14, feet: 7, notFeet: 3, word: 5, yes: 3, lie: 5, lieOwn: 15, before: 28, after: 10, said: 6, fuzz: 20, bar: 34, bold: 9.5, scream: 0.5, rest: 7 };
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
  if (lvl === 2 || (lvl === 1 && Math.random() < 0.65)) return any(past.filter(n => !seen.has(n))) || any(rooms.filter(n => !seen.has(n))) || any(rooms);
  if (lvl === 1 && past.length) return any(past);
  return any(rooms);
}

// ---- who believes whom -----------------------------------------------------------------------------------------------------
const bots = t => alive(t).filter(p => p.bot),
  trust = (d, h) => Math.max(0.2, Math.min(1, 1.15 - d.sus[h.i] / 55)),
  cleared = (t, d, c) => ['with', 'away'].includes(t.c.view[d.i]?.[c]?.k),
  worry = (t, c) => {
    const B = bots(t).filter(d => d.i !== c && d.i !== t.seal);
    return B.reduce((n, d) => n + d.sus[c], 0) / (B.length || 1);
  };
// h says something of kind k about c. Everybody weighs it, and nobody believes a thing they saw to be false
function heard(t, h, k, c) {
  for (const d of bots(t)) {
    if (d === h) continue;
    const b = trust(d, h);
    if (d.i === c) {
      if (['saw', 'near', 'feet'].includes(k)) d.sus[h.i] += k === 'saw' ? 40 : 5;
      continue;
    }
    const no = cleared(t, d, c);
    if (k === 'saw') no ? (d.sus[h.i] += 26) : (d.sus[c] += 38 * b);
    if (k === 'near') no ? (d.sus[h.i] += 6) : (d.sus[c] += W.said * b);
    if (k === 'feet' && !no) d.sus[c] += 4 * b;
    if (k === 'hunch' && !no) d.sus[c] += 5 * b;
    if (k === 'with' || k === 'away') d.sus[c] -= (t.c.view[d.i]?.[c]?.k === 'near' ? 0.35 : 1) * W.word * b;
    if ((k === 'saw' || k === 'near') && !no && b > 0.4) d.why[c] ||= { k: 'heard', b: h.i, saw: k === 'saw' };
  }
}
// h claims to have been in w. Can anybody confirm it, or does somebody know better?
function check(t, h, w) {
  const T = t.c.at;
  let no = null,
    yes = null;
  for (const d of bots(t)) {
    if (d === h) continue;
    const L = notes(t, d, h.i),
      then = L.find(s => s.a <= T - 1.2 && s.b >= T + 1.2),
      here = notes(t, d, d.i).find(s => s.at === w && s.a <= T - 2 && s.b >= T + 1);
    if (then && then.at !== w) no ||= { d, k: 'no', w: then.at };
    else if (then) yes ||= d;
    else if (here && w !== YARD && !L.some(s => s.at === w && Math.abs(s.b - T) < 6 + (s.b - s.a))) no ||= { d, k: 'notHere', w };
  }
  return { no, yes };
}
// a claim, what the others say to it, and the excuse that follows. say(who, line)
function story(t, h, w, say, pool = 'mine', extra = {}) {
  h.said = w;
  if (pool) say(h, line(pool, { w, ...extra }));
  const { no, yes } = check(t, h, w);
  if (no) {
    say(no.d, line(no.k, { w: no.w }));
    for (const d of bots(t)) if (d !== h) ((d.sus[h.i] += d === no.d ? W.lieOwn : W.lie * trust(d, no.d)), (d.why[h.i] = { k: 'lie', at: w }));
    if (h.bot) say(h, line('excuse', { a: no.d.n, w: no.w }));
  } else if (yes) {
    if (!h.bot || Math.random() < 0.65) say(yes, line('yes', { w }));
    for (const d of bots(t)) if (d !== h) d.sus[h.i] -= d === yes ? W.yes : W.yes * trust(d, yes);
  }
  return { no, yes };
}
// what a bot will claim. An honest one gets it wrong now and then, the muddled ones most, so a story that falls apart is a clue and not a proof
const place = (t, h) => (h.said ||= h.i === t.seal || Math.random() < [0.1, 0.05, 0.02][skill(t, h)] ? cover(t, h, t.c.spot) : truly(t, h, t.c.at));

// ---- what gets said ----------------------------------------------------------------------------------------------------------
// what an honest penguin would bring up. The seal borrows this choice from somebody honest, so its kind of remark gives nothing away
const RANK = { saw: 0, near: 1, feet: 2, with: 3, away: 3, hunch: 4, pass: 5, tease: 6, idle: 6 };
function topic(t, h, used) {
  const V = t.c.view[h.i],
    of = k => Object.keys(V).filter(c => V[c].k === k).map(Number);
  if (h.knows >= 0 && !t.p[h.knows].out) return { k: 'saw', a: h.knows };
  const near = of('near');
  if (near.length && Math.random() < 0.9) return { k: 'near', a: near.sort((a, b) => V[b].s - V[a].s)[0] };
  if (t.c.tracks.length && !used.feet && skill(t, h) > 0 && Math.random() < 0.45) return { k: 'feet' };
  const clear = [...of('with'), ...of('away')];
  if (clear.length && Math.random() < 0.7) {
    // the ones most in need of a good word come first
    const a = clear.sort((x, y) => worry(t, y) - worry(t, x))[0];
    return { k: V[a].k, a };
  }
  const top = Object.keys(V).map(Number).sort((a, b) => h.sus[b] - h.sus[a])[0];
  if (h.sus[top] > 30) return { k: 'hunch', a: top };
  if (Math.random() < 0.5) return { k: Math.random() < 0.35 ? 'tease' : 'idle' };
  return { k: 'pass' };
}
// how long before, in words
const ago = (t, s) => {
  const n = Math.round((t.c.at - s.b) / 5) * 5;
  return n < 5 ? 'right before it happened' : `about ${n} seconds before`;
};
// a doubt, with its reason when there is one
export function because(t, h, c, soft = 'hunch') {
  const a = t.p[c].n,
    w = h.why?.[c];
  if (w?.k === 'near') return line('whyNear', { a, w: w.at });
  if (w?.k === 'feet') return line('whyFeet', { a, f: FEET[t.p[c].feet] });
  if (w?.k === 'lie') return line('whyLie', { a, w: w.at });
  if (w?.k === 'saw') return line('saw', { a });
  if (w?.k === 'vote') return line('whyVote', { a });
  if (w?.k === 'heard' && !t.p[w.b].out) return line('whyHeard', { a, b: t.p[w.b].n });
  return line(soft, { a });
}
// who the seal would like to see gone: whoever already looks worst, has the weakest story, or fits the tracks
function scapegoat(t, h) {
  const look = c => worry(t, c.i) + (t.c.tracks.includes(c.feet) ? 8 : 0) + (h.why[c.i]?.k === 'lie' ? 20 : 0) + rnd([30, 14, 5][skill(t, h)]);
  return alive(t)
    .filter(c => c !== h)
    .map(c => [look(c), c])
    .sort((a, b) => b[0] - a[0])[0][1];
}

// The meeting, in beats: who found what, where people say they were, what was seen, a question, and somebody changing their mind.
// by called it, body is what was found (or null). Everybody's word moves everybody's doubts as it is spoken
export function discuss(t, by, body) {
  const C = t.c,
    B = bots(t),
    seal = t.p[t.seal],
    out = [],
    used = { feet: 0, joke: 0 },
    name = i => t.p[i].n,
    say = (p, s, more) => out.push({ p: p.i, t: s, ...more }),
    asked = {},
    askYou = (h, k, more = {}) => {
      if (C.ask || t.p[0].bot || t.p[0].out) return;
      C.ask = { k, by: h.i, ...more };
      say(h, line(k === 'near' ? 'askNear' : k === 'feet' ? 'askFeet' : 'askYou', { a: 'You', w: more.w, f: more.f }), { ask: 1 });
    };
  C.view = {};
  for (const h of B) {
    const V = (C.view[h.i] = weigh(t, h, body, C.tracks));
    h.why ||= {};
    for (const c in V) {
      if (h.why[c]?.k === 'heard') delete h.why[c];
      if (h !== seal) h.sus[c] += V[c].k === 'saw' ? Math.max(0, 80 - h.sus[c]) : V[c].s;
      if (V[c].s > 0 && V[c].k) h.why[c] = { k: V[c].k, at: V[c].at };
    }
  }
  const best = d => alive(t).filter(c => c !== d).sort((a, b) => d.sus[b.i] - d.sus[a.i])[0],
    before = B.map(d => [d, (S => c => S[c])([...d.sus])]);

  // 1. the report
  if (by.bot) {
    if (body) story(t, by, place(t, by), say, 'report', { a: name(body.i) });
    else {
      const top = by.i === t.seal ? scapegoat(t, by) : best(by);
      if (by.knows >= 0 || by.sus[top.i] > 26) (say(by, by.knows >= 0 ? line('saw', { a: top.n }) : line('calledFor', { a: top.n })), heard(t, by, by.knows >= 0 ? 'saw' : 'hunch', top.i));
      else say(by, line('called'));
    }
  }

  // what each of the others has to offer
  const cards = [];
  for (const h of B.filter(h => h !== by || body).sort(() => Math.random() - 0.5)) {
    const lies = h === seal,
      model = lies ? any(B.filter(b => b !== seal)) || h : h;
    let q = topic(t, model, used);
    if (q.k === 'saw' && h === by && !body) continue;
    if (lies) {
      const mark = scapegoat(t, h);
      if (q.k === 'saw') q = Math.random() < 0.4 ? { k: 'saw', a: mark.i } : { k: 'pass' };
      if (['near', 'hunch'].includes(q.k)) ((q.b = q.a), (q.a = mark.i));
      if (q.k === 'with' || q.k === 'away') {
        const s = (h.diary || []).filter(s => s.i !== h.i && !t.p[s.i].out && s.at !== C.spot).pop();
        q = s ? { k: q.k, a: s.i, at: s.at } : { k: 'pass' };
      }
    }
    if (q.k === 'pass') {
      const s = (h.diary || []).filter(s => s.i !== h.i && !t.p[s.i].out && s.b > t.t - 45),
        pick = s.length && any(s);
      q = pick ? { k: 'pass', a: pick.i, at: pick.at } : { k: 'idle' };
    }
    if (q.k === 'feet') {
      // the seal does not point at its own feet if it can help it
      const f = any(C.tracks.filter(f => FEET[f] && (!lies || f !== h.feet || alive(t).some(c => c !== h && c.feet === f)))),
        who = alive(t).filter(c => c !== h && c.feet === f && !cleared(t, h, c.i)).sort((a, b) => h.sus[b.i] - h.sus[a.i])[0];
      q = who ? { k: 'feet', a: who.i, f } : { k: 'idle' };
      if (who) used.feet = 1;
    }
    if (q.k === 'tease') q.a = any(alive(t).filter(c => c !== h)).i;
    cards.push({ ...q, h, model, r: RANK[q.k] + rnd(1.4) });
  }
  cards.sort((a, b) => a.r - b.r);

  // somebody is under fire. What do they say, and does anybody stand up for them?
  const answer = (q, c) => {
    if (!c.bot) {
      if (q.k === 'near') askYou(q.h, 'near', { w: C.spot });
      else if (q.k === 'feet') askYou(q.h, 'feet', { f: FEET[q.f] });
      return;
    }
    const lies = c === seal,
      there = notes(t, c, c.i).some(s => s.at === C.spot && s.b > C.at - W.before);
    const friend = B.find(d => d !== c && d !== q.h && cleared(t, d, c.i));
    if (q.k === 'saw') {
      // one word against another
      if (Math.random() < 0.6) (say(c, line('counter', { a: q.h.n })), lies && heard(t, c, 'hunch', q.h.i));
      else say(c, line('deny', { w: place(t, c) }));
    } else if (q.k === 'near') {
      if (lies || there) say(c, line('passing', { w: C.spot }));
      else story(t, c, place(t, c), say, 'notMe', { v: C.spot });
    } else if (q.k === 'feet') {
      const twin = alive(t).filter(b => b !== c && b.feet === q.f && b !== q.h)[0];
      if (twin) {
        say(c, line('twin', { a: twin.n, f: FEET[q.f] }));
        for (const d of B) if (d !== c && d !== twin && !cleared(t, d, twin.i)) d.sus[twin.i] += 3;
      } else say(c, line('ownFeet', { f: FEET[q.f] }));
    }
    if (friend && Math.random() < 0.7) {
      const V = C.view[friend.i][c.i];
      say(friend, line(V.k, { a: c.n, w: V.at }));
      heard(t, friend, V.k, c.i);
      const i = cards.findIndex(x => x.h === friend && ['with', 'away', 'pass', 'idle', 'tease'].includes(x.k));
      if (i >= 0) cards.splice(i, 1);
    }
  };
  const speak = q => {
    const { h } = q,
      a = q.a >= 0 ? name(q.a) : '',
      V = C.view[h.i];
    if (q.k === 'near') {
      C.close ??= q.a;
      const s = notes(t, h, q.a).filter(s => s.at === C.spot && s.b < C.at && s.b > C.at - 32).pop();
      say(h, s || Math.random() < 0.4 ? line('nearAt', { a, w: C.spot, t: s ? ago(t, s) : ago(t, { b: C.at - rnd(16, 2) }) }) : line('near', { a, w: C.spot }));
    } else if (q.k === 'feet') say(h, line('feet', { a, f: FEET[q.f] }));
    else if (q.k === 'hunch') {
      // the seal gives the sort of reason an honest penguin would have given, true or not
      if (h === seal) borrow(t, h, q.a, q.model.why?.[q.b]);
      say(h, because(t, h, q.a));
    } else if (q.k === 'idle') say(h, line('idle', {}, t.ultra));
    else say(h, line(q.k, { a, w: q.at ?? V[q.a]?.at }));
    heard(t, h, q.k, q.a);
    if (q.a >= 0 && ['saw', 'near', 'feet'].includes(q.k)) answer(q, t.p[q.a]);
  };

  // teeth come before everything
  let left = 3;
  while (cards[0]?.k === 'saw') (speak(cards.shift()), left--);

  // 2. alibis: the ones who are doubted most, whoever they are
  if (body) {
    const shaky = alive(t)
      .filter(c => !c.said && c !== by)
      .map(c => [worry(t, c.i) + rnd(16), c])
      .sort((a, b) => b[0] - a[0])
      .map(x => x[1]);
    let n = left > 1 ? 2 : 1;
    for (const c of shaky) {
      if (!n) break;
      const asker = any(B.filter(d => d !== c));
      if (!c.bot) {
        if (asker && worry(t, 0) > 4 && Math.random() < 0.6) (askYou(asker, 'where'), n--);
        continue;
      }
      if (asker && !asked.done && Math.random() < 0.6) ((asked.done = 1), say(asker, line('askWhere', { a: c.n })));
      story(t, c, place(t, c), say);
      n--;
    }
  }

  // 3. the evidence, best first, and one joke at most
  for (const q of cards) {
    if (left <= 0 || out.length > 8) break;
    const joke = q.k === 'idle' || q.k === 'tease';
    if (joke && used.joke) continue;
    if (['near', 'feet', 'hunch'].includes(q.k) && used['on' + q.a] > 1) continue;
    used['on' + q.a] = (used['on' + q.a] || 0) + 1;
    if (joke) used.joke = 1;
    speak(q);
    left--;
  }

  // 4. somebody changes their mind out loud
  const moved = before
    .map(([d, was]) => {
      const now = d === seal ? scapegoat(t, d) : best(d),
        gain = worry(t, now.i);
      return { d, now, ok: d === seal ? gain > 12 && Math.random() < 0.3 : d.sus[now.i] > 20 && d.sus[now.i] - was(now.i) > 7, r: Math.random() };
    })
    .filter(m => m.ok && !cards.some(q => q.h === m.d && q.a === m.now.i))
    .sort((a, b) => a.r - b.r)[0];
  if (moved && out.length < 10) (say(moved.d, line('swing', { a: moved.now.n })), (moved.d.sus[moved.now.i] += 9), heard(t, moved.d, 'hunch', moved.now.i));
  C.lines = out;
}
// a reason the seal could give about c, of a sort that others are giving
function borrow(t, h, c, like) {
  delete h.why[c];
  const real = bots(t)
    .filter(d => d !== h && d.i !== c)
    .map(d => d.why?.[c])
    .filter(w => w && w.k !== 'saw');
  if (like?.k === 'near') h.why[c] = { k: 'near', at: like.at };
  else if (real.length) h.why[c] = any(real);
  else if (t.c.tracks.includes(t.p[c].feet)) h.why[c] = { k: 'feet' };
}

// what each bot says as its vote goes down: [who, words]
export function verdicts(t, votes) {
  return votes
    .filter(([v]) => t.p[v].bot)
    .map(([v, c]) => {
      const h = t.p[v];
      if (c < 0) return [v, line('voteSkip')];
      if (v === t.seal && !h.why?.[c]) borrow(t, h, c);
      const w = h.why?.[c],
        a = t.p[c].n;
      if (w?.k === 'near') return [v, line('voteNear', { a, w: w.at })];
      if (w?.k === 'feet') return [v, line('voteFeet', { a, f: FEET[t.p[c].feet] })];
      if (w?.k === 'lie') return [v, line('voteLie', { a, w: w.at })];
      if (w?.k === 'saw') return [v, line('voteSaw', { a })];
      if (w?.k === 'heard' && !t.p[w.b].out && w.b !== v) return [v, line('voteHeard', { a, b: t.p[w.b].n })];
      return [v, line('vote', { a })];
    });
}

// ---- a question for you ----------------------------------------------------------------------------------------------------
// the answers you can tap. The first is the truth when you are a penguin; the seal gets two stories to choose from
export function choices(t) {
  const me = t.p[0],
    k = t.c.ask?.k,
    L = [],
    room = w => ({ w, t: line('meWas', { w }) });
  if (me.i === t.seal) {
    const a = cover(t, { ...me, bot: true }, t.c.spot);
    let b = a;
    for (let n = 0; n < 9 && b === a; n++) b = any(ROOMS.slice(0, 14).map(r => r.n).filter(n => n !== t.c.spot));
    L.push(room(a), room(b));
  } else L.push(room(truly(t, me, t.c.at)));
  if (k === 'near') L.push({ k: 'pass', t: `I walked through ${the(t.c.spot)}, that's all.` });
  if (k === 'feet') L.push({ k: 'feet', t: 'Plenty of us have those.' });
  L.push({ k: 'huh', t: 'Why are you asking me?' });
  return L.slice(0, 3);
}
// you say you were in w: the ones who were there, or saw you elsewhere, speak up
export function claim(t, w, h) {
  const out = [],
    say = (p, s) => out.push({ p: p.i, t: s }),
    { no, yes } = story(t, t.p[0], w, say, null);
  if (!no && !yes && bots(t).length) say(h && !h.out ? h : any(bots(t)), line('who'));
  return out;
}
// you answered (or said nothing: o is null). What the table makes of it
export function reply(t, o) {
  const A = t.c.ask,
    me = t.p[0],
    out = [],
    say = (p, s) => out.push({ p: p.i, t: s }),
    h = t.p[A?.by];
  if (!A || A.done || me.out) return out;
  A.done = 1;
  if (o?.w) return claim(t, o.w, h);
  else {
    const n = o ? (o.k === 'huh' ? 4 : -3) : 6;
    for (const d of bots(t)) d.sus[0] += n * trust(d, h);
    if (h && !h.out) say(h, line(!o ? 'quiet' : o.k === 'huh' ? 'huh' : 'fair'));
  }
  return out;
}

// where a bot says it was, when it is asked. It sticks to its story
export function whereabouts(t, h) {
  const T = t.c?.at ?? t.t - 1,
    lies = h.i === t.seal,
    // a careless seal forgets what it said a minute ago
    w = (h.said = h.said && !(lies && Math.random() < [0.4, 0.1, 0][skill(t, h)]) ? h.said : lies ? cover(t, h, t.c?.spot) : truly(t, h, T)),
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

// Music, made in code like the other sounds: a small band (drums, bass, plucks, a pad and a lead) that reads short
// scores and plays them a moment ahead of time, so a slow frame never makes it stumble.
const hz = m => 440 * 2 ** ((m - 69) / 12),
  MIN = [0, 3, 7],
  MAJ = [0, 4, 7],
  ch = (r, q = MAJ) => q.map(x => r + x);
// Scores. bars: one chord each. lead: 16 steps a bar, notes as semitones above `key`, . rests, - holds. d: drums per step (k kick, s snare, h hat, b bell).
const P = s =>
  s
    .trim()
    .split(/\s+/)
    .map(x => (x === '.' ? null : x === '-' ? '-' : +x));
export const SONGS = {
  menu: {
    bpm: 98,
    key: 67,
    swing: 0.16,
    bars: [ch(55), ch(52, MIN), ch(48), ch(50), ch(55), ch(52, MIN), ch(48), ch(50)],
    bass: 'x . . . . . x . x . . . . . o .',
    arp: '. . 0 . 1 . 2 . . . 1 . 2 . 1 .',
    d: 'k . h . s . h . k . h k s . h .',
    voice: 'mallet',
    vol: 0.8,
    lead: P(`12 . . 9 . . 7 . 4 . . 7 . . . .   9 . . 7 . . 4 . 2 . . 4 . . . .   12 . . 9 . . 7 . 9 . 12 . 14 . . .   16 . 14 . 12 . 9 . 14 - - . . . . .
             12 . . 9 . . 7 . 4 . . 7 . . . .   9 . . 7 . . 4 . 7 . . 9 . . . .   16 . . 14 . . 12 . 9 . 7 . 9 . 12 .   12 - - - . . 7 . 12 - - . . . . .`),
  },
  land0: {
    bpm: 150,
    key: 62,
    bars: [ch(50), ch(57), ch(59, MIN), ch(55), ch(50), ch(57), ch(55), ch(57)],
    bass: 'x . x x . x x . x . x x . x o .',
    arp: '0 . 2 1 . 2 0 . 2 . 1 2 . 1 2 .',
    d: 'k . h . s . h k . k h . s . h h',
    voice: 'square',
    vol: 0.85,
    lead: P(`12 - . 16 - . 19 - - . 21 . 19 . 16 .   16 - - . 14 . 12 . 14 - - . 9 . 7 .   11 - . 14 - . 18 - - . 19 . 18 . 14 .   16 - - - 14 - 12 - 11 - 12 - 14 - - .
             12 - . 16 - . 19 - - . 24 . 21 . 19 .   21 - - . 19 . 16 . 19 - - . 14 . 16 .   17 - 17 . 16 - 14 . 12 - 14 . 16 - 12 .   14 - - - 16 - 14 - 19 - - - . . . .`),
  },
  land1: {
    bpm: 126,
    key: 69,
    bars: [ch(57, MIN), ch(53), ch(48), ch(55), ch(57, MIN), ch(53), ch(50, MIN), ch(52)],
    bass: 'x . . . . . x . . . x . . . . .',
    arp: '0 1 2 3 2 1 0 1 2 3 2 1 0 1 2 3',
    d: 'k . . h . . h . s . . h . b h .',
    voice: 'bell',
    vol: 0.95,
    lead: P(`12 - - - . . 7 . 8 - - - . . . .   15 - - - . . 12 . 10 - - - 8 . 7 .   7 - - - . . 3 . 7 - - - 10 . 12 .   10 - - - - - - . . . . . . . . .
             12 - - - . . 15 . 19 - - - . . . .   20 - - - 19 - 15 - 12 - - - . . . .   17 - - - 15 - 12 - 8 - - - 12 . . .   11 - - - - - - - 14 - - - . . . .`),
  },
  land2: {
    bpm: 158,
    key: 64,
    bars: [ch(52, MIN), ch(52, MIN), ch(53), ch(52, MIN), ch(52, MIN), ch(57, MIN), ch(53), ch(50)],
    bass: 'x x . x x . x x . x x . x . o .',
    arp: '. . 0 . . . 1 . . . 0 . . . 2 .',
    d: 'k . k h s . h k k . k h s . s s',
    voice: 'saw',
    vol: 0.8,
    lead: P(`0 . 0 . 1 . 0 . . 7 - . 5 . 3 .   1 - - . 0 . . . . . 0 1 3 . 1 .   5 . 5 . 8 . 5 . . 10 - . 8 . 5 .   3 - 1 - 0 - - - . . . . . . . .
             12 . 12 . 13 . 12 . . 10 - . 8 . 7 .   8 - - . 5 . . . 8 . 10 . 12 . 13 .   13 - - 12 - - 10 - - 8 - . 5 . 8 .   7 - 5 - 3 - 1 - 0 - - - . . . .`),
  },
  land3: {
    bpm: 138,
    key: 72,
    swing: 0.22,
    bars: [ch(48), ch(57, MIN), ch(53), ch(55), ch(48), ch(52, MIN), ch(53), ch(55)],
    bass: 'x . . o . . x . x . . o . . x .',
    arp: '. . 2 . . . 1 . . . 2 . . . 0 .',
    d: 'k b h b s b h b k b h b s b h b',
    voice: 'bell',
    vol: 0.85,
    lead: P(`7 . 7 . 9 . 7 . 4 - - . 0 . 2 .   4 . 4 . 7 . 4 . 0 - - . . . . .   5 . 5 . 9 . 12 . 9 - - . 7 . 5 .   7 - - . 11 - - . 14 - - . . . . .
             16 - . 14 . 12 7 - 9 . 12 . 7 - - .   4 . 7 . 11 . 7 . 4 - - . . . 2 .   5 . 9 . 12 . 14 . 12 - 9 . 5 . 9 .   12 - - . 11 - - . 7 - - . . . . .`),
  },
};
const step = s => s.trim().split(/\s+/),
  cache = new Map(),
  score = n => {
    if (!cache.has(n)) {
      const S = SONGS[n];
      cache.set(n, { ...S, B: step(S.bass), A: step(S.arp), D: step(S.d) });
    }
    return cache.get(n);
  };
let hiss = null;
const wind = ac => {
  if (hiss?.sampleRate === ac.sampleRate) return hiss;
  hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = hiss.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return hiss;
};
function note(ac, to, type, f, t, len, v, o = {}) {
  const a = ac.createOscillator(),
    g = ac.createGain(),
    at = o.at ?? 0.006;
  a.type = type;
  a.frequency.setValueAtTime(f, t);
  if (o.bend) a.frequency.exponentialRampToValueAtTime(o.bend, t + (o.bt || len));
  if (o.det) a.detune.value = o.det;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + at);
  if (o.hold) g.gain.setValueAtTime(v * 0.8, t + len * 0.75);
  g.gain.exponentialRampToValueAtTime(0.0004, t + len);
  let end = a;
  if (o.lp) {
    const b = ac.createBiquadFilter();
    b.type = 'lowpass';
    b.frequency.setValueAtTime(o.lp, t);
    if (o.lp2) b.frequency.exponentialRampToValueAtTime(o.lp2, t + len);
    b.Q.value = o.q || 0.8;
    a.connect(b);
    end = b;
  }
  end.connect(g).connect(to);
  a.start(t);
  a.stop(t + len + 0.02);
}
function hit(ac, to, t, f, len, v, type = 'highpass') {
  const s = ac.createBufferSource(),
    b = ac.createBiquadFilter(),
    g = ac.createGain();
  s.buffer = wind(ac);
  b.type = type;
  b.frequency.value = f;
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.0004, t + len);
  s.connect(b).connect(g).connect(to);
  s.start(t, Math.random() * 0.7);
  s.stop(t + len + 0.02);
}
// One sixteenth of a bar, played at time t. Used live and when a song is checked offline.
export function play16(ac, to, name, n, t, fast = 1) {
  const S = score(name),
    dt = 60 / S.bpm / 4 / fast,
    i = n % 16,
    bar = ((n / 16) | 0) % S.bars.length,
    c = S.bars[bar],
    at = t + (i % 2 ? (S.swing || 0) * dt : 0),
    k = S.vol;
  const d = S.D[i];
  if (d === 'k') note(ac, to, 'sine', 128, at, 0.22, 0.5 * k, { bend: 44, bt: 0.09, at: 0.002 });
  if (d === 's') {
    hit(ac, to, at, 1600, 0.15, 0.2 * k);
    note(ac, to, 'triangle', 210, at, 0.1, 0.18 * k, { bend: 130 });
  }
  if (d === 'h') hit(ac, to, at, 7800, 0.045, 0.075 * k);
  if (d === 'b') {
    hit(ac, to, at, 9500, 0.06, 0.045 * k);
    note(ac, to, 'sine', 4300, at, 0.07, 0.014 * k);
  }
  if (n % 128 >= 124 && S.bpm > 110) hit(ac, to, at, 1500, 0.09, 0.12 * k);
  const b = S.B[i];
  if (b !== '.') {
    const r = c[0] - (c[0] > 54 ? 24 : 12) + (b === 'o' ? 12 : 0),
      sw = S.voice === 'saw';
    note(ac, to, sw ? 'sawtooth' : 'triangle', hz(r), at, dt * (sw ? 1.5 : 1.9), (sw ? 0.2 : 0.34) * k, {
      lp: sw ? 620 : 900,
      lp2: sw ? 180 : undefined,
    });
  }
  const a = S.A[i];
  if (a !== '.') {
    const m = c[a % 3] + 12 * (1 + ((a / 3) | 0));
    S.voice === 'mallet' || S.voice === 'bell'
      ? (note(ac, to, 'sine', hz(m), at, 0.3, 0.085 * k), note(ac, to, 'sine', hz(m) * 3.01, at, 0.09, 0.02 * k))
      : note(ac, to, 'triangle', hz(m), at, 0.16, 0.075 * k);
  }
  if (i === 0)
    for (const m of c) for (const e of [-7, 7]) note(ac, to, 'sawtooth', hz(m), at, dt * 16.4, 0.016 * k, { at: 0.16, lp: 760, det: e, hold: 1 });
  const L = S.lead,
    j = n % L.length,
    x = L[j];
  if (typeof x === 'number') {
    let l = 1;
    while (L[(j + l) % L.length] === '-' && l < 12) l++;
    const m = S.key + x,
      len = dt * l;
    if (S.voice === 'mallet') {
      note(ac, to, 'sine', hz(m), at, 0.42, 0.16 * k);
      note(ac, to, 'sine', hz(m) * 4, at, 0.07, 0.045 * k);
    } else if (S.voice === 'bell') {
      note(ac, to, 'sine', hz(m), at, Math.max(0.55, len * 1.3), 0.13 * k);
      note(ac, to, 'sine', hz(m) * 2.76, at, 0.3, 0.03 * k);
      note(ac, to, 'triangle', hz(m) * 2, at, 0.22, 0.03 * k);
    } else {
      note(ac, to, S.voice === 'saw' ? 'sawtooth' : 'square', hz(m), at, len * 0.98 + 0.03, 0.068 * k, {
        lp: S.voice === 'saw' ? 2300 : 2600,
        hold: 1,
      });
      note(ac, to, 'triangle', hz(m), at, len * 0.98 + 0.03, 0.07 * k, { det: 6, hold: 1 });
    }
  }
  return dt;
}
let ac = null,
  bus = null,
  want = null,
  cur = null,
  n = 0,
  next = 0,
  timer = 0,
  on = true,
  vol = 0.55,
  pace = 1;
function pump() {
  if (!ac || !cur || ac.state !== 'running') return;
  if (next < ac.currentTime - 0.2) next = ac.currentTime + 0.05;
  while (next < ac.currentTime + 0.28) next += play16(ac, bus, cur, n++, next, pace);
}
function change() {
  if (!ac || cur === want) return;
  const old = bus;
  if (old) {
    old.gain.cancelScheduledValues(ac.currentTime);
    old.gain.setTargetAtTime(0, ac.currentTime, 0.12);
    setTimeout(() => old.disconnect(), 900);
  }
  cur = want;
  bus = ac.createGain();
  bus.gain.value = vol * level;
  bus.connect(ac.destination);
  n = 0;
  pace = 1;
  next = ac.currentTime + (old ? 0.25 : 0.06);
  clearInterval(timer);
  if (cur) timer = setInterval(pump, 80);
}
let level = 1; // the music slider
export const tune = {
  level(v) {
    level = v;
    if (bus) bus.gain.setTargetAtTime(vol * v, ac.currentTime, 0.05);
  },
  // wake(context) once sound is allowed; song(name) picks what plays, null for silence
  wake(a) {
    ac = a;
    change();
  },
  song(name, speed = 1) {
    want = on ? name : null;
    tune.name = name;
    if (want !== cur) change();
    pace = speed;
  },
  set on(v) {
    on = v;
    tune.song(tune.name);
  },
  get on() {
    return on;
  },
  duck(s = 0.8) {
    if (!bus) return;
    const t = ac.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setTargetAtTime(vol * level * 0.3, t, 0.03);
    bus.gain.setTargetAtTime(vol * level, t + s, 0.25);
  },
};

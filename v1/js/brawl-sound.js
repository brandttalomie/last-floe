import { get, vol } from './shelf.js';
import { danceTune } from './tunes.js';
// Snowbrawl's sounds and music, all made on the spot: no sound files to load.
let ac = null,
  nb = null,
  out = null,
  mus = null,
  ear = null, // where the sound being made comes from
  next = 0,
  beat = 0,
  tune = 0;
export const audio = { mute: false, music: true };
export function wake() {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const c = ac.createDynamicsCompressor();
      out = ac.createGain();
      out.gain.value = 0.8 * vol('sfx');
      out.connect(c).connect(ac.destination);
      ear = out;
      bus = c;
      mus = ac.createGain();
      mus.gain.value = get('lf-music') === '0' ? 0 : 0.32 * vol('music');
      mus.connect(out);
      nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state !== 'running') ac.resume();
  } catch {}
}
export function hush(m) {
  audio.mute = m;
  if (out) out.gain.value = m ? 0 : 0.8 * vol('sfx');
}
export const speaker = () => ac;
// Sounds made from here on come from this side: -1 left, 1 right. Behind you they are duller. No arguments: straight ahead.
const ears = {};
export function earAt(p = 0, back = false) {
  if (!ac || !out) return;
  const n = Math.round(p * 4);
  if (!n && !back) return void (ear = out);
  const k = n + (back ? 'b' : '');
  if (!ears[k]) {
    const a = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain();
    if (a.pan) a.pan.value = (n / 4) * 0.85;
    a.connect(out);
    ears[k] = a;
    if (back) {
      const f = ac.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 1500;
      f.connect(a);
      ears[k] = f;
    }
  }
  ear = ears[k];
}
let bus; // everything there is to hear, for filming a knockout (js/clip.js)
export const hear = n => {
  bus.connect(n);
  return () => bus.disconnect(n);
};
// The music steps back while somebody is talking.
export function duck(s) {
  if (!mus || get('lf-music') === '0') return;
  const v = 0.32 * vol('music'),
    t = ac.currentTime,
    g = mus.gain;
  g.cancelScheduledValues(t);
  g.setTargetAtTime(v * 0.4, t, 0.08);
  g.setTargetAtTime(v, t + s, 0.3);
}
const on = () => ac && nb && !audio.mute && ac.state === 'running';
function noise(f, q, len, vol, type = 'bandpass', f2, at = 0, to = ear) {
  if (!on()) return;
  const s = ac.createBufferSource(),
    b = ac.createBiquadFilter(),
    v = ac.createGain(),
    t = ac.currentTime + at;
  s.buffer = nb;
  s.loop = true;
  b.type = type;
  b.frequency.setValueAtTime(f, t);
  if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + len);
  b.Q.value = q;
  v.gain.setValueAtTime(vol, t);
  v.gain.exponentialRampToValueAtTime(0.0005, t + len);
  s.connect(b).connect(v).connect(to);
  s.start(t, Math.random() * 0.5);
  s.stop(t + len);
}
function tone(f, f2, len, vol, at = 0, type = 'sine', to = ear) {
  if (!on()) return;
  const o = ac.createOscillator(),
    v = ac.createGain(),
    t = ac.currentTime + at;
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + len);
  v.gain.setValueAtTime(vol, t);
  v.gain.exponentialRampToValueAtTime(0.0005, t + len);
  o.connect(v).connect(to);
  o.start(t);
  o.stop(t + len);
}
const last = {},
  R = Math.random;
const gap = (k, ms) => {
  const n = performance.now();
  if (n - (last[k] || 0) < ms) return true;
  last[k] = n;
  return false;
};
// Every sound takes a loudness from 0 to 1: how close it is to the player.
export const snd = {
  // An emote's tune. Hands back a way to stop it, for when somebody is hit in the middle of one.
  emote: (i, v) => {
    if (!on()) return () => {};
    const bus = ac.createGain(),
      hiss = (f, len, vol, at = 0, f2 = f) => noise(f, 0.8, len, vol, 'bandpass', f2, at, bus);
    let live = true;
    bus.gain.value = v;
    bus.connect(out);
    danceTune(
      i,
      (f, f2, len, vol, at, type) => tone(f, f2, len, vol, at, type, bus),
      (f, q, len, vol, type, f2) => live && noise(f, q, len, vol, type, f2, 0, bus),
      hiss,
    );
    const off = () => {
      if (!live) return;
      live = false;
      bus.gain.setTargetAtTime(0, ac.currentTime, 0.05);
      setTimeout(() => bus.disconnect(), 400);
    };
    setTimeout(off, 9000);
    return off;
  },
  throw: v => {
    noise(700, 0.8, 0.16, 0.34 * v, 'bandpass', 2300);
    if (R() < 0.3) tone(700 + R() * 300, 1150, 0.07, 0.07 * v, 0, 'triangle');
  },
  splat: v => {
    if (gap('sp', 35)) return;
    noise(1300, 0.6, 0.13, 0.7 * v, 'lowpass', 300);
    tone(260, 90, 0.1, 0.32 * v, 0, 'triangle');
  },
  puff: v => {
    if (!gap('pf', 50)) noise(900, 0.5, 0.09, 0.26 * v, 'lowpass', 300);
  },
  brick: v => {
    if (!gap('br', 45)) {
      noise(420, 0.7, 0.17, 0.5 * v, 'lowpass', 130);
      tone(130, 60, 0.1, 0.25 * v);
    }
  },
  hurt: v => {
    if (!gap('hu', 110)) tone(780 + R() * 380, 420, 0.13, 0.2 * v, 0, 'sawtooth');
  },
  squeal: v => {
    if (gap('sq', 260)) return;
    const f = 900 + R() * 300;
    for (let i = 0; i < 4; i++) tone(f * (i % 2 ? 1.25 : 1), f * (i % 2 ? 1 : 1.3), 0.08, 0.14 * v, i * 0.08, 'sawtooth');
  },
  ready: () => tone(1320, 1320, 0.06, 0.2, 0, 'triangle'),
  perfect: () => {
    tone(1320, 1980, 0.1, 0.2, 0, 'square');
    noise(1600, 0.8, 0.2, 0.35, 'bandpass', 4200);
  },
  dodge: v => {
    noise(1200, 1.5, 0.22, 0.3 * v, 'bandpass', 4800);
    tone(880, 1760, 0.14, 0.16 * v, 0.02, 'triangle');
  },
  tag: c => tone(500 + c * 7, 520 + c * 7, 0.07, 0.22, 0, 'square'),
  freeze: v => {
    [1568, 2093, 2637, 3136, 3951].forEach((f, i) => tone(f, f * 1.01, 0.34, 0.09 * v, i * 0.035, 'triangle'));
    noise(5200, 2, 0.35, 0.28 * v, 'highpass');
    tone(170, 65, 0.2, 0.4 * v);
  },
  burst: v => {
    noise(3300, 1, 0.3, 0.5 * v, 'highpass', 6000);
    [784, 988, 1319].forEach((f, i) => tone(f, f, 0.2, 0.13 * v, 0.05 + i * 0.07, 'triangle'));
  },
  wiggle: v => tone(300 + R() * 160, 480, 0.06, 0.16 * v, 0, 'square'),
  dash: v => {
    noise(500, 0.7, 0.34, 0.3 * v, 'bandpass', 1900);
  },
  bowl: v => {
    tone(210, 60, 0.16, 0.5 * v, 0, 'square');
    tone(520, 1200, 0.22, 0.13 * v, 0.05, 'triangle');
  },
  shove: v => {
    tone(120, 55, 0.22, 0.6 * v);
    noise(1700, 1, 0.4, 0.22 * v, 'bandpass', 700);
  },
  splash: v => {
    noise(850, 0.5, 0.7, 0.75 * v, 'lowpass', 190);
    noise(2600, 0.6, 0.4, 0.3 * v, 'bandpass', 900);
  },
  fall: v => tone(1500, 260, 0.6, 0.15 * v, 0, 'triangle'),
  shotgun: v => {
    noise(1500, 0.4, 0.34, 1 * v, 'lowpass', 110);
    tone(170, 38, 0.24, 0.8 * v, 0, 'square');
    noise(2600, 3, 0.05, 0.3 * v, 'bandpass', 1500, 0.28);
    noise(2000, 3, 0.05, 0.3 * v, 'bandpass', 2700, 0.38);
  },
  minigun: v => {
    if (gap('mg', 48)) return;
    noise(1900, 0.6, 0.07, 0.5 * v, 'lowpass', 400);
    tone(230, 80, 0.06, 0.3 * v, 0, 'square');
  },
  bazooka: v => {
    noise(420, 0.6, 0.55, 0.7 * v, 'bandpass', 1800);
    tone(95, 48, 0.3, 0.5 * v);
  },
  grenade: v => {
    snd.throw(v);
    tone(1900, 1900, 0.03, 0.12 * v, 0, 'square');
  },
  tink: v => tone(1350, 900, 0.07, 0.15 * v, 0, 'triangle'),
  flame: v => {
    if (!gap('fl', 90)) noise(520 + R() * 200, 0.5, 0.24, 0.32 * v, 'lowpass', 260);
  },
  saw: (v, any) => {
    if (gap('sw', 60)) return;
    const f = any ? 74 : 104;
    tone(f, f * 1.12, 0.085, 0.34 * v, 0, 'sawtooth');
    tone(f * 2.02, f * 2.3, 0.085, 0.15 * v, 0, 'square');
    if (any) noise(1700, 1, 0.07, 0.3 * v);
  },
  katana: v => {
    noise(2400, 2.5, 0.17, 0.5 * v, 'bandpass', 6500);
    tone(2300, 3300, 0.16, 0.06 * v, 0.02);
  },
  deflect: v => {
    [1870, 2790, 4100].forEach(f => tone(f, f * 0.99, 0.4, 0.09 * v, 0, 'triangle'));
  },
  boom: v => {
    noise(900, 0.3, 0.95, 1.1 * v, 'lowpass', 55);
    tone(115, 26, 0.65, 0.95 * v);
    noise(3400, 0.6, 0.13, 0.5 * v, 'highpass');
  },
  slice: v => {
    noise(1500, 1, 0.1, 0.7 * v, 'bandpass', 380);
    tone(210, 55, 0.16, 0.4 * v, 0.04, 'square');
  },
  shatter: v => {
    for (let i = 0; i < 9; i++) tone(1700 + R() * 2700, 1300 + R() * 1600, 0.13 + R() * 0.2, 0.08 * v, R() * 0.22, 'triangle');
    noise(3800, 0.8, 0.45, 0.7 * v, 'highpass', 7000);
    tone(140, 45, 0.2, 0.5 * v, 0, 'square');
  },
  ding: () => {
    tone(1568, 1568, 0.5, 0.2, 0, 'triangle');
    tone(2349, 2349, 0.6, 0.12, 0.06, 'triangle');
  },
  boing: v => tone(170, 660, 0.3, 0.24 * v, 0, 'triangle'),
  crate: v => tone(330, 660, 0.12, 0.12 * v, 0, 'triangle'),
  take: v => [659, 880, 1175].forEach((f, i) => tone(f, f, 0.1, 0.16 * v, i * 0.06, 'square')),
  cock: v => {
    noise(2100, 3, 0.05, 0.4 * v);
    noise(2900, 3, 0.06, 0.4 * v, 'bandpass', 1900, 0.11);
  },
  dry: v => tone(330, 160, 0.16, 0.2 * v, 0, 'square'),
  empty: () => {
    if (!gap('em', 160)) tone(210, 170, 0.07, 0.15, 0, 'square');
  },
  load: () => tone(520, 700, 0.05, 0.07, 0, 'triangle'),
  shield: v => tone(420, 980, 0.22, 0.18 * v, 0, 'sine'),
  count: n => tone(n ? 523 : 1047, n ? 523 : 1047, n ? 0.14 : 0.5, 0.28, 0, 'square'),
  warn: () => {
    for (let i = 0; i < 3; i++) tone(700, 520, 0.2, 0.2, i * 0.27, 'square');
  },
  crack: () => {
    noise(700, 0.4, 1.1, 0.9, 'lowpass', 70);
    for (let i = 0; i < 6; i++) noise(2500 + R() * 2000, 2, 0.05, 0.5, 'bandpass', 900, R() * 0.5);
  },
  ko: n => {
    const S = [523, 659, 784, 1047, 1319];
    for (let i = 0; i < Math.min(5, n + 1); i++) tone(S[i], S[i], 0.13, 0.18, i * 0.07, 'square');
  },
  win: () =>
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => {
      tone(f, f, 0.22, 0.2, i * 0.12, 'square');
      tone(f / 2, f / 2, 0.22, 0.16, i * 0.12, 'triangle');
    }),
  lose: () => [392, 370, 349, 262].forEach((f, i) => tone(f, i === 3 ? 170 : f * 0.97, i === 3 ? 0.9 : 0.28, 0.18, i * 0.28, 'sawtooth')),
  click: () => tone(600, 800, 0.05, 0.12, 0, 'triangle'),
};
// A bouncy loop that gets busier as the fight heats up. Called every frame; books its notes just ahead of time.
const BASS = [
    [40, 40, 0, 40, 43, 0, 45, 0],
    [40, 40, 0, 40, 47, 0, 45, 43],
    [36, 36, 0, 36, 40, 0, 43, 0],
    [38, 38, 0, 38, 42, 0, 45, 47],
  ],
  LEAD = [64, 67, 71, 67, 69, 67, 64, 62, 64, 0, 67, 71, 74, 71, 69, 67],
  hz = n => 440 * 2 ** ((n - 69) / 12);
export function music(heat = 0, evil = false) {
  if (!on() || !audio.music) {
    next = 0;
    return;
  }
  const now = ac.currentTime,
    len = 60 / (evil ? 158 : 146) / 2;
  if (next < now) next = now + 0.05;
  while (next < now + 0.14) {
    const at = next - now,
      i = beat % 8,
      bar = (beat >> 3) % 4,
      n = BASS[bar][i],
      low = evil ? -3 : 0;
    if (n) tone(hz(n + low), hz(n + low) * 0.995, len * 0.9, 0.55, at, evil ? 'sawtooth' : 'square', mus);
    if (i % 4 === 0) tone(135, 42, 0.13, 1, at, 'sine', mus);
    if (i % 4 === 2) noise(1900, 0.6, 0.11, 0.6, 'bandpass', 900, at, mus);
    if (heat > 0.3 || i % 2) noise(7500, 1, 0.035, 0.3, 'highpass', undefined, at, mus);
    if ((beat >> 5) % 2 || heat > 0.6) {
      const m = LEAD[(beat + tune) % 16];
      if (m) tone(hz(m + low + (bar === 2 ? -4 : 0)), hz(m + low + (bar === 2 ? -4 : 0)), len * 0.8, 0.22, at, 'square', mus);
    }
    beat++;
    next += len;
  }
}
Object.assign(snd, {
  catch: (v, lv) => {
    noise(900, 1, 0.09, 0.5 * v, 'bandpass', 400);
    tone(620 + lv * 110, 930 + lv * 165, 0.13, 0.26 * v, 0, 'square');
  },
  reach: v => noise(1500, 1.2, 0.1, 0.14 * v, 'bandpass', 700),
  fake: v => {
    noise(800, 1, 0.12, 0.2 * v, 'bandpass', 500);
    tone(520, 380, 0.09, 0.1 * v, 0, 'triangle');
  },
  horn: () => {
    for (const f of [196, 247, 294]) tone(f, f * 0.99, 0.7, 0.13, 0, 'sawtooth');
  },
  squish: v => {
    noise(500, 0.6, 0.3, 0.6 * v, 'lowpass', 90);
    tone(300, 55, 0.32, 0.4 * v, 0, 'square');
    tone(900, 1500, 0.16, 0.12 * v, 0.34, 'triangle');
  },
  cannon: v => {
    noise(700, 0.3, 0.8, 1.1 * v, 'lowpass', 50);
    tone(90, 28, 0.5, 1 * v);
  },
  board: v => {
    noise(300, 0.8, 0.16, 0.6 * v, 'lowpass', 90);
    tone(110, 60, 0.12, 0.4 * v);
  },
  fish: v => {
    tone(700, 1100, 0.07, 0.18 * v, 0, 'triangle');
    tone(1100, 1500, 0.07, 0.14 * v, 0.06, 'triangle');
  },
  fishup: v => tone(300, 760, 0.12, 0.12 * v, 0, 'sine'),
  lead: ours => (ours ? [659, 880, 1047] : [523, 440, 349]).forEach((f, i) => tone(f, f, 0.16, 0.22, i * 0.13, 'square')),
  cold: () => [1568, 1319, 1047, 784].forEach((f, i) => tone(f, f * 0.98, 0.3, 0.14, i * 0.1, 'triangle')),
  howl: v => {
    for (const [f, at] of [
      [310, 0],
      [262, 0.5],
      [392, 0.95],
    ]) {
      tone(f * 0.7, f * 1.35, 0.45, 0.16 * v, at, 'triangle');
      tone(f * 1.35, f * 0.95, 1.1, 0.15 * v, at + 0.4, 'triangle');
    }
  },
  growl: v => {
    if (gap('gw', 200)) return;
    for (let i = 0; i < 5; i++) tone(95 + R() * 25, 70, 0.09, 0.2 * v, i * 0.06, 'sawtooth');
    noise(500, 1, 0.16, 0.5 * v, 'bandpass', 1400, 0.22);
  },
  yelp: v => tone(900, 420, 0.16, 0.2 * v, 0, 'triangle') || tone(1200, 500, 0.2, 0.18 * v, 0.17, 'triangle'),
  offer: () => [659, 784, 659, 988].forEach((f, i) => tone(f, f, 0.09, 0.16, i * 0.08, 'triangle')),
  pact: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.18, 0.15, i * 0.09, 'triangle')),
  betray: () => {
    [440, 415, 311, 233].forEach((f, i) => tone(f, f * 0.96, 0.3, 0.17, i * 0.16, 'sawtooth'));
  },
  rumble: v => {
    noise(160, 0.8, 1.6, 0.8 * v, 'lowpass', 70);
    for (let i = 0; i < 3; i++) tone(150 + i * 40, 420 - i * 60, 0.7, 0.1 * v, i * 0.35, 'sine');
  },
  spout: v => {
    noise(500, 0.4, 0.9, 1 * v, 'bandpass', 3200);
    noise(1600, 0.5, 1.2, 0.5 * v, 'highpass', 5000);
    tone(90, 300, 0.5, 0.5 * v);
  },
  chat: v => tone(520 + R() * 200, 760, 0.07, 0.12 * v, 0, 'triangle'),
  join: () => [523, 784].forEach((f, i) => tone(f, f, 0.12, 0.16, i * 0.09, 'triangle')),
});
Object.assign(snd, {
  rifle: v => {
    if (gap('rf', 60)) return;
    noise(2300, 0.5, 0.11, 0.62 * v, 'lowpass', 300);
    tone(300, 70, 0.08, 0.36 * v, 0, 'square');
  },
  smg: v => {
    if (gap('sm', 45)) return;
    noise(2900, 0.7, 0.06, 0.4 * v, 'lowpass', 700);
    tone(380, 130, 0.05, 0.22 * v, 0, 'square');
  },
  sniper: v => {
    noise(3200, 0.3, 0.7, 0.95 * v, 'lowpass', 90);
    tone(210, 34, 0.34, 0.7 * v, 0, 'square');
    noise(2400, 3, 0.05, 0.28 * v, 'bandpass', 1500, 0.55);
    noise(2000, 3, 0.05, 0.28 * v, 'bandpass', 2700, 0.72);
  },
  // out with the old one, in with the new one, and home
  reload: (v, T = 1.5) => {
    noise(1500, 3, 0.05, 0.34 * v, 'bandpass', 900, T * 0.12);
    noise(1100, 3, 0.07, 0.36 * v, 'bandpass', 1900, T * 0.6);
    noise(2600, 3, 0.05, 0.4 * v, 'bandpass', 1500, T * 0.88);
  },
  tick: hd => {
    tone(hd ? 2350 : 1500, hd ? 2350 : 1450, 0.045, hd ? 0.26 : 0.17, 0, 'square');
    if (hd) tone(3140, 3140, 0.12, 0.13, 0.03, 'triangle');
  },
  down: () => {
    tone(980, 980, 0.07, 0.24, 0, 'square');
    tone(1480, 1480, 0.16, 0.24, 0.07, 'square');
    tone(120, 45, 0.2, 0.5);
  },
  rip: v => {
    noise(1800, 1.4, 0.3, 0.75 * v, 'bandpass', 5200);
    tone(620, 160, 0.2, 0.25 * v, 0, 'sawtooth');
  },
  step: v => {
    noise(760 + R() * 240, 0.8, 0.07, 0.42 * v, 'lowpass', 220);
    noise(3600, 1.2, 0.04, 0.09 * v, 'bandpass', 2200, 0.02);
  },
  hop: v => tone(260, 520, 0.12, 0.13 * v, 0, 'triangle'),
});

// Stand-in sounds, made on the spot. The game's own recordings would replace these.
let ac = null,
  out = null,
  buf = null;
export const audio = { on: true };
export function wake() {
  if (ac) return ac.state === 'suspended' && ac.resume();
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    return;
  }
  out = ac.createDynamicsCompressor();
  const g = ac.createGain();
  g.gain.value = 0.55;
  out.connect(g).connect(ac.destination);
  buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
function noise(f, q, len, vol, f2 = f, type = 'lowpass') {
  if (!ac || !audio.on) return;
  const s = ac.createBufferSource(),
    b = ac.createBiquadFilter(),
    g = ac.createGain(),
    t = ac.currentTime;
  s.buffer = buf;
  s.playbackRate.value = audio.slow ? 0.45 : 1;
  b.type = type;
  b.Q.value = q;
  b.frequency.setValueAtTime(f, t);
  b.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + len);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + len);
  s.connect(b).connect(g).connect(out);
  s.start(t, Math.random() * 0.4, len + 0.05);
}
function tone(f, f2, len, vol, type = 'sine') {
  if (!ac || !audio.on) return;
  const o = ac.createOscillator(),
    g = ac.createGain(),
    t = ac.currentTime,
    k = audio.slow ? 0.5 : 1;
  o.type = type;
  o.frequency.setValueAtTime(f * k, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f2 * k), t + len);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + len);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + len + 0.02);
}
const j = () => 0.92 + Math.random() * 0.16;
// Loops: wind, sea and fire, each a filtered hiss whose loudness is set every frame
const loops = {};
export function hum(id, f, q, vol, type = 'lowpass') {
  if (!ac) return;
  const L = (loops[id] ||= (() => {
    const s = ac.createBufferSource(),
      b = ac.createBiquadFilter(),
      g = ac.createGain();
    s.buffer = buf;
    s.loop = true;
    b.type = type;
    g.gain.value = 0;
    s.connect(b).connect(g).connect(out);
    s.start(0, Math.random() * 0.5);
    return { b, g };
  })());
  L.b.Q.value = q;
  L.b.frequency.setTargetAtTime(f * (audio.slow ? 0.6 : 1), ac.currentTime, 0.2);
  L.g.gain.setTargetAtTime(audio.on ? vol : 0, ac.currentTime, 0.15);
}
export const snd = {
  step: (v, ice) => (ice ? tone(900 * j(), 500, 0.04, 0.05 * v, 'triangle') : (noise(1500 * j(), 0.8, 0.07, 0.2 * v, 500), noise(3600 * j(), 1.4, 0.05, 0.07 * v, 1800, 'bandpass'))),
  crackle: v => noise(3000 + Math.random() * 3000, 3, 0.03, 0.28 * v, 1500, 'bandpass'),
  chirp: v => tone(520 * j(), 860 * j(), 0.09, 0.07 * v, 'triangle'),
  poof: v => (noise(1300 * j(), 0.6, 0.16, 0.7 * v, 260), tone(170 * j(), 70, 0.08, 0.3 * v)),
  boing: () => (tone(180, 620, 0.12, 0.5, 'triangle'), setTimeout(() => tone(520, 210, 0.22, 0.3, 'triangle'), 90)),
  cream: v => (noise(700 * j(), 0.8, 0.22, 0.8 * v, 160), tone(260, 80, 0.16, 0.35 * v)),
  pop: v => (tone(1300 * j(), 420, 0.05, 0.4 * v), noise(4200, 1.2, 0.04, 0.3 * v, 2000, 'bandpass')),
  bubble: () => tone(380 * j(), 760 * j(), 0.13, 0.12),
  whump: () => (noise(420, 0.5, 0.2, 1.1, 90), tone(140, 55, 0.14, 0.5)),
  honk: () => ([523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, f * 0.99, 0.14, 0.16, 'square'), i * 70)), noise(5200, 0.6, 0.16, 0.7, 900)),
  plunge: v => (tone(420, 95, 0.13, 0.5 * v), noise(600, 1.4, 0.08, 0.4 * v, 240)),
  roll: v => noise(260 * j(), 0.8, 0.14, 0.4 * v, 120),
  lob: () => noise(700, 1.2, 0.12, 0.35, 2100, 'bandpass'),
  shotgun: () => (noise(5200, 0.4, 0.42, 1.1, 260), tone(150, 38, 0.24, 0.9), setTimeout(() => (noise(2400, 3, 0.05, 0.3, 1800, 'bandpass'), setTimeout(() => noise(1700, 3, 0.06, 0.3, 1200, 'bandpass'), 110)), 260)),
  rifle: () => (noise(4600 * j(), 0.5, 0.13, 0.65, 500), tone(210 * j(), 60, 0.09, 0.45)),
  minigun: () => (noise(3800 * j(), 0.6, 0.07, 0.45, 800), tone(170 * j(), 70, 0.05, 0.35)),
  sniper: () => (noise(7000, 0.4, 0.75, 1.1, 160), tone(190, 34, 0.35, 0.9)),
  bazooka: () => (noise(900, 0.7, 0.5, 0.9, 2600), tone(90, 40, 0.3, 0.7)),
  harpoon: () => (tone(520, 120, 0.12, 0.4, 'triangle'), noise(1800, 1, 0.2, 0.4, 500)),
  flame: () => noise(700 * j(), 0.8, 0.25, 0.32, 380),
  slap: () => (noise(2600, 0.7, 0.1, 1, 500), tone(320, 90, 0.12, 0.6)),
  boom: () => (noise(1500, 0.3, 1.1, 1.4, 60), tone(95, 24, 0.7, 1.1)),
  clink: v => tone(3300 * j() * v, 2900 * v, 0.07, 0.05, 'triangle'),
  thud: v => (tone(120 * j(), 45, 0.12, 0.5 * v), noise(500, 0.6, 0.1, 0.4 * v, 160)),
  splat: () => (noise(900 * j(), 1.4, 0.11, 0.4, 260), tone(240 * j(), 90, 0.08, 0.2)),
  squeal: () => tone(700 * j(), 1500 * j(), 0.16, 0.14, 'sawtooth'),
  wood: () => (noise(1500 * j(), 1.4, 0.08, 0.5, 500), tone(260 * j(), 130, 0.06, 0.3, 'triangle')),
  metal: () => tone(1500 * j(), 1250, 0.28, 0.22, 'triangle'),
  ice: () => (tone(2400 * j(), 1500, 0.1, 0.14, 'triangle'), noise(5200, 2, 0.08, 0.25, 3000, 'bandpass')),
  snow: () => noise(800 * j(), 0.6, 0.09, 0.3, 300),
  glass: () => (noise(6400, 1.5, 0.3, 0.5, 3600, 'highpass'), [0, 40, 90].forEach(t => setTimeout(() => tone(2600 + Math.random() * 1800, 2200, 0.14, 0.1, 'triangle'), t))),
  smash: () => (noise(1900, 0.6, 0.3, 0.9, 200), tone(180, 60, 0.16, 0.5)),
};

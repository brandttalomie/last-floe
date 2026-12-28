// What a host can change, the presets, and the fairness meter.
import { DEFAULTS } from './rules.js';
const x = v => v + '×',
  s = v => v + ' s';
// k: the setting. L: its choices. f: how a choice is written. more: tucked under "More settings".
export const DIALS = [
  { k: 'first', n: 'First attack after', L: [15, 20, 25, 30, 35, 40, 45, 50, 55, 60], f: s },
  { k: 'wait', n: 'Wait between attacks', L: [15, 20, 25, 30, 35, 40, 45, 50, 55, 60], f: s },
  { k: 'short', n: 'Short chores each', L: [1, 2, 3, 4, 5, 6] },
  { k: 'long', n: 'Long chores each', L: [0, 1, 2, 3] },
  { g: 'Sight and attacks' },
  { k: 'seeP', n: 'How far penguins see', L: [0.5, 0.75, 1, 1.25, 1.5, 2], f: x },
  { k: 'seeS', n: 'How far the seal sees', L: [0.5, 0.75, 1, 1.25, 1.5, 2], f: x },
  { k: 'reach', n: 'Attack reach', L: [0, 1, 2], f: v => ['Short', 'Medium', 'Long'][v] },
  { g: 'Meetings' },
  { k: 'calls', n: 'Emergency calls each', L: [0, 1, 2, 3] },
  { k: 'callWait', n: 'Wait before a call', L: [0, 10, 20, 30, 45, 60], f: s },
  { k: 'talk', n: 'Time to talk', L: [0, 15, 30, 45, 60, 90, 120], f: s },
  { k: 'vote', n: 'Time to vote', L: [15, 30, 45, 60, 90, 120], f: s },
  { k: 'hide', n: 'Secret votes', L: [0, 1], f: v => (v ? 'On' : 'Off') },
  { k: 'reveal', n: 'Say if they were the seal', L: [0, 1], f: v => (v ? 'On' : 'Off') },
  { g: 'Chores' },
  { k: 'counter', n: 'Egg counter updates', L: [0, 1, 2], f: v => ['Always', 'At meetings', 'Never'][v] },
  { k: 'visual', n: 'Others can see real chores', L: [0, 1], f: v => (v ? 'On' : 'Off') },
];
export const PRESETS = [
  { n: 'Newcomers', s: 'Gentle. Easy to spot the seal.', c: { first: 45, wait: 30, short: 4, seeP: 1.25, seeS: 1, visual: 1 } },
  { n: 'Quick', s: 'A round for the bus.', c: { first: 20, wait: 15, short: 3, long: 2, talk: 15, vote: 30 } },
  { n: 'Classic', s: 'The one to start with.', c: {} },
  { n: 'Long night', s: 'More to do, more to hide.', c: { first: 40, wait: 20, short: 6, long: 3, talk: 45, vote: 60 } },
  { n: "Seal's night", s: 'The seal is hungry.', c: { first: 30, wait: 15, short: 5, long: 2, reach: 2, seeP: 0.75, seeS: 1.5, reveal: 0, hide: 1 } },
];
export const full = c => ({ ...DEFAULTS, ...c });
export const same = (a, b) => DIALS.every(d => !d.k || full(a)[d.k] === full(b)[d.k]);
export function clean(c) {
  const o = {};
  for (const d of DIALS) if (d.k && d.L.includes(c?.[d.k])) o[d.k] = c[d.k];
  return full(o);
}
// Fitted to simulated rounds with bots in every seat (tools/fit.py): the seal's chance, and the time spent outside meetings.
const FIT = { win: [-0.596, -0.219, -1.072, 1.948, -0.498, -0.238, -0.181, 0.024, 0.001, 0.171, -0.853, 0.36, -0.869, -0.714, 1.327], time: [52.649, 24.541, -2.342, 142.923, -65.691, 2.263, -6.101, -3.675, -4.991, 3.388, 7.717, -5.697, -35.259, -4.434, 40.373], meet: [0.729, -0.149, -0.005, 2.426, -0.982, -0.054, 0.042, -0.011, 0.04, 0.003, -0.105, 0.057, -0.293, -0.132, 0.371] };
export function features(c, lvl, pace) {
  const p = [0.75, 1, 1.3, 1.65][pace],
    eggs = c.short + c.long * 2;
  return [
    1,
    c.first / 30,
    c.wait / 30,
    eggs / 8,
    (eggs / 8) ** 2,
    c.seeP,
    c.seeS,
    c.reach - 1,
    c.calls ? 1 : 0,
    c.callWait / 30,
    lvl === 0 ? 1 : 0,
    lvl === 2 ? 1 : 0,
    p,
    (c.wait / 30) ** 2,
    ((c.wait / 30) * eggs) / 8,
  ];
}
const dot = (a, b) => a.reduce((q, v, i) => q + v * (b[i] || 0), 0);
export function guess(c, lvl = 1, pace = 1) {
  const f = features(c, lvl, pace),
    seal = 1 / (1 + Math.exp(-dot(f, FIT.win))),
    play = Math.max(60, dot(f, FIT.time)),
    meet = Math.max(0.5, dot(f, FIT.meet));
  return { seal, mins: (play + meet * (18 + c.talk * 0.55 + c.vote * 0.35)) / 60 };
}

// Numbers instead of impressions: frame times as they really were, the slowest one in a hundred, and where the time goes.
const F = [],
  C = [],
  N = []; // what was going on in each of them
const low = a => {
  const w = [...a].sort((x, y) => y - x).slice(0, Math.max(1, Math.ceil(a.length / 100)));
  return w.reduce((x, y) => x + y, 0) / w.length;
};
export const perf = {
  now: '',
  frame(ms, cpu) {
    F.push(ms);
    C.push(cpu);
    N.push(this.now);
    if (F.length > 900) F.shift(), C.shift(), N.shift();
  },
  clear() {
    F.length = C.length = N.length = 0;
  },
  // the slowest of each thing that was going on: which weapon was it?
  each() {
    const o = {};
    F.forEach((ms, i) => N[i] && (o[N[i]] ||= []).push(ms));
    return Object.entries(o).map(([k, a]) => ({ k, low: 1000 / low(a) })).sort((a, b) => a.low - b.low);
  },
  count: () => F.length,
  read(n = F.length) {
    const a = F.slice(-n);
    if (a.length < 5) return null;
    const s = [...a].sort((x, y) => y - x),
      avg = a.reduce((x, y) => x + y, 0) / a.length,
      w = s.slice(0, Math.max(1, Math.ceil(s.length / 100))),
      c = C.slice(-n);
    return { fps: 1000 / avg, low: 1000 / (w.reduce((x, y) => x + y, 0) / w.length), ms: avg, worst: s[0], cpu: c.reduce((x, y) => x + y, 0) / c.length, late: a.filter(x => x > 20).length / a.length, n: a.length };
  },
};
// What each part costs, from rounds taken one after another. k is what was switched off, or null for a round with everything on.
// A phone gets slower as it warms up, so each round is held against the full rounds on either side of it, not just the first one.
export function costs(rounds) {
  const full = rounds.map((r, i) => (r.k === null ? i : -1)).filter(i => i >= 0),
    at = i => {
      const a = full.filter(j => j <= i).pop() ?? full[0],
        b = full.find(j => j >= i) ?? a;
      return a === b ? rounds[a].ms : rounds[a].ms + ((rounds[b].ms - rounds[a].ms) * (i - a)) / (b - a);
    };
  // how far a full round strays from the ones beside it: anything smaller than this means nothing
  let noise = 0.03;
  for (let n = 1; n < full.length - 1; n++) {
    const [a, i, b] = full.slice(n - 1, n + 2),
      mid = rounds[a].ms + ((rounds[b].ms - rounds[a].ms) * (i - a)) / (b - a);
    noise = Math.max(noise, Math.abs(rounds[i].ms - mid) / mid);
  }
  noise *= 1.5; // a part has to clear the wobble by a margin before it is blamed
  return { noise, saved: rounds.map((r, i) => ({ k: r.k, share: 1 - r.ms / at(i) })).filter(r => r.k !== null).sort((a, b) => b.share - a.share) };
}

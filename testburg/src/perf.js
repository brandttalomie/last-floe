// Numbers instead of impressions: frame times as they really were, the slowest one in a hundred, and where the time goes.
const F = [],
  C = [];
export const perf = {
  frame(ms, cpu) {
    F.push(ms);
    C.push(cpu);
    if (F.length > 900) F.shift(), C.shift();
  },
  clear() {
    F.length = C.length = 0;
  },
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

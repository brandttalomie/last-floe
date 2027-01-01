// Buildings with corners: an L, a T or a U made of rectangles that share a wall, with a wide opening from one to the next.
// A building is { name, kind, x, z, turn, hue, hearth, parts: [[u0, w0, u1, w1], ...], doors: [[u, w], ...] }, all in meters from its
// own middle, doors on an outer wall. Windows, inside walls, hiding places and loot are worked out from that, the same every time.
// Each part becomes a plan like the ones in brawl-maps.js, so whatever knows about buildings knows about these too.
const near = (a, b, d = 0.02) => Math.abs(a - b) < d,
  hyp = Math.hypot;
export const DOOR = 0.95, // half a doorway
  PANE = 0.75, // half a window
  ARCH = 1.5; // half an opening between two parts, at most
const KINDS = ['locker', 'crate', 'bed', 'barrel'];
export function plansOf(b) {
  return b.parts.map(([u0, w0, u1, w1], i) => {
    const U = (u0 + u1) / 2,
      W = (w0 + w1) / 2,
      hu = (u1 - u0) / 2,
      hw = (w1 - w0) / 2;
    // the four walls: which way each looks, how long it is, and what is in it as [middle, half, kind]
    const walls = [
      ['front', hu, (u, w) => near(w, hw), 0, ([a, , c]) => [a - U, c - U]],
      ['back', hu, (u, w) => near(w, -hw), 0, ([a, , c]) => [a - U, c - U]],
      ['left', hw, u => near(u, -hu), 1, ([, a, , c]) => [a - W, c - W]],
      ['right', hw, u => near(u, hu), 1, ([, a, , c]) => [a - W, c - W]],
    ];
    const sides = {},
      spots = []; // openings, as [u, w]
    let joins = 0;
    for (const [side, half, on, t, span] of walls) {
      const L = [],
        at = c => (t ? [side === 'left' ? -hu : hu, c] : [c, side === 'back' ? -hw : hw]);
      b.parts.forEach((q, j) => {
        if (j === i) return;
        const touch = { front: near(q[1], w1), back: near(q[3], w0), left: near(q[2], u0), right: near(q[0], u1) }[side];
        if (!touch) return;
        const [p, r] = span(q),
          lo = Math.max(-half, p),
          hi = Math.min(half, r);
        if (hi - lo < 1.6) return;
        joins++;
        const c = (lo + hi) / 2,
          gap = Math.min(ARCH, (hi - lo) / 2 - 0.35);
        // the first of the two builds the wall, with an opening in it; the other leaves its side of it out
        L.push(i < j ? [c, gap, 'arch'] : [c, (hi - lo) / 2, 'none', gap]);
        spots.push(at(c));
      });
      for (const [u, w] of b.doors) {
        const c = t ? w - W : u - U;
        if (!on(u - U, w - W) || Math.abs(c) > half - DOOR - 0.15 || L.some(q => Math.abs(q[0] - c) < q[1] + DOOR)) continue;
        L.push([c, DOOR, 'door']);
        spots.push(at(c));
      }
      L.sort((p, q) => p[0] - q[0]);
      // windows in what is left, with enough wall between them to stand behind
      let from = -half;
      const free = [];
      for (const q of [...L, [half, 0]]) {
        free.push([from, q[0] - q[1]]);
        from = q[0] + q[1];
      }
      for (const [lo, hi] of free) {
        const n = Math.min(3, Math.floor((hi - lo - 0.8) / 3.1));
        for (let k = 0; k < n; k++) L.push([lo + ((k + 0.5) * (hi - lo)) / n, PANE, 'pane']);
      }
      sides[side] = L.sort((p, q) => p[0] - q[0]);
    }
    // a long part gets a wall across it, with an opening to one side
    const inner = [],
      gaps = [],
      long = hu >= hw ? 0 : 1,
      len = long ? hw : hu,
      wide = long ? hu : hw;
    if (len > 5.4 && wide > 2.6) {
      const busy = [...(long ? [sides.left, sides.right] : [sides.front, sides.back])].flat().map(q => (q[2] === 'none' ? [q[0], q[3]] : q)); // no wall in the middle of a way through
      const c = [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4].find(c => busy.every(q => Math.abs(q[0] - c) > q[1] + 0.35));
      if (c !== undefined) {
        const g = (b.parts.length + i) % 2 ? wide * 0.35 : -wide * 0.35,
          put = (lo, hi) => hi - lo > 0.4 && inner.push(long ? [(lo + hi) / 2, c, (hi - lo) / 2, 0] : [c, (lo + hi) / 2, (hi - lo) / 2, 1]);
        put(-wide, g - 1.15);
        put(g + 1.15, wide);
        gaps.push(long ? [g, c, 1] : [c, g]);
      }
    }
    const clear = (u, w, d, D) =>
      spots.every(q => hyp(q[0] - u, q[1] - w) > D) &&
      gaps.every(q => hyp(q[0] - u, q[1] - w) > D) &&
      inner.every(([U, V, half, t]) => {
        const a = Math.max(0, Math.abs((t ? w : u) - (t ? V : U)) - half),
          c = Math.abs((t ? u : w) - (t ? U : V));
        return hyp(a, c) > d;
      });
    const hide = [],
      area = 4 * hu * hw;
    let chimney = null;
    if (b.hearth === i)
      for (let u = hu - 0.9; u > -hu + 0.8 && !chimney; u -= 0.3)
        if (clear(u, -hw + 0.7, 1.1, 2.2) && sides.back.every(q => q[2] !== 'none' && (q[2] === 'pane' ? Math.abs(q[0] - u) > 1.6 : true))) {
          chimney = [u, -hw + 0.7];
          hide.push([...chimney, 'hearth', 2]);
        }
    const n = Math.min(4, Math.max(1, Math.round(area / 45)));
    let k = i;
    for (const [a, c] of [
      [-1, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
    ]) {
      const u = a * (hu - 0.7),
        w = c * (hw - 0.7);
      if (hide.length < n + (chimney ? 1 : 0) && clear(u, w, 1, 1.75) && hide.every(q => hyp(q[0] - u, q[1] - w) > 1.8))
        hide.push([u, w, KINDS[k++ % 4]]);
    }
    const loot = [],
      m = Math.max(1, Math.round(area / 38));
    for (let q = 0; q < 60 && loot.length < m; q++) {
      const u = (((q * 0.618 + 0.31) % 1) * 2 - 1) * (hu - 1.1),
        w = (((q * 0.414 + 0.57) % 1) * 2 - 1) * (hw - 1.1);
      if (clear(u, w, 0.8, 0.9) && [...hide, ...loot].every(p => hyp(p[0] - u, p[1] - w) > 1.5)) loot.push([u, w]);
    }
    // the way into the pipes, in a corner that is still free
    if (b.vent === i)
      for (const [a, c] of [
        [-1, 1],
        [1, -1],
        [1, 1],
        [-1, -1],
      ]) {
        const u = a * (hu - 1.1),
          w = c * (hw - 1.1);
        if (hide.some(q => q[2] === 'vent') || !clear(u, w, 1, 1.75) || hide.some(q => hyp(q[0] - u, q[1] - w) < 1.6)) continue;
        hide.push([u, w, 'vent', 1]);
      }
    const co = Math.cos(b.turn),
      si = Math.sin(b.turn);
    return {
      P: {
        kind: b.kind,
        flat: 1,
        hu,
        hw,
        sides,
        in: inner,
        gaps,
        hide,
        loot,
        chimney,
        hue: b.hue,
        joins,
        sign: i === (b.sign || 0),
        masts: b.masts?.[i],
        bow: b.bow === i ? 1 : 0,
      },
      x: b.x + U * co + W * si,
      z: b.z - U * si + W * co,
      a: b.turn,
    };
  });
}

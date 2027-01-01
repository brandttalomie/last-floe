// What stands between two spots in the Flipper Games, height included: walls with their windows, floors, roofs, chimneys, masts and
// the bows of ships. Bullets, snowballs, rockets, blades and blasts all ask here, so whatever looks solid stops all of them alike.
// It has to agree with the pictures: brawl-camp.js and brawl-town.js draw the buildings from the same numbers.
import { WALLH, RH, THICK, SILL, HEAD, turn, into } from './brawl-maps.js';
const hyp = Math.hypot;
export const LOW = 1.5; // how high a snow wall from the wall kit is
export const RISE = 0.52, // how steep a pitched roof is, and how far it hangs over: across the ridge, and along it
  EAVE = 0.5,
  GABLE = 0.45;
// A solid is everything on the inner side of its faces. Each face: [u, y, w, far]: out of the building's own space, see brawl-maps.js.
const box = (kind, u, w, hu, hw, y0, y1) => ({
  kind,
  u,
  w,
  hu,
  hw,
  y0,
  y1,
  r: hyp(hu, hw),
  F: [
    [1, 0, 0, u + hu],
    [-1, 0, 0, hu - u],
    [0, 0, 1, w + hw],
    [0, 0, -1, hw - w],
    [0, 1, 0, y1],
    [0, -1, 0, -y0],
  ],
});
function partsOf(h) {
  const L = [],
    P = h.P;
  for (const b of h.walls) {
    const put = (y0, y1) => L.push(box('wall', b.u, b.w, b.t ? b.hw : b.hu, b.t ? b.hu : b.hw, y0, y1));
    if (b.open) {
      put(0, SILL);
      put(HEAD, WALLH);
    } else put(0, WALLH);
  }
  for (const d of h.doors) if (d[8] !== 'none') L.push(box('beam', d[4], d[5], d[6] ? THICK : d[7] + 0.05, d[6] ? d[7] + 0.05 : THICK, 1.9, WALLH));
  if (h.flat) L.push(box('roof', 0, 0, h.hu + 0.15, h.hw + 0.15, WALLH, RH));
  else {
    // a pitched roof, attic and all, and the strip that hangs over on either side
    const top = WALLH + h.hw * RISE + 0.15,
      n = 1 / hyp(1, RISE);
    const g = box('gable', 0, 0, h.hu + GABLE, h.hw + EAVE, WALLH, top);
    g.F.splice(4, 1, [0, n, RISE * n, top * n], [0, n, -RISE * n, top * n]);
    L.push(g);
    for (const q of [-1, 1]) L.push(box('eave', 0, q * (h.hw + EAVE / 2), h.hu + GABLE, EAVE / 2, WALLH - RISE * EAVE, WALLH));
    if (h.kind !== 'shed') L.push(box('stack', h.hu * 0.55, -h.hw * 0.4, 0.42, 0.42, WALLH, top + 0.95));
  }
  if (P.chimney) L.push(box('stack', ...P.chimney, 0.6, 0.6, RH, RH + 1));
  for (const [u, l] of P.masts || []) L.push(box('mast', u, 0, 0.13, 0.13, RH, RH + l));
  if (P.bow)
    for (let i = 0; i < 4; i++) {
      // the bow, in four slices: narrower and higher the further out it goes
      const s = 0.41 + i * 0.82;
      L.push(
        box(
          'bow',
          h.hu + 0.1 + s,
          0,
          0.42,
          (h.hw + 0.15) * (1 - s / 3.3) * 0.9,
          s < 1.7 ? 0.95 + 0.2 * s : 1.3 + (s - 1.7) * 1.3,
          RH + 0.4 + s * 0.2,
        ),
      );
    }
  return L;
}
const known = new WeakMap();
const parts = M => {
  let L = known.get(M);
  if (!L) known.set(M, (L = M.houses.map(h => ({ h, L: partsOf(h), r: h.r + (h.P.bow ? 3.6 : 0.8) }))));
  return L;
};
const E = 1e-9;
// Goes through the faces of one solid. a, b: from and to, in its space. Returns [how far along, the face], or null.
function cut(F, a, b, pad) {
  let t0 = -1,
    t1 = 1,
    f0 = null,
    near = -1e9,
    fn = null;
  for (const f of F) {
    const d0 = f[0] * a[0] + f[1] * a[1] + f[2] * a[2] - f[3] - pad,
      d1 = f[0] * b[0] + f[1] * b[1] + f[2] * b[2] - f[3] - pad;
    if (d0 > near) {
      near = d0;
      fn = f;
    }
    if (d0 >= 0) {
      if (d1 >= d0 - E) return null;
      const t = d0 / (d0 - d1);
      if (t > t0) {
        t0 = t;
        f0 = f;
      }
    } else if (d1 > 0) t1 = Math.min(t1, d0 / (d0 - d1));
    if (t0 > t1) return null;
  }
  if (f0) return [t0, f0];
  // already in it: the way out is open, any further in is not
  const v = fn[0] * (b[0] - a[0]) + fn[1] * (b[1] - a[1]) + fn[2] * (b[2] - a[2]);
  return v < -E ? [0, fn] : null;
}
// The first solid thing on the straight line from x, y, z to X, Y, Z, or null. t: how far along (0 to 1). n: which way its face looks.
// pad: how fat the thing in flight is. skip: a kind to look past.
export function ray(s, M, x, y, z, X, Y, Z, pad = 0, skip = '') {
  const dx = X - x,
    dz = Z - z,
    l2 = dx * dx + dz * dz || E;
  let best = null;
  const miss = (cx, cz, r) => {
    const u = Math.max(0, Math.min(1, ((cx - x) * dx + (cz - z) * dz) / l2));
    return hyp(x + dx * u - cx, z + dz * u - cz) > r + pad + 0.01;
  };
  for (const { h, L, r } of parts(M)) {
    if (miss(h.x, h.z, r)) continue;
    const [a, c] = into(h, x, z),
      [A, C] = into(h, X, Z);
    for (const o of L) {
      if (o.kind === skip || Math.min(y, Y) > o.y1 + pad || Math.max(y, Y) < o.y0 - pad) continue;
      const q = cut(o.F, [a, y, c], [A, Y, C], pad);
      if (q && (!best || q[0] < best.t)) best = { t: q[0], f: q[1], h, kind: o.kind };
    }
  }
  if (best) {
    const [u, up, w] = best.f;
    best.n = [u * best.h.co + w * best.h.si, up, -u * best.h.si + w * best.h.co];
  }
  for (const b of s.wall) {
    if (!b.low || miss(b.x, b.z, b.hu + b.hw)) continue;
    const co = Math.cos(b.a),
      si = Math.sin(b.a),
      own = (px, pz) => [(px - b.x) * co - (pz - b.z) * si, (px - b.x) * si + (pz - b.z) * co],
      [a, c] = own(x, z),
      [A, C] = own(X, Z),
      q = cut(box('low', 0, 0, b.hu, b.hw, 0, LOW).F, [a, y, c], [A, Y, C], pad);
    if (q && (!best || q[0] < best.t))
      best = { t: q[0], kind: 'low', gid: b.gid, x: b.x, z: b.z, n: [q[1][0] * co + q[1][2] * si, q[1][1], -q[1][0] * si + q[1][2] * co] };
  }
  return best;
}
// Can a blast at x, y, z get at somebody? Only if there is a clear line to their feet, their belly or their head.
export const bare = (s, M, x, y, z, q) =>
  [0.3, 0.8, 1.35].some(k => !ray(s, M, x, Math.max(0.2, y), z, q.x, Math.max(0, q.y || 0) + k, q.z, 0, q.nest >= 0 ? 'stack' : ''));
// A pitched roof underneath: how high it is there, and which way is down. Nobody can stand on one for long.
export function roofAt(M, x, z) {
  for (const h of M.houses) {
    if (h.flat || Math.abs(x - h.x) > h.r + 1 || Math.abs(z - h.z) > h.r + 1) continue;
    const [u, w] = into(h, x, z);
    if (Math.abs(u) > h.hu + GABLE || Math.abs(w) > h.hw + EAVE) continue;
    const q = w < 0 ? -1 : 1,
      away = h.kind !== 'shed' && q < 0 && w > -h.hw * 0.4 && Math.abs(u - h.hu * 0.55) < 0.95 ? (u > h.hu * 0.55 ? 0.9 : -0.9) : 0; // round the chimney
    const [X, Z] = turn(h, u + away, w + q);
    return { y: WALLH + h.hw * RISE + 0.15 - RISE * Math.abs(w), dx: X - x, dz: Z - z };
  }
  return null;
}
// Chimneys, masts and bows push a body aside like walls do. Up in the air so do the walls, a little at a time.
export function aside(M, p, r) {
  const y = Math.max(0, p.y);
  for (const { h, L, r: R } of parts(M)) {
    if (Math.abs(p.x - h.x) > R + 1 || Math.abs(p.z - h.z) > R + 1) continue;
    for (const o of L) {
      const wall = o.kind === 'wall';
      if (wall ? y <= 1.2 || y > 1.95 : o.kind !== 'stack' && o.kind !== 'mast' && o.kind !== 'bow') continue;
      if (o.y0 > y + 1.4 || o.y1 < y + 0.05) continue;
      const [u, w] = into(h, p.x, p.z),
        du = u - Math.max(o.u - o.hu, Math.min(o.u + o.hu, u)),
        dw = w - Math.max(o.w - o.hw, Math.min(o.w + o.hw, w)),
        d = hyp(du, dw);
      if (d >= r) continue;
      let nu, nw, deep;
      if (d > 1e-5) [nu, nw, deep] = [du / d, dw / d, r - d];
      else {
        // right inside it: out by the nearest side
        const a = o.hu - Math.abs(u - o.u),
          b = o.hw - Math.abs(w - o.w);
        [nu, nw, deep] = a < b ? [u < o.u ? -1 : 1, 0, a + r] : [0, w < o.w ? -1 : 1, b + r];
      }
      deep = Math.min(deep, wall ? 0.1 : 0.16);
      const x = nu * h.co + nw * h.si,
        z = -nu * h.si + nw * h.co,
        v = -(p.vx * x + p.vz * z);
      p.x += x * deep;
      p.z += z * deep;
      if (v > 0) {
        p.vx += x * v;
        p.vz += z * v;
      }
    }
  }
}

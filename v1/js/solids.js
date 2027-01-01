// (Tried out in testburg/src/solids.js.)
// What a tumbling body can bump into, in games that keep walls: upright boxes and drums. out(p, r) moves a point p of size r out of it.

const push = (p, nx, ny, nz, d) => {
  // keep a little of the slide, give back a little of the bounce
  const vx = p.x - p.ox,
    vy = p.y - p.oy,
    vz = p.z - p.oz,
    into = -(vx * nx + vy * ny + vz * nz);
  p.x += nx * d;
  p.y += ny * d;
  p.z += nz * d;
  p.ox = p.x - (vx + nx * into * 1.25) * 0.94;
  p.oy = p.y - (vy + ny * into * 1.25) * 0.94;
  p.oz = p.z - (vz + nz * into * 1.25) * 0.94;
};
export function box(x, z, hw, hd, y0, y1, a = 0) {
  const c = Math.cos(a),
    s = Math.sin(a),
    o = {
      x,
      z,
      hw,
      hd,
      y0,
      y1,
      a,
      out(p, r) {
        if (p.y > y1 + r || p.y < y0 - r) return;
        const dx = p.x - o.x,
          dz = p.z - o.z,
          u = dx * c - dz * s,
          w = dx * s + dz * c,
          a1 = hw + r - Math.abs(u),
          a2 = hd + r - Math.abs(w),
          a3 = y1 + r - p.y;
        if (a1 <= 0 || a2 <= 0) return;
        if (a3 < a1 && a3 < a2) push(p, 0, 1, 0, a3);
        else if (a1 < a2) push(p, Math.sign(u) * c, 0, -Math.sign(u) * s, a1);
        else push(p, Math.sign(w) * s, 0, Math.sign(w) * c, a2);
      },
    };
  return o;
}
export function drum(x, z, R, y0, y1) {
  const o = {
    x,
    z,
    R,
    y0,
    y1,
    out(p, r) {
      if (p.y > y1 + r || p.y < y0 - r) return;
      const dx = p.x - o.x,
        dz = p.z - o.z,
        d = Math.hypot(dx, dz) || 0.01,
        a = R + r - d,
        b = y1 + r - p.y;
      if (a <= 0) return;
      b < a ? push(p, 0, 1, 0, b) : push(p, dx / d, 0, dz / d, a);
    },
  };
  return o;
}

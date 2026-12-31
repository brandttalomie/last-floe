// Everything a body, a crate lid or a cape can bump into: upright boxes and drums. out(p, r) moves a point p of size r out of it.
export const solids = [];
let ids = 0;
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
  o.id = ++ids;
  solids.push(o);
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
  o.id = ++ids;
  solids.push(o);
  return o;
}
// Something that moves and turns: a box or a ball, wherever its model is. A tumbling body that runs into it gives it a kick
export function moving(m, [a, b, c], round, light) {
  const L = [0, 0, 0],
    o = {
      x: m.position.x,
      z: m.position.z,
      cy: 0,
      light,
      stamp: '',
      // for the paths penguins look for: a new one only once it has really gone somewhere else
      moved(x, y, z) {
        o.x = x;
        o.z = z;
        o.cy = y;
        if (!light) o.stamp = Math.round(x * 3) + ',' + Math.round(z * 3);
      },
      out(p, r) {
        const e = m.matrixWorld.elements,
          dx = p.x - e[12],
          dy = p.y - e[13],
          dz = p.z - e[14],
          far = a + b + c + r;
        if (dx > far || dx < -far || dz > far || dz < -far) return;
        // in its own directions, from its middle
        const k = 1 / (e[0] * e[0] + e[1] * e[1] + e[2] * e[2]);
        L[0] = (dx * e[0] + dy * e[1] + dz * e[2]) * k;
        L[1] = (dx * e[4] + dy * e[5] + dz * e[6]) * k - b;
        L[2] = (dx * e[8] + dy * e[9] + dz * e[10]) * k;
        let nx, ny, nz, d;
        if (round) {
          const l = Math.hypot(...L) || 0.01;
          d = a + r - l;
          if (d <= 0) return;
          [nx, ny, nz] = L.map(v => v / l);
        } else {
          const u = a + r - Math.abs(L[0]),
            v = b + r - Math.abs(L[1]),
            w = c + r - Math.abs(L[2]);
          if (u <= 0 || v <= 0 || w <= 0) return;
          nx = ny = nz = 0;
          if (v < u && v < w) (ny = Math.sign(L[1])), (d = v);
          else if (u < w) (nx = Math.sign(L[0]) || 1), (d = u);
          else (nz = Math.sign(L[2]) || 1), (d = w);
        }
        const X = nx * e[0] + ny * e[4] + nz * e[8],
          Y = nx * e[1] + ny * e[5] + nz * e[9],
          Z = nx * e[2] + ny * e[6] + nz * e[10],
          into = -((p.x - p.ox) * X + (p.y - p.oy) * Y + (p.z - p.oz) * Z);
        if (r > 0.12 && into > 0.002) o.kick?.(o.thing, p.x, p.y, p.z, -X * into, -Y * into, -Z * into);
        push(p, X, Y, Z, light ? d * 0.5 : d);
      },
    };
  o.id = ++ids;
  solids.push(o);
  return o;
}

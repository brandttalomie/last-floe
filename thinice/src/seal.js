// The leopard seal, half out of its penguin suit. Shapes are lofted (rings along a spine) and painted, not stacked from balls.
import { ci, ei, It as Mesh, Mt as Group, at as Lit, ai as Basic, xe as Sphere, Gt as Cone, Pi as Box, ge as Cylinder, Si as merge, Sb as ink } from './engine.js';
import { brushed, toTexture } from './paint.js';
const TAU = Math.PI * 2,
  Q = Math.PI / 2;
let seed = 5;
const R = (a = 1, b = 0) => b + (a - b) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
const lerp = (a, b, t) => a + (b - a) * t;
const canvas = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  g.lineCap = g.lineJoin = 'round';
  f(g, w, h);
  return toTexture(c, 4);
};
// a smooth curve through rows of numbers; the first number of each row is where it sits along the spine
const along = (rows, n) => {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const f = (i / n) * (rows.length - 1),
      k = Math.min(rows.length - 2, Math.floor(f)),
      t = f - k,
      P = [rows[Math.max(0, k - 1)], rows[k], rows[k + 1], rows[Math.min(rows.length - 1, k + 2)]];
    out.push(P[1].map((_, j) => 0.5 * (2 * P[1][j] + (P[2][j] - P[0][j]) * t + (2 * P[0][j] - 5 * P[1][j] + 4 * P[2][j] - P[3][j]) * t * t + (3 * P[1][j] - P[0][j] - 3 * P[2][j] + P[3][j]) * t ** 3)));
  }
  return out;
};
// at(i, a) gives a point for ring i and angle a (0 = the back or top, half way = the belly). u runs round, v runs along.
function skin(rings, round, at) {
  const P = [],
    U = [],
    I = [],
    w = round + 1;
  for (let i = 0; i <= rings; i++)
    for (let j = 0; j <= round; j++) {
      P.push(...at(i, (j / round) * TAU));
      U.push(j / round, i / rings);
    }
  for (let i = 0; i < rings; i++)
    for (let j = 0; j < round; j++) {
      const a = i * w + j;
      I.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
    }
  const g = new ci();
  g.setAttribute('position', new ei(new Float32Array(P), 3));
  g.setAttribute('uv', new ei(new Float32Array(U), 2));
  g.setIndex(I);
  g.computeVertexNormals();
  // the two edges of the seam share one normal
  const N = g.attributes.normal;
  for (let i = 0; i <= rings; i++) {
    const a = i * w,
      b = a + round,
      n = [N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)],
      l = Math.hypot(...n) || 1;
    for (const k of [a, b]) N.setXYZ(k, n[0] / l, n[1] / l, n[2] / l);
  }
  return g;
}
// rows [z, y, half width, up, down]: a shape that points forward
const forward = (rows, n, round) => {
  const S = along(rows, n);
  return skin(n, round, (i, a) => {
    const [z, y, w, u, d] = S[i],
      c = Math.cos(a);
    return [-Math.sin(a) * w, y + c * (c > 0 ? u : d), z];
  });
};
// rows [y, z, half width, back, front]: a shape that stands up
const upright = (rows, n, round, rim) => {
  const S = along(rows, n);
  return skin(n, round, (i, a) => {
    const [y, z, w, b, f] = S[i],
      c = Math.cos(a);
    return [-Math.sin(a) * w, rim ? rim(y, a) : y, z - c * (c > 0 ? b : f)];
  });
};

// ---- paint ---------------------------------------------------------------------------------------------------------------
const DARK = '#3d4c5c',
  MID = '#647686',
  PALE = '#e9eceb',
  MEAT = '#a8222b',
  GUM = '#e4606a';
const spots = (g, w, h, n, u0, u1, v0, v1, col, r0, r1) => {
  for (let i = 0; i < n; i++) {
    const x = R(u1, u0) * w,
      y = R(v1, v0) * h,
      r = R(r1, r0),
      t = R(3);
    for (const X of [x, w - x]) {
      g.fillStyle = col[i % col.length];
      g.beginPath();
      for (let k = 0; k <= 18; k++) {
        const a = (k / 18) * TAU,
          q = r * (0.85 + 0.14 * Math.sin(a * 3 + t + i) + 0.1 * Math.sin(a * 2 + i));
        g[k ? 'lineTo' : 'moveTo'](X + Math.cos(a) * q, y + Math.sin(a) * q * 1.25);
      }
      g.fill();
    }
  }
};
// a dark back that breaks up into spots and fades to a pale belly. edge: how far round the dark comes (0 to .5)
const coat = (g, w, h, edge) => {
  g.fillStyle = PALE;
  g.fillRect(0, 0, w, h);
  for (const [k, c] of [[0.075, '#a9b5bd'], [0.03, MID], [-0.03, DARK]]) {
    g.fillStyle = c;
    for (const s of [0, 1]) {
      g.beginPath();
      g.moveTo(s * w, 0);
      for (let y = 0; y <= h; y += 6) {
        const e = (edge(y / h) + k + Math.sin(y * 0.09 + k * 40) * 0.012 + Math.sin(y * 0.23) * 0.006) * w;
        g.lineTo(s ? w - e : e, y);
      }
      g.lineTo(s * w, h);
      g.fill();
    }
  }
  // wet fur: long strokes along the body
  for (let i = 0; i < 260; i++) {
    const x = R(w),
      y = R(h),
      u = Math.min(x, w - x) / w;
    g.strokeStyle = u < edge(y / h) ? (i % 2 ? 'rgba(130,155,175,.3)' : 'rgba(22,32,46,.35)') : i % 2 ? 'rgba(150,165,178,.35)' : 'rgba(255,255,255,.6)';
    g.lineWidth = R(3.4, 1.2);
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + R(5, -5), y + 14, x + R(6, -6), y + R(46, 18));
    g.stroke();
  }
  spots(g, w, h, 34, 0.02, 0.2, 0, 1, ['#8fa3b1', '#1f2b39', '#1f2b39'], 4, 10);
  spots(g, w, h, 40, 0.24, 0.44, 0, 1, ['#51616f', '#6d7f8d', '#3d4c5c'], 3.5, 9);
};

export function sealShape(scene) {
  const matOf = map => brushed(new Lit({ map, roughness: 0.42 }), 'floor'),
    plain = (c, r = 0.5) => brushed(new Lit({ color: c, roughness: r }), 'floor'),
    glow = c => new Basic({ color: c, toneMapped: false });
  const group = (p, x = 0, y = 0, z = 0) => {
    const g = new Group();
    g.position.set(x, y, z);
    p.add(g);
    return g;
  };
  const put = (p, geo, mat, x = 0, y = 0, z = 0, rot, scale, line = true) => {
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    rot && m.rotation.set(...rot);
    scale && m.scale.set(...scale);
    m.castShadow = m.receiveShadow = !mat.isMeshBasicMaterial;
    line && ink(m);
    p.add(m);
    return m;
  };
  // many small things of one colour in one mesh: [geometry, position, turn, stretch]
  const bake = L =>
    merge(
      L.map(([g, p, r = [0, 0, 0], s = [1, 1, 1]]) => {
        const d = new Group();
        d.position.set(...p);
        d.rotation.set(...r);
        d.scale.set(...s);
        d.updateMatrix();
        const q = g.clone();
        q.deleteAttribute('uv');
        q.applyMatrix4(d.matrix);
        return q;
      }),
    );
  const ball = (r, a = 18, b = 12) => new Sphere(r, a, b),
    cone = (r, h, n = 7) => new Cone(r, h, n);
  const root = new Group(),
    body = group(root, 0, 0.72, 0),
    neck = group(body, 0, 0.98, 0.06),
    head = group(neck, 0, 0.02, 0),
    jaw = group(head, 0, 0.1, 0.08),
    arms = [-1, 1].map(s => group(body, s * 0.47, 0.6, 0.06));
  const black = plain('#1a2733', 0.7),
    ivory = plain('#fff6dc', 0.35),
    orange = plain('#f27a2c', 0.6);

  // ---- the suit: torn open at the front, zip and all ---------------------------------------------------------------------
  {
    const front = a => Math.exp(-(((a - Math.PI) / 0.62) ** 2)),
      top = 1.0,
      rim = a => top - 0.5 * front(a);
    const rows = [
      [0.02, 0, 0.1, 0.1, 0.1],
      [0.05, 0, 0.44, 0.42, 0.42],
      [0.26, 0, 0.66, 0.62, 0.62],
      [0.52, 0, 0.69, 0.64, 0.64],
      [0.8, 0, 0.62, 0.57, 0.58],
      [1.0, 0, 0.6, 0.54, 0.56],
    ];
    const suit = canvas(512, 256, (g, w, h) => {
      g.fillStyle = '#1b2a38';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 240; i++) {
        g.strokeStyle = i % 2 ? 'rgba(80,110,135,.3)' : 'rgba(6,12,20,.4)';
        g.lineWidth = R(3, 1);
        const x = R(w),
          y = R(h);
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + R(4, -4), y + R(26, 10));
        g.stroke();
      }
      g.fillStyle = '#f2f0e6';
      g.beginPath();
      g.ellipse(w / 2, h * 0.36, w * 0.155, h * 0.62, 0, 0, TAU);
      g.fill();
      g.setLineDash([7, 6]);
      g.strokeStyle = '#8b98a3';
      g.lineWidth = 2.5;
      g.beginPath();
      g.ellipse(w / 2, h * 0.36, w * 0.138, h * 0.585, 0, 0, TAU);
      g.stroke();
      // seams up the sides, where somebody has mended it
      for (const x of [w * 0.24, w * 0.76]) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      g.setLineDash([]);
      g.fillStyle = '#c9d2d8';
      g.fillRect(w / 2 - 6, 0, 12, h);
      g.fillStyle = '#d99a14';
      for (let y = 4; y < h; y += 9) g.fillRect(w / 2 - (((y / 9) | 0) % 2 ? 7 : 1), y, 8, 5);
    });
    const geo = upright(rows, 22, 44, (y, a) => (y < 0.3 ? y : 0.3 + ((y - 0.3) / 0.7) * (rim(a) - 0.3)));
    put(root, geo, matOf(suit));
    // the turned-out edge, lined in pink, with teeth down both sides of the zip
    const edge = a => {
        const t = rim(a),
          k = 1 + 0.05 * front(a);
        return [-Math.sin(a) * 0.615 * k, t, -Math.cos(a) * (Math.cos(a) > 0 ? 0.555 : 0.585) * (1 + front(a) * 0.1)];
      },
      r = 0.052;
    put(root, skin(64, 8, (i, b) => {
      const a = (i / 64) * TAU,
        p = edge(a),
        l = Math.hypot(p[0], p[2]);
      return [p[0] + (p[0] / l) * Math.cos(b) * r, p[1] - Math.sin(b) * r, p[2] + (p[2] / l) * Math.cos(b) * r];
    }), plain('#d98a90', 0.8));
    const teeth = [];
    for (let i = -11; i <= 11; i++)
      if (i) {
        const p = edge(Math.PI + i * 0.068);
        teeth.push([new Box(0.05, 0.04, 0.06), [p[0], p[1] + 0.035, p[2] + 0.045], [0, 0, i * 0.12]]);
      }
    teeth.push([new Box(0.08, 0.16, 0.035), [0, rim(Math.PI) - 0.13, 0.685], [0.05, 0, 0.12]], [ball(0.05), [0, rim(Math.PI) - 0.02, 0.67]]);
    put(root, bake(teeth), plain('#ffc51f', 0.35), 0, 0, 0, null, null, false);
    const foot = ball(0.21),
      feet = [];
    for (const s of [-1, 1]) for (const k of [-1, 0, 1]) feet.push([foot, [s * 0.3 + k * 0.1, 0.06, 0.45 + (k ? 0 : 0.05)], [0, k * 0.4, 0], [0.42, 0.32, 1.25]]);
    put(root, bake(feet), orange);
  }
  // the suit's empty arms, and its empty head hanging down the back
  const sleeves = [-1, 1].map(s => {
    const g = group(root, s * 0.6, 0.92, -0.06);
    put(g, ball(0.17), black, s * 0.06, -0.24, 0, [0, 0, s * 0.18], [0.42, 1.75, 0.95]);
    return g;
  });
  const hood = group(root, 0, 1.0, -0.52);
  put(hood, ball(0.36, 22, 14), black, 0, -0.26, -0.12, [0.25, 0, 0], [1, 0.95, 0.5]);
  put(hood, bake([-1, 1].map(s => [ball(0.13), [s * 0.14, -0.26, -0.27], [0, 0, 0], [1, 1.15, 0.4]])), plain('#f2f0e6', 0.7));
  put(hood, bake([-1, 1].flatMap(s => [0.75, -0.75].map(a => [new Box(0.15, 0.03, 0.03), [s * 0.14, -0.26, -0.33], [0, 0, a]]))), black, 0, 0, 0, null, null, false);
  put(hood, cone(0.085, 0.24), orange, 0, -0.42, -0.31, [-2.2, 0, 0]);

  // ---- the animal ----------------------------------------------------------------------------------------------------------
  const hide = canvas(512, 512, (g, w, h) => coat(g, w, h, v => lerp(0.27, 0.3, v)));
  put(body, upright([
    [-0.3, 0, 0.3, 0.3, 0.3],
    [0.0, 0.0, 0.53, 0.47, 0.5],
    [0.28, 0.0, 0.56, 0.48, 0.54],
    [0.55, 0.0, 0.52, 0.44, 0.48],
    [0.78, 0.01, 0.43, 0.38, 0.4],
    [0.98, 0.03, 0.375, 0.36, 0.35],
    [1.18, 0.05, 0.33, 0.32, 0.26],
    [1.3, 0.05, 0.05, 0.05, 0.05],
  ], 30, 36), matOf(hide));

  const face = canvas(1024, 512, (g, w, h) => {
    // v 0 is the back of the skull (the bottom of the picture), v 1 the nose
    const Y = v => (1 - v) * h;
    coat(g, w, h, v => 0.27 - 0.03 * (1 - v));
    // the roof of the mouth
    for (const [e, c] of [[0.088, '#1d2633'], [0.078, GUM], [0.058, MEAT]]) {
      g.fillStyle = c;
      g.beginPath();
      g.roundRect(w * (0.5 - e), Y(0.94 - (0.088 - e)), w * e * 2, h * 0.62, 40);
      g.fill();
    }
    // the long grin that real ones have
    g.strokeStyle = '#1d2633';
    g.lineWidth = 7;
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(w * (0.5 + s * 0.088), Y(0.4));
      g.quadraticCurveTo(w * (0.5 + s * 0.11), Y(0.3), w * (0.5 + s * 0.17), Y(0.27));
      g.stroke();
    }
    // dark round the eyes
    for (const u of [0.128, 1 - 0.128]) {
      const q = g.createRadialGradient(u * w, Y(0.55), 6, u * w, Y(0.55), 62);
      q.addColorStop(0, 'rgba(12,18,28,.95)');
      q.addColorStop(0.6, 'rgba(12,18,28,.7)');
      q.addColorStop(1, 'rgba(12,18,28,0)');
      g.fillStyle = q;
      g.fillRect(u * w - 70, Y(0.55) - 70, 140, 140);
    }
    // whisker pads, dotted; an old scar over the left eye
    for (const s of [-1, 1])
      for (let k = 0; k < 9; k++) {
        g.fillStyle = '#26323f';
        g.beginPath();
        g.arc(w * (0.5 + s * (0.16 + (k % 3) * 0.035)), Y(0.83 + ((k / 3) | 0) * 0.035), 3.4, 0, TAU);
        g.fill();
      }
    g.strokeStyle = '#d7a9a4';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(w * 0.94, Y(0.38));
    g.lineTo(w * 0.905, Y(0.52));
    g.stroke();
    g.lineWidth = 3;
    for (const v of [0.41, 0.45, 0.49]) {
      const x = w * (0.94 - ((v - 0.38) / 0.14) * 0.035);
      g.beginPath();
      g.moveTo(x - 11, Y(v) - 3);
      g.lineTo(x + 11, Y(v) + 3);
      g.stroke();
    }
  });
  const HEAD = [
    [-0.42, 0.16, 0.03, 0.03, 0.03],
    [-0.36, 0.17, 0.24, 0.2, 0.2],
    [-0.12, 0.21, 0.42, 0.31, 0.27],
    [0.12, 0.23, 0.44, 0.31, 0.16],
    [0.36, 0.22, 0.36, 0.23, 0.08],
    [0.58, 0.21, 0.28, 0.15, 0.07],
    [0.8, 0.21, 0.27, 0.14, 0.09],
    [0.96, 0.21, 0.23, 0.12, 0.09],
    [1.04, 0.21, 0.03, 0.02, 0.02],
  ];
  put(head, forward(HEAD, 40, 48), matOf(face));
  // the lower jaw: pale outside, red inside
  const chin = canvas(512, 256, (g, w, h) => {
    coat(g, w, h, () => 0.1);
    g.fillStyle = PALE;
    g.fillRect(w * 0.25, 0, w * 0.5, h);
    spots(g, w, h, 20, 0.28, 0.46, 0, 1, ['#6d7f8d', '#51616f'], 3, 8);
    for (const s of [0, 1])
      for (const [e, c] of [[0.225, '#1d2633'], [0.2, GUM], [0.155, MEAT]]) {
        g.fillStyle = c;
        g.fillRect(s ? w - w * e : 0, h * (0.03 + (0.225 - e)), w * e, h);
      }
  });
  put(jaw, forward([
    [-0.14, -0.05, 0.03, 0.03, 0.03],
    [-0.08, -0.05, 0.33, 0.06, 0.14],
    [0.16, -0.04, 0.35, 0.03, 0.17],
    [0.42, -0.02, 0.26, 0.02, 0.13],
    [0.66, 0.0, 0.215, 0.03, 0.1],
    [0.82, 0.01, 0.17, 0.03, 0.08],
    [0.88, 0.01, 0.02, 0.01, 0.01],
  ], 26, 36), matOf(chin));
  put(head, ball(0.3), plain('#5a0f1a', 0.9), 0, 0.09, 0.02, null, [1.05, 0.62, 0.95], false);
  // teeth: long hooks in front, three-pointed ones behind, as a leopard seal really has
  const bite = (up, rows) => bake(rows.flatMap(([x, z, r, h, tri]) => [-1, 1].flatMap(s => {
    const one = (dz, k) => [cone(r * (dz ? 0.7 : 1), h * k), [s * x, up * h * k * 0.5, z + dz], [up > 0 ? 0 : Math.PI, 0, 0]];
    return tri ? [one(0, 1), one(-r * 1.5, 0.62), one(r * 1.5, 0.62)] : [one(0, 1)];
  })));
  put(head, bite(-1, [[0.045, 0.95, 0.024, 0.09], [0.14, 0.89, 0.042, 0.19], [0.21, 0.72, 0.036, 0.15, 1], [0.235, 0.56, 0.036, 0.14, 1], [0.28, 0.4, 0.034, 0.12, 1]]), ivory, 0, 0.14, 0);
  put(jaw, bite(1, [[0.04, 0.82, 0.022, 0.08], [0.105, 0.77, 0.038, 0.17], [0.17, 0.6, 0.034, 0.13, 1], [0.21, 0.43, 0.032, 0.12, 1]]), ivory, 0, 0.0, 0);
  const tongue = group(jaw, 0, 0.02, 0.1);
  put(tongue, forward([[0, 0, 0.02, 0.02, 0.02], [0.05, 0.02, 0.15, 0.05, 0.05], [0.3, 0.05, 0.15, 0.05, 0.05], [0.52, 0.06, 0.11, 0.04, 0.04], [0.6, 0.05, 0.02, 0.01, 0.01]], 14, 16), plain('#ff7f8c', 0.3));
  // nose
  put(head, ball(0.12), plain('#141d27', 0.18), 0, 0.29, 0.955, [0.3, 0, 0], [1.25, 0.7, 0.75]);
  put(head, bake([-1, 1].map(s => [ball(0.028, 8, 6), [s * 0.06, 0.3, 1.045], [0, 0, s * 0.6], [0.7, 1.5, 0.6]])), plain('#000000', 1), 0, 0, 0, null, null, false);
  // eyes: small, amber and far too interested
  const lids = [],
    pupils = [];
  for (const s of [-1, 1]) {
    const e = group(head, s * 0.25, 0.375, 0.37);
    e.rotation.set(-0.25, s * 0.42, 0);
    put(e, ball(0.105), glow('#ffc62e'));
    put(e, ball(0.07), glow('#ff8a1f'), 0, 0, 0.044, null, null, false);
    pupils.push(put(e, ball(0.06), glow('#0a0f16'), 0, 0, 0.068, null, [0.42, 1, 0.75], false));
    put(e, ball(0.02, 8, 6), glow('#ffffff'), s * -0.03 + 0.01, 0.045, 0.1, null, null, false);
    lids.push(put(e, new Sphere(0.122, 18, 9, 0, TAU, 0, Q), plain(DARK, 0.95), 0, 0.012, 0, [0.22, 0, s * 0.42]));
  }
  // whiskers: long, pale, bending down
  const whisk = [-1, 1].map(s => {
    const g = group(head, s * 0.23, 0.2, 0.86),
      L = [];
    for (let k = 0; k < 5; k++) {
      let x = 0,
        y = 0.05 - (k % 3) * 0.045,
        z = -(k >> 1) * 0.06,
        a = 0.3 - k * 0.13;
      for (let q = 0; q < 4; q++) {
        const l = 0.12;
        L.push([new Cylinder(0.011 - q * 0.0025, 0.0125 - q * 0.0025, l * 1.18, 6), [s * (x + (Math.cos(a) * l) / 2), y + (Math.sin(a) * l) / 2, z - q * 0.03], [0, 0, s * (a - Q)]]);
        x += Math.cos(a) * l;
        y += Math.sin(a) * l;
        a -= 0.2;
      }
    }
    put(g, bake(L), plain('#f7f3e6', 0.6), 0, 0, 0, null, null, false);
    return g;
  });
  // flippers: long blades with claws
  const blade = canvas(256, 256, (g, w, h) => {
    coat(g, w, h, () => 0.42);
    for (let k = 0; k < 6; k++) {
      g.strokeStyle = 'rgba(16,24,34,.55)';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo((k / 6) * w, h * 0.55);
      g.lineTo((k / 6) * w + 5, 0);
      g.stroke();
    }
  });
  arms.forEach((a, i) => {
    const s = i ? 1 : -1,
      S = along([[0.06, 0, 0.03, 0.04], [0, 0.02, 0.13, 0.17], [-0.24, 0.09, 0.11, 0.2], [-0.5, 0.17, 0.075, 0.21], [-0.74, 0.22, 0.045, 0.17], [-0.86, 0.24, 0.01, 0.05]], 18);
    const g = skin(18, 22, (k, b) => {
      const [y, x, t, w] = S[k];
      return [s * x + Math.cos(b) * t * s, y, Math.sin(b) * w * s];
    });
    put(a, g, matOf(blade));
    put(a, bake([-2, -1, 0, 1, 2].map(k => [cone(0.03, 0.17, 6), [s * 0.235, -0.86 + Math.abs(k) * 0.035, k * 0.068], [Math.PI + k * -0.12, 0, s * 0.2]])), ivory);
  });

  root.visible = false;
  scene.add(root);
  return {
    g: root,
    pose(h = {}) {
      const { size: c = 1, roar: u = 0, arm: f = 0, lean: d = 0, gulp: G = 0, t = 0, squash: v = 0 } = h,
        k = Math.min(1, u),
        shake = u > 0.4 ? u : 0;
      root.scale.set(c * (1 + v * 0.35), c * (1 - v * 0.45), c * (1 + v * 0.35));
      const breath = Math.sin(t * 2.6) * 0.018;
      body.rotation.set(d + k * -0.1, 0, Math.sin(t * 5) * 0.035 + Math.sin(t * 43) * 0.03 * shake);
      body.scale.set(1 + G * 0.38 + breath, 1 + k * 0.08, 1 + G * 0.42 + breath);
      neck.rotation.set(-k * 0.2 - d * 0.35 + G * 0.2, Math.sin(t * 1.3) * 0.12 * (1 - k), Math.sin(t * 31) * 0.045 * shake);
      neck.position.z = 0.06 + k * 0.07;
      head.rotation.set(-k * 0.42 + Math.sin(t * 2.1) * 0.03, 0, Math.sin(t * 1.7) * 0.05 * (1 - k));
      // idle, it licks its lips and smacks its jaws now and then
      const smack = u < 0.2 ? Math.max(0, Math.sin(t * 9)) * (Math.sin(t * 1.1) > 0.55 ? 0.13 : 0) : 0;
      jaw.rotation.x = 0.03 + u * 0.92 + smack + (G ? Math.max(0, Math.sin(t * 24)) * 0.22 : 0);
      tongue.rotation.set(-0.1 * k + Math.sin(t * 19) * 0.12 * k, Math.sin(t * 13) * 0.16 * k, 0);
      tongue.scale.set(1, 1, 0.9 + k * 0.45);
      arms.forEach((m, i) => {
        const s = i ? 1 : -1;
        m.rotation.set(-f * 0.55 + Math.sin(t * 2.6 + i) * 0.05, 0, s * (0.16 + f * 2.05 + Math.sin(t * 12 + i) * 0.07 * (0.3 + f)));
      });
      whisk.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * (k * 0.4 + Math.sin(t * 7 + i) * 0.04)));
      const blink = Math.sin(t * 0.9) > 0.985 ? 1 : 0;
      lids.forEach((l, i) => (l.rotation.x = 0.22 + blink * 1.1 - k * 0.32));
      pupils.forEach(p => (p.scale.x = 0.42 - k * 0.2));
      hood.rotation.x = Math.sin(t * 6) * 0.08 - k * 0.12;
      hood.rotation.z = Math.sin(t * 4.2) * 0.1;
      sleeves.forEach((g, i) => (g.rotation.z = (i ? 1 : -1) * (0.12 + f * 0.25 + Math.sin(t * 7 + i * 2) * 0.1)));
    },
  };
}

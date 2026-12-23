// The menu stage: the title built from big painted letters standing on the ice, and the penguins who live around it.
import * as T from 'three';
import { stand, track3 } from './batch.js';
import { deck, spray, splash, puff, cam, view } from './world.js';
const GLYPH = {
  P: [
    0.629,
    'M 0.239 0.231 L 0.239 0.106 Q 0.239 0.054 0.211 0.027 Q 0.184 0.0 0.139 0.0 L 0.138 0.0 Q 0.089 0.0 0.06 0.027 Q 0.032 0.054 0.032 0.106 L 0.032 0.247 Q 0.032 0.353 0.064 0.408 Q 0.096 0.463 0.145 0.487 L 0.14 0.506 L 0.123 0.506 Q 0.077 0.506 0.051 0.535 Q 0.024 0.565 0.023 0.616 Q 0.022 0.666 0.05 0.697 Q 0.077 0.728 0.123 0.728 L 0.386 0.728 Q 0.487 0.728 0.55 0.667 Q 0.614 0.607 0.614 0.477 Q 0.614 0.383 0.581 0.329 Q 0.548 0.275 0.494 0.253 Q 0.44 0.231 0.377 0.231 M 0.226 0.424 Q 0.226 0.402 0.234 0.395 Q 0.243 0.388 0.265 0.388 L 0.358 0.388 Q 0.4 0.388 0.419 0.407 Q 0.438 0.427 0.438 0.463 Q 0.438 0.499 0.419 0.518 Q 0.4 0.537 0.358 0.537 L 0.265 0.537 Q 0.243 0.537 0.234 0.531 Q 0.226 0.525 0.226 0.502',
  ],
  E: [
    0.614,
    'M 0.276 0.002 Q 0.227 0.002 0.182 0.011 Q 0.138 0.02 0.104 0.045 Q 0.071 0.071 0.051 0.119 Q 0.032 0.168 0.032 0.247 Q 0.032 0.318 0.051 0.369 Q 0.07 0.42 0.097 0.45 Q 0.123 0.48 0.145 0.487 L 0.14 0.506 L 0.123 0.506 Q 0.077 0.506 0.051 0.535 Q 0.024 0.565 0.023 0.616 Q 0.022 0.666 0.05 0.696 Q 0.077 0.726 0.123 0.726 L 0.482 0.726 Q 0.589 0.726 0.589 0.626 Q 0.589 0.581 0.563 0.554 Q 0.537 0.527 0.482 0.527 L 0.275 0.527 Q 0.238 0.527 0.238 0.484 L 0.238 0.409 Q 0.288 0.42 0.343 0.435 Q 0.397 0.45 0.446 0.45 Q 0.493 0.45 0.516 0.429 Q 0.54 0.409 0.54 0.374 Q 0.54 0.338 0.516 0.318 Q 0.493 0.297 0.446 0.296 Q 0.397 0.295 0.342 0.31 Q 0.287 0.325 0.237 0.336 L 0.237 0.205 Q 0.237 0.186 0.247 0.178 Q 0.258 0.171 0.281 0.184 Q 0.331 0.213 0.379 0.231 Q 0.427 0.248 0.473 0.248 Q 0.538 0.248 0.572 0.214 Q 0.605 0.18 0.605 0.125 Q 0.605 0.066 0.57 0.034 Q 0.534 0.002 0.455 0.002',
  ],
  N: [
    0.686,
    'M 0.134 0.0 Q 0.084 0.0 0.058 0.031 Q 0.032 0.062 0.032 0.114 L 0.032 0.583 Q 0.032 0.635 0.051 0.667 Q 0.071 0.7 0.102 0.715 Q 0.134 0.73 0.171 0.73 Q 0.226 0.73 0.264 0.701 Q 0.302 0.672 0.323 0.599 L 0.431 0.23 L 0.447 0.23 L 0.447 0.614 Q 0.447 0.667 0.474 0.698 Q 0.501 0.728 0.551 0.728 Q 0.603 0.728 0.628 0.698 Q 0.654 0.667 0.654 0.614 L 0.654 0.162 Q 0.654 0.078 0.617 0.038 Q 0.58 -0.002 0.513 -0.002 Q 0.445 -0.002 0.407 0.034 Q 0.369 0.07 0.349 0.14 L 0.278 0.383 Q 0.276 0.393 0.271 0.402 Q 0.265 0.41 0.256 0.41 Q 0.245 0.41 0.241 0.402 Q 0.237 0.393 0.237 0.383 L 0.237 0.114 Q 0.237 0.062 0.211 0.031 Q 0.185 0.0 0.134 0.0',
  ],
  I: [
    0.275,
    'M 0.136 -0.002 Q 0.09 -0.002 0.061 0.026 Q 0.032 0.054 0.032 0.097 L 0.032 0.626 Q 0.032 0.67 0.06 0.7 Q 0.089 0.73 0.136 0.73 Q 0.186 0.73 0.214 0.701 Q 0.243 0.671 0.243 0.628 L 0.243 0.097 Q 0.243 0.054 0.212 0.026 Q 0.182 -0.002 0.136 -0.002',
  ],
  S: [
    0.644,
    'M 0.34 -0.003 Q 0.284 -0.003 0.228 0.009 Q 0.171 0.02 0.123 0.043 Q 0.076 0.065 0.047 0.098 Q 0.018 0.13 0.018 0.173 Q 0.018 0.228 0.053 0.261 Q 0.088 0.294 0.135 0.292 Q 0.172 0.291 0.209 0.277 Q 0.246 0.262 0.284 0.248 Q 0.323 0.234 0.362 0.234 Q 0.401 0.234 0.416 0.244 Q 0.431 0.254 0.431 0.271 Q 0.431 0.291 0.41 0.304 Q 0.389 0.317 0.357 0.324 L 0.308 0.336 Q 0.232 0.354 0.172 0.377 Q 0.112 0.399 0.077 0.436 Q 0.043 0.474 0.043 0.537 Q 0.043 0.606 0.081 0.649 Q 0.119 0.693 0.184 0.713 Q 0.249 0.733 0.329 0.733 Q 0.411 0.733 0.473 0.716 Q 0.535 0.699 0.57 0.667 Q 0.604 0.635 0.604 0.589 Q 0.604 0.54 0.578 0.512 Q 0.551 0.485 0.507 0.485 Q 0.478 0.485 0.447 0.495 Q 0.415 0.505 0.381 0.514 Q 0.346 0.524 0.307 0.524 Q 0.272 0.524 0.254 0.513 Q 0.236 0.503 0.236 0.486 Q 0.236 0.465 0.26 0.455 Q 0.284 0.445 0.339 0.431 L 0.395 0.418 Q 0.464 0.401 0.516 0.377 Q 0.568 0.353 0.597 0.314 Q 0.626 0.275 0.626 0.212 Q 0.626 0.136 0.59 0.088 Q 0.554 0.041 0.49 0.019 Q 0.426 -0.003 0.34 -0.003',
  ],
  L: [
    0.595,
    'M 0.032 0.631 Q 0.032 0.677 0.06 0.703 Q 0.089 0.728 0.134 0.728 Q 0.181 0.728 0.209 0.703 Q 0.237 0.677 0.237 0.631 L 0.237 0.205 Q 0.237 0.186 0.247 0.178 Q 0.257 0.171 0.28 0.184 Q 0.33 0.213 0.369 0.231 Q 0.408 0.248 0.455 0.248 Q 0.52 0.248 0.553 0.214 Q 0.586 0.18 0.586 0.125 Q 0.586 0.066 0.55 0.034 Q 0.515 0.002 0.437 0.002 L 0.231 0.002 Q 0.165 0.002 0.121 0.018 Q 0.077 0.033 0.054 0.074 Q 0.032 0.115 0.032 0.193',
  ],
  A: [
    0.709,
    'M 0.113 0.0 Q 0.046 0.01 0.026 0.061 Q 0.006 0.113 0.034 0.192 L 0.166 0.567 Q 0.184 0.619 0.207 0.656 Q 0.231 0.693 0.267 0.713 Q 0.302 0.733 0.355 0.733 Q 0.435 0.733 0.475 0.689 Q 0.516 0.645 0.543 0.567 L 0.674 0.192 Q 0.702 0.113 0.684 0.061 Q 0.667 0.01 0.599 0.0 Q 0.544 -0.007 0.503 0.013 Q 0.463 0.033 0.455 0.078 Q 0.449 0.108 0.454 0.128 Q 0.458 0.148 0.462 0.16 Q 0.465 0.17 0.463 0.179 Q 0.46 0.189 0.447 0.189 L 0.261 0.189 Q 0.248 0.189 0.245 0.179 Q 0.243 0.17 0.247 0.16 Q 0.251 0.148 0.255 0.128 Q 0.259 0.108 0.254 0.078 Q 0.246 0.033 0.207 0.013 Q 0.168 -0.007 0.113 0.0 M 0.428 0.329 L 0.376 0.492 Q 0.374 0.502 0.369 0.507 Q 0.365 0.513 0.355 0.513 Q 0.345 0.513 0.341 0.507 Q 0.336 0.502 0.333 0.492 L 0.282 0.329',
  ],
  D: [
    0.661,
    'M 0.293 0.728 Q 0.412 0.728 0.487 0.683 Q 0.563 0.639 0.6 0.557 Q 0.636 0.476 0.636 0.364 Q 0.636 0.176 0.555 0.088 Q 0.474 0.0 0.307 0.0 L 0.263 0.0 Q 0.214 0.0 0.172 0.01 Q 0.13 0.02 0.098 0.046 Q 0.066 0.073 0.048 0.121 Q 0.03 0.169 0.03 0.245 Q 0.03 0.316 0.05 0.368 Q 0.069 0.42 0.096 0.451 Q 0.123 0.482 0.145 0.489 L 0.14 0.508 L 0.123 0.508 Q 0.077 0.508 0.051 0.537 Q 0.024 0.567 0.023 0.617 Q 0.022 0.667 0.05 0.698 Q 0.077 0.728 0.123 0.728 M 0.221 0.258 Q 0.221 0.237 0.231 0.229 Q 0.24 0.221 0.259 0.221 L 0.313 0.221 Q 0.364 0.221 0.392 0.243 Q 0.42 0.265 0.431 0.299 Q 0.443 0.334 0.443 0.373 Q 0.443 0.412 0.431 0.448 Q 0.42 0.484 0.392 0.507 Q 0.364 0.53 0.313 0.53 L 0.259 0.53 Q 0.24 0.53 0.231 0.521 Q 0.221 0.513 0.221 0.491',
  ],
}; // outlines of Bagel Fat One (SIL Open Font License)
const DEPTH = 0.42,
  Z = -0.5,
  ROWS = [
    ['ISLAND', 1.66, 0],
    ['PEN', 2.62, 1.3],
  ];
const paint = new T.MeshStandardMaterial({ color: '#e5341f', roughness: 0.42 });
paint.onBeforeCompile = s => {
  // snow settles wherever a letter faces up
  s.vertexShader = s.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vO, vU;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\n vO = position; vU = normal;');
  s.fragmentShader = s.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vO, vU;')
    .replace(
      '#include <map_fragment>',
      `float wob = sin(vO.x * 31.) * .07 + sin(vO.x * 13. + vO.z * 9.) * .08, snowy = smoothstep(.42, .56, normalize(vU).y + wob);
      diffuseColor.rgb = mix(diffuseColor.rgb * (.86 + .22 * smoothstep(0., .6, vO.y)), vec3(.93, .97, 1.), snowy);`,
    )
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .9, snowy);');
};
function shape(ch) {
  const a = GLYPH[ch][1].split(' '),
    p = new T.ShapePath();
  let i = 0;
  const n = () => +a[i++];
  while (i < a.length) {
    const o = a[i++];
    if (o === 'M') p.moveTo(n(), n());
    else if (o === 'L') p.lineTo(n(), n());
    else if (o === 'Q') p.quadraticCurveTo(n(), n(), n(), n());
    else p.bezierCurveTo(n(), n(), n(), n(), n(), n());
  }
  const g = new T.ExtrudeGeometry(p.toShapes(false), {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.022,
    bevelSegments: 3,
    curveSegments: 5,
  });
  g.translate(-GLYPH[ch][0] / 2, 0.022, -0.1);
  return g;
}
let L = null,
  shown = false,
  clock = 0,
  gag = 0,
  lob = false,
  first = true;
export const stageMat = paint;
function build() {
  const geo = {};
  L = [];
  ROWS.forEach(([word, em, y], row) => {
    const w = [...word].reduce((s, c) => s + GLYPH[c][0], 0) * em;
    let x = -w / 2;
    [...word].forEach((ch, i) => {
      const a = GLYPH[ch][0] * em,
        root = track3(new T.Object3D()),
        m = stand((geo[ch] ||= shape(ch)), paint, { cast: true, receive: true, mirror: true });
      m.scale.set(em, em, em * (row ? 0.8 : 1.1));
      root.add(m);
      root.visible = false;
      L.push({
        root,
        row,
        i,
        x: x + a / 2,
        w: a,
        h: em * 0.75,
        y0: y,
        y: 9,
        vy: 0,
        down: false,
        at: 0,
        q: 0,
        qv: 0,
        r: (i % 2 ? 1 : -1) * 0.012,
        rv: 0,
        kick: [],
      });
      x += a;
    });
  });
}
// Title on: letters fall in one at a time. Off: they are flung away, or simply gone when a match starts.
export function title(on, now) {
  if (!on) {
    if (op) view.slow = 1;
    op = null;
    view.track = null;
    L?.forEach(l => (l.grow = undefined));
  }
  if (!L) {
    if (!on) return;
    build();
  }
  if (on === shown && !now) return;
  shown = on;
  L.forEach(l => {
    if (now && !on) {
      l.root.visible = l.wait = false;
      l.y = 9;
      l.down = false;
      return;
    }
    l.at = on ? (first ? 1.05 : 0.1) + (l.row ? 0.55 : 0) + l.i * 0.085 : l.i * 0.025;
    l.vy = 0;
    if (on) {
      l.y = 11;
      l.down = false;
      l.wait = true;
      l.root.visible = false;
    }
  });
  if (on) {
    first = false;
    gag = 4.5;
  }
  clock = 0;
}
export const titleUp = () => shown;
// ---- the opening, in three shots: racing three penguins across the open sea; from the ice as they burst out of the
// water and sail over the lens in slow motion; and the landing, whose shock punches the title up as the camera cranes
// back into the menu. `d` is film time, which runs slow at the top of the leap.
const T1 = 1.55,
  AIR = 0.95,
  CREW = [
    [0, -0.35, 0, 1.7],
    [1, 1.75, 0.17, 3.3],
    [3, -2.5, 0.3, 2.7],
  ];
let op = null;
const mix = (a, b, u) => a + (b - a) * u,
  ez = u => ((u = Math.min(1, Math.max(0, u))), u * u * (3 - 2 * u));
export function opening(short) {
  op = { d: short ? T1 - 0.3 : 0, hits: 0, me: {} };
  L?.forEach(l => {
    l.at = 1e9;
    l.wait = true;
    l.root.visible = false;
    l.y = l.y0;
    l.down = false;
    l.grow = 0;
  });
}
export function cutShort() {
  if (!op || op.d < 0.2) return false;
  if (!op.hits) rise();
  op = null;
  view.track = null;
  view.slow = 1;
  return true;
}
function rise() {
  clock = 0;
  L?.forEach(l => {
    l.at = 0.06 + Math.abs(l.x) * 0.055 + (l.row ? 0.3 : 0);
  });
}
function film(dt, demos) {
  // once a frame, before anybody is posed
  const b = (op.d - T1 - 0.06) / AIR,
    rate = b > 0 && b < 1 ? 1 - 0.74 * Math.pow(Math.sin(Math.PI * Math.min(1, b * 1.3)), 2) : 1;
  op.dt = dt * rate;
  view.slow = rate;
  const d = (op.d += op.dt),
    z = 8 + (T1 - d) * 13;
  if (d < T1 - 0.02) {
    const u = d / T1;
    view.track = {
      p: [mix(4, 2.2, ez(u)), mix(0.7, 1.2, u), z - mix(7, 4.6, ez(u))],
      l: [mix(-0.7, -0.35, u), 0.15, z + 0.6],
      w: 1,
      fov: 58,
      roll: mix(-0.07, 0.03, u),
    };
    return;
  }
  if (d < T1 + AIR) {
    const u = Math.max(0, (d - T1) / AIR),
      k = demos[0],
      e = ez(u * 1.15);
    view.track = {
      p: [mix(1.15, 2.3, u), mix(0.5, 0.8, u), mix(1.7, -0.2, u)],
      l: [mix(0.1, k.x * 0.8, e), mix(0.7, k.y + 0.55, e), mix(8, Math.max(k.z, 2.9), e)],
      w: 1,
      fov: 66,
      roll: mix(0.05, -0.03, u),
    };
    return;
  }
  const u = (d - T1 - AIR) / 1.25,
    w = 1 - ez(u);
  view.track = w > 0.001 ? { p: [mix(2.3, 1, u), mix(1.3, 2, u), mix(7.8, 9, u)], l: [0, mix(0.7, 1.5, u), -0.2], w, fov: 52, roll: 0.03 * w } : null;
  if (u > 1.05) {
    op = null;
    view.track = null;
    view.slow = 1;
  }
}
function act1(k, c, t, demos) {
  const [, x, late, land] = c,
    d = op.d - late,
    dt = op.dt,
    m = (op.me[c[0]] ||= { wet: true }),
    T2 = T1 + AIR;
  k.fast = true;
  k.yaw = Math.PI;
  k.blob.visible = d > T2;
  if (d < T2) k.lie = 1;
  if (d < T1) {
    const z = 8 + (T1 - d) * 13,
      a = d * 6.1 + late * 7 + 0.5,
      y = -0.95 + 1.3 * Math.abs(Math.sin(a)),
      wet = y < -0.42;
    if (wet !== m.wet) {
      splash(k.x, z);
      m.wet = wet;
    }
    k.x = x + 0.3 * Math.sin(d * 3.4 + late * 9);
    k.z = z;
    k.y = y;
    k.pose(t, dt, 0, -13);
    k.p.tilt.rotation.x += -0.6 * Math.cos(a) * Math.sign(Math.sin(a));
    spray(k.x, z + 0.55, 0, wet ? 2 : 6, wet ? 2 : 1, wet ? 1.1 : 0.8);
    return true;
  }
  if (d < T2) {
    if (!m.up) {
      m.up = true;
      splash(k.x, 7.9);
      splash(k.x, 7.6);
      spray(k.x, 7.4, 0, -14, 22, 2.2);
      if (!c[0]) stage.onLeap?.();
    }
    const u = (d - T1) / AIR;
    k.x = mix(k.x, x, 0.1);
    k.z = mix(8, land, u);
    k.y = -0.3 * (1 - u) + (c[0] ? 9.4 : 11) * u * (1 - u);
    k.pose(t, dt, 0, -13);
    k.p.tilt.rotation.x -= c[0] ? 0.9 * Math.cos(Math.PI * u) * -1 : 6.28318 * ez(u);
    k.p.tilt.rotation.z += c[0] ? Math.sin(Math.PI * u) * (c[0] === 1 ? -0.6 : 0.6) : 0;
    if (u < 0.5) spray(k.x, k.z + 0.4, 0, 1, 1, 0.5);
    return true;
  }
  if (!m.hit) {
    m.hit = true;
    k.y = 0;
    k.sv = -10;
    op.hits++;
    for (let i = 0; i < 40; i++) {
      const q = (i / 40) * 6.2832,
        f = (c[0] ? 2.6 : 4.4) * (0.6 + Math.random() * 0.6);
      puff(
        k.x + Math.cos(q) * 0.5,
        0.06,
        land + Math.sin(q) * 0.6,
        Math.cos(q) * f,
        0.4 + Math.random() * 1.6,
        Math.sin(q) * f,
        0.08 + Math.random() * 0.16,
        0.45 + Math.random() * 0.4,
      );
    }
    view.shake = c[0] ? Math.max(view.shake, 0.12) : 0.3;
    view.dv -= c[0] ? 0.7 : 1.6;
    if (!c[0]) {
      k.dizzy = 1;
      stage.onSlam?.();
      rise();
      demos.forEach((o, i) => {
        if (i > 3 && !o.hidden) {
          o.sv -= 7;
          o.hop = 0.45;
        }
      });
    }
  }
  if (d < T2 + 0.6) {
    const u = (d - T2) / 0.6;
    k.z = land - 1.1 * (1 - (1 - u) * (1 - u));
    k.y = 0;
    k.pose(t, dt, 0, -6 * (1 - u) - 0.1);
    k.blob.position.x = k.x;
    k.blob.position.z = k.z;
    if (u < 0.5) spray(k.x, k.z, 0, -4, 1, 0.8);
    return true;
  }
  return false;
}
function ripple(x, dir, f) {
  L?.forEach(l => {
    if (l.down) l.kick.push([Math.abs(l.x - x) * 0.07 + l.row * 0.05, dir * f * Math.exp(-Math.abs(l.x - x) * 0.22)]);
  });
}

const HOME = [
  [-1.02, 4.4],
  [1.15, 4.9],
  [1.32, Z, 3.12],
  [-4.6, 0.4],
  [4.7, 3.2],
  [5.6, Z],
];
const ROW = {
  1: [[0, 4]],
  2: [
    [-1, 4],
    [1, 4],
  ],
  3: [
    [-1.75, 4],
    [0, 4.3],
    [1.75, 4],
  ],
  4: [
    [-1.75, 4.1],
    [0, 4.4],
    [1.75, 4.1],
    [-0.95, 2],
  ],
  5: [
    [-1.75, 4.1],
    [0, 4.4],
    [1.75, 4.1],
    [-0.95, 2],
    [0.95, 2],
  ],
  6: [
    [-1.75, 4.1],
    [0, 4.4],
    [1.75, 4.1],
    [-1.9, 1.9],
    [0, 1.6],
    [1.9, 1.9],
  ],
};
export const spot = (i, n, lobby) => (lobby ? ROW[Math.max(1, Math.min(6, n))][i] || [i % 2 ? 9 : -9, 3] : HOME[i]);
export const isBack = (i, n) => i > 2 && n > 3;
// Everyone heads for their own spot, belly first if it is far.
function walk(k, x, z, y, dt, t) {
  const dx = x - k.x,
    dz = z - k.z,
    d = Math.hypot(dx, dz);
  let vx = 0,
    vz = 0;
  if (d > 0.03) {
    const v = Math.min(d > 1.6 || (k.fast && d > 0.5) ? 7.5 : 1.1, d * 4 + 0.15);
    k.fast = v > 2;
    vx = (dx / d) * v;
    vz = (dz / d) * v;
    const m = Math.min(1, (v * dt) / d);
    k.x += dx * m;
    k.z += dz * m;
    if (v > 3 && Math.random() < dt * 30) spray(k.x, k.z, -vx, -vz);
  } else k.fast = false;
  const Y = Math.hypot(k.x - x, k.z - z) < 0.4 ? y : 0;
  k.y += (Y - k.y) * Math.min(1, dt * 9);
  return [vx, vz, d];
}
const face = (k, a, dt) => {
  const d = ((((a - k.yaw + Math.PI) % 6.28318) + 6.28318) % 6.28318) - Math.PI;
  k.yaw += d * Math.min(1, dt * 6);
};
export function stage(t, dt, demos, n, lobby, still) {
  lob = lobby;
  clock += dt;
  if (op) {
    if (lobby) cutShort();
    else film(dt, demos);
  }
  if (L)
    for (const l of L) {
      if (l.wait && shown && clock > l.at) {
        l.wait = false;
        l.root.visible = true;
        if (l.grow === 0) {
          l.grow = 0.001;
          l.down = true;
          for (let n = 0; n < 3; n++) spray(l.x + (n - 1) * l.w * 0.3, Z + 0.35, 0, 3, 3, 1);
          stage.onLetter?.();
        }
      }
      if (!l.root.visible) continue;
      if (clock > l.at) {
        if (shown) {
          if (!l.down || l.y > l.y0) {
            l.vy -= 34 * dt;
            l.y += l.vy * dt;
            if (l.y <= l.y0) {
              l.y = l.y0;
              if (!l.down) {
                l.down = true;
                l.qv = -5.5;
                if (!still) {
                  view.dv -= l.row ? 0.5 : 0.22;
                  view.shake = Math.max(view.shake, l.row ? 0.07 : 0.03);
                }
                l.rv += (Math.random() - 0.5) * 1.2;
                if (!l.row) spray(l.x, Z + 0.3, 0, 3, 7, 0.8);
                L.forEach(o => {
                  if (o.row < l.row && Math.abs(o.x - l.x) < 1.2) o.qv -= 2;
                });
              }
              l.vy = l.vy < -6 ? -l.vy * 0.16 : 0;
            }
          }
        } else {
          l.vy += 60 * dt;
          l.y += l.vy * dt;
          l.rv += (l.i % 2 ? 9 : -9) * dt;
          if (l.y > 11) {
            l.root.visible = false;
            l.down = false;
          }
        }
      }
      l.kick = l.kick.filter(k => {
        k[0] -= dt;
        if (k[0] > 0) return true;
        l.rv += k[1];
        l.qv -= Math.abs(k[1]) * 0.7;
        if (!still && l.row) spray(l.x, Z + 0.4, 0, 1, 2, 0.6);
        return false;
      });
      for (let s = 0; s < 2; s++) {
        l.qv += ((-l.q * 260 - l.qv * 10) * dt) / 2;
        l.q += (l.qv * dt) / 2;
        l.rv += ((-(l.r - (l.i % 2 ? 0.012 : -0.012)) * 150 - l.rv * 5) * dt) / 2;
        l.r += (l.rv * dt) / 2;
      }
      l.q = Math.max(-0.3, Math.min(0.3, l.q));
      if (shown) l.r = Math.max(-0.24, Math.min(0.24, l.r));
      const under = l.row && L[l.i * 2 + 1] ? L[l.i * 2 + 1].q * -0.35 : 0;
      l.root.position.set(l.x - Math.sin(l.r) * l.h * 0.5, l.y - under * 0.3, Z);
      l.root.rotation.z = l.r;
      let up = 1;
      if (l.grow) {
        l.grow += dt;
        const e = l.grow / 0.62;
        if (e >= 1) l.grow = undefined;
        else up = 1 - Math.pow(2, -9 * e) * Math.cos(e * 11);
      }
      l.root.scale.set((1 - l.q * 0.5) * Math.min(1, 0.55 + up * 0.45), Math.max(0.01, (1 + l.q) * up), 1);
    }
  gag -= dt;
  demos.forEach((k, i) => {
    if (k.hidden) return;
    const cast = op && CREW.find(c => c[0] === i);
    if (cast && act1(k, cast, t, demos)) return;
    const s = spot(i, n, lobby);
    let [x, z, y = 0] = s;
    if (!lobby && i === 5) {
      // the clumsy one: belly-slides into the title, sees stars, waddles off
      if (gag < 0 && !k.act && L?.every(l => l.down) && !still) {
        k.act = 1;
      }
      if (k.act === 1) {
        x = 3.3;
        z = Z;
        if (k.x < 3.62) {
          k.act = 2;
          k.wait = 1.5;
          k.bonk(9);
          ripple(3.1, -1, 2.1);
          stage.onBonk?.();
          const up = demos[2];
          if (up && !up.hidden) {
            up.emote(2, 0);
            up.sv -= 6;
          }
        }
      }
      if (k.act === 2) {
        x = k.x;
        z = k.z;
        if ((k.wait -= dt) < 0) {
          k.act = 0;
          gag = 7 + Math.random() * 5;
        }
      }
    }
    if (i === 2 && !lobby && !(shown && L?.every(l => l.down))) {
      y = 0;
      k.p.g.visible = false;
      k.blob.visible = false;
      k.drop = 1;
      k.x = x;
      k.z = z;
      k.y = 5.5;
      return;
    }
    if (k.drop) {
      k.drop = 0;
      k.p.g.visible = true;
      k.sv = -4;
    }
    const [vx, vz, d] =
      k.act === 1
        ? (() => {
            k.x -= 7 * dt;
            return [-7, 0, 9];
          })()
        : walk(k, x, z, y, dt, t);
    if (d < 0.3 && k.act !== 2)
      face(k, Math.atan2(cam.position.x - k.x, cam.position.z - k.z) * 0.8 + (lobby ? 0 : [0.25, -0.3, -0.15, 0.5, -0.4, -1.2][i]), dt);
    k.blob.visible = k.y < 0.3;
    k.blob.position.x = k.x;
    k.blob.position.z = k.z;
    k.pose(t, dt, vx, vz);
  });
}
// A tap on the picture: pokes a letter or a penguin. Returns what was hit.
const ray = new T.Raycaster(),
  v = new T.Vector3(),
  sph = new T.Sphere(),
  box = new T.Box3();
export function poke(px, py, demos) {
  ray.setFromCamera({ x: (px / innerWidth) * 2 - 1, y: 1 - (py / innerHeight) * 2 }, cam);
  let best = null,
    bd = 1e9;
  const o = deck.position.y;
  demos.forEach((k, i) => {
    if (k.hidden) return;
    sph.set(v.set(k.x, k.y + 0.75 + o, k.z), 0.72);
    const h = ray.ray.intersectSphere(sph, new T.Vector3());
    if (h && h.distanceTo(cam.position) < bd) {
      bd = h.distanceTo(cam.position);
      best = { k, i };
    }
  });
  if (shown)
    L.forEach(l => {
      if (!l.down) return;
      box.min.set(l.x - l.w / 2, l.y0, Z - 0.3);
      box.max.set(l.x + l.w / 2, l.y0 + l.h, Z + 0.3);
      const h = ray.ray.intersectBox(box, new T.Vector3());
      if (h && h.distanceTo(cam.position) < bd) {
        bd = h.distanceTo(cam.position);
        best = { l, x: h.x };
      }
    });
  if (best?.k) {
    best.k.bonk(3);
    best.m = (Math.random() * 6) | 0;
    best.k.emote(best.m, 0);
  }
  if (best?.l) {
    best.l.vy = 4.2;
    best.l.y += 0.01;
    ripple(best.l.x, best.x < best.l.x ? -1 : 1, 1.3);
  }
  return best;
}
// Where a penguin's name tag goes on screen.
export function tagAt(k, back) {
  v.set(k.x, k.y + deck.position.y + (back ? 2.02 : -0.12), k.z + (back ? 0 : 0.35)).project(cam);
  return [(v.x * 0.5 + 0.5) * innerWidth, (-v.y * 0.5 + 0.5) * innerHeight];
}

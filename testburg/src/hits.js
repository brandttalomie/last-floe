// How a penguin takes a hit. Where it lands, which way it pushes and how hard it is decide which reactions are possible; which one
// comes up is luck, and never the same one twice running. Each is a short curve added on top of whatever the body was doing.
const { sin, cos, min, max, abs, PI, random } = Math,
  sm = u => ((u = max(0, min(1, u))), u * u * (3 - 2 * u)),
  up = (u, a = 0.1) => (u < a ? u / a : (1 - (u - a) / (1 - a)) ** 2), // arrives at once, leaves slowly
  held = (u, a = 0.15, b = 0.8) => sm(u / a) * (1 - sm((u - b) / (1 - b))); // stays a while
// each: len seconds, go: how fast it is shoved along, air: feet leave the ground, pose(u, k, o)
// k: { a strength, f pushed forwards (1) or backwards (-1), r pushed to its right, m left or right by luck, t }
// o: x z y lean and turn of the body, hx hy hz the head, l r flippers [x, z], up height, sq taller (+) or flatter (-), sit
export const KINDS = {
  // ---- a tap
  duck: { len: 0.6, pose(u, k, o) { const e = held(u, 0.12, 0.45); o.hx = 0.5 * e; o.sq = -0.16 * e; o.l[0] = o.r[0] = -2.1 * e; } },
  shake: { len: 0.8, pose(u, k, o) { o.hy = sin(u * 30) * 0.6 * (1 - u); o.hz = k.m * 0.2 * up(u); o.x = k.f * 0.12 * up(u); } },
  oof: { len: 0.6, pose(u, k, o) { const e = up(u); o.x = 0.32 * e; o.hx = 0.35 * e; o.sq = -0.14 * e; o.up = 0.1 * sin(min(1, u * 2) * PI); o.l[0] = o.r[0] = -0.7 * e; } },
  rub: { len: 1.2, pose(u, k, o) { const e = held(u); o.hx = 0.35 * e; o.hy = -k.m * 0.25 * e; (k.m > 0 ? o.r : o.l)[0] = (-1.15 + sin(k.t * 16) * 0.22) * e; o.z = -k.r * 0.15 * up(u); } },
  swat: { len: 0.9, pose(u, k, o) { const e = held(u, 0.1, 0.7), q = k.r < 0 ? o.r : o.l; q[1] = (1.5 + sin(k.t * 32) * 0.45) * e; o.hy = (k.r < 0 ? 0.6 : -0.6) * e; o.z = k.r * 0.12 * e; } },
  hop: { len: 0.55, air: 1, pose(u, k, o) { o.up = 0.26 * sin(u * PI); o.l[1] = o.r[1] = 1 * up(u); o.sq = 0.14 * sin(u * PI); } },
  // ---- a proper hit
  whip: { len: 0.9, go: 0.5, pose(u, k, o) { const e = up(u, 0.07), w = cos(u * 15); o.hx = k.f * 0.95 * e * w; o.hz = -k.r * 0.9 * e * w; o.x = k.f * 0.3 * e; o.z = -k.r * 0.3 * e; o.l[1] = o.r[1] = 0.6 * e; } },
  wobble: { len: 1.5, dizzy: 1.4, pose(u, k, o) { const e = held(u, 0.1, 0.35), a = u * 17 * k.m; o.x = 0.3 * cos(a) * e; o.z = 0.3 * sin(a) * e; o.hx = -0.3 * cos(a - 0.9) * e; o.hz = -0.35 * sin(a - 0.9) * e; o.l[1] = o.r[1] = 0.7 * e; } },
  fold: { len: 1.2, go: 0.4, pose(u, k, o) { const e = held(u, 0.08, 0.5); o.x = 0.62 * e; o.hx = 0.45 * e; o.sq = -0.16 * e; o.l = [-1.15 * e, -0.25 * e]; o.r = [-1.15 * e, -0.25 * e]; o.up = 0.12 * sin(min(1, u * 4) * PI); } },
  twirl: { len: 0.95, go: 0.5, air: 1, dizzy: 0.8, pose(u, k, o) { o.y = (k.r > 0 ? -1 : 1) * 2 * PI * sm(u * 1.15); o.up = 0.2 * sin(u * PI); o.l[1] = o.r[1] = 1.3 * sin(u * PI); o.z = 0.12 * sin(u * PI); } },
  footgrab: { len: 1.5, foot: 1, pose(u, k, o) { const e = held(u, 0.1, 0.85); o.up = abs(sin(u * PI * 5)) * 0.15 * e; o.z = -k.m * 0.2 * e; o.x = 0.22 * e; o.hx = 0.4 * e; o.lift = 0.26 * e; (k.m > 0 ? o.l : o.r)[0] = -1.1 * e; (k.m > 0 ? o.r : o.l)[1] = (0.9 + 0.4 * sin(k.t * 20)) * e; } },
  trip: { len: 1.05, go: 1, pose(u, k, o) { const e = up(u, 0.25); o.up = 0.16 * e; o.x = 0.85 * e; o.hx = -0.5 * e; o.l = [sin(k.t * 24) * 1.4 * e, 0.9 * e]; o.r = [sin(k.t * 24 + 2) * 1.4 * e, 0.9 * e]; } },
  // ---- a big one
  reel: { len: 1.35, go: 1.7, dizzy: 1, pose(u, k, o) { const e = held(u, 0.06, 0.3); o.x = k.f * 0.45 * e; o.z = -k.r * 0.4 * e; o.hx = k.f * 0.7 * e; o.hz = -k.r * 0.5 * e; o.l = [k.t * 15 * (e > 0.05), 0.8 * e]; o.r = [k.t * 15 * (e > 0.05) + 2, 0.8 * e]; if (e <= 0.05) o.l = [0, 0], (o.r = [0, 0]); } },
  spintop: { len: 1.3, go: 1.1, air: 1, dizzy: 2, pose(u, k, o) { o.y = (k.r > 0 ? -1 : 1) * 6 * PI * (1 - (1 - u) ** 2); o.up = 0.3 * sin(min(1, u * 1.6) * PI); o.l[1] = o.r[1] = 1.55 * (1 - u) ** 0.5; o.z = 0.2 * sin(u * 20) * (1 - u); o.sq = 0.12 * (1 - u); } },
  stagger: { len: 1.7, go: 2, dizzy: 1, pose(u, k, o) { const e = held(u, 0.06, 0.45); o.z = sin(u * 17) * 0.32 * e; o.x = k.f * 0.28 * e; o.hz = -sin(u * 17 - 0.8) * 0.4 * e; o.l[1] = (1 + 0.6 * sin(k.t * 19)) * e; o.r[1] = (1 + 0.6 * sin(k.t * 19 + 2.4)) * e; } },
  bum: { len: 2.3, go: 1.5, dizzy: 1.2, pose(u, k, o) { const e = held(u, 0.12, 0.8); o.sit = e; o.up = 0.18 * sin(min(1, u * 8) * PI) + 0.22 * sin(max(0, u - 0.8) * 5 * PI); o.x = -0.3 * e; o.hy = sin(u * 42) * 0.5 * held(u, 0.35, 0.6); o.sq = -0.25 * up(max(0, u - 0.12), 0.05) * (u > 0.12); o.l[1] = o.r[1] = 0.9 * e; } },
  // ---- from the friendly weapons
  pie: { len: 3.1, pose(u, k, o) { const hit = up(min(1, u * 5)), grope = held(min(1, u / 0.62), 0.15, 0.85), wipe = held(max(0, (u - 0.6) / 0.36), 0.15, 0.85) * (u < 0.96); o.x = -0.35 * hit * (u < 0.2); o.hx = -0.5 * hit * (u < 0.2) + 0.25 * wipe; o.hy = sin(u * 13) * 0.6 * grope; o.z = sin(u * 9) * 0.14 * grope; const w = sin(k.t * 21) * 0.35 * wipe; o.l = [-1.5 * grope - 2.5 * wipe + w, 0.35 * sin(k.t * 5) * grope - 0.3 * wipe]; o.r = [-1.5 * grope - 2.5 * wipe - w, -0.35 * sin(k.t * 5 + 1) * grope - 0.3 * wipe]; } },
  bubble: { len: 3.6, air: 1, pose(u, k, o) { const e = sm(u * 3); o.up = 1.5 * e + 0.09 * sin(k.t * 2.4) * e; o.x = 0.3 * sin(k.t * 1.3) * e; o.z = 0.35 * sin(k.t * 1.7 + 1) * e; o.y = u * 5 * k.m; o.l = [sin(k.t * 11) * 0.8 * e, 0.7 * e]; o.r = [sin(k.t * 11 + PI) * 0.8 * e, 0.7 * e]; o.hy = 0.5 * sin(k.t * 2.1); } },
  flat: { len: 2, dizzy: 1.6, pose(u, k, o) { const e = held(u, 0.03, 0.55), boing = u > 0.62 ? sin((u - 0.62) * 34) * (1 - u) * 1.6 : 0; o.flat = e; o.sq = boing * 0.6; o.up = u > 0.6 ? 0.4 * sin(min(1, (u - 0.6) * 4) * PI) : 0; o.l[1] = o.r[1] = 1.5 * e; } },
  tug: { len: 3, pose(u, k, o) { const pull = held(min(1, u / 0.7), 0.15, 0.97), off = u > 0.7 ? held((u - 0.7) / 0.3, 0.12, 0.7) : 0, j = max(0, sin(k.t * 9)); o.l[0] = o.r[0] = (-1.35 + 0.15 * j) * pull; o.l[1] = o.r[1] = -0.2 * pull + 0.9 * off; o.x = (0.1 - 0.42 * j) * pull - 0.25 * off; o.hx = 0.25 * pull; o.sit = off; o.up = 0.2 * sin(min(1, off * 2) * PI) * off; o.hy = off * sin(k.t * 26) * 0.35; } },
};
const MENU = {
  tap: { head: ['duck', 'shake', 'swat'], belly: ['oof', 'rub', 'swat'], low: ['hop', 'rub', 'oof'] },
  hit: { head: ['whip', 'wobble', 'twirl'], belly: ['fold', 'twirl', 'wobble'], low: ['footgrab', 'trip', 'hop'] },
  big: { head: ['reel', 'spintop', 'bum'], belly: ['stagger', 'bum', 'spintop'], low: ['bum', 'trip', 'stagger'] },
};
export const tier = s => (s < 0.36 ? 'tap' : s < 0.72 ? 'hit' : 'big');
const RANK = { tap: 0, hit: 1, big: 2 };
// d: which way it pushes in the world. h: 0 feet, 1 crown. s: how hard, 1 is as hard as it gets without leaving the ground
export function takeHit(b, d, h, s, kind) {
  const k = b.k,
    q = Math.hypot(d.x, d.z) || 1,
    x = d.x / q,
    z = d.z / q,
    c = cos(k.yaw),
    n = sin(k.yaw),
    now = b.hitR;
  if (now && !kind) {
    // pellets of one shot, or one bullet after another, add up
    const add = min(1, now.s + s * 0.7);
    if (now.special) return;
    if (RANK[tier(add)] <= RANK[now.tier] && now.t < now.len * 0.45) return void (now.s = add);
    s = max(s, now.t < 0.3 ? add : s);
  }
  const T1 = tier(s),
    zone = h > 0.72 ? 'head' : h < 0.32 ? 'low' : 'belly',
    L = MENU[T1][zone].filter(w => w !== b.hitWas),
    w = kind || L[(random() * L.length) | 0],
    K = KINDS[w];
  b.hitWas = w;
  b.hitR = { w, K, t: 0, s, tier: T1, zone, special: !!kind, len: K.len * (0.9 + random() * 0.2), a: (kind ? 1 : 0.7 + s * 0.45) * (0.9 + random() * 0.2), f: x * n + z * c, r: x * c - z * n, m: random() < 0.5 ? -1 : 1, x, z };
  if (K.dizzy) k.dizzy = max(k.dizzy, K.dizzy * K.len * 0.7);
  return b.hitR;
}
const O = () => ({ x: 0, y: 0, z: 0, hx: 0, hy: 0, hz: 0, l: [0, 0], r: [0, 0], up: 0, sq: 0, sit: 0, lift: 0, flat: 0 });
// Moves the clock on. Gives the shove along the ground as [vx, vz], or null when it is over
export function hitTick(b, dt) {
  const R = b.hitR;
  if (!R) return null;
  R.t += dt;
  if (R.t >= R.len) {
    b.hitR = null;
    return null;
  }
  const v = (R.K.go || 0) * R.a * max(0, 1 - (R.t / R.len) * 1.9);
  return [R.x * v, R.z * v];
}
export function hitPose(b, t) {
  const R = b.hitR,
    p = b.k.p;
  if (!R) return (b.hitO = null);
  const o = (b.hitO = O()),
    a = R.a;
  R.K.pose(R.t / R.len, { ...R, t }, o);
  p.g.position.y += o.up * (R.special ? 1 : a) - o.sit * 0.17;
  p.tilt.rotation.x += o.x * a;
  p.tilt.rotation.z += o.z * a;
  p.tilt.rotation.y += o.y;
  p.head.rotation.x += o.hx * a;
  p.head.rotation.y += o.hy * a;
  p.head.rotation.z += o.hz * a;
  p.fl[0].rotation.x += o.l[0];
  p.fl[1].rotation.x += o.r[0];
  p.fl[0].rotation.z -= o.l[1];
  p.fl[1].rotation.z += o.r[1];
  const q = max(-0.5, min(0.5, o.sq * a)),
    y = (1 + q) * (1 - 0.74 * o.flat),
    w = (1 - q * 0.5) * (1 + 0.55 * o.flat);
  p.tilt.scale.y *= y;
  p.tilt.scale.x *= w;
  p.tilt.scale.z *= w;
  return o;
}

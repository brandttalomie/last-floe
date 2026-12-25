// Ultra violence: a polar bear, an orca and a giant skua that turn up and eat somebody. Comic-book gore: fight
// clouds, ketchup, flying bones. Only looks live here. Who gets eaten, and when, is decided by the host (hunt() in
// main.js) and played out in sim.js, or by an attack card, so every phone sees the same thing.
// The animals are sculpted by tools/beasts.py: one smooth skin each over a skeleton, so limbs bend instead of hinging.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { deck, puff, splash, view, edgeAt, iceHole } from './world.js';
import { tex, PICS } from './assets.js';
export const LEAD = 1.15; // seconds between the first sign of trouble and the bite
const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
const furN = tex('fur_n');
furN.repeat.set(1, 1);
const rimmed = (m, k, c) => {
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>\n float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${c}) * rm * rm * rm * ${k};`,
    );
  };
  m.customProgramCacheKey = () => 'rim' + k + c;
  return m;
};
const hides = [
  rimmed(
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, normalMap: furN, normalScale: new T.Vector2(0.6, 0.6), side: T.DoubleSide }),
    '.30',
    '.85,.93,1.',
  ),
  rimmed(
    new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.24, clearcoat: 0.6, clearcoatRoughness: 0.12, side: T.DoubleSide }),
    '.22',
    '.6,.85,1.',
  ),
  rimmed(
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, normalMap: furN, normalScale: new T.Vector2(0.45, 0.45), side: T.DoubleSide }),
    '.16',
    '.9,.85,.8',
  ),
];
const FILES = ['bear', 'orca', 'skua'],
  UV = [2.3, 1, 3.4];
let models = null;
async function creature(n, hide, uvk) {
  // reads a sculpted animal; gives back a function that makes as many as you like

  const b = await (await fetch(`tex/${n}.bin?v=${PICS}`)).arrayBuffer(),
    hl = new DataView(b).getUint32(0, true),
    H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl)));
  let o = 4 + hl;
  const V = H.v,
    take = (A, n) => {
      const a = new A(b, o, n);
      o += a.byteLength + ((4 - (a.byteLength % 4)) % 4);
      return a;
    };
  const p = take(Int16Array, V * 3),
    u = take(Int16Array, V * 2),
    nn = take(Int8Array, V * 3),
    c = take(Uint8Array, V * 3),
    j = take(Uint8Array, V * 3),
    w = take(Uint8Array, V * 3),
    t = take(H.big ? Uint32Array : Uint16Array, H.t * 3),
    g = new T.BufferGeometry(),
    f = (a, k, fn) => {
      const q = new Float32Array(a.length);
      for (let i = 0; i < a.length; i++) q[i] = fn(a[i]);
      return new T.BufferAttribute(q, k);
    };
  const four = (a, A) => {
    const q = new A(V * 4);
    for (let i = 0; i < V; i++) for (let k = 0; k < 3; k++) q[i * 4 + k] = a[i * 3 + k];
    return q;
  };
  g.setAttribute(
    'position',
    f(p, 3, x => (x / 32767) * H.s),
  );
  g.setAttribute(
    'uv',
    f(u, 2, x => (x / 32767) * H.us * uvk),
  );
  g.setAttribute(
    'normal',
    f(nn, 3, x => x / 127),
  );
  g.setAttribute(
    'color',
    f(c, 3, x => (x / 255) ** 2),
  );
  g.setAttribute('skinIndex', new T.BufferAttribute(four(j, Uint8Array), 4));
  g.setAttribute('skinWeight', new T.BufferAttribute(four(w, Uint8Array), 4, true));
  g.setIndex(new T.BufferAttribute(t, 1));
  return () => {
    const B = H.bones.map(q => {
      const k = new T.Bone();
      k.name = q.n;
      return k;
    });
    H.bones.forEach((q, k) => {
      const a = q.p < 0 ? [0, 0, 0] : H.bones[q.p].at;
      B[k].position.set(q.at[0] - a[0], q.at[1] - a[1], q.at[2] - a[2]);
      if (q.p >= 0) B[q.p].add(B[k]);
    });
    const m = new T.SkinnedMesh(g, hide),
      G = new T.Group(),
      body = new T.Group();
    m.add(B[0]);
    m.updateMatrixWorld(true);
    m.bind(new T.Skeleton(B));
    m.castShadow = true;
    m.frustumCulled = false;
    body.add(m);
    G.add(body);
    G.b = body;
    G.k = Object.fromEntries(B.map(k => [k.name, k]));
    for (const k of B) k.rest = k.position.clone();
    return G;
  };
}
let ownBear = null;
export const loadBear = () =>
  (ownBear ||= creature('bear', hides[0], UV[0]).catch(e => {
    ownBear = null;
    throw e;
  }));
export const loadBeasts = () => (models ||= Promise.all(FILES.map((n, i) => creature(n, hides[i], UV[i]).then(f => f()))));
let whales = null;
export const loadWhales = () =>
  (whales ||= creature('whale', hides[1], 1).catch(e => {
    whales = null;
    throw e;
  }));
const rn = () => Math.random() - 0.5,
  hold = (a, b, x) => {
    const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return k * k * (3 - 2 * k);
  };
const C = s => new T.Color(s),
  RED = C('#d0121b'),
  DEEP = C('#8f0710'),
  BONE = C('#f7f1df'),
  DOWN = [C('#1a1e26'), C('#ffffff'), C('#c9d2da')],
  GREY = C('#eef2f5');
const col = (g, c) => {
  const p = g.attributes.position,
    a = new Float32Array(p.count * 3),
    q = new T.Color();
  for (let i = 0; i < p.count; i++) {
    typeof c === 'function' ? c(q, p.getX(i), p.getY(i), p.getZ(i)) : q.copy(c);
    q.toArray(a, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
};
const ball = (c, x, y, z, a, b = a, d = a, rx = 0, rz = 0) =>
  col(new T.SphereGeometry(1, 22, 16).scale(a, b, d).rotateX(rx).rotateZ(rz).translate(x, y, z), c);
const spike = (c, x, y, z, r, h, rx = 0, rz = 0, n = 7) => col(new T.ConeGeometry(r, h, n).rotateX(rx).rotateZ(rz).translate(x, y, z), c);
const mesh = (parts, m = mat) => {
    const x = new T.Mesh(mergeGeometries(parts), m);
    x.castShadow = true;
    return x;
  },
  at = (o, x, y, z, to) => {
    o.position.set(x, y, z);
    to.add(o);
    return o;
  };

const boneG = () =>
  mergeGeometries([
    col(new T.CylinderGeometry(0.035, 0.035, 0.3, 8), BONE),
    ...[-1, 1].flatMap(s => [-1, 1].map(k => ball(BONE, k * 0.035, s * 0.16, 0, 0.05))),
  ]);
export const feetOnly = () =>
  mesh(
    [-1, 1].flatMap(s => [
      ball(C('#f0a088'), s * 0.17, 0.04, 0.06, 0.14, 0.04, 0.19),
      col(new T.CylinderGeometry(0.06, 0.07, 0.12, 10).translate(s * 0.17, 0.1, 0), C('#f0a088')),
      ball(RED, s * 0.17, 0.165, 0, 0.062, 0.02, 0.062),
    ]),
  );
// ---- ketchup, words and the fight cloud ------------------------------------------
const paper = (n, f) => {
  const c = document.createElement('canvas');
  c.width = c.height = n;
  const x = c.getContext('2d');
  x.translate(n / 2, n / 2);
  f(x, n / 2);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
let splatT = null;
const splatM = () =>
  (splatT ||= [0, 1].map(
    k =>
      new T.MeshBasicMaterial({
        transparent: true,
        depthWrite: false,
        map: paper(256, x => {
          let s = 11 + k * 37;
          const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
          const go = (c, g) => {
            x.fillStyle = c;
            x.beginPath();
            for (let i = 0; i <= 90; i++) {
              const a = (i / 90) * 6.2832,
                q = 58 + 12 * Math.sin(a * 3 + k) + 20 * Math.max(0, Math.sin(a * (9 + k * 2))) ** 3 + 11 * Math.sin(a * 5 + 2) + g;
              x.lineTo(Math.cos(a) * q, Math.sin(a) * q);
            }
            x.fill();
            s = 91 + k;
            for (let i = 0; i < 22; i++) {
              const a = r() * 6.28,
                d = 82 + r() * 36,
                e = 2 + r() * 7;
              x.beginPath();
              x.ellipse(Math.cos(a) * d, Math.sin(a) * d, e * 1.6 + g, e + g, a, 0, 7);
              x.fill();
            }
          };
          go('#6f040b', 4);
          go('#c9101a', 0);
          x.fillStyle = 'rgba(255,255,255,.3)';
          x.beginPath();
          x.ellipse(-20, -26, 19, 7, -0.6, 0, 7);
          x.fill();
        }),
      }),
  ));
const flat = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
let splats = [],
  words = [],
  bits = [],
  boneO;
export function splat(x, z, size) {
  if (Math.hypot(x, z) + size * 0.3 > edgeAt(x, z)) return;
  const m = new T.Mesh(flat, splatM()[(Math.random() * 2) | 0]);
  m.position.set(x, 0.006 + (splats.length % 8) * 0.0006, z);
  m.rotation.y = Math.random() * 6.28;
  m.t = 0;
  m.s = size;
  m.scale.setScalar(0.01);
  m.renderOrder = 1;
  deck.add(m);
  splats.push(m);
  if (splats.length > 34) deck.remove(splats.shift());
}
const inks = {};
const inkOf = w =>
  (inks[w] ||= new T.SpriteMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    fog: false,
    map: paper(512, x => {
      const star = (r1, r2, c) => {
        x.fillStyle = c;
        x.beginPath();
        for (let i = 0; i < 28; i++) {
          const a = (i / 28) * 6.2832 - 0.1,
            r = i % 2 ? r2 : r1 * (0.88 + 0.12 * Math.sin(i * 5.3));
          x.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.74);
        }
        x.closePath();
        x.fill();
      };
      star(252, 176, '#14060a');
      star(238, 164, '#e0141f');
      star(204, 142, '#ffd62e');
      x.rotate(-0.1);
      let f = 128;
      x.font = `400 ${f}px Bagel, Impact, sans-serif`;
      f = Math.min(128, (128 * 300) / x.measureText(w).width);
      x.font = `400 ${f}px Bagel, Impact, sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.lineJoin = 'round';
      x.lineWidth = 24;
      x.strokeStyle = '#14060a';
      x.strokeText(w, 0, 6);
      x.fillStyle = '#fff';
      x.fillText(w, 0, 6);
    }),
  }));
export function word(w, x, y, z, size = 2.9) {
  words.splice(0).forEach(s => deck.remove(s));
  const s = new T.Sprite(inkOf(w));
  s.position.set(x * 0.82, y, z * 0.9);
  s.renderOrder = 10;
  s.t = 0;
  s.size = size;
  s.scale.setScalar(0.01);
  deck.add(s);
  words.push(s);
}
export function gore(x, y, z, n = 40, f = 1) {
  while (n--) {
    const a = Math.random() * 6.28,
      v = (1 + Math.random() * 3.4) * f;
    puff(
      x,
      y,
      z,
      Math.cos(a) * v,
      1.5 + Math.random() * 4.5 * f,
      Math.sin(a) * v,
      0.09 + Math.random() * 0.2,
      0.75 + Math.random() * 0.4,
      n % 3 ? RED : DEEP,
      10,
    );
  }
}
export const feathers = (x, y, z, n = 14) => {
  while (n--) puff(x + rn() * 0.7, y + rn() * 0.5, z + rn() * 0.7, rn() * 5, 1 + Math.random() * 3, rn() * 5, 0.15, 1.5, DOWN[n % 3], 2.3);
};
export function bones(x, y, z, n, f = 1) {
  boneO ||= boneG();
  while (n--) {
    const m = new T.Mesh(boneO, mat),
      a = Math.random() * 6.28;
    m.castShadow = true;
    m.position.set(x, y, z);
    m.v = [Math.cos(a) * (1 + Math.random() * 2) * f, 3 + Math.random() * 3 * f, Math.sin(a) * (1 + Math.random() * 2) * f];
    m.r = [rn() * 20, rn() * 20];
    m.t = 0;
    deck.add(m);
    bits.push(m);
  }
}
let shadeM;
const shade = () => {
  shadeM ||= new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    opacity: 0.55,
    map: paper(64, x => {
      const g = x.createRadialGradient(0, 0, 3, 0, 0, 31);
      g.addColorStop(0, 'rgba(3,10,18,1)');
      g.addColorStop(1, 'rgba(3,10,18,0)');
      x.fillStyle = g;
      x.fillRect(-32, -32, 64, 64);
    }),
  });
  const m = new T.Mesh(flat, shadeM);
  m.renderOrder = 2;
  m.position.y = 0.02;
  deck.add(m);
  return m;
};
// ---- the show ----------------------------------------------------------------------
let zoo = null,
  acts = [];
export const readyBeasts = () => {
    splatM();
    loadBeasts().then(
      m => {
        if (zoo) return;
        zoo = m;
        m.forEach(o => {
          o.position.y = -60;
          deck.add(o);
        });
        setTimeout(
          () =>
            m.forEach(o => {
              if (o.position.y === -60) deck.remove(o);
            }),
          500,
        );
      },
      () => {
        models = null;
      },
    );
  },
  goreMats = () => [mat, ...splatM()],
  beastBodies = () => loadBeasts();
const V1 = new T.Vector3(),
  V2 = new T.Vector3(),
  ease = u => u * u * (3 - 2 * u),
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const to = (k, a, v, r, dt) => {
  k.rotation[a] += (v - k.rotation[a]) * (1 - Math.exp(-r * dt));
}; // joints ease toward where they are wanted, so nothing ever snaps
const wrap = d => ((((d + Math.PI) % 6.28318) + 6.28318) % 6.28318) - Math.PI,
  turn = (o, x, z, r, dt) => {
    o.rotation.y += wrap(Math.atan2(x - o.position.x, z - o.position.z) - o.rotation.y) * (1 - Math.exp(-r * dt));
  };
const rest = o => {
  for (const n in o.k) o.k[n].rotation.set(0, 0, 0);
  o.b.position.set(0, 0, 0);
  o.b.rotation.set(0, 0, 0);
  o.rotation.set(0, 0, 0, 'YXZ');
  o.scale.setScalar(1);
};
export function stalk(kind, k, snd) {
  // k is the penguin being hunted
  if (!zoo) {
    readyBeasts();
    return;
  }
  acts.forEach(end);
  acts = [];
  const o = zoo[kind],
    a = Math.atan2(k.z, k.x + 0.001),
    r = edgeAt(k.x || 1, k.z) + 1.2;
  rest(o);
  o.visible = true;
  deck.add(o);
  const x0 = Math.cos(a) * r,
    z0 = Math.sin(a) * r;
  acts.push({ kind, k, o, snd, t: 0, x: k.x, z: k.z, x0, z0, hit: null, extra: [], ph: 0 });
  if (kind === 0) splash(x0, z0);
  snd.beast(kind);
}
export function bite(res) {
  // res: eaten, stone, ghost or miss
  const A = acts[0];
  if (!A) return;
  A.hit = A.t;
  A.res = res;
  const { x, z, kind, k, snd } = A;
  view.shake = Math.max(view.shake, kind === 1 ? 0.34 : 0.2);
  view.dv -= 0.8;
  if (res === 'eaten') k.p.g.mirror = false;
  if (res !== 'eaten') {
    word({ stone: 'CLANG!', ghost: 'HUH?' }[res] || 'MISSED!', x, 2.9, z, 2.3);
    (res === 'stone' ? snd.clang : snd.whiff)();
    return;
  }
  word(['CHOMP!', 'GULP!', 'YOINK!'][kind], x, kind === 1 ? 4.1 : 3.1, z, 2.5);
  snd.chomp();
  gore(x, 0.8, z, kind === 2 ? 16 : 34, 0.8);
  feathers(x, 1, z, 12);
  if (kind !== 1) splat(x, z, kind === 2 ? 1.3 : 2.1);
  try {
    navigator.vibrate?.([60, 40, 90]);
  } catch {}
}
// Other shows that run alongside the animals (deaths.js): loose pieces, icicles, tentacles.
const shows = [];
export const onShow = s => {
  shows.push(s);
};
// The orca again, this time straight up out of open water, with somebody already in the air above it.
export const leaping = () => acts.length > 0 || !zoo;
export function leap(k, x, z, snd) {
  if (!zoo) {
    k.show(false);
    gore(x, 0.5, z, 40);
    return;
  }
  acts.forEach(end);
  const o = zoo[1];
  rest(o);
  o.visible = true;
  deck.add(o);
  splash(x, z);
  splash(x, z);
  acts = [
    {
      kind: 1,
      k,
      o,
      snd,
      t: LEAD,
      x,
      z,
      x0: x,
      z0: z,
      hit: LEAD,
      res: 'eaten',
      extra: [],
      ph: 0,
      sea: 1,
      hs: { position: { set() {} }, set() {} },
      sh: { position: {}, scale: { set() {} }, rotation: {} },
    },
  ];
  view.shake = Math.max(view.shake, 0.3);
  word('GULP!', x, 4.1, z, 2);
  snd.chomp();
}
const free = k => {
  k.big = k.bigTo = 1;
  k.spin = 0;
  k.y = 0;
  k.scared = 0;
  k.p.g.mirror = true;
};
function end(A) {
  deck.remove(A.o);
  A.extra.forEach(m => deck.remove(m));
  if (A.sh?.isObject3D) deck.remove(A.sh);
  if (A.sea) return;
  if (A.res === 'eaten') {
    A.k.show(false);
    free(A.k);
  }
}
export function clearBeasts(stains = true) {
  acts.forEach(end);
  acts = [];
  shows.forEach(s => s.clear());
  for (const l of stains ? [splats, words, bits] : [words, bits]) {
    l.forEach(m => deck.remove(m));
    l.length = 0;
  }
}
const every = (A, dt, rate) => Math.random() < dt * rate,
  once = (A, name, when) => !A[name] && when && (A[name] = true);
const local = (bone, x, y, z) => deck.worldToLocal(bone.localToWorld(V1.set(x, y, z)));
// A bear's gallop: hind legs drive together, front legs land one after the other, and the back bends and stretches in between.
export function gallop(o, ph, on, dt) {
  const { fuL, fuR, flL, flR, fpL, fpR, huL, huR, hlL, hlR, hpL, hpR, hips, neck, head } = o.k,
    s = Math.sin,
    r = 26,
    f = (u, l, p, q) => {
      to(u, 'x', on * (-0.12 + 0.78 * s(q)), r, dt);
      to(l, 'x', on * 0.95 * Math.max(0, s(q + 1.9)) ** 1.4, r, dt);
      to(p, 'x', on * 0.5 * s(q + 2.3), r, dt);
    },
    h = (u, l, p, q) => {
      to(u, 'x', on * (0.02 + 0.8 * s(q)), r, dt);
      to(l, 'x', on * 0.8 * Math.max(0, s(q + 2.0)), r, dt);
      to(p, 'x', on * -0.55 * Math.max(0, s(q + 1.7)), r, dt);
    };
  f(fuL, flL, fpL, ph);
  f(fuR, flR, fpR, ph - 0.65);
  h(huL, hlL, hpL, ph + 2.75);
  h(huR, hlR, hpR, ph + 2.35);
  to(hips, 'x', on * 0.2 * s(ph + 2.5), r, dt);
  to(neck, 'x', on * (-0.05 + 0.16 * s(ph + 2.2)), r, dt);
  to(head, 'x', on * -0.13 * s(ph + 2.2), r, dt);
  o.b.position.y = on * (0.09 + 0.13 * s(ph - 1.1));
  o.b.rotation.x = on * 0.1 * s(ph + 0.35);
}
const plays = [
  (A, d, h, t, dt) => {
    // the bear hauls itself out, gallops in, pounces, shakes and swallows
    const { o, k } = A,
      K = o.k,
      eaten = A.res === 'eaten',
      px = o.position.x,
      pz = o.position.z;
    if (h < 0) {
      const u = clamp(d / LEAD),
        dx = A.x - A.x0,
        dz = A.z - A.z0,
        l = Math.hypot(dx, dz) || 1,
        go = Math.max(0.1, l - 1.72),
        e = u * u * (1.7 - 0.7 * u),
        leap = clamp((u - 0.74) / 0.26),
        up = clamp(u / 0.3);
      if (!A.in) {
        A.in = 1;
        o.rotation.y = Math.atan2(dx, dz);
      }
      o.position.set(A.x0 + (dx / l) * go * e, -1.7 * (1 - ease(up)) + 0.42 * Math.sin(leap * Math.PI), A.z0 + (dz / l) * go * e);
      turn(o, A.x, A.z, 10, dt);
      A.ph += Math.hypot(o.position.x - px, o.position.z - pz) * 2.7 + dt * 4;
      const lift = Math.sin(up * Math.PI);
      gallop(o, A.ph, 1 - leap * 0.9, dt);
      o.b.rotation.x -= 0.55 * lift + 0.22 * Math.sin(leap * Math.PI);
      if (leap > 0) {
        for (const n of ['fuL', 'fuR']) to(K[n], 'x', -1.05, 22, dt);
        for (const n of ['huL', 'huR']) to(K[n], 'x', 0.7, 22, dt);
      }
      to(K.jaw, 'x', 0.12 + 0.62 * ease(leap), 24, dt);
      to(K.head, 'x', -0.25 * leap, 20, dt);
      if (every(A, dt, 26) && up === 1) puff(o.position.x + rn(), 0.06, o.position.z + rn(), rn() * 2, 1 + Math.random(), rn() * 2, 0.13, 0.5);
      return;
    }
    const off = eaten ? 2.55 : 0.95;
    if (h < off) {
      gallop(o, A.ph, 0, dt);
      o.position.y += (0 - o.position.y) * (1 - Math.exp(-dt * 16));
      if (eaten) {
        const shake = ease(clamp(h / 0.12)) * (1 - ease(clamp((h - 0.85) / 0.15))),
          toss = ease(clamp((h - 0.92) / 0.2)) * (1 - ease(clamp((h - 1.34) / 0.22))),
          q = Math.sin(h * 19) * shake,
          chew = h > 1.4 && h < 2 ? Math.max(0, Math.sin(h * 21)) * 0.26 : 0,
          burp = ease(clamp((h - 2.02) / 0.12)) * (1 - ease(clamp((h - 2.3) / 0.15)));
        to(K.neck, 'y', q * 0.42, 40, dt);
        to(K.head, 'y', q * 0.5, 40, dt);
        to(K.head, 'z', q * 0.25, 40, dt);
        to(K.hips, 'y', -q * 0.14, 30, dt);
        to(K.neck, 'x', 0.3 * (1 - toss) * clamp(1.5 - h) - 0.62 * toss - 0.12 * burp, 16, dt);
        to(K.head, 'x', 0.12 - 0.75 * toss - 0.3 * burp, 16, dt);
        to(K.jaw, 'x', h < 0.92 ? 0.34 : 0.3 * (1 - clamp((h - 1.3) / 0.06)) + 0.35 * toss * (h < 1.3) + chew + 0.55 * burp, 30, dt);
        if (h < 1.36) {
          o.updateMatrixWorld(true);
          const g = ease(clamp((h - 1.1) / 0.24)),
            p = local(K.head, 0, -0.06 + 0.16 * toss, 0.47 - 0.3 * g);
          k.big = k.bigTo = 1 - 0.72 * g;
          k.x = p.x;
          k.y = p.y - 0.62 * k.big;
          k.z = p.z;
          k.yaw = o.rotation.y + 1.57 + K.neck.rotation.y + K.head.rotation.y;
          k.spin = 1.35 * (1 - toss) + 0.4 * q;
          k.scared = 1;
          k.pose(t, dt);
          if (every(A, dt, 26 * shake)) {
            gore(p.x, p.y, p.z, 3, 0.8);
            if (Math.random() < 0.3) splat(p.x + rn() * 2.4, p.z + rn() * 2.4, 0.25 + Math.random() * 0.45);
          }
          if (every(A, dt, 12 * shake)) feathers(p.x, p.y, p.z, 2);
        }
        if (once(A, 'gone', h >= 1.36)) {
          const p = local(K.head, 0, -0.05, 0.4);
          k.show(false);
          word('CRUNCH!', p.x, 3.4, p.z, 2.4);
          A.snd.chomp();
          gore(p.x, p.y, p.z, 22, 0.7);
          feathers(p.x, p.y, p.z, 10);
          bones(p.x, p.y, p.z, 6, 0.7);
        }
        if (once(A, 'bp', h > 2.05)) {
          const p = local(K.head, 0, 0, 0.5);
          word('BURP!', p.x, 3.2, p.z, 2.1);
          A.snd.burp();
        }
      } else {
        const q = Math.sin(h * 24) * (1 - h / off);
        to(K.head, 'y', q * 0.5, 30, dt);
        to(K.neck, 'x', -0.25, 10, dt);
        to(K.jaw, 'x', 0.15, 12, dt);
      }
      A.v = 0;
      return;
    }
    // and away: a turn on the spot into a run, then off the edge
    A.v = Math.min(8.5, A.v + dt * 13);
    for (const n of ['neck', 'head', 'hips']) {
      to(K[n], 'y', 0, 10, dt);
      to(K[n], 'z', 0, 10, dt);
    }
    to(K.jaw, 'x', 0.06, 10, dt);
    turn(o, A.x0 * 1.6, A.z0 * 1.6, 5.5, dt);
    const f = Math.max(0, Math.cos(wrap(Math.atan2(A.x0 * 1.6 - o.position.x, A.z0 * 1.6 - o.position.z) - o.rotation.y)));
    o.position.x += Math.sin(o.rotation.y) * A.v * (0.25 + 0.75 * f) * dt;
    o.position.z += Math.cos(o.rotation.y) * A.v * (0.25 + 0.75 * f) * dt;
    A.ph += A.v * dt * 2.7;
    gallop(o, A.ph, Math.min(1, A.v / 4), dt);
    if (Math.hypot(o.position.x, o.position.z) > edgeAt(o.position.x, o.position.z) + 0.5) {
      A.vy = (A.vy ?? 2.2) - 14 * dt;
      o.position.y += A.vy * dt;
      o.b.rotation.x += 0.5;
      if (once(A, 'wet', o.position.y < -0.9)) splash(o.position.x, o.position.z);
      if (o.position.y < -2.6) return true;
    }
    return h > 6;
  },
  (A, d, h, t, dt) => {
    // a shape circles under the ice, then the orca breaches through it and falls back
    const { o, k } = A,
      K = o.k;
    if (!A.hs) {
      A.hs = iceHole(1.3, 1);
      deck.add(A.hs);
      A.extra.push(A.hs);
      A.sh = shade();
    }
    if (h < 0) {
      const u = clamp(d / LEAD),
        a = d * 4.2,
        r = 2.1 * (1 - ease(u));
      A.sh.position.x = A.x + Math.cos(a) * r;
      A.sh.position.z = A.z + Math.sin(a) * r;
      A.sh.scale.set(1 + 1.6 * u, 1, 2.4 + 0.9 * u);
      A.sh.rotation.y = -a;
      o.position.set(A.x, -14, A.z);
      if (u > 0.55) {
        view.shake = Math.max(view.shake, 0.12 * (u - 0.55));
        if (every(A, dt, 30)) {
          const q = Math.random() * 6.28;
          puff(A.x + Math.cos(q) * 1.1, 0.05, A.z + Math.sin(q) * 1.1, Math.cos(q), 1.6, Math.sin(q), 0.11, 0.5);
        }
      }
      return;
    }
    if (once(A, 'up', true)) {
      A.sh.visible = false;
      o.rotation.y = Math.PI / 2 - view.az + 0.6;
      o.b.rotation.x = -Math.PI / 2;
      K.jaw.rotation.x = 0.75;
      K.head.rotation.x = -0.32;
    }
    const Y = 1.2 - 20 * (h - 0.5) ** 2,
      vy = -40 * (h - 0.5),
      shut = clamp((h - 0.2) / 0.09),
      chew = h > 0.42 && h < 0.8 ? Math.max(0, Math.sin(h * 26)) * 0.2 : 0;
    o.position.set(A.x, Y, A.z);
    o.rotation.y += dt * 1.5;
    o.b.rotation.z = 0.16 * Math.sin(h * 3);
    to(K.jaw, 'x', 0.78 * (1 - ease(shut)) + chew, 34, dt);
    to(K.head, 'x', -0.34 * (1 - ease(shut)) - chew * 0.4, 34, dt);
    to(K.tail, 'x', clamp(vy * 0.025, -0.4, 0.4), 9, dt);
    to(K.fluke, 'x', clamp(vy * 0.04, -0.6, 0.6) + 0.25 * Math.sin(h * 13), 9, dt);
    to(K.pecL, 'z', 0.5 - vy * 0.02, 8, dt);
    to(K.pecR, 'z', -0.5 + vy * 0.02, 8, dt);
    if (once(A, 'burst', h > 0.06)) {
      A.hs.position.set(A.x, 0, A.z);
      splash(A.x, A.z);
      for (let i = 0; i < 80; i++) {
        const a = Math.random() * 6.28,
          v = 1.2 + Math.random() * 3;
        puff(A.x + Math.cos(a) * 1.15, 0.1, A.z + Math.sin(a) * 1.15, Math.cos(a) * v, 3 + Math.random() * 6, Math.sin(a) * v, 0.2, 1.1);
      }
    }
    if (A.res === 'eaten') {
      if (h < 0.27) {
        o.updateMatrixWorld(true);
        const p = local(K.head, 0, -0.1, 0.75);
        k.y = Math.max(0, p.y - 0.25);
        k.big = k.bigTo = 1 - 0.25 * clamp(h / 0.27);
        k.spin = h * 3;
        k.scared = 1;
        k.pose(t, dt);
      }
      if (once(A, 'gone', h >= 0.27)) {
        k.show(false);
        const y = Y + 2.2;
        gore(A.x, y, A.z, 30, 0.8);
        feathers(A.x, y, A.z, 14);
      }
      if (h > 0.3 && h < 0.8 && every(A, dt, 22)) gore(A.x, Y + 2.1, A.z, 3, 0.7);
      if (once(A, 'cr', h > 0.55)) {
        word('CRUNCH!', A.x, 4.2, A.z, 2.3);
        A.snd.chomp();
        for (let i = 0; i < 4; i++) {
          const q = Math.random() * 6.28;
          splat(A.x + Math.cos(q) * 1.9, A.z + Math.sin(q) * 1.9, 0.4 + Math.random() * 0.6);
        }
      }
      if (once(A, 'bp', h > 1.9)) {
        word('BURP!', A.x, 2.3, A.z, 2.1);
        A.snd.burp();
        bones(A.x, 0.1, A.z, 8, 0.9);
        feathers(A.x, 0.5, A.z, 6);
      }
    }
    if (once(A, 'back', h > 1.0)) splash(A.x, A.z);
    if (Y < -7) o.visible = false;
    A.hs.set(h > 0.06 ? Math.min(1, 0.55 + (h - 0.06) * 5) * (1 - ease(clamp((h - 2.5) / 0.9))) : 0, h - 0.06, t);
    return h > 3.45;
  },
  (A, d, h, t, dt) => {
    // the skua folds and dives, flares, grabs, and beats its way back up
    const { o, k } = A,
      K = o.k;
    A.sh ||= shade();
    o.scale.setScalar(1.12);
    if (A.az === undefined) {
      A.az = Math.atan2(A.x0, A.z0) + 1.1;
      A.wp = 0;
    }
    const sx = -Math.sin(A.az),
      sz = -Math.cos(A.az),
      wings = (a, b, r) => {
        to(K.wiL, 'z', a, r, dt);
        to(K.wiR, 'z', -a, r, dt);
        to(K.woL, 'z', b, r, dt);
        to(K.woR, 'z', -b, r, dt);
      },
      sweep = (v, r) => {
        to(K.wiL, 'y', v, r, dt);
        to(K.wiR, 'y', -v, r, dt);
        to(K.woL, 'y', v * 1.4, r, dt);
        to(K.woR, 'y', -v * 1.4, r, dt);
      },
      carry = 2.12;
    if (h < 0) {
      const u = clamp(d / LEAD),
        q = 1 - u,
        c = 2 * u * q,
        a = q * q;
      o.position.set(A.x - sx * (10 * a + 2.6 * c), carry * u * u + 9.5 * a + 2.7 * c, A.z - sz * (10 * a + 2.6 * c));
      o.rotation.y = Math.atan2(sx, sz);
      const flare = ease(clamp((u - 0.72) / 0.28));
      to(o.b, 'x', 0.62 * (1 - u) - 0.55 * flare, 14, dt);
      to(o.b, 'z', 0.35 * Math.sin(u * 3) * q, 10, dt);
      wings(-0.12 * (1 - flare) + 0.75 * flare, 0.1 + 0.25 * flare, 13);
      sweep(0.55 * (1 - flare), 10);
      for (const n of ['legL', 'legR']) to(K[n], 'x', flare ? -0.75 * flare : 0.9, 16, dt);
      to(K.head, 'x', -0.35 * q + 0.3 * flare, 10, dt);
      to(K.jaw, 'x', 0.35 * flare, 14, dt);
      to(K.tail, 'x', -0.45 * flare, 12, dt);
      A.sh.position.x = o.position.x;
      A.sh.position.z = o.position.z;
      A.sh.scale.set(4.2 - 1.2 * u, 1, 2);
      A.sh.rotation.y = A.az;
      return;
    }
    A.wp += dt * (h < 1.6 ? 19 : 15);
    const f = 4.5 * h + 1.5 * h * h,
      beat = Math.sin(A.wp);
    o.position.set(A.x + sx * f, carry + 1.5 * h + 1.6 * h * h - 0.13 * beat * clamp(h * 4), A.z + sz * f);
    if (h < 0.1) o.position.y -= 0.1 * Math.sin(h * 31);
    wings(0.18 + 0.72 * beat, 0.5 * Math.sin(A.wp - 1.05), 34);
    sweep(0.1 - 0.18 * Math.cos(A.wp), 20);
    to(o.b, 'x', -0.38 + 0.06 * beat, 7, dt);
    to(o.b, 'z', 0, 6, dt);
    to(K.tail, 'x', 0.12 + 0.1 * beat, 10, dt);
    to(K.head, 'x', 0.25, 8, dt);
    to(K.jaw, 'x', h < 0.3 || (h > 1.05 && h < 1.4) ? 0.4 : 0.05, 14, dt);
    for (const n of ['legL', 'legR']) to(K[n], 'x', A.res === 'eaten' && h < 1.25 ? 0.1 : 1, 12, dt);
    A.sh.position.x = o.position.x;
    A.sh.position.z = o.position.z;
    A.sh.scale.set(Math.max(0.01, 3 - h), 1, Math.max(0.01, 1.7 - h * 0.5));
    if (A.res === 'eaten') {
      if (once(A, 'ftt', true)) {
        const s = feetOnly();
        s.position.set(A.x, 0, A.z);
        s.rotation.y = k.yaw;
        deck.add(s);
        A.extra.push(s);
        A.y0 = k.yaw;
      }
      if (h < 1.2) {
        k.x = o.position.x;
        k.y = o.position.y - 2.1;
        k.z = o.position.z;
        k.yaw = A.y0 + 0.5 * Math.sin(h * 9);
        k.spin = -0.28 * clamp(h * 3) + 0.2 * Math.sin(h * 11);
        k.scared = 1;
        k.pose(t, dt);
        if (every(A, dt, 30)) {
          puff(k.x + rn() * 0.2, k.y + 0.1, k.z + rn() * 0.2, rn() * 0.5, 0, rn() * 0.5, 0.13, 0.8, RED, 11);
          if (Math.random() < 0.16) splat(k.x + rn() * 0.4, k.z + rn() * 0.4, 0.22 + Math.random() * 0.35);
        }
      } else if (once(A, 'gone', true)) {
        k.show(false);
        word('RIP!', k.x, k.y + 1.6, k.z, 2.4);
        gore(k.x, k.y + 0.6, k.z, 34, 0.7);
        feathers(k.x, k.y + 0.7, k.z, 20);
        bones(k.x, k.y + 0.6, k.z, 5, 0.7);
        A.snd.chomp();
      }
    }
    return h > 2.6;
  },
];
export function beastTick(t, dt) {
  shows.forEach(s => s.tick(t, dt));
  acts = acts.filter(A => {
    A.t += dt;
    if (A.hit === null) {
      if (!A.k.dead) {
        A.x = A.k.x;
        A.z = A.k.z;
      }
      if (A.t > LEAD + 1.4) {
        end(A);
        return false;
      }
    }
    if (plays[A.kind](A, A.t, A.hit === null ? -1 : A.t - A.hit, t, dt)) {
      end(A);
      return false;
    }
    return true;
  });
  splats.forEach(m => {
    if (m.t > 1) return;
    m.t += dt * 6;
    m.scale.setScalar(m.s * Math.min(1, m.t) * (1 + 0.15 * Math.sin(Math.min(1, m.t) * Math.PI)));
  });
  words = words.filter(s => {
    s.t += dt;
    if (s.t > 1.05) {
      deck.remove(s);
      return false;
    }
    const k = Math.min(1, s.t * 9);
    s.scale.setScalar(Math.max(0.01, s.size * (k + 0.45 * Math.sin(k * Math.PI)) * Math.min(1, (1.05 - s.t) * 7)));
    s.position.y += dt * 0.35;
    return true;
  });
  bits = bits.filter(m => {
    m.t += dt;
    if (m.t > 2.6) {
      deck.remove(m);
      return false;
    }
    if (m.v) {
      const [vx, , vz] = m.v;
      m.v[1] -= 13 * dt;
      m.position.x += vx * dt;
      m.position.y += m.v[1] * dt;
      m.position.z += vz * dt;
      m.rotation.x += m.r[0] * dt;
      m.rotation.z += m.r[1] * dt;
      if (m.position.y < 0.06 && Math.hypot(m.position.x, m.position.z) < edgeAt(m.position.x, m.position.z)) {
        m.position.y = 0.06;
        if (m.v[1] < -2.5) {
          m.v = [vx * 0.5, -m.v[1] * 0.35, vz * 0.5];
        } else {
          m.v = null;
          m.rotation.x = Math.PI / 2;
        }
      }
    }
    m.scale.setScalar(Math.min(1, (2.6 - m.t) * 4));
    return true;
  });
}

// The opening film, in six shots: the squad falls through golden clouds; the island comes up from below; the landing, slowed
// down; the hero looks up and throws a snowball into the lens; and behind the white of it, the title slams down while the
// camera cranes back into the menu. The first penguin is always the player's own, in its own outfit.
// `d` is film time. It runs slow where a moment deserves it, and everything here is worked out from it.
import * as T from 'three';
import { deck, scene, cam, view, puff, setSky, skyNow } from './world.js';
import { snowball } from './penguin.js';
import { place } from './air.js';
const { min, max, sin, cos, PI, random } = Math;
const mix = (a, b, u) => a + (b - a) * u,
  cl = u => min(1, max(0, u)),
  ez = u => ((u = cl(u)), u * u * (3 - 2 * u)),
  out = u => 1 - (1 - cl(u)) ** 3,
  m3 = (a, b, u) => a.map((v, i) => mix(v, b[i], u));
// when each shot begins
export const AT = { fall: 0, squad: 1.35, dive: 2.5, slam: 3.75, hero: 5.2, title: 6.75, menu: 7.95, end: 8.6 };
const TOP = 64, // how high the fall is filmed
  HIT = 0.2, // the landing, after its shot begins
  THROW = 0.86, // the snowball leaves, after the hero shot begins
  CREW = [
    [0, 0, 3.1, 0],
    [1, -2.05, 1.5, 0.17],
    [3, 2.15, 1.1, 0.3],
  ]; // who, where they land, and how much later
let op = null,
  kit = null;
export const on = () => !!op;
export const alone = () => !!op && op.d < AT.title + 0.95;
const cue = (n, v) => cues.on?.(n, v);
export const cues = { on: null };
// The game's own snowball is made for being seen from far off. This one fills the picture
export function bigBall() {
  const m = snowball();
  m.geometry.computeBoundingSphere();
  const R = m.geometry.boundingSphere.radius,
    g = new T.IcosahedronGeometry(R, 14),
    a = g.attributes.position,
    v = new T.Vector3();
  for (let i = 0; i < a.count; i++) {
    v.fromBufferAttribute(a, i).divideScalar(R);
    const n = sin(v.x * 5.1 + 1) * sin(v.y * 4.3) * sin(v.z * 4.7 + 2) * 0.09 + sin(v.x * 17 + v.y * 9) * sin(v.y * 15 + v.z * 11) * 0.022 + sin(v.z * 41 + v.x * 23) * sin(v.y * 37) * 0.008;
    v.multiplyScalar(R * (1 + n));
    a.setXYZ(i, v.x, v.y, v.z);
  }
  // one normal to a place, or every little triangle would show
  const N = new Map(),
    key = i => [a.getX(i), a.getY(i), a.getZ(i)].map(q => Math.round(q * 1e4)).join();
  g.computeVertexNormals();
  const no = g.attributes.normal;
  for (let i = 0; i < a.count; i++) {
    const k = key(i);
    N.set(k, (N.get(k) || new T.Vector3()).add(v.fromBufferAttribute(no, i)));
  }
  for (let i = 0; i < a.count; i++) v.copy(N.get(key(i))).normalize(), no.setXYZ(i, v.x, v.y, v.z);
  m.geometry = g;
  return m;
}

// ---- clouds, rushing air, the shock wave ------------------------------------------------------------------------------------
function cloudPic() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  let s = 11;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const blob = (x, y, q, col, a) => {
    const f = g.createRadialGradient(x, y, 0, x, y, q);
    f.addColorStop(0, `rgba(${col},${a})`);
    f.addColorStop(0.5, `rgba(${col},${a * 0.55})`);
    f.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = f;
    g.fillRect(x - q, y - q, q * 2, q * 2);
  };
  // dark underneath, then the heap, then the light on top of it
  for (let i = 0; i < 46; i++) {
    const a = r() * 6.28,
      q = r() ** 0.7;
    blob(128 + cos(a) * q * 78, 146 + sin(a) * q * 34, 24 + r() * 24, '96,96,96', 0.34);
  }
  for (let i = 0; i < 64; i++) {
    const x = (r() - 0.5) * 2,
      h = (1 - x * x) * (0.35 + 0.65 * r());
    blob(128 + x * 82, 146 - h * 58, 15 + r() * 20, '176,176,176', 0.4);
  }
  for (let i = 0; i < 44; i++) {
    const x = (r() - 0.5) * 2,
      h = (1 - x * x) * (0.6 + 0.4 * r());
    blob(122 + x * 74, 138 - h * 62, 9 + r() * 14, '255,255,255', 0.42);
  }
  return new T.CanvasTexture(c);
}
function build() {
  const g = new T.Group(),
    N = 72,
    plane = new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1, 1)),
    at = new Float32Array(N * 4),
    q = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) q.set([i % 2, random()], i * 2);
  plane.instanceCount = N;
  plane.setAttribute('at', new T.InstancedBufferAttribute(at, 4)); // where, and how big
  plane.setAttribute('q', new T.InstancedBufferAttribute(q, 2)); // mirrored or not, and a number of its own
  const cloudM = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { map: { value: cloudPic() }, lit: { value: new T.Color('#fff0d8') }, dim: { value: new T.Color('#9a93c4') }, k: { value: 1 } },
    vertexShader: `attribute vec4 at;attribute vec2 q;varying vec2 u;varying float a;void main(){u=vec2(q.x>.5?1.-uv.x:uv.x,uv.y);vec4 p=viewMatrix*vec4(at.xyz,1.);
      a=smoothstep(.5,5.,-p.z)*(.72+.28*q.y)*step(.01,at.w);p.xy+=position.xy*at.w*vec2(1.25+q.y*.5,1.);gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform sampler2D map;uniform vec3 lit,dim;uniform float k;varying vec2 u;varying float a;void main(){vec4 c=texture2D(map,u);float l=smoothstep(.3,.95,c.r);
      gl_FragColor=vec4(mix(dim,lit,l),smoothstep(.02,.75,c.a)*a*k);
      #include <colorspace_fragment>
      }`,
  });
  const clouds = new T.Mesh(plane, cloudM);
  clouds.frustumCulled = false;
  clouds.renderOrder = 4;
  // air going by: thin strips, bright at one end
  const S = 54,
    sg = new T.BufferGeometry(),
    sp = new Float32Array(S * 18),
    sa = new Float32Array(S * 6);
  for (let i = 0; i < S; i++) sa.set([0, 0, 1, 1, 0, 1], i * 6);
  sg.setAttribute('position', new T.BufferAttribute(sp, 3));
  sg.setAttribute('a', new T.BufferAttribute(sa, 1));
  const airM = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { k: { value: 0 } },
      vertexShader: 'attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying float v;uniform float k;void main(){gl_FragColor=vec4(1.,.95,.86,v*v*k);}',
    }),
    air = new T.Mesh(sg, airM);
  air.frustumCulled = false;
  air.renderOrder = 6;
  const lanes = [...Array(S)].map((_, i) => ({ a: (i / S) * 6.283 * 7.3, r: 1.5 + random() * 3.4, h: random(), v: 0.8 + random() * 0.6, l: 1 + random() * 2.2 }));
  // the wave that runs out over the ice from the landing
  const waveM = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { u: { value: 1 } },
      vertexShader: 'varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 p;uniform float u;void main(){float r=length(p),a=atan(p.y,p.x);float w=.035+.1*(1.-u);float e=smoothstep(u-w*2.6,u-w*.2,r)*smoothstep(u+w*.35,u,r);
        float ray=.72+.28*sin(a*23.+sin(a*7.)*3.);gl_FragColor=vec4(vec3(1.,.985,.95),e*ray*(1.-u)*1.5);}`,
    }),
    wave = new T.Mesh(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), waveM);
  wave.renderOrder = 4;
  wave.position.set(0, 0.05, 3.1);
  const ball = bigBall();
  for (const o of [clouds, air, wave, ball]) o.raycast = () => {};
  g.add(clouds, air);
  deck.add(wave, ball);
  scene.add(g);
  return { g, clouds, cloudM, at, air, airM, sp, lanes, wave, waveM, ball, N, S };
}
function strike() {
  if (!kit) return;
  for (const o of [kit.clouds, kit.air]) o.geometry.dispose(), o.material.dispose();
  kit.cloudM.uniforms.map.value.dispose();
  kit.wave.geometry.dispose();
  kit.ball.geometry.dispose();
  kit.waveM.dispose();
  scene.remove(kit.g);
  deck.remove(kit.wave, kit.ball);
  kit = null;
}
const V = new T.Vector3(),
  RT = new T.Vector3(),
  TO = new T.Vector3();
function airAt(t, k, mid, len, speed) {
  kit.airM.uniforms.k.value = k;
  kit.air.visible = k > 0.005;
  if (k <= 0.005) return;
  const H = 15;
  kit.lanes.forEach((l, i) => {
    const y = ((l.h * H + t * speed * l.v) % H) - H / 2,
      x = mid[0] + cos(l.a) * l.r,
      z = mid[2] + sin(l.a) * l.r,
      y0 = mid[1] + y,
      y1 = y0 - l.l * len;
    TO.set(x - cam.position.x, 0, z - cam.position.z).normalize();
    RT.set(-TO.z, 0, TO.x).multiplyScalar(0.0075 * (1 + l.v));
    const a = [x - RT.x, y1, z - RT.z],
      b = [x + RT.x, y1, z + RT.z],
      c = [x + RT.x, y0, z + RT.z],
      e = [x - RT.x, y0, z - RT.z];
    kit.sp.set([...a, ...b, ...c, ...e, ...a, ...c], i * 18);
  });
  kit.air.geometry.attributes.position.needsUpdate = true;
  // the strips share corners in this order: two at the tail, two at the head
}
// a sea of cloud below, heaps of it around, and wisps that go by close
function cloudsAt(d, dive) {
  const A = kit.at;
  kit.seed ||= [...Array(kit.N)].map(() => [random(), random(), random(), random()]);
  kit.seed.forEach((r, i) => {
    let x, y, z, s;
    if (i < 34) {
      const a = (i / 34) * 6.283 * 5.2 + r[0],
        R = 13 + 62 * r[1];
      x = cos(a) * R;
      z = sin(a) * R;
      y = TOP - 11 - r[2] * 9 + d * 2.4;
      s = 17 + 17 * r[3];
    } else if (i < 52) {
      const a = r[0] * 6.283,
        R = 9 + 18 * r[1];
      x = cos(a) * R;
      z = sin(a) * R;
      y = TOP - 16 + ((r[2] * 32 + d * 9) % 32);
      s = 5 + 7 * r[3];
    } else {
      const a = r[0] * 6.283,
        R = 2.6 + 3.5 * r[1];
      x = cos(a) * R;
      z = sin(a) * R;
      y = TOP - 13 + ((r[2] * 26 + d * 25) % 26);
      s = 1.4 + 2.6 * r[3];
    }
    if (dive) {
      // the same clouds, now a hole in the sky with the island at the bottom of it
      const a = r[0] * 6.283 + i,
        R = 7 + 20 * r[1] * (0.4 + 0.6 * r[3]);
      x = cos(a) * R;
      z = sin(a) * R + 1;
      y = 24 + r[2] * 30;
      s = 7 + 9 * r[3];
    }
    A.set([x, y, z, s], i * 4);
  });
  // far ones first, so near ones lie over them
  const L = [];
  for (let i = 0; i < kit.N; i++) {
    const q = A.slice(i * 4, i * 4 + 4);
    L.push([V.set(q[0], q[1], q[2]).distanceToSquared(cam.position), q]);
  }
  L.sort((a, b) => b[0] - a[0]).forEach((l, i) => A.set(l[1], i * 4));
  kit.clouds.geometry.attributes.at.needsUpdate = true;
}

// ---- the frame around it: black bars, the white flash, a word about skipping --------------------------------------------------
let box = null;
const white = (v, slow = 0.5) => {
  if (!box) return;
  box.f.style.transition = 'none';
  box.f.style.opacity = v;
  void box.f.offsetWidth;
  box.f.style.transition = `opacity ${slow}s ease-out`;
  box.f.style.opacity = 0;
};
function frameOn(bars) {
  box?.remove();
  box = document.createElement('div');
  box.id = 'cine';
  box.innerHTML = '<i></i><i></i><u></u><span>Tap to skip</span>';
  box.f = box.querySelector('u');
  box.f.style.opacity = 1;
  box.classList.toggle('bars', bars);
  document.body.append(box);
}
function frameOff() {
  const b = box;
  box = null;
  if (!b) return;
  b.classList.remove('bars');
  b.querySelector('u').style.opacity = 0;
  setTimeout(() => b.remove(), 900);
}

// ---- running it ---------------------------------------------------------------------------------------------------------------
// short: somebody who has just seen it gets the title only
export function begin(short, hooks) {
  op = { d: short ? AT.title : 0, dt: 0, me: {}, hooks, sky: skyNow(), fresh: true };
  kit = build();
  if (!short) setSky('dusk');
  frameOn(!short);
}
// The loading screen is gone: let the picture come out of the white
export const reveal = () => white(1, 0.55);
export function stop(cut) {
  if (!op) return false;
  const o = op;
  op = null;
  setSky(o.sky);
  place.haze = 1;
  strike();
  if (cut) white(1, 0.5);
  frameOff();
  view.track = null;
  view.slow = 1;
  if (!o.me.title) o.hooks.title();
  if (!o.me.menu) o.hooks.menu();
  return true;
}
export const canSkip = () => !!op && op.d > 0.25 && op.d < AT.menu;
const once = (n, f) => op && !op.me[n] && ((op.me[n] = true), f());
function shot(p, l, fov, o = {}) {
  const focus = o.on ? Math.hypot(...p.map((v, i) => v - o.on[i])) : Math.hypot(...p.map((v, i) => v - l[i]));
  view.track = { w: 1, roll: 0, blur: 0.005, ...o, p, l, fov, focus };
}
const jolt = (t, k) => [sin(t * 61) * k, sin(t * 53 + 2) * k, sin(t * 47 + 4) * k];
// Once a frame, before anybody is posed
export function film(dt, t) {
  const tall = innerWidth < innerHeight,
    F = tall ? 1 : 0.72; // a phone on its side sees more across, so the lens goes in
  let d = op.d;
  const s = d - AT.slam - HIT,
    rate = s > 0 && s < 1.25 ? mix(0.2, 1, ez((s - 0.16) / 0.5)) : d > AT.hero + THROW + 0.1 && d < AT.title ? 0.42 : 1;
  op.dt = dt * rate;
  view.slow = rate;
  d = op.d += op.dt;
  if (d < AT.title) view.intro = 0;
  const falling = d < AT.slam;
  kit.clouds.visible = falling || op.fresh;
  place.haze = falling ? 0.3 : 1;
  if (!falling && !op.fresh) kit.air.visible = false;
  kit.waveM.uniforms.u.value = 1;
  const h = op.hero;
  if (d < AT.squad && h) {
    // 1. under the hero, looking up past it at the light, the camera swinging round
    once('wind', () => cue('wind'));
    const u = d / AT.squad,
      a = mix(0.95, 0.2, ez(u)),
      R = mix(3.5, 2.75, ez(u)),
      q = jolt(t, 0.012);
    shot([h[0] + sin(a) * R + q[0], h[1] + mix(-1.25, 0.1, ez(u)) + q[1], h[2] + cos(a) * R + q[2]], [h[0] + 0.04, h[1] + mix(0.5, 0.72, ez(u)), h[2] + 0.35], 52 * F, { roll: mix(0.34, -0.1, ez(u)), blur: 0.008, on: [h[0], h[1] + 0.3, h[2] + 0.6] });
  } else if (d < AT.dive && h) {
    // 2. all three, from the side and above, over the sea of cloud
    once('swoop', () => cue('swoop'));
    const u = (d - AT.squad) / (AT.dive - AT.squad),
      q = jolt(t, 0.02);
    shot([h[0] + mix(4.6, 3.1, u) + q[0], h[1] + mix(2.5, 1.5, u) + q[1], h[2] + mix(5.4, 5.9, u) + q[2]], [h[0] + 0.3, h[1] + 0.35, h[2] - 0.6], 54 * F, { roll: mix(-0.16, 0.1, u), blur: 0.003 });
  } else if (falling && h) {
    // 3. behind the hero as it tips over and goes, with the island coming up
    once('dive', () => (cue('dive'), white(0.9, 0.35)));
    const u = (d - AT.dive) / (AT.slam - AT.dive),
      q = jolt(t, 0.03 + 0.05 * u);
    shot([h[0] + mix(1.3, 0.5, u) + q[0], h[1] + mix(4.2, 4.8, u * u), h[2] + mix(2.9, 2.6, u) + q[2]], [mix(h[0], 0, u), mix(h[1] - 3.2, 0, ez(u)), mix(h[2], 1.2, u)], mix(64, 84, u * u) * F, { roll: mix(-0.5, 0.25, ez(u)), blur: 0 });
  } else if (d < AT.hero) {
    // 4. from the ice: nothing, and then it lands
    const u = (d - AT.slam) / (AT.hero - AT.slam),
      q = jolt(t, 0.16 * Math.exp(-max(0, s) * 7) * (s > 0));
    once('hush', () => cue('hush'));
    shot([mix(1.9, 1.15, ez(u)) + q[0], mix(0.3, 0.52, u) + q[1], mix(7.9, 7.3, u) + q[2]], [0.05, s < 0 ? 1.5 : mix(1.15, 0.72, ez(s * 3)), 2.9], 46 * F, { roll: mix(-0.12, 0.02, ez(u)), on: [0, 0.6, 3.1], blur: 0.006 });
    if (s > 0) {
      once('hit', hit);
      const w = cl(s / 0.95);
      kit.waveM.uniforms.u.value = out(w);
      kit.wave.scale.setScalar(6.4);
    }
  } else if (d < AT.title) {
    // 5. the look, and the throw
    const u = (d - AT.hero) / (AT.title - AT.hero),
      e = d - AT.hero;
    shot([mix(0.75, 0.3, ez(u)), mix(0.6, 0.86, ez(u)), mix(6.35, 5.95, ez(u))], [0.1, 0.93, 3.1], 38 * F, { roll: mix(0.07, 0, ez(u)), on: [0, 0.95, 3.35], blur: 0.012 });
    if (e > THROW - 0.42) once('wind up', () => cue('windup'));
    if (e > THROW) {
      once('throw', () => cue('throw'));
      const w = cl((e - THROW) / 0.24),
        p = cam.position;
      kit.ball.visible = true;
      kit.ball.position.set(mix(0.42, p.x, w), mix(1.25, p.y - deck.position.y, w) + 0.16 * sin(PI * w), mix(3.5, p.z - 0.85, w));
      kit.ball.scale.setScalar(mix(0.9, 1.7, w));
      kit.ball.rotation.x = e * 14;
      if (w > 0.94) op.d = d = AT.title;
    }
  }
  if (d >= AT.title) {
    // 6. white, and the title comes down in front of the camera, which backs away over the squad into the menu
    once('title', () => {
      setSky(op.sky);
      white(1, 0.7);
      cue('title');
      op.hooks.title();
      kit.ball.visible = false;
      box?.classList.remove('bars');
    });
    const u = cl((d - AT.title) / (AT.end - AT.title)),
      w = 1 - ez((u - 0.3) / 0.7),
      q = view.shake * 0.5;
    view.track = w > 0.001 ? { p: [mix(-1.3, 0.3, ez(u)) + q * sin(t * 50), mix(0.3, 2.2, ez(u)) + q * sin(t * 57), mix(8.2, 12, ez(u))], l: [0, mix(2.05, 1.6, u), -0.5], w, fov: (tall ? 66 : 46) * mix(1, 0.9, ez(u)), roll: mix(-0.1, 0, ez(u)) * w, blur: 0.0015, focus: mix(8.8, 12.5, ez(u)) } : null;
    if (d > AT.menu) once('menu', () => op.hooks.menu());
    if (d > AT.end) return stop();
  }
  if (op.fresh || falling) cloudsAt(d, d >= AT.dive), (kit.cloudM.uniforms.k.value = 1);
  if (op.fresh) airAt(t, 0.01, [0, TOP, 0], 1, 1); // everything is drawn once behind the loading screen, so nothing is built later
  else if (falling && h) airAt(t, d < AT.dive ? 0.34 : 0.5, h, d < AT.dive ? 1 : 2, d < AT.dive ? 34 : 60);
  if (op.fresh) kit.wave.scale.setScalar(0.01);
  else if (d < AT.hero + THROW) kit.ball.visible = false;
  op.fresh = false;
}
function hit() {
  cue('slam');
  view.shake = 0.3;
  view.dv -= 1.9;
  white(0.55, 0.3);
  for (let i = 0; i < 90; i++) {
    const a = random() * 6.283,
      f = 2.2 + random() * 5.5,
      up = random() ** 2;
    puff(cos(a) * 0.5, 0.06, 3.1 + sin(a) * 0.5, cos(a) * f, 0.5 + up * 5.5, sin(a) * f, 0.05 + random() * (up > 0.4 ? 0.09 : 0.24), 0.55 + random() * 0.8);
  }
}
// One penguin's part. Gives back true while the film is the one moving it
export function act(k, i, t) {
  const c = CREW.find(c => c[0] === i);
  if (!c || !op || op.d >= AT.title + 0.02) return false;
  const [, X, Z, late] = c,
    d = op.d,
    dt = op.dt,
    lead = !i,
    p = k.p,
    flut = sin(t * 31 + i * 2) * 0.09;
  k.fast = true;
  k.blob.visible = d > AT.slam + HIT + late;
  if (d < AT.slam + HIT + late) {
    let y,
      x,
      z,
      pitch = 0;
    k.lie = 1;
    if (d < AT.dive) {
      x = lead ? 0 : i === 1 ? -1.6 : 0.75;
      z = lead ? 0 : i === 1 ? -1.9 : -3.1;
      x += sin(t * 1.9 + i * 2) * 0.1;
      y = TOP + (lead ? 0 : i === 1 ? 0.75 : 0.2) + sin(t * 2.3 + i * 1.7) * 0.12;
    } else if (d < AT.slam) {
      const u = (d - AT.dive) / (AT.slam - AT.dive);
      x = mix(lead ? 0 : i === 1 ? -1.9 : 1.9, X * 0.8, u);
      z = mix(lead ? 0 : -1.2, Z, u);
      y = mix(48, 11, u * (0.55 + 0.45 * u)) - (lead ? 0 : 1.6 + i * 0.5);
      pitch = mix(0.1, 1.15, ez(u * 2.2));
    } else {
      const u = (d - AT.slam) / (HIT + late);
      x = X;
      z = Z;
      y = mix(13 + late * 30, 0, u);
      pitch = -1.1 * ez((u - 0.35) * 1.6); // feet round to the front, just in time
    }
    k.x = x;
    k.y = y;
    k.z = z;
    k.yaw = d < AT.dive ? sin(t * 1.3 + i) * 0.12 : d < AT.slam ? PI : 0;
    k.pose(t, dt, 0, 0);
    k.lie = 1;
    p.tilt.rotation.x = d < AT.dive ? 1.18 + sin(t * 2.7 + i) * 0.07 : 1.42 + pitch;
    p.tilt.rotation.z += d < AT.dive ? sin(t * 2.1 + i * 2) * 0.16 : 0;
    p.head.rotation.x = d < AT.dive ? -0.92 : -0.35;
    p.head.rotation.y = lead || d > AT.dive ? sin(t * 1.1) * 0.1 : (i === 1 ? 0.55 : -0.5);
    const wide = d < AT.dive ? 1.5 : 0.22;
    p.fl[0].rotation.z = -wide - flut;
    p.fl[1].rotation.z = wide + flut;
    p.eye.scale.y = Math.max(p.eye.scale.y, 0.95); // nobody blinks up here
    if (lead) op.hero = [x, y + deck.position.y, z];
    return true;
  }
  const a = d - AT.slam - HIT - late,
    me = (op.me['c' + i] ||= {});
  if (!me.down) {
    me.down = true;
    k.lie = 0;
    k.sv = -9;
    k.mind = lead ? 'angry' : 'smug';
    k.mindT = 9;
    if (!lead) {
      cue('land');
      view.shake = max(view.shake, 0.1);
      for (let n = 0; n < 34; n++) {
        const q = random() * 6.283,
          f = 1.5 + random() * 3;
        puff(X + cos(q) * 0.3, 0.06, Z + sin(q) * 0.3, cos(q) * f, 0.4 + random() * 2.4, sin(q) * f, 0.06 + random() * 0.16, 0.5 + random() * 0.5);
      }
    }
  }
  k.x = X;
  k.y = 0;
  k.z = Z;
  k.yaw = lead ? 0.06 : i === 1 ? 0.35 : -0.35;
  k.look = null;
  k.pose(t, dt, 0, 0);
  k.blob.position.x = X;
  k.blob.position.z = Z;
  // down on one flipper, head low; then up, slowly, until it looks straight at you
  const up = ez((d - (lead ? AT.hero - 0.28 : AT.slam + HIT + late + 0.5)) / 0.6),
    low = 1 - up;
  p.tilt.rotation.x += 0.62 * low;
  p.tilt.position.y -= 0.02 * low;
  p.head.rotation.x = mix(0.45, lead ? -0.04 : -0.12, up);
  p.head.rotation.y *= up * 0.3;
  p.fl[0].rotation.z = mix(-0.5, -0.45, up);
  p.fl[0].rotation.x = mix(-1.15, 0, up);
  p.fl[1].rotation.z = mix(2.25, 0.45, up);
  p.fl[1].rotation.x = mix(0.5, 0, up);
  if (lead && d > AT.hero) {
    const e = d - AT.hero,
      w = ez((e - THROW + 0.42) / 0.3),
      f = ez((e - THROW + 0.06) / 0.1);
    p.fl[1].rotation.z = mix(p.fl[1].rotation.z, 2.5, w) - 1.5 * f;
    p.fl[1].rotation.x += 0.9 * w - 2.1 * f;
    p.tilt.rotation.x += -0.16 * w + 0.4 * f;
    p.g.rotation.y += -0.42 * w + 0.6 * f;
    p.head.rotation.y += 0.4 * w - 0.55 * f;
  }
  return true;
}

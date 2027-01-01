// How the diggable snow is drawn: the very points the physics uses, in Testburg's own snow shader, with what a close look at
// real snow needs on top: wind ridges that catch low light and shade each other, grain, cut and packed faces, and shaded hollows.
import * as T from 'three';
import { hAt } from '../src/world.js';
import { groundM as town0 } from '../src/town.js';
import { N, SPAN, DX } from './snow.mjs';
const E = SPAN / 2,
  { min, max } = Math;
export const uSnow = { value: 1 }; // the new snow, 0 for Before
const swap = (s, a, b) => {
  if (!s.includes(a)) throw new Error('surface.mjs: the ground in town.js has changed, look for "' + a.slice(0, 40) + '"');
  return s.replace(a, b);
};
// a material of its own, so the ground round it stays as it is
export const groundM = town0.clone();
groundM.defines = { ...town0.defines }; // clone() forgets them
export const uPlot = { value: new T.Vector3() }; // its middle, and 1 if it lies in somebody else's ground: then it goes over into that towards the edge
const town = town0.onBeforeCompile;
groundM.onBeforeCompile = (s, R) => {
  town(s, R);
  s.uniforms.uSnow = uSnow;
  s.uniforms.uPlot = uPlot;
  let v = swap(s.vertexShader, 'attribute float sh;', 'attribute float sh; attribute vec4 wk; varying vec4 vWk;');
  s.vertexShader = swap(v, 'vSh = sh;', 'vSh = -99.; vWk = wk;'); // -99: no shore anywhere near
  let f = swap(s.fragmentShader, 'varying float vSh;', 'varying float vSh; varying vec4 vWk; uniform float uSnow; uniform vec3 uPlot; float gIn; float gUp, gMs, gWall, gFlat;');
  // footprints do not show through snow that has been dug away or piled on top
  f = swap(f, 'inside *= 1. - .92 * pond;', 'inside *= 1. - .92 * pond; inside *= 1. - max(smoothstep(.12, .3, -vWk.x), max(smoothstep(.06, .2, vWk.x), vWk.z));');
  // soot and paint lie on the snow: seen from above they would run down a wall in long streaks
  f = swap(f, 'near2.x * near2.y * uGk.z', 'near2.x * near2.y * uGk.z * smoothstep(.5, .85, inverseTransformDirection(normalize(vNormal), viewMatrix).y)');
  // Testburg's pond, wherever the ice is bare: on the ponds, and at the bottom of what has been dug right out
  const i0 = f.indexOf('float pd = '),
    i1 = f.indexOf(';', i0);
  if (i0 < 0 || !f.slice(i0, i1).includes('pond = ')) throw new Error('surface.mjs: the pond in town.js has changed');
  f = f.slice(0, i0) + 'float iceN = vWk.w + (a2.b - .47) * .5 * (1. - abs(vWk.w * 2. - 1.)); float pd = mix(1.2, .3, smoothstep(.4, 1., iceN)) + (a1.b - .47) * .5, pond = smoothstep(.42, .6, iceN) * uGw.x, rim = smoothstep(.2, .45, iceN) * (1. - pond) * uGw.x' + f.slice(i1);
  f = swap(f, 'uF3.x * (1. - gRock)', 'uF3.x * gFlat * (1. - gRock)'); // glints are laid out from above, and would run down a wall
  f = swap(f, 'vec4(gSl.x, 0., gSl.y, 0.)', 'vec4(gSl.x, gUp, gSl.y, 0.)');
  f = swap(
    f,
    '#include <color_fragment>',
    `#include <color_fragment>
    { vec2 pe = abs(vWp.xz - uPlot.xy); gIn = uPlot.z > .5 ? smoothstep(7.95, 5.6, max(pe.x, pe.y)) : 1.; } vec3 was1 = diffuseColor.rgb; vec2 was2 = gSl;
    gUp = 0.; gMs = 1.; gWall = 0.; gFlat = 1.; vec3 iceC = diffuseColor.rgb;
    if (uSnow > .5) {
      vec3 gn = inverseTransformDirection(normalize(vNormal), viewMatrix), sL = normalize(uSd);
      float far = length(vViewPosition) - uLn.x, n1 = smoothstep(16., 5., far), n2 = smoothstep(9., 3., far);
      float dug = smoothstep(.05, .28, -vWk.x), heap = smoothstep(.04, .2, vWk.x) * (1. - vWk.z), hard = smoothstep(.3, .8, vWk.z), wild = (1. - dug) * (1. - heap) * (1. - hard) * (1. - gPond);
      float steep = smoothstep(.72, .4, gn.y) * hard; gWall = steep; gFlat = smoothstep(.62, .85, gn.y);
      // ridges cut by the wind: long one way, short the other, and only where nobody has been
      vec2 wn = vec2(.92, .39), wt = vec2(-.39, .92); vec2 rq = vec2(dot(q, wn) * .15, dot(q, wt) * .34) + a2.xy * .11;
      vec2 rx = dFdx(rq), ry = dFdy(rq); vec4 r1 = texture2D(uWarp, rq), r2 = texture2D(uWarp, rq * 2.7 + .31);
      vec2 rs = (r1.xy - .5) * vec2(.45, 1.) + (r2.xy - .5) * vec2(.4, .6) * n1; vec2 ridge = wn * rs.x + wt * rs.y;
      // the lee side of each ridge lies in its shadow: look a little way towards the sun, and see whether it is higher there
      float low = 1.1 - .75 * clamp(sL.y, 0., 1.);
      if (wild > .01) { vec2 sd2 = vec2(dot(sL.xz, wn) * .15, dot(sL.xz, wt) * .34);
      float up1 = textureGrad(uWarp, rq + sd2 * .16, rx, ry).b - r1.b, up2 = textureGrad(uWarp, rq + sd2 * .42, rx, ry).b - r1.b, up3 = n1 > 0. ? textureGrad(uWarp, rq * 2.7 + .31 + sd2 * .2, rx * 2.7, ry * 2.7).b - r2.b : 0.;
      gMs -= wild * .3 * low * smoothstep(.0, .07, max(max(up1, up2 * .7) , up3 * .6 * n1)); }
      gSl = gSl * .8 + ridge * wild * .95;
      diffuseColor.rgb *= 1. + ((r1.b - .47) * .14 + (r2.b - .47) * .08 * n1) * wild;
      // clods where it has been dug or thrown
      vec2 wq = q + vWp.y * vec2(.7, .45); vec2 wx = dFdx(wq), wy = dFdy(wq);
      float wkd = max(dug * .8, heap) * (1. - steep);
      if (wkd > .004) { vec4 l1 = textureGrad(uWarp, wq * .42, wx * .42, wy * .42), l2 = textureGrad(uWarp, wq.yx * 1.25 + .3, wx.yx * 1.25, wy.yx * 1.25);
      gSl += ((l1.xy - .5) * 1.5 + (l2.xy - .5) * 1.1 * n1) * wkd;
      gMs -= wkd * .4 * low * smoothstep(0., .1, textureGrad(uWarp, wq * .42 + sL.xz * .03, wx * .42, wy * .42).b - l1.b);
      diffuseColor.rgb *= 1. + ((l1.b - .47) * .5 + (l2.b - .47) * .35 * n1) * wkd; }
      // grain: the last bit of sharpness the lens can see
      if (n2 > 0.) { vec4 g1 = textureGrad(uWarp, wq * 5.3, wx * 5.3, wy * 5.3); gSl += (g1.xy - .5) * .42 * n2 * (1. - steep); diffuseColor.rgb *= 1. + (g1.b - .47) * .2 * n2; }
      // walls: patted down in blocks, a course at a time, with scrapes across them
      if (hard > 0.) {
        // which way the wall faces. Between two directions both are used a little, so a round tower has no seam
        float side = smoothstep(.42, .58, abs(gn.x) / (abs(gn.x) + abs(gn.z) + .001)); vec2 wl = vec2(mix(q.x, q.y, step(.5, side)), vWp.y);
        vec4 s0 = texture2D(uWarp, wl * vec2(.13, .19) + .1), s1 = texture2D(uWarp, wl * vec2(.42, .55)), s2 = texture2D(uWarp, wl * vec2(1.3, 1.7) + .2), s3 = texture2D(uWarp, wl * 4.1);
        // lumps pressed on by hand, no two courses the same height, no two lumps the same length, and half the joints smeared shut
        vec2 wb = wl + vec2((s1.b - .47) * .5, (s0.b - .47) * .75 + (s1.b - .47) * .2);
        float cy = wb.y / .42 + .28 * sin(floor(wb.y / 1.26) * 5.1), row = floor(cy), h1 = fract(sin(row * 41.7) * 91.3), wide = .55 + .6 * h1, bx = (wb.x + h1 * 3.7) / wide, by = cy;
        vec2 bf = vec2(fract(bx), fract(by)), ed = min(bf, 1. - bf) * vec2(wide, .42); float cell1 = fract(sin(floor(bx) * 12.98 + row * 78.23) * 437.5);
        float shut = smoothstep(.40, .56, texture2D(uWarp, wl * vec2(.31, .37) + .55).b), nearJ = min(ed.x + .012 * cell1, ed.y);
        float joint = (1. - smoothstep(.0, .055, nearJ)) * shut * (.5 + .5 * s2.b);
        vec2 js = vec2(bf.x < .5 ? -1. : 1., bf.y < .5 ? -1. : 1.) * (vec2(1.) - smoothstep(vec2(0.), vec2(.09), ed)) * shut;
        // light that only just grazes a wall would turn every small scrape into a long black smear
        float graze = smoothstep(.02, .4, abs(dot(gn, sL)));
        vec2 ws = ((s0.xy - .5) * .9 + (s1.xy - .5) * 1.2 * (.35 + .65 * graze) + (s2.xy - .5) * .8 * n1 * graze + (s3.xy - .5) * .45 * n2 * graze + js * .3 * (.4 + .6 * graze)); vec3 al = side > .5 ? vec3(0., 0., 1.) : vec3(1., 0., 0.);
        gSl += al.xz * ws.x * steep; gUp = ws.y * steep;
        diffuseColor.rgb *= mix(vec3(1.), (.95 + .06 * cell1 * shut + (s1.b - .47) * .34 + (s2.b - .47) * .24 * n1) * mix(vec3(1.), vec3(.74, .84, .94), joint * .7), steep);
        // the flat tops are patted smooth
        gSl *= 1. - .45 * hard * (1. - steep); diffuseColor.rgb *= mix(vec3(1.), vec3(.97, .985, 1.), hard);
      }
      // old hard snow at the bottom of a hole is dense and blue
      diffuseColor.rgb *= mix(vec3(1.), vec3(.74, .86, .97), smoothstep(-.25, -.58, vWp.y));
      diffuseColor.rgb *= mix(vec3(1.), vec3(.9, .95, .99), dug);
      diffuseColor.rgb *= 1. - vec3(.66, .54, .4) * vWk.y;
      diffuseColor.rgb *= mix(.93, .985, smoothstep(.45, .62, sL.y)); // room above it for what faces the sun
      // bare ice keeps its own color and is smooth
      if (gPond > 0.) {
        // old lake ice: deep and dark in places, milky in others, long cracks, wind-blown dust, a few scratches
        float dp = texture2D(uWarp, q * .037 + .2).b, ml = texture2D(uWarp, q.yx * .083 + .6).b, sk = texture2D(uWarp, vec2(q.x * .31 + q.y * .17, q.y * .9 - q.x * .5)).b;
        float cr = smoothstep(.007, .0, abs(texture2D(uWarp, q * .061 + .33).b - .5)) + .6 * smoothstep(.005, .0, abs(texture2D(uWarp, q.yx * .13 + .1).b - .455)) * n1;
        iceC = mix(vec3(.24, .50, .66), vec3(.09, .29, .47), smoothstep(.36, .60, dp)); iceC = mix(iceC, vec3(.52, .72, .84), smoothstep(.52, .68, ml) * .4);
        iceC = mix(iceC, vec3(.9, .96, 1.), min(.8, cr * .7) + smoothstep(.62, .70, sk) * .16 * n1);
        iceC = mix(iceC, vec3(.86, .91, .95), smoothstep(.60, .74, r1.b * .6 + a2.b * .4) * .4);
      }
      diffuseColor.rgb = mix(diffuseColor.rgb, iceC * (1. - vec3(.5, .4, .3) * vWk.y), gPond); gSl *= 1. - .94 * gPond; gMs = mix(gMs, 1., gPond);
      float keep1 = max(gIn, max(gPond, max(hard, dug))); diffuseColor.rgb = mix(was1, diffuseColor.rgb, keep1); gSl = mix(was2, gSl, keep1); gMs = mix(1., gMs, keep1);
    } else diffuseColor.rgb *= mix(vec3(1.), vec3(.76, .85, .93), smoothstep(0., .3, abs(vWk.x)) * (1. - gPond));`,
  );
  // Flat ground used to be as bright as snow can get, so a slope towards the sun looked the same as the flat. Now it is brighter,
  // the flat is in between, and light that went into the snow comes out blue in thin and shaded places
  s.fragmentShader = swap(
    f,
    '#include <lights_fragment_end>',
    `#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    if (uSnow > .5) {
      vec3 sD = directionalLights[0].direction; float nl = max(dot(normalize(normal), sD), 0.), fl = max(inverseTransformDirection(sD, viewMatrix).y, .24);
      float ratio = nl / fl; reflectedLight.directDiffuse *= mix(1., mix(.62 + .22 * smoothstep(.35, 1., ratio) + .34 * smoothstep(1., 2.1, ratio), .55 + .75 * nl, gWall), max(gIn, gWall)) * gMs;
      float thru = pow(max(dot(-normalize(vViewPosition), sD), 0.), 2.) * (1. - nl);
      reflectedLight.indirectDiffuse += uLkS * vec3(.12, .2, .26) * ((1. - gMs) * .6 + gWall * .35) + directionalLights[0].color * uLkK * vec3(.05, .075, .1) * thru * gWall;
    }
    #endif`,
  );
};
const attr = (g, n, a, k) => g.setAttribute(n, new T.BufferAttribute(a, k).setUsage(T.DynamicDrawUsage));
const ROUND = [[3, 0], [-3, 0], [0, 3], [0, -3], [5, 5], [-5, 5], [5, -5], [-5, -5], [11, 3], [-11, -3], [3, -11], [-3, 11]];
export class Surface {
  // where its middle lies in the world
  constructor(snow, ox = 0, oz = 0) {
    this.snow = snow;
    Object.assign(this, { ox, oz });
    const n = N * N,
      g = (this.g = new T.BufferGeometry()),
      I = new Uint32Array((N - 1) * (N - 1) * 6);
    this.p = new Float32Array(n * 3);
    this.nn = new Float32Array(n * 3);
    this.vis = Float32Array.from(snow.h); // what is drawn: it catches up with the snow over a few pictures, so nothing pops
    this.moving = null;
    this.wk = new Float32Array(n * 4); // how much higher or lower than it was, how little sky it sees, how hard it is, how bare the ice is
    for (let z = 0, k = 0; z < N - 1; z++)
      for (let x = 0; x < N - 1; x++) {
        const a = z * N + x;
        // the diagonal changes direction every other square: otherwise every edge shows the same slant
        I.set((x + z) & 1 ? [a, a + N, a + 1, a + 1, a + N, a + N + 1] : [a, a + N, a + N + 1, a, a + N + 1, a + 1], k);
        k += 6;
      }
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) this.p.set([x * DX - E, 0, z * DX - E], (z * N + x) * 3);
    g.setIndex(new T.BufferAttribute(I, 1));
    attr(g, 'position', this.p, 3);
    attr(g, 'normal', this.nn, 3);
    attr(g, 'wk', this.wk, 4);
    g.boundingSphere = new T.Sphere(new T.Vector3(0, 1.5, 0), SPAN);
    this.mesh = new T.Mesh(g, groundM);
    this.mesh.position.set(ox, 0, oz);
    this.mesh.receiveShadow = this.mesh.castShadow = true;
    this.triangles = I.length / 3;
  }
  // something has changed there: let it grow or sink into place
  touch(d) {
    const m = this.moving;
    this.moving = m ? [min(m[0], d[0]), min(m[1], d[1]), max(m[2], d[2]), max(m[3], d[3])] : [...d];
  }
  tick(dt) {
    const m = this.moving;
    if (!m) return false;
    const { h } = this.snow,
      { vis } = this,
      up = 1 - Math.exp(-7 * dt),
      down = 1 - Math.exp(-20 * dt);
    let i0 = N,
      j0 = N,
      i1 = -1,
      j1 = -1;
    for (let z = max(0, m[1]); z <= min(N - 1, m[3]); z++)
      for (let x = max(0, m[0]); x <= min(N - 1, m[2]); x++) {
        const i = z * N + x,
          d = h[i] - vis[i];
        if (d === 0) continue;
        if (Math.abs(d) < 0.003) vis[i] = h[i];
        else {
          vis[i] += d * (d > 0 ? up : down);
          (i0 = min(i0, x)), (i1 = max(i1, x)), (j0 = min(j0, z)), (j1 = max(j1, z));
        }
      }
    this.update(m);
    this.moving = i1 < 0 ? null : [i0, j0, i1, j1];
    return true;
  }
  // only the part that has changed, and as far round it as its shade reaches
  update(d = [0, 0, N - 1, N - 1]) {
    const { base, pack, low } = this.snow,
      h = this.vis,
      { p, nn, wk } = this,
      i0 = max(0, d[0] - 12),
      j0 = max(0, d[1] - 12),
      i1 = min(N - 1, d[2] + 12),
      j1 = min(N - 1, d[3] + 12),
      c = v => max(0, min(N - 1, v));
    for (let z = j0; z <= j1; z++)
      for (let x = i0; x <= i1; x++) {
        const i = z * N + x,
          edge = !x || !z || x === N - 1 || z === N - 1,
          X = p[i * 3],
          Z = p[i * 3 + 2];
        p[i * 3 + 1] = h[i];
        const dx = edge ? hAt(X + this.ox - DX, Z + this.oz) - hAt(X + this.ox + DX, Z + this.oz) : h[i - 1] - h[i + 1],
          dz = edge ? hAt(X + this.ox, Z + this.oz - DX) - hAt(X + this.ox, Z + this.oz + DX) : h[i - N] - h[i + N],
          l = 1 / Math.hypot(dx, 2 * DX, dz);
        nn[i * 3] = dx * l;
        nn[i * 3 + 1] = 2 * DX * l;
        nn[i * 3 + 2] = dz * l;
        let s = 0;
        for (let q = 0; q < 12; q++) {
          const [a, b] = ROUND[q],
            r = (q < 4 ? 3 : q < 8 ? 7 : 11.4) * DX;
          s += max(0, min(1, (h[c(z + b) * N + c(x + a)] - h[i]) / r)); // how far up the sky is hidden that way
        }
        wk[i * 4] = h[i] - base[i];
        wk[i * 4 + 1] = min(0.8, max(0, s / 12 - 0.03) * 1.25);
        wk[i * 4 + 2] = pack[i];
        wk[i * 4 + 3] = 1 - max(0, min(1, (h[i] - low[i] - 0.015) / 0.07));
      }
    for (const n of ['position', 'normal', 'wk']) {
      const a = this.g.attributes[n];
      a.addUpdateRange(j0 * N * a.itemSize, (j1 - j0 + 1) * N * a.itemSize);
      a.needsUpdate = true;
    }
  }
}
// Everything beyond the plot: square rings that start exactly on its edge, close together near it and wide apart far away
export function beyond() {
  const Q = [],
    R = 40,
    P = [],
    Nn = [],
    I = [];
  for (let i = 0; i < N - 1; i++) Q.push([i * DX - E, -E]);
  for (let i = 0; i < N - 1; i++) Q.push([E, i * DX - E]);
  for (let i = 0; i < N - 1; i++) Q.push([E - i * DX, E]);
  for (let i = 0; i < N - 1; i++) Q.push([-E, E - i * DX]);
  const n = Q.length;
  for (let r = 0; r <= R; r++) {
    const f = 1 + 0.55 * (r / R) + 9 * (r / R) ** 2.7;
    for (const [a, b] of Q) {
      const x = a * f,
        z = b * f,
        l = r ? 0.12 : DX,
        dx = hAt(x - l, z) - hAt(x + l, z),
        dz = hAt(x, z - l) - hAt(x, z + l),
        k = 1 / Math.hypot(dx, 2 * l, dz);
      P.push(x, hAt(x, z), z);
      Nn.push(dx * k, 2 * l * k, dz * k);
    }
  }
  for (let r = 0; r < R; r++)
    for (let i = 0; i < n; i++) {
      const a = r * n + i,
        b = r * n + ((i + 1) % n);
      I.push(a, b, a + n, b, b + n, a + n);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3));
  g.setAttribute('wk', new T.BufferAttribute(new Float32Array((P.length / 3) * 4), 4));
  g.setIndex(I);
  const m = new T.Mesh(g, groundM);
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
}

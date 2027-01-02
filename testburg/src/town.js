// The place itself: ground, sea, waterfall, cabin, trees and fire. What can be broken is in props.js.
import * as T from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { U, bump, snowy, worn, icy, ink, HAZE, DECL } from './look.js';
import { scene, hAt, norm, shoreX, SEA, SPAN, mid, trails, blood } from './world.js';
import { LAKE, LAB, NORTH, WEST, HOUSE, free, onRun, swing } from './island.js';
import { hole } from './deeprun.js';
import { S, SKYF } from './sky.js';
import { V } from './util.js';
import { pieces, grid } from './cull.js';
import { box, drum } from './solids.js';
import { paint } from './game/brawl-kit.js';
const { sin, cos, PI, hypot, max, min, abs } = Math;
let sd = 77;
export const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const std = o => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, ...o });
const kept = m => ((m.defines = { ...m.defines, KEEP: '' }), m);
export const mats = {
  wood: worn(snowy(std())),
  log: worn(snowy(std())), // the cabin is too large to thin out as one thing (clear.js), so it has its own of each
  roof: snowy(std()),
  floor: std(),
  drift: std({ roughness: 0.95 }),
  icicle: icy(std({ roughness: 0.12, color: '#ffffff' })),
  metal: worn(snowy(std({ roughness: 0.4, metalness: 0.35 }), '.7')),
  iron: worn(snowy(std({ roughness: 0.4, metalness: 0.35 }), '.7')), // metal on something large
  plain: snowy(std()),
  indoor: std(),
  rock: snowy(std({ roughness: 0.9 })),
  ice: icy(std({ roughness: 0.12, color: '#ffffff' })),
  tree: snowy(std({ side: T.DoubleSide }), '(.6 - .32 * uOne)'),
  snow: new T.MeshStandardMaterial({ color: '#f4f9fd', roughness: 0.95 }),
  pack: std({ roughness: 0.95 }), // snow that somebody or the wind has pressed: heaps, roofs, snowmen
  clear: new T.MeshStandardMaterial({ color: '#dff4fb', roughness: 0.08, transparent: true, opacity: 0.2, depthWrite: false }), // clear glass: a greenhouse
  // what you walk on: it never thins out, however near the camera comes
  ground: kept(worn(std())),
  path: kept(snowy(std({ roughness: 0.85 }))),
  timber: worn(std()), // wood indoors: no snow lies on it
  glass: new T.MeshStandardMaterial({ color: '#ffe2a0', roughness: 0.1, transparent: true, opacity: 0.85, emissive: '#ffb648', emissiveIntensity: 0.5 }),
};
const add = (g, m, x = 0, y = 0, z = 0, ry = 0, line = true) => {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z);
  o.rotation.y = ry;
  o.castShadow = o.receiveShadow = true;
  if (line) ink(o);
  scene.add(o);
  return o;
};
const rb = (c, w, h, d, x = 0, y = 0, z = 0, r = 0.04) => paint(new RoundedBoxGeometry(w, h, d, 2, r).translate(x, y, z), c),
  up = (c, r, l, x = 0, y = 0, z = 0, r2 = r, n = 14) => paint(new T.CylinderGeometry(r2, r, l, n).translate(x, y, z), c),
  ob = (c, r, x = 0, y = 0, z = 0, a = 1, b = 1, d = 1) => paint(new T.SphereGeometry(r, 18, 14).scale(a, b, d).translate(x, y, z), c),
  all = L => mergeGeometries(L.map(g => (g.deleteAttribute('uv'), g.index ? g.toNonIndexed() : g)));
export let groundM;
// ---- ground -------------------------------------------------------------------------------------------------------------
export const uG = { trail: { value: trails.t }, blood: { value: blood.t }, k: { value: new T.Vector4(1, 1, 1, 1) }, w: { value: new T.Vector4(1, 1, 1, 1) } };
// k: blended materials, trails, blood, caustics
{
  const m = new T.MeshStandardMaterial({ color: '#eef5fb', roughness: 0.93 });
  m.defines.GROUND = '';
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uTr: uG.trail, uBl: uG.blood, uGk: uG.k, uGw: uG.w, uMid: mid });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float sh; varying float vSh; varying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vSh = sh; vWp = (modelMatrix * vec4(position, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vSh; varying vec3 vWp; uniform sampler2D uTr, uBl; uniform vec4 uGk, uGw; uniform vec2 uMid; float gRock, gIce, gPond, steepN; vec2 gSl;')
      .replace(
        '#include <map_fragment>',
        `vec2 q = vWp.xz, qx = dFdx(q), qy = dFdy(q); vec4 a1 = vec4(.5); if (uF1.z > 0.) a1 = texture2D(uWarp, q * .058); vec4 a2 = texture2D(uWarp, q.yx * .21 + .37), a3 = vec4(.5, .5, .47, 1.); float eyeD = length(vViewPosition) - uLn.x;
        // what has faded out at that distance is not looked up. How fine it is has to be worked out before any branch, or its edge would shimmer
        if (eyeD < 24.) a3 = mix(textureGrad(uWarp, q * .9, qx * .9, qy * .9), a3, smoothstep(16., 24., eyeD));
        // looked up from above, a steep bank is one long smear: there the same snow is looked up from the side
        { vec3 wN = inverseTransformDirection(normalize(vNormal), viewMatrix); float st = smoothstep(.8, .6, wN.y); vec2 sq = abs(wN.x) > abs(wN.z) ? vec2(q.y, vWp.y) : vec2(q.x, vWp.y), sx = dFdx(sq), sy = dFdy(sq); steepN = st;
          if (st > 0.) { a1 = mix(a1, textureGrad(uWarp, sq * .058, sx * .058, sy * .058), st * step(.001, uF1.z)); a2 = mix(a2, textureGrad(uWarp, sq.yx * .21 + .37, sx.yx * .21, sy.yx * .21), st); if (eyeD < 24.) a3 = mix(a3, mix(textureGrad(uWarp, sq * .9, sx * .9, sy * .9), vec4(.5, .5, .47, 1.), smoothstep(16., 24., eyeD)), st); } }
        gSl = ((a1.xy - .5) * 1.5 + (a2.yx - .5) * .6 + (a3.xy - .5) * .22 * smoothstep(16., 3., length(vViewPosition) - uLn.x)) * uF1.z;
        diffuseColor.rgb *= 1. + (a1.b - .47) * .3 * uF1.z;
        // finished: ripples the wind has drawn across the snow, long and low, in patches, with blue in the hollows. They fade out before they
        // could shimmer. This is what the empty part of the picture is made of, so it has to be worth looking at
        float rip = 0.;
        if (uFin > 0.) { float far = smoothstep(17., 4., length(vViewPosition) - uLn.x * .9); vec2 rq = vec2(q.x * .28 + q.y * .1, q.y * 1.15 - q.x * .32) + (a1.xy - .5) * .5;
          rip = uFin * (1. - steepN) * smoothstep(.3, .5, a2.b * .5 + a1.b * .5); vec2 rx = dFdx(rq), ry = dFdy(rq); if (rip > .003) { vec4 r1 = textureGrad(uWarp, rq * .5, rx * .5, ry * .5), r2 = textureGrad(uWarp, rq * 1.3 + .3, rx * 1.3, ry * 1.3);
          gSl += (vec2(.12, -.95) * ((r1.g - .5) * 2.4 + (r2.g - .5) * 1.1) * (.35 + .65 * far) + (r1.xy - .5) * .2) * rip;
          diffuseColor.rgb *= mix(vec3(1.), mix(vec3(.70, .80, .95), vec3(1.05), smoothstep(.36, .56, r1.b * .6 + r2.b * .4)), rip * (.4 + .6 * far)); }
          diffuseColor.rgb *= mix(vec3(1.), vec3(.86, .91, .985), uFin * .8 * smoothstep(.56, .34, a1.b)); }
        // packed snow along the street, bare ice by the water, rock where it is steep: blended by height, so one shows through the other
        float lane = smoothstep(1.9, .9, abs(q.y - 1.2 - sin(q.x * .4) * .5) + (a2.b - .5) * 1.6) * smoothstep(9., 5., abs(q.x));
        gIce = smoothstep(-1.5, -.7, vSh + (a2.b - .5) * 2.2) * smoothstep(.9, .2, vSh); gRock = smoothstep(.2, .55, vSh + (a2.b - .5) * .9);
        // the pond: an oval with a wandering edge, deep blue in the middle, white scratches and trapped cracks
        float pd = min(length((q - vec2(.2, 2.95)) / vec2(2.5, 1.2)), length((q - vec2(${LAKE.x.toFixed(1)}, ${LAKE.z.toFixed(1)})) / vec2(${LAKE.a.toFixed(1)}, ${LAKE.b.toFixed(1)}))) + (a2.b - .47) * .42, pond = smoothstep(1.02, .94, pd) * uGw.x, rim = smoothstep(1.16, 1.0, pd) * (1. - pond) * uGw.x; lane *= 1. - pond;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .73, .85) * (.86 + .3 * a3.b), lane * .62 * uGk.x); gSl *= 1. - .5 * rip * lane;
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.30, .62, .78), vec3(.62, .86, .94), smoothstep(.4, .62, a2.b)), gIce * uGk.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .33, .40) * (.6 + a3.b), gRock * uGk.x);
        // its cracks and scratches are looked up on the pond only. How fine they are is worked out before the branch, or its edge would shimmer
        if (pond > 0. || rim > 0.) { float ck = smoothstep(.016, .0, abs(textureGrad(uWarp, q * .16 + .3, qx * .16, qy * .16).b - .5)) + .7 * smoothstep(.012, .0, abs(textureGrad(uWarp, q.yx * .31, qx.yx * .31, qy.yx * .31).b - .46)), sc = smoothstep(.62, .75, textureGrad(uWarp, vec2(q.x * .9 + q.y * .5, q.y * 3.1 - q.x * .7), vec2(qx.x * .9 + qx.y * .5, qx.y * 3.1 - qx.x * .7), vec2(qy.x * .9 + qy.y * .5, qy.y * 3.1 - qy.x * .7)).b);
          vec3 ic = mix(vec3(.55, .84, .95), vec3(.16, .46, .68), smoothstep(1., .25, pd)); ic = mix(ic, vec3(.93, .98, 1.), min(1., ck * .65 + sc * .3)); diffuseColor.rgb = mix(diffuseColor.rgb, ic, pond); diffuseColor.rgb *= 1. + rim * .1; }
        gSl *= 1. - .6 * max(lane, gIce) * uGk.x; gSl *= 1. - .9 * pond;
        vec2 u = vec2(q.x, -q.y) / ${SPAN.toFixed(1)} + .5, e = vec2(1. / 1024., 0.); vec2 near2 = step(abs(q - uMid), vec2(${(SPAN / 2).toFixed(1)})); float inside = near2.x * near2.y;
        // trails: a dent in the snow with a rim pushed up round it
        if (uGk.y > 0. && inside > 0.) { inside *= 1. - .92 * pond; float t0 = texture2D(uTr, u).a, tx = texture2D(uTr, u + e * 1.5).a - texture2D(uTr, u - e * 1.5).a, ty = texture2D(uTr, u + e.yx * 1.5).a - texture2D(uTr, u - e.yx * 1.5).a;
        gSl += vec2(-tx, ty) * 2.6 * uGk.y * inside * (1. - gRock); diffuseColor.rgb *= 1. - vec3(.32, .2, .1) * t0 * uGk.y * inside; }
        vec4 b = vec4(0.); if (uGk.z > 0. && near2.x * near2.y > 0.) b = texture2D(uBl, u) * near2.x * near2.y * uGk.z; gPond = pond; float wet = smoothstep(.25, .6, b.a); vec3 bc = b.rgb / max(b.a, .001);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * mix(vec3(1.), bc, .75) , bc, wet * .9), min(1., b.a * 1.5));
        // light bent by the waves, dancing on the bottom: the darker of two moving nets, so it never looks like a pattern sliding by
        if (uGk.w > 0. && vWp.y < ${SEA.toFixed(2)}) { vec2 cq = q * .23; vec2 cb = (texture2D(uWarp, q * .07 + uF3.z * .012).rg - .5) * .5;
          float c1 = abs(texture2D(uWarp, cq + cb + uF3.z * vec2(.016, .011)).b - .47), c2 = abs(texture2D(uWarp, cq * 1.23 - cb - uF3.z * vec2(.013, .017)).b - .47);
          diffuseColor.rgb += vec3(.55, .95, .9) * smoothstep(.055, .0, max(c1, c2)) * uGk.w * smoothstep(${(SEA - 3.2).toFixed(2)}, ${(SEA - 0.1).toFixed(2)}, vWp.y) * 1.5; }`,
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .08, max(max(gIce * uGk.x, gPond), wet * .8));')
      .replace(
        '#include <normal_fragment_maps>',
        'normal = normalize(normal + (viewMatrix * vec4(gSl.x, 0., gSl.y, 0.)).xyz);',
      )
      .replace(
        '#include <opaque_fragment>',
        `{ vec2 cell = floor(vWp.xz * 46.); float hh = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453); vec3 vd = normalize(vViewPosition); vec2 cf = fract(vWp.xz * 46.) - .5;
        float fr = pow(1. - max(0., dot(normalize(normal), vd)), 3.); outgoingLight = mix(outgoingLight, mix(uHc, uHw, .35) * 1.05, gPond * fr * .75);
        if (uF3.x > 0.) outgoingLight += vec3(1.1, 1.15, 1.25) * step(mix(.975, .988, uFin), fract(hh * 17. + dot(vd, vec3(5., 9., 3.)))) * smoothstep(mix(.34, .2, uFin), .06, length(cf)) * smoothstep(17., 5., vViewPosition.z - uLn.x) * uF3.x * (1. - gRock) * (1. - wet) * (1. - gPond); }
        #include <opaque_fragment>`,
      );
  };
  groundM = m;
}
// ---- tiles --------------------------------------------------------------------------------------------------------------
// The land is one net, close where penguins stand and wide far off, cut into tiles. What you are not looking at is not drawn, so a bigger
// island costs no more than a small one. The tiles share the points along their edges, so nothing shows between them.
export const tiles = [];
{
  const line = (...L) => {
      const P = [L[0]];
      for (let i = 1; i < L.length; i += 2) {
        const a = P.at(-1),
          k = Math.round((L[i + 1] - a) / L[i]);
        for (let j = 1; j <= k; j++) P.push(a + ((L[i + 1] - a) * j) / k);
      }
      return P;
    },
    e = LAB.e,
    X = line(-78, 2, -61, 0.66, LAB.x - e, 0.62, LAB.x + e, 0.55, -9, 0.3, 9, 0.7, ...(HOUSE ? [20, 2.2, 46] : [14, 2.4, 46])),
    Z = line(-126, 2.3, NORTH - 2, 0.72, -20, 0.62, -10, 0.4, LAB.z - e, 0.3, 7, 0.4, LAB.z + e, 0.62, 34, 2, 46),
    nx = X.length,
    H = (x, z) => hAt(x, z),
    v = V(0, 0, 0),
    TX = 6,
    TZ = 9;
  for (let a = 0; a < TX; a++)
    for (let b = 0; b < TZ; b++) {
      const cut = (L, n, i) => Math.round(((L.length - 1) * i) / n),
        i0 = cut(X, TX, a),
        i1 = cut(X, TX, a + 1),
        j0 = cut(Z, TZ, b),
        j1 = cut(Z, TZ, b + 1),
        w = i1 - i0 + 1,
        P = [],
        N = [],
        S = [],
        I = [];
      for (let j = j0; j <= j1; j++)
        for (let i = i0; i <= i1; i++) {
          const x = X[i],
            z = Z[j],
            under = abs(x - LAB.x) < e - 0.01 && abs(z - LAB.z) < e - 0.01; // tucked in under the edge of the snow lab
          P.push(x, H(x, z) - (under ? 0.35 : 0), z);
          norm(x, z, v);
          N.push(v.x, v.y, v.z);
          S.push(x - shoreX(z));
        }
      for (let j = j0; j < j1; j++)
        for (let i = i0; i < i1; i++) {
          const x = (X[i] + X[i + 1]) / 2 - LAB.x,
            z = (Z[j] + Z[j + 1]) / 2 - LAB.z,
            k = (j - j0) * w + i - i0;
          if (hole(x + LAB.x, z + LAB.z, 1.95)) continue; // the ways into the Deep Run
          if (abs(x) < e - 0.8 && abs(z) < e - 0.8) continue; // that ground is the snow lab's own
          I.push(...((i + j) & 1 ? [k, k + w, k + 1, k + 1, k + w, k + w + 1] : [k, k + w, k + w + 1, k, k + w + 1, k + 1]));
        }
      if (!I.length) continue;
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
      g.setAttribute('sh', new T.Float32BufferAttribute(S, 1));
      g.setIndex(I);
      const o = new T.Mesh(g, groundM);
      o.receiveShadow = true;
      o.renderOrder = 1; // after whatever stands on it: what is hidden behind a penguin is never worked out
      o.isLand = true;
      scene.add(o);
      tiles.push(o);
    }
}
// ---- sea ------------------------------------------------------------------------------------------------------------------
export const uW = { ...S, uWk: { value: new T.Vector4(1, 1, 1, 1) } }; // depth colour, flow and foam, mirror, -
export let water;
{
  const g = new T.PlaneGeometry(2, 2, 90, 90),
    p = g.attributes.position,
    dep = new Float32Array(p.count),
    fl = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = 6 + (p.getX(i) + 1) ** 2 * 22,
      z = p.getY(i) * abs(p.getY(i)) * 70;
    p.setXYZ(i, x, -z, 0);
    dep[i] = SEA - hAt(x, z);
    // the current: out from the waterfall, bending along the shore instead of running into it
    const ax = x - 10.6,
      az = z + 8.2,
      d = hypot(ax, az) || 1,
      k = 2.2 / (0.8 + d * 0.22),
      off = max(0, 1 - (x - shoreX(z)) / 3.5);
    fl[i * 2] = (ax / d) * k * (1 - off) + 0.12;
    fl[i * 2 + 1] = (az / d) * k + off * 0.55;
  }
  g.setAttribute('dep', new T.BufferAttribute(dep, 1));
  g.setAttribute('fl', new T.BufferAttribute(fl, 2));
  water = new Reflector(g, {
    textureWidth: 512,
    textureHeight: 512,
    clipBias: 0.01,
    multisample: 0,
    shader: {
      name: 'sea',
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
      vertexShader:
        'uniform mat4 textureMatrix;attribute float dep;attribute vec2 fl;varying float d;varying vec2 f;varying vec3 w;varying vec4 vR;void main(){d=dep;f=fl;vR=textureMatrix*vec4(position,1.);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
      fragmentShader:
        'varying float d;varying vec2 f;varying vec3 w;varying vec4 vR;uniform sampler2D tDiffuse;uniform vec4 uWk;' +
        DECL +
        HAZE +
        SKYF +
        `
        vec4 wn(vec2 q){return texture2D(uWarp,q);}
        void main(){ if(d<-.02)discard; float t=uF3.z; vec3 v=w-cameraPosition; vec3 vd=normalize(v);
        // flow: two copies carried along by the current, half a beat apart, each fading out before it jumps back
        float p1=fract(t*.22),p2=fract(t*.22+.5),mx=abs(1.-2.*p1); vec2 q=w.xz*.16;
        vec4 still=wn(q+t*vec2(.012,.017)),fn=still; if(uWk.y>0.)fn=mix(wn(q-f*p1*.32),wn(q+.41-f*p2*.32),mx);
        vec4 n=mix(still,fn,uWk.y); vec2 fine=wn(w.xz*.43-mix(vec2(t*.02),f*mix(p1,p2,mx)*.5,uWk.y)).rg-.5;
        vec3 nn=normalize(vec3((n.r-.5)*.5+fine.x*.28,1.,(n.g-.5)*.5+fine.y*.28));
        float fr=.03+.75*pow(1.-max(dot(-vd,nn),0.),4.); vec3 r=reflect(vd,nn); r.y=abs(r.y);
        float L=dot(hor,vec3(.33)); vec3 deep=mix(vec3(.004,.035,.10),zen*.35,.45),teal=vec3(.03,.42,.46)*(.35+L*.8);
        vec3 c=mix(teal,deep,mix(.55,1.-exp(-max(d,0.)*.95),uWk.x)); float al=mix(.93,1.-exp(-max(d,0.)*2.6),uWk.x); al=max(al,.18);
        vec3 sk=skyCol(normalize(r)); if(uWk.z>.5){vec2 u=vR.xy/vR.w+nn.xz*.05;sk=mix(sk,texture2D(tDiffuse,u).rgb,.85);fr=min(1.,fr*1.35+.05);}
        c=mix(c,sk,fr); al=max(al,fr);
        float gl=pow(max(dot(normalize(r),sd),0.),180.)*1.6; c+=sunC*gl;
        float lap=.5+.5*sin(t*.9+w.z*.8), fo=smoothstep(.34+.12*lap,.02,d+(fn.b-.47)*1.1)*.85, fall=smoothstep(2.6,.3,length(w.xz-vec2(10.6,-8.6))+(fn.b-.47)*5.);
        fo=max(fo,fall*.9); fo=max(fo,smoothstep(.62,.66,fn.b)*smoothstep(.4,1.6,length(f))*.5); float old=smoothstep(.12,.05,d);
        fo=mix(old,fo,uWk.y); c=mix(c,vec3(.86,.94,.98)*(.25+L*.85),fo); al=max(al,fo);
        gl_FragColor=vec4(hazed(c,v),al);
        #include <colorspace_fragment>
        }`,
    },
  });
  Object.assign(water.material.uniforms, uW, U);
  water.material.transparent = true;
  water.material.depthWrite = false;
  water.material.side = T.DoubleSide;
  water.rotation.x = -PI / 2;
  water.position.y = SEA;
  water.renderOrder = 2;
  const mirror = water.onBeforeRender;
  let drawn = -1;
  scene.add(water);
  // in pieces, so the sea behind you is not drawn. The mirror needs its picture once, for all of them together
  g.computeBoundingBox();
  const wide = (g.boundingBox.max.x - g.boundingBox.min.x) / 4.001;
  for (const o of pieces(water, g.index, grid(wide, g.boundingBox.min.x, g.boundingBox.min.y)).list)
    o.onBeforeRender = (...a) => uW.uWk.value.z > 0.5 && drawn !== U.uF3.value.z && ((drawn = U.uF3.value.z), mirror.apply(water, a));
}
// ---- cliff and waterfall ------------------------------------------------------------------------------------------------
export const falls = { m: null, u: { value: 1 }, k: { value: 1 } }; // k: how much of it is left when it is in the way
{
  const g0 = new T.IcosahedronGeometry(1, 12);
  g0.deleteAttribute('uv');
  g0.deleteAttribute('normal');
  const g = mergeVertices(g0),
    p = g.attributes.position;
  const lump = (sx, sy, sz, s, c1, c2) => {
    const q = g.clone(),
      a = q.attributes.position,
      c = new Float32Array(a.count * 3),
      A = new T.Color(c1),
      B = new T.Color(c2),
      K = new T.Color();
    for (let i = 0; i < a.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        n = bump(x * 0.22 + s + y * 0.1, z * 0.22 + y * 0.3),
        k = 0.72 + n * 0.65 + 0.06 * sin(y * 9 + s * 7);
      a.setXYZ(i, x * sx * k, y * sy * (0.85 + n * 0.3), z * sz * k);
      K.copy(A).lerp(B, bump(x * 0.3 + s, y * 0.7 + z * 0.2));
      K.toArray(c, i * 3);
    }
    q.setAttribute('color', new T.BufferAttribute(c, 3));
    q.computeVertexNormals();
    return q;
  };
  for (const [x, y, z, a, b, c, s] of [
    [8.6, 0.6, -10.6, 2.4, 3.3, 2, 0.1],
    [12.9, 0.4, -10.7, 2.3, 3.7, 2.1, 0.5],
    [10.8, 0.3, -12.4, 3.4, 3.2, 2, 0.8],
    [5.6, 0, -11.8, 2.3, 2.1, 1.7, 0.3],
    [-10, 0, -9.5, 1.5, 1.4, 1.2, 0.6],
    [-9, 0.1, 6.5, 0.9, 0.8, 0.8, 0.9],
  ])
    add(lump(a, b, c, s, '#5c6f86', '#8496a8'), mats.rock, x, y, z, s * 9);
  drum(-10, -9.5, 1.3, -1, 1.5);
  drum(-9, 6.5, 0.7, -1, 0.9);
  drum(8.4, -10.6, 2, -1, 3);
  const w = new T.PlaneGeometry(1.9, 1, 14, 30),
    a = w.attributes.position;
  for (let i = 0; i < a.count; i++) {
    const u = a.getX(i),
      t = 0.5 - a.getY(i),
      out = t < 0.18 ? t * 3.2 : 0.58 + (t - 0.18) * 0.55;
    a.setXYZ(i, u * (1 + t * 0.35), 3.05 - (t < 0.18 ? t * t * 6 : 0.19 + (t - 0.18) * 4.1), out + 0.12 * cos(u * 3));
  }
  falls.m = new T.Mesh(
    w,
    new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      uniforms: { ...U, hor: S.hor, sunC: S.sunC, on: falls.u, left: falls.k },
      vertexShader: 'varying vec2 u;varying vec3 w;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
      fragmentShader:
        'varying vec2 u;varying vec3 w;uniform vec3 hor,sunC;uniform float on,left;' +
        DECL +
        HAZE +
        `void main(){float t=uF3.z,y=1.-u.y,L=dot(hor,vec3(.33));vec2 q=vec2(u.x*.55,u.y*.3+t*.36*on+y*y*-.12);float a=texture2D(uWarp,q).b,b=texture2D(uWarp,q*vec2(2.3,1.4)+vec2(.3,t*.22*on)).b,n=a*.6+b*.45;
        float edge=smoothstep(0.,.12,u.x+(b-.5)*.12)*smoothstep(1.,.88,u.x+(b-.5)*.12);
        vec3 c=mix(vec3(.10,.50,.62),vec3(.55,.87,.95),smoothstep(.42,.6,n));float fo=max(smoothstep(.56,.64,n),max(smoothstep(.14,.0,y)*.7,smoothstep(.66,1.,y+(n-.5)*.7)));
        c=mix(c,vec3(.95,.99,1.),fo)*(.22+L*.85)*mix(vec3(1.),hor/max(L,.05),.45);gl_FragColor=vec4(hazed(c,w-cameraPosition),edge*mix(.82,1.,fo)*left);
        #include <colorspace_fragment>
        }`,
    }),
  );
  falls.m.position.set(10.7, 0.1, -10.5);
  falls.m.renderOrder = 3;
  scene.add(falls.m);
  // the half that froze
  const L = [];
  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1,
      x = s * (0.62 + rnd() * 0.34),
      l = 0.7 + rnd() * 2.2;
    L.push(paint(new T.ConeGeometry(0.07 + rnd() * 0.13, l, 7).rotateX(PI).translate(x, 3 - l / 2 - rnd() * 0.7 - abs(x) * 0.25, 0.55 + rnd() * 0.45 - abs(x) * 0.12), i % 3 ? '#bdeaf8' : '#8fd6ee'));
  }
  add(all(L), mats.ice, 10.7, 0.1, -10.5);
  const berg = lump(1.5, 1.7, 1.2, 0.35, '#a7e3f4', '#dff6fd');
  add(berg, mats.ice, 13.2, -0.5, 3.4, 0.6);
  add(lump(0.8, 0.8, 0.9, 0.7, '#9fdff2', '#dff6fd'), mats.ice, 11.3, -0.55, 6.6, 1.2);
}
// ---- cabin -----------------------------------------------------------------------------------------------------------------
export const lamps = [],
  CABIN = {}; // where it stands and how big it is, for craft.js
{
  const L = [],
    W = 2.3,
    D = 1.7,
    X = -3.1,
    Z = -4.7;
  for (let i = 0; i < 7; i++) {
    const y = 0.16 + i * 0.3,
      c = ['#7a4a2a', '#875433', '#6d4124'][i % 3];
    for (const s of [-1, 1]) {
      if (i < 1 || i > 5 || s < 0) L.push(rb(c, W * 2 + 0.3, 0.3, 0.26, 0, y, s * D, 0.09));
      else
        L.push(rb(c, 0.5, 0.3, 0.26, -W + 0.12, y, D, 0.09), rb(c, 0.66, 0.3, 0.26, 0.02, y, D, 0.09), rb(c, 0.5, 0.3, 0.26, W - 0.12, y, D, 0.09)), i < 3 && L.push(rb(c, 1.4, 0.3, 0.26, 1.2, y, D, 0.09));
      L.push(rb(c, 0.26, 0.3, D * 2 + 0.3, s * W, y + 0.02, 0, 0.09));
    }
  }
  for (const s of [-1, 1]) L.push(paint(new T.CylinderGeometry(0.02, D + 0.1, 1.25, 4, 1).rotateY(PI / 4).scale(0.1, 1, 1.38).translate(s * W * 0.97, 2.75, 0), '#6d4124'));
  const was = [add(all(L), mats.log, X, 0, Z)],
    R = [];
  for (const s of [-1, 1]) R.push(paint(new RoundedBoxGeometry(W * 2 + 0.9, 0.17, 2.55, 2, 0.05).rotateX(s * 0.62).translate(0, 2.78, s * 1.02), '#a8402c'));
  R.push(rb('#6b7683', 0.55, 1.3, 0.55, 1.35, 3.3, -0.55, 0.07));
  was.push(add(all(R), mats.roof, X, 0, Z));
  was.push(add(all([rb('#c24b2f', 1.0, 1.68, 0.12, -0.96, 0.86, D - 0.02, 0.04), ob('#ffc53a', 0.05, -0.62, 0.85, D + 0.07)]), mats.log, X, 0, Z));
  was.push(add(rb('#3b2a22', W * 2 - 0.2, 0.1, D * 2 - 0.2, 0, 0.06, 0), mats.floor, X, 0, Z, 0, false));
  box(X, Z, W + 0.14, D + 0.14, -1, 2.2);
  box(X, Z, W + 0.3, 1, 2, 3.1);
  lamps.push([X + 1.2, 1.35, Z + D + 0.1, 2.6], [X - 0.1, 2.0, Z + D + 0.35, 1.7]);
  was.push(add(all([up('#30373d', 0.03, 0.4, 0, 2.15, D + 0.3), ob('#ffd98a', 0.11, 0, 1.95, D + 0.35), up('#30373d', 0.15, 0.08, 0, 2.05, D + 0.35, 0.06)]), mats.floor, X - 0.1, 0, Z));
  Object.assign(CABIN, { X, Z, W, D, old: was });
}
// lamplight through old glass: warm low down in the middle, curtains at the sides, dim at the top
const paneT = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d'),
    r = x.createRadialGradient(64, 82, 6, 64, 74, 92);
  r.addColorStop(0, '#ffd98c');
  r.addColorStop(0.45, '#d98a35');
  r.addColorStop(1, '#5a2c12');
  x.fillStyle = r;
  x.fillRect(0, 0, 128, 128);
  for (const s of [0, 1])
    for (let i = 0; i < 4; i++) {
      const at = i * 8,
        w = 9;
      x.fillStyle = i % 2 ? 'rgba(122,40,24,.92)' : 'rgba(150,54,32,.92)';
      x.beginPath();
      x.moveTo(s ? 128 - at : at, 0);
      x.lineTo(s ? 128 - at - w : at + w, 0);
      x.quadraticCurveTo(s ? 128 - at * 0.7 - w : at * 0.7 + w, 70, s ? 128 - at * 0.35 - w * 0.6 : at * 0.35 + w * 0.6, 128);
      x.lineTo(s ? 128 - at * 0.35 : at * 0.35, 128);
      x.fill();
    }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
})();
mats.pane = new T.MeshStandardMaterial({ color: '#2a1a12', roughness: 0.12, emissive: '#ffffff', emissiveMap: paneT, emissiveIntensity: 0.5 });
// ---- trees that lean with the wind ----------------------------------------------------------------------------------------
function pine(s0) {
  const P = [up('#4a3524', 0.17, 0.9, 0, 0.4, 0, 0.12, 7)],
    dk = new T.Color('#1b4a35'),
    md = new T.Color('#34714f'),
    wh = new T.Color('#eef6fb');
  for (let l = 0; l < 6; l++) {
    const u = l / 5,
      y0 = 0.6 + l * 0.52,
      r = 1.2 * (1 - u * 0.76),
      m = 11,
      pos = [],
      c = [],
      tip = y0 + 1 - u * 0.15;
    const A = k => {
      const j = k % m,
        s = sin(j * 12.9 + l * 7.7 + s0) * 0.5 + 0.5,
        a = (j / m) * 6.2832 + l,
        R = r * (k % 2 ? 0.66 + 0.1 * s : 0.95 + 0.2 * s);
      return [cos(a) * R, y0 - (k % 2 ? 0 : 0.16 + 0.12 * s), sin(a) * R];
    };
    for (let i = 0; i < m; i++) {
      pos.push(...A(i + 1), ...A(i), 0, tip, 0, ...A(i), ...A(i + 1), 0, y0 + 0.2, 0);
      for (const w of [0.12, 0.12, 0.9]) {
        const q = md.clone().lerp(wh, min(1, w * (0.5 + 0.4 * sin(i * 5.1 + l * 3 + s0))));
        c.push(q.r, q.g, q.b);
      }
      for (let k = 0; k < 3; k++) c.push(dk.r, dk.g, dk.b);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    P.push(g);
  }
  return all(P);
}
mats.tree.defines = { ...mats.tree.defines, TREE: '' };
mats.tree.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uF3;').replace(
    '#include <begin_vertex>',
    '#include <begin_vertex>\n { vec3 b = modelMatrix[3].xyz; float h = position.y * position.y * .016 * uF3.y; transformed.x += h * (.9 + 1.1 * sin(uF3.z * 1.3 + b.x * .6) + .5 * sin(uF3.z * 4.1 + b.z + position.y)); transformed.z += h * .5 * sin(uF3.z * 2.3 + b.x + position.x * 2.); }',
  );
};
const PINE = [pine(1), pine(4)];
export const stems = []; // the ones you can walk into
export const wood2 = []; // the wood behind the town and all over the island
export const trees = [];
export const tree = (x, z, k, i = 0, solid = true) => {
  const o = add(PINE[i % 2], mats.tree, x, hAt(x, z) - 0.05, z, i * 2.1, false);
  o.scale.setScalar(k);
  trees.push(o);
  if (solid) drum(x, z, 0.25, -1, 2);
  return o;
};
for (const [x, z, k] of [
  [-7.6, -7.2, 1.2],
  [-9.4, -5.2, 1.05],
  [-6.2, -9.2, 1.4],
  [-4.2, -9.8, 1.3],
  [-10.8, -2.4, 1.3],
  [-11.4, 2.2, 1.15],
  [-12.4, 5, 1.45],
  [-9.8, 9.4, 1.3],
])
  tree(x, z, k, (x * 7) | 0 ? abs((x * 7) | 0) : 1);
{
  // the wood behind, in one draw
  const L = [];
  for (let i = 0; i < 900 && L.length < 90; i++) {
    const a = rnd() * 6.28,
      r = 14 + rnd() * 22,
      x = cos(a) * r,
      z = sin(a) * r;
    if (x - shoreX(z) > -3.5 || (z > 9 && abs(x) < 9) || (z < -7 && x > -8.5 - abs(z) * 0.12)) continue;
    L.push([x, z]);
  }
  // none where there is a place now, and more of them all over the island
  for (let i = L.length; i--; ) free(...L[i]) || L.splice(i, 1);
  let q = 5;
  const more = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 5200 && L.length < 330; i++) {
    const x = -72 + more() * 76,
      z = -116 + more() * 156;
    if (hypot(x, z) < 17 || (z > 0 && x > -20) || x - shoreX(z) > -4 || !free(x, z) || L.some(p => hypot(p[0] - x, p[1] - z) < 2)) continue;
    L.push([x, z]);
    if (x > WEST && z > NORTH) stems.push([x, z]);
  }
  // a row on the bank between two runs, as in a real piste
  for (let z = -94; z < -26; z += 3.1) {
    const x = -29.9 + (more() - 0.5) * 1.2;
    if (more() < 0.3 || abs(x + 22 - swing(z)) < 4.6) continue;
    L.push([x, z]);
    stems.push([x, z]);
  }
  // one draw for each part of the island, so the trees behind your back are left out
  const M = snowy(std({ side: T.DoubleSide, defines: { STANDARD: '', GRAIN: 3, TREE: '' } }), '(.6 - .32 * uOne)'),
    m = new T.Matrix4(),
    parts = new Map();
  L.forEach(([x, z], i) => {
    const k = Math.floor((x + 70) / 27) + ',' + Math.floor((z + 65) / 27);
    parts.has(k) || parts.set(k, []);
    parts.get(k).push(m.clone().compose(V(x, hAt(x, z) - 0.1, z), new T.Quaternion().setFromAxisAngle(V(0, 1, 0), i), V(1, 1, 1).multiplyScalar(1.1 + (i % 7) * 0.13)));
  });
  for (const P of parts.values()) {
    const o = new T.InstancedMesh(PINE[0], M, P.length);
    P.forEach((q, i) => o.setMatrixAt(i, q));
    scene.add(o);
    wood2.push(o);
  }
}
// ---- fire -----------------------------------------------------------------------------------------------------------------
export const FIRE = [1.5, -2.6];
export const fire = { now: null, was: null, k: { value: 1 } };
{
  const [x, z] = FIRE,
    L = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * 6.283;
    L.push(ob('#77838f', 0.16 + (i % 3) * 0.02, cos(a) * 0.55, 0.06, sin(a) * 0.55, 1.1, 0.8, 1));
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.283;
    L.push(paint(new T.CylinderGeometry(0.055, 0.07, 0.75, 8).rotateZ(0.8).rotateY(a).translate(cos(a) * 0.14, 0.2, -sin(a) * 0.14), '#5d3d24'));
  }
  FIRE.old = add(all(L), mats.indoor, x, 0, z);
  drum(x, z, 0.55, -1, 0.3);
  const u = { ...U, uSeed: { value: 0 }, left: fire.k };
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: u,
    vertexShader: 'varying vec2 q;void main(){q=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;p.xyz+=vec3(1.,0.,0.)*position.x+up*position.y;gl_Position=projectionMatrix*p;}',
    fragmentShader:
      'varying vec2 q;uniform float left;' +
      DECL +
      `void main(){float t=uF3.z;vec2 p=vec2((q.x-.5)*2.,q.y);vec2 w=(texture2D(uWarp,vec2(p.x*.16,p.y*.22-t*.34)).rg-.5)*vec2(1.5,.7)*p.y+(texture2D(uWarp,vec2(p.x*.34+.4,p.y*.4-t*.62)).rg-.5)*.9*p.y;p+=w+vec2(uF3.y*p.y*p.y*-.22,0.);
      float b=texture2D(uWarp,vec2(p.x*.24+.2,p.y*.28-t*.5)).b;float d=1.-abs(p.x)*(1.35+p.y*2.1)-p.y*.95+(b-.5)*1.5*smoothstep(0.,.35,p.y);d*=smoothstep(0.,.09,q.y);
      vec3 c=mix(vec3(.95,.14,.02),vec3(1.,.42,.04),smoothstep(.12,.17,d));c=mix(c,vec3(1.,.75,.18),smoothstep(.36,.41,d));c=mix(c,vec3(1.,.97,.72),smoothstep(.62,.67,d));
      gl_FragColor=vec4(c,smoothstep(.02,.07,d)*left);
      #include <colorspace_fragment>
      }`,
  });
  fire.now = new T.Mesh(new T.PlaneGeometry(1.7, 1.7).translate(0, 0.82, 0), m);
  fire.now.position.set(x, 0.08, z);
  fire.now.renderOrder = 6;
  fire.was = new T.Group();
  [0, 1, 2].forEach(i => {
    const f = new T.Mesh(new T.ConeGeometry(0.24 - i * 0.06, 0.9 - i * 0.2, 9, 1, true).translate(0, 0.44 - i * 0.1, 0), new T.MeshBasicMaterial({ color: ['#ff6a1c', '#ffa62b', '#fff0a8'][i], transparent: true, opacity: 0.85, depthWrite: false, side: T.DoubleSide }));
    f.renderOrder = 6 + i;
    fire.was.add(f);
  });
  fire.was.position.set(x, 0.12, z);
  scene.add(fire.now, fire.was);
}
// ---- light you can see in the air ------------------------------------------------------------------------------------------
const soft = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d'),
    r = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.3, 'rgba(255,255,255,.42)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = r;
  x.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
})();
export const halo = (c, s) => {
  const o = new T.Sprite(new T.SpriteMaterial({ map: soft, color: c, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false }));
  o.scale.setScalar(s);
  o.renderOrder = 7;
  scene.add(o);
  return o;
};
export const halos = lamps.map(([x, y, z, s]) => {
  const o = halo('#ffb04a', s);
  o.position.set(x, y, z);
  return o;
});
halos.push(halo('#ff7a22', 3.6));
halos[halos.length - 1].position.set(FIRE[0], 0.8, FIRE[1]);
export const air = new T.Group();
export const uAir = { value: 1 },
  uMist = { value: 1 };
// what a storm swallows is not drawn at all
export const airSeen = () => {
  for (const o of air.children) o.visible = (o.shaft ? uAir : uMist).value > 0.02;
};
{
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    uniforms: { ...U, k: uAir, c: S.sunC },
    vertexShader: 'varying vec2 u;varying vec3 w,v;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;q=viewMatrix*q;v=q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader:
      'varying vec2 u;varying vec3 w,v;uniform float k;uniform vec3 c;' +
      DECL +
      'void main(){float e=smoothstep(0.,.45,u.x)*smoothstep(1.,.55,u.x)*smoothstep(0.,.25,u.y)*smoothstep(1.,.7,u.y);float n=texture2D(uWarp,w.xz*.09+vec2(uF3.z*.012,w.y*.05)).b;gl_FragColor=vec4(c*e*(.25+n)*k*.17*smoothstep(1.5,5.,length(v)),1.);}',
  });
  // shafts lean along the sun, two crossed sheets each
  for (let i = 0; i < 7; i++)
    for (const r of [0, 1.57]) {
      const o = new T.Mesh(new T.PlaneGeometry(0.9 + (i % 3) * 0.45, 9), m);
      o.at = [-7 + i * 1.75, -5.6 + ((i * 37) % 5) * 0.7, r];
      o.renderOrder = 7;
      o.shaft = true;
      air.add(o);
    }
  const f = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { ...U, k: uMist },
    vertexShader: 'varying vec2 u;varying vec3 w,v;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;q=viewMatrix*q;v=q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader:
      'varying vec2 u;varying vec3 w,v;uniform float k;' +
      DECL +
      'void main(){float t=uF3.z,n=texture2D(uWarp,w.xz*.035+vec2(t*.006,0.)).b,b=texture2D(uWarp,w.xz*.09-vec2(t*.009,t*.004)).b,e=smoothstep(.5,.2,length(u-.5));gl_FragColor=vec4(mix(uHc,uHw,.3),smoothstep(.4,.75,n*.6+b*.45)*e*.55*k*smoothstep(1.,6.,length(v)));\n#include <colorspace_fragment>\n}',
  });
  for (const [x, y, z, s] of [
    [-5, 0.5, -9, 17],
    [9, 0.15, -3, 15],
    [-9, 0.75, 2, 14],
  ]) {
    const o = new T.Mesh(new T.PlaneGeometry(s, s * 0.7).rotateX(-PI / 2), f);
    o.position.set(x, y, z);
    o.renderOrder = 4;
    air.add(o);
  }
  scene.add(air);
}
export function aimAir(d) {
  for (const o of air.children)
    if (o.shaft) {
      const [x, z, r] = o.at;
      o.position.set(x, 3, z);
      o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().setY(max(0.35, d.y)).normalize());
      o.rotateY(r);
    }
}
export { all, rb, up, ob, add, PINE, std };

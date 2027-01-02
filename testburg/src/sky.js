// Sky, far peaks and time of day. Alpenglow is its own time: the sun has set, the peaks opposite it burn pink, the town is in blue shade.
import * as T from 'three';
import { U, HAZE, DECL } from './look.js';
import { scene } from './world.js';
import { pieces } from './cull.js';
const C = c => new T.Color(c);
export const TIMES = {
  day: { sun: [-0.5, 0.62, 0.5], c: '#fff3dc', i: 3.7, s: [0.16, 0.31, 0.62], l: [0.24, 0.29, 0.36], zen: '#2f7fd6', mid: '#5fb8f0', hor: '#c4ecfb', cool: '#a9dcf5', warm: '#fff0cf', belt: '#c4ecfb', haze: 0.0045, glow: 0, lit: '#ffffff', dark: '#8fb2dd', rock: '#5e7fae', star: 0, lamp: 0.35, shaft: 0.5, expo: 0.86 },
  dusk: { sun: [-0.8, 0.34, 0.3], c: '#ffc98a', i: 4.7, s: [0.29, 0.25, 0.52], l: [0.27, 0.26, 0.3], zen: '#355aa3', mid: '#a884bd', hor: '#ffbd86', cool: '#c9a0b8', warm: '#ffb877', belt: '#eaa7a8', haze: 0.0045, glow: 0, lit: '#ffe6c4', dark: '#8f86bf', rock: '#86658f', star: 0.05, lamp: 0.8, shaft: 0.85, expo: 1 },
  alpen: { sun: [-0.72, 0.42, 0.5], c: '#b9b2ff', i: 2.3, s: [0.15, 0.21, 0.5], l: [0.24, 0.24, 0.42], zen: '#1d2f6b', mid: '#5d5ea8', hor: '#7f8fc9', cool: '#7a83c4', warm: '#e79a9c', belt: '#f09ab0', haze: 0.0045, glow: 1, lit: '#a9b2ec', dark: '#5563a8', rock: '#4a4a86', star: 0.3, lamp: 1, shaft: 0.12, expo: 1 },
  night: { sun: [-0.4, 0.75, 0.6], c: '#a9c8ff', i: 1.6, s: [0.12, 0.2, 0.41], l: [0.22, 0.27, 0.37], zen: '#071739', mid: '#123a6e', hor: '#2c6596', cool: '#23507f', warm: '#6c93c9', belt: '#2c6596', haze: 0.008, glow: 0, lit: '#8fb3e6', dark: '#2e4f86', rock: '#223c69', star: 1, lamp: 1.1, shaft: 0.18, expo: 1 },
};
export const S = {
  zen: { value: C('#fff') },
  mid: { value: C('#fff') },
  hor: { value: C('#fff') },
  belt: { value: C('#fff') },
  sunC: { value: C('#fff') },
  sd: { value: new T.Vector3(0, 1, 0) },
  k: { value: new T.Vector4() }, // glow, stars, time, new (1) or old (0)
  lit: { value: C('#fff') },
  dark: { value: C('#fff') },
  rock: { value: C('#fff') },
};
// Shared with the water, which looks its reflections up here
export const SKYF = `
uniform vec3 zen, mid, hor, belt, sunC, sd; uniform vec4 k;
vec3 skyCol(vec3 d) {
  float y = max(d.y, 0.), s = max(dot(d, sd), 0.);
  vec3 c = mix(hor, mid, smoothstep(0., .22, y)); c = mix(c, zen, smoothstep(.15, .8, y));
  float opp = max(dot(normalize(vec3(d.x, 0., d.z) + .0001), -normalize(vec3(sd.x, 0., sd.z))), 0.);
  // scattering: low light has crossed more air, so it is warm around the sun, and pink in the band opposite once it has set
  vec3 n = mix(c, belt, k.x * smoothstep(.0, .5, opp) * smoothstep(.0, .07, y) * smoothstep(.34, .1, y));
  n = mix(n, vec3(.03, .05, .2), k.x * opp * smoothstep(.05, 0., y) * .6);
  n = mix(n, sunC, (pow(s, 6.) * .32 + pow(s, 40.) * .4) * smoothstep(-.05, .2, y + .1));
  if (k.x > .5) n = mix(n, vec3(1., .48, .26), smoothstep(.5, 1., dot(normalize(vec3(d.x, 0., d.z) + .0001), normalize(vec3(sd.x, 0., sd.z)))) * smoothstep(.3, .0, y) * .75);
  return mix(c, n, k.w);
}`;
export const uGale = { value: 0 }; // the storm's sky and mist are one color
export const uSt = { value: 0 }; // storm: the sky closes to one flat grey
export let peaks; // stood further off while the long lens is on, or they would fill the sky
export const dome = new T.Mesh(
  new T.SphereGeometry(300, 48, 24),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { ...S, uWarp: U.uWarp, uSt, uGale, uFin: U.uFin },
    vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'varying vec3 p;uniform sampler2D uWarp;uniform float uSt,uGale,uFin;' +
      SKYF +
      `void main(){vec3 d=normalize(p),c=skyCol(d);
      float s1=max(dot(d,sd),0.),disc=smoothstep(.9978,.9984,dot(d,sd))*(1.-k.x)*(1.-uSt);
      // painted clouds with flat bottoms, edges bent by the same warped noise as the snow
      if(d.y>.03){vec2 q=d.xz/(d.y+.22);float n=texture2D(uWarp,q*.13+k.z*.0012).b*.72+texture2D(uWarp,q*.41+k.z*.002).b*.34,a=smoothstep(.625,.655,n)*smoothstep(.03,.14,d.y)*(1.-.75*k.y);
        vec3 cl=mix(mix(hor,vec3(1.),.55),mix(belt,sunC,.6),.45);cl=mix(cl*.8,cl,smoothstep(.65,.74,n));
        // finished: long thin banks instead of one slab, lit along the edge turned to the sun, and gone to nothing at the other
        if(uFin>0.){vec2 w=vec2(q.x*.55,q.y*1.5);float m1=texture2D(uWarp,w*.11+k.z*.0011).b,m2=texture2D(uWarp,w*.31+m1*.25+k.z*.002).b,m3=texture2D(uWarp,w*.9+m2*.2).b,f=m1*.55+m2*.32+m3*.13;
          float up=texture2D(uWarp,w*.31+m1*.25+k.z*.002+normalize(sd.xz+.001)*.02).b,a2=smoothstep(.47,.7,f)*smoothstep(.03,.2,d.y)*(1.-.7*k.y);
          vec3 c2=mix(mix(mid,hor,.55),mix(hor,vec3(1.),.45),smoothstep(.45,.7,f+(m2-up)*1.6));c2=mix(c2,sunC,.25*smoothstep(.0,.12,m2-up)+.35*pow(s1,8.));
          cl=mix(cl,c2,uFin);a=mix(a,a2*.82,uFin);}
        c=mix(c,cl,a*.85);disc*=1.-a;}
      c=mix(c,sunC*1.1,disc);
      vec2 g=vec2(atan(d.z,d.x)*60.,d.y*70.),h=floor(g);float r=fract(sin(dot(h,vec2(12.99,78.23)))*43758.5);
      c+=vec3(.9,.95,1.)*step(.985,r)*smoothstep(.16,.02,length(fract(g)-.5))*k.y*smoothstep(.05,.3,d.y)*(.6+.4*sin(k.z*2.+r*90.));
      if(k.y>.6){float a=atan(d.z,d.x),w=sin(a*3.+k.z*.1)*.05+sin(a*7.-k.z*.17)*.03,b=smoothstep(.0,.05,d.y-.2-w)*smoothstep(.42,.05,d.y-.2-w);c+=vec3(.05,.75,.5)*b*(.35+.65*texture2D(uWarp,vec2(a*.9+k.z*.01,.3)).b)*.6*smoothstep(.4,-.7,d.z);}
      c=mix(c,mix(hor,vec3(dot(hor,vec3(.33))),.5+.2*uGale)*.93,uSt*.92);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`,
  }),
);
dome.renderOrder = 2; // last of the solid things, so only the sky that can be seen is worked out
scene.add(dome);
// The peaks: a ring of real, warped shapes, coloured by slope, with the glow climbing them
import { bump } from './look.js';
{
  const n = 420,
    m = 14,
    P = [],
    I = [];
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2,
        u = j / m,
        r = 70 + u * 85,
        x = Math.cos(a) * r,
        z = Math.sin(a) * r,
        f = Math.abs(bump(x / 150 + 0.3, z / 150) * 2 - 0.86),
        g = bump(x / 47, z / 47),
        back = 0.55 + 0.45 * Math.cos(a + Math.PI / 2 + 0.35); // tallest behind the town
      P.push(x, -4 + (1 - f * 1.5) * 21 * Math.sin(Math.min(1, u * 1.25) * 1.5) * (0.45 + 0.75 * back) * (0.6 + g * 0.9) + g * 5 * u, z);
    }
  for (let j = 0; j < m; j++)
    for (let i = 0; i < n; i++) {
      const a = j * (n + 1) + i,
        b = a + n + 1;
      I.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  const o = new T.Mesh(
    g,
    new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: { ...S, ...U },
      vertexShader: 'varying vec3 w,nn;void main(){w=position;nn=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec3 w,nn;uniform vec3 lit,dark,rock,sd,belt;uniform vec4 k;' +
        DECL +
        HAZE +
        `void main(){vec3 n=normalize(nn);n*=sign(n.y);float t=texture2D(uWarp,w.xz*.013).b,t2=texture2D(uWarp,vec2(w.x+w.z,w.y*2.)*.021).b;
        n=normalize(n+vec3(texture2D(uWarp,w.xz*.031).rg-.5,0.).xzy*1.3);
        float s=smoothstep(-.05,.12,dot(n,normalize(vec3(sd.x,.28,sd.z))));
        vec3 c=mix(dark,lit,s);c=mix(c,rock*(.7+.5*s),smoothstep(.56,.6,1.-n.y+(t2-.5)*.6)*smoothstep(-2.,8.,w.y)*.8);
        // alpenglow: only what still sees the sunken sun, so only high up, and only faces turned to it
        float h=smoothstep(3.,9.,w.y+(t-.5)*7.),f=smoothstep(-.25,.45,dot(n,normalize(vec3(sd.x,.05,sd.z))));
        c=mix(c,mix(vec3(1.,.23,.27),vec3(1.,.42,.33),f),k.x*k.w*h*(.35+.65*f)*.95);
        // through a long lens the peaks fill the sky, so they need their own shape: gullies, bare rock, and cold air at their feet
        if(uLn.y>0.){float gl=texture2D(uWarp,vec2(atan(w.z,w.x)*11.+w.y*.03,w.y*.028)).b,g2=texture2D(uWarp,vec2(atan(w.z,w.x)*31.-w.y*.05,w.y*.11)).b;
          vec3 m=mix(dark*.62,lit*.86,smoothstep(-.25,.75,dot(n,normalize(vec3(sd.x,.4,sd.z)))));vec3 rk=mix(rock,vec3(dot(rock,vec3(.33))),.55)*(.38+.55*g2);m*=.86+.3*g2;m=mix(m,rk,smoothstep(.47,.56,gl*.5+g2*.3+(1.-n.y)*.34)*.9*mix(1.,smoothstep(1.,11.,w.y),uOne));
          m=mix(m,c,k.x*.6);m=mix(m,uHc*.86,smoothstep(16.,-3.,w.y)*mix(.55,.8,uOne));c=mix(c,m,uLn.y);}
        gl_FragColor=vec4(hazed(c,w-cameraPosition)*1.,1.);
        #include <colorspace_fragment>
        }`,
    }),
  );
  scene.add((peaks = o));
  pieces(o, g.index, (x, y, z) => Math.floor(((Math.atan2(z, x) / Math.PI + 1) / 2) * 9.999)); // the ring in ten, so what is behind you is not drawn
}
// Each time of day as plain numbers, so any two can be mixed
const FULL = {};
for (const id in TIMES) {
  const p = (FULL[id] = { ...TIMES[id] });
  p.sun = new T.Vector3(...p.sun).normalize();
  p.sd = id === 'dusk' ? new T.Vector3(-0.86, 0.2, 0.3).normalize() : id === 'alpen' ? new T.Vector3(-0.86, 0.02, 0.5).normalize() : p.sun.clone();
  for (const n in p) if (typeof p[n] === 'string') p[n] = C(p[n]);
}
const mix = (a, b, k) => {
  const o = {};
  for (const n in b) {
    const x = a[n],
      y = b[n];
    o[n] = typeof y === 'number' ? x + (y - x) * k : Array.isArray(y) ? y.map((v, i) => x[i] + (v - x[i]) * k) : x.clone().lerp(y, k);
  }
  o.sun.normalize();
  o.sd.normalize();
  return o;
};
export let now = FULL.day;
let from = FULL.day,
  to = FULL.day;
export const aimTime = (id, start = now) => {
  from = start;
  to = FULL[id];
};
// In a storm the mist takes the color of the sky, so whatever fades into it goes grey the way the sky does, and not pink or purple
const grey = new T.Color();
export function stormAir(k) {
  uGale.value = k > 0 ? 1 : 0;
  const h = now.hor,
    l = (h.r + h.g + h.b) * 0.33;
  grey.setRGB((h.r + (l - h.r) * 0.7) * 0.93, (h.g + (l - h.g) * 0.7) * 0.93, (h.b + (l - h.b) * 0.7) * 0.93, T.LinearSRGBColorSpace);
  for (const [o, c] of [[U.uHc, now.cool], [U.uHw, now.warm]]) Object.assign(o.value, { x: c.r + (grey.r - c.r) * k * 0.92, y: c.g + (grey.g - c.g) * k * 0.92, z: c.b + (grey.b - c.b) * k * 0.92 });
}
// k from 0 to 1: how far from the last time of day to the next
export function setTime(k, sun) {
  const p = (now = k >= 1 ? to : mix(from, to, k));
  sun.color.copy(p.c);
  sun.intensity = p.i;
  sun.dir = p.sun;
  S.sd.value.copy(p.sd);
  for (const n of ['zen', 'mid', 'hor', 'belt', 'lit', 'dark', 'rock']) S[n].value.copy(p[n]);
  S.sunC.value.copy(p.c);
  S.k.value.x = p.glow;
  S.k.value.y = p.star;
  const w = (o, q) => Object.assign(o.value, { x: q.r, y: q.g, z: q.b });
  w(U.uHc, p.cool);
  w(U.uHw, p.warm);
  U.uHz.value.x = p.haze;
  Object.assign(U.uSd.value, { x: p.sd.x, y: p.sd.y, z: p.sd.z });
  const q = 0.205 * Math.min(2.2, (p.i / 3.6) ** -0.4);
  Object.assign(U.uLkK.value, { x: q, y: q, z: q });
  Object.assign(U.uLkS.value, { x: p.s[0], y: p.s[1], z: p.s[2] });
  Object.assign(U.uLkL.value, { x: p.l[0], y: p.l[1], z: p.l[2] });
}

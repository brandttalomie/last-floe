// What the game's files expect from js/world.js, and the pieces everything in Testburg shares: the scene, the shape of the
// ground, the marks left on it, and loose particles.
import * as T from 'three';
import { bump, U } from './look.js';
import { setHome } from './game/batch.js';
import { ground as lie, point, onLake, inLab, plot, LAB, yard } from './island.js';
import { below, height } from './deeprun.js';
export const scene = new T.Scene(),
  deck = new T.Group(),
  cam = new T.PerspectiveCamera(48, 1, 0.05, 400);
scene.add(deck);
setHome(deck);
scene.fog = new T.Fog('#ffffff', 1, 2);
export const view = { dust: null };
export const snowM = new T.MeshStandardMaterial({ color: '#f1f7fc', roughness: 0.92 });
export const edgeAt = () => 99,
  ripple = () => {},
  spray = () => {},
  splash = () => {};
export const SEA = -0.38;
const sm = (a, b, x) => {
  x = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
export const shoreX = z => 8.2 + 0.9 * Math.sin(z * 0.45 + 1) + 0.5 * Math.sin(z * 1.1) + point(z);
// Inside the card house: a space of its own, far from the island. You are there when x says so, and nothing else has to be told
export const INN = { x: 300, z: -23.5, from: 200 };
export const within = x => x > INN.from;
// its floor: level, with two steps down to the card table
const pit = d => (d < 3.85 ? -0.3 : d < 4.3 ? -0.15 : 0);
// The ground. Flat where penguins stand, drifts behind the town, and a shelf that drops away under the sea.
export function hAt(x, z) {
  if (below(x)) return height(x, z); // the Deep Run, a space of its own
  if (x > INN.from) return pit(Math.hypot(x - INN.x - 12, z - INN.z));
  const out = sm(6.5, 13, Math.hypot(x * 0.95 + 1, z)),
    d = x - shoreX(z);
  let y = out * (bump(x / 34, z / 34) - 0.42) * 3.4 + sm(12, 30, Math.hypot(x, z)) * 1.6;
  y = y * (1 - sm(-3.5, 0, d)) - sm(-0.6, 1.1, d) * 0.75 - sm(0.6, 9, d) * 2.4;
  return yard(x, z, lie(x, z, y, d));
}
// What feet stand on: the ground, or the boards laid over it, such as a dock. lands.js says where there are any
export const over = { f: null };
export const standAt = (x, z) => hAt(x, z) + (over.f ? over.f(x, z) : 0);
// The frozen pond in the street. No grip on it, and no tracks
export const POND = { x: 0.2, z: 2.95, a: 2.5, b: 1.2, on: 1 };
export const onIce = (x, z) =>
  (POND.on && ((x - POND.x) / POND.a) ** 2 + ((z - POND.z) / POND.b) ** 2 < 0.92) || (x > shoreX(z) - 1.1 && x < shoreX(z) + 0.2) ||
  onLake(x, z) ||
  (inLab(x, z) && plot.onIce(x - LAB.x, z - LAB.z));
export const norm = (x, z, v = new T.Vector3()) => v.set(hAt(x - 0.1, z) - hAt(x + 0.1, z), 0.2, hAt(x, z - 0.1) - hAt(x, z + 0.1)).normalize();
// ---- particles ----------------------------------------------------------------------------------------------------------
const NP = 1400,
  pp = new Float32Array(NP * 3),
  pc = new Float32Array(NP * 3),
  pa = new Float32Array(NP * 2),
  pv = Array.from({ length: NP }, () => null);
let pi = 0;
// Every puff is cut out along its own outline, with eight corners, instead of being a square that is mostly nothing. What costs a phone is
// every dot it has to work out, seen or not, and see-through things pile up a dozen deep. Eight triangles are nothing next to that
const pg = new T.InstancedBufferGeometry(),
  each = (a, n) => new T.InstancedBufferAttribute(a, n).setUsage(T.DynamicDrawUsage);
pg.setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: 8 }, (_, i) => [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4), i]).concat([[0, 0, 8]]).flat(), 3)); // and one in the middle
pg.setIndex(Array.from({ length: 8 }, (_, i) => [8, i, (i + 1) % 8]).flat());
pg.instanceCount = NP;
pg.setAttribute('at', each(pp, 3));
pg.setAttribute('c', each(pc, 3));
pg.setAttribute('k', each(pa, 2));
export const uPt = { value: 600 },
  uShape = { value: 1 }, // 1: drawn shapes, 0: plain dots
  uAsp = { value: 1 },
  uLean = { value: new T.Vector2(1, 1.5) }; // 1: smoke and fire skip what cannot be seen; how near the lens they have thinned out to nothing, in metres
const pq = new Float32Array(NP * 4),
  pw = new Float32Array(NP * 3);
pg.setAttribute('q', each(pq, 4)); // kind (0 snow, 1 smoke, 2 fire, 3 feather, 4 blood), seed, how old, turn
pg.setAttribute('v', each(pw, 3));
// The ragged edge of smoke and fire comes from a picture of noise. There are 64 of them, and for each it is known beforehand how far out
// the noise can push the edge in each of eight directions: o0 and o1 hold those eight, and the corners stand just outside
const SEEDS = 64,
  OUT = new Float32Array(SEEDS * 8),
  po = [new Float32Array(NP * 4), new Float32Array(NP * 4)],
  oa = po.map(a => each(a, 4));
pg.setAttribute('o0', oa[0]);
pg.setAttribute('o1', oa[1]);
for (let s = 0; s < SEEDS; s++)
  for (let j = 0; j < 8; j++) {
    let most = 0;
    for (let a = -4; a <= 4; a++)
      for (let r = 0.1; r <= 1.2; r += 0.1) {
        const w = ((j + a / 4) * Math.PI) / 4,
          x = Math.cos(w) * r,
          y = Math.sin(w) * r,
          n = bump(x * 0.17 + s / SEEDS, y * 0.17 + s / SEEDS) * 1.027 - 0.47;
        for (const old of [0, 0.5, 1]) {
          const o = (s / SEEDS) * 1.7 + old * 0.06,
            e = n * 1.5 + (bump(x * 0.4 + o, y * 0.4 + o) * 1.027 - 0.47) * 0.7;
          if (r + e < 0.8) most = Math.max(most, -e);
        }
      }
    OUT[s * 8 + j] = Math.min(0.55, most);
  }
const pts = new T.Mesh(
  pg,
  new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { sh: uShape, asp: uAsp, uWarp: U.uWarp, ln: uLean },
    side: T.DoubleSide,
    vertexShader: `attribute vec2 k;attribute vec3 at,c,v;attribute vec4 q,o0,o1;varying vec3 vc;varying float a,kd,sd,ag;varying vec2 r,pt;varying float st;uniform float sh,asp;uniform vec2 ln;
      void main(){a=k.y;gl_Position=vec4(2.,2.,2.,1.);if(a<=0.)return; // gone: nothing at all is drawn, not even an invisible square
      vc=c;kd=q.x*sh;sd=q.y;ag=q.z;vec4 m=modelViewMatrix*vec4(at,1.);
      float an=q.w;st=0.;if(kd>3.5){vec4 o=projectionMatrix*m,n=projectionMatrix*(modelViewMatrix*vec4(at+v*.03,1.));vec2 d=n.xy/n.w-o.xy/o.w;d.x*=asp;an=atan(d.y,d.x);st=clamp(length(v)*.13,0.,1.);}
      r=vec2(cos(an),sin(an));vec2 e=position.xy;int i=int(position.z+.5);
      if(i>7)pt=vec2(0.);
      else if(kd<.5)pt=e*1.062;
      else{
        if(kd<2.5){float R=kd>1.5?.78-.62*ag*ag:.76-.5*ag*ag*ag;e*=(R+(i<4?o0[i]:o1[i-4])+.02)*1.082;}
        else if(kd<3.5)e=i==0?vec2(.94,-.02):i==1?vec2(.5,.35):i==2?vec2(-.5,.35):i==3?vec2(-1.,-.06):i==4?vec2(-1.,-.22):i==5?vec2(-.5,-.3):i==6?vec2(.5,-.3):vec2(.94,-.22);
        else{float L=.25+.62*st,R=.42-.12*st,x=.22*st,u=i<4?1.:-1.;int g=i<4?i:7-i;e=g==0?vec2(x+R+.03,R*.5):g==1?vec2(x+R*.6,R+.04):g==2?vec2(x-.02,R+.04):vec2(x-R-L-.03,.06);e.y*=u;}
        pt=vec2(e.x*r.x-e.y*r.y,e.y*r.x+e.x*r.y);}
      float h=k.x*(kd>3.5?1.5+st*1.3:kd>2.5?2.3:kd>.5?1.5:1.)*.5;h=min(h,-m.z*.915/projectionMatrix[1][1]);
      // one that drifts into the lens would cover the whole screen for nothing but a blur, a dozen layers deep: it thins out first
      if(ln.x>.5&&kd>.5&&kd<2.5){float nr=smoothstep(ln.y,ln.y*2.,-m.z);a*=nr;if(nr<.02)return;}
      m.xy+=pt*h;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying float a,kd,sd,ag;varying vec3 vc;varying vec2 r,pt;varying float st;uniform sampler2D uWarp;
      void main(){vec2 p=pt;vec3 c=vc;float al;
      if(kd<.5){float d=length(p)*.5;al=a*smoothstep(.5,.3,d);c*=1.08-.5*smoothstep(0.,.7,.5-p.y*.5);}
      else if(kd<2.5){float R=kd>1.5?.78-.62*ag*ag:.76-.5*ag*ag*ag;// smoke and fire: a curled edge that eats inwards as it ages, lit from above in two flat tones
        vec2 q=vec2(p.x*r.x+p.y*r.y,p.y*r.x-p.x*r.y);float n=texture2D(uWarp,q*.17+sd).b-.47,m=texture2D(uWarp,q*.4+sd*1.7+ag*.06).b-.47,e=length(p)+(n*1.5+m*.7);
        al=smoothstep(R,R-.07,e)*min(1.,a*1.35);
        float l=dot(p,vec2(-.35,.8))+(n*1.7+m)*1.1;
        if(kd>1.5){float h=e+ag*.35;c=mix(vec3(1.,.93,.55),c,smoothstep(.12,.2,h));c=mix(c,c*vec3(.86,.5,.35),smoothstep(R-.2,R-.14,e));al=smoothstep(R,R-.07,e)*smoothstep(1.,.8,ag);}
        else{c*=mix(.66,1.12,smoothstep(-.12,-.04,l));c=mix(c,c*1.14,smoothstep(.34,.4,l));}}
      else if(kd<3.5){ // a feather: curved vane, nicks in the edge, pale quill
        vec2 q=vec2(p.x*r.x+p.y*r.y,p.y*r.x-p.x*r.y);q.y+=q.x*q.x*.22-.08;float w=.24*sqrt(max(0.,1.-q.x*q.x*1.25))*(.72+.28*q.x),nk=step(.93,fract(q.x*2.6+sd*3.+abs(q.y)*2.))*.55;
        float ed=abs(q.y)-w*(1.-nk);al=smoothstep(.03,-.02,ed);float qu=smoothstep(.03,.012,abs(q.y))*step(-.98,q.x)*step(q.x,.72);al=max(al,qu*step(q.x,.0));
        c*=.8+.28*step(0.,q.y)+.1*sin((q.x+abs(q.y)*.8)*42.);c=mix(c,vec3(.93,.9,.84),qu*.7);al*=min(1.,a*1.5);}
      else{ // blood: a drop that stretches along the way it flies
        vec2 q=vec2(p.x*r.x+p.y*r.y,p.y*r.x-p.x*r.y);float L=.25+.62*st,x=q.x-.22*st,R=.42-.12*st;float w=x>0.?sqrt(max(0.,R*R-x*x)):R*pow(max(0.,1.+x/(R+L)),1.2);
        al=smoothstep(.03,-.03,abs(q.y)-w+.02)*step(-(R+L),x)*step(x,R);c*=.72+.4*smoothstep(-.1,.2,q.y+.1);c=mix(c,vec3(1.,.72,.7),smoothstep(.13,.06,length((q-vec2(.22*st+R*.15,R*.42))*vec2(.7,1.2))));al*=min(1.,a*1.6);}
      gl_FragColor=vec4(c,al);
      #include <colorspace_fragment>
      }`,
  }),
);
pts.frustumCulled = false;
pts.renderOrder = 8;
scene.add(pts);
const SNOWC = new T.Color('#eef6ff');
// How much of the screen one puff of smoke or fire covers. Added up it says how many see-through layers there are to draw, and that is
// what a phone runs out of breath on: past ROOM layers new puffs are thinned out, where they would only have covered one another
export const smog = { room: 1.1, now: 0 };
const share = (x, y, z, size) => {
  const p = W.set(x, y, z).applyMatrix4(cam.matrixWorldInverse),
    d = -p.z,
    m = cam.projectionMatrix.elements;
  if (d < uLean.value.y * 1.1 || Math.abs(p.x * m[0]) > d || Math.abs(p.y * m[5]) > d) return 0;
  const h = Math.min(0.46, (size * 0.75 * m[5]) / d);
  return (h * h) / uAsp.value;
};
const W = new T.Vector3();
export function puff(x, y, z, vx, vy, vz, size, life, col = SNOWC, g = 7, fade = 1, keep = false) {
  if (uLean.value.x && (col.kind === 1 || col.kind === 2)) {
    if (!keep && smog.now > smog.room && Math.random() * smog.now > smog.room * 0.6) return;
    smog.now += share(x, y, z, g < 2 ? size * 1.4 : size); // smoke swells as it goes
  }
  const i = (pi = (pi + 1) % NP);
  pp.set([x, y, z], i * 3);
  pv[i] = [vx, vy, vz, life, life, g, size, fade];
  col.toArray(pc, i * 3);
  const s = (Math.random() * SEEDS) | 0;
  pq.set([col.kind || 0, s / SEEDS, 0, Math.random() * 6.28], i * 4);
  for (let j = 0; j < 4; j++) (po[0][i * 4 + j] = OUT[s * 8 + j]), (po[1][i * 4 + j] = OUT[s * 8 + 4 + j]);
  oa[0].needsUpdate = oa[1].needsUpdate = true;
  pv[i].spin = (Math.random() * 2 - 1) * (col.kind === 3 ? 5 : 0.9);
}
// every puff, feather and drop in the air, gone
export function clearAir() {
  for (let i = 0; i < NP; i++) (pv[i] = null), (pa[i * 2 + 1] = 0);
  pg.attributes.k.needsUpdate = true;
  smog.now = 0;
}
export function puffs(dt, land) {
  smog.now = 0;
  for (let i = 0; i < NP; i++) {
    const v = pv[i];
    if (!v) continue;
    v[3] -= dt;
    const y = pp[i * 3 + 1];
    if (v[3] <= 0) {
      pv[i] = null;
      pa[i * 2 + 1] = 0;
      continue;
    }
    v[1] -= v[5] * dt;
    pp[i * 3] += v[0] * dt;
    pp[i * 3 + 1] += v[1] * dt;
    pp[i * 3 + 2] += v[2] * dt;
    if (v[5] > 4 && v[1] < 0 && y < hAt(pp[i * 3], pp[i * 3 + 2]) + 0.03) {
      land?.(pp[i * 3], pp[i * 3 + 2], v, pc, i);
      pv[i] = null;
      pa[i * 2 + 1] = 0;
      continue;
    }
    const u = v[3] / v[4],
      kind = pq[i * 4];
    if (kind === 3 && v[1] < 0) {
      // feathers do not drop, they rock down from side to side
      v[1] = Math.max(v[1], -0.75);
      const w = v[3] * 4.4 + pq[i * 4 + 1] * 9;
      pp[i * 3] += Math.cos(w) * 0.9 * dt;
      pq[i * 4 + 3] = Math.sin(w) * 0.9 + pq[i * 4 + 1] * 3;
    } else pq[i * 4 + 3] += v.spin * dt;
    v[0] *= kind === 3 ? Math.exp(-2.2 * dt) : 1;
    v[2] *= kind === 3 ? Math.exp(-2.2 * dt) : 1;
    pq[i * 4 + 2] = 1 - u;
    pw.set([v[0], v[1], v[2]], i * 3);
    pa[i * 2] = v[6] * (v[5] < 2 ? 1.7 - 0.7 * u : 0.4 + 0.6 * u);
    pa[i * 2 + 1] = Math.min(1, u * 2.4) * v[7];
    if (kind === 1 || kind === 2) smog.now += share(pp[i * 3], pp[i * 3 + 1], pp[i * 3 + 2], pa[i * 2] * Math.min(1, 1.28 - 0.6 * (1 - u) ** (kind === 2 ? 2 : 3)));
  }
  for (const n of ['at', 'c', 'k', 'q', 'v']) pg.attributes[n].needsUpdate = true;
}
// ---- marks on the ground: drawn once into a picture that lies over the town, so any number of them costs the same -----------
// They follow you about: the picture lies over the ground like a tile that repeats, only the 13 metres round `mid` are shown, and when mid
// moves on, the strip that comes into view is wiped. In the town mid stays where it always was
export const SPAN = 26, // metres of ground the pictures cover
  mid = { value: new T.Vector2() };
const wrap = v => v - SPAN * Math.round(v / SPAN);
export function follow(x, z) {
  const go = (v, m) => (Math.abs(v - m) > 9 ? 2 * Math.round((v - Math.sign(v - m) * 7) / 2) : m),
    home = Math.hypot(x, z) < 9.5,
    a = home ? 0 : go(x, mid.value.x),
    b = home ? 0 : go(z, mid.value.y);
  if (a === mid.value.x && b === mid.value.y) return;
  trails.shift(a - mid.value.x, b - mid.value.y, a, b);
  blood.shift(a - mid.value.x, b - mid.value.y, a, b);
  mid.value.set(a, b);
}
const cam2 = new T.OrthographicCamera(-SPAN / 2, SPAN / 2, SPAN / 2, -SPAN / 2, -1, 1);
function sheet(size, blood) {
  const rt = new T.WebGLRenderTarget(size, size, { depthBuffer: false, generateMipmaps: false, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping }),
    sc = new T.Scene(),
    n = 200,
    g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4),
    B = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4),
    D = new T.InstancedBufferAttribute(new Float32Array(n * 2), 2);
  g.setAttribute('a', A);
  g.setAttribute('b', B);
  g.setAttribute('d', D);
  const m = new T.ShaderMaterial({
    transparent: true,
    depthTest: false,
    side: T.DoubleSide,
    blending: T.CustomBlending,
    blendSrc: T.OneFactor,
    blendDst: T.OneMinusSrcAlphaFactor,
    uniforms: { w: U.uWarp },
    vertexShader:
      'attribute vec4 a,b;attribute vec2 d;varying vec2 p;varying vec4 c;varying vec2 e;void main(){p=position.xy;c=b;e=d;vec2 q=position.xy*vec2(a.z,a.z*d.y);float s=sin(a.w),k=cos(a.w);gl_Position=projectionMatrix*vec4(a.x+q.x*k-q.y*s,-(a.y+q.x*s+q.y*k),0.,1.);}',
    fragmentShader:
      'varying vec2 p;varying vec4 c;varying vec2 e;uniform sampler2D w;void main(){float r=length(p),n=texture2D(w,p*.17+e.x).b-.5,a=e.x<0.?smoothstep(1.,.25,r):smoothstep(.02,-.05,r-.72-n*1.5);a*=c.a;gl_FragColor=vec4(c.rgb*a,a);}',
  });
  const mesh = new T.Mesh(g, m);
  mesh.frustumCulled = false;
  sc.add(mesh);
  g.instanceCount = 0;
  // falling snow: everything marked gets a little fainter
  const fm = new T.ShaderMaterial({ transparent: true, depthTest: false, blending: T.CustomBlending, blendSrc: T.ZeroFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { a: { value: 0 } }, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform float a;void main(){gl_FragColor=vec4(0.,0.,0.,a);}' }),
    fs = new T.Scene(),
    fq = new T.Mesh(new T.PlaneGeometry(2, 2), fm);
  fq.frustumCulled = false;
  fs.add(fq);
  let q = 0,
    fade = 0,
    wipe = true,
    strips = [];
  return {
    t: rt.texture,
    // seed below 0: a soft round dent. Otherwise a ragged splat, a different one for each seed
    add(x, z, r, rot, col, a, seed = -1, long = 1) {
      const H = SPAN / 2;
      if (Math.abs(x - mid.value.x) > H + r || Math.abs(z - mid.value.y) > H + r) return;
      x = wrap(x);
      z = wrap(z);
      // over the edge of the tile it goes on at the other side
      const X = x > H - r ? [x, x - SPAN] : x < r - H ? [x, x + SPAN] : [x],
        Z = z > H - r ? [z, z - SPAN] : z < r - H ? [z, z + SPAN] : [z];
      for (const a1 of X)
        for (const b1 of Z) {
          if (q >= n) return;
          A.setXYZW(q, a1, b1, r, rot);
          B.setXYZW(q, col[0], col[1], col[2], a);
          D.setXY(q++, seed, long);
        }
    },
    shift(dx, dz, x, z) {
      if (Math.abs(dx) >= SPAN || Math.abs(dz) >= SPAN) return void this.clear();
      const H = SPAN / 2;
      if (dx) strips.push([dx > 0 ? x + H - dx : x - H, Math.abs(dx), 0]);
      if (dz) strips.push([dz > 0 ? z + H - dz : z - H, Math.abs(dz), 1]);
    },
    fade(k) {
      fade += k;
    },
    clear() {
      q = 0; // and whatever was still waiting to be drawn
      wipe = true;
    },
    draw(R) {
      if (!q && !wipe && !strips.length && fade < 0.035) return;
      g.instanceCount = q;
      A.needsUpdate = B.needsUpdate = D.needsUpdate = true;
      const ac = R.autoClear,
        old = R.getRenderTarget();
      R.autoClear = false;
      R.setRenderTarget(rt);
      if (wipe) {
        R.setClearColor(0, 0);
        R.clear();
      }
      for (const [at, wide, down] of wipe ? [] : strips) {
        // z runs down the ground and up the picture
        const px = v => Math.round((((((v + SPAN / 2) % SPAN) + SPAN) % SPAN) / SPAN) * size),
          a = px(down ? -at - wide : at),
          w = Math.ceil((wide / SPAN) * size) + 1;
        R.setClearColor(0, 0);
        rt.scissorTest = true;
        for (const o of [a, a - size]) {
          const lo = Math.max(0, o),
            hi = Math.min(size, o + w);
          if (hi <= lo) continue;
          down ? rt.scissor.set(0, lo, size, hi - lo) : rt.scissor.set(lo, 0, hi - lo, size);
          R.setRenderTarget(rt);
          R.clear();
        }
        rt.scissorTest = false;
        R.setRenderTarget(rt);
      }
      strips.length = 0;
      if (fade >= 0.035) (fm.uniforms.a.value = Math.min(1, fade)), R.render(fs, cam2), (fade = 0);
      if (q) R.render(sc, cam2);
      R.setRenderTarget(old);
      R.autoClear = ac;
      wipe = false;
      q = 0;
    },
  };
}
export const trails = sheet(1024),
  blood = sheet(1024);

// The camera as a real one: an 85 mm lens, muted film, and light and surfaces like a photograph. Three switches: lens, film, real.
// Everything is kept in this file. It adds to the shader pieces look.js has already set up, and to nothing else.
import * as T from 'three';
import { U, inkM } from './look.js';
import { hAt } from './world.js';
import { mats } from './town.js';
import { peaks } from './sky.js';
const { max, min, tan, atan, exp, PI } = Math,
  C = T.ShaderChunk;
// A full frame picture is 36 x 24 mm. Held sideways the short edge is the height, held upright the long one is
const MM = 85,
  FOV = tall => 2 * atan((tall ? 18 : 12) / MM);
const uLn = U.uLn;
// If look.js changes under this file, say so while building the page, not with a picture that is quietly wrong
const swap = (n, a, b) => {
  if (!C[n].includes(a)) throw new Error(`lens.js: ${n} in look.js has changed, look for "${a.slice(0, 50)}"`);
  C[n] = C[n].replace(a, b);
};
swap('map_fragment', 'texture2D( map, vMapUv, 3.5 )', 'texture2D( map, vMapUv, mix(3.5, .3, uLn.y) )'); // the feathers in the skin picture, sharp
C.normal_fragment_maps = C.normal_fragment_maps.replace('mix(.14, .42, uF1.x)', 'mix(mix(.14, .42, uF1.x), .85, uLn.y)');
swap('color_fragment', '- .5) * .7) * uF1.w * SNOWCAP', '- .5) * mix(.7, .3, uLn.y)) * uF1.w * SNOWCAP'); // snow lies on top, not in smears down the side
// light falls off smoothly round a shape instead of in two painted steps, and colors are what they are
swap('lights_fragment_end', '#endif\n  }\n  kD = ', '#ifndef GROUND\n    kB = mix(kB, kS * smoothstep(-.05, 1., kN), uLn.y);\n#endif\n#endif\n  }\n  kD = ');
swap('lights_fragment_end', 'kD, 1.3)', 'kD, mix(1.3, 1.04, uLn.y))');
swap('lights_fragment_end', 'reflectedLight.directSpecular = kC * .045', 'vec3 kSp = reflectedLight.directSpecular * .3 * uLn.y; reflectedLight.directSpecular = kSp + (1. - uLn.y) * kC * .045');
C.opaque_fragment = '#ifdef STANDARD\n outgoingLight *= uLn.z;\n#endif\n' + C.opaque_fragment;
// ---- surfaces: measured on the thing itself, so the grain goes along when a crate flies ---------------------------------
C.normal_pars_vertex += '\n#ifdef GRAIN\n varying vec3 vGP, vGN; varying float vGZ;\n#endif';
C.beginnormal_vertex += '\n#ifdef GRAIN\n vGP = position; vGN = normal; { vec4 gO = vec4(0., 0., 0., 1.);\n#ifdef USE_INSTANCING\n gO = instanceMatrix * gO;\n#endif\n vGZ = -(modelViewMatrix * gO).z; }\n#endif';
C.normal_pars_fragment += '\n#ifdef GRAIN\n varying vec3 vGP, vGN; varying float vGZ;\n#endif';
C.color_fragment =
  C.color_fragment.replace(
    '#ifdef STANDARD',
    `#ifdef GRAIN
  if (uLn.y > 0.) {
    vec3 gn = abs(normalize(vGN)), gc = diffuseColor.rgb;
#if GRAIN == 1
    // wood: long fibres, darker rings, a knot here and there
    vec2 gq = gn.x > gn.z && gn.x > gn.y ? vGP.zy : gn.y > gn.z ? vGP.xz : vGP.xy; float gr = floor(gq.y / .3 + .02) * .37;
    float g1 = texture2D(uWarp, vec2(gq.x * .11 + gr, gq.y * 1.3)).b, g2 = texture2D(uWarp, vec2(gq.x * .55 + gr, gq.y * 7.)).b, kn = texture2D(uWarp, gq * vec2(.34, .8) + gr).b;
    float ring = abs(fract(g1 * 7. + kn * 1.5) - .5) * 2.;
    gc *= .62 + .34 * smoothstep(.0, .55, ring) + .5 * (g2 - .3); gc *= 1. - .5 * smoothstep(.66, .74, kn); gc = mix(gc, vec3(dot(gc, vec3(.33))), .14);
#elif GRAIN == 2
    // rock: layers, grit and cracks
    float g1 = texture2D(uWarp, vGP.xz * .16 + vGP.y * .1).b, g2 = texture2D(uWarp, vec2(vGP.x + vGP.z, vGP.y * 2.6 + g1) * .3).b, g3 = texture2D(uWarp, vGP.xy * 1.1 + vGP.z * .7).b, ck = abs(texture2D(uWarp, (vGP.xy + vGP.zz * .6) * .23).b - .47);
    gc *= .55 + .55 * g2 + .55 * (g3 - .3); gc *= .5 + .5 * smoothstep(.0, .022, ck); gc = mix(gc, gc * vec3(1.1, 1., .88), smoothstep(.4, .6, g1));
#elif GRAIN == 3
    // needles: fine dark strokes running down each tier
    float ga = atan(vGP.z, vGP.x), g1 = texture2D(uWarp, vec2(ga * 2.2, vGP.y * .5)).b, g2 = texture2D(uWarp, vec2(ga * 6., vGP.y * .9 + .4)).b;
    gc *= .5 + .55 * g1 + .6 * (g2 - .25);
#elif GRAIN == 5
    // pressed snow: soft hollows, and a little blue in them
    float g1 = texture2D(uWarp, vGP.xz * .7 + vGP.y * .5).b, g2 = texture2D(uWarp, vGP.xy * 2.3 + vGP.z).b;
    gc *= mix(vec3(.86, .92, 1.), vec3(1.02), smoothstep(.3, .62, g1 * .7 + g2 * .3));
#elif GRAIN == 6
    // paint on metal: worn patches and fine scratches
    float g1 = texture2D(uWarp, vGP.xy * .6 + vGP.z * .5).b, g2 = texture2D(uWarp, vec2(vGP.x + vGP.z, vGP.y * 6.) * .8).b;
    gc *= .84 + .2 * g1 + .16 * (g2 - .3); gc = mix(gc, vec3(dot(gc, vec3(.33))) * .8, .55 * smoothstep(.62, .72, g1));
#else
    float g1 = texture2D(uWarp, vGP.xz * .5 + vGP.y * .7).b, g2 = texture2D(uWarp, vGP.xy * 1.7 + vGP.z).b;
    gc *= .78 + .3 * g1 + .22 * (g2 - .3);
#endif
    diffuseColor.rgb = mix(diffuseColor.rgb, gc, uLn.y);
  }
#if GRAIN == 3
  // a tree standing between the lens and the town thins out instead of filling the picture
  if (uLn.w > 0. && vGZ < uLn.w + 1.79 && smoothstep(uLn.w + .6, uLn.w + 1.8, vGZ) < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) + .004) discard;
#endif
#endif
#ifdef STANDARD`,
  );
export const grain = (m, n) => ((m.defines = { ...m.defines, GRAIN: n }), m);
grain(mats.wood, 1);
grain(mats.log, 1);
grain(mats.roof, 4);
grain(mats.log, 1);
grain(mats.roof, 4);
grain(mats.rock, 2);
grain(mats.tree, 3);
grain(mats.plain, 4);
grain(mats.pack, 5);
grain(mats.metal, 6);
// ---- where the camera stands -----------------------------------------------------------------------------------------------
// The game still works out the view it always had. This then steps back along the same line and narrows the view to match, so
// whatever is being looked at keeps its size, a tap still means the same thing, and the mountains come up close behind it.
export const lens = { k: 0, skip: 0, d: 10, wall: 99, focus: 10, blur: 0, eye: new T.Vector3() };
const back = new T.Vector3(),
  low = new T.Vector3();
// How low the camera may go: a long lens is used from low down, so the skyline stays in the picture, but never so low that a
// drift hides the feet of whoever stands in front
let rise = 0;
export function lean(el, x, z, az, far, dt) {
  if (!lens.k) return (rise = 0), el;
  const low1 = el * (1 - 0.55 * max(0, 1 - el / 0.7)),
    sx = Math.sin(az),
    sz = Math.cos(az),
    y0 = hAt(x + sx * 3, z + sz * 3) + 0.02;
  let need = 0;
  for (let s = 5; s < far; s += 1) need = max(need, atan((hAt(x + sx * s, z + sz * s) + 0.12 - y0) / (s - 3)));
  need = min(need, 0.5);
  rise += (need - rise) * (dt > 0 && rise ? 1 - exp(-5 * dt) : 1);
  return el + (max(low1, rise) - el) * lens.k;
}
export function off(cam) {
  lens.k = lens.skip = lens.blur = uLn.value.x = uLn.value.w = 0;
  peaks.scale.set(1, 1, 1);
  lens.eye.copy(cam.position);
  if (cam.near !== 0.05) cam.near = 0.05;
}
export function stand(cam, d, want, dt, tall, hit) {
  lens.eye.copy(cam.position);
  if (d) lens.d = d;
  lens.k += (want - lens.k) * (dt > 0 ? 1 - exp(-6 * dt) : 1);
  if (Math.abs(want - lens.k) < 0.004) lens.k = want;
  if (!lens.k) return off(cam);
  const D = lens.d,
    half = tan((cam.fov * PI) / 360),
    full = min(44, (D * half) / tan(FOV(tall) / 2)) - D;
  peaks.scale.set(1 + 0.65 * lens.k, 1 - 0.42 * lens.k, 1 + 0.65 * lens.k);
  back.set(0, 0, 1).applyQuaternion(cam.quaternion);
  // a wall behind the camera stops it there, and the view stays a little wider instead
  const w = hit ? hit(lens.eye, back, full) : 99;
  lens.wall = w < lens.wall ? w : lens.wall + (w - lens.wall) * min(1, dt * 2.5);
  const s = (lens.skip = max(0, min(full, lens.wall)) * lens.k);
  cam.position.addScaledVector(back, s);
  cam.fov = (atan((half * D) / (D + s)) * 360) / PI;
  // nothing nearer than the first snow in the picture has to be drawn: that takes hills and branches out of the way
  const o = cam.view?.enabled ? cam.view.offsetY / cam.view.fullHeight : 0, // a panel over part of the screen slides the picture up
    a = atan(tan((cam.fov * PI) / 360) * (1 + 2 * max(0, o)));
  low.set(0, -Math.sin(a), -Math.cos(a)).applyQuaternion(cam.quaternion);
  let q = D + s;
  for (; q > 1; q -= 0.5) if (cam.position.y + low.y * q > hAt(cam.position.x + low.x * q, cam.position.z + low.z * q)) break;
  cam.near = max(0.05, min(s, q * Math.cos(a) * 0.86));
  uLn.value.x = s;
  uLn.value.w = s * 0.98;
  lens.focus = D + s;
  lens.blur = lens.k * (0.008 + 0.012 * max(0, min(1, (9 - D) / 6))); // closer subject, softer background, as with a real lens
}
// ---- developing the picture ----------------------------------------------------------------------------------------------
const quad = f =>
  new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { tC: { value: null }, tD: { value: null }, tB: { value: null }, tG: { value: null }, fin: { value: 0 }, near: { value: 1 }, px: { value: new T.Vector2() }, cam: { value: new T.Vector4() }, len: { value: new T.Vector4() }, film: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:
      `precision highp float;varying vec2 u;uniform sampler2D tC,tB,tG;uniform highp sampler2D tD;uniform vec2 px;uniform vec4 cam,len;uniform float film,t,fin,near;
      // cam: near, far, tan of half the view, wide by high. len: focus, blur, contact shade, height in pixels
      float dist(vec2 p){float z=texture2D(tD,p).r;return cam.x*cam.y/(cam.y-z*(cam.y-cam.x));}
      float coc(float z){return min(max(abs(1.-len.x/z)-.1,0.)*len.y,.016)*(z<len.x?near:1.);}
      ` + f,
  });
// half size: the soft background, and in alpha the shade where things meet
const softM = quad(`void main(){float z=dist(u),r=coc(z);vec3 c=texture2D(tC,u).rgb;float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
  if(r*len.w>.7){vec4 s=vec4(c*c,1.);for(int i=1;i<20;i++){float a=float(i)*2.39996+n*.35,q=sqrt(float(i)/19.);vec2 o=vec2(cos(a)/cam.w,sin(a))*q*r;vec2 p=u+o;float zz=dist(p),rr=coc(zz);
    float w=max(step(z*.97,zz),0.)*smoothstep(q*r*.5,q*r,rr+.0004);vec3 g=texture2D(tC,p).rgb;w*=1.+3.*smoothstep(.75,1.,max(g.r,max(g.g,g.b)));s+=vec4(g*g,1.)*w;}c=sqrt(s.rgb/s.a);}
  // whole pixels only, so a point and its opposite are truly opposite: otherwise flat snow gets stripes
  vec2 sz=vec2(textureSize(tD,0)),u0=(floor(u*sz)+.5)/sz;float ao=0.;if(len.z>0.&&z<max(len.x*2.2,16.)){z=dist(u0);for(int i=0;i<5;i++){float a=n+float(i)*2.39996,q=(float(i)+.7)/5.;float R=.42*q;vec2 o=vec2(cos(a)/cam.w,sin(a))*R/(z*cam.z*2.);o=floor(o*sz+.5)/sz;
    float z1=dist(u0+o),z2=dist(u0-o),d1=z-z1,d2=z-z2;float h=(1./z1+1./z2-2./z)*z*z/R;ao+=smoothstep(.12,.9,h)*smoothstep(1.6,.5,max(abs(d1),abs(d2)));}ao/=5.;}
  gl_FragColor=vec4(c,1.-ao*len.z);}`);
// an eighth of the size: what shines (fire, lamps, a blast, the sun on ice), then the same spread out. Bright snow is not a lamp
const shineM = quad(`void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 c=texture2D(tC,u+px*(vec2(i%2,i/2)-.5)*2.).rgb;float hot=smoothstep(.3,.62,c.r-c.b)*smoothstep(.9,1.,c.r)*smoothstep(.62,.8,c.g),wh=smoothstep(.965,1.,min(c.r,min(c.g,c.b)));s+=c*c*(hot+wh*.3);}gl_FragColor=vec4(s*.25,1.);}`),
  spreadM = quad(`void main(){vec4 s=vec4(texture2D(tG,u).rgb,1.);for(int i=1;i<17;i++){float a=float(i)*2.39996,q=sqrt(float(i)/16.);vec2 o=vec2(cos(a),sin(a))*q*px*9.;float w=1.-.75*q;s+=vec4(texture2D(tG,u+o).rgb,1.)*w;}gl_FragColor=vec4(s.rgb/s.a,1.);}`);
const showM = quad(`
  // finished: real darks, snow that is bright without being blank, warm light against blue shade
  vec3 finish(vec3 c){float l=dot(c,vec3(.2126,.7152,.0722));vec3 d=max(c-.045,0.)/.955;float m=dot(d,vec3(.2126,.7152,.0722)),n=mix(m,m*m*(3.-2.*m),.62);d*=n/max(m,.001);
    d=mix(vec3(n),d,1.16);d*=mix(vec3(.93,.985,1.075),vec3(.985,1.,1.03),smoothstep(.12,.8,n))*(1.-.06*smoothstep(.6,1.,n));float hi=max(d.r,max(d.g,d.b));d=mix(d,d/max(hi,1.),.9);return mix(c,clamp(d,0.,1.),fin);}
  vec3 grade(vec3 c){c=pow(c,vec3(2.2));float l=dot(c,vec3(.2126,.7152,.0722)),ch=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
    c=mix(vec3(l),c,mix(mix(.82,.62,smoothstep(.05,.6,ch)),1.,smoothstep(.55,.85,c.r-c.b)*smoothstep(.93,1.,c.r))); // the louder a color, the more it is turned down, all but fire
    c=1.-exp(-c*1.5);c*=1.1; // a shoulder: snow keeps its detail
    l=dot(c,vec3(.2126,.7152,.0722));c*=mix(vec3(.92,1.,1.07),vec3(1.02,1.,.965),smoothstep(.03,.75,l));
    c=mix(c,c*c*(3.-2.*c),.5)+vec3(.006,.0075,.0095);return pow(clamp(c,0.,1.),vec3(1./2.2));}
  void main(){float r=coc(dist(u))*len.w;vec2 h=px,h2=px*vec2(1.,-1.);vec4 b=(texture2D(tB,u+h)+texture2D(tB,u-h)+texture2D(tB,u+h2)+texture2D(tB,u-h2))*.25;float ao=b.a;
    vec3 c=mix(texture2D(tC,u).rgb,mix(texture2D(tB,u).rgb,b.rgb,smoothstep(1.5,4.,r)),smoothstep(.7,1.8,r));c*=mix(vec3(1.),mix(vec3(.62,.68,.8),vec3(1.),ao),len.z>0.?1.:0.);
    if(fin>0.){vec3 g=texture2D(tG,u).rgb*fin;c=1.-(1.-c)*(1.-min(sqrt(g+1e-5)*.5*smoothstep(0.,.02,g.r),.8));}
    if(film>0.){c=grade(c);if(fin>0.)c=finish(c);vec2 v=(u-.5)*vec2(min(1.,cam.w),min(1.,1./cam.w));c*=1.-.2*smoothstep(.12,.62,dot(v,v)*1.6);
      vec2 g=gl_FragCoord.xy+fract(t*7.13)*vec2(311.,173.);float n=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453)-.5;c+=n*.026*(1.-.6*dot(c,vec3(.33)));}
    gl_FragColor=vec4(c,1.);}`);
const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1),
  sc = new T.Scene(),
  sheet = new T.Mesh(new T.PlaneGeometry(2, 2), softM);
sheet.frustumCulled = false;
sc.add(sheet);
let big = null,
  half = null,
  tiny = null; // two of them, an eighth of the size
const at = new T.Vector2();
export const use = { film: 0, real: 0, fin: 0 };
export function develop(R, scene, cam, t) {
  if (!use.film && !use.real && !lens.blur) return R.render(scene, cam);
  R.getDrawingBufferSize(at);
  if (!big) {
    big = new T.WebGLRenderTarget(1, 1, { samples: 4, depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType) });
    big.texture.colorSpace = T.SRGBColorSpace;
    big.texture.internalFormat = 'RGBA8'; // plain numbers, not decoded again when they are read
    big.isXRRenderTarget = true; // three.js then writes the very same numbers here as it would to the screen
    half = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
    tiny = [0, 1].map(() => new T.WebGLRenderTarget(1, 1, { depthBuffer: false }));
  }
  if (big.width !== at.x || big.height !== at.y) big.setSize(at.x, at.y), half.setSize(max(1, at.x >> 1), max(1, at.y >> 1)), tiny.forEach(q => q.setSize(max(1, at.x >> 3), max(1, at.y >> 3)));
  R.setRenderTarget(big);
  R.render(scene, cam);
  const n = { ...R.info.render },
    s = R.shadowMap.autoUpdate;
  R.shadowMap.autoUpdate = false;
  const both = lens.blur > 0 || use.real;
  for (const m of [softM, showM]) {
    const q = m.uniforms;
    q.tC.value = big.texture;
    q.tD.value = big.depthTexture;
    q.tB.value = half.texture;
    q.px.value.set(1.5 / half.width, 1.5 / half.height);
    q.cam.value.set(cam.near, cam.far, tan((cam.fov * PI) / 360), cam.aspect);
    q.len.value.set(lens.focus, lens.blur, use.real ? 0.75 : 0, at.y);
    q.film.value = use.film;
    q.near.value = use.fin && !lens.k ? 0.3 : 1; // over the shoulder the snow at your feet stays sharp: a blurred half picture is an empty half picture
    q.t.value = t % 100;
  }
  if (both) {
    sheet.material = softM;
    R.setRenderTarget(half);
    R.render(sc, flat);
  }
  if (use.film && use.fin) {
    for (const [m, to, px] of [[shineM, 0, at], [spreadM, 1, tiny[0]]]) {
      m.uniforms.tC.value = big.texture;
      m.uniforms.tG.value = tiny[0].texture;
      to ? m.uniforms.px.value.set(1 / px.width, 1 / px.height) : m.uniforms.px.value.set(2 / px.x, 2 / px.y);
      sheet.material = m;
      R.setRenderTarget(tiny[to]);
      R.render(sc, flat);
    }
    showM.uniforms.tG.value = tiny[1].texture;
  }
  showM.uniforms.fin.value = use.film ? use.fin : 0;
  sheet.material = showM;
  R.setRenderTarget(null);
  R.render(sc, flat);
  R.shadowMap.autoUpdate = s;
  // the counts people read are the town's, plus these
  const more = (both ? 2 : 1) + (use.film && use.fin ? 2 : 0);
  R.info.render.calls = n.calls + more;
  R.info.render.triangles = n.triangles + more * 2;
}
export function choose(film, real, ink, fin) {
  use.fin = U.uFin.value = fin;
  use.film = film;
  use.real = real;
  uLn.value.y = real;
  uLn.value.z = real ? 0.84 : 1;
  inkM.visible = !!ink;
}

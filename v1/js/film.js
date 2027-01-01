// (Tried out in testburg/src/lens.js.)
// The picture is taken once, and then developed: colours calm down, snow keeps its detail, things get a soft shade where they
// meet, and whatever is far in front of or behind the subject goes out of focus.
import * as T from 'three';
// focus: how far away the subject is. blur: how strong the effect is, 0 for everything sharp
export const lens = { focus: 10, blur: 0 };
// ---- developing the picture ----------------------------------------------------------------------------------------------
const quad = f =>
  new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { tC: { value: null }, tD: { value: null }, tB: { value: null }, px: { value: new T.Vector2() }, cam: { value: new T.Vector4() }, len: { value: new T.Vector4() }, film: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:
      `precision highp float;varying vec2 u;uniform sampler2D tC,tB;uniform highp sampler2D tD;uniform vec2 px;uniform vec4 cam,len;uniform float film,t;
      // cam: near, far, tan of half the view, wide by high. len: focus, blur, contact shade, height in pixels
      float dist(vec2 p){float z=texture2D(tD,p).r;return cam.x*cam.y/(cam.y-z*(cam.y-cam.x));}
      float coc(float z){return min(max(abs(1.-len.x/z)-.1,0.)*len.y,.016);}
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
const showM = quad(`
  vec3 grade(vec3 c){c=pow(c,vec3(2.2));float l=dot(c,vec3(.2126,.7152,.0722)),ch=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
    c=mix(vec3(l),c,mix(mix(.82,.62,smoothstep(.05,.6,ch)),1.,smoothstep(.55,.85,c.r-c.b)*smoothstep(.93,1.,c.r))); // the louder a color, the more it is turned down, all but fire
    c=1.-exp(-c*1.5);c*=1.1; // a shoulder: snow keeps its detail
    l=dot(c,vec3(.2126,.7152,.0722));c*=mix(vec3(.92,1.,1.07),vec3(1.02,1.,.965),smoothstep(.03,.75,l));
    c=mix(c,c*c*(3.-2.*c),.5)+vec3(.006,.0075,.0095);return pow(clamp(c,0.,1.),vec3(1./2.2));}
  void main(){float r=coc(dist(u))*len.w;vec2 h=px,h2=px*vec2(1.,-1.);vec4 b=(texture2D(tB,u+h)+texture2D(tB,u-h)+texture2D(tB,u+h2)+texture2D(tB,u-h2))*.25;float ao=b.a;
    vec3 c=mix(texture2D(tC,u).rgb,mix(texture2D(tB,u).rgb,b.rgb,smoothstep(1.5,4.,r)),smoothstep(.7,1.8,r));c*=mix(vec3(1.),mix(vec3(.62,.68,.8),vec3(1.),ao),len.z>0.?1.:0.);
    if(film>0.){c=grade(c);vec2 v=(u-.5)*vec2(min(1.,cam.w),min(1.,1./cam.w));c*=1.-.2*smoothstep(.12,.62,dot(v,v)*1.6);
      vec2 g=gl_FragCoord.xy+fract(t*7.13)*vec2(311.,173.);float n=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453)-.5;c+=n*.026*(1.-.6*dot(c,vec3(.33)));}
    gl_FragColor=vec4(c,1.);}`);
const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1),
  sc = new T.Scene(),
  sheet = new T.Mesh(new T.PlaneGeometry(2, 2), softM);
sheet.frustumCulled = false;
sc.add(sheet);
let big = null,
  half = null;
const at = new T.Vector2();
export const use = { film: 1, real: 1, soft: true, samples: 2 }; // soft: blur and contact shade, the dear half of it. samples: how smooth edges are
export function develop(R, scene, cam, t) {
  if (!use.film && !use.real && !lens.blur) return R.render(scene, cam);
  R.getDrawingBufferSize(at);
  if (!big) {
    big = new T.WebGLRenderTarget(1, 1, { samples: use.samples, depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType) });
    big.texture.colorSpace = T.SRGBColorSpace;
    big.texture.internalFormat = 'RGBA8'; // plain numbers, not decoded again when they are read
    big.isXRRenderTarget = true; // three.js then writes the very same numbers here as it would to the screen
    half = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  }
  if (big.samples !== use.samples) (big.samples = use.samples), big.dispose();
  if (big.width !== at.x || big.height !== at.y) big.setSize(at.x, at.y), half.setSize(Math.max(1, at.x >> 1), Math.max(1, at.y >> 1));
  R.setRenderTarget(big);
  R.render(scene, cam);
  const n = { ...R.info.render },
    s = R.shadowMap.autoUpdate;
  R.shadowMap.autoUpdate = false;
  const both = use.soft && (lens.blur > 0 || use.real);
  for (const m of [softM, showM]) {
    const q = m.uniforms;
    q.tC.value = big.texture;
    q.tD.value = big.depthTexture;
    q.tB.value = half.texture;
    q.px.value.set(1.5 / half.width, 1.5 / half.height);
    q.cam.value.set(cam.near, cam.far, Math.tan((cam.fov * Math.PI) / 360), cam.aspect);
    q.len.value.set(lens.focus, both ? lens.blur : 0, both && use.real ? 0.75 : 0, at.y);
    q.film.value = use.film;
    q.t.value = t % 100;
  }
  if (both) {
    sheet.material = softM;
    R.setRenderTarget(half);
    R.render(sc, flat);
  }
  sheet.material = showM;
  R.setRenderTarget(null);
  R.render(sc, flat);
  R.shadowMap.autoUpdate = s;
  // the counts people read are the town's, plus these
  R.info.render.calls = n.calls + (both ? 2 : 1);
  R.info.render.triangles = n.triangles + (both ? 4 : 2);
}

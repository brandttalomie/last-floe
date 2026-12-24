var zs=(n,t=null)=>{try{return localStorage.getItem(n)??t}catch{return t}},Os=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},gu=(n,t)=>{try{return JSON.parse(zs(n))||t}catch{return t}},cl=()=>+zs("lf-fish",0)||0,gp=n=>(Os("lf-fish",cl()+Math.max(0,Math.round(n))),cl()),Hw=(()=>{let n=zs("lf-did");return n||Os("lf-did",n=Math.random().toString(36).slice(2,12)),n})();var Mp=()=>gu("lf-record",{}),Sx=[["first","First waddle","Finish any game",n=>Bs(n,"p")>=1],["win","Top bird","Win any game",n=>Bs(n,"w")>=1],["five","All-rounder","Play all five room games",n=>["slide","cards","dash","party","brawl"].every(t=>n[t]?.p)],["ten","Regular","Finish 10 games",n=>Bs(n,"p")>=10],["fifty","Part of the ice","Finish 50 games",n=>Bs(n,"p")>=50],["w10","Show-off","Win 10 games",n=>Bs(n,"w")>=10],["w25","Emperor","Win 25 games",n=>Bs(n,"w")>=25],["slide","Cold shoulder","Win 5 at Penguin Slide",n=>(n.slide?.w||0)>=5],["cards","Card shark","Win 5 at Crazy Eights",n=>(n.cards?.w||0)>=5],["dash","Downhill all the way","Win 3 cups in Downhill Dash",n=>(n.dash?.w||0)>=3],["party","Life of the party","Win 3 at Penguin Party",n=>(n.party?.w||0)>=3],["games","Last bird standing","Win The Flipper Games",n=>(n.brawl?.g||0)>=1],["kos","Snow problem","50 knockouts in Snowbrawl",n=>(n.brawl?.k||0)>=50],["friends","Better together","Finish 10 games with friends",n=>Bs(n,"f")>=10]],Bs=(n,t)=>Object.values(n).reduce((e,i)=>e+(i?.[t]||0),0),xp=()=>Sx.filter(n=>n[3](Mp())),vp=[["p2","Finish 2 games",2,()=>1],["p4","Finish 4 games",4,()=>1],["w1","Win a game",1,n=>+n.won],["w2","Win 2 games",2,n=>+n.won],["f1","Finish a game with a friend",1,n=>+!!n.friends],["slide","Finish a Penguin Slide",1,n=>+(n.game==="slide")],["cards","Finish a Crazy Eights",1,n=>+(n.game==="cards")],["dash","Finish a Downhill Dash cup",1,n=>+(n.game==="dash")],["party","Finish a Penguin Party",1,n=>+(n.game==="party")],["brawl","Finish a Snowbrawl",1,n=>+(n.game==="brawl")],["ko","Get 5 knockouts",5,n=>n.kos||0]],yp=40,bp=()=>{let n=new Date;return n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate()};function wx(){let n=bp(),t=gu("lf-day",{}),e=n;t.d!==n&&Os("lf-day",JSON.stringify(t={d:n,n:{}}));let i=o=>(e=e*48271%2147483647)%o,s=vp.slice(),r=[];for(i(9);r.length<3;){let o=s.splice(i(s.length),1)[0];r.some(a=>a[0][0]===o[0][0])||r.push(o)}return r.map(([o,a,c])=>({id:o,text:a,goal:c,n:Math.min(c,t.n[o]||0)}))}function Sp(n){let t=xp().map(a=>a[0]),e=Mp(),i=e[n.game]||={p:0,w:0},s=[];i.p++,n.won&&i.w++,n.friends&&(i.f=(i.f||0)+1),n.kos&&(i.k=(i.k||0)+n.kos),n.won&&n.games&&(i.g=(i.g||0)+1),Os("lf-record",JSON.stringify(e)),n.won&&Os("lf-wins",(+zs("lf-wins",0)||0)+1);let r=wx(),o=gu("lf-day",{d:bp(),n:{}});for(let a of r)a.n>=a.goal||(o.n[a.id]=(o.n[a.id]||0)+vp.find(c=>c[0]===a.id)[3](n),o.n[a.id]>=a.goal&&(gp(yp),s.push(`Challenge done: ${a.text}. +${yp} fish`)));Os("lf-day",JSON.stringify(o)),n.fish&&gp(n.fish);for(let a of xp())t.includes(a[0])||s.unshift(`Trophy: ${a[1]}`);return s}var hs=null,mu=!1;async function xu(n){mu=n;try{n&&!hs&&!document.hidden?(hs=await navigator.wakeLock?.request("screen"),hs?.addEventListener("release",()=>hs=null),mu||hs?.release()):!n&&hs&&hs.release()}catch{hs=null}}document.addEventListener("visibilitychange",()=>{!document.hidden&&mu&&xu(!0)});var _p=["Frosty","Waddle","Noodle","Pickles","Captain","Turbo","Snowball","Gumbo","Dizzy","Pudding","Zippy","Mango"],Tx=()=>!!(zs("lf-nick")||"").trim();function wp(n){if(Tx())return n();let t=document.createElement("form"),e=_p[Math.random()*_p.length|0];t.id="ask",t.innerHTML='<style>#ask{position:fixed;inset:0;z-index:30;background:rgba(3,20,30,.6);display:grid;place-content:start center;grid-template-columns:minmax(0,380px);padding:calc(env(safe-area-inset-top) + 70px) 16px 16px}#ask>div{background:#eff6f7;color:#0b2b3c;border-radius:16px;padding:18px;display:grid;gap:12px;font:550 16px/1.35 Archivo,system-ui,sans-serif}#ask label{font:400 27px/1.05 Bagel,sans-serif}#ask input{height:52px;border:2px solid #0b2b3c;border-radius:10px;padding:0 14px;font:650 19px Archivo,sans-serif;background:#fff;color:#0b2b3c;width:100%;user-select:text;-webkit-user-select:text}#ask button{min-height:54px;border:0;border-radius:10px;background:#ffc51f;box-shadow:0 5px 0 #c98c00;color:#0b2b3c;font:400 21px Bagel,sans-serif}</style><div><label for="askN">What should we call you?</label><input id="askN" maxlength="12" autocomplete="off" spellcheck="false"><button>Let\u2019s go</button></div>',document.body.append(t);let i=t.querySelector("input");i.placeholder=e,i.focus(),t.onsubmit=s=>{s.preventDefault(),Os("lf-nick",i.value.trim().slice(0,12)||e),t.remove(),n()}}var u0=0,af=1,f0=2;var Ia=1,d0=2,Ti=3,Zi=0,fn=1,Pe=2,Ki=0,Xs=1,lf=2,cf=3,hf=4,p0=5,ys=100,m0=101,g0=102,x0=103,y0=104,_0=200,M0=201,v0=202,b0=203,Gl=204,Vl=205,S0=206,w0=207,T0=208,E0=209,A0=210,C0=211,R0=212,I0=213,P0=214,yc=0,_c=1,Mc=2,qs=3,vc=4,bc=5,Sc=6,wc=7,uf=0,L0=1,D0=2,li=0,U0=1,N0=2,F0=3,Tc=4,B0=5,O0=6,z0=7,Yu="attached",k0="detached",ff=300,tr=301,er=302,Qr=303,Ec=304,Pa=306,_s=1e3,xs=1001,Hl=1002,Sn=1003,G0=1004;var La=1005;var yn=1006,Ac=1007;var Ei=1008;var ci=1009,df=1010,pf=1011,to=1012,Cc=1013,Es=1014,Xn=1015,eo=1016,Rc=1017,Ic=1018,no=1020,mf=35902,gf=35899,xf=1021,yf=1022,Bn=1023,zr=1026,io=1027,Pc=1028,Lc=1029,_f=1030,Dc=1031;var Uc=1033,Da=33776,Ua=33777,Na=33778,Fa=33779,Nc=35840,Fc=35841,Bc=35842,Oc=35843,zc=36196,kc=37492,Gc=37496,Vc=37808,Hc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Zc=37814,$c=37815,Jc=37816,Kc=37817,jc=37818,Qc=37819,th=37820,eh=37821,nh=36492,ih=36494,sh=36495,rh=36283,oh=36284,ah=36285,lh=36286;var $o=2300,Wl=2301,kl=2302,Zu=2400,$u=2401,Ju=2402;var V0=3200,H0=3201;var Mf=0,W0=1,ji="",He="srgb",Ys="srgb-linear",Jo="linear",ve="srgb";var Ws=7680;var Ku=519,X0=512,q0=513,Y0=514,vf=515,Z0=516,$0=517,J0=518,K0=519,Xl=35044,bf=35048;var Sf="300 es",ti=2e3,Ko=2001;var $i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tp=1234567,Xo=Math.PI/180,kr=180/Math.PI;function ei(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function wf(n,t){return(n%t+t)%t}function Ax(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Cx(n,t,e){return n!==t?(e-n)/(t-n):0}function qo(n,t,e){return(1-e)*n+e*t}function Rx(n,t,e,i){return qo(n,t,1-Math.exp(-e*i))}function Ix(n,t=1){return t-Math.abs(wf(n,t*2)-t)}function Px(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Lx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Dx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ux(n,t){return n+Math.random()*(t-n)}function Nx(n){return n*(.5-Math.random())}function Fx(n){n!==void 0&&(Tp=n);let t=Tp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bx(n){return n*Xo}function Ox(n){return n*kr}function zx(n){return(n&n-1)===0&&n!==0}function kx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),p=o((t-i)/2),d=r((i-t)/2),y=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*y,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*y,a*l);break;case"ZYZ":n.set(c*y,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var so={DEG2RAD:Xo,RAD2DEG:kr,generateUUID:ei,clamp:ie,euclideanModulo:wf,mapLinear:Ax,inverseLerp:Cx,lerp:qo,damp:Rx,pingpong:Ix,smoothstep:Px,smootherstep:Lx,randInt:Dx,randFloat:Ux,randFloatSpread:Nx,seededRandom:Fx,degToRad:Bx,radToDeg:Ox,isPowerOfTwo:zx,ceilPowerOfTwo:kx,floorPowerOfTwo:Gx,setQuaternionFromProperEuler:Vx,normalize:Me,denormalize:Qn},$=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],d=r[o+1],y=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=y,t[e+3]=m;return}if(f!==m||c!==p||l!==d||h!==y){let g=1-a,u=c*p+l*d+h*y+f*m,_=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let b=Math.sqrt(x),w=Math.atan2(b,u*_);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b}let M=a*_;if(c=c*g+p*M,l=l*g+d*M,h=h*g+y*M,f=f*g+m*M,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],p=r[o+1],d=r[o+2],y=r[o+3];return t[e]=a*y+h*f+c*d-l*p,t[e+1]=c*y+h*p+l*f-a*d,t[e+2]=l*y+h*d+a*p-c*f,t[e+3]=h*y-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),p=c(i/2),d=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*d*y,this._y=l*d*f-p*h*y,this._z=l*h*y+p*d*f,this._w=l*h*f-p*d*y;break;case"YXZ":this._x=p*h*f+l*d*y,this._y=l*d*f-p*h*y,this._z=l*h*y-p*d*f,this._w=l*h*f+p*d*y;break;case"ZXY":this._x=p*h*f-l*d*y,this._y=l*d*f+p*h*y,this._z=l*h*y+p*d*f,this._w=l*h*f-p*d*y;break;case"ZYX":this._x=p*h*f-l*d*y,this._y=l*d*f+p*h*y,this._z=l*h*y-p*d*f,this._w=l*h*f+p*d*y;break;case"YZX":this._x=p*h*f+l*d*y,this._y=l*d*f+p*h*y,this._z=l*h*y-p*d*f,this._w=l*h*f-p*d*y;break;case"XZY":this._x=p*h*f-l*d*y,this._y=l*d*f-p*h*y,this._z=l*h*y+p*d*f,this._w=l*h*f+p*d*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ep.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ep.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yu.copy(this).projectOnVector(t),this.sub(yu)}reflect(t){return this.sub(yu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new L,Ep=new ni,jt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],d=i[5],y=i[8],m=s[0],g=s[3],u=s[6],_=s[1],x=s[4],M=s[7],b=s[2],w=s[5],T=s[8];return r[0]=o*m+a*_+c*b,r[3]=o*g+a*x+c*w,r[6]=o*u+a*M+c*T,r[1]=l*m+h*_+f*b,r[4]=l*g+h*x+f*w,r[7]=l*u+h*M+f*T,r[2]=p*m+d*_+y*b,r[5]=p*g+d*x+y*w,r[8]=p*u+d*M+y*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,d=l*r-o*c,y=e*f+i*p+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/y;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(a*i-s*o)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_u.makeScale(t,e)),this}rotate(t){return this.premultiply(_u.makeRotation(-t)),this}translate(t,e){return this.premultiply(_u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_u=new jt;function Tf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j0(){let n=jo("canvas");return n.style.display="block",n}var Ap={};function Gr(n){n in Ap||(Ap[n]=!0,console.warn(n))}function Q0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cp=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rp=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hx(){let n={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ys]:{primaries:t,whitePoint:i,transfer:Jo,toXYZ:Cp,fromXYZ:Rp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:Cp,fromXYZ:Rp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var ge=Hx();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vr,ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vr===void 0&&(vr=jo("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wx=0,Vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mu(s[o].image)):r.push(Mu(s[o]))}else r=Mu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xx=0,vu=new L,en=class n extends $i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xs,s=xs,r=yn,o=Ei,a=Bn,c=ci,l=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=ei(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ff;en.DEFAULT_ANISOTROPY=1;var we=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],y=c[9],m=c[2],g=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(y-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(y+g)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,M=(d+1)/2,b=(u+1)/2,w=(h+p)/4,T=(f+m)/4,A=(y+g)/4;return x>M&&x>b?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=T/i):M>b?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-y)*(g-y)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-y)/_,this.y=(f-m)/_,this.z=(p-h)/_,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends $i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new en(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Yl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qo=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(t.matrixWorld),this.union(hl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),ul.subVectors(this.max,Uo),br.subVectors(t.a,Uo),Sr.subVectors(t.b,Uo),wr.subVectors(t.c,Uo),us.subVectors(Sr,br),fs.subVectors(wr,Sr),ks.subVectors(br,wr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-ks.z,ks.y,us.z,0,-us.x,fs.z,0,-fs.x,ks.z,0,-ks.x,-us.y,us.x,0,-fs.y,fs.x,0,-ks.y,ks.x,0];return!bu(e,br,Sr,wr,ul)||(e=[1,0,0,0,1,0,0,0,1],!bu(e,br,Sr,wr,ul))?!1:(fl.crossVectors(us,fs),e=[fl.x,fl.y,fl.z],bu(e,br,Sr,wr,ul))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,hl=new ii,br=new L,Sr=new L,wr=new L,us=new L,fs=new L,ks=new L,Uo=new L,ul=new L,fl=new L,Gs=new L;function bu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gs.fromArray(n,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=t.dot(Gs),l=e.dot(Gs),h=i.dot(Gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var qx=new ii,No=new L,Su=new L,Hn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(No,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Su)),this.expandByPoint(No.copy(t.center).sub(Su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vi=new L,wu=new L,dl=new L,ds=new L,Tu=new L,pl=new L,Eu=new L,Ms=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wu.copy(t).add(e).multiplyScalar(.5),dl.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(wu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(dl),a=ds.dot(this.direction),c=-ds.dot(dl),l=ds.lengthSq(),h=Math.abs(1-o*o),f,p,d,y;if(h>0)if(f=o*c-a,p=o*a-c,y=r*h,f>=0)if(p>=-y)if(p<=y){let m=1/h;f*=m,p*=m,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-y?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=y?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wu).addScaledVector(dl,p),d}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){Tu.subVectors(e,t),pl.subVectors(i,t),Eu.crossVectors(Tu,pl);let o=this.direction.dot(Eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,t);let c=a*this.direction.dot(pl.crossVectors(ds,pl));if(c<0)return null;let l=a*this.direction.dot(Tu.cross(ds));if(l<0||c+l>o)return null;let h=-a*ds.dot(Eu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,p,d,y,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,p,d,y,m,g)}set(t,e,i,s,r,o,a,c,l,h,f,p,d,y,m,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=y,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*f,y=a*h,m=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+y*l,e[5]=p-m*l,e[9]=-a*c,e[2]=m-p*l,e[6]=y+d*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,d=c*f,y=l*h,m=l*f;e[0]=p+m*a,e[4]=y*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-y,e[6]=m+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,d=c*f,y=l*h,m=l*f;e[0]=p-m*a,e[4]=-o*f,e[8]=y+d*a,e[1]=d+y*a,e[5]=o*h,e[9]=m-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,d=o*f,y=a*h,m=a*f;e[0]=c*h,e[4]=y*l-d,e[8]=p*l+m,e[1]=c*f,e[5]=m*l+p,e[9]=d*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,d=o*l,y=a*c,m=a*l;e[0]=c*h,e[4]=m-p*f,e[8]=y*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+y,e[10]=p-m*f}else if(t.order==="XZY"){let p=o*c,d=o*l,y=a*c,m=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+m,e[5]=o*h,e[9]=d*f-y,e[2]=y*f-d,e[6]=a*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yx,t,Zx)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ps.crossVectors(i,Dn),ps.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ps.crossVectors(i,Dn)),ps.normalize(),ml.crossVectors(Dn,ps),s[0]=ps.x,s[4]=ml.x,s[8]=Dn.x,s[1]=ps.y,s[5]=ml.y,s[9]=Dn.y,s[2]=ps.z,s[6]=ml.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],d=i[13],y=i[2],m=i[6],g=i[10],u=i[14],_=i[3],x=i[7],M=i[11],b=i[15],w=s[0],T=s[4],A=s[8],v=s[12],S=s[1],R=s[5],U=s[9],B=s[13],V=s[2],H=s[6],k=s[10],J=s[14],F=s[3],rt=s[7],ht=s[11],dt=s[15];return r[0]=o*w+a*S+c*V+l*F,r[4]=o*T+a*R+c*H+l*rt,r[8]=o*A+a*U+c*k+l*ht,r[12]=o*v+a*B+c*J+l*dt,r[1]=h*w+f*S+p*V+d*F,r[5]=h*T+f*R+p*H+d*rt,r[9]=h*A+f*U+p*k+d*ht,r[13]=h*v+f*B+p*J+d*dt,r[2]=y*w+m*S+g*V+u*F,r[6]=y*T+m*R+g*H+u*rt,r[10]=y*A+m*U+g*k+u*ht,r[14]=y*v+m*B+g*J+u*dt,r[3]=_*w+x*S+M*V+b*F,r[7]=_*T+x*R+M*H+b*rt,r[11]=_*A+x*U+M*k+b*ht,r[15]=_*v+x*B+M*J+b*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],d=t[14],y=t[3],m=t[7],g=t[11],u=t[15];return y*(+r*c*f-s*l*f-r*a*p+i*l*p+s*a*d-i*c*d)+m*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+g*(+e*l*f-e*a*d-r*o*f+i*o*d+r*a*h-i*l*h)+u*(-s*a*h-e*c*f+e*a*p+s*o*f-i*o*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],d=t[11],y=t[12],m=t[13],g=t[14],u=t[15],_=f*g*l-m*p*l+m*c*d-a*g*d-f*c*u+a*p*u,x=y*p*l-h*g*l-y*c*d+o*g*d+h*c*u-o*p*u,M=h*m*l-y*f*l+y*a*d-o*m*d-h*a*u+o*f*u,b=y*f*c-h*m*c-y*a*p+o*m*p+h*a*g-o*f*g,w=e*_+i*x+s*M+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=_*T,t[1]=(m*p*r-f*g*r-m*s*d+i*g*d+f*s*u-i*p*u)*T,t[2]=(a*g*r-m*c*r+m*s*l-i*g*l-a*s*u+i*c*u)*T,t[3]=(f*c*r-a*p*r-f*s*l+i*p*l+a*s*d-i*c*d)*T,t[4]=x*T,t[5]=(h*g*r-y*p*r+y*s*d-e*g*d-h*s*u+e*p*u)*T,t[6]=(y*c*r-o*g*r-y*s*l+e*g*l+o*s*u-e*c*u)*T,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*T,t[8]=M*T,t[9]=(y*f*r-h*m*r-y*i*d+e*m*d+h*i*u-e*f*u)*T,t[10]=(o*m*r-y*a*r+y*i*l-e*m*l-o*i*u+e*a*u)*T,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*d-e*a*d)*T,t[12]=b*T,t[13]=(h*m*s-y*f*s+y*i*p-e*m*p-h*i*g+e*f*g)*T,t[14]=(y*a*s-o*m*s-y*i*c+e*m*c+o*i*g-e*a*g)*T,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*p+e*a*p)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,d=r*h,y=r*f,m=o*h,g=o*f,u=a*f,_=c*l,x=c*h,M=c*f,b=i.x,w=i.y,T=i.z;return s[0]=(1-(m+u))*b,s[1]=(d+M)*b,s[2]=(y-x)*b,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(p+u))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(y+x)*T,s[9]=(g-_)*T,s[10]=(1-(p+m))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let l=1/r,h=1/o,f=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,e.setFromRotationMatrix(Kn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ti,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),y,m;if(c)y=r/(o-r),m=o*r/(o-r);else if(a===ti)y=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ko)y=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ti,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),d=-(i+s)/(i-s),y,m;if(c)y=1/(o-r),m=o/(o-r);else if(a===ti)y=-2/(o-r),m=-(o+r)/(o-r);else if(a===Ko)y=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=y,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Tr=new L,Kn=new re,Yx=new L(0,0,0),Zx=new L(1,1,1),ps=new L,ml=new L,Dn=new L,Ip=new re,Pp=new ni,si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ip.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ip,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pp.setFromEuler(this),this.setFromQuaternion(Pp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$x=0,Lp=new L,Er=new ni,Hi=new re,gl=new L,Fo=new L,Jx=new L,Kx=new ni,Dp=new L(1,0,0),Up=new L(0,1,0),Np=new L(0,0,1),Fp={type:"added"},jx={type:"removed"},Ar={type:"childadded",child:null},Au={type:"childremoved",child:null},Ge=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new si,i=new ni,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(Dp,t)}rotateY(t){return this.rotateOnAxis(Up,t)}rotateZ(t){return this.rotateOnAxis(Np,t)}translateOnAxis(t,e){return Lp.copy(t).applyQuaternion(this.quaternion),this.position.add(Lp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dp,t)}translateY(t){return this.translateOnAxis(Up,t)}translateZ(t){return this.translateOnAxis(Np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?gl.copy(t):gl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Fo,gl,this.up):Hi.lookAt(gl,Fo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Hi),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fp),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jx),Au.child=t,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fp),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,t,Jx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,Kx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),y=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new L(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new L,Wi=new L,Cu=new L,Xi=new L,Cr=new L,Rr=new L,Bp=new L,Ru=new L,Iu=new L,Pu=new L,Lu=new we,Du=new we,Uu=new we,qi=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){jn.subVectors(s,e),Wi.subVectors(i,e),Cu.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Wi),c=jn.dot(Cu),l=Wi.dot(Wi),h=Wi.dot(Cu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-a*h)*p,y=(o*h-a*c)*p;return r.set(1-d-y,y,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(o,Xi.y),c.addScaledVector(a,Xi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Lu.setScalar(0),Du.setScalar(0),Uu.setScalar(0),Lu.fromBufferAttribute(t,e),Du.fromBufferAttribute(t,i),Uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lu,r.x),o.addScaledVector(Du,r.y),o.addScaledVector(Uu,r.z),o}static isFrontFacing(t,e,i,s){return jn.subVectors(i,e),Wi.subVectors(t,e),jn.cross(Wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),jn.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,i),Rr.subVectors(r,i),Ru.subVectors(t,i);let c=Cr.dot(Ru),l=Rr.dot(Ru);if(c<=0&&l<=0)return e.copy(i);Iu.subVectors(t,s);let h=Cr.dot(Iu),f=Rr.dot(Iu);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Cr,o);Pu.subVectors(t,r);let d=Cr.dot(Pu),y=Rr.dot(Pu);if(y>=0&&d<=y)return e.copy(r);let m=d*l-c*y;if(m<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(i).addScaledVector(Rr,a);let g=h*y-d*f;if(g<=0&&f-h>=0&&d-y>=0)return Bp.subVectors(r,s),a=(f-h)/(f-h+(d-y)),e.copy(s).addScaledVector(Bp,a);let u=1/(g+m+p);return o=m*u,a=p*u,e.copy(i).addScaledVector(Cr,o).addScaledVector(Rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},xl={h:0,s:0,l:0};function Nu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=wf(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Nu(o,r,t+1/3),this.g=Nu(o,r,t),this.b=Nu(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=tm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ge.workingToColorSpace(pn.copy(this),t),Math.round(ie(pn.r*255,0,255))*65536+Math.round(ie(pn.g*255,0,255))*256+Math.round(ie(pn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=He){ge.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(xl);let i=qo(ms.h,xl.h,e),s=qo(ms.s,xl.s,e),r=qo(ms.l,xl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new nt;nt.NAMES=tm;var Qx=0,ri=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Xs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gl&&(i.blendSrc=this.blendSrc),this.blendDst!==Vl&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ku&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_e=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new L,yl=new $,ty=0,oe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ty++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}};var ta=class extends oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ea=class extends oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},ey=0,Gn=new re,Fu=new Ge,Ir=new L,Un=new ii,Bo=new ii,an=new L,de=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,i){return Gn.makeTranslation(t,e,i),this.applyMatrix4(Gn),this}scale(t,e,i){return Gn.makeScale(t,e,i),this.applyMatrix4(Gn),this}lookAt(t){return Fu.lookAt(t),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Un.min,Bo.min),Un.expandByPoint(an),an.addVectors(Un.max,Bo.max),Un.expandByPoint(an)):(Un.expandByPoint(Bo.min),Un.expandByPoint(Bo.max))}Un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(Ir.fromBufferAttribute(t,l),an.add(Ir)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new L,c[A]=new L;let l=new L,h=new L,f=new L,p=new $,d=new $,y=new $,m=new L,g=new L;function u(A,v,S){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,v),f.fromBufferAttribute(i,S),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,v),y.fromBufferAttribute(r,S),h.sub(l),f.sub(l),d.sub(p),y.sub(p);let R=1/(d.x*y.y-y.x*d.y);isFinite(R)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-y.x).multiplyScalar(R),a[A].add(m),a[v].add(m),a[S].add(m),c[A].add(g),c[v].add(g),c[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,v=_.length;A<v;++A){let S=_[A],R=S.start,U=S.count;for(let B=R,V=R+U;B<V;B+=3)u(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let x=new L,M=new L,b=new L,w=new L;function T(A){b.fromBufferAttribute(s,A),w.copy(b);let v=a[A];x.copy(v),x.sub(b.multiplyScalar(b.dot(v))).normalize(),M.crossVectors(w,v);let R=M.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,v=_.length;A<v;++A){let S=_[A],R=S.start,U=S.count;for(let B=R,V=R+U;B<V;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,f=new L;if(t)for(let p=0,d=t.count;p<d;p+=3){let y=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),d=0,y=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let u=0;u<h;u++)p[y++]=l[d++]}return new oe(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],d=t(p,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Op=new re,Vs=new Ms,_l=new Hn,zp=new L,Ml=new L,vl=new L,bl=new L,Bu=new L,Sl=new L,kp=new L,wl=new L,ee=class extends Ge{constructor(t=new de,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Sl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Bu.fromBufferAttribute(f,t),o?Sl.addScaledVector(Bu,h):Sl.addScaledVector(Bu.sub(e),h))}e.add(Sl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(_l.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(_l,zp)===null||Vs.origin.distanceToSquared(zp)>(t.far-t.near)**2))&&(Op.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(Op),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,m=p.length;y<m;y++){let g=p[y],u=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,b=x;M<b;M+=3){let w=a.getX(M),T=a.getX(M+1),A=a.getX(M+2);s=Tl(this,u,t,i,l,h,f,w,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=y,u=m;g<u;g+=3){let _=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);s=Tl(this,o,t,i,l,h,f,_,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,m=p.length;y<m;y++){let g=p[y],u=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,b=x;M<b;M+=3){let w=M,T=M+1,A=M+2;s=Tl(this,u,t,i,l,h,f,w,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let g=y,u=m;g<u;g+=3){let _=g,x=g+1,M=g+2;s=Tl(this,o,t,i,l,h,f,_,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ny(n,t,e,i,s,r,o,a){let c;if(t.side===fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Zi,a),c===null)return null;wl.copy(a),wl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(wl);return l<e.near||l>e.far?null:{distance:l,point:wl.clone(),object:n}}function Tl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ml),n.getVertexPosition(c,vl),n.getVertexPosition(l,bl);let h=ny(n,t,e,i,Ml,vl,bl,kp);if(h){let f=new L;qi.getBarycoord(kp,Ml,vl,bl,f),s&&(h.uv=qi.getInterpolatedAttribute(s,a,c,l,f,new $)),r&&(h.uv1=qi.getInterpolatedAttribute(r,a,c,l,f,new $)),o&&(h.normal=qi.getInterpolatedAttribute(o,a,c,l,f,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new L,materialIndex:0};qi.getNormal(Ml,vl,bl,p.normal),h.face=p,h.barycoord=f}return h}var We=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,d=0;y("z","y","x",-1,-1,i,e,t,o,r,0),y("z","y","x",1,-1,i,e,-t,o,r,1),y("x","z","y",1,1,t,i,e,s,o,2),y("x","z","y",1,-1,t,i,-e,s,o,3),y("x","y","z",1,-1,t,e,i,s,r,4),y("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function y(m,g,u,_,x,M,b,w,T,A,v){let S=M/T,R=b/A,U=M/2,B=b/2,V=w/2,H=T+1,k=A+1,J=0,F=0,rt=new L;for(let ht=0;ht<k;ht++){let dt=ht*R-B;for(let Ot=0;Ot<H;Ot++){let ne=Ot*S-U;rt[m]=ne*_,rt[g]=dt*x,rt[u]=V,l.push(rt.x,rt.y,rt.z),rt[m]=0,rt[g]=0,rt[u]=w>0?1:-1,h.push(rt.x,rt.y,rt.z),f.push(Ot/T),f.push(1-ht/A),J+=1}}for(let ht=0;ht<A;ht++)for(let dt=0;dt<T;dt++){let Ot=p+dt+H*ht,ne=p+dt+H*(ht+1),me=p+(dt+1)+H*(ht+1),ce=p+(dt+1)+H*ht;c.push(Ot,ne,ce),c.push(ne,me,ce),F+=6}a.addGroup(d,F,v),d+=F,p+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=nr(n[e]);for(let s in i)t[s]=i[s]}return t}function iy(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ef(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var em={clone:nr,merge:mn},sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sy,this.fragmentShader=ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=iy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},na=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new L,Gp=new $,Vp=new $,hn=class extends na{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Gp,Vp),e.subVectors(Vp,Gp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pr=-90,Lr=1,$l=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Pr,Lr,t,e);s.layers=this.layers,this.add(s);let r=new hn(Pr,Lr,t,e);r.layers=this.layers,this.add(r);let o=new hn(Pr,Lr,t,e);o.layers=this.layers,this.add(o);let a=new hn(Pr,Lr,t,e);a.layers=this.layers,this.add(a);let c=new hn(Pr,Lr,t,e);c.layers=this.layers,this.add(c);let l=new hn(Pr,Lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},ia=class extends en{constructor(t=[],e=tr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jl=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new We(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Ki});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=yn),new $l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},se=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},oy={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),u=this._getHandJoint(l,m);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,y=.005;l.inputState.pinching&&p>d+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var sa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new nt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ra=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new L,Xr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ji=class extends ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,Oo=new L,Ur=new L,Nr=new L,Fr=new $,zo=new $,nm=new re,El=new L,ko=new L,Al=new L,Hp=new $,Ou=new $,Wp=new $,vs=class extends Ge{constructor(t=new Ji){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new oa(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new Xr(i,3,0,!1)),Dr.setAttribute("uv",new Xr(i,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new $(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),nm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Cl(El.set(-.5,-.5,0),Nr,o,Ur,s,r),Cl(ko.set(.5,-.5,0),Nr,o,Ur,s,r),Cl(Al.set(.5,.5,0),Nr,o,Ur,s,r),Hp.set(0,0),Ou.set(1,0),Wp.set(1,1);let a=t.ray.intersectTriangle(El,ko,Al,!1,Oo);if(a===null&&(Cl(ko.set(-.5,.5,0),Nr,o,Ur,s,r),Ou.set(0,1),a=t.ray.intersectTriangle(El,Al,ko,!1,Oo),a===null))return;let c=t.ray.origin.distanceTo(Oo);c<t.near||c>t.far||e.push({distance:c,point:Oo.clone(),uv:qi.getInterpolation(Oo,El,ko,Al,Hp,Ou,Wp,new $),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Cl(n,t,e,i,s,r){Fr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(zo.x=r*Fr.x-s*Fr.y,zo.y=s*Fr.x+r*Fr.y):zo.copy(Fr),n.copy(t),n.x+=zo.x,n.y+=zo.y,n.applyMatrix4(nm)}var Xp=new L,qp=new we,Yp=new we,ay=new L,Zp=new re,Rl=new L,zu=new Hn,$p=new re,ku=new Ms,aa=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yu,this.bindMatrix=new re,this.bindMatrixInverse=new re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Rl),this.boundingSphere.expandByPoint(Rl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zu.copy(this.boundingSphere),zu.applyMatrix4(s),t.ray.intersectsSphere(zu)!==!1&&($p.copy(s).invert(),ku.copy(t.ray).applyMatrix4($p),!(this.boundingBox!==null&&ku.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ku)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new we,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===k0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;qp.fromBufferAttribute(s.attributes.skinIndex,t),Yp.fromBufferAttribute(s.attributes.skinWeight,t),Xp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Yp.getComponent(r);if(o!==0){let a=qp.getComponent(r);Zp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(ay.copy(Xp).applyMatrix4(Zp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},qr=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zs=class extends en{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Sn,h=Sn,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jp=new re,ly=new re,la=class n{constructor(t=[],e=[]){this.uuid=ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new re;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ly;Jp.multiplyMatrices(a,e[r]),Jp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Zs(e,t,t,Bn,Xn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new qr),this.bones.push(o),this.boneInverses.push(new re().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Yr=class extends oe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new re,Kp=new re,Il=[],jp=new ii,cy=new re,Go=new ee,Vo=new Hn,wi=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Br),jp.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(jp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Br),Vo.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(i),t.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Kp.multiplyMatrices(i,Br),Go.matrixWorld=Kp,Go.raycast(t,Il);for(let o=0,a=Il.length;o<a;o++){let c=Il[o];c.instanceId=r,c.object=this,e.push(c)}Il.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,Pc,Xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gu=new L,hy=new L,uy=new jt,Vn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Gu.subVectors(i,e).cross(hy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Gu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||uy.getNormalMatrix(t),s=this.coplanarPoint(Gu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new Hn,fy=new $(.5,.5),Pl=new L,Zr=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],d=r[7],y=r[8],m=r[9],g=r[10],u=r[11],_=r[12],x=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,u-y,b-_).normalize(),s[1].setComponents(l+o,d+h,u+y,b+_).normalize(),s[2].setComponents(l+a,d+f,u+m,b+x).normalize(),s[3].setComponents(l-a,d-f,u-m,b-x).normalize(),i)s[4].setComponents(c,p,g,M).normalize(),s[5].setComponents(l-c,d-p,u-g,b-M).normalize();else if(s[4].setComponents(l-c,d-p,u-g,b-M).normalize(),e===ti)s[5].setComponents(l+c,d+p,u+g,b+M).normalize();else if(e===Ko)s[5].setComponents(c,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=fy.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pl.x=s.normal.x>0?t.max.x:t.min.x,Pl.y=s.normal.y>0?t.max.y:t.min.y,Pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $r=class extends ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Kl=new L,jl=new L,Qp=new re,Ho=new Ms,Ll=new Hn,Vu=new L,t0=new L,ca=class extends Ge{constructor(t=new de,e=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Kl.fromBufferAttribute(e,s-1),jl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Kl.distanceTo(jl);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;Qp.copy(s).invert(),Ho.copy(t.ray).applyMatrix4(Qp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let m=d,g=y-1;m<g;m+=l){let u=h.getX(m),_=h.getX(m+1),x=Dl(this,t,Ho,c,u,_,m);x&&e.push(x)}if(this.isLineLoop){let m=h.getX(y-1),g=h.getX(d),u=Dl(this,t,Ho,c,m,g,y-1);u&&e.push(u)}}else{let d=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let m=d,g=y-1;m<g;m+=l){let u=Dl(this,t,Ho,c,m,m+1,m);u&&e.push(u)}if(this.isLineLoop){let m=Dl(this,t,Ho,c,y-1,d,y-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Kl.fromBufferAttribute(a,s),jl.fromBufferAttribute(a,r),e.distanceSqToSegment(Kl,jl,Vu,t0)>i)return;Vu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Vu);if(!(l<t.near||l>t.far))return{distance:l,point:t0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ql=class extends ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},e0=new re,ju=new Ms,Ul=new Hn,Nl=new L,Jr=class extends Ge{constructor(t=new de,e=new Ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=r,t.ray.intersectsSphere(Ul)===!1)return;e0.copy(s).invert(),ju.copy(t.ray).applyMatrix4(e0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let y=p,m=d;y<m;y++){let g=l.getX(y);Nl.fromBufferAttribute(f,g),n0(Nl,g,c,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let y=p,m=d;y<m;y++)Nl.fromBufferAttribute(f,y),n0(Nl,y,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function n0(n,t,e,i,s,r,o){let a=ju.distanceSqToPoint(n);if(a<e){let c=new L;ju.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Wn=class extends en{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ha=class extends en{constructor(t,e,i=Es,s,r,o,a=Sn,c=Sn,l,h=zr,f=1){if(h!==zr&&h!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ua=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class n extends de{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,f=Math.PI/2*t,p=e,d=2*f+p,y=i*2+r,m=s+1,g=new L,u=new L;for(let _=0;_<=y;_++){let x=0,M=0,b=0,w=0;if(_<=i){let v=_/i,S=v*Math.PI/2;M=-h-t*Math.cos(S),b=t*Math.sin(S),w=-t*Math.cos(S),x=v*f}else if(_<=i+r){let v=(_-i)/r;M=-h+v*e,b=t,w=0,x=f+v*p}else{let v=(_-i-r)/i,S=v*Math.PI/2;M=h+t*Math.sin(S),b=t*Math.cos(S),w=t*Math.sin(S),x=f+p+v*f}let T=Math.max(0,Math.min(1,x/d)),A=0;_===0?A=.5/s:_===y&&(A=-.5/s);for(let v=0;v<=s;v++){let S=v/s,R=S*Math.PI*2,U=Math.sin(R),B=Math.cos(R);u.x=-b*B,u.y=M,u.z=b*U,a.push(u.x,u.y,u.z),g.set(-b*B,w,b*U),g.normalize(),c.push(g.x,g.y,g.z),l.push(S+A,T)}if(_>0){let v=(_-1)*m;for(let S=0;S<s;S++){let R=v+S,U=v+S+1,B=_*m+S,V=_*m+S+1;o.push(R,U,B),o.push(U,V,B)}}}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$s=class n extends de{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new $;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pt=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],y=0,m=[],g=i/2,u=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(p,3)),this.setAttribute("uv",new Bt(d,2));function _(){let M=new L,b=new L,w=0,T=(e-t)/i;for(let A=0;A<=r;A++){let v=[],S=A/r,R=S*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,V=B*c+a,H=Math.sin(V),k=Math.cos(V);b.x=R*H,b.y=-S*i+g,b.z=R*k,f.push(b.x,b.y,b.z),M.set(H,T,k).normalize(),p.push(M.x,M.y,M.z),d.push(B,1-S),v.push(y++)}m.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let S=m[v][A],R=m[v+1][A],U=m[v+1][A+1],B=m[v][A+1];(t>0||v!==0)&&(h.push(S,R,B),w+=3),(e>0||v!==r-1)&&(h.push(R,U,B),w+=3)}l.addGroup(u,w,0),u+=w}function x(M){let b=y,w=new $,T=new L,A=0,v=M===!0?t:e,S=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*S,0),p.push(0,S,0),d.push(.5,.5),y++;let R=y;for(let U=0;U<=s;U++){let V=U/s*c+a,H=Math.cos(V),k=Math.sin(V);T.x=v*k,T.y=g*S,T.z=v*H,f.push(T.x,T.y,T.z),p.push(0,S,0),w.x=H*.5+.5,w.y=k*.5*S+.5,d.push(w.x,w.y),y++}for(let U=0;U<s;U++){let B=b+U,V=R+U;M===!0?h.push(V,V+1,B):h.push(V+1,V,B),A+=3}l.addGroup(u,A,M===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Te=class n extends Pt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fa=class n extends de{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new L,M=new L,b=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],M),d(e[w+2],b),c(x,M,b,_)}function c(_,x,M,b){let w=b+1,T=[];for(let A=0;A<=w;A++){T[A]=[];let v=_.clone().lerp(M,A/w),S=x.clone().lerp(M,A/w),R=w-A;for(let U=0;U<=R;U++)U===0&&A===w?T[A][U]=v:T[A][U]=v.clone().lerp(S,U/R)}for(let A=0;A<w;A++)for(let v=0;v<2*(w-A)-1;v++){let S=Math.floor(v/2);v%2===0?(p(T[A][S+1]),p(T[A+1][S]),p(T[A][S])):(p(T[A][S+1]),p(T[A+1][S+1]),p(T[A+1][S]))}}function l(_){let x=new L;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let _=new L;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let M=g(_)/2/Math.PI+.5,b=u(_)/Math.PI+.5;o.push(M,1-b)}y(),f()}function f(){for(let _=0;_<o.length;_+=6){let x=o[_+0],M=o[_+2],b=o[_+4],w=Math.max(x,M,b),T=Math.min(x,M,b);w>.9&&T<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,x){let M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function y(){let _=new L,x=new L,M=new L,b=new L,w=new $,T=new $,A=new $;for(let v=0,S=0;v<r.length;v+=9,S+=6){_.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),b.copy(_).add(x).add(M).divideScalar(3);let R=g(b);m(w,S+0,_,R),m(T,S+2,x,R),m(A,S+4,M,R)}}function m(_,x,M,b){b<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new $:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new re;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,y))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],d*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Kr=class extends Nn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new $){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*f+this.aX,l=p*f+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tc=class extends Kr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Af(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Fl=new L,Hu=new Af,Wu=new Af,Xu=new Af,bs=class extends Nn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Fl.subVectors(s[0],s[1]).add(s[0]),l=Fl);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);m<1e-4&&(m=1),y<1e-4&&(y=m),g<1e-4&&(g=m),Hu.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,y,m,g),Wu.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,y,m,g),Xu.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,y,m,g)}else this.curveType==="catmullrom"&&(Hu.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),Wu.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Xu.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(Hu.calc(c),Wu.calc(c),Xu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function i0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function dy(n,t){let e=1-n;return e*e*t}function py(n,t){return 2*(1-n)*n*t}function my(n,t){return n*n*t}function Yo(n,t,e,i){return dy(n,t)+py(n,e)+my(n,i)}function gy(n,t){let e=1-n;return e*e*e*t}function xy(n,t){let e=1-n;return 3*e*e*n*t}function yy(n,t){return 3*(1-n)*n*n*t}function _y(n,t){return n*n*n*t}function Zo(n,t,e,i,s){return gy(n,t)+xy(n,e)+yy(n,i)+_y(n,s)}var da=class extends Nn{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Zo(t,s.x,r.x,o.x,a.x),Zo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends Nn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Zo(t,s.x,r.x,o.x,a.x),Zo(t,s.y,r.y,o.y,a.y),Zo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends Nn{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Nn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Nn{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Nn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y),Yo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(i0(a,c.x,l.x,h.x,f.x),i0(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:bs,CubicBezierCurve:da,CubicBezierCurve3:ec,EllipseCurve:Kr,LineCurve:pa,LineCurve3:nc,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),sc=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ic[s.type]().fromJSON(s))}return this}},ya=class extends sc{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new pa(this.currentPoint.clone(),new $(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ma(this.currentPoint.clone(),new $(t,e),new $(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new da(this.currentPoint.clone(),new $(t,e),new $(i,s),new $(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new xa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Kr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oi=class extends ya{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ya().fromJSON(s))}return this}};function My(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=im(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Ty(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){let d=n[p],y=n[p+1];d<a&&(a=d),y<c&&(c=y),d>h&&(h=d),y>f&&(f=y)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return _a(r,o,e,a,c,l,0),o}function im(n,t,e,i,s){let r;if(s===Fy(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=s0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=s0(o/i|0,n[o],n[o+1],r);return r&&jr(r,r.next)&&(va(r),r=r.next),r}function Js(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jr(e,e.next)||ke(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function _a(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Iy(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?by(n,i,s,r):vy(n)){t.push(c.i,n.i,l.i),va(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Sy(Js(n),t),_a(n,t,e,i,s,r,2)):o===2&&wy(n,t,e,i,s,r):_a(Js(n),t,e,i,s,r,1);break}}}function vy(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),d=Math.max(a,c,l),y=i.next;for(;y!==t;){if(y.x>=h&&y.x<=p&&y.y>=f&&y.y<=d&&Wo(s,a,r,c,o,l,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function by(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,d=Math.min(a,c,l),y=Math.min(h,f,p),m=Math.max(a,c,l),g=Math.max(h,f,p),u=Qu(d,y,t,e,i),_=Qu(m,g,t,e,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=u&&M&&M.z<=_;){if(x.x>=d&&x.x<=m&&x.y>=y&&x.y<=g&&x!==s&&x!==o&&Wo(a,h,c,f,l,p,x.x,x.y)&&ke(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=m&&M.y>=y&&M.y<=g&&M!==s&&M!==o&&Wo(a,h,c,f,l,p,M.x,M.y)&&ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=u;){if(x.x>=d&&x.x<=m&&x.y>=y&&x.y<=g&&x!==s&&x!==o&&Wo(a,h,c,f,l,p,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=m&&M.y>=y&&M.y<=g&&M!==s&&M!==o&&Wo(a,h,c,f,l,p,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Sy(n,t){let e=n;do{let i=e.prev,s=e.next.next;!jr(i,s)&&rm(i,e,e.next,s)&&Ma(i,s)&&Ma(s,i)&&(t.push(i.i,e.i,s.i),va(e),va(e.next),e=n=s),e=e.next}while(e!==n);return Js(e)}function wy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dy(o,a)){let c=om(o,a);o=Js(o,o.next),c=Js(c,c.next),_a(o,t,e,i,s,r,0),_a(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ty(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=im(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Ly(l))}s.sort(Ey);for(let r=0;r<s.length;r++)e=Ay(s[r],e);return e}function Ey(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ay(n,t){let e=Cy(n,t);if(!e)return t;let i=om(e,n);return Js(i,i.next),Js(e,e.next)}function Cy(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(jr(n,e))return e;do{if(jr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&sm(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Ma(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Ry(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Ry(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function Iy(n,t,e,i){let s=n;do s.z===0&&(s.z=Qu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Py(s)}function Py(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Qu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ly(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function sm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Wo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&sm(n,t,e,i,s,r,o,a)}function Dy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Uy(n,t)&&(Ma(n,t)&&Ma(t,n)&&Ny(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||jr(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jr(n,t){return n.x===t.x&&n.y===t.y}function rm(n,t,e,i){let s=Ol(ke(n,t,e)),r=Ol(ke(n,t,i)),o=Ol(ke(e,i,n)),a=Ol(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Bl(n,e,t)||r===0&&Bl(n,i,t)||o===0&&Bl(e,n,i)||a===0&&Bl(e,t,i))}function Bl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ol(n){return n>0?1:n<0?-1:0}function Uy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&rm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ma(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function Ny(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function om(n,t){let e=tf(n.i,n.x,n.y),i=tf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function s0(n,t,e,i){let s=tf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ef=class{static triangulate(t,e,i=2){return My(t,e,i)}},bi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];r0(t),o0(i,t);let o=t.length;e.forEach(r0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,o0(i,e[c]);let a=ef.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function r0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function o0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ks=class n extends de{constructor(t=new oi([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:By,x,M=!1,b,w,T,A;u&&(x=u.getSpacedPoints(h),M=!0,p=!1,b=u.computeFrenetFrames(h,!1),w=new L,T=new L,A=new L),p||(g=0,d=0,y=0,m=0);let v=a.extractPoints(l),S=v.shape,R=v.holes;if(!bi.isClockWise(S)){S=S.reverse();for(let st=0,tt=R.length;st<tt;st++){let Q=R[st];bi.isClockWise(Q)&&(R[st]=Q.reverse())}}function B(st){let Q=10000000000000001e-36,j=st[0];for(let gt=1;gt<=st.length;gt++){let ot=gt%st.length,xt=st[ot],Jt=xt.x-j.x,$t=xt.y-j.y,I=Jt*Jt+$t*$t,E=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(j.x),Math.abs(j.y)),G=Q*E*E;if(I<=G){st.splice(ot,1),gt--;continue}j=xt}}B(S),R.forEach(B);let V=R.length,H=S;for(let st=0;st<V;st++){let tt=R[st];S=S.concat(tt)}function k(st,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(tt,Q)}let J=S.length;function F(st,tt,Q){let j,gt,ot,xt=st.x-tt.x,Jt=st.y-tt.y,$t=Q.x-st.x,I=Q.y-st.y,E=xt*xt+Jt*Jt,G=xt*I-Jt*$t;if(Math.abs(G)>Number.EPSILON){let q=Math.sqrt(E),it=Math.sqrt($t*$t+I*I),Z=tt.x-Jt/q,Nt=tt.y+xt/q,pt=Q.x-I/it,Lt=Q.y+$t/it,Dt=((pt-Z)*I-(Lt-Nt)*$t)/(xt*I-Jt*$t);j=Z+xt*Dt-st.x,gt=Nt+Jt*Dt-st.y;let lt=j*j+gt*gt;if(lt<=2)return new $(j,gt);ot=Math.sqrt(lt/2)}else{let q=!1;xt>Number.EPSILON?$t>Number.EPSILON&&(q=!0):xt<-Number.EPSILON?$t<-Number.EPSILON&&(q=!0):Math.sign(Jt)===Math.sign(I)&&(q=!0),q?(j=-Jt,gt=xt,ot=Math.sqrt(E)):(j=xt,gt=Jt,ot=Math.sqrt(E/2))}return new $(j/ot,gt/ot)}let rt=[];for(let st=0,tt=H.length,Q=tt-1,j=st+1;st<tt;st++,Q++,j++)Q===tt&&(Q=0),j===tt&&(j=0),rt[st]=F(H[st],H[Q],H[j]);let ht=[],dt,Ot=rt.concat();for(let st=0,tt=V;st<tt;st++){let Q=R[st];dt=[];for(let j=0,gt=Q.length,ot=gt-1,xt=j+1;j<gt;j++,ot++,xt++)ot===gt&&(ot=0),xt===gt&&(xt=0),dt[j]=F(Q[j],Q[ot],Q[xt]);ht.push(dt),Ot=Ot.concat(dt)}let ne;if(g===0)ne=bi.triangulateShape(H,R);else{let st=[],tt=[];for(let Q=0;Q<g;Q++){let j=Q/g,gt=d*Math.cos(j*Math.PI/2),ot=y*Math.sin(j*Math.PI/2)+m;for(let xt=0,Jt=H.length;xt<Jt;xt++){let $t=k(H[xt],rt[xt],ot);Rt($t.x,$t.y,-gt),j===0&&st.push($t)}for(let xt=0,Jt=V;xt<Jt;xt++){let $t=R[xt];dt=ht[xt];let I=[];for(let E=0,G=$t.length;E<G;E++){let q=k($t[E],dt[E],ot);Rt(q.x,q.y,-gt),j===0&&I.push(q)}j===0&&tt.push(I)}}ne=bi.triangulateShape(st,tt)}let me=ne.length,ce=y+m;for(let st=0;st<J;st++){let tt=p?k(S[st],Ot[st],ce):S[st];M?(T.copy(b.normals[0]).multiplyScalar(tt.x),w.copy(b.binormals[0]).multiplyScalar(tt.y),A.copy(x[0]).add(T).add(w),Rt(A.x,A.y,A.z)):Rt(tt.x,tt.y,0)}for(let st=1;st<=h;st++)for(let tt=0;tt<J;tt++){let Q=p?k(S[tt],Ot[tt],ce):S[tt];M?(T.copy(b.normals[st]).multiplyScalar(Q.x),w.copy(b.binormals[st]).multiplyScalar(Q.y),A.copy(x[st]).add(T).add(w),Rt(A.x,A.y,A.z)):Rt(Q.x,Q.y,f/h*st)}for(let st=g-1;st>=0;st--){let tt=st/g,Q=d*Math.cos(tt*Math.PI/2),j=y*Math.sin(tt*Math.PI/2)+m;for(let gt=0,ot=H.length;gt<ot;gt++){let xt=k(H[gt],rt[gt],j);Rt(xt.x,xt.y,f+Q)}for(let gt=0,ot=R.length;gt<ot;gt++){let xt=R[gt];dt=ht[gt];for(let Jt=0,$t=xt.length;Jt<$t;Jt++){let I=k(xt[Jt],dt[Jt],j);M?Rt(I.x,I.y+x[h-1].y,x[h-1].x+Q):Rt(I.x,I.y,f+Q)}}}Y(),K();function Y(){let st=s.length/3;if(p){let tt=0,Q=J*tt;for(let j=0;j<me;j++){let gt=ne[j];Ct(gt[2]+Q,gt[1]+Q,gt[0]+Q)}tt=h+g*2,Q=J*tt;for(let j=0;j<me;j++){let gt=ne[j];Ct(gt[0]+Q,gt[1]+Q,gt[2]+Q)}}else{for(let tt=0;tt<me;tt++){let Q=ne[tt];Ct(Q[2],Q[1],Q[0])}for(let tt=0;tt<me;tt++){let Q=ne[tt];Ct(Q[0]+J*h,Q[1]+J*h,Q[2]+J*h)}}i.addGroup(st,s.length/3-st,0)}function K(){let st=s.length/3,tt=0;bt(H,tt),tt+=H.length;for(let Q=0,j=R.length;Q<j;Q++){let gt=R[Q];bt(gt,tt),tt+=gt.length}i.addGroup(st,s.length/3-st,1)}function bt(st,tt){let Q=st.length;for(;--Q>=0;){let j=Q,gt=Q-1;gt<0&&(gt=st.length-1);for(let ot=0,xt=h+g*2;ot<xt;ot++){let Jt=J*ot,$t=J*(ot+1),I=tt+j+Jt,E=tt+gt+Jt,G=tt+gt+$t,q=tt+j+$t;he(I,E,G,q)}}}function Rt(st,tt,Q){c.push(st),c.push(tt),c.push(Q)}function Ct(st,tt,Q){Re(st),Re(tt),Re(Q);let j=s.length/3,gt=_.generateTopUV(i,s,j-3,j-2,j-1);D(gt[0]),D(gt[1]),D(gt[2])}function he(st,tt,Q,j){Re(st),Re(tt),Re(j),Re(tt),Re(Q),Re(j);let gt=s.length/3,ot=_.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);D(ot[0]),D(ot[1]),D(ot[3]),D(ot[1]),D(ot[2]),D(ot[3])}function Re(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function D(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Oy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ic[s.type]().fromJSON(s)),new n(i,t.options)}},By={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new $(r,o),new $(a,c),new $(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],d=t[s*3+1],y=t[s*3+2],m=t[r*3],g=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new $(o,1-c),new $(l,1-f),new $(p,1-y),new $(m,1-u)]:[new $(a,1-c),new $(h,1-f),new $(d,1-y),new $(g,1-u)]}};function Oy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ai=class n extends fa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ss=class n extends de{constructor(t=[new $(0,-.5),new $(.5,0),new $(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new L,p=new $,d=new L,y=new L,m=new L,g=0,u=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,u=t[_+1].y-t[_].y,d.x=u*1,d.y=-g,d.z=u*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[_+1].x-t[_].x,u=t[_+1].y-t[_].y,d.x=u*1,d.y=-g,d.z=u*0,y.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(y)}for(let _=0;_<=e;_++){let x=i+_*h*s,M=Math.sin(x),b=Math.cos(x);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*b,o.push(f.x,f.y,f.z),p.x=_/e,p.y=w/(t.length-1),a.push(p.x,p.y);let T=c[3*w+0]*M,A=c[3*w+1],v=c[3*w+0]*b;l.push(T,A,v)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let M=x+_*t.length,b=M,w=M+t.length,T=M+t.length+1,A=M+1;r.push(b,w,A),r.push(T,A,w)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ba=class n extends fa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ln=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,d=[],y=[],m=[],g=[];for(let u=0;u<h;u++){let _=u*p-o;for(let x=0;x<l;x++){let M=x*f-r;y.push(M,-_,0),m.push(0,0,1),g.push(x/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let _=0;_<a;_++){let x=_+l*u,M=_+l*(u+1),b=_+1+l*(u+1),w=_+1+l*u;d.push(x,M,w),d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new Bt(y,3)),this.setAttribute("normal",new Bt(m,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},js=class n extends de{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,p=(e-t)/s,d=new L,y=new $;for(let m=0;m<=s;m++){for(let g=0;g<=i;g++){let u=r+g/i*o;d.x=f*Math.cos(u),d.y=f*Math.sin(u),c.push(d.x,d.y,d.z),l.push(0,0,1),y.x=(d.x/e+1)/2,y.y=(d.y/e+1)/2,h.push(y.x,y.y)}f+=p}for(let m=0;m<s;m++){let g=m*(i+1);for(let u=0;u<i;u++){let _=u+g,x=_,M=_+i+1,b=_+i+2,w=_+1;a.push(x,M,w),a.push(M,b,w)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sa=class n extends de{constructor(t=new oi([new $(0,.5),new $(-.5,-.5),new $(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function l(h){let f=s.length/3,p=h.extractPoints(e),d=p.shape,y=p.holes;bi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,u=y.length;g<u;g++){let _=y[g];bi.isClockWise(_)===!0&&(y[g]=_.reverse())}let m=bi.triangulateShape(d,y);for(let g=0,u=y.length;g<u;g++){let _=y[g];d=d.concat(_)}for(let g=0,u=d.length;g<u;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,u=m.length;g<u;g++){let _=m[g],x=_[0]+f,M=_[1]+f,b=_[2]+f;i.push(x,M,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function zy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var mt=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new L,p=new L,d=[],y=[],m=[],g=[];for(let u=0;u<=i;u++){let _=[],x=u/i,M=0;u===0&&o===0?M=.5/e:u===i&&c===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let w=b/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),y.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),g.push(w+M,1-x),_.push(l++)}h.push(_)}for(let u=0;u<i;u++)for(let _=0;_<e;_++){let x=h[u][_+1],M=h[u][_],b=h[u+1][_],w=h[u+1][_+1];(u!==0||o>0)&&d.push(x,M,w),(u!==i-1||c<Math.PI)&&d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new Bt(y,3)),this.setAttribute("normal",new Bt(m,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zt=class n extends de{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,f=new L,p=new L;for(let d=0;d<=i;d++)for(let y=0;y<=s;y++){let m=y/s*r,g=d/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(m),f.y=(t+e*Math.cos(g))*Math.sin(m),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(y/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let y=1;y<=s;y++){let m=(s+1)*d+y-1,g=(s+1)*(d-1)+y-1,u=(s+1)*(d-1)+y,_=(s+1)*d+y;o.push(m,g,_),o.push(g,u,_)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wa=class n extends de{constructor(t=new ga(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new $,h=new L,f=[],p=[],d=[],y=[];m(),this.setIndex(y),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(p,3)),this.setAttribute("uv",new Bt(d,2));function m(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),_(),u()}function g(x){h=t.getPointAt(x/e,h);let M=o.normals[x],b=o.binormals[x];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,A=Math.sin(T),v=-Math.cos(T);c.x=v*M.x+A*b.x,c.y=v*M.y+A*b.y,c.z=v*M.z+A*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){let b=(s+1)*(x-1)+(M-1),w=(s+1)*x+(M-1),T=(s+1)*x+M,A=(s+1)*(x-1)+M;y.push(b,w,A),y.push(w,T,A)}}function _(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)l.x=x/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ic[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Gt=class extends ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends Gt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var rc=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oc=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ky(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends Qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $u:r=t,a=2*e-i;break;case Ju:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $u:o=t,c=2*i-e;break;case Ju:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,y=(i-e)/(s-e),m=y*y,g=m*y,u=-p*g+2*p*m-p*y,_=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*y+1,x=(-1-d)*g+(1.5+d)*m+.5*y,M=d*g-d*m;for(let b=0;b!==a;++b)r[b]=u*o[h+b]+_*o[l+b]+x*o[c+b]+M*o[f+b];return r}},lc=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*h;return r}},cc=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zl(e,this.TimeBufferType),this.values=zl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:zl(t.times,Array),values:zl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case kl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ky(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,p=f-i,d=f+i;for(let y=0;y!==i;++y){let m=e[f+y];if(m!==e[p+y]||m!==e[d+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Wl;var ws=class extends Fn{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=$o;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Fn{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Fn{constructor(t,e,i,s){super(t,e,i,s)}};uc.prototype.ValueTypeName="number";var fc=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ni.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ea=class extends Fn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Fn{constructor(t,e,i){super(t,e,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=$o;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Fn{constructor(t,e,i,s){super(t,e,i,s)}};dc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],y=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},am=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var gc=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var qu=new re,a0=new L,l0=new L,nf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;a0.setFromMatrixPosition(t.matrixWorld),e.position.copy(a0),l0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(l0),e.updateMatrixWorld(),qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Aa=class extends na{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sf=class extends nf{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends gc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new sf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xc=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cf="\\[\\]\\.:\\/",Gy=new RegExp("["+Cf+"]","g"),Rf="[^"+Cf+"]",Vy="[^"+Cf.replace("\\.","")+"]",Hy=/((?:WC+[\/:])*)/.source.replace("WC",Rf),Wy=/(WCOD+)?/.source.replace("WCOD",Vy),Xy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),qy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),Yy=new RegExp("^"+Hy+Wy+Xy+qy+"$"),Zy=["material","materials","bones","map"],rf=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(t){let e=Yy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=rf;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ww=new Float32Array(1);var c0=new re,Ra=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return c0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(c0),this}intersectObject(t,e=!0,i=[]){return of(t,this,i,e),i.sort(h0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)of(t[s],this,i,e);return i.sort(h0),i}};function h0(n,t){return n.distance-t.distance}function of(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)of(r[o],t,e,!0)}}function If(n,t,e,i){let s=$y(i);switch(e){case xf:return n*t;case Pc:return n*t/s.components*s.byteLength;case Lc:return n*t/s.components*s.byteLength;case _f:return n*t*2/s.components*s.byteLength;case Dc:return n*t*2/s.components*s.byteLength;case yf:return n*t*3/s.components*s.byteLength;case Bn:return n*t*4/s.components*s.byteLength;case Uc:return n*t*4/s.components*s.byteLength;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Oc:return Math.max(n,16)*Math.max(t,8)/4;case Nc:case Bc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nh:case ih:case sh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rh:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ah:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $y(n){switch(n){case ci:case df:return{byteLength:1,components:1};case to:case pf:case eo:return{byteLength:2,components:1};case Rc:case Ic:return{byteLength:2,components:4};case Es:case Cc:case Xn:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Pm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function t_(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,y)=>d.start-y.start);let p=0;for(let d=1;d<f.length;d++){let y=f[p],m=f[d];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,y=f.length;d<y;d++){let m=f[d];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,i_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,l_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,h_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,p_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,m_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,w_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,T_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,E_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,H_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Y_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Q_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_M=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,MM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,SM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,IM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,BM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,OM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,VM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,WM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$M=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,KM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,QM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,av=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_v=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:e_,alphahash_pars_fragment:n_,alphamap_fragment:i_,alphamap_pars_fragment:s_,alphatest_fragment:r_,alphatest_pars_fragment:o_,aomap_fragment:a_,aomap_pars_fragment:l_,batching_pars_vertex:c_,batching_vertex:h_,begin_vertex:u_,beginnormal_vertex:f_,bsdfs:d_,iridescence_fragment:p_,bumpmap_pars_fragment:m_,clipping_planes_fragment:g_,clipping_planes_pars_fragment:x_,clipping_planes_pars_vertex:y_,clipping_planes_vertex:__,color_fragment:M_,color_pars_fragment:v_,color_pars_vertex:b_,color_vertex:S_,common:w_,cube_uv_reflection_fragment:T_,defaultnormal_vertex:E_,displacementmap_pars_vertex:A_,displacementmap_vertex:C_,emissivemap_fragment:R_,emissivemap_pars_fragment:I_,colorspace_fragment:P_,colorspace_pars_fragment:L_,envmap_fragment:D_,envmap_common_pars_fragment:U_,envmap_pars_fragment:N_,envmap_pars_vertex:F_,envmap_physical_pars_fragment:Y_,envmap_vertex:B_,fog_vertex:O_,fog_pars_vertex:z_,fog_fragment:k_,fog_pars_fragment:G_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:H_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:X_,lights_pars_begin:q_,lights_toon_fragment:Z_,lights_toon_pars_fragment:$_,lights_phong_fragment:J_,lights_phong_pars_fragment:K_,lights_physical_fragment:j_,lights_physical_pars_fragment:Q_,lights_fragment_begin:tM,lights_fragment_maps:eM,lights_fragment_end:nM,logdepthbuf_fragment:iM,logdepthbuf_pars_fragment:sM,logdepthbuf_pars_vertex:rM,logdepthbuf_vertex:oM,map_fragment:aM,map_pars_fragment:lM,map_particle_fragment:cM,map_particle_pars_fragment:hM,metalnessmap_fragment:uM,metalnessmap_pars_fragment:fM,morphinstance_vertex:dM,morphcolor_vertex:pM,morphnormal_vertex:mM,morphtarget_pars_vertex:gM,morphtarget_vertex:xM,normal_fragment_begin:yM,normal_fragment_maps:_M,normal_pars_fragment:MM,normal_pars_vertex:vM,normal_vertex:bM,normalmap_pars_fragment:SM,clearcoat_normal_fragment_begin:wM,clearcoat_normal_fragment_maps:TM,clearcoat_pars_fragment:EM,iridescence_pars_fragment:AM,opaque_fragment:CM,packing:RM,premultiplied_alpha_fragment:IM,project_vertex:PM,dithering_fragment:LM,dithering_pars_fragment:DM,roughnessmap_fragment:UM,roughnessmap_pars_fragment:NM,shadowmap_pars_fragment:FM,shadowmap_pars_vertex:BM,shadowmap_vertex:OM,shadowmask_pars_fragment:zM,skinbase_vertex:kM,skinning_pars_vertex:GM,skinning_vertex:VM,skinnormal_vertex:HM,specularmap_fragment:WM,specularmap_pars_fragment:XM,tonemapping_fragment:qM,tonemapping_pars_fragment:YM,transmission_fragment:ZM,transmission_pars_fragment:$M,uv_pars_fragment:JM,uv_pars_vertex:KM,uv_vertex:jM,worldpos_vertex:QM,background_vert:tv,background_frag:ev,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:ov,depth_frag:av,distanceRGBA_vert:lv,distanceRGBA_frag:cv,equirect_vert:hv,equirect_frag:uv,linedashed_vert:fv,linedashed_frag:dv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:xv,meshmatcap_vert:yv,meshmatcap_frag:_v,meshnormal_vert:Mv,meshnormal_frag:vv,meshphong_vert:bv,meshphong_frag:Sv,meshphysical_vert:wv,meshphysical_frag:Tv,meshtoon_vert:Ev,meshtoon_frag:Av,points_vert:Cv,points_frag:Rv,shadow_vert:Iv,shadow_frag:Pv,sprite_vert:Lv,sprite_frag:Dv},Mt={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},qn={basic:{uniforms:mn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:mn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new nt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:mn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:mn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:mn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new nt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:mn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:mn([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:mn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:mn([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:mn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:mn([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:mn([Mt.common,Mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:mn([Mt.lights,Mt.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};qn.physical={uniforms:mn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ch={r:0,b:0,g:0},ir=new si,Uv=new re;function Nv(n,t,e,i,s,r,o){let a=new nt(0),c=r===!0?0:1,l,h,f=null,p=0,d=null;function y(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function m(x){let M=!1,b=y(x);b===null?u(a,c):b&&b.isColor&&(u(b,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,M){let b=y(M);b&&(b.isCubeTexture||b.mapping===Pa)?(h===void 0&&(h=new ee(new We(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:nr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ir.copy(M.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(ir)),h.material.toneMapped=ge.getTransfer(b.colorSpace)!==ve,(f!==b||p!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ee(new ln(2,2),new wn({name:"BackgroundMaterial",uniforms:nr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ge.getTransfer(b.colorSpace)!==ve,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,M){x.getRGB(ch,Ef(n)),i.buffers.color.setClear(ch.r,ch.g,ch.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,u(a,c)},render:m,addToRenderList:g,dispose:_}}function Fv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(S,R,U,B,V){let H=!1,k=f(B,U,R);r!==k&&(r=k,l(r.object)),H=d(S,B,U,V),H&&y(S,B,U,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(S,R,U,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,R,U){let B=U.wireframe===!0,V=i[S.id];V===void 0&&(V={},i[S.id]=V);let H=V[R.id];H===void 0&&(H={},V[R.id]=H);let k=H[B];return k===void 0&&(k=p(c()),H[B]=k),k}function p(S){let R=[],U=[],B=[];for(let V=0;V<e;V++)R[V]=0,U[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,R,U,B){let V=r.attributes,H=R.attributes,k=0,J=U.getAttributes();for(let F in J)if(J[F].location>=0){let ht=V[F],dt=H[F];if(dt===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),ht===void 0||ht.attribute!==dt||dt&&ht.data!==dt.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function y(S,R,U,B){let V={},H=R.attributes,k=0,J=U.getAttributes();for(let F in J)if(J[F].location>=0){let ht=H[F];ht===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));let dt={};dt.attribute=ht,ht&&ht.data&&(dt.data=ht.data),V[F]=dt,k++}r.attributes=V,r.attributesNum=k,r.index=B}function m(){let S=r.newAttributes;for(let R=0,U=S.length;R<U;R++)S[R]=0}function g(S){u(S,0)}function u(S,R){let U=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;U[S]=1,B[S]===0&&(n.enableVertexAttribArray(S),B[S]=1),V[S]!==R&&(n.vertexAttribDivisor(S,R),V[S]=R)}function _(){let S=r.newAttributes,R=r.enabledAttributes;for(let U=0,B=R.length;U<B;U++)R[U]!==S[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function x(S,R,U,B,V,H,k){k===!0?n.vertexAttribIPointer(S,R,U,V,H):n.vertexAttribPointer(S,R,U,B,V,H)}function M(S,R,U,B){m();let V=B.attributes,H=U.getAttributes(),k=R.defaultAttributeValues;for(let J in H){let F=H[J];if(F.location>=0){let rt=V[J];if(rt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){let ht=rt.normalized,dt=rt.itemSize,Ot=t.get(rt);if(Ot===void 0)continue;let ne=Ot.buffer,me=Ot.type,ce=Ot.bytesPerElement,Y=me===n.INT||me===n.UNSIGNED_INT||rt.gpuType===Cc;if(rt.isInterleavedBufferAttribute){let K=rt.data,bt=K.stride,Rt=rt.offset;if(K.isInstancedInterleavedBuffer){for(let Ct=0;Ct<F.locationSize;Ct++)u(F.location+Ct,K.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ct=0;Ct<F.locationSize;Ct++)g(F.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Ct=0;Ct<F.locationSize;Ct++)x(F.location+Ct,dt/F.locationSize,me,ht,bt*ce,(Rt+dt/F.locationSize*Ct)*ce,Y)}else{if(rt.isInstancedBufferAttribute){for(let K=0;K<F.locationSize;K++)u(F.location+K,rt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let K=0;K<F.locationSize;K++)g(F.location+K);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let K=0;K<F.locationSize;K++)x(F.location+K,dt/F.locationSize,me,ht,dt*ce,dt/F.locationSize*K*ce,Y)}}else if(k!==void 0){let ht=k[J];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(F.location,ht);break;case 3:n.vertexAttrib3fv(F.location,ht);break;case 4:n.vertexAttrib4fv(F.location,ht);break;default:n.vertexAttrib1fv(F.location,ht)}}}}_()}function b(){A();for(let S in i){let R=i[S];for(let U in R){let B=R[U];for(let V in B)h(B[V].object),delete B[V];delete R[U]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let U in R){let B=R[U];for(let V in B)h(B[V].object),delete B[V];delete R[U]}delete i[S.id]}function T(S){for(let R in i){let U=i[R];if(U[S.id]===void 0)continue;let B=U[S.id];for(let V in B)h(B[V].object),delete B[V];delete U[S.id]}}function A(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function Bv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let d=0;for(let y=0;y<f;y++)d+=h[y];e.update(d,i,1)}function c(l,h,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let y=0;y<l.length;y++)o(l[y],h[y],p[y]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m]*p[m];e.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ov(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Bn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===eo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ci&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Xn&&!A)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=y>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:b,maxSamples:w}}function zv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||i!==0||s;return s=p,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){let y=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,u=n.get(f);if(!s||y===null||y.length===0||r&&!g)r?h(null):l();else{let _=r?0:i,x=_*4,M=u.clippingState||null;c.value=M,M=h(y,p,x,d);for(let b=0;b!==x;++b)M[b]=e[b];u.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,d,y){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=c.value,y!==!0||g===null){let u=d+m*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<u)&&(g=new Float32Array(u));for(let x=0,M=d;x!==m;++x,M+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function kv(n){let t=new WeakMap;function e(o,a){return a===Qr?o.mapping=tr:a===Ec&&(o.mapping=er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qr||a===Ec)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var oo=4,lm=[.125,.215,.35,.446,.526,.582],or=20,Pf=new Aa,cm=new nt,Lf=null,Df=0,Uf=0,Nf=!1,rr=(1+Math.sqrt(5))/2,ro=1/rr,hm=[new L(-rr,ro,0),new L(rr,ro,0),new L(-ro,0,rr),new L(ro,0,rr),new L(0,rr,-ro),new L(0,rr,ro),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Gv=new L,lo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Gv}=r;Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lf,Df,Uf),this._renderer.xr.enabled=Nf,t.scissorTest=!1,hh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:eo,format:Bn,colorSpace:Ys,depthBuffer:!1},s=um(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=um(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vv(r)),this._blurMaterial=Hv(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Pf)}_sceneToCubeUV(t,e,i,s,r){let c=new hn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(cm),f.toneMapping=li,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let m=new _e({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new ee(new We,m),u=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,u=!0):(m.color.copy(cm),u=!0);for(let x=0;x<6;x++){let M=x%3;M===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):M===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let b=this._cubeSize;hh(s,M*b,x>2?b:0,b,b),f.setRenderTarget(s),u&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;hh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Pf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hm[(s-r-1)%hm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ee(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*or-1),m=r/y,g=isFinite(r)?1+Math.floor(h*m):or;g>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);let u=[],_=0;for(let T=0;T<or;++T){let A=T/m,v=Math.exp(-A*A/2);u.push(v),T===0?_+=v:T<g&&(_+=2*v)}for(let T=0;T<u.length;T++)u[T]=u[T]/_;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=y,p.mipInt.value=x-i;let M=this._sizeLods[s],b=3*M*(s>x-oo?s-x+oo:0),w=4*(this._cubeSize-M);hh(e,b,w,3*M,2*M),c.setRenderTarget(e),c.render(f,Pf)}};function Vv(n){let t=[],e=[],i=[],s=n,r=n-oo+1+lm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-oo?c=lm[o-n+oo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,y=6,m=3,g=2,u=1,_=new Float32Array(m*y*d),x=new Float32Array(g*y*d),M=new Float32Array(u*y*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,A=w>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(v,m*y*w),x.set(p,g*y*w);let S=[w,w,w,w,w,w];M.set(S,u*y*w)}let b=new de;b.setAttribute("position",new oe(_,m)),b.setAttribute("uv",new oe(x,g)),b.setAttribute("faceIndex",new oe(M,u)),t.push(b),s>oo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function um(n,t,e){let i=new Si(n,t,e);return i.texture.mapping=Pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Hv(n,t,e){let i=new Float32Array(or),s=new L(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function fm(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function dm(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Xf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qr||c===Ec,h=c===tr||c===er;if(l||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new lo(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new lo(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Xv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qv(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let d in p)t.update(p[d],n.ARRAY_BUFFER)}function l(f){let p=[],d=f.index,y=f.attributes.position,m=0;if(d!==null){let _=d.array;m=d.version;for(let x=0,M=_.length;x<M;x+=3){let b=_[x+0],w=_[x+1],T=_[x+2];p.push(b,w,w,T,T,b)}}else if(y!==void 0){let _=y.array;m=y.version;for(let x=0,M=_.length/3-1;x<M;x+=3){let b=x+0,w=x+1,T=x+2;p.push(b,w,w,T,T,b)}}else return;let g=new(Tf(p)?ea:ta)(p,1);g.version=m;let u=r.get(f);u&&t.remove(u),r.set(f,g)}function h(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Yv(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function l(p,d,y){y!==0&&(n.drawElementsInstanced(i,d,r,p*o,y),e.update(d,i,y))}function h(p,d,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,y);let g=0;for(let u=0;u<y;u++)g+=d[u];e.update(g,i,1)}function f(p,d,y,m){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)l(p[u]/o,d[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,m,0,y);let u=0;for(let _=0;_<y;_++)u+=d[_]*m[_];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Zv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $v(n,t,e){let i=new WeakMap,s=new we;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let v=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;d===!0&&(x=1),y===!0&&(x=2),m===!0&&(x=3);let M=a.attributes.position.count*x,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*b*4*f),T=new Qo(w,M,b,f);T.type=Xn,T.needsUpdate=!0;let A=x*4;for(let S=0;S<f;S++){let R=g[S],U=u[S],B=_[S],V=M*b*4*S;for(let H=0;H<R.count;H++){let k=H*A;d===!0&&(s.fromBufferAttribute(R,H),w[V+k+0]=s.x,w[V+k+1]=s.y,w[V+k+2]=s.z,w[V+k+3]=0),y===!0&&(s.fromBufferAttribute(U,H),w[V+k+4]=s.x,w[V+k+5]=s.y,w[V+k+6]=s.z,w[V+k+7]=0),m===!0&&(s.fromBufferAttribute(B,H),w[V+k+8]=s.x,w[V+k+9]=s.y,w[V+k+10]=s.z,w[V+k+11]=B.itemSize===4?s.w:1)}}p={count:f,texture:T,size:new $(M,b)},i.set(a,p),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let y=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Jv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Lm=new en,pm=new ha(1,1),Dm=new Qo,Um=new Zl,Nm=new ia,mm=[],gm=[],xm=new Float32Array(16),ym=new Float32Array(9),_m=new Float32Array(4);function co(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=mm[s];if(r===void 0&&(r=new Float32Array(s),mm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function dh(n,t){let e=gm[t];e===void 0&&(e=new Int32Array(t),gm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function eb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;_m.set(i),n.uniformMatrix2fv(this.addr,!1,_m),sn(e,i)}}function nb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;ym.set(i),n.uniformMatrix3fv(this.addr,!1,ym),sn(e,i)}}function ib(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;xm.set(i),n.uniformMatrix4fv(this.addr,!1,xm),sn(e,i)}}function sb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function lb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function fb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pm.compareFunction=vf,r=pm):r=Lm,e.setTexture2D(t||r,s)}function db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Um,s)}function pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Nm,s)}function mb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dm,s)}function gb(n){switch(n){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return tb;case 35674:return eb;case 35675:return nb;case 35676:return ib;case 5124:case 35670:return sb;case 35667:case 35671:return rb;case 35668:case 35672:return ob;case 35669:case 35673:return ab;case 5125:return lb;case 36294:return cb;case 36295:return hb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}function xb(n,t){n.uniform1fv(this.addr,t)}function yb(n,t){let e=co(t,this.size,2);n.uniform2fv(this.addr,e)}function _b(n,t){let e=co(t,this.size,3);n.uniform3fv(this.addr,e)}function Mb(n,t){let e=co(t,this.size,4);n.uniform4fv(this.addr,e)}function vb(n,t){let e=co(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bb(n,t){let e=co(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sb(n,t){let e=co(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wb(n,t){n.uniform1iv(this.addr,t)}function Tb(n,t){n.uniform2iv(this.addr,t)}function Eb(n,t){n.uniform3iv(this.addr,t)}function Ab(n,t){n.uniform4iv(this.addr,t)}function Cb(n,t){n.uniform1uiv(this.addr,t)}function Rb(n,t){n.uniform2uiv(this.addr,t)}function Ib(n,t){n.uniform3uiv(this.addr,t)}function Pb(n,t){n.uniform4uiv(this.addr,t)}function Lb(n,t,e){let i=this.cache,s=t.length,r=dh(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lm,r[o])}function Db(n,t,e){let i=this.cache,s=t.length,r=dh(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Um,r[o])}function Ub(n,t,e){let i=this.cache,s=t.length,r=dh(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nm,r[o])}function Nb(n,t,e){let i=this.cache,s=t.length,r=dh(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dm,r[o])}function Fb(n){switch(n){case 5126:return xb;case 35664:return yb;case 35665:return _b;case 35666:return Mb;case 35674:return vb;case 35675:return bb;case 35676:return Sb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return Eb;case 35669:case 35673:return Ab;case 5125:return Cb;case 36294:return Rb;case 36295:return Ib;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Nb}}var Bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gb(e.type)}},Of=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fb(e.type)}},zf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ff=/(\w+)(\])?(\[|\.)?/g;function Mm(n,t){n.seq.push(t),n.map[t.id]=t}function Bb(n,t,e){let i=n.name,s=i.length;for(Ff.lastIndex=0;;){let r=Ff.exec(i),o=Ff.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mm(e,l===void 0?new Bf(a,n,t):new Of(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new zf(a),Mm(e,f)),e=f}}}var ao=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Bb(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function vm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ob=37297,zb=0;function kb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var bm=new jt;function Gb(n){ge._getMatrix(bm,ge.workingColorSpace,n);let t=`mat3( ${bm.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case Jo:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Sm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kb(n.getShaderSource(t),a)}else return r}function Vb(n,t){let e=Gb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hb(n,t){let e;switch(t){case U0:e="Linear";break;case N0:e="Reinhard";break;case F0:e="Cineon";break;case Tc:e="ACESFilmic";break;case O0:e="AgX";break;case z0:e="Neutral";break;case B0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uh=new L;function Wb(){ge.getLuminanceCoefficients(uh);let n=uh.x.toFixed(4),t=uh.y.toFixed(4),e=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function qb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ba(n){return n!==""}function wm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(n){return n.replace(Zb,Jb)}var $b=new Map;function Jb(n,t){let e=Qt[t];if(e===void 0){let i=$b.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kf(e)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(n){return n.replace(Kb,jb)}function jb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Am(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ia?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===d0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function t2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===er&&(t="ENVMAP_MODE_REFRACTION"),t}function n2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case uf:t="ENVMAP_BLENDING_MULTIPLY";break;case L0:t="ENVMAP_BLENDING_MIX";break;case D0:t="ENVMAP_BLENDING_ADD";break}return t}function i2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function s2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Qb(e),l=t2(e),h=e2(e),f=n2(e),p=i2(e),d=Xb(e),y=qb(r),m=s.createProgram(),g,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ba).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ba).join(`
`),u.length>0&&(u+=`
`)):(g=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),u=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Qt.tonemapping_pars_fragment:"",e.toneMapping!==li?Hb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Vb("linearToOutputTexel",e.outputColorSpace),Wb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),o=kf(o),o=wm(o,e),o=Tm(o,e),a=kf(a),a=wm(a,e),a=Tm(a,e),o=Em(o),a=Em(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=_+g+o,M=_+u+a,b=vm(s,s.VERTEX_SHADER,x),w=vm(s,s.FRAGMENT_SHADER,M);s.attachShader(m,b),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(w)||"",H=U.trim(),k=B.trim(),J=V.trim(),F=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,w);else{let ht=Sm(s,b,"vertex"),dt=Sm(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ht+`
`+dt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||J==="")&&(rt=!1);rt&&(R.diagnostics={runnable:F,programLog:H,vertexShader:{log:k,prefix:g},fragmentShader:{log:J,prefix:u}})}s.deleteShader(b),s.deleteShader(w),A=new ao(s,m),v=Yb(s,m)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,Ob)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}var r2=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vf(t),e.set(t,i)),i}},Vf=class{constructor(t){this.id=r2++,this.code=t,this.usedTimes=0}};function o2(n,t,e,i,s,r,o){let a=new Hr,c=new Gf,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,R,U,B){let V=U.fog,H=B.geometry,k=v.isMeshStandardMaterial?U.environment:null,J=(v.isMeshStandardMaterial?e:t).get(v.envMap||k),F=J&&J.mapping===Pa?J.image.height:null,rt=y[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,dt=ht!==void 0?ht.length:0,Ot=0;H.morphAttributes.position!==void 0&&(Ot=1),H.morphAttributes.normal!==void 0&&(Ot=2),H.morphAttributes.color!==void 0&&(Ot=3);let ne,me,ce,Y;if(rt){let ye=qn[rt];ne=ye.vertexShader,me=ye.fragmentShader}else ne=v.vertexShader,me=v.fragmentShader,c.update(v),ce=c.getVertexShaderID(v),Y=c.getFragmentShaderID(v);let K=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Rt=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,he=!!v.map,Re=!!v.matcap,D=!!J,st=!!v.aoMap,tt=!!v.lightMap,Q=!!v.bumpMap,j=!!v.normalMap,gt=!!v.displacementMap,ot=!!v.emissiveMap,xt=!!v.metalnessMap,Jt=!!v.roughnessMap,$t=v.anisotropy>0,I=v.clearcoat>0,E=v.dispersion>0,G=v.iridescence>0,q=v.sheen>0,it=v.transmission>0,Z=$t&&!!v.anisotropyMap,Nt=I&&!!v.clearcoatMap,pt=I&&!!v.clearcoatNormalMap,Lt=I&&!!v.clearcoatRoughnessMap,Dt=G&&!!v.iridescenceMap,lt=G&&!!v.iridescenceThicknessMap,wt=q&&!!v.sheenColorMap,qt=q&&!!v.sheenRoughnessMap,Ft=!!v.specularMap,vt=!!v.specularColorMap,te=!!v.specularIntensityMap,N=it&&!!v.transmissionMap,ft=it&&!!v.thicknessMap,_t=!!v.gradientMap,At=!!v.alphaMap,ct=v.alphaTest>0,et=!!v.alphaHash,Ut=!!v.extensions,Kt=li;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let Ie={shaderID:rt,shaderType:v.type,shaderName:v.name,vertexShader:ne,fragmentShader:me,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&B.instanceColor!==null,instancingMorph:Rt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ys,alphaToCoverage:!!v.alphaToCoverage,map:he,matcap:Re,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:F,aoMap:st,lightMap:tt,bumpMap:Q,normalMap:j,displacementMap:p&&gt,emissiveMap:ot,normalMapObjectSpace:j&&v.normalMapType===W0,normalMapTangentSpace:j&&v.normalMapType===Mf,metalnessMap:xt,roughnessMap:Jt,anisotropy:$t,anisotropyMap:Z,clearcoat:I,clearcoatMap:Nt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Lt,dispersion:E,iridescence:G,iridescenceMap:Dt,iridescenceThicknessMap:lt,sheen:q,sheenColorMap:wt,sheenRoughnessMap:qt,specularMap:Ft,specularColorMap:vt,specularIntensityMap:te,transmission:it,transmissionMap:N,thicknessMap:ft,gradientMap:_t,opaque:v.transparent===!1&&v.blending===Xs&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:ct,alphaHash:et,combine:v.combine,mapUv:he&&m(v.map.channel),aoMapUv:st&&m(v.aoMap.channel),lightMapUv:tt&&m(v.lightMap.channel),bumpMapUv:Q&&m(v.bumpMap.channel),normalMapUv:j&&m(v.normalMap.channel),displacementMapUv:gt&&m(v.displacementMap.channel),emissiveMapUv:ot&&m(v.emissiveMap.channel),metalnessMapUv:xt&&m(v.metalnessMap.channel),roughnessMapUv:Jt&&m(v.roughnessMap.channel),anisotropyMapUv:Z&&m(v.anisotropyMap.channel),clearcoatMapUv:Nt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:pt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:qt&&m(v.sheenRoughnessMap.channel),specularMapUv:Ft&&m(v.specularMap.channel),specularColorMapUv:vt&&m(v.specularColorMap.channel),specularIntensityMapUv:te&&m(v.specularIntensityMap.channel),transmissionMapUv:N&&m(v.transmissionMap.channel),thicknessMapUv:ft&&m(v.thicknessMap.channel),alphaMapUv:At&&m(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(j||$t),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(he||At),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:he&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:ot&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pe,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ut&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&v.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function u(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(_(S,v),x(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function x(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let S=y[v.type],R;if(S){let U=qn[S];R=em.clone(U.uniforms)}else R=v.uniforms;return R}function b(v,S){let R;for(let U=0,B=h.length;U<B;U++){let V=h[U];if(V.cacheKey===S){R=V,++R.usedTimes;break}}return R===void 0&&(R=new s2(n,S,v,r),h.push(R)),R}function w(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function T(v){c.remove(v)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:M,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:A}}function a2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function l2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Cm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,d,y,m,g){let u=n[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=y,u.renderOrder=f.renderOrder,u.z=m,u.group=g),t++,u}function a(f,p,d,y,m,g){let u=o(f,p,d,y,m,g);d.transmission>0?i.push(u):d.transparent===!0?s.push(u):e.push(u)}function c(f,p,d,y,m,g){let u=o(f,p,d,y,m,g);d.transmission>0?i.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||l2),i.length>1&&i.sort(p||Cm),s.length>1&&s.sort(p||Cm)}function h(){for(let f=t,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function c2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Rm,n.set(i,[o])):s>=r.length?(o=new Rm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function h2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new nt};break;case"SpotLight":e={position:new L,direction:new L,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":e={color:new nt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function u2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var f2=0;function d2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function p2(n){let t=new h2,e=u2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new re,o=new re;function a(l){let h=0,f=0,p=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,y=0,m=0,g=0,u=0,_=0,x=0,M=0,b=0,w=0,T=0;l.sort(d2);for(let v=0,S=l.length;v<S;v++){let R=l[v],U=R.color,B=R.intensity,V=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*B,f+=U.g*B,p+=U.b*B;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],B);T++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,F=e.get(R);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=k,d++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(U).multiplyScalar(B),k.distance=V,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[m]=k;let J=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,J.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[m]=J.matrix,R.castShadow){let F=e.get(R);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,i.spotShadow[m]=F,i.spotShadowMap[m]=H,M++}m++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(U).multiplyScalar(B),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=k,g++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let J=R.shadow,F=e.get(R);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,F.shadowCameraNear=J.camera.near,F.shadowCameraFar=J.camera.far,i.pointShadow[y]=F,i.pointShadowMap[y]=H,i.pointShadowMatrix[y]=R.shadow.matrix,x++}i.point[y]=k,y++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(B),k.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[u]=k,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==d||A.pointLength!==y||A.spotLength!==m||A.rectAreaLength!==g||A.hemiLength!==u||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==M||A.numSpotMaps!==b||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=m,i.rectArea.length=g,i.point.length=y,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,A.directionalLength=d,A.pointLength=y,A.spotLength=m,A.rectAreaLength=g,A.hemiLength=u,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=M,A.numSpotMaps=b,A.numLightProbes=T,i.version=f2++)}function c(l,h){let f=0,p=0,d=0,y=0,m=0,g=h.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let x=l[u];if(x.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(x.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function Im(n){let t=new p2(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function m2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Im(n),t.set(s,[a])):r>=o.length?(a=new Im(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var g2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function y2(n,t,e){let i=new Zr,s=new $,r=new $,o=new we,a=new rc({depthPacking:H0}),c=new oc,l={},h=e.maxTextureSize,f={[Zi]:fn,[fn]:Zi,[Pe]:Pe},p=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:g2,fragmentShader:x2}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let y=new de;y.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ee(y,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let u=this.type;this.render=function(w,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ki),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=u!==Ti&&this.type===Ti,V=u===Ti&&this.type!==Ti;for(let H=0,k=w.length;H<k;H++){let J=w[H],F=J.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let rt=F.getFrameExtents();if(s.multiply(rt),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,F.mapSize.y=r.y)),F.map===null||B===!0||V===!0){let dt=this.type!==Ti?{minFilter:Sn,magFilter:Sn}:{};F.map!==null&&F.map.dispose(),F.map=new Si(s.x,s.y,dt),F.map.texture.name=J.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let ht=F.getViewportCount();for(let dt=0;dt<ht;dt++){let Ot=F.getViewport(dt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),U.viewport(o),F.updateMatrices(J,dt),i=F.getFrustum(),M(T,A,F.camera,J,this.type)}F.isPointLightShadow!==!0&&this.type===Ti&&_(F,A),F.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(v,S,R)};function _(w,T){let A=t.update(m);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Si(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,A,p,m,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,A,d,m,null)}function x(w,T,A,v){let S=null,R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)S=R;else if(S=A.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=S.uuid,B=T.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let H=V[B];H===void 0&&(H=S.clone(),V[B]=H,T.addEventListener("dispose",b)),S=H}if(S.visible=T.visible,S.wireframe=T.wireframe,v===Ti?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=n.properties.get(S);U.light=A}return S}function M(w,T,A,v,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Ti)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let B=t.update(w),V=w.material;if(Array.isArray(V)){let H=B.groups;for(let k=0,J=H.length;k<J;k++){let F=H[k],rt=V[F.materialIndex];if(rt&&rt.visible){let ht=x(w,rt,v,S);w.onBeforeShadow(n,w,T,A,B,ht,F),n.renderBufferDirect(A,null,B,ht,w,F),w.onAfterShadow(n,w,T,A,B,ht,F)}}}else if(V.visible){let H=x(w,V,v,S);w.onBeforeShadow(n,w,T,A,B,H,null),n.renderBufferDirect(A,null,B,H,w,null),w.onAfterShadow(n,w,T,A,B,H,null)}}let U=w.children;for(let B=0,V=U.length;B<V;B++)M(U[B],T,A,v,S)}function b(w){w.target.removeEventListener("dispose",b);for(let A in l){let v=l[A],S=w.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var _2={[yc]:_c,[Mc]:Sc,[vc]:wc,[qs]:bc,[_c]:yc,[Sc]:Mc,[wc]:vc,[bc]:qs};function M2(n,t){function e(){let N=!1,ft=new we,_t=null,At=new we(0,0,0,0);return{setMask:function(ct){_t!==ct&&!N&&(n.colorMask(ct,ct,ct,ct),_t=ct)},setLocked:function(ct){N=ct},setClear:function(ct,et,Ut,Kt,Ie){Ie===!0&&(ct*=Kt,et*=Kt,Ut*=Kt),ft.set(ct,et,Ut,Kt),At.equals(ft)===!1&&(n.clearColor(ct,et,Ut,Kt),At.copy(ft))},reset:function(){N=!1,_t=null,At.set(-1,0,0,0)}}}function i(){let N=!1,ft=!1,_t=null,At=null,ct=null;return{setReversed:function(et){if(ft!==et){let Ut=t.get("EXT_clip_control");et?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ft=et;let Kt=ct;ct=null,this.setClear(Kt)}},getReversed:function(){return ft},setTest:function(et){et?K(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(et){_t!==et&&!N&&(n.depthMask(et),_t=et)},setFunc:function(et){if(ft&&(et=_2[et]),At!==et){switch(et){case yc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case Mc:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case bc:n.depthFunc(n.GEQUAL);break;case Sc:n.depthFunc(n.GREATER);break;case wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=et}},setLocked:function(et){N=et},setClear:function(et){ct!==et&&(ft&&(et=1-et),n.clearDepth(et),ct=et)},reset:function(){N=!1,_t=null,At=null,ct=null,ft=!1}}}function s(){let N=!1,ft=null,_t=null,At=null,ct=null,et=null,Ut=null,Kt=null,Ie=null;return{setTest:function(ye){N||(ye?K(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(ye){ft!==ye&&!N&&(n.stencilMask(ye),ft=ye)},setFunc:function(ye,ki,vi){(_t!==ye||At!==ki||ct!==vi)&&(n.stencilFunc(ye,ki,vi),_t=ye,At=ki,ct=vi)},setOp:function(ye,ki,vi){(et!==ye||Ut!==ki||Kt!==vi)&&(n.stencilOp(ye,ki,vi),et=ye,Ut=ki,Kt=vi)},setLocked:function(ye){N=ye},setClear:function(ye){Ie!==ye&&(n.clearStencil(ye),Ie=ye)},reset:function(){N=!1,ft=null,_t=null,At=null,ct=null,et=null,Ut=null,Kt=null,Ie=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,d=[],y=null,m=!1,g=null,u=null,_=null,x=null,M=null,b=null,w=null,T=new nt(0,0,0),A=0,v=!1,S=null,R=null,U=null,B=null,V=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=J>=1):F.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=J>=2);let rt=null,ht={},dt=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),ne=new we().fromArray(dt),me=new we().fromArray(Ot);function ce(N,ft,_t,At){let ct=new Uint8Array(4),et=n.createTexture();n.bindTexture(N,et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<_t;Ut++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(ft+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return et}let Y={};Y[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(qs),Q(!1),j(af),K(n.CULL_FACE),st(Ki);function K(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function bt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Rt(N,ft){return f[N]!==ft?(n.bindFramebuffer(N,ft),f[N]=ft,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ft),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ct(N,ft){let _t=d,At=!1;if(N){_t=p.get(ft),_t===void 0&&(_t=[],p.set(ft,_t));let ct=N.textures;if(_t.length!==ct.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Ut=ct.length;et<Ut;et++)_t[et]=n.COLOR_ATTACHMENT0+et;_t.length=ct.length,At=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,At=!0);At&&n.drawBuffers(_t)}function he(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let Re={[ys]:n.FUNC_ADD,[m0]:n.FUNC_SUBTRACT,[g0]:n.FUNC_REVERSE_SUBTRACT};Re[x0]=n.MIN,Re[y0]=n.MAX;let D={[_0]:n.ZERO,[M0]:n.ONE,[v0]:n.SRC_COLOR,[Gl]:n.SRC_ALPHA,[A0]:n.SRC_ALPHA_SATURATE,[T0]:n.DST_COLOR,[S0]:n.DST_ALPHA,[b0]:n.ONE_MINUS_SRC_COLOR,[Vl]:n.ONE_MINUS_SRC_ALPHA,[E0]:n.ONE_MINUS_DST_COLOR,[w0]:n.ONE_MINUS_DST_ALPHA,[C0]:n.CONSTANT_COLOR,[R0]:n.ONE_MINUS_CONSTANT_COLOR,[I0]:n.CONSTANT_ALPHA,[P0]:n.ONE_MINUS_CONSTANT_ALPHA};function st(N,ft,_t,At,ct,et,Ut,Kt,Ie,ye){if(N===Ki){m===!0&&(bt(n.BLEND),m=!1);return}if(m===!1&&(K(n.BLEND),m=!0),N!==p0){if(N!==g||ye!==v){if((u!==ys||M!==ys)&&(n.blendEquation(n.FUNC_ADD),u=ys,M=ys),ye)switch(N){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lf:n.blendFunc(n.ONE,n.ONE);break;case cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,x=null,b=null,w=null,T.set(0,0,0),A=0,g=N,v=ye}return}ct=ct||ft,et=et||_t,Ut=Ut||At,(ft!==u||ct!==M)&&(n.blendEquationSeparate(Re[ft],Re[ct]),u=ft,M=ct),(_t!==_||At!==x||et!==b||Ut!==w)&&(n.blendFuncSeparate(D[_t],D[At],D[et],D[Ut]),_=_t,x=At,b=et,w=Ut),(Kt.equals(T)===!1||Ie!==A)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Ie),T.copy(Kt),A=Ie),g=N,v=!1}function tt(N,ft){N.side===Pe?bt(n.CULL_FACE):K(n.CULL_FACE);let _t=N.side===fn;ft&&(_t=!_t),Q(_t),N.blending===Xs&&N.transparent===!1?st(Ki):st(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let At=N.stencilWrite;a.setTest(At),At&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function j(N){N!==u0?(K(n.CULL_FACE),N!==R&&(N===af?n.cullFace(n.BACK):N===f0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),R=N}function gt(N){N!==U&&(k&&n.lineWidth(N),U=N)}function ot(N,ft,_t){N?(K(n.POLYGON_OFFSET_FILL),(B!==ft||V!==_t)&&(n.polygonOffset(ft,_t),B=ft,V=_t)):bt(n.POLYGON_OFFSET_FILL)}function xt(N){N?K(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function Jt(N){N===void 0&&(N=n.TEXTURE0+H-1),rt!==N&&(n.activeTexture(N),rt=N)}function $t(N,ft,_t){_t===void 0&&(rt===null?_t=n.TEXTURE0+H-1:_t=rt);let At=ht[_t];At===void 0&&(At={type:void 0,texture:void 0},ht[_t]=At),(At.type!==N||At.texture!==ft)&&(rt!==_t&&(n.activeTexture(_t),rt=_t),n.bindTexture(N,ft||Y[N]),At.type=N,At.texture=ft)}function I(){let N=ht[rt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function qt(N){me.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),me.copy(N))}function Ft(N,ft){let _t=l.get(ft);_t===void 0&&(_t=new WeakMap,l.set(ft,_t));let At=_t.get(N);At===void 0&&(At=n.getUniformBlockIndex(ft,N.name),_t.set(N,At))}function vt(N,ft){let At=l.get(ft).get(N);c.get(ft)!==At&&(n.uniformBlockBinding(ft,At,N.__bindingPointIndex),c.set(ft,At))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,ht={},f={},p=new WeakMap,d=[],y=null,m=!1,g=null,u=null,_=null,x=null,M=null,b=null,w=null,T=new nt(0,0,0),A=0,v=!1,S=null,R=null,U=null,B=null,V=null,ne.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:bt,bindFramebuffer:Rt,drawBuffers:Ct,useProgram:he,setBlending:st,setMaterial:tt,setFlipSided:Q,setCullFace:j,setLineWidth:gt,setPolygonOffset:ot,setScissorTest:xt,activeTexture:Jt,bindTexture:$t,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Dt,texImage3D:lt,updateUBOMapping:Ft,uniformBlockBinding:vt,texStorage2D:pt,texStorage3D:Lt,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Nt,scissor:wt,viewport:qt,reset:te}}function v2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $,h=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,E){return d?new OffscreenCanvas(I,E):jo("canvas")}function m(I,E,G){let q=1,it=$t(I);if((it.width>G||it.height>G)&&(q=G/Math.max(it.width,it.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(q*it.width),Nt=Math.floor(q*it.height);f===void 0&&(f=y(Z,Nt));let pt=E?y(Z,Nt):f;return pt.width=Z,pt.height=Nt,pt.getContext("2d").drawImage(I,0,0,Z,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Nt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function g(I){return I.generateMipmaps}function u(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(I,E,G,q,it=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=E;if(E===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),E===n.RGBA){let Nt=it?Jo:ge.getTransfer(q);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=Nt===ve?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(I,E){let G;return I?E===null||E===Es||E===no?G=n.DEPTH24_STENCIL8:E===Xn?G=n.DEPTH32F_STENCIL8:E===to&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Es||E===no?G=n.DEPTH_COMPONENT24:E===Xn?G=n.DEPTH_COMPONENT32F:E===to&&(G=n.DEPTH_COMPONENT16),G}function b(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==yn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){let E=I.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),S(E)}function A(I){let E=i.get(I);if(E.__webglInit===void 0)return;let G=I.source,q=p.get(G);if(q){let it=q[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&v(I),Object.keys(q).length===0&&p.delete(G)}i.remove(I)}function v(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let G=I.source,q=p.get(G);delete q[E.__cacheKey],o.memory.textures--}function S(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let it=0;it<E.__webglFramebuffer[q].length;it++)n.deleteFramebuffer(E.__webglFramebuffer[q][it]);else n.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)n.deleteFramebuffer(E.__webglFramebuffer[q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=I.textures;for(let q=0,it=G.length;q<it;q++){let Z=i.get(G[q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[q])}i.remove(I)}let R=0;function U(){R=0}function B(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function V(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function H(I,E){let G=i.get(I);if(I.isVideoTexture&&xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function k(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Y(G,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function J(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Y(G,I,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function F(I,E){let G=i.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let rt={[_s]:n.REPEAT,[xs]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},ht={[Sn]:n.NEAREST,[G0]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Ac]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},dt={[X0]:n.NEVER,[K0]:n.ALWAYS,[q0]:n.LESS,[vf]:n.LEQUAL,[Y0]:n.EQUAL,[J0]:n.GEQUAL,[Z0]:n.GREATER,[$0]:n.NOTEQUAL};function Ot(I,E){if(E.type===Xn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===yn||E.magFilter===Ac||E.magFilter===La||E.magFilter===Ei||E.minFilter===yn||E.minFilter===Ac||E.minFilter===La||E.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,rt[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,rt[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,rt[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ht[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==La&&E.minFilter!==Ei||E.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ne(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));let q=E.source,it=p.get(q);it===void 0&&(it={},p.set(q,it));let Z=V(E);if(Z!==I.__cacheKey){it[Z]===void 0&&(it[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[Z].usedTimes++;let Nt=it[I.__cacheKey];Nt!==void 0&&(it[I.__cacheKey].usedTimes--,Nt.usedTimes===0&&v(E)),I.__cacheKey=Z,I.__webglTexture=it[Z].texture}return G}function me(I,E,G){return Math.floor(Math.floor(I/G)/E)}function ce(I,E,G,q){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,q,E.data);else{Z.sort((lt,wt)=>lt.start-wt.start);let Nt=0;for(let lt=1;lt<Z.length;lt++){let wt=Z[Nt],qt=Z[lt],Ft=wt.start+wt.count,vt=me(qt.start,E.width,4),te=me(wt.start,E.width,4);qt.start<=Ft+1&&vt===te&&me(qt.start+qt.count-1,E.width,4)===vt?wt.count=Math.max(wt.count,qt.start+qt.count-wt.start):(++Nt,Z[Nt]=qt)}Z.length=Nt+1;let pt=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let lt=0,wt=Z.length;lt<wt;lt++){let qt=Z[lt],Ft=Math.floor(qt.start/4),vt=Math.ceil(qt.count/4),te=Ft%E.width,N=Math.floor(Ft/E.width),ft=vt,_t=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,te),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,te,N,ft,_t,G,q,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Y(I,E,G){let q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=n.TEXTURE_3D);let it=ne(I,E),Z=E.source;e.bindTexture(q,I.__webglTexture,n.TEXTURE0+G);let Nt=i.get(Z);if(Z.version!==Nt.__version||it===!0){e.activeTexture(n.TEXTURE0+G);let pt=ge.getPrimaries(ge.workingColorSpace),Lt=E.colorSpace===ji?null:ge.getPrimaries(E.colorSpace),Dt=E.colorSpace===ji||pt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let lt=m(E.image,!1,s.maxTextureSize);lt=Jt(E,lt);let wt=r.convert(E.format,E.colorSpace),qt=r.convert(E.type),Ft=x(E.internalFormat,wt,qt,E.colorSpace,E.isVideoTexture);Ot(q,E);let vt,te=E.mipmaps,N=E.isVideoTexture!==!0,ft=Nt.__version===void 0||it===!0,_t=Z.dataReady,At=b(E,lt);if(E.isDepthTexture)Ft=M(E.format===io,E.type),ft&&(N?e.texStorage2D(n.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,lt.width,lt.height,0,wt,qt,null));else if(E.isDataTexture)if(te.length>0){N&&ft&&e.texStorage2D(n.TEXTURE_2D,At,Ft,te[0].width,te[0].height);for(let ct=0,et=te.length;ct<et;ct++)vt=te[ct],N?_t&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,wt,qt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,Ft,vt.width,vt.height,0,wt,qt,vt.data);E.generateMipmaps=!1}else N?(ft&&e.texStorage2D(n.TEXTURE_2D,At,Ft,lt.width,lt.height),_t&&ce(E,lt,wt,qt)):e.texImage2D(n.TEXTURE_2D,0,Ft,lt.width,lt.height,0,wt,qt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ft,te[0].width,te[0].height,lt.depth);for(let ct=0,et=te.length;ct<et;ct++)if(vt=te[ct],E.format!==Bn)if(wt!==null)if(N){if(_t)if(E.layerUpdates.size>0){let Ut=If(vt.width,vt.height,E.format,E.type);for(let Kt of E.layerUpdates){let Ie=vt.data.subarray(Kt*Ut/vt.data.BYTES_PER_ELEMENT,(Kt+1)*Ut/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Kt,vt.width,vt.height,1,wt,Ie)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,lt.depth,wt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Ft,vt.width,vt.height,lt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,lt.depth,wt,qt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Ft,vt.width,vt.height,lt.depth,0,wt,qt,vt.data)}else{N&&ft&&e.texStorage2D(n.TEXTURE_2D,At,Ft,te[0].width,te[0].height);for(let ct=0,et=te.length;ct<et;ct++)vt=te[ct],E.format!==Bn?wt!==null?N?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,wt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Ft,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?_t&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,wt,qt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,Ft,vt.width,vt.height,0,wt,qt,vt.data)}else if(E.isDataArrayTexture)if(N){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ft,lt.width,lt.height,lt.depth),_t)if(E.layerUpdates.size>0){let ct=If(lt.width,lt.height,E.format,E.type);for(let et of E.layerUpdates){let Ut=lt.data.subarray(et*ct/lt.data.BYTES_PER_ELEMENT,(et+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,wt,qt,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,wt,qt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,wt,qt,lt.data);else if(E.isData3DTexture)N?(ft&&e.texStorage3D(n.TEXTURE_3D,At,Ft,lt.width,lt.height,lt.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,wt,qt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,wt,qt,lt.data);else if(E.isFramebufferTexture){if(ft)if(N)e.texStorage2D(n.TEXTURE_2D,At,Ft,lt.width,lt.height);else{let ct=lt.width,et=lt.height;for(let Ut=0;Ut<At;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,Ft,ct,et,0,wt,qt,null),ct>>=1,et>>=1}}else if(te.length>0){if(N&&ft){let ct=$t(te[0]);e.texStorage2D(n.TEXTURE_2D,At,Ft,ct.width,ct.height)}for(let ct=0,et=te.length;ct<et;ct++)vt=te[ct],N?_t&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,wt,qt,vt):e.texImage2D(n.TEXTURE_2D,ct,Ft,wt,qt,vt);E.generateMipmaps=!1}else if(N){if(ft){let ct=$t(lt);e.texStorage2D(n.TEXTURE_2D,At,Ft,ct.width,ct.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,qt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,wt,qt,lt);g(E)&&u(q),Nt.__version=Z.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function K(I,E,G){if(E.image.length!==6)return;let q=ne(I,E),it=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let Z=i.get(it);if(it.version!==Z.__version||q===!0){e.activeTexture(n.TEXTURE0+G);let Nt=ge.getPrimaries(ge.workingColorSpace),pt=E.colorSpace===ji?null:ge.getPrimaries(E.colorSpace),Lt=E.colorSpace===ji||Nt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!Dt&&!lt?wt[et]=m(E.image[et],!0,s.maxCubemapSize):wt[et]=lt?E.image[et].image:E.image[et],wt[et]=Jt(E,wt[et]);let qt=wt[0],Ft=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),te=x(E.internalFormat,Ft,vt,E.colorSpace),N=E.isVideoTexture!==!0,ft=Z.__version===void 0||q===!0,_t=it.dataReady,At=b(E,qt);Ot(n.TEXTURE_CUBE_MAP,E);let ct;if(Dt){N&&ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,te,qt.width,qt.height);for(let et=0;et<6;et++){ct=wt[et].mipmaps;for(let Ut=0;Ut<ct.length;Ut++){let Kt=ct[Ut];E.format!==Bn?Ft!==null?N?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,0,0,Kt.width,Kt.height,Ft,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,te,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,0,0,Kt.width,Kt.height,Ft,vt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,te,Kt.width,Kt.height,0,Ft,vt,Kt.data)}}}else{if(ct=E.mipmaps,N&&ft){ct.length>0&&At++;let et=$t(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,te,et.width,et.height)}for(let et=0;et<6;et++)if(lt){N?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,Ft,vt,wt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,te,wt[et].width,wt[et].height,0,Ft,vt,wt[et].data);for(let Ut=0;Ut<ct.length;Ut++){let Ie=ct[Ut].image[et].image;N?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,0,0,Ie.width,Ie.height,Ft,vt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,te,Ie.width,Ie.height,0,Ft,vt,Ie.data)}}else{N?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ft,vt,wt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,te,Ft,vt,wt[et]);for(let Ut=0;Ut<ct.length;Ut++){let Kt=ct[Ut];N?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,0,0,Ft,vt,Kt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,te,Ft,vt,Kt.image[et])}}}g(E)&&u(n.TEXTURE_CUBE_MAP),Z.__version=it.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function bt(I,E,G,q,it,Z){let Nt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),Lt=x(G.internalFormat,Nt,pt,G.colorSpace),Dt=i.get(E),lt=i.get(G);if(lt.__renderTarget=E,!Dt.__hasExternalTextures){let wt=Math.max(1,E.width>>Z),qt=Math.max(1,E.height>>Z);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Lt,wt,qt,E.depth,0,Nt,pt,null):e.texImage2D(it,Z,Lt,wt,qt,0,Nt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,it,lt.__webglTexture,0,gt(E)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,it,lt.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(I,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let q=E.depthTexture,it=q&&q.isDepthTexture?q.type:null,Z=M(E.stencilBuffer,it),Nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=gt(E);ot(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Z,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Z,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,I)}else{let q=E.textures;for(let it=0;it<q.length;it++){let Z=q[it],Nt=r.convert(Z.format,Z.colorSpace),pt=r.convert(Z.type),Lt=x(Z.internalFormat,Nt,pt,Z.colorSpace),Dt=gt(E);G&&ot(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Lt,E.width,E.height):ot(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let it=q.__webglTexture,Z=gt(E);if(E.depthTexture.format===zr)ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(E.depthTexture.format===io)ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function he(I){let E=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",it)};q.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=q}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?Ct(E.__webglFramebuffer[0],I):Ct(E.__webglFramebuffer,I)}else if(G){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=n.createRenderbuffer(),Rt(E.__webglDepthbuffer[q],I,!1);else{let it=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Rt(E.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(I,E,G){let q=i.get(I);E!==void 0&&bt(q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&he(I)}function D(I){let E=I.texture,G=i.get(I),q=i.get(E);I.addEventListener("dispose",T);let it=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Nt=it.length>1;if(Nt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=E.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)G.__webglFramebuffer[pt][Lt]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let pt=0,Lt=it.length;pt<Lt;pt++){let Dt=i.get(it[pt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ot(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){let Lt=it[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let Dt=r.convert(Lt.format,Lt.colorSpace),lt=r.convert(Lt.type),wt=x(Lt.internalFormat,Dt,lt,Lt.colorSpace,I.isXRRenderTarget===!0),qt=gt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,wt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)bt(G.__webglFramebuffer[pt][Lt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt);else bt(G.__webglFramebuffer[pt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(E)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let pt=0,Lt=it.length;pt<Lt;pt++){let Dt=it[pt],lt=i.get(Dt),wt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(wt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,lt.__webglTexture),Ot(wt,Dt),bt(G.__webglFramebuffer,I,Dt,n.COLOR_ATTACHMENT0+pt,wt,0),g(Dt)&&u(wt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),Ot(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)bt(G.__webglFramebuffer[Lt],I,E,n.COLOR_ATTACHMENT0,pt,Lt);else bt(G.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,pt,0);g(E)&&u(pt),e.unbindTexture()}I.depthBuffer&&he(I)}function st(I){let E=I.textures;for(let G=0,q=E.length;G<q;G++){let it=E[G];if(g(it)){let Z=_(I),Nt=i.get(it).__webglTexture;e.bindTexture(Z,Nt),u(Z),e.unbindTexture()}}}let tt=[],Q=[];function j(I){if(I.samples>0){if(ot(I)===!1){let E=I.textures,G=I.width,q=I.height,it=n.COLOR_BUFFER_BIT,Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(I),pt=E.length>1;if(pt)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Lt=I.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let lt=i.get(E[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,it,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+Dt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(tt.push(Z),Q.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let lt=i.get(E[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function gt(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Jt(I,E){let G=I.colorSpace,q=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Ys&&G!==ji&&(ge.getTransfer(G)===ve?(q!==Bn||it!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=F,this.rebindTextures=Re,this.setupRenderTarget=D,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ot}function b2(n,t){function e(i,s=ji){let r,o=ge.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===df)return n.BYTE;if(i===pf)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===Es)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===eo)return n.HALF_FLOAT;if(i===xf)return n.ALPHA;if(i===yf)return n.RGB;if(i===Bn)return n.RGBA;if(i===zr)return n.DEPTH_COMPONENT;if(i===io)return n.DEPTH_STENCIL;if(i===Pc)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===_f)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Uc)return n.RGBA_INTEGER;if(i===Da||i===Ua||i===Na||i===Fa)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Fc||i===Bc||i===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===kc||i===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zc||i===kc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vc||i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===th||i===eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===th)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nh)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rh||i===oh||i===ah||i===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var S2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wn({vertexShader:S2,fragmentShader:w2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wf=class extends $i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,y=null,m=typeof XRWebGLBinding<"u",g=new Hf,u={},_=e.getContextAttributes(),x=null,M=null,b=[],w=[],T=new $,A=null,v=new hn;v.viewport=new we;let S=new hn;S.viewport=new we;let R=[v,S],U=new xc,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=b[Y];return K===void 0&&(K=new Wr,b[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=b[Y];return K===void 0&&(K=new Wr,b[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=b[Y];return K===void 0&&(K=new Wr,b[Y]=K),K.getHandSpace()};function H(Y){let K=w.indexOf(Y.inputSource);if(K===-1)return;let bt=b[K];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,l||o),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<b.length;Y++){let K=w[Y];K!==null&&(w[Y]=null,b[Y].disconnect(K))}B=null,V=null,g.reset();for(let Y in u)delete u[Y];t.setRenderTarget(x),d=null,p=null,f=null,s=null,M=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Rt=null,Ct=null;_.depth&&(Ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?io:zr,Rt=_.stencil?no:Es);let he={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(he),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Si(p.textureWidth,p.textureHeight,{format:Bn,type:ci,depthTexture:new ha(p.textureWidth,p.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Si(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Y){for(let K=0;K<Y.removed.length;K++){let bt=Y.removed[K],Rt=w.indexOf(bt);Rt>=0&&(w[Rt]=null,b[Rt].disconnect(bt))}for(let K=0;K<Y.added.length;K++){let bt=Y.added[K],Rt=w.indexOf(bt);if(Rt===-1){for(let he=0;he<b.length;he++)if(he>=w.length){w.push(bt),Rt=he;break}else if(w[he]===null){w[he]=bt,Rt=he;break}if(Rt===-1)break}let Ct=b[Rt];Ct&&Ct.connect(bt)}}let F=new L,rt=new L;function ht(Y,K,bt){F.setFromMatrixPosition(K.matrixWorld),rt.setFromMatrixPosition(bt.matrixWorld);let Rt=F.distanceTo(rt),Ct=K.projectionMatrix.elements,he=bt.projectionMatrix.elements,Re=Ct[14]/(Ct[10]-1),D=Ct[14]/(Ct[10]+1),st=(Ct[9]+1)/Ct[5],tt=(Ct[9]-1)/Ct[5],Q=(Ct[8]-1)/Ct[0],j=(he[8]+1)/he[0],gt=Re*Q,ot=Re*j,xt=Rt/(-Q+j),Jt=xt*-Q;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Jt),Y.translateZ(xt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let $t=Re+xt,I=D+xt,E=gt-Jt,G=ot+(Rt-Jt),q=st*D/I*$t,it=tt*D/I*$t;Y.projectionMatrix.makePerspective(E,G,q,it,$t,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function dt(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,bt=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),U.near=S.near=v.near=K,U.far=S.far=v.far=bt,(B!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,V=U.far),U.layers.mask=Y.layers.mask|6,v.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let Rt=Y.parent,Ct=U.cameras;dt(U,Rt);for(let he=0;he<Ct.length;he++)dt(Ct[he],Rt);Ct.length===2?ht(U,v,S):U.projectionMatrix.copy(v.projectionMatrix),Ot(Y,U,Rt)};function Ot(Y,K,bt){bt===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=kr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(Y){c=Y,p!==null&&(p.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Y){return u[Y]};let ne=null;function me(Y,K){if(h=K.getViewerPose(l||o),y=K,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Rt=!1;bt.length!==U.cameras.length&&(U.cameras.length=0,Rt=!0);for(let D=0;D<bt.length;D++){let st=bt[D],tt=null;if(d!==null)tt=d.getViewport(st);else{let j=f.getViewSubImage(p,st);tt=j.viewport,D===0&&(t.setRenderTargetTextures(M,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(M))}let Q=R[D];Q===void 0&&(Q=new hn,Q.layers.enable(D),Q.viewport=new we,R[D]=Q),Q.matrix.fromArray(st.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(st.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),D===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Rt===!0&&U.cameras.push(Q)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let D=f.getDepthInformation(bt[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Ct&&Ct.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let D=0;D<bt.length;D++){let st=bt[D].camera;if(st){let tt=u[st];tt||(tt=new ua,u[st]=tt);let Q=f.getCameraImage(st);tt.sourceTexture=Q}}}}for(let bt=0;bt<b.length;bt++){let Rt=w[bt],Ct=b[bt];Rt!==null&&Ct!==void 0&&Ct.update(Rt,K,l||o)}ne&&ne(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),y=null}let ce=new Pm;ce.setAnimationLoop(me),this.setAnimationLoop=function(Y){ne=Y},this.dispose=function(){}}},sr=new si,T2=new re;function E2(n,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,Ef(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,_,x,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),p(g,u),u.isMeshPhysicalMaterial&&d(g,u,M)):u.isMeshMatcapMaterial?(r(g,u),y(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),m(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,_,x):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===fn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===fn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let _=t.get(u),x=_.envMap,M=_.envMapRotation;x&&(g.envMap.value=x,sr.copy(M),sr.x*=-1,sr.y*=-1,sr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),g.envMapRotation.value.setFromMatrix4(T2.makeRotationFromEuler(sr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,_,x){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*_,g.scale.value=x*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,_){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===fn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let _=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let M=x.program;i.uniformBlockBinding(_,M)}function l(_,x){let M=s[_.id];M===void 0&&(y(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",g));let b=x.program;i.updateUBOMapping(_,b);let w=t.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function h(_){let x=f();_.__bindingPointIndex=x;let M=n.createBuffer(),b=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let x=s[_.id],M=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,T=M.length;w<T;w++){let A=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,S=A.length;v<S;v++){let R=A[v];if(d(R,w,v,b)===!0){let U=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],V=0;for(let H=0;H<B.length;H++){let k=B[H],J=m(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,U+V,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,M,b){let w=_.value,T=x+"_"+M;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{let A=b[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return b[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function y(_){let x=_.uniforms,M=0,b=16;for(let T=0,A=x.length;T<A;T++){let v=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,R=v.length;S<R;S++){let U=v[S],B=Array.isArray(U.value)?U.value:[U.value];for(let V=0,H=B.length;V<H;V++){let k=B[V],J=m(k),F=M%b,rt=F%J.boundary,ht=F+rt;M+=rt,ht!==0&&b-ht<J.storage&&(M+=b-ht),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=J.storage}}}let w=M%b;return w>0&&(M+=b-w),_.__size=M,_.__cache={},this}function m(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var fh=class{constructor(t={}){let{canvas:e=j0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let y=new Uint32Array(4),m=new Int32Array(4),g=null,u=null,_=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,b=!1;this._outputColorSpace=He;let w=0,T=0,A=null,v=-1,S=null,R=new we,U=new we,B=null,V=new nt(0),H=0,k=e.width,J=e.height,F=1,rt=null,ht=null,dt=new we(0,0,k,J),Ot=new we(0,0,k,J),ne=!1,me=new Zr,ce=!1,Y=!1,K=new re,bt=new L,Rt=new we,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Re(){return A===null?F:1}let D=i;function st(C,O){return e.getContext(C,O)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){let O="webgl2";if(D=st(O,C),D===null)throw st(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let tt,Q,j,gt,ot,xt,Jt,$t,I,E,G,q,it,Z,Nt,pt,Lt,Dt,lt,wt,qt,Ft,vt,te;function N(){tt=new Xv(D),tt.init(),Ft=new b2(D,tt),Q=new Ov(D,tt,t,Ft),j=new M2(D,tt),Q.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),gt=new Zv(D),ot=new a2,xt=new v2(D,tt,j,ot,Q,Ft,gt),Jt=new kv(M),$t=new Wv(M),I=new t_(D),vt=new Fv(D,I),E=new qv(D,I,gt,vt),G=new Jv(D,E,I,gt),lt=new $v(D,Q,xt),pt=new zv(ot),q=new o2(M,Jt,$t,tt,Q,vt,pt),it=new E2(M,ot),Z=new c2,Nt=new m2(tt),Dt=new Nv(M,Jt,$t,j,G,d,c),Lt=new y2(M,G,Q),te=new A2(D,gt,Q,j),wt=new Bv(D,tt,gt),qt=new Yv(D,tt,gt),gt.programs=q.programs,M.capabilities=Q,M.extensions=tt,M.properties=ot,M.renderLists=Z,M.shadowMap=Lt,M.state=j,M.info=gt}N();let ft=new Wf(M,D);this.xr=ft,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(k,J,!1))},this.getSize=function(C){return C.set(k,J)},this.setSize=function(C,O,W=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,J=O,e.width=Math.floor(C*F),e.height=Math.floor(O*F),W===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(k*F,J*F).floor()},this.setDrawingBufferSize=function(C,O,W){k=C,J=O,F=W,e.width=Math.floor(C*W),e.height=Math.floor(O*W),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,O,W,X){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,O,W,X),j.viewport(R.copy(dt).multiplyScalar(F).round())},this.getScissor=function(C){return C.copy(Ot)},this.setScissor=function(C,O,W,X){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,O,W,X),j.scissor(U.copy(Ot).multiplyScalar(F).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(C){j.setScissorTest(ne=C)},this.setOpaqueSort=function(C){rt=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,W=!0){let X=0;if(C){let z=!1;if(A!==null){let ut=A.texture.format;z=ut===Uc||ut===Dc||ut===Lc}if(z){let ut=A.texture.type,St=ut===ci||ut===Es||ut===to||ut===no||ut===Rc||ut===Ic,It=Dt.getClearColor(),Et=Dt.getClearAlpha(),Xt=It.r,Yt=It.g,zt=It.b;St?(y[0]=Xt,y[1]=Yt,y[2]=zt,y[3]=Et,D.clearBufferuiv(D.COLOR,0,y)):(m[0]=Xt,m[1]=Yt,m[2]=zt,m[3]=Et,D.clearBufferiv(D.COLOR,0,m))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Dt.dispose(),Z.dispose(),Nt.dispose(),ot.dispose(),Jt.dispose(),$t.dispose(),G.dispose(),vt.dispose(),te.dispose(),q.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",vi),ft.removeEventListener("sessionend",hp),Ns.stop()};function _t(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=gt.autoReset,O=Lt.enabled,W=Lt.autoUpdate,X=Lt.needsUpdate,z=Lt.type;N(),gt.autoReset=C,Lt.enabled=O,Lt.autoUpdate=W,Lt.needsUpdate=X,Lt.type=z}function ct(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function et(C){let O=C.target;O.removeEventListener("dispose",et),Ut(O)}function Ut(C){Kt(C),ot.remove(C)}function Kt(C){let O=ot.get(C).programs;O!==void 0&&(O.forEach(function(W){q.releaseProgram(W)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,W,X,z,ut){O===null&&(O=Ct);let St=z.isMesh&&z.matrixWorld.determinant()<0,It=xx(C,O,W,X,z);j.setMaterial(X,St);let Et=W.index,Xt=1;if(X.wireframe===!0){if(Et=E.getWireframeAttribute(W),Et===void 0)return;Xt=2}let Yt=W.drawRange,zt=W.attributes.position,ue=Yt.start*Xt,Se=(Yt.start+Yt.count)*Xt;ut!==null&&(ue=Math.max(ue,ut.start*Xt),Se=Math.min(Se,(ut.start+ut.count)*Xt)),Et!==null?(ue=Math.max(ue,0),Se=Math.min(Se,Et.count)):zt!=null&&(ue=Math.max(ue,0),Se=Math.min(Se,zt.count));let Ve=Se-ue;if(Ve<0||Ve===1/0)return;vt.setup(z,X,It,W,Et);let Ue,Ae=wt;if(Et!==null&&(Ue=I.get(Et),Ae=qt,Ae.setIndex(Ue)),z.isMesh)X.wireframe===!0?(j.setLineWidth(X.wireframeLinewidth*Re()),Ae.setMode(D.LINES)):Ae.setMode(D.TRIANGLES);else if(z.isLine){let Ht=X.linewidth;Ht===void 0&&(Ht=1),j.setLineWidth(Ht*Re()),z.isLineSegments?Ae.setMode(D.LINES):z.isLineLoop?Ae.setMode(D.LINE_LOOP):Ae.setMode(D.LINE_STRIP)}else z.isPoints?Ae.setMode(D.POINTS):z.isSprite&&Ae.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ht=z._multiDrawStarts,Oe=z._multiDrawCounts,xe=z._multiDrawCount,Pn=Et?I.get(Et).bytesPerElement:1,Mr=ot.get(X).currentProgram.getUniforms();for(let Ln=0;Ln<xe;Ln++)Mr.setValue(D,"_gl_DrawID",Ln),Ae.render(Ht[Ln]/Pn,Oe[Ln])}else if(z.isInstancedMesh)Ae.renderInstances(ue,Ve,z.count);else if(W.isInstancedBufferGeometry){let Ht=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Oe=Math.min(W.instanceCount,Ht);Ae.renderInstances(ue,Ve,Oe)}else Ae.render(ue,Ve)};function Ie(C,O,W){C.transparent===!0&&C.side===Pe&&C.forceSinglePass===!1?(C.side=fn,C.needsUpdate=!0,ll(C,O,W),C.side=Zi,C.needsUpdate=!0,ll(C,O,W),C.side=Pe):ll(C,O,W)}this.compile=function(C,O,W=null){W===null&&(W=C),u=Nt.get(W),u.init(O),x.push(u),W.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),C!==W&&C.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights();let X=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ut=z.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let It=ut[St];Ie(It,W,z),X.add(It)}else Ie(ut,W,z),X.add(ut)}),u=x.pop(),X},this.compileAsync=function(C,O,W=null){let X=this.compile(C,O,W);return new Promise(z=>{function ut(){if(X.forEach(function(St){ot.get(St).currentProgram.isReady()&&X.delete(St)}),X.size===0){z(C);return}setTimeout(ut,10)}tt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ye=null;function ki(C){ye&&ye(C)}function vi(){Ns.stop()}function hp(){Ns.start()}let Ns=new Pm;Ns.setAnimationLoop(ki),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(C){ye=C,ft.setAnimationLoop(C),C===null?Ns.stop():Ns.start()},ft.addEventListener("sessionstart",vi),ft.addEventListener("sessionend",hp),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,O,A),u=Nt.get(C,x.length),u.init(O),x.push(u),K.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),me.setFromProjectionMatrix(K,ti,O.reversedDepth),Y=this.localClippingEnabled,ce=pt.init(this.clippingPlanes,Y),g=Z.get(C,_.length),g.init(),_.push(g),ft.enabled===!0&&ft.isPresenting===!0){let ut=M.xr.getDepthSensingMesh();ut!==null&&du(ut,O,-1/0,M.sortObjects)}du(C,O,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(rt,ht),he=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,he&&Dt.addToRenderList(g,C),this.info.render.frame++,ce===!0&&pt.beginShadows();let W=u.state.shadowsArray;Lt.render(W,C,O),ce===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,z=g.transmissive;if(u.setupLights(),O.isArrayCamera){let ut=O.cameras;if(z.length>0)for(let St=0,It=ut.length;St<It;St++){let Et=ut[St];fp(X,z,C,Et)}he&&Dt.render(C);for(let St=0,It=ut.length;St<It;St++){let Et=ut[St];up(g,C,Et,Et.viewport)}}else z.length>0&&fp(X,z,C,O),he&&Dt.render(C),up(g,C,O);A!==null&&T===0&&(xt.updateMultisampleRenderTarget(A),xt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(M,C,O),vt.resetDefaultState(),v=-1,S=null,x.pop(),x.length>0?(u=x[x.length-1],ce===!0&&pt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function du(C,O,W,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||me.intersectsSprite(C)){X&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let St=G.update(C),It=C.material;It.visible&&g.push(C,St,It,W,Rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||me.intersectsObject(C))){let St=G.update(C),It=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Rt.copy(St.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(It)){let Et=St.groups;for(let Xt=0,Yt=Et.length;Xt<Yt;Xt++){let zt=Et[Xt],ue=It[zt.materialIndex];ue&&ue.visible&&g.push(C,St,ue,W,Rt.z,zt)}}else It.visible&&g.push(C,St,It,W,Rt.z,null)}}let ut=C.children;for(let St=0,It=ut.length;St<It;St++)du(ut[St],O,W,X)}function up(C,O,W,X){let z=C.opaque,ut=C.transmissive,St=C.transparent;u.setupLightsView(W),ce===!0&&pt.setGlobalState(M.clippingPlanes,W),X&&j.viewport(R.copy(X)),z.length>0&&al(z,O,W),ut.length>0&&al(ut,O,W),St.length>0&&al(St,O,W),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function fp(C,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new Si(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?eo:ci,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let ut=u.state.transmissionRenderTarget[X.id],St=X.viewport||R;ut.setSize(St.z*M.transmissionResolutionScale,St.w*M.transmissionResolutionScale);let It=M.getRenderTarget(),Et=M.getActiveCubeFace(),Xt=M.getActiveMipmapLevel();M.setRenderTarget(ut),M.getClearColor(V),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),he&&Dt.render(W);let Yt=M.toneMapping;M.toneMapping=li;let zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),ce===!0&&pt.setGlobalState(M.clippingPlanes,X),al(C,W,X),xt.updateMultisampleRenderTarget(ut),xt.updateRenderTargetMipmap(ut),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Se=0,Ve=O.length;Se<Ve;Se++){let Ue=O[Se],Ae=Ue.object,Ht=Ue.geometry,Oe=Ue.material,xe=Ue.group;if(Oe.side===Pe&&Ae.layers.test(X.layers)){let Pn=Oe.side;Oe.side=fn,Oe.needsUpdate=!0,dp(Ae,W,X,Ht,Oe,xe),Oe.side=Pn,Oe.needsUpdate=!0,ue=!0}}ue===!0&&(xt.updateMultisampleRenderTarget(ut),xt.updateRenderTargetMipmap(ut))}M.setRenderTarget(It,Et,Xt),M.setClearColor(V,H),zt!==void 0&&(X.viewport=zt),M.toneMapping=Yt}function al(C,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ut=C.length;z<ut;z++){let St=C[z],It=St.object,Et=St.geometry,Xt=St.group,Yt=St.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),It.layers.test(W.layers)&&dp(It,O,W,Et,Yt,Xt)}}function dp(C,O,W,X,z,ut){C.onBeforeRender(M,O,W,X,z,ut),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(M,O,W,X,C,ut),z.transparent===!0&&z.side===Pe&&z.forceSinglePass===!1?(z.side=fn,z.needsUpdate=!0,M.renderBufferDirect(W,O,X,z,C,ut),z.side=Zi,z.needsUpdate=!0,M.renderBufferDirect(W,O,X,z,C,ut),z.side=Pe):M.renderBufferDirect(W,O,X,z,C,ut),C.onAfterRender(M,O,W,X,z,ut)}function ll(C,O,W){O.isScene!==!0&&(O=Ct);let X=ot.get(C),z=u.state.lights,ut=u.state.shadowsArray,St=z.state.version,It=q.getParameters(C,z.state,ut,O,W),Et=q.getProgramCacheKey(It),Xt=X.programs;X.environment=C.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(C.isMeshStandardMaterial?$t:Jt).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",et),Xt=new Map,X.programs=Xt);let Yt=Xt.get(Et);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===St)return mp(C,It),Yt}else It.uniforms=q.getUniforms(C),C.onBeforeCompile(It,M),Yt=q.acquireProgram(It,Et),Xt.set(Et,Yt),X.uniforms=It.uniforms;let zt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=pt.uniform),mp(C,It),X.needsLights=_x(C),X.lightsStateVersion=St,X.needsLights&&(zt.ambientLightColor.value=z.state.ambient,zt.lightProbe.value=z.state.probe,zt.directionalLights.value=z.state.directional,zt.directionalLightShadows.value=z.state.directionalShadow,zt.spotLights.value=z.state.spot,zt.spotLightShadows.value=z.state.spotShadow,zt.rectAreaLights.value=z.state.rectArea,zt.ltc_1.value=z.state.rectAreaLTC1,zt.ltc_2.value=z.state.rectAreaLTC2,zt.pointLights.value=z.state.point,zt.pointLightShadows.value=z.state.pointShadow,zt.hemisphereLights.value=z.state.hemi,zt.directionalShadowMap.value=z.state.directionalShadowMap,zt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,zt.spotShadowMap.value=z.state.spotShadowMap,zt.spotLightMatrix.value=z.state.spotLightMatrix,zt.spotLightMap.value=z.state.spotLightMap,zt.pointShadowMap.value=z.state.pointShadowMap,zt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function pp(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=ao.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function mp(C,O){let W=ot.get(C);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function xx(C,O,W,X,z){O.isScene!==!0&&(O=Ct),xt.resetTextureUnits();let ut=O.fog,St=X.isMeshStandardMaterial?O.environment:null,It=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ys,Et=(X.isMeshStandardMaterial?$t:Jt).get(X.envMap||St),Xt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!W.morphAttributes.position,ue=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color,Ve=li;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ve=M.toneMapping);let Ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ae=Ue!==void 0?Ue.length:0,Ht=ot.get(X),Oe=u.state.lights;if(ce===!0&&(Y===!0||C!==S)){let gn=C===S&&X.id===v;pt.setState(X,C,gn)}let xe=!1;X.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Oe.state.version||Ht.outputColorSpace!==It||z.isBatchedMesh&&Ht.batching===!1||!z.isBatchedMesh&&Ht.batching===!0||z.isBatchedMesh&&Ht.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ht.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ht.instancing===!1||!z.isInstancedMesh&&Ht.instancing===!0||z.isSkinnedMesh&&Ht.skinning===!1||!z.isSkinnedMesh&&Ht.skinning===!0||z.isInstancedMesh&&Ht.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ht.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ht.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ht.instancingMorph===!1&&z.morphTexture!==null||Ht.envMap!==Et||X.fog===!0&&Ht.fog!==ut||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==pt.numPlanes||Ht.numIntersection!==pt.numIntersection)||Ht.vertexAlphas!==Xt||Ht.vertexTangents!==Yt||Ht.morphTargets!==zt||Ht.morphNormals!==ue||Ht.morphColors!==Se||Ht.toneMapping!==Ve||Ht.morphTargetsCount!==Ae)&&(xe=!0):(xe=!0,Ht.__version=X.version);let Pn=Ht.currentProgram;xe===!0&&(Pn=ll(X,O,z));let Mr=!1,Ln=!1,Do=!1,ze=Pn.getUniforms(),zn=Ht.uniforms;if(j.useProgram(Pn.program)&&(Mr=!0,Ln=!0,Do=!0),X.id!==v&&(v=X.id,Ln=!0),Mr||S!==C){j.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ze.setValue(D,"projectionMatrix",C.projectionMatrix),ze.setValue(D,"viewMatrix",C.matrixWorldInverse);let bn=ze.map.cameraPosition;bn!==void 0&&bn.setValue(D,bt.setFromMatrixPosition(C.matrixWorld)),Q.logarithmicDepthBuffer&&ze.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ze.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Ln=!0,Do=!0)}if(z.isSkinnedMesh){ze.setOptional(D,z,"bindMatrix"),ze.setOptional(D,z,"bindMatrixInverse");let gn=z.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),ze.setValue(D,"boneTexture",gn.boneTexture,xt))}z.isBatchedMesh&&(ze.setOptional(D,z,"batchingTexture"),ze.setValue(D,"batchingTexture",z._matricesTexture,xt),ze.setOptional(D,z,"batchingIdTexture"),ze.setValue(D,"batchingIdTexture",z._indirectTexture,xt),ze.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ze.setValue(D,"batchingColorTexture",z._colorsTexture,xt));let kn=W.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&lt.update(z,W,Pn),(Ln||Ht.receiveShadow!==z.receiveShadow)&&(Ht.receiveShadow=z.receiveShadow,ze.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(zn.envMap.value=Et,zn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(zn.envMapIntensity.value=O.environmentIntensity),Ln&&(ze.setValue(D,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&yx(zn,Do),ut&&X.fog===!0&&it.refreshFogUniforms(zn,ut),it.refreshMaterialUniforms(zn,X,F,J,u.state.transmissionRenderTarget[C.id]),ao.upload(D,pp(Ht),zn,xt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ao.upload(D,pp(Ht),zn,xt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ze.setValue(D,"center",z.center),ze.setValue(D,"modelViewMatrix",z.modelViewMatrix),ze.setValue(D,"normalMatrix",z.normalMatrix),ze.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let gn=X.uniformsGroups;for(let bn=0,pu=gn.length;bn<pu;bn++){let Fs=gn[bn];te.update(Fs,Pn),te.bind(Fs,Pn)}}return Pn}function yx(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function _x(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,O,W){let X=ot.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ot.get(C.texture).__webglTexture=O,ot.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let W=ot.get(C);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let Mx=D.createFramebuffer();this.setRenderTarget=function(C,O=0,W=0){A=C,w=O,T=W;let X=!0,z=null,ut=!1,St=!1;if(C){let Et=ot.get(C);if(Et.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)xt.setupRenderTarget(C);else if(Et.__hasExternalTextures)xt.rebindTextures(C,ot.get(C.texture).__webglTexture,ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(Et.__boundDepthTexture!==zt){if(zt!==null&&ot.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(C)}}let Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(St=!0);let Yt=ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?z=Yt[O][W]:z=Yt[O],ut=!0):C.samples>0&&xt.useMultisampledRTT(C)===!1?z=ot.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[W]:z=Yt,R.copy(C.viewport),U.copy(C.scissor),B=C.scissorTest}else R.copy(dt).multiplyScalar(F).floor(),U.copy(Ot).multiplyScalar(F).floor(),B=ne;if(W!==0&&(z=Mx),j.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&j.drawBuffers(C,z),j.viewport(R),j.scissor(U),j.setScissorTest(B),ut){let Et=ot.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,W)}else if(St){let Et=O;for(let Xt=0;Xt<C.textures.length;Xt++){let Yt=ot.get(C.textures[Xt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,W,Et)}}else if(C!==null&&W!==0){let Et=ot.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(C,O,W,X,z,ut,St,It=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&St!==void 0&&(Et=Et[St]),Et){j.bindFramebuffer(D.FRAMEBUFFER,Et);try{let Xt=C.textures[It],Yt=Xt.format,zt=Xt.type;if(!Q.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&W>=0&&W<=C.height-z&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(O,W,X,z,Ft.convert(Yt),Ft.convert(zt),ut))}finally{let Xt=A!==null?ot.get(A).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,O,W,X,z,ut,St,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&St!==void 0&&(Et=Et[St]),Et)if(O>=0&&O<=C.width-X&&W>=0&&W<=C.height-z){j.bindFramebuffer(D.FRAMEBUFFER,Et);let Xt=C.textures[It],Yt=Xt.format,zt=Xt.type;if(!Q.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(O,W,X,z,Ft.convert(Yt),Ft.convert(zt),0);let Se=A!==null?ot.get(A).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,Se);let Ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Q0(D,Ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.deleteBuffer(ue),D.deleteSync(Ve),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,W=0){let X=Math.pow(2,-W),z=Math.floor(C.image.width*X),ut=Math.floor(C.image.height*X),St=O!==null?O.x:0,It=O!==null?O.y:0;xt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,St,It,z,ut),j.unbindTexture()};let vx=D.createFramebuffer(),bx=D.createFramebuffer();this.copyTextureToTexture=function(C,O,W=null,X=null,z=0,ut=null){ut===null&&(z!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=z,z=0):ut=0);let St,It,Et,Xt,Yt,zt,ue,Se,Ve,Ue=C.isCompressedTexture?C.mipmaps[ut]:C.image;if(W!==null)St=W.max.x-W.min.x,It=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Xt=W.min.x,Yt=W.min.y,zt=W.isBox3?W.min.z:0;else{let kn=Math.pow(2,-z);St=Math.floor(Ue.width*kn),It=Math.floor(Ue.height*kn),C.isDataArrayTexture?Et=Ue.depth:C.isData3DTexture?Et=Math.floor(Ue.depth*kn):Et=1,Xt=0,Yt=0,zt=0}X!==null?(ue=X.x,Se=X.y,Ve=X.z):(ue=0,Se=0,Ve=0);let Ae=Ft.convert(O.format),Ht=Ft.convert(O.type),Oe;O.isData3DTexture?(xt.setTexture3D(O,0),Oe=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(xt.setTexture2DArray(O,0),Oe=D.TEXTURE_2D_ARRAY):(xt.setTexture2D(O,0),Oe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let xe=D.getParameter(D.UNPACK_ROW_LENGTH),Pn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Mr=D.getParameter(D.UNPACK_SKIP_PIXELS),Ln=D.getParameter(D.UNPACK_SKIP_ROWS),Do=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);let ze=C.isDataArrayTexture||C.isData3DTexture,zn=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let kn=ot.get(C),gn=ot.get(O),bn=ot.get(kn.__renderTarget),pu=ot.get(gn.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,pu.__webglFramebuffer);for(let Fs=0;Fs<Et;Fs++)ze&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(C).__webglTexture,z,zt+Fs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(O).__webglTexture,ut,Ve+Fs)),D.blitFramebuffer(Xt,Yt,St,It,ue,Se,St,It,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||C.isRenderTargetTexture||ot.has(C)){let kn=ot.get(C),gn=ot.get(O);j.bindFramebuffer(D.READ_FRAMEBUFFER,vx),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,bx);for(let bn=0;bn<Et;bn++)ze?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kn.__webglTexture,z,zt+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kn.__webglTexture,z),zn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,ut,Ve+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,ut),z!==0?D.blitFramebuffer(Xt,Yt,St,It,ue,Se,St,It,D.COLOR_BUFFER_BIT,D.NEAREST):zn?D.copyTexSubImage3D(Oe,ut,ue,Se,Ve+bn,Xt,Yt,St,It):D.copyTexSubImage2D(Oe,ut,ue,Se,Xt,Yt,St,It);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else zn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Oe,ut,ue,Se,Ve,St,It,Et,Ae,Ht,Ue.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Oe,ut,ue,Se,Ve,St,It,Et,Ae,Ue.data):D.texSubImage3D(Oe,ut,ue,Se,Ve,St,It,Et,Ae,Ht,Ue):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,ue,Se,St,It,Ae,Ht,Ue.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,ue,Se,Ue.width,Ue.height,Ae,Ue.data):D.texSubImage2D(D.TEXTURE_2D,ut,ue,Se,St,It,Ae,Ht,Ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Mr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ln),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Do),ut===0&&O.generateMipmaps&&D.generateMipmap(Oe),j.unbindTexture()},this.initRenderTarget=function(C){ot.get(C).__webglFramebuffer===void 0&&xt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?xt.setTextureCube(C,0):C.isData3DTexture?xt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?xt.setTexture2DArray(C,0):xt.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,j.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var zm=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],C2=18e4,km=6e5,R2=1800,Qi=n=>`last-floe/v35/${n}/`,ho=[],Ce={},uo=new Map,Fm,Oa=0,qf=0,Gm=0,Yf=!1,Vm=new Set,Hm=()=>{},Bm=()=>Vm.forEach(n=>n()),ar=()=>ho.filter(n=>n.connected),I2=()=>Fm||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=1",e.onload=n,e.onerror=()=>{Fm=null,t()},document.head.append(e)});async function Wm(){if(!ho.length){try{await I2()}catch{setTimeout(Wm,2e3);return}ho.length||(ho=zm.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{Ce.code&&Xm(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{if(r.endsWith("/f")){let f=r.split("/")[3];if(Ce.code&&r.startsWith(Qi(Ce.code))&&f!==Ce.pid&&o.length<3e3)try{Hm(f,JSON.parse(o.toString()))}catch{}return}let a=Ce.code,c=r.split("/")[3];if(!a||!r.startsWith(Qi(a))||c===Ce.pid)return;if(!o.length){uo.delete(c)&&Bm();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=uo.get(c);h&&l.t<=h.t||(uo.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-km))}),Bm())}),s}))}}function Xm(n){n.subscribe(Qi(Ce.code)+"+/f",{qos:0}),n.subscribe(Qi(Ce.code)+"+",{qos:0},t=>{!t&&!Oa&&(Oa=Date.now())}),ph([n])}function ph(n=ar()){if(!Ce.code||!Ce.pid)return;qf=Math.max(qf+1,Date.now()),Gm=Date.now();let t=JSON.stringify({t:qf,p:Ce});for(let e of n)e.publish(Qi(Ce.code)+Ce.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:R2}}:{}})}function P2(){Yf||(Yf=!0,setTimeout(()=>{Yf=!1,ph()},4))}setInterval(()=>{Ce.code&&Date.now()-Gm>2500&&ph()},1e3);var Om=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){Om=Date.now();return}Date.now()-Om>6e3?ho.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):ph()});Wm();var hi={fast(n){if(!Ce.code||!Ce.pid)return;let t=JSON.stringify(n);for(let e of ar().slice(0,3))e.publish(Qi(Ce.code)+Ce.pid+"/f",t,{qos:0})},onFast:n=>{Hm=n},ready:Promise.resolve(!0),live:()=>!0,up:()=>ar().length>0,connected:()=>ar().length>0&&Oa>0&&Date.now()-Oa>2500,relays:()=>ar().length,status:()=>zm.map((n,t)=>[new URL(n).hostname,!!ho[t]?.connected]),onChange:n=>Vm.add(n),publish(n){let t=Ce.code;if(t&&"code"in n&&n.code!==t)for(let e of ar())e.publish(Qi(t)+Ce.pid,"",{qos:0,retain:!0}),e.unsubscribe([Qi(t)+"+",Qi(t)+"+/f"]);Object.assign(Ce,n);for(let e in Ce)Ce[e]===null&&delete Ce[e];Ce.code!==t?(uo.clear(),Oa=0,Ce.code&&ar().forEach(Xm)):Ce.code&&P2()},age:n=>{let t=uo.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...uo.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?km:C2)).map(t=>t.p)}};var ui=(()=>{try{return localStorage.getItem("lf-look")!=="classic"}catch{return!0}})(),Zf=(n,t,e)=>({x:n,y:t,z:e}),mh={value:Zf(.2,.2,.2)},Ym={value:Zf(.16,.31,.62)},Zm={value:Zf(.24,.29,.36)},qm={day:{i:3.6,s:[.16,.31,.62],l:[.24,.29,.36]},dusk:{i:3.8,s:[.29,.25,.52],l:[.27,.26,.3]},night:{i:1.5,s:[.12,.2,.41],l:[.22,.27,.37]}};function $m(n,t,e){let i=qm[n]||qm.day,s=.205*Math.min(2.2,(Math.max(.2,t)/3.6)**-.4),r=Math.max(.2,e)**.8;mh.value.x=mh.value.y=mh.value.z=s,["x","y","z"].forEach((o,a)=>{Ym.value[o]=i.s[a]*r,Zm.value[o]=i.l[a]*r})}if(ui){let n=Qt;for(let t of["physical","standard"])Object.assign(qn[t].uniforms,{uLkK:mh,uLkS:Ym,uLkL:Zm});n.lights_pars_begin=`uniform vec3 uLkK, uLkS, uLkL;
`+n.lights_pars_begin,n.normal_fragment_maps=n.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * .14;"),n.map_fragment=n.map_fragment.replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );",`#ifdef LKSOFT
	vec4 sampledDiffuseColor = texture2D( map, vMapUv, 3.5 );
#else
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
#endif`),n.emissivemap_fragment+=`
 totalEmissiveRadiance *= 1.35;`,n.lights_fragment_end+=`
#if defined(STANDARD) && NUM_DIR_LIGHTS > 0
{
  vec3 kC = directionalLights[0].color, kD = diffuseColor.rgb;
  float kL = dot(kC, vec3(.3333)) + 1e-4, kA = dot(kD, vec3(.3333)) + 1e-3;
  float kQ = clamp(dot(reflectedLight.directDiffuse, vec3(.3333)) / kA * 3.14159 / kL, 0., 1.4);
  float kP = dot(reflectedLight.directSpecular, vec3(.3333)) / kL;
  float kR = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 3.);
  float kB = .45 * smoothstep(.08, .13, kQ) + .55 * smoothstep(.31, .38, kQ);
  kD = max(vec3(0.), mix(vec3(dot(kD, vec3(.3, .55, .15))), kD, 1.3));
  reflectedLight.directDiffuse = kD * kC * uLkK * kB;
  reflectedLight.indirectDiffuse = kD * mix(uLkS, uLkL, kB);
#ifdef LKSOFT
  reflectedLight.indirectDiffuse += uLkS * kR * .3 * (1. - kB);
#endif
  reflectedLight.directSpecular = kC * .045 * smoothstep(.10, .13, kP);
  reflectedLight.indirectSpecular *= .15 + .55 * metalnessFactor;
}
#endif`}var $f=n=>(ui&&(n.defines={...n.defines,LKSOFT:""}),n),Jf={value:new $(400,800)},gh=new _e({color:"#0d2c49",side:fn});gh.toneMapped=!1;gh.onBeforeCompile=n=>{n.uniforms.uPx=Jf,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ink; uniform vec2 uPx;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec3 iN = ink;
      #ifdef USE_INSTANCING
      iN = mat3(instanceMatrix) * iN;
      #endif
      vec2 iD = (projectionMatrix * vec4(normalMatrix * iN, 0.)).xy; float iL = length(iD);
      if (iL > 1e-6) gl_Position.xy += iD / iL * 2. / uPx * clamp(20. / gl_Position.w, .55, 1.7) * gl_Position.w;`)};function Jm(n){if(n.attributes.ink)return!0;let t=n.attributes.position,e=n.attributes.normal;if(!t||!e||t.count>24e3)return!1;let i=new Map,s=new Array(t.count);for(let o=0;o<t.count;o++){let a=Math.round(t.getX(o)*500)+","+Math.round(t.getY(o)*500)+","+Math.round(t.getZ(o)*500),c=i.get(a);c||i.set(a,c=[0,0,0]),c[0]+=e.getX(o),c[1]+=e.getY(o),c[2]+=e.getZ(o),s[o]=c}let r=new Float32Array(t.count*3);for(let o=0;o<t.count;o++){let[a,c,l]=s[o],h=Math.hypot(a,c,l);h>.01?r.set([a/h,c/h,l/h],o*3):r.set([e.getX(o),e.getY(o),e.getZ(o)],o*3)}return n.setAttribute("ink",new oe(r,3)),!0}var L2=[],D2=!0;function Km(n){D2=n;for(let t of L2)t.visible=n}var za=[],xh=[],Kf={},jf=41,U2=["day","dusk","night","ice_c","p_beach","p_harbour","p_peaks","p_storm"],N2=n=>ui&&U2.includes(n)?n+"2":n,F2=["ice_n","ice_c","ice_d","skin_n"],B2=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches,jm=n=>"tex/"+N2(n)+(B2&&F2.includes(n)?"_s":"")+".webp?v="+jf;function Qf(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=jm(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=jm(n)})}function fi(n,t){if(Kf[n])return Kf[n];let e=Kf[n]=new en;return e.wrapS=e.wrapT=_s,e.anisotropy=8,t&&(e.colorSpace=He),xh.push(e),za.push(Qf(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}var di=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c","#ff78bd","#2fcfe6","#92dc34","#f3f6f8","#2c323c","#8a5a34","#2f3fa8","#8f1f3e","#0c8a84","#ff9384","#b7a6ff","#cbb189"];var fo=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}];var td=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["trapper","Trapper hat",2],["phones","Headphones",3],["cone","Road cone",3],["chef","Chef hat",4],["top","Top hat",5],["frog","Frog beanie",5],["pan","Sunny side up",6],["duck","Rubber duck",6],["cowboy","Cowboy hat",7],["viking","Viking",8],["freeze","Brain freeze",8],["antlers","Party antlers",9],["pirate","Pirate",10],["igloo","Igloo",11],["crown","Crown",12],["cake","Birthday cake",13],["wizard","Wizard",14],["octo","Octopus",15],["cactus","Cactus",16],["shark","Shark bite",18],["knight","Knight",19],["halo","Halo",22],["space","Space helmet",26],["ufo","Tiny saucer",30]],ed=[["solid","Classic scarf",0],["stripe","Team scarf",1],["bowtie","Bow tie",2],["dots","Bandana",3],["fair","Nordic cowl",5],["check","Plaid snood",6],["lei","Flower lei",8],["zig","Poncho",9],["leo","Leopard stole",11],["candy","Candy canes",13],["race","Racing scarf",17],["medal","Golden herring",20]],nd=[["none","Nothing",0],["shades","Sunglasses",2],["carrot","Carrot nose",3],["tache","Moustache",5],["goggles","Ski goggles",8],["monocle","Monocle",14]],id=[["none","Nothing",0],["pack","Backpack",4],["surf","Surfboard",6],["cape","Cape",7],["balloons","Balloons",9],["tube","Pool ring",9],["shell","Turtle shell",11],["guitar","Electric guitar",12],["key","Wind-up key",14],["jet","Jetpack",16],["sushi","Salmon nigiri",18],["fish","Giant fish",20],["wings","Wings",25],["chick","Baby on board",28]];var AA={map:[0,fo.length-1],maps:[0,(1<<fo.length)-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],mtn:[0,4],cup:[1,8],len:[0,2],minis:[1,1048575],pn:[3,12],bd:[0,1],bt:[0,2],prac:[0,2],game:[0,4],free:[0,1],chat:[0,2],swear:[0,1],pick:[0,2],go:[0,2],rot:[0,1],lvl:[0,2],bm:[0,3],bhp:[0,1],cam:[0,3],bpr:[0,1],bmap:[0,3]},yh={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7};var sd=n=>n&&n.x==="shades"?{...n,x:"none",e:n.e&&n.e!=="none"?n.e:"shades"}:n;function Xe(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new de,l=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let y=0;y<d.count;++y)f.push(d.getX(y)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Qm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][p]);let y=Qm(d);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(y)}}return c}function Qm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new oe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let p=0,d=h.count;p<d;p++)for(let y=0;y<e;y++){let m=h.getComponent(p,y);a.setComponent(p+f,y,m)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function tg(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let _=0,x=a.length;_<x;_++){let M=a[_],b=n.attributes[M];c[M]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let w=n.morphAttributes[M];w&&(l[M]||(l[M]=[]),w.forEach((T,A)=>{let v=new T.array.constructor(T.count*T.itemSize);l[M][A]=new T.constructor(v,T.itemSize,T.normalized)}))}let d=t*.5,y=Math.log10(1/t),m=Math.pow(10,y),g=d*m;for(let _=0;_<r;_++){let x=i?i.getX(_):_,M="";for(let b=0,w=a.length;b<w;b++){let T=a[b],A=n.getAttribute(T),v=A.itemSize;for(let S=0;S<v;S++)M+=`${~~(A[f[S]](x)*m+g)},`}if(M in e)h.push(e[M]);else{for(let b=0,w=a.length;b<w;b++){let T=a[b],A=n.getAttribute(T),v=n.morphAttributes[T],S=A.itemSize,R=c[T],U=l[T];for(let B=0;B<S;B++){let V=f[B],H=p[B];if(R[H](o,A[V](x)),v)for(let k=0,J=v.length;k<J;k++)U[k][H](o,v[k][V](x))}}e[M]=o,h.push(o),o++}}let u=n.clone();for(let _ in n.attributes){let x=c[_];if(u.setAttribute(_,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),_ in l)for(let M=0;M<l[_].length;M++){let b=l[_][M];u.morphAttributes[_][M]=new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return u.setIndex(h),u}var ka=new L;function Yn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ka.copy(t),ka[i]=0,ka.normalize();let l=.5*o/(o+a),h=1-ka.angleTo(n)/c;return Math.sign(ka[e])===1?h*l:a/(o+a)+l+l*(1-h)}var cn=class n extends We{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,y=f.length/6,m=new L,g=.5/o;for(let u=0,_=0;u<f.length;u+=3,_+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/y)){case 0:m.set(1,0,0),d[_+0]=Yn(m,l,"z","y",r,i),d[_+1]=1-Yn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[_+0]=1-Yn(m,l,"z","y",r,i),d[_+1]=1-Yn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[_+0]=1-Yn(m,l,"x","z",r,t),d[_+1]=Yn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[_+0]=1-Yn(m,l,"x","z",r,t),d[_+1]=1-Yn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[_+0]=1-Yn(m,l,"x","y",r,t),d[_+1]=1-Yn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[_+0]=Yn(m,l,"x","y",r,t),d[_+1]=1-Yn(m,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var VA=1/120;function _h(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}if(n==="waist")return 1+.2*(e*e-t*t);if(n==="rink"){let i=t*t/.64,s=e*e/1.44;return 1/Math.sqrt(Math.sqrt(i*i+s*s))}if(n==="claw"){let i=e*e-t*t,s=2*t*e;return 1.02+.06*(i*i-s*s)+.16*i*s+.05*i}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function O2(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*_h(n.shape,e/s,i/s)&&s>n.hole}var eg=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>O2(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);var Ci={near:!0,mirror:!0,ink:!0},ad=new Set,Mh=new Map,rd=null,ig=n=>{rd=n};function As(n,t,e={}){let i=new Ge;return i.geo=n,i.mat=t,i.o=e,i}var vh=n=>(ad.add(n),n),ld=n=>ad.delete(n),od=new Map,sg=.76;function rg(n){sg=n;for(let t of od.values())t.color.copy(t.src.color).multiplyScalar(n)}function z2(n){let t=od.get(n);return t||(t=new _e({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),t.src=n,t.color.copy(n.color).multiplyScalar(sg),od.set(n,t)),t}function ng(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=Mh.get(s);return r||(r=new wi(n,i?z2(t):t,64),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(bf),r.castShadow=!i&&!!e.cast,r.take=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),rd.add(r),ui&&!i&&e.cast&&!t.transparent&&e.ink!==!1&&Jm(n)&&(r.ink=new wi(n,gh,1),r.ink.instanceMatrix=r.instanceMatrix,r.ink.count=0,r.ink.frustumCulled=!1,r.ink.renderOrder=r.renderOrder,rd.add(r.ink)),Mh.set(s,r),r)}function og(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?Ci.near?n.geo.hi:n.geo.lo:n.geo,i=ng(e,n.mat,n.o,!1);if(i.count<64&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=ng(e,n.mat,n.o,!0);s.count<64&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)og(e,t)}}function cd(){for(let n of Mh.values())n.count=0;for(let n of ad)n.visible&&(n.updateMatrixWorld(!0),og(n,Ci.mirror&&n.mirror!==!1&&!n.off&&n.position.y>-.05));for(let n of Mh.values())n.visible=n.count>0,n.receiveShadow=n.take&&Ci.near,n.count&&(n.instanceMatrix.needsUpdate=!0),n.ink&&(n.ink.count=n.count,n.ink.visible=n.visible&&Ci.ink)}var yd={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},k2={day:1,dusk:1,night:1.5};ui&&Object.assign(yd,{day:{sun:[-.5,.62,.5],c:"#fff3dc",i:3.7,env:1,lit:.95,amb:"#e6f4ff",water:"#0a5b8f",shelf:"#38d0e6"},dusk:{sun:[-.85,.46,.38],c:"#ffd49c",i:4.6,env:1,lit:.8,amb:"#ffd0ae",water:"#41539a",shelf:"#7ab4cc"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.4,amb:"#8fbcf5",water:"#0a3558",shelf:"#2cc0b8"}});var ag=20;var gg=document.getElementById("view"),ur=matchMedia("(pointer:coarse)").matches,xg=new fh({canvas:gg,antialias:!0,powerPreference:"high-performance"}),Ye=xg;Ye.toneMapping=ui?li:Tc;Ye.toneMappingExposure=.95;Ye.shadowMap.enabled=!0;Ye.shadowMap.type=Ia;Ye.shadowMap.autoUpdate=!1;var Ee=new ra,ae=new se;Ee.add(ae);ig(ae);var qe=new hn(50,1,.3,900);Ee.fog=new sa("#dfeaf1",1e5,2e5);var rn=new Ca;rn.castShadow=!0;rn.shadow.mapSize.set(ur?1024:2048,ur?1024:2048);rn.shadow.bias=-4e-4;rn.shadow.normalBias=.03;rn.shadow.radius=3;Object.assign(rn.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Ee.add(rn,rn.target);var yg=fi("ice_c",1),G2=fi("ice_d"),fr=fi("ice_n"),V2=fi("water_n"),_g=new Gt({map:yg,roughnessMap:G2,normalMap:fr,normalScale:new $(.7,.7),roughness:1,transparent:!0}),Eh=document.createElement("canvas");Eh.width=Eh.height=512;var Wa=Eh.getContext("2d");Wa.fillStyle="#000";Wa.fillRect(0,0,512,512);Wa.lineCap="round";var Dh=new Wn(Eh);Dh.generateMipmaps=!1;Dh.minFilter=yn;var H2=0,pd=!1;function W2(){Wa.fillStyle="#000",Wa.fillRect(0,0,512,512),pd=!0}_g.onBeforeCompile=n=>{n.uniforms.uTrk={value:Dh},n.uniforms.uAmb=$e.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uTrk; uniform vec3 uAmb;`).replace("#include <map_fragment>",`#include <map_fragment>
      float sn = texture2D(roughnessMap, vRoughnessMapUv).b, scuff = texture2D(uTrk, vMapUv).r; vec4 fine = texture2D(map, vMapUv * 7.3);
      diffuseColor.rgb *= .86 + .32 * fine.g; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .83, .89), scuff * .8);
      diffuseColor.a = mix(.72, 1., max(sn, scuff));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .62, scuff);`).replace("#include <lights_physical_fragment>",`vec3 vw = normalize(vViewPosition); float nv = clamp(dot(normal, vw), 0., 1.), lit = 1.;
      #ifdef USE_SHADOWMAP
      { DirectionalLightShadow q = directionalLightShadows[0]; vec4 c = vDirectionalShadowCoord[0]; c.xyz /= c.w; c.z += q.shadowBias; if (c.x > 0. && c.x < 1. && c.y > 0. && c.y < 1. && c.z < 1.) { vec2 o = q.shadowRadius / q.shadowMapSize * .55; lit = (texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(-.94, -.35), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(.35, -.94), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(.94, .35), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(-.35, .94), c.z) + texture2DCompare(directionalShadowMap[0], c.xy, c.z)) * .2; } }
      #endif
      #if NUM_DIR_LIGHTS > 0
      vec3 ld = directionalLights[0].direction, hv = normalize(ld + vw); float nl = max(dot(normal, ld), 0.) * lit, nh = max(dot(normal, hv), 0.), ro = clamp(roughnessFactor, .06, 1.), a2 = ro * ro * ro * ro, dn = nh * nh * (a2 - 1.) + 1.;
      vec4 rr = ro * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a4 = min(rr.x * rr.x, exp2(-9.28 * nv)) * rr.x + rr.y, fr = .04 * (-1.04 * a4 + rr.z) + 1.04 * a4 + rr.w;
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb * mix(.6, 1., lit); reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.directSpecular = directionalLights[0].color * nl * min(.04 * a2 / (3.1416 * dn * dn) * .25 / max(mix(ro, 1., nv) * .5, .05), 4.);
      #ifdef ENVMAP_TYPE_CUBE_UV
      reflectedLight.indirectSpecular = textureCubeUV(envMap, inverseTransformDirection(normalize(mix(reflect(-vw, normal), normal, ro * ro)), viewMatrix), ro).rgb * envMapIntensity * fr;
      #endif
      #endif`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","").replace("#include <opaque_fragment>",`vec2 cell = floor(vMapUv * 2300.); float hh = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453); vec3 vd = normalize(vViewPosition);
      float glint = step(.988, fract(hh * 17. + dot(vd, vec3(5., 9., 3.)))) * smoothstep(.25, .9, sn) * smoothstep(30., 9., vViewPosition.z); outgoingLight += vec3(1.1, 1.15, 1.2) * glint;
      #include <opaque_fragment>`)};var Mg=new _e({map:yg}),X2=new nt("#4c8ea0"),q2=new Gt({vertexColors:!0,normalMap:fr,normalScale:new $(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:Pe}),Ah=new Gt({color:"#a9dbe8",normalMap:fr,normalScale:new $(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),$e={amb:{value:new nt},t:{value:0},shelf:{value:new nt},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new we(0,0,-99,0))}},_d=new Gt({roughness:.07,metalness:0,normalMap:V2,transparent:!0,normalScale:new $(.55,.55)});_d.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:$e.t,uShelf:$e.shelf,uR:$e.R,uHole:$e.hole,uSq:$e.sq,uRip:$e.rip,uRipOn:$e.on,uAmb:$e.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vW = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uT,uR,uHole,uSq; uniform vec3 uShelf; uniform vec4 uRip[4]; uniform float uRipOn; uniform vec3 uAmb;`).replace("#include <map_fragment>",`float r = length(vW); vec2 d = vW / max(r, .001);
      float e = uSq > 4.5 ? 1.02 + .06 * ((d.y*d.y-d.x*d.x)*(d.y*d.y-d.x*d.x) - 4.*d.x*d.x*d.y*d.y) + .32 * (d.y*d.y-d.x*d.x)*d.x*d.y + .05 * (d.y*d.y-d.x*d.x) : uSq > 3.5 ? 1. / sqrt(sqrt(d.x*d.x*d.x*d.x / .4096 + d.y*d.y*d.y*d.y / 2.0736)) : uSq > 2.5 ? 1. + .2 * (d.y*d.y-d.x*d.x) : uSq > 1.5 ? .98 + .13 * (4.*d.y*d.y*d.y - 3.*d.y) : uSq > .5 ? min(.88 / max(abs(d.x), abs(d.y)), 1.12) : 1.;
      float q = max(r - uR * e, uHole > .01 ? uHole - r : -1.); if (q < -.22) discard;
      diffuseColor.rgb = mix(diffuseColor.rgb, uShelf, exp(-max(q, 0.) * 2.3) * .46 + exp(-max(q, 0.) * .5) * .05);
      vec2 fo = texture2D(normalMap, vW * .55 + uT * vec2(.02, -.014)).xy + texture2D(normalMap, vW * 1.3 - uT * vec2(.03, .02)).xy; float lap = .5 + .5 * sin(uT * .9 + d.x * 3. + d.y * 5.);
      float foam = smoothstep(.34 + .16 * lap, .0, q) * smoothstep(.93, 1.12, fo.x) * .8 + smoothstep(.05, .0, abs(q - .03)) * .35; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .94, .96), clamp(foam, 0., 1.));
      diffuseColor.a = 1. - smoothstep(34., 120., r);`).replace("#include <normal_fragment_maps>",`vec2 a1 = texture2D(normalMap, vW * .085 + uT * vec2(.012, .017)).xy + texture2D(normalMap, vW * .19 - uT * vec2(.021, .009)).xy + texture2D(normalMap, vW * .021 + uT * vec2(-.004, .006)).xy - 1.5;
      float far = 1. / (1. + r * .045); vec2 wv = a1 * .5 * far; float sw = sin(vW.x * .35 + uT * .7) * .02 + sin(vW.y * .27 - uT * .55 + vW.x * .1) * .02; wv += sw * far;
      if (uRipOn > .5) for (int i = 0; i < 4; i++) { float w = uT - uRip[i].z; if (w < 4.) { vec2 rd = vW - uRip[i].xy; float rl = length(rd), rk = rl - w * 1.9; wv += rd / max(rl, .01) * cos(rk * 8.) * exp(-rk * rk * 2.2 - w * 1.1) * .55; } }
      vec3 wn = normalize(vec3(wv.x, 1., wv.y)); normal = normalize((viewMatrix * vec4(wn, 0.)).xyz);`).replace("#include <lights_physical_fragment>",`vec3 vd = normalize(vViewPosition), ld = directionalLights[0].direction, hv = normalize(ld + vd); float nv = clamp(dot(normal, vd), 0., 1.), nl = max(dot(normal, ld), 0.), nh = max(dot(normal, hv), 0.);
      vec3 sky = vec3(.5);
      #ifdef ENVMAP_TYPE_CUBE_UV
      sky = textureCubeUV(envMap, inverseTransformDirection(reflect(-vd, normal), viewMatrix), roughnessFactor).rgb * envMapIntensity;
      #endif
      float fr = .04 + .9 * pow(1. - nv, 5.), a2 = max(pow(roughnessFactor, 4.), 1e-5), dn = nh * nh * (a2 - 1.) + 1.;
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var Uh=new ee(new js(0,200,96,24).rotateX(-Math.PI/2),_d);Uh.position.y=-.42;Uh.receiveShadow=!1;Uh.renderOrder=-1;Ee.add(Uh);var Y2=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},Z2=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function lg(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((e-t)/.6)),l=[],h=[],f=[],p=(A,v,S)=>(A===r?A:A*_h(n,Math.cos(v),Math.sin(v)))*(1+(S?Z2(v):0));for(let A=0;A<=c;A++)for(let v=0;v<=a;v++){let S=i+(s-i)*v/a,R=p(t+(e-t)*A/c,S,A===c||A===0&&t>0),U=Math.cos(S)*R,B=Math.sin(S)*R;if(l.push(U,A===c||A===0&&t>0?-.03:0,B),h.push(U/ag+.5,-B/ag+.5),A<c&&v<a){let V=A*(a+1)+v,H=V+a+1;f.push(V,V+1,H,H,V+1,H+1)}}let d=new de;d.setAttribute("position",new Bt(l,3)),d.setAttribute("uv",new Bt(h,2)),d.setIndex(f),d.computeVertexNormals();let y=[],m=[],g=[],u=[],_=A=>{let v=[0,-.09,-.3,-.55,-1.1],S=y.length/3,R=A.length;v.forEach((U,B)=>A.forEach(([V,H,k,J,F],rt)=>{let ht=B?(Y2(rt*7.3+B*3.1+F)-.45)*.13+(B>2?.22*(B-2):0):0;y.push(V+k*ht,U-.03,H+J*ht),m.push(rt*.05,U*.4);let dt=[.95,.72,.42,.3,.2][B];if(g.push(dt*.62,dt*.93,dt),B&&rt<R-1){let Ot=S+(B-1)*R+rt,ne=Ot+R;u.push(Ot,Ot+1,ne,ne,Ot+1,ne+1)}}))},x=(A,v)=>Array.from({length:a*2+1},(S,R)=>{let U=i+(s-i)*R/a/2,B=p(A,U,!0);return[Math.cos(U)*B,Math.sin(U)*B,v*Math.cos(U),v*Math.sin(U),R===a*2&&o?-R*7.3:0]});if(_(x(e,1)),t>0&&_(x(t,-1)),!o)for(let A of[i,s])_(Array.from({length:6},(S,R)=>{let U=p(t+(e-t)*R/5,A,R===0||R===5);return[Math.cos(A)*U,Math.sin(A)*U,0,0,0]}));let M=new de;M.setAttribute("position",new Bt(y,3)),M.setAttribute("uv",new Bt(m,2)),M.setAttribute("color",new Bt(g,3)),M.setIndex(u),M.computeVertexNormals();let b=new se,w=new ee(d,_g),T=new ee(M,q2);if(w.receiveShadow=!0,b.add(w,T),o){let A=new ee(d,Mg);A.position.y=-2.2,A.scale.set(1,1,1),b.add(A)}return b}var vg=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},bh,hd=[],$2,Tn=fo[0],xo=7,md=[],Cs;function J2(n){let t=new ai(1,5),e=t.attributes.position,i=new L;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}t.computeVertexNormals();let s=new ee(t,Ah);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function bg(n,t,e,i){let s=xo,r=Tn;if(Tn=fo[n],xo=e,bh&&vg(bh),bh=lg(Tn.shape,Tn.hole,e,0,Math.PI*2,Tn.hole,!0),ae.add(bh),i||W2(),hd.forEach(o=>{ae.remove(o),o.geometry.dispose()}),hd=eg(Tn,t,e).map(J2),hd.forEach(o=>ae.add(o)),i&&r===Tn&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=lg(Tn.shape,e,s,o,c,Tn.hole,!1),h=(o+c)/2;Ee.add(l),md.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=c}}$e.R.value=e,$e.hole.value=Tn.hole,$e.sq.value={circle:0,square:1,trefoil:2,waist:3,rink:4,claw:5}[Tn.shape],Ha||Fh(Tn.sky)}var Sg=new _e({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});var K2=new lo(Ye),Va={},gd="day",Nh=Promise.resolve();function Fh(n){if(n===Cs)return;Cs=gd=n;let t=yd[n];rn.color.set(t.c),rn.intensity=t.i,rn.position.set(...t.sun).normalize().multiplyScalar(36),_d.color.set(t.water),$e.shelf.value.set(t.shelf),$e.amb.value.set(t.amb).multiplyScalar(t.lit),Mg.color.copy(X2).multiplyScalar(t.lit),rg(t.lit*.8),Ee.environmentIntensity=t.env;let e=i=>{Cs===n&&(Sh||(Ee.background=yt.bg||i.t),Ee.environment=i.e)};return Va[n]?e(Va[n]):(Ee.background||(Ee.background=new nt("#8fb4d0")),Nh=Qf(n).then(i=>{let s=new en(i);s.needsUpdate=!0,s.mapping=Qr,s.colorSpace=He,Va[n]={t:s,e:K2.fromEquirectangular(s).texture},e(Va[n])}))}var mi=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new ai(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);t.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let e=new Gt({color:"#dff0f6",normalMap:fr,normalScale:new $(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=$e.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=ur?80:130,s=new wi(n,e,i),r=new Ge;for(let o=0;o<i;o++){let a=mi()*6.283,c=13.5+Math.pow(mi(),1.5)*50,l=.12+Math.pow(mi(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+mi()*.6),l*(.6+mi()*.7)),r.rotation.y=mi()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Ee.add(s)}{let n=new Gt({vertexColors:!0,normalMap:fr,normalScale:new $(1.5,1.5),roughness:.5}),t=new nt("#1f8ea0"),e=new nt("#9fd3e6"),i=new nt("#f3f8fb"),s=new nt;for(let r=0;r<6;r++){let o=new ai(1,ur?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=tg(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new L,f=new oe(new Float32Array(a.count*2),2);o.setAttribute("uv",f);for(let g=0;g<a.count;g++){h.fromBufferAttribute(a,g);let u=0,_=1,x=1.7;for(let A=0;A<5;A++)u+=_*(1-Math.abs(Math.sin(h.x*x+l+A)*Math.cos(h.z*x*1.1+l*2-A)+.5*Math.sin(h.y*x*1.4+A+l))),_*=.5,x*=2.03;let M=.62+.34*u,b=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),w=h.y>0?h.y*M*b:h.y*.03;a.setXYZ(g,h.x*M,w,h.z*M);let T=Math.round(w*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,so.smoothstep(w,-.02,.05)).lerp(i,so.smoothstep(w,.05,.3)-T),c.push(s.r,s.g,s.b),f.setXY(g,h.x*M*1.2+h.z,w*1.2)}o.setAttribute("color",new Bt(c,3)),o.computeVertexNormals();let p=r/6*6.283+mi()*.7,d=62+mi()*55,y=5+mi()*7,m=new ee(o,n);m.position.set(Math.cos(p)*d,-.7,Math.sin(p)*d),m.scale.set(y,y*(.7+mi()*.5),y),m.rotation.y=mi()*6,Ee.add(m)}}var j2=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Wn(n)})(),wg=new _e({map:j2,transparent:!0,depthWrite:!1,toneMapped:!1}),Q2=new ln(1.25,1.25).rotateX(-Math.PI/2);function Tg(){let n=vh(As(Q2,wg,{order:1}));return n.position.y=.008,n}var tS=[],eS=[],pe=null,pi=0,Eg=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new Wn(n);return e.colorSpace=He,e})(),Ch=document.createElement("canvas");Ch.width=Ch.height=256;var Bh=new Wn(Ch);Bh.colorSpace=He;Bh.anisotropy=4;function Ag(){let n=Ch.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,c=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),Bh.needsUpdate=!0}var nS=new Ji({map:Eg,transparent:!0,depthWrite:!1,toneMapped:!1});Ag();document.fonts?.load?.("400 176px Bagel","?").then(Ag,()=>{});var iS=new Gt({map:Bh,roughness:.72}),sS=new Gt({color:"#f4f9fc",roughness:.85,normalMap:fr,normalScale:new $(.5,.5)}),Ri=(n,t,e,i,s,r,o)=>{let a=new mt(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*t*h,c.getY(l)*e*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},QA=new cn(.78,.78,.78,3,.045),ts=.39,t3=Xe([Ri(.12,1.5,.24,.7,-.27,ts,-.31),Ri(.1,1.7,.2,.55,.02,ts,-.34),Ri(.13,1.1,.3,.9,.3,ts,-.29),Ri(.09,.6,.26,1.5,.345,ts,-.04),Ri(.08,.6,.22,1.3,-.35,ts,-.06),Ri(.075,1.4,.24,.7,-.26,ts,.335),Ri(.055,.5,1.5,.4,.385,ts-.06,-.2),Ri(.05,.5,1.4,.4,-.18,ts-.05,-.385),Ri(.045,.9,1.5,.4,-.29,ts-.05,.385)]),e3=Xe(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return Ri(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));var Cg=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new nt(n)),cg=[];var rS=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new nt(n));function Oh(n,t,e,i,s,r=Cg){for(;i--;)Je(n,t,e,Ii()*s*1.6,1.2+Math.random()*s,Ii()*s*1.6,.13,.75,r[i%6])}function Rg(n=0,t=0,e=70){for(;e--;)Je(n+Ii()*7,3+Math.random()*2.5,t+Ii()*7,Ii()*2,1+Math.random()*2.5,Ii()*2,.16,2.2,Cg[e%6],2.2)}var oS=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(c)*l,Math.sin(c)*l),t.stroke()}}return new Wn(n)})(),aS=new _e({map:oS,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),n3=new ln(2.7,2.7).rotateX(-Math.PI/2),hg=[];var i3=new js(.8,1,72).rotateX(-Math.PI/2),ud=[];var s3=(()=>{let n=new Pt(.95,.74,.42,11,2),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getZ(e),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);t.setX(e,i*o),t.setZ(e,s*o),t.getY(e)>.1&&t.setY(e,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();var fd={};function xd(n){if(fd[n])return fd[n];let t=640,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=d=>{let y=Math.sin(d*127.1+n*311.7)*43758.5453;return y-Math.floor(y)},r=23,o=t/5.2;i.translate(t/2,t/2),i.lineJoin="round";let a=Array.from({length:r},(d,y)=>[(y+(s(y)-.5)*.62)/r*6.2832,1+(y%2?.13:-.07)+(s(y+40)-.5)*.2]),c=(d,y=0)=>{i.beginPath(),a.forEach(([m,g])=>i.lineTo(Math.cos(m)*g*d*o,Math.sin(m)*g*d*o+y)),i.closePath()},l=i.createRadialGradient(0,0,o*.9,0,0,o*2.4);l.addColorStop(0,"rgba(240,250,255,.85)"),l.addColorStop(.35,"rgba(225,243,250,.32)"),l.addColorStop(1,"rgba(225,243,250,0)"),i.fillStyle=l,i.beginPath(),i.arc(0,0,o*2.45,0,7),i.fill();for(let d=0;d<17;d++){let y=(d+s(d+9)*.8)/17*6.2832,m=1,g=5+s(d+3)*5,u=1.45+s(d+70)*1.05;i.strokeStyle="rgba(248,253,255,.95)";let _=Math.cos(y)*o,x=Math.sin(y)*o;for(;m<u;){let M=m+.16+s(d*9+m*31)*.16;y+=(s(d*5+m*77)-.5)*.3;let b=Math.cos(y)*M*o,w=Math.sin(y)*M*o;if(i.lineWidth=Math.max(1,g*(1-(m-1)/(u-.95))),i.beginPath(),i.moveTo(_,x),i.lineTo(b,w),i.stroke(),s(d*3+m*13)<.4){let T=y+(s(d+m*9)-.5)*2.2;i.lineWidth*=.55,i.beginPath(),i.moveTo(b,w),i.lineTo(b+Math.cos(T)*o*.22,w+Math.sin(T)*o*.22),i.stroke()}_=b,x=w,m=M}}c(1.1),i.fillStyle="#f5fbfe",i.fill(),c(1.02),i.fillStyle="#cfeaf4",i.fill(),i.save(),c(.98),i.clip();let h=i.createLinearGradient(0,-o*1.15,0,o*.1);h.addColorStop(0,"#b9ecf5"),h.addColorStop(.45,"#4db9cd"),h.addColorStop(1,"#127a92"),i.fillStyle=h,i.fillRect(-t,-t,t*2,t*2),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let d=0;d<26;d++){let y=Math.PI+(d+s(d))/26*Math.PI,m=o*1.1;i.beginPath(),i.moveTo(Math.cos(y)*m,Math.sin(y)*m),i.lineTo(Math.cos(y)*m*.96,Math.sin(y)*m+o*.34),i.stroke()}c(.95,o*.24);let f=i.createRadialGradient(0,o*.35,0,0,o*.24,o*1.05);f.addColorStop(0,"#01161f"),f.addColorStop(.7,"#042a38"),f.addColorStop(1,"#0b4a5c"),i.fillStyle=f,i.fill(),i.lineWidth=7,i.strokeStyle="rgba(214,243,250,.75)",i.stroke(),i.lineWidth=2;for(let d=0;d<9;d++)i.strokeStyle=`rgba(150,215,230,${.12+.2*s(d+5)})`,i.beginPath(),i.ellipse((s(d)-.5)*o,o*(.05+s(d+20)*.7),o*(.1+s(d+2)*.22),o*.03,0,0,7),i.stroke();i.restore();let p=new Wn(e);return p.colorSpace=He,p.anisotropy=8,fd[n]=new _e({map:p,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3})}var ug=[0,1,2].map(n=>{let t=new oi,e=5;for(let s=0;s<e;s++){let r=s/e*6.2832+n,o=.5*(.7+.5*Math.abs(Math.sin(s*3.7+n*2.1)));t[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o*.75)}return new Ks(t,{depth:.15,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(-Math.PI/2)});function Md(n,t=1,e=13){let i=new se,s=new ee(new ln(5.2*n,5.2*n).rotateX(-Math.PI/2),xd(t));s.position.y=.014,s.renderOrder=1,i.add(s),i.slabs=[],i.bits=[];for(let r=0;r<e;r++){let o=(r+Math.random()*.7)/e*6.2832,a=.55+Math.random()*.75,c=new ee(ug[r%3],Ah);c.castShadow=!0,Object.assign(c,{a:o,big:a,r:n*(1.1+Math.random()*.2),lean:.25+Math.random()*.55,late:Math.random()*.12}),c.rotation.order="YXZ",c.rotation.y=Math.PI/2-o,i.add(c),i.slabs.push(c)}for(let r=0;r<6;r++){let o=new ee(ug[r%3],Ah);Object.assign(o,{a:r*1.9,r:n*(.35+Math.random()*.4),k:(.3+Math.random()*.35)*n}),o.scale.setScalar(o.k),i.add(o),i.bits.push(o)}return i.set=(r,o,a)=>{i.visible=r>.01,s.rotation.y=Math.PI/2-yt.az,s.scale.setScalar(Math.max(.01,r<1?r*(1.4-.4*r):1)),i.slabs.forEach(c=>{let l=Math.min(1,Math.max(0,(o-c.late)/.34)),h=Math.sin(l*Math.PI)*.7*c.big,f=c.big*n*.74*Math.min(1,l*3)*r;c.visible=f>.02,c.scale.set(f,f,f),c.position.set(Math.cos(c.a)*c.r*(.8+.2*l)*(.5+.5*r),.02+h,Math.sin(c.a)*c.r*(.8+.2*l)*(.5+.5*r)),c.rotation.x=-c.lean*(1+(1-l)*2.4)*r}),i.bits.forEach((c,l)=>{let h=c.a+a*.12*(l%2?1:-1),f=Math.max(.01,c.k*Math.min(1,Math.max(0,(o-.9)*2))*r);c.scale.setScalar(f),c.position.set(Math.cos(h)*c.r*r,-.05*n+.03*Math.sin(a*2.1+l*2),Math.sin(h)*c.r*r),c.rotation.set(.12*Math.sin(a*1.7+l),h*2,.12*Math.cos(a*1.4+l))})},i.set(0,0,0),i}function Ig(){let n=new se,t=new Gt({color:"#8d99a6",roughness:.35,normalMap:fr,normalScale:new $(.25,.25)}),e=new Gt({color:"#0b0a0c",roughness:.12}),i=new Gt({color:"#e9edf0",roughness:.5}),s=new _e({color:"#fff"}),r=(h,f,p,d,y,m=1,g=1,u=1,_=a)=>{let x=new ee(h,f);return x.position.set(p,d,y),x.scale.set(m,g,u),x.castShadow=!0,_.add(x),x},o=new mt(1,28,22),a=new se;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let h of[-1,1]){r(o,e,h*.2,.72,.36,.085,.1,.06),r(o,s,h*.2-.025,.76,.41,.026,.03,.02);for(let p=0;p<3;p++){let d=r(new Pt(.006,.003,.34,5),i,h*.32,.5+p*.035,.43);d.rotation.z=Math.PI/2+h*(.18-p*.16)}let f=r(o,t,h*.55,.02,.12,.1,.3,.18);f.rotation.z=h*.9}let c=Md(.76,2,9),l=new ee(new js(yh.sealR-.07,yh.sealR,60).rotateX(-Math.PI/2),new _e({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return l.position.y=.013,l.renderOrder=2,n.add(a,c,l),n.body=a,n.hole=c,n.warn=l,n.visible=!1,ae.add(n),n}function Pg(n){n&&!pe&&(pe=Ig()),pe&&(pi>0&&!n||(pe.visible=!!n,n&&(pe.position.set(n[0],0,n[1]),pe.at!==n[0]+","+n[1]&&(pe.at=n[0]+","+n[1],pe.t=0),pe.soon=n[2]===0,pe.warn.visible=!0,pi=0)))}function Lg(){if(!pe)return;pe.visible=!0,pi=2.6,pe.warn.visible=!1;let{x:n,z:t}=pe.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;Je(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function Ya(){pi=0,pe&&(pe.visible=!1)}var Dg=0,Ug={value:new L(0,0,0)},dd=new nt,Ga=0,Sh=!1;function vd(n,t){Dg=n,Ug.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),zh.geometry.setDrawRange(0,n===2?wd:n===1?420:240)}function Za(n,t){let e=Math.hypot(n,t)||1;return xo*_h(Tn.shape,n/e,t/e)}var r3=[new Ss([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new $(n,t)),40),new Zt(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new Pt(.17,.19,.05,28).translate(0,.435,0)],lS=[new Gt({color:"#d8203c",roughness:.42}),new Gt({color:"#f3f3ef",roughness:.5}),new Gt({color:"#f3f3ef",roughness:.5})];function cS(n,t){for(let e=ud.length;e--;){let i=ud[e];i.t+=t;let s=i.t/.5;if(s>=1){ae.remove(i),i.material.dispose(),ud.splice(e,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(hg=hg.filter(e=>(e.t+=t,e.t>e.life?(ae.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),cg=cg.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return ae.remove(e),Oh(e.position.x,1.7,e.position.z,34,3.4,rS),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),tS.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+e.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let f=0;f<14;f++){let p=Math.random()*6.283;Je(e.position.x+Math.cos(p)*.45,.08,e.position.z+Math.sin(p)*.45,Math.cos(p)*2.4,.8+Math.random()*1.4,Math.sin(p)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+l*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-yt.az+e.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),pe?.visible&&pe.hole.set(pi>0?Math.min(1,pi*1.6):Math.min(1,.2+(pe.t=(pe.t||0)+t)*3),pe.t||1,n),pe?.visible){if(pi>0){pi-=t;let e=Math.min(1,(2.6-pi)*5)*Math.min(1,Math.max(0,pi)*2.2);pe.body.position.y=-1.5+1.75*e,pe.body.rotation.y=Math.sin(n*5)*.5,pi<=0&&(pe.visible=!1)}else pe.body.position.y=pe.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),pe.warn.material.opacity=pe.soon?.55+.4*Math.sin(n*11):.3;pe.body.rotation.y||=0}if(Ga+=((Dg===2?1:0)-Ga)*Math.min(1,t*1.2),Ga>.02){let e=qe.position.length(),i=Cs==="night";dd.set(ui?{day:"#cfeaf6",dusk:"#eccbb8",night:"#24486e"}[Cs]||"#cfeaf6":i?"#31506b":Cs==="dusk"?"#cdbcc8":"#dfeaf1"),Sh=!0,Ee.fog.color.copy(dd),Ee.fog.near=e-xo*.15+(1-Ga)*60,Ee.fog.far=e+xo*.72+(1-Ga)*160,Ee.background=dd}else Sh&&(Sh=!1,Ee.fog.near=1e5,Ee.fog.far=2e5,Ee.background=Va[Cs]?.t||Ee.background);eS.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var yo=1200,mo=new Float32Array(yo*3).fill(-99),Rh=new Float32Array(yo*2),bd=[],fg=0;for(let n=0;n<yo;n++)bd.push([0,0,0,0,1]);var hr=new de;hr.setAttribute("position",new oe(mo,3));hr.setAttribute("k",new oe(Rh,2));var Ng=new Float32Array(yo*3).fill(1);hr.setAttribute("c",new oe(Ng,3));var go={value:600},Sd=new Jr(hr,new wn({transparent:!0,depthWrite:!1,uniforms:{s:go},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));Sd.frustumCulled=!1;Sd.renderOrder=5;Ee.add(Sd);var hS=new nt(.93,.97,1);function Je(n,t,e,i,s,r,o,a,c=yt.dust||hS,l=7){let h=fg=(fg+1)%yo;mo.set([n,t,e],h*3),bd[h]=[i,s,r,a,a,l],c.toArray(Ng,h*3),Rh[h*2]=o,Rh[h*2+1]=.8}var Ii=()=>Math.random()-.5;var dg=0,Fg=-99;function uS(n,t){Fg=$e.t.value,$e.rip.value[dg=(dg+1)%4].set(n,t,$e.t.value,0)}function $a(n,t){uS(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;Je(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var wd=1100,Bg=new Float32Array(wd*3);for(let n=0;n<wd;n++)Bg.set([Ii()*34,Math.random()*14,Ii()*34],n*3);var Td=new de;Td.setAttribute("position",new oe(Bg,3));var zh=new Jr(Td,new wn({transparent:!0,depthWrite:!1,uniforms:{t:$e.t,s:go,w:Ug},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));zh.frustumCulled=!1;Td.setDrawRange(0,240);zh.renderOrder=6;Ee.add(zh);var es={t:0,b:0,r:0},pg=new L,mg=new L,yt={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},fe={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},On=0,_n=0,Xa=1,Ih={fps:60,scale:1},fS=devicePixelRatio||1,Ed=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],qa=Ed.length-1,gi=1,Ad="auto",lr=.016,cr=0,Ph=0,wh=0,Og=0,Th=!1,dS=0;function Lh(n){gi=Math.max(0,Math.min(qa,n));let t=Ed[gi];Xa=Math.min(fS,t.pr),Ci.mirror=!!t.mir,rn.shadow.mapSize.x!==t.sh&&(rn.shadow.mapSize.set(t.sh,t.sh),rn.shadow.map?.dispose(),rn.shadow.map=null),Ih.level=gi,Ci.ink=gi<3,Km(Ci.ink)}function zg(n,t){Ad=n,Th=!1,Og=wh=cr=0,lr=.016,Ph=1,Lh(n==="sharp"?0:n==="smooth"?qa-1:t!==void 0?Math.max(ur?1:0,t-1):ur?1:0)}async function pS(){if(Ad!=="auto")return;let n=Ye.getContext(),t=new Uint8Array(4),e=()=>{let i=performance.now();return kh(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,t),performance.now()-i};for(;;){e();let i=[e(),e(),e(),e()].sort((r,o)=>r-o),s=i[1];if(Ih.ms=s,s<10.5||gi===qa)break;Lh(s>60?qa:gi+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}Ih.onLevel?.(gi),lr=.016,cr=0,Ph=0}function mS(n){if(!(Ad!=="auto"||n>.24||Th||!n)&&(lr+=(n-lr)*.08,!((Ph+=n)<.8)&&(cr=lr>.0188?cr+n:Math.max(0,cr-n*2),!(cr<.6)))){if(cr=0,Ph=-.4,wh&&lr>wh*.93&&++Og>1){Lh(ur?1:0),Th=!0;return}wh=lr,gi<qa?(Lh(gi+1),Ih.onLevel?.(gi)):Th=!0}}function kg(){let n=innerWidth,t=innerHeight;n===On&&t===_n&&Ye.getPixelRatio()===Xa||(On=n,_n=t,Ye.setPixelRatio(Xa),Ye.setSize(n,t,!1),Jf.value.set(n,t),qe.aspect=n/t)}var po=new hn(60,1,.3,260);function gS(n){let[t,e,i,s]=n.r,r=_n-e-s;po.position.set(...n.p),po.lookAt(...n.l),po.aspect=i/s,po.updateProjectionMatrix();let o=go.value;go.value=s*Xa/(2*Math.tan(po.fov*Math.PI/360)),Ye.setScissorTest(!0),Ye.setScissor(t,r,i,s),Ye.setViewport(t,r,i,s),Ye.info.render.frame++,Ye.render(Ee,po),Ye.setScissorTest(!1),Ye.setViewport(0,0,On,_n),go.value=o}function kh(n,t){kg(),$e.t.value=n;let e=On/_n,i=yt.mode==="lobby",s=yt.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=yt.mode==="replay"||yt.mode==="dress",c=yt.mode==="replay"?{p:.34,fov:e<1?58:40}:yt.mode==="dress"?{p:.16,fov:e<1?50:36}:yt.mode==="cards"?{p:e<1?.92:.8,fov:e<1?46:38}:s?{p:i?.47:.315,fov:e<1?56:42}:yt.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};yt.intro=Math.min(1,yt.intro+t/2);let l=1-Math.exp(-t*(yt.mode==="replay"?7:2.6*Math.min(1,.3+yt.intro*1.6)));fe.p+=(c.p-fe.p)*l,fe.fov+=(c.fov-fe.fov)*l;for(let y in es)es[y]+=((yt.pad?yt.pad[y]:0)-es[y])*Math.min(1,t*5);let h=Math.tan(fe.fov*Math.PI/360),f=Math.max(xo,4.2)*(Tn.shape==="square"?1.08:1.06)+.5,p=yt.mode==="cards"?Math.max(4.05/(h*e),4.6/h)*1.02:yt.mode==="replay"?e<1?8.5:7:yt.mode==="dress"?4.6:s?i?Math.max(8.6/(2*h*e)+1.5,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(f*On/(On-es.r)/(h*e),f*Math.sin(fe.p)*(yt.pad?1.2*_n/Math.max(120,_n-es.t-es.b):1.42)/h)+f*.1;fe.d+=(p-fe.d)*l;let d=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):yt.az;{let y=((d-fe.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;fe.az+=y*l}fe.ty+=((yt.mode==="dress"?e<1?.75-(yt.dressUp||.5)*2.35:.6:a?.4:s?i?e<1?-1.15-(yt.lift||0)*.0062-Math.max(0,780-innerHeight)*.0062:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-fe.ty)*l,fe.tx+=((a&&yt.focus?yt.focus[0]:i&&yt.follow?yt.follow[0]:0)-fe.tx)*l,fe.tz+=((a&&yt.focus?yt.focus[1]:i&&yt.follow?yt.follow[1]:0)-fe.tz)*l,yt.shake*=Math.exp(-t*7),yt.punch=Math.max(0,(yt.punch||0)*Math.exp(-t*9)-t*.01),qe.fov=fe.fov*(1-yt.punch),yt.mode==="race"?qe.view?.enabled&&qe.clearViewOffset():s&&r?qe.setViewOffset(On,_n,On*.2,0,On,_n):yt.mode==="cards"?qe.setViewOffset(On,_n,0,_n*(e<1?.075:.1),On,_n):yt.pad?qe.setViewOffset(On,_n,es.r/2,(es.b-es.t)/2,On,_n):qe.view?.enabled&&qe.clearViewOffset(),qe.position.set(fe.tx+Math.cos(fe.az)*Math.cos(fe.p)*fe.d+Ii()*yt.shake,Math.sin(fe.p)*fe.d+Ii()*yt.shake,fe.tz+Math.sin(fe.az)*Math.cos(fe.p)*fe.d);{let y=yt.track;y?(qe.position.lerp(pg.set(...y.p),y.w),mg.set(fe.tx,fe.ty,fe.tz).lerp(pg.set(...y.l),y.w),qe.lookAt(mg),qe.fov=yt.mode==="race"?yt.fovR||60:y.fov?fe.fov+(y.fov-fe.fov)*y.w:fe.fov+9*y.w,y.roll&&qe.rotateZ(y.roll*y.w)):qe.lookAt(fe.tx,fe.ty,fe.tz)}if(qe.updateProjectionMatrix(),Ha&&(ae.position.set(0,yt.tilt?.[2]||0,0),ae.rotation.set(yt.tilt?.[0]||0,0,yt.tilt?.[1]||0),yt.sunAt)){let[y,m,g]=yt.sunAt;rn.target.position.set(y,m,g),rn.position.set(...yd[Cs].sun).normalize().multiplyScalar(36).add(rn.target.position)}go.value=_n*Xa/(2*(Ha?Math.tan(qe.fov*Math.PI/360):h));for(let y=0;y<yo;y++){let m=bd[y];if(m[3]<=0)continue;let g=t*(yt.slow??1);m[3]-=g,m[1]-=(m[5]||7)*g;let u=y*3;mo[u]+=m[0]*g,mo[u+1]+=m[1]*g,mo[u+2]+=m[2]*g,Rh[y*2+1]=Math.max(0,m[3]/m[4])*.85,m[3]<=0&&(mo[u+1]=-99)}hr.attributes.position.needsUpdate=hr.attributes.k.needsUpdate=hr.attributes.c.needsUpdate=!0,md=md.filter(y=>{y.t+=t;let m=Math.max(0,y.t);if(m>3.4)return vg(y.g),!1;let g=m*y.s;return y.g.position.set(y.dx*g*.9,-.02*m-Math.max(0,m-.5)**2*.22,y.dz*g*.9),y.g.rotation.set(y.rx*.12*m,0,y.rz*.12*m),!0});for(let y=0;y<2;y++)yt.dv+=(-yt.dip*70-yt.dv*7)*t/2,yt.dip+=yt.dv*t/2;Ha||(ae.position.y=Math.sin(n*.7)*.022+Math.max(-.16,yt.dip)),Ha||ae.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),pd&&++H2%3===0&&(Dh.needsUpdate=!0,pd=!1),cS(n,t),$2&&(Sg.opacity=.42+.16*Math.sin(n*3)),$e.on.value=n-Fg<4?1:0,Ci.near=s||a,cd(),Ye.shadowMap.needsUpdate=++dS%Ed[gi].ev===0,ui&&$m(gd,rn.intensity,Ee.environmentIntensity/k2[gd]),Ye.info.render.frame++,Ye.render(Ee,qe),yt.pip&&gS(yt.pip),mS(t)}var o3=new Ra,a3=new Vn(new L(0,1,0),0),l3=new L;var Gg=!1;addEventListener("pagehide",()=>{Gg=!0,xg.forceContextLoss()});gg.addEventListener("webglcontextlost",n=>{n.preventDefault(),!Gg&&setTimeout(()=>location.reload(),400)});var Ha=null,c3=new nt;async function Vg(n=[],t=()=>{}){let e=()=>new Promise(a=>setTimeout(a,12));await Nh;let i=0;for(let a of xh)Ye.initTexture(a),t(++i/xh.length*.5),await e();let s=new se,r=new We(.01,.01,.01);s.position.y=-30;for(let a of[iS,sS,aS,new _e({transparent:!0,depthWrite:!1,toneMapped:!1,side:Pe}),wg,Sg,Ah,xd(1),xd(2),...lS,...n]){let c=new ee(r,a),l=new wi(r,a,1);c.castShadow=l.castShadow=!a.transparent,s.add(c,l)}s.add(new vs(nS),new vs(new Ji({map:Eg,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new ee(r,new _e({side:Pe,transparent:!0,depthWrite:!1,toneMapped:!1})),new ee(r,new _e({transparent:!0,depthWrite:!1,toneMapped:!1}))),Ee.add(s),xS(),pe.visible=!0;let o=yt.mode;kg();for(let a of["aim",o])yt.mode=a,Ci.near=a!=="aim",cd();t(.55);try{await Promise.race([Ye.compileAsync(Ee,qe),new Promise(a=>setTimeout(a,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])yt.mode=a,kh(performance.now()/1e3,0),t(a==="aim"?.9:1),await e();Ee.remove(s),pe.visible=!1,yt.mode=o,yt.shake=0,await pS()}function xS(){pe||(pe=Ig()),pe.visible=!1}var yS=n=>{try{return localStorage.getItem(n)}catch{return null}};var Hg={dirty:!1,clean:yS("lf-clean")==="1"};var is=13,Wg=14,Id=6.8,_S=20,{sin:je,cos:Hh,PI:dr,min:Ja,max:Rd,random:xi}=Math,Ke=(n,t,e)=>{let i=Ja(1,Rd(0,(e-n)/(t-n)));return i*i*(3-2*i)},Gh=(n,t,e)=>e>n&&e<t?je((e-n)/(t-n)*dr):0,Pi=()=>xi()-.5,ns=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new nt;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new oe(i,3)),n},Vh=n=>Xe(n.map(t=>t.index?t.toNonIndexed():t)),En=null;function MS(n){let t=i=>{let s=[];for(let r of[-1,1])for(let o of i(r))o.rotateY(r*n),o.translate(r*je(n)*.181,0,.03+Hh(n)*.181),s.push(o);return Vh(s)},e=(i,s)=>ns(new mt(i,26,20).scale(1,1,.5),s);return{mat:new Gt({vertexColors:!0,roughness:.28}),dull:new Gt({vertexColors:!0,roughness:.75}),glow:new _e({color:"#7dffb0",toneMapped:!1}),ice:new Gt({color:"#bfeeff",roughness:.08,emissive:"#4fb8e8",emissiveIntensity:.25}),red:t(i=>[e(.059,(s,r,o)=>{let a=Math.hypot(r,o+.015),c=Math.abs(je(Math.atan2(o,r)*4.5+i))<.22&&a>.022;s.set(c?"#c40d08":"#ff9d92").lerp(new nt("#d8100a"),Ja(1,Rd(0,(Math.hypot(r,o)-.03)/.02))),a<.021&&s.set("#120a0a")}),ns(new mt(.006,8,6).translate(-.007,-.009,.0292),s=>s.set("#fff"))]),lid:t(i=>[ns(new mt(.064,26,14,0,dr*2,0,dr*.47).scale(1,1,.56).rotateX(.16).rotateZ(i*-.2).translate(0,.005,0),s=>s.set("#ffffff"))]),cross:t(i=>[e(.053,s=>s.set("#f6fbff")),ns(new mt(.0165,14,10).scale(1,1,.5).translate(-i*.021,-.006,.0225),s=>s.set("#0c0a0c"))]),vape:Vh([ns(new cn(.105,.19,.062,3,.022),(i,s,r)=>i.set("#ff4fa0").lerp(new nt("#32d6ff"),Ja(1,Rd(0,.5+r*5)))),ns(new un(.02,.055,4,12).rotateX(.5).translate(0,.125,-.022),i=>i.set("#20242c"))]),led:new mt(.017,12,10).translate(0,-.045,.034),cup:Vh([ns(new Pt(.17,.115,.36,28),(i,s,r)=>i.set(Math.abs((r+.18)%.12)<.05?"#ff5a4a":"#fff8ee")),ns(new mt(.158,26,14,0,dr*2,0,dr/2).scale(1,.75,1).translate(0,.18,0),(i,s,r,o)=>i.set(je(s*60)*je(o*60)>.2?"#8ae6ff":"#2fb5ff")),ns(new Pt(.017,.017,.42,10).rotateX(-.3).translate(0,.33,-.02),i=>i.set("#ffd83d"))]),icicles:Vh([[-.03,.09,.3],[.025,.12,.33],[0,.075,.37]].map(([i,s,r])=>new Te(.0125,s,8).rotateX(dr).translate(i,.105-s/2,r)))}}function Xg(n,t,e){if(n===is){let a=Ke(.45,.95,e)*(1-Ke(3.85,4.3,e)),c=Ke(1,2.3,e)*(1-Ke(2.75,3,e)),l=e>2.75&&e<3.75?Math.abs(je((e-2.75)*9.4))*(1-(e-2.75)*.7):0,h=Ke(3.8,4.5,e);t.hy=1.05*(Gh(.02,.3,e)-Gh(.28,.6,e))+.62*h*Ke(4.5,5,e)*(1-Ke(6.1,6.5,e)),t.fr=.1+(.1-.6)*a+.35*l,t.swing=-2.05*a,t.hx=-.34*c+.55*l+.16*h,t.sq=.17*c-.2*l,t.pitch=-.13*c+.34*l-.1*h,t.x=e>2.25&&e<2.8?.018*je(e*85):.05*h*je(e*1.5),t.eye=e<.6?1.15:1+.45*c,t.puff=c,t.roll=.13*h*je((e-3.8)*1.7),t.hz=.2*h*je((e-3.8)*1.7+.8);let f=Ke(4.4,4.95,e)*(1-Ke(6.1,6.5,e));return t.fl=.1+.05*f,t.swingL=-1.75*f+.1*f*je(e*5),t}let i=Ke(0,.45,e)*(1-Ke(2.45,2.75,e)),s=Ke(.5,2.1,e)*(1-Ke(2.3,2.5,e)),r=Ke(2.6,2.75,e)*(1-Ke(5.1,5.4,e)),o=Ke(5.3,5.6,e);return t.fl=t.fr=.1-.35*i-.55*r+1.3*Gh(5.35,6.2,e),t.swing=t.swingL=-1.35*i-2.55*r,t.hx=-.1*s+.3*r,t.sq=.12*s-.12*r,t.puff=.7*s,t.x=.045*je(e*62)*r,t.y=.13*Math.abs(je(e*13))*r+.3*Gh(5.35,5.75,e),t.yaw=.9*je((e-2.7)*3.1)*r,t.roll=.15*je(e*8)*r,t.eye=1+.4*Ke(2.3,2.5,e),t.smile=o>.5||s>.3&&e<1.9,t}var vS=new nt("#e9e4f6"),Cd=new nt("#f6f7fb"),bS=new nt("#9fe8ff"),Pd=[];for(let n=0;n<26;n++){let t=n/26*dr*2;Pd.push([Hh(t)*.5-.1,je(t)*.29])}for(let n=0;n<6;n++)Pd.push([.4+n*.07,.07+n*.045],[.4+n*.07,-.07-n*.045],[.78,-.27+n*.105]);function qg(n,t,e,i,s,r){let o=n.p;if(t<0&&!(n.buzz>0)){if(o.hot){for(let d in o.hot)o.hot[d].visible=!1;o.eye.visible||=!o.ko.visible&&!o.happy.visible}n.buzz=0;return}En||=MS(i);let a=o.hot||=(()=>{let d=(y,m,g,u=0)=>{let _=As(y,m,{cast:!0});return _.position.y=u,_.visible=!1,g.add(_),_};return{red:d(En.red,En.dull,o.head,s),lid:d(En.lid,new Gt({color:r||"#3a3f47",roughness:.8}),o.head,s),cross:d(En.cross,En.mat,o.head,s),ice:d(En.icicles,En.ice,o.head),vape:d(En.vape,En.mat,o.tilt),led:d(En.led,En.glow,o.tilt),cup:d(En.cup,En.mat,o.tilt)}})(),c=t>=0?n.mood===is:n.buzzK===is;t<0?n.buzz-=e:t>(c?3.3:2.6)?(n.buzz=_S,n.buzzK=n.mood):t<.3&&(n.buzz=0);let l=n.buzz>0,h=o.ko.visible,f=!c&&t>2.6&&t<5.2;if(a.red.visible=a.lid.visible=l&&c&&!h,a.cross.visible=f&&!h,a.ice.visible=l&&!c,(a.red.visible||a.cross.visible)&&(o.eye.visible=o.happy.visible=!1),a.red.visible&&(a.red.scale.y=je(n.buzz*.9)>.93?.3:1),a.cross.visible&&a.cross.scale.setScalar(1+.03*je(t*40)),a.vape.visible=a.led.visible=a.cup.visible=!1,t<0)return;let p=(d,y)=>{let m=o.g.rotation.y;return[n.x+je(m)*y,n.y+d,n.z+Hh(m)*y,je(m),Hh(m)]};if(c){let d=Ke(.4,.95,t)*(1-Ke(3.85,4.3,t));if(d>.02&&(a.vape.visible=!0,a.vape.position.set(.1-.06*d,.5+.56*d,.4+.17*d),a.vape.rotation.set(.12*d,0,.5*(1-d)),a.vape.scale.setScalar(.5+.5*Ja(1,d*2)),a.led.visible=t>1&&t<2.4,a.led.position.copy(a.vape.position),a.led.scale.setScalar(1+.35*je(t*24))),t>2.78&&t<3.7){let[y,m,g,u,_]=p(1.18,.5);for(let x=xi()<e*150?3:1;x--;){let M=1.1+xi()*2.2;Je(y+Pi()*.1,m,g+Pi()*.1,u*M+Pi()*1.7,.3+xi()*.9,_*M+Pi()*1.7,.42+xi()*.5,1.7+xi()*1.1,xi()<.4?vS:Cd,-.35)}}if(t>3.72&&!n.fishy){n.fishy=1;let[y,m,g,u,_]=p(1.3,.62);for(let[x,M]of Pd)Je(y+_*x*.3,m+M*.3,g-u*x*.3,u*.32+_*x*.34,.24+M*.34,_*.32-u*x*.34,.15,2.9,Cd,0)}if(t>4&&xi()<e*5){let[y,m,g]=p(1.75,.1);Je(y,m,g,Pi()*.2,.35,Pi()*.2,.2,1.5,Cd,-.1)}t<1&&(n.fishy=0)}else{let d=Ke(0,.45,t)*(1-Ke(2.5,2.8,t));if(d>.02&&(a.cup.visible=!0,a.cup.position.set(0,.42+.33*d,.5+.05*d),a.cup.scale.setScalar(Ja(1,d*1.6))),f&&xi()<e*34){let[y,m,g]=p(1.5,0);Je(y+Pi()*.5,m,g+Pi()*.5,Pi()*1.6,.9+xi(),Pi()*1.6,.13+xi()*.12,.8,bS,2)}}}var Tt=Math.PI,_o=(n,t,e)=>new L(n,t,e),Zn=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e));function be(n,t){let e=n.attributes.position,i=_o(0,0,0);for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),t(i),e.setXYZ(s,i.x,i.y,i.z);return n.computeVertexNormals(),n}function Mo(n){let t=[],e=new nt,i=(a,c,l=0,h=0,f=0)=>{a.index||a.setIndex([...Array(a.attributes.position.count).keys()]),a.translate(l,h,f);let p=a.attributes.position,d=new Float32Array(p.count*3);for(let y=0;y<p.count;y++)typeof c=="function"?c(e,p.getX(y),p.getY(y),p.getZ(y)):e.set(c),e.toArray(d,y*3);a.setAttribute("color",new oe(d,3));for(let y in a.attributes)["position","normal","uv","color"].includes(y)||a.deleteAttribute(y);t.push(a)},s=new nt(di[n]),r=new nt("#f4f1ea"),o=(a,c)=>s.clone().lerp(new nt(a),c);return{parts:t,add:i,M:s,W:r,mix:o,deep:o("#05070c",.45),light:o("#ffffff",.4),gold:"#d9a336",ball:(a,c=20,l=14)=>new mt(a,c,l),dome:(a,c,l=32,h=18)=>new mt(a,l,h,0,2*Tt,0,Tt/2).scale(1,c,1),tor:(a,c,l=40)=>new Zt(a,c,12,l).rotateX(Tt/2),tube:(a,c,l=c,h=24,f=9)=>{let p=new bs(a.map(m=>_o(...m))),d=new wa(p,h,1,f),y=d.attributes.position;for(let m=0;m<=h;m++){let g=p.getPointAt(m/h),u=c+(l-c)*(m/h);for(let _=0;_<=f;_++){let x=m*(f+1)+_;y.setXYZ(x,g.x+(y.getX(x)-g.x)*u,g.y+(y.getY(x)-g.y)*u,g.z+(y.getZ(x)-g.z)*u)}}return d},fuzz:(a,c=1,l=1,h=1)=>be(new mt(a,26,20),f=>{let p=f.x/a,d=f.y/a,y=f.z/a,m=1+.07*Math.sin(p*13+1)*Math.sin(d*14)*Math.sin(y*12+2)+.05*Math.sin(p*25+y*21+d*17);f.set(f.x*m*c,f.y*m*l,f.z*m*h)}),done:()=>Xe(t)}}var Yg=["cone","trapper","frog","freeze","pan","igloo","antlers","octo","knight","space"],Zg=["trapper","frog"];function $g(n,t){let{add:e,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,dome:h,tor:f,tube:p,fuzz:d,done:y}=Mo(t),m=.03;if(n==="cone"&&(e(new cn(.42,.034,.42,3,.015),r("#14161a",.75),0,.29,m),e(new Pt(.028,.165,.44,34,40),(u,_,x)=>u.copy(x>.42&&x<.5||x>.58&&x<.63?s:i),0,.52,m),e(f(.026,.008,24),o,0,.74,m)),n==="trapper"){let u=r("#5a3a22",.35);e(h(.205,.92),u,0,.245,m),e(be(d(.1,1.9,.62,.42),_=>{let x=_.x/.205,M=.2+_.z;_.x=Math.sin(x)*M,_.z=Math.cos(x)*M}),s,0,.292,m);for(let _ of[-1,1])e(d(.1,.42,1.55,.95),s,_*.206,.14,m-.035),e(l(.09).scale(.4,1.5,.85),u,_*.226,.16,m-.035),e(p([[_*.225,.02,m-.03],[_*.235,-.06,m],[_*.21,-.13,m+.02]],.008),u);e(d(.1,1.7,1,.5),s,0,.2,m-.175)}if(n==="frog"){e(h(.212,.98),i,0,.235,m),e(f(.203,.024),o,0,.24,m);for(let _ of[-1,1])e(l(.07),i,_*.105,.43,m+.055),e(l(.053),s,_*.112,.442,m+.09),e(l(.03),"#101317",_*.115,.446,m+.121),e(l(.011),"#ffffff",_*.108,.46,m+.146),e(l(.026).scale(1,.65,.5),"#ff8fa3",_*.135,.312,m+.152);let u=[];for(let _=0;_<=8;_++){let x=-.55+_/8*1.1,M=.335+.03*(x/.55)**2,b=.212*Math.sqrt(1-((M-.235)/.208)**2)+.004;u.push([Math.sin(x)*b,M,m+Math.cos(x)*b])}e(p(u,.009),"#12241a")}if(n==="freeze"){e(be(new mt(.215,48,26,0,2*Tt,0,Tt*.55),_=>{let x=Math.atan2(_.z,_.x),M=Math.max(0,.1-_.y)/.1;_.y-=M*(.03*Math.sin(x*5)+.018*Math.sin(x*9+1));let b=1+.02*Math.sin(_.y*40+x*3);_.x*=b,_.z*=b}),(_,x,M)=>_.copy(i).lerp(s,.25),0,.265,m),e(f(.142,.017),"#b8792f",0,.475,m),e(be(new Te(.15,.4,72,46),_=>{}),(_,x,M,b)=>{let w=Math.atan2(b-m,x)/(2*Tt),T=Math.abs(((w*12+M*11)%1+1)%1-.5),A=Math.abs(((w*12-M*11)%1+1)%1-.5);_.set("#e0a65a").lerp(new nt("#9c5f22"),Math.max(Zn(.38,.47,T),Zn(.38,.47,A)))},0,.675,m);let u=["#ffd23f","#ff5fa2","#4fd1ff","#ffffff","#7be05a"];for(let _=0;_<26;_++){let x=_*2.4,M=.05+_*7%26/26*.1,b=Math.sqrt(.215**2-M*M)+.003;Math.sin(x)>.2&&M<.07||e(new un(.0065,.022,3,6).rotateZ(_),u[_%5],Math.cos(x)*b,.265+M,m+Math.sin(x)*b)}}if(n==="pan"){let u=r("#1b1e23",.55);e(new Pt(.25,.215,.022,44),u,0,.335,m),e(new Pt(.275,.245,.06,44,1,!0),i,0,.362,m),e(f(.275,.011,48),i,0,.392,m),e(new Pt(.268,.238,.056,44,1,!0).scale(-1,1,1),u,0,.363,m),e(new cn(.055,.028,.34,3,.013).rotateX(.16),u,0,.405,m-.405),e(be(new mt(.2,60,16),_=>{let x=Math.atan2(_.z,_.x),M=1+.1*Math.sin(x*3+.6)+.06*Math.sin(x*5+2);_.set(_.x*M,_.y*.13,_.z*M)}),"#fffdf6",0,.368,m),e(l(.082,28,18).scale(1,.72,1),"#ffb515",.015,.393,m+.015),e(l(.017).scale(1.4,.5,1),"#fff3c4",-.012,.442,m+.045);for(let _=0;_<9;_++)e(l(.0055,6,5),"#2a2420",Math.cos(_*2.4)*(.1+.008*_),.392,m+Math.sin(_*2.4)*(.1+.006*_))}if(n==="igloo"){let u=new nt("#86b4cf"),_=new nt("#f2f9fd");e(h(.225,1.02,150,60),(x,M,b,w)=>{let T=(b-.265)/.23,A=T*4.6,v=Math.atan2(w-m,M)/(2*Tt)+.5,S=[15,14,12,9,5][Math.min(4,Math.floor(A))],R=v*S+Math.floor(A)%2*.5,U=Math.min(Math.abs(A-Math.round(A))*1,Math.abs(R-Math.round(R))*1);x.copy(_).lerp(u,1-Zn(.03,.1,U))},0,.265,m),e(new Pt(.088,.088,.12,28,1,!1,-Tt/2,Tt).rotateX(-Tt/2).scale(1,1.15,1),_,0,.27,m+.22),e(new Zt(.082,.017,10,26,Tt).scale(1,1.15,1),u,0,.27,m+.28),e(new $s(.068,24,0,Tt).scale(1,1.15,1),"#0d2334",0,.272,m+.2825),e(new Pt(.007,.007,.2,8),"#7b5a3a",0,.58,m),e(be(new We(.16,.095,.007,12,4,1),x=>{x.z+=.014*Math.sin((x.x+.08)*40),x.y*=1-.25*(x.x+.08)/.16}),i,.085,.63,m)}if(n==="antlers"){e(new Zt(.2,.02,10,40,Tt).scale(1,1,1.6),i,0,.2,m);let u=["#ff4b4b","#ffd23f","#4fd1ff","#6fe07a"],_=0;for(let x of[-1,1]){let M=[[x*.1,.345,m],[x*.2,.52,m-.02],[x*.33,.62,m],[x*.38,.78,m+.03]];e(p(M,.026,.012,26),"#8a5b34"),e(p([[x*.185,.5,m-.015],[x*.16,.6,m+.01],[x*.17,.68,m+.03]],.019,.009,14),"#8a5b34"),e(p([[x*.32,.615,m],[x*.41,.63,m+.02],[x*.47,.69,m+.03]],.017,.009,14),"#8a5b34"),e(p([[x*.355,.69,m+.01],[x*.3,.75,m+.02],[x*.285,.81,m+.03]],.014,.008,12),"#8a5b34"),e(l(.035).scale(1,.6,1),i,x*.103,.375,m);let b=new bs(M.map(T=>_o(...T))),w=[];for(let T=0;T<=40;T++){let A=b.getPointAt(T/40),v=T*.75,S=.028-T*3e-4;w.push([A.x+Math.cos(v)*S,A.y+Math.sin(v)*S*.5,A.z+Math.sin(v)*S]),T%7===3&&e(l(.0205,12,10).scale(1,1.3,1),u[_++%4],A.x+Math.cos(v)*.03,A.y-.012,A.z+.036)}e(p(w,.0045,.0045,110,5),"#1d5a35")}}if(n==="octo"){e(be(l(.165,34,26),u=>{u.y*=u.y>0?1.18:.8;let _=1-.12*Zn(.02,-.12,u.y);u.x*=_,u.z*=_}),(u,_,x,M)=>u.copy(i).lerp(a,.5*Zn(.5,.62,x)),0,.46,m);for(let u=0;u<8;u++){let _=(u+.5)/8*2*Tt,x=Math.cos(_),M=Math.sin(_),b=M>.3?.07:0,w=u%2?.25:-.25,T=(A,v,S=0)=>[Math.cos(_+S)*A,v,m+Math.sin(_+S)*A];e(p([T(.07,.38),T(.17,.365),T(.225,.29+b*.7),T(.262,.215+b,w*.5),T(.315,.2+b,w),T(.335,.25+b,w*1.3),T(.3,.268+b,w*1.4)],.042,.013,30,10),i);for(let A=0;A<4;A++)e(l(.013-A*.0015,8,6),a,...T(.235+A*.026,.245+b-A*.012+(A>2?.012:0),w*A*.25))}for(let u of[-1,1])e(l(.044),s,u*.064,.46,m+.128),e(l(.023),"#101317",u*.066,.457,m+.156),e(l(.008,8,6),"#ffffff",u*.06,.468,m+.176);e(new Zt(.017,.007,8,18),o,0,.405,m+.143)}if(n==="knight"){let u=r("#a9b2bb",.82),_=r("#3c444c",.8);e(h(.222,1.02,40,22),u,0,.235,m),e(f(.219,.017),c,0,.24,m),e(be(new mt(.226,26,14,Tt*.72,Tt*1.56-Tt*0,Tt*.5,Tt*.26),M=>{}).rotateY(Tt*0),u,0,.245,m);let x=new mt(.238,40,14,Tt*.12,Tt*.76,Tt*.36,Tt*.2);x.rotateX(-.72),e(x,_,0,.255,m);for(let M=-3;M<=3;M++){let b=M*.2;e(new un(.006,.035,3,6).rotateX(-.95),"#0d1013",Math.sin(b)*.232,.41-Math.abs(M)*.006,m+Math.cos(b)*.182)}for(let M of[-1,1])e(new Pt(.027,.027,.025,18).rotateZ(Tt/2),c,M*.226,.27,m+.01);for(let M=0;M<11;M++){let b=M/10,w=1.35+b*2.1,T=.17+.05*Math.sin(b*Tt);e(d(.066*(1-.45*b),.62,1,1),M%2?i:r("#fff",.14),0,.42+Math.sin(w)*T-.02*b,m-.1+Math.cos(w)*T*1.35)}e(new Pt(.018,.026,.06,12),c,0,.475,m-.04)}if(n==="space"){e(f(.232,.036,48).scale(1,.9,1),i,0,0,.03),e(f(.24,.016,48),"#dfe5ea",0,.035,.03);for(let u=0;u<8;u++)e(l(.013,8,6),"#8b949c",Math.cos(u*.785+.4)*.268,0,.03+Math.sin(u*.785+.4)*.268);for(let u of[-1,1])e(new Pt(.055,.062,.05,24).rotateZ(Tt/2),i,u*.34,.2,.05),e(new Pt(.034,.034,.02,20).rotateZ(Tt/2),"#dfe5ea",u*.37,.2,.05);e(p([[.37,.22,.05],[.395,.36,.04],[.4,.5,.03]],.007),"#8b949c"),e(l(.026),"#ff4b3a",.4,.515,.03)}let g=y();return n==="pan"&&g.translate(0,-.34,-0).rotateX(.5).translate(0,.405,0),n!=="space"&&g.translate(0,-.24,0).rotateX(-.13).translate(0,.24+({cone:.045,trapper:.045,frog:.045,freeze:.02,pan:.03,igloo:.02,antlers:0,octo:0,knight:.035}[n]||0),-.008),g}var Jg=()=>new mt(.335,40,28).scale(1,.98,1.02).translate(0,.21,.055),Kg=["tache","carrot","goggles","monocle"];function jg(n,t){let{add:e,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,tor:h,tube:f,done:p}=Mo(t);if(n==="tache"){let d=r("#1d120b",.72);for(let y of[-1,1])for(let m=0;m<5;m++){let g=(m-2)*.011;e(f([[y*.008,.098+g*.7,.236],[y*.07,.088+g,.25],[y*.135,.066+g*.7,.222],[y*.19,.085+g*.3,.18],[y*.2,.128,.17],[y*.172,.14,.186]],.0185,.0055,26,8),d)}}if(n==="carrot"&&e(be(new Te(.056,.4,26,40).rotateX(Tt/2),d=>{let y=(d.z+.2)/.4,m=1+.05*Math.sin(y*60)*(1-y);d.x*=m,d.y=d.y*m+.035*y*y,d.x+=.012*Math.sin(y*4)}),(d,y,m,g)=>d.set("#ff7f1e").lerp(new nt("#c94f08"),Math.max(0,Math.sin((g-.17)*150))**8*.7),0,.142,.385),n==="goggles"){e(((m,g)=>be(m,u=>{let _=1+g*(1-(u.y/.065)**2);u.x*=_,u.z*=_}))(((m,g,u)=>new Pt(m,m,g,40,6,!0,-u,2*u))(.232,.118,1.2),.05),(m,g,u,_)=>m.set("#ff6a2b").lerp(new nt("#7a3bff"),Zn(.15,.26,u)).lerp(new nt("#ffd36b"),.65*Zn(.03,0,Math.abs(g+.09-(u-.2)*.8))),0,.205,.03);for(let m of[-.062,.062])e(new Zt(.236,.016,10,44,2.44).rotateX(Tt/2).rotateY(-(Tt/2-1.22)-0),i,0,.205+m,.03);for(let m of[-1,1])e(new un(.018,.11,4,10),i,m*.222,.205,.03+.085);e(new Pt(.221,.221,.06,40,1,!0,1.15,2*Tt-2.3),o,0,.205,.03),e(new Pt(.2225,.2225,.016,40,1,!0,1.15,2*Tt-2.3),s,0,.205,.03)}if(n==="monocle"){let y=u=>u.rotateY(.68).translate(.13,.19,.192);e(y(new Zt(.068,.012,12,40)),c),e(y(new Zt(.058,.004,8,40).translate(0,0,.004)),i),e(l(.014),c,.185,.137,.15);let m=[];for(let u=0;u<=12;u++){let _=u/12;m.push([.185+.035*Math.sin(_*Tt),.137-.2*_-.07*Math.sin(_*Tt),.155+.02*_])}let g=new bs(m.map(u=>_o(...u)));for(let u=0;u<30;u++){let _=g.getPointAt(u/29);e(new Zt(.0095,.0035,6,10).rotateY(u%2?1.57:0),c,_.x,_.y,_.z)}}return p()}var Qg=["bowtie","medal","lei"];function t1(n,t,e){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,tor:f,tube:p,done:d}=Mo(t);if(n==="bowtie"){i(f(.222,.04,44).scale(1,1.25,1),r,0,1.03,0);let y=e(.99)+.045;for(let m of[-1,1])i(be(h(.1,26,18),g=>{let u=m*g.x/.1,_=.42+.58*Zn(-1,.75,u);g.x*=1.05,g.y*=.95*_,g.z*=.4*_,g.z+=.008*Math.sin(g.y*95)*Zn(.6,-.6,u)}),(g,u,_)=>g.copy(Math.hypot((u*24%1+1)%1-.5,(_*24%1+1)%1-.5)<.24?r:s),m*.105,1,y);i(h(.038).scale(.9,1.1,.8),a,0,1,y+.018)}if(n==="medal"){i(f(.222,.034,44).scale(1,1.35,1),s,0,1.035,0);for(let _ of[-1,1]){let x=new We(.058,1,.012,2,14,1);i(be(x,M=>{let b=.5-M.y,w=1.04-b*(1.04-.7),T=M.x;M.set(_*.17*(1-b)+T,w,e(w)*Math.cos(Math.min(1,.2*(1-b)/.3))+.02+M.z-.03*(1-b))}),(M,b,w)=>{let T=Math.abs(b-_*.17*(1-(1.04-w)/.3400000000000001));M.copy(T<.013?r:s)})}let m=e(.62)+.035,g=-.05;((_,x,M,b)=>i(new Pt(_,_,x,44).rotateX(Tt/2+g),M,0,.62,m+b))(.115,.03,l,0),i(new Zt(.108,.014,10,44).rotateX(g),"#f0c35a",0,.62,m+.014),i(h(.055,22,14).scale(1.05,.62,.32),"#fff0b8",-.015,.62,m+.02),i(new Te(.036,.05,4).rotateZ(Tt/2).scale(1,1,.35),"#fff0b8",.052,.62,m+.02),i(h(.007,8,6),"#6b4708",-.045,.628,m+.036),i(f(.02,.007,18).rotateX(Tt/2),l,0,.742,m-.005)}if(n==="lei"){let y=[s,r,c,o("#ffd23f",.75)],m=15;for(let g=0;g<2;g++)for(let u=0;u<m;u++){let _=(u+g*.5)/m*2*Tt,x=.235+g*.035,M=.055*Math.max(0,Math.sin(_))+g*.055,b=y[(u+g*2)%4],w=[],T=Math.cos(_)*x,A=Math.sin(_)*x,v=new ni().setFromUnitVectors(_o(0,0,1),_o(Math.cos(_),.3-g*.45,Math.sin(_)).normalize());for(let S=0;S<5;S++){let R=S/5*2*Tt+u,U=h(.031,10,8).scale(1,.72,.4).translate(.03,0,0).rotateZ(R).applyQuaternion(v);i(U,b,T,1.065-M,A)}i(h(.014,8,6).translate(0,0,.012).applyQuaternion(v),"#ffc531",T,1.065-M,A)}}return d()}var e1=["stripe","dots","check","zig","candy","race","fair","leo"],n1=["stripe","check","zig","fair","leo"];function i1(n,t,e,i){let{add:s,M:r,W:o,mix:a,deep:c,light:l,ball:h,tor:f,tube:p,fuzz:d,done:y}=Mo(t),m=(u,_,x,M,b,w,T={})=>{let A=be(new We(1,1,1,8,40,1),v=>{let S=.5-v.y,R=x+(M-x)*S,U=v.x*b*(1+(T.flare||0)*S),B=u+(_-u)*S+U,V=i(R);v.set(B,R,e(R)-V+Math.sqrt(Math.max(.001,V*V-B*B))+.03+v.z*(T.thick||.034)+(T.off||0)+.006*Math.sin(S*11+B*9))});s(A,w)},g=(u,_,x,M,b,w=.085)=>{for(let T=0;T<M;T++){let A=u+((T+.5)/M-.5)*x,v=i(_);s(new Pt(.0085,.011,w,6),b,A,_-w/2+.008,e(_)-v+Math.sqrt(Math.max(.001,v*v-A*A))+.03)}};if(n==="stripe"){let u=(_,x)=>Math.floor((_-.02)/.105)%2?o:r;s(be(new Zt(.215,.05,14,72).rotateX(Tt/2),_=>{_.y=_.y*1.7-.03*Math.max(0,_.z/.2)}),(_,x,M,b)=>_.copy(Math.sin(Math.atan2(b,x)*7)>0?r:o),0,1.045,0);for(let _ of[-1,1]){let x=_>0?.42:.36;m(_*.125,_*.15,1.05,x,.165,(M,b,w)=>M.copy(u(w)),{thick:.036}),g(_*.15,x,.16,8,o)}}if(n==="dots"){let u=(x,M,b)=>{let w=b/.066,T=M/.076+(Math.floor(w)&1)*.5;x.copy(Math.hypot(T-Math.floor(T)-.5,(w-Math.floor(w)-.5)*.87)<.27?o:r)};s(be(new Zt(.222,.036,14,60).rotateX(Tt/2),x=>{let M=Math.atan2(x.z,x.x);x.y=x.y*1.5+.007*Math.sin(M*9)}),r,0,1.035,0);let _=be(new ln(2,1,60,56),x=>{let M=.5-x.y,b=1.045-.4*M-.035*(1-M)*(1-x.x*x.x),w=x.x*1.25*Math.pow(1-M,.8),T=Math.max(.24,i(b));x.set(Math.sin(w)*T,b,e(b)-i(b)+Math.cos(w)*T+.034+.011*Math.sin(w*9)*(1-M)+.02*M)});s(_,u),s(be(_.clone(),x=>{x.z-=.012}).scale(1,1,1),c),s(h(.045).scale(1.1,.9,.8),r,0,1.03,-.25);for(let x of[-1,1])s(be(new Te(.06,.2,14,6),M=>{M.z*=.3}).rotateZ(x*.75),r,x*.075,.95,-.29)}if(n==="check"){let u=a("#0a0c12",.62),_=a("#f7f0df",.72),x=b=>(w,T,A,v)=>{let S=(Math.atan2(v,T)/(2*Tt)*13+20)%1,R=(A*9.5+20)%1,U=S<.42?1:0,B=R<.42?1:0;w.copy(U&&B?u:U||B?a("#0a0c12",.3):r),(Math.abs(S-.71)<.045||Math.abs(R-.71)<.05)&&w.copy(_)},M=(b,w,T,A,v)=>s(be(new Zt(b,w,26,150).rotateX(Tt/2),S=>{let R=Math.atan2(S.z,S.x),U=1+.035*Math.sin(R*5+A*40)+.02*Math.sin(R*11);S.x*=U,S.z*=U,S.y=S.y*1.12+A*S.x-v*Math.max(0,Math.sin(R))}),x(b),0,T,.012);M(.222,.068,1.095,.1,0),M(.272,.076,1,-.09,.05)}if(n==="zig"){let u=A=>.83-.25*Math.pow(Math.abs(Math.sin(A)),2.2),_=(A,v)=>{let R=1.075+(u(A)-1.075)*v,U=Math.max(.205+.03*v,i(R)*1.02+.05+.012*Math.sin(A*11)*v);return[Math.cos(A)*U,R,Math.sin(A)*U+(Math.sin(A)>0?e(R)-i(R):0)*Math.abs(Math.sin(A))]},b=new ln(1,1,132,40),w=[];be(b,A=>{let v=-(A.x+.5)*2*Tt,S=.5-A.y,R=_(v,S);w.push([v,S]),A.set(...R)});let T=0;s(b,A=>{let[v,S]=w[T++],R=S*5.2+.42*Math.abs((v/(2*Tt)*18%1+1)%1-.5)*2;A.copy([r,o,r,c,r,o,l][Math.floor(R+.2)%7])}),s(f(.21,.034).scale(1,1.3,1),c,0,1.075,0);for(let A=0;A<76;A++){let v=A/76*2*Tt,S=_(v,1);s(new Pt(.007,.0095,.062,5),A%2?o:r,S[0],S[1]-.026,S[2])}}if(n==="candy"){let _=x=>{let M=[];for(let b=0;b<=160;b++){let w=b/160*2*Tt,T=w*7+x*Tt,A=.232+.031*Math.cos(T);M.push([Math.cos(w)*A,1.04+.036*Math.sin(T)-.045*Math.max(0,Math.sin(w)),Math.sin(w)*A])}return M};s(p(_(0),.039,.039,220,10),r),s(p(_(1),.039,.039,220,10),"#fbf8f1");for(let x of[-1,1]){let b=e(.74)+.045,w=[],T=x*.085;w.push([T+x*.012,.56,b+.012],[T,.7,b],[T,.82,b-.02]);for(let R=1;R<=7;R++){let U=R/7*Tt;w.push([T+x*.062*(1-Math.cos(U)),.83+.07*Math.sin(U)-(R===7?.02:0),b-.028])}let A=p(w,.029,.029,90,12),v=[];for(let R=0;R<=90;R++)for(let U=0;U<=12;U++)v.push((R/90*8+U/12)%1<.5?1:0);let S=0;s(A,R=>R.set(v[S++]?r:"#fbf8f1"));for(let[R,U]of[[w[0],0],[w[w.length-1],1]])s(h(.029,12,10),U?r:"#fbf8f1",...R);s(p([[T+x*.03,1,e(.98)+.03],[T+x*.05,.95,b-.02],[T+x*.06,.905,b-.03]],.008),c)}}if(n==="race"){s(be(new Zt(.218,.05,16,72).rotateX(Tt/2),u=>{let _=Math.atan2(u.z,u.x);u.y=u.y*1.25+.008*Math.sin(_*8)}),(u,_,x,M)=>u.copy(Math.abs(x-1.04)<.017?o:r),0,1.04,0),s(h(.066).scale(.85,1,1),c,.2,1.03,-.13);for(let[u,_,x,M]of[[.62,.1,.5,0],[.48,-.1,.66,2]]){let b=[],w=be(new We(1,1,1,60,24,1),A=>{let v=A.x+.5,S=A.y,R=.125+.085*v,U=.075*v*Math.sin(v*9+M);b.push([v,S]),A.set(.22+x*v*.75+U*.9+A.z*.022,1.03+_*v+S*R+U*.55,-.14-u*v*.9+A.z*.012)}),T=0;s(w,A=>{let[v,S]=b[T++];A.copy(v>.86?(Math.floor((v-.86)/.047)+Math.floor((S+.5)*4))%2?o:new nt("#15181d"):Math.abs(S)<.13?o:r)})}}if(n==="fair"){let u=(x,M)=>{let b=Math.abs(x-.5),w=Math.abs(M-.5),T=Math.max(b,w),A=Math.min(b,w);return T<.42&&(A<.055||Math.abs(b-w)<.06)||Math.abs(T+A-.36)<.05&&A>.07},_=[];for(let x=0;x<=34;x++){let M=x/34;_.push(new $(.252+.062*Math.sin(M*Tt)+.062*(1-M)**2,.885+.285*M))}s(new Ss(_,200),(x,M,b,w)=>{let T=(b-.885)/.285,A=(Math.atan2(w,M)/(2*Tt)*9+9.75)%1,v=T<.1||T>.9;x.copy(v||T>.14&&T<.18||T>.82&&T<.86||T>.2&&T<.8&&u(A,(T-.2)/.6)?o:r)},0,0,.012),s(f(.256,.026,60),o,0,1.165,.012),s(f(.314,.026,60),o,0,.89,.012);for(let[x,M]of[[-1,.66],[1,.59]]){let b=e(M)+.06;s(p([[x*.03,.93,.33],[x*.05,.82,e(.82)+.04],[x*.075,M+.05,b]],.011),o),s(d(.072),x>0?o:r,x*.078,M,b+.012)}}if(n==="leo"){let u=a("#e8c48a",.45),_=new nt("#1d130d"),x=[];for(let v=0;v<72;v++)x.push([v*.7549%1*2*Tt,(v*.5698+.13)%1*2*Tt,v]);let M=(v,S)=>1+.045*Math.sin(v.x*95+S)*Math.sin(v.y*88)*Math.sin(v.z*97+1)+.04*Math.sin(v.x*51+v.y*63+v.z*47),b=(v,S,R)=>v.copy(S<.022?a("#5a3413",.6):S<.042&&Math.sin(R*2)>-.7?_:u),w=.275,T=.093,A=new Zt(w,T,40,190).rotateX(Tt/2);s(be(A,v=>{let S=M(v,0),R=Math.atan2(v.z,v.x),U=Math.cos(R)*w,B=Math.sin(R)*w;v.set(U+(v.x-U)*S,v.y*S*1.08-.06*Math.max(0,Math.sin(R)),B+(v.z-B)*S)}),(v,S,R,U)=>{let B=Math.atan2(U,S),V=Math.atan2(R-1.03+.06*Math.max(0,Math.sin(B)),Math.hypot(S,U)-w),H=9,k=0;for(let[J,F,rt]of x){let ht=B-J,dt=V-F;ht-=2*Tt*Math.round(ht/(2*Tt)),dt-=2*Tt*Math.round(dt/(2*Tt));let Ot=Math.hypot(ht*w,dt*T);Ot<H&&(H=Ot,k=Math.atan2(dt,ht)+rt)}b(v,H,k)},0,1.03,0);for(let v of[-1,1]){let S=v>0?.43:.5,R=.96,U=be(new mt(1,48,60),B=>{let V=R-S/2+B.y*S/2,H=M(B,v);B.set(v*.115+B.x*.093*H,V,e(Math.max(.3,V))+.012+B.z*.062*H)});s(U,(B,V,H)=>{let k=9,J=0;for(let F=0;F<22;F++){let rt=V-v*.115-((F*.7549+.2)%1-.5)*.19,ht=H-(R-S*((F*.5698+.1)%1)),dt=Math.hypot(rt,ht);dt<k&&(k=dt,J=Math.atan2(ht,rt)+F)}b(B,k,J),H<R-S+.075&&B.copy(_)})}s(new Zt(.036,.012,10,26),"#e0ac3c",0,.96,.372)}return y()}var s1=["surf","balloons","guitar","key","sushi","chick"],r1=[0,.64,-.36];function o1(n,t,e){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,dome:f,tor:p,tube:d,fuzz:y,done:m}=Mo(t),g=u=>{let _=new Zt(.24,.02,8,26,Tt*1.1).rotateY(Tt/2).rotateX(-.1);i(_,a,u*.2,.73,-.14)};if(n==="surf"){let u=be(h(1,40,60),_=>{let x=_.y,M=.205*Math.pow(Math.max(0,1-x*x),.08)*(1-.12*x);_.set(_.x*M,x*.72,_.z*.032+.05*x*x)});i(u.rotateZ(.22),(_,x,M,b)=>{let w=x*Math.cos(.22)+(M-.72)*Math.sin(.22),T=(M-.72)*Math.cos(.22)-x*Math.sin(.22);_.copy(Math.abs(w)<.012?a:T>.36&&T<.42||T>.46&&T<.49||T<-.3?r:s)},0,.72,-.475),i(new Te(.07,.17,4).scale(.16,1,1).rotateX(-1.9).rotateZ(.22),a,.12,.2,-.53),i(d([[-.3,.92,-.1],[-.18,.95,-.36],[0,.9,-.53],[.2,.8,-.38],[.33,.72,-.12]],.017),a);for(let _ of[-1,1])g(_)}if(n==="balloons"){let u=[[-.27,1.82,-.5,s,.215],[.25,1.98,-.56,c,.225],[.02,2.24,-.42,o("#05070c",.22),.21]];for(let[_,x,M,b,w]of u)i(be(h(w,30,24),T=>{let A=Math.max(0,-T.y/w);T.x*=1-.32*A*A,T.z*=1-.32*A*A,T.y*=1.16}),b,_,x,M),i(new Te(.026,.035,12),b,_,x-w*1.2,M),i(h(w*.17).scale(.7,1.3,.3),"#ffffff",_-w*.42,x+w*.5,M+w*.78),i(d([[_,x-w*1.2,M],[_*.75,x-w-.3,M+.03],[_*.2,1.15,-.46],[0,.82,-.4]],.005,.005,26,5),"#e9eef1");i(h(.045),l,0,.8,-.4);for(let _ of[-1,1])g(_),i(d([[_*.2,.86,-.32],[_*.1,.82,-.39],[0,.8,-.4]],.02),a)}if(n==="guitar"){let u=new oi;u.moveTo(0,-.24),u.bezierCurveTo(.2,-.26,.25,-.05,.13,.02),u.bezierCurveTo(.09,.06,.16,.12,.17,.24),u.bezierCurveTo(.12,.2,.06,.17,0,.17),u.bezierCurveTo(-.06,.17,-.12,.2,-.17,.24),u.bezierCurveTo(-.16,.12,-.09,.06,-.13,.02),u.bezierCurveTo(-.25,-.05,-.2,-.26,0,-.24);let _=[],x=(M,b,w=0,T=0,A=0)=>{M.translate(w,T,A),_.push([M,b])};x(new Ks(u,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:14}),s),x(new cn(.056,.62,.032,2,.01),"#3b2416",0,.42,.08),x(new cn(.1,.15,.03,2,.012),a,0,.79,.075);for(let M of[-.08,0,.07])x(new cn(.1,.026,.016,2,.006),"#14161a",0,M,.07);x(new cn(.12,.024,.026,2,.008),"#dfe5ea",0,-.145,.074);for(let M=0;M<7;M++)x(new We(.056,.006,.004),"#d9c48a",0,.26+M*.062,.098);for(let M=0;M<4;M++)x(new Pt(.0022,.0022,.88,4),"#ffffff",(M-1.5)*.012,.29,.1);for(let M of[-1,1])for(let b=0;b<3;b++)x(h(.014,8,6),"#dfe5ea",M*.063,.745+b*.045,.075);for(let[M,b]of _)M.rotateY(Tt).rotateZ(-.7).translate(-.07,.56,-.41),i(M,b);i(d([[-.22,.44,-.42],[-.4,.62,-.12],[-.3,.82,.24],[.02,.98,.29],[.24,1,.06],[.24,.94,-.3],[.2,.86,-.42]],.018,.018,50),r)}if(n==="key"&&(i(new Pt(.075,.095,.045,26).rotateX(Tt/2),s,0,.64,-.4),i(new Zt(.075,.012,10,28),l,0,.64,-.425)),n==="sushi"){{let x=new We(1,1,1,44,60,4),M=be(x,b=>{let w=b.x*2,T=b.y*2,A=b.z+.5,v=Math.pow(Math.max(0,1-Math.abs(w)**6),.35)*Math.pow(Math.max(0,1-Math.abs(T)**7),.35),S=.62+T*.52,R=w*1.08,U=e(S)*.98+.03+(1-A)*.13*(.25+.75*v);b.set(Math.sin(R)*U,S,-Math.cos(R)*U-0)});i(M,(b,w,T,A)=>{let v=Math.sin((T+.55*Math.abs(w))*46);b.set("#ff7f4a").lerp(new nt("#ffd9c2"),Zn(.72,.92,v))})}let u=[];for(let x=0;x<=12;x++){let M=.5+x/12*.2;u.push(new $(e(M),M))}let _=new Ss(u,72);i(be(_,x=>{let M=Math.atan2(x.x,-x.z),b=Zn(1.35,.95,Math.abs(M)),w=1+(.025+b*.155)/Math.hypot(x.x,x.z);x.x*=w,x.z=x.z*w+.05*(1-b)}),(x,M,b,w)=>x.set("#17301f").lerp(new nt("#2c5236"),.5+.5*Math.sin(M*70+b*120)*Math.sin(w*90)))}if(n==="chick"){let u=new nt("#aab4bd"),_=new nt("#c9d1d8");i(y(.2,.95,1.15,.85),(x,M,b)=>x.copy(u).lerp(_,Zn(.6,.85,b)),0,.74,-.47),i(h(.135,30,22),(x,M,b,w)=>{let T=Math.abs(M),A=-(w+.49),v=A>.03&&b<1.075&&T<.12&&Math.hypot(T-.05,b-1.02)<.075;x.set(v?"#f3f4f2":"#22272d")},0,1.02,-.49);for(let x of[-1,1])i(h(.02,12,10),"#0c0e11",x*.052,1.035,-.612),i(h(.0065,6,5),"#ffffff",x*.048,1.043,-.63),i(y(.07,.4,1.2,.8).rotateZ(x*.55),u,x*.2,.86,-.47);i(new Te(.022,.055,12).rotateX(-Tt/2),"#2a2622",0,1.005,-.64),i(be(new mt(.265,36,20,0,2*Tt,Tt*.45,Tt*.55),x=>{x.y*=1.2,x.z*=.88}),s,0,.75,-.45),i(p(.262,.022,44).scale(1,1,.88),c,0,.765,-.45);for(let x of[-1,1])g(x)}return m()}function a1(){let{add:n,gold:t,ball:e,done:i}=Mo(0),s="#f0c35a";n(new Pt(.024,.024,.24,16).rotateX(Tt/2),t,0,0,-.14);for(let r of[-1,1])n(new Zt(.088,.03,12,34).scale(1,.9,.8),s,r*.115,0,-.29);return n(e(.045),t,0,0,-.28),i()}var Ka=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,SS=(n,t,e)=>n+(t-n)*e,p1=n=>Math.min(1,Math.max(0,n)),An=(n,t,e)=>(e=p1((e-n)/(t-n)),e*e*(3-2*e));function Is(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=_=>n[Math.min(n.length-1,Math.max(0,_))],[s,r]=i(e),[o,a]=i(e+1),[c,l]=i(e-1),[h,f]=i(e+2),p=o-s,d=p1((t-s)/p),y=e?(a-l)/(o-c)*p:a-r,m=e<n.length-2?(f-r)/(h-s)*p:a-r,g=d*d,u=g*d;return r*(2*u-3*g+1)+y*(u-2*g+d)+a*(3*g-2*u)+m*(u-g)}var Yh=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],Zh=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],yi=1.42,Li=.735;function Wh(n,t,e,i){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let f=SS(n,t,l/e),p=h/i*2*Math.PI-Math.PI,d=Math.cos(p),y=Math.sin(p),m=Math.max(.002,Is(Yh,f)),g=1+.1*An(.03,.22,f)*(1-An(.45,.68,f))*Math.max(0,d),u=1-.07*An(.1,.4,f)*(1-An(.6,.75,f))*Math.max(0,-d),_=f>.8?1.07:1,x=1+.025*An(.35,.55,f)*(1-An(.6,.7,f))*Math.pow(Math.max(0,d),8);s.push(y*m*(f>.78?.92:1.02),f*yi,Is(Zh,f)+d*m*g*u*_*x*.97),r.push(h/i,f)}for(let l=0;l<e;l++)for(let h=0;h<i;h++){let f=l*(i+1)+h,p=f+i+1;o.push(f,f+1,p,p,f+1,p+1)}let a=new de;a.setAttribute("position",new Bt(s,3)),a.setAttribute("uv",new Bt(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=e;l++){let h=l*(i+1),f=h+i,p=c.getX(h)+c.getX(f),d=c.getY(h)+c.getY(f),y=c.getZ(h)+c.getZ(f),m=Math.hypot(p,d,y)||1;c.setXYZ(h,p/m,d/m,y/m),c.setXYZ(f,p/m,d/m,y/m)}return a}function Fe(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new nt;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new oe(i,3)),n}var Dd=new nt("#141920"),wS=new nt("#2b353f"),TS=new nt("#e9ebe8");function l1(n,t=18,e=24){let i=new mt(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),f=s.getZ(c),p=(1-h)/2,d=.118*(1-.28*p)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*p-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*f)*(1-.45*p)+n*.05*Math.sin(p*2.7),-p*.7+.06,f*d-.13*p*p+.02*Math.sin(p*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return Fe(i,(c,l,h,f)=>{let p=o[a++];c.copy(p>-.12?Dd:TS),p<=-.12?c.lerp(Dd,An(.52,.66,-h)*.8+An(.055,.1,Math.abs(f+.13*h*h))*.6):c.lerp(wS,An(.02,.1,f))})}function ES(){let n=new nt("#120d0c"),t=[],e=(i,s,r,o,a,c)=>{let l=new nt(a),h=new mt(1,20,16),f=h.attributes.position;for(let p=0;p<f.count;p++){let d=Math.max(0,f.getZ(p)),y=1-.62*d*d;f.setXYZ(p,f.getX(p)*i*y,f.getY(p)*i*c*y-r*d*d*d,f.getZ(p)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),Fe(h,(p,d,y,m)=>p.copy(l).lerp(n,An(.25,.8,(m-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var $h=1.232,Di=.74;function Ld(n,t=1){let e=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*Di),c.translate(i*Math.sin(Di)*.186,0,.03+Math.cos(Di)*.186),e.push(c)};if(n==="happy"){let c=new Zt(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(Fe(c,l=>l.set("#eef2f4")));continue}let r=new Zt(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(Fe(r,c=>c.set("#f3f5f4")));let o=new mt(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(Fe(o,(c,l,h)=>{let f=Math.hypot(l,h);c.set("#4b2a18").lerp(new nt("#050405"),1-An(.0165,.0195,f)).lerp(new nt("#0a0708"),An(.026,.031,f))}));let a=new mt(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(Fe(a,c=>c.set("#ffffff")))}return Xe(e)}var m1=(n,t,e=0,i=0)=>(n.rotateY(t*Di),n.translate(t*Math.sin(Di)*(.186+i),e,.03+Math.cos(Di)*(.186+i)),n),AS=n=>Fe(new un(.0125,.062,4,10).rotateZ(Math.PI/2),t=>t.set("#f3f5f4"));function CS(){let n=[];for(let t of[-1,1])for(let e of[-1,1])n.push(Fe(m1(new un(.0105,.062,4,8).rotateZ(e*Math.PI/4),t,0,.012),i=>i.set("#f6f8f8")));return Xe(n)}function RS(){let n=new mt(.05,20,14).scale(.86,1,.5),t=new mt(.03,14,10).scale(1,.55,.5).translate(0,-.022,.014);return Xe([Fe(n,e=>e.set("#3a0d10")),Fe(t,e=>e.set("#e2606a"))])}var ja="#f3ecd9",Qa=(n,t,e,i,s,r=0,o=0)=>{let a=[new un(n,t,4,10)];for(let c of[-1,1])for(let l of[-1,1])a.push(new mt(n*1.35,10,8).translate(l*n*.8,c*(t/2+n*.4),0));return Fe(Xe(a.map(c=>c.index?c.toNonIndexed():c)).rotateX(r).rotateZ(o).translate(e,i,s),c=>c.set(ja))};function IS(){let n=[];for(let t=0;t<7;t++)n.push(Fe(new mt(.05,12,8).scale(1.1,.62,1).translate(0,.28+t*.1,-.1+.06*Math.sin(t*.5)).toNonIndexed(),e=>e.set(ja)));for(let t=0;t<5;t++){let e=[.17,.23,.25,.23,.17][t];n.push(Fe(new Zt(e,.022,8,26,Math.PI*1.72).rotateZ(Math.PI*1.64).rotateX(Math.PI/2).scale(1,1,.82).translate(0,.42+t*.095,.07).toNonIndexed(),i=>i.set(ja)))}n.push(Fe(new Zt(.13,.038,10,22).rotateX(1.25).translate(0,.25,-.03).toNonIndexed(),t=>t.set(ja)));for(let t of[-1,1])n.push(Qa(.026,.15,t*.14,.13,.05,.2,t*.12),Qa(.024,.2,t*.15,.025,.12,Math.PI/2));return Xe(n)}function PS(){let n=new mt(.185,28,22),t=n.attributes.position;for(let i=0;i<t.count;i++)t.getY(i)<-.05&&t.setX(i,t.getX(i)*.82);n.computeVertexNormals();let e=[Fe(n.translate(0,.16,.02).toNonIndexed(),i=>i.set(ja))];for(let i of[-1,1])e.push(Fe(m1(new mt(.062,18,14).scale(1,1.06,.4),i,$h-Li*yi,-.004).toNonIndexed(),s=>s.set("#1a1412")));for(let[i,s,r]of[[.04,.165,.17],[.032,.125,.13]])e.push(Fe(new Te(i,r,14).rotateX(Math.PI/2).translate(0,s,.25).toNonIndexed(),o=>o.set("#d8c9a4")));return Xe(e)}function LS(){return Xe([Qa(.024,.2,0,-.12,0),Qa(.021,.18,0,-.37,-.02,.15),...[-1,0,1].map(n=>Qa(.013,.09,n*.032,-.55,-.05,.25,n*.25))])}function DS(){let n=Xe(ES());return n.translate(0,-Li*yi,0),n}function g1(n,t){if(!n||n==="none")return null;if(Yg.includes(n))return $g(n,t);let e=[],i=(m,g,u=0,_=0,x=.03)=>{m.translate(u,_,x),e.push(Fe(m,typeof g=="function"?g:M=>M.set(g)))},s=new nt(di[t]),r=new nt("#f4f1ea"),o=(m,g)=>s.clone().lerp(new nt(m),g),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",f=(m,g,u)=>{let _=new mt(m,32,18,0,Math.PI*2,0,Math.PI/2);return _.scale(1,g,1),_.translate(0,u,0),_},p=(m,g)=>new Zt(m,g,12,40).rotateX(Math.PI/2),d=m=>{let g=new mt(m,22,16),u=g.attributes.position;for(let _=0;_<u.count;_++){let x=u.getX(_)/m,M=u.getY(_)/m,b=u.getZ(_)/m,w=1+.13*Math.sin(x*11+1)*Math.sin(M*12)*Math.sin(b*10+2)+.07*Math.sin(x*23+b*19);u.setXYZ(_,x*m*w,M*m*w,b*m*w)}return g.computeVertexNormals(),g};if(n==="beanie"&&(i(f(.196,.98,.235),(m,g,u)=>m.copy(Math.sin(u*62)>.55?r:s)),i(p(.19,.031).scale(1,1.45,1),a,0,.24),i(d(.052),r,0,.458)),n==="santa"){let m=new Te(.185,.36,30,14),g=m.attributes.position;for(let u=0;u<g.count;u++){let _=(g.getY(u)+.18)/.36,x=1+.05*Math.sin(_*16)*(1-_);g.setX(u,g.getX(u)*x+.2*_*_),g.setZ(u,g.getZ(u)*x),g.setY(u,g.getY(u)-.1*_*_*_)}m.computeVertexNormals(),i(m,s,0,.43),i(p(.186,.042),r,0,.255),i(d(.052),r,.205,.515)}if(n==="bow"){for(let m of[-1,1]){let g=new mt(.085,20,14),u=g.attributes.position;for(let _=0;_<u.count;_++){let x=Math.abs(u.getX(_))/.085,M=m*u.getX(_)<0?1-.55*x:1;u.setY(_,u.getY(_)*.8*M),u.setZ(_,u.getZ(_)*.42*M)}g.computeVertexNormals(),g.rotateZ(m*.32),i(g,(_,x,M)=>_.copy(s).lerp(a,.5*Math.max(0,Math.sin(M*160))**6),m*.083,.378,.07)}i(new mt(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new Te(.115,.33,30,24),(m,g,u)=>m.copy(Math.sin(u*52)>.1?s:r),0,.485),i(d(.04),r,0,.652)),n==="prop"&&(i(f(.194,.8,.245),(m,g,u,_)=>m.copy(Math.floor((Math.atan2(_-.03,g)/Math.PI+1)*3+.001)%2?s:r)),i(new Pt(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new Pt(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new Zt(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let m of[-1,1]){let g=new Pt(.07,.064,.05,26);g.rotateZ(Math.PI/2*-m),i(g,s,m*.205,.19);let u=new Zt(.052,.017,10,26).rotateY(Math.PI/2);i(u,"#17191e",m*.185,.19)}}if(n==="top"&&(i(new Pt(.225,.225,.016,40),c,0,.3),i(new Zt(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new Pt(.152,.134,.25,40),c,0,.43),i(new Pt(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(f(.198,.85,.24),o("#8f979f",.35)),i(p(.195,.021),h,0,.245);let m=new Zt(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(m,h,0,.24);for(let g of[-1,1]){let u=new Te(.045,.22,16,10),_=u.attributes.position;for(let x=0;x<_.count;x++){let M=(_.getY(x)+.11)/.22;_.setX(x,_.getX(x)+g*-.09*M*M)}u.computeVertexNormals(),u.rotateZ(-g*.85),i(u,"#e6d8b8",g*.24,.345)}}if(n==="crown"){i(new Pt(.155,.145,.07,36,1),h,0,.345),i(f(.142,.55,.355),s);for(let m=0;m<6;m++){let g=m/6*6.283;i(new Te(.042,.11,10),h,Math.cos(g)*.137,.42,.03+Math.sin(g)*.137),i(new mt(.019,12,10),l,Math.cos(g)*.137,.482,.03+Math.sin(g)*.137)}}if(n==="chef"){i(new Pt(.185,.19,.15,36),(m,g,u)=>m.copy(u<.285?s:r),0,.3);for(let m=0;m<7;m++){let g=m/7*6.283;i(new mt(.105,18,14),r,Math.cos(g)*.125,.44+.015*Math.sin(m*2),.03+Math.sin(g)*.125)}i(new mt(.15,20,16),r,0,.48)}if(n==="cowboy"){let m=new Pt(.33,.33,.016,44,1),g=m.attributes.position;for(let M=0;M<g.count;M++){let b=g.getX(M)/.33;g.setY(M,g.getY(M)+.13*b*b*b*b+.03*Math.abs(b)),g.setX(M,g.getX(M)*.92)}m.computeVertexNormals();let u=o("#6b4323",.62);i(m,u,0,.27);let _=new Pt(.13,.175,.2,36,6),x=_.attributes.position;for(let M=0;M<x.count;M++){let b=(x.getY(M)+.1)/.2;x.setY(M,x.getY(M)-.05*b*Math.exp(-((x.getX(M)/.05)**2))),x.setX(M,x.getX(M)*(1-.12*b))}_.computeVertexNormals(),i(_,u,0,.37),i(new Pt(.168,.176,.04,36,1,!0),s,0,.3),i(new mt(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let m=new Pt(.3,.3,.018,48,1),g=m.attributes.position;for(let u=0;u<g.count;u++){let _=Math.atan2(g.getZ(u),g.getX(u)),x=Math.hypot(g.getX(u),g.getZ(u))/.3;g.setY(u,g.getY(u)+x*x*(.075+.085*Math.cos(3*_-Math.PI/2+Math.PI)))}m.computeVertexNormals(),i(m,(u,_,x,M)=>u.copy(Math.hypot(_,M-.03)>.275?s:c),0,.27),i(f(.18,.85,.27),c),i(new mt(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let u of[-1,1])i(new mt(.0115,8,8),"#0a0a0c",u*.017,.35,.219),i(new Pt(.009,.009,.13,6).rotateZ(u*.95),r,0,.305,.205)}if(n==="wizard"){let m=new Te(.17,.5,34,18),g=m.attributes.position;for(let _=0;_<g.count;_++){let x=(g.getY(_)+.25)/.5;g.setX(_,g.getX(_)*(1+.05*Math.sin(x*24))-.13*x*x*x),g.setZ(_,g.getZ(_)*(1+.05*Math.sin(x*24))-.05*x*x)}m.computeVertexNormals();let u=o("#0b0a26",.5);i(m,u,0,.5),i(new Pt(.3,.31,.016,44),u,0,.262),i(new Pt(.163,.172,.045,34,1,!0),h,0,.292);for(let _=0;_<9;_++){let x=_*2.4,M=.36+_*.032,b=.172*(1-(M-.25)/.5)+.006;i(new ba(.017),"#ffe27a",Math.cos(x)*b-.13*((M-.25)/.5)**3,M,.03+Math.sin(x)*b)}}if(n==="shark"){let m=o("#5d7384",.55),g=new mt(.235,36,24,0,Math.PI*2,0,Math.PI*.56),u=g.attributes.position;for(let x=0;x<u.count;x++){let M=u.getZ(x)/.235;u.setZ(x,u.getZ(x)*(M>0?1.28:1.1)),u.setY(x,u.getY(x)*(.98-.2*Math.max(0,M)))}g.computeVertexNormals(),i(g,m,0,.235);let _=new Te(.085,.2,4).scale(.25,1,1);_.rotateX(-.45),i(_,m,0,.52,-.05);for(let x of[-1,1])i(new mt(.03,14,10),r,x*.165,.345,.15),i(new mt(.016,10,8),"#0a0a0c",x*.181,.35,.17);for(let x=0;x<15;x++){let M=-.35+x/14*3.84;i(new Te(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(M)*.218,.178,.03+Math.sin(M)*(Math.sin(M)>0?.285:.24))}}if(n==="halo"&&(i(new Zt(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new Zt(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),l,0,.572)),n==="duck"){let m="#ffd02e";i(new mt(.125,26,18).scale(1,.78,1.2),m,0,.4,.02);let g=new Te(.05,.11,14).rotateX(-.9);i(g,m,0,.46,-.13),i(new mt(.083,24,18),m,0,.545,.1),i(new mt(.034,16,10).scale(1.15,.45,1.3),"#ff7a1c",0,.532,.19);for(let u of[-1,1])i(new mt(.0145,10,8),"#0a0a0c",u*.04,.568,.166),i(new mt(.055,16,12).scale(.35,.7,1.15),"#f2b90f",u*.118,.415,0);i(p(.128,.02),s,0,.345,.02)}if(n==="cake"){i(new Pt(.175,.175,.13,40,6),(m,g,u)=>m.copy(u>.335&&u<.36?r:s),0,.345),i(new Pt(.18,.18,.02,40),r,0,.415),i(new Pt(.112,.112,.095,34,4),o("#ffffff",.55),0,.47);for(let m=0;m<10;m++)i(new mt(.02,12,8),r,Math.cos(m*.628)*.17,.405-m%2*.022,.03+Math.sin(m*.628)*.17);for(let m=0;m<5;m++){let g=Math.cos(m*1.257)*.07,u=.03+Math.sin(m*1.257)*.07;i(new Pt(.009,.009,.085,8),m%2?"#58c7ff":"#ff6fa5",g,.56,u),i(new mt(.015,10,8).scale(.8,1.5,.8),"#ffc53a",g,.62,u)}}if(n==="cactus"){let m=(u,_)=>{let x=u.attributes.position;for(let M=0;M<x.count;M++){let b=Math.atan2(x.getZ(M),x.getX(M)),w=1+.1*Math.cos(b*9);x.setX(M,x.getX(M)*w),x.setZ(M,x.getZ(M)*w)}return u.computeVertexNormals(),u},g="#2f8f4a";i(new Pt(.15,.115,.12,30),s,0,.345),i(p(.15,.018),l,0,.405),i(m(new un(.075,.2,8,36)),g,0,.53);for(let u of[-1,1])i(new un(.032,.07,6,16).rotateZ(1.571),g,u*.1,.5+u*.035),i(new un(.034,.08,6,16),g,u*.145,.555+u*.035);for(let u=0;u<5;u++)i(new mt(.024,10,8),"#ff7ab8",Math.cos(u*1.257)*.027,.71,.03+Math.sin(u*1.257)*.027);i(new mt(.018,10,8),"#ffd83d",0,.722)}if(n==="ufo"){i(new mt(.21,40,16).scale(1,.24,1),"#aab4bd",0,.56),i(new mt(.1,28,18).scale(1,.95,1),l,0,.6),i(new Pt(.075,.12,.04,30),s,0,.51);for(let m=0;m<8;m++)i(new mt(.021,12,8),m%2?"#fff27a":s,Math.cos(m*.785)*.188,.562,.03+Math.sin(m*.785)*.188);i(new Pt(.006,.006,.09,6),"#5d666e",0,.72),i(new mt(.018,12,8),"#ff4d4d",0,.77)}if(!e.length)return null;let y=x1(e);return n!=="phones"&&(y.translate(0,-.24,0),y.rotateX(-.13),y.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),y}var x1=n=>Xe(n.some(t=>!t.index)?n.map(t=>t.index?t.toNonIndexed():t):n),Ud=n=>Is(Yh,n/yi),c1=n=>Is(Zh,n/yi)+Ud(n);function h1(n,t){if(!n||n==="none")return null;if(s1.includes(n))return o1(n,t,Ud);let e=[],i=(l,h,f=0,p=0,d=0)=>{l.translate(f,p,d),e.push(Fe(l,typeof h=="function"?h:y=>y.set(h)))},s=new nt(di[t]),r=new nt("#f6f4ee"),o=(l,h)=>s.clone().lerp(new nt(l),h),a=o("#05070c",.5),c=(l,h,f,...p)=>new Pt(l,h,f,26,...p);if(n==="shades"){for(let h of[-1,1]){let f=new Zt(.06,.0125,10,30),p=new mt(.06,22,14).scale(1,1,.3);for(let y of[f,p])y.scale(1.12,.95,1),y.rotateY(h*.68),y.translate(h*.127,.19,.188);i(f,s),i(p,"#07080b");let d=new We(.012,.016,.2);d.rotateY(h*.12),i(d,s,h*.2,.2,.06)}let l=new Zt(.062,.011,8,16,Math.PI);i(l,s,0,.185,.232)}if(n==="pack"){let l=new cn(.4,.46,.22,4,.08);i(l,s,0,.62,-.43),i(new cn(.3,.2,.1,3,.04),a,0,.52,-.56),i(new cn(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new mt(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let f=new Zt(.24,.024,8,26,Math.PI*1.1);f.rotateY(Math.PI/2),f.rotateX(-.1),i(f,a,h*.2,.73,-.14)}}if(n==="cape"){let f=new ln(1,1,26,16),p=f.attributes.position;for(let d=0;d<p.count;d++){let y=p.getX(d)*2,m=.5-p.getY(d),g=.97-m*.88,u=y*(1.12+.25*m),_=.235+.3*Math.pow(m,.55)+.035*Math.sin(y*13)*m;p.setXYZ(d,Math.sin(u)*_,g,-Math.cos(u)*_*1.02-.01)}f.computeVertexNormals(),i(f,(d,y,m)=>d.copy(s).lerp(r,m<.14?.8:0)),i(new Zt(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let l=new mt(.42,84,60),h=l.attributes.position;for(let f=0;f<h.count;f++){let p=h.getZ(f);h.setXYZ(f,h.getX(f)*.93,h.getY(f)*1.02,p>0?p*.1:p*.72)}l.computeVertexNormals(),i(l,(f,p,d,y)=>{let m=Math.atan2(d-.56,p),g=Math.hypot(p,d-.56),u=g<.17?Math.abs(g-.16)<.012:Math.abs(Math.sin(m*3))<.07||Math.abs(g-.33)<.014;f.copy(u?a:s).lerp(r,u?0:.12*(g<.16?1:0))},0,.56,-.24),i(new Zt(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let l of[-1,1])i(c(.1,.1,.4),s,l*.125,.62,-.44),i(new mt(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,l*.125,.82,-.44),i(c(.06,.1,.09),"#4b5058",l*.125,.375,-.44),i(c(.103,.103,.035),r,l*.125,.52,-.44);i(new cn(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new mt(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="tube"&&i(new Zt(.47,.105,18,60).rotateX(Math.PI/2),(l,h,f,p)=>l.copy(Math.floor((Math.atan2(p,h)/Math.PI+1)*4%8)%2?r:s),0,.42,0),n==="fish"){let l=d=>d.rotateZ(.95).translate(0,.62,-.4),h=o("#9fc3d6",.35),f=new mt(1,34,22).scale(.15,.4,.1),p=r;i(l(f),(d,y,m,g)=>d.copy(h).lerp(p,Math.sin(y*60)*Math.sin(m*60)>.35?.35:0));for(let d of[-1,1])i(l(new Te(.085,.2,16).scale(1,1,.3).rotateZ(Math.PI+d*.5).translate(d*.06,-.46,0)),a);i(l(new Te(.07,.2,14).scale(1,1,.25).rotateZ(-1.2).translate(.16,.02,0)),a);for(let d of[-1,1])i(l(new mt(.032,14,10).translate(-.045,.25,d*.075)),r),i(l(new mt(.018,10,8).translate(-.045,.25,d*.099)),"#0a0a0c")}if(n==="wings")for(let l of[-1,1])for(let h=0;h<2;h++)for(let f=0;f<7;f++){let p=(h?.34:.56)*(1-f*.075),d=new mt(1,12,10).scale(.055,p/2,.016);d.translate(0,-p/2,0),d.rotateZ(l*(2.15-f*.235)),i(d,(y,m,g)=>y.copy(r).lerp(s,h?.55:.12),l*(.09+f*.012),.86-f*.012,-.37-h*.022)}return e.length?x1(e):null}var US=n=>{let t=new mt(1,14,8);return t.scale(.17,.008,.03),Fe(t,e=>e.set(di[n]).lerp(new nt("#fff"),.25))};function NS(n){let t=new Zt(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new nt(n),i=new nt("#fffaf0");return Fe(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function FS(){let n=new oi;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new Sa(n)}function BS(){let n=[];for(let e of[-1,1]){let i=new mt(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(Fe(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new un(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(Fe(o,(c,l,h,f)=>c.set("#c0907f").lerp(new nt("#5a3f39"),An(.03,0,h)*.6)));let a=new Te(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(Fe(a,c=>c.set("#1b1615")))}}let t=new Te(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(Fe(t,e=>e.copy(Dd))),Xe(n.map(e=>(e.index,e)))}function y1(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,f=s/128,p=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,f*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(f*2))%2:n==="zig"?(f*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+f*2)%1<.45:n==="race"?Math.abs(f*2%1-.5)<.2:0;e[l]=e[l+1]=e[l+2]=Math.min(255,c),e[l+3]=p?0:255}let i=new Zs(e,128,128);return i.wrapS=i.wrapT=_s,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=Ei,i.magFilter=yn,i.anisotropy=4,i.needsUpdate=!0,i}function u1(n=1){let t=new Zt(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,c)=>{let l=new We(.125,r,.032,4,8,1),h=l.attributes.position;for(let f=0;f<h.count;f++){let p=.5-h.getY(f)/r,d=(1.02-p*r)/yi,y=Is(Yh,d);h.setZ(f,h.getZ(f)+Is(Zh,d)+y*.97*(1+.1*(1-An(.45,.68,d)))*Math.cos(Math.min(1,o/y))+.034+.008*Math.sin(p*9+o*20)),h.setX(f,h.getX(f)*(1+.12*p))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),e.push(l),n===1)for(let f=0;f<6;f++){let p=new Pt(.007,.009,.07,5),d=(1-r)/yi;p.translate((f-2.5)*.023,-r/2-.03,Is(Zh,d)+Is(Yh,d)*1.04+.04),p.rotateZ(a),p.translate(o,1.02-r/2,c),e.push(p)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=Xe(e);return s.computeVertexNormals(),s}var Rs;function _1(){let n=new Gt({color:"#d8f1ff",transparent:!0,opacity:1,roughness:.04,envMapIntensity:1.6,depthWrite:!1});return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float gv = 1. - saturate(dot(normal, normalize(vViewPosition))); diffuseColor.a = .07 + .8 * pow(gv, 2.6) + .9 * smoothstep(.93, .97, dot(normal, normalize(vec3(-.45, .55, .7))));
 outgoingLight += .35 * pow(gv, 3.);
#include <opaque_fragment>`)},n}function Xh(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function vo(){if(Rs)return Rs;let n=fi("skin_c",1),t=fi("skin_n"),e=s=>(s.translate(0,-Li*yi,0),s),i=fi("ice_n");Rs={body:{hi:Wh(0,Li+.035,44,44),lo:Wh(0,Li+.035,20,22)},head:{hi:e(Wh(Li-.035,1,28,38)),lo:e(Wh(Li-.035,1,15,22))},hg:DS(),feet:BS(),fl:[-1,1].map(s=>({hi:l1(s),lo:l1(s,8,10)})),scarf:{hi:u1(),lo:u1(.55)},eye:{hi:Ld(),lo:Ld("",.5)},happy:Ld("happy"),prop:{},star:FS(),rings:{},hats:{},gear:{},pats:{},sheet:new Gt({vertexColors:!0,roughness:.75,side:Pe}),mstar:new _e({color:"#ffd83d",side:Pe,toneMapped:!1}),ring:new Gt({vertexColors:!0,roughness:.28}),cloth:new Gt({vertexColors:!0,roughness:.55}),wool:Xh(new Gt({vertexColors:!0,roughness:1,bumpMap:y1("solid"),bumpScale:2.6}),".7"),yarn:Xh(new Gt({vertexColors:!0,roughness:1,side:Pe}),".6"),ball:new ai(.36,4),skin:$f(Xh(new Gt({map:n,normalMap:t,normalScale:new $(.55,.55),roughness:.6}),"1.1")),wing:Xh(new Gt({vertexColors:!0,normalMap:t,normalScale:new $(.45,.45),roughness:.55,side:Pe}),".8"),gloss:new Gt({vertexColors:!0,roughness:.16}),foot:new Gt({vertexColors:!0,roughness:.5}),ghost:new Gt({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),coal:new Gt({color:"#161413",roughness:1,normalMap:i,normalScale:new $(1.4,1.4)}),stone:new Gt({color:"#8d949b",normalMap:i,normalScale:new $(2.2,2.2),roughness:.92}),mw:new Gt({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new $(1.2,1.2)})};{let s=Rs.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}Rs.ball.computeVertexNormals()}return Rs}function M1(n,t){let e=vo(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=y1(t),r=new Gt({color:di[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}function OS(n){let t=vo(),e=t.coats||={};if(e[n])return e[n];let i=new nt(di[n]),s=i.r*.3+i.g*.59+i.b*.11,r=(o,a)=>{let c=o.map?$f(o.clone()):o.clone();return c.onBeforeCompile=l=>{l.uniforms.uTint={value:i},l.uniforms.uRim={value:a},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint; uniform float uRim;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`).replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>"coat",c};return e[n]={skin:r(t.skin,.8),wing:r(t.wing,.6),foot:r(t.foot,0)}}var zS=.05,qh=1.2;function kS(n,t){let e=vo(),i=t.f===0?OS(n):e,s=new se,r=new se,o=new se,a=new se;s.add(r),r.add(o,a),o.scale.set(1.02,.9,1.02),a.position.y=.925,a.scale.setScalar(qh);let c=[],l=(k,J,F=o,rt={})=>{let ht=As(k,J,{receive:!0,...rt});return ht.base=J,F.add(ht),c.push(ht),ht},h={cast:!0,mirror:!0};l(e.body,i.skin,o,h),l(e.feet,e.foot).scale.set(1.12,1.3,1.12);let f=Qg.includes(t.p),p=e1.includes(t.p),d=f?l(e.gear[t.p+n]||=t1(t.p,n,c1),t.p==="medal"?e.ring:e.cloth,o,h):p?l(e.gear[t.p+n]||=i1(t.p,n,c1,Ud),n1.includes(t.p)?e.yarn:t.p==="candy"?e.ring:e.sheet,o,h):l(e.scarf,M1(n,"solid"),o,{mirror:!0});d.scale.set(p?1.03:1.12,p?1.06:1,p?1.03:1.12),p&&(d.position.y=-.05),d.tuck=f||p?.08:.45,l(e.head,i.skin,a,h),l(e.hg,e.gloss,a,{mirror:!0});let y=l(e.eye,e.gloss,a,{mirror:!0}),m=l(e.happy,e.gloss,a);y.position.y=m.position.y=$h-Li*yi,m.visible=!1;let g=[l(e.fl[0],i.wing,o,{cast:!0}),l(e.fl[1],i.wing,o,{cast:!0})];g[0].position.set(-.335,.9,0),g[1].position.set(.335,.9,0),g.forEach(k=>k.scale.set(1.1,.92,1.1));let u=t.h&&t.h!=="none"?e.hats[t.h+n]||=g1(t.h,n):null,_=null,x=null;u&&(x=l(u,["beanie","santa",...Zg].includes(t.h)?e.wool:e.cloth,a,h));let M=t.x&&t.x!=="none"&&t.x!=="shades"?e.gear[t.x+n]||=h1(t.x,n):null;M&&l(M,t.x==="cape"||t.x==="wings"?e.sheet:e.cloth,o,h);let b=t.e&&t.e!=="none"?t.e:t.x==="shades"?"shades":null;if(b){let k=b==="shades"?e.gear[b+n]||=h1(b,n):Kg.includes(b)?e.gear[b+n]||=jg(b,n):null;k&&l(k,["shades","goggles","monocle"].includes(b)?e.gloss:e.cloth,a,h)}let w=t.h==="space"?l(e.bubble||=Jg(),e.glass||=_1(),a,{order:4}):null,T=null;t.x==="key"&&(T=l(e.keyG||=a1(),e.gloss,o,h),T.position.set(...r1)),t.h==="prop"&&(_=l(e.prop[n]||=US(n),e.cloth,a),_.position.set(0,.515,0));let A=$h-Li*yi,v=[-1,1].map(k=>{let J=new se,F=l(e.brow||=AS(),e.gloss,J);return J.rotation.y=k*Di,J.position.set(k*Math.sin(Di)*.2,A+.068,.03+Math.cos(Di)*.2),a.add(J),J.visible=!1,J.b=F,J}),S=l(e.ko||=CS(),e.gloss,a),R=l(e.wail||=RS(),e.gloss,a);S.position.y=A,S.visible=!1,R.position.set(0,A-.118,.208),R.visible=!1;let U=[0,1,2,3].map(()=>{let k=l(e.tear||=new mt(.02,10,8).scale(1,1.35,1),e.drop||=new Gt({color:"#7fd0ff",roughness:.05,emissive:"#2a86c8",emissiveIntensity:.35}),a);return k.visible=!1,k}),B=[l(e.sb||=IS(),e.boneM||=new Gt({vertexColors:!0,roughness:.55}),o,h),l(e.sh||=PS(),e.boneM,a,h),...g.map(k=>l(e.sa||=LS(),e.boneM,k,{cast:!0}))];B.forEach(k=>{k.visible=!1});let V=l(e.rings[n]||=NS(di[n]),e.ring,r);V.position.y=.34,V.visible=!1;let H=new se;for(let k=0;k<4;k++)H.add(As(e.star,e.mstar));return H.position.y=.62,a.add(H),H.visible=!1,{g:s,tilt:r,head:a,torso:o,fl:g,all:c,eye:y,happy:m,ring:V,prop:_,key:T,bowl:w,stars:H,brows:v,ko:S,mouth:R,tears:U,sk:B,hat:x}}var Wt=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Le=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,GS={angry:{a:.5,y:-.016,lid:.8},sad:{a:-.5,y:.006,lid:.9,m:.62},shock:{a:-.18,y:.034,e:1.12,m:1},smug:{a:.12,y:.004,lid:.55},ko:{a:-.3,y:.02,m:.55}},v1=3.5,f1=n=>n>=is?Id:v1;function d1(n,t){let e={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n>=is)return Xg(n,e,t);if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Le(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*Wt(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=Wt(1.55,1.8,t)*(1-Wt(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else if(n===3){let i=Wt(.35,1.05,t),s=Wt(1.5,2.25,t),r=Le(.35,1.05,t),o=Le(1.5,2.25,t),a=Le(.1,.38,t)+Le(1.2,1.52,t),c=Le(1.03,1.3,t)+Le(2.23,2.55,t);e.y=1.25*r+1.7*o,e.flip=-6.28318*(i+s),e.yaw=6.28318*s,e.sq=-.32*a-.3*c+.1*(r+o),e.fl=e.fr=.3+2*Math.max(r,o)+2.1*Wt(2.4,2.65,t),e.smile=t>2.4,e.eye=1.25,e.hx=-.15*Wt(2.4,2.6,t)}else if(n===4){let i=Wt(.05,.3,t)*(1-Wt(3.05,3.35,t)),s=t*8.6;e.lie=i,e.flip=.42*Math.sin(s)*i,e.y=.16*Math.abs(Math.sin(s))*i,e.z=(.55*Math.sin(t*1.9)-.1)*i,e.sq=.16*Math.sin(s+1.2)*i,e.fl=e.fr=1.5+.5*Math.sin(s+2),e.hx=-.35*Math.sin(s-.8)*i-.15,e.eye=1.15,e.smile=t%1.2>.75,e.yaw=.9*Math.sin(t*1.1)*i}else if(n===5){let i=Wt(.1,.35,t)*(1-Wt(2.35,2.5,t)),s=Wt(2.35,2.85,t),r=Math.sin(t*11);e.yaw=1.5708*i+12.56637*s,e.z=(.85-1.7*Wt(.3,2.35,t))*i,e.pitch=(-.13+.05*r)*i,e.roll=.05*r*i,e.hx=(.16*Math.sin(t*5.5)+.06)*i,e.sq=-.05*Math.abs(r)*i,e.fl=.25+.35*i*(r>0?1:0),e.fr=.25+.35*i*(r>0?0:1)+2.45*Wt(2.8,2.95,t),e.hz=-.28*Wt(2.8,2.95,t),e.smile=t>2.85,e.y=.28*Le(2.35,2.85,t),e.feet=.5*r*i}else if(n===6){let i=Wt(.25,.6,t)*(1-Wt(2.55,2.95,t)),s=Wt(.5,1.3,t)+Wt(1,2.6,t)*3;e.flip=Math.PI*i,e.y=.3*Le(.2,.62,t)+.35*Le(2.5,3,t)+.02*i*Math.abs(Math.sin(t*16)),e.yaw=6.28318*s,e.sq=-.2*Le(.05,.3,t)-.25*Le(2.92,3.2,t),e.fl=e.fr=.4+1.1*i+2*Wt(2.95,3.1,t),e.feet=.7*Math.sin(t*13)*i,e.eye=1.3,e.smile=t>2.95}else if(n===7){let i=Wt(.1,.35,t)*(1-Wt(2.5,2.7,t)),s=t*7.5,r=Le(1.35,2.35,t),o=Wt(2.65,2.85,t);e.pitch=.42*i,e.yaw=1.1*Math.sin(t*1.6)*i,e.roll=.2*Math.sin(s)*i,e.fl=.4+1.35*i*(1+Math.sin(s))+.1,e.fr=.4+1.35*i*(1-Math.sin(s))+2.1*o+.35*o*Math.sin(t*22),e.sq=-.62*r,e.x=.16*Math.sin(s*.5)*i,e.hy=.55*Math.sin(s*.5)*i,e.hx=-.2*i,e.y=.05*Math.abs(Math.sin(s))*i+.22*Le(2.4,2.75,t),e.eye=r>.5?.5:1.1,e.smile=o>.5}else if(n===8){let i=Wt(1.25,1.55,t)*(1-Wt(2.95,3.25,t)),s=Math.sin(t*27),r=Wt(.05,.2,t)*(1-Wt(1.1,1.3,t));e.yaw=1.05*i,e.flip=-1.42*i,e.y=-.2*i+.05*Math.abs(s)*(1-i)+.03*Math.abs(s)*i,e.pitch=-.2*r+.07*s*r,e.sq=.09*s,e.fr=.25+1.45*r+i*.35,e.fl=.15+i*(.3+.25*Math.abs(s)),e.swing=-1.25*r,e.hx=-.3*r-.1*s,e.hz=.12*Math.sin(t*9),e.roll=.2*Math.sin(t*7)*i,e.feet=.5*Math.sin(t*19)*i,e.smile=!0}else if(n===9){let i=Wt(.3,.62,t)*(1-Wt(2.7,2.95,t)),s=Math.sin((t-.7)*6.2);e.yaw=1.2*i,e.flip=-1.5*i,e.y=-.23*i+.45*Le(2.66,3.05,t)+.1*Le(.3,.6,t),e.sq=-.2*Le(.58,.85,t),e.fl=e.fr=.3+(.95+.85*s)*i+2.2*Wt(2.8,3,t),e.feet=.3*s*i,e.hz=.1*s*i,e.smile=t>.7,e.hx=-.15*Wt(2.8,3,t)}else if(n===10){let s=[[0,1.57,.2,0,0],[.6,1.57,1.57,.7,0],[.6,.2,1.57,-.7,0],[-.6,.2,2.6,-.7,.22],[-.6,1.57,2.6,.5,-.22],[0,2.6,1.57,0,0],[0,1.57,1.57,.8,.2],[0,1.57,1.57,-.8,-.2]],r=Math.min(7,Math.floor(t/.32)),o=s[Math.max(0,r-1)],a=s[r],c=Wt(0,.09,t-r*.32),l=Wt(2.62,3.05,t),h=f=>o[f]+(a[f]-o[f])*c;e.yaw=h(0),e.fl=h(1)*(1-l)+.05*l,e.fr=h(2)*(1-l)+.05*l,e.hy=h(3)*(1-l),e.hz=h(4)*(1-l),e.sq=.06*Le(0,.12,t-r*.32)-.12*l,e.hx=.62*l,e.pitch=.24*l,e.eye=l>.5?.12:1.1}else if(n===11){let i=Wt(1.15,1.5,t)*(1-Wt(3.05,3.3,t)),s=Wt(0,.15,t)*(1-Wt(1.05,1.2,t)),r=t>2.55&&t<3.05;e.yaw=6.28318*Wt(.25,1.15,t),e.roll=.24*Math.sin(t*9)*s+1.5*i,e.x=.1*Math.sin(t*9)*s,e.y=.4*i+.13*Le(1.48,1.68,t)+.35*Le(3,3.3,t),e.fr=.1+2.3*s+.6*i+.7*Le(1.95,2.2,t),e.fl=.1+.2*i,e.hx=-.4*s-.15*i,e.feet=.5*Le(1.95,2.2,t),e.sq=-.16*Le(1.48,1.72,t),e.face=t<1.2?"shock":t>1.4&&!r&&t<3.05?"ko":"",e.hy=r?.5*Math.sin((t-2.55)*12):0,e.smile=t>3.1}else if(n===12){let i=Wt(0,.5,t)*(1-Wt(.75,.82,t)),s=t>.75&&t<1.75,r=t>=1.75&&t<2.8,o=Wt(2.8,3.12,t);e.sq=-.34*i+(t>.8&&t<1.2?.25:0)-.16*Le(1.75,1.95,t),e.x=.03*Math.sin(t*70)*i,e.y=s?5.2*Math.sin(Math.PI*(t-.75)/1):0,e.flip=3.14159*(Wt(1.15,1.45,t)+o),t>1.45&&t<2.8&&(e.y+=-.12),e.y+=.75*Le(2.78,3.15,t)-(t>=2.8?.12*(1-o):0),e.fl=e.fr=r?1.2+.7*Math.sin(t*24):s?t<1.2?.05:2.4:.3+.5*i+2.2*Wt(3.05,3.2,t),r&&(e.fr=1.2-.7*Math.sin(t*24),e.roll=.13*Math.sin(t*17),e.feet=.6*Math.sin(t*24)),e.eye=1.3,e.face=s?"shock":"",e.smile=t>3.1}else{let i=1-Wt(1.4,1.6,t),s=Wt(1.42,1.62,t)*(1-Wt(2.6,2.78,t)),r=Wt(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*Wt(0,.25,t)+Math.PI*3*Wt(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*Le(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*Wt(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var Jh=class{constructor(t,e={}){di[e.c]&&(t=e.c),this.p=kS(t,e),this.wear={ci:t,...e},vh(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}haunt(t){if(!t==!this.spook)return;if(this.spook=!1,this.effect(""),!t){this.p.halo&&(this.p.halo.visible=!1);return}this.bare(!1),this.whole(),this.effect("ghost"),this.spook=!0;let e=vo();this.dizzy=0;let i=this.p.halo||=(()=>{let s=As(e.hats["halo"+this.wear.ci]||=g1("halo",this.wear.ci),e.gloss,{});return this.p.head.add(s),s})();i.visible=!0}whole(){this.p.head.visible=!0,this.p.hat&&(this.p.hat.visible=!0),this.p.prop&&(this.p.prop.visible=!0)}effect(t){if(this.fx===t||this.spook)return;this.fx=t;let e=t&&vo()[t];this.p.all.forEach((i,s)=>{i!==this.p.bowl&&(i.mat=e&&!(t==="stone"&&s===2)&&!(t==="coal"&&(s===5||s===6||i.base===Rs.gloss||i.base===Rs.drop))?e:i.base)}),this.p.g.mirror=t!=="ghost"}feel(t,e=1.6){this.mind=t,this.mindT=e}bare(t){if(!!this.bones==!!t)return;this.bones=t;let e=this.p;e.sk.forEach(i=>{i.visible=t});for(let i of[0,1,3,4])e.all[i].visible=!t;for(let i of e.fl)t?(i.g0=i.geo,i.geo=null):i.g0&&(i.geo=i.g0)}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){t===is&&!Hg.dirty&&(t=Wg),this.mood=t,this.moodT=f1(t),e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=Ka(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",c=a?0:1,l=t*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let f=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,p=this.moodT>0||!this.cheer&&this.dk>.004?d1(this.mood,f1(this.mood)-this.moodT):d1(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&f?f:0)-this.dk)*Math.min(1,e*11);let d=this.dk<.004?0:this.dk>.97?1:this.dk;d<1&&(p.flip=Ka(p.flip),p.yaw=Ka(p.yaw));let y=1-d,m=this.floating?0:p.lie*d,g=Math.min(1,this.lie+m),u=1-g;for(let F=0;F<2;F++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let _=Math.sin(l*2.1),x=Math.sin(l*2.1)*.014,M=(Math.sin(l*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*u*y,b=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*u*y,w=this.look?so.clamp(Ka(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(w*u-this.hy)*Math.min(1,e*5)*c,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,e*3);let T=Math.sin(l*.53+1)*.06*u*y-g*.9+p.hx*d+this.doze*(.42+.07*Math.sin(t*1.6)),A=Math.sin(l*.31+2)*.16*u*y,v=this.doze>.5||!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(p.eye-1)*d,S=h||this.scared?1.22:1,R=d>.5&&p.smile&&!h,U=this.big,B=this.sq+p.sq*d,V=1+B*.8-x,H=1-B*.55+x,k=this.yaw+(Ka(this.face-this.yaw)+p.yaw)*d,J=p.x*d;{let F=this.p;F.g.position.set(this.x+Math.cos(k)*J,this.y+b+p.y*d+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(k)*J),F.g.rotation.y=k,F.g.scale.setScalar(U),F.tilt.rotation.set(g*1.42+this.spin+p.pitch*d,0,M+p.roll*d+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),F.tilt.position.set(0,g*(.37+zS+Math.max(0,H-1)*.5),-g*.55),F.tilt.scale.set(H,V,H),F.head.rotation.set(T,this.hy*y+p.hy*d,A-M*.9+p.hz*d),this.mindT=Math.max(0,(this.mindT||0)-e);let rt=this.mindT>0?this.mind:p.face&&d>.5?p.face:h||this.scared?"shock":d>.5&&this.moodT>0&&this.mood===1?"sad":"",ht=rt==="ko",dt=GS[rt];if(F.ko.visible=ht,F.eye.visible=!R&&!ht,F.happy.visible=R&&!ht,F.eye.scale.set(S*(dt?.e||1),v*S*(dt?.e||1)*(dt?.lid||1),1),F.brows.forEach((Y,K)=>{if(Y.visible=!!dt&&!R,dt){let bt=K?1:-1;Y.b.rotation.z+=(bt*dt.a-Y.b.rotation.z)*Math.min(1,e*16),Y.b.position.y+=(dt.y+(rt==="smug"&&K?.022:0)-Y.b.position.y)*Math.min(1,e*16)}}),F.mouth.visible=!!dt?.m&&!this.bones,dt?.m&&F.mouth.scale.set(dt.m,dt.m*(1+.22*Math.sin(t*27)),1),F.tears.forEach((Y,K)=>{let bt=rt==="sad"&&!this.bones,Rt=(t*1.5+K*.5+(K>1?.25:0))%1,Ct=K%2?1:-1;Y.visible=bt,bt&&Y.position.set(Ct*(.128+.07*Rt),.19-.02+.05*Rt-.3*Rt*Rt,.17+.09*Rt)}),F.all[1].rotation.x=g*1.25,F.all[1].position.y=g*.17,F.all[1].position.z=-g*.03,F.all[2].scale.z=F.all[2].scale.x-g*F.all[2].tuck,p.flip||this.roll){let Y=p.flip*d+(this.roll||0),K=F.tilt.rotation.x;F.tilt.rotation.x+=Y,F.tilt.position.y+=.62*(Math.cos(K)-Math.cos(K+Y)),F.tilt.position.z+=.62*(Math.sin(K)-Math.sin(K+Y))}p.z&&(F.g.position.x+=Math.sin(this.face)*p.z*d*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*p.z*d:0),F.g.position.z+=Math.cos(this.face)*p.z*d*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*p.z*d:0)),F.all[1].rotation.y=(p.feet||0)*d;let Ot=(.3+.1*Math.max(0,_)*u+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*y,ne=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(t*11))*y:0;F.fl[0].rotation.z=-Ot-p.fl*d,F.fl[1].rotation.z=Ot+ne+p.fr*d,F.fl[0].rotation.x=F.fl[1].rotation.x=this.lie*.35,F.fl[1].rotation.x+=(p.swing||0)*d,F.fl[0].rotation.x+=(p.swingL||0)*d;let me=(p.puff||0)*d;F.head.scale.set(qh*(1+.2*me),qh*(1-.03*me),qh*(1+.1*me));let ce=this.moodT>0&&this.mood>=is&&d>.02;(ce||this.buzz>0||F.hot)&&qg(this,ce?Id-this.moodT:-1,e,Di,$h-Li*yi,this.wear.f===0&&di[this.wear.ci]),F.ring.visible=(this.ringOn||this.floating)&&!this.spook,F.prop&&(F.prop.rotation.y=t*(6+r*5)),F.key&&(F.key.rotation.z=-t*(1.6+r*2)-.5*Math.sin(t*6)),F.stars.visible=this.dizzy>0,this.dizzy&&F.stars.children.forEach((Y,K)=>{let bt=t*5+K*1.571;Y.position.set(Math.cos(bt)*.24,.03*Math.sin(t*8+K),Math.sin(bt)*.24),Y.rotation.y=t*4+K})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=v1-this.moodT,e=this.mood;return e>=is?-1:this.moodT?e<2?e:e===2?t>1.6&&t<2.6?2:-1:e===3?t>2.25?0:-1:e===4?t>.3&&t<3?2:-1:e===7?t>.3&&t<2.4?2:-1:e===8?t>.3&&t<2.9?2:-1:e===11?-1:t>2.8?0:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){ld(this.p.g)}};var b1=()=>{let n=vo();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.yarn,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,n.glass||=_1(),M1(0,"solid")]};var jh=1.15,C1=new Gt({vertexColors:!0,roughness:.62}),Od=fi("fur_n");Od.repeat.set(1,1);var Nd=(n,t,e)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${e}) * rm * rm * rm * ${t};`)},n.customProgramCacheKey=()=>"rim"+t+e,n),VS=[Nd(new Gt({vertexColors:!0,roughness:.82,normalMap:Od,normalScale:new $(.6,.6),side:Pe}),".30",".85,.93,1."),Nd(new Ta({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:Pe}),".22",".6,.85,1."),Nd(new Gt({vertexColors:!0,roughness:.72,normalMap:Od,normalScale:new $(.45,.45),side:Pe}),".16",".9,.85,.8")],HS=["bear","orca","skua"],WS=[2.3,1,3.4],R1=null;async function XS(n,t,e){let i=await(await fetch(`tex/${n}.bin?v=${jf}`)).arrayBuffer(),s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=4+s,a=r.v,c=(x,M)=>{let b=new x(i,o,M);return o+=b.byteLength+(4-b.byteLength%4)%4,b},l=c(Int16Array,a*3),h=c(Int16Array,a*2),f=c(Int8Array,a*3),p=c(Uint8Array,a*3),d=c(Uint8Array,a*3),y=c(Uint8Array,a*3),m=c(r.big?Uint32Array:Uint16Array,r.t*3),g=new de,u=(x,M,b)=>{let w=new Float32Array(x.length);for(let T=0;T<x.length;T++)w[T]=b(x[T]);return new oe(w,M)},_=(x,M)=>{let b=new M(a*4);for(let w=0;w<a;w++)for(let T=0;T<3;T++)b[w*4+T]=x[w*3+T];return b};return g.setAttribute("position",u(l,3,x=>x/32767*r.s)),g.setAttribute("uv",u(h,2,x=>x/32767*r.us*e)),g.setAttribute("normal",u(f,3,x=>x/127)),g.setAttribute("color",u(p,3,x=>(x/255)**2)),g.setAttribute("skinIndex",new oe(_(d,Uint8Array),4)),g.setAttribute("skinWeight",new oe(_(y,Uint8Array),4,!0)),g.setIndex(new oe(m,1)),()=>{let x=r.bones.map(T=>{let A=new qr;return A.name=T.n,A});r.bones.forEach((T,A)=>{let v=T.p<0?[0,0,0]:r.bones[T.p].at;x[A].position.set(T.at[0]-v[0],T.at[1]-v[1],T.at[2]-v[2]),T.p>=0&&x[T.p].add(x[A])});let M=new aa(g,t),b=new se,w=new se;M.add(x[0]),M.updateMatrixWorld(!0),M.bind(new la(x)),M.castShadow=!0,M.frustumCulled=!1,w.add(M),b.add(w),b.b=w,b.k=Object.fromEntries(x.map(T=>[T.name,T]));for(let T of x)T.rest=T.position.clone();return b}}var qS=()=>R1||=Promise.all(HS.map((n,t)=>XS(n,VS[t],WS[t]).then(e=>e())));var on=()=>Math.random()-.5;var rs=n=>new nt(n),Vd=rs("#d0121b"),YS=rs("#8f0710"),S1=rs("#f7f1df"),ZS=[rs("#1a1e26"),rs("#ffffff"),rs("#c9d2da")],U3=rs("#eef2f5"),Hd=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new nt;for(let r=0;r<e.count;r++)typeof t=="function"?t(s,e.getX(r),e.getY(r),e.getZ(r)):s.copy(t),s.toArray(i,r*3);return n.setAttribute("color",new oe(i,3)),n},zd=(n,t,e,i,s,r=s,o=s,a=0,c=0)=>Hd(new mt(1,22,16).scale(s,r,o).rotateX(a).rotateZ(c).translate(t,e,i),n);var $S=(n,t=C1)=>{let e=new ee(Xe(n),t);return e.castShadow=!0,e};var JS=()=>Xe([Hd(new Pt(.035,.035,.3,8),S1),...[-1,1].flatMap(n=>[-1,1].map(t=>zd(S1,t*.035,n*.16,0,.05)))]),KS=()=>$S([-1,1].flatMap(n=>[zd(rs("#f0a088"),n*.17,.04,.06,.14,.04,.19),Hd(new Pt(.06,.07,.12,10).translate(n*.17,.1,0),rs("#f0a088")),zd(Vd,n*.17,.165,0,.062,.02,.062)])),Wd=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.translate(n/2,n/2),t(i,n/2);let s=new Wn(e);return s.colorSpace=He,s.anisotropy=4,s},jS=null,I1=()=>jS||=[0,1].map(n=>new _e({transparent:!0,depthWrite:!1,map:Wd(256,t=>{let e=11+n*37,i=()=>(e=e*16807%2147483647)/2147483647,s=(r,o)=>{t.fillStyle=r,t.beginPath();for(let a=0;a<=90;a++){let c=a/90*6.2832,l=58+12*Math.sin(c*3+n)+20*Math.max(0,Math.sin(c*(9+n*2)))**3+11*Math.sin(c*5+2)+o;t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.fill(),e=91+n;for(let a=0;a<22;a++){let c=i()*6.28,l=82+i()*36,h=2+i()*7;t.beginPath(),t.ellipse(Math.cos(c)*l,Math.sin(c)*l,h*1.6+o,h+o,c,0,7),t.fill()}};s("#6f040b",4),s("#c9101a",0),t.fillStyle="rgba(255,255,255,.3)",t.beginPath(),t.ellipse(-20,-26,19,7,-.6,0,7),t.fill()})})),P1=new ln(1,1).rotateX(-Math.PI/2),tl=[],tu=[],kd=[],w1;function Qh(n,t,e){if(Math.hypot(n,t)+e*.3>Za(n,t))return;let i=new ee(P1,I1()[Math.random()*2|0]);i.position.set(n,.006+tl.length%8*6e-4,t),i.rotation.y=Math.random()*6.28,i.t=0,i.s=e,i.scale.setScalar(.01),i.renderOrder=1,ae.add(i),tl.push(i),tl.length>34&&ae.remove(tl.shift())}var QS={},tw=n=>QS[n]||=new Ji({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:Wd(512,t=>{let e=(s,r,o)=>{t.fillStyle=o,t.beginPath();for(let a=0;a<28;a++){let c=a/28*6.2832-.1,l=a%2?r:s*(.88+.12*Math.sin(a*5.3));t.lineTo(Math.cos(c)*l,Math.sin(c)*l*.74)}t.closePath(),t.fill()};e(252,176,"#14060a"),e(238,164,"#e0141f"),e(204,142,"#ffd62e"),t.rotate(-.1);let i=128;t.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/t.measureText(n).width),t.font=`400 ${i}px Bagel, Impact, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=24,t.strokeStyle="#14060a",t.strokeText(n,0,6),t.fillStyle="#fff",t.fillText(n,0,6)})});function ss(n,t,e,i,s=2.9){tu.splice(0).forEach(o=>ae.remove(o));let r=new vs(tw(n));r.position.set(t*.82,e,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),ae.add(r),tu.push(r)}function So(n,t,e,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;Je(n,t,e,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?Vd:YS,10)}}var wo=(n,t,e,i=14)=>{for(;i--;)Je(n+on()*.7,t+on()*.5,e+on()*.7,on()*5,1+Math.random()*3,on()*5,.15,1.5,ZS[i%3],2.3)};function Fd(n,t,e,i,s=1){for(w1||=JS();i--;){let r=new ee(w1,C1),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,t,e),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[on()*20,on()*20],r.t=0,ae.add(r),kd.push(r)}}var T1,E1=()=>{T1||=new _e({transparent:!0,depthWrite:!1,opacity:.55,map:Wd(64,t=>{let e=t.createRadialGradient(0,0,3,0,0,31);e.addColorStop(0,"rgba(3,10,18,1)"),e.addColorStop(1,"rgba(3,10,18,0)"),t.fillStyle=e,t.fillRect(-32,-32,64,64)})});let n=new ee(P1,T1);return n.renderOrder=2,n.position.y=.02,ae.add(n),n},eu=null,To=[],Xd=()=>{I1(),qS().then(n=>{eu||(eu=n,n.forEach(t=>{t.position.y=-60,ae.add(t)}),setTimeout(()=>n.forEach(t=>{t.position.y===-60&&ae.remove(t)}),500))},()=>{R1=null})};var ew=new L,N3=new L,Cn=n=>n*n*(3-2*n),Ze=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Vt=(n,t,e,i,s)=>{n.rotation[t]+=(e-n.rotation[t])*(1-Math.exp(-i*s))},L1=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,A1=(n,t,e,i,s)=>{n.rotation.y+=L1(Math.atan2(t-n.position.x,e-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))},nw=n=>{for(let t in n.k)n.k[t].rotation.set(0,0,0);n.b.position.set(0,0,0),n.b.rotation.set(0,0,0),n.rotation.set(0,0,0,"YXZ"),n.scale.setScalar(1)};function qd(n,t,e){if(!eu){Xd();return}To.forEach(Gd),To=[];let i=eu[n],s=Math.atan2(t.z,t.x+.001),r=Za(t.x||1,t.z)+1.2;nw(i),i.visible=!0,ae.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;To.push({kind:n,k:t,o:i,snd:e,t:0,x:t.x,z:t.z,x0:o,z0:a,hit:null,extra:[],ph:0}),n===0&&$a(o,a),e.beast(n)}function nu(n){let t=To[0];if(!t)return;t.hit=t.t,t.res=n;let{x:e,z:i,kind:s,k:r,snd:o}=t;if(yt.shake=Math.max(yt.shake,s===1?.34:.2),yt.dv-=.8,n==="eaten"&&(r.p.g.mirror=!1),n!=="eaten"){ss({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",e,2.9,i,2.3),(n==="stone"?o.clang:o.whiff)();return}ss(["CHOMP!","GULP!","YOINK!"][s],e,s===1?4.1:3.1,i,2.5),o.chomp(),So(e,.8,i,s===2?16:34,.8),wo(e,1,i,12),s!==1&&Qh(e,i,s===2?1.3:2.1);try{navigator.vibrate?.([60,40,90])}catch{}}var iw=[];var sw=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function Gd(n){ae.remove(n.o),n.extra.forEach(t=>ae.remove(t)),n.sh?.isObject3D&&ae.remove(n.sh),!n.sea&&n.res==="eaten"&&(n.k.show(!1),sw(n.k))}var bo=(n,t,e)=>Math.random()<t*e,_i=(n,t,e)=>!n[t]&&e&&(n[t]=!0),Kh=(n,t,e,i)=>ae.worldToLocal(n.localToWorld(ew.set(t,e,i)));function Bd(n,t,e,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:c,fpR:l,huL:h,huR:f,hlL:p,hlR:d,hpL:y,hpR:m,hips:g,neck:u,head:_}=n.k,x=Math.sin,M=26,b=(T,A,v,S)=>{Vt(T,"x",e*(-.12+.78*x(S)),M,i),Vt(A,"x",e*.95*Math.max(0,x(S+1.9))**1.4,M,i),Vt(v,"x",e*.5*x(S+2.3),M,i)},w=(T,A,v,S)=>{Vt(T,"x",e*(.02+.8*x(S)),M,i),Vt(A,"x",e*.8*Math.max(0,x(S+2)),M,i),Vt(v,"x",e*-.55*Math.max(0,x(S+1.7)),M,i)};b(s,o,c,t),b(r,a,l,t-.65),w(h,p,y,t+2.75),w(f,d,m,t+2.35),Vt(g,"x",e*.2*x(t+2.5),M,i),Vt(u,"x",e*(-.05+.16*x(t+2.2)),M,i),Vt(_,"x",e*-.13*x(t+2.2),M,i),n.b.position.y=e*(.09+.13*x(t-1.1)),n.b.rotation.x=e*.1*x(t+.35)}var rw=[(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k,c=n.res==="eaten",l=r.position.x,h=r.position.z;if(e<0){let d=Ze(t/jh),y=n.x-n.x0,m=n.z-n.z0,g=Math.hypot(y,m)||1,u=Math.max(.1,g-1.72),_=d*d*(1.7-.7*d),x=Ze((d-.74)/.26),M=Ze(d/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(y,m)),r.position.set(n.x0+y/g*u*_,-1.7*(1-Cn(M))+.42*Math.sin(x*Math.PI),n.z0+m/g*u*_),A1(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-l,r.position.z-h)*2.7+s*4;let b=Math.sin(M*Math.PI);if(Bd(r,n.ph,1-x*.9,s),r.b.rotation.x-=.55*b+.22*Math.sin(x*Math.PI),x>0){for(let w of["fuL","fuR"])Vt(a[w],"x",-1.05,22,s);for(let w of["huL","huR"])Vt(a[w],"x",.7,22,s)}Vt(a.jaw,"x",.12+.62*Cn(x),24,s),Vt(a.head,"x",-.25*x,20,s),bo(n,s,26)&&M===1&&Je(r.position.x+on(),.06,r.position.z+on(),on()*2,1+Math.random(),on()*2,.13,.5);return}let f=c?2.55:.95;if(e<f){if(Bd(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),c){let d=Cn(Ze(e/.12))*(1-Cn(Ze((e-.85)/.15))),y=Cn(Ze((e-.92)/.2))*(1-Cn(Ze((e-1.34)/.22))),m=Math.sin(e*19)*d,g=e>1.4&&e<2?Math.max(0,Math.sin(e*21))*.26:0,u=Cn(Ze((e-2.02)/.12))*(1-Cn(Ze((e-2.3)/.15)));if(Vt(a.neck,"y",m*.42,40,s),Vt(a.head,"y",m*.5,40,s),Vt(a.head,"z",m*.25,40,s),Vt(a.hips,"y",-m*.14,30,s),Vt(a.neck,"x",.3*(1-y)*Ze(1.5-e)-.62*y-.12*u,16,s),Vt(a.head,"x",.12-.75*y-.3*u,16,s),Vt(a.jaw,"x",e<.92?.34:.3*(1-Ze((e-1.3)/.06))+.35*y*(e<1.3)+g+.55*u,30,s),e<1.36){r.updateMatrixWorld(!0);let _=Cn(Ze((e-1.1)/.24)),x=Kh(a.head,0,-.06+.16*y,.47-.3*_);o.big=o.bigTo=1-.72*_,o.x=x.x,o.y=x.y-.62*o.big,o.z=x.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-y)+.4*m,o.scared=1,o.pose(i,s),bo(n,s,26*d)&&(So(x.x,x.y,x.z,3,.8),Math.random()<.3&&Qh(x.x+on()*2.4,x.z+on()*2.4,.25+Math.random()*.45)),bo(n,s,12*d)&&wo(x.x,x.y,x.z,2)}if(_i(n,"gone",e>=1.36)){let _=Kh(a.head,0,-.05,.4);o.show(!1),ss("CRUNCH!",_.x,3.4,_.z,2.4),n.snd.chomp(),So(_.x,_.y,_.z,22,.7),wo(_.x,_.y,_.z,10),Fd(_.x,_.y,_.z,6,.7)}if(_i(n,"bp",e>2.05)){let _=Kh(a.head,0,0,.5);ss("BURP!",_.x,3.2,_.z,2.1),n.snd.burp()}}else{let d=Math.sin(e*24)*(1-e/f);Vt(a.head,"y",d*.5,30,s),Vt(a.neck,"x",-.25,10,s),Vt(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let d of["neck","head","hips"])Vt(a[d],"y",0,10,s),Vt(a[d],"z",0,10,s);Vt(a.jaw,"x",.06,10,s),A1(r,n.x0*1.6,n.z0*1.6,5.5,s);let p=Math.max(0,Math.cos(L1(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*p)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*p)*s,n.ph+=n.v*s*2.7,Bd(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>Za(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,_i(n,"wet",r.position.y<-.9)&&$a(r.position.x,r.position.z),r.position.y<-2.6)?!0:e>6},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;if(n.hs||(n.hs=Md(1.3,1),ae.add(n.hs),n.extra.push(n.hs),n.sh=E1()),e<0){let p=Ze(t/jh),d=t*4.2,y=2.1*(1-Cn(p));if(n.sh.position.x=n.x+Math.cos(d)*y,n.sh.position.z=n.z+Math.sin(d)*y,n.sh.scale.set(1+1.6*p,1,2.4+.9*p),n.sh.rotation.y=-d,r.position.set(n.x,-14,n.z),p>.55&&(yt.shake=Math.max(yt.shake,.12*(p-.55)),bo(n,s,30))){let m=Math.random()*6.28;Je(n.x+Math.cos(m)*1.1,.05,n.z+Math.sin(m)*1.1,Math.cos(m),1.6,Math.sin(m),.11,.5)}return}_i(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-yt.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let c=1.2-20*(e-.5)**2,l=-40*(e-.5),h=Ze((e-.2)/.09),f=e>.42&&e<.8?Math.max(0,Math.sin(e*26))*.2:0;if(r.position.set(n.x,c,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(e*3),Vt(a.jaw,"x",.78*(1-Cn(h))+f,34,s),Vt(a.head,"x",-.34*(1-Cn(h))-f*.4,34,s),Vt(a.tail,"x",Ze(l*.025,-.4,.4),9,s),Vt(a.fluke,"x",Ze(l*.04,-.6,.6)+.25*Math.sin(e*13),9,s),Vt(a.pecL,"z",.5-l*.02,8,s),Vt(a.pecR,"z",-.5+l*.02,8,s),_i(n,"burst",e>.06)){n.hs.position.set(n.x,0,n.z),$a(n.x,n.z);for(let p=0;p<80;p++){let d=Math.random()*6.28,y=1.2+Math.random()*3;Je(n.x+Math.cos(d)*1.15,.1,n.z+Math.sin(d)*1.15,Math.cos(d)*y,3+Math.random()*6,Math.sin(d)*y,.2,1.1)}}if(n.res==="eaten"){if(e<.27){r.updateMatrixWorld(!0);let p=Kh(a.head,0,-.1,.75);o.y=Math.max(0,p.y-.25),o.big=o.bigTo=1-.25*Ze(e/.27),o.spin=e*3,o.scared=1,o.pose(i,s)}if(_i(n,"gone",e>=.27)){o.show(!1);let p=c+2.2;So(n.x,p,n.z,30,.8),wo(n.x,p,n.z,14)}if(e>.3&&e<.8&&bo(n,s,22)&&So(n.x,c+2.1,n.z,3,.7),_i(n,"cr",e>.55)){ss("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let p=0;p<4;p++){let d=Math.random()*6.28;Qh(n.x+Math.cos(d)*1.9,n.z+Math.sin(d)*1.9,.4+Math.random()*.6)}}_i(n,"bp",e>1.9)&&(ss("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),Fd(n.x,.1,n.z,8,.9),wo(n.x,.5,n.z,6))}return _i(n,"back",e>1)&&$a(n.x,n.z),c<-7&&(r.visible=!1),n.hs.set(e>.06?Math.min(1,.55+(e-.06)*5)*(1-Cn(Ze((e-2.5)/.9))):0,e-.06,i),e>3.45},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=E1(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let c=-Math.sin(n.az),l=-Math.cos(n.az),h=(m,g,u)=>{Vt(a.wiL,"z",m,u,s),Vt(a.wiR,"z",-m,u,s),Vt(a.woL,"z",g,u,s),Vt(a.woR,"z",-g,u,s)},f=(m,g)=>{Vt(a.wiL,"y",m,g,s),Vt(a.wiR,"y",-m,g,s),Vt(a.woL,"y",m*1.4,g,s),Vt(a.woR,"y",-m*1.4,g,s)},p=2.12;if(e<0){let m=Ze(t/jh),g=1-m,u=2*m*g,_=g*g;r.position.set(n.x-c*(10*_+2.6*u),p*m*m+9.5*_+2.7*u,n.z-l*(10*_+2.6*u)),r.rotation.y=Math.atan2(c,l);let x=Cn(Ze((m-.72)/.28));Vt(r.b,"x",.62*(1-m)-.55*x,14,s),Vt(r.b,"z",.35*Math.sin(m*3)*g,10,s),h(-.12*(1-x)+.75*x,.1+.25*x,13),f(.55*(1-x),10);for(let M of["legL","legR"])Vt(a[M],"x",x?-.75*x:.9,16,s);Vt(a.head,"x",-.35*g+.3*x,10,s),Vt(a.jaw,"x",.35*x,14,s),Vt(a.tail,"x",-.45*x,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*m,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(e<1.6?19:15);let d=4.5*e+1.5*e*e,y=Math.sin(n.wp);r.position.set(n.x+c*d,p+1.5*e+1.6*e*e-.13*y*Ze(e*4),n.z+l*d),e<.1&&(r.position.y-=.1*Math.sin(e*31)),h(.18+.72*y,.5*Math.sin(n.wp-1.05),34),f(.1-.18*Math.cos(n.wp),20),Vt(r.b,"x",-.38+.06*y,7,s),Vt(r.b,"z",0,6,s),Vt(a.tail,"x",.12+.1*y,10,s),Vt(a.head,"x",.25,8,s),Vt(a.jaw,"x",e<.3||e>1.05&&e<1.4?.4:.05,14,s);for(let m of["legL","legR"])Vt(a[m],"x",n.res==="eaten"&&e<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-e),1,Math.max(.01,1.7-e*.5)),n.res==="eaten"){if(_i(n,"ftt",!0)){let m=KS();m.position.set(n.x,0,n.z),m.rotation.y=o.yaw,ae.add(m),n.extra.push(m),n.y0=o.yaw}e<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(e*9),o.spin=-.28*Ze(e*3)+.2*Math.sin(e*11),o.scared=1,o.pose(i,s),bo(n,s,30)&&(Je(o.x+on()*.2,o.y+.1,o.z+on()*.2,on()*.5,0,on()*.5,.13,.8,Vd,11),Math.random()<.16&&Qh(o.x+on()*.4,o.z+on()*.4,.22+Math.random()*.35))):_i(n,"gone",!0)&&(o.show(!1),ss("RIP!",o.x,o.y+1.6,o.z,2.4),So(o.x,o.y+.6,o.z,34,.7),wo(o.x,o.y+.7,o.z,20),Fd(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return e>2.6}];function D1(n,t){iw.forEach(e=>e.tick(n,t)),To=To.filter(e=>(e.t+=t,e.hit===null&&(e.k.dead||(e.x=e.k.x,e.z=e.k.z),e.t>jh+1.4)||rw[e.kind](e,e.t,e.hit===null?-1:e.t-e.hit,n,t)?(Gd(e),!1):!0)),tl.forEach(e=>{e.t>1||(e.t+=t*6,e.scale.setScalar(e.s*Math.min(1,e.t)*(1+.15*Math.sin(Math.min(1,e.t)*Math.PI))))}),tu=tu.filter(e=>{if(e.t+=t,e.t>1.05)return ae.remove(e),!1;let i=Math.min(1,e.t*9);return e.scale.setScalar(Math.max(.01,e.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-e.t)*7))),e.position.y+=t*.35,!0}),kd=kd.filter(e=>{if(e.t+=t,e.t>2.6)return ae.remove(e),!1;if(e.v){let[i,,s]=e.v;e.v[1]-=13*t,e.position.x+=i*t,e.position.y+=e.v[1]*t,e.position.z+=s*t,e.rotation.x+=e.r[0]*t,e.rotation.z+=e.r[1]*t,e.position.y<.06&&Math.hypot(e.position.x,e.position.z)<Za(e.position.x,e.position.z)&&(e.position.y=.06,e.v[1]<-2.5?e.v=[i*.5,-e.v[1]*.35,s*.5]:(e.v=null,e.rotation.x=Math.PI/2))}return e.scale.setScalar(Math.min(1,(2.6-e.t)*4)),!0})}var Mi=(n,t={})=>new Gt({color:n,roughness:.68,...t}),pr=Mi("#e2452f"),Ni=Mi("#eef3f5"),os=Mi("#2b3a44",{roughness:.5}),iu=Mi("#f2b61f"),U1=Mi("#f4f9fc",{roughness:.92}),el=Mi("#9aa9b3",{metalness:.55,roughness:.35}),su=Mi("#a8743f"),ru=Mi("#2f7df0"),N1=Mi("#1fb574"),ou=Mi("#f27a2c"),Eo=n=>new Gt({color:n,emissive:n,emissiveIntensity:1.3,roughness:.4}),Yd=new nt("#8e9ba3"),O3=new nt("#ffd36b"),ow=2.85,F1=4.15,aw=7.7,mr=n=>Math.PI/2-n*Math.PI/3,Zd=(n,t=ow)=>{let e=mr(n);return[Math.cos(e)*t,Math.sin(e)*t]};function kt(n,t,e=0,i=0,s=0,r){let o=new ee(n,t);return o.position.set(e,i,s),o.castShadow=o.receiveShadow=!0,(r||null)?.add(o),o}var De=(n,t,e)=>new We(n,t,e),Mn=(n,t,e,i=14)=>new Pt(n,t,e,i),lw=[function(t){let e=kt(new mt(1.15,28,14,0,Math.PI*2,0,Math.PI/2),U1,0,0,0,t);for(let a=1;a<4;a++)kt(new Zt(1.15*Math.cos(a*.38),.018,6,40),Mi("#d6e6ee"),0,1.15*Math.sin(a*.38),0,t).rotation.x=Math.PI/2;kt(Mn(.46,.46,.9,18),U1,0,.02,.95,t).rotation.x=Math.PI/2,kt(new $s(.3,16),os,0,.16,1.405,t);let i=kt(Mn(.035,.04,2.6),el,-.95,1.3,.2,t),s=new se;s.position.set(-.95,2.35,.2),t.add(s);let r=kt(new ln(.75,.48,8,1),new Gt({color:"#f2b61f",side:Pe,roughness:.8}),.38,0,0,s),o=Eo("#ffd36b");return kt(new mt(.11,12,8),o,0,1.17,0,t),{glow:o,tick(a,c){let l=r.geometry.attributes.position;for(let h=0;h<l.count;h++){let f=l.getX(h);l.setZ(h,Math.sin(a*(4+c*8)+f*6)*.07*(f+.38))}l.needsUpdate=!0,s.rotation.y=Math.sin(a*.7)*.3+c*a*6},top:[0,1.3,0]}},function(t){kt(De(1.7,1.1,1.3),pr,0,.55,0,t),kt(De(1.86,.12,1.46),Ni,0,1.16,0,t),kt(De(.42,.72,.04),os,-.3,.36,.66,t);let e=Eo("#ffd36b");kt(De(.42,.28,.04),e,.42,.72,.66,t),kt(Mn(.12,.15,.75),os,-.5,1.55,-.25,t);let i=new se;i.position.set(1.05,0,-.55),t.add(i),kt(Mn(.045,.06,2.5),el,0,1.25,0,i);let s=new se;s.position.set(0,2.5,.08),i.add(s),kt(new mt(.08,10,8),Ni,0,0,0,s);for(let a=0;a<3;a++){let c=kt(De(.09,.8,.03),Ni,0,.4,0),l=new se;l.rotation.z=a*2.094,l.add(c),s.add(l)}let r=0,o=0;return{glow:e,tick(a,c,l){if(o+=l*(2+c*14),s.rotation.z=o,(r-=l)<0){r=c>.1?.05:.35;let h=t.localToWorld(new L(-.5,1.95,-.25));ae.worldToLocal(h),Je(h.x,h.y,h.z,(Math.random()-.5)*.4,1+c*2,(Math.random()-.5)*.4,.16+c*.1,1.4,c>.1?cw:Yd,-.6)}},top:[0,1.25,0]}},function(t){kt(De(1.1,.85,1),Ni,0,.42,0,t),kt(De(1.12,.14,1.02),pr,0,.62,0,t),kt(De(.36,.6,.04),os,0,.3,.51,t);let e=new se;e.position.set(0,.85,-.15),t.add(e);for(let[c,l]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){let h=kt(Mn(.025,.03,3.1,6),pr,c*.55,1.55,l*.55,e);h.rotation.z=-c*.1,h.rotation.x=l*.1}for(let c=.3;c<3;c+=.42)kt(De(.34-c*.07,.035,.34-c*.07),Ni,0,c,0,e);let i=Eo("#ff4b3a");kt(new mt(.09,10,8),i,0,3.15,0,e);let s=new se;s.position.set(0,2,.18),e.add(s),kt(new mt(.5,18,8,0,Math.PI*2,0,.9),new Gt({color:"#eef3f5",side:Pe,roughness:.5}),0,-.38,0,s).rotation.x=0,s.rotation.x=1.1,kt(Mn(.02,.02,.5,6),el,0,.1,0,s);let r=[],o=new _e({color:"#7fe0ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let c=0;c<3;c++){let l=new ee(new Zt(.3,.03,6,30),o.clone());l.position.set(0,3.15,0),l.rotation.x=Math.PI/2,e.add(l),r.push(l)}let a=1.1;return{glow:i,tick(c,l,h,f){i.emissiveIntensity=(Math.sin(c*4)>0?1.6:.2)+l*3,s.rotation.y+=((f.aim||0)-s.rotation.y)*Math.min(1,h*3),r.forEach((p,d)=>{let y=l*3-d*.25,m=Math.max(0,Math.min(1,1-y));p.scale.setScalar(1+(1-m)*5),p.material.opacity=l>0&&y>0&&y<1?.8*m:0})},top:[0,4,-.15]}},function(t){kt(De(2,1.2,.12),su,0,.6,-.6,t),kt(De(.12,1.2,1.2),su,-.95,.6,0,t),kt(De(.12,1.2,1.2),su,.95,.6,0,t);let e=kt(De(2.2,.1,1.5),ru,0,1.28,0,t);e.rotation.x=.12;let i=[pr,ru,iu,N1],s=De(.36,.36,.36);[[-.55,.18,-.25,0],[-.15,.18,-.25,1],[-.35,.54,-.25,2],[.45,.18,.1,3],[.45,.54,.1,0]].forEach(([l,h,f,p])=>kt(s,i[p],l,h,f,t).rotation.y=l*7%.4);for(let l of[.1,.3])kt(Mn(.14,.14,.34),ou,l,.17,.35,t);let r=new se;r.position.set(1.25,0,.5),t.add(r),kt(Mn(.06,.08,1.9),iu,0,.95,0,r);let o=new se;o.position.y=1.85,r.add(o),kt(De(1.2,.09,.09),iu,-.45,0,0,o),kt(Mn(.008,.008,.5,4),os,-.95,-.25,0,o);let a=kt(s,pr,-.95,-.62,0,o),c=Eo("#ffd36b");return kt(De(.5,.08,.08),c,0,1.18,.55,t),{glow:c,tick(l,h,f,p){o.rotation.y+=((p.swing||0)-o.rotation.y)*Math.min(1,f*2.5),a.position.y=-.62+Math.sin(l*1.3)*.03},top:[0,1.4,0]}},function(t){let e=new se;e.position.y=.55,t.add(e),kt(De(2.1,.85,1),pr,0,.42,0,e),kt(De(2.12,.1,1.02),Ni,0,.62,0,e),kt(De(2.16,.08,1.06),Ni,0,.88,0,e);for(let[r,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])kt(Mn(.05,.05,.55,6),os,r,-.27,o,e);let i=Eo("#ffd36b");for(let r of[-.6,0,.6])kt(De(.32,.26,.04),i,r,.36,.51,e);kt(De(.34,.65,.04),os,.85,.3,.51,e);for(let r=0;r<3;r++)kt(De(.4,.06,.16),el,.85,-.1-r*.15,.62+r*.13,e);kt(Mn(.02,.02,.8,5),el,-.8,1.3,-.2,e);let s=0;return{glow:i,tick(r,o,a){if((s-=a)<0){s=.5;let c=t.localToWorld(new L(.5,1.5,-.3));ae.worldToLocal(c),Je(c.x,c.y,c.z,0,.6,0,.1,1.2,Yd,-.4)}},top:[0,1.5,0]}},function(t){let e=new ai(1.05,1),i=kt(e,new Gt({color:"#f4f8fa",flatShading:!0,roughness:.5}),0,.05,0,t);i.scale.y=.92,kt(Mn(1,1.02,.22,24),ru,0,.11,0,t),kt(De(.4,.62,.3),Ni,0,.31,.92,t),kt(De(.28,.5,.04),os,0,.27,1.08,t);let s=Eo("#8fe8ff");kt(new mt(.16,10,8),s,0,1.05,0,t);let r=new se;t.add(r),kt(new mt(.32,16,12),Ni,0,0,0,r),kt(De(.12,.1,.12),ou,0,-.42,0,r);let o=kt(Mn(.006,.006,1,4),os,0,0,0,t);return{glow:s,tick(a,c,l,h){h.fly=h.fly?h.fly+l:0;let f=h.fly?h.fly*h.fly*1.4:0;r.position.set(1.15+Math.sin(a*.8)*.06,2.3+Math.sin(a*1.1)*.08+f,-.2),o.visible=!h.fly,o.position.set(1.15,1.15+.58,-.2),o.scale.y=1.15,h.fly>7&&(h.fly=0)},top:[0,1.2,0]}}],cw=new nt("#4d5961"),Ui=null,as=[];function B1(){if(Ui)return;Ui=new se,ae.add(Ui);for(let o=0;o<6;o++){let a=new se,[c,l]=Zd(o),h=mr(o);a.position.set(c,0,l),a.rotation.y=Math.atan2(Math.cos(h),Math.sin(h)),Ui.add(a);let f=new se;a.add(f);let p=lw[o](f);as.push({g:a,inner:f,...p,pulse:0,shake:0,s:0,on:!1})}let n=new se;Ui.add(n),kt(Mn(.05,.06,1.6,8),su,0,.8,0,n);for(let o=0;o<6;o++){let a=mr(o),c=kt(De(.55,.13,.04),[pr,Ni,iu,ru,ou,N1][o],.3,1.45-o*.17,0),l=new se;l.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))-Math.PI/2,l.add(c),n.add(l)}let t=as[2],e=t.g.localToWorld(new L(0,3.9,-.15));Ui.worldToLocal(e);let i=new $r({color:"#2b3a44"}),s=new mt(.045,8,6),r=["#ff5a4a","#ffd36b","#7fe0ff","#9dff8a"].map(o=>new _e({color:o,toneMapped:!1}));for(let o of[0,1,3,4,5]){let a=as[o].g.localToWorld(new L(...as[o].top));Ui.worldToLocal(a);let c=[];for(let l=0;l<=12;l++){let h=l/12,f=e.clone().lerp(a,h);if(f.y-=Math.sin(h*Math.PI)*.55,c.push(f),l&&l<12){let p=new ee(s,r[l%4]);p.position.copy(f),p.position.y-=.05,Ui.add(p)}}Ui.add(new ca(new de().setFromPoints(c),i))}for(let[o,a]of[[1.2,-1.3],[1.45,-1.1],[-1.6,1]])kt(Mn(.17,.17,.42),ou,o,.21,a,Ui)}function O1(n){as.forEach((t,e)=>{t.on=e<n,t.glow.emissiveIntensity=t.on?1.3:.12})}function $d(n,t){let e=as[n];if(!e)return;let i=e.g.position;if(t)e.pulse=1,e.s=1,Oh(i.x,1.6,i.z,10,2.2),n===3&&(e.swing=(e.swing||0)+Math.PI/2),n===2&&(e.aim=(Math.random()-.5)*2);else{e.shake=1;for(let s=0;s<12;s++)Je(i.x+(Math.random()-.5),1.2,i.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,.2,.9,Yd,1)}}function z1(){let n=as[5];n&&!n.fly&&(n.fly=.001)}function Jd(){as.forEach((n,t)=>{n.pulse=1,n.s=1.4;let e=n.g.position;Oh(e.x,2,e.z,16,3)})}function k1(n,t){for(let e of as){e.pulse=Math.max(0,e.pulse-t*2.2),e.shake=Math.max(0,e.shake-t*2.5),e.s=Math.max(0,e.s-t*.7);let i=Math.sin(e.pulse*Math.PI*2.5)*e.pulse;e.inner.scale.set(1+i*.07,1-i*.09,1+i*.07),e.inner.rotation.z=Math.sin(n*40)*.05*e.shake,e.tick(n,e.s,t,e)}}var nl=-1,hw=["day","dusk","night"],uw=n=>4.75+Math.max(0,n)*.295;function il(n,t=1){let e=uw(n),i=hw[(t-1)%3];if(nl<0||Math.abs(e-nl)>.01){let s=nl>0&&e<nl;bg(0,aw,e,s),s&&(yt.shake=Math.max(yt.shake,.25),yt.dv-=.6),nl=e}Fh(i)}async function G1(){for(let n of["night","dusk","day"])Fh(n),await Nh}var V1=[["Herring","Krill","Squid","Cod"],["Low","Mid","High","Max"],["Slush","Snow","Ice","Berg"],["Beta","Live","Viral","Legend"],["Calm","Breezy","Gusty","Gale"],["Nap","Snack","Work","Party"]],H1=["N","NE","E","SE","S","SW","W","NW"],W1=[["red","#e8413c"],["blue","#2f7df0"],["yellow","#f2b61f"],["green","#1fb574"]],Kd=["88.5","92.1","97.3","101.9","104.7"],Ao={knob:{t:"pick"},compass:{t:"pick"},crates:{t:"pick"},tuner:{t:"pick"},lever:{t:"lev",max:5},scale:{t:"lev",max:6},thermo:{t:"lev",max:6},toggle:{t:"tog"},button:{t:"tap",need:1},morse:{t:"tap",need:3},hold:{t:"tap",need:1},crank:{t:"tap",need:2}},au=n=>Ao[n.k].t,X1=n=>Ao[n.k].need||0,q1=n=>n.k==="knob"?4:n.k==="compass"?8:n.k==="crates"?4:n.k==="tuner"?5:Ao[n.k].t==="lev"?Ao[n.k].max+1:2,fw=["Press","Smash","Bonk","Slap"];function jd(n,t){switch(n.k){case"knob":return`Turn ${n.n} to ${V1[n.o][t]}`;case"compass":return`Aim ${n.n} ${H1[t]}`;case"crates":return`Load the ${W1[t][0]} crate on ${n.n}`;case"tuner":return`Tune ${n.n} to ${Kd[t]}`;case"lever":return`Set ${n.n} to ${t}`;case"scale":return`Weigh ${t} fish on ${n.n}`;case"thermo":return`Set ${n.n} to ${t>3?"+":""}${t-3}\xB0`;case"toggle":return`Switch ${n.n} ${t?"ON":"OFF"}`;case"button":return`${fw[t%4]} ${n.n}`;case"morse":return`Tap ${n.n} three times`;case"hold":return`Hold down ${n.n}`;case"crank":return`Crank ${n.n} twice`}}var dw=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),pw='<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="#2f7df0"/><path d="M17 7l5-4v8z" fill="#2f7df0"/><circle cx="6" cy="6" r="1.2" fill="#fff"/></svg>';function mw(n){let t=n.i,e="";switch(n.k){case"knob":e=`<div class="knob"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="31" fill="#0b2b3c"/><circle cx="50" cy="50" r="31" fill="#3b5b6b"/><circle cx="50" cy="50" r="24" fill="#5a7c8c"/><g class="kp"><rect x="46.5" y="20" width="7" height="24" rx="3.5" fill="#ffc51f"/></g></svg>${V1[n.o].map((i,s)=>`<button class="kl k${s}" data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div>`;break;case"compass":e=`<div class="comp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#dfe9ee"/><g class="dp"><path d="M50 30 L60 52 L50 47 L40 52Z" fill="#e5341f"/><circle cx="50" cy="56" r="6" fill="#0b2b3c"/></g></svg>${H1.map((i,s)=>{let r=s*Math.PI/4;return`<button class="cd" style="left:${50+Math.sin(r)*39}%;top:${50-Math.cos(r)*39}%" data-pick="${t}" data-v="${s}">${i}</button>`}).join("")}</div>`;break;case"crates":e=`<div class="crates">${W1.map(([i,s],r)=>`<button class="crate" style="--c:${s}" data-pick="${t}" data-v="${r}"><i></i><span>${i}</span></button>`).join("")}</div>`;break;case"tuner":e=`<div class="tuner"><div class="scope"><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path class="wave" fill="none" stroke="#7fe0ff" stroke-width="2.5"/></svg><b class="fq">88.5</b></div><div class="presets">${Kd.map((i,s)=>`<button data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div></div>`;break;case"lever":e=`<div class="lever" data-lev="${t}" data-max="5"><div class="slot">${[0,1,2,3,4,5].map(i=>`<span style="left:${i*20}%">${i}</span>`).join("")}</div><div class="hdl"></div></div>`;break;case"scale":e=`<div class="scale"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u2212</button><div class="pan"><div class="fishes"></div><i></i></div><button class="st" data-step="${t}" data-d="1" data-max="6">+</button></div>`;break;case"thermo":e=`<div class="thermo"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u25BC</button><div class="tube"><i></i><b>0\xB0</b></div><button class="st" data-step="${t}" data-d="1" data-max="6">\u25B2</button></div>`;break;case"toggle":e=`<button class="tog" data-tog="${t}"><span>OFF</span><i></i></button>`;break;case"button":e=`<button class="push" data-tap="${t}"><span>PUSH</span></button>`;break;case"morse":e=`<div class="morse"><button class="key" data-tap="${t}" data-morse="1"><i></i></button><div class="dots"></div></div>`;break;case"hold":e=`<button class="hold" data-hold="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#dfe9ee" stroke-width="9"/><circle class="ring" cx="50" cy="50" r="42" fill="none" stroke="#1fb574" stroke-width="9" stroke-dasharray="264" stroke-dashoffset="264" transform="rotate(-90 50 50)"/><path d="M42 30h16v26l-5 5v12h-6V61l-5-5z" fill="#0b2b3c"/></svg><span>HOLD</span></button>`;break;case"crank":e=`<div class="crank" data-crank="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#5a7c8c"/><circle cx="50" cy="50" r="30" fill="#3b5b6b"/><g class="arm"><rect x="46" y="14" width="8" height="38" rx="4" fill="#dfe9ee"/><circle cx="50" cy="16" r="10" fill="#e5341f"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg><div class="cdots"><i></i><i></i></div></div>`;break}return`<div class="ctl" data-k="${n.k}" data-c="${t}"><label>${dw(n.n)}</label>${e}</div>`}function Y1(n){return`<div class="stn">${n.c.map(mw).join("")}</div>`}function Qd(n,t,e,i){for(let s of t.c){let r=n.querySelector(`.ctl[data-c="${s.i}"]`);if(!r)continue;let o=+(e.c[s.i]||0);if(r.classList.toggle("stolen",s.i===i),r.querySelector("label").textContent=s.i===i?"??? a skua took the label":s.n,r.querySelectorAll("[data-pick]").forEach(a=>a.classList.toggle("on",+a.dataset.v===o)),s.k==="knob"&&(r.querySelector(".kp").style.transform=`rotate(${[-45,45,135,225][o]}deg)`),s.k==="compass"&&(r.querySelector(".dp").style.transform=`rotate(${o*45}deg)`),s.k==="tuner"){let a=2+o*1.6,c="M0 20";for(let l=0;l<=200;l+=4)c+=` L${l} ${20+Math.sin(l/200*a*6.283)*14}`;r.querySelector(".wave").setAttribute("d",c),r.querySelector(".fq").textContent=Kd[o]+" MHz"}if(s.k==="lever"&&(r.querySelector(".hdl").style.left=`${o*20}%`),s.k==="scale"&&(r.querySelector(".fishes").innerHTML=Array.from({length:o},()=>pw).join("")||"<em>empty</em>"),s.k==="thermo"&&(r.querySelector(".tube i").style.height=`${8+o/6*84}%`,r.querySelector(".tube b").textContent=`${o>3?"+":""}${o-3}\xB0`),s.k==="toggle"){let a=r.querySelector(".tog");a.classList.toggle("on",!!o),a.firstChild.textContent=o?"ON":"OFF"}}}function Z1(n,t,e){let i=null,s=null,r=(f,p)=>{t.c[f]=p,e("set",f)},o=(f,p=1)=>{t.t[f]=(t.t[f]||0)+p,e("tap",f)};n.addEventListener("pointerdown",f=>{let p=f.target.closest("[data-pick],[data-step],[data-tog],[data-tap],[data-hold],[data-lev],[data-crank]");if(!p)return;f.preventDefault();let d=p.dataset;if(d.pick)r(d.pick,+d.v);else if(d.step)r(d.step,Math.max(0,Math.min(+d.max,(+t.c[d.step]||0)+ +d.d)));else if(d.tog)r(d.tog,t.c[d.tog]?0:1);else if(d.tap){if(o(d.tap),d.morse){let y=p.parentNode.querySelector(".dots");for(y.insertAdjacentHTML("beforeend","<i></i>");y.children.length>6;)y.firstChild.remove()}p.classList.remove("hit"),p.offsetWidth,p.classList.add("hit")}else if(d.hold){p.classList.add("down");let y=p.querySelector(".ring"),m=performance.now();i={b:p,id:d.hold};let g=()=>{if(!i||i.b!==p)return;let u=Math.min(1,(performance.now()-m)/1100);if(y.style.strokeDashoffset=264*(1-u),u>=1){o(d.hold),a(),p.classList.add("hit");return}requestAnimationFrame(g)};e("hold",d.hold),g()}else if(d.lev)p.setPointerCapture(f.pointerId),s={k:"lev",b:p,id:d.lev,max:+d.max},c(f);else if(d.crank){p.setPointerCapture(f.pointerId);let y=p.getBoundingClientRect();s={k:"crank",b:p,id:d.crank,cx:y.left+y.width/2,cy:y.top+y.height/2,a:null,sum:0},l(f)}});let a=()=>{if(i){i.b.classList.remove("down");let f=i.b.querySelector(".ring");f.style.strokeDashoffset=264,i=null}},c=f=>{let p=s.b.querySelector(".slot").getBoundingClientRect(),d=(f.clientX-p.left)/p.width,y=Math.max(0,Math.min(s.max,Math.round(d*s.max)));y!==+(t.c[s.id]||0)&&r(s.id,y)},l=f=>{let p=Math.atan2(f.clientX-s.cx,-(f.clientY-s.cy));if(s.a!==null){let d=p-s.a;if(d>Math.PI&&(d-=6.283),d<-Math.PI&&(d+=6.283),s.sum+=d,s.b.rot=(s.b.rot||0)+d,s.b.querySelector(".arm").style.transform=`rotate(${s.b.rot}rad)`,Math.floor(Math.abs(s.sum)/6.283)>=1){s.sum=0,o(s.id);let m=s.b.querySelectorAll(".cdots i"),g=s.b.n=((s.b.n||0)+1)%3;m.forEach((u,_)=>u.classList.toggle("on",_<g))}else e("crank",s.id)}s.a=p};n.addEventListener("pointermove",f=>{s&&(s.k==="lev"?c(f):l(f))});let h=()=>{s=null,a()};n.addEventListener("pointerup",h),n.addEventListener("pointercancel",h),n.addEventListener("pointerleave",f=>{i&&f.target===n&&a()})}var at=n=>document.querySelector(n),gw=n=>[...document.querySelectorAll(n)],xw=n=>Array.from({length:n},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),Bi=n=>n[Math.random()*n.length|0],rl=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n},gr=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),yr=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},le=sessionStorage.getItem("cc-pid");le||(le=xw(10),sessionStorage.setItem("cc-pid",le));var Lo=()=>(yr("lf-nick")||"Penguin").slice(0,12),Ls=(n,t,e)=>n.some(i=>i[0]===t)?t:e,ol=(()=>{let n={};try{n=sd(JSON.parse(yr("lf-fit")))||{}}catch{}return{h:Ls(td,n.h,"none"),p:Ls(ed,n.p,"solid"),x:Ls(id,n.x,"none"),e:Ls(nd,n.e,"none")}})(),Oi=[{n:"Director",b:"Command Igloo",c:"#f2b61f",st:["Throne","Signal Deck","Launch Pad"],k:["knob","compass","hold","button","lever","toggle"],w:["Vision Beam","Board Bell","Pivot Lever","Crown Polish","Mission Gong","Speech Mic","Flag Hoist","Investor Wave","Throne Warmer","Synergy Scepter","Season Drum","Founder Flag","Launch Key","Royal Fan"]},{n:"Engineer",b:"Generator Shed",c:"#e8413c",st:["Boiler","Fuse Box","Pipe Works"],k:["lever","toggle","crank","knob","button","thermo"],w:["Fish Cannon","Snow Compiler","Krill Throttle","Bug Net","Deploy Sled","Frost Firewall","Beak Bot","Debug Flipper","Robo Waddle","Cache Freezer","Boiler Valve","Turbine Brake","Fuse Twelve","Pipe Wrench"]},{n:"Comms",b:"Radio Mast",c:"#2f7df0",st:["Radio Desk","Dish Roof","Telegraph"],k:["tuner","compass","morse","toggle","knob","button"],w:["Radio Dial","Satellite Dish","Hype Horn","Morse Key","Billboard Glow","Viral Waddle","Snowstagram Filter","Slogan Mixer","Ad Blimp","Meme Machine","Jingle Organ","Static Scrubber","Signal Booster","Echo Chamber"]},{n:"Fish Keeper",b:"Fish Depot",c:"#1fb574",st:["Weigh Station","Loading Dock","Vault"],k:["scale","crates","knob","lever","button","toggle"],w:["Fish Vault","Krill Futures","Herring Hedge","Burn Valve","Cod Coupons","Tax Glacier","Runway Ruler","Salmon Shares","Coin Flipper","Audit Lamp","Budget Blender","Profit Pump","Fish Scale","Crate Crane"]},{n:"People & Ops",b:"Bunkhouse",c:"#f27a2c",st:["Bunk Room","Mess Hall","Heater Room"],k:["thermo","toggle","knob","button","crates","lever"],w:["Huddle Heater","Nap Schedule","Snack Chute","Hiring Slide","Morale Mittens","Igloo Wi-Fi","Fish Pizza Oven","Waddle Desk","Culture Kazoo","Molting Leave","Badge Printer","Cocoa Glacier","Bunk Bell","Sock Dryer"]},{n:"Scientist",b:"Lab Dome",c:"#b25be8",st:["Microscope","Core Drill","Sample Lab"],k:["lever","crank","toggle","tuner","hold","knob"],w:["Microscope Focus","Ice Core Drill","Sample Mixer","Krill Counter","Aurora Lamp","Balloon Winch","Petri Fridge","Plankton Zoom","Gizmo Lever","Data Igloo","Spectro Dial","Lab Goggles","Beaker Bubbler","Tide Gauge"]}],yw=["Launch the weather balloon","Send the supply signal","Fire up the aurora lamp","Ship the fish export","Survive the board meeting","Pitch the walrus investors","Restart the big generator","Beam the quarterly report"],sp=n=>"\u{1F41F}"+(n>=1e12?(n/1e12).toFixed(1)+"T":n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?Math.round(n/1e3)+"K":Math.round(n)),Co,tn=(n,t=.09,e="square",i=.05)=>{try{Co||=new(window.AudioContext||window.webkitAudioContext);let s=Co.createOscillator(),r=Co.createGain();s.type=e,s.frequency.value=n,r.gain.value=i,r.gain.exponentialRampToValueAtTime(1e-4,Co.currentTime+t),s.connect(r).connect(Co.destination),s.start(),s.stop(Co.currentTime+t)}catch{}},Ds=n=>{try{navigator.vibrate?.(n)}catch{}},$1=new Proxy({},{get:(n,t)=>t==="beast"?()=>{tn(90,.5,"sawtooth",.08)}:()=>{}}),ls=null,Be=!1,P=null,sx=0,tp=0,vn={c:{},t:{},h:0,l:0},zi=()=>P&&P.host===le;function Us(){hi.publish({pid:le,nick:Lo(),fit:ol,code:Be?null:ls,in:vn,g:zi()&&!Be?P:null})}var rp=()=>hi.peers().filter(n=>n.code===ls),_w={c:{},t:{},h:0,l:0};function cs(n){return n===le?vn:hi.peers().find(e=>e.pid===n)?.in||_w}var Mw=()=>Date.now()+sx,op=n=>(P.P[n]||[]).flatMap(t=>t.c),vw=(n,t)=>op(n).find(e=>e.i===t);function rx(){P={host:le,ph:"lobby",pl:[],q:0,run:10,prog:0,tgt:0,ok:0,miss:0,val:0,P:{},I:{},M:null,E:null,nev:0,nmis:0,lead:null,fx:{},now:Date.now()}}var lu=(n,t,e={})=>({id:n,n:String(t||"Penguin").slice(0,12),h:Ls(td,e.h,"none"),p:Ls(ed,e.p,"solid"),x:Ls(id,e.x,"none"),e:Ls(nd,sd(e).e,"none")});function bw(n){let t={};return P.pl.forEach((e,i)=>{let s=Oi[e.r],r=Be?rl(Object.keys(Ao)).slice(0,6):rl(s.k),o=rl(Be?Oi.flatMap(c=>c.w):s.w),a=Be?rl(Oi.flatMap(c=>c.st)).slice(0,3):s.st;t[e.id]=a.map((c,l)=>({n:c,c:[0,1].map(h=>{let f=r[l*2+h];return{i:`${n}${i}${l}${h}`,n:o[l*2+h],k:f,...f==="knob"?{o:Math.random()*6|0}:{}}})}))}),t}function uu(n){let t=P.pl.length,e=Date.now();P.q=n,P.prog=0,P.ph="play",P.I={},P.E=null,P.M=null,P.fx={},P.tgt=Be?8+n*3:6+t*5+n*3,P.lead=Be?le:P.pl[(n-1)%t].id,P.P=bw(n),P.nev=e+(n>=2?13e3+Math.random()*8e3:1e13),P.nmis=e+(Be||t<2?1e13:9e3),P.pl.forEach((i,s)=>xr(i.id,e+3e3+s*700))}var Sw=()=>Math.max(5e3,12500-P.q*900),ww=(n,t)=>+(cs(n).c[t.i]||0);function Tw(){let n=new Set(Object.values(P.I).filter(Boolean).map(t=>t.c));return P.M?.reqs.forEach(t=>n.add(t.c)),n}function ox(n){let t=Tw(),e=[];for(let i of P.pl)for(let s of op(i.id))!t.has(s.i)&&n(i.id,s)&&e.push([i.id,s]);return e}function ax(n,t){let e=ww(n,t),i=au(t);if(i==="tap")return Math.random()*4|0;if(i==="tog")return e?0:1;let s;do s=Math.random()*q1(t)|0;while(s===e);return s}function xr(n,t=Date.now()){if(P.M&&P.M.lead===n){P.I[n]=null;return}let e=ox(()=>!0);if(!e.length){P.I[n]=null;return}let i=e.filter(([l])=>l!==n),s=e.filter(([l])=>l===n),[r,o]=i.length&&(Math.random()<.8||!s.length)?Bi(i):Bi(s),a=ax(r,o),c=Sw();P.I[n]={c:o.i,o:r,v:a,b:+(cs(r).t[o.i]||0),n:X1(o),x:jd(o,a),s:t,e:t+c,d:c}}var J1=(n,t,e,i,s)=>{let r=vw(n,t);if(!r)return!1;let o=cs(n);return au(r)==="tap"?+(o.t[t]||0)-i>=s:+(o.c[t]||0)===e};function Ew(n){P.pl=P.pl.filter(t=>t.id!==n),delete P.P[n],delete P.I[n];for(let t in P.I)P.I[t]&&P.I[t].o===n&&xr(t);P.M&&(P.M.lead===n||P.M.reqs.some(t=>t.o===n))&&(P.M=null),P.lead===n&&P.pl.length&&(P.lead=P.pl[0].id),P.pl.length||(P.ph="over")}function Aw(n){let t=P.lead,e=P.pl.length,i=ox((o,a)=>(o!==t||e<2)&&au(a)!=="tap"),s=[];for(let[o,a]of rl(i)){if(s.length>=(e>3?3:2))break;if(s.some(l=>l.o===o)&&i.some(([l])=>!s.some(h=>h.o===l)))continue;let c=ax(o,a);s.push({c:a.i,o,v:c,x:jd(a,c),r:P.pl.findIndex(l=>l.id===o),d:0})}if(s.length<2){P.nmis=n+5e3;return}let r=Math.max(16e3,26e3-P.q*900);P.M={lead:t,m:Bi(yw),reqs:s,s:n,e:n+r,d:r},P.I[t]=null,P.nmis=n+1e13}function Cw(){let n=Date.now(),t=P.pl.map(r=>r.id),e=["seal","blizzard","crack","skua"];P.q>=3&&t.length>1&&e.push("orca","orca");let i=Bi(e),s=Bi(t);if(i==="orca"||i==="seal"){let r=i==="orca"?6500:7e3;P.E={k:i,e:n+r,t:s,b:Object.fromEntries(t.map(o=>[o,i==="orca"?cs(o).h:cs(o).l]))};for(let o in P.I)P.I[o]&&(P.I[o].e+=r);P.M&&(P.M.e+=r)}else if(i==="skua"){let r=Bi(op(s));P.E={k:i,e:n+12e3,t:s,c:r?.i}}else P.E={k:i,e:n+(i==="blizzard"?14e3:11e3),t:s};P.nev=n+17e3+Math.random()*12e3-Math.min(6e3,P.q*700)}function Rw(){if(!zi())return;let n=Date.now(),t=!1;if(P.ph==="lobby"){let e=[lu(le,Lo(),ol),...rp().filter(i=>!i.g&&hi.age(i.pid)<15e3).map(i=>lu(i.pid,i.nick,i.fit))].slice(0,6);JSON.stringify(e)!==JSON.stringify(P.pl)&&(P.pl=e,t=!0)}else if(P.ph==="play"){if(!Be)for(let i of[...P.pl])i.id!==le&&hi.age(i.id)>2e4&&(Ew(i.id),t=!0);let e=i=>25e4*P.q*P.q*(1+P.pl.length/3)*i;for(let i of P.pl){let s=P.I[i.id];if(!s){P.M&&P.M.lead===i.id||(xr(i.id),t=!0);continue}n<s.s||(J1(s.o,s.c,s.v,s.b,s.n)?(P.prog++,P.ok++,P.val+=e(1),P.fx[i.id]={k:"ok",t:n,o:s.o},xr(i.id),t=!0):n>s.e&&(P.run--,P.miss++,P.fx[i.id]={k:"miss",t:n,o:s.o},xr(i.id),t=!0))}if(P.M){let i=P.M,s=!0;for(let r of i.reqs){let o=J1(r.o,r.c,r.v)?1:0;o!==r.d&&(r.d=o,t=!0),o||(s=!1)}s?(P.prog+=3,P.ok++,P.val+=e(4),P.fx._={k:"mission",t:n,m:i.m},P.M=null,xr(i.lead,n+800),P.nmis=n+15e3+Math.random()*9e3,t=!0):n>i.e&&(P.run-=2,P.miss++,P.fx._={k:"missionmiss",t:n,m:i.m},P.M=null,xr(i.lead,n+800),P.nmis=n+15e3+Math.random()*9e3,t=!0)}else n>P.nmis&&(Aw(n),t=!0);if(P.E){let i=P.E;if(i.k==="orca"||i.k==="seal"){let s=i.k==="orca"?1:5;P.pl.every(o=>(i.k==="orca"?cs(o.id).h:cs(o.id).l)-(i.b[o.id]??0)>=s)?(P.E=null,P.prog++,P.fx._={k:i.k+"ok",t:n,p:i.t},t=!0):n>i.e&&(P.run-=i.k==="orca"?2:1,P.E=null,P.fx._={k:i.k+"miss",t:n,p:i.t},t=!0)}else n>i.e&&(P.E=null,t=!0)}else n>P.nev&&(Cw(),t=!0);P.run<=0?(P.run=0,P.ph="over",t=!0):P.prog>=P.tgt&&(P.ph="q",P.qe=n+5500,P.run=Math.min(10,P.run+2),P.val*=1.25,P.M=null,P.E=null,t=!0)}else P.ph==="q"&&n>P.qe&&(uu(P.q+1),t=!0);(t||n-P.now>1e3)&&(P.now=n,Be||Us(),_r())}setInterval(Rw,90);hi.onChange(()=>{if(!ls||zi()||Be)return;let n=rp().find(t=>t.g&&t.g.host===t.pid);n&&n.g.now!==tp&&(tp=n.g.now,sx=n.g.now-Date.now(),P=n.g,_r())});var Rn={fx:{},run:10,q:0,ph:"",E:""},cu=!1;function _r(){if(!P)return;for(let i of P.pl){let s=P.fx?.[i.id],r=Rn.fx[i.id];s&&(!r||r.t!==s.t)&&K1(i.id,s)}let n=P.fx?._,t=Rn.fx._;n&&(!t||t.t!==n.t)&&K1(null,n),Rn.fx=JSON.parse(JSON.stringify(P.fx||{})),P.ph!==Rn.ph&&Pw(Rn.ph,P.ph),(P.run!==Rn.run||P.q!==Rn.q)&&(il(P.ph==="lobby"?10:P.run,Math.max(1,P.q)),P.run<Rn.run&&P.ph!=="lobby"&&(tn(110,.4,"sawtooth",.07),Ds(150)),Rn.run=P.run,Rn.q=P.q);let e=P.E?P.E.k+P.E.e:"";e!==Rn.E&&(Iw(P.E),Rn.E=e),fu()}var Io=n=>P?P.pl.findIndex(t=>t.id===n):-1;function K1(n,t){let e=Io(n),i=Io(t.o);if(t.k==="ok")i>=0&&$d(i,!0),In[e]&&In[e].emote(Bi([0,3,5])),i>=0&&In[i]&&i!==e&&In[i].emote(Bi([0,2,4])),n===le&&(tn(880,.08),setTimeout(()=>tn(1320,.1),70),ex("ok"));else if(t.k==="miss")i>=0&&$d(i,!1),In[e]&&In[e].emote(1),n===le&&(tn(160,.25,"sawtooth"),Ds(120),ex("miss"));else if(t.k==="mission"){Jd(),z1(),Rg(0,0,90),In.forEach(s=>s?.emote(Bi([0,3,5]))),Fi(`Mission done: ${t.m}!`),hx(3500);for(let s=0;s<4;s++)setTimeout(()=>tn(523+s*131,.15,"triangle",.07),s*110)}else t.k==="missionmiss"?(Fi(`Mission failed: ${t.m}. The ice cracked`),In.forEach(s=>s?.emote(1)),Ds(250)):t.k==="orcaok"?(nu("miss"),Fi("Huddle held! The orca missed"),tn(660,.1),setTimeout(()=>tn(990,.15),90)):t.k==="orcamiss"?(nu("miss"),ss("CRUNCH!",0,3,0,2.6),Fi("The orca took a bite of the ice!"),Ds(300)):t.k==="sealok"?(Ya(),Fi("The seal slid away"),tn(700,.1)):t.k==="sealmiss"&&(Ya(),Fi("The seal broke the ice"),Ds(200))}function Iw(n){if(vd(n&&n.k==="blizzard"?2:0),!n){Ya(),lp(),at("#panelWrap").classList.remove("flip");return}let t=Io(n.t),e=In[t];if(n.k==="orca"&&e&&(qd(0,e,$1),hx(2600,t)),n.k==="skua"&&e&&(qd(2,e,$1),setTimeout(()=>{P?.E?.k==="skua"&&nu("miss")},2200)),n.k==="seal"&&e){let i=mr(t),s=1.4;Pg([Math.cos(i)*s,Math.sin(i)*s,0]),Lg()}n.k==="crack"&&(yt.shake=.35),n.t===le&&(n.k==="blizzard"&&zw(),n.k==="crack"&&(at("#panelWrap").classList.add("flip"),Fi("Ice crack! Your console flipped. Turn your phone around")),n.k==="skua"&&Fi("A skua stole one of your labels!"))}function Pw(n,t){if(Rn.ph=t,t==="q"){for(let e=0;e<3;e++)setTimeout(()=>tn([523,659,784][e],.15),e*120);Jd(),P.q>=3&&!cu&&!Be&&(cu=!0,yr("lf-wins",String((+yr("lf-wins")||0)+1)),Fi("+1 Pen Island win toward new outfits"))}if(t==="over"){tn(110,.6,"triangle",.08);let e=Math.max(0,P.q-1);yr("cc-best",Math.max(e,+yr("cc-best")||0))}t==="play"&&($n=0,Po="")}var In=[],sl=[];function lx(){let n=P?P.pl:[{id:le,n:Lo(),...ol}];for(let t=0;t<6;t++){let e=n[t],i=In[t];if(e&&(!i||i.who!==e.id+e.h+e.p+e.x+e.e)){i?.dispose();let s=new Jh(t,{h:e.h,p:e.p,x:e.x,e:e.e});s.who=e.id+e.h+e.p+e.x+e.e;let[r,o]=Zd(t,F1);s.x=r,s.z=o,s.yaw=s.face=Math.atan2(r,o),In[t]=s,sl[t]||=Tg(),sl[t].visible=!0,sl[t].position.set(r,.008,o)}else!e&&i&&(i.dispose(),In[t]=null,sl[t]&&(sl[t].visible=!1))}O1(n.length)}var hu=new L(0,9,16),j1=new L(0,.6,0),Ro=new L,cx=0,ep=-1;function hx(n,t=-1){cx=performance.now()+n,ep=t}function Lw(n,t){let e=Io(le),i=P&&P.ph==="play"&&e>=0,s=performance.now()<cx,r,o,a=46;if(i&&!s){let f=mr(e),p=[Math.cos(f),Math.sin(f)];r=[p[0]*11.8+p[1]*2,6.6,p[1]*11.8-p[0]*2],o=[p[0]*2.9,.75,p[1]*2.9],a=46}else if(s&&ep>=0){let f=mr(ep),p=[Math.cos(f),Math.sin(f)];r=[p[0]*9+p[1]*3,5.5,p[1]*9-p[0]*3],o=[p[0]*4,.6,p[1]*4]}else{let f=n*.06+1.1;r=[Math.cos(f)*15.5,9.5,Math.sin(f)*15.5],o=[0,.4,0],a=P?.ph==="play"?48:44}let c=1-Math.exp(-t*2.2);hu.lerp(Ro.set(...r),c),j1.lerp(Ro.set(...o),c),yt.track={p:hu.toArray(),l:j1.toArray(),w:1,fov:a};let l=at("#sheet"),h=l&&!l.hidden?l.offsetHeight:0;yt.pad={t:0,b:h*.92,r:0}}function Dw(){let n=P?P.pl:[],t="";n.forEach((i,s)=>{let r=In[s];if(!r||(Ro.set(r.x,1.78+ae.position.y,r.z).project(qe),Ro.z>1))return;let o=(Ro.x*.5+.5)*innerWidth,a=(-Ro.y*.5+.5)*innerHeight,c=P&&P.ph!=="lobby"&&P.lead===i.id;t+=`<div class="tag${i.id===le?" me":""}${c?" lead":""}" style="--c:${Oi[s].c};transform:translate(${o.toFixed(0)}px,${a.toFixed(0)}px) translate(-50%,-100%)">${c?"<em>Chief</em>":""}${gr(i.n)}<small>${Oi[s].n}</small></div>`});let e=at("#tags");e.innerHTML!==t&&(e.innerHTML=t)}function Ps(n){xu(!!P&&P.ph==="play"),gw(".pane").forEach(t=>t.hidden=t.id!==n),at("#sheet").hidden=!n,at("#title").hidden=n!=="home",at("#hud").hidden=!(P&&(P.ph==="play"||P.ph==="q"))}var Po="",$n=0;function fu(){if(!P)return;let n=P.ph;if(n==="lobby")Ps("lobby"),np();else if(n==="play"){if(Io(le)<0){Ps("lobby"),np(),at("#lobT").textContent="This crew is already playing. Wait for the next round.";return}Ps("play"),Nw()}else n==="q"?(Ps("qscr"),Fw()):n==="over"&&(Ps("over"),Bw());Uw(),Ow()}function Uw(){if(!P||P.ph==="lobby")return;let n=P.pl.find(t=>t.id===P.lead);at("#sL").textContent=`Season ${P.q}`,at("#cL").textContent=n?`Chief: ${n.id===le?"you":n.n}`:"",at("#vL").textContent=sp(P.val),at("#iceB i").style.width=P.run*10+"%",at("#iceB").classList.toggle("low",P.run<=3),at("#prgB i").style.width=Math.min(100,P.prog/Math.max(1,P.tgt)*100)+"%",at("#pL").textContent=`${P.prog}/${P.tgt}`}function np(){at("#cCode").textContent=ls?ls.slice(3):"",at("#crewL").innerHTML=P.pl.map((t,e)=>`<div class="mate" style="--c:${Oi[e].c}"><b>${gr(t.n)}${t.id===le?" (you)":""}</b><small>${Oi[e].n} \xB7 ${Oi[e].b}</small></div>`).join("");let n=P.pl.length;at("#bStart").hidden=!zi(),at("#bStart").disabled=n<2,at("#lobT").textContent=zi()?n<2?"Need at least 2 penguins. Up to 6 can play.":`${n} penguins ready. Same room, sound on!`:"Waiting for the host to start\u2026",at("#netL").textContent=hi.connected()?"Live":"Connecting\u2026"}function Nw(){let n=P.P[le]||[],t=Io(le),e=Be?{n:"Solo founder",b:"Every station",c:"#f2b61f"}:Oi[t];document.documentElement.style.setProperty("--rc",e.c),at("#roleL").innerHTML=`${gr(e.n)} <small>${gr(e.b)}</small>`;let i=n.map(o=>o.c.map(a=>a.i).join()).join("|")+$n;i!==Po&&(Po=i,at("#tabs").innerHTML=n.map((o,a)=>`<button class="${a===$n?"on":""}" data-tab="${a}">${gr(o.n)}</button>`).join(""),at("#panel").innerHTML=n[$n]?Y1(n[$n]):""),n[$n]&&Qd(at("#panel"),n[$n],vn,P.E&&P.E.k==="skua"&&P.E.t===le?P.E.c:null);let s=P.M,r=s&&s.lead===le;at("#mis").hidden=!r,at("#ord").hidden=!!r,at("#heads").hidden=!(s&&!r),r&&(at("#misT").textContent=s.m,at("#misL").innerHTML=s.reqs.map(o=>`<li class="${o.d?"done":""}" style="--c:${Oi[o.r]?.c||"#fff"}"><b>${gr(P.pl[o.r]?.n||"")}</b> ${gr(o.x)}</li>`).join(""))}function Fw(){let n=P.pl[P.q%Math.max(1,P.pl.length)];at("#qT").textContent=`Season ${P.q} done!`,at("#qP").textContent=`The ice grew back a little. ${Be?"":`Next Station Chief: ${n?.id===le?"you":n?.n||""}.`}`,at("#qS").innerHTML=`<div><small>Valuation</small><b>${sp(P.val)}</b></div><div><small>Ice sheet</small><b>${P.run}/10</b></div><div><small>Orders done</small><b>${P.ok}</b></div><div><small>Missed</small><b>${P.miss}</b></div>`}var Q1="";function Bw(){let n=Math.max(0,P.q-1),t=Math.max(n,+yr("cc-best")||0);if(at("#oT").textContent=P.pl.length?"The station sank":"The crew left",at("#oP").textContent=n?`Your crew ran Floe Station for ${n} season${n>1?"s":""}.`:"The station sank in its first season. Shout louder!",at("#oS").innerHTML=`<div><small>Valuation</small><b>${sp(P.val)}</b></div><div><small>Seasons</small><b>${n}</b></div><div><small>Orders done</small><b>${P.ok}</b></div><div><small>Best ever</small><b>${t}</b></div>`,Q1!==P.ok+":"+P.val&&P.pl.length){Q1=P.ok+":"+P.val;let e=10+n*8+Math.min(40,P.ok),i=Sp({game:"crew",won:n>0&&n>=t,friends:P.pl.length>1,fish:e});at("#oF").textContent=[`+${e} fish. You have ${cl()}.`,...i].join(`
`)}at("#bAgain").hidden=!zi()}var tx;function ex(n){let t=at("#ord");t.classList.remove("ok","miss"),t.offsetWidth,t.classList.add(n),clearTimeout(tx),tx=setTimeout(()=>t.classList.remove(n),400)}var nx;function Fi(n){let t=at("#toast");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout(nx),nx=setTimeout(()=>t.classList.remove("on"),2600)}var ux=(n,t)=>{if(n==="set")tn(320+Math.random()*300,.04);else if(n==="tap")tn(440,.06),Ds(12);else if(n==="hold")tn(260,.05,"triangle");else if(n==="crank"){Math.random()<.25&&tn(180+Math.random()*60,.02);return}Be||Us(),P?.P[le]?.[$n]&&Qd(at("#panel"),P.P[le][$n],vn,null)};Z1(at("#panel"),vn,ux);at("#tabs").addEventListener("pointerdown",n=>{let t=n.target.closest("[data-tab]");t&&($n=+t.dataset.tab,tn(600,.03,"triangle"),fu())});{let n=null,t=at("#panel");t.addEventListener("touchstart",e=>{n=e.target.closest("[data-lev],[data-crank],[data-hold]")?null:e.touches[0].clientX},{passive:!0}),t.addEventListener("touchend",e=>{if(n===null||!P?.P[le])return;let i=e.changedTouches[0].clientX-n;if(Math.abs(i)>70){let s=P.P[le].length;$n=($n+(i<0?1:s-1))%s,tn(600,.03,"triangle"),fu()}n=null})}var ap=!1,ip=0;function Ow(){let n=P&&P.ph==="play"?P.E:null;if(at("#orca").hidden=!(n&&n.k==="orca"),n&&n.k==="orca"){let e=cs(le).h-(n.b[le]??0)>=1,i=P.pl.filter(s=>cs(s.id).h-(n.b[s.id]??0)<1).length;at("#hud2").classList.toggle("done",e),at("#hud2").textContent=e?"HUDDLED":"HUDDLE",at("#orcaN").textContent=zi()||Be?`${i} still to huddle`:"Everyone has to tap!"}let t=!!n&&n.k==="seal";t&&at("#seal").hidden&&(at("#seal").hidden=!1,fx()),t||(at("#seal").hidden=!0),document.body.classList.toggle("quake",t)}function fx(){let n=at("#sealB");n.style.left=20+Math.random()*(innerWidth-150)+"px",n.style.top=innerHeight*.45+Math.random()*(innerHeight*.4)+"px"}at("#sealB").addEventListener("pointerdown",n=>{n.preventDefault(),vn.l++,tn(200+vn.l%5*60,.06),Ds(15),fx(),Be||Us()});at("#hud2").addEventListener("pointerdown",n=>{n.preventDefault(),vn.h++,tn(700,.1),Ds(30),Be||Us(),fu()});function zw(){ap=!0,ip=0;let n=at("#frost"),t=Math.min(2,devicePixelRatio||1);n.width=innerWidth*t,n.height=innerHeight*t;let e=n.getContext("2d");e.scale(t,t),e.fillStyle="rgba(240,248,252,.96)",e.fillRect(0,0,innerWidth,innerHeight);for(let i=0;i<260;i++)e.fillStyle=`rgba(255,255,255,${Math.random()*.9})`,e.beginPath(),e.arc(Math.random()*innerWidth,Math.random()*innerHeight,2+Math.random()*9,0,7),e.fill();n.hidden=!1,at("#frostT").hidden=!1}function lp(){ap=!1,at("#frost").hidden=!0,at("#frostT").hidden=!0}{let n=at("#frost"),t,e,i=s=>{if(!ap)return;let r=n.getContext("2d");r.globalCompositeOperation="destination-out",r.lineWidth=70,r.lineCap="round",r.beginPath(),r.moveTo(t??s.clientX,e??s.clientY),r.lineTo(s.clientX,s.clientY),r.stroke(),r.globalCompositeOperation="source-over",ip+=Math.hypot(s.clientX-(t??s.clientX),s.clientY-(e??s.clientY)),t=s.clientX,e=s.clientY,ip>innerWidth*9&&lp()};n.addEventListener("pointerdown",s=>{t=s.clientX,e=s.clientY,i(s)}),n.addEventListener("pointermove",s=>{(s.buttons||s.pointerType==="touch")&&i(s)}),n.addEventListener("pointerup",()=>{t=e=void 0})}var ix=performance.now()/1e3,dx=/[?&]still\b/.test(location.search);function px(){requestAnimationFrame(px);let n=performance.now()/1e3,t=Math.min(.1,n-ix);ix=n,lx(),In.forEach((e,i)=>{e&&(e.look=[hu.x,hu.z],e.pose(n,t))}),dx||(k1(n,t),D1(n,t),Lw(n,t),kh(n,t),Dw()),kw()}function kw(){if(!P||P.ph!=="play")return;let n=Mw();if(P.M&&P.M.lead===le){let r=Math.max(0,(P.M.e-n)/P.M.d);at("#misB i").style.width=r*100+"%";return}let t=P.I[le],e=at("#ordT");if(!t){e.textContent=P.M?"Listen to the Chief!":"Stand by\u2026",at("#tm i").style.width="0",at("#ordS").textContent="";return}if(n<t.s){e.textContent="Get ready\u2026",at("#ordS").textContent="Read your orders out loud",at("#tm i").style.width="100%";return}e.dataset.k!==t.c+t.s&&(e.dataset.k=t.c+t.s,e.textContent=t.x,tn(520,.04,"triangle"));let i=t.o===le?"This one is on your console!":Be?"":"Shout it! Someone else has this control";at("#ordS").textContent!==i&&(at("#ordS").textContent=i);let s=Math.max(0,(t.e-n)/t.d);at("#tm i").style.width=s*100+"%",at("#tm i").classList.toggle("low",s<.3)}var Gw="BCDFGHJKLMNPQRSTVWXZ",mx=()=>{for(let n of["c","t"])vn[n]={};vn.h=vn.l=0};function gx(n){ls="cc-"+n,Be=!1,P=null,tp=0,Po="",cu=!1,mx(),Ps("lobby"),at("#cCode").textContent=n,at("#crewL").innerHTML="",at("#lobT").textContent="Finding the crew\u2026",at("#bStart").hidden=!0,Us()}var Vw=n=>()=>wp(()=>{let t=at("#nick");t&&!t.value&&(t.value=zs("lf-nick")),n()});at("#bNew").onclick=Vw(()=>{let n=Array.from({length:4},()=>Bi([...Gw])).join("");gx(n),rx(),P.pl=[lu(le,Lo(),ol)],Us(),_r()});at("#bJoin").onclick=()=>{let n=at("#inCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(n.length!==4){Fi("Enter the 4-letter crew code");return}gx(n)};at("#inCode").addEventListener("keydown",n=>{n.key==="Enter"&&at("#bJoin").click()});at("#bSolo").onclick=()=>{Be=!0,ls=null,Po="",mx(),rx(),P.pl=[lu(le,Lo(),ol)],P.pl[0].r=0,P.run=10,uu(1),_r()};at("#bStart").onclick=()=>{!zi()||P.pl.length<2||(P.pl.forEach((n,t)=>n.r=t),P.run=10,P.ok=P.miss=P.val=0,uu(1),P.now=Date.now(),Us(),_r())};at("#bAgain").onclick=()=>{if(zi()){if(Po="",cu=!1,P.run=10,P.ok=P.miss=P.val=0,Be){uu(1),_r();return}P.ph="lobby",P.q=0,P.now=Date.now(),Us(),_r()}};var cp=()=>{ls=null,Be=!1,P=null,lp(),vd(0),Ya(),Rn={fx:{},run:10,q:0,ph:"",E:""},il(10,1),hi.publish({pid:le,code:null,g:null,in:null}),Ps("home")};at("#bLeave").onclick=cp;at("#bHome").onclick=cp;at("#bQuit").onclick=()=>{let n=at("#bQuit");if(n.dataset.sure){delete n.dataset.sure,n.textContent="Quit",cp();return}n.dataset.sure=1,n.textContent="Tap again",setTimeout(()=>{delete n.dataset.sure,n.textContent="Quit"},2500)};at("#bBack").onclick=()=>{location.href="./"};setInterval(()=>{if(at("#netS").textContent=hi.connected()?`Playing as ${Lo()}`:"Connecting to the colony\u2026",ls&&!Be&&P&&!zi()){let n=rp().find(t=>t.g&&t.g.host===t.pid);(!n||hi.age(n.pid)>15e3)&&(at("#lobT").textContent="Lost the host. Waiting for them to come back\u2026")}P&&P.ph==="lobby"&&np()},1e3);window.__cc={get g(){return P},pid:le,me:vn,act:(n,t,e)=>{e?vn.t[n]=(vn.t[n]||0)+e:vn.c[n]=t,ux("set",n)}};(async()=>{let n=at("#load i"),t=0;za.forEach(e=>e.then(()=>{n.style.width=10+50*++t/za.length+"%"},()=>{})),zg("auto"),B1(),il(10,1),lx(),Xd(),await Promise.all(za).catch(()=>{}),await G1(),il(10,1),dx||await Vg([...b1()],e=>{n.style.width=60+40*e+"%"}).catch(()=>{}),requestAnimationFrame(px),at("#load").classList.add("out"),setTimeout(()=>at("#load").hidden=!0,500),Ps("home")})();export{Oi as ROLES};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

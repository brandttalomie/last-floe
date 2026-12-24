var pr=(n,e=null)=>{try{return localStorage.getItem(n)??e}catch{return e}},dr=(n,e)=>{try{localStorage.setItem(n,e)}catch{}},lf=(n,e)=>{try{return JSON.parse(pr(n))||e}catch{return e}},Yl=()=>+pr("lf-fish",0)||0,dp=n=>(dr("lf-fish",Yl()+Math.max(0,Math.round(n))),Yl()),M3=(()=>{let n=pr("lf-did");return n||dr("lf-did",n=Math.random().toString(36).slice(2,12)),n})();var xp=()=>lf("lf-record",{}),Oy=[["first","First waddle","Finish any game",n=>fr(n,"p")>=1],["win","Top bird","Win any game",n=>fr(n,"w")>=1],["five","All-rounder","Play all five room games",n=>["slide","cards","dash","party","brawl"].every(e=>n[e]?.p)],["ten","Regular","Finish 10 games",n=>fr(n,"p")>=10],["fifty","Part of the ice","Finish 50 games",n=>fr(n,"p")>=50],["w10","Show-off","Win 10 games",n=>fr(n,"w")>=10],["w25","Emperor","Win 25 games",n=>fr(n,"w")>=25],["slide","Cold shoulder","Win 5 at Penguin Slide",n=>(n.slide?.w||0)>=5],["cards","Card shark","Win 5 at Crazy Eights",n=>(n.cards?.w||0)>=5],["dash","Downhill all the way","Win 3 cups in Downhill Dash",n=>(n.dash?.w||0)>=3],["party","Life of the party","Win 3 at Penguin Party",n=>(n.party?.w||0)>=3],["games","Last bird standing","Win The Flipper Games",n=>(n.brawl?.g||0)>=1],["kos","Snow problem","50 knockouts in Snowbrawl",n=>(n.brawl?.k||0)>=50],["friends","Better together","Finish 10 games with friends",n=>fr(n,"f")>=10]],fr=(n,e)=>Object.values(n).reduce((t,i)=>t+(i?.[e]||0),0),pp=()=>Oy.filter(n=>n[3](xp())),yp=[["p2","Finish 2 games",2,()=>1],["p4","Finish 4 games",4,()=>1],["w1","Win a game",1,n=>+n.won],["w2","Win 2 games",2,n=>+n.won],["f1","Finish a game with a friend",1,n=>+!!n.friends],["slide","Finish a Penguin Slide",1,n=>+(n.game==="slide")],["cards","Finish a Crazy Eights",1,n=>+(n.game==="cards")],["dash","Finish a Downhill Dash cup",1,n=>+(n.game==="dash")],["party","Finish a Penguin Party",1,n=>+(n.game==="party")],["brawl","Finish a Snowbrawl",1,n=>+(n.game==="brawl")],["ko","Get 5 knockouts",5,n=>n.kos||0]],mp=40,_p=()=>{let n=new Date;return n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate()};function ky(){let n=_p(),e=lf("lf-day",{}),t=n;e.d!==n&&dr("lf-day",JSON.stringify(e={d:n,n:{}}));let i=o=>(t=t*48271%2147483647)%o,s=yp.slice(),r=[];for(i(9);r.length<3;){let o=s.splice(i(s.length),1)[0];r.some(a=>a[0][0]===o[0][0])||r.push(o)}return r.map(([o,a,c])=>({id:o,text:a,goal:c,n:Math.min(c,e.n[o]||0)}))}function Mp(n){let e=pp().map(a=>a[0]),t=xp(),i=t[n.game]||={p:0,w:0},s=[];i.p++,n.won&&i.w++,n.friends&&(i.f=(i.f||0)+1),n.kos&&(i.k=(i.k||0)+n.kos),n.won&&n.games&&(i.g=(i.g||0)+1),dr("lf-record",JSON.stringify(t)),n.won&&dr("lf-wins",(+pr("lf-wins",0)||0)+1);let r=ky(),o=lf("lf-day",{d:_p(),n:{}});for(let a of r)a.n>=a.goal||(o.n[a.id]=(o.n[a.id]||0)+yp.find(c=>c[0]===a.id)[3](n),o.n[a.id]>=a.goal&&(dp(mp),s.push(`Challenge done: ${a.text}. +${mp} fish`)));dr("lf-day",JSON.stringify(o)),n.fish&&dp(n.fish);for(let a of pp())e.includes(a[0])||s.unshift(`Trophy: ${a[1]}`);return s}var Os=null,af=!1;async function cf(n){af=n;try{n&&!Os&&!document.hidden?(Os=await navigator.wakeLock?.request("screen"),Os?.addEventListener("release",()=>Os=null),af||Os?.release()):!n&&Os&&Os.release()}catch{Os=null}}document.addEventListener("visibilitychange",()=>{!document.hidden&&af&&cf(!0)});var gp=["Frosty","Waddle","Noodle","Pickles","Captain","Turbo","Snowball","Gumbo","Dizzy","Pudding","Zippy","Mango"],Gy=()=>!!(pr("lf-nick")||"").trim();function vp(n){if(Gy())return n();let e=document.createElement("form"),t=gp[Math.random()*gp.length|0];e.id="ask",e.innerHTML='<style>#ask{position:fixed;inset:0;z-index:30;background:rgba(3,20,30,.6);display:grid;place-content:start center;grid-template-columns:minmax(0,380px);padding:calc(env(safe-area-inset-top) + 70px) 16px 16px}#ask>div{background:#eff6f7;color:#0b2b3c;border-radius:16px;padding:18px;display:grid;gap:12px;font:550 16px/1.35 Archivo,system-ui,sans-serif}#ask label{font:400 27px/1.05 Bagel,sans-serif}#ask input{height:52px;border:2px solid #0b2b3c;border-radius:10px;padding:0 14px;font:650 19px Archivo,sans-serif;background:#fff;color:#0b2b3c;width:100%;user-select:text;-webkit-user-select:text}#ask button{min-height:54px;border:0;border-radius:10px;background:#ffc51f;box-shadow:0 5px 0 #c98c00;color:#0b2b3c;font:400 21px Bagel,sans-serif}</style><div><label for="askN">What should we call you?</label><input id="askN" maxlength="12" autocomplete="off" spellcheck="false"><button>Let\u2019s go</button></div>',document.body.append(e);let i=e.querySelector("input");i.placeholder=t,i.focus(),e.onsubmit=s=>{s.preventDefault(),dr("lf-nick",i.value.trim().slice(0,12)||t),e.remove(),n()}}var lm=0,jf=1,cm=2;var cl=1,hm=2,Ji=3,_s=0,vn=1,Dt=2,ws=0,Mr=1,hl=2,Qf=3,e0=4,um=5,Ys=100,fm=101,dm=102,pm=103,mm=104,gm=200,xm=201,ym=202,_m=203,Tc=204,Ec=205,Mm=206,vm=207,bm=208,wm=209,Sm=210,Tm=211,Em=212,Am=213,Cm=214,nh=0,ih=1,sh=2,vr=3,rh=4,oh=5,ah=6,lh=7,t0=0,Rm=1,Im=2,Li=0,Pm=1,Lm=2,Dm=3,ch=4,Um=5,Nm=6,Fm=7,Of="attached",Bm="detached",n0=300,Rr=301,Ir=302,Do=303,hh=304,ul=306,Zs=1e3,qs=1001,Ac=1002,Bn=1003,zm=1004;var fl=1005;var Pn=1006,uh=1007;var Ki=1008;var Di=1009,i0=1010,s0=1011,Uo=1012,fh=1013,tr=1014,ui=1015,No=1016,dh=1017,ph=1018,Fo=1020,r0=35902,o0=35899,a0=1021,l0=1022,ti=1023,_o=1026,Bo=1027,mh=1028,gh=1029,c0=1030,xh=1031;var yh=1033,dl=33776,pl=33777,ml=33778,gl=33779,_h=35840,Mh=35841,vh=35842,bh=35843,wh=36196,Sh=37492,Th=37496,Eh=37808,Ah=37809,Ch=37810,Rh=37811,Ih=37812,Ph=37813,Lh=37814,Dh=37815,Uh=37816,Nh=37817,Fh=37818,Bh=37819,zh=37820,Oh=37821,kh=36492,Gh=36494,Vh=36495,Hh=36283,Wh=36284,Xh=36285,qh=36286;var Ia=2300,Cc=2301,Sc=2302,kf=2400,Gf=2401,Vf=2402;var Om=3200,km=3201;var h0=0,Gm=1,Ss="",tn="srgb",br="srgb-linear",Pa="linear",Ct="srgb";var _r=7680;var Hf=519,Vm=512,Hm=513,Wm=514,u0=515,Xm=516,qm=517,Ym=518,Zm=519,Rc=35044,f0=35048;var d0="300 es",Ti=2e3,La=2001;var Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bp=1234567,Ea=Math.PI/180,Mo=180/Math.PI;function Ei(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function p0(n,e){return(n%e+e)%e}function Hy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Wy(n,e,t){return n!==e?(t-n)/(e-n):0}function Aa(n,e,t){return(1-t)*n+t*e}function Xy(n,e,t,i){return Aa(n,e,1-Math.exp(-t*i))}function qy(n,e=1){return e-Math.abs(p0(n,e*2)-e)}function Yy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $y(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jy(n,e){return n+Math.random()*(e-n)}function Ky(n){return n*(.5-Math.random())}function jy(n){n!==void 0&&(bp=n);let e=bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qy(n){return n*Ea}function e_(n){return n*Mo}function t_(n){return(n&n-1)===0&&n!==0}function n_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function i_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function s_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),p=o((e-i)/2),u=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*d,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zo={DEG2RAD:Ea,RAD2DEG:Mo,generateUUID:Ei,clamp:ht,euclideanModulo:p0,mapLinear:Hy,inverseLerp:Wy,lerp:Aa,damp:Xy,pingpong:qy,smoothstep:Yy,smootherstep:Zy,randInt:$y,randFloat:Jy,randFloatSpread:Ky,seededRandom:jy,degToRad:Qy,radToDeg:e_,isPowerOfTwo:t_,ceilPowerOfTwo:n_,floorPowerOfTwo:i_,setQuaternionFromProperEuler:s_,normalize:At,denormalize:Si},ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],p=r[o+0],u=r[o+1],g=r[o+2],m=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=u,e[t+2]=g,e[t+3]=m;return}if(d!==m||c!==p||l!==u||h!==g){let x=1-a,f=c*p+l*u+h*g+d*m,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let v=Math.sqrt(y),S=Math.atan2(v,f*_);x=Math.sin(x*S)/v,a=Math.sin(a*S)/v}let M=a*_;if(c=c*x+p*M,l=l*x+u*M,h=h*x+g*M,d=d*x+m*M,x===1-a){let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*d+c*u-l*p,e[t+1]=c*g+h*p+l*d-a*u,e[t+2]=l*g+h*u+a*p-c*d,e[t+3]=h*g-a*d-c*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),p=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"YXZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"ZXY":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"ZYX":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"YZX":this._x=p*h*d+l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d-p*u*g;break;case"XZY":this._x=p*h*d-l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=i+a+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hf.copy(this).projectOnVector(e),this.sub(hf)}reflect(e){return this.sub(hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hf=new P,wp=new Ai,rt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],p=i[2],u=i[5],g=i[8],m=s[0],x=s[3],f=s[6],_=s[1],y=s[4],M=s[7],v=s[2],S=s[5],T=s[8];return r[0]=o*m+a*_+c*v,r[3]=o*x+a*y+c*S,r[6]=o*f+a*M+c*T,r[1]=l*m+h*_+d*v,r[4]=l*x+h*y+d*S,r[7]=l*f+h*M+d*T,r[2]=p*m+u*_+g*v,r[5]=p*x+u*y+g*S,r[8]=p*f+u*M+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,p=a*c-h*r,u=l*r-o*c,g=t*d+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=d*m,e[1]=(s*l-h*i)*m,e[2]=(a*i-s*o)*m,e[3]=p*m,e[4]=(h*t-s*c)*m,e[5]=(s*r-a*t)*m,e[6]=u*m,e[7]=(i*c-l*t)*m,e[8]=(o*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uf.makeScale(e,t)),this}rotate(e){return this.premultiply(uf.makeRotation(-e)),this}translate(e,t){return this.premultiply(uf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uf=new rt;function m0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $m(){let n=Da("canvas");return n.style.display="block",n}var Sp={};function vo(n){n in Sp||(Sp[n]=!0,console.warn(n))}function Jm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Tp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r_(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=yo(s.r),s.g=yo(s.g),s.b=yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:Pa,toXYZ:Tp,fromXYZ:Ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:Tp,fromXYZ:Ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var wt=r_();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,Ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=Da("canvas")),eo.width=e.width,eo.height=e.height;let s=eo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ys(t[i]/255)*255):t[i]=ys(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},o_=0,bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ff(s[o].image)):r.push(ff(s[o]))}else r=ff(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ff(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a_=0,df=new P,fn=class n extends Ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qs,s=qs,r=Pn,o=Ki,a=ti,c=Di,l=n.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Ei(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==n0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=n0;fn.DEFAULT_ANISOTROPY=1;var Lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],g=c[9],m=c[2],x=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-m)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+m)<.1&&Math.abs(g+x)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(u+1)/2,v=(f+1)/2,S=(h+p)/4,T=(d+m)/4,A=(g+x)/4;return y>M&&y>v?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=T/i):M>v?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=A/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=T/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((x-g)*(x-g)+(d-m)*(d-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(d-m)/_,this.z=(p-h)/_,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends Pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ua=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zl.copy(i.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),$l.subVectors(this.max,ma),to.subVectors(e.a,ma),no.subVectors(e.b,ma),io.subVectors(e.c,ma),ks.subVectors(no,to),Gs.subVectors(io,no),mr.subVectors(to,io);let t=[0,-ks.z,ks.y,0,-Gs.z,Gs.y,0,-mr.z,mr.y,ks.z,0,-ks.x,Gs.z,0,-Gs.x,mr.z,0,-mr.x,-ks.y,ks.x,0,-Gs.y,Gs.x,0,-mr.y,mr.x,0];return!pf(t,to,no,io,$l)||(t=[1,0,0,0,1,0,0,0,1],!pf(t,to,no,io,$l))?!1:(Jl.crossVectors(ks,Gs),t=[Jl.x,Jl.y,Jl.z],pf(t,to,no,io,$l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new P,new P,new P,new P,new P,new P,new P,new P],vi=new P,Zl=new Ci,to=new P,no=new P,io=new P,ks=new P,Gs=new P,mr=new P,ma=new P,$l=new P,Jl=new P,gr=new P;function pf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){gr.fromArray(n,r);let a=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),c=e.dot(gr),l=t.dot(gr),h=i.dot(gr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var l_=new Ci,ga=new P,mf=new P,ci=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):l_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(mf)),this.expandByPoint(ga.copy(e.center).sub(mf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ds=new P,gf=new P,Kl=new P,Vs=new P,xf=new P,jl=new P,yf=new P,$s=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gf.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub(gf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Kl),a=Vs.dot(this.direction),c=-Vs.dot(Kl),l=Vs.lengthSq(),h=Math.abs(1-o*o),d,p,u,g;if(h>0)if(d=o*c-a,p=o*a-c,g=r*h,d>=0)if(p>=-g)if(p<=g){let m=1/h;d*=m,p*=m,u=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gf).addScaledVector(Kl,p),u}intersectSphere(e,t){ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,i,s,r){xf.subVectors(t,e),jl.subVectors(i,e),yf.crossVectors(xf,jl);let o=this.direction.dot(yf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vs.subVectors(this.origin,e);let c=a*this.direction.dot(jl.crossVectors(Vs,jl));if(c<0)return null;let l=a*this.direction.dot(xf.cross(Vs));if(l<0||c+l>o)return null;let h=-a*Vs.dot(yf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,o,a,c,l,h,d,p,u,g,m,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,d,p,u,g,m,x)}set(e,t,i,s,r,o,a,c,l,h,d,p,u,g,m,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=m,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/so.setFromMatrixColumn(e,0).length(),r=1/so.setFromMatrixColumn(e,1).length(),o=1/so.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*h,u=o*d,g=a*h,m=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+g*l,t[5]=p-m*l,t[9]=-a*c,t[2]=m-p*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,u=c*d,g=l*h,m=l*d;t[0]=p+m*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=m+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,u=c*d,g=l*h,m=l*d;t[0]=p-m*a,t[4]=-o*d,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=m-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,u=o*d,g=a*h,m=a*d;t[0]=c*h,t[4]=g*l-u,t[8]=p*l+m,t[1]=c*d,t[5]=m*l+p,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,u=o*l,g=a*c,m=a*l;t[0]=c*h,t[4]=m-p*d,t[8]=g*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*d+g,t[10]=p-m*d}else if(e.order==="XZY"){let p=o*c,u=o*l,g=a*c,m=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+m,t[5]=o*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=a*h,t[10]=m*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c_,e,h_)}lookAt(e,t,i){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Hs.crossVectors(i,$n),Hs.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Hs.crossVectors(i,$n)),Hs.normalize(),Ql.crossVectors($n,Hs),s[0]=Hs.x,s[4]=Ql.x,s[8]=$n.x,s[1]=Hs.y,s[5]=Ql.y,s[9]=$n.y,s[2]=Hs.z,s[6]=Ql.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],p=i[9],u=i[13],g=i[2],m=i[6],x=i[10],f=i[14],_=i[3],y=i[7],M=i[11],v=i[15],S=s[0],T=s[4],A=s[8],b=s[12],w=s[1],E=s[5],L=s[9],F=s[13],z=s[2],O=s[6],V=s[10],Y=s[14],N=s[3],te=s[7],ie=s[11],ae=s[15];return r[0]=o*S+a*w+c*z+l*N,r[4]=o*T+a*E+c*O+l*te,r[8]=o*A+a*L+c*V+l*ie,r[12]=o*b+a*F+c*Y+l*ae,r[1]=h*S+d*w+p*z+u*N,r[5]=h*T+d*E+p*O+u*te,r[9]=h*A+d*L+p*V+u*ie,r[13]=h*b+d*F+p*Y+u*ae,r[2]=g*S+m*w+x*z+f*N,r[6]=g*T+m*E+x*O+f*te,r[10]=g*A+m*L+x*V+f*ie,r[14]=g*b+m*F+x*Y+f*ae,r[3]=_*S+y*w+M*z+v*N,r[7]=_*T+y*E+M*O+v*te,r[11]=_*A+y*L+M*V+v*ie,r[15]=_*b+y*F+M*Y+v*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],u=e[14],g=e[3],m=e[7],x=e[11],f=e[15];return g*(+r*c*d-s*l*d-r*a*p+i*l*p+s*a*u-i*c*u)+m*(+t*c*u-t*l*p+r*o*p-s*o*u+s*l*h-r*c*h)+x*(+t*l*d-t*a*u-r*o*d+i*o*u+r*a*h-i*l*h)+f*(-s*a*h-t*c*d+t*a*p+s*o*d-i*o*p+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],u=e[11],g=e[12],m=e[13],x=e[14],f=e[15],_=d*x*l-m*p*l+m*c*u-a*x*u-d*c*f+a*p*f,y=g*p*l-h*x*l-g*c*u+o*x*u+h*c*f-o*p*f,M=h*m*l-g*d*l+g*a*u-o*m*u-h*a*f+o*d*f,v=g*d*c-h*m*c-g*a*p+o*m*p+h*a*x-o*d*x,S=t*_+i*y+s*M+r*v;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=_*T,e[1]=(m*p*r-d*x*r-m*s*u+i*x*u+d*s*f-i*p*f)*T,e[2]=(a*x*r-m*c*r+m*s*l-i*x*l-a*s*f+i*c*f)*T,e[3]=(d*c*r-a*p*r-d*s*l+i*p*l+a*s*u-i*c*u)*T,e[4]=y*T,e[5]=(h*x*r-g*p*r+g*s*u-t*x*u-h*s*f+t*p*f)*T,e[6]=(g*c*r-o*x*r-g*s*l+t*x*l+o*s*f-t*c*f)*T,e[7]=(o*p*r-h*c*r+h*s*l-t*p*l-o*s*u+t*c*u)*T,e[8]=M*T,e[9]=(g*d*r-h*m*r-g*i*u+t*m*u+h*i*f-t*d*f)*T,e[10]=(o*m*r-g*a*r+g*i*l-t*m*l-o*i*f+t*a*f)*T,e[11]=(h*a*r-o*d*r-h*i*l+t*d*l+o*i*u-t*a*u)*T,e[12]=v*T,e[13]=(h*m*s-g*d*s+g*i*p-t*m*p-h*i*x+t*d*x)*T,e[14]=(g*a*s-o*m*s-g*i*c+t*m*c+o*i*x-t*a*x)*T,e[15]=(o*d*s-h*a*s+h*i*c-t*d*c-o*i*p+t*a*p)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,p=r*l,u=r*h,g=r*d,m=o*h,x=o*d,f=a*d,_=c*l,y=c*h,M=c*d,v=i.x,S=i.y,T=i.z;return s[0]=(1-(m+f))*v,s[1]=(u+M)*v,s[2]=(g-y)*v,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(p+f))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(g+y)*T,s[9]=(x-_)*T,s[10]=(1-(p+m))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=so.set(s[0],s[1],s[2]).length(),o=so.set(s[4],s[5],s[6]).length(),a=so.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bi.copy(this);let l=1/r,h=1/o,d=1/a;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,t.setFromRotationMatrix(bi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ti,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(i-s),p=(t+e)/(t-e),u=(i+s)/(i-s),g,m;if(c)g=r/(o-r),m=o*r/(o-r);else if(a===Ti)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===La)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ti,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),p=-(t+e)/(t-e),u=-(i+s)/(i-s),g,m;if(c)g=1/(o-r),m=o/(o-r);else if(a===Ti)g=-2/(o-r),m=-(o+r)/(o-r);else if(a===La)g=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},so=new P,bi=new ft,c_=new P(0,0,0),h_=new P(1,1,1),Hs=new P,Ql=new P,$n=new P,Ap=new ft,Cp=new Ai,Ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ap,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u_=0,Rp=new P,ro=new Ai,ps=new ft,ec=new P,xa=new P,f_=new P,d_=new Ai,Ip=new P(1,0,0),Pp=new P(0,1,0),Lp=new P(0,0,1),Dp={type:"added"},p_={type:"removed"},oo={type:"childadded",child:null},_f={type:"childremoved",child:null},Jt=class n extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new Ri,i=new Ai,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new rt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis(Ip,e)}rotateY(e){return this.rotateOnAxis(Pp,e)}rotateZ(e){return this.rotateOnAxis(Lp,e)}translateOnAxis(e,t){return Rp.copy(e).applyQuaternion(this.quaternion),this.position.add(Rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ip,e)}translateY(e){return this.translateOnAxis(Pp,e)}translateZ(e){return this.translateOnAxis(Lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ec.copy(e):ec.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(xa,ec,this.up):ps.lookAt(ec,xa,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),ro.setFromRotationMatrix(ps),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dp),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p_),_f.child=e,this.dispatchEvent(_f),_f.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dp),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,f_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,d_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),p=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new P(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new P,ms=new P,Mf=new P,gs=new P,ao=new P,lo=new P,Up=new P,vf=new P,bf=new P,wf=new P,Sf=new Lt,Tf=new Lt,Ef=new Lt,xs=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wi.subVectors(s,t),ms.subVectors(i,t),Mf.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(ms),c=wi.dot(Mf),l=ms.dot(ms),h=ms.dot(Mf),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(l*c-a*h)*p,g=(o*h-a*c)*p;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gs.x),c.addScaledVector(o,gs.y),c.addScaledVector(a,gs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Sf.setScalar(0),Tf.setScalar(0),Ef.setScalar(0),Sf.fromBufferAttribute(e,t),Tf.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sf,r.x),o.addScaledVector(Tf,r.y),o.addScaledVector(Ef,r.z),o}static isFrontFacing(e,t,i,s){return wi.subVectors(i,t),ms.subVectors(e,t),wi.cross(ms).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),wi.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ao.subVectors(s,i),lo.subVectors(r,i),vf.subVectors(e,i);let c=ao.dot(vf),l=lo.dot(vf);if(c<=0&&l<=0)return t.copy(i);bf.subVectors(e,s);let h=ao.dot(bf),d=lo.dot(bf);if(h>=0&&d<=h)return t.copy(s);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(ao,o);wf.subVectors(e,r);let u=ao.dot(wf),g=lo.dot(wf);if(g>=0&&u<=g)return t.copy(r);let m=u*l-c*g;if(m<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(lo,a);let x=h*g-u*d;if(x<=0&&d-h>=0&&u-g>=0)return Up.subVectors(r,s),a=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(Up,a);let f=1/(x+m+p);return o=m*f,a=p*f,t.copy(i).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},tc={h:0,s:0,l:0};function Af(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Q=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=p0(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Af(o,r,e+1/3),this.g=Af(o,r,e),this.b=Af(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=Km[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return wt.workingToColorSpace(Tn.copy(this),e),Math.round(ht(Tn.r*255,0,255))*65536+Math.round(ht(Tn.g*255,0,255))*256+Math.round(ht(Tn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=tn){wt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(tc);let i=Aa(Ws.h,tc.h,t),s=Aa(Ws.s,tc.s,t),r=Aa(Ws.l,tc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Q;Q.NAMES=Km;var m_=0,Ii=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Mr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ec,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==_s&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ec&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=t0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new P,nc=new ee,g_=0,ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var Na=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fa=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var He=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},x_=0,ai=new ft,Cf=new Jt,co=new P,Jn=new Ci,ya=new Ci,yn=new P,_t=class n extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m0(e)?Fa:Na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return Cf.lookAt(e),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Jn.min,ya.min),Jn.expandByPoint(yn),yn.addVectors(Jn.max,ya.max),Jn.expandByPoint(yn)):(Jn.expandByPoint(ya.min),Jn.expandByPoint(ya.max))}Jn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)yn.fromBufferAttribute(a,l),c&&(co.fromBufferAttribute(e,l),yn.add(co)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new P,c[A]=new P;let l=new P,h=new P,d=new P,p=new ee,u=new ee,g=new ee,m=new P,x=new P;function f(A,b,w){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,w),p.fromBufferAttribute(r,A),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),h.sub(l),d.sub(l),u.sub(p),g.sub(p);let E=1/(u.x*g.y-g.x*u.y);isFinite(E)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(E),x.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(E),a[A].add(m),a[b].add(m),a[w].add(m),c[A].add(x),c[b].add(x),c[w].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,b=_.length;A<b;++A){let w=_[A],E=w.start,L=w.count;for(let F=E,z=E+L;F<z;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new P,M=new P,v=new P,S=new P;function T(A){v.fromBufferAttribute(s,A),S.copy(v);let b=a[A];y.copy(b),y.sub(v.multiplyScalar(v.dot(b))).normalize(),M.crossVectors(S,b);let E=M.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,E)}for(let A=0,b=_.length;A<b;++A){let w=_[A],E=w.start,L=w.count;for(let F=E,z=E+L;F<z;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,d=new P;if(e)for(let p=0,u=e.count;p<u;p+=3){let g=e.getX(p+0),m=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h),u=0,g=0;for(let m=0,x=c.length;m<x;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*h;for(let f=0;f<h;f++)p[g++]=l[u++]}return new ut(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let p=l[h],u=e(p,i);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Np=new ft,xr=new $s,ic=new ci,Fp=new P,sc=new P,rc=new P,oc=new P,Rf=new P,ac=new P,Bp=new P,lc=new P,ct=class extends Jt{constructor(e=new _t,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ac.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Rf.fromBufferAttribute(d,e),o?ac.addScaledVector(Rf,h):ac.addScaledVector(Rf.sub(t),h))}t.add(ac)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),xr.copy(e.ray).recast(e.near),!(ic.containsPoint(xr.origin)===!1&&(xr.intersectSphere(ic,Fp)===null||xr.origin.distanceToSquared(Fp)>(e.far-e.near)**2))&&(Np.copy(r).invert(),xr.copy(e.ray).applyMatrix4(Np),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=p.length;g<m;g++){let x=p[g],f=o[x.materialIndex],_=Math.max(x.start,u.start),y=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let M=_,v=y;M<v;M+=3){let S=a.getX(M),T=a.getX(M+1),A=a.getX(M+2);s=cc(this,f,e,i,l,h,d,S,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let x=g,f=m;x<f;x+=3){let _=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);s=cc(this,o,e,i,l,h,d,_,y,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,m=p.length;g<m;g++){let x=p[g],f=o[x.materialIndex],_=Math.max(x.start,u.start),y=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let M=_,v=y;M<v;M+=3){let S=M,T=M+1,A=M+2;s=cc(this,f,e,i,l,h,d,S,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let x=g,f=m;x<f;x+=3){let _=x,y=x+1,M=x+2;s=cc(this,o,e,i,l,h,d,_,y,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function y_(n,e,t,i,s,r,o,a){let c;if(e.side===vn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===_s,a),c===null)return null;lc.copy(a),lc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(lc);return l<t.near||l>t.far?null:{distance:l,point:lc.clone(),object:n}}function cc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,sc),n.getVertexPosition(c,rc),n.getVertexPosition(l,oc);let h=y_(n,e,t,i,sc,rc,oc,Bp);if(h){let d=new P;xs.getBarycoord(Bp,sc,rc,oc,d),s&&(h.uv=xs.getInterpolatedAttribute(s,a,c,l,d,new ee)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,c,l,d,new ee)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,c,l,d,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new P,materialIndex:0};xs.getNormal(sc,rc,oc,p.normal),h.face=p,h.barycoord=d}return h}var Rt=class n extends _t{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],p=0,u=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(d,2));function g(m,x,f,_,y,M,v,S,T,A,b){let w=M/T,E=v/A,L=M/2,F=v/2,z=S/2,O=T+1,V=A+1,Y=0,N=0,te=new P;for(let ie=0;ie<V;ie++){let ae=ie*E-F;for(let _e=0;_e<O;_e++){let Le=_e*w-L;te[m]=Le*_,te[x]=ae*y,te[f]=z,l.push(te.x,te.y,te.z),te[m]=0,te[x]=0,te[f]=S>0?1:-1,h.push(te.x,te.y,te.z),d.push(_e/T),d.push(1-ie/A),Y+=1}}for(let ie=0;ie<A;ie++)for(let ae=0;ae<T;ae++){let _e=p+ae+O*ie,Le=p+ae+O*(ie+1),Je=p+(ae+1)+O*(ie+1),et=p+(ae+1)+O*ie;c.push(_e,Le,et),c.push(Le,Je,et),N+=6}a.addGroup(u,N,b),u+=N,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=Pr(n[t]);for(let s in i)e[s]=i[s]}return e}function __(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function g0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var jm={clone:Pr,merge:En},M_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M_,this.fragmentShader=v_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=__(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ba=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xs=new P,zp=new ee,Op=new ee,Mn=class extends Ba{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,zp,Op),t.subVectors(Op,zp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ho=-90,uo=1,Dc=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(ho,uo,e,t);s.layers=this.layers,this.add(s);let r=new Mn(ho,uo,e,t);r.layers=this.layers,this.add(r);let o=new Mn(ho,uo,e,t);o.layers=this.layers,this.add(o);let a=new Mn(ho,uo,e,t);a.layers=this.layers,this.add(a);let c=new Mn(ho,uo,e,t);c.layers=this.layers,this.add(c);let l=new Mn(ho,uo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,p,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},za=class extends fn{constructor(e=[],t=Rr,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uc=class extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rt(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:ws});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=Pn),new Dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Xe=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},b_={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,i),f=this._getHandJoint(l,m);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Oa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Q(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ka=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ga=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new P,To=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vs=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fo,_a=new P,po=new P,mo=new P,go=new ee,Ma=new ee,Qm=new ft,hc=new P,va=new P,uc=new P,kp=new ee,If=new ee,Gp=new ee,Js=class extends Jt{constructor(e=new vs){if(super(),this.isSprite=!0,this.type="Sprite",fo===void 0){fo=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ga(t,5);fo.setIndex([0,1,2,0,2,3]),fo.setAttribute("position",new To(i,3,0,!1)),fo.setAttribute("uv",new To(i,2,3,!1))}this.geometry=fo,this.material=e,this.center=new ee(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),po.setFromMatrixScale(this.matrixWorld),Qm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&po.multiplyScalar(-mo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;fc(hc.set(-.5,-.5,0),mo,o,po,s,r),fc(va.set(.5,-.5,0),mo,o,po,s,r),fc(uc.set(.5,.5,0),mo,o,po,s,r),kp.set(0,0),If.set(1,0),Gp.set(1,1);let a=e.ray.intersectTriangle(hc,va,uc,!1,_a);if(a===null&&(fc(va.set(-.5,.5,0),mo,o,po,s,r),If.set(0,1),a=e.ray.intersectTriangle(hc,uc,va,!1,_a),a===null))return;let c=e.ray.origin.distanceTo(_a);c<e.near||c>e.far||t.push({distance:c,point:_a.clone(),uv:xs.getInterpolation(_a,hc,va,uc,kp,If,Gp,new ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fc(n,e,t,i,s,r){go.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ma.x=r*go.x-s*go.y,Ma.y=s*go.x+r*go.y):Ma.copy(go),n.copy(e),n.x+=Ma.x,n.y+=Ma.y,n.applyMatrix4(Qm)}var Vp=new P,Hp=new Lt,Wp=new Lt,w_=new P,Xp=new ft,dc=new P,Pf=new ci,qp=new ft,Lf=new $s,Va=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Of,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,dc),this.boundingSphere.expandByPoint(dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pf.copy(this.boundingSphere),Pf.applyMatrix4(s),e.ray.intersectsSphere(Pf)!==!1&&(qp.copy(s).invert(),Lf.copy(e.ray).applyMatrix4(qp),!(this.boundingBox!==null&&Lf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Of?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Hp.fromBufferAttribute(s.attributes.skinIndex,e),Wp.fromBufferAttribute(s.attributes.skinWeight,e),Vp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Wp.getComponent(r);if(o!==0){let a=Hp.getComponent(r);Xp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(w_.copy(Vp).applyMatrix4(Xp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Eo=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wr=class extends fn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Bn,h=Bn,d,p){super(null,o,a,c,l,h,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yp=new ft,S_=new ft,Ha=class n{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ft;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:S_;Yp.multiplyMatrices(a,t[r]),Yp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new wr(t,e,e,ti,ui);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Eo),this.bones.push(o),this.boneInverses.push(new ft().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Ao=class extends ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xo=new ft,Zp=new ft,pc=[],$p=new Ci,T_=new ft,ba=new ct,wa=new ci,$i=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,T_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xo),$p.copy(e.boundingBox).applyMatrix4(xo),this.boundingBox.union($p)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xo),wa.copy(e.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xo),Zp.multiplyMatrices(i,xo),ba.matrixWorld=Zp,ba.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let c=pc[o];c.instanceId=r,c.object=this,t.push(c)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,mh,ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Df=new P,E_=new P,A_=new rt,li=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Df.subVectors(i,t).cross(E_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Df),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||A_.getNormalMatrix(e),s=this.coplanarPoint(Df).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yr=new ci,C_=new ee(.5,.5),mc=new P,Co=class{constructor(e=new li,t=new li,i=new li,s=new li,r=new li,o=new li){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],p=r[6],u=r[7],g=r[8],m=r[9],x=r[10],f=r[11],_=r[12],y=r[13],M=r[14],v=r[15];if(s[0].setComponents(l-o,u-h,f-g,v-_).normalize(),s[1].setComponents(l+o,u+h,f+g,v+_).normalize(),s[2].setComponents(l+a,u+d,f+m,v+y).normalize(),s[3].setComponents(l-a,u-d,f-m,v-y).normalize(),i)s[4].setComponents(c,p,x,M).normalize(),s[5].setComponents(l-c,u-p,f-x,v-M).normalize();else if(s[4].setComponents(l-c,u-p,f-x,v-M).normalize(),t===Ti)s[5].setComponents(l+c,u+p,f+x,v+M).normalize();else if(t===La)s[5].setComponents(c,p,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=C_.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ro=class extends Ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nc=new P,Fc=new P,Jp=new ft,Sa=new $s,gc=new ci,Uf=new P,Kp=new P,Wa=class extends Jt{constructor(e=new _t,t=new Ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Nc.fromBufferAttribute(t,s-1),Fc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Nc.distanceTo(Fc);e.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;Jp.copy(s).invert(),Sa.copy(e.ray).applyMatrix4(Jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let m=u,x=g-1;m<x;m+=l){let f=h.getX(m),_=h.getX(m+1),y=xc(this,e,Sa,c,f,_,m);y&&t.push(y)}if(this.isLineLoop){let m=h.getX(g-1),x=h.getX(u),f=xc(this,e,Sa,c,m,x,g-1);f&&t.push(f)}}else{let u=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let m=u,x=g-1;m<x;m+=l){let f=xc(this,e,Sa,c,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){let m=xc(this,e,Sa,c,g-1,u,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Nc.fromBufferAttribute(a,s),Fc.fromBufferAttribute(a,r),t.distanceSqToSegment(Nc,Fc,Uf,Kp)>i)return;Uf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Uf);if(!(l<e.near||l>e.far))return{distance:l,point:Kp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Bc=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jp=new ft,Wf=new $s,yc=new ci,_c=new P,Io=class extends Jt{constructor(e=new _t,t=new Bc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,e.ray.intersectsSphere(yc)===!1)return;jp.copy(s).invert(),Wf.copy(e.ray).applyMatrix4(jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=p,m=u;g<m;g++){let x=l.getX(g);_c.fromBufferAttribute(d,x),Qp(_c,x,c,s,e,t,this)}}else{let p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=p,m=u;g<m;g++)_c.fromBufferAttribute(d,g),Qp(_c,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qp(n,e,t,i,s,r,o){let a=Wf.distanceSqToPoint(n);if(a<t){let c=new P;Wf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hi=class extends fn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xa=class extends fn{constructor(e,t,i=tr,s,r,o,a=Bn,c=Bn,l,h=_o,d=1){if(h!==_o&&h!==Bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qa=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kt=class n extends _t{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,d=Math.PI/2*e,p=t,u=2*d+p,g=i*2+r,m=s+1,x=new P,f=new P;for(let _=0;_<=g;_++){let y=0,M=0,v=0,S=0;if(_<=i){let b=_/i,w=b*Math.PI/2;M=-h-e*Math.cos(w),v=e*Math.sin(w),S=-e*Math.cos(w),y=b*d}else if(_<=i+r){let b=(_-i)/r;M=-h+b*t,v=e,S=0,y=d+b*p}else{let b=(_-i-r)/i,w=b*Math.PI/2;M=h+e*Math.sin(w),v=e*Math.cos(w),S=e*Math.sin(w),y=d+p+b*d}let T=Math.max(0,Math.min(1,y/u)),A=0;_===0?A=.5/s:_===g&&(A=-.5/s);for(let b=0;b<=s;b++){let w=b/s,E=w*Math.PI*2,L=Math.sin(E),F=Math.cos(E);f.x=-v*F,f.y=M,f.z=v*L,a.push(f.x,f.y,f.z),x.set(-v*F,S,v*L),x.normalize(),c.push(x.x,x.y,x.z),l.push(w+A,T)}if(_>0){let b=(_-1)*m;for(let w=0;w<s;w++){let E=b+w,L=b+w+1,F=_*m+w,z=_*m+w+1;o.push(E,L,F),o.push(L,z,F)}}}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Sr=class n extends _t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,h=new ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let u=i+d/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},he=class n extends _t{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],g=0,m=[],x=i/2,f=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(u,2));function _(){let M=new P,v=new P,S=0,T=(t-e)/i;for(let A=0;A<=r;A++){let b=[],w=A/r,E=w*(t-e)+e;for(let L=0;L<=s;L++){let F=L/s,z=F*c+a,O=Math.sin(z),V=Math.cos(z);v.x=E*O,v.y=-w*i+x,v.z=E*V,d.push(v.x,v.y,v.z),M.set(O,T,V).normalize(),p.push(M.x,M.y,M.z),u.push(F,1-w),b.push(g++)}m.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let w=m[b][A],E=m[b+1][A],L=m[b+1][A+1],F=m[b][A+1];(e>0||b!==0)&&(h.push(w,E,F),S+=3),(t>0||b!==r-1)&&(h.push(E,L,F),S+=3)}l.addGroup(f,S,0),f+=S}function y(M){let v=g,S=new ee,T=new P,A=0,b=M===!0?e:t,w=M===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,x*w,0),p.push(0,w,0),u.push(.5,.5),g++;let E=g;for(let L=0;L<=s;L++){let z=L/s*c+a,O=Math.cos(z),V=Math.sin(z);T.x=b*V,T.y=x*w,T.z=b*O,d.push(T.x,T.y,T.z),p.push(0,w,0),S.x=O*.5+.5,S.y=V*.5*w+.5,u.push(S.x,S.y),g++}for(let L=0;L<s;L++){let F=v+L,z=E+L;M===!0?h.push(z,z+1,F):h.push(z+1,z,F),A+=3}l.addGroup(f,A,M===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vt=class n extends he{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class n extends _t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new P,M=new P,v=new P;for(let S=0;S<t.length;S+=3)u(t[S+0],y),u(t[S+1],M),u(t[S+2],v),c(y,M,v,_)}function c(_,y,M,v){let S=v+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let b=_.clone().lerp(M,A/S),w=y.clone().lerp(M,A/S),E=S-A;for(let L=0;L<=E;L++)L===0&&A===S?T[A][L]=b:T[A][L]=b.clone().lerp(w,L/E)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let w=Math.floor(b/2);b%2===0?(p(T[A][w+1]),p(T[A+1][w]),p(T[A][w])):(p(T[A][w+1]),p(T[A+1][w+1]),p(T[A+1][w]))}}function l(_){let y=new P;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new P;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=x(_)/2/Math.PI+.5,v=f(_)/Math.PI+.5;o.push(M,1-v)}g(),d()}function d(){for(let _=0;_<o.length;_+=6){let y=o[_+0],M=o[_+2],v=o[_+4],S=Math.max(y,M,v),T=Math.min(y,M,v);S>.9&&T<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),v<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function u(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let _=new P,y=new P,M=new P,v=new P,S=new ee,T=new ee,A=new ee;for(let b=0,w=0;b<r.length;b+=9,w+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),S.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),v.copy(_).add(y).add(M).divideScalar(3);let E=x(v);m(S,w+0,_,E),m(T,w+2,y,E),m(A,w+4,M,E)}}function m(_,y,M,v){v<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=v/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ee:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],o=[],a=new P,c=new ft;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ht(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ht(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends Kn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*d+this.aX,l=p*d+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends Po{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function x0(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Mc=new P,Nf=new x0,Ff=new x0,Bf=new x0,jn=class extends Kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Mc.subVectors(s[0],s[1]).add(s[0]),l=Mc);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(p),u),x=Math.pow(p.distanceToSquared(h),u);m<1e-4&&(m=1),g<1e-4&&(g=m),x<1e-4&&(x=m),Nf.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,g,m,x),Ff.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,g,m,x),Bf.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,g,m,x)}else this.curveType==="catmullrom"&&(Nf.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Ff.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Bf.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return i.set(Nf.calc(c),Ff.calc(c),Bf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function em(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function R_(n,e){let t=1-n;return t*t*e}function I_(n,e){return 2*(1-n)*n*e}function P_(n,e){return n*n*e}function Ca(n,e,t,i){return R_(n,e)+I_(n,t)+P_(n,i)}function L_(n,e){let t=1-n;return t*t*t*e}function D_(n,e){let t=1-n;return 3*t*t*n*e}function U_(n,e){return 3*(1-n)*n*n*e}function N_(n,e){return n*n*n*e}function Ra(n,e,t,i,s){return L_(n,e)+D_(n,t)+U_(n,i)+N_(n,s)}var Za=class extends Kn{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ra(e,s.x,r.x,o.x,a.x),Ra(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oc=class extends Kn{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ra(e,s.x,r.x,o.x,a.x),Ra(e,s.y,r.y,o.y,a.y),Ra(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends Kn{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Kn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Kn{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ca(e,s.x,r.x,o.x),Ca(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Kn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ca(e,s.x,r.x,o.x),Ca(e,s.y,r.y,o.y),Ca(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(em(a,c.x,l.x,h.x,d.x),em(a,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},Gc=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:jn,CubicBezierCurve:Za,CubicBezierCurve3:Oc,EllipseCurve:Po,LineCurve:$a,LineCurve3:kc,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Ka,SplineCurve:ja}),Vc=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Gc[s.type]().fromJSON(s))}return this}},Qa=class extends Vc{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $a(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ja(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Za(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ja(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Po(e,t,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qn=class extends Qa{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Qa().fromJSON(s))}return this}};function F_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=eg(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=G_(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let p=t;p<s;p+=t){let u=n[p],g=n[p+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return el(r,o,t,a,c,l,0),o}function eg(n,e,t,i,s){let r;if(s===j_(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=tm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=tm(o/i|0,n[o],n[o+1],r);return r&&Lo(r,r.next)&&(nl(r),r=r.next),r}function Tr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Lo(t,t.next)||$t(t.prev,t,t.next)===0)){if(nl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function el(n,e,t,i,s,r,o){if(!n)return;!o&&r&&q_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?z_(n,i,s,r):B_(n)){e.push(c.i,n.i,l.i),nl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=O_(Tr(n),e),el(n,e,t,i,s,r,2)):o===2&&k_(n,e,t,i,s,r):el(Tr(n),e,t,i,s,r,1);break}}}function B_(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),d=Math.min(a,c,l),p=Math.max(s,r,o),u=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=d&&g.y<=u&&Ta(s,a,r,c,o,l,g.x,g.y)&&$t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function z_(n,e,t,i){let s=n.prev,r=n,o=n.next;if($t(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,p=o.y,u=Math.min(a,c,l),g=Math.min(h,d,p),m=Math.max(a,c,l),x=Math.max(h,d,p),f=Xf(u,g,e,t,i),_=Xf(m,x,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=f&&M&&M.z<=_;){if(y.x>=u&&y.x<=m&&y.y>=g&&y.y<=x&&y!==s&&y!==o&&Ta(a,h,c,d,l,p,y.x,y.y)&&$t(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=u&&M.x<=m&&M.y>=g&&M.y<=x&&M!==s&&M!==o&&Ta(a,h,c,d,l,p,M.x,M.y)&&$t(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=f;){if(y.x>=u&&y.x<=m&&y.y>=g&&y.y<=x&&y!==s&&y!==o&&Ta(a,h,c,d,l,p,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=m&&M.y>=g&&M.y<=x&&M!==s&&M!==o&&Ta(a,h,c,d,l,p,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function O_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Lo(i,s)&&ng(i,t,t.next,s)&&tl(i,s)&&tl(s,i)&&(e.push(i.i,t.i,s.i),nl(t),nl(t.next),t=n=s),t=t.next}while(t!==n);return Tr(t)}function k_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$_(o,a)){let c=ig(o,a);o=Tr(o,o.next),c=Tr(c,c.next),el(o,e,t,i,s,r,0),el(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function G_(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=eg(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Z_(l))}s.sort(V_);for(let r=0;r<s.length;r++)t=H_(s[r],t);return t}function V_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function H_(n,e){let t=W_(n,e);if(!t)return e;let i=ig(t,n);return Tr(i,i.next),Tr(t,t.next)}function W_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Lo(n,t))return t;do{if(Lo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&tg(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);tl(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&X_(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function X_(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function q_(n,e,t,i){let s=n;do s.z===0&&(s.z=Xf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y_(s)}function Y_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Xf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Z_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function tg(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ta(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&tg(n,e,t,i,s,r,o,a)}function $_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!J_(n,e)&&(tl(n,e)&&tl(e,n)&&K_(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||Lo(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lo(n,e){return n.x===e.x&&n.y===e.y}function ng(n,e,t,i){let s=bc($t(n,e,t)),r=bc($t(n,e,i)),o=bc($t(t,i,n)),a=bc($t(t,i,e));return!!(s!==r&&o!==a||s===0&&vc(n,t,e)||r===0&&vc(n,i,e)||o===0&&vc(t,n,i)||a===0&&vc(t,e,i))}function vc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function bc(n){return n>0?1:n<0?-1:0}function J_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ng(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function tl(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function K_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ig(n,e){let t=qf(n.i,n.x,n.y),i=qf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function tm(n,e,t,i){let s=qf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Yf=class{static triangulate(e,t,i=2){return F_(e,t,i)}},Yi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];nm(e),im(i,e);let o=e.length;t.forEach(nm);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,im(i,t[c]);let a=Yf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function nm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function im(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var bs=class n extends _t{constructor(e=new Qn([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Q_,y,M=!1,v,S,T,A;f&&(y=f.getSpacedPoints(h),M=!0,p=!1,v=f.computeFrenetFrames(h,!1),S=new P,T=new P,A=new P),p||(x=0,u=0,g=0,m=0);let b=a.extractPoints(l),w=b.shape,E=b.holes;if(!Yi.isClockWise(w)){w=w.reverse();for(let re=0,ne=E.length;re<ne;re++){let W=E[re];Yi.isClockWise(W)&&(E[re]=W.reverse())}}function F(re){let W=10000000000000001e-36,Z=re[0];for(let ce=1;ce<=re.length;ce++){let de=ce%re.length,ve=re[de],it=ve.x-Z.x,tt=ve.y-Z.y,I=it*it+tt*tt,C=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(Z.x),Math.abs(Z.y)),H=W*C*C;if(I<=H){re.splice(de,1),ce--;continue}Z=ve}}F(w),E.forEach(F);let z=E.length,O=w;for(let re=0;re<z;re++){let ne=E[re];w=w.concat(ne)}function V(re,ne,W){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ne,W)}let Y=w.length;function N(re,ne,W){let Z,ce,de,ve=re.x-ne.x,it=re.y-ne.y,tt=W.x-re.x,I=W.y-re.y,C=ve*ve+it*it,H=ve*I-it*tt;if(Math.abs(H)>Number.EPSILON){let $=Math.sqrt(C),oe=Math.sqrt(tt*tt+I*I),K=ne.x-it/$,ke=ne.y+ve/$,Me=W.x-I/oe,Fe=W.y+tt/oe,Be=((Me-K)*I-(Fe-ke)*tt)/(ve*I-it*tt);Z=K+ve*Be-re.x,ce=ke+it*Be-re.y;let me=Z*Z+ce*ce;if(me<=2)return new ee(Z,ce);de=Math.sqrt(me/2)}else{let $=!1;ve>Number.EPSILON?tt>Number.EPSILON&&($=!0):ve<-Number.EPSILON?tt<-Number.EPSILON&&($=!0):Math.sign(it)===Math.sign(I)&&($=!0),$?(Z=-it,ce=ve,de=Math.sqrt(C)):(Z=ve,ce=it,de=Math.sqrt(C/2))}return new ee(Z/de,ce/de)}let te=[];for(let re=0,ne=O.length,W=ne-1,Z=re+1;re<ne;re++,W++,Z++)W===ne&&(W=0),Z===ne&&(Z=0),te[re]=N(O[re],O[W],O[Z]);let ie=[],ae,_e=te.concat();for(let re=0,ne=z;re<ne;re++){let W=E[re];ae=[];for(let Z=0,ce=W.length,de=ce-1,ve=Z+1;Z<ce;Z++,de++,ve++)de===ce&&(de=0),ve===ce&&(ve=0),ae[Z]=N(W[Z],W[de],W[ve]);ie.push(ae),_e=_e.concat(ae)}let Le;if(x===0)Le=Yi.triangulateShape(O,E);else{let re=[],ne=[];for(let W=0;W<x;W++){let Z=W/x,ce=u*Math.cos(Z*Math.PI/2),de=g*Math.sin(Z*Math.PI/2)+m;for(let ve=0,it=O.length;ve<it;ve++){let tt=V(O[ve],te[ve],de);Te(tt.x,tt.y,-ce),Z===0&&re.push(tt)}for(let ve=0,it=z;ve<it;ve++){let tt=E[ve];ae=ie[ve];let I=[];for(let C=0,H=tt.length;C<H;C++){let $=V(tt[C],ae[C],de);Te($.x,$.y,-ce),Z===0&&I.push($)}Z===0&&ne.push(I)}}Le=Yi.triangulateShape(re,ne)}let Je=Le.length,et=g+m;for(let re=0;re<Y;re++){let ne=p?V(w[re],_e[re],et):w[re];M?(T.copy(v.normals[0]).multiplyScalar(ne.x),S.copy(v.binormals[0]).multiplyScalar(ne.y),A.copy(y[0]).add(T).add(S),Te(A.x,A.y,A.z)):Te(ne.x,ne.y,0)}for(let re=1;re<=h;re++)for(let ne=0;ne<Y;ne++){let W=p?V(w[ne],_e[ne],et):w[ne];M?(T.copy(v.normals[re]).multiplyScalar(W.x),S.copy(v.binormals[re]).multiplyScalar(W.y),A.copy(y[re]).add(T).add(S),Te(A.x,A.y,A.z)):Te(W.x,W.y,d/h*re)}for(let re=x-1;re>=0;re--){let ne=re/x,W=u*Math.cos(ne*Math.PI/2),Z=g*Math.sin(ne*Math.PI/2)+m;for(let ce=0,de=O.length;ce<de;ce++){let ve=V(O[ce],te[ce],Z);Te(ve.x,ve.y,d+W)}for(let ce=0,de=E.length;ce<de;ce++){let ve=E[ce];ae=ie[ce];for(let it=0,tt=ve.length;it<tt;it++){let I=V(ve[it],ae[it],Z);M?Te(I.x,I.y+y[h-1].y,y[h-1].x+W):Te(I.x,I.y,d+W)}}}J(),j();function J(){let re=s.length/3;if(p){let ne=0,W=Y*ne;for(let Z=0;Z<Je;Z++){let ce=Le[Z];Ee(ce[2]+W,ce[1]+W,ce[0]+W)}ne=h+x*2,W=Y*ne;for(let Z=0;Z<Je;Z++){let ce=Le[Z];Ee(ce[0]+W,ce[1]+W,ce[2]+W)}}else{for(let ne=0;ne<Je;ne++){let W=Le[ne];Ee(W[2],W[1],W[0])}for(let ne=0;ne<Je;ne++){let W=Le[ne];Ee(W[0]+Y*h,W[1]+Y*h,W[2]+Y*h)}}i.addGroup(re,s.length/3-re,0)}function j(){let re=s.length/3,ne=0;fe(O,ne),ne+=O.length;for(let W=0,Z=E.length;W<Z;W++){let ce=E[W];fe(ce,ne),ne+=ce.length}i.addGroup(re,s.length/3-re,1)}function fe(re,ne){let W=re.length;for(;--W>=0;){let Z=W,ce=W-1;ce<0&&(ce=re.length-1);for(let de=0,ve=h+x*2;de<ve;de++){let it=Y*de,tt=Y*(de+1),I=ne+Z+it,C=ne+ce+it,H=ne+ce+tt,$=ne+Z+tt;nt(I,C,H,$)}}}function Te(re,ne,W){c.push(re),c.push(ne),c.push(W)}function Ee(re,ne,W){It(re),It(ne),It(W);let Z=s.length/3,ce=_.generateTopUV(i,s,Z-3,Z-2,Z-1);U(ce[0]),U(ce[1]),U(ce[2])}function nt(re,ne,W,Z){It(re),It(ne),It(Z),It(ne),It(W),It(Z);let ce=s.length/3,de=_.generateSideWallUV(i,s,ce-6,ce-3,ce-2,ce-1);U(de[0]),U(de[1]),U(de[3]),U(de[1]),U(de[2]),U(de[3])}function It(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function U(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return eM(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gc[s.type]().fromJSON(s)),new n(i,e.options)}},Q_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ee(r,o),new ee(a,c),new ee(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],d=e[i*3+2],p=e[s*3],u=e[s*3+1],g=e[s*3+2],m=e[r*3],x=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ee(o,1-c),new ee(l,1-d),new ee(p,1-g),new ee(m,1-f)]:[new ee(a,1-c),new ee(h,1-d),new ee(u,1-g),new ee(x,1-f)]}};function eM(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pi=class n extends Ya{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ks=class n extends _t{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,d=new P,p=new ee,u=new P,g=new P,m=new P,x=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,u.x=f*1,u.y=-x,u.z=f*0,m.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(m.x,m.y,m.z);break;default:x=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,u.x=f*1,u.y=-x,u.z=f*0,g.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),c.push(u.x,u.y,u.z),m.copy(g)}for(let _=0;_<=t;_++){let y=i+_*h*s,M=Math.sin(y),v=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*M,d.y=e[S].y,d.z=e[S].x*v,o.push(d.x,d.y,d.z),p.x=_/t,p.y=S/(e.length-1),a.push(p.x,p.y);let T=c[3*S+0]*M,A=c[3*S+1],b=c[3*S+0]*v;l.push(T,A,b)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,v=M,S=M+e.length,T=M+e.length+1,A=M+1;r.push(v,S,A),r.push(T,A,S)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},js=class n extends Ya{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},hn=class n extends _t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=e/a,p=t/c,u=[],g=[],m=[],x=[];for(let f=0;f<h;f++){let _=f*p-o;for(let y=0;y<l;y++){let M=y*d-r;g.push(M,-_,0),m.push(0,0,1),x.push(y/a),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let y=_+l*f,M=_+l*(f+1),v=_+1+l*(f+1),S=_+1+l*f;u.push(y,M,S),u.push(M,v,S)}this.setIndex(u),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(m,3)),this.setAttribute("uv",new He(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Er=class n extends _t{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=e,p=(t-e)/s,u=new P,g=new ee;for(let m=0;m<=s;m++){for(let x=0;x<=i;x++){let f=r+x/i*o;u.x=d*Math.cos(f),u.y=d*Math.sin(f),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=p}for(let m=0;m<s;m++){let x=m*(i+1);for(let f=0;f<i;f++){let _=f+x,y=_,M=_+i+1,v=_+i+2,S=_+1;a.push(y,M,S),a.push(M,v,S)}}this.setIndex(a),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},il=class n extends _t{constructor(e=new Qn([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function l(h){let d=s.length/3,p=h.extractPoints(t),u=p.shape,g=p.holes;Yi.isClockWise(u)===!1&&(u=u.reverse());for(let x=0,f=g.length;x<f;x++){let _=g[x];Yi.isClockWise(_)===!0&&(g[x]=_.reverse())}let m=Yi.triangulateShape(u,g);for(let x=0,f=g.length;x<f;x++){let _=g[x];u=u.concat(_)}for(let x=0,f=u.length;x<f;x++){let _=u[x];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let x=0,f=m.length;x<f;x++){let _=m[x],y=_[0]+d,M=_[1]+d,v=_[2]+d;i.push(y,M,v),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return tM(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function tM(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var le=class n extends _t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new P,p=new P,u=[],g=[],m=[],x=[];for(let f=0;f<=i;f++){let _=[],y=f/i,M=0;f===0&&o===0?M=.5/t:f===i&&c===Math.PI&&(M=-.5/t);for(let v=0;v<=t;v++){let S=v/t;d.x=-e*Math.cos(s+S*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),m.push(p.x,p.y,p.z),x.push(S+M,1-y),_.push(l++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let y=h[f][_+1],M=h[f][_],v=h[f+1][_],S=h[f+1][_+1];(f!==0||o>0)&&u.push(y,M,S),(f!==i-1||c<Math.PI)&&u.push(M,v,S)}this.setIndex(u),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(m,3)),this.setAttribute("uv",new He(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ue=class n extends _t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,d=new P,p=new P;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let m=g/s*r,x=u/i*Math.PI*2;d.x=(e+t*Math.cos(x))*Math.cos(m),d.y=(e+t*Math.cos(x))*Math.sin(m),d.z=t*Math.sin(x),a.push(d.x,d.y,d.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let m=(s+1)*u+g-1,x=(s+1)*(u-1)+g-1,f=(s+1)*(u-1)+g,_=(s+1)*u+g;o.push(m,x,_),o.push(x,f,_)}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ar=class n extends _t{constructor(e=new Ka(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new ee,h=new P,d=[],p=[],u=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(u,2));function m(){for(let y=0;y<t;y++)x(y);x(r===!1?t:0),_(),f()}function x(y){h=e.getPointAt(y/t,h);let M=o.normals[y],v=o.binormals[y];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,A=Math.sin(T),b=-Math.cos(T);c.x=b*M.x+A*v.x,c.y=b*M.y+A*v.y,c.z=b*M.z+A*v.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,d.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){let v=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),T=(s+1)*y+M,A=(s+1)*(y-1)+M;g.push(v,S,A),g.push(S,T,A)}}function _(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)l.x=y/t,l.y=M/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ge=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=h0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends Ge{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Hc=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function nM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends Cr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kf,endingEnd:kf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gf:r=e,a=2*t-i;break;case Vf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gf:o=e,c=2*i-t;break;case Vf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),m=g*g,x=m*g,f=-p*x+2*p*m-p*g,_=(1+p)*x+(-1.5-2*p)*m+(-.5+p)*g+1,y=(-1-u)*x+(1.5+u)*m+.5*g,M=u*x-u*m;for(let v=0;v!==a;++v)r[v]=f*o[h+v]+_*o[l+v]+y*o[c+v]+M*o[d+v];return r}},qc=class extends Cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),d=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*d+o[c+p]*h;return r}},Yc=class extends Cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wc(t,this.TimeBufferType),this.values=wc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wc(e.times,Array),values:wc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case Cc:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&nM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,p=d-i,u=d+i;for(let g=0;g!==i;++g){let m=t[d+g];if(m!==t[p+g]||m!==t[u+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,p=o*i;for(let u=0;u!==i;++u)t[p+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Cc;var Qs=class extends ei{constructor(e,t,i){super(e,t,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Ia;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};Zc.prototype.ValueTypeName="color";var $c=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};$c.prototype.ValueTypeName="number";var Jc=class extends Cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ai.slerpFlat(r,0,o,l-a,o,l,c);return r}},rl=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends ei{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Ia;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};Kc.prototype.ValueTypeName="vector";var jc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sg=new jc,Qc=class{constructor(e){this.manager=e!==void 0?e:sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var eh=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var zf=new ft,sm=new P,rm=new P,Zf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(sm),rm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rm),t.updateMatrixWorld(),zf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ol=class extends Ba{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$f=class extends Zf{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},al=class extends eh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new $f}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var th=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var y0="\\[\\]\\.:\\/",iM=new RegExp("["+y0+"]","g"),_0="[^"+y0+"]",sM="[^"+y0.replace("\\.","")+"]",rM=/((?:WC+[\/:])*)/.source.replace("WC",_0),oM=/(WCOD+)?/.source.replace("WCOD",sM),aM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_0),lM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_0),cM=new RegExp("^"+rM+oM+aM+lM+"$"),hM=["material","materials","bones","map"],Jf=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iM,"")}static parseTrackName(e){let t=cM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Jf;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v3=new Float32Array(1);var om=new ft,ll=class{constructor(e,t,i=0,s=1/0){this.ray=new $s(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(om),this}intersectObject(e,t=!0,i=[]){return Kf(e,this,i,t),i.sort(am),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Kf(e[s],this,i,t);return i.sort(am),i}};function am(n,e){return n.distance-e.distance}function Kf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Kf(r[o],e,t,!0)}}function M0(n,e,t,i){let s=uM(i);switch(t){case a0:return n*e;case mh:return n*e/s.components*s.byteLength;case gh:return n*e/s.components*s.byteLength;case c0:return n*e*2/s.components*s.byteLength;case xh:return n*e*2/s.components*s.byteLength;case l0:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case yh:return n*e*4/s.components*s.byteLength;case dl:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mh:case bh:return Math.max(n,16)*Math.max(e,8)/4;case _h:case vh:return Math.max(n,8)*Math.max(e,8)/2;case wh:case Sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kh:case Gh:case Vh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hh:case Wh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xh:case qh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uM(n){switch(n){case Di:case i0:return{byteLength:1,components:1};case Uo:case s0:case No:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case tr:case fh:case ui:return{byteLength:4,components:1};case r0:case o0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gM(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){let g=d[p],m=d[u];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++p,d[p]=m)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){let m=d[u];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yM=`#ifdef USE_ALPHAHASH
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
#endif`,_M=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,MM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wM=`#ifdef USE_AOMAP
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
#endif`,SM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TM=`#ifdef USE_BATCHING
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
#endif`,EM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IM=`#ifdef USE_IRIDESCENCE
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
#endif`,PM=`#ifdef USE_BUMPMAP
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
#endif`,LM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,DM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,FM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,BM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,OM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kM=`#define PI 3.141592653589793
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
} // validated`,GM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,VM=`vec3 transformedNormal = objectNormal;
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
#endif`,HM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YM="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$M=`#ifdef USE_ENVMAP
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
#endif`,JM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,KM=`#ifdef USE_ENVMAP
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
#endif`,jM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,QM=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`struct PhysicalMaterial {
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
}`,gv=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ov=`#ifdef USE_NORMALMAP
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
#endif`,kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t2=`float getShadowMask() {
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
}`,n2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i2=`#ifdef USE_SKINNING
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
#endif`,s2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r2=`#ifdef USE_SKINNING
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
#endif`,o2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h2=`#ifdef USE_TRANSMISSION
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
#endif`,u2=`#ifdef USE_TRANSMISSION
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
#endif`,f2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x2=`uniform sampler2D t2D;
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
}`,y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b2=`#include <common>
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
}`,w2=`#if DEPTH_PACKING == 3200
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
}`,S2=`#define DISTANCE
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
}`,T2=`#define DISTANCE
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
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`uniform float scale;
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
}`,R2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,P2=`uniform vec3 diffuse;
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
}`,L2=`#define LAMBERT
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
}`,D2=`#define LAMBERT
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
}`,U2=`#define MATCAP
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
}`,N2=`#define MATCAP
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
}`,F2=`#define NORMAL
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
}`,B2=`#define NORMAL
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
}`,z2=`#define PHONG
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
}`,O2=`#define PHONG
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
}`,k2=`#define STANDARD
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
}`,G2=`#define STANDARD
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
}`,V2=`#define TOON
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
}`,H2=`#define TOON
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
}`,W2=`uniform float size;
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
}`,X2=`uniform vec3 diffuse;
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
}`,q2=`#include <common>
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
}`,Y2=`uniform vec3 color;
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
}`,Z2=`uniform float rotation;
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
}`,$2=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:xM,alphahash_pars_fragment:yM,alphamap_fragment:_M,alphamap_pars_fragment:MM,alphatest_fragment:vM,alphatest_pars_fragment:bM,aomap_fragment:wM,aomap_pars_fragment:SM,batching_pars_vertex:TM,batching_vertex:EM,begin_vertex:AM,beginnormal_vertex:CM,bsdfs:RM,iridescence_fragment:IM,bumpmap_pars_fragment:PM,clipping_planes_fragment:LM,clipping_planes_pars_fragment:DM,clipping_planes_pars_vertex:UM,clipping_planes_vertex:NM,color_fragment:FM,color_pars_fragment:BM,color_pars_vertex:zM,color_vertex:OM,common:kM,cube_uv_reflection_fragment:GM,defaultnormal_vertex:VM,displacementmap_pars_vertex:HM,displacementmap_vertex:WM,emissivemap_fragment:XM,emissivemap_pars_fragment:qM,colorspace_fragment:YM,colorspace_pars_fragment:ZM,envmap_fragment:$M,envmap_common_pars_fragment:JM,envmap_pars_fragment:KM,envmap_pars_vertex:jM,envmap_physical_pars_fragment:cv,envmap_vertex:QM,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:rv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:fv,lights_phong_pars_fragment:dv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:xv,lights_fragment_end:yv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:vv,logdepthbuf_vertex:bv,map_fragment:wv,map_pars_fragment:Sv,map_particle_fragment:Tv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Rv,morphcolor_vertex:Iv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Dv,normal_fragment_begin:Uv,normal_fragment_maps:Nv,normal_pars_fragment:Fv,normal_pars_vertex:Bv,normal_vertex:zv,normalmap_pars_fragment:Ov,clearcoat_normal_fragment_begin:kv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Vv,iridescence_pars_fragment:Hv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:qv,project_vertex:Yv,dithering_fragment:Zv,dithering_pars_fragment:$v,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:Kv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:e2,shadowmask_pars_fragment:t2,skinbase_vertex:n2,skinning_pars_vertex:i2,skinning_vertex:s2,skinnormal_vertex:r2,specularmap_fragment:o2,specularmap_pars_fragment:a2,tonemapping_fragment:l2,tonemapping_pars_fragment:c2,transmission_fragment:h2,transmission_pars_fragment:u2,uv_pars_fragment:f2,uv_pars_vertex:d2,uv_vertex:p2,worldpos_vertex:m2,background_vert:g2,background_frag:x2,backgroundCube_vert:y2,backgroundCube_frag:_2,cube_vert:M2,cube_frag:v2,depth_vert:b2,depth_frag:w2,distanceRGBA_vert:S2,distanceRGBA_frag:T2,equirect_vert:E2,equirect_frag:A2,linedashed_vert:C2,linedashed_frag:R2,meshbasic_vert:I2,meshbasic_frag:P2,meshlambert_vert:L2,meshlambert_frag:D2,meshmatcap_vert:U2,meshmatcap_frag:N2,meshnormal_vert:F2,meshnormal_frag:B2,meshphong_vert:z2,meshphong_frag:O2,meshphysical_vert:k2,meshphysical_frag:G2,meshtoon_vert:V2,meshtoon_frag:H2,points_vert:W2,points_frag:X2,shadow_vert:q2,shadow_frag:Y2,sprite_vert:Z2,sprite_frag:$2},Se={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},fi={basic:{uniforms:En([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:En([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Q(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:En([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:En([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:En([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Q(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:En([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:En([Se.points,Se.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:En([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:En([Se.common,Se.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:En([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:En([Se.sprite,Se.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:En([Se.common,Se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:En([Se.lights,Se.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};fi.physical={uniforms:En([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Yh={r:0,b:0,g:0},Lr=new Ri,J2=new ft;function K2(n,e,t,i,s,r,o){let a=new Q(0),c=r===!0?0:1,l,h,d=null,p=0,u=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function m(y){let M=!1,v=g(y);v===null?f(a,c):v&&v.isColor&&(f(v,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===ul)?(h===void 0&&(h=new ct(new Rt(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Pr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Lr.copy(M.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J2.makeRotationFromEuler(Lr)),h.material.toneMapped=wt.getTransfer(v.colorSpace)!==Ct,(d!==v||p!==v.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,p=v.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ct(new hn(2,2),new zn({name:"BackgroundMaterial",uniforms:Pr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=wt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,p=v.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,M){y.getRGB(Yh,g0(n)),i.buffers.color.setClear(Yh.r,Yh.g,Yh.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:m,addToRenderList:x,dispose:_}}function j2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(w,E,L,F,z){let O=!1,V=d(F,L,E);r!==V&&(r=V,l(r.object)),O=u(w,F,L,z),O&&g(w,F,L,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(w,E,L,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function d(w,E,L){let F=L.wireframe===!0,z=i[w.id];z===void 0&&(z={},i[w.id]=z);let O=z[E.id];O===void 0&&(O={},z[E.id]=O);let V=O[F];return V===void 0&&(V=p(c()),O[F]=V),V}function p(w){let E=[],L=[],F=[];for(let z=0;z<t;z++)E[z]=0,L[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:F,object:w,attributes:{},index:null}}function u(w,E,L,F){let z=r.attributes,O=E.attributes,V=0,Y=L.getAttributes();for(let N in Y)if(Y[N].location>=0){let ie=z[N],ae=O[N];if(ae===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(ae=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(ae=w.instanceColor)),ie===void 0||ie.attribute!==ae||ae&&ie.data!==ae.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(w,E,L,F){let z={},O=E.attributes,V=0,Y=L.getAttributes();for(let N in Y)if(Y[N].location>=0){let ie=O[N];ie===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor));let ae={};ae.attribute=ie,ie&&ie.data&&(ae.data=ie.data),z[N]=ae,V++}r.attributes=z,r.attributesNum=V,r.index=F}function m(){let w=r.newAttributes;for(let E=0,L=w.length;E<L;E++)w[E]=0}function x(w){f(w,0)}function f(w,E){let L=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;L[w]=1,F[w]===0&&(n.enableVertexAttribArray(w),F[w]=1),z[w]!==E&&(n.vertexAttribDivisor(w,E),z[w]=E)}function _(){let w=r.newAttributes,E=r.enabledAttributes;for(let L=0,F=E.length;L<F;L++)E[L]!==w[L]&&(n.disableVertexAttribArray(L),E[L]=0)}function y(w,E,L,F,z,O,V){V===!0?n.vertexAttribIPointer(w,E,L,z,O):n.vertexAttribPointer(w,E,L,F,z,O)}function M(w,E,L,F){m();let z=F.attributes,O=L.getAttributes(),V=E.defaultAttributeValues;for(let Y in O){let N=O[Y];if(N.location>=0){let te=z[Y];if(te===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(te=w.instanceColor)),te!==void 0){let ie=te.normalized,ae=te.itemSize,_e=e.get(te);if(_e===void 0)continue;let Le=_e.buffer,Je=_e.type,et=_e.bytesPerElement,J=Je===n.INT||Je===n.UNSIGNED_INT||te.gpuType===fh;if(te.isInterleavedBufferAttribute){let j=te.data,fe=j.stride,Te=te.offset;if(j.isInstancedInterleavedBuffer){for(let Ee=0;Ee<N.locationSize;Ee++)f(N.location+Ee,j.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ee=0;Ee<N.locationSize;Ee++)x(N.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let Ee=0;Ee<N.locationSize;Ee++)y(N.location+Ee,ae/N.locationSize,Je,ie,fe*et,(Te+ae/N.locationSize*Ee)*et,J)}else{if(te.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)f(N.location+j,te.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let j=0;j<N.locationSize;j++)x(N.location+j);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let j=0;j<N.locationSize;j++)y(N.location+j,ae/N.locationSize,Je,ie,ae*et,ae/N.locationSize*j*et,J)}}else if(V!==void 0){let ie=V[Y];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(N.location,ie);break;case 3:n.vertexAttrib3fv(N.location,ie);break;case 4:n.vertexAttrib4fv(N.location,ie);break;default:n.vertexAttrib1fv(N.location,ie)}}}}_()}function v(){A();for(let w in i){let E=i[w];for(let L in E){let F=E[L];for(let z in F)h(F[z].object),delete F[z];delete E[L]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let E=i[w.id];for(let L in E){let F=E[L];for(let z in F)h(F[z].object),delete F[z];delete E[L]}delete i[w.id]}function T(w){for(let E in i){let L=i[E];if(L[w.id]===void 0)continue;let F=L[w.id];for(let z in F)h(F[z].object),delete F[z];delete L[w.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:x,disableUnusedAttributes:_}}function Q2(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),t.update(h,i,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];t.update(u,i,1)}function c(l,h,d,p){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,d);let g=0;for(let m=0;m<d;m++)g+=h[m]*p[m];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function eb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ti&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===No&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Di&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ui&&!A)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:v,maxSamples:S}}function tb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new li,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||s;return s=p,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,u){let g=d.clippingPlanes,m=d.clipIntersection,x=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{let _=r?0:i,y=_*4,M=f.clippingState||null;c.value=M,M=h(g,p,y,u);for(let v=0;v!==y;++v)M[v]=t[v];f.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,p,u,g){let m=d!==null?d.length:0,x=null;if(m!==0){if(x=c.value,g!==!0||x===null){let f=u+m*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<f)&&(x=new Float32Array(f));for(let y=0,M=u;y!==m;++y,M+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(x,M),x[M+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}}function nb(n){let e=new WeakMap;function t(o,a){return a===Do?o.mapping=Rr:a===hh&&(o.mapping=Ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Do||a===hh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Uc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ko=4,rg=[.125,.215,.35,.446,.526,.582],Nr=20,v0=new ol,og=new Q,b0=null,w0=0,S0=0,T0=!1,Ur=(1+Math.sqrt(5))/2,Oo=1/Ur,ag=[new P(-Ur,Oo,0),new P(Ur,Oo,0),new P(-Oo,0,Ur),new P(Oo,0,Ur),new P(0,Ur,-Oo),new P(0,Ur,Oo),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ib=new P,Vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ib}=r;b0=this._renderer.getRenderTarget(),w0=this._renderer.getActiveCubeFace(),S0=this._renderer.getActiveMipmapLevel(),T0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(b0,w0,S0),this._renderer.xr.enabled=T0,e.scissorTest=!1,Zh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),b0=this._renderer.getRenderTarget(),w0=this._renderer.getActiveCubeFace(),S0=this._renderer.getActiveMipmapLevel(),T0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:No,format:ti,colorSpace:br,depthBuffer:!1},s=lg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sb(r)),this._blurMaterial=rb(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,v0)}_sceneToCubeUV(e,t,i,s,r){let c=new Mn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,u=d.toneMapping;d.getClearColor(og),d.toneMapping=Li,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let m=new pt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),x=new ct(new Rt,m),f=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,f=!0):(m.color.copy(og),f=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let v=this._cubeSize;Zh(s,M*v,y>2?v:0,v,v),d.setRenderTarget(s),f&&d.render(x,c),d.render(e,c)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=p,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Rr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Zh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,v0)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ag[(s-r-1)%ag.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ct(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Nr-1),m=r/g,x=isFinite(r)?1+Math.floor(h*m):Nr;x>Nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Nr}`);let f=[],_=0;for(let T=0;T<Nr;++T){let A=T/m,b=Math.exp(-A*A/2);f.push(b),T===0?_+=b:T<x&&(_+=2*b)}for(let T=0;T<f.length;T++)f[T]=f[T]/_;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-i;let M=this._sizeLods[s],v=3*M*(s>y-ko?s-y+ko:0),S=4*(this._cubeSize-M);Zh(t,v,S,3*M,2*M),c.setRenderTarget(t),c.render(d,v0)}};function sb(n){let e=[],t=[],i=[],s=n,r=n-ko+1+rg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ko?c=rg[o-n+ko-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,m=3,x=2,f=1,_=new Float32Array(m*g*u),y=new Float32Array(x*g*u),M=new Float32Array(f*g*u);for(let S=0;S<u;S++){let T=S%3*2/3-1,A=S>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(b,m*g*S),y.set(p,x*g*S);let w=[S,S,S,S,S,S];M.set(w,f*g*S)}let v=new _t;v.setAttribute("position",new ut(_,m)),v.setAttribute("uv",new ut(y,x)),v.setAttribute("faceIndex",new ut(M,f)),e.push(v),s>ko&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lg(n,e,t){let i=new Zi(n,e,t);return i.texture.mapping=ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function rb(n,e,t){let i=new Float32Array(Nr),s=new P(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:N0(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function cg(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:N0(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function hg(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:N0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function N0(){return`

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
	`}function ob(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Do||c===hh,h=c===Rr||c===Ir;if(l||h){let d=e.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Vo(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Vo(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ab(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lb(n,e,t,i){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(e.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(d){let p=d.attributes;for(let u in p)e.update(p[u],n.ARRAY_BUFFER)}function l(d){let p=[],u=d.index,g=d.attributes.position,m=0;if(u!==null){let _=u.array;m=u.version;for(let y=0,M=_.length;y<M;y+=3){let v=_[y+0],S=_[y+1],T=_[y+2];p.push(v,S,S,T,T,v)}}else if(g!==void 0){let _=g.array;m=g.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let v=y+0,S=y+1,T=y+2;p.push(v,S,S,T,T,v)}}else return;let x=new(m0(p)?Fa:Na)(p,1);x.version=m;let f=r.get(d);f&&e.remove(f),r.set(d,x)}function h(d){let p=r.get(d);if(p){let u=d.index;u!==null&&p.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function cb(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){n.drawElements(i,u,r,p*o),t.update(u,i,1)}function l(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,p*o,g),t.update(u,i,g))}function h(p,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,g);let x=0;for(let f=0;f<g;f++)x+=u[f];t.update(x,i,1)}function d(p,u,g,m){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<p.length;f++)l(p[f]/o,u[f],m[f]);else{x.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,m,0,g);let f=0;for(let _=0;_<g;_++)f+=u[_]*m[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function hb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ub(n,e,t){let i=new WeakMap,s=new Lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==d){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let M=a.attributes.position.count*y,v=1;M>e.maxTextureSize&&(v=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*v*4*d),T=new Ua(S,M,v,d);T.type=ui,T.needsUpdate=!0;let A=y*4;for(let w=0;w<d;w++){let E=x[w],L=f[w],F=_[w],z=M*v*4*w;for(let O=0;O<E.count;O++){let V=O*A;u===!0&&(s.fromBufferAttribute(E,O),S[z+V+0]=s.x,S[z+V+1]=s.y,S[z+V+2]=s.z,S[z+V+3]=0),g===!0&&(s.fromBufferAttribute(L,O),S[z+V+4]=s.x,S[z+V+5]=s.y,S[z+V+6]=s.z,S[z+V+7]=0),m===!0&&(s.fromBufferAttribute(F,O),S[z+V+8]=s.x,S[z+V+9]=s.y,S[z+V+10]=s.z,S[z+V+11]=F.itemSize===4?s.w:1)}}p={count:d,texture:T,size:new ee(M,v)},i.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function fb(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Rg=new fn,ug=new Xa(1,1),Ig=new Ua,Pg=new Lc,Lg=new za,fg=[],dg=[],pg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);function Ho(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=fg[s];if(r===void 0&&(r=new Float32Array(s),fg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kh(n,e){let t=dg[e];t===void 0&&(t=new Int32Array(e),dg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function xb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;gg.set(i),n.uniformMatrix2fv(this.addr,!1,gg),pn(t,i)}}function yb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;mg.set(i),n.uniformMatrix3fv(this.addr,!1,mg),pn(t,i)}}function _b(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;pg.set(i),n.uniformMatrix4fv(this.addr,!1,pg),pn(t,i)}}function Mb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function Sb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function Ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function Cb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ug.compareFunction=u0,r=ug):r=Rg,t.setTexture2D(e||r,s)}function Rb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pg,s)}function Ib(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Lg,s)}function Pb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ig,s)}function Lb(n){switch(n){case 5126:return db;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return xb;case 35675:return yb;case 35676:return _b;case 5124:case 35670:return Mb;case 35667:case 35671:return vb;case 35668:case 35672:return bb;case 35669:case 35673:return wb;case 5125:return Sb;case 36294:return Tb;case 36295:return Eb;case 36296:return Ab;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Pb}}function Db(n,e){n.uniform1fv(this.addr,e)}function Ub(n,e){let t=Ho(e,this.size,2);n.uniform2fv(this.addr,t)}function Nb(n,e){let t=Ho(e,this.size,3);n.uniform3fv(this.addr,t)}function Fb(n,e){let t=Ho(e,this.size,4);n.uniform4fv(this.addr,t)}function Bb(n,e){let t=Ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zb(n,e){let t=Ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ob(n,e){let t=Ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kb(n,e){n.uniform1iv(this.addr,e)}function Gb(n,e){n.uniform2iv(this.addr,e)}function Vb(n,e){n.uniform3iv(this.addr,e)}function Hb(n,e){n.uniform4iv(this.addr,e)}function Wb(n,e){n.uniform1uiv(this.addr,e)}function Xb(n,e){n.uniform2uiv(this.addr,e)}function qb(n,e){n.uniform3uiv(this.addr,e)}function Yb(n,e){n.uniform4uiv(this.addr,e)}function Zb(n,e,t){let i=this.cache,s=e.length,r=Kh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Rg,r[o])}function $b(n,e,t){let i=this.cache,s=e.length,r=Kh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pg,r[o])}function Jb(n,e,t){let i=this.cache,s=e.length,r=Kh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Lg,r[o])}function Kb(n,e,t){let i=this.cache,s=e.length,r=Kh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ig,r[o])}function jb(n){switch(n){case 5126:return Db;case 35664:return Ub;case 35665:return Nb;case 35666:return Fb;case 35674:return Bb;case 35675:return zb;case 35676:return Ob;case 5124:case 35670:return kb;case 35667:case 35671:return Gb;case 35668:case 35672:return Vb;case 35669:case 35673:return Hb;case 5125:return Wb;case 36294:return Xb;case 36295:return qb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Kb}}var A0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Lb(t.type)}},C0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jb(t.type)}},R0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},E0=/(\w+)(\])?(\[|\.)?/g;function xg(n,e){n.seq.push(e),n.map[e.id]=e}function Qb(n,e,t){let i=n.name,s=i.length;for(E0.lastIndex=0;;){let r=E0.exec(i),o=E0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xg(t,l===void 0?new A0(a,n,e):new C0(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new R0(a),xg(t,d)),t=d}}}var Go=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qb(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function yg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ew=37297,tw=0;function nw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var _g=new rt;function iw(n){wt._getMatrix(_g,wt.workingColorSpace,n);let e=`mat3( ${_g.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nw(n.getShaderSource(e),a)}else return r}function sw(n,e){let t=iw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rw(n,e){let t;switch(e){case Pm:t="Linear";break;case Lm:t="Reinhard";break;case Dm:t="Cineon";break;case ch:t="ACESFilmic";break;case Nm:t="AgX";break;case Fm:t="Neutral";break;case Um:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $h=new P;function ow(){wt.getLuminanceCoefficients($h);let n=$h.x.toFixed(4),e=$h.y.toFixed(4),t=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function lw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xl(n){return n!==""}function vg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hw=/^[ \t]*#include +<([\w\d./]+)>/gm;function I0(n){return n.replace(hw,fw)}var uw=new Map;function fw(n,e){let t=ot[e];if(t===void 0){let i=uw.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return I0(t)}var dw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wg(n){return n.replace(dw,pw)}function pw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sg(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===hm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function gw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rr:case Ir:e="ENVMAP_TYPE_CUBE";break;case ul:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xw(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ir&&(e="ENVMAP_MODE_REFRACTION"),e}function yw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case t0:e="ENVMAP_BLENDING_MULTIPLY";break;case Rm:e="ENVMAP_BLENDING_MIX";break;case Im:e="ENVMAP_BLENDING_ADD";break}return e}function _w(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Mw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=mw(t),l=gw(t),h=xw(t),d=yw(t),p=_w(t),u=aw(t),g=lw(r),m=s.createProgram(),x,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xl).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xl).join(`
`),f.length>0&&(f+=`
`)):(x=[Sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),f=[Sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ot.tonemapping_pars_fragment:"",t.toneMapping!==Li?rw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,sw("linearToOutputTexel",t.outputColorSpace),ow(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),o=I0(o),o=vg(o,t),o=bg(o,t),a=I0(a),a=vg(a,t),a=bg(a,t),o=wg(o),a=wg(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===d0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===d0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+x+o,M=_+f+a,v=yg(s,s.VERTEX_SHADER,y),S=yg(s,s.FRAGMENT_SHADER,M);s.attachShader(m,v),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(v)||"",z=s.getShaderInfoLog(S)||"",O=L.trim(),V=F.trim(),Y=z.trim(),N=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,S);else{let ie=Mg(s,v,"vertex"),ae=Mg(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+ie+`
`+ae)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||Y==="")&&(te=!1);te&&(E.diagnostics={runnable:N,programLog:O,vertexShader:{log:V,prefix:x},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(v),s.deleteShader(S),A=new Go(s,m),b=cw(s,m)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,ew)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tw++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=S,this}var vw=0,P0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new L0(e),t.set(e,i)),i}},L0=class{constructor(e){this.id=vw++,this.code=e,this.usedTimes=0}};function bw(n,e,t,i,s,r,o){let a=new wo,c=new P0,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function x(b,w,E,L,F){let z=L.fog,O=F.geometry,V=b.isMeshStandardMaterial?L.environment:null,Y=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),N=Y&&Y.mapping===ul?Y.image.height:null,te=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let ie=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ae=ie!==void 0?ie.length:0,_e=0;O.morphAttributes.position!==void 0&&(_e=1),O.morphAttributes.normal!==void 0&&(_e=2),O.morphAttributes.color!==void 0&&(_e=3);let Le,Je,et,J;if(te){let Tt=fi[te];Le=Tt.vertexShader,Je=Tt.fragmentShader}else Le=b.vertexShader,Je=b.fragmentShader,c.update(b),et=c.getVertexShaderID(b),J=c.getFragmentShaderID(b);let j=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Te=F.isInstancedMesh===!0,Ee=F.isBatchedMesh===!0,nt=!!b.map,It=!!b.matcap,U=!!Y,re=!!b.aoMap,ne=!!b.lightMap,W=!!b.bumpMap,Z=!!b.normalMap,ce=!!b.displacementMap,de=!!b.emissiveMap,ve=!!b.metalnessMap,it=!!b.roughnessMap,tt=b.anisotropy>0,I=b.clearcoat>0,C=b.dispersion>0,H=b.iridescence>0,$=b.sheen>0,oe=b.transmission>0,K=tt&&!!b.anisotropyMap,ke=I&&!!b.clearcoatMap,Me=I&&!!b.clearcoatNormalMap,Fe=I&&!!b.clearcoatRoughnessMap,Be=H&&!!b.iridescenceMap,me=H&&!!b.iridescenceThicknessMap,Re=$&&!!b.sheenColorMap,je=$&&!!b.sheenRoughnessMap,Ve=!!b.specularMap,Ae=!!b.specularColorMap,lt=!!b.specularIntensityMap,B=oe&&!!b.transmissionMap,ye=oe&&!!b.thicknessMap,we=!!b.gradientMap,De=!!b.alphaMap,ge=b.alphaTest>0,se=!!b.alphaHash,ze=!!b.extensions,st=Li;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=n.toneMapping);let Ot={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:Le,fragmentShader:Je,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Ee,batchingColor:Ee&&F._colorsTexture!==null,instancing:Te,instancingColor:Te&&F.instanceColor!==null,instancingMorph:Te&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:br,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:It,envMap:U,envMapMode:U&&Y.mapping,envMapCubeUVHeight:N,aoMap:re,lightMap:ne,bumpMap:W,normalMap:Z,displacementMap:p&&ce,emissiveMap:de,normalMapObjectSpace:Z&&b.normalMapType===Gm,normalMapTangentSpace:Z&&b.normalMapType===h0,metalnessMap:ve,roughnessMap:it,anisotropy:tt,anisotropyMap:K,clearcoat:I,clearcoatMap:ke,clearcoatNormalMap:Me,clearcoatRoughnessMap:Fe,dispersion:C,iridescence:H,iridescenceMap:Be,iridescenceThicknessMap:me,sheen:$,sheenColorMap:Re,sheenRoughnessMap:je,specularMap:Ve,specularColorMap:Ae,specularIntensityMap:lt,transmission:oe,transmissionMap:B,thicknessMap:ye,gradientMap:we,opaque:b.transparent===!1&&b.blending===Mr&&b.alphaToCoverage===!1,alphaMap:De,alphaTest:ge,alphaHash:se,combine:b.combine,mapUv:nt&&m(b.map.channel),aoMapUv:re&&m(b.aoMap.channel),lightMapUv:ne&&m(b.lightMap.channel),bumpMapUv:W&&m(b.bumpMap.channel),normalMapUv:Z&&m(b.normalMap.channel),displacementMapUv:ce&&m(b.displacementMap.channel),emissiveMapUv:de&&m(b.emissiveMap.channel),metalnessMapUv:ve&&m(b.metalnessMap.channel),roughnessMapUv:it&&m(b.roughnessMap.channel),anisotropyMapUv:K&&m(b.anisotropyMap.channel),clearcoatMapUv:ke&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:Me&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:me&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:je&&m(b.sheenRoughnessMap.channel),specularMapUv:Ve&&m(b.specularMap.channel),specularColorMapUv:Ae&&m(b.specularColorMap.channel),specularIntensityMapUv:lt&&m(b.specularIntensityMap.channel),transmissionMapUv:B&&m(b.transmissionMap.channel),thicknessMapUv:ye&&m(b.thicknessMap.channel),alphaMapUv:De&&m(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Z||tt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(nt||De),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:_e,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&wt.getTransfer(b.map.colorSpace)===Ct,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&wt.getTransfer(b.emissiveMap.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dt,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function f(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)w.push(E),w.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(_(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let w=g[b.type],E;if(w){let L=fi[w];E=jm.clone(L.uniforms)}else E=b.uniforms;return E}function v(b,w){let E;for(let L=0,F=h.length;L<F;L++){let z=h[L];if(z.cacheKey===w){E=z,++E.usedTimes;break}}return E===void 0&&(E=new Mw(n,w,b,r),h.push(E)),E}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:M,acquireProgram:v,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function ww(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Sw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Eg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,p,u,g,m,x){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:g,renderOrder:d.renderOrder,z:m,group:x},n[e]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=m,f.group=x),e++,f}function a(d,p,u,g,m,x){let f=o(d,p,u,g,m,x);u.transmission>0?i.push(f):u.transparent===!0?s.push(f):t.push(f)}function c(d,p,u,g,m,x){let f=o(d,p,u,g,m,x);u.transmission>0?i.unshift(f):u.transparent===!0?s.unshift(f):t.unshift(f)}function l(d,p){t.length>1&&t.sort(d||Sw),i.length>1&&i.sort(p||Tg),s.length>1&&s.sort(p||Tg)}function h(){for(let d=e,p=n.length;d<p;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Tw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Eg,n.set(i,[o])):s>=r.length?(o=new Eg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ew(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Q};break;case"SpotLight":t={position:new P,direction:new P,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Q,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":t={color:new Q,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Aw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cw=0;function Rw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iw(n){let e=new Ew,t=Aw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new ft,o=new ft;function a(l){let h=0,d=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,g=0,m=0,x=0,f=0,_=0,y=0,M=0,v=0,S=0,T=0;l.sort(Rw);for(let b=0,w=l.length;b<w;b++){let E=l[b],L=E.color,F=E.intensity,z=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=L.r*F,d+=L.g*F,p+=L.b*F;else if(E.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(E.sh.coefficients[V],F);T++}else if(E.isDirectionalLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Y=E.shadow,N=t.get(E);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=O,i.directionalShadowMatrix[u]=E.shadow.matrix,_++}i.directional[u]=V,u++}else if(E.isSpotLight){let V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(L).multiplyScalar(F),V.distance=z,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,i.spot[m]=V;let Y=E.shadow;if(E.map&&(i.spotLightMap[v]=E.map,v++,Y.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[m]=Y.matrix,E.castShadow){let N=t.get(E);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,i.spotShadow[m]=N,i.spotShadowMap[m]=O,M++}m++}else if(E.isRectAreaLight){let V=e.get(E);V.color.copy(L).multiplyScalar(F),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),i.rectArea[x]=V,x++}else if(E.isPointLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let Y=E.shadow,N=t.get(E);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,N.shadowCameraNear=Y.camera.near,N.shadowCameraFar=Y.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=E.shadow.matrix,y++}i.point[g]=V,g++}else if(E.isHemisphereLight){let V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(F),V.groundColor.copy(E.groundColor).multiplyScalar(F),i.hemi[f]=V,f++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==u||A.pointLength!==g||A.spotLength!==m||A.rectAreaLength!==x||A.hemiLength!==f||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==M||A.numSpotMaps!==v||A.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=m,i.rectArea.length=x,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+v-S,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,A.directionalLength=u,A.pointLength=g,A.spotLength=m,A.rectAreaLength=x,A.hemiLength=f,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=M,A.numSpotMaps=v,A.numLightProbes=T,i.version=Cw++)}function c(l,h){let d=0,p=0,u=0,g=0,m=0,x=h.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let y=l[f];if(y.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(y.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(y.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),p++}else if(y.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:a,setupView:c,state:i}}function Ag(n){let e=new Iw(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Pw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ag(n),e.set(s,[a])):r>=o.length?(a=new Ag(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Lw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dw=`uniform sampler2D shadow_pass;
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
}`;function Uw(n,e,t){let i=new Co,s=new ee,r=new ee,o=new Lt,a=new Hc({depthPacking:km}),c=new Wc,l={},h=t.maxTextureSize,d={[_s]:vn,[vn]:_s,[Dt]:Dt},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Lw,fragmentShader:Dw}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ct(g,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let f=this.type;this.render=function(S,T,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ws),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=f!==Ji&&this.type===Ji,z=f===Ji&&this.type!==Ji;for(let O=0,V=S.length;O<V;O++){let Y=S[O],N=Y.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let te=N.getFrameExtents();if(s.multiply(te),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,N.mapSize.y=r.y)),N.map===null||F===!0||z===!0){let ae=this.type!==Ji?{minFilter:Bn,magFilter:Bn}:{};N.map!==null&&N.map.dispose(),N.map=new Zi(s.x,s.y,ae),N.map.texture.name=Y.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let ie=N.getViewportCount();for(let ae=0;ae<ie;ae++){let _e=N.getViewport(ae);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),L.viewport(o),N.updateMatrices(Y,ae),i=N.getFrustum(),M(T,A,N.camera,Y,this.type)}N.isPointLightShadow!==!0&&this.type===Ji&&_(N,A),N.needsUpdate=!1}f=this.type,x.needsUpdate=!1,n.setRenderTarget(b,w,E)};function _(S,T){let A=e.update(m);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Zi(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,A,p,m,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,A,u,m,null)}function y(S,T,A,b){let w=null,E=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=w.uuid,F=T.uuid,z=l[L];z===void 0&&(z={},l[L]=z);let O=z[F];O===void 0&&(O=w.clone(),z[F]=O,T.addEventListener("dispose",v)),w=O}if(w.visible=T.visible,w.wireframe=T.wireframe,b===Ji?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:d[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=A}return w}function M(S,T,A,b,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Ji)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let F=e.update(S),z=S.material;if(Array.isArray(z)){let O=F.groups;for(let V=0,Y=O.length;V<Y;V++){let N=O[V],te=z[N.materialIndex];if(te&&te.visible){let ie=y(S,te,b,w);S.onBeforeShadow(n,S,T,A,F,ie,N),n.renderBufferDirect(A,null,F,ie,S,N),S.onAfterShadow(n,S,T,A,F,ie,N)}}}else if(z.visible){let O=y(S,z,b,w);S.onBeforeShadow(n,S,T,A,F,O,null),n.renderBufferDirect(A,null,F,O,S,null),S.onAfterShadow(n,S,T,A,F,O,null)}}let L=S.children;for(let F=0,z=L.length;F<z;F++)M(L[F],T,A,b,w)}function v(S){S.target.removeEventListener("dispose",v);for(let A in l){let b=l[A],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var Nw={[nh]:ih,[sh]:ah,[rh]:lh,[vr]:oh,[ih]:nh,[ah]:sh,[lh]:rh,[oh]:vr};function Fw(n,e){function t(){let B=!1,ye=new Lt,we=null,De=new Lt(0,0,0,0);return{setMask:function(ge){we!==ge&&!B&&(n.colorMask(ge,ge,ge,ge),we=ge)},setLocked:function(ge){B=ge},setClear:function(ge,se,ze,st,Ot){Ot===!0&&(ge*=st,se*=st,ze*=st),ye.set(ge,se,ze,st),De.equals(ye)===!1&&(n.clearColor(ge,se,ze,st),De.copy(ye))},reset:function(){B=!1,we=null,De.set(-1,0,0,0)}}}function i(){let B=!1,ye=!1,we=null,De=null,ge=null;return{setReversed:function(se){if(ye!==se){let ze=e.get("EXT_clip_control");se?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ye=se;let st=ge;ge=null,this.setClear(st)}},getReversed:function(){return ye},setTest:function(se){se?j(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(se){we!==se&&!B&&(n.depthMask(se),we=se)},setFunc:function(se){if(ye&&(se=Nw[se]),De!==se){switch(se){case nh:n.depthFunc(n.NEVER);break;case ih:n.depthFunc(n.ALWAYS);break;case sh:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case rh:n.depthFunc(n.EQUAL);break;case oh:n.depthFunc(n.GEQUAL);break;case ah:n.depthFunc(n.GREATER);break;case lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=se}},setLocked:function(se){B=se},setClear:function(se){ge!==se&&(ye&&(se=1-se),n.clearDepth(se),ge=se)},reset:function(){B=!1,we=null,De=null,ge=null,ye=!1}}}function s(){let B=!1,ye=null,we=null,De=null,ge=null,se=null,ze=null,st=null,Ot=null;return{setTest:function(Tt){B||(Tt?j(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(Tt){ye!==Tt&&!B&&(n.stencilMask(Tt),ye=Tt)},setFunc:function(Tt,us,qi){(we!==Tt||De!==us||ge!==qi)&&(n.stencilFunc(Tt,us,qi),we=Tt,De=us,ge=qi)},setOp:function(Tt,us,qi){(se!==Tt||ze!==us||st!==qi)&&(n.stencilOp(Tt,us,qi),se=Tt,ze=us,st=qi)},setLocked:function(Tt){B=Tt},setClear:function(Tt){Ot!==Tt&&(n.clearStencil(Tt),Ot=Tt)},reset:function(){B=!1,ye=null,we=null,De=null,ge=null,se=null,ze=null,st=null,Ot=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},p=new WeakMap,u=[],g=null,m=!1,x=null,f=null,_=null,y=null,M=null,v=null,S=null,T=new Q(0,0,0),A=0,b=!1,w=null,E=null,L=null,F=null,z=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(N)[1]),V=Y>=1):N.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),V=Y>=2);let te=null,ie={},ae=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),Le=new Lt().fromArray(ae),Je=new Lt().fromArray(_e);function et(B,ye,we,De){let ge=new Uint8Array(4),se=n.createTexture();n.bindTexture(B,se),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<we;ze++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ye+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return se}let J={};J[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(vr),W(!1),Z(jf),j(n.CULL_FACE),re(ws);function j(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function fe(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Te(B,ye){return d[B]!==ye?(n.bindFramebuffer(B,ye),d[B]=ye,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ye),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ee(B,ye){let we=u,De=!1;if(B){we=p.get(ye),we===void 0&&(we=[],p.set(ye,we));let ge=B.textures;if(we.length!==ge.length||we[0]!==n.COLOR_ATTACHMENT0){for(let se=0,ze=ge.length;se<ze;se++)we[se]=n.COLOR_ATTACHMENT0+se;we.length=ge.length,De=!0}}else we[0]!==n.BACK&&(we[0]=n.BACK,De=!0);De&&n.drawBuffers(we)}function nt(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let It={[Ys]:n.FUNC_ADD,[fm]:n.FUNC_SUBTRACT,[dm]:n.FUNC_REVERSE_SUBTRACT};It[pm]=n.MIN,It[mm]=n.MAX;let U={[gm]:n.ZERO,[xm]:n.ONE,[ym]:n.SRC_COLOR,[Tc]:n.SRC_ALPHA,[Sm]:n.SRC_ALPHA_SATURATE,[bm]:n.DST_COLOR,[Mm]:n.DST_ALPHA,[_m]:n.ONE_MINUS_SRC_COLOR,[Ec]:n.ONE_MINUS_SRC_ALPHA,[wm]:n.ONE_MINUS_DST_COLOR,[vm]:n.ONE_MINUS_DST_ALPHA,[Tm]:n.CONSTANT_COLOR,[Em]:n.ONE_MINUS_CONSTANT_COLOR,[Am]:n.CONSTANT_ALPHA,[Cm]:n.ONE_MINUS_CONSTANT_ALPHA};function re(B,ye,we,De,ge,se,ze,st,Ot,Tt){if(B===ws){m===!0&&(fe(n.BLEND),m=!1);return}if(m===!1&&(j(n.BLEND),m=!0),B!==um){if(B!==x||Tt!==b){if((f!==Ys||M!==Ys)&&(n.blendEquation(n.FUNC_ADD),f=Ys,M=Ys),Tt)switch(B){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hl:n.blendFunc(n.ONE,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case e0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case e0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,y=null,v=null,S=null,T.set(0,0,0),A=0,x=B,b=Tt}return}ge=ge||ye,se=se||we,ze=ze||De,(ye!==f||ge!==M)&&(n.blendEquationSeparate(It[ye],It[ge]),f=ye,M=ge),(we!==_||De!==y||se!==v||ze!==S)&&(n.blendFuncSeparate(U[we],U[De],U[se],U[ze]),_=we,y=De,v=se,S=ze),(st.equals(T)===!1||Ot!==A)&&(n.blendColor(st.r,st.g,st.b,Ot),T.copy(st),A=Ot),x=B,b=!1}function ne(B,ye){B.side===Dt?fe(n.CULL_FACE):j(n.CULL_FACE);let we=B.side===vn;ye&&(we=!we),W(we),B.blending===Mr&&B.transparent===!1?re(ws):re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let De=B.stencilWrite;a.setTest(De),De&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),de(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function W(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function Z(B){B!==lm?(j(n.CULL_FACE),B!==E&&(B===jf?n.cullFace(n.BACK):B===cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),E=B}function ce(B){B!==L&&(V&&n.lineWidth(B),L=B)}function de(B,ye,we){B?(j(n.POLYGON_OFFSET_FILL),(F!==ye||z!==we)&&(n.polygonOffset(ye,we),F=ye,z=we)):fe(n.POLYGON_OFFSET_FILL)}function ve(B){B?j(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function it(B){B===void 0&&(B=n.TEXTURE0+O-1),te!==B&&(n.activeTexture(B),te=B)}function tt(B,ye,we){we===void 0&&(te===null?we=n.TEXTURE0+O-1:we=te);let De=ie[we];De===void 0&&(De={type:void 0,texture:void 0},ie[we]=De),(De.type!==B||De.texture!==ye)&&(te!==we&&(n.activeTexture(we),te=we),n.bindTexture(B,ye||J[B]),De.type=B,De.texture=ye)}function I(){let B=ie[te];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(B){Le.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Le.copy(B))}function je(B){Je.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Je.copy(B))}function Ve(B,ye){let we=l.get(ye);we===void 0&&(we=new WeakMap,l.set(ye,we));let De=we.get(B);De===void 0&&(De=n.getUniformBlockIndex(ye,B.name),we.set(B,De))}function Ae(B,ye){let De=l.get(ye).get(B);c.get(ye)!==De&&(n.uniformBlockBinding(ye,De,B.__bindingPointIndex),c.set(ye,De))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,ie={},d={},p=new WeakMap,u=[],g=null,m=!1,x=null,f=null,_=null,y=null,M=null,v=null,S=null,T=new Q(0,0,0),A=0,b=!1,w=null,E=null,L=null,F=null,z=null,Le.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:fe,bindFramebuffer:Te,drawBuffers:Ee,useProgram:nt,setBlending:re,setMaterial:ne,setFlipSided:W,setCullFace:Z,setLineWidth:ce,setPolygonOffset:de,setScissorTest:ve,activeTexture:it,bindTexture:tt,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:H,texImage2D:Be,texImage3D:me,updateUBOMapping:Ve,uniformBlockBinding:Ae,texStorage2D:Me,texStorage3D:Fe,texSubImage2D:$,texSubImage3D:oe,compressedTexSubImage2D:K,compressedTexSubImage3D:ke,scissor:Re,viewport:je,reset:lt}}function Bw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,C){return u?new OffscreenCanvas(I,C):Da("canvas")}function m(I,C,H){let $=1,oe=tt(I);if((oe.width>H||oe.height>H)&&($=H/Math.max(oe.width,oe.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor($*oe.width),ke=Math.floor($*oe.height);d===void 0&&(d=g(K,ke));let Me=C?g(K,ke):d;return Me.width=K,Me.height=ke,Me.getContext("2d").drawImage(I,0,0,K,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+K+"x"+ke+")."),Me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function x(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,C,H,$,oe=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=C;if(C===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),C===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),C===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),C===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),C===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),C===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),C===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),C===n.RGBA){let ke=oe?Pa:wt.getTransfer($);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=ke===Ct?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(I,C){let H;return I?C===null||C===tr||C===Fo?H=n.DEPTH24_STENCIL8:C===ui?H=n.DEPTH32F_STENCIL8:C===Uo&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===tr||C===Fo?H=n.DEPTH_COMPONENT24:C===ui?H=n.DEPTH_COMPONENT32F:C===Uo&&(H=n.DEPTH_COMPONENT16),H}function v(I,C){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bn&&I.minFilter!==Pn?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function S(I){let C=I.target;C.removeEventListener("dispose",S),A(C),C.isVideoTexture&&h.delete(C)}function T(I){let C=I.target;C.removeEventListener("dispose",T),w(C)}function A(I){let C=i.get(I);if(C.__webglInit===void 0)return;let H=I.source,$=p.get(H);if($){let oe=$[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&b(I),Object.keys($).length===0&&p.delete(H)}i.remove(I)}function b(I){let C=i.get(I);n.deleteTexture(C.__webglTexture);let H=I.source,$=p.get(H);delete $[C.__cacheKey],o.memory.textures--}function w(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(C.__webglFramebuffer[$]))for(let oe=0;oe<C.__webglFramebuffer[$].length;oe++)n.deleteFramebuffer(C.__webglFramebuffer[$][oe]);else n.deleteFramebuffer(C.__webglFramebuffer[$]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[$])}else{if(Array.isArray(C.__webglFramebuffer))for(let $=0;$<C.__webglFramebuffer.length;$++)n.deleteFramebuffer(C.__webglFramebuffer[$]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let $=0;$<C.__webglColorRenderbuffer.length;$++)C.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[$]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let H=I.textures;for(let $=0,oe=H.length;$<oe;$++){let K=i.get(H[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(H[$])}i.remove(I)}let E=0;function L(){E=0}function F(){let I=E;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),E+=1,I}function z(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function O(I,C){let H=i.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,I,C);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+C)}function V(I,C){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){J(H,I,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+C)}function Y(I,C){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){J(H,I,C);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+C)}function N(I,C){let H=i.get(I);if(I.version>0&&H.__version!==I.version){j(H,I,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+C)}let te={[Zs]:n.REPEAT,[qs]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},ie={[Bn]:n.NEAREST,[zm]:n.NEAREST_MIPMAP_NEAREST,[fl]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[uh]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},ae={[Vm]:n.NEVER,[Zm]:n.ALWAYS,[Hm]:n.LESS,[u0]:n.LEQUAL,[Wm]:n.EQUAL,[Ym]:n.GEQUAL,[Xm]:n.GREATER,[qm]:n.NOTEQUAL};function _e(I,C){if(C.type===ui&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Pn||C.magFilter===uh||C.magFilter===fl||C.magFilter===Ki||C.minFilter===Pn||C.minFilter===uh||C.minFilter===fl||C.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,te[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,te[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,te[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ie[C.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ie[C.minFilter]),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ae[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Bn||C.minFilter!==fl&&C.minFilter!==Ki||C.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Le(I,C){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",S));let $=C.source,oe=p.get($);oe===void 0&&(oe={},p.set($,oe));let K=z(C);if(K!==I.__cacheKey){oe[K]===void 0&&(oe[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),oe[K].usedTimes++;let ke=oe[I.__cacheKey];ke!==void 0&&(oe[I.__cacheKey].usedTimes--,ke.usedTimes===0&&b(C)),I.__cacheKey=K,I.__webglTexture=oe[K].texture}return H}function Je(I,C,H){return Math.floor(Math.floor(I/H)/C)}function et(I,C,H,$){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,H,$,C.data);else{K.sort((me,Re)=>me.start-Re.start);let ke=0;for(let me=1;me<K.length;me++){let Re=K[ke],je=K[me],Ve=Re.start+Re.count,Ae=Je(je.start,C.width,4),lt=Je(Re.start,C.width,4);je.start<=Ve+1&&Ae===lt&&Je(je.start+je.count-1,C.width,4)===Ae?Re.count=Math.max(Re.count,je.start+je.count-Re.start):(++ke,K[ke]=je)}K.length=ke+1;let Me=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),Be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let me=0,Re=K.length;me<Re;me++){let je=K[me],Ve=Math.floor(je.start/4),Ae=Math.ceil(je.count/4),lt=Ve%C.width,B=Math.floor(Ve/C.width),ye=Ae,we=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,lt,B,ye,we,H,$,C.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function J(I,C,H){let $=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&($=n.TEXTURE_3D);let oe=Le(I,C),K=C.source;t.bindTexture($,I.__webglTexture,n.TEXTURE0+H);let ke=i.get(K);if(K.version!==ke.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);let Me=wt.getPrimaries(wt.workingColorSpace),Fe=C.colorSpace===Ss?null:wt.getPrimaries(C.colorSpace),Be=C.colorSpace===Ss||Me===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let me=m(C.image,!1,s.maxTextureSize);me=it(C,me);let Re=r.convert(C.format,C.colorSpace),je=r.convert(C.type),Ve=y(C.internalFormat,Re,je,C.colorSpace,C.isVideoTexture);_e($,C);let Ae,lt=C.mipmaps,B=C.isVideoTexture!==!0,ye=ke.__version===void 0||oe===!0,we=K.dataReady,De=v(C,me);if(C.isDepthTexture)Ve=M(C.format===Bo,C.type),ye&&(B?t.texStorage2D(n.TEXTURE_2D,1,Ve,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ve,me.width,me.height,0,Re,je,null));else if(C.isDataTexture)if(lt.length>0){B&&ye&&t.texStorage2D(n.TEXTURE_2D,De,Ve,lt[0].width,lt[0].height);for(let ge=0,se=lt.length;ge<se;ge++)Ae=lt[ge],B?we&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,Re,je,Ae.data):t.texImage2D(n.TEXTURE_2D,ge,Ve,Ae.width,Ae.height,0,Re,je,Ae.data);C.generateMipmaps=!1}else B?(ye&&t.texStorage2D(n.TEXTURE_2D,De,Ve,me.width,me.height),we&&et(C,me,Re,je)):t.texImage2D(n.TEXTURE_2D,0,Ve,me.width,me.height,0,Re,je,me.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){B&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ve,lt[0].width,lt[0].height,me.depth);for(let ge=0,se=lt.length;ge<se;ge++)if(Ae=lt[ge],C.format!==ti)if(Re!==null)if(B){if(we)if(C.layerUpdates.size>0){let ze=M0(Ae.width,Ae.height,C.format,C.type);for(let st of C.layerUpdates){let Ot=Ae.data.subarray(st*ze/Ae.data.BYTES_PER_ELEMENT,(st+1)*ze/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,st,Ae.width,Ae.height,1,Re,Ot)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Ae.width,Ae.height,me.depth,Re,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,Ve,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Ae.width,Ae.height,me.depth,Re,je,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,Ve,Ae.width,Ae.height,me.depth,0,Re,je,Ae.data)}else{B&&ye&&t.texStorage2D(n.TEXTURE_2D,De,Ve,lt[0].width,lt[0].height);for(let ge=0,se=lt.length;ge<se;ge++)Ae=lt[ge],C.format!==ti?Re!==null?B?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,Re,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,Ve,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?we&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,Re,je,Ae.data):t.texImage2D(n.TEXTURE_2D,ge,Ve,Ae.width,Ae.height,0,Re,je,Ae.data)}else if(C.isDataArrayTexture)if(B){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ve,me.width,me.height,me.depth),we)if(C.layerUpdates.size>0){let ge=M0(me.width,me.height,C.format,C.type);for(let se of C.layerUpdates){let ze=me.data.subarray(se*ge/me.data.BYTES_PER_ELEMENT,(se+1)*ge/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,me.width,me.height,1,Re,je,ze)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Re,je,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,me.width,me.height,me.depth,0,Re,je,me.data);else if(C.isData3DTexture)B?(ye&&t.texStorage3D(n.TEXTURE_3D,De,Ve,me.width,me.height,me.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Re,je,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,me.width,me.height,me.depth,0,Re,je,me.data);else if(C.isFramebufferTexture){if(ye)if(B)t.texStorage2D(n.TEXTURE_2D,De,Ve,me.width,me.height);else{let ge=me.width,se=me.height;for(let ze=0;ze<De;ze++)t.texImage2D(n.TEXTURE_2D,ze,Ve,ge,se,0,Re,je,null),ge>>=1,se>>=1}}else if(lt.length>0){if(B&&ye){let ge=tt(lt[0]);t.texStorage2D(n.TEXTURE_2D,De,Ve,ge.width,ge.height)}for(let ge=0,se=lt.length;ge<se;ge++)Ae=lt[ge],B?we&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Re,je,Ae):t.texImage2D(n.TEXTURE_2D,ge,Ve,Re,je,Ae);C.generateMipmaps=!1}else if(B){if(ye){let ge=tt(me);t.texStorage2D(n.TEXTURE_2D,De,Ve,ge.width,ge.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,je,me)}else t.texImage2D(n.TEXTURE_2D,0,Ve,Re,je,me);x(C)&&f($),ke.__version=K.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function j(I,C,H){if(C.image.length!==6)return;let $=Le(I,C),oe=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let K=i.get(oe);if(oe.version!==K.__version||$===!0){t.activeTexture(n.TEXTURE0+H);let ke=wt.getPrimaries(wt.workingColorSpace),Me=C.colorSpace===Ss?null:wt.getPrimaries(C.colorSpace),Fe=C.colorSpace===Ss||ke===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Be=C.isCompressedTexture||C.image[0].isCompressedTexture,me=C.image[0]&&C.image[0].isDataTexture,Re=[];for(let se=0;se<6;se++)!Be&&!me?Re[se]=m(C.image[se],!0,s.maxCubemapSize):Re[se]=me?C.image[se].image:C.image[se],Re[se]=it(C,Re[se]);let je=Re[0],Ve=r.convert(C.format,C.colorSpace),Ae=r.convert(C.type),lt=y(C.internalFormat,Ve,Ae,C.colorSpace),B=C.isVideoTexture!==!0,ye=K.__version===void 0||$===!0,we=oe.dataReady,De=v(C,je);_e(n.TEXTURE_CUBE_MAP,C);let ge;if(Be){B&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,lt,je.width,je.height);for(let se=0;se<6;se++){ge=Re[se].mipmaps;for(let ze=0;ze<ge.length;ze++){let st=ge[ze];C.format!==ti?Ve!==null?B?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze,0,0,st.width,st.height,Ve,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze,lt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze,0,0,st.width,st.height,Ve,Ae,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze,lt,st.width,st.height,0,Ve,Ae,st.data)}}}else{if(ge=C.mipmaps,B&&ye){ge.length>0&&De++;let se=tt(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,lt,se.width,se.height)}for(let se=0;se<6;se++)if(me){B?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Re[se].width,Re[se].height,Ve,Ae,Re[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,lt,Re[se].width,Re[se].height,0,Ve,Ae,Re[se].data);for(let ze=0;ze<ge.length;ze++){let Ot=ge[ze].image[se].image;B?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze+1,0,0,Ot.width,Ot.height,Ve,Ae,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze+1,lt,Ot.width,Ot.height,0,Ve,Ae,Ot.data)}}else{B?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ve,Ae,Re[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,lt,Ve,Ae,Re[se]);for(let ze=0;ze<ge.length;ze++){let st=ge[ze];B?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze+1,0,0,Ve,Ae,st.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze+1,lt,Ve,Ae,st.image[se])}}}x(C)&&f(n.TEXTURE_CUBE_MAP),K.__version=oe.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function fe(I,C,H,$,oe,K){let ke=r.convert(H.format,H.colorSpace),Me=r.convert(H.type),Fe=y(H.internalFormat,ke,Me,H.colorSpace),Be=i.get(C),me=i.get(H);if(me.__renderTarget=C,!Be.__hasExternalTextures){let Re=Math.max(1,C.width>>K),je=Math.max(1,C.height>>K);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,K,Fe,Re,je,C.depth,0,ke,Me,null):t.texImage2D(oe,K,Fe,Re,je,0,ke,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),de(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,oe,me.__webglTexture,0,ce(C)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,oe,me.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(I,C,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer){let $=C.depthTexture,oe=$&&$.isDepthTexture?$.type:null,K=M(C.stencilBuffer,oe),ke=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=ce(C);de(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,K,C.width,C.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,K,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,I)}else{let $=C.textures;for(let oe=0;oe<$.length;oe++){let K=$[oe],ke=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),Fe=y(K.internalFormat,ke,Me,K.colorSpace),Be=ce(C);H&&de(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Fe,C.width,C.height):de(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Fe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(C.depthTexture);$.__renderTarget=C,(!$.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let oe=$.__webglTexture,K=ce(C);if(C.depthTexture.format===_o)de(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(C.depthTexture.format===Bo)de(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function nt(I){let C=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),$){let oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,$.removeEventListener("dispose",oe)};$.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=$}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let $=I.texture.mipmaps;$&&$.length>0?Ee(C.__webglFramebuffer[0],I):Ee(C.__webglFramebuffer,I)}else if(H){C.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[$]),C.__webglDepthbuffer[$]===void 0)C.__webglDepthbuffer[$]=n.createRenderbuffer(),Te(C.__webglDepthbuffer[$],I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,K)}}else{let $=I.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Te(C.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(I,C,H){let $=i.get(I);C!==void 0&&fe($.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&nt(I)}function U(I){let C=I.texture,H=i.get(I),$=i.get(C);I.addEventListener("dispose",T);let oe=I.textures,K=I.isWebGLCubeRenderTarget===!0,ke=oe.length>1;if(ke||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=C.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer[Me]=[];for(let Fe=0;Fe<C.mipmaps.length;Fe++)H.__webglFramebuffer[Me][Fe]=n.createFramebuffer()}else H.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer=[];for(let Me=0;Me<C.mipmaps.length;Me++)H.__webglFramebuffer[Me]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ke)for(let Me=0,Fe=oe.length;Me<Fe;Me++){let Be=i.get(oe[Me]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Me=0;Me<oe.length;Me++){let Fe=oe[Me];H.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Me]);let Be=r.convert(Fe.format,Fe.colorSpace),me=r.convert(Fe.type),Re=y(Fe.internalFormat,Be,me,Fe.colorSpace,I.isXRRenderTarget===!0),je=ce(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Re,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,H.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Te(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),_e(n.TEXTURE_CUBE_MAP,C);for(let Me=0;Me<6;Me++)if(C.mipmaps&&C.mipmaps.length>0)for(let Fe=0;Fe<C.mipmaps.length;Fe++)fe(H.__webglFramebuffer[Me][Fe],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe);else fe(H.__webglFramebuffer[Me],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);x(C)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Me=0,Fe=oe.length;Me<Fe;Me++){let Be=oe[Me],me=i.get(Be),Re=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Re=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,me.__webglTexture),_e(Re,Be),fe(H.__webglFramebuffer,I,Be,n.COLOR_ATTACHMENT0+Me,Re,0),x(Be)&&f(Re)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,$.__webglTexture),_e(Me,C),C.mipmaps&&C.mipmaps.length>0)for(let Fe=0;Fe<C.mipmaps.length;Fe++)fe(H.__webglFramebuffer[Fe],I,C,n.COLOR_ATTACHMENT0,Me,Fe);else fe(H.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,Me,0);x(C)&&f(Me),t.unbindTexture()}I.depthBuffer&&nt(I)}function re(I){let C=I.textures;for(let H=0,$=C.length;H<$;H++){let oe=C[H];if(x(oe)){let K=_(I),ke=i.get(oe).__webglTexture;t.bindTexture(K,ke),f(K),t.unbindTexture()}}}let ne=[],W=[];function Z(I){if(I.samples>0){if(de(I)===!1){let C=I.textures,H=I.width,$=I.height,oe=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(I),Me=C.length>1;if(Me)for(let Be=0;Be<C.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Fe=I.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Be=0;Be<C.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Be]);let me=i.get(C[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,H,$,0,0,H,$,oe,n.NEAREST),c===!0&&(ne.length=0,W.length=0,ne.push(n.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push(K),W.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Be=0;Be<C.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Be]);let me=i.get(C[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function de(I){let C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ve(I){let C=o.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function it(I,C){let H=I.colorSpace,$=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==br&&H!==Ss&&(wt.getTransfer(H)===Ct?($!==ti||oe!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),C}function tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=N,this.rebindTextures=It,this.setupRenderTarget=U,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=de}function zw(n,e){function t(i,s=Ss){let r,o=wt.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===dh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ph)return n.UNSIGNED_SHORT_5_5_5_1;if(i===r0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===o0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===i0)return n.BYTE;if(i===s0)return n.SHORT;if(i===Uo)return n.UNSIGNED_SHORT;if(i===fh)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===No)return n.HALF_FLOAT;if(i===a0)return n.ALPHA;if(i===l0)return n.RGB;if(i===ti)return n.RGBA;if(i===_o)return n.DEPTH_COMPONENT;if(i===Bo)return n.DEPTH_STENCIL;if(i===mh)return n.RED;if(i===gh)return n.RED_INTEGER;if(i===c0)return n.RG;if(i===xh)return n.RG_INTEGER;if(i===yh)return n.RGBA_INTEGER;if(i===dl||i===pl||i===ml||i===gl)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_h||i===Mh||i===vh||i===bh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wh||i===Sh||i===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wh||i===Sh)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Th)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eh||i===Ah||i===Ch||i===Rh||i===Ih||i===Ph||i===Lh||i===Dh||i===Uh||i===Nh||i===Fh||i===Bh||i===zh||i===Oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ch)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ih)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ph)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kh||i===Gh||i===Vh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kh)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===Wh||i===Xh||i===qh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ow=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kw=`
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

}`,D0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zn({vertexShader:Ow,fragmentShader:kw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},U0=class extends Ms{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,g=null,m=typeof XRWebGLBinding<"u",x=new D0,f={},_=t.getContextAttributes(),y=null,M=null,v=[],S=[],T=new ee,A=null,b=new Mn;b.viewport=new Lt;let w=new Mn;w.viewport=new Lt;let E=[b,w],L=new th,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=v[J];return j===void 0&&(j=new So,v[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=v[J];return j===void 0&&(j=new So,v[J]=j),j.getGripSpace()},this.getHand=function(J){let j=v[J];return j===void 0&&(j=new So,v[J]=j),j.getHandSpace()};function O(J){let j=S.indexOf(J.inputSource);if(j===-1)return;let fe=v[j];fe!==void 0&&(fe.update(J.inputSource,J.frame,l||o),fe.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<v.length;J++){let j=S[J];j!==null&&(S[J]=null,v[J].disconnect(j))}F=null,z=null,x.reset();for(let J in f)delete f[J];e.setRenderTarget(y),u=null,p=null,d=null,s=null,M=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Te=null,Ee=null;_.depth&&(Ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?Bo:_o,Te=_.stencil?Fo:tr);let nt={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(nt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Zi(p.textureWidth,p.textureHeight,{format:ti,type:Di,depthTexture:new Xa(p.textureWidth,p.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Zi(u.framebufferWidth,u.framebufferHeight,{format:ti,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(J){for(let j=0;j<J.removed.length;j++){let fe=J.removed[j],Te=S.indexOf(fe);Te>=0&&(S[Te]=null,v[Te].disconnect(fe))}for(let j=0;j<J.added.length;j++){let fe=J.added[j],Te=S.indexOf(fe);if(Te===-1){for(let nt=0;nt<v.length;nt++)if(nt>=S.length){S.push(fe),Te=nt;break}else if(S[nt]===null){S[nt]=fe,Te=nt;break}if(Te===-1)break}let Ee=v[Te];Ee&&Ee.connect(fe)}}let N=new P,te=new P;function ie(J,j,fe){N.setFromMatrixPosition(j.matrixWorld),te.setFromMatrixPosition(fe.matrixWorld);let Te=N.distanceTo(te),Ee=j.projectionMatrix.elements,nt=fe.projectionMatrix.elements,It=Ee[14]/(Ee[10]-1),U=Ee[14]/(Ee[10]+1),re=(Ee[9]+1)/Ee[5],ne=(Ee[9]-1)/Ee[5],W=(Ee[8]-1)/Ee[0],Z=(nt[8]+1)/nt[0],ce=It*W,de=It*Z,ve=Te/(-W+Z),it=ve*-W;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(it),J.translateZ(ve),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ee[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let tt=It+ve,I=U+ve,C=ce-it,H=de+(Te-it),$=re*U/I*tt,oe=ne*U/I*tt;J.projectionMatrix.makePerspective(C,H,$,oe,tt,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ae(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let j=J.near,fe=J.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),L.near=w.near=b.near=j,L.far=w.far=b.far=fe,(F!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,z=L.far),L.layers.mask=J.layers.mask|6,b.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;let Te=J.parent,Ee=L.cameras;ae(L,Te);for(let nt=0;nt<Ee.length;nt++)ae(Ee[nt],Te);Ee.length===2?ie(L,b,w):L.projectionMatrix.copy(b.projectionMatrix),_e(J,L,Te)};function _e(J,j,fe){fe===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(fe.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(J){return f[J]};let Le=null;function Je(J,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let fe=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Te=!1;fe.length!==L.cameras.length&&(L.cameras.length=0,Te=!0);for(let U=0;U<fe.length;U++){let re=fe[U],ne=null;if(u!==null)ne=u.getViewport(re);else{let Z=d.getViewSubImage(p,re);ne=Z.viewport,U===0&&(e.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(M))}let W=E[U];W===void 0&&(W=new Mn,W.layers.enable(U),W.viewport=new Lt,E[U]=W),W.matrix.fromArray(re.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(re.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ne.x,ne.y,ne.width,ne.height),U===0&&(L.matrix.copy(W.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Te===!0&&L.cameras.push(W)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){d=i.getBinding();let U=d.getDepthInformation(fe[0]);U&&U.isValid&&U.texture&&x.init(U,s.renderState)}if(Ee&&Ee.includes("camera-access")&&m){e.state.unbindTexture(),d=i.getBinding();for(let U=0;U<fe.length;U++){let re=fe[U].camera;if(re){let ne=f[re];ne||(ne=new qa,f[re]=ne);let W=d.getCameraImage(re);ne.sourceTexture=W}}}}for(let fe=0;fe<v.length;fe++){let Te=S[fe],Ee=v[fe];Te!==null&&Ee!==void 0&&Ee.update(Te,j,l||o)}Le&&Le(J,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let et=new Cg;et.setAnimationLoop(Je),this.setAnimationLoop=function(J){Le=J},this.dispose=function(){}}},Dr=new Ri,Gw=new ft;function Vw(n,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function i(x,f){f.color.getRGB(x.fogColor.value,g0(n)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,_,y,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(x,f):f.isMeshToonMaterial?(r(x,f),d(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f)):f.isMeshStandardMaterial?(r(x,f),p(x,f),f.isMeshPhysicalMaterial&&u(x,f,M)):f.isMeshMatcapMaterial?(r(x,f),g(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),m(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?c(x,f,_,y):f.isSpriteMaterial?l(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===vn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===vn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let _=e.get(f),y=_.envMap,M=_.envMapRotation;y&&(x.envMap.value=y,Dr.copy(M),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),x.envMapRotation.value.setFromMatrix4(Gw.makeRotationFromEuler(Dr)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,_,y){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*_,x.scale.value=y*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function l(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function d(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function p(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function u(x,f,_){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===vn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,f){f.matcap&&(x.matcap.value=f.matcap)}function m(x,f){let _=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let M=y.program;i.uniformBlockBinding(_,M)}function l(_,y){let M=s[_.id];M===void 0&&(g(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",x));let v=y.program;i.updateUBOMapping(_,v);let S=e.render.frame;r[_.id]!==S&&(p(_),r[_.id]=S)}function h(_){let y=d();_.__bindingPointIndex=y;let M=n.createBuffer(),v=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let y=s[_.id],M=_.uniforms,v=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,T=M.length;S<T;S++){let A=Array.isArray(M[S])?M[S]:[M[S]];for(let b=0,w=A.length;b<w;b++){let E=A[b];if(u(E,S,b,v)===!0){let L=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],z=0;for(let O=0;O<F.length;O++){let V=F[O],Y=m(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,L+z,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,y,M,v){let S=_.value,T=y+"_"+M;if(v[T]===void 0)return typeof S=="number"||typeof S=="boolean"?v[T]=S:v[T]=S.clone(),!0;{let A=v[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return v[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(_){let y=_.uniforms,M=0,v=16;for(let T=0,A=y.length;T<A;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,E=b.length;w<E;w++){let L=b[w],F=Array.isArray(L.value)?L.value:[L.value];for(let z=0,O=F.length;z<O;z++){let V=F[z],Y=m(V),N=M%v,te=N%Y.boundary,ie=N+te;M+=te,ie!==0&&v-ie<Y.storage&&(M+=v-ie),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=Y.storage}}}let S=M%v;return S>0&&(M+=v-S),_.__size=M,_.__cache={},this}function m(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){let y=_.target;y.removeEventListener("dispose",x);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Jh=class{constructor(e={}){let{canvas:t=$m(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),m=new Int32Array(4),x=null,f=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,v=!1;this._outputColorSpace=tn;let S=0,T=0,A=null,b=-1,w=null,E=new Lt,L=new Lt,F=null,z=new Q(0),O=0,V=t.width,Y=t.height,N=1,te=null,ie=null,ae=new Lt(0,0,V,Y),_e=new Lt(0,0,V,Y),Le=!1,Je=new Co,et=!1,J=!1,j=new ft,fe=new P,Te=new Lt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function It(){return A===null?N:1}let U=i;function re(R,k){return t.getContext(R,k)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){let k="webgl2";if(U=re(k,R),U===null)throw re(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ne,W,Z,ce,de,ve,it,tt,I,C,H,$,oe,K,ke,Me,Fe,Be,me,Re,je,Ve,Ae,lt;function B(){ne=new ab(U),ne.init(),Ve=new zw(U,ne),W=new eb(U,ne,e,Ve),Z=new Fw(U,ne),W.reversedDepthBuffer&&p&&Z.buffers.depth.setReversed(!0),ce=new hb(U),de=new ww,ve=new Bw(U,ne,Z,de,W,Ve,ce),it=new nb(M),tt=new ob(M),I=new gM(U),Ae=new j2(U,I),C=new lb(U,I,ce,Ae),H=new fb(U,C,I,ce),me=new ub(U,W,ve),Me=new tb(de),$=new bw(M,it,tt,ne,W,Ae,Me),oe=new Vw(M,de),K=new Tw,ke=new Pw(ne),Be=new K2(M,it,tt,Z,H,u,c),Fe=new Uw(M,H,W),lt=new Hw(U,ce,W,Z),Re=new Q2(U,ne,ce),je=new cb(U,ne,ce),ce.programs=$.programs,M.capabilities=W,M.extensions=ne,M.properties=de,M.renderLists=K,M.shadowMap=Fe,M.state=Z,M.info=ce}B();let ye=new U0(M,U);this.xr=ye,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=ne.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ne.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(V,Y,!1))},this.getSize=function(R){return R.set(V,Y)},this.setSize=function(R,k,X=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,Y=k,t.width=Math.floor(R*N),t.height=Math.floor(k*N),X===!0&&(t.style.width=R+"px",t.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(V*N,Y*N).floor()},this.setDrawingBufferSize=function(R,k,X){V=R,Y=k,N=X,t.width=Math.floor(R*X),t.height=Math.floor(k*X),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,k,X,q){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,k,X,q),Z.viewport(E.copy(ae).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,k,X,q){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,k,X,q),Z.scissor(L.copy(_e).multiplyScalar(N).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(R){Z.setScissorTest(Le=R)},this.setOpaqueSort=function(R){te=R},this.setTransparentSort=function(R){ie=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,X=!0){let q=0;if(R){let G=!1;if(A!==null){let xe=A.texture.format;G=xe===yh||xe===xh||xe===gh}if(G){let xe=A.texture.type,Ce=xe===Di||xe===tr||xe===Uo||xe===Fo||xe===dh||xe===ph,Ne=Be.getClearColor(),Pe=Be.getClearAlpha(),Ke=Ne.r,Qe=Ne.g,We=Ne.b;Ce?(g[0]=Ke,g[1]=Qe,g[2]=We,g[3]=Pe,U.clearBufferuiv(U.COLOR,0,g)):(m[0]=Ke,m[1]=Qe,m[2]=We,m[3]=Pe,U.clearBufferiv(U.COLOR,0,m))}else q|=U.COLOR_BUFFER_BIT}k&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be.dispose(),K.dispose(),ke.dispose(),de.dispose(),it.dispose(),tt.dispose(),H.dispose(),Ae.dispose(),lt.dispose(),$.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",qi),ye.removeEventListener("sessionend",ap),hr.stop()};function we(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=ce.autoReset,k=Fe.enabled,X=Fe.autoUpdate,q=Fe.needsUpdate,G=Fe.type;B(),ce.autoReset=R,Fe.enabled=k,Fe.autoUpdate=X,Fe.needsUpdate=q,Fe.type=G}function ge(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let k=R.target;k.removeEventListener("dispose",se),ze(k)}function ze(R){st(R),de.remove(R)}function st(R){let k=de.get(R).programs;k!==void 0&&(k.forEach(function(X){$.releaseProgram(X)}),R.isShaderMaterial&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,X,q,G,xe){k===null&&(k=Ee);let Ce=G.isMesh&&G.matrixWorld.determinant()<0,Ne=Dy(R,k,X,q,G);Z.setMaterial(q,Ce);let Pe=X.index,Ke=1;if(q.wireframe===!0){if(Pe=C.getWireframeAttribute(X),Pe===void 0)return;Ke=2}let Qe=X.drawRange,We=X.attributes.position,xt=Qe.start*Ke,Pt=(Qe.start+Qe.count)*Ke;xe!==null&&(xt=Math.max(xt,xe.start*Ke),Pt=Math.min(Pt,(xe.start+xe.count)*Ke)),Pe!==null?(xt=Math.max(xt,0),Pt=Math.min(Pt,Pe.count)):We!=null&&(xt=Math.max(xt,0),Pt=Math.min(Pt,We.count));let en=Pt-xt;if(en<0||en===1/0)return;Ae.setup(G,q,Ne,X,Pe);let Ht,Nt=Re;if(Pe!==null&&(Ht=I.get(Pe),Nt=je,Nt.setIndex(Ht)),G.isMesh)q.wireframe===!0?(Z.setLineWidth(q.wireframeLinewidth*It()),Nt.setMode(U.LINES)):Nt.setMode(U.TRIANGLES);else if(G.isLine){let Ze=q.linewidth;Ze===void 0&&(Ze=1),Z.setLineWidth(Ze*It()),G.isLineSegments?Nt.setMode(U.LINES):G.isLineLoop?Nt.setMode(U.LINE_LOOP):Nt.setMode(U.LINE_STRIP)}else G.isPoints?Nt.setMode(U.POINTS):G.isSprite&&Nt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ze=G._multiDrawStarts,Yt=G._multiDrawCounts,St=G._multiDrawCount,Yn=Pe?I.get(Pe).bytesPerElement:1,Qr=de.get(q).currentProgram.getUniforms();for(let Zn=0;Zn<St;Zn++)Qr.setValue(U,"_gl_DrawID",Zn),Nt.render(Ze[Zn]/Yn,Yt[Zn])}else if(G.isInstancedMesh)Nt.renderInstances(xt,en,G.count);else if(X.isInstancedBufferGeometry){let Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Yt=Math.min(X.instanceCount,Ze);Nt.renderInstances(xt,en,Yt)}else Nt.render(xt,en)};function Ot(R,k,X){R.transparent===!0&&R.side===Dt&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,ql(R,k,X),R.side=_s,R.needsUpdate=!0,ql(R,k,X),R.side=Dt):ql(R,k,X)}this.compile=function(R,k,X=null){X===null&&(X=R),f=ke.get(X),f.init(k),y.push(f),X.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),R!==X&&R.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();let q=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xe=G.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let Ne=xe[Ce];Ot(Ne,X,G),q.add(Ne)}else Ot(xe,X,G),q.add(xe)}),f=y.pop(),q},this.compileAsync=function(R,k,X=null){let q=this.compile(R,k,X);return new Promise(G=>{function xe(){if(q.forEach(function(Ce){de.get(Ce).currentProgram.isReady()&&q.delete(Ce)}),q.size===0){G(R);return}setTimeout(xe,10)}ne.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Tt=null;function us(R){Tt&&Tt(R)}function qi(){hr.stop()}function ap(){hr.start()}let hr=new Cg;hr.setAnimationLoop(us),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(R){Tt=R,ye.setAnimationLoop(R),R===null?hr.stop():hr.start()},ye.addEventListener("sessionstart",qi),ye.addEventListener("sessionend",ap),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(k),k=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,k,A),f=ke.get(R,y.length),f.init(k),y.push(f),j.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Je.setFromProjectionMatrix(j,Ti,k.reversedDepth),J=this.localClippingEnabled,et=Me.init(this.clippingPlanes,J),x=K.get(R,_.length),x.init(),_.push(x),ye.enabled===!0&&ye.isPresenting===!0){let xe=M.xr.getDepthSensingMesh();xe!==null&&rf(xe,k,-1/0,M.sortObjects)}rf(R,k,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(te,ie),nt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,nt&&Be.addToRenderList(x,R),this.info.render.frame++,et===!0&&Me.beginShadows();let X=f.state.shadowsArray;Fe.render(X,R,k),et===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=x.opaque,G=x.transmissive;if(f.setupLights(),k.isArrayCamera){let xe=k.cameras;if(G.length>0)for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++){let Pe=xe[Ce];cp(q,G,R,Pe)}nt&&Be.render(R);for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++){let Pe=xe[Ce];lp(x,R,Pe,Pe.viewport)}}else G.length>0&&cp(q,G,R,k),nt&&Be.render(R),lp(x,R,k);A!==null&&T===0&&(ve.updateMultisampleRenderTarget(A),ve.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(M,R,k),Ae.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(f=y[y.length-1],et===!0&&Me.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function rf(R,k,X,q){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Je.intersectsSprite(R)){q&&Te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);let Ce=H.update(R),Ne=R.material;Ne.visible&&x.push(R,Ce,Ne,X,Te.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Je.intersectsObject(R))){let Ce=H.update(R),Ne=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Te.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Te.copy(Ce.boundingSphere.center)),Te.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(Ne)){let Pe=Ce.groups;for(let Ke=0,Qe=Pe.length;Ke<Qe;Ke++){let We=Pe[Ke],xt=Ne[We.materialIndex];xt&&xt.visible&&x.push(R,Ce,xt,X,Te.z,We)}}else Ne.visible&&x.push(R,Ce,Ne,X,Te.z,null)}}let xe=R.children;for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++)rf(xe[Ce],k,X,q)}function lp(R,k,X,q){let G=R.opaque,xe=R.transmissive,Ce=R.transparent;f.setupLightsView(X),et===!0&&Me.setGlobalState(M.clippingPlanes,X),q&&Z.viewport(E.copy(q)),G.length>0&&Xl(G,k,X),xe.length>0&&Xl(xe,k,X),Ce.length>0&&Xl(Ce,k,X),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function cp(R,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Zi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?No:Di,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let xe=f.state.transmissionRenderTarget[q.id],Ce=q.viewport||E;xe.setSize(Ce.z*M.transmissionResolutionScale,Ce.w*M.transmissionResolutionScale);let Ne=M.getRenderTarget(),Pe=M.getActiveCubeFace(),Ke=M.getActiveMipmapLevel();M.setRenderTarget(xe),M.getClearColor(z),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),nt&&Be.render(X);let Qe=M.toneMapping;M.toneMapping=Li;let We=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),et===!0&&Me.setGlobalState(M.clippingPlanes,q),Xl(R,X,q),ve.updateMultisampleRenderTarget(xe),ve.updateRenderTargetMipmap(xe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Pt=0,en=k.length;Pt<en;Pt++){let Ht=k[Pt],Nt=Ht.object,Ze=Ht.geometry,Yt=Ht.material,St=Ht.group;if(Yt.side===Dt&&Nt.layers.test(q.layers)){let Yn=Yt.side;Yt.side=vn,Yt.needsUpdate=!0,hp(Nt,X,q,Ze,Yt,St),Yt.side=Yn,Yt.needsUpdate=!0,xt=!0}}xt===!0&&(ve.updateMultisampleRenderTarget(xe),ve.updateRenderTargetMipmap(xe))}M.setRenderTarget(Ne,Pe,Ke),M.setClearColor(z,O),We!==void 0&&(q.viewport=We),M.toneMapping=Qe}function Xl(R,k,X){let q=k.isScene===!0?k.overrideMaterial:null;for(let G=0,xe=R.length;G<xe;G++){let Ce=R[G],Ne=Ce.object,Pe=Ce.geometry,Ke=Ce.group,Qe=Ce.material;Qe.allowOverride===!0&&q!==null&&(Qe=q),Ne.layers.test(X.layers)&&hp(Ne,k,X,Pe,Qe,Ke)}}function hp(R,k,X,q,G,xe){R.onBeforeRender(M,k,X,q,G,xe),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(M,k,X,q,R,xe),G.transparent===!0&&G.side===Dt&&G.forceSinglePass===!1?(G.side=vn,G.needsUpdate=!0,M.renderBufferDirect(X,k,q,G,R,xe),G.side=_s,G.needsUpdate=!0,M.renderBufferDirect(X,k,q,G,R,xe),G.side=Dt):M.renderBufferDirect(X,k,q,G,R,xe),R.onAfterRender(M,k,X,q,G,xe)}function ql(R,k,X){k.isScene!==!0&&(k=Ee);let q=de.get(R),G=f.state.lights,xe=f.state.shadowsArray,Ce=G.state.version,Ne=$.getParameters(R,G.state,xe,k,X),Pe=$.getProgramCacheKey(Ne),Ke=q.programs;q.environment=R.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(R.isMeshStandardMaterial?tt:it).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",se),Ke=new Map,q.programs=Ke);let Qe=Ke.get(Pe);if(Qe!==void 0){if(q.currentProgram===Qe&&q.lightsStateVersion===Ce)return fp(R,Ne),Qe}else Ne.uniforms=$.getUniforms(R),R.onBeforeCompile(Ne,M),Qe=$.acquireProgram(Ne,Pe),Ke.set(Pe,Qe),q.uniforms=Ne.uniforms;let We=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=Me.uniform),fp(R,Ne),q.needsLights=Ny(R),q.lightsStateVersion=Ce,q.needsLights&&(We.ambientLightColor.value=G.state.ambient,We.lightProbe.value=G.state.probe,We.directionalLights.value=G.state.directional,We.directionalLightShadows.value=G.state.directionalShadow,We.spotLights.value=G.state.spot,We.spotLightShadows.value=G.state.spotShadow,We.rectAreaLights.value=G.state.rectArea,We.ltc_1.value=G.state.rectAreaLTC1,We.ltc_2.value=G.state.rectAreaLTC2,We.pointLights.value=G.state.point,We.pointLightShadows.value=G.state.pointShadow,We.hemisphereLights.value=G.state.hemi,We.directionalShadowMap.value=G.state.directionalShadowMap,We.directionalShadowMatrix.value=G.state.directionalShadowMatrix,We.spotShadowMap.value=G.state.spotShadowMap,We.spotLightMatrix.value=G.state.spotLightMatrix,We.spotLightMap.value=G.state.spotLightMap,We.pointShadowMap.value=G.state.pointShadowMap,We.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Qe,q.uniformsList=null,Qe}function up(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Go.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function fp(R,k){let X=de.get(R);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Dy(R,k,X,q,G){k.isScene!==!0&&(k=Ee),ve.resetTextureUnits();let xe=k.fog,Ce=q.isMeshStandardMaterial?k.environment:null,Ne=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:br,Pe=(q.isMeshStandardMaterial?tt:it).get(q.envMap||Ce),Ke=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),We=!!X.morphAttributes.position,xt=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color,en=Li;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(en=M.toneMapping);let Ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Nt=Ht!==void 0?Ht.length:0,Ze=de.get(q),Yt=f.state.lights;if(et===!0&&(J===!0||R!==w)){let Rn=R===w&&q.id===b;Me.setState(q,R,Rn)}let St=!1;q.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Yt.state.version||Ze.outputColorSpace!==Ne||G.isBatchedMesh&&Ze.batching===!1||!G.isBatchedMesh&&Ze.batching===!0||G.isBatchedMesh&&Ze.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ze.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ze.instancing===!1||!G.isInstancedMesh&&Ze.instancing===!0||G.isSkinnedMesh&&Ze.skinning===!1||!G.isSkinnedMesh&&Ze.skinning===!0||G.isInstancedMesh&&Ze.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ze.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ze.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ze.instancingMorph===!1&&G.morphTexture!==null||Ze.envMap!==Pe||q.fog===!0&&Ze.fog!==xe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Me.numPlanes||Ze.numIntersection!==Me.numIntersection)||Ze.vertexAlphas!==Ke||Ze.vertexTangents!==Qe||Ze.morphTargets!==We||Ze.morphNormals!==xt||Ze.morphColors!==Pt||Ze.toneMapping!==en||Ze.morphTargetsCount!==Nt)&&(St=!0):(St=!0,Ze.__version=q.version);let Yn=Ze.currentProgram;St===!0&&(Yn=ql(q,k,G));let Qr=!1,Zn=!1,pa=!1,Zt=Yn.getUniforms(),ri=Ze.uniforms;if(Z.useProgram(Yn.program)&&(Qr=!0,Zn=!0,pa=!0),q.id!==b&&(b=q.id,Zn=!0),Qr||w!==R){Z.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Zt.setValue(U,"projectionMatrix",R.projectionMatrix),Zt.setValue(U,"viewMatrix",R.matrixWorldInverse);let Fn=Zt.map.cameraPosition;Fn!==void 0&&Fn.setValue(U,fe.setFromMatrixPosition(R.matrixWorld)),W.logarithmicDepthBuffer&&Zt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Zt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Zn=!0,pa=!0)}if(G.isSkinnedMesh){Zt.setOptional(U,G,"bindMatrix"),Zt.setOptional(U,G,"bindMatrixInverse");let Rn=G.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Zt.setValue(U,"boneTexture",Rn.boneTexture,ve))}G.isBatchedMesh&&(Zt.setOptional(U,G,"batchingTexture"),Zt.setValue(U,"batchingTexture",G._matricesTexture,ve),Zt.setOptional(U,G,"batchingIdTexture"),Zt.setValue(U,"batchingIdTexture",G._indirectTexture,ve),Zt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Zt.setValue(U,"batchingColorTexture",G._colorsTexture,ve));let oi=X.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&me.update(G,X,Yn),(Zn||Ze.receiveShadow!==G.receiveShadow)&&(Ze.receiveShadow=G.receiveShadow,Zt.setValue(U,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ri.envMap.value=Pe,ri.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(ri.envMapIntensity.value=k.environmentIntensity),Zn&&(Zt.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ze.needsLights&&Uy(ri,pa),xe&&q.fog===!0&&oe.refreshFogUniforms(ri,xe),oe.refreshMaterialUniforms(ri,q,N,Y,f.state.transmissionRenderTarget[R.id]),Go.upload(U,up(Ze),ri,ve)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Go.upload(U,up(Ze),ri,ve),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Zt.setValue(U,"center",G.center),Zt.setValue(U,"modelViewMatrix",G.modelViewMatrix),Zt.setValue(U,"normalMatrix",G.normalMatrix),Zt.setValue(U,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Rn=q.uniformsGroups;for(let Fn=0,of=Rn.length;Fn<of;Fn++){let ur=Rn[Fn];lt.update(ur,Yn),lt.bind(ur,Yn)}}return Yn}function Uy(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Ny(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,k,X){let q=de.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),de.get(R.texture).__webglTexture=k,de.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let X=de.get(R);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let Fy=U.createFramebuffer();this.setRenderTarget=function(R,k=0,X=0){A=R,S=k,T=X;let q=!0,G=null,xe=!1,Ce=!1;if(R){let Pe=de.get(R);if(Pe.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Pe.__webglFramebuffer===void 0)ve.setupRenderTarget(R);else if(Pe.__hasExternalTextures)ve.rebindTextures(R,de.get(R.texture).__webglTexture,de.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&de.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(R)}}let Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ce=!0);let Qe=de.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[k])?G=Qe[k][X]:G=Qe[k],xe=!0):R.samples>0&&ve.useMultisampledRTT(R)===!1?G=de.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?G=Qe[X]:G=Qe,E.copy(R.viewport),L.copy(R.scissor),F=R.scissorTest}else E.copy(ae).multiplyScalar(N).floor(),L.copy(_e).multiplyScalar(N).floor(),F=Le;if(X!==0&&(G=Fy),Z.bindFramebuffer(U.FRAMEBUFFER,G)&&q&&Z.drawBuffers(R,G),Z.viewport(E),Z.scissor(L),Z.setScissorTest(F),xe){let Pe=de.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pe.__webglTexture,X)}else if(Ce){let Pe=k;for(let Ke=0;Ke<R.textures.length;Ke++){let Qe=de.get(R.textures[Ke]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ke,Qe.__webglTexture,X,Pe)}}else if(R!==null&&X!==0){let Pe=de.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(R,k,X,q,G,xe,Ce,Ne=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=de.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe){Z.bindFramebuffer(U.FRAMEBUFFER,Pe);try{let Ke=R.textures[Ne],Qe=Ke.format,We=Ke.type;if(!W.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-q&&X>=0&&X<=R.height-G&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne),U.readPixels(k,X,q,G,Ve.convert(Qe),Ve.convert(We),xe))}finally{let Ke=A!==null?de.get(A).__webglFramebuffer:null;Z.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,k,X,q,G,xe,Ce,Ne=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=de.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe)if(k>=0&&k<=R.width-q&&X>=0&&X<=R.height-G){Z.bindFramebuffer(U.FRAMEBUFFER,Pe);let Ke=R.textures[Ne],Qe=Ke.format,We=Ke.type;if(!W.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne),U.readPixels(k,X,q,G,Ve.convert(Qe),Ve.convert(We),0);let Pt=A!==null?de.get(A).__webglFramebuffer:null;Z.bindFramebuffer(U.FRAMEBUFFER,Pt);let en=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Jm(U,en,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.deleteBuffer(xt),U.deleteSync(en),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,X=0){let q=Math.pow(2,-X),G=Math.floor(R.image.width*q),xe=Math.floor(R.image.height*q),Ce=k!==null?k.x:0,Ne=k!==null?k.y:0;ve.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ce,Ne,G,xe),Z.unbindTexture()};let By=U.createFramebuffer(),zy=U.createFramebuffer();this.copyTextureToTexture=function(R,k,X=null,q=null,G=0,xe=null){xe===null&&(G!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=G,G=0):xe=0);let Ce,Ne,Pe,Ke,Qe,We,xt,Pt,en,Ht=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(X!==null)Ce=X.max.x-X.min.x,Ne=X.max.y-X.min.y,Pe=X.isBox3?X.max.z-X.min.z:1,Ke=X.min.x,Qe=X.min.y,We=X.isBox3?X.min.z:0;else{let oi=Math.pow(2,-G);Ce=Math.floor(Ht.width*oi),Ne=Math.floor(Ht.height*oi),R.isDataArrayTexture?Pe=Ht.depth:R.isData3DTexture?Pe=Math.floor(Ht.depth*oi):Pe=1,Ke=0,Qe=0,We=0}q!==null?(xt=q.x,Pt=q.y,en=q.z):(xt=0,Pt=0,en=0);let Nt=Ve.convert(k.format),Ze=Ve.convert(k.type),Yt;k.isData3DTexture?(ve.setTexture3D(k,0),Yt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ve.setTexture2DArray(k,0),Yt=U.TEXTURE_2D_ARRAY):(ve.setTexture2D(k,0),Yt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let St=U.getParameter(U.UNPACK_ROW_LENGTH),Yn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Qr=U.getParameter(U.UNPACK_SKIP_PIXELS),Zn=U.getParameter(U.UNPACK_SKIP_ROWS),pa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ht.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ht.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,We);let Zt=R.isDataArrayTexture||R.isData3DTexture,ri=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let oi=de.get(R),Rn=de.get(k),Fn=de.get(oi.__renderTarget),of=de.get(Rn.__renderTarget);Z.bindFramebuffer(U.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,of.__webglFramebuffer);for(let ur=0;ur<Pe;ur++)Zt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(R).__webglTexture,G,We+ur),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(k).__webglTexture,xe,en+ur)),U.blitFramebuffer(Ke,Qe,Ce,Ne,xt,Pt,Ce,Ne,U.DEPTH_BUFFER_BIT,U.NEAREST);Z.bindFramebuffer(U.READ_FRAMEBUFFER,null),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||de.has(R)){let oi=de.get(R),Rn=de.get(k);Z.bindFramebuffer(U.READ_FRAMEBUFFER,By),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,zy);for(let Fn=0;Fn<Pe;Fn++)Zt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oi.__webglTexture,G,We+Fn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oi.__webglTexture,G),ri?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rn.__webglTexture,xe,en+Fn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rn.__webglTexture,xe),G!==0?U.blitFramebuffer(Ke,Qe,Ce,Ne,xt,Pt,Ce,Ne,U.COLOR_BUFFER_BIT,U.NEAREST):ri?U.copyTexSubImage3D(Yt,xe,xt,Pt,en+Fn,Ke,Qe,Ce,Ne):U.copyTexSubImage2D(Yt,xe,xt,Pt,Ke,Qe,Ce,Ne);Z.bindFramebuffer(U.READ_FRAMEBUFFER,null),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ri?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Yt,xe,xt,Pt,en,Ce,Ne,Pe,Nt,Ze,Ht.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Yt,xe,xt,Pt,en,Ce,Ne,Pe,Nt,Ht.data):U.texSubImage3D(Yt,xe,xt,Pt,en,Ce,Ne,Pe,Nt,Ze,Ht):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xe,xt,Pt,Ce,Ne,Nt,Ze,Ht.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xe,xt,Pt,Ht.width,Ht.height,Nt,Ht.data):U.texSubImage2D(U.TEXTURE_2D,xe,xt,Pt,Ce,Ne,Nt,Ze,Ht);U.pixelStorei(U.UNPACK_ROW_LENGTH,St),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Yn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,pa),xe===0&&k.generateMipmaps&&U.generateMipmap(Yt),Z.unbindTexture()},this.initRenderTarget=function(R){de.get(R).__webglFramebuffer===void 0&&ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ve.setTextureCube(R,0):R.isData3DTexture?ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ve.setTexture2DArray(R,0):ve.setTexture2D(R,0),Z.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,Z.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Fg=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],Ww=18e4,Bg=6e5,Xw=1800,Ts=n=>`last-floe/v37/${n}/`,Wo=[],Ft={},Xo=new Map,Dg,yl=0,F0=0,zg=0,B0=!1,Og=new Set,kg=()=>{},Ug=()=>Og.forEach(n=>n()),Fr=()=>Wo.filter(n=>n.connected),qw=()=>Dg||=new Promise((n,e)=>{let t=document.createElement("script");t.src="js/mqtt.min.js?v=1",t.onload=n,t.onerror=()=>{Dg=null,e()},document.head.append(t)});async function Gg(){if(!Wo.length){try{await qw()}catch{setTimeout(Gg,2e3);return}Wo.length||(Wo=Fg.map(n=>{let e=window.__relays||n.includes("shiftr"),t=new URL(n),i=t.username?{username:t.username,password:t.password}:{};t.username=t.password="";let s=window.mqtt.connect(t.href,{...i,protocolVersion:e?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{Ft.code&&Vg(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{if(r.endsWith("/f")){let d=r.split("/")[3];if(Ft.code&&r.startsWith(Ts(Ft.code))&&d!==Ft.pid&&o.length<3e3)try{kg(d,JSON.parse(o.toString()))}catch{}return}let a=Ft.code,c=r.split("/")[3];if(!a||!r.startsWith(Ts(a))||c===Ft.pid)return;if(!o.length){Xo.delete(c)&&Ug();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=Xo.get(c);h&&l.t<=h.t||(Xo.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-Bg))}),Ug())}),s}))}}function Vg(n){n.subscribe(Ts(Ft.code)+"+/f",{qos:0}),n.subscribe(Ts(Ft.code)+"+",{qos:0},e=>{!e&&!yl&&(yl=Date.now())}),jh([n])}function jh(n=Fr()){if(!Ft.code||!Ft.pid)return;F0=Math.max(F0+1,Date.now()),zg=Date.now();let e=JSON.stringify({t:F0,p:Ft});for(let t of n)t.publish(Ts(Ft.code)+Ft.pid,e,{qos:0,retain:!0,...t.options.protocolVersion===5?{properties:{messageExpiryInterval:Xw}}:{}})}function Yw(){B0||(B0=!0,setTimeout(()=>{B0=!1,jh()},4))}setInterval(()=>{Ft.code&&Date.now()-zg>2500&&jh()},1e3);var Ng=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){Ng=Date.now();return}Date.now()-Ng>6e3?Wo.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):jh()});Gg();var Ui={fast(n){if(!Ft.code||!Ft.pid)return;let e=JSON.stringify(n);for(let t of Fr().slice(0,3))t.publish(Ts(Ft.code)+Ft.pid+"/f",e,{qos:0})},onFast:n=>{kg=n},ready:Promise.resolve(!0),live:()=>!0,up:()=>Fr().length>0,connected:()=>Fr().length>0&&yl>0&&Date.now()-yl>2500,relays:()=>Fr().length,status:()=>Fg.map((n,e)=>[new URL(n).hostname,!!Wo[e]?.connected]),onChange:n=>Og.add(n),publish(n){let e=Ft.code;if(e&&"code"in n&&n.code!==e)for(let t of Fr())t.publish(Ts(e)+Ft.pid,"",{qos:0,retain:!0}),t.unsubscribe([Ts(e)+"+",Ts(e)+"+/f"]);Object.assign(Ft,n);for(let t in Ft)Ft[t]===null&&delete Ft[t];Ft.code!==e?(Xo.clear(),yl=0,Ft.code&&Fr().forEach(Vg)):Ft.code&&Yw()},age:n=>{let e=Xo.get(n);return e?Date.now()-e.at:1e9},peers:()=>{let n=Date.now();return[...Xo.values()].filter(e=>n-e.at<(e.p.g?.ph==="lobby"?Bg:Ww)).map(e=>e.p)}};var Ni=(()=>{try{return localStorage.getItem("lf-look")!=="classic"}catch{return!0}})(),z0=(n,e,t)=>({x:n,y:e,z:t}),Qh={value:z0(.2,.2,.2)},Wg={value:z0(.16,.31,.62)},Xg={value:z0(.24,.29,.36)},Hg={day:{i:3.6,s:[.16,.31,.62],l:[.24,.29,.36]},dusk:{i:3.8,s:[.29,.25,.52],l:[.27,.26,.3]},night:{i:1.5,s:[.12,.2,.41],l:[.22,.27,.37]}};function qg(n,e,t){let i=Hg[n]||Hg.day,s=.205*Math.min(2.2,(Math.max(.2,e)/3.6)**-.4),r=Math.max(.2,t)**.8;Qh.value.x=Qh.value.y=Qh.value.z=s,["x","y","z"].forEach((o,a)=>{Wg.value[o]=i.s[a]*r,Xg.value[o]=i.l[a]*r})}if(Ni){let n=ot;for(let e of["physical","standard"])Object.assign(fi[e].uniforms,{uLkK:Qh,uLkS:Wg,uLkL:Xg});n.lights_pars_begin=`uniform vec3 uLkK, uLkS, uLkL;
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
#endif`}var O0=n=>(Ni&&(n.defines={...n.defines,LKSOFT:""}),n),k0={value:new ee(400,800)},eu=new pt({color:"#0d2c49",side:vn});eu.toneMapped=!1;eu.onBeforeCompile=n=>{n.uniforms.uPx=k0,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ink; uniform vec2 uPx;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec3 iN = ink;
      #ifdef USE_INSTANCING
      iN = mat3(instanceMatrix) * iN;
      #endif
      vec2 iD = (projectionMatrix * vec4(normalMatrix * iN, 0.)).xy; float iL = length(iD);
      if (iL > 1e-6) gl_Position.xy += iD / iL * 2. / uPx * clamp(20. / gl_Position.w, .55, 1.7) * gl_Position.w;`)};function Yg(n){if(n.attributes.ink)return!0;let e=n.attributes.position,t=n.attributes.normal;if(!e||!t||e.count>24e3)return!1;let i=new Map,s=new Array(e.count);for(let o=0;o<e.count;o++){let a=Math.round(e.getX(o)*500)+","+Math.round(e.getY(o)*500)+","+Math.round(e.getZ(o)*500),c=i.get(a);c||i.set(a,c=[0,0,0]),c[0]+=t.getX(o),c[1]+=t.getY(o),c[2]+=t.getZ(o),s[o]=c}let r=new Float32Array(e.count*3);for(let o=0;o<e.count;o++){let[a,c,l]=s[o],h=Math.hypot(a,c,l);h>.01?r.set([a/h,c/h,l/h],o*3):r.set([t.getX(o),t.getY(o),t.getZ(o)],o*3)}return n.setAttribute("ink",new ut(r,3)),!0}var Zw=[],$w=!0;function Zg(n){$w=n;for(let e of Zw)e.visible=n}var _l=[],tu=[],G0={},V0=41,Jw=["day","dusk","night","ice_c","p_beach","p_harbour","p_peaks","p_storm"],Kw=n=>Ni&&Jw.includes(n)?n+"2":n,jw=["ice_n","ice_c","ice_d","skin_n"],Qw=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches,$g=n=>"tex/"+Kw(n)+(Qw&&jw.includes(n)?"_s":"")+".webp?v="+V0;function H0(n){let e=new Image,t=0;return e.decoding="async",new Promise((i,s)=>{e.onload=()=>e.decode().then(()=>i(e),()=>i(e)),e.onerror=()=>t++<3?setTimeout(()=>{e.src=$g(n)+"&r="+t},500*t):s(Error("picture "+n)),e.src=$g(n)})}function Fi(n,e){if(G0[n])return G0[n];let t=G0[n]=new fn;return t.wrapS=t.wrapT=Zs,t.anisotropy=8,e&&(t.colorSpace=tn),tu.push(t),_l.push(H0(n).then(i=>{t.image=i,t.needsUpdate=!0})),t}var pi=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c","#ff78bd","#2fcfe6","#92dc34","#f3f6f8","#2c323c","#8a5a34","#2f3fa8","#8f1f3e","#0c8a84","#ff9384","#b7a6ff","#cbb189"];var qo=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}];var W0=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["trapper","Trapper hat",2],["phones","Headphones",3],["cone","Road cone",3],["chef","Chef hat",4],["plunger","Toilet plunger",4],["top","Top hat",5],["frog","Frog beanie",5],["pan","Sunny side up",6],["duck","Rubber duck",6],["cowboy","Cowboy hat",7],["mullet","Mullet",7],["viking","Viking",8],["freeze","Brain freeze",8],["antlers","Party antlers",9],["pirate","Pirate",10],["igloo","Igloo",11],["crown","Crown",12],["lights","Traffic light",12],["cake","Birthday cake",13],["wizard","Wizard",14],["octo","Octopus",15],["cactus","Cactus",16],["shark","Shark bite",18],["knight","Knight",19],["halo","Halo",22],["space","Space helmet",26],["driver","Tiny driver",28],["ufo","Tiny saucer",30]],X0=[["solid","Classic scarf",0],["stripe","Team scarf",1],["bowtie","Bow tie",2],["dots","Bandana",3],["fair","Nordic cowl",5],["check","Plaid snood",6],["shame","Cone of shame",7],["lei","Flower lei",8],["zig","Poncho",9],["seat","Toilet seat",10],["leo","Leopard stole",11],["candy","Candy canes",13],["race","Racing scarf",17],["medal","Golden herring",20]],q0=[["none","Nothing",0],["clownnose","Clown nose",1],["shades","Sunglasses",2],["carrot","Carrot nose",3],["googly","Googly eyes",4],["tache","Moustache",5],["cukes","Cucumber slices",6],["goggles","Ski goggles",8],["dork","Perfect disguise",9],["grill","Gold grill",12],["monocle","Monocle",14],["laser","Laser eyes",24]],Y0=[["none","Bare feet",0],["clogs","Foam clogs",1],["sandals","Socks and sandals",4],["bunny","Bunny slippers",7],["clown","Clown shoes",10],["heels","Red stilettos",15]],Z0=[["none","Nothing",0],["kickme","Kick me sign",2],["pack","Backpack",4],["surf","Surfboard",6],["cape","Cape",7],["tp","Toilet paper trail",8],["balloons","Balloons",9],["tube","Pool ring",9],["shell","Turtle shell",11],["guitar","Electric guitar",12],["key","Wind-up key",14],["jet","Jetpack",16],["sushi","Salmon nigiri",18],["fish","Giant fish",20],["potty","Porta potty",22],["wings","Wings",25],["chick","Baby on board",28]];var s5={map:[0,qo.length-1],maps:[0,(1<<qo.length)-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],mtn:[0,4],cup:[1,8],len:[0,2],minis:[1,1048575],pn:[3,12],bd:[0,1],bt:[0,2],prac:[0,2],game:[0,4],free:[0,1],chat:[0,2],swear:[0,1],pick:[0,2],go:[0,2],rot:[0,1],lvl:[0,2],bm:[0,4],bhp:[0,1],cam:[0,3],bpr:[0,1],bmap:[0,3]},nu={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7};var $0=n=>n&&n.x==="shades"?{...n,x:"none",e:n.e&&n.e!=="none"?n.e:"shades"}:n;function kt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new _t,l=0;for(let h=0;h<n.length;++h){let d=n[h],p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,d=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=n[p].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Jg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){let u=[];for(let m=0;m<o[h].length;++m)u.push(o[h][m][p]);let g=Jg(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Jg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ut(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<t;g++){let m=h.getComponent(p,g);a.setComponent(p+d,g,m)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Kg(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],d=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){let M=a[_],v=n.attributes[M];c[M]=new v.constructor(new v.array.constructor(v.count*v.itemSize),v.itemSize,v.normalized);let S=n.morphAttributes[M];S&&(l[M]||(l[M]=[]),S.forEach((T,A)=>{let b=new T.array.constructor(T.count*T.itemSize);l[M][A]=new T.constructor(b,T.itemSize,T.normalized)}))}let u=e*.5,g=Math.log10(1/e),m=Math.pow(10,g),x=u*m;for(let _=0;_<r;_++){let y=i?i.getX(_):_,M="";for(let v=0,S=a.length;v<S;v++){let T=a[v],A=n.getAttribute(T),b=A.itemSize;for(let w=0;w<b;w++)M+=`${~~(A[d[w]](y)*m+x)},`}if(M in t)h.push(t[M]);else{for(let v=0,S=a.length;v<S;v++){let T=a[v],A=n.getAttribute(T),b=n.morphAttributes[T],w=A.itemSize,E=c[T],L=l[T];for(let F=0;F<w;F++){let z=d[F],O=p[F];if(E[O](o,A[z](y)),b)for(let V=0,Y=b.length;V<Y;V++)L[V][O](o,b[V][z](y))}}t[M]=o,h.push(o),o++}}let f=n.clone();for(let _ in n.attributes){let y=c[_];if(f.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in l)for(let M=0;M<l[_].length;M++){let v=l[_][M];f.morphAttributes[_][M]=new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)}}return f.setIndex(h),f}var Ml=new P;function mi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ml.copy(e),Ml[i]=0,Ml.normalize();let l=.5*o/(o+a),h=1-Ml.angleTo(n)/c;return Math.sign(Ml[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Bt=class n extends Rt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,m=new P,x=.5/o;for(let f=0,_=0;f<d.length;f+=3,_+=2)switch(c.fromArray(d,f),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),d[f+0]=h.x*Math.sign(c.x)+l.x*r,d[f+1]=h.y*Math.sign(c.y)+l.y*r,d[f+2]=h.z*Math.sign(c.z)+l.z*r,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/g)){case 0:m.set(1,0,0),u[_+0]=mi(m,l,"z","y",r,i),u[_+1]=1-mi(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),u[_+0]=1-mi(m,l,"z","y",r,i),u[_+1]=1-mi(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),u[_+0]=1-mi(m,l,"x","z",r,e),u[_+1]=mi(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[_+0]=1-mi(m,l,"x","z",r,e),u[_+1]=1-mi(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[_+0]=1-mi(m,l,"x","y",r,e),u[_+1]=1-mi(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),u[_+0]=mi(m,l,"x","y",r,e),u[_+1]=1-mi(m,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var _5=1/120;function iu(n,e,t){if(n==="square"){let i=Math.max(Math.abs(e),Math.abs(t));return Math.min(.88/i,1.12)}if(n==="waist")return 1+.2*(t*t-e*e);if(n==="rink"){let i=e*e/.64,s=t*t/1.44;return 1/Math.sqrt(Math.sqrt(i*i+s*s))}if(n==="claw"){let i=t*t-e*e,s=2*e*t;return 1.02+.06*(i*i-s*s)+.16*i*s+.05*i}return n==="trefoil"?.98+.13*(4*t*t*t-3*t):1}function eS(n,e,t,i){let s=Math.sqrt(t*t+i*i);return s<1e-6?!n.hole:s<e*iu(n.shape,t/s,i/s)&&s>n.hole}var jg=(n,e,t)=>n.rocks.map(([i,s,r])=>({x:i*e,z:s*e,r})).filter(i=>eS(n,t,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);var ji={near:!0,mirror:!0,ink:!0},j0=new Set,su=new Map,J0=null,e1=n=>{J0=n};function gi(n,e,t={}){let i=new Jt;return i.geo=n,i.mat=e,i.o=t,i}var ru=n=>(j0.add(n),n),Q0=n=>j0.delete(n),K0=new Map,t1=.76;function n1(n){t1=n;for(let e of K0.values())e.color.copy(e.src.color).multiplyScalar(n)}function tS(n){let e=K0.get(n);return e||(e=new pt({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),e.src=n,e.color.copy(n.color).multiplyScalar(t1),K0.set(n,e)),e}function Qg(n,e,t,i){let s=n.id+"."+e.id+(i?"m":""),r=su.get(s);return r||(r=new $i(n,i?tS(e):e,64),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(f0),r.castShadow=!i&&!!t.cast,r.take=!i&&!!t.receive,r.renderOrder=t.order||0,i&&(r.scale.y=-1),J0.add(r),Ni&&!i&&t.cast&&!e.transparent&&t.ink!==!1&&Yg(n)&&(r.ink=new $i(n,eu,1),r.ink.instanceMatrix=r.instanceMatrix,r.ink.count=0,r.ink.frustumCulled=!1,r.ink.renderOrder=r.renderOrder,J0.add(r.ink)),su.set(s,r),r)}function i1(n,e){if(n.visible){if(n.geo){let t=n.geo.hi?ji.near?n.geo.hi:n.geo.lo:n.geo,i=Qg(t,n.mat,n.o,!1);if(i.count<64&&i.setMatrixAt(i.count++,n.matrixWorld),e&&n.o.mirror){let s=Qg(t,n.mat,n.o,!0);s.count<64&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let t of n.children)i1(t,e)}}function ed(){for(let n of su.values())n.count=0;for(let n of j0)n.visible&&(n.updateMatrixWorld(!0),i1(n,ji.mirror&&n.mirror!==!1&&!n.off&&n.position.y>-.05));for(let n of su.values())n.visible=n.count>0,n.receiveShadow=n.take&&ji.near,n.count&&(n.instanceMatrix.needsUpdate=!0),n.ink&&(n.ink.count=n.count,n.ink.visible=n.visible&&ji.ink)}var cd={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},nS={day:1,dusk:1,night:1.5};Ni&&Object.assign(cd,{day:{sun:[-.5,.62,.5],c:"#fff3dc",i:3.7,env:1,lit:.95,amb:"#e6f4ff",water:"#0a5b8f",shelf:"#38d0e6"},dusk:{sun:[-.85,.46,.38],c:"#ffd49c",i:4.6,env:1,lit:.8,amb:"#ffd0ae",water:"#41539a",shelf:"#7ab4cc"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.4,amb:"#8fbcf5",water:"#0a3558",shelf:"#2cc0b8"}});var s1=20;var d1=document.getElementById("view"),kr=matchMedia("(pointer:coarse)").matches,p1=new Jh({canvas:d1,antialias:!0,powerPreference:"high-performance"}),sn=p1;sn.toneMapping=Ni?Li:ch;sn.toneMappingExposure=.95;sn.shadowMap.enabled=!0;sn.shadowMap.type=cl;sn.shadowMap.autoUpdate=!1;var Ut=new ka,mt=new Xe;Ut.add(mt);e1(mt);var nn=new Mn(50,1,.3,900);Ut.fog=new Oa("#dfeaf1",1e5,2e5);var mn=new al;mn.castShadow=!0;mn.shadow.mapSize.set(kr?1024:2048,kr?1024:2048);mn.shadow.bias=-4e-4;mn.shadow.normalBias=.03;mn.shadow.radius=3;Object.assign(mn.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Ut.add(mn,mn.target);var m1=Fi("ice_c",1),iS=Fi("ice_d"),Gr=Fi("ice_n"),sS=Fi("water_n"),g1=new Ge({map:m1,roughnessMap:iS,normalMap:Gr,normalScale:new ee(.7,.7),roughness:1,transparent:!0}),hu=document.createElement("canvas");hu.width=hu.height=512;var Sl=hu.getContext("2d");Sl.fillStyle="#000";Sl.fillRect(0,0,512,512);Sl.lineCap="round";var xu=new hi(hu);xu.generateMipmaps=!1;xu.minFilter=Pn;var rS=0,rd=!1;function oS(){Sl.fillStyle="#000",Sl.fillRect(0,0,512,512),rd=!0}g1.onBeforeCompile=n=>{n.uniforms.uTrk={value:xu},n.uniforms.uAmb=on.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var x1=new pt({map:m1}),aS=new Q("#4c8ea0"),lS=new Ge({vertexColors:!0,normalMap:Gr,normalScale:new ee(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:Dt}),uu=new Ge({color:"#a9dbe8",normalMap:Gr,normalScale:new ee(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),on={amb:{value:new Q},t:{value:0},shelf:{value:new Q},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new Lt(0,0,-99,0))}},hd=new Ge({roughness:.07,metalness:0,normalMap:sS,transparent:!0,normalScale:new ee(.55,.55)});hd.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:on.t,uShelf:on.shelf,uR:on.R,uHole:on.hole,uSq:on.sq,uRip:on.rip,uRipOn:on.on,uAmb:on.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var yu=new ct(new Er(0,200,96,24).rotateX(-Math.PI/2),hd);yu.position.y=-.42;yu.receiveShadow=!1;yu.renderOrder=-1;Ut.add(yu);var cS=n=>{let e=Math.sin(n*78.233)*43758.5453;return e-Math.floor(e)},hS=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function r1(n,e,t,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((t-e)/.6)),l=[],h=[],d=[],p=(A,b,w)=>(A===r?A:A*iu(n,Math.cos(b),Math.sin(b)))*(1+(w?hS(b):0));for(let A=0;A<=c;A++)for(let b=0;b<=a;b++){let w=i+(s-i)*b/a,E=p(e+(t-e)*A/c,w,A===c||A===0&&e>0),L=Math.cos(w)*E,F=Math.sin(w)*E;if(l.push(L,A===c||A===0&&e>0?-.03:0,F),h.push(L/s1+.5,-F/s1+.5),A<c&&b<a){let z=A*(a+1)+b,O=z+a+1;d.push(z,z+1,O,O,z+1,O+1)}}let u=new _t;u.setAttribute("position",new He(l,3)),u.setAttribute("uv",new He(h,2)),u.setIndex(d),u.computeVertexNormals();let g=[],m=[],x=[],f=[],_=A=>{let b=[0,-.09,-.3,-.55,-1.1],w=g.length/3,E=A.length;b.forEach((L,F)=>A.forEach(([z,O,V,Y,N],te)=>{let ie=F?(cS(te*7.3+F*3.1+N)-.45)*.13+(F>2?.22*(F-2):0):0;g.push(z+V*ie,L-.03,O+Y*ie),m.push(te*.05,L*.4);let ae=[.95,.72,.42,.3,.2][F];if(x.push(ae*.62,ae*.93,ae),F&&te<E-1){let _e=w+(F-1)*E+te,Le=_e+E;f.push(_e,_e+1,Le,Le,_e+1,Le+1)}}))},y=(A,b)=>Array.from({length:a*2+1},(w,E)=>{let L=i+(s-i)*E/a/2,F=p(A,L,!0);return[Math.cos(L)*F,Math.sin(L)*F,b*Math.cos(L),b*Math.sin(L),E===a*2&&o?-E*7.3:0]});if(_(y(t,1)),e>0&&_(y(e,-1)),!o)for(let A of[i,s])_(Array.from({length:6},(w,E)=>{let L=p(e+(t-e)*E/5,A,E===0||E===5);return[Math.cos(A)*L,Math.sin(A)*L,0,0,0]}));let M=new _t;M.setAttribute("position",new He(g,3)),M.setAttribute("uv",new He(m,2)),M.setAttribute("color",new He(x,3)),M.setIndex(f),M.computeVertexNormals();let v=new Xe,S=new ct(u,g1),T=new ct(M,lS);if(S.receiveShadow=!0,v.add(S,T),o){let A=new ct(u,x1);A.position.y=-2.2,A.scale.set(1,1,1),v.add(A)}return v}var y1=n=>{n.parent?.remove(n),n.traverse(e=>e.geometry?.dispose())},ou,td=[],uS,On=qo[0],Jo=7,od=[],nr;function fS(n){let e=new Pi(1,5),t=e.attributes.position,i=new P;for(let r=0;r<t.count;r++){i.fromBufferAttribute(t,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;t.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}e.computeVertexNormals();let s=new ct(e,uu);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function _1(n,e,t,i){let s=Jo,r=On;if(On=qo[n],Jo=t,ou&&y1(ou),ou=r1(On.shape,On.hole,t,0,Math.PI*2,On.hole,!0),mt.add(ou),i||oS(),td.forEach(o=>{mt.remove(o),o.geometry.dispose()}),td=jg(On,e,t).map(fS),td.forEach(o=>mt.add(o)),i&&r===On&&s>t+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=r1(On.shape,t,s,o,c,On.hole,!1),h=(o+c)/2;Ut.add(l),od.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*t,pz:Math.sin(h)*t}),o=c}}on.R.value=t,on.hole.value=On.hole,on.sq.value={circle:0,square:1,trefoil:2,waist:3,rink:4,claw:5}[On.shape],wl||Mu(On.sky)}var M1=new pt({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});var dS=new Vo(sn),bl={},ad="day",_u=Promise.resolve();function Mu(n){if(n===nr)return;nr=ad=n;let e=cd[n];mn.color.set(e.c),mn.intensity=e.i,mn.position.set(...e.sun).normalize().multiplyScalar(36),hd.color.set(e.water),on.shelf.value.set(e.shelf),on.amb.value.set(e.amb).multiplyScalar(e.lit),x1.color.copy(aS).multiplyScalar(e.lit),n1(e.lit*.8),Ut.environmentIntensity=e.env;let t=i=>{nr===n&&(au||(Ut.background=be.bg||i.t),Ut.environment=i.e)};return bl[n]?t(bl[n]):(Ut.background||(Ut.background=new Q("#8fb4d0")),_u=H0(n).then(i=>{let s=new fn(i);s.needsUpdate=!0,s.mapping=Do,s.colorSpace=tn,bl[n]={t:s,e:dS.fromEquirectangular(s).texture},t(bl[n])}))}var zi=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new Pi(1,1),e=n.attributes.position;for(let o=0;o<e.count;o++){let a=e.getX(o),c=e.getY(o),l=e.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);e.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let t=new Ge({color:"#dff0f6",normalMap:Gr,normalScale:new ee(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});t.onBeforeCompile=o=>{o.uniforms.uT=on.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=kr?80:130,s=new $i(n,t,i),r=new Jt;for(let o=0;o<i;o++){let a=zi()*6.283,c=13.5+Math.pow(zi(),1.5)*50,l=.12+Math.pow(zi(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+zi()*.6),l*(.6+zi()*.7)),r.rotation.y=zi()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Ut.add(s)}{let n=new Ge({vertexColors:!0,normalMap:Gr,normalScale:new ee(1.5,1.5),roughness:.5}),e=new Q("#1f8ea0"),t=new Q("#9fd3e6"),i=new Q("#f3f8fb"),s=new Q;for(let r=0;r<6;r++){let o=new Pi(1,kr?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=Kg(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new P,d=new ut(new Float32Array(a.count*2),2);o.setAttribute("uv",d);for(let x=0;x<a.count;x++){h.fromBufferAttribute(a,x);let f=0,_=1,y=1.7;for(let A=0;A<5;A++)f+=_*(1-Math.abs(Math.sin(h.x*y+l+A)*Math.cos(h.z*y*1.1+l*2-A)+.5*Math.sin(h.y*y*1.4+A+l))),_*=.5,y*=2.03;let M=.62+.34*f,v=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),S=h.y>0?h.y*M*v:h.y*.03;a.setXYZ(x,h.x*M,S,h.z*M);let T=Math.round(S*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(e).lerp(t,zo.smoothstep(S,-.02,.05)).lerp(i,zo.smoothstep(S,.05,.3)-T),c.push(s.r,s.g,s.b),d.setXY(x,h.x*M*1.2+h.z,S*1.2)}o.setAttribute("color",new He(c,3)),o.computeVertexNormals();let p=r/6*6.283+zi()*.7,u=62+zi()*55,g=5+zi()*7,m=new ct(o,n);m.position.set(Math.cos(p)*u,-.7,Math.sin(p)*u),m.scale.set(g,g*(.7+zi()*.5),g),m.rotation.y=zi()*6,Ut.add(m)}}var pS=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,31);return t.addColorStop(0,"rgba(2,16,26,.75)"),t.addColorStop(.45,"rgba(2,16,26,.36)"),t.addColorStop(1,"rgba(2,16,26,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new hi(n)})(),v1=new pt({map:pS,transparent:!0,depthWrite:!1,toneMapped:!1}),mS=new hn(1.25,1.25).rotateX(-Math.PI/2);function b1(){let n=ru(gi(mS,v1,{order:1}));return n.position.y=.008,n}var gS=[],xS=[],Mt=null,Bi=0,w1=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.font="900 104px Archivo, Arial Black, sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=16,e.lineJoin="round",e.strokeStyle="rgba(20,40,90,.85)",e.strokeText("?",64,70),e.fillStyle="#fff",e.fillText("?",64,70);let t=new hi(n);return t.colorSpace=tn,t})(),fu=document.createElement("canvas");fu.width=fu.height=256;var vu=new hi(fu);vu.colorSpace=tn;vu.anisotropy=4;function S1(){let n=fu.getContext("2d"),e=5,t=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+t()*.16})`,n.lineWidth=.8+t()*1.6;let o=s*64+t()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+t()*8-4,170,o+t()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+t()*.5})`;let r=t()*4|0,o=t()*256,a=t()*i,c=2+t()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),vu.needsUpdate=!0}var yS=new vs({map:w1,transparent:!0,depthWrite:!1,toneMapped:!1});S1();document.fonts?.load?.("400 176px Bagel","?").then(S1,()=>{});var _S=new Ge({map:vu,roughness:.72}),MS=new Ge({color:"#f4f9fc",roughness:.85,normalMap:Gr,normalScale:new ee(.5,.5)}),Qi=(n,e,t,i,s,r,o)=>{let a=new le(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*e*h,c.getY(l)*t*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},I5=new Bt(.78,.78,.78,3,.045),Es=.39,P5=kt([Qi(.12,1.5,.24,.7,-.27,Es,-.31),Qi(.1,1.7,.2,.55,.02,Es,-.34),Qi(.13,1.1,.3,.9,.3,Es,-.29),Qi(.09,.6,.26,1.5,.345,Es,-.04),Qi(.08,.6,.22,1.3,-.35,Es,-.06),Qi(.075,1.4,.24,.7,-.26,Es,.335),Qi(.055,.5,1.5,.4,.385,Es-.06,-.2),Qi(.05,.5,1.4,.4,-.18,Es-.05,-.385),Qi(.045,.9,1.5,.4,-.29,Es-.05,.385)]),L5=kt(Array.from({length:11},(n,e)=>{let t=e/11*6.283,i=.5+.05*Math.sin(e*2.4);return Qi(.2+.05*Math.sin(e*4.1),1.15,.42,1.15,Math.cos(t)*i,-.02,Math.sin(t)*i)}));var T1=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new Q(n)),o1=[];var vS=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new Q(n));function bu(n,e,t,i,s,r=T1){for(;i--;)Et(n,e,t,es()*s*1.6,1.2+Math.random()*s,es()*s*1.6,.13,.75,r[i%6])}function E1(n=0,e=0,t=70){for(;t--;)Et(n+es()*7,3+Math.random()*2.5,e+es()*7,es()*2,1+Math.random()*2.5,es()*2,.16,2.2,T1[t%6],2.2)}var bS=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.translate(128,128),e.lineCap="round";for(let i=0;i<3;i++){e.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;e.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,e.lineWidth=5+15*Math.sin(r*Math.PI),e.beginPath(),e.moveTo(Math.cos(o)*a,Math.sin(o)*a),e.lineTo(Math.cos(c)*l,Math.sin(c)*l),e.stroke()}}return new hi(n)})(),wS=new pt({map:bS,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),D5=new hn(2.7,2.7).rotateX(-Math.PI/2),a1=[];var U5=new Er(.8,1,72).rotateX(-Math.PI/2),nd=[];var N5=(()=>{let n=new he(.95,.74,.42,11,2),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getX(t),s=e.getZ(t),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);e.setX(t,i*o),e.setZ(t,s*o),e.getY(t)>.1&&e.setY(t,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();var id={};function ld(n){if(id[n])return id[n];let e=640,t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),s=u=>{let g=Math.sin(u*127.1+n*311.7)*43758.5453;return g-Math.floor(g)},r=23,o=e/5.2;i.translate(e/2,e/2),i.lineJoin="round";let a=Array.from({length:r},(u,g)=>[(g+(s(g)-.5)*.62)/r*6.2832,1+(g%2?.13:-.07)+(s(g+40)-.5)*.2]),c=(u,g=0)=>{i.beginPath(),a.forEach(([m,x])=>i.lineTo(Math.cos(m)*x*u*o,Math.sin(m)*x*u*o+g)),i.closePath()},l=i.createRadialGradient(0,0,o*.9,0,0,o*2.4);l.addColorStop(0,"rgba(240,250,255,.85)"),l.addColorStop(.35,"rgba(225,243,250,.32)"),l.addColorStop(1,"rgba(225,243,250,0)"),i.fillStyle=l,i.beginPath(),i.arc(0,0,o*2.45,0,7),i.fill();for(let u=0;u<17;u++){let g=(u+s(u+9)*.8)/17*6.2832,m=1,x=5+s(u+3)*5,f=1.45+s(u+70)*1.05;i.strokeStyle="rgba(248,253,255,.95)";let _=Math.cos(g)*o,y=Math.sin(g)*o;for(;m<f;){let M=m+.16+s(u*9+m*31)*.16;g+=(s(u*5+m*77)-.5)*.3;let v=Math.cos(g)*M*o,S=Math.sin(g)*M*o;if(i.lineWidth=Math.max(1,x*(1-(m-1)/(f-.95))),i.beginPath(),i.moveTo(_,y),i.lineTo(v,S),i.stroke(),s(u*3+m*13)<.4){let T=g+(s(u+m*9)-.5)*2.2;i.lineWidth*=.55,i.beginPath(),i.moveTo(v,S),i.lineTo(v+Math.cos(T)*o*.22,S+Math.sin(T)*o*.22),i.stroke()}_=v,y=S,m=M}}c(1.1),i.fillStyle="#f5fbfe",i.fill(),c(1.02),i.fillStyle="#cfeaf4",i.fill(),i.save(),c(.98),i.clip();let h=i.createLinearGradient(0,-o*1.15,0,o*.1);h.addColorStop(0,"#b9ecf5"),h.addColorStop(.45,"#4db9cd"),h.addColorStop(1,"#127a92"),i.fillStyle=h,i.fillRect(-e,-e,e*2,e*2),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let u=0;u<26;u++){let g=Math.PI+(u+s(u))/26*Math.PI,m=o*1.1;i.beginPath(),i.moveTo(Math.cos(g)*m,Math.sin(g)*m),i.lineTo(Math.cos(g)*m*.96,Math.sin(g)*m+o*.34),i.stroke()}c(.95,o*.24);let d=i.createRadialGradient(0,o*.35,0,0,o*.24,o*1.05);d.addColorStop(0,"#01161f"),d.addColorStop(.7,"#042a38"),d.addColorStop(1,"#0b4a5c"),i.fillStyle=d,i.fill(),i.lineWidth=7,i.strokeStyle="rgba(214,243,250,.75)",i.stroke(),i.lineWidth=2;for(let u=0;u<9;u++)i.strokeStyle=`rgba(150,215,230,${.12+.2*s(u+5)})`,i.beginPath(),i.ellipse((s(u)-.5)*o,o*(.05+s(u+20)*.7),o*(.1+s(u+2)*.22),o*.03,0,0,7),i.stroke();i.restore();let p=new hi(t);return p.colorSpace=tn,p.anisotropy=8,id[n]=new pt({map:p,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3})}var l1=[0,1,2].map(n=>{let e=new Qn,t=5;for(let s=0;s<t;s++){let r=s/t*6.2832+n,o=.5*(.7+.5*Math.abs(Math.sin(s*3.7+n*2.1)));e[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o*.75)}return new bs(e,{depth:.15,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(-Math.PI/2)});function ud(n,e=1,t=13){let i=new Xe,s=new ct(new hn(5.2*n,5.2*n).rotateX(-Math.PI/2),ld(e));s.position.y=.014,s.renderOrder=1,i.add(s),i.slabs=[],i.bits=[];for(let r=0;r<t;r++){let o=(r+Math.random()*.7)/t*6.2832,a=.55+Math.random()*.75,c=new ct(l1[r%3],uu);c.castShadow=!0,Object.assign(c,{a:o,big:a,r:n*(1.1+Math.random()*.2),lean:.25+Math.random()*.55,late:Math.random()*.12}),c.rotation.order="YXZ",c.rotation.y=Math.PI/2-o,i.add(c),i.slabs.push(c)}for(let r=0;r<6;r++){let o=new ct(l1[r%3],uu);Object.assign(o,{a:r*1.9,r:n*(.35+Math.random()*.4),k:(.3+Math.random()*.35)*n}),o.scale.setScalar(o.k),i.add(o),i.bits.push(o)}return i.set=(r,o,a)=>{i.visible=r>.01,s.rotation.y=Math.PI/2-be.az,s.scale.setScalar(Math.max(.01,r<1?r*(1.4-.4*r):1)),i.slabs.forEach(c=>{let l=Math.min(1,Math.max(0,(o-c.late)/.34)),h=Math.sin(l*Math.PI)*.7*c.big,d=c.big*n*.74*Math.min(1,l*3)*r;c.visible=d>.02,c.scale.set(d,d,d),c.position.set(Math.cos(c.a)*c.r*(.8+.2*l)*(.5+.5*r),.02+h,Math.sin(c.a)*c.r*(.8+.2*l)*(.5+.5*r)),c.rotation.x=-c.lean*(1+(1-l)*2.4)*r}),i.bits.forEach((c,l)=>{let h=c.a+a*.12*(l%2?1:-1),d=Math.max(.01,c.k*Math.min(1,Math.max(0,(o-.9)*2))*r);c.scale.setScalar(d),c.position.set(Math.cos(h)*c.r*r,-.05*n+.03*Math.sin(a*2.1+l*2),Math.sin(h)*c.r*r),c.rotation.set(.12*Math.sin(a*1.7+l),h*2,.12*Math.cos(a*1.4+l))})},i.set(0,0,0),i}function A1(){let n=new Xe,e=new Ge({color:"#8d99a6",roughness:.35,normalMap:Gr,normalScale:new ee(.25,.25)}),t=new Ge({color:"#0b0a0c",roughness:.12}),i=new Ge({color:"#e9edf0",roughness:.5}),s=new pt({color:"#fff"}),r=(h,d,p,u,g,m=1,x=1,f=1,_=a)=>{let y=new ct(h,d);return y.position.set(p,u,g),y.scale.set(m,x,f),y.castShadow=!0,_.add(y),y},o=new le(1,28,22),a=new Xe;r(o,e,0,-.35,0,.55,.95,.52),r(o,e,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,t,0,.62,.49,.075,.055,.05);for(let h of[-1,1]){r(o,t,h*.2,.72,.36,.085,.1,.06),r(o,s,h*.2-.025,.76,.41,.026,.03,.02);for(let p=0;p<3;p++){let u=r(new he(.006,.003,.34,5),i,h*.32,.5+p*.035,.43);u.rotation.z=Math.PI/2+h*(.18-p*.16)}let d=r(o,e,h*.55,.02,.12,.1,.3,.18);d.rotation.z=h*.9}let c=ud(.76,2,9),l=new ct(new Er(nu.sealR-.07,nu.sealR,60).rotateX(-Math.PI/2),new pt({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return l.position.y=.013,l.renderOrder=2,n.add(a,c,l),n.body=a,n.hole=c,n.warn=l,n.visible=!1,mt.add(n),n}function C1(n){n&&!Mt&&(Mt=A1()),Mt&&(Bi>0&&!n||(Mt.visible=!!n,n&&(Mt.position.set(n[0],0,n[1]),Mt.at!==n[0]+","+n[1]&&(Mt.at=n[0]+","+n[1],Mt.t=0),Mt.soon=n[2]===0,Mt.warn.visible=!0,Bi=0)))}function R1(){if(!Mt)return;Mt.visible=!0,Bi=2.6,Mt.warn.visible=!1;let{x:n,z:e}=Mt.position;for(let t=0;t<60;t++){let i=Math.random()*6.28;Et(n+Math.cos(i)*.5,.1,e+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function Al(){Bi=0,Mt&&(Mt.visible=!1)}var I1=0,P1={value:new P(0,0,0)},sd=new Q,vl=0,au=!1;function fd(n,e){I1=n,P1.value.set(e?e[0]*3.2:n===2?5:0,e?e[1]*3.2:n===2?2:0,n===2?1:e?.35:0),wu.geometry.setDrawRange(0,n===2?md:n===1?420:240)}function Cl(n,e){let t=Math.hypot(n,e)||1;return Jo*iu(On.shape,n/t,e/t)}var F5=[new Ks([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,e])=>new ee(n,e)),40),new Ue(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new he(.17,.19,.05,28).translate(0,.435,0)],SS=[new Ge({color:"#d8203c",roughness:.42}),new Ge({color:"#f3f3ef",roughness:.5}),new Ge({color:"#f3f3ef",roughness:.5})];function TS(n,e){for(let t=nd.length;t--;){let i=nd[t];i.t+=e;let s=i.t/.5;if(s>=1){mt.remove(i),i.material.dispose(),nd.splice(t,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(a1=a1.filter(t=>(t.t+=e,t.t>t.life?(mt.remove(t),!1):(t.rotation.y+=e*9,t.scale.setScalar(Math.max(.01,Math.min(1,t.t*6)*Math.min(1,(t.life-t.t)*5))),!0))),o1=o1.filter(t=>{t.t+=e;let i=t.t/.5;if(i>=1)return mt.remove(t),bu(t.position.x,1.7,t.position.z,34,3.4,vS),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return t.scale.setScalar(Math.max(.01,s)),t.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),t.box.rotation.y+=e*(10+26*i),t.box.rotation.x+=e*7,!0}),gS.forEach((t,i)=>{let s=n-t.born;t.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+t.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!t.hit){t.hit=!0;for(let d=0;d<14;d++){let p=Math.random()*6.283;Et(t.position.x+Math.cos(p)*.45,.08,t.position.z+Math.sin(p)*.45,Math.cos(p)*2.4,.8+Math.random()*1.4,Math.sin(p)*2.4,.15,.5)}}t.box.position.y=.39*(1+h)+o+l*.17,t.box.scale.set(1-h*.5,1+h,1-h*.5),t.box.rotation.set(0,Math.PI/2-be.az+t.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),t.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),Mt?.visible&&Mt.hole.set(Bi>0?Math.min(1,Bi*1.6):Math.min(1,.2+(Mt.t=(Mt.t||0)+e)*3),Mt.t||1,n),Mt?.visible){if(Bi>0){Bi-=e;let t=Math.min(1,(2.6-Bi)*5)*Math.min(1,Math.max(0,Bi)*2.2);Mt.body.position.y=-1.5+1.75*t,Mt.body.rotation.y=Math.sin(n*5)*.5,Bi<=0&&(Mt.visible=!1)}else Mt.body.position.y=Mt.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),Mt.warn.material.opacity=Mt.soon?.55+.4*Math.sin(n*11):.3;Mt.body.rotation.y||=0}if(vl+=((I1===2?1:0)-vl)*Math.min(1,e*1.2),vl>.02){let t=nn.position.length(),i=nr==="night";sd.set(Ni?{day:"#cfeaf6",dusk:"#eccbb8",night:"#24486e"}[nr]||"#cfeaf6":i?"#31506b":nr==="dusk"?"#cdbcc8":"#dfeaf1"),au=!0,Ut.fog.color.copy(sd),Ut.fog.near=t-Jo*.15+(1-vl)*60,Ut.fog.far=t+Jo*.72+(1-vl)*160,Ut.background=sd}else au&&(au=!1,Ut.fog.near=1e5,Ut.fog.far=2e5,Ut.background=bl[nr]?.t||Ut.background);xS.forEach(t=>{t.pop=Math.max(0,t.pop-e*2.2);let i=1+.28*Math.sin(t.pop*14)*t.pop;t.scale.set(i,2-i,i)})}var Ko=1200,Zo=new Float32Array(Ko*3).fill(-99),du=new Float32Array(Ko*2),dd=[],c1=0;for(let n=0;n<Ko;n++)dd.push([0,0,0,0,1]);var Or=new _t;Or.setAttribute("position",new ut(Zo,3));Or.setAttribute("k",new ut(du,2));var L1=new Float32Array(Ko*3).fill(1);Or.setAttribute("c",new ut(L1,3));var $o={value:600},pd=new Io(Or,new zn({transparent:!0,depthWrite:!1,uniforms:{s:$o},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));pd.frustumCulled=!1;pd.renderOrder=5;Ut.add(pd);var ES=new Q(.93,.97,1);function Et(n,e,t,i,s,r,o,a,c=be.dust||ES,l=7){let h=c1=(c1+1)%Ko;Zo.set([n,e,t],h*3),dd[h]=[i,s,r,a,a,l],c.toArray(L1,h*3),du[h*2]=o,du[h*2+1]=.8}var es=()=>Math.random()-.5;var h1=0,D1=-99;function AS(n,e){D1=on.t.value,on.rip.value[h1=(h1+1)%4].set(n,e,on.t.value,0)}function Rl(n,e){AS(n,e);for(let t=0;t<46;t++){let i=Math.random()*6.28,s=.2+Math.random()*.35;Et(n+Math.cos(i)*s,-.35,e+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var md=1100,U1=new Float32Array(md*3);for(let n=0;n<md;n++)U1.set([es()*34,Math.random()*14,es()*34],n*3);var gd=new _t;gd.setAttribute("position",new ut(U1,3));var wu=new Io(gd,new zn({transparent:!0,depthWrite:!1,uniforms:{t:on.t,s:$o,w:P1},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));wu.frustumCulled=!1;gd.setDrawRange(0,240);wu.renderOrder=6;Ut.add(wu);var As={t:0,b:0,r:0},u1=new P,f1=new P,be={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},yt={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},ni=0,Ln=0,Tl=1,pu={fps:60,scale:1},CS=devicePixelRatio||1,xd=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],El=xd.length-1,Oi=1,yd="auto",Br=.016,zr=0,mu=0,lu=0,N1=0,cu=!1,RS=0;function gu(n){Oi=Math.max(0,Math.min(El,n));let e=xd[Oi];Tl=Math.min(CS,e.pr),ji.mirror=!!e.mir,mn.shadow.mapSize.x!==e.sh&&(mn.shadow.mapSize.set(e.sh,e.sh),mn.shadow.map?.dispose(),mn.shadow.map=null),pu.level=Oi,ji.ink=Oi<3,Zg(ji.ink)}function F1(n,e){yd=n,cu=!1,N1=lu=zr=0,Br=.016,mu=1,gu(n==="sharp"?0:n==="smooth"?El-1:e!==void 0?Math.max(kr?1:0,e-1):kr?1:0)}async function IS(){if(yd!=="auto")return;let n=sn.getContext(),e=new Uint8Array(4),t=()=>{let i=performance.now();return Su(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e),performance.now()-i};for(;;){t();let i=[t(),t(),t(),t()].sort((r,o)=>r-o),s=i[1];if(pu.ms=s,s<10.5||Oi===El)break;gu(s>60?El:Oi+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}pu.onLevel?.(Oi),Br=.016,zr=0,mu=0}function PS(n){if(!(yd!=="auto"||n>.24||cu||!n)&&(Br+=(n-Br)*.08,!((mu+=n)<.8)&&(zr=Br>.0188?zr+n:Math.max(0,zr-n*2),!(zr<.6)))){if(zr=0,mu=-.4,lu&&Br>lu*.93&&++N1>1){gu(kr?1:0),cu=!0;return}lu=Br,Oi<El?(gu(Oi+1),pu.onLevel?.(Oi)):cu=!0}}function B1(){let n=innerWidth,e=innerHeight;n===ni&&e===Ln&&sn.getPixelRatio()===Tl||(ni=n,Ln=e,sn.setPixelRatio(Tl),sn.setSize(n,e,!1),k0.value.set(n,e),nn.aspect=n/e)}var Yo=new Mn(60,1,.3,260);function LS(n){let[e,t,i,s]=n.r,r=Ln-t-s;Yo.position.set(...n.p),Yo.lookAt(...n.l),Yo.aspect=i/s,Yo.updateProjectionMatrix();let o=$o.value;$o.value=s*Tl/(2*Math.tan(Yo.fov*Math.PI/360)),sn.setScissorTest(!0),sn.setScissor(e,r,i,s),sn.setViewport(e,r,i,s),sn.info.render.frame++,sn.render(Ut,Yo),sn.setScissorTest(!1),sn.setViewport(0,0,ni,Ln),$o.value=o}function Su(n,e){B1(),on.t.value=n;let t=ni/Ln,i=be.mode==="lobby",s=be.mode==="home"||i,r=t>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=be.mode==="replay"||be.mode==="dress",c=be.mode==="replay"?{p:.34,fov:t<1?58:40}:be.mode==="dress"?{p:.16,fov:t<1?50:36}:be.mode==="cards"?{p:t<1?.92:.8,fov:t<1?46:38}:s?{p:i?.47:.315,fov:t<1?56:42}:be.mode==="aim"?{p:.92,fov:t<1?50:38}:{p:t<1?.5:.42,fov:t<1?58:42};be.intro=Math.min(1,be.intro+e/2);let l=1-Math.exp(-e*(be.mode==="replay"?7:2.6*Math.min(1,.3+be.intro*1.6)));yt.p+=(c.p-yt.p)*l,yt.fov+=(c.fov-yt.fov)*l;for(let g in As)As[g]+=((be.pad?be.pad[g]:0)-As[g])*Math.min(1,e*5);let h=Math.tan(yt.fov*Math.PI/360),d=Math.max(Jo,4.2)*(On.shape==="square"?1.08:1.06)+.5,p=be.mode==="cards"?Math.max(4.05/(h*t),4.6/h)*1.02:be.mode==="replay"?t<1?8.5:7:be.mode==="dress"?4.6:s?i?Math.max(8.6/(2*h*t)+1.5,t<1?12:14):Math.max(7/(2*h*t),t<1?11:13.5)+Math.min(2,o)*2:Math.max(d*ni/(ni-As.r)/(h*t),d*Math.sin(yt.p)*(be.pad?1.2*Ln/Math.max(120,Ln-As.t-As.b):1.42)/h)+d*.1;yt.d+=(p-yt.d)*l;let u=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):be.az;{let g=((u-yt.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;yt.az+=g*l}yt.ty+=((be.mode==="dress"?t<1?.75-(be.dressUp||.5)*2.35:.6:a?.4:s?i?t<1?-1.15-(be.lift||0)*.0062-Math.max(0,780-innerHeight)*.0062:-.2:(t<1?-.75:0)-Math.min(2,o)*.5:0)-yt.ty)*l,yt.tx+=((a&&be.focus?be.focus[0]:i&&be.follow?be.follow[0]:0)-yt.tx)*l,yt.tz+=((a&&be.focus?be.focus[1]:i&&be.follow?be.follow[1]:0)-yt.tz)*l,be.shake*=Math.exp(-e*7),be.punch=Math.max(0,(be.punch||0)*Math.exp(-e*9)-e*.01),nn.fov=yt.fov*(1-be.punch),be.mode==="race"?nn.view?.enabled&&nn.clearViewOffset():s&&r?nn.setViewOffset(ni,Ln,ni*.2,0,ni,Ln):be.mode==="cards"?nn.setViewOffset(ni,Ln,0,Ln*(t<1?.075:.1),ni,Ln):be.pad?nn.setViewOffset(ni,Ln,As.r/2,(As.b-As.t)/2,ni,Ln):nn.view?.enabled&&nn.clearViewOffset(),nn.position.set(yt.tx+Math.cos(yt.az)*Math.cos(yt.p)*yt.d+es()*be.shake,Math.sin(yt.p)*yt.d+es()*be.shake,yt.tz+Math.sin(yt.az)*Math.cos(yt.p)*yt.d);{let g=be.track;g?(nn.position.lerp(u1.set(...g.p),g.w),f1.set(yt.tx,yt.ty,yt.tz).lerp(u1.set(...g.l),g.w),nn.lookAt(f1),nn.fov=be.mode==="race"?be.fovR||60:g.fov?yt.fov+(g.fov-yt.fov)*g.w:yt.fov+9*g.w,g.roll&&nn.rotateZ(g.roll*g.w)):nn.lookAt(yt.tx,yt.ty,yt.tz)}if(nn.updateProjectionMatrix(),wl&&(mt.position.set(0,be.tilt?.[2]||0,0),mt.rotation.set(be.tilt?.[0]||0,0,be.tilt?.[1]||0),be.sunAt)){let[g,m,x]=be.sunAt;mn.target.position.set(g,m,x),mn.position.set(...cd[nr].sun).normalize().multiplyScalar(36).add(mn.target.position)}$o.value=Ln*Tl/(2*(wl?Math.tan(nn.fov*Math.PI/360):h));for(let g=0;g<Ko;g++){let m=dd[g];if(m[3]<=0)continue;let x=e*(be.slow??1);m[3]-=x,m[1]-=(m[5]||7)*x;let f=g*3;Zo[f]+=m[0]*x,Zo[f+1]+=m[1]*x,Zo[f+2]+=m[2]*x,du[g*2+1]=Math.max(0,m[3]/m[4])*.85,m[3]<=0&&(Zo[f+1]=-99)}Or.attributes.position.needsUpdate=Or.attributes.k.needsUpdate=Or.attributes.c.needsUpdate=!0,od=od.filter(g=>{g.t+=e;let m=Math.max(0,g.t);if(m>3.4)return y1(g.g),!1;let x=m*g.s;return g.g.position.set(g.dx*x*.9,-.02*m-Math.max(0,m-.5)**2*.22,g.dz*x*.9),g.g.rotation.set(g.rx*.12*m,0,g.rz*.12*m),!0});for(let g=0;g<2;g++)be.dv+=(-be.dip*70-be.dv*7)*e/2,be.dip+=be.dv*e/2;wl||(mt.position.y=Math.sin(n*.7)*.022+Math.max(-.16,be.dip)),wl||mt.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),rd&&++rS%3===0&&(xu.needsUpdate=!0,rd=!1),TS(n,e),uS&&(M1.opacity=.42+.16*Math.sin(n*3)),on.on.value=n-D1<4?1:0,ji.near=s||a,ed(),sn.shadowMap.needsUpdate=++RS%xd[Oi].ev===0,Ni&&qg(ad,mn.intensity,Ut.environmentIntensity/nS[ad]),sn.info.render.frame++,sn.render(Ut,nn),be.pip&&LS(be.pip),PS(e)}var B5=new ll,z5=new li(new P(0,1,0),0),O5=new P;var z1=!1;addEventListener("pagehide",()=>{z1=!0,p1.forceContextLoss()});d1.addEventListener("webglcontextlost",n=>{n.preventDefault(),!z1&&setTimeout(()=>location.reload(),400)});var wl=null,k5=new Q;async function O1(n=[],e=()=>{}){let t=()=>new Promise(a=>setTimeout(a,12));await _u;let i=0;for(let a of tu)sn.initTexture(a),e(++i/tu.length*.5),await t();let s=new Xe,r=new Rt(.01,.01,.01);s.position.y=-30;for(let a of[_S,MS,wS,new pt({transparent:!0,depthWrite:!1,toneMapped:!1,side:Dt}),v1,M1,uu,ld(1),ld(2),...SS,...n]){let c=new ct(r,a),l=new $i(r,a,1);c.castShadow=l.castShadow=!a.transparent,s.add(c,l)}s.add(new Js(yS),new Js(new vs({map:w1,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new ct(r,new pt({side:Dt,transparent:!0,depthWrite:!1,toneMapped:!1})),new ct(r,new pt({transparent:!0,depthWrite:!1,toneMapped:!1}))),Ut.add(s),DS(),Mt.visible=!0;let o=be.mode;B1();for(let a of["aim",o])be.mode=a,ji.near=a!=="aim",ed();e(.55);try{await Promise.race([sn.compileAsync(Ut,nn),new Promise(a=>setTimeout(a,5e3))])}catch{}e(.8),await t(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])be.mode=a,Su(performance.now()/1e3,0),e(a==="aim"?.9:1),await t();Ut.remove(s),Mt.visible=!1,be.mode=o,be.shake=0,await IS()}function DS(){Mt||(Mt=A1()),Mt.visible=!1}var US=n=>{try{return localStorage.getItem(n)}catch{return null}};var k1={dirty:!1,clean:US("lf-clean")==="1"};var Rs=13,Cu=90,vd=6.8,NS=20,{sin:ln,cos:Au,PI:Vr,min:jo,max:Md,random:ki}=Math,an=(n,e,t)=>{let i=jo(1,Md(0,(t-n)/(e-n)));return i*i*(3-2*i)},Tu=(n,e,t)=>t>n&&t<e?ln((t-n)/(e-n)*Vr):0,ts=()=>ki()-.5,Cs=(n,e)=>{let t=n.attributes.position,i=new Float32Array(t.count*3),s=new Q;for(let r=0;r<t.count;r++)e(s,t.getX(r),t.getY(r),t.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new ut(i,3)),n},Eu=n=>kt(n.map(e=>e.index?e.toNonIndexed():e)),kn=null;function FS(n){let e=i=>{let s=[];for(let r of[-1,1])for(let o of i(r))o.rotateY(r*n),o.translate(r*ln(n)*.181,0,.03+Au(n)*.181),s.push(o);return Eu(s)},t=(i,s)=>Cs(new le(i,26,20).scale(1,1,.5),s);return{mat:new Ge({vertexColors:!0,roughness:.28}),dull:new Ge({vertexColors:!0,roughness:.75}),glow:new pt({color:"#7dffb0",toneMapped:!1}),ice:new Ge({color:"#bfeeff",roughness:.08,emissive:"#4fb8e8",emissiveIntensity:.25}),red:e(i=>[t(.059,(s,r,o)=>{let a=Math.hypot(r,o+.015),c=Math.abs(ln(Math.atan2(o,r)*4.5+i))<.22&&a>.022;s.set(c?"#c40d08":"#ff9d92").lerp(new Q("#d8100a"),jo(1,Md(0,(Math.hypot(r,o)-.03)/.02))),a<.021&&s.set("#120a0a")}),Cs(new le(.006,8,6).translate(-.007,-.009,.0292),s=>s.set("#fff"))]),lid:e(i=>[Cs(new le(.064,26,14,0,Vr*2,0,Vr*.47).scale(1,1,.56).rotateX(.16).rotateZ(i*-.2).translate(0,.005,0),s=>s.set("#ffffff"))]),cross:e(i=>[t(.053,s=>s.set("#f6fbff")),Cs(new le(.0165,14,10).scale(1,1,.5).translate(-i*.021,-.006,.0225),s=>s.set("#0c0a0c"))]),vape:Eu([Cs(new Bt(.105,.19,.062,3,.022),(i,s,r)=>i.set("#ff4fa0").lerp(new Q("#32d6ff"),jo(1,Md(0,.5+r*5)))),Cs(new Kt(.02,.055,4,12).rotateX(.5).translate(0,.125,-.022),i=>i.set("#20242c"))]),led:new le(.017,12,10).translate(0,-.045,.034),cup:Eu([Cs(new he(.17,.115,.36,28),(i,s,r)=>i.set(Math.abs((r+.18)%.12)<.05?"#ff5a4a":"#fff8ee")),Cs(new le(.158,26,14,0,Vr*2,0,Vr/2).scale(1,.75,1).translate(0,.18,0),(i,s,r,o)=>i.set(ln(s*60)*ln(o*60)>.2?"#8ae6ff":"#2fb5ff")),Cs(new he(.017,.017,.42,10).rotateX(-.3).translate(0,.33,-.02),i=>i.set("#ffd83d"))]),icicles:Eu([[-.03,.09,.3],[.025,.12,.33],[0,.075,.37]].map(([i,s,r])=>new vt(.0125,s,8).rotateX(Vr).translate(i,.105-s/2,r)))}}function G1(n,e,t){if(n===Rs){let a=an(.45,.95,t)*(1-an(3.85,4.3,t)),c=an(1,2.3,t)*(1-an(2.75,3,t)),l=t>2.75&&t<3.75?Math.abs(ln((t-2.75)*9.4))*(1-(t-2.75)*.7):0,h=an(3.8,4.5,t);e.hy=1.05*(Tu(.02,.3,t)-Tu(.28,.6,t))+.62*h*an(4.5,5,t)*(1-an(6.1,6.5,t)),e.fr=.1+(.1-.6)*a+.35*l,e.swing=-2.05*a,e.hx=-.34*c+.55*l+.16*h,e.sq=.17*c-.2*l,e.pitch=-.13*c+.34*l-.1*h,e.x=t>2.25&&t<2.8?.018*ln(t*85):.05*h*ln(t*1.5),e.eye=t<.6?1.15:1+.45*c,e.puff=c,e.roll=.13*h*ln((t-3.8)*1.7),e.hz=.2*h*ln((t-3.8)*1.7+.8);let d=an(4.4,4.95,t)*(1-an(6.1,6.5,t));return e.fl=.1+.05*d,e.swingL=-1.75*d+.1*d*ln(t*5),e}let i=an(0,.45,t)*(1-an(2.45,2.75,t)),s=an(.5,2.1,t)*(1-an(2.3,2.5,t)),r=an(2.6,2.75,t)*(1-an(5.1,5.4,t)),o=an(5.3,5.6,t);return e.fl=e.fr=.1-.35*i-.55*r+1.3*Tu(5.35,6.2,t),e.swing=e.swingL=-1.35*i-2.55*r,e.hx=-.1*s+.3*r,e.sq=.12*s-.12*r,e.puff=.7*s,e.x=.045*ln(t*62)*r,e.y=.13*Math.abs(ln(t*13))*r+.3*Tu(5.35,5.75,t),e.yaw=.9*ln((t-2.7)*3.1)*r,e.roll=.15*ln(t*8)*r,e.eye=1+.4*an(2.3,2.5,t),e.smile=o>.5||s>.3&&t<1.9,e}var BS=new Q("#e9e4f6"),_d=new Q("#f6f7fb"),zS=new Q("#9fe8ff"),bd=[];for(let n=0;n<26;n++){let e=n/26*Vr*2;bd.push([Au(e)*.5-.1,ln(e)*.29])}for(let n=0;n<6;n++)bd.push([.4+n*.07,.07+n*.045],[.4+n*.07,-.07-n*.045],[.78,-.27+n*.105]);function V1(n,e,t,i,s,r){let o=n.p;if(e<0&&!(n.buzz>0)){if(o.hot){for(let u in o.hot)o.hot[u].visible=!1;o.eye.visible||=!o.ko.visible&&!o.happy.visible}o.spec&&(o.slip=0,o.spec.position.set(0,0,0),o.spec.rotation.x=0),n.buzz=0;return}kn||=FS(i);let a=o.hot||=(()=>{let u=(g,m,x,f=0)=>{let _=gi(g,m,{cast:!0});return _.position.y=f,_.visible=!1,x.add(_),_};return{red:u(kn.red,kn.dull,o.head,s),lid:u(kn.lid,new Ge({color:r||"#3a3f47",roughness:.8}),o.head,s),cross:u(kn.cross,kn.mat,o.head,s),ice:u(kn.icicles,kn.ice,o.head),vape:u(kn.vape,kn.mat,o.tilt),led:u(kn.led,kn.glow,o.tilt),cup:u(kn.cup,kn.mat,o.tilt)}})(),c=e>=0?n.mood===Rs:n.buzzK===Rs;e<0?n.buzz-=t:e>(c?3.3:2.6)?(n.buzz=NS,n.buzzK=n.mood):e<.3&&(n.buzz=0);let l=n.buzz>0,h=o.ko.visible,d=!c&&e>2.6&&e<5.2;if(a.red.visible=a.lid.visible=l&&c&&!h,o.spec&&(o.slip=(o.slip||0)+((a.red.visible?1:0)-(o.slip||0))*jo(1,t*5),o.spec.position.set(0,-.085*o.slip,.075*o.slip),o.spec.rotation.x=.16*o.slip),a.cross.visible=d&&!h,a.ice.visible=l&&!c,(a.red.visible||a.cross.visible)&&(o.eye.visible=o.happy.visible=!1),a.red.visible&&(a.red.scale.y=ln(n.buzz*.9)>.93?.3:1),a.cross.visible&&a.cross.scale.setScalar(1+.03*ln(e*40)),a.vape.visible=a.led.visible=a.cup.visible=!1,e<0)return;let p=(u,g)=>{let m=o.g.rotation.y;return[n.x+ln(m)*g,n.y+u,n.z+Au(m)*g,ln(m),Au(m)]};if(c){let u=an(.4,.95,e)*(1-an(3.85,4.3,e));if(u>.02&&(a.vape.visible=!0,a.vape.position.set(.1-.06*u,.5+.56*u,.4+.17*u),a.vape.rotation.set(.12*u,0,.5*(1-u)),a.vape.scale.setScalar(.5+.5*jo(1,u*2)),a.led.visible=e>1&&e<2.4,a.led.position.copy(a.vape.position),a.led.scale.setScalar(1+.35*ln(e*24))),e>2.78&&e<3.7){let[g,m,x,f,_]=p(1.18,.5);for(let y=ki()<t*150?3:1;y--;){let M=1.1+ki()*2.2;Et(g+ts()*.1,m,x+ts()*.1,f*M+ts()*1.7,.3+ki()*.9,_*M+ts()*1.7,.42+ki()*.5,1.7+ki()*1.1,ki()<.4?BS:_d,-.35)}}if(e>3.72&&!n.fishy){n.fishy=1;let[g,m,x,f,_]=p(1.3,.62);for(let[y,M]of bd)Et(g+_*y*.3,m+M*.3,x-f*y*.3,f*.32+_*y*.34,.24+M*.34,_*.32-f*y*.34,.15,2.9,_d,0)}if(e>4&&ki()<t*5){let[g,m,x]=p(1.75,.1);Et(g,m,x,ts()*.2,.35,ts()*.2,.2,1.5,_d,-.1)}e<1&&(n.fishy=0)}else{let u=an(0,.45,e)*(1-an(2.5,2.8,e));if(u>.02&&(a.cup.visible=!0,a.cup.position.set(0,.42+.33*u,.5+.05*u),a.cup.scale.setScalar(jo(1,u*1.6))),d&&ki()<t*34){let[g,m,x]=p(1.5,0);Et(g+ts()*.5,m,x+ts()*.5,ts()*1.6,.9+ki(),ts()*1.6,.13+ki()*.12,.8,zS,2)}}}var Ie=Math.PI,Qo=(n,e,t)=>new P(n,e,t),xi=(n,e,t)=>(t=Math.min(1,Math.max(0,(t-n)/(e-n))),t*t*(3-2*t));function at(n,e){let t=n.attributes.position,i=Qo(0,0,0);for(let s=0;s<t.count;s++)i.fromBufferAttribute(t,s),e(i),t.setXYZ(s,i.x,i.y,i.z);return n.computeVertexNormals(),n}function An(n){let e=[],t=new Q,i=(a,c,l=0,h=0,d=0)=>{a.index||a.setIndex([...Array(a.attributes.position.count).keys()]),a.translate(l,h,d);let p=a.attributes.position,u=new Float32Array(p.count*3);for(let g=0;g<p.count;g++)typeof c=="function"?c(t,p.getX(g),p.getY(g),p.getZ(g)):t.set(c),t.toArray(u,g*3);a.setAttribute("color",new ut(u,3));for(let g in a.attributes)["position","normal","uv","color"].includes(g)||a.deleteAttribute(g);e.push(a)},s=new Q(pi[n]),r=new Q("#f4f1ea"),o=(a,c)=>s.clone().lerp(new Q(a),c);return{parts:e,add:i,M:s,W:r,mix:o,deep:o("#05070c",.45),light:o("#ffffff",.4),gold:"#d9a336",ball:(a,c=20,l=14)=>new le(a,c,l),dome:(a,c,l=32,h=18)=>new le(a,l,h,0,2*Ie,0,Ie/2).scale(1,c,1),tor:(a,c,l=40)=>new Ue(a,c,12,l).rotateX(Ie/2),tube:(a,c,l=c,h=24,d=9)=>{let p=new jn(a.map(m=>Qo(...m))),u=new Ar(p,h,1,d),g=u.attributes.position;for(let m=0;m<=h;m++){let x=p.getPointAt(m/h),f=c+(l-c)*(m/h);for(let _=0;_<=d;_++){let y=m*(d+1)+_;g.setXYZ(y,x.x+(g.getX(y)-x.x)*f,x.y+(g.getY(y)-x.y)*f,x.z+(g.getZ(y)-x.z)*f)}}return u},fuzz:(a,c=1,l=1,h=1)=>at(new le(a,26,20),d=>{let p=d.x/a,u=d.y/a,g=d.z/a,m=1+.07*Math.sin(p*13+1)*Math.sin(u*14)*Math.sin(g*12+2)+.05*Math.sin(p*25+g*21+u*17);d.set(d.x*m*c,d.y*m*l,d.z*m*h)}),done:()=>kt(e)}}var H1=["cone","trapper","frog","freeze","pan","igloo","antlers","octo","knight","space"],W1=["trapper","frog"];function X1(n,e){let{add:t,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,dome:h,tor:d,tube:p,fuzz:u,done:g}=An(e),m=.03;if(n==="cone"&&(t(new Bt(.42,.034,.42,3,.015),r("#14161a",.75),0,.29,m),t(new he(.028,.165,.44,34,40),(f,_,y)=>f.copy(y>.42&&y<.5||y>.58&&y<.63?s:i),0,.52,m),t(d(.026,.008,24),o,0,.74,m)),n==="trapper"){let f=r("#5a3a22",.35);t(h(.205,.92),f,0,.245,m),t(at(u(.1,1.9,.62,.42),_=>{let y=_.x/.205,M=.2+_.z;_.x=Math.sin(y)*M,_.z=Math.cos(y)*M}),s,0,.292,m);for(let _ of[-1,1])t(u(.1,.42,1.55,.95),s,_*.206,.14,m-.035),t(l(.09).scale(.4,1.5,.85),f,_*.226,.16,m-.035),t(p([[_*.225,.02,m-.03],[_*.235,-.06,m],[_*.21,-.13,m+.02]],.008),f);t(u(.1,1.7,1,.5),s,0,.2,m-.175)}if(n==="frog"){t(h(.212,.98),i,0,.235,m),t(d(.203,.024),o,0,.24,m);for(let _ of[-1,1])t(l(.07),i,_*.105,.43,m+.055),t(l(.053),s,_*.112,.442,m+.09),t(l(.03),"#101317",_*.115,.446,m+.121),t(l(.011),"#ffffff",_*.108,.46,m+.146),t(l(.026).scale(1,.65,.5),"#ff8fa3",_*.135,.312,m+.152);let f=[];for(let _=0;_<=8;_++){let y=-.55+_/8*1.1,M=.335+.03*(y/.55)**2,v=.212*Math.sqrt(1-((M-.235)/.208)**2)+.004;f.push([Math.sin(y)*v,M,m+Math.cos(y)*v])}t(p(f,.009),"#12241a")}if(n==="freeze"){t(at(new le(.215,48,26,0,2*Ie,0,Ie*.55),_=>{let y=Math.atan2(_.z,_.x),M=Math.max(0,.1-_.y)/.1;_.y-=M*(.03*Math.sin(y*5)+.018*Math.sin(y*9+1));let v=1+.02*Math.sin(_.y*40+y*3);_.x*=v,_.z*=v}),(_,y,M)=>_.copy(i).lerp(s,.25),0,.265,m),t(d(.142,.017),"#b8792f",0,.475,m),t(at(new vt(.15,.4,72,46),_=>{}),(_,y,M,v)=>{let S=Math.atan2(v-m,y)/(2*Ie),T=Math.abs(((S*12+M*11)%1+1)%1-.5),A=Math.abs(((S*12-M*11)%1+1)%1-.5);_.set("#e0a65a").lerp(new Q("#9c5f22"),Math.max(xi(.38,.47,T),xi(.38,.47,A)))},0,.675,m);let f=["#ffd23f","#ff5fa2","#4fd1ff","#ffffff","#7be05a"];for(let _=0;_<26;_++){let y=_*2.4,M=.05+_*7%26/26*.1,v=Math.sqrt(.215**2-M*M)+.003;Math.sin(y)>.2&&M<.07||t(new Kt(.0065,.022,3,6).rotateZ(_),f[_%5],Math.cos(y)*v,.265+M,m+Math.sin(y)*v)}}if(n==="pan"){let f=r("#1b1e23",.55);t(new he(.25,.215,.022,44),f,0,.335,m),t(new he(.275,.245,.06,44,1,!0),i,0,.362,m),t(d(.275,.011,48),i,0,.392,m),t(new he(.268,.238,.056,44,1,!0).scale(-1,1,1),f,0,.363,m),t(new Bt(.055,.028,.34,3,.013).rotateX(.16),f,0,.405,m-.405),t(at(new le(.2,60,16),_=>{let y=Math.atan2(_.z,_.x),M=1+.1*Math.sin(y*3+.6)+.06*Math.sin(y*5+2);_.set(_.x*M,_.y*.13,_.z*M)}),"#fffdf6",0,.368,m),t(l(.082,28,18).scale(1,.72,1),"#ffb515",.015,.393,m+.015),t(l(.017).scale(1.4,.5,1),"#fff3c4",-.012,.442,m+.045);for(let _=0;_<9;_++)t(l(.0055,6,5),"#2a2420",Math.cos(_*2.4)*(.1+.008*_),.392,m+Math.sin(_*2.4)*(.1+.006*_))}if(n==="igloo"){let f=new Q("#86b4cf"),_=new Q("#f2f9fd");t(h(.225,1.02,150,60),(y,M,v,S)=>{let T=(v-.265)/.23,A=T*4.6,b=Math.atan2(S-m,M)/(2*Ie)+.5,w=[15,14,12,9,5][Math.min(4,Math.floor(A))],E=b*w+Math.floor(A)%2*.5,L=Math.min(Math.abs(A-Math.round(A))*1,Math.abs(E-Math.round(E))*1);y.copy(_).lerp(f,1-xi(.03,.1,L))},0,.265,m),t(new he(.088,.088,.12,28,1,!1,-Ie/2,Ie).rotateX(-Ie/2).scale(1,1.15,1),_,0,.27,m+.22),t(new Ue(.082,.017,10,26,Ie).scale(1,1.15,1),f,0,.27,m+.28),t(new Sr(.068,24,0,Ie).scale(1,1.15,1),"#0d2334",0,.272,m+.2825),t(new he(.007,.007,.2,8),"#7b5a3a",0,.58,m),t(at(new Rt(.16,.095,.007,12,4,1),y=>{y.z+=.014*Math.sin((y.x+.08)*40),y.y*=1-.25*(y.x+.08)/.16}),i,.085,.63,m)}if(n==="antlers"){t(new Ue(.2,.02,10,40,Ie).scale(1,1,1.6),i,0,.2,m);let f=["#ff4b4b","#ffd23f","#4fd1ff","#6fe07a"],_=0;for(let y of[-1,1]){let M=[[y*.1,.345,m],[y*.2,.52,m-.02],[y*.33,.62,m],[y*.38,.78,m+.03]];t(p(M,.026,.012,26),"#8a5b34"),t(p([[y*.185,.5,m-.015],[y*.16,.6,m+.01],[y*.17,.68,m+.03]],.019,.009,14),"#8a5b34"),t(p([[y*.32,.615,m],[y*.41,.63,m+.02],[y*.47,.69,m+.03]],.017,.009,14),"#8a5b34"),t(p([[y*.355,.69,m+.01],[y*.3,.75,m+.02],[y*.285,.81,m+.03]],.014,.008,12),"#8a5b34"),t(l(.035).scale(1,.6,1),i,y*.103,.375,m);let v=new jn(M.map(T=>Qo(...T))),S=[];for(let T=0;T<=40;T++){let A=v.getPointAt(T/40),b=T*.75,w=.028-T*3e-4;S.push([A.x+Math.cos(b)*w,A.y+Math.sin(b)*w*.5,A.z+Math.sin(b)*w]),T%7===3&&t(l(.0205,12,10).scale(1,1.3,1),f[_++%4],A.x+Math.cos(b)*.03,A.y-.012,A.z+.036)}t(p(S,.0045,.0045,110,5),"#1d5a35")}}if(n==="octo"){t(at(l(.165,34,26),f=>{f.y*=f.y>0?1.18:.8;let _=1-.12*xi(.02,-.12,f.y);f.x*=_,f.z*=_}),(f,_,y,M)=>f.copy(i).lerp(a,.5*xi(.5,.62,y)),0,.46,m);for(let f=0;f<8;f++){let _=(f+.5)/8*2*Ie,y=Math.cos(_),M=Math.sin(_),v=M>.3?.07:0,S=f%2?.25:-.25,T=(A,b,w=0)=>[Math.cos(_+w)*A,b,m+Math.sin(_+w)*A];t(p([T(.07,.38),T(.17,.365),T(.225,.29+v*.7),T(.262,.215+v,S*.5),T(.315,.2+v,S),T(.335,.25+v,S*1.3),T(.3,.268+v,S*1.4)],.042,.013,30,10),i);for(let A=0;A<4;A++)t(l(.013-A*.0015,8,6),a,...T(.235+A*.026,.245+v-A*.012+(A>2?.012:0),S*A*.25))}for(let f of[-1,1])t(l(.044),s,f*.064,.46,m+.128),t(l(.023),"#101317",f*.066,.457,m+.156),t(l(.008,8,6),"#ffffff",f*.06,.468,m+.176);t(new Ue(.017,.007,8,18),o,0,.405,m+.143)}if(n==="knight"){let f=r("#a9b2bb",.82),_=r("#3c444c",.8);t(h(.222,1.02,40,22),f,0,.235,m),t(d(.219,.017),c,0,.24,m),t(at(new le(.226,26,14,Ie*.72,Ie*1.56-Ie*0,Ie*.5,Ie*.26),M=>{}).rotateY(Ie*0),f,0,.245,m);let y=new le(.238,40,14,Ie*.12,Ie*.76,Ie*.36,Ie*.2);y.rotateX(-.72),t(y,_,0,.255,m);for(let M=-3;M<=3;M++){let v=M*.2;t(new Kt(.006,.035,3,6).rotateX(-.95),"#0d1013",Math.sin(v)*.232,.41-Math.abs(M)*.006,m+Math.cos(v)*.182)}for(let M of[-1,1])t(new he(.027,.027,.025,18).rotateZ(Ie/2),c,M*.226,.27,m+.01);for(let M=0;M<11;M++){let v=M/10,S=1.35+v*2.1,T=.17+.05*Math.sin(v*Ie);t(u(.066*(1-.45*v),.62,1,1),M%2?i:r("#fff",.14),0,.42+Math.sin(S)*T-.02*v,m-.1+Math.cos(S)*T*1.35)}t(new he(.018,.026,.06,12),c,0,.475,m-.04)}if(n==="space"){t(d(.232,.036,48).scale(1,.9,1),i,0,0,.03),t(d(.24,.016,48),"#dfe5ea",0,.035,.03);for(let f=0;f<8;f++)t(l(.013,8,6),"#8b949c",Math.cos(f*.785+.4)*.268,0,.03+Math.sin(f*.785+.4)*.268);for(let f of[-1,1])t(new he(.055,.062,.05,24).rotateZ(Ie/2),i,f*.34,.2,.05),t(new he(.034,.034,.02,20).rotateZ(Ie/2),"#dfe5ea",f*.37,.2,.05);t(p([[.37,.22,.05],[.395,.36,.04],[.4,.5,.03]],.007),"#8b949c"),t(l(.026),"#ff4b3a",.4,.515,.03)}let x=g();return n==="pan"&&x.translate(0,-.34,-0).rotateX(.5).translate(0,.405,0),n!=="space"&&x.translate(0,-.24,0).rotateX(-.13).translate(0,.24+({cone:.045,trapper:.045,frog:.045,freeze:.02,pan:.03,igloo:.02,antlers:0,octo:0,knight:.035}[n]||0),-.008),x}var q1=()=>new le(.335,40,28).scale(1,.98,1.02).translate(0,.21,.055),Y1=["tache","carrot","goggles","monocle"];function Z1(n,e){let{add:t,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,tor:h,tube:d,done:p}=An(e);if(n==="tache"){let u=r("#1d120b",.72);for(let g of[-1,1])for(let m=0;m<5;m++){let x=(m-2)*.011;t(d([[g*.008,.098+x*.7,.236],[g*.07,.088+x,.25],[g*.135,.066+x*.7,.222],[g*.19,.085+x*.3,.18],[g*.2,.128,.17],[g*.172,.14,.186]],.0185,.0055,26,8),u)}}if(n==="carrot"&&t(at(new vt(.056,.4,26,40).rotateX(Ie/2),u=>{let g=(u.z+.2)/.4,m=1+.05*Math.sin(g*60)*(1-g);u.x*=m,u.y=u.y*m+.035*g*g,u.x+=.012*Math.sin(g*4)}),(u,g,m,x)=>u.set("#ff7f1e").lerp(new Q("#c94f08"),Math.max(0,Math.sin((x-.17)*150))**8*.7),0,.142,.385),n==="goggles"){t(((m,x)=>at(m,f=>{let _=1+x*(1-(f.y/.065)**2);f.x*=_,f.z*=_}))(((m,x,f)=>new he(m,m,x,40,6,!0,-f,2*f))(.232,.118,1.2),.05),(m,x,f,_)=>m.set("#ff6a2b").lerp(new Q("#7a3bff"),xi(.15,.26,f)).lerp(new Q("#ffd36b"),.65*xi(.03,0,Math.abs(x+.09-(f-.2)*.8))),0,.205,.03);for(let m of[-.062,.062])t(new Ue(.236,.016,10,44,2.44).rotateX(Ie/2).rotateY(-(Ie/2-1.22)-0),i,0,.205+m,.03);for(let m of[-1,1])t(new Kt(.018,.11,4,10),i,m*.222,.205,.03+.085);t(new he(.221,.221,.06,40,1,!0,1.15,2*Ie-2.3),o,0,.205,.03),t(new he(.2225,.2225,.016,40,1,!0,1.15,2*Ie-2.3),s,0,.205,.03)}if(n==="monocle"){let g=f=>f.rotateY(.68).translate(.13,.19,.192);t(g(new Ue(.068,.012,12,40)),c),t(g(new Ue(.058,.004,8,40).translate(0,0,.004)),i),t(l(.014),c,.185,.137,.15);let m=[];for(let f=0;f<=12;f++){let _=f/12;m.push([.185+.035*Math.sin(_*Ie),.137-.2*_-.07*Math.sin(_*Ie),.155+.02*_])}let x=new jn(m.map(f=>Qo(...f)));for(let f=0;f<30;f++){let _=x.getPointAt(f/29);t(new Ue(.0095,.0035,6,10).rotateY(f%2?1.57:0),c,_.x,_.y,_.z)}}return p()}var $1=["bowtie","medal","lei"];function J1(n,e,t){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,tor:d,tube:p,done:u}=An(e);if(n==="bowtie"){i(d(.222,.04,44).scale(1,1.25,1),r,0,1.03,0);let g=t(.99)+.045;for(let m of[-1,1])i(at(h(.1,26,18),x=>{let f=m*x.x/.1,_=.42+.58*xi(-1,.75,f);x.x*=1.05,x.y*=.95*_,x.z*=.4*_,x.z+=.008*Math.sin(x.y*95)*xi(.6,-.6,f)}),(x,f,_)=>x.copy(Math.hypot((f*24%1+1)%1-.5,(_*24%1+1)%1-.5)<.24?r:s),m*.105,1,g);i(h(.038).scale(.9,1.1,.8),a,0,1,g+.018)}if(n==="medal"){i(d(.222,.034,44).scale(1,1.35,1),s,0,1.035,0);for(let _ of[-1,1]){let y=new Rt(.058,1,.012,2,14,1);i(at(y,M=>{let v=.5-M.y,S=1.04-v*(1.04-.7),T=M.x;M.set(_*.17*(1-v)+T,S,t(S)*Math.cos(Math.min(1,.2*(1-v)/.3))+.02+M.z-.03*(1-v))}),(M,v,S)=>{let T=Math.abs(v-_*.17*(1-(1.04-S)/.3400000000000001));M.copy(T<.013?r:s)})}let m=t(.62)+.035,x=-.05;((_,y,M,v)=>i(new he(_,_,y,44).rotateX(Ie/2+x),M,0,.62,m+v))(.115,.03,l,0),i(new Ue(.108,.014,10,44).rotateX(x),"#f0c35a",0,.62,m+.014),i(h(.055,22,14).scale(1.05,.62,.32),"#fff0b8",-.015,.62,m+.02),i(new vt(.036,.05,4).rotateZ(Ie/2).scale(1,1,.35),"#fff0b8",.052,.62,m+.02),i(h(.007,8,6),"#6b4708",-.045,.628,m+.036),i(d(.02,.007,18).rotateX(Ie/2),l,0,.742,m-.005)}if(n==="lei"){let g=[s,r,c,o("#ffd23f",.75)],m=15;for(let x=0;x<2;x++)for(let f=0;f<m;f++){let _=(f+x*.5)/m*2*Ie,y=.235+x*.035,M=.055*Math.max(0,Math.sin(_))+x*.055,v=g[(f+x*2)%4],S=[],T=Math.cos(_)*y,A=Math.sin(_)*y,b=new Ai().setFromUnitVectors(Qo(0,0,1),Qo(Math.cos(_),.3-x*.45,Math.sin(_)).normalize());for(let w=0;w<5;w++){let E=w/5*2*Ie+f,L=h(.031,10,8).scale(1,.72,.4).translate(.03,0,0).rotateZ(E).applyQuaternion(b);i(L,v,T,1.065-M,A)}i(h(.014,8,6).translate(0,0,.012).applyQuaternion(b),"#ffc531",T,1.065-M,A)}}return u()}var K1=["stripe","dots","check","zig","candy","race","fair","leo"],j1=["stripe","check","zig","fair","leo"];function Q1(n,e,t,i){let{add:s,M:r,W:o,mix:a,deep:c,light:l,ball:h,tor:d,tube:p,fuzz:u,done:g}=An(e),m=(f,_,y,M,v,S,T={})=>{let A=at(new Rt(1,1,1,8,40,1),b=>{let w=.5-b.y,E=y+(M-y)*w,L=b.x*v*(1+(T.flare||0)*w),F=f+(_-f)*w+L,z=i(E);b.set(F,E,t(E)-z+Math.sqrt(Math.max(.001,z*z-F*F))+.03+b.z*(T.thick||.034)+(T.off||0)+.006*Math.sin(w*11+F*9))});s(A,S)},x=(f,_,y,M,v,S=.085)=>{for(let T=0;T<M;T++){let A=f+((T+.5)/M-.5)*y,b=i(_);s(new he(.0085,.011,S,6),v,A,_-S/2+.008,t(_)-b+Math.sqrt(Math.max(.001,b*b-A*A))+.03)}};if(n==="stripe"){let f=(_,y)=>Math.floor((_-.02)/.105)%2?o:r;s(at(new Ue(.215,.05,14,72).rotateX(Ie/2),_=>{_.y=_.y*1.7-.03*Math.max(0,_.z/.2)}),(_,y,M,v)=>_.copy(Math.sin(Math.atan2(v,y)*7)>0?r:o),0,1.045,0);for(let _ of[-1,1]){let y=_>0?.42:.36;m(_*.125,_*.15,1.05,y,.165,(M,v,S)=>M.copy(f(S)),{thick:.036}),x(_*.15,y,.16,8,o)}}if(n==="dots"){let f=(y,M,v)=>{let S=v/.066,T=M/.076+(Math.floor(S)&1)*.5;y.copy(Math.hypot(T-Math.floor(T)-.5,(S-Math.floor(S)-.5)*.87)<.27?o:r)};s(at(new Ue(.222,.036,14,60).rotateX(Ie/2),y=>{let M=Math.atan2(y.z,y.x);y.y=y.y*1.5+.007*Math.sin(M*9)}),r,0,1.035,0);let _=at(new hn(2,1,60,56),y=>{let M=.5-y.y,v=1.045-.4*M-.035*(1-M)*(1-y.x*y.x),S=y.x*1.25*Math.pow(1-M,.8),T=Math.max(.24,i(v));y.set(Math.sin(S)*T,v,t(v)-i(v)+Math.cos(S)*T+.034+.011*Math.sin(S*9)*(1-M)+.02*M)});s(_,f),s(at(_.clone(),y=>{y.z-=.012}).scale(1,1,1),c),s(h(.045).scale(1.1,.9,.8),r,0,1.03,-.25);for(let y of[-1,1])s(at(new vt(.06,.2,14,6),M=>{M.z*=.3}).rotateZ(y*.75),r,y*.075,.95,-.29)}if(n==="check"){let f=a("#0a0c12",.62),_=a("#f7f0df",.72),y=v=>(S,T,A,b)=>{let w=(Math.atan2(b,T)/(2*Ie)*13+20)%1,E=(A*9.5+20)%1,L=w<.42?1:0,F=E<.42?1:0;S.copy(L&&F?f:L||F?a("#0a0c12",.3):r),(Math.abs(w-.71)<.045||Math.abs(E-.71)<.05)&&S.copy(_)},M=(v,S,T,A,b)=>s(at(new Ue(v,S,26,150).rotateX(Ie/2),w=>{let E=Math.atan2(w.z,w.x),L=1+.035*Math.sin(E*5+A*40)+.02*Math.sin(E*11);w.x*=L,w.z*=L,w.y=w.y*1.12+A*w.x-b*Math.max(0,Math.sin(E))}),y(v),0,T,.012);M(.222,.068,1.095,.1,0),M(.272,.076,1,-.09,.05)}if(n==="zig"){let f=A=>.83-.25*Math.pow(Math.abs(Math.sin(A)),2.2),_=(A,b)=>{let E=1.075+(f(A)-1.075)*b,L=Math.max(.205+.03*b,i(E)*1.02+.05+.012*Math.sin(A*11)*b);return[Math.cos(A)*L,E,Math.sin(A)*L+(Math.sin(A)>0?t(E)-i(E):0)*Math.abs(Math.sin(A))]},v=new hn(1,1,132,40),S=[];at(v,A=>{let b=-(A.x+.5)*2*Ie,w=.5-A.y,E=_(b,w);S.push([b,w]),A.set(...E)});let T=0;s(v,A=>{let[b,w]=S[T++],E=w*5.2+.42*Math.abs((b/(2*Ie)*18%1+1)%1-.5)*2;A.copy([r,o,r,c,r,o,l][Math.floor(E+.2)%7])}),s(d(.21,.034).scale(1,1.3,1),c,0,1.075,0);for(let A=0;A<76;A++){let b=A/76*2*Ie,w=_(b,1);s(new he(.007,.0095,.062,5),A%2?o:r,w[0],w[1]-.026,w[2])}}if(n==="candy"){let _=y=>{let M=[];for(let v=0;v<=160;v++){let S=v/160*2*Ie,T=S*7+y*Ie,A=.232+.031*Math.cos(T);M.push([Math.cos(S)*A,1.04+.036*Math.sin(T)-.045*Math.max(0,Math.sin(S)),Math.sin(S)*A])}return M};s(p(_(0),.039,.039,220,10),r),s(p(_(1),.039,.039,220,10),"#fbf8f1");for(let y of[-1,1]){let v=t(.74)+.045,S=[],T=y*.085;S.push([T+y*.012,.56,v+.012],[T,.7,v],[T,.82,v-.02]);for(let E=1;E<=7;E++){let L=E/7*Ie;S.push([T+y*.062*(1-Math.cos(L)),.83+.07*Math.sin(L)-(E===7?.02:0),v-.028])}let A=p(S,.029,.029,90,12),b=[];for(let E=0;E<=90;E++)for(let L=0;L<=12;L++)b.push((E/90*8+L/12)%1<.5?1:0);let w=0;s(A,E=>E.set(b[w++]?r:"#fbf8f1"));for(let[E,L]of[[S[0],0],[S[S.length-1],1]])s(h(.029,12,10),L?r:"#fbf8f1",...E);s(p([[T+y*.03,1,t(.98)+.03],[T+y*.05,.95,v-.02],[T+y*.06,.905,v-.03]],.008),c)}}if(n==="race"){s(at(new Ue(.218,.05,16,72).rotateX(Ie/2),f=>{let _=Math.atan2(f.z,f.x);f.y=f.y*1.25+.008*Math.sin(_*8)}),(f,_,y,M)=>f.copy(Math.abs(y-1.04)<.017?o:r),0,1.04,0),s(h(.066).scale(.85,1,1),c,.2,1.03,-.13);for(let[f,_,y,M]of[[.62,.1,.5,0],[.48,-.1,.66,2]]){let v=[],S=at(new Rt(1,1,1,60,24,1),A=>{let b=A.x+.5,w=A.y,E=.125+.085*b,L=.075*b*Math.sin(b*9+M);v.push([b,w]),A.set(.22+y*b*.75+L*.9+A.z*.022,1.03+_*b+w*E+L*.55,-.14-f*b*.9+A.z*.012)}),T=0;s(S,A=>{let[b,w]=v[T++];A.copy(b>.86?(Math.floor((b-.86)/.047)+Math.floor((w+.5)*4))%2?o:new Q("#15181d"):Math.abs(w)<.13?o:r)})}}if(n==="fair"){let f=(y,M)=>{let v=Math.abs(y-.5),S=Math.abs(M-.5),T=Math.max(v,S),A=Math.min(v,S);return T<.42&&(A<.055||Math.abs(v-S)<.06)||Math.abs(T+A-.36)<.05&&A>.07},_=[];for(let y=0;y<=34;y++){let M=y/34;_.push(new ee(.252+.062*Math.sin(M*Ie)+.062*(1-M)**2,.885+.285*M))}s(new Ks(_,200),(y,M,v,S)=>{let T=(v-.885)/.285,A=(Math.atan2(S,M)/(2*Ie)*9+9.75)%1,b=T<.1||T>.9;y.copy(b||T>.14&&T<.18||T>.82&&T<.86||T>.2&&T<.8&&f(A,(T-.2)/.6)?o:r)},0,0,.012),s(d(.256,.026,60),o,0,1.165,.012),s(d(.314,.026,60),o,0,.89,.012);for(let[y,M]of[[-1,.66],[1,.59]]){let v=t(M)+.06;s(p([[y*.03,.93,.33],[y*.05,.82,t(.82)+.04],[y*.075,M+.05,v]],.011),o),s(u(.072),y>0?o:r,y*.078,M,v+.012)}}if(n==="leo"){let f=a("#e8c48a",.45),_=new Q("#1d130d"),y=[];for(let b=0;b<72;b++)y.push([b*.7549%1*2*Ie,(b*.5698+.13)%1*2*Ie,b]);let M=(b,w)=>1+.045*Math.sin(b.x*95+w)*Math.sin(b.y*88)*Math.sin(b.z*97+1)+.04*Math.sin(b.x*51+b.y*63+b.z*47),v=(b,w,E)=>b.copy(w<.022?a("#5a3413",.6):w<.042&&Math.sin(E*2)>-.7?_:f),S=.275,T=.093,A=new Ue(S,T,40,190).rotateX(Ie/2);s(at(A,b=>{let w=M(b,0),E=Math.atan2(b.z,b.x),L=Math.cos(E)*S,F=Math.sin(E)*S;b.set(L+(b.x-L)*w,b.y*w*1.08-.06*Math.max(0,Math.sin(E)),F+(b.z-F)*w)}),(b,w,E,L)=>{let F=Math.atan2(L,w),z=Math.atan2(E-1.03+.06*Math.max(0,Math.sin(F)),Math.hypot(w,L)-S),O=9,V=0;for(let[Y,N,te]of y){let ie=F-Y,ae=z-N;ie-=2*Ie*Math.round(ie/(2*Ie)),ae-=2*Ie*Math.round(ae/(2*Ie));let _e=Math.hypot(ie*S,ae*T);_e<O&&(O=_e,V=Math.atan2(ae,ie)+te)}v(b,O,V)},0,1.03,0);for(let b of[-1,1]){let w=b>0?.43:.5,E=.96,L=at(new le(1,48,60),F=>{let z=E-w/2+F.y*w/2,O=M(F,b);F.set(b*.115+F.x*.093*O,z,t(Math.max(.3,z))+.012+F.z*.062*O)});s(L,(F,z,O)=>{let V=9,Y=0;for(let N=0;N<22;N++){let te=z-b*.115-((N*.7549+.2)%1-.5)*.19,ie=O-(E-w*((N*.5698+.1)%1)),ae=Math.hypot(te,ie);ae<V&&(V=ae,Y=Math.atan2(ie,te)+N)}v(F,V,Y),O<E-w+.075&&F.copy(_)})}s(new Ue(.036,.012,10,26),"#e0ac3c",0,.96,.372)}return g()}var ex=["surf","balloons","guitar","key","sushi","chick"],tx=[0,.64,-.36];function nx(n,e,t){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,dome:d,tor:p,tube:u,fuzz:g,done:m}=An(e),x=f=>{let _=new Ue(.24,.02,8,26,Ie*1.1).rotateY(Ie/2).rotateX(-.1);i(_,a,f*.2,.73,-.14)};if(n==="surf"){let f=at(h(1,40,60),_=>{let y=_.y,M=.205*Math.pow(Math.max(0,1-y*y),.08)*(1-.12*y);_.set(_.x*M,y*.72,_.z*.032+.05*y*y)});i(f.rotateZ(.22),(_,y,M,v)=>{let S=y*Math.cos(.22)+(M-.72)*Math.sin(.22),T=(M-.72)*Math.cos(.22)-y*Math.sin(.22);_.copy(Math.abs(S)<.012?a:T>.36&&T<.42||T>.46&&T<.49||T<-.3?r:s)},0,.72,-.475),i(new vt(.07,.17,4).scale(.16,1,1).rotateX(-1.9).rotateZ(.22),a,.12,.2,-.53),i(u([[-.3,.92,-.1],[-.18,.95,-.36],[0,.9,-.53],[.2,.8,-.38],[.33,.72,-.12]],.017),a);for(let _ of[-1,1])x(_)}if(n==="balloons"){let f=[[-.27,1.82,-.5,s,.215],[.25,1.98,-.56,c,.225],[.02,2.24,-.42,o("#05070c",.22),.21]];for(let[_,y,M,v,S]of f)i(at(h(S,30,24),T=>{let A=Math.max(0,-T.y/S);T.x*=1-.32*A*A,T.z*=1-.32*A*A,T.y*=1.16}),v,_,y,M),i(new vt(.026,.035,12),v,_,y-S*1.2,M),i(h(S*.17).scale(.7,1.3,.3),"#ffffff",_-S*.42,y+S*.5,M+S*.78),i(u([[_,y-S*1.2,M],[_*.75,y-S-.3,M+.03],[_*.2,1.15,-.46],[0,.82,-.4]],.005,.005,26,5),"#e9eef1");i(h(.045),l,0,.8,-.4);for(let _ of[-1,1])x(_),i(u([[_*.2,.86,-.32],[_*.1,.82,-.39],[0,.8,-.4]],.02),a)}if(n==="guitar"){let f=new Qn;f.moveTo(0,-.24),f.bezierCurveTo(.2,-.26,.25,-.05,.13,.02),f.bezierCurveTo(.09,.06,.16,.12,.17,.24),f.bezierCurveTo(.12,.2,.06,.17,0,.17),f.bezierCurveTo(-.06,.17,-.12,.2,-.17,.24),f.bezierCurveTo(-.16,.12,-.09,.06,-.13,.02),f.bezierCurveTo(-.25,-.05,-.2,-.26,0,-.24);let _=[],y=(M,v,S=0,T=0,A=0)=>{M.translate(S,T,A),_.push([M,v])};y(new bs(f,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:14}),s),y(new Bt(.056,.62,.032,2,.01),"#3b2416",0,.42,.08),y(new Bt(.1,.15,.03,2,.012),a,0,.79,.075);for(let M of[-.08,0,.07])y(new Bt(.1,.026,.016,2,.006),"#14161a",0,M,.07);y(new Bt(.12,.024,.026,2,.008),"#dfe5ea",0,-.145,.074);for(let M=0;M<7;M++)y(new Rt(.056,.006,.004),"#d9c48a",0,.26+M*.062,.098);for(let M=0;M<4;M++)y(new he(.0022,.0022,.88,4),"#ffffff",(M-1.5)*.012,.29,.1);for(let M of[-1,1])for(let v=0;v<3;v++)y(h(.014,8,6),"#dfe5ea",M*.063,.745+v*.045,.075);for(let[M,v]of _)M.rotateY(Ie).rotateZ(-.7).translate(-.07,.56,-.41),i(M,v);i(u([[-.22,.44,-.42],[-.4,.62,-.12],[-.3,.82,.24],[.02,.98,.29],[.24,1,.06],[.24,.94,-.3],[.2,.86,-.42]],.018,.018,50),r)}if(n==="key"&&(i(new he(.075,.095,.045,26).rotateX(Ie/2),s,0,.64,-.4),i(new Ue(.075,.012,10,28),l,0,.64,-.425)),n==="sushi"){{let y=new Rt(1,1,1,44,60,4),M=at(y,v=>{let S=v.x*2,T=v.y*2,A=v.z+.5,b=Math.pow(Math.max(0,1-Math.abs(S)**6),.35)*Math.pow(Math.max(0,1-Math.abs(T)**7),.35),w=.62+T*.52,E=S*1.08,L=t(w)*.98+.03+(1-A)*.13*(.25+.75*b);v.set(Math.sin(E)*L,w,-Math.cos(E)*L-0)});i(M,(v,S,T,A)=>{let b=Math.sin((T+.55*Math.abs(S))*46);v.set("#ff7f4a").lerp(new Q("#ffd9c2"),xi(.72,.92,b))})}let f=[];for(let y=0;y<=12;y++){let M=.5+y/12*.2;f.push(new ee(t(M),M))}let _=new Ks(f,72);i(at(_,y=>{let M=Math.atan2(y.x,-y.z),v=xi(1.35,.95,Math.abs(M)),S=1+(.025+v*.155)/Math.hypot(y.x,y.z);y.x*=S,y.z=y.z*S+.05*(1-v)}),(y,M,v,S)=>y.set("#17301f").lerp(new Q("#2c5236"),.5+.5*Math.sin(M*70+v*120)*Math.sin(S*90)))}if(n==="chick"){let f=new Q("#aab4bd"),_=new Q("#c9d1d8");i(g(.2,.95,1.15,.85),(y,M,v)=>y.copy(f).lerp(_,xi(.6,.85,v)),0,.74,-.47),i(h(.135,30,22),(y,M,v,S)=>{let T=Math.abs(M),A=-(S+.49),b=A>.03&&v<1.075&&T<.12&&Math.hypot(T-.05,v-1.02)<.075;y.set(b?"#f3f4f2":"#22272d")},0,1.02,-.49);for(let y of[-1,1])i(h(.02,12,10),"#0c0e11",y*.052,1.035,-.612),i(h(.0065,6,5),"#ffffff",y*.048,1.043,-.63),i(g(.07,.4,1.2,.8).rotateZ(y*.55),f,y*.2,.86,-.47);i(new vt(.022,.055,12).rotateX(-Ie/2),"#2a2622",0,1.005,-.64),i(at(new le(.265,36,20,0,2*Ie,Ie*.45,Ie*.55),y=>{y.y*=1.2,y.z*=.88}),s,0,.75,-.45),i(p(.262,.022,44).scale(1,1,.88),c,0,.765,-.45);for(let y of[-1,1])x(y)}return m()}function ix(){let{add:n,gold:e,ball:t,done:i}=An(0),s="#f0c35a";n(new he(.024,.024,.24,16).rotateX(Ie/2),e,0,0,-.14);for(let r of[-1,1])n(new Ue(.088,.03,12,34).scale(1,.9,.8),s,r*.115,0,-.29);return n(t(.045),e,0,0,-.28),i()}var{sin:jt,cos:Is,PI:bt,min:ii,max:Ps,abs:ta,hypot:Pl}=Math,Hr=(n,e,t)=>new P(n,e,t),Gi=.68,ea=(n,e,t=0)=>n.rotateY(e*Gi).translate(e*(.127+t*jt(Gi)),.19,.188+t*Is(Gi)),Ru=["clogs","sandals","bunny","clown","heels"];function Iu(n,e,t){let{add:i,M:s,W:r,mix:o,deep:a,light:c,ball:l,tor:h,tube:d,fuzz:p,done:u}=An(e);if(n==="clogs"){i(at(l(1,30,22),g=>{let m=g.z;g.set(g.x*(.105+.022*m),g.y>0?g.y*(.085+.02*m):g.y*.03,m*.19)}),s,0,.032,.07),i(new he(.066,.06,.05,24).scale(1,1,1.1),a,0,.095,-.03),i(l(1).scale(.121,.016,.2),c,0,.012,.07);for(let[g,m]of[[-.05,.1],[0,.1],[.05,.1],[-.028,.15],[.028,.15],[0,.195]])i(l(.0125,10,8).scale(1,.7,1),a,g,.03+.1*Math.sqrt(Ps(0,1-((m-.07)/.19)**2-(g/.12)**2)),m);i(new Ue(.088,.017,8,24,bt).rotateX(-bt/2-.35).rotateY(0),c,0,.085,-.045);for(let g of[-1,1])i(l(.02,10,8),r,g*.09,.085,-.04)}if(n==="sandals"){i(l(1,26,18).scale(.082,.06,.16),r,0,.066,.07),i(new he(.062,.07,.1,24,6),(g,m,x)=>g.copy(x>.125&&x<.145?s:r),0,.11,-.03),i(h(.063,.012,26),r,0,.16,-.03),i(new Bt(.2,.036,.4,3,.017),"#6b4327",0,.018,.07);for(let g of[0,.12])i(new Ue(.086,.021,8,26,bt).scale(1,.92,1.5),"#8a5a34",0,.03,g);i(new Bt(.03,.03,.02,2,.005),"#d9b24a",t*.075,.09,.12)}if(n==="bunny"){let g=o("#ffffff",.62);i(p(.13,.88,.62,1.38),g,0,.066,.08);for(let m of[-1,1])i(l(1,14,18).scale(.026,.1,.018).rotateX(-.7).rotateZ(m*-.28),g,m*.045,.185,.125),i(l(1,12,14).scale(.014,.075,.01).rotateX(-.7).rotateZ(m*-.28),"#ff9db3",m*.047,.194,.139),i(l(.0165,12,10),"#14161a",m*.045,.112,.2),i(l(.0055,8,6),"#ffffff",m*.041,.119,.2145),i(l(.02,10,8).scale(1,.6,.5),"#ffc2cf",m*.074,.083,.214);i(l(.0175,12,10).scale(1.2,.8,1),"#ff6f91",0,.09,.252),i(p(.05),r,0,.09,-.12)}if(n==="clown"){i(at(l(1,34,24),g=>{let m=g.z,x=.5+.5*m;g.set(g.x*(.082+.06*x*x),g.y>0?g.y*(.07+.05*x*x):g.y*.03,m*.31)}),(g,m,x,f)=>f>.24?g.set("#ffd23f"):g.copy(s),0,.034,.17),i(new he(.07,.08,.09,24),s,0,.1,-.03),i(h(.07,.016,26),r,0,.148,-.03),i(l(1).scale(.15,.015,.325),"#2a1c18",0,.01,.17);for(let g of[.045,.09,.135])i(new Kt(.0085,.075,4,8).rotateZ(bt/2+.2*(g*100%2>1?1:-1)),r,0,.125-g*.12,g);for(let g of[-1,1])i(new Ue(.026,.0085,8,18).scale(1.3,.8,1).rotateX(-.5).rotateZ(g*.3),r,g*.036,.142,.05)}if(n==="heels"){let g="#e0142f";i(at(new Rt(1,1,1,8,1,26),m=>{let x=m.z+.5,f=.135*(1-Il(.12,.72,x)),_=.058+.032*jt(ii(1,x*1.15)*bt*.62)-.055*Il(.72,1,x);m.set(m.x*2*_,f+.012+m.y*.022,-.1+x*.4)}),"#1c1014"),i(at(l(1,24,16),m=>{let x=m.z;m.set(m.x*(.078-.03*Ps(0,x)),Ps(0,m.y)*.062,x*.11)}),g,0,.018,.2),i(at(new he(.07,.068,.085,24,4,!0,bt*.42,bt*1.16),m=>{m.z*=1.15}),g,0,.185,-.03),i(l(1,16,10).scale(.066,.02,.075),g,0,.148,-.03),i(new he(.03,.0085,.14,14),g,0,.07,-.085),i(new Ue(.066,.009,8,26).rotateX(bt/2-.15),g,0,.225,-.03),i(l(.017,10,8),"#ffd76a",t*.067,.226,-.02)}return u()}var Il=(n,e,t)=>(t=ii(1,Ps(0,(t-n)/(e-n))),t*t*(3-2*t)),sx=["plunger","mullet","lights","driver"];function rx(n,e){let{add:t,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,dome:h,tor:d,tube:p,fuzz:u,done:g}=An(e),m=.03;if(n==="plunger"){let x=r("#c0261d",.55);t(at(new le(1,36,20,0,2*bt,0,bt/2),_=>{let y=Pl(_.x,_.z),M=.196*(1+.1*Il(.75,1,y));_.set(_.x*M,_.y*.17+.02*jt(y*6),_.z*M)}),x,0,.29,m),t(d(.21,.022,44),r("#7d1510",.6),0,.29,m),t(new he(.045,.062,.06,20),x,0,.48,m);let f=new he(.021,.024,.46,16);t(f.rotateZ(-.1),"#c98f55",.022,.71,m),t(l(.026,14,10),"#b47a43",.045,.94,m)}if(n==="mullet"){let x=new Q("#8a5a2b"),f=(_,y,M,v)=>_.copy(x).lerp(new Q("#c78d4a"),.5+.5*jt(y*95+v*30));t(at(h(.212,.86,44,20),_=>_.multiplyScalar(1+.022*jt(Math.atan2(_.x,_.z)*17))),f,0,.24,m);for(let _=0;_<7;_++){let y=(_/6-.5)*1.5;t(new vt(.036,.13,10).rotateX(.9).translate(0,.045,0).rotateY(y),f,jt(y)*.17,.335+.03*Is(y*2),m+Is(y)*.15)}t(at(new le(1,60,34),_=>{let y=(1-_.y)/2,M=Math.sqrt(Ps(1e-6,1-_.y*_.y)),v=_.x/M,S=_.z/M,T=v*(1.28-.42*y)*ii(1,.55+6*y),A=.206+.05*Il(.3,.55,y)+.09*y*y+.12*Il(.72,1,y)+(S>0?.045:0)*ii(1,9*(1-y)+.3)+(S>0?.012*jt(v*17):0),b=.36-y*(.6+.05*Is(v*17)-.1*v*v);_.set(jt(bt+T)*A,b,m+Is(bt+T)*A)}),f),t(d(.214,.014,44).scale(1,1.7,1),i,0,.292,m)}if(n==="lights"){t(new he(.09,.15,.05,24),"#3a3f47",0,.36,m),t(new Bt(.2,.52,.17,4,.04),r("#1d2126",.75),0,.64,m);for(let x=0;x<3;x++){let f=.8-x*.16;t(new he(.066,.066,.02,24).rotateX(bt/2),"#0f1114",0,f,m+.084),t(new Ue(.068,.011,8,22,bt).scale(1,1,4),i,0,f,m+.112),t(l(1,18,12).scale(.052,.052,.02),["#541a18","#54441a","#1b4a26"][x],0,f,m+.094)}}return n==="driver"&&(t(d(.13,.03,34),o,0,.37,m),t(new he(.13,.16,.05,30),i,0,.35,m),t(new he(.011,.011,.2,10).rotateX(-.6),"#4b5058",0,.44,m+.17)),g()}function OS(n){let{add:e,M:t,W:i,ball:s,tor:r,tube:o,done:a}=An(n);e(s(1,26,20).scale(.1,.125,.095),(c,l,h,d)=>c.set(d>.03&&Pl(l,(h-.09)*.8)<.07?"#f6f8fa":"#1c2026"),0,.11,0),e(s(.078,24,18),"#1c2026",0,.265,0);for(let c of[-1,1])e(s(.019,12,10),"#ffffff",c*.034,.278,.064),e(s(.0095,10,8),"#0b0c0e",c*.034,.279,.0795),e(o([[c*.095,.17,.01],[c*.115,.15,.07],[c*.07,.15,.165]],.026,.017,12,8),"#1c2026"),e(s(1,12,8).scale(.035,.016,.055),"#f0932b",c*.05,0,.085);return e(new vt(.019,.055,12).rotateX(bt/2),"#f0932b",0,.25,.095),e(r(.074,.02,26),t,0,.2,0),e(new le(.083,22,10,0,2*bt,0,bt/2),t,0,.283,0),e(s(1,14,8).scale(.05,.01,.05),t,0,.285,-.1),a()}function kS(n){let{add:e,M:t,W:i,ball:s,tor:r,done:o}=An(n);e(new Ue(.075,.0135,10,30),"#22262c");for(let a of[0,2.09,4.19])e(new he(.008,.008,.07,8).translate(0,.037,0).rotateZ(a),"#8d99a6");return e(s(.02,12,10),t),o()}var ox=["clownnose","googly","cukes","dork","grill","laser"],Td=["shades","goggles","googly","cukes","dork"];function ax(n,e){let{add:t,M:i,W:s,mix:r,deep:o,gold:a,ball:c,tor:l,tube:h,fuzz:d,done:p}=An(e);if(n==="clownnose"&&(t(c(.077,28,20),"#ff2f2f",0,.142,.325),t(c(.016,10,8).scale(1.3,.8,.6),"#ffd9d9",-.027,.177,.383)),n==="googly")for(let u of[-1,1]){let g=u<0?.092:.076;t(ea(c(1,26,18).scale(g,g,.034),u,.012),"#ffffff"),t(ea(new Ue(g,.0065,8,34),u,.012),"#22262c")}if(n==="cukes")for(let u of[-1,1]){let g=(m,x=0,f=0,_=0)=>ea(m.translate(x,f,_),u,.012);t(g(new he(.08,.08,.026,30).rotateX(bt/2)),"#2f7d32"),t(g(new he(.071,.071,.03,30).rotateX(bt/2)),"#c9ec9f"),t(g(new he(.043,.043,.033,6).rotateX(bt/2)),"#e4f7c6");for(let m=0;m<6;m++)t(g(c(1,8,6).scale(.005,.0125,.004).translate(0,.031,0).rotateZ(m/6*2*bt),0,0,.0165),"#9cc66b")}if(n==="dork"){for(let u of[-1,1]){t(ea(new Ue(.07,.0135,10,32),u,.006),"#a86a35"),t(new Rt(.012,.016,.2).rotateY(u*.12),"#a86a35",u*.205,.2,.06);for(let g=0;g<5;g++)t(ea(c(1,10,8).scale(.024,.019,.02).translate((g-2)*.026,.098-ta(g-2)*.006,.012),u),"#7a4a26");for(let g=0;g<6;g++)t(c(1,10,8).scale(.024,.03,.02),"#7a4a26",u*(.012+g*.022),.052-g*.004,.292-g*g*.0035)}t(new Ue(.045,.012,8,16,bt),"#a86a35",0,.19,.236),t(c(1,22,16).scale(.052,.062,.1),"#ffb39a",0,.137,.32);for(let u of[-1,1])t(c(.03,14,10),"#ff9f85",u*.036,.115,.335)}if(n==="grill"){t(at(new vt(.066,.2,26,12).rotateX(bt/2),u=>{let g=(u.z+.1)/.2;u.y=u.y*.86-.018*g*g}),(u,g,m,x)=>u.set("#ffcf40").lerp(new Q("#b8860b"),ta(m-.138+.01)<.0075?.9:0),0,.144,.302);for(let u of[-1,1])for(let g=0;g<4;g++){let m=.15+g*.17,x=.066*(1-m);t(new js(.0145-g*.0015),g%2?"#bdf3ff":"#ffffff",u*x*.92,.158-g*.004,.202+m*.2)}t(new js(.02),"#ff5470",0,.188,.24)}if(n==="laser")for(let u of[-1,1])t(ea(new Ue(.058,.011,10,28),u,.01),"#30343c");return p()}var lx=["shame","seat"];function cx(n,e){let{add:t,M:i,W:s,mix:r,deep:o,ball:a,tor:c,tube:l,done:h}=An(e);if(n==="shame"){t(c(.23,.03,44),i,0,1,0),t(c(.47,.0135,60),s,0,1.4,.02);for(let d=0;d<3;d++)t(new Rt(.035,.05,.012).translate(0,1.07,.275).rotateY(bt+(d-1)*.35),i)}if(n==="seat"){t((p=>p.rotateX(.2))(at(new Ue(.31,.075,14,54).rotateX(bt/2),p=>(p.y*=.42,p.z*=p.z>0?1.2:1))),s,0,.99,.02),t(at(a(1,36,24),p=>p.set(p.x*.33,p.y*.4,p.z*.022)).rotateX(-.16),(p,u,g)=>p.copy(Pl(u/.33,(g-1.42)/.4)>.86?r("#ffffff",.55):s),0,1.42,-.4);for(let p of[-1,1])t(new he(.022,.022,.06,12).rotateZ(bt/2),"#aab5c0",p*.12,1.06,-.32)}return h()}var hx=["kickme","tp","potty"],GS={K:"101,110,100,110,101",I:"111,010,010,010,111",C:"111,100,100,100,111",M:"10001,11011,10101,10001,10001",E:"111,100,110,100,111"},Sd=n=>n.rotateZ(.09).rotateX(.1).translate(0,.63,-.455);function VS(){let{add:n,done:e}=An(0);return["KICK","ME"].forEach((t,i)=>{let r=[...t].map(c=>GS[c].split(",")),a=-r.reduce((c,l)=>c+l[0].length+1,-1)/2;for(let c of r)c.forEach((l,h)=>[...l].forEach((d,p)=>{if(d!=="1")return;let u=(a+p+.5)*.0245;n(Sd(new Rt(.0245*1.04,.0245*1.04,.01).translate(-u,.155-i*.175-h*.0245,1.1*u*u-.009)),i?"#d8232a":"#1a1a1a")})),a+=c[0].length+1}),e()}function ux(n,e,t){let{add:i,M:s,W:r,mix:o,deep:a,light:c,ball:l,tor:h,tube:d,done:p}=An(e);if(n==="kickme"&&(i(Sd(at(new Rt(.5,.4,.012,14,10,1),u=>u.z+=1.1*u.x*u.x)),"#fffdf2"),i(Sd(new Rt(.13,.05,.012).rotateZ(-.3).translate(0,.2,0)),"#e8d48a")),n==="tp"){i(new he(.115,.115,.19,34).rotateZ(bt/2),(y,M,v,S)=>y.set(ta(M)>.09&&Pl(v-.5,S+.5)<.045?"#a9835a":"#ffffff"),0,.5,-.5);for(let y of[-1,1])i(new he(.041,.041,.012,22).rotateZ(bt/2),"#a9835a",y*.096,.5,-.5);i(h(.43,.02,50),a,0,.5,-.01);let u=60,g=new hn(1,1,6,u),m=g.attributes.position,x=new jn([Hr(0,.5,-.617),Hr(0,.3,-.625),Hr(.02,.09,-.65),Hr(.05,.03,-.78),Hr(-.03,.045,-.95),Hr(.07,.025,-1.12),Hr(0,.05,-1.3)]);for(let y=0;y<m.count;y++){let M=.5-m.getY(y),v=x.getPoint(M),S=M>.99?.02*jt(m.getX(y)*40):0;m.setXYZ(y,v.x+m.getX(y)*.185,v.y+.006*jt(m.getX(y)*7+M*22),v.z+S)}g.computeVertexNormals();let f=g.clone();f.setIndex([...f.index.array].reverse()),f.computeVertexNormals();let _=(y,M,v,S)=>y.set(ta((S*6.2%1+1)%1-.5)<.05&&S<-.7?"#c9d3dc":"#ffffff");i(g,_),i(f,_)}if(n==="potty"){let u=(g,m,x,f,_,y,M,v=.02)=>i(new Bt(g,m,x,3,v),M,f,_,y);u(.56,.94,.42,0,.72,-.58,s,.03),u(.6,.07,.46,0,1.2,-.58,r,.03),i(l(1,26,12).scale(.27,.07,.2),r,0,1.23,-.58),u(.6,.06,.46,0,.26,-.58,a),u(.4,.76,.03,0,.7,-.79,c,.012),u(.24,.07,.012,0,.99,-.808,a,.004),u(.04,.1,.03,-.15,.66,-.812,"#8d99a6",.01),i(new he(.062,.062,.012,28).rotateX(bt/2),"#ffe08a",0,.84,-.81),i(new he(.052,.052,.014,28).rotateX(bt/2),c,-.028,.853,-.812),i(new he(.022,.022,.2,12),"#4b5058",.2,1.33,-.66);for(let g of[-1,1])i(new Ue(.24,.024,8,26,bt*1.1).rotateY(bt/2).rotateX(-.1),a,g*.2,.73,-.14)}return p()}var bn=null,wd={};function fx(n,e,t){bn||={pupil:(()=>{let{add:r,ball:o,done:a}=An(0);return r(o(1,18,12).scale(1,1,.3),"#0b0c0e"),r(o(.24,10,8),"#ffffff",-.3,.35,.22),a()})(),ink:new Ge({vertexColors:!0,roughness:.3}),lamps:["#ff3b30","#ffc21f","#38e06b"].map(r=>new pt({color:r,toneMapped:!1})),lamp:new le(1,20,14).scale(.054,.054,.03),eye:new le(1,20,14).scale(.052,.052,.026),beam:new he(.013,.02,1,10,1,!0).translate(0,.5,0).rotateX(bt/2),halo:new he(.034,.05,1,12,1,!0).translate(0,.5,0).rotateX(bt/2),red:new pt({color:"#ff2a1f",toneMapped:!1}),aura:new pt({color:"#ff4a2a",transparent:!0,opacity:.35,depthWrite:!1,toneMapped:!1,blending:hl}),plastic:new Ge({color:"#eefaff",transparent:!0,opacity:.36,roughness:.2,side:Dt,depthWrite:!1}),cone:new he(.47,.235,.4,48,1,!0).translate(0,1.2,.01)};let i={},s=(r,o,a,c={})=>{let l=gi(o,a,c);return r.add(l),l};return e.e==="googly"&&n.spec&&(i.pupils=[-1,1].map(r=>s(n.spec,bn.pupil,bn.ink))),e.e==="laser"&&(i.eyes=[-1,1].map(r=>{let o=s(n.head,bn.eye,bn.red);return o.rotation.y=r*Gi,o.position.set(r*(.127+.008*jt(Gi)),.19,.188+.008*Is(Gi)),o}),i.beams=[-1,1].map(r=>{let o=new Xe;return o.position.set(r*.133,.19,.2),o.rotation.y=r*.1,s(o,bn.beam,bn.red),s(o,bn.halo,bn.aura,{order:5}),n.head.add(o),o})),e.h==="lights"&&n.hat&&(i.lamp=s(n.hat,bn.lamp,bn.lamps[0])),e.h==="driver"&&n.hat&&(i.man=new Xe,i.man.position.set(0,.37,.02),n.hat.add(i.man),s(i.man,wd["d"+t]||=OS(t),bn.ink,{cast:!0,mirror:!0}),i.wheel=s(n.hat,wd["w"+t]||=kS(t),bn.ink,{cast:!0}),i.wheel.position.set(0,.535,.235)),e.x==="kickme"&&s(n.torso,wd.kick||=VS(),bn.ink),e.p==="shame"&&s(n.torso,bn.cone,bn.plastic,{order:4}),Object.keys(i).length?i:null}function dx(n,e,t,i){let s=ii(4,Pl(e.x-(n.x??e.x),e.z-(n.z??e.z))/Ps(.001,i)),r=Ps(-6,ii(6,(jt(e.yaw-(n.yaw??e.yaw))||0)/Ps(.001,i)));n.x=e.x,n.z=e.z,n.yaw=e.yaw;let o=t+(e.seed||0)*3;if(n.pupils&&(n.sh=(n.sh||0)+(ii(1,s*.5+ta(e.sv||0)*.3+(e.moodT>0?.7:0))-(n.sh||0))*ii(1,i*6),n.a=(n.a||0)+i*(.7+13*n.sh),n.pupils.forEach((a,c)=>{let l=c?1:-1,h=c?.076:.092,d=c?-n.a*1.27+1:n.a,p=h*.47,u=Is(d)*p,g=(n.sh>.15?jt(d):-.55+.45*jt(d))*p,m=.04-.35*(u*u+g*g)/h;a.scale.setScalar(h*.45),a.rotation.y=l*Gi,a.position.set(l*.127+u*Is(Gi)+l*m*jt(Gi),.19+g,.188-l*u*jt(Gi)+m*Is(Gi))})),n.beams){let a=o%5.5/5.5,c=(e.moodT>0?jt(o*9)>-.2:a<.16)&&!(e.doze>.5);n.on=(n.on||0)+((c?1:0)-(n.on||0))*ii(1,i*22);for(let l of n.beams)l.visible=n.on>.04,l.scale.set(1+.25*jt(t*60),1+.25*jt(t*60),1.15*n.on);for(let l of n.eyes)l.scale.setScalar(1+.12*jt(o*7)+.25*n.on)}if(n.lamp){let a=o%7,c=a<3?0:a<6?2:1;n.lamp.mat=bn.lamps[c],n.lamp.position.set(0,.8-c*.16,.03+.099)}if(n.man){n.lean=(n.lean||0)+(Ps(-.5,ii(.5,r*.16))-(n.lean||0))*ii(1,i*7);let a=.16*jt(o*1.7);n.man.rotation.set(.03*jt(o*11)*ii(1,s),.5*a,-n.lean-a*.4),n.man.position.y=.37+.02*ta(jt(o*10))*ii(1,s),n.wheel.rotation.set(-.6,0,(n.lean*2.4+a*2.6)*-1)}}var Du=14,Cd=15,Mx=16,Ad=17,Dl={[Du]:7.4,[Cd]:7.4,[Mx]:3.5,[Ad]:4.2},{sin:Oe,cos:Gn,PI:Qt,min:sr,max:Cn,abs:_i,hypot:Pu,random:Dn}=Math,ue=(n,e,t)=>{let i=sr(1,Cn(0,(t-n)/(e-n)));return i*i*(3-2*i)},gn=(n,e,t)=>t>n&&t<e?Oe((t-n)/(e-n)*Qt):0,qr=(n,e)=>e<=n?0:1-Math.exp(-(e-n)*11)*Gn((e-n)*19),Lu=(n,e,t)=>n+(e-n)*t,wn=()=>Dn()-.5,dt=(n,e)=>{let t=n.attributes.position,i=new Float32Array(t.count*3),s=new Q;for(let r=0;r<t.count;r++)typeof e=="string"?s.set(e):e(s,t.getX(r),t.getY(r),t.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new ut(i,3)),n},Vn=n=>kt(n.map(e=>e.index?e.toNonIndexed():e)),_n=(n,e,t,i,s,r,o=18,a=14)=>new le(1,o,a).scale(i,s,r).translate(n,e,t),Ll="#d3a273",HS="#c08a59",Wr="#fbf6ec",px="#241c1c";function WS(){let n=(g,m)=>.13*Oe(g*31+1)*Oe(m*27)+.07*Oe(g*53+m*41),e=new le(1,44,34),t=e.attributes.position;for(let g=0;g<t.count;g++){let m=t.getX(g),x=t.getY(g),f=t.getZ(g),_=1-.24*ue(.25,-.45,f)+.12*ue(-.5,-.8,f);t.setXYZ(g,m*.125*_,x*.145*_+.05*ue(.1,-.7,x)*ue(.3,-.4,f),f*.3-.17)}e.computeVertexNormals();let i=Vn([dt(e,(g,m,x,f)=>{let _=Pu((f+.17)/.15,(x-.035)/.095)+n(f,x),y=Pu((f+.42)/.07,(x-.06)/.07)+n(f,x);g.set(_<1&&_i(m)>.02||y<1?Ll:Wr)})]),s=Vn([dt(new he(.074,.102,.3,24,8).translate(0,.13,0),(g,m,x,f)=>g.set(x>.16&&f<.02?Ll:Wr)),dt(new Ue(.087,.017,10,28).rotateX(Qt/2).translate(0,.17,0),"#e2473f"),dt(new he(.024,.024,.01,16).rotateX(Qt/2).translate(0,.135,.105),"#ffcf3f")]),r=dt(_n(0,0,0,.122,.112,.125,40,30),(g,m,x,f)=>{let _=.02+.026*ue(.09,-.02,x);g.set(_i(m)<_&&f>-.02||x<-.055?Wr:Ll);let y=Pu(_i(m)-.062,(x-.012)*1.15);f>.04&&y<.047&&g.lerp(new Q(px),.75)}),o=new le(1,30,22),a=o.attributes.position;for(let g=0;g<a.count;g++){let m=a.getZ(g),x=1-.27*ue(-.4,1,m);a.setXYZ(g,a.getX(g)*.078*x,a.getY(g)*.066*x-.036,m*.14+.135)}o.computeVertexNormals();let c=dt(o,(g,m,x,f)=>{g.set("#fffaf2").lerp(new Q("#f3c0b8"),.6*ue(.17,.25,f)),m<-.04&&Pu((f-.14)/.028,(x+.063)/.013)<1&&g.set(px),x<-.082&&f>.16&&g.set("#4a3a38")}),l=[r,c,dt(_n(0,-.012,.264,.038,.032,.03),"#1d1718"),dt(_n(.012,.007,.286,.01,.006,.006,8,6),"#8a8288")];for(let g of[-1,1])l.push(dt(_n(g*.061,.014,.098,.031,.03,.02),"#171012"),dt(_n(g*.0625,.014,.107,.021,.022,.016),"#7a4526"),dt(_n(g*.0635,.013,.116,.012,.013,.009),"#0d0909"),dt(_n(g*.0635+.008,.023,.1235,.0055,.0055,.004,8,6),"#ffffff"));let h=(g,m,x,f)=>{let _=new jn(g.map(F=>new P(...F))),y=22,M=10,v=new le(1,2*M,y),S=v.attributes.position,T=new Float32Array(S.count*3),A=new P(...x).normalize(),b=new P,w=new P,E=new Q,L=new Q("#dba08c");for(let F=0;F<S.count;F++){let z=Math.floor(F/(2*M+1)),O=F%(2*M+1),V=z/y,Y=_.getPoint(V),N=_.getTangent(V),te=O/(2*M)*Qt*2,ie=Gn(te),ae=V*(m.length-1),_e=sr(m.length-2,Math.floor(ae)),Le=Lu(m[_e],m[_e+1],ue(0,1,ae-_e));b.copy(A).addScaledVector(N,-A.dot(N)).normalize(),w.crossVectors(b,N).normalize(),Y.addScaledVector(b,Le*ie).addScaledVector(w,.012*Oe(te)+f*Le*ie*ie),S.setXYZ(F,Y.x,Y.y,Y.z),E.set(HS),Oe(te)>.25&&_i(ie)<.78&&V<.85&&E.lerp(L,.85),E.toArray(T,F*3)}return v.setAttribute("color",new ut(T,3)),v.computeVertexNormals(),v},d=Vn([h([[-.07,.05,-.02],[-.108,.13,-.03],[-.158,.215,-.03],[-.205,.285,-.015]],[.05,.063,.06,.045,.02],[.8,.45,.25],.45),h([[.072,.05,-.035],[.098,.125,-.038],[.122,.158,-.008],[.142,.13,.03],[.158,.07,.042],[.176,-.005,.03]],[.05,.06,.066,.064,.044,.014],[.95,-.12,.1],.12)]),p=dt(_n(0,-.03,.01,.055,.1,.075),Wr),u=g=>Vn([...g?[p]:[],dt(new Kt(.03,.235,5,14).translate(0,-.135,0),(m,x,f)=>m.set(Wr)),dt(_n(0,-.27,.018,.036,.025,.05),"#f3e7d8"),...[-1,0,1].map(m=>dt(_n(m*.018,-.279,.062,.006,.007,.01,6,5),"#6b5646"))]);return{body:i,neck:s,ears:d,head:Vn(l),fore:u(!1),hind:u(!0),tail:dt((()=>{let g=new jn([new P(0,-.03,.02),new P(0,.07,-.015),new P(0,.16,0),new P(0,.25,.05)]),m=new Ar(g,18,1,10),x=m.attributes.position;for(let f=0;f<=18;f++){let _=g.getPointAt(f/18),y=.027*(1-(f/18)**2.2)+.002;for(let M=0;M<=10;M++){let v=f*11+M;x.setXYZ(v,_.x+(x.getX(v)-_.x)*y,_.y+(x.getY(v)-_.y)*y,_.z+(x.getZ(v)-_.z)*y)}}return m})(),(g,m,x)=>g.set(x<.11?Ll:Wr)),tongue:dt(_n(0,0,.03,.022,.006,.04,12,8),"#ff8296"),link:dt(new he(.0125,.0125,1,8),"#e2473f"),heart:dt(Vn([_n(-.03,.02,0,.042,.042,.02),_n(.03,.02,0,.042,.042,.02),new vt(.066,.1,18).scale(1,1,.32).rotateZ(Qt).translate(0,-.045,0)]),"#ff4d6d")}}var XS=()=>{let n=new Qn;return n.moveTo(-.062,0),n.quadraticCurveTo(-.02,.048,.03,.012),n.lineTo(.064,.036),n.lineTo(.064,-.036),n.lineTo(.03,-.012),n.quadraticCurveTo(-.02,-.048,-.062,0),new bs(n,{depth:.016,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:2,curveSegments:8}).rotateX(-Qt/2).translate(0,.012,0)},mx=(n,e=0,t=0,i=0)=>{let s=[dt(XS(),n?"#d98e3c":"#f6e3b8")];for(let[r,o]of[[-.036,.004],[-.01,-.017],[-.006,.018],[.022,0],[.05,.012]])s.push(dt(_n(r,.034,o,.0085,.007,.0085,8,6),"#3d1f12"));return s.map(r=>r.rotateY(i).translate(e,0,t))};function qS(){let i=(a,c,l,h,d,p,u,g=.02)=>dt(new Bt(a,c,l,3,g).translate(h,d,p),u),s="#ffe9c9",r="#e8524a",o=a=>{let c=[i(.5,.02,.34,0,0,0,"#8d99a6",.009),i(.52,.035,.018,0,.012,.172,"#aab5c0",.008),i(.52,.035,.018,0,.012,-.172,"#aab5c0",.008)];for(let l of[-.16,0,.16])for(let h of[-.085,.085])a&&!l&&h>0||c.push(...mx(a,l,h,.3*Oe(l*40+h*9)));return Vn(c)};return{oven:Vn([i(.78,.2,.56,0,.86-.1,0,r),i(.78,.14,.56,0,.07,0,r),i(.09,.86-.1,.56,-.78/2+.045,.86/2,0,r),i(.09,.86-.1,.56,.78/2-.045,.86/2,0,r),i(.78-.06,.86-.1,.05,0,.86/2,-.56/2+.03,"#2a1510"),i(.78-.1,.02,.56-.08,0,.36,0,"#6b7680",.008),i(.78+.04,.045,.56+.04,0,.86+.01,0,s),...[-.2,.2].map(a=>dt(new he(.115,.115,.02,28).translate(a,.86+.04,.02),"#39404a")),...[-.26,-.13,.13,.26].map(a=>dt(new he(.034,.034,.03,18).rotateX(Qt/2).translate(a,.86-.1,.56/2+.012),s)),dt(new he(.05,.05,.022,24).rotateX(Qt/2).translate(0,.86-.1,.56/2+.008),"#ffffff")]),glow:new Bt(.78-.19,.5,.02,2,.008).translate(0,.4,-.56/2+.07),door:Vn([i(.78-.14,.13,.05,0,.475,0,s),i(.78-.14,.1,.05,0,.05,0,s),i(.1,.5,.05,-.78/2+.12,.27,0,s),i(.1,.5,.05,.78/2-.12,.27,0,s),dt(new Kt(.017,.42,4,12).rotateZ(Qt/2).translate(0,.475,.055),"#aab5c0")]),pane:new Bt(.78-.3,.34,.02,2,.008).translate(0,.26,0),raw:o(!1),baked:o(!0),one:Vn(mx(!0)),bowl:Vn([dt(new le(.2,32,16,0,Qt*2,Qt/2,Qt/2).scale(1,.85,1),(a,c,l)=>a.set(l>-.055&&l<-.02?"#ffffff":"#4fb3d9")),dt(new Ue(.2,.014,8,32).rotateX(Qt/2),"#ffffff"),dt(_n(0,-.025,0,.185,.04,.185,24,10),"#f6e3b8")]),spoon:Vn([dt(new Kt(.014,.34,4,10).translate(0,.2,0),"#b9793f"),dt(_n(0,0,0,.04,.055,.016),"#b9793f")]),mitt:dt(Vn([_n(0,0,0,.075,.1,.05),_n(.07,.01,0,.03,.05,.03)]),"#ff8fab"),chef:Vn([dt(new he(.185,.19,.15,36).translate(0,.3,0),"#ffffff"),...[...Array(7)].map((a,c)=>dt(new le(.105,18,14).translate(Gn(c/7*6.283)*.125,.44+.015*Oe(c*2),.03+Oe(c/7*6.283)*.125),"#ffffff")),dt(new le(.15,20,16).translate(0,.48,0),"#ffffff")])}}var Vi=null,yi=null,zt=null,YS=1.12,ZS=n=>-.55*ue(0,.35,n)+.6*ue(.35,2.9,n)+.42*ue(3.75,4.7,n)-.47*ue(6.6,7.2,n);function vx(n,e,t){if(n===Du){let r=ue(.05,.35,t)*(1-ue(6.85,7.2,t)),o=ue(.15,.4,t)*(1-ue(2.8,3,t)),a=Oe(t*10.5),c=ue(3.78,3.95,t)*(1-ue(5.85,6.2,t)),l=ue(3.8,3.95,t)*(1-ue(4.6,4.85,t)),h=ue(5.95,6.25,t);return e.yaw=YS*r*(1-.75*ue(6.1,6.5,t)),e.go=ZS(t),e.roll=.13*a*o,e.y=.05*_i(a)*o+.12*gn(3.74,3.92,t)+.05*_i(Oe(t*26))*l+.16*gn(6,6.35,t),e.feet=.45*a*o,e.lie=c,e.sq=.13*gn(3.72,3.95,t)+.05*Oe(t*30)*l,e.swingL=-1.75*r*(1-c)-.5*gn(3.7,3.85,t),e.fl=.15+c*2.75,e.fr=.3+.35*o*Cn(0,-a)+1.9*ue(3.78,3.9,t)*(1-ue(5.7,6,t))+c*.35*Oe(t*30)*(l>.3?1:0),e.hy=.25*ue(3.05,3.2,t)*(1-ue(3.6,3.75,t))-.3*h,e.hx=.18*ue(3.05,3.25,t)*(1-ue(3.6,3.7,t))-.12*o+.05*Oe(t*21)*gn(5,5.8,t),e.eye=l>.3?1.35:1,e.face=t>3.72&&t<4.85?"shock":"",e.smile=t>.3&&t<2.8||t>5.05,e}if(n===Cd){let r=ue(.45,.7,t)*(1-ue(1.6,1.8,t)),o=ue(1.75,1.95,t)*(1-ue(2.45,2.65,t))+ue(4.35,4.6,t)*(1-ue(6.7,6.95,t)),a=ue(1.9,2.2,t)*(1-ue(4.75,5.15,t)),c=ue(2.8,2.95,t)*(1-ue(4,4.1,t)),l=ue(5.05,5.35,t)*(1-ue(6.75,7,t));return e.yaw=1.36*a,e.swing=-1.3*o-1.2*r+.28*Oe(t*13)*r-.3*l,e.swingL=-1.3*o-1.05*r-.3*l,e.fl=.1+.25*c-.32*o-.3*r,e.fr=.1+.25*c-.32*o-.3*r+.2*Gn(t*13)*r,e.pitch=.2*(gn(2.15,2.65,t)+gn(4.25,4.7,t))+.16*c,e.hx=.2*r+.1*c-.1*l,e.roll=.05*Oe(t*13)*r+.06*Oe(t*9)*c+.05*Oe(t*6)*l,e.y=.09*_i(Oe(t*9))*c+.2*gn(4.05,4.3,t)+.05*_i(Oe(t*6))*l,e.sq=.05*Oe(t*18)*c+.09*Oe(t*24)*ue(6.05,6.1,t)*(1-ue(6.5,6.6,t))+.12*gn(4.05,4.3,t),e.puff=ue(5.98,6.05,t)*(1-ue(6.45,6.6,t)),e.eye=t>4.05&&t<4.5?1.35:1.1,e.smile=t>.4&&t<1.7||t>5.1,e}if(n===Mx){let r=t/.4375,o=r%1,a=r&1?-1:1,c=Oe(o*Qt);if(e.smile=!0,r<2)e.yaw=.5*a*c,e.x=.17*a*c,e.roll=-.24*a*c,e.y=.1*_i(Oe(r*2*Qt)),e.fl=1.1+1.2*a*c,e.fr=1.1-1.2*a*c,e.swing=-.8*c,e.swingL=-.8*c,e.hy=-.45*a*c;else if(r<4)e.y=.34*c,e.pitch=-.3*c,e.feet=.95*a*c,e.yaw=-.35*a*c,e.swing=-2.3*(a>0?c:0),e.swingL=-2.3*(a<0?c:0),e.fl=.3+.9*(a>0?c:0),e.fr=.3+.9*(a<0?c:0),e.sq=.1*c-.13*gn(.8,1,o);else if(r<6){let l=(r-4)*Qt*2;e.fr=2.75+.3*Gn(l*2),e.swing=.45*Oe(l*2),e.fl=.75,e.roll=.2*Oe(l),e.x=-.13*Oe(l),e.y=.15*_i(Oe(l)),e.hz=-.25*Oe(l),e.hx=-.15}else if(r<7)e.yaw=6.28318*ue(0,.95,o),e.y=.5*c,e.fl=e.fr=1.65,e.sq=.1*c,e.eye=1.2;else{let l=ue(0,.22,o)*(1-ue(.88,1,o));e.sq=-.26*gn(0,.3,o),e.swing=e.swingL=-1.5*l,e.fl=e.fr=.3-.1*l,e.roll=-.15*l,e.hz=.24*l,e.wide=.35*l,e.y=.05*gn(.35,.55,o)}return e}let i=qr(.56,t)*(1-ue(3.05,3.3,t)),s=sr(1,i);return e.sq=-.2*gn(.2,.6,t)-.12*gn(.78,1,t),e.y=.26*gn(.46,.8,t)+.17*bx(t),e.fl=.18+.4*gn(.25,.6,t)+1.86*i,e.long=.3*s,e.fr=.18+.4*gn(.25,.6,t),e.roll=-.15*i,e.x=.07*s,e.hy=-.9*i,e.hx=-.16*s,e.hz=.13*s,e.smile=t>3.55,e}var bx=n=>ue(.5,.74,n)*(1-ue(3.7,3.95,n)),si=new P,Ls=new P,ir=new P,Xr=new P,Ed=new P(0,1,0),gx=new Q("#ffe27a"),$S=new Q("#fffaf0"),xx=new Q("#fff1de"),yx=new Q("#f3fbff"),_x=(n,e)=>{let t=n.p;if(e.dog&&(e.dog.root.visible=!1),e.kit&&(e.kit.root.visible=e.kit.chef.visible=!1),e.pose&&(e.pose.root.visible=e.pose.arm.visible=!1,t.all[1].visible=t.fl[1].visible=!n.bones),e.kit&&e.kit.mitts.forEach(i=>i.visible=!1),e.bare){for(let i of[t.hat,t.prop,t.bowl])i&&(i.visible=!0);e.bare=!1}};function wx(n,e,t,i,s){let r=n.p;if(t<0||!(e===Du||e===Cd||e===Ad)){r.act&&r.act.on&&(_x(n,r.act),r.act.on=0);return}let o=r.act||={};(o.on!==e||t<o.d)&&(_x(n,o),o.on=e,o.did=0),o.d=t,zt||={soft:new Ge({vertexColors:!0,roughness:.8}),shine:new Ge({vertexColors:!0,roughness:.35}),fire:new pt({color:"#ff9a3a",toneMapped:!1}),pane:new pt({color:"#ffc566",toneMapped:!1})};let a=(E,L,F,z={cast:!0})=>{let O=gi(L,F,z);return E.add(O),O},c=r.g.rotation.y,l=(E,L,F,z=0)=>{let O=c-z,V=r.g.scale.x;return[r.g.position.x+(Gn(O)*E+Oe(O)*F)*V,r.g.position.y+L*V,r.g.position.z+(Gn(O)*F-Oe(O)*E)*V]};if(e===Ad){let E=o.pose||=(()=>{let Y=new Xe,N=new Xe,te=new Xe;r.g.add(Y),r.torso.add(N),N.add(te);let ie=n.dye||"#23272e",ae=(Je,et,J)=>dt((()=>{let j=new le(1,20,26),fe=j.attributes.position;for(let Te=0;Te<fe.count;Te++){let Ee=(1-fe.getY(Te))/2,nt=et*Lu(1,J,Ee);fe.setXYZ(Te,fe.getX(Te)*.036,-Ee*Je,fe.getZ(Te)*nt)}return j.computeVertexNormals(),j})(),(j,fe)=>j.set(fe<-.012?"#eef1f4":ie));N.position.set(.335,.9,0),te.position.y=-.26,a(N,ae(.33,.1,.95),zt.soft),a(te,ae(.54,.1,.68).translate(0,.05,0),zt.soft);let _e=dt(new he(.052,.04,1,16),(Je,et,J)=>Je.set(J>.12?"#eef1f4":"#b07f70"));return{root:Y,arm:N,elbow:te,legs:[-1,1].map(()=>a(Y,_e,zt.soft)),feet:[-1,1].map(Je=>a(Y,Ru.includes(n.wear.sh)?Iu(n.wear.sh,n.wear.ci,Je).scale(1.15,1.15,1.15):Rd(Je),zt.soft)),tail:a(r.torso,Uu(),zt.soft)}})(),L=bx(t),F=qr(.56,t)*(1-ue(3.05,3.3,t)),z=L>.02,O=t>.3&&t<3.6;E.root.visible=z,E.tail.visible=z,r.all[1].visible=!z&&!n.bones;let V=(n.y-r.g.position.y)/r.g.scale.x+.24*gn(.5,.78,t);if([-1,1].forEach((Y,N)=>{let te=Y*(.15+.3*L)-.02*L;Ls.set(Y*.17+.03*L,.16,.02),ir.set(te,V+.035,.03),E.legs[N].position.lerpVectors(Ls,ir,.5),si.subVectors(Ls,ir);let ie=si.length();E.legs[N].scale.set(1,ie,1),E.legs[N].quaternion.setFromUnitVectors(Ed,si.multiplyScalar(1/ie)),E.feet[N].position.set(te,V,0),E.feet[N].rotation.y=(Y<0?-.95:.6)*L,E.feet[N].scale.setScalar(1.15)}),E.arm.visible=O,r.fl[1].visible=!O,E.arm.rotation.set(0,0,.18+.4*gn(.25,.6,t)+1.24*F),E.elbow.rotation.set(-.12*F,0,2.12*F),t>.86&&!o.did){o.did=1,r.fl[0].updateWorldMatrix(!0,!1);let{x:Y,y:N,z:te}=r.fl[0].localToWorld(Ls.set(0,-.52,0));for(let ie=0;ie<9;ie++)Et(Y,N,te,Gn(ie*.7)*1.5,Oe(ie*.7)*1.5,.2,.15,.42,gx,0);for(let ie=0;ie<10;ie++)Et(...l(ie%2?.4:-.4,.04,.05),wn()*2.2,.5+Dn()*.8,wn()*2.2,.16,.5,yx,3)}return}if(e===Du){Vi||=WS();let E=o.dog||=(()=>{let W=new Xe,Z=new Xe;r.g.add(W),W.add(Z);let ce={root:W,lean:Z,neck:a(W,Vi.neck,zt.soft),body:a(Z,Vi.body,zt.soft),tail:a(Z,Vi.tail,zt.soft),head:a(W,Vi.head,zt.shine)};return a(ce.head,Vi.ears,zt.soft),ce.tongue=a(ce.head,Vi.tongue,zt.shine),ce.fore=[-1,1].map(()=>a(W,Vi.fore,zt.soft)),ce.hind=[-1,1].map(()=>a(W,Vi.hind,zt.soft)),ce.rope=new Xe,r.g.add(ce.rope),ce.bits=[...Array(9)].map(()=>a(ce.rope,Vi.link,zt.shine)),ce.heart=a(r.g,Vi.heart,zt.shine),ce})(),L=ue(.15,.4,t)*(1-ue(2.75,2.9,t)),F=ue(2.85,3.05,t)*(1-ue(3.32,3.4,t)),z=ue(3.36,3.44,t)*(1-ue(3.7,3.76,t)),O=ue(3.68,3.76,t)*(1-ue(4.6,4.75,t)),V=ue(4.78,5.02,t),Y=ue(5,5.1,t)*(1-ue(5.75,5.9,t)),N=ue(6,6.35,t)*(1-ue(6.95,7.1,t)),te=ue(0,.25,t)*(1-ue(7.12,7.35,t)),ie=1.12*(1-ue(6.9,7.2,t))+.12*Oe(t*3)*L+.4*ue(3.7,3.85,t)*(1-ue(5.85,6.15,t))+.02*ue(4.55,4.75,t)*(1-ue(5.85,6.15,t));E.root.visible=E.rope.visible=te>.02;let ae=ie-.42*ue(5.95,6.3,t),_e=-.34+.28*ue(3.7,4,t)*(1-ue(5.9,6.25,t))-.3*ue(5.95,6.3,t);E.root.position.set(_e,.05*_i(Oe(t*12))*L+.13*_i(Oe(t*15))*O-r.g.position.y/r.g.scale.x+n.y/r.g.scale.x,ae),E.root.rotation.y=Qt*V-(Qt+.5)*ue(5.9,6.25,t)+.1*Oe(t*2.4)*L,E.root.scale.setScalar(1.36*te);let Le=L*.62+O*1.05,Je=t*(t>3.6?30:12.5);E.lean.position.set(0,.36-.03*F,.14),E.lean.rotation.x=-.74*N+.09*Oe(Je)*O+.12*F,E.tail.position.set(0,.07,-.45),E.tail.rotation.set(-.95+.5*z+.3*N,0,(.55+.35*(Y+N))*Oe(t*24)*(1-F)*(1-z)*(1-.7*O));let et=E.lean.rotation.x,J=.36-.03*F+-.03*Gn(et)+.33*Oe(et),j=.14-.03*Oe(et)-.33*Gn(et);E.fore.forEach((W,Z)=>{W.position.set(Z?.065:-.065,.295,.13),W.rotation.x=Le*Oe(Je+(t>3.6?Z*.5:Z*Qt))-.25*Y*Oe(t*9+Z*2)*.5}),E.hind.forEach((W,Z)=>{W.position.set(Z?.066:-.066,Cn(.075,J-.035),j),W.rotation.set(Le*Oe(Je+Qt+(t>3.6?Z*.5:Z*Qt))-1.36*N,0,(Z?1:-1)*.22*N)});let fe=E.head;fe.position.set(0,.62-.27*F-.1*Y+.035*z+.02*Oe(Je)*O,.29+.07*F+.09*Y),fe.rotation.set(.1+.75*F-.2*z+.1*Oe(t*26)*F+(.1+.28*Oe(t*19))*Y-.12*N,-.35*L*Cn(0,Oe(t*1.9))-.55*z*0,.38*N*(ue(6.3,6.45,t)-0)+.06*Oe(t*6)*L),Xr.set(0,.42,.13),E.neck.position.copy(Xr),si.copy(fe.position).sub(Xr),E.neck.scale.set(1,Cn(.75,sr(1.25,si.length()/.27)),1),E.neck.quaternion.setFromUnitVectors(Ed,si.normalize());let Te=Cn(Y,O*.8,L*.65,N*.7);E.tongue.visible=Te>.05,E.tongue.position.set(0,-.09,.18+.03*Y),E.tongue.rotation.x=.75-1.1*Y*Cn(0,Oe(t*19)),E.tongue.scale.set(1,1,.6+.8*Te);let Ee=Ls.set(0,-.5,0),nt=ir.set(0,.17,-.085);r.fl[0].updateWorldMatrix(!0,!1),E.neck.updateWorldMatrix(!0,!1),r.g.worldToLocal(r.fl[0].localToWorld(Ee)),r.g.worldToLocal(E.neck.localToWorld(nt));let It=.09*(1-O)*(1-z*.4),U=E.bits.length,re=(W,Z)=>Z.lerpVectors(Ee,nt,W).setY(Cn(.03,Lu(Ee.y,nt.y,W)-It*4*W*(1-W)));E.bits.forEach((W,Z)=>{re(Z/U,Xr),re((Z+1)/U,si);let ce=si.distanceTo(Xr);W.position.lerpVectors(Xr,si,.5),W.quaternion.setFromUnitVectors(Ed,si.sub(Xr).multiplyScalar(1/(ce||1))),W.scale.set(1,ce*1.06,1)});let ne=(t-5.15)/1.3;if(E.heart.visible=ne>0&&ne<1,E.heart.visible&&(E.heart.position.set(.05+.07*Oe(ne*9),.85+ne*.75,.75),E.heart.rotation.y=-c+KS(n),E.heart.scale.setScalar(1.5*sr(1,ne*7)*sr(1,(1-ne)*5))),O>.3&&Dn()<i*70&&Et(...l(wn()*.4,.06,.1+wn()*.5),wn()*1.4,.7+Dn(),wn()*1.4,.16+Dn()*.12,.6,yx,4),t>3.38&&!o.did){o.did=1;for(let W=0;W<6;W++)Et(...l(_e,1.05,ae+.3),Gn(W)*.8,.8+Oe(W)*.4,0,.09,.35,gx,0)}return}yi||=qS();let h=o.kit||=(()=>{let E=new Xe,L=new Xe,F=new Xe;r.g.add(E),E.add(L),L.add(F);let z={root:E,oven:L,door:F};return a(L,yi.oven,zt.shine),z.glow=a(L,yi.glow,zt.fire,{}),a(F,yi.door,zt.shine),z.pane=a(F,yi.pane,zt.pane,{}),z.raw=a(E,yi.raw,zt.soft),z.baked=a(E,yi.baked,zt.soft),z.bowl=a(E,yi.bowl,zt.shine),z.spoon=a(E,yi.spoon,zt.soft),z.one=a(E,yi.one,zt.soft),z.chef=a(r.head,yi.chef,zt.soft),z.mitts=r.fl.map(O=>{let V=a(O,yi.mitt,zt.soft);return V.position.set(0,-.5,0),V}),z})();o.bare=!0;for(let E of[r.hat,r.prop,r.bowl])E&&(E.visible=!1);let d=1-ue(7.05,7.3,t),p=qr(.02,t)*d,u=s.yaw;h.root.visible=!0,h.root.rotation.y=-u,h.root.position.y=(n.y-r.g.position.y)/r.g.scale.x,h.chef.visible=!0,h.chef.scale.setScalar(Cn(.01,qr(.12,t)*d)*1.02);let g=1.02,m=-.12,x=-.62;h.oven.position.set(g,0,m),h.oven.rotation.y=x;let f=ue(2.6,3,t)*(1-ue(4.6,5.4,t)),_=f*ue(2.8,3.4,t)*(1-ue(4,4.1,t));h.oven.scale.set(Cn(.01,p)*(1+.02*Oe(t*31)*_),Cn(.01,p)*(1-.03*Oe(t*31)*_),Cn(.01,p));let y=ue(1.95,2.15,t)*(1-ue(2.6,2.75,t))+ue(4.12,4.3,t)*(1-ue(5.2,5.4,t));h.door.position.set(0,.14,.29),h.door.rotation.x=1.5*y;let M=E=>E.set(Oe(u)*.56,.68+.2*ue(5.1,5.4,t)+.03*Oe(t*6)*ue(5.3,5.4,t),Gn(u)*.56),v=E=>E.set(g,.4,m),S=ue(2.2,2.55,t)*(1-ue(4.35,4.68,t));M(Ls),v(ir),si.lerpVectors(Ls,ir,S);let T=qr(1.74,t);for(let[E,L]of[[h.raw,t>1.74&&t<3.4],[h.baked,t>=3.4&&t<7.3]])E.visible=L,E.position.copy(si),E.rotation.set(.32*ue(5.1,5.4,t)*(1-S),Lu(u,x,S),0),E.scale.setScalar(Cn(.01,(E===h.raw?sr(1.15,T):1)*d));let A=qr(.3,t)*(1-ue(1.62,1.76,t));h.bowl.visible=h.spoon.visible=t<1.78&&A>.01,h.bowl.position.set(0,.68,.56),h.bowl.rotation.z=.05*Oe(t*13),h.bowl.scale.setScalar(Cn(.01,A)),h.spoon.position.set(.075*Gn(t*13),.67,.56+.075*Oe(t*13)),h.spoon.rotation.set(.35*Oe(t*13),0,-.35*Gn(t*13)),h.spoon.scale.setScalar(Cn(.01,A));let b=ue(5.55,5.98,t);h.one.visible=t>3.4&&t<5.98,Ls.set(0,.03,.085).applyEuler(h.baked.rotation).add(si),ir.set(0,1.03,.36),h.one.position.lerpVectors(Ls,ir,b),h.one.position.y+=.4*Oe(b*Qt),h.one.position.z+=.16*Oe(b*Qt),h.one.rotation.set(h.baked.rotation.x+b*7,h.baked.rotation.y*(1-b),0),h.one.scale.setScalar(1-.25*b),h.glow.visible=h.oven.visible=p>.02;let w=t>1.85&&t<7;h.mitts.forEach(E=>{E.visible=w,E.scale.setScalar(Cn(.01,sr(1.1,qr(1.85,t))*d))}),JS(t)&&Dn()<i*26&&Et(...l(wn()*.3,.78,.56,u),wn()*.9,.7+Dn()*.8,wn()*.9,.09+Dn()*.08,.6,$S,2.5),(t>2.9&&t<4.1||t>4.2&&t<4.6)&&Dn()<i*(t>4.1?60:12)&&Et(...l(g+wn()*.4+(t>4.1?-.25:0),t>4.1?.6:1,m+(t>4.1?.35:0),u),wn()*.4,.8+Dn()*.6,wn()*.4,.2+Dn()*.18,.9,xx,-.5),t>5.1&&t<6.8&&Dn()<i*9&&Et(...l(wn()*.4,1,.56,u),wn()*.1,.4,wn()*.1,.1,.8,xx,-.3),t>5.98&&t<6.4&&Dn()<i*40&&Et(...l(wn()*.12,1.05,.36,u),wn()*1.2,.5+Dn()*.6,.5+Dn()*.6,.045,.5,new Q("#c9853a"),6)}var JS=n=>n>.55&&n<1.65,KS=n=>n.face||0;var Ul=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,jS=(n,e,t)=>n+(e-n)*t,Ix=n=>Math.min(1,Math.max(0,n)),Hn=(n,e,t)=>(t=Ix((t-n)/(e-n)),t*t*(3-2*t));function or(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=_=>n[Math.min(n.length-1,Math.max(0,_))],[s,r]=i(t),[o,a]=i(t+1),[c,l]=i(t-1),[h,d]=i(t+2),p=o-s,u=Ix((e-s)/p),g=t?(a-l)/(o-c)*p:a-r,m=t<n.length-2?(d-r)/(h-s)*p:a-r,x=u*u,f=x*u;return r*(2*f-3*x+1)+g*(f-2*x+u)+a*(3*x-2*f)+m*(f-x)}var zu=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],Ou=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],Hi=1.42,ns=.735;function Nu(n,e,t,i){let s=[],r=[],o=[];for(let l=0;l<=t;l++)for(let h=0;h<=i;h++){let d=jS(n,e,l/t),p=h/i*2*Math.PI-Math.PI,u=Math.cos(p),g=Math.sin(p),m=Math.max(.002,or(zu,d)),x=1+.1*Hn(.03,.22,d)*(1-Hn(.45,.68,d))*Math.max(0,u),f=1-.07*Hn(.1,.4,d)*(1-Hn(.6,.75,d))*Math.max(0,-u),_=d>.8?1.07:1,y=1+.025*Hn(.35,.55,d)*(1-Hn(.6,.7,d))*Math.pow(Math.max(0,u),8);s.push(g*m*(d>.78?.92:1.02),d*Hi,or(Ou,d)+u*m*x*f*_*y*.97),r.push(h/i,d)}for(let l=0;l<t;l++)for(let h=0;h<i;h++){let d=l*(i+1)+h,p=d+i+1;o.push(d,d+1,p,p,d+1,p+1)}let a=new _t;a.setAttribute("position",new He(s,3)),a.setAttribute("uv",new He(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=t;l++){let h=l*(i+1),d=h+i,p=c.getX(h)+c.getX(d),u=c.getY(h)+c.getY(d),g=c.getZ(h)+c.getZ(d),m=Math.hypot(p,u,g)||1;c.setXYZ(h,p/m,u/m,g/m),c.setXYZ(d,p/m,u/m,g/m)}return a}function Xt(n,e){let t=n.attributes.position,i=new Float32Array(t.count*3),s=new Q;for(let r=0;r<t.count;r++)e(s,t.getX(r),t.getY(r),t.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new ut(i,3)),n}var Pd=new Q("#141920"),QS=new Q("#2b353f"),eT=new Q("#e9ebe8");function Sx(n,e=18,t=24){let i=new le(1,e,t),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),d=s.getZ(c),p=(1-h)/2,u=.118*(1-.28*p)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*p-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*d)*(1-.45*p)+n*.05*Math.sin(p*2.7),-p*.7+.06,d*u-.13*p*p+.02*Math.sin(p*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return Xt(i,(c,l,h,d)=>{let p=o[a++];c.copy(p>-.12?Pd:eT),p<=-.12?c.lerp(Pd,Hn(.52,.66,-h)*.8+Hn(.055,.1,Math.abs(d+.13*h*h))*.6):c.lerp(QS,Hn(.02,.1,d))})}function tT(){let n=new Q("#120d0c"),e=[],t=(i,s,r,o,a,c)=>{let l=new Q(a),h=new le(1,20,16),d=h.attributes.position;for(let p=0;p<d.count;p++){let u=Math.max(0,d.getZ(p)),g=1-.62*u*u;d.setXYZ(p,d.getX(p)*i*g,d.getY(p)*i*c*g-r*u*u*u,d.getZ(p)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),Xt(h,(p,u,g,m)=>p.copy(l).lerp(n,Hn(.25,.8,(m-.185)/s)))};return e.push(t(.038,.165,.028,1.186,"#6e3324",.9)),e.push(t(.031,.135,.004,1.16,"#87452f",.62)),e}var ku=1.232,is=.74;function Id(n,e=1){let t=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*is),c.translate(i*Math.sin(is)*.186,0,.03+Math.cos(is)*.186),t.push(c)};if(n==="happy"){let c=new Ue(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(Xt(c,l=>l.set("#eef2f4")));continue}let r=new Ue(.0375,.0105,10*e|0,30*e|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(Xt(r,c=>c.set("#f3f5f4")));let o=new le(.0345,24*e|0,18*e|0);o.scale(1,1.04,.62),s(Xt(o,(c,l,h)=>{let d=Math.hypot(l,h);c.set("#4b2a18").lerp(new Q("#050405"),1-Hn(.0165,.0195,d)).lerp(new Q("#0a0708"),Hn(.026,.031,d))}));let a=new le(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(Xt(a,c=>c.set("#ffffff")))}return kt(t)}var Px=(n,e,t=0,i=0)=>(n.rotateY(e*is),n.translate(e*Math.sin(is)*(.186+i),t,.03+Math.cos(is)*(.186+i)),n),nT=n=>Xt(new Kt(.0125,.062,4,10).rotateZ(Math.PI/2),e=>e.set("#f3f5f4"));function iT(){let n=[];for(let e of[-1,1])for(let t of[-1,1])n.push(Xt(Px(new Kt(.0105,.062,4,8).rotateZ(t*Math.PI/4),e,0,.012),i=>i.set("#f6f8f8")));return kt(n)}function sT(){let n=new le(.05,20,14).scale(.86,1,.5),e=new le(.03,14,10).scale(1,.55,.5).translate(0,-.022,.014);return kt([Xt(n,t=>t.set("#3a0d10")),Xt(e,t=>t.set("#e2606a"))])}var Nl="#f3ecd9",Fl=(n,e,t,i,s,r=0,o=0)=>{let a=[new Kt(n,e,4,10)];for(let c of[-1,1])for(let l of[-1,1])a.push(new le(n*1.35,10,8).translate(l*n*.8,c*(e/2+n*.4),0));return Xt(kt(a.map(c=>c.index?c.toNonIndexed():c)).rotateX(r).rotateZ(o).translate(t,i,s),c=>c.set(Nl))};function rT(){let n=[];for(let e=0;e<7;e++)n.push(Xt(new le(.05,12,8).scale(1.1,.62,1).translate(0,.28+e*.1,-.1+.06*Math.sin(e*.5)).toNonIndexed(),t=>t.set(Nl)));for(let e=0;e<5;e++){let t=[.17,.23,.25,.23,.17][e];n.push(Xt(new Ue(t,.022,8,26,Math.PI*1.72).rotateZ(Math.PI*1.64).rotateX(Math.PI/2).scale(1,1,.82).translate(0,.42+e*.095,.07).toNonIndexed(),i=>i.set(Nl)))}n.push(Xt(new Ue(.13,.038,10,22).rotateX(1.25).translate(0,.25,-.03).toNonIndexed(),e=>e.set(Nl)));for(let e of[-1,1])n.push(Fl(.026,.15,e*.14,.13,.05,.2,e*.12),Fl(.024,.2,e*.15,.025,.12,Math.PI/2));return kt(n)}function oT(){let n=new le(.185,28,22),e=n.attributes.position;for(let i=0;i<e.count;i++)e.getY(i)<-.05&&e.setX(i,e.getX(i)*.82);n.computeVertexNormals();let t=[Xt(n.translate(0,.16,.02).toNonIndexed(),i=>i.set(Nl))];for(let i of[-1,1])t.push(Xt(Px(new le(.062,18,14).scale(1,1.06,.4),i,ku-ns*Hi,-.004).toNonIndexed(),s=>s.set("#1a1412")));for(let[i,s,r]of[[.04,.165,.17],[.032,.125,.13]])t.push(Xt(new vt(i,r,14).rotateX(Math.PI/2).translate(0,s,.25).toNonIndexed(),o=>o.set("#d8c9a4")));return kt(t)}function aT(){return kt([Fl(.024,.2,0,-.12,0),Fl(.021,.18,0,-.37,-.02,.15),...[-1,0,1].map(n=>Fl(.013,.09,n*.032,-.55,-.05,.25,n*.25))])}function lT(){let n=kt(tT());return n.translate(0,-ns*Hi,0),n}function Lx(n,e){if(!n||n==="none")return null;if(H1.includes(n))return X1(n,e);if(sx.includes(n))return rx(n,e);let t=[],i=(m,x,f=0,_=0,y=.03)=>{m.translate(f,_,y),t.push(Xt(m,typeof x=="function"?x:M=>M.set(x)))},s=new Q(pi[e]),r=new Q("#f4f1ea"),o=(m,x)=>s.clone().lerp(new Q(m),x),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",d=(m,x,f)=>{let _=new le(m,32,18,0,Math.PI*2,0,Math.PI/2);return _.scale(1,x,1),_.translate(0,f,0),_},p=(m,x)=>new Ue(m,x,12,40).rotateX(Math.PI/2),u=m=>{let x=new le(m,22,16),f=x.attributes.position;for(let _=0;_<f.count;_++){let y=f.getX(_)/m,M=f.getY(_)/m,v=f.getZ(_)/m,S=1+.13*Math.sin(y*11+1)*Math.sin(M*12)*Math.sin(v*10+2)+.07*Math.sin(y*23+v*19);f.setXYZ(_,y*m*S,M*m*S,v*m*S)}return x.computeVertexNormals(),x};if(n==="beanie"&&(i(d(.196,.98,.235),(m,x,f)=>m.copy(Math.sin(f*62)>.55?r:s)),i(p(.19,.031).scale(1,1.45,1),a,0,.24),i(u(.052),r,0,.458)),n==="santa"){let m=new vt(.185,.36,30,14),x=m.attributes.position;for(let f=0;f<x.count;f++){let _=(x.getY(f)+.18)/.36,y=1+.05*Math.sin(_*16)*(1-_);x.setX(f,x.getX(f)*y+.2*_*_),x.setZ(f,x.getZ(f)*y),x.setY(f,x.getY(f)-.1*_*_*_)}m.computeVertexNormals(),i(m,s,0,.43),i(p(.186,.042),r,0,.255),i(u(.052),r,.205,.515)}if(n==="bow"){for(let m of[-1,1]){let x=new le(.085,20,14),f=x.attributes.position;for(let _=0;_<f.count;_++){let y=Math.abs(f.getX(_))/.085,M=m*f.getX(_)<0?1-.55*y:1;f.setY(_,f.getY(_)*.8*M),f.setZ(_,f.getZ(_)*.42*M)}x.computeVertexNormals(),x.rotateZ(m*.32),i(x,(_,y,M)=>_.copy(s).lerp(a,.5*Math.max(0,Math.sin(M*160))**6),m*.083,.378,.07)}i(new le(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new vt(.115,.33,30,24),(m,x,f)=>m.copy(Math.sin(f*52)>.1?s:r),0,.485),i(u(.04),r,0,.652)),n==="prop"&&(i(d(.194,.8,.245),(m,x,f,_)=>m.copy(Math.floor((Math.atan2(_-.03,x)/Math.PI+1)*3+.001)%2?s:r)),i(new he(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new he(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new Ue(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let m of[-1,1]){let x=new he(.07,.064,.05,26);x.rotateZ(Math.PI/2*-m),i(x,s,m*.205,.19);let f=new Ue(.052,.017,10,26).rotateY(Math.PI/2);i(f,"#17191e",m*.185,.19)}}if(n==="top"&&(i(new he(.225,.225,.016,40),c,0,.3),i(new Ue(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new he(.152,.134,.25,40),c,0,.43),i(new he(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(d(.198,.85,.24),o("#8f979f",.35)),i(p(.195,.021),h,0,.245);let m=new Ue(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(m,h,0,.24);for(let x of[-1,1]){let f=new vt(.045,.22,16,10),_=f.attributes.position;for(let y=0;y<_.count;y++){let M=(_.getY(y)+.11)/.22;_.setX(y,_.getX(y)+x*-.09*M*M)}f.computeVertexNormals(),f.rotateZ(-x*.85),i(f,"#e6d8b8",x*.24,.345)}}if(n==="crown"){i(new he(.155,.145,.07,36,1),h,0,.345),i(d(.142,.55,.355),s);for(let m=0;m<6;m++){let x=m/6*6.283;i(new vt(.042,.11,10),h,Math.cos(x)*.137,.42,.03+Math.sin(x)*.137),i(new le(.019,12,10),l,Math.cos(x)*.137,.482,.03+Math.sin(x)*.137)}}if(n==="chef"){i(new he(.185,.19,.15,36),(m,x,f)=>m.copy(f<.285?s:r),0,.3);for(let m=0;m<7;m++){let x=m/7*6.283;i(new le(.105,18,14),r,Math.cos(x)*.125,.44+.015*Math.sin(m*2),.03+Math.sin(x)*.125)}i(new le(.15,20,16),r,0,.48)}if(n==="cowboy"){let m=new he(.33,.33,.016,44,1),x=m.attributes.position;for(let M=0;M<x.count;M++){let v=x.getX(M)/.33;x.setY(M,x.getY(M)+.13*v*v*v*v+.03*Math.abs(v)),x.setX(M,x.getX(M)*.92)}m.computeVertexNormals();let f=o("#6b4323",.62);i(m,f,0,.27);let _=new he(.13,.175,.2,36,6),y=_.attributes.position;for(let M=0;M<y.count;M++){let v=(y.getY(M)+.1)/.2;y.setY(M,y.getY(M)-.05*v*Math.exp(-((y.getX(M)/.05)**2))),y.setX(M,y.getX(M)*(1-.12*v))}_.computeVertexNormals(),i(_,f,0,.37),i(new he(.168,.176,.04,36,1,!0),s,0,.3),i(new le(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let m=new he(.3,.3,.018,48,1),x=m.attributes.position;for(let f=0;f<x.count;f++){let _=Math.atan2(x.getZ(f),x.getX(f)),y=Math.hypot(x.getX(f),x.getZ(f))/.3;x.setY(f,x.getY(f)+y*y*(.075+.085*Math.cos(3*_-Math.PI/2+Math.PI)))}m.computeVertexNormals(),i(m,(f,_,y,M)=>f.copy(Math.hypot(_,M-.03)>.275?s:c),0,.27),i(d(.18,.85,.27),c),i(new le(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let f of[-1,1])i(new le(.0115,8,8),"#0a0a0c",f*.017,.35,.219),i(new he(.009,.009,.13,6).rotateZ(f*.95),r,0,.305,.205)}if(n==="wizard"){let m=new vt(.17,.5,34,18),x=m.attributes.position;for(let _=0;_<x.count;_++){let y=(x.getY(_)+.25)/.5;x.setX(_,x.getX(_)*(1+.05*Math.sin(y*24))-.13*y*y*y),x.setZ(_,x.getZ(_)*(1+.05*Math.sin(y*24))-.05*y*y)}m.computeVertexNormals();let f=o("#0b0a26",.5);i(m,f,0,.5),i(new he(.3,.31,.016,44),f,0,.262),i(new he(.163,.172,.045,34,1,!0),h,0,.292);for(let _=0;_<9;_++){let y=_*2.4,M=.36+_*.032,v=.172*(1-(M-.25)/.5)+.006;i(new js(.017),"#ffe27a",Math.cos(y)*v-.13*((M-.25)/.5)**3,M,.03+Math.sin(y)*v)}}if(n==="shark"){let m=o("#5d7384",.55),x=new le(.235,36,24,0,Math.PI*2,0,Math.PI*.56),f=x.attributes.position;for(let y=0;y<f.count;y++){let M=f.getZ(y)/.235;f.setZ(y,f.getZ(y)*(M>0?1.28:1.1)),f.setY(y,f.getY(y)*(.98-.2*Math.max(0,M)))}x.computeVertexNormals(),i(x,m,0,.235);let _=new vt(.085,.2,4).scale(.25,1,1);_.rotateX(-.45),i(_,m,0,.52,-.05);for(let y of[-1,1])i(new le(.03,14,10),r,y*.165,.345,.15),i(new le(.016,10,8),"#0a0a0c",y*.181,.35,.17);for(let y=0;y<15;y++){let M=-.35+y/14*3.84;i(new vt(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(M)*.218,.178,.03+Math.sin(M)*(Math.sin(M)>0?.285:.24))}}if(n==="halo"&&(i(new Ue(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new Ue(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),l,0,.572)),n==="duck"){let m="#ffd02e";i(new le(.125,26,18).scale(1,.78,1.2),m,0,.4,.02);let x=new vt(.05,.11,14).rotateX(-.9);i(x,m,0,.46,-.13),i(new le(.083,24,18),m,0,.545,.1),i(new le(.034,16,10).scale(1.15,.45,1.3),"#ff7a1c",0,.532,.19);for(let f of[-1,1])i(new le(.0145,10,8),"#0a0a0c",f*.04,.568,.166),i(new le(.055,16,12).scale(.35,.7,1.15),"#f2b90f",f*.118,.415,0);i(p(.128,.02),s,0,.345,.02)}if(n==="cake"){i(new he(.175,.175,.13,40,6),(m,x,f)=>m.copy(f>.335&&f<.36?r:s),0,.345),i(new he(.18,.18,.02,40),r,0,.415),i(new he(.112,.112,.095,34,4),o("#ffffff",.55),0,.47);for(let m=0;m<10;m++)i(new le(.02,12,8),r,Math.cos(m*.628)*.17,.405-m%2*.022,.03+Math.sin(m*.628)*.17);for(let m=0;m<5;m++){let x=Math.cos(m*1.257)*.07,f=.03+Math.sin(m*1.257)*.07;i(new he(.009,.009,.085,8),m%2?"#58c7ff":"#ff6fa5",x,.56,f),i(new le(.015,10,8).scale(.8,1.5,.8),"#ffc53a",x,.62,f)}}if(n==="cactus"){let m=(f,_)=>{let y=f.attributes.position;for(let M=0;M<y.count;M++){let v=Math.atan2(y.getZ(M),y.getX(M)),S=1+.1*Math.cos(v*9);y.setX(M,y.getX(M)*S),y.setZ(M,y.getZ(M)*S)}return f.computeVertexNormals(),f},x="#2f8f4a";i(new he(.15,.115,.12,30),s,0,.345),i(p(.15,.018),l,0,.405),i(m(new Kt(.075,.2,8,36)),x,0,.53);for(let f of[-1,1])i(new Kt(.032,.07,6,16).rotateZ(1.571),x,f*.1,.5+f*.035),i(new Kt(.034,.08,6,16),x,f*.145,.555+f*.035);for(let f=0;f<5;f++)i(new le(.024,10,8),"#ff7ab8",Math.cos(f*1.257)*.027,.71,.03+Math.sin(f*1.257)*.027);i(new le(.018,10,8),"#ffd83d",0,.722)}if(n==="ufo"){i(new le(.21,40,16).scale(1,.24,1),"#aab4bd",0,.56),i(new le(.1,28,18).scale(1,.95,1),l,0,.6),i(new he(.075,.12,.04,30),s,0,.51);for(let m=0;m<8;m++)i(new le(.021,12,8),m%2?"#fff27a":s,Math.cos(m*.785)*.188,.562,.03+Math.sin(m*.785)*.188);i(new he(.006,.006,.09,6),"#5d666e",0,.72),i(new le(.018,12,8),"#ff4d4d",0,.77)}if(!t.length)return null;let g=Dx(t);return n!=="phones"&&(g.translate(0,-.24,0),g.rotateX(-.13),g.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),g}var Dx=n=>kt(n.some(e=>!e.index)?n.map(e=>e.index?e.toNonIndexed():e):n),Bl=n=>or(zu,n/Hi),Tx=n=>or(Ou,n/Hi)+Bl(n);function Ex(n,e){if(!n||n==="none")return null;if(ex.includes(n))return nx(n,e,Bl);if(hx.includes(n))return ux(n,e,Bl);let t=[],i=(l,h,d=0,p=0,u=0)=>{l.translate(d,p,u),t.push(Xt(l,typeof h=="function"?h:g=>g.set(h)))},s=new Q(pi[e]),r=new Q("#f6f4ee"),o=(l,h)=>s.clone().lerp(new Q(l),h),a=o("#05070c",.5),c=(l,h,d,...p)=>new he(l,h,d,26,...p);if(n==="shades"){for(let h of[-1,1]){let d=new Ue(.06,.0125,10,30),p=new le(.06,22,14).scale(1,1,.3);for(let g of[d,p])g.scale(1.12,.95,1),g.rotateY(h*.68),g.translate(h*.127,.19,.188);i(d,s),i(p,"#07080b");let u=new Rt(.012,.016,.2);u.rotateY(h*.12),i(u,s,h*.2,.2,.06)}let l=new Ue(.062,.011,8,16,Math.PI);i(l,s,0,.185,.232)}if(n==="pack"){let l=new Bt(.4,.46,.22,4,.08);i(l,s,0,.62,-.43),i(new Bt(.3,.2,.1,3,.04),a,0,.52,-.56),i(new Bt(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new le(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let d=new Ue(.24,.024,8,26,Math.PI*1.1);d.rotateY(Math.PI/2),d.rotateX(-.1),i(d,a,h*.2,.73,-.14)}}if(n==="cape"){let d=new hn(1,1,26,16),p=d.attributes.position;for(let u=0;u<p.count;u++){let g=p.getX(u)*2,m=.5-p.getY(u),x=.97-m*.88,f=g*(1.12+.25*m),_=Math.max(.235+.3*Math.pow(m,.55),Bl(x/.95)+.05)+.035*(1+Math.sin(g*13))*m;p.setXYZ(u,Math.sin(f)*_,x,-Math.cos(f)*_*1.02-.01)}d.computeVertexNormals(),i(d,(u,g,m)=>u.copy(s).lerp(r,m<.14?.8:0)),i(new Ue(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let l=new le(.42,84,60),h=l.attributes.position;for(let d=0;d<h.count;d++){let p=h.getZ(d);h.setXYZ(d,h.getX(d)*.93,h.getY(d)*1.02,p>0?p*.1:p*.72)}l.computeVertexNormals(),i(l,(d,p,u,g)=>{let m=Math.atan2(u-.56,p),x=Math.hypot(p,u-.56),f=x<.17?Math.abs(x-.16)<.012:Math.abs(Math.sin(m*3))<.07||Math.abs(x-.33)<.014;d.copy(f?a:s).lerp(r,f?0:.12*(x<.16?1:0))},0,.56,-.24),i(new Ue(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let l of[-1,1])i(c(.1,.1,.4),s,l*.125,.62,-.44),i(new le(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,l*.125,.82,-.44),i(c(.06,.1,.09),"#4b5058",l*.125,.375,-.44),i(c(.103,.103,.035),r,l*.125,.52,-.44);i(new Bt(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new le(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="tube"&&i(new Ue(.47,.105,18,60).rotateX(Math.PI/2),(l,h,d,p)=>l.copy(Math.floor((Math.atan2(p,h)/Math.PI+1)*4%8)%2?r:s),0,.42,0),n==="fish"){let l=u=>u.rotateZ(.95).translate(0,.62,-.4),h=o("#9fc3d6",.35),d=new le(1,34,22).scale(.15,.4,.1),p=r;i(l(d),(u,g,m,x)=>u.copy(h).lerp(p,Math.sin(g*60)*Math.sin(m*60)>.35?.35:0));for(let u of[-1,1])i(l(new vt(.085,.2,16).scale(1,1,.3).rotateZ(Math.PI+u*.5).translate(u*.06,-.46,0)),a);i(l(new vt(.07,.2,14).scale(1,1,.25).rotateZ(-1.2).translate(.16,.02,0)),a);for(let u of[-1,1])i(l(new le(.032,14,10).translate(-.045,.25,u*.075)),r),i(l(new le(.018,10,8).translate(-.045,.25,u*.099)),"#0a0a0c")}if(n==="wings")for(let l of[-1,1])for(let h=0;h<2;h++)for(let d=0;d<7;d++){let p=(h?.34:.56)*(1-d*.075),u=new le(1,12,10).scale(.055,p/2,.016);u.translate(0,-p/2,0),u.rotateZ(l*(2.15-d*.235)),i(u,(g,m,x)=>g.copy(r).lerp(s,h?.55:.12),l*(.09+d*.012),.86-d*.012,-.37-h*.022)}return t.length?Dx(t):null}var cT=n=>{let e=new le(1,14,8);return e.scale(.17,.008,.03),Xt(e,t=>t.set(pi[n]).lerp(new Q("#fff"),.25))};function hT(n){let e=new Ue(.4,.125,14,44);e.rotateX(Math.PI/2);let t=new Q(n),i=new Q("#fffaf0");return Xt(e,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?t:i))}function uT(){let n=new Qn;for(let e=0;e<10;e++){let t=e%2?.035:.08,i=e/10*6.283+Math.PI/2;n[e?"lineTo":"moveTo"](Math.cos(i)*t,Math.sin(i)*t)}return new il(n)}function Rd(n){let e=[],t=new le(1,14,10),i=t.attributes.position;for(let s=0;s<i.count;s++)i.setXYZ(s,i.getX(s)*.085,Math.max(-.01,i.getY(s)*.05),i.getZ(s)*.11);t.translate(0,.014,0),t.computeVertexNormals(),e.push(Xt(t,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new Kt(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+n*.1),e.push(Xt(o,(c,l,h,d)=>c.set("#c0907f").lerp(new Q("#5a3f39"),Hn(.03,0,h)*.6)));let a=new vt(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+n*.1),e.push(Xt(a,c=>c.set("#1b1615")))}return kt(e)}function Uu(){let n=new vt(.1,.34,12);return n.scale(1,1,.32),n.rotateX(-2.2),n.translate(0,.1,-.37),Xt(n,e=>e.copy(Pd))}var fT=["cone","wizard","party","chef","top","cactus","cake","freeze","plunger","lights","driver","octo","santa","ufo","antlers","space"],dT=(n,e)=>kt([...[-1,1].map(t=>Iu(n,e,t).scale(...Array(3).fill(n==="clown"?1.04:1.2)).translate(t*.155,0,.1)),Uu()].map(t=>(t.deleteAttribute("uv"),t))),pT=()=>kt([...[-1,1].map(n=>Rd(n).translate(n*.15,0,.14)),Uu()]);function Ux(n){let t=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,d=s/128,p=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,d*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(d*2))%2:n==="zig"?(d*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+d*2)%1<.45:n==="race"?Math.abs(d*2%1-.5)<.2:0;t[l]=t[l+1]=t[l+2]=Math.min(255,c),t[l+3]=p?0:255}let i=new wr(t,128,128);return i.wrapS=i.wrapT=Zs,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=Ki,i.magFilter=Pn,i.anisotropy=4,i.needsUpdate=!0,i}function Ax(n=1){let e=new Ue(.205,.06,12*n|0,36*n|0);{let r=e.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}e.rotateX(Math.PI/2),e.translate(0,1.045,0);let t=[e],i=(r,o,a,c)=>{let l=new Rt(.125,r,.032,4,8,1),h=l.attributes.position;for(let d=0;d<h.count;d++){let p=.5-h.getY(d)/r,u=(1.02-p*r)/Hi,g=or(zu,u);h.setZ(d,h.getZ(d)+or(Ou,u)+g*.97*(1+.1*(1-Hn(.45,.68,u)))*Math.cos(Math.min(1,o/g))+.034+.008*Math.sin(p*9+o*20)),h.setX(d,h.getX(d)*(1+.12*p))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),t.push(l),n===1)for(let d=0;d<6;d++){let p=new he(.007,.009,.07,5),u=(1-r)/Hi;p.translate((d-2.5)*.023,-r/2-.03,or(Ou,u)+or(zu,u)*1.04+.04),p.rotateZ(a),p.translate(o,1.02-r/2,c),t.push(p)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=kt(t);return s.computeVertexNormals(),s}var rr;function Nx(){let n=new Ge({color:"#d8f1ff",transparent:!0,opacity:1,roughness:.04,envMapIntensity:1.6,depthWrite:!1});return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float gv = 1. - saturate(dot(normal, normalize(vViewPosition))); diffuseColor.a = .07 + .8 * pow(gv, 2.6) + .9 * smoothstep(.93, .97, dot(normal, normalize(vec3(-.45, .55, .7))));
 outgoingLight += .35 * pow(gv, 3.);
#include <opaque_fragment>`)},n}function Fu(n,e){return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${e};
#include <opaque_fragment>`)},n}function na(){if(rr)return rr;let n=Fi("skin_c",1),e=Fi("skin_n"),t=s=>(s.translate(0,-ns*Hi,0),s),i=Fi("ice_n");rr={body:{hi:Nu(0,ns+.035,44,44),lo:Nu(0,ns+.035,20,22)},head:{hi:t(Nu(ns-.035,1,28,38)),lo:t(Nu(ns-.035,1,15,22))},hg:lT(),feet:pT(),fl:[-1,1].map(s=>({hi:Sx(s),lo:Sx(s,8,10)})),scarf:{hi:Ax(),lo:Ax(.55)},eye:{hi:Id(),lo:Id("",.5)},happy:Id("happy"),prop:{},star:uT(),rings:{},hats:{},gear:{},pats:{},sheet:new Ge({vertexColors:!0,roughness:.75,side:Dt}),mstar:new pt({color:"#ffd83d",side:Dt,toneMapped:!1}),ring:new Ge({vertexColors:!0,roughness:.28}),cloth:new Ge({vertexColors:!0,roughness:.55}),wool:Fu(new Ge({vertexColors:!0,roughness:1,bumpMap:Ux("solid"),bumpScale:2.6}),".7"),yarn:Fu(new Ge({vertexColors:!0,roughness:1,side:Dt}),".6"),ball:new Pi(.36,4),skin:O0(Fu(new Ge({map:n,normalMap:e,normalScale:new ee(.55,.55),roughness:.6}),"1.1")),wing:Fu(new Ge({vertexColors:!0,normalMap:e,normalScale:new ee(.45,.45),roughness:.55,side:Dt}),".8"),gloss:new Ge({vertexColors:!0,roughness:.16}),foot:new Ge({vertexColors:!0,roughness:.5}),ghost:new Ge({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),coal:new Ge({color:"#161413",roughness:1,normalMap:i,normalScale:new ee(1.4,1.4)}),stone:new Ge({color:"#8d949b",normalMap:i,normalScale:new ee(2.2,2.2),roughness:.92}),mw:new Ge({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new ee(1.2,1.2)})};{let s=rr.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}rr.ball.computeVertexNormals()}return rr}function Fx(n,e){let t=na(),i=n+e;if(t.pats[i])return t.pats[i];let s=t.pats["t"+e]||=Ux(e),r=new Ge({color:pi[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},t.pats[i]=r}function mT(n){let e=na(),t=e.coats||={};if(t[n])return t[n];let i=new Q(pi[n]),s=i.r*.3+i.g*.59+i.b*.11,r=(o,a)=>{let c=o.map?O0(o.clone()):o.clone();return c.onBeforeCompile=l=>{l.uniforms.uTint={value:i},l.uniforms.uRim={value:a},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint; uniform float uRim;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`).replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>"coat",c};return t[n]={skin:r(e.skin,.8),wing:r(e.wing,.6),foot:r(e.foot,0)}}var gT=.05,Bu=1.2;function xT(n,e){let t=na(),i=e.f===0?mT(n):t,s=new Xe,r=new Xe,o=new Xe,a=new Xe;s.add(r),r.add(o,a),o.scale.set(1.02,.9,1.02),a.position.y=.925,a.scale.setScalar(Bu);let c=[],l=(_e,Le,Je=o,et={})=>{let J=gi(_e,Le,{receive:!0,...et});return J.base=Le,Je.add(J),c.push(J),J},h={cast:!0,mirror:!0};l(t.body,i.skin,o,h);let d=Ru.includes(e.sh);l(d?t.gear["sh"+e.sh+n]||=dT(e.sh,n):t.feet,t.foot,o,d?{cast:!0}:{}).scale.set(1.12,d?1.12:1.3,1.12);let p=lx.includes(e.p),u=$1.includes(e.p)||p,g=K1.includes(e.p),m=u?l(t.gear[e.p+n]||=p?cx(e.p,n):J1(e.p,n,Tx),e.p==="medal"||p?t.ring:t.cloth,o,h):g?l(t.gear[e.p+n]||=Q1(e.p,n,Tx,Bl),j1.includes(e.p)?t.yarn:e.p==="candy"?t.ring:t.sheet,o,h):l(t.scarf,Fx(n,"solid"),o,{mirror:!0});m.scale.set(g?1.03:p?1:1.12,g?1.06:1,g?1.03:p?1:1.12),g&&(m.position.y=-.05);let x=["fair","check","leo","zig"].includes(e.p);x&&e.h==="space"?m.position.y=-.13:x&&["tache","dork"].includes(e.e)&&(m.position.y=-.1),m.tuck=u||g?.08:.45,l(t.head,i.skin,a,h),l(t.hg,t.gloss,a,{mirror:!0});let f=l(t.eye,t.gloss,a,{mirror:!0}),_=l(t.happy,t.gloss,a);f.position.y=_.position.y=ku-ns*Hi,_.visible=!1;let y=[l(t.fl[0],i.wing,o,{cast:!0}),l(t.fl[1],i.wing,o,{cast:!0})];y[0].position.set(-.335,.9,0),y[1].position.set(.335,.9,0),y.forEach(_e=>_e.scale.set(1.1,.92,1.1));let M=e.h&&e.h!=="none"?t.hats[e.h+n]||=Lx(e.h,n):null,v=null,S=null,T=null,A=e.h==="shark"&&Td.includes(e.e);M&&(T=l(M,["beanie","santa",...W1].includes(e.h)?t.wool:t.cloth,a,h));let b=e.x&&e.x!=="none"&&e.x!=="shades"?t.gear[e.x+n]||=Ex(e.x,n):null;if(b&&l(b,e.x==="cape"||e.x==="wings"?t.sheet:t.cloth,o,e.x==="cape"?{...h,ink:!1}:h),b&&e.x==="balloons"&&fT.includes(e.h)){let _e=c[c.length-1];_e.rotation.x=-.34,_e.position.set(0,.07,.3)}A&&T.position.set(0,.075,-.02);let w=e.e&&e.e!=="none"?e.e:e.x==="shades"?"shades":null;if(w){let _e=w==="shades"?t.gear[w+n]||=Ex(w,n):Y1.includes(w)?t.gear[w+n]||=Z1(w,n):ox.includes(w)?t.gear[w+n]||=ax(w,n):null,Le=_e&&l(_e,["shades","goggles","monocle","clownnose","googly","cukes","grill","laser"].includes(w)?t.gloss:t.cloth,a,h);Td.includes(w)&&(S=Le),Le&&w==="carrot"&&e.h==="space"&&(Le.scale.set(.9,.9,.42),Le.position.set(0,.014,.105))}let E=e.h==="space"?l(t.bubble||=q1(),t.glass||=Nx(),a,{order:4}):null,L=null;e.x==="key"&&(L=l(t.keyG||=ix(),t.gloss,o,h),L.position.set(...tx)),e.h==="prop"&&(v=l(t.prop[n]||=cT(n),t.cloth,a),v.position.set(0,.515,0));let F=ku-ns*Hi,z=[-1,1].map(_e=>{let Le=new Xe,Je=l(t.brow||=nT(),t.gloss,Le);return Le.rotation.y=_e*is,Le.position.set(_e*Math.sin(is)*.2,F+.068,.03+Math.cos(is)*.2),a.add(Le),Le.visible=!1,Le.b=Je,Le}),O=l(t.ko||=iT(),t.gloss,a),V=l(t.wail||=sT(),t.gloss,a);O.position.y=F,O.visible=!1,V.position.set(0,F-.118,.208),V.visible=!1;let Y=[0,1,2,3].map(()=>{let _e=l(t.tear||=new le(.02,10,8).scale(1,1.35,1),t.drop||=new Ge({color:"#7fd0ff",roughness:.05,emissive:"#2a86c8",emissiveIntensity:.35}),a);return _e.visible=!1,_e}),N=[l(t.sb||=rT(),t.boneM||=new Ge({vertexColors:!0,roughness:.55}),o,h),l(t.sh||=oT(),t.boneM,a,h),...y.map(_e=>l(t.sa||=aT(),t.boneM,_e,{cast:!0}))];N.forEach(_e=>{_e.visible=!1});let te=l(t.rings[n]||=hT(pi[n]),t.ring,r);te.position.y=.34,te.visible=!1;let ie=new Xe;for(let _e=0;_e<4;_e++)ie.add(gi(t.star,t.mstar));ie.position.y=.62,a.add(ie),ie.visible=!1;let ae={g:s,tilt:r,head:a,torso:o,fl:y,all:c,eye:f,happy:_,ring:te,prop:v,key:L,bowl:E,stars:ie,brows:z,ko:O,mouth:V,tears:Y,sk:N,spec:S,hat:T};return ae.drip=fx(ae,e,n),ae}var $e=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Gt=(n,e,t)=>t>n&&t<e?Math.sin((t-n)/(e-n)*Math.PI):0,yT={angry:{a:.5,y:-.016,lid:.8},sad:{a:-.5,y:.006,lid:.9,m:.62},shock:{a:-.18,y:.034,e:1.12,m:1},smug:{a:.12,y:.004,lid:.55},ko:{a:-.3,y:.02,m:.55}},Bx=3.5,Cx=n=>Dl[n]||(n===Rs||n===Cu?vd:Bx);function Rx(n,e){let t={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(Dl[n])return vx(n,t,e);if(n>=Rs)return G1(n,t,e);if(n===0){let i=e*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Gt(1.5,2.3,e),o=Math.sin(i);t.y=s*.34+r*.55,t.sq=s<.3?-(.3-s)*.75:.07,t.roll=.26*o*(1-r),t.x=.12*o,t.yaw=6.28318*$e(1.5,2.3,e),t.fl=1.75+.75*o,t.fr=1.75-.75*o,r&&(t.fl=t.fr=2.5),t.hz=-.35*o,t.hx=-.12,t.smile=!0}else if(n===1){let i=Math.sin(e*14),s=$e(1.55,1.8,e)*(1-$e(2.95,3.25,e));t.pitch=.1*(1-s),t.hx=.1+.1*Math.sin(e*2.6)-.45*s+.05*i,t.hy=.3*Math.sin(e*3.2),t.sq=-.12+.05*i,t.roll=.06*Math.sin(e*2.4)+s*.1*Math.sin(e*21),t.fl=.06+s*(1.5+.8*Math.sin(e*21)),t.fr=.06+s*(1.5-.8*Math.sin(e*21)),t.lie=s,t.eye=.42}else if(n===3){let i=$e(.35,1.05,e),s=$e(1.5,2.25,e),r=Gt(.35,1.05,e),o=Gt(1.5,2.25,e),a=Gt(.1,.38,e)+Gt(1.2,1.52,e),c=Gt(1.03,1.3,e)+Gt(2.23,2.55,e);t.y=1.25*r+1.7*o,t.flip=-6.28318*(i+s),t.yaw=6.28318*s,t.sq=-.32*a-.3*c+.1*(r+o),t.fl=t.fr=.3+2*Math.max(r,o)+2.1*$e(2.4,2.65,e),t.smile=e>2.4,t.eye=1.25,t.hx=-.15*$e(2.4,2.6,e)}else if(n===4){let i=$e(.05,.3,e)*(1-$e(3.05,3.35,e)),s=e*8.6;t.lie=i,t.flip=.42*Math.sin(s)*i,t.y=.16*Math.abs(Math.sin(s))*i,t.z=(.55*Math.sin(e*1.9)-.1)*i,t.sq=.16*Math.sin(s+1.2)*i,t.fl=t.fr=1.5+.5*Math.sin(s+2),t.hx=-.35*Math.sin(s-.8)*i-.15,t.eye=1.15,t.smile=e%1.2>.75,t.yaw=.9*Math.sin(e*1.1)*i}else if(n===5){let i=$e(.1,.35,e)*(1-$e(2.35,2.5,e)),s=$e(2.35,2.85,e),r=Math.sin(e*11);t.yaw=1.5708*i+12.56637*s,t.z=(.85-1.7*$e(.3,2.35,e))*i,t.pitch=(-.13+.05*r)*i,t.roll=.05*r*i,t.hx=(.16*Math.sin(e*5.5)+.06)*i,t.sq=-.05*Math.abs(r)*i,t.fl=.25+.35*i*(r>0?1:0),t.fr=.25+.35*i*(r>0?0:1)+2.45*$e(2.8,2.95,e),t.hz=-.28*$e(2.8,2.95,e),t.smile=e>2.85,t.y=.28*Gt(2.35,2.85,e),t.feet=.5*r*i}else if(n===6){let i=$e(.25,.6,e)*(1-$e(2.55,2.95,e)),s=$e(.5,1.3,e)+$e(1,2.6,e)*3;t.flip=Math.PI*i,t.y=.3*Gt(.2,.62,e)+.35*Gt(2.5,3,e)+.02*i*Math.abs(Math.sin(e*16)),t.yaw=6.28318*s,t.sq=-.2*Gt(.05,.3,e)-.25*Gt(2.92,3.2,e),t.fl=t.fr=.4+1.1*i+2*$e(2.95,3.1,e),t.feet=.7*Math.sin(e*13)*i,t.eye=1.3,t.smile=e>2.95}else if(n===7){let i=$e(.1,.35,e)*(1-$e(2.5,2.7,e)),s=e*7.5,r=Gt(1.35,2.35,e),o=$e(2.65,2.85,e);t.pitch=.42*i,t.yaw=1.1*Math.sin(e*1.6)*i,t.roll=.2*Math.sin(s)*i,t.fl=.4+1.35*i*(1+Math.sin(s))+.1,t.fr=.4+1.35*i*(1-Math.sin(s))+2.1*o+.35*o*Math.sin(e*22),t.sq=-.62*r,t.x=.16*Math.sin(s*.5)*i,t.hy=.55*Math.sin(s*.5)*i,t.hx=-.2*i,t.y=.05*Math.abs(Math.sin(s))*i+.22*Gt(2.4,2.75,e),t.eye=r>.5?.5:1.1,t.smile=o>.5}else if(n===8){let i=$e(1.25,1.55,e)*(1-$e(2.95,3.25,e)),s=Math.sin(e*27),r=$e(.05,.2,e)*(1-$e(1.1,1.3,e));t.yaw=1.05*i,t.flip=-1.42*i,t.y=-.2*i+.05*Math.abs(s)*(1-i)+.03*Math.abs(s)*i,t.pitch=-.2*r+.07*s*r,t.sq=.09*s,t.fr=.25+1.45*r+i*.35,t.fl=.15+i*(.3+.25*Math.abs(s)),t.swing=-1.25*r,t.hx=-.3*r-.1*s,t.hz=.12*Math.sin(e*9),t.roll=.2*Math.sin(e*7)*i,t.feet=.5*Math.sin(e*19)*i,t.smile=!0}else if(n===9){let i=$e(.3,.62,e)*(1-$e(2.7,2.95,e)),s=Math.sin((e-.7)*6.2);t.yaw=1.2*i,t.flip=-1.5*i,t.y=-.23*i+.45*Gt(2.66,3.05,e)+.1*Gt(.3,.6,e),t.sq=-.2*Gt(.58,.85,e),t.fl=t.fr=.3+(.95+.85*s)*i+2.2*$e(2.8,3,e),t.feet=.3*s*i,t.hz=.1*s*i,t.smile=e>.7,t.hx=-.15*$e(2.8,3,e)}else if(n===10){let s=[[0,1.57,.2,0,0],[.6,1.57,1.57,.7,0],[.6,.2,1.57,-.7,0],[-.6,.2,2.6,-.7,.22],[-.6,1.57,2.6,.5,-.22],[0,2.6,1.57,0,0],[0,1.57,1.57,.8,.2],[0,1.57,1.57,-.8,-.2]],r=Math.min(7,Math.floor(e/.32)),o=s[Math.max(0,r-1)],a=s[r],c=$e(0,.09,e-r*.32),l=$e(2.62,3.05,e),h=d=>o[d]+(a[d]-o[d])*c;t.yaw=h(0),t.fl=h(1)*(1-l)+.05*l,t.fr=h(2)*(1-l)+.05*l,t.hy=h(3)*(1-l),t.hz=h(4)*(1-l),t.sq=.06*Gt(0,.12,e-r*.32)-.12*l,t.hx=.62*l,t.pitch=.24*l,t.eye=l>.5?.12:1.1}else if(n===11){let i=$e(1.15,1.5,e)*(1-$e(3.05,3.3,e)),s=$e(0,.15,e)*(1-$e(1.05,1.2,e)),r=e>2.55&&e<3.05;t.yaw=6.28318*$e(.25,1.15,e),t.roll=.24*Math.sin(e*9)*s+1.5*i,t.x=.1*Math.sin(e*9)*s,t.y=.4*i+.13*Gt(1.48,1.68,e)+.35*Gt(3,3.3,e),t.fr=.1+2.3*s+.6*i+.7*Gt(1.95,2.2,e),t.fl=.1+.2*i,t.hx=-.4*s-.15*i,t.feet=.5*Gt(1.95,2.2,e),t.sq=-.16*Gt(1.48,1.72,e),t.face=e<1.2?"shock":e>1.4&&!r&&e<3.05?"ko":"",t.hy=r?.5*Math.sin((e-2.55)*12):0,t.smile=e>3.1}else if(n===12){let i=$e(0,.5,e)*(1-$e(.75,.82,e)),s=e>.75&&e<1.75,r=e>=1.75&&e<2.8,o=$e(2.8,3.12,e);t.sq=-.34*i+(e>.8&&e<1.2?.25:0)-.16*Gt(1.75,1.95,e),t.x=.03*Math.sin(e*70)*i,t.y=s?5.2*Math.sin(Math.PI*(e-.75)/1):0,t.flip=3.14159*($e(1.15,1.45,e)+o),e>1.45&&e<2.8&&(t.y+=-.12),t.y+=.75*Gt(2.78,3.15,e)-(e>=2.8?.12*(1-o):0),t.fl=t.fr=r?1.2+.7*Math.sin(e*24):s?e<1.2?.05:2.4:.3+.5*i+2.2*$e(3.05,3.2,e),r&&(t.fr=1.2-.7*Math.sin(e*24),t.roll=.13*Math.sin(e*17),t.feet=.6*Math.sin(e*24)),t.eye=1.3,t.face=s?"shock":"",t.smile=e>3.1}else{let i=1-$e(1.4,1.6,e),s=$e(1.42,1.62,e)*(1-$e(2.6,2.78,e)),r=$e(2.72,2.9,e),o=Math.sin(e*19);t.yaw=Math.PI*$e(0,.25,e)+Math.PI*3*$e(1.45,2.8,e),t.roll=.36*o*i,t.x=-.13*o*i,t.y=.08*Math.abs(o)*i+.6*Gt(2.66,3.02,e),t.pitch=.28*i,t.lie=s,t.fl=1.1*i+1.5*s+2.45*r,t.fr=t.fl,t.hy=1.15*i*(e%.9<.45?1:-1)*$e(.2,.35,e),t.hz=.2*o*i,t.smile=r>.5||e>.3&&e<1.4&&e%.9>.3,t.eye=s>.5?1.3:1,t.hx=-.2*r}return t}var Gu=class{constructor(e,t={}){pi[t.c]&&(e=t.c),this.p=xT(e,t),this.wear={ci:e,...t},this.dye=t.f===0?pi[e]:null,ru(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}haunt(e){if(!e==!this.spook)return;if(this.spook=!1,this.effect(""),!e){this.p.halo&&(this.p.halo.visible=!1);return}this.bare(!1),this.whole(),this.effect("ghost"),this.spook=!0;let t=na();this.dizzy=0;let i=this.p.halo||=(()=>{let s=gi(t.hats["halo"+this.wear.ci]||=Lx("halo",this.wear.ci),t.gloss,{});return this.p.head.add(s),s})();i.visible=!0}whole(){this.p.head.visible=!0,this.p.hat&&(this.p.hat.visible=!0),this.p.prop&&(this.p.prop.visible=!0)}effect(e){if(this.fx===e||this.spook)return;this.fx=e;let t=e&&na()[e];this.p.all.forEach((i,s)=>{i!==this.p.bowl&&(i.mat=t&&!(e==="stone"&&s===2)&&!(e==="coal"&&(s===5||s===6||i.base===rr.gloss||i.base===rr.drop))?t:i.base)}),this.p.g.mirror=e!=="ghost"}feel(e,t=1.6){this.mind=e,this.mindT=t}bare(e){if(!!this.bones==!!e)return;this.bones=e;let t=this.p;t.sk.forEach(i=>{i.visible=e});for(let i of[0,1,3,4])t.all[i].visible=!e;for(let i of t.fl)e?(i.g0=i.geo,i.geo=null):i.g0&&(i.geo=i.g0)}bonk(e){this.sv-=Math.min(9,e*1.5),e>4&&(this.dizzy=Math.min(2.2,e*.22))}emote(e,t){e===Rs&&!k1.dirty&&(e=Cu),this.mood=e,this.moodT=Cx(e),t!==void 0&&(this.face=t)}pose(e,t,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-t),this.lie+=(o-this.lie)*Math.min(1,t*(o?15:4.5)),r>.4&&(this.yaw+=Ul(Math.atan2(i,s)-this.yaw)*Math.min(1,t*12));let a=this.fx==="stone",c=a?0:1,l=e*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-t);let d=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,p=this.moodT>0||!this.cheer&&this.dk>.004?Rx(this.mood,Cx(this.mood)-this.moodT):Rx(0,e%2.7273);this.dk+=((this.moodT>.25||this.cheer&&d?d:0)-this.dk)*Math.min(1,t*11);let u=this.dk<.004?0:this.dk>.97?1:this.dk;u<1&&(p.flip=Ul(p.flip),p.yaw=Ul(p.yaw));let g=1-u,m=this.floating?0:p.lie*u,x=Math.min(1,this.lie+m),f=1-x;for(let N=0;N<2;N++)this.sv+=(-this.sq*190-this.sv*11)*t/2,this.sq+=this.sv*t/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,t*7),this.dizzy=Math.max(0,this.dizzy-t);let _=Math.sin(l*2.1),y=Math.sin(l*2.1)*.014,M=(Math.sin(l*1.05)*.055+(h?Math.sin(e*24)*.08:0)+(this.dizzy?Math.sin(e*7)*.16:0))*f*g,v=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*f*g,S=this.look?zo.clamp(Ul(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(S*f-this.hy)*Math.min(1,t*5)*c,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,t*3);let T=Math.sin(l*.53+1)*.06*f*g-x*.9+p.hx*u+this.doze*(.42+.07*Math.sin(e*1.6)),A=Math.sin(l*.31+2)*.16*f*g,b=this.doze>.5||!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(p.eye-1)*u,w=h||this.scared?1.22:1,E=u>.5&&p.smile&&!h,L=this.big,F=this.sq+p.sq*u,z=1+F*.8-y,O=1-F*.55+y,V=this.yaw+(Ul(this.face-this.yaw)+p.yaw)*u,Y=p.x*u;{let N=this.p;N.g.position.set(this.x+Math.cos(V)*Y,this.y+v+p.y*u+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(V)*Y),N.g.rotation.y=V,N.g.scale.setScalar(L),N.tilt.rotation.set(x*1.42+this.spin+p.pitch*u,0,M+p.roll*u+this.lie*Math.min(1,r/5)*Math.sin(e*9+this.seed)*.07),N.tilt.position.set(0,x*(.37+gT+Math.max(0,O-1)*.5),-x*.55),N.tilt.scale.set(O,z,O),N.head.rotation.set(T,this.hy*g+p.hy*u,A-M*.9+p.hz*u),this.mindT=Math.max(0,(this.mindT||0)-t);let te=this.mindT>0?this.mind:p.face&&u>.5?p.face:h||this.scared?"shock":u>.5&&this.moodT>0&&this.mood===1?"sad":"",ie=te==="ko",ae=yT[te];if(N.ko.visible=ie,N.eye.visible=!E&&!ie,N.happy.visible=E&&!ie,N.eye.scale.set(w*(ae?.e||1),b*w*(ae?.e||1)*(ae?.lid||1),1),N.brows.forEach((j,fe)=>{if(j.visible=!!ae&&!E,ae){let Te=fe?1:-1;j.b.rotation.z+=(Te*ae.a-j.b.rotation.z)*Math.min(1,t*16),j.b.position.y+=(ae.y+(te==="smug"&&fe?.022:0)-j.b.position.y)*Math.min(1,t*16)}}),N.mouth.visible=!!ae?.m&&!this.bones,ae?.m&&N.mouth.scale.set(ae.m,ae.m*(1+.22*Math.sin(e*27)),1),N.tears.forEach((j,fe)=>{let Te=te==="sad"&&!this.bones,Ee=(e*1.5+fe*.5+(fe>1?.25:0))%1,nt=fe%2?1:-1;j.visible=Te,Te&&j.position.set(nt*(.128+.07*Ee),.19-.02+.05*Ee-.3*Ee*Ee,.17+.09*Ee)}),N.all[1].rotation.x=x*1.25,N.all[1].position.y=x*.17,N.all[1].position.z=-x*.03,N.all[2].scale.z=N.all[2].scale.x-x*N.all[2].tuck,p.flip||this.roll){let j=p.flip*u+(this.roll||0),fe=N.tilt.rotation.x;N.tilt.rotation.x+=j,N.tilt.position.y+=.62*(Math.cos(fe)-Math.cos(fe+j)),N.tilt.position.z+=.62*(Math.sin(fe)-Math.sin(fe+j))}p.z&&(N.g.position.x+=Math.sin(this.face)*p.z*u*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*p.z*u:0),N.g.position.z+=Math.cos(this.face)*p.z*u*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*p.z*u:0)),p.go&&(N.g.position.x+=Math.sin(V)*p.go*u,N.g.position.z+=Math.cos(V)*p.go*u),N.all[1].rotation.y=(p.feet||0)*u,N.all[1].scale.x=1.12*(1+(p.wide||0)*u);let _e=(.3+.1*Math.max(0,_)*f+this.lie*(.55+.12*Math.sin(e*9+this.seed))+(h?1.2+.8*Math.sin(e*34):0)+(this.floating?.5:0))*g,Le=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(e*11))*g:0;N.fl[0].rotation.z=-_e-p.fl*u,N.fl[1].rotation.z=_e+Le+p.fr*u,N.fl[0].rotation.x=N.fl[1].rotation.x=this.lie*.35,N.fl[1].rotation.x+=(p.swing||0)*u,N.fl[0].rotation.x+=(p.swingL||0)*u,N.all[1].rotation.z=p.wide?-p.roll*u:0,N.fl[0].scale.y=.92*(1+(p.long||0)*u),N.fl[1].scale.y=.92*(1-(p.short||0)*u);let Je=(p.puff||0)*u;N.head.scale.set(Bu*(1+.2*Je),Bu*(1-.03*Je),Bu*(1+.1*Je));let et=this.moodT>0&&Dl[this.mood]&&u>.02;(et||N.act)&&wx(this,this.mood,et?Dl[this.mood]-this.moodT:-1,t,p);let J=this.moodT>0&&(this.mood===Rs||this.mood===Cu)&&u>.02;(J||this.buzz>0||N.hot)&&V1(this,J?vd-this.moodT:-1,t,is,ku-ns*Hi,this.wear.f===0&&pi[this.wear.ci]),N.drip&&dx(N.drip,this,e,t),N.ring.visible=(this.ringOn||this.floating)&&!this.spook,N.prop&&(N.prop.rotation.y=e*(6+r*5)),N.key&&(N.key.rotation.z=-e*(1.6+r*2)-.5*Math.sin(e*6)),N.stars.visible=this.dizzy>0,this.dizzy&&N.stars.children.forEach((j,fe)=>{let Te=e*5+fe*1.571;j.position.set(Math.cos(Te)*.24,.03*Math.sin(e*8+fe),Math.sin(Te)*.24),j.rotation.y=e*4+fe})}}bits(){if(this.dk<.5||this.hidden)return-1;let e=Bx-this.moodT,t=this.mood;return t>=Rs?-1:this.moodT?t<2?t:t===2?e>1.6&&e<2.6?2:-1:t===3?e>2.25?0:-1:t===4?e>.3&&e<3?2:-1:t===7?e>.3&&e<2.4?2:-1:t===8?e>.3&&e<2.9?2:-1:t===11?-1:e>2.8?0:-1:this.cheer?0:-1}show(e){this.hidden=!e,this.p.g.visible=e}dispose(){Q0(this.p.g)}};var zx=()=>{let n=na();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.yarn,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,n.glass||=Nx(),Fx(0,"solid")]};var Hu=1.15,Wx=new Ge({vertexColors:!0,roughness:.62}),Nd=Fi("fur_n");Nd.repeat.set(1,1);var Ld=(n,e,t)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${t}) * rm * rm * rm * ${e};`)},n.customProgramCacheKey=()=>"rim"+e+t,n),_T=[Ld(new Ge({vertexColors:!0,roughness:.82,normalMap:Nd,normalScale:new ee(.6,.6),side:Dt}),".30",".85,.93,1."),Ld(new sl({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:Dt}),".22",".6,.85,1."),Ld(new Ge({vertexColors:!0,roughness:.72,normalMap:Nd,normalScale:new ee(.45,.45),side:Dt}),".16",".9,.85,.8")],MT=["bear","orca","skua"],vT=[2.3,1,3.4],Xx=null;async function bT(n,e,t){let i=await(await fetch(`tex/${n}.bin?v=${V0}`)).arrayBuffer(),s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=4+s,a=r.v,c=(y,M)=>{let v=new y(i,o,M);return o+=v.byteLength+(4-v.byteLength%4)%4,v},l=c(Int16Array,a*3),h=c(Int16Array,a*2),d=c(Int8Array,a*3),p=c(Uint8Array,a*3),u=c(Uint8Array,a*3),g=c(Uint8Array,a*3),m=c(r.big?Uint32Array:Uint16Array,r.t*3),x=new _t,f=(y,M,v)=>{let S=new Float32Array(y.length);for(let T=0;T<y.length;T++)S[T]=v(y[T]);return new ut(S,M)},_=(y,M)=>{let v=new M(a*4);for(let S=0;S<a;S++)for(let T=0;T<3;T++)v[S*4+T]=y[S*3+T];return v};return x.setAttribute("position",f(l,3,y=>y/32767*r.s)),x.setAttribute("uv",f(h,2,y=>y/32767*r.us*t)),x.setAttribute("normal",f(d,3,y=>y/127)),x.setAttribute("color",f(p,3,y=>(y/255)**2)),x.setAttribute("skinIndex",new ut(_(u,Uint8Array),4)),x.setAttribute("skinWeight",new ut(_(g,Uint8Array),4,!0)),x.setIndex(new ut(m,1)),()=>{let y=r.bones.map(T=>{let A=new Eo;return A.name=T.n,A});r.bones.forEach((T,A)=>{let b=T.p<0?[0,0,0]:r.bones[T.p].at;y[A].position.set(T.at[0]-b[0],T.at[1]-b[1],T.at[2]-b[2]),T.p>=0&&y[T.p].add(y[A])});let M=new Va(x,e),v=new Xe,S=new Xe;M.add(y[0]),M.updateMatrixWorld(!0),M.bind(new Ha(y)),M.castShadow=!0,M.frustumCulled=!1,S.add(M),v.add(S),v.b=S,v.k=Object.fromEntries(y.map(T=>[T.name,T]));for(let T of y)T.rest=T.position.clone();return v}}var wT=()=>Xx||=Promise.all(MT.map((n,e)=>bT(n,_T[e],vT[e]).then(t=>t())));var xn=()=>Math.random()-.5;var Us=n=>new Q(n),Od=Us("#d0121b"),ST=Us("#8f0710"),Ox=Us("#f7f1df"),TT=[Us("#1a1e26"),Us("#ffffff"),Us("#c9d2da")],SC=Us("#eef2f5"),kd=(n,e)=>{let t=n.attributes.position,i=new Float32Array(t.count*3),s=new Q;for(let r=0;r<t.count;r++)typeof e=="function"?e(s,t.getX(r),t.getY(r),t.getZ(r)):s.copy(e),s.toArray(i,r*3);return n.setAttribute("color",new ut(i,3)),n},Fd=(n,e,t,i,s,r=s,o=s,a=0,c=0)=>kd(new le(1,22,16).scale(s,r,o).rotateX(a).rotateZ(c).translate(e,t,i),n);var ET=(n,e=Wx)=>{let t=new ct(kt(n),e);return t.castShadow=!0,t};var AT=()=>kt([kd(new he(.035,.035,.3,8),Ox),...[-1,1].flatMap(n=>[-1,1].map(e=>Fd(Ox,e*.035,n*.16,0,.05)))]),CT=()=>ET([-1,1].flatMap(n=>[Fd(Us("#f0a088"),n*.17,.04,.06,.14,.04,.19),kd(new he(.06,.07,.12,10).translate(n*.17,.1,0),Us("#f0a088")),Fd(Od,n*.17,.165,0,.062,.02,.062)])),Gd=(n,e)=>{let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");i.translate(n/2,n/2),e(i,n/2);let s=new hi(t);return s.colorSpace=tn,s.anisotropy=4,s},RT=null,qx=()=>RT||=[0,1].map(n=>new pt({transparent:!0,depthWrite:!1,map:Gd(256,e=>{let t=11+n*37,i=()=>(t=t*16807%2147483647)/2147483647,s=(r,o)=>{e.fillStyle=r,e.beginPath();for(let a=0;a<=90;a++){let c=a/90*6.2832,l=58+12*Math.sin(c*3+n)+20*Math.max(0,Math.sin(c*(9+n*2)))**3+11*Math.sin(c*5+2)+o;e.lineTo(Math.cos(c)*l,Math.sin(c)*l)}e.fill(),t=91+n;for(let a=0;a<22;a++){let c=i()*6.28,l=82+i()*36,h=2+i()*7;e.beginPath(),e.ellipse(Math.cos(c)*l,Math.sin(c)*l,h*1.6+o,h+o,c,0,7),e.fill()}};s("#6f040b",4),s("#c9101a",0),e.fillStyle="rgba(255,255,255,.3)",e.beginPath(),e.ellipse(-20,-26,19,7,-.6,0,7),e.fill()})})),Yx=new hn(1,1).rotateX(-Math.PI/2),zl=[],Xu=[],Bd=[],kx;function Wu(n,e,t){if(Math.hypot(n,e)+t*.3>Cl(n,e))return;let i=new ct(Yx,qx()[Math.random()*2|0]);i.position.set(n,.006+zl.length%8*6e-4,e),i.rotation.y=Math.random()*6.28,i.t=0,i.s=t,i.scale.setScalar(.01),i.renderOrder=1,mt.add(i),zl.push(i),zl.length>34&&mt.remove(zl.shift())}var IT={},PT=n=>IT[n]||=new vs({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:Gd(512,e=>{let t=(s,r,o)=>{e.fillStyle=o,e.beginPath();for(let a=0;a<28;a++){let c=a/28*6.2832-.1,l=a%2?r:s*(.88+.12*Math.sin(a*5.3));e.lineTo(Math.cos(c)*l,Math.sin(c)*l*.74)}e.closePath(),e.fill()};t(252,176,"#14060a"),t(238,164,"#e0141f"),t(204,142,"#ffd62e"),e.rotate(-.1);let i=128;e.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/e.measureText(n).width),e.font=`400 ${i}px Bagel, Impact, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=24,e.strokeStyle="#14060a",e.strokeText(n,0,6),e.fillStyle="#fff",e.fillText(n,0,6)})});function Ds(n,e,t,i,s=2.9){Xu.splice(0).forEach(o=>mt.remove(o));let r=new Js(PT(n));r.position.set(e*.82,t,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),mt.add(r),Xu.push(r)}function sa(n,e,t,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;Et(n,e,t,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?Od:ST,10)}}var ra=(n,e,t,i=14)=>{for(;i--;)Et(n+xn()*.7,e+xn()*.5,t+xn()*.7,xn()*5,1+Math.random()*3,xn()*5,.15,1.5,TT[i%3],2.3)};function Dd(n,e,t,i,s=1){for(kx||=AT();i--;){let r=new ct(kx,Wx),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,e,t),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[xn()*20,xn()*20],r.t=0,mt.add(r),Bd.push(r)}}var Gx,Vx=()=>{Gx||=new pt({transparent:!0,depthWrite:!1,opacity:.55,map:Gd(64,e=>{let t=e.createRadialGradient(0,0,3,0,0,31);t.addColorStop(0,"rgba(3,10,18,1)"),t.addColorStop(1,"rgba(3,10,18,0)"),e.fillStyle=t,e.fillRect(-32,-32,64,64)})});let n=new ct(Yx,Gx);return n.renderOrder=2,n.position.y=.02,mt.add(n),n},qu=null,oa=[],Vd=()=>{qx(),wT().then(n=>{qu||(qu=n,n.forEach(e=>{e.position.y=-60,mt.add(e)}),setTimeout(()=>n.forEach(e=>{e.position.y===-60&&mt.remove(e)}),500))},()=>{Xx=null})};var LT=new P,TC=new P,Wn=n=>n*n*(3-2*n),rn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ye=(n,e,t,i,s)=>{n.rotation[e]+=(t-n.rotation[e])*(1-Math.exp(-i*s))},Zx=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,Hx=(n,e,t,i,s)=>{n.rotation.y+=Zx(Math.atan2(e-n.position.x,t-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))},DT=n=>{for(let e in n.k)n.k[e].rotation.set(0,0,0);n.b.position.set(0,0,0),n.b.rotation.set(0,0,0),n.rotation.set(0,0,0,"YXZ"),n.scale.setScalar(1)};function Hd(n,e,t){if(!qu){Vd();return}oa.forEach(zd),oa=[];let i=qu[n],s=Math.atan2(e.z,e.x+.001),r=Cl(e.x||1,e.z)+1.2;DT(i),i.visible=!0,mt.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;oa.push({kind:n,k:e,o:i,snd:t,t:0,x:e.x,z:e.z,x0:o,z0:a,hit:null,extra:[],ph:0}),n===0&&Rl(o,a),t.beast(n)}function Yu(n){let e=oa[0];if(!e)return;e.hit=e.t,e.res=n;let{x:t,z:i,kind:s,k:r,snd:o}=e;if(be.shake=Math.max(be.shake,s===1?.34:.2),be.dv-=.8,n==="eaten"&&(r.p.g.mirror=!1),n!=="eaten"){Ds({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",t,2.9,i,2.3),(n==="stone"?o.clang:o.whiff)();return}Ds(["CHOMP!","GULP!","YOINK!"][s],t,s===1?4.1:3.1,i,2.5),o.chomp(),sa(t,.8,i,s===2?16:34,.8),ra(t,1,i,12),s!==1&&Wu(t,i,s===2?1.3:2.1);try{navigator.vibrate?.([60,40,90])}catch{}}var UT=[];var NT=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function zd(n){mt.remove(n.o),n.extra.forEach(e=>mt.remove(e)),n.sh?.isObject3D&&mt.remove(n.sh),!n.sea&&n.res==="eaten"&&(n.k.show(!1),NT(n.k))}var ia=(n,e,t)=>Math.random()<e*t,Wi=(n,e,t)=>!n[e]&&t&&(n[e]=!0),Vu=(n,e,t,i)=>mt.worldToLocal(n.localToWorld(LT.set(e,t,i)));function Ud(n,e,t,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:c,fpR:l,huL:h,huR:d,hlL:p,hlR:u,hpL:g,hpR:m,hips:x,neck:f,head:_}=n.k,y=Math.sin,M=26,v=(T,A,b,w)=>{Ye(T,"x",t*(-.12+.78*y(w)),M,i),Ye(A,"x",t*.95*Math.max(0,y(w+1.9))**1.4,M,i),Ye(b,"x",t*.5*y(w+2.3),M,i)},S=(T,A,b,w)=>{Ye(T,"x",t*(.02+.8*y(w)),M,i),Ye(A,"x",t*.8*Math.max(0,y(w+2)),M,i),Ye(b,"x",t*-.55*Math.max(0,y(w+1.7)),M,i)};v(s,o,c,e),v(r,a,l,e-.65),S(h,p,g,e+2.75),S(d,u,m,e+2.35),Ye(x,"x",t*.2*y(e+2.5),M,i),Ye(f,"x",t*(-.05+.16*y(e+2.2)),M,i),Ye(_,"x",t*-.13*y(e+2.2),M,i),n.b.position.y=t*(.09+.13*y(e-1.1)),n.b.rotation.x=t*.1*y(e+.35)}var FT=[(n,e,t,i,s)=>{let{o:r,k:o}=n,a=r.k,c=n.res==="eaten",l=r.position.x,h=r.position.z;if(t<0){let u=rn(e/Hu),g=n.x-n.x0,m=n.z-n.z0,x=Math.hypot(g,m)||1,f=Math.max(.1,x-1.72),_=u*u*(1.7-.7*u),y=rn((u-.74)/.26),M=rn(u/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(g,m)),r.position.set(n.x0+g/x*f*_,-1.7*(1-Wn(M))+.42*Math.sin(y*Math.PI),n.z0+m/x*f*_),Hx(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-l,r.position.z-h)*2.7+s*4;let v=Math.sin(M*Math.PI);if(Ud(r,n.ph,1-y*.9,s),r.b.rotation.x-=.55*v+.22*Math.sin(y*Math.PI),y>0){for(let S of["fuL","fuR"])Ye(a[S],"x",-1.05,22,s);for(let S of["huL","huR"])Ye(a[S],"x",.7,22,s)}Ye(a.jaw,"x",.12+.62*Wn(y),24,s),Ye(a.head,"x",-.25*y,20,s),ia(n,s,26)&&M===1&&Et(r.position.x+xn(),.06,r.position.z+xn(),xn()*2,1+Math.random(),xn()*2,.13,.5);return}let d=c?2.55:.95;if(t<d){if(Ud(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),c){let u=Wn(rn(t/.12))*(1-Wn(rn((t-.85)/.15))),g=Wn(rn((t-.92)/.2))*(1-Wn(rn((t-1.34)/.22))),m=Math.sin(t*19)*u,x=t>1.4&&t<2?Math.max(0,Math.sin(t*21))*.26:0,f=Wn(rn((t-2.02)/.12))*(1-Wn(rn((t-2.3)/.15)));if(Ye(a.neck,"y",m*.42,40,s),Ye(a.head,"y",m*.5,40,s),Ye(a.head,"z",m*.25,40,s),Ye(a.hips,"y",-m*.14,30,s),Ye(a.neck,"x",.3*(1-g)*rn(1.5-t)-.62*g-.12*f,16,s),Ye(a.head,"x",.12-.75*g-.3*f,16,s),Ye(a.jaw,"x",t<.92?.34:.3*(1-rn((t-1.3)/.06))+.35*g*(t<1.3)+x+.55*f,30,s),t<1.36){r.updateMatrixWorld(!0);let _=Wn(rn((t-1.1)/.24)),y=Vu(a.head,0,-.06+.16*g,.47-.3*_);o.big=o.bigTo=1-.72*_,o.x=y.x,o.y=y.y-.62*o.big,o.z=y.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-g)+.4*m,o.scared=1,o.pose(i,s),ia(n,s,26*u)&&(sa(y.x,y.y,y.z,3,.8),Math.random()<.3&&Wu(y.x+xn()*2.4,y.z+xn()*2.4,.25+Math.random()*.45)),ia(n,s,12*u)&&ra(y.x,y.y,y.z,2)}if(Wi(n,"gone",t>=1.36)){let _=Vu(a.head,0,-.05,.4);o.show(!1),Ds("CRUNCH!",_.x,3.4,_.z,2.4),n.snd.chomp(),sa(_.x,_.y,_.z,22,.7),ra(_.x,_.y,_.z,10),Dd(_.x,_.y,_.z,6,.7)}if(Wi(n,"bp",t>2.05)){let _=Vu(a.head,0,0,.5);Ds("BURP!",_.x,3.2,_.z,2.1),n.snd.burp()}}else{let u=Math.sin(t*24)*(1-t/d);Ye(a.head,"y",u*.5,30,s),Ye(a.neck,"x",-.25,10,s),Ye(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let u of["neck","head","hips"])Ye(a[u],"y",0,10,s),Ye(a[u],"z",0,10,s);Ye(a.jaw,"x",.06,10,s),Hx(r,n.x0*1.6,n.z0*1.6,5.5,s);let p=Math.max(0,Math.cos(Zx(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*p)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*p)*s,n.ph+=n.v*s*2.7,Ud(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>Cl(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,Wi(n,"wet",r.position.y<-.9)&&Rl(r.position.x,r.position.z),r.position.y<-2.6)?!0:t>6},(n,e,t,i,s)=>{let{o:r,k:o}=n,a=r.k;if(n.hs||(n.hs=ud(1.3,1),mt.add(n.hs),n.extra.push(n.hs),n.sh=Vx()),t<0){let p=rn(e/Hu),u=e*4.2,g=2.1*(1-Wn(p));if(n.sh.position.x=n.x+Math.cos(u)*g,n.sh.position.z=n.z+Math.sin(u)*g,n.sh.scale.set(1+1.6*p,1,2.4+.9*p),n.sh.rotation.y=-u,r.position.set(n.x,-14,n.z),p>.55&&(be.shake=Math.max(be.shake,.12*(p-.55)),ia(n,s,30))){let m=Math.random()*6.28;Et(n.x+Math.cos(m)*1.1,.05,n.z+Math.sin(m)*1.1,Math.cos(m),1.6,Math.sin(m),.11,.5)}return}Wi(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-be.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let c=1.2-20*(t-.5)**2,l=-40*(t-.5),h=rn((t-.2)/.09),d=t>.42&&t<.8?Math.max(0,Math.sin(t*26))*.2:0;if(r.position.set(n.x,c,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(t*3),Ye(a.jaw,"x",.78*(1-Wn(h))+d,34,s),Ye(a.head,"x",-.34*(1-Wn(h))-d*.4,34,s),Ye(a.tail,"x",rn(l*.025,-.4,.4),9,s),Ye(a.fluke,"x",rn(l*.04,-.6,.6)+.25*Math.sin(t*13),9,s),Ye(a.pecL,"z",.5-l*.02,8,s),Ye(a.pecR,"z",-.5+l*.02,8,s),Wi(n,"burst",t>.06)){n.hs.position.set(n.x,0,n.z),Rl(n.x,n.z);for(let p=0;p<80;p++){let u=Math.random()*6.28,g=1.2+Math.random()*3;Et(n.x+Math.cos(u)*1.15,.1,n.z+Math.sin(u)*1.15,Math.cos(u)*g,3+Math.random()*6,Math.sin(u)*g,.2,1.1)}}if(n.res==="eaten"){if(t<.27){r.updateMatrixWorld(!0);let p=Vu(a.head,0,-.1,.75);o.y=Math.max(0,p.y-.25),o.big=o.bigTo=1-.25*rn(t/.27),o.spin=t*3,o.scared=1,o.pose(i,s)}if(Wi(n,"gone",t>=.27)){o.show(!1);let p=c+2.2;sa(n.x,p,n.z,30,.8),ra(n.x,p,n.z,14)}if(t>.3&&t<.8&&ia(n,s,22)&&sa(n.x,c+2.1,n.z,3,.7),Wi(n,"cr",t>.55)){Ds("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let p=0;p<4;p++){let u=Math.random()*6.28;Wu(n.x+Math.cos(u)*1.9,n.z+Math.sin(u)*1.9,.4+Math.random()*.6)}}Wi(n,"bp",t>1.9)&&(Ds("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),Dd(n.x,.1,n.z,8,.9),ra(n.x,.5,n.z,6))}return Wi(n,"back",t>1)&&Rl(n.x,n.z),c<-7&&(r.visible=!1),n.hs.set(t>.06?Math.min(1,.55+(t-.06)*5)*(1-Wn(rn((t-2.5)/.9))):0,t-.06,i),t>3.45},(n,e,t,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=Vx(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let c=-Math.sin(n.az),l=-Math.cos(n.az),h=(m,x,f)=>{Ye(a.wiL,"z",m,f,s),Ye(a.wiR,"z",-m,f,s),Ye(a.woL,"z",x,f,s),Ye(a.woR,"z",-x,f,s)},d=(m,x)=>{Ye(a.wiL,"y",m,x,s),Ye(a.wiR,"y",-m,x,s),Ye(a.woL,"y",m*1.4,x,s),Ye(a.woR,"y",-m*1.4,x,s)},p=2.12;if(t<0){let m=rn(e/Hu),x=1-m,f=2*m*x,_=x*x;r.position.set(n.x-c*(10*_+2.6*f),p*m*m+9.5*_+2.7*f,n.z-l*(10*_+2.6*f)),r.rotation.y=Math.atan2(c,l);let y=Wn(rn((m-.72)/.28));Ye(r.b,"x",.62*(1-m)-.55*y,14,s),Ye(r.b,"z",.35*Math.sin(m*3)*x,10,s),h(-.12*(1-y)+.75*y,.1+.25*y,13),d(.55*(1-y),10);for(let M of["legL","legR"])Ye(a[M],"x",y?-.75*y:.9,16,s);Ye(a.head,"x",-.35*x+.3*y,10,s),Ye(a.jaw,"x",.35*y,14,s),Ye(a.tail,"x",-.45*y,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*m,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(t<1.6?19:15);let u=4.5*t+1.5*t*t,g=Math.sin(n.wp);r.position.set(n.x+c*u,p+1.5*t+1.6*t*t-.13*g*rn(t*4),n.z+l*u),t<.1&&(r.position.y-=.1*Math.sin(t*31)),h(.18+.72*g,.5*Math.sin(n.wp-1.05),34),d(.1-.18*Math.cos(n.wp),20),Ye(r.b,"x",-.38+.06*g,7,s),Ye(r.b,"z",0,6,s),Ye(a.tail,"x",.12+.1*g,10,s),Ye(a.head,"x",.25,8,s),Ye(a.jaw,"x",t<.3||t>1.05&&t<1.4?.4:.05,14,s);for(let m of["legL","legR"])Ye(a[m],"x",n.res==="eaten"&&t<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-t),1,Math.max(.01,1.7-t*.5)),n.res==="eaten"){if(Wi(n,"ftt",!0)){let m=CT();m.position.set(n.x,0,n.z),m.rotation.y=o.yaw,mt.add(m),n.extra.push(m),n.y0=o.yaw}t<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(t*9),o.spin=-.28*rn(t*3)+.2*Math.sin(t*11),o.scared=1,o.pose(i,s),ia(n,s,30)&&(Et(o.x+xn()*.2,o.y+.1,o.z+xn()*.2,xn()*.5,0,xn()*.5,.13,.8,Od,11),Math.random()<.16&&Wu(o.x+xn()*.4,o.z+xn()*.4,.22+Math.random()*.35))):Wi(n,"gone",!0)&&(o.show(!1),Ds("RIP!",o.x,o.y+1.6,o.z,2.4),sa(o.x,o.y+.6,o.z,34,.7),ra(o.x,o.y+.7,o.z,20),Dd(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return t>2.6}];function $x(n,e){UT.forEach(t=>t.tick(n,e)),oa=oa.filter(t=>(t.t+=e,t.hit===null&&(t.k.dead||(t.x=t.k.x,t.z=t.k.z),t.t>Hu+1.4)||FT[t.kind](t,t.t,t.hit===null?-1:t.t-t.hit,n,e)?(zd(t),!1):!0)),zl.forEach(t=>{t.t>1||(t.t+=e*6,t.scale.setScalar(t.s*Math.min(1,t.t)*(1+.15*Math.sin(Math.min(1,t.t)*Math.PI))))}),Xu=Xu.filter(t=>{if(t.t+=e,t.t>1.05)return mt.remove(t),!1;let i=Math.min(1,t.t*9);return t.scale.setScalar(Math.max(.01,t.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-t.t)*7))),t.position.y+=e*.35,!0}),Bd=Bd.filter(t=>{if(t.t+=e,t.t>2.6)return mt.remove(t),!1;if(t.v){let[i,,s]=t.v;t.v[1]-=13*e,t.position.x+=i*e,t.position.y+=t.v[1]*e,t.position.z+=s*e,t.rotation.x+=t.r[0]*e,t.rotation.z+=t.r[1]*e,t.position.y<.06&&Math.hypot(t.position.x,t.position.z)<Cl(t.position.x,t.position.z)&&(t.position.y=.06,t.v[1]<-2.5?t.v=[i*.5,-t.v[1]*.35,s*.5]:(t.v=null,t.rotation.x=Math.PI/2))}return t.scale.setScalar(Math.min(1,(2.6-t.t)*4)),!0})}var Xi=(n,e={})=>new Ge({color:n,roughness:.68,...e}),Yr=Xi("#e2452f"),rs=Xi("#eef3f5"),Ns=Xi("#2b3a44",{roughness:.5}),Zu=Xi("#f2b61f"),Jx=Xi("#f4f9fc",{roughness:.92}),Ol=Xi("#9aa9b3",{metalness:.55,roughness:.35}),$u=Xi("#a8743f"),Ju=Xi("#2f7df0"),Kx=Xi("#1fb574"),Ku=Xi("#f27a2c"),aa=n=>new Ge({color:n,emissive:n,emissiveIntensity:1.3,roughness:.4}),Wd=new Q("#8e9ba3"),CC=new Q("#ffd36b"),BT=2.85,jx=4.15,zT=7.7,Zr=n=>Math.PI/2-n*Math.PI/3,Xd=(n,e=BT)=>{let t=Zr(n);return[Math.cos(t)*e,Math.sin(t)*e]};function qe(n,e,t=0,i=0,s=0,r){let o=new ct(n,e);return o.position.set(t,i,s),o.castShadow=o.receiveShadow=!0,(r||null)?.add(o),o}var Vt=(n,e,t)=>new Rt(n,e,t),Un=(n,e,t,i=14)=>new he(n,e,t,i),OT=[function(e){let t=qe(new le(1.15,28,14,0,Math.PI*2,0,Math.PI/2),Jx,0,0,0,e);for(let a=1;a<4;a++)qe(new Ue(1.15*Math.cos(a*.38),.018,6,40),Xi("#d6e6ee"),0,1.15*Math.sin(a*.38),0,e).rotation.x=Math.PI/2;qe(Un(.46,.46,.9,18),Jx,0,.02,.95,e).rotation.x=Math.PI/2,qe(new Sr(.3,16),Ns,0,.16,1.405,e);let i=qe(Un(.035,.04,2.6),Ol,-.95,1.3,.2,e),s=new Xe;s.position.set(-.95,2.35,.2),e.add(s);let r=qe(new hn(.75,.48,8,1),new Ge({color:"#f2b61f",side:Dt,roughness:.8}),.38,0,0,s),o=aa("#ffd36b");return qe(new le(.11,12,8),o,0,1.17,0,e),{glow:o,tick(a,c){let l=r.geometry.attributes.position;for(let h=0;h<l.count;h++){let d=l.getX(h);l.setZ(h,Math.sin(a*(4+c*8)+d*6)*.07*(d+.38))}l.needsUpdate=!0,s.rotation.y=Math.sin(a*.7)*.3+c*a*6},top:[0,1.3,0]}},function(e){qe(Vt(1.7,1.1,1.3),Yr,0,.55,0,e),qe(Vt(1.86,.12,1.46),rs,0,1.16,0,e),qe(Vt(.42,.72,.04),Ns,-.3,.36,.66,e);let t=aa("#ffd36b");qe(Vt(.42,.28,.04),t,.42,.72,.66,e),qe(Un(.12,.15,.75),Ns,-.5,1.55,-.25,e);let i=new Xe;i.position.set(1.05,0,-.55),e.add(i),qe(Un(.045,.06,2.5),Ol,0,1.25,0,i);let s=new Xe;s.position.set(0,2.5,.08),i.add(s),qe(new le(.08,10,8),rs,0,0,0,s);for(let a=0;a<3;a++){let c=qe(Vt(.09,.8,.03),rs,0,.4,0),l=new Xe;l.rotation.z=a*2.094,l.add(c),s.add(l)}let r=0,o=0;return{glow:t,tick(a,c,l){if(o+=l*(2+c*14),s.rotation.z=o,(r-=l)<0){r=c>.1?.05:.35;let h=e.localToWorld(new P(-.5,1.95,-.25));mt.worldToLocal(h),Et(h.x,h.y,h.z,(Math.random()-.5)*.4,1+c*2,(Math.random()-.5)*.4,.16+c*.1,1.4,c>.1?kT:Wd,-.6)}},top:[0,1.25,0]}},function(e){qe(Vt(1.1,.85,1),rs,0,.42,0,e),qe(Vt(1.12,.14,1.02),Yr,0,.62,0,e),qe(Vt(.36,.6,.04),Ns,0,.3,.51,e);let t=new Xe;t.position.set(0,.85,-.15),e.add(t);for(let[c,l]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){let h=qe(Un(.025,.03,3.1,6),Yr,c*.55,1.55,l*.55,t);h.rotation.z=-c*.1,h.rotation.x=l*.1}for(let c=.3;c<3;c+=.42)qe(Vt(.34-c*.07,.035,.34-c*.07),rs,0,c,0,t);let i=aa("#ff4b3a");qe(new le(.09,10,8),i,0,3.15,0,t);let s=new Xe;s.position.set(0,2,.18),t.add(s),qe(new le(.5,18,8,0,Math.PI*2,0,.9),new Ge({color:"#eef3f5",side:Dt,roughness:.5}),0,-.38,0,s).rotation.x=0,s.rotation.x=1.1,qe(Un(.02,.02,.5,6),Ol,0,.1,0,s);let r=[],o=new pt({color:"#7fe0ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let c=0;c<3;c++){let l=new ct(new Ue(.3,.03,6,30),o.clone());l.position.set(0,3.15,0),l.rotation.x=Math.PI/2,t.add(l),r.push(l)}let a=1.1;return{glow:i,tick(c,l,h,d){i.emissiveIntensity=(Math.sin(c*4)>0?1.6:.2)+l*3,s.rotation.y+=((d.aim||0)-s.rotation.y)*Math.min(1,h*3),r.forEach((p,u)=>{let g=l*3-u*.25,m=Math.max(0,Math.min(1,1-g));p.scale.setScalar(1+(1-m)*5),p.material.opacity=l>0&&g>0&&g<1?.8*m:0})},top:[0,4,-.15]}},function(e){qe(Vt(2,1.2,.12),$u,0,.6,-.6,e),qe(Vt(.12,1.2,1.2),$u,-.95,.6,0,e),qe(Vt(.12,1.2,1.2),$u,.95,.6,0,e);let t=qe(Vt(2.2,.1,1.5),Ju,0,1.28,0,e);t.rotation.x=.12;let i=[Yr,Ju,Zu,Kx],s=Vt(.36,.36,.36);[[-.55,.18,-.25,0],[-.15,.18,-.25,1],[-.35,.54,-.25,2],[.45,.18,.1,3],[.45,.54,.1,0]].forEach(([l,h,d,p])=>qe(s,i[p],l,h,d,e).rotation.y=l*7%.4);for(let l of[.1,.3])qe(Un(.14,.14,.34),Ku,l,.17,.35,e);let r=new Xe;r.position.set(1.25,0,.5),e.add(r),qe(Un(.06,.08,1.9),Zu,0,.95,0,r);let o=new Xe;o.position.y=1.85,r.add(o),qe(Vt(1.2,.09,.09),Zu,-.45,0,0,o),qe(Un(.008,.008,.5,4),Ns,-.95,-.25,0,o);let a=qe(s,Yr,-.95,-.62,0,o),c=aa("#ffd36b");return qe(Vt(.5,.08,.08),c,0,1.18,.55,e),{glow:c,tick(l,h,d,p){o.rotation.y+=((p.swing||0)-o.rotation.y)*Math.min(1,d*2.5),a.position.y=-.62+Math.sin(l*1.3)*.03},top:[0,1.4,0]}},function(e){let t=new Xe;t.position.y=.55,e.add(t),qe(Vt(2.1,.85,1),Yr,0,.42,0,t),qe(Vt(2.12,.1,1.02),rs,0,.62,0,t),qe(Vt(2.16,.08,1.06),rs,0,.88,0,t);for(let[r,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])qe(Un(.05,.05,.55,6),Ns,r,-.27,o,t);let i=aa("#ffd36b");for(let r of[-.6,0,.6])qe(Vt(.32,.26,.04),i,r,.36,.51,t);qe(Vt(.34,.65,.04),Ns,.85,.3,.51,t);for(let r=0;r<3;r++)qe(Vt(.4,.06,.16),Ol,.85,-.1-r*.15,.62+r*.13,t);qe(Un(.02,.02,.8,5),Ol,-.8,1.3,-.2,t);let s=0;return{glow:i,tick(r,o,a){if((s-=a)<0){s=.5;let c=e.localToWorld(new P(.5,1.5,-.3));mt.worldToLocal(c),Et(c.x,c.y,c.z,0,.6,0,.1,1.2,Wd,-.4)}},top:[0,1.5,0]}},function(e){let t=new Pi(1.05,1),i=qe(t,new Ge({color:"#f4f8fa",flatShading:!0,roughness:.5}),0,.05,0,e);i.scale.y=.92,qe(Un(1,1.02,.22,24),Ju,0,.11,0,e),qe(Vt(.4,.62,.3),rs,0,.31,.92,e),qe(Vt(.28,.5,.04),Ns,0,.27,1.08,e);let s=aa("#8fe8ff");qe(new le(.16,10,8),s,0,1.05,0,e);let r=new Xe;e.add(r),qe(new le(.32,16,12),rs,0,0,0,r),qe(Vt(.12,.1,.12),Ku,0,-.42,0,r);let o=qe(Un(.006,.006,1,4),Ns,0,0,0,e);return{glow:s,tick(a,c,l,h){h.fly=h.fly?h.fly+l:0;let d=h.fly?h.fly*h.fly*1.4:0;r.position.set(1.15+Math.sin(a*.8)*.06,2.3+Math.sin(a*1.1)*.08+d,-.2),o.visible=!h.fly,o.position.set(1.15,1.15+.58,-.2),o.scale.y=1.15,h.fly>7&&(h.fly=0)},top:[0,1.2,0]}}],kT=new Q("#4d5961"),ss=null,Fs=[];function Qx(){if(ss)return;ss=new Xe,mt.add(ss);for(let o=0;o<6;o++){let a=new Xe,[c,l]=Xd(o),h=Zr(o);a.position.set(c,0,l),a.rotation.y=Math.atan2(Math.cos(h),Math.sin(h)),ss.add(a);let d=new Xe;a.add(d);let p=OT[o](d);Fs.push({g:a,inner:d,...p,pulse:0,shake:0,s:0,on:!1})}let n=new Xe;ss.add(n),qe(Un(.05,.06,1.6,8),$u,0,.8,0,n);for(let o=0;o<6;o++){let a=Zr(o),c=qe(Vt(.55,.13,.04),[Yr,rs,Zu,Ju,Ku,Kx][o],.3,1.45-o*.17,0),l=new Xe;l.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))-Math.PI/2,l.add(c),n.add(l)}let e=Fs[2],t=e.g.localToWorld(new P(0,3.9,-.15));ss.worldToLocal(t);let i=new Ro({color:"#2b3a44"}),s=new le(.045,8,6),r=["#ff5a4a","#ffd36b","#7fe0ff","#9dff8a"].map(o=>new pt({color:o,toneMapped:!1}));for(let o of[0,1,3,4,5]){let a=Fs[o].g.localToWorld(new P(...Fs[o].top));ss.worldToLocal(a);let c=[];for(let l=0;l<=12;l++){let h=l/12,d=t.clone().lerp(a,h);if(d.y-=Math.sin(h*Math.PI)*.55,c.push(d),l&&l<12){let p=new ct(s,r[l%4]);p.position.copy(d),p.position.y-=.05,ss.add(p)}}ss.add(new Wa(new _t().setFromPoints(c),i))}for(let[o,a]of[[1.2,-1.3],[1.45,-1.1],[-1.6,1]])qe(Un(.17,.17,.42),Ku,o,.21,a,ss)}function ey(n){Fs.forEach((e,t)=>{e.on=t<n,e.glow.emissiveIntensity=e.on?1.3:.12})}function qd(n,e){let t=Fs[n];if(!t)return;let i=t.g.position;if(e)t.pulse=1,t.s=1,bu(i.x,1.6,i.z,10,2.2),n===3&&(t.swing=(t.swing||0)+Math.PI/2),n===2&&(t.aim=(Math.random()-.5)*2);else{t.shake=1;for(let s=0;s<12;s++)Et(i.x+(Math.random()-.5),1.2,i.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,.2,.9,Wd,1)}}function ty(){let n=Fs[5];n&&!n.fly&&(n.fly=.001)}function Yd(){Fs.forEach((n,e)=>{n.pulse=1,n.s=1.4;let t=n.g.position;bu(t.x,2,t.z,16,3)})}function ny(n,e){for(let t of Fs){t.pulse=Math.max(0,t.pulse-e*2.2),t.shake=Math.max(0,t.shake-e*2.5),t.s=Math.max(0,t.s-e*.7);let i=Math.sin(t.pulse*Math.PI*2.5)*t.pulse;t.inner.scale.set(1+i*.07,1-i*.09,1+i*.07),t.inner.rotation.z=Math.sin(n*40)*.05*t.shake,t.tick(n,t.s,e,t)}}var kl=-1,GT=["day","dusk","night"],VT=n=>4.75+Math.max(0,n)*.295;function Gl(n,e=1){let t=VT(n),i=GT[(e-1)%3];if(kl<0||Math.abs(t-kl)>.01){let s=kl>0&&t<kl;_1(0,zT,t,s),s&&(be.shake=Math.max(be.shake,.25),be.dv-=.6),kl=t}Mu(i)}async function iy(){for(let n of["night","dusk","day"])Mu(n),await _u}var sy=[["Herring","Krill","Squid","Cod"],["Low","Mid","High","Max"],["Slush","Snow","Ice","Berg"],["Beta","Live","Viral","Legend"],["Calm","Breezy","Gusty","Gale"],["Nap","Snack","Work","Party"]],ry=["N","NE","E","SE","S","SW","W","NW"],oy=[["red","#e8413c"],["blue","#2f7df0"],["yellow","#f2b61f"],["green","#1fb574"]],Zd=["88.5","92.1","97.3","101.9","104.7"],la={knob:{t:"pick"},compass:{t:"pick"},crates:{t:"pick"},tuner:{t:"pick"},lever:{t:"lev",max:5},scale:{t:"lev",max:6},thermo:{t:"lev",max:6},toggle:{t:"tog"},button:{t:"tap",need:1},morse:{t:"tap",need:3},hold:{t:"tap",need:1},crank:{t:"tap",need:2}},ju=n=>la[n.k].t,ay=n=>la[n.k].need||0,ly=n=>n.k==="knob"?4:n.k==="compass"?8:n.k==="crates"?4:n.k==="tuner"?5:la[n.k].t==="lev"?la[n.k].max+1:2,HT=["Press","Smash","Bonk","Slap"];function $d(n,e){switch(n.k){case"knob":return`Turn ${n.n} to ${sy[n.o][e]}`;case"compass":return`Aim ${n.n} ${ry[e]}`;case"crates":return`Load the ${oy[e][0]} crate on ${n.n}`;case"tuner":return`Tune ${n.n} to ${Zd[e]}`;case"lever":return`Set ${n.n} to ${e}`;case"scale":return`Weigh ${e} fish on ${n.n}`;case"thermo":return`Set ${n.n} to ${e>3?"+":""}${e-3}\xB0`;case"toggle":return`Switch ${n.n} ${e?"ON":"OFF"}`;case"button":return`${HT[e%4]} ${n.n}`;case"morse":return`Tap ${n.n} three times`;case"hold":return`Hold down ${n.n}`;case"crank":return`Crank ${n.n} twice`}}var WT=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),XT='<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="#2f7df0"/><path d="M17 7l5-4v8z" fill="#2f7df0"/><circle cx="6" cy="6" r="1.2" fill="#fff"/></svg>';function qT(n){let e=n.i,t="";switch(n.k){case"knob":t=`<div class="knob"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="31" fill="#0b2b3c"/><circle cx="50" cy="50" r="31" fill="#3b5b6b"/><circle cx="50" cy="50" r="24" fill="#5a7c8c"/><g class="kp"><rect x="46.5" y="20" width="7" height="24" rx="3.5" fill="#ffc51f"/></g></svg>${sy[n.o].map((i,s)=>`<button class="kl k${s}" data-pick="${e}" data-v="${s}">${i}</button>`).join("")}</div>`;break;case"compass":t=`<div class="comp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#dfe9ee"/><g class="dp"><path d="M50 30 L60 52 L50 47 L40 52Z" fill="#e5341f"/><circle cx="50" cy="56" r="6" fill="#0b2b3c"/></g></svg>${ry.map((i,s)=>{let r=s*Math.PI/4;return`<button class="cd" style="left:${50+Math.sin(r)*39}%;top:${50-Math.cos(r)*39}%" data-pick="${e}" data-v="${s}">${i}</button>`}).join("")}</div>`;break;case"crates":t=`<div class="crates">${oy.map(([i,s],r)=>`<button class="crate" style="--c:${s}" data-pick="${e}" data-v="${r}"><i></i><span>${i}</span></button>`).join("")}</div>`;break;case"tuner":t=`<div class="tuner"><div class="scope"><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path class="wave" fill="none" stroke="#7fe0ff" stroke-width="2.5"/></svg><b class="fq">88.5</b></div><div class="presets">${Zd.map((i,s)=>`<button data-pick="${e}" data-v="${s}">${i}</button>`).join("")}</div></div>`;break;case"lever":t=`<div class="lever" data-lev="${e}" data-max="5"><div class="slot">${[0,1,2,3,4,5].map(i=>`<span style="left:${i*20}%">${i}</span>`).join("")}</div><div class="hdl"></div></div>`;break;case"scale":t=`<div class="scale"><button class="st" data-step="${e}" data-d="-1" data-max="6">\u2212</button><div class="pan"><div class="fishes"></div><i></i></div><button class="st" data-step="${e}" data-d="1" data-max="6">+</button></div>`;break;case"thermo":t=`<div class="thermo"><button class="st" data-step="${e}" data-d="-1" data-max="6">\u25BC</button><div class="tube"><i></i><b>0\xB0</b></div><button class="st" data-step="${e}" data-d="1" data-max="6">\u25B2</button></div>`;break;case"toggle":t=`<button class="tog" data-tog="${e}"><span>OFF</span><i></i></button>`;break;case"button":t=`<button class="push" data-tap="${e}"><span>PUSH</span></button>`;break;case"morse":t=`<div class="morse"><button class="key" data-tap="${e}" data-morse="1"><i></i></button><div class="dots"></div></div>`;break;case"hold":t=`<button class="hold" data-hold="${e}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#dfe9ee" stroke-width="9"/><circle class="ring" cx="50" cy="50" r="42" fill="none" stroke="#1fb574" stroke-width="9" stroke-dasharray="264" stroke-dashoffset="264" transform="rotate(-90 50 50)"/><path d="M42 30h16v26l-5 5v12h-6V61l-5-5z" fill="#0b2b3c"/></svg><span>HOLD</span></button>`;break;case"crank":t=`<div class="crank" data-crank="${e}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#5a7c8c"/><circle cx="50" cy="50" r="30" fill="#3b5b6b"/><g class="arm"><rect x="46" y="14" width="8" height="38" rx="4" fill="#dfe9ee"/><circle cx="50" cy="16" r="10" fill="#e5341f"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg><div class="cdots"><i></i><i></i></div></div>`;break}return`<div class="ctl" data-k="${n.k}" data-c="${e}"><label>${WT(n.n)}</label>${t}</div>`}function cy(n){return`<div class="stn">${n.c.map(qT).join("")}</div>`}function Jd(n,e,t,i){for(let s of e.c){let r=n.querySelector(`.ctl[data-c="${s.i}"]`);if(!r)continue;let o=+(t.c[s.i]||0);if(r.classList.toggle("stolen",s.i===i),r.querySelector("label").textContent=s.i===i?"??? a skua took the label":s.n,r.querySelectorAll("[data-pick]").forEach(a=>a.classList.toggle("on",+a.dataset.v===o)),s.k==="knob"&&(r.querySelector(".kp").style.transform=`rotate(${[-45,45,135,225][o]}deg)`),s.k==="compass"&&(r.querySelector(".dp").style.transform=`rotate(${o*45}deg)`),s.k==="tuner"){let a=2+o*1.6,c="M0 20";for(let l=0;l<=200;l+=4)c+=` L${l} ${20+Math.sin(l/200*a*6.283)*14}`;r.querySelector(".wave").setAttribute("d",c),r.querySelector(".fq").textContent=Zd[o]+" MHz"}if(s.k==="lever"&&(r.querySelector(".hdl").style.left=`${o*20}%`),s.k==="scale"&&(r.querySelector(".fishes").innerHTML=Array.from({length:o},()=>XT).join("")||"<em>empty</em>"),s.k==="thermo"&&(r.querySelector(".tube i").style.height=`${8+o/6*84}%`,r.querySelector(".tube b").textContent=`${o>3?"+":""}${o-3}\xB0`),s.k==="toggle"){let a=r.querySelector(".tog");a.classList.toggle("on",!!o),a.firstChild.textContent=o?"ON":"OFF"}}}function hy(n,e,t){let i=null,s=null,r=(d,p)=>{e.c[d]=p,t("set",d)},o=(d,p=1)=>{e.t[d]=(e.t[d]||0)+p,t("tap",d)};n.addEventListener("pointerdown",d=>{let p=d.target.closest("[data-pick],[data-step],[data-tog],[data-tap],[data-hold],[data-lev],[data-crank]");if(!p)return;d.preventDefault();let u=p.dataset;if(u.pick)r(u.pick,+u.v);else if(u.step)r(u.step,Math.max(0,Math.min(+u.max,(+e.c[u.step]||0)+ +u.d)));else if(u.tog)r(u.tog,e.c[u.tog]?0:1);else if(u.tap){if(o(u.tap),u.morse){let g=p.parentNode.querySelector(".dots");for(g.insertAdjacentHTML("beforeend","<i></i>");g.children.length>6;)g.firstChild.remove()}p.classList.remove("hit"),p.offsetWidth,p.classList.add("hit")}else if(u.hold){p.classList.add("down");let g=p.querySelector(".ring"),m=performance.now();i={b:p,id:u.hold};let x=()=>{if(!i||i.b!==p)return;let f=Math.min(1,(performance.now()-m)/1100);if(g.style.strokeDashoffset=264*(1-f),f>=1){o(u.hold),a(),p.classList.add("hit");return}requestAnimationFrame(x)};t("hold",u.hold),x()}else if(u.lev)p.setPointerCapture(d.pointerId),s={k:"lev",b:p,id:u.lev,max:+u.max},c(d);else if(u.crank){p.setPointerCapture(d.pointerId);let g=p.getBoundingClientRect();s={k:"crank",b:p,id:u.crank,cx:g.left+g.width/2,cy:g.top+g.height/2,a:null,sum:0},l(d)}});let a=()=>{if(i){i.b.classList.remove("down");let d=i.b.querySelector(".ring");d.style.strokeDashoffset=264,i=null}},c=d=>{let p=s.b.querySelector(".slot").getBoundingClientRect(),u=(d.clientX-p.left)/p.width,g=Math.max(0,Math.min(s.max,Math.round(u*s.max)));g!==+(e.c[s.id]||0)&&r(s.id,g)},l=d=>{let p=Math.atan2(d.clientX-s.cx,-(d.clientY-s.cy));if(s.a!==null){let u=p-s.a;if(u>Math.PI&&(u-=6.283),u<-Math.PI&&(u+=6.283),s.sum+=u,s.b.rot=(s.b.rot||0)+u,s.b.querySelector(".arm").style.transform=`rotate(${s.b.rot}rad)`,Math.floor(Math.abs(s.sum)/6.283)>=1){s.sum=0,o(s.id);let m=s.b.querySelectorAll(".cdots i"),x=s.b.n=((s.b.n||0)+1)%3;m.forEach((f,_)=>f.classList.toggle("on",_<x))}else t("crank",s.id)}s.a=p};n.addEventListener("pointermove",d=>{s&&(s.k==="lev"?c(d):l(d))});let h=()=>{s=null,a()};n.addEventListener("pointerup",h),n.addEventListener("pointercancel",h),n.addEventListener("pointerleave",d=>{i&&d.target===n&&a()})}var pe=n=>document.querySelector(n),YT=n=>[...document.querySelectorAll(n)],ZT=n=>Array.from({length:n},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),ls=n=>n[Math.random()*n.length|0],Hl=n=>{n=[...n];for(let e=n.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[n[e],n[t]]=[n[t],n[e]]}return n},$r=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Kr=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},gt=sessionStorage.getItem("cc-pid");gt||(gt=ZT(10),sessionStorage.setItem("cc-pid",gt));var da=()=>(Kr("lf-nick")||"Penguin").slice(0,12),as=(n,e,t)=>n.some(i=>i[0]===e)?e:t,Wl=(()=>{let n={};try{n=$0(JSON.parse(Kr("lf-fit")))||{}}catch{}return{h:as(W0,n.h,"none"),p:as(X0,n.p,"solid"),x:as(Z0,n.x,"none"),e:as(q0,n.e,"none"),sh:as(Y0,n.sh,"none"),f:n.f?1:0}})(),cs=[{n:"Director",b:"Command Igloo",c:"#f2b61f",st:["Throne","Signal Deck","Launch Pad"],k:["knob","compass","hold","button","lever","toggle"],w:["Vision Beam","Board Bell","Pivot Lever","Crown Polish","Mission Gong","Speech Mic","Flag Hoist","Investor Wave","Throne Warmer","Synergy Scepter","Season Drum","Founder Flag","Launch Key","Royal Fan"]},{n:"Engineer",b:"Generator Shed",c:"#e8413c",st:["Boiler","Fuse Box","Pipe Works"],k:["lever","toggle","crank","knob","button","thermo"],w:["Fish Cannon","Snow Compiler","Krill Throttle","Bug Net","Deploy Sled","Frost Firewall","Beak Bot","Debug Flipper","Robo Waddle","Cache Freezer","Boiler Valve","Turbine Brake","Fuse Twelve","Pipe Wrench"]},{n:"Comms",b:"Radio Mast",c:"#2f7df0",st:["Radio Desk","Dish Roof","Telegraph"],k:["tuner","compass","morse","toggle","knob","button"],w:["Radio Dial","Satellite Dish","Hype Horn","Morse Key","Billboard Glow","Viral Waddle","Snowstagram Filter","Slogan Mixer","Ad Blimp","Meme Machine","Jingle Organ","Static Scrubber","Signal Booster","Echo Chamber"]},{n:"Fish Keeper",b:"Fish Depot",c:"#1fb574",st:["Weigh Station","Loading Dock","Vault"],k:["scale","crates","knob","lever","button","toggle"],w:["Fish Vault","Krill Futures","Herring Hedge","Burn Valve","Cod Coupons","Tax Glacier","Runway Ruler","Salmon Shares","Coin Flipper","Audit Lamp","Budget Blender","Profit Pump","Fish Scale","Crate Crane"]},{n:"People & Ops",b:"Bunkhouse",c:"#f27a2c",st:["Bunk Room","Mess Hall","Heater Room"],k:["thermo","toggle","knob","button","crates","lever"],w:["Huddle Heater","Nap Schedule","Snack Chute","Hiring Slide","Morale Mittens","Igloo Wi-Fi","Fish Pizza Oven","Waddle Desk","Culture Kazoo","Molting Leave","Badge Printer","Cocoa Glacier","Bunk Bell","Sock Dryer"]},{n:"Scientist",b:"Lab Dome",c:"#b25be8",st:["Microscope","Core Drill","Sample Lab"],k:["lever","crank","toggle","tuner","hold","knob"],w:["Microscope Focus","Ice Core Drill","Sample Mixer","Krill Counter","Aurora Lamp","Balloon Winch","Petri Fridge","Plankton Zoom","Gizmo Lever","Data Igloo","Spectro Dial","Lab Goggles","Beaker Bubbler","Tide Gauge"]}],$T=["Launch the weather balloon","Send the supply signal","Fire up the aurora lamp","Ship the fish export","Survive the board meeting","Pitch the walrus investors","Restart the big generator","Beam the quarterly report"],tp=n=>"\u{1F41F}"+(n>=1e12?(n/1e12).toFixed(1)+"T":n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?Math.round(n/1e3)+"K":Math.round(n)),ca,un=(n,e=.09,t="square",i=.05)=>{try{ca||=new(window.AudioContext||window.webkitAudioContext);let s=ca.createOscillator(),r=ca.createGain();s.type=t,s.frequency.value=n,r.gain.value=i,r.gain.exponentialRampToValueAtTime(1e-4,ca.currentTime+e),s.connect(r).connect(ca.destination),s.start(),s.stop(ca.currentTime+e)}catch{}},lr=n=>{try{navigator.vibrate?.(n)}catch{}},uy=new Proxy({},{get:(n,e)=>e==="beast"?()=>{un(90,.5,"sawtooth",.08)}:()=>{}}),Bs=null,qt=!1,D=null,My=0,Kd=0,Nn={c:{},t:{},h:0,l:0},hs=()=>D&&D.host===gt;function cr(){Ui.publish({pid:gt,nick:da(),fit:Wl,code:qt?null:Bs,in:Nn,g:hs()&&!qt?D:null})}var np=()=>Ui.peers().filter(n=>n.code===Bs),JT={c:{},t:{},h:0,l:0};function zs(n){return n===gt?Nn:Ui.peers().find(t=>t.pid===n)?.in||JT}var KT=()=>Date.now()+My,ip=n=>(D.P[n]||[]).flatMap(e=>e.c),jT=(n,e)=>ip(n).find(t=>t.i===e);function vy(){D={host:gt,ph:"lobby",pl:[],q:0,run:10,prog:0,tgt:0,ok:0,miss:0,val:0,P:{},I:{},M:null,E:null,nev:0,nmis:0,lead:null,fx:{},now:Date.now()}}var Qu=(n,e,t={})=>({id:n,n:String(e||"Penguin").slice(0,12),h:as(W0,t.h,"none"),p:as(X0,t.p,"solid"),x:as(Z0,t.x,"none"),e:as(q0,$0(t).e,"none"),sh:as(Y0,t.sh,"none"),f:t.f?1:0});function QT(n){let e={};return D.pl.forEach((t,i)=>{let s=cs[t.r],r=qt?Hl(Object.keys(la)).slice(0,6):Hl(s.k),o=Hl(qt?cs.flatMap(c=>c.w):s.w),a=qt?Hl(cs.flatMap(c=>c.st)).slice(0,3):s.st;e[t.id]=a.map((c,l)=>({n:c,c:[0,1].map(h=>{let d=r[l*2+h];return{i:`${n}${i}${l}${h}`,n:o[l*2+h],k:d,...d==="knob"?{o:Math.random()*6|0}:{}}})}))}),e}function nf(n){let e=D.pl.length,t=Date.now();D.q=n,D.prog=0,D.ph="play",D.I={},D.E=null,D.M=null,D.fx={},D.tgt=qt?8+n*3:6+e*5+n*3,D.lead=qt?gt:D.pl[(n-1)%e].id,D.P=QT(n),D.nev=t+(n>=2?13e3+Math.random()*8e3:1e13),D.nmis=t+(qt||e<2?1e13:9e3),D.pl.forEach((i,s)=>Jr(i.id,t+3e3+s*700))}var e3=()=>Math.max(5e3,12500-D.q*900),t3=(n,e)=>+(zs(n).c[e.i]||0);function n3(){let n=new Set(Object.values(D.I).filter(Boolean).map(e=>e.c));return D.M?.reqs.forEach(e=>n.add(e.c)),n}function by(n){let e=n3(),t=[];for(let i of D.pl)for(let s of ip(i.id))!e.has(s.i)&&n(i.id,s)&&t.push([i.id,s]);return t}function wy(n,e){let t=t3(n,e),i=ju(e);if(i==="tap")return Math.random()*4|0;if(i==="tog")return t?0:1;let s;do s=Math.random()*ly(e)|0;while(s===t);return s}function Jr(n,e=Date.now()){if(D.M&&D.M.lead===n){D.I[n]=null;return}let t=by(()=>!0);if(!t.length){D.I[n]=null;return}let i=t.filter(([l])=>l!==n),s=t.filter(([l])=>l===n),[r,o]=i.length&&(Math.random()<.8||!s.length)?ls(i):ls(s),a=wy(r,o),c=e3();D.I[n]={c:o.i,o:r,v:a,b:+(zs(r).t[o.i]||0),n:ay(o),x:$d(o,a),s:e,e:e+c,d:c}}var fy=(n,e,t,i,s)=>{let r=jT(n,e);if(!r)return!1;let o=zs(n);return ju(r)==="tap"?+(o.t[e]||0)-i>=s:+(o.c[e]||0)===t};function i3(n){D.pl=D.pl.filter(e=>e.id!==n),delete D.P[n],delete D.I[n];for(let e in D.I)D.I[e]&&D.I[e].o===n&&Jr(e);D.M&&(D.M.lead===n||D.M.reqs.some(e=>e.o===n))&&(D.M=null),D.lead===n&&D.pl.length&&(D.lead=D.pl[0].id),D.pl.length||(D.ph="over")}function s3(n){let e=D.lead,t=D.pl.length,i=by((o,a)=>(o!==e||t<2)&&ju(a)!=="tap"),s=[];for(let[o,a]of Hl(i)){if(s.length>=(t>3?3:2))break;if(s.some(l=>l.o===o)&&i.some(([l])=>!s.some(h=>h.o===l)))continue;let c=wy(o,a);s.push({c:a.i,o,v:c,x:$d(a,c),r:D.pl.findIndex(l=>l.id===o),d:0})}if(s.length<2){D.nmis=n+5e3;return}let r=Math.max(16e3,26e3-D.q*900);D.M={lead:e,m:ls($T),reqs:s,s:n,e:n+r,d:r},D.I[e]=null,D.nmis=n+1e13}function r3(){let n=Date.now(),e=D.pl.map(r=>r.id),t=["seal","blizzard","crack","skua"];D.q>=3&&e.length>1&&t.push("orca","orca");let i=ls(t),s=ls(e);if(i==="orca"||i==="seal"){let r=i==="orca"?6500:7e3;D.E={k:i,e:n+r,t:s,b:Object.fromEntries(e.map(o=>[o,i==="orca"?zs(o).h:zs(o).l]))};for(let o in D.I)D.I[o]&&(D.I[o].e+=r);D.M&&(D.M.e+=r)}else if(i==="skua"){let r=ls(ip(s));D.E={k:i,e:n+12e3,t:s,c:r?.i}}else D.E={k:i,e:n+(i==="blizzard"?14e3:11e3),t:s};D.nev=n+17e3+Math.random()*12e3-Math.min(6e3,D.q*700)}function o3(){if(!hs())return;let n=Date.now(),e=!1;if(D.ph==="lobby"){let t=[Qu(gt,da(),Wl),...np().filter(i=>!i.g&&Ui.age(i.pid)<15e3).map(i=>Qu(i.pid,i.nick,i.fit))].slice(0,6);JSON.stringify(t)!==JSON.stringify(D.pl)&&(D.pl=t,e=!0)}else if(D.ph==="play"){if(!qt)for(let i of[...D.pl])i.id!==gt&&Ui.age(i.id)>2e4&&(i3(i.id),e=!0);let t=i=>25e4*D.q*D.q*(1+D.pl.length/3)*i;for(let i of D.pl){let s=D.I[i.id];if(!s){D.M&&D.M.lead===i.id||(Jr(i.id),e=!0);continue}n<s.s||(fy(s.o,s.c,s.v,s.b,s.n)?(D.prog++,D.ok++,D.val+=t(1),D.fx[i.id]={k:"ok",t:n,o:s.o},Jr(i.id),e=!0):n>s.e&&(D.run--,D.miss++,D.fx[i.id]={k:"miss",t:n,o:s.o},Jr(i.id),e=!0))}if(D.M){let i=D.M,s=!0;for(let r of i.reqs){let o=fy(r.o,r.c,r.v)?1:0;o!==r.d&&(r.d=o,e=!0),o||(s=!1)}s?(D.prog+=3,D.ok++,D.val+=t(4),D.fx._={k:"mission",t:n,m:i.m},D.M=null,Jr(i.lead,n+800),D.nmis=n+15e3+Math.random()*9e3,e=!0):n>i.e&&(D.run-=2,D.miss++,D.fx._={k:"missionmiss",t:n,m:i.m},D.M=null,Jr(i.lead,n+800),D.nmis=n+15e3+Math.random()*9e3,e=!0)}else n>D.nmis&&(s3(n),e=!0);if(D.E){let i=D.E;if(i.k==="orca"||i.k==="seal"){let s=i.k==="orca"?1:5;D.pl.every(o=>(i.k==="orca"?zs(o.id).h:zs(o.id).l)-(i.b[o.id]??0)>=s)?(D.E=null,D.prog++,D.fx._={k:i.k+"ok",t:n,p:i.t},e=!0):n>i.e&&(D.run-=i.k==="orca"?2:1,D.E=null,D.fx._={k:i.k+"miss",t:n,p:i.t},e=!0)}else n>i.e&&(D.E=null,e=!0)}else n>D.nev&&(r3(),e=!0);D.run<=0?(D.run=0,D.ph="over",e=!0):D.prog>=D.tgt&&(D.ph="q",D.qe=n+5500,D.run=Math.min(10,D.run+2),D.val*=1.25,D.M=null,D.E=null,e=!0)}else D.ph==="q"&&n>D.qe&&(nf(D.q+1),e=!0);(e||n-D.now>1e3)&&(D.now=n,qt||cr(),jr())}setInterval(o3,90);Ui.onChange(()=>{if(!Bs||hs()||qt)return;let n=np().find(e=>e.g&&e.g.host===e.pid);n&&n.g.now!==Kd&&(Kd=n.g.now,My=n.g.now-Date.now(),D=n.g,jr())});var Xn={fx:{},run:10,q:0,ph:"",E:""},ef=!1;function jr(){if(!D)return;for(let i of D.pl){let s=D.fx?.[i.id],r=Xn.fx[i.id];s&&(!r||r.t!==s.t)&&dy(i.id,s)}let n=D.fx?._,e=Xn.fx._;n&&(!e||e.t!==n.t)&&dy(null,n),Xn.fx=JSON.parse(JSON.stringify(D.fx||{})),D.ph!==Xn.ph&&l3(Xn.ph,D.ph),(D.run!==Xn.run||D.q!==Xn.q)&&(Gl(D.ph==="lobby"?10:D.run,Math.max(1,D.q)),D.run<Xn.run&&D.ph!=="lobby"&&(un(110,.4,"sawtooth",.07),lr(150)),Xn.run=D.run,Xn.q=D.q);let t=D.E?D.E.k+D.E.e:"";t!==Xn.E&&(a3(D.E),Xn.E=t),sf()}var ua=n=>D?D.pl.findIndex(e=>e.id===n):-1;function dy(n,e){let t=ua(n),i=ua(e.o);if(e.k==="ok")i>=0&&qd(i,!0),qn[t]&&qn[t].emote(ls([0,3,5])),i>=0&&qn[i]&&i!==t&&qn[i].emote(ls([0,2,4])),n===gt&&(un(880,.08),setTimeout(()=>un(1320,.1),70),xy("ok"));else if(e.k==="miss")i>=0&&qd(i,!1),qn[t]&&qn[t].emote(1),n===gt&&(un(160,.25,"sawtooth"),lr(120),xy("miss"));else if(e.k==="mission"){Yd(),ty(),E1(0,0,90),qn.forEach(s=>s?.emote(ls([0,3,5]))),os(`Mission done: ${e.m}!`),Ey(3500);for(let s=0;s<4;s++)setTimeout(()=>un(523+s*131,.15,"triangle",.07),s*110)}else e.k==="missionmiss"?(os(`Mission failed: ${e.m}. The ice cracked`),qn.forEach(s=>s?.emote(1)),lr(250)):e.k==="orcaok"?(Yu("miss"),os("Huddle held! The orca missed"),un(660,.1),setTimeout(()=>un(990,.15),90)):e.k==="orcamiss"?(Yu("miss"),Ds("CRUNCH!",0,3,0,2.6),os("The orca took a bite of the ice!"),lr(300)):e.k==="sealok"?(Al(),os("The seal slid away"),un(700,.1)):e.k==="sealmiss"&&(Al(),os("The seal broke the ice"),lr(200))}function a3(n){if(fd(n&&n.k==="blizzard"?2:0),!n){Al(),rp(),pe("#panelWrap").classList.remove("flip");return}let e=ua(n.t),t=qn[e];if(n.k==="orca"&&t&&(Hd(0,t,uy),Ey(2600,e)),n.k==="skua"&&t&&(Hd(2,t,uy),setTimeout(()=>{D?.E?.k==="skua"&&Yu("miss")},2200)),n.k==="seal"&&t){let i=Zr(e),s=1.4;C1([Math.cos(i)*s,Math.sin(i)*s,0]),R1()}n.k==="crack"&&(be.shake=.35),n.t===gt&&(n.k==="blizzard"&&g3(),n.k==="crack"&&(pe("#panelWrap").classList.add("flip"),os("Ice crack! Your console flipped. Turn your phone around")),n.k==="skua"&&os("A skua stole one of your labels!"))}function l3(n,e){if(Xn.ph=e,e==="q"){for(let t=0;t<3;t++)setTimeout(()=>un([523,659,784][t],.15),t*120);Yd(),D.q>=3&&!ef&&!qt&&(ef=!0,Kr("lf-wins",String((+Kr("lf-wins")||0)+1)),os("+1 Pen Island win toward new outfits"))}if(e==="over"){un(110,.6,"triangle",.08);let t=Math.max(0,D.q-1);Kr("cc-best",Math.max(t,+Kr("cc-best")||0))}e==="play"&&(Mi=0,fa="")}var qn=[],Vl=[];function Sy(){let n=D?D.pl:[{id:gt,n:da(),...Wl}];for(let e=0;e<6;e++){let t=n[e],i=qn[e];if(t&&(!i||i.who!==t.id+t.h+t.p+t.x+t.e+t.sh+t.f)){i?.dispose();let s=new Gu(e,{h:t.h,p:t.p,x:t.x,e:t.e,sh:t.sh,f:t.f});s.who=t.id+t.h+t.p+t.x+t.e+t.sh+t.f;let[r,o]=Xd(e,jx);s.x=r,s.z=o,s.yaw=s.face=Math.atan2(r,o),qn[e]=s,Vl[e]||=b1(),Vl[e].visible=!0,Vl[e].position.set(r,.008,o)}else!t&&i&&(i.dispose(),qn[e]=null,Vl[e]&&(Vl[e].visible=!1))}ey(n.length)}var tf=new P(0,9,16),py=new P(0,.6,0),ha=new P,Ty=0,jd=-1;function Ey(n,e=-1){Ty=performance.now()+n,jd=e}function c3(n,e){let t=ua(gt),i=D&&D.ph==="play"&&t>=0,s=performance.now()<Ty,r,o,a=46;if(i&&!s){let d=Zr(t),p=[Math.cos(d),Math.sin(d)];r=[p[0]*11.8+p[1]*2,6.6,p[1]*11.8-p[0]*2],o=[p[0]*2.9,.75,p[1]*2.9],a=46}else if(s&&jd>=0){let d=Zr(jd),p=[Math.cos(d),Math.sin(d)];r=[p[0]*9+p[1]*3,5.5,p[1]*9-p[0]*3],o=[p[0]*4,.6,p[1]*4]}else{let d=n*.06+1.1;r=[Math.cos(d)*15.5,9.5,Math.sin(d)*15.5],o=[0,.4,0],a=D?.ph==="play"?48:44}let c=1-Math.exp(-e*2.2);tf.lerp(ha.set(...r),c),py.lerp(ha.set(...o),c),be.track={p:tf.toArray(),l:py.toArray(),w:1,fov:a};let l=pe("#sheet"),h=l&&!l.hidden?l.offsetHeight:0;be.pad={t:0,b:h*.92,r:0}}function h3(){let n=D?D.pl:[],e="";n.forEach((i,s)=>{let r=qn[s];if(!r||(ha.set(r.x,1.78+mt.position.y,r.z).project(nn),ha.z>1))return;let o=(ha.x*.5+.5)*innerWidth,a=(-ha.y*.5+.5)*innerHeight,c=D&&D.ph!=="lobby"&&D.lead===i.id;e+=`<div class="tag${i.id===gt?" me":""}${c?" lead":""}" style="--c:${cs[s].c};transform:translate(${o.toFixed(0)}px,${a.toFixed(0)}px) translate(-50%,-100%)">${c?"<em>Chief</em>":""}${$r(i.n)}<small>${cs[s].n}</small></div>`});let t=pe("#tags");t.innerHTML!==e&&(t.innerHTML=e)}function ar(n){cf(!!D&&D.ph==="play"),YT(".pane").forEach(e=>e.hidden=e.id!==n),pe("#sheet").hidden=!n,pe("#title").hidden=n!=="home",pe("#hud").hidden=!(D&&(D.ph==="play"||D.ph==="q"))}var fa="",Mi=0;function sf(){if(!D)return;let n=D.ph;if(n==="lobby")ar("lobby"),Qd();else if(n==="play"){if(ua(gt)<0){ar("lobby"),Qd(),pe("#lobT").textContent="This crew is already playing. Wait for the next round.";return}ar("play"),f3()}else n==="q"?(ar("qscr"),d3()):n==="over"&&(ar("over"),p3());u3(),m3()}function u3(){if(!D||D.ph==="lobby")return;let n=D.pl.find(e=>e.id===D.lead);pe("#sL").textContent=`Season ${D.q}`,pe("#cL").textContent=n?`Chief: ${n.id===gt?"you":n.n}`:"",pe("#vL").textContent=tp(D.val),pe("#iceB i").style.width=D.run*10+"%",pe("#iceB").classList.toggle("low",D.run<=3),pe("#prgB i").style.width=Math.min(100,D.prog/Math.max(1,D.tgt)*100)+"%",pe("#pL").textContent=`${D.prog}/${D.tgt}`}function Qd(){pe("#cCode").textContent=Bs?Bs.slice(3):"",pe("#crewL").innerHTML=D.pl.map((e,t)=>`<div class="mate" style="--c:${cs[t].c}"><b>${$r(e.n)}${e.id===gt?" (you)":""}</b><small>${cs[t].n} \xB7 ${cs[t].b}</small></div>`).join("");let n=D.pl.length;pe("#bStart").hidden=!hs(),pe("#bStart").disabled=n<2,pe("#lobT").textContent=hs()?n<2?"Need at least 2 penguins. Up to 6 can play.":`${n} penguins ready. Same room, sound on!`:"Waiting for the host to start\u2026",pe("#netL").textContent=Ui.connected()?"Live":"Connecting\u2026"}function f3(){let n=D.P[gt]||[],e=ua(gt),t=qt?{n:"Solo founder",b:"Every station",c:"#f2b61f"}:cs[e];document.documentElement.style.setProperty("--rc",t.c),pe("#roleL").innerHTML=`${$r(t.n)} <small>${$r(t.b)}</small>`;let i=n.map(o=>o.c.map(a=>a.i).join()).join("|")+Mi;i!==fa&&(fa=i,pe("#tabs").innerHTML=n.map((o,a)=>`<button class="${a===Mi?"on":""}" data-tab="${a}">${$r(o.n)}</button>`).join(""),pe("#panel").innerHTML=n[Mi]?cy(n[Mi]):""),n[Mi]&&Jd(pe("#panel"),n[Mi],Nn,D.E&&D.E.k==="skua"&&D.E.t===gt?D.E.c:null);let s=D.M,r=s&&s.lead===gt;pe("#mis").hidden=!r,pe("#ord").hidden=!!r,pe("#heads").hidden=!(s&&!r),r&&(pe("#misT").textContent=s.m,pe("#misL").innerHTML=s.reqs.map(o=>`<li class="${o.d?"done":""}" style="--c:${cs[o.r]?.c||"#fff"}"><b>${$r(D.pl[o.r]?.n||"")}</b> ${$r(o.x)}</li>`).join(""))}function d3(){let n=D.pl[D.q%Math.max(1,D.pl.length)];pe("#qT").textContent=`Season ${D.q} done!`,pe("#qP").textContent=`The ice grew back a little. ${qt?"":`Next Station Chief: ${n?.id===gt?"you":n?.n||""}.`}`,pe("#qS").innerHTML=`<div><small>Valuation</small><b>${tp(D.val)}</b></div><div><small>Ice sheet</small><b>${D.run}/10</b></div><div><small>Orders done</small><b>${D.ok}</b></div><div><small>Missed</small><b>${D.miss}</b></div>`}var my="";function p3(){let n=Math.max(0,D.q-1),e=Math.max(n,+Kr("cc-best")||0);if(pe("#oT").textContent=D.pl.length?"The station sank":"The crew left",pe("#oP").textContent=n?`Your crew ran Floe Station for ${n} season${n>1?"s":""}.`:"The station sank in its first season. Shout louder!",pe("#oS").innerHTML=`<div><small>Valuation</small><b>${tp(D.val)}</b></div><div><small>Seasons</small><b>${n}</b></div><div><small>Orders done</small><b>${D.ok}</b></div><div><small>Best ever</small><b>${e}</b></div>`,my!==D.ok+":"+D.val&&D.pl.length){my=D.ok+":"+D.val;let t=10+n*8+Math.min(40,D.ok),i=Mp({game:"crew",won:n>0&&n>=e,friends:D.pl.length>1,fish:t});pe("#oF").textContent=[`+${t} fish. You have ${Yl()}.`,...i].join(`
`)}pe("#bAgain").hidden=!hs()}var gy;function xy(n){let e=pe("#ord");e.classList.remove("ok","miss"),e.offsetWidth,e.classList.add(n),clearTimeout(gy),gy=setTimeout(()=>e.classList.remove(n),400)}var yy;function os(n){let e=pe("#toast");e.textContent=n,e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),clearTimeout(yy),yy=setTimeout(()=>e.classList.remove("on"),2600)}var Ay=(n,e)=>{if(n==="set")un(320+Math.random()*300,.04);else if(n==="tap")un(440,.06),lr(12);else if(n==="hold")un(260,.05,"triangle");else if(n==="crank"){Math.random()<.25&&un(180+Math.random()*60,.02);return}qt||cr(),D?.P[gt]?.[Mi]&&Jd(pe("#panel"),D.P[gt][Mi],Nn,null)};hy(pe("#panel"),Nn,Ay);pe("#tabs").addEventListener("pointerdown",n=>{let e=n.target.closest("[data-tab]");e&&(Mi=+e.dataset.tab,un(600,.03,"triangle"),sf())});{let n=null,e=pe("#panel");e.addEventListener("touchstart",t=>{n=t.target.closest("[data-lev],[data-crank],[data-hold]")?null:t.touches[0].clientX},{passive:!0}),e.addEventListener("touchend",t=>{if(n===null||!D?.P[gt])return;let i=t.changedTouches[0].clientX-n;if(Math.abs(i)>70){let s=D.P[gt].length;Mi=(Mi+(i<0?1:s-1))%s,un(600,.03,"triangle"),sf()}n=null})}var sp=!1,ep=0;function m3(){let n=D&&D.ph==="play"?D.E:null;if(pe("#orca").hidden=!(n&&n.k==="orca"),n&&n.k==="orca"){let t=zs(gt).h-(n.b[gt]??0)>=1,i=D.pl.filter(s=>zs(s.id).h-(n.b[s.id]??0)<1).length;pe("#hud2").classList.toggle("done",t),pe("#hud2").textContent=t?"HUDDLED":"HUDDLE",pe("#orcaN").textContent=hs()||qt?`${i} still to huddle`:"Everyone has to tap!"}let e=!!n&&n.k==="seal";e&&pe("#seal").hidden&&(pe("#seal").hidden=!1,Cy()),e||(pe("#seal").hidden=!0),document.body.classList.toggle("quake",e)}function Cy(){let n=pe("#sealB");n.style.left=20+Math.random()*(innerWidth-150)+"px",n.style.top=innerHeight*.45+Math.random()*(innerHeight*.4)+"px"}pe("#sealB").addEventListener("pointerdown",n=>{n.preventDefault(),Nn.l++,un(200+Nn.l%5*60,.06),lr(15),Cy(),qt||cr()});pe("#hud2").addEventListener("pointerdown",n=>{n.preventDefault(),Nn.h++,un(700,.1),lr(30),qt||cr(),sf()});function g3(){sp=!0,ep=0;let n=pe("#frost"),e=Math.min(2,devicePixelRatio||1);n.width=innerWidth*e,n.height=innerHeight*e;let t=n.getContext("2d");t.scale(e,e),t.fillStyle="rgba(240,248,252,.96)",t.fillRect(0,0,innerWidth,innerHeight);for(let i=0;i<260;i++)t.fillStyle=`rgba(255,255,255,${Math.random()*.9})`,t.beginPath(),t.arc(Math.random()*innerWidth,Math.random()*innerHeight,2+Math.random()*9,0,7),t.fill();n.hidden=!1,pe("#frostT").hidden=!1}function rp(){sp=!1,pe("#frost").hidden=!0,pe("#frostT").hidden=!0}{let n=pe("#frost"),e,t,i=s=>{if(!sp)return;let r=n.getContext("2d");r.globalCompositeOperation="destination-out",r.lineWidth=70,r.lineCap="round",r.beginPath(),r.moveTo(e??s.clientX,t??s.clientY),r.lineTo(s.clientX,s.clientY),r.stroke(),r.globalCompositeOperation="source-over",ep+=Math.hypot(s.clientX-(e??s.clientX),s.clientY-(t??s.clientY)),e=s.clientX,t=s.clientY,ep>innerWidth*9&&rp()};n.addEventListener("pointerdown",s=>{e=s.clientX,t=s.clientY,i(s)}),n.addEventListener("pointermove",s=>{(s.buttons||s.pointerType==="touch")&&i(s)}),n.addEventListener("pointerup",()=>{e=t=void 0})}var _y=performance.now()/1e3,Ry=/[?&]still\b/.test(location.search);function Iy(){requestAnimationFrame(Iy);let n=performance.now()/1e3,e=Math.min(.1,n-_y);_y=n,Sy(),qn.forEach((t,i)=>{t&&(t.look=[tf.x,tf.z],t.pose(n,e))}),Ry||(ny(n,e),$x(n,e),c3(n,e),Su(n,e),h3()),x3()}function x3(){if(!D||D.ph!=="play")return;let n=KT();if(D.M&&D.M.lead===gt){let r=Math.max(0,(D.M.e-n)/D.M.d);pe("#misB i").style.width=r*100+"%";return}let e=D.I[gt],t=pe("#ordT");if(!e){t.textContent=D.M?"Listen to the Chief!":"Stand by\u2026",pe("#tm i").style.width="0",pe("#ordS").textContent="";return}if(n<e.s){t.textContent="Get ready\u2026",pe("#ordS").textContent="Read your orders out loud",pe("#tm i").style.width="100%";return}t.dataset.k!==e.c+e.s&&(t.dataset.k=e.c+e.s,t.textContent=e.x,un(520,.04,"triangle"));let i=e.o===gt?"This one is on your console!":qt?"":"Shout it! Someone else has this control";pe("#ordS").textContent!==i&&(pe("#ordS").textContent=i);let s=Math.max(0,(e.e-n)/e.d);pe("#tm i").style.width=s*100+"%",pe("#tm i").classList.toggle("low",s<.3)}var y3="BCDFGHJKLMNPQRSTVWXZ",Py=()=>{for(let n of["c","t"])Nn[n]={};Nn.h=Nn.l=0};function Ly(n){Bs="cc-"+n,qt=!1,D=null,Kd=0,fa="",ef=!1,Py(),ar("lobby"),pe("#cCode").textContent=n,pe("#crewL").innerHTML="",pe("#lobT").textContent="Finding the crew\u2026",pe("#bStart").hidden=!0,cr()}var _3=n=>()=>vp(()=>{let e=pe("#nick");e&&!e.value&&(e.value=pr("lf-nick")),n()});pe("#bNew").onclick=_3(()=>{let n=Array.from({length:4},()=>ls([...y3])).join("");Ly(n),vy(),D.pl=[Qu(gt,da(),Wl)],cr(),jr()});pe("#bJoin").onclick=()=>{let n=pe("#inCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(n.length!==4){os("Enter the 4-letter crew code");return}Ly(n)};pe("#inCode").addEventListener("keydown",n=>{n.key==="Enter"&&pe("#bJoin").click()});pe("#bSolo").onclick=()=>{qt=!0,Bs=null,fa="",Py(),vy(),D.pl=[Qu(gt,da(),Wl)],D.pl[0].r=0,D.run=10,nf(1),jr()};pe("#bStart").onclick=()=>{!hs()||D.pl.length<2||(D.pl.forEach((n,e)=>n.r=e),D.run=10,D.ok=D.miss=D.val=0,nf(1),D.now=Date.now(),cr(),jr())};pe("#bAgain").onclick=()=>{if(hs()){if(fa="",ef=!1,D.run=10,D.ok=D.miss=D.val=0,qt){nf(1),jr();return}D.ph="lobby",D.q=0,D.now=Date.now(),cr(),jr()}};var op=()=>{Bs=null,qt=!1,D=null,rp(),fd(0),Al(),Xn={fx:{},run:10,q:0,ph:"",E:""},Gl(10,1),Ui.publish({pid:gt,code:null,g:null,in:null}),ar("home")};pe("#bLeave").onclick=op;pe("#bHome").onclick=op;pe("#bQuit").onclick=()=>{let n=pe("#bQuit");if(n.dataset.sure){delete n.dataset.sure,n.textContent="Quit",op();return}n.dataset.sure=1,n.textContent="Tap again",setTimeout(()=>{delete n.dataset.sure,n.textContent="Quit"},2500)};pe("#bBack").onclick=()=>{location.href="./"};setInterval(()=>{if(pe("#netS").textContent=Ui.connected()?`Playing as ${da()}`:"Connecting to the colony\u2026",Bs&&!qt&&D&&!hs()){let n=np().find(e=>e.g&&e.g.host===e.pid);(!n||Ui.age(n.pid)>15e3)&&(pe("#lobT").textContent="Lost the host. Waiting for them to come back\u2026")}D&&D.ph==="lobby"&&Qd()},1e3);window.__cc={get g(){return D},pid:gt,me:Nn,act:(n,e,t)=>{t?Nn.t[n]=(Nn.t[n]||0)+t:Nn.c[n]=e,Ay("set",n)}};(async()=>{let n=pe("#load i"),e=0;_l.forEach(t=>t.then(()=>{n.style.width=10+50*++e/_l.length+"%"},()=>{})),F1("auto"),Qx(),Gl(10,1),Sy(),Vd(),await Promise.all(_l).catch(()=>{}),await iy(),Gl(10,1),Ry||await O1([...zx()],t=>{n.style.width=60+40*t+"%"}).catch(()=>{}),requestAnimationFrame(Iy),pe("#load").classList.add("out"),setTimeout(()=>pe("#load").hidden=!0,500),ar("home")})();export{cs as ROLES};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

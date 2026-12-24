var Ps=(n,t=null)=>{try{return localStorage.getItem(n)??t}catch{return t}},Is=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},nu=(n,t)=>{try{return JSON.parse(Ps(n))||t}catch{return t}},tl=()=>+Ps("lf-fish",0)||0,tp=n=>(Is("lf-fish",tl()+Math.max(0,Math.round(n))),tl()),gw=(()=>{let n=Ps("lf-did");return n||Is("lf-did",n=Math.random().toString(36).slice(2,12)),n})();var sp=()=>nu("lf-record",{}),t1=[["first","First waddle","Finish any game",n=>Rs(n,"p")>=1],["win","Top bird","Win any game",n=>Rs(n,"w")>=1],["five","All-rounder","Play all five room games",n=>["slide","cards","dash","party","brawl"].every(t=>n[t]?.p)],["ten","Regular","Finish 10 games",n=>Rs(n,"p")>=10],["fifty","Part of the ice","Finish 50 games",n=>Rs(n,"p")>=50],["w10","Show-off","Win 10 games",n=>Rs(n,"w")>=10],["w25","Emperor","Win 25 games",n=>Rs(n,"w")>=25],["slide","Cold shoulder","Win 5 at Penguin Slide",n=>(n.slide?.w||0)>=5],["cards","Card shark","Win 5 at Crazy Eights",n=>(n.cards?.w||0)>=5],["dash","Downhill all the way","Win 3 cups in Downhill Dash",n=>(n.dash?.w||0)>=3],["party","Life of the party","Win 3 at Penguin Party",n=>(n.party?.w||0)>=3],["games","Last bird standing","Win The Flipper Games",n=>(n.brawl?.g||0)>=1],["kos","Snow problem","50 knockouts in Snowbrawl",n=>(n.brawl?.k||0)>=50],["friends","Better together","Finish 10 games with friends",n=>Rs(n,"f")>=10]],Rs=(n,t)=>Object.values(n).reduce((e,i)=>e+(i?.[t]||0),0),ep=()=>t1.filter(n=>n[3](sp())),rp=[["p2","Finish 2 games",2,()=>1],["p4","Finish 4 games",4,()=>1],["w1","Win a game",1,n=>+n.won],["w2","Win 2 games",2,n=>+n.won],["f1","Finish a game with a friend",1,n=>+!!n.friends],["slide","Finish a Penguin Slide",1,n=>+(n.game==="slide")],["cards","Finish a Crazy Eights",1,n=>+(n.game==="cards")],["dash","Finish a Downhill Dash cup",1,n=>+(n.game==="dash")],["party","Finish a Penguin Party",1,n=>+(n.game==="party")],["brawl","Finish a Snowbrawl",1,n=>+(n.game==="brawl")],["ko","Get 5 knockouts",5,n=>n.kos||0]],np=40,op=()=>{let n=new Date;return n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate()};function e1(){let n=op(),t=nu("lf-day",{}),e=n;t.d!==n&&Is("lf-day",JSON.stringify(t={d:n,n:{}}));let i=o=>(e=e*48271%2147483647)%o,s=rp.slice(),r=[];for(i(9);r.length<3;){let o=s.splice(i(s.length),1)[0];r.some(a=>a[0][0]===o[0][0])||r.push(o)}return r.map(([o,a,c])=>({id:o,text:a,goal:c,n:Math.min(c,t.n[o]||0)}))}function ap(n){let t=ep().map(a=>a[0]),e=sp(),i=e[n.game]||={p:0,w:0},s=[];i.p++,n.won&&i.w++,n.friends&&(i.f=(i.f||0)+1),n.kos&&(i.k=(i.k||0)+n.kos),n.won&&n.games&&(i.g=(i.g||0)+1),Is("lf-record",JSON.stringify(e)),n.won&&Is("lf-wins",(+Ps("lf-wins",0)||0)+1);let r=e1(),o=nu("lf-day",{d:op(),n:{}});for(let a of r)a.n>=a.goal||(o.n[a.id]=(o.n[a.id]||0)+rp.find(c=>c[0]===a.id)[3](n),o.n[a.id]>=a.goal&&(tp(np),s.push(`Challenge done: ${a.text}. +${np} fish`)));Is("lf-day",JSON.stringify(o)),n.fish&&tp(n.fish);for(let a of ep())t.includes(a[0])||s.unshift(`Trophy: ${a[1]}`);return s}var is=null,eu=!1;async function iu(n){eu=n;try{n&&!is&&!document.hidden?(is=await navigator.wakeLock?.request("screen"),is?.addEventListener("release",()=>is=null),eu||is?.release()):!n&&is&&is.release()}catch{is=null}}document.addEventListener("visibilitychange",()=>{!document.hidden&&eu&&iu(!0)});var ip=["Frosty","Waddle","Noodle","Pickles","Captain","Turbo","Snowball","Gumbo","Dizzy","Pudding","Zippy","Mango"],n1=()=>!!(Ps("lf-nick")||"").trim();function lp(n){if(n1())return n();let t=document.createElement("form"),e=ip[Math.random()*ip.length|0];t.id="ask",t.innerHTML='<style>#ask{position:fixed;inset:0;z-index:30;background:rgba(3,20,30,.6);display:grid;place-content:start center;grid-template-columns:minmax(0,380px);padding:calc(env(safe-area-inset-top) + 70px) 16px 16px}#ask>div{background:#eff6f7;color:#0b2b3c;border-radius:16px;padding:18px;display:grid;gap:12px;font:550 16px/1.35 Archivo,system-ui,sans-serif}#ask label{font:400 27px/1.05 Bagel,sans-serif}#ask input{height:52px;border:2px solid #0b2b3c;border-radius:10px;padding:0 14px;font:650 19px Archivo,sans-serif;background:#fff;color:#0b2b3c;width:100%;user-select:text;-webkit-user-select:text}#ask button{min-height:54px;border:0;border-radius:10px;background:#ffc51f;box-shadow:0 5px 0 #c98c00;color:#0b2b3c;font:400 21px Bagel,sans-serif}</style><div><label for="askN">What should we call you?</label><input id="askN" maxlength="12" autocomplete="off" spellcheck="false"><button>Let\u2019s go</button></div>',document.body.append(t);let i=t.querySelector("input");i.placeholder=e,i.focus(),t.onsubmit=s=>{s.preventDefault(),Is("lf-nick",i.value.trim().slice(0,12)||e),t.remove(),n()}}var $p=0,qu=1,Jp=2;var Ma=1,Kp=2,_i=3,ki=0,an=1,Pe=2,Hi=0,Bs=1,Yu=2,Zu=3,$u=4,jp=5,us=100,Qp=101,t0=102,e0=103,n0=104,i0=200,s0=201,r0=202,o0=203,Ll=204,Dl=205,a0=206,l0=207,c0=208,h0=209,u0=210,f0=211,d0=212,p0=213,m0=214,cc=0,hc=1,uc=2,Os=3,fc=4,dc=5,pc=6,mc=7,Ju=0,g0=1,x0=2,ri=0,y0=1,_0=2,M0=3,gc=4,v0=5,b0=6,S0=7,Du="attached",w0="detached",Ku=300,qs=301,Ys=302,Wr=303,xc=304,va=306,fs=1e3,hs=1001,Ul=1002,vn=1003,T0=1004;var ba=1005;var mn=1006,yc=1007;var Mi=1008;var oi=1009,ju=1010,Qu=1011,Xr=1012,_c=1013,_s=1014,Vn=1015,qr=1016,Mc=1017,vc=1018,Yr=1020,tf=35902,ef=35899,nf=1021,sf=1022,Un=1023,Ir=1026,Zr=1027,bc=1028,Sc=1029,rf=1030,wc=1031;var Tc=1033,Sa=33776,wa=33777,Ta=33778,Ea=33779,Ec=35840,Ac=35841,Cc=35842,Rc=35843,Ic=36196,Pc=37492,Lc=37496,Dc=37808,Uc=37809,Nc=37810,Fc=37811,Bc=37812,Oc=37813,zc=37814,kc=37815,Gc=37816,Vc=37817,Hc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,$c=36495,Jc=36283,Kc=36284,jc=36285,Qc=36286;var zo=2300,Nl=2301,Pl=2302,Uu=2400,Nu=2401,Fu=2402;var E0=3200,A0=3201;var of=0,C0=1,Wi="",He="srgb",zs="srgb-linear",ko="linear",Me="srgb";var Fs=7680;var Bu=519,R0=512,I0=513,P0=514,af=515,L0=516,D0=517,U0=518,N0=519,Fl=35044,lf=35048;var cf="300 es",Kn=2e3,Go=2001;var Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cp=1234567,No=Math.PI/180,Pr=180/Math.PI;function jn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function hf(n,t){return(n%t+t)%t}function s1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function r1(n,t,e){return n!==t?(e-n)/(t-n):0}function Fo(n,t,e){return(1-e)*n+e*t}function o1(n,t,e,i){return Fo(n,t,1-Math.exp(-e*i))}function a1(n,t=1){return t-Math.abs(hf(n,t*2)-t)}function l1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function c1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function h1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function u1(n,t){return n+Math.random()*(t-n)}function f1(n){return n*(.5-Math.random())}function d1(n){n!==void 0&&(cp=n);let t=cp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function p1(n){return n*No}function m1(n){return n*Pr}function g1(n){return(n&n-1)===0&&n!==0}function x1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function y1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),p=o((t-i)/2),d=r((i-t)/2),y=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*y,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*y,a*l);break;case"ZYZ":n.set(c*y,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $r={DEG2RAD:No,RAD2DEG:Pr,generateUUID:jn,clamp:re,euclideanModulo:hf,mapLinear:s1,inverseLerp:r1,lerp:Fo,damp:o1,pingpong:a1,smoothstep:l1,smootherstep:c1,randInt:h1,randFloat:u1,randFloatSpread:f1,seededRandom:d1,degToRad:p1,radToDeg:m1,isPowerOfTwo:g1,ceilPowerOfTwo:x1,floorPowerOfTwo:y1,setQuaternionFromProperEuler:_1,normalize:_e,denormalize:Jn},$=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],d=r[o+1],y=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=y,t[e+3]=m;return}if(f!==m||c!==p||l!==d||h!==y){let g=1-a,u=c*p+l*d+h*y+f*m,_=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let S=Math.sqrt(x),w=Math.atan2(S,u*_);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}let M=a*_;if(c=c*g+p*M,l=l*g+d*M,h=h*g+y*M,f=f*g+m*M,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],p=r[o+1],d=r[o+2],y=r[o+3];return t[e]=a*y+h*f+c*d-l*p,t[e+1]=c*y+h*p+l*f-a*d,t[e+2]=l*y+h*d+a*p-c*f,t[e+3]=h*y-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),p=c(i/2),d=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*d*y,this._y=l*d*f-p*h*y,this._z=l*h*y+p*d*f,this._w=l*h*f-p*d*y;break;case"YXZ":this._x=p*h*f+l*d*y,this._y=l*d*f-p*h*y,this._z=l*h*y-p*d*f,this._w=l*h*f+p*d*y;break;case"ZXY":this._x=p*h*f-l*d*y,this._y=l*d*f+p*h*y,this._z=l*h*y+p*d*f,this._w=l*h*f-p*d*y;break;case"ZYX":this._x=p*h*f-l*d*y,this._y=l*d*f+p*h*y,this._z=l*h*y-p*d*f,this._w=l*h*f+p*d*y;break;case"YZX":this._x=p*h*f+l*d*y,this._y=l*d*f+p*h*y,this._z=l*h*y-p*d*f,this._w=l*h*f-p*d*y;break;case"XZY":this._x=p*h*f-l*d*y,this._y=l*d*f-p*h*y,this._z=l*h*y+p*d*f,this._w=l*h*f+p*d*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new L,hp=new Qn,te=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],d=i[5],y=i[8],m=s[0],g=s[3],u=s[6],_=s[1],x=s[4],M=s[7],S=s[2],w=s[5],T=s[8];return r[0]=o*m+a*_+c*S,r[3]=o*g+a*x+c*w,r[6]=o*u+a*M+c*T,r[1]=l*m+h*_+f*S,r[4]=l*g+h*x+f*w,r[7]=l*u+h*M+f*T,r[2]=p*m+d*_+y*S,r[5]=p*g+d*x+y*w,r[8]=p*u+d*M+y*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,d=l*r-o*c,y=e*f+i*p+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/y;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(a*i-s*o)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ru.makeScale(t,e)),this}rotate(t){return this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new te;function uf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function F0(){let n=Vo("canvas");return n.style.display="block",n}var up={};function Lr(n){n in up||(up[n]=!0,console.warn(n))}function B0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var fp=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dp=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M1(){let n={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zs]:{primaries:t,whitePoint:i,transfer:ko,toXYZ:fp,fromXYZ:dp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:fp,fromXYZ:dp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var ge=M1();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Vo("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},v1=0,Dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b1=0,au=new L,je=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hs,s=hs,r=mn,o=Mi,a=Un,c=oi,l=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=jn(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Ku;je.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],y=c[9],m=c[2],g=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(y-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(y+g)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,M=(d+1)/2,S=(u+1)/2,w=(h+p)/4,T=(f+m)/4,A=(y+g)/4;return x>M&&x>S?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=T/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-y)*(g-y)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-y)/_,this.y=(f-m)/_,this.z=(p-h)/_,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ho=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),el.copy(i.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wo),nl.subVectors(this.max,wo),dr.subVectors(t.a,wo),pr.subVectors(t.b,wo),mr.subVectors(t.c,wo),ss.subVectors(pr,dr),rs.subVectors(mr,pr),Ls.subVectors(dr,mr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ls.z,Ls.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ls.z,0,-Ls.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ls.y,Ls.x,0];return!lu(e,dr,pr,mr,nl)||(e=[1,0,0,0,1,0,0,0,1],!lu(e,dr,pr,mr,nl))?!1:(il.crossVectors(ss,rs),e=[il.x,il.y,il.z],lu(e,dr,pr,mr,nl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,el=new ti,dr=new L,pr=new L,mr=new L,ss=new L,rs=new L,Ls=new L,wo=new L,nl=new L,il=new L,Ds=new L;function lu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ds.fromArray(n,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=t.dot(Ds),l=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var S1=new ti,To=new L,cu=new L,kn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):S1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);let e=To.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(cu)),this.expandByPoint(To.copy(t.center).sub(cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ui=new L,hu=new L,sl=new L,os=new L,uu=new L,rl=new L,fu=new L,ds=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hu.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),os.copy(this.origin).sub(hu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sl),a=os.dot(this.direction),c=-os.dot(sl),l=os.lengthSq(),h=Math.abs(1-o*o),f,p,d,y;if(h>0)if(f=o*c-a,p=o*a-c,y=r*h,f>=0)if(p>=-y)if(p<=y){let m=1/h;f*=m,p*=m,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-y?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=y?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(hu).addScaledVector(sl,p),d}intersectSphere(t,e){Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,s,r){uu.subVectors(e,t),rl.subVectors(i,t),fu.crossVectors(uu,rl);let o=this.direction.dot(fu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);let c=a*this.direction.dot(rl.crossVectors(os,rl));if(c<0)return null;let l=a*this.direction.dot(uu.cross(os));if(l<0||c+l>o)return null;let h=-a*os.dot(fu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,p,d,y,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,p,d,y,m,g)}set(t,e,i,s,r,o,a,c,l,h,f,p,d,y,m,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=y,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*f,y=a*h,m=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+y*l,e[5]=p-m*l,e[9]=-a*c,e[2]=m-p*l,e[6]=y+d*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,d=c*f,y=l*h,m=l*f;e[0]=p+m*a,e[4]=y*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-y,e[6]=m+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,d=c*f,y=l*h,m=l*f;e[0]=p-m*a,e[4]=-o*f,e[8]=y+d*a,e[1]=d+y*a,e[5]=o*h,e[9]=m-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,d=o*f,y=a*h,m=a*f;e[0]=c*h,e[4]=y*l-d,e[8]=p*l+m,e[1]=c*f,e[5]=m*l+p,e[9]=d*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,d=o*l,y=a*c,m=a*l;e[0]=c*h,e[4]=m-p*f,e[8]=y*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+y,e[10]=p-m*f}else if(t.order==="XZY"){let p=o*c,d=o*l,y=a*c,m=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+m,e[5]=o*h,e[9]=d*f-y,e[2]=y*f-d,e[6]=a*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(w1,t,T1)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),as.crossVectors(i,In),as.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),as.crossVectors(i,In)),as.normalize(),ol.crossVectors(In,as),s[0]=as.x,s[4]=ol.x,s[8]=In.x,s[1]=as.y,s[5]=ol.y,s[9]=In.y,s[2]=as.z,s[6]=ol.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],d=i[13],y=i[2],m=i[6],g=i[10],u=i[14],_=i[3],x=i[7],M=i[11],S=i[15],w=s[0],T=s[4],A=s[8],v=s[12],b=s[1],R=s[5],U=s[9],F=s[13],V=s[2],k=s[6],H=s[10],j=s[14],B=s[3],st=s[7],dt=s[11],ft=s[15];return r[0]=o*w+a*b+c*V+l*B,r[4]=o*T+a*R+c*k+l*st,r[8]=o*A+a*U+c*H+l*dt,r[12]=o*v+a*F+c*j+l*ft,r[1]=h*w+f*b+p*V+d*B,r[5]=h*T+f*R+p*k+d*st,r[9]=h*A+f*U+p*H+d*dt,r[13]=h*v+f*F+p*j+d*ft,r[2]=y*w+m*b+g*V+u*B,r[6]=y*T+m*R+g*k+u*st,r[10]=y*A+m*U+g*H+u*dt,r[14]=y*v+m*F+g*j+u*ft,r[3]=_*w+x*b+M*V+S*B,r[7]=_*T+x*R+M*k+S*st,r[11]=_*A+x*U+M*H+S*dt,r[15]=_*v+x*F+M*j+S*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],d=t[14],y=t[3],m=t[7],g=t[11],u=t[15];return y*(+r*c*f-s*l*f-r*a*p+i*l*p+s*a*d-i*c*d)+m*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+g*(+e*l*f-e*a*d-r*o*f+i*o*d+r*a*h-i*l*h)+u*(-s*a*h-e*c*f+e*a*p+s*o*f-i*o*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],d=t[11],y=t[12],m=t[13],g=t[14],u=t[15],_=f*g*l-m*p*l+m*c*d-a*g*d-f*c*u+a*p*u,x=y*p*l-h*g*l-y*c*d+o*g*d+h*c*u-o*p*u,M=h*m*l-y*f*l+y*a*d-o*m*d-h*a*u+o*f*u,S=y*f*c-h*m*c-y*a*p+o*m*p+h*a*g-o*f*g,w=e*_+i*x+s*M+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=_*T,t[1]=(m*p*r-f*g*r-m*s*d+i*g*d+f*s*u-i*p*u)*T,t[2]=(a*g*r-m*c*r+m*s*l-i*g*l-a*s*u+i*c*u)*T,t[3]=(f*c*r-a*p*r-f*s*l+i*p*l+a*s*d-i*c*d)*T,t[4]=x*T,t[5]=(h*g*r-y*p*r+y*s*d-e*g*d-h*s*u+e*p*u)*T,t[6]=(y*c*r-o*g*r-y*s*l+e*g*l+o*s*u-e*c*u)*T,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*T,t[8]=M*T,t[9]=(y*f*r-h*m*r-y*i*d+e*m*d+h*i*u-e*f*u)*T,t[10]=(o*m*r-y*a*r+y*i*l-e*m*l-o*i*u+e*a*u)*T,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*d-e*a*d)*T,t[12]=S*T,t[13]=(h*m*s-y*f*s+y*i*p-e*m*p-h*i*g+e*f*g)*T,t[14]=(y*a*s-o*m*s-y*i*c+e*m*c+o*i*g-e*a*g)*T,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*p+e*a*p)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,d=r*h,y=r*f,m=o*h,g=o*f,u=a*f,_=c*l,x=c*h,M=c*f,S=i.x,w=i.y,T=i.z;return s[0]=(1-(m+u))*S,s[1]=(d+M)*S,s[2]=(y-x)*S,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(p+u))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(y+x)*T,s[9]=(g-_)*T,s[10]=(1-(p+m))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let l=1/r,h=1/o,f=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Kn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),y,m;if(c)y=r/(o-r),m=o*r/(o-r);else if(a===Kn)y=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Go)y=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Kn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),d=-(i+s)/(i-s),y,m;if(c)y=1/(o-r),m=o/(o-r);else if(a===Kn)y=-2/(o-r),m=-(o+r)/(o-r);else if(a===Go)y=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=y,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gr=new L,Zn=new ae,w1=new L(0,0,0),T1=new L(1,1,1),as=new L,ol=new L,In=new L,pp=new ae,mp=new Qn,ei=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mp.setFromEuler(this),this.setFromQuaternion(mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E1=0,gp=new L,xr=new Qn,Ni=new ae,al=new L,Eo=new L,A1=new L,C1=new Qn,xp=new L(1,0,0),yp=new L(0,1,0),_p=new L(0,0,1),Mp={type:"added"},R1={type:"removed"},yr={type:"childadded",child:null},du={type:"childremoved",child:null},Ge=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new ei,i=new Qn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new te}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(xp,t)}rotateY(t){return this.rotateOnAxis(yp,t)}rotateZ(t){return this.rotateOnAxis(_p,t)}translateOnAxis(t,e){return gp.copy(t).applyQuaternion(this.quaternion),this.position.add(gp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xp,t)}translateY(t){return this.translateOnAxis(yp,t)}translateZ(t){return this.translateOnAxis(_p,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?al.copy(t):al.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Eo,al,this.up):Ni.lookAt(al,Eo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ni),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mp),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R1),du.child=t,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mp),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,t,A1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,C1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),y=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new L(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new L,Fi=new L,pu=new L,Bi=new L,_r=new L,Mr=new L,vp=new L,mu=new L,gu=new L,xu=new L,yu=new Se,_u=new Se,Mu=new Se,Oi=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),Fi.subVectors(i,e),pu.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Fi),c=$n.dot(pu),l=Fi.dot(Fi),h=Fi.dot(pu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-a*h)*p,y=(o*h-a*c)*p;return r.set(1-d-y,y,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return yu.setScalar(0),_u.setScalar(0),Mu.setScalar(0),yu.fromBufferAttribute(t,e),_u.fromBufferAttribute(t,i),Mu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(Mu,r.z),o}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),Fi.subVectors(t,e),$n.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),$n.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,i),Mr.subVectors(r,i),mu.subVectors(t,i);let c=_r.dot(mu),l=Mr.dot(mu);if(c<=0&&l<=0)return e.copy(i);gu.subVectors(t,s);let h=_r.dot(gu),f=Mr.dot(gu);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(_r,o);xu.subVectors(t,r);let d=_r.dot(xu),y=Mr.dot(xu);if(y>=0&&d<=y)return e.copy(r);let m=d*l-c*y;if(m<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(i).addScaledVector(Mr,a);let g=h*y-d*f;if(g<=0&&f-h>=0&&d-y>=0)return vp.subVectors(r,s),a=(f-h)/(f-h+(d-y)),e.copy(s).addScaledVector(vp,a);let u=1/(g+m+p);return o=m*u,a=p*u,e.copy(i).addScaledVector(_r,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},ll={h:0,s:0,l:0};function vu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=hf(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vu(o,r,t+1/3),this.g=vu(o,r,t),this.b=vu(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=O0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ge.workingToColorSpace(cn.copy(this),t),Math.round(re(cn.r*255,0,255))*65536+Math.round(re(cn.g*255,0,255))*256+Math.round(re(cn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(cn.copy(this),e);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=He){ge.workingToColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,s=cn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(ll);let i=Fo(ls.h,ll.h,e),s=Fo(ls.s,ll.s,e),r=Fo(ls.l,ll.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new rt;rt.NAMES=O0;var I1=0,ni=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Bs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Dl&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},we=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new L,cl=new $,P1=0,de=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}};var Wo=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xo=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},L1=0,On=new ae,bu=new Ge,vr=new L,Pn=new ti,Ao=new ti,sn=new L,pe=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?Xo:Wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return bu.lookAt(t),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Pn.min,Ao.min),Pn.expandByPoint(sn),sn.addVectors(Pn.max,Ao.max),Pn.expandByPoint(sn)):(Pn.expandByPoint(Ao.min),Pn.expandByPoint(Ao.max))}Pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(t,l),sn.add(vr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new L,c[A]=new L;let l=new L,h=new L,f=new L,p=new $,d=new $,y=new $,m=new L,g=new L;function u(A,v,b){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,v),f.fromBufferAttribute(i,b),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,v),y.fromBufferAttribute(r,b),h.sub(l),f.sub(l),d.sub(p),y.sub(p);let R=1/(d.x*y.y-y.x*d.y);isFinite(R)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-y.x).multiplyScalar(R),a[A].add(m),a[v].add(m),a[b].add(m),c[A].add(g),c[v].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,v=_.length;A<v;++A){let b=_[A],R=b.start,U=b.count;for(let F=R,V=R+U;F<V;F+=3)u(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new L,M=new L,S=new L,w=new L;function T(A){S.fromBufferAttribute(s,A),w.copy(S);let v=a[A];x.copy(v),x.sub(S.multiplyScalar(S.dot(v))).normalize(),M.crossVectors(w,v);let R=M.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,v=_.length;A<v;++A){let b=_[A],R=b.start,U=b.count;for(let F=R,V=R+U;F<V;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,f=new L;if(t)for(let p=0,d=t.count;p<d;p+=3){let y=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),d=0,y=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let u=0;u<h;u++)p[y++]=l[d++]}return new de(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],d=t(p,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bp=new ae,Us=new ds,hl=new kn,Sp=new L,ul=new L,fl=new L,dl=new L,Su=new L,pl=new L,wp=new L,ml=new L,ie=class extends Ge{constructor(t=new pe,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Su.fromBufferAttribute(f,t),o?pl.addScaledVector(Su,h):pl.addScaledVector(Su.sub(e),h))}e.add(pl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(hl.containsPoint(Us.origin)===!1&&(Us.intersectSphere(hl,Sp)===null||Us.origin.distanceToSquared(Sp)>(t.far-t.near)**2))&&(bp.copy(r).invert(),Us.copy(t.ray).applyMatrix4(bp),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,m=p.length;y<m;y++){let g=p[y],u=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,S=x;M<S;M+=3){let w=a.getX(M),T=a.getX(M+1),A=a.getX(M+2);s=gl(this,u,t,i,l,h,f,w,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=y,u=m;g<u;g+=3){let _=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);s=gl(this,o,t,i,l,h,f,_,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,m=p.length;y<m;y++){let g=p[y],u=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,S=x;M<S;M+=3){let w=M,T=M+1,A=M+2;s=gl(this,u,t,i,l,h,f,w,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let g=y,u=m;g<u;g+=3){let _=g,x=g+1,M=g+2;s=gl(this,o,t,i,l,h,f,_,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function D1(n,t,e,i,s,r,o,a){let c;if(t.side===an?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;ml.copy(a),ml.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ml);return l<e.near||l>e.far?null:{distance:l,point:ml.clone(),object:n}}function gl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ul),n.getVertexPosition(c,fl),n.getVertexPosition(l,dl);let h=D1(n,t,e,i,ul,fl,dl,wp);if(h){let f=new L;Oi.getBarycoord(wp,ul,fl,dl,f),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,c,l,f,new $)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,c,l,f,new $)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,c,l,f,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new L,materialIndex:0};Oi.getNormal(ul,fl,dl,p.normal),h.face=p,h.barycoord=f}return h}var We=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,d=0;y("z","y","x",-1,-1,i,e,t,o,r,0),y("z","y","x",1,-1,i,e,-t,o,r,1),y("x","z","y",1,1,t,i,e,s,o,2),y("x","z","y",1,-1,t,i,-e,s,o,3),y("x","y","z",1,-1,t,e,i,s,r,4),y("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function y(m,g,u,_,x,M,S,w,T,A,v){let b=M/T,R=S/A,U=M/2,F=S/2,V=w/2,k=T+1,H=A+1,j=0,B=0,st=new L;for(let dt=0;dt<H;dt++){let ft=dt*R-F;for(let Ot=0;Ot<k;Ot++){let se=Ot*b-U;st[m]=se*_,st[g]=ft*x,st[u]=V,l.push(st.x,st.y,st.z),st[m]=0,st[g]=0,st[u]=w>0?1:-1,h.push(st.x,st.y,st.z),f.push(Ot/T),f.push(1-dt/A),j+=1}}for(let dt=0;dt<A;dt++)for(let ft=0;ft<T;ft++){let Ot=p+ft+k*dt,se=p+ft+k*(dt+1),Jt=p+(ft+1)+k*(dt+1),Wt=p+(ft+1)+k*dt;c.push(Ot,se,Wt),c.push(se,Jt,Wt),B+=6}a.addGroup(d,B,v),d+=B,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=Zs(n[e]);for(let s in i)t[s]=i[s]}return t}function U1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ff(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var z0={clone:Zs,merge:hn},N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=F1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=U1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qo=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new L,Tp=new $,Ep=new $,on=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Tp,Ep),e.subVectors(Ep,Tp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(No*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},br=-90,Sr=1,kl=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(br,Sr,t,e);s.layers=this.layers,this.add(s);let r=new on(br,Sr,t,e);r.layers=this.layers,this.add(r);let o=new on(br,Sr,t,e);o.layers=this.layers,this.add(o);let a=new on(br,Sr,t,e);a.layers=this.layers,this.add(a);let c=new on(br,Sr,t,e);c.layers=this.layers,this.add(c);let l=new on(br,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Yo=class extends je{constructor(t=[],e=qs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gl=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Hi});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=mn),new kl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},oe=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},B1={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),u=this._getHandJoint(l,m);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,y=.005;l.inputState.pinching&&p>d+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Zo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new rt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$o=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new L,Fr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vi=class extends ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wr,Co=new L,Tr=new L,Er=new L,Ar=new $,Ro=new $,k0=new ae,xl=new L,Io=new L,yl=new L,Ap=new $,wu=new $,Cp=new $,ps=class extends Ge{constructor(t=new Vi){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jo(e,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new Fr(i,3,0,!1)),wr.setAttribute("uv",new Fr(i,2,3,!1))}this.geometry=wr,this.material=t,this.center=new $(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),k0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Er.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;_l(xl.set(-.5,-.5,0),Er,o,Tr,s,r),_l(Io.set(.5,-.5,0),Er,o,Tr,s,r),_l(yl.set(.5,.5,0),Er,o,Tr,s,r),Ap.set(0,0),wu.set(1,0),Cp.set(1,1);let a=t.ray.intersectTriangle(xl,Io,yl,!1,Co);if(a===null&&(_l(Io.set(-.5,.5,0),Er,o,Tr,s,r),wu.set(0,1),a=t.ray.intersectTriangle(xl,yl,Io,!1,Co),a===null))return;let c=t.ray.origin.distanceTo(Co);c<t.near||c>t.far||e.push({distance:c,point:Co.clone(),uv:Oi.getInterpolation(Co,xl,Io,yl,Ap,wu,Cp,new $),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _l(n,t,e,i,s,r){Ar.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ro.x=r*Ar.x-s*Ar.y,Ro.y=s*Ar.x+r*Ar.y):Ro.copy(Ar),n.copy(t),n.x+=Ro.x,n.y+=Ro.y,n.applyMatrix4(k0)}var Rp=new L,Ip=new Se,Pp=new Se,O1=new L,Lp=new ae,Ml=new L,Tu=new kn,Dp=new ae,Eu=new ds,Ko=class extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ml),this.boundingSphere.expandByPoint(Ml)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tu.copy(this.boundingSphere),Tu.applyMatrix4(s),t.ray.intersectsSphere(Tu)!==!1&&(Dp.copy(s).invert(),Eu.copy(t.ray).applyMatrix4(Dp),!(this.boundingBox!==null&&Eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Eu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===w0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Ip.fromBufferAttribute(s.attributes.skinIndex,t),Pp.fromBufferAttribute(s.attributes.skinWeight,t),Rp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Pp.getComponent(r);if(o!==0){let a=Ip.getComponent(r);Lp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(O1.copy(Rp).applyMatrix4(Lp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Br=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},ks=class extends je{constructor(t=null,e=1,i=1,s,r,o,a,c,l=vn,h=vn,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Up=new ae,z1=new ae,jo=class n{constructor(t=[],e=[]){this.uuid=jn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ae;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:z1;Up.multiplyMatrices(a,e[r]),Up.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ks(e,t,t,Un,Vn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Br),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Or=class extends de{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new ae,Np=new ae,vl=[],Fp=new ti,k1=new ae,Po=new ie,Lo=new kn,yi=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,k1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Fp.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Fp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Lo.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(i),t.ray.intersectsSphere(Lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Np.multiplyMatrices(i,Cr),Po.matrixWorld=Np,Po.raycast(t,vl);for(let o=0,a=vl.length;o<a;o++){let c=vl[o];c.instanceId=r,c.object=this,e.push(c)}vl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,bc,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Au=new L,G1=new L,V1=new te,zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Au.subVectors(i,e).cross(G1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Au),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||V1.getNormalMatrix(t),s=this.coplanarPoint(Au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new kn,H1=new $(.5,.5),bl=new L,zr=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],d=r[7],y=r[8],m=r[9],g=r[10],u=r[11],_=r[12],x=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,u-y,S-_).normalize(),s[1].setComponents(l+o,d+h,u+y,S+_).normalize(),s[2].setComponents(l+a,d+f,u+m,S+x).normalize(),s[3].setComponents(l-a,d-f,u-m,S-x).normalize(),i)s[4].setComponents(c,p,g,M).normalize(),s[5].setComponents(l-c,d-p,u-g,S-M).normalize();else if(s[4].setComponents(l-c,d-p,u-g,S-M).normalize(),e===Kn)s[5].setComponents(l+c,d+p,u+g,S+M).normalize();else if(e===Go)s[5].setComponents(c,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=H1.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bl.x=s.normal.x>0?t.max.x:t.min.x,bl.y=s.normal.y>0?t.max.y:t.min.y,bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kr=class extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vl=new L,Hl=new L,Bp=new ae,Do=new ds,Sl=new kn,Cu=new L,Op=new L,Qo=class extends Ge{constructor(t=new pe,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Vl.fromBufferAttribute(e,s-1),Hl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Vl.distanceTo(Hl);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;Bp.copy(s).invert(),Do.copy(t.ray).applyMatrix4(Bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let m=d,g=y-1;m<g;m+=l){let u=h.getX(m),_=h.getX(m+1),x=wl(this,t,Do,c,u,_,m);x&&e.push(x)}if(this.isLineLoop){let m=h.getX(y-1),g=h.getX(d),u=wl(this,t,Do,c,m,g,y-1);u&&e.push(u)}}else{let d=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let m=d,g=y-1;m<g;m+=l){let u=wl(this,t,Do,c,m,m+1,m);u&&e.push(u)}if(this.isLineLoop){let m=wl(this,t,Do,c,y-1,d,y-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Vl.fromBufferAttribute(a,s),Hl.fromBufferAttribute(a,r),e.distanceSqToSegment(Vl,Hl,Cu,Op)>i)return;Cu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Cu);if(!(l<t.near||l>t.far))return{distance:l,point:Op.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Wl=class extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zp=new ae,Ou=new ds,Tl=new kn,El=new L,Gr=class extends Ge{constructor(t=new pe,e=new Wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;zp.copy(s).invert(),Ou.copy(t.ray).applyMatrix4(zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let y=p,m=d;y<m;y++){let g=l.getX(y);El.fromBufferAttribute(f,g),kp(El,g,c,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let y=p,m=d;y<m;y++)El.fromBufferAttribute(f,y),kp(El,y,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kp(n,t,e,i,s,r,o){let a=Ou.distanceSqToPoint(n);if(a<e){let c=new L;Ou.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gn=class extends je{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ta=class extends je{constructor(t,e,i=_s,s,r,o,a=vn,c=vn,l,h=Ir,f=1){if(h!==Ir&&h!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ea=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gn=class n extends pe{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,f=Math.PI/2*t,p=e,d=2*f+p,y=i*2+r,m=s+1,g=new L,u=new L;for(let _=0;_<=y;_++){let x=0,M=0,S=0,w=0;if(_<=i){let v=_/i,b=v*Math.PI/2;M=-h-t*Math.cos(b),S=t*Math.sin(b),w=-t*Math.cos(b),x=v*f}else if(_<=i+r){let v=(_-i)/r;M=-h+v*e,S=t,w=0,x=f+v*p}else{let v=(_-i-r)/i,b=v*Math.PI/2;M=h+t*Math.sin(b),S=t*Math.cos(b),w=t*Math.sin(b),x=f+p+v*f}let T=Math.max(0,Math.min(1,x/d)),A=0;_===0?A=.5/s:_===y&&(A=-.5/s);for(let v=0;v<=s;v++){let b=v/s,R=b*Math.PI*2,U=Math.sin(R),F=Math.cos(R);u.x=-S*F,u.y=M,u.z=S*U,a.push(u.x,u.y,u.z),g.set(-S*F,w,S*U),g.normalize(),c.push(g.x,g.y,g.z),l.push(b+A,T)}if(_>0){let v=(_-1)*m;for(let b=0;b<s;b++){let R=v+b,U=v+b+1,F=_*m+b,V=_*m+b+1;o.push(R,U,F),o.push(U,V,F)}}}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gs=class n extends pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new $;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ut=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],y=0,m=[],g=i/2,u=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(p,3)),this.setAttribute("uv",new Bt(d,2));function _(){let M=new L,S=new L,w=0,T=(e-t)/i;for(let A=0;A<=r;A++){let v=[],b=A/r,R=b*(e-t)+t;for(let U=0;U<=s;U++){let F=U/s,V=F*c+a,k=Math.sin(V),H=Math.cos(V);S.x=R*k,S.y=-b*i+g,S.z=R*H,f.push(S.x,S.y,S.z),M.set(k,T,H).normalize(),p.push(M.x,M.y,M.z),d.push(F,1-b),v.push(y++)}m.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let b=m[v][A],R=m[v+1][A],U=m[v+1][A+1],F=m[v][A+1];(t>0||v!==0)&&(h.push(b,R,F),w+=3),(e>0||v!==r-1)&&(h.push(R,U,F),w+=3)}l.addGroup(u,w,0),u+=w}function x(M){let S=y,w=new $,T=new L,A=0,v=M===!0?t:e,b=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*b,0),p.push(0,b,0),d.push(.5,.5),y++;let R=y;for(let U=0;U<=s;U++){let V=U/s*c+a,k=Math.cos(V),H=Math.sin(V);T.x=v*H,T.y=g*b,T.z=v*k,f.push(T.x,T.y,T.z),p.push(0,b,0),w.x=k*.5+.5,w.y=H*.5*b+.5,d.push(w.x,w.y),y++}for(let U=0;U<s;U++){let F=S+U,V=R+U;M===!0?h.push(V,V+1,F):h.push(V+1,V,F),A+=3}l.addGroup(u,A,M===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ie=class n extends Ut{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new L,M=new L,S=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],M),d(e[w+2],S),c(x,M,S,_)}function c(_,x,M,S){let w=S+1,T=[];for(let A=0;A<=w;A++){T[A]=[];let v=_.clone().lerp(M,A/w),b=x.clone().lerp(M,A/w),R=w-A;for(let U=0;U<=R;U++)U===0&&A===w?T[A][U]=v:T[A][U]=v.clone().lerp(b,U/R)}for(let A=0;A<w;A++)for(let v=0;v<2*(w-A)-1;v++){let b=Math.floor(v/2);v%2===0?(p(T[A][b+1]),p(T[A+1][b]),p(T[A][b])):(p(T[A][b+1]),p(T[A+1][b+1]),p(T[A+1][b]))}}function l(_){let x=new L;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let _=new L;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let M=g(_)/2/Math.PI+.5,S=u(_)/Math.PI+.5;o.push(M,1-S)}y(),f()}function f(){for(let _=0;_<o.length;_+=6){let x=o[_+0],M=o[_+2],S=o[_+4],w=Math.max(x,M,S),T=Math.min(x,M,S);w>.9&&T<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,x){let M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function y(){let _=new L,x=new L,M=new L,S=new L,w=new $,T=new $,A=new $;for(let v=0,b=0;v<r.length;v+=9,b+=6){_.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),S.copy(_).add(x).add(M).divideScalar(3);let R=g(S);m(w,b+0,_,R),m(T,b+2,x,R),m(A,b+4,M,R)}}function m(_,x,M,S){S<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new $:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new ae;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,y))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],d*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vr=class extends Ln{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new $){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*f+this.aX,l=p*f+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xl=class extends Vr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function df(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Al=new L,Ru=new df,Iu=new df,Pu=new df,ms=class extends Ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Al.subVectors(s[0],s[1]).add(s[0]),l=Al);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Al.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Al),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);m<1e-4&&(m=1),y<1e-4&&(y=m),g<1e-4&&(g=m),Ru.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,y,m,g),Iu.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,y,m,g),Pu.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,y,m,g)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),Iu.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Pu.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(Ru.calc(c),Iu.calc(c),Pu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function W1(n,t){let e=1-n;return e*e*t}function X1(n,t){return 2*(1-n)*n*t}function q1(n,t){return n*n*t}function Bo(n,t,e,i){return W1(n,t)+X1(n,e)+q1(n,i)}function Y1(n,t){let e=1-n;return e*e*e*t}function Z1(n,t){let e=1-n;return 3*e*e*n*t}function $1(n,t){return 3*(1-n)*n*n*t}function J1(n,t){return n*n*n*t}function Oo(n,t,e,i,s){return Y1(n,t)+Z1(n,e)+$1(n,i)+J1(n,s)}var ia=class extends Ln{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(t,s.x,r.x,o.x,a.x),Oo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ql=class extends Ln{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(t,s.x,r.x,o.x,a.x),Oo(t,s.y,r.y,o.y,a.y),Oo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Ln{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends Ln{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Ln{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Bo(t,s.x,r.x,o.x),Bo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Ln{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Bo(t,s.x,r.x,o.x),Bo(t,s.y,r.y,o.y),Bo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Gp(a,c.x,l.x,h.x,f.x),Gp(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:ms,CubicBezierCurve:ia,CubicBezierCurve3:ql,EllipseCurve:Vr,LineCurve:sa,LineCurve3:Yl,QuadraticBezierCurve:ra,QuadraticBezierCurve3:oa,SplineCurve:aa}),$l=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this}},la=class extends $l{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new sa(this.currentPoint.clone(),new $(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ra(this.currentPoint.clone(),new $(t,e),new $(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ia(this.currentPoint.clone(),new $(t,e),new $(i,s),new $(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Vr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ii=class extends la{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}};function K1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=G0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=ny(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){let d=n[p],y=n[p+1];d<a&&(a=d),y<c&&(c=y),d>h&&(h=d),y>f&&(f=y)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return ca(r,o,e,a,c,l,0),o}function G0(n,t,e,i,s){let r;if(s===dy(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Vp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Vp(o/i|0,n[o],n[o+1],r);return r&&Hr(r,r.next)&&(ua(r),r=r.next),r}function Vs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Hr(e,e.next)||ke(e.prev,e,e.next)===0)){if(ua(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ca(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ay(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Q1(n,i,s,r):j1(n)){t.push(c.i,n.i,l.i),ua(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=ty(Vs(n),t),ca(n,t,e,i,s,r,2)):o===2&&ey(n,t,e,i,s,r):ca(Vs(n),t,e,i,s,r,1);break}}}function j1(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),d=Math.max(a,c,l),y=i.next;for(;y!==t;){if(y.x>=h&&y.x<=p&&y.y>=f&&y.y<=d&&Uo(s,a,r,c,o,l,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Q1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,d=Math.min(a,c,l),y=Math.min(h,f,p),m=Math.max(a,c,l),g=Math.max(h,f,p),u=zu(d,y,t,e,i),_=zu(m,g,t,e,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=u&&M&&M.z<=_;){if(x.x>=d&&x.x<=m&&x.y>=y&&x.y<=g&&x!==s&&x!==o&&Uo(a,h,c,f,l,p,x.x,x.y)&&ke(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=m&&M.y>=y&&M.y<=g&&M!==s&&M!==o&&Uo(a,h,c,f,l,p,M.x,M.y)&&ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=u;){if(x.x>=d&&x.x<=m&&x.y>=y&&x.y<=g&&x!==s&&x!==o&&Uo(a,h,c,f,l,p,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=m&&M.y>=y&&M.y<=g&&M!==s&&M!==o&&Uo(a,h,c,f,l,p,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ty(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Hr(i,s)&&H0(i,e,e.next,s)&&ha(i,s)&&ha(s,i)&&(t.push(i.i,e.i,s.i),ua(e),ua(e.next),e=n=s),e=e.next}while(e!==n);return Vs(e)}function ey(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hy(o,a)){let c=W0(o,a);o=Vs(o,o.next),c=Vs(c,c.next),ca(o,t,e,i,s,r,0),ca(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ny(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=G0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(cy(l))}s.sort(iy);for(let r=0;r<s.length;r++)e=sy(s[r],e);return e}function iy(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function sy(n,t){let e=ry(n,t);if(!e)return t;let i=W0(e,n);return Vs(i,i.next),Vs(e,e.next)}function ry(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Hr(n,e))return e;do{if(Hr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&V0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ha(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&oy(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function oy(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function ay(n,t,e,i){let s=n;do s.z===0&&(s.z=zu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ly(s)}function ly(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function zu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function V0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Uo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&V0(n,t,e,i,s,r,o,a)}function hy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!uy(n,t)&&(ha(n,t)&&ha(t,n)&&fy(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Hr(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Hr(n,t){return n.x===t.x&&n.y===t.y}function H0(n,t,e,i){let s=Rl(ke(n,t,e)),r=Rl(ke(n,t,i)),o=Rl(ke(e,i,n)),a=Rl(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Cl(n,e,t)||r===0&&Cl(n,i,t)||o===0&&Cl(e,n,i)||a===0&&Cl(e,t,i))}function Cl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Rl(n){return n>0?1:n<0?-1:0}function uy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&H0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ha(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function fy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function W0(n,t){let e=ku(n.i,n.x,n.y),i=ku(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Vp(n,t,e,i){let s=ku(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ku(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Gu=class{static triangulate(t,e,i=2){return K1(t,e,i)}},gi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Hp(t),Wp(i,t);let o=t.length;e.forEach(Hp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Wp(i,e[c]);let a=Gu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Hp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Wp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Hs=class n extends pe{constructor(t=new ii([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:py,x,M=!1,S,w,T,A;u&&(x=u.getSpacedPoints(h),M=!0,p=!1,S=u.computeFrenetFrames(h,!1),w=new L,T=new L,A=new L),p||(g=0,d=0,y=0,m=0);let v=a.extractPoints(l),b=v.shape,R=v.holes;if(!gi.isClockWise(b)){b=b.reverse();for(let it=0,Q=R.length;it<Q;it++){let K=R[it];gi.isClockWise(K)&&(R[it]=K.reverse())}}function F(it){let K=10000000000000001e-36,J=it[0];for(let mt=1;mt<=it.length;mt++){let ot=mt%it.length,gt=it[ot],jt=gt.x-J.x,Kt=gt.y-J.y,I=jt*jt+Kt*Kt,E=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(J.x),Math.abs(J.y)),G=K*E*E;if(I<=G){it.splice(ot,1),mt--;continue}J=gt}}F(b),R.forEach(F);let V=R.length,k=b;for(let it=0;it<V;it++){let Q=R[it];b=b.concat(Q)}function H(it,Q,K){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,K)}let j=b.length;function B(it,Q,K){let J,mt,ot,gt=it.x-Q.x,jt=it.y-Q.y,Kt=K.x-it.x,I=K.y-it.y,E=gt*gt+jt*jt,G=gt*I-jt*Kt;if(Math.abs(G)>Number.EPSILON){let q=Math.sqrt(E),nt=Math.sqrt(Kt*Kt+I*I),Y=Q.x-jt/q,Dt=Q.y+gt/q,pt=K.x-I/nt,It=K.y+Kt/nt,Pt=((pt-Y)*I-(It-Dt)*Kt)/(gt*I-jt*Kt);J=Y+gt*Pt-it.x,mt=Dt+jt*Pt-it.y;let lt=J*J+mt*mt;if(lt<=2)return new $(J,mt);ot=Math.sqrt(lt/2)}else{let q=!1;gt>Number.EPSILON?Kt>Number.EPSILON&&(q=!0):gt<-Number.EPSILON?Kt<-Number.EPSILON&&(q=!0):Math.sign(jt)===Math.sign(I)&&(q=!0),q?(J=-jt,mt=gt,ot=Math.sqrt(E)):(J=gt,mt=jt,ot=Math.sqrt(E/2))}return new $(J/ot,mt/ot)}let st=[];for(let it=0,Q=k.length,K=Q-1,J=it+1;it<Q;it++,K++,J++)K===Q&&(K=0),J===Q&&(J=0),st[it]=B(k[it],k[K],k[J]);let dt=[],ft,Ot=st.concat();for(let it=0,Q=V;it<Q;it++){let K=R[it];ft=[];for(let J=0,mt=K.length,ot=mt-1,gt=J+1;J<mt;J++,ot++,gt++)ot===mt&&(ot=0),gt===mt&&(gt=0),ft[J]=B(K[J],K[ot],K[gt]);dt.push(ft),Ot=Ot.concat(ft)}let se;if(g===0)se=gi.triangulateShape(k,R);else{let it=[],Q=[];for(let K=0;K<g;K++){let J=K/g,mt=d*Math.cos(J*Math.PI/2),ot=y*Math.sin(J*Math.PI/2)+m;for(let gt=0,jt=k.length;gt<jt;gt++){let Kt=H(k[gt],st[gt],ot);Ft(Kt.x,Kt.y,-mt),J===0&&it.push(Kt)}for(let gt=0,jt=V;gt<jt;gt++){let Kt=R[gt];ft=dt[gt];let I=[];for(let E=0,G=Kt.length;E<G;E++){let q=H(Kt[E],ft[E],ot);Ft(q.x,q.y,-mt),J===0&&I.push(q)}J===0&&Q.push(I)}}se=gi.triangulateShape(it,Q)}let Jt=se.length,Wt=y+m;for(let it=0;it<j;it++){let Q=p?H(b[it],Ot[it],Wt):b[it];M?(T.copy(S.normals[0]).multiplyScalar(Q.x),w.copy(S.binormals[0]).multiplyScalar(Q.y),A.copy(x[0]).add(T).add(w),Ft(A.x,A.y,A.z)):Ft(Q.x,Q.y,0)}for(let it=1;it<=h;it++)for(let Q=0;Q<j;Q++){let K=p?H(b[Q],Ot[Q],Wt):b[Q];M?(T.copy(S.normals[it]).multiplyScalar(K.x),w.copy(S.binormals[it]).multiplyScalar(K.y),A.copy(x[it]).add(T).add(w),Ft(A.x,A.y,A.z)):Ft(K.x,K.y,f/h*it)}for(let it=g-1;it>=0;it--){let Q=it/g,K=d*Math.cos(Q*Math.PI/2),J=y*Math.sin(Q*Math.PI/2)+m;for(let mt=0,ot=k.length;mt<ot;mt++){let gt=H(k[mt],st[mt],J);Ft(gt.x,gt.y,f+K)}for(let mt=0,ot=R.length;mt<ot;mt++){let gt=R[mt];ft=dt[mt];for(let jt=0,Kt=gt.length;jt<Kt;jt++){let I=H(gt[jt],ft[jt],J);M?Ft(I.x,I.y+x[h-1].y,x[h-1].x+K):Ft(I.x,I.y,f+K)}}}Z(),et();function Z(){let it=s.length/3;if(p){let Q=0,K=j*Q;for(let J=0;J<Jt;J++){let mt=se[J];Rt(mt[2]+K,mt[1]+K,mt[0]+K)}Q=h+g*2,K=j*Q;for(let J=0;J<Jt;J++){let mt=se[J];Rt(mt[0]+K,mt[1]+K,mt[2]+K)}}else{for(let Q=0;Q<Jt;Q++){let K=se[Q];Rt(K[2],K[1],K[0])}for(let Q=0;Q<Jt;Q++){let K=se[Q];Rt(K[0]+j*h,K[1]+j*h,K[2]+j*h)}}i.addGroup(it,s.length/3-it,0)}function et(){let it=s.length/3,Q=0;Tt(k,Q),Q+=k.length;for(let K=0,J=R.length;K<J;K++){let mt=R[K];Tt(mt,Q),Q+=mt.length}i.addGroup(it,s.length/3-it,1)}function Tt(it,Q){let K=it.length;for(;--K>=0;){let J=K,mt=K-1;mt<0&&(mt=it.length-1);for(let ot=0,gt=h+g*2;ot<gt;ot++){let jt=j*ot,Kt=j*(ot+1),I=Q+J+jt,E=Q+mt+jt,G=Q+mt+Kt,q=Q+J+Kt;he(I,E,G,q)}}}function Ft(it,Q,K){c.push(it),c.push(Q),c.push(K)}function Rt(it,Q,K){Ce(it),Ce(Q),Ce(K);let J=s.length/3,mt=_.generateTopUV(i,s,J-3,J-2,J-1);D(mt[0]),D(mt[1]),D(mt[2])}function he(it,Q,K,J){Ce(it),Ce(Q),Ce(J),Ce(Q),Ce(K),Ce(J);let mt=s.length/3,ot=_.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);D(ot[0]),D(ot[1]),D(ot[3]),D(ot[1]),D(ot[2]),D(ot[3])}function Ce(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function D(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return my(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zl[s.type]().fromJSON(s)),new n(i,t.options)}},py={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new $(r,o),new $(a,c),new $(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],d=t[s*3+1],y=t[s*3+2],m=t[r*3],g=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new $(o,1-c),new $(l,1-f),new $(p,1-y),new $(m,1-u)]:[new $(a,1-c),new $(h,1-f),new $(d,1-y),new $(g,1-u)]}};function my(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var si=class n extends na{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},gs=class n extends pe{constructor(t=[new $(0,-.5),new $(.5,0),new $(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new L,p=new $,d=new L,y=new L,m=new L,g=0,u=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,u=t[_+1].y-t[_].y,d.x=u*1,d.y=-g,d.z=u*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[_+1].x-t[_].x,u=t[_+1].y-t[_].y,d.x=u*1,d.y=-g,d.z=u*0,y.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(y)}for(let _=0;_<=e;_++){let x=i+_*h*s,M=Math.sin(x),S=Math.cos(x);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*S,o.push(f.x,f.y,f.z),p.x=_/e,p.y=w/(t.length-1),a.push(p.x,p.y);let T=c[3*w+0]*M,A=c[3*w+1],v=c[3*w+0]*S;l.push(T,A,v)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let M=x+_*t.length,S=M,w=M+t.length,T=M+t.length+1,A=M+1;r.push(S,w,A),r.push(T,A,w)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},fa=class n extends na{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},rn=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,d=[],y=[],m=[],g=[];for(let u=0;u<h;u++){let _=u*p-o;for(let x=0;x<l;x++){let M=x*f-r;y.push(M,-_,0),m.push(0,0,1),g.push(x/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let _=0;_<a;_++){let x=_+l*u,M=_+l*(u+1),S=_+1+l*(u+1),w=_+1+l*u;d.push(x,M,w),d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new Bt(y,3)),this.setAttribute("normal",new Bt(m,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ws=class n extends pe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,p=(e-t)/s,d=new L,y=new $;for(let m=0;m<=s;m++){for(let g=0;g<=i;g++){let u=r+g/i*o;d.x=f*Math.cos(u),d.y=f*Math.sin(u),c.push(d.x,d.y,d.z),l.push(0,0,1),y.x=(d.x/e+1)/2,y.y=(d.y/e+1)/2,h.push(y.x,y.y)}f+=p}for(let m=0;m<s;m++){let g=m*(i+1);for(let u=0;u<i;u++){let _=u+g,x=_,M=_+i+1,S=_+i+2,w=_+1;a.push(x,M,w),a.push(M,S,w)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},da=class n extends pe{constructor(t=new ii([new $(0,.5),new $(-.5,-.5),new $(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function l(h){let f=s.length/3,p=h.extractPoints(e),d=p.shape,y=p.holes;gi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,u=y.length;g<u;g++){let _=y[g];gi.isClockWise(_)===!0&&(y[g]=_.reverse())}let m=gi.triangulateShape(d,y);for(let g=0,u=y.length;g<u;g++){let _=y[g];d=d.concat(_)}for(let g=0,u=d.length;g<u;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,u=m.length;g<u;g++){let _=m[g],x=_[0]+f,M=_[1]+f,S=_[2]+f;i.push(x,M,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function gy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var yt=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new L,p=new L,d=[],y=[],m=[],g=[];for(let u=0;u<=i;u++){let _=[],x=u/i,M=0;u===0&&o===0?M=.5/e:u===i&&c===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let w=S/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),y.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),g.push(w+M,1-x),_.push(l++)}h.push(_)}for(let u=0;u<i;u++)for(let _=0;_<e;_++){let x=h[u][_+1],M=h[u][_],S=h[u+1][_],w=h[u+1][_+1];(u!==0||o>0)&&d.push(x,M,w),(u!==i-1||c<Math.PI)&&d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new Bt(y,3)),this.setAttribute("normal",new Bt(m,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zt=class n extends pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,f=new L,p=new L;for(let d=0;d<=i;d++)for(let y=0;y<=s;y++){let m=y/s*r,g=d/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(m),f.y=(t+e*Math.cos(g))*Math.sin(m),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(y/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let y=1;y<=s;y++){let m=(s+1)*d+y-1,g=(s+1)*(d-1)+y-1,u=(s+1)*(d-1)+y,_=(s+1)*d+y;o.push(m,g,_),o.push(g,u,_)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pa=class n extends pe{constructor(t=new oa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new $,h=new L,f=[],p=[],d=[],y=[];m(),this.setIndex(y),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(p,3)),this.setAttribute("uv",new Bt(d,2));function m(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),_(),u()}function g(x){h=t.getPointAt(x/e,h);let M=o.normals[x],S=o.binormals[x];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,A=Math.sin(T),v=-Math.cos(T);c.x=v*M.x+A*S.x,c.y=v*M.y+A*S.y,c.z=v*M.z+A*S.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){let S=(s+1)*(x-1)+(M-1),w=(s+1)*x+(M-1),T=(s+1)*x+M,A=(s+1)*(x-1)+M;y.push(S,w,A),y.push(w,T,A)}}function _(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)l.x=x/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Zl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $t=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ma=class extends $t{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Jl=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Il(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nu:r=t,a=2*e-i;break;case Fu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nu:o=t,c=2*i-e;break;case Fu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,y=(i-e)/(s-e),m=y*y,g=m*y,u=-p*g+2*p*m-p*y,_=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*y+1,x=(-1-d)*g+(1.5+d)*m+.5*y,M=d*g-d*m;for(let S=0;S!==a;++S)r[S]=u*o[h+S]+_*o[l+S]+x*o[c+S]+M*o[f+S];return r}},Ql=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*h;return r}},tc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Il(e,this.TimeBufferType),this.values=Il(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Il(t.times,Array),values:Il(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&xy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,p=f-i,d=f+i;for(let y=0;y!==i;++y){let m=e[f+y];if(m!==e[p+y]||m!==e[d+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Nl;var xs=class extends Dn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=zo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="color";var nc=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="number";var ic=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Qn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ga=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Dn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=zo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],y=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},X0=new rc,oc=class{constructor(t){this.manager=t!==void 0?t:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ac=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Lu=new ae,Xp=new L,qp=new L,Vu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xp),qp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qp),e.updateMatrixWorld(),Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xa=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hu=class extends Vu{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends ac{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Hu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lc=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var pf="\\[\\]\\.:\\/",yy=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",_y="[^"+pf.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",mf),vy=/(WCOD+)?/.source.replace("WCOD",_y),by=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),Sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),wy=new RegExp("^"+My+vy+by+Sy+"$"),Ty=["material","materials","bones","map"],Wu=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(t){let e=wy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ty.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Wu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xw=new Float32Array(1);var Yp=new ae,_a=class{constructor(t,e,i=0,s=1/0){this.ray=new ds(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yp),this}intersectObject(t,e=!0,i=[]){return Xu(t,this,i,e),i.sort(Zp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xu(t[s],this,i,e);return i.sort(Zp),i}};function Zp(n,t){return n.distance-t.distance}function Xu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Xu(r[o],t,e,!0)}}function gf(n,t,e,i){let s=Ey(i);switch(e){case nf:return n*t;case bc:return n*t/s.components*s.byteLength;case Sc:return n*t/s.components*s.byteLength;case rf:return n*t*2/s.components*s.byteLength;case wc:return n*t*2/s.components*s.byteLength;case sf:return n*t*3/s.components*s.byteLength;case Un:return n*t*4/s.components*s.byteLength;case Tc:return n*t*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Rc:return Math.max(n,16)*Math.max(t,8)/4;case Ec:case Cc:return Math.max(n,8)*Math.max(t,8)/2;case Ic:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yc:case Zc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jc:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ey(n){switch(n){case oi:case ju:return{byteLength:1,components:1};case Xr:case Qu:case qr:return{byteLength:2,components:1};case Mc:case vc:return{byteLength:2,components:4};case _s:case _c:case Vn:return{byteLength:4,components:1};case tf:case ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Py(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,y)=>d.start-y.start);let p=0;for(let d=1;d<f.length;d++){let y=f[p],m=f[d];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,y=f.length;d<y;d++){let m=f[d];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dy=`#ifdef USE_ALPHAHASH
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
#endif`,Uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ny=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,By=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oy=`#ifdef USE_AOMAP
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
#endif`,zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ky=`#ifdef USE_BATCHING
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
#endif`,Gy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xy=`#ifdef USE_IRIDESCENCE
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
#endif`,qy=`#ifdef USE_BUMPMAP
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
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ky=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e_=`#define PI 3.141592653589793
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
} // validated`,n_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,__=`#ifdef USE_GRADIENTMAP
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
}`,M_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S_=`uniform bool receiveShadow;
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
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R_=`PhysicalMaterial material;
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
#endif`,I_=`struct PhysicalMaterial {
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
}`,P_=`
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G_=`#if defined( USE_POINTS_UV )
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
#endif`,V_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tM=`#ifdef USE_NORMALMAP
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
#endif`,eM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gM=`float getShadowMask() {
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
}`,xM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yM=`#ifdef USE_SKINNING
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
#endif`,_M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MM=`#ifdef USE_SKINNING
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
#endif`,vM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TM=`#ifdef USE_TRANSMISSION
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
#endif`,EM=`#ifdef USE_TRANSMISSION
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,PM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LM=`uniform sampler2D t2D;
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BM=`#include <common>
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
}`,OM=`#if DEPTH_PACKING == 3200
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
}`,zM=`#define DISTANCE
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
}`,kM=`#define DISTANCE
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
}`,GM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`uniform float scale;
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,qM=`uniform vec3 diffuse;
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
}`,YM=`#define LAMBERT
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
}`,ZM=`#define LAMBERT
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
}`,$M=`#define MATCAP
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
}`,JM=`#define MATCAP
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
}`,KM=`#define NORMAL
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
}`,jM=`#define NORMAL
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
}`,QM=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Ly,alphahash_pars_fragment:Dy,alphamap_fragment:Uy,alphamap_pars_fragment:Ny,alphatest_fragment:Fy,alphatest_pars_fragment:By,aomap_fragment:Oy,aomap_pars_fragment:zy,batching_pars_vertex:ky,batching_vertex:Gy,begin_vertex:Vy,beginnormal_vertex:Hy,bsdfs:Wy,iridescence_fragment:Xy,bumpmap_pars_fragment:qy,clipping_planes_fragment:Yy,clipping_planes_pars_fragment:Zy,clipping_planes_pars_vertex:$y,clipping_planes_vertex:Jy,color_fragment:Ky,color_pars_fragment:jy,color_pars_vertex:Qy,color_vertex:t_,common:e_,cube_uv_reflection_fragment:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:o_,emissivemap_pars_fragment:a_,colorspace_fragment:l_,colorspace_pars_fragment:c_,envmap_fragment:h_,envmap_common_pars_fragment:u_,envmap_pars_fragment:f_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:w_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:y_,gradientmap_pars_fragment:__,lightmap_pars_fragment:M_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:b_,lights_pars_begin:S_,lights_toon_fragment:T_,lights_toon_pars_fragment:E_,lights_phong_fragment:A_,lights_phong_pars_fragment:C_,lights_physical_fragment:R_,lights_physical_pars_fragment:I_,lights_fragment_begin:P_,lights_fragment_maps:L_,lights_fragment_end:D_,logdepthbuf_fragment:U_,logdepthbuf_pars_fragment:N_,logdepthbuf_pars_vertex:F_,logdepthbuf_vertex:B_,map_fragment:O_,map_pars_fragment:z_,map_particle_fragment:k_,map_particle_pars_fragment:G_,metalnessmap_fragment:V_,metalnessmap_pars_fragment:H_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:Z_,normal_fragment_begin:$_,normal_fragment_maps:J_,normal_pars_fragment:K_,normal_pars_vertex:j_,normal_vertex:Q_,normalmap_pars_fragment:tM,clearcoat_normal_fragment_begin:eM,clearcoat_normal_fragment_maps:nM,clearcoat_pars_fragment:iM,iridescence_pars_fragment:sM,opaque_fragment:rM,packing:oM,premultiplied_alpha_fragment:aM,project_vertex:lM,dithering_fragment:cM,dithering_pars_fragment:hM,roughnessmap_fragment:uM,roughnessmap_pars_fragment:fM,shadowmap_pars_fragment:dM,shadowmap_pars_vertex:pM,shadowmap_vertex:mM,shadowmask_pars_fragment:gM,skinbase_vertex:xM,skinning_pars_vertex:yM,skinning_vertex:_M,skinnormal_vertex:MM,specularmap_fragment:vM,specularmap_pars_fragment:bM,tonemapping_fragment:SM,tonemapping_pars_fragment:wM,transmission_fragment:TM,transmission_pars_fragment:EM,uv_pars_fragment:AM,uv_pars_vertex:CM,uv_vertex:RM,worldpos_vertex:IM,background_vert:PM,background_frag:LM,backgroundCube_vert:DM,backgroundCube_frag:UM,cube_vert:NM,cube_frag:FM,depth_vert:BM,depth_frag:OM,distanceRGBA_vert:zM,distanceRGBA_frag:kM,equirect_vert:GM,equirect_frag:VM,linedashed_vert:HM,linedashed_frag:WM,meshbasic_vert:XM,meshbasic_frag:qM,meshlambert_vert:YM,meshlambert_frag:ZM,meshmatcap_vert:$M,meshmatcap_frag:JM,meshnormal_vert:KM,meshnormal_frag:jM,meshphong_vert:QM,meshphong_frag:tv,meshphysical_vert:ev,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:ov,shadow_vert:av,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},Mt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Hn={basic:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new rt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:hn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:hn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new rt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:hn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:hn([Mt.points,Mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:hn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:hn([Mt.common,Mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:hn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:hn([Mt.sprite,Mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:hn([Mt.common,Mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:hn([Mt.lights,Mt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Hn.physical={uniforms:hn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var th={r:0,b:0,g:0},$s=new ei,uv=new ae;function fv(n,t,e,i,s,r,o){let a=new rt(0),c=r===!0?0:1,l,h,f=null,p=0,d=null;function y(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function m(x){let M=!1,S=y(x);S===null?u(a,c):S&&S.isColor&&(u(S,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,M){let S=y(M);S&&(S.isCubeTexture||S.mapping===va)?(h===void 0&&(h=new ie(new We(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Zs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$s.copy(M.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler($s)),h.material.toneMapped=ge.getTransfer(S.colorSpace)!==Me,(f!==S||p!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,p=S.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ie(new rn(2,2),new bn({name:"BackgroundMaterial",uniforms:Zs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ge.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,p=S.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,M){x.getRGB(th,ff(n)),i.buffers.color.setClear(th.r,th.g,th.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,u(a,c)},render:m,addToRenderList:g,dispose:_}}function dv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(b,R,U,F,V){let k=!1,H=f(F,U,R);r!==H&&(r=H,l(r.object)),k=d(b,F,U,V),k&&y(b,F,U,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(b,R,U,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,R,U){let F=U.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let k=V[R.id];k===void 0&&(k={},V[R.id]=k);let H=k[F];return H===void 0&&(H=p(c()),k[F]=H),H}function p(b){let R=[],U=[],F=[];for(let V=0;V<e;V++)R[V]=0,U[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,R,U,F){let V=r.attributes,k=R.attributes,H=0,j=U.getAttributes();for(let B in j)if(j[B].location>=0){let dt=V[B],ft=k[B];if(ft===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),dt===void 0||dt.attribute!==ft||ft&&dt.data!==ft.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function y(b,R,U,F){let V={},k=R.attributes,H=0,j=U.getAttributes();for(let B in j)if(j[B].location>=0){let dt=k[B];dt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor));let ft={};ft.attribute=dt,dt&&dt.data&&(ft.data=dt.data),V[B]=ft,H++}r.attributes=V,r.attributesNum=H,r.index=F}function m(){let b=r.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function g(b){u(b,0)}function u(b,R){let U=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;U[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),V[b]!==R&&(n.vertexAttribDivisor(b,R),V[b]=R)}function _(){let b=r.newAttributes,R=r.enabledAttributes;for(let U=0,F=R.length;U<F;U++)R[U]!==b[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function x(b,R,U,F,V,k,H){H===!0?n.vertexAttribIPointer(b,R,U,V,k):n.vertexAttribPointer(b,R,U,F,V,k)}function M(b,R,U,F){m();let V=F.attributes,k=U.getAttributes(),H=R.defaultAttributeValues;for(let j in k){let B=k[j];if(B.location>=0){let st=V[j];if(st===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){let dt=st.normalized,ft=st.itemSize,Ot=t.get(st);if(Ot===void 0)continue;let se=Ot.buffer,Jt=Ot.type,Wt=Ot.bytesPerElement,Z=Jt===n.INT||Jt===n.UNSIGNED_INT||st.gpuType===_c;if(st.isInterleavedBufferAttribute){let et=st.data,Tt=et.stride,Ft=st.offset;if(et.isInstancedInterleavedBuffer){for(let Rt=0;Rt<B.locationSize;Rt++)u(B.location+Rt,et.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Rt=0;Rt<B.locationSize;Rt++)g(B.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Rt=0;Rt<B.locationSize;Rt++)x(B.location+Rt,ft/B.locationSize,Jt,dt,Tt*Wt,(Ft+ft/B.locationSize*Rt)*Wt,Z)}else{if(st.isInstancedBufferAttribute){for(let et=0;et<B.locationSize;et++)u(B.location+et,st.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let et=0;et<B.locationSize;et++)g(B.location+et);n.bindBuffer(n.ARRAY_BUFFER,se);for(let et=0;et<B.locationSize;et++)x(B.location+et,ft/B.locationSize,Jt,dt,ft*Wt,ft/B.locationSize*et*Wt,Z)}}else if(H!==void 0){let dt=H[j];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(B.location,dt);break;case 3:n.vertexAttrib3fv(B.location,dt);break;case 4:n.vertexAttrib4fv(B.location,dt);break;default:n.vertexAttrib1fv(B.location,dt)}}}}_()}function S(){A();for(let b in i){let R=i[b];for(let U in R){let F=R[U];for(let V in F)h(F[V].object),delete F[V];delete R[U]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let U in R){let F=R[U];for(let V in F)h(F[V].object),delete F[V];delete R[U]}delete i[b.id]}function T(b){for(let R in i){let U=i[R];if(U[b.id]===void 0)continue;let F=U[b.id];for(let V in F)h(F[V].object),delete F[V];delete U[b.id]}}function A(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function pv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let d=0;for(let y=0;y<f;y++)d+=h[y];e.update(d,i,1)}function c(l,h,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let y=0;y<l.length;y++)o(l[y],h[y],p[y]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m]*p[m];e.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Un&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==oi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vn&&!A)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=y>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:S,maxSamples:w}}function gv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new zn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||i!==0||s;return s=p,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){let y=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,u=n.get(f);if(!s||y===null||y.length===0||r&&!g)r?h(null):l();else{let _=r?0:i,x=_*4,M=u.clippingState||null;c.value=M,M=h(y,p,x,d);for(let S=0;S!==x;++S)M[S]=e[S];u.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,d,y){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=c.value,y!==!0||g===null){let u=d+m*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<u)&&(g=new Float32Array(u));for(let x=0,M=d;x!==m;++x,M+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function xv(n){let t=new WeakMap;function e(o,a){return a===Wr?o.mapping=qs:a===xc&&(o.mapping=Ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wr||a===xc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Kr=4,q0=[.125,.215,.35,.446,.526,.582],js=20,xf=new xa,Y0=new rt,yf=null,_f=0,Mf=0,vf=!1,Ks=(1+Math.sqrt(5))/2,Jr=1/Ks,Z0=[new L(-Ks,Jr,0),new L(Ks,Jr,0),new L(-Jr,0,Ks),new L(Jr,0,Ks),new L(0,Ks,-Jr),new L(0,Ks,Jr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],yv=new L,Qr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=yv}=r;yf=this._renderer.getRenderTarget(),_f=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yf,_f,Mf),this._renderer.xr.enabled=vf,t.scissorTest=!1,eh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yf=this._renderer.getRenderTarget(),_f=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:qr,format:Un,colorSpace:zs,depthBuffer:!1},s=$0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_v(r)),this._blurMaterial=Mv(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,xf)}_sceneToCubeUV(t,e,i,s,r){let c=new on(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Y0),f.toneMapping=ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let m=new we({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new ie(new We,m),u=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,u=!0):(m.color.copy(Y0),u=!0);for(let x=0;x<6;x++){let M=x%3;M===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):M===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let S=this._cubeSize;eh(s,M*S,x>2?S:0,S,S),f.setRenderTarget(s),u&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=K0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;eh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,xf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Z0[(s-r-1)%Z0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ie(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*js-1),m=r/y,g=isFinite(r)?1+Math.floor(h*m):js;g>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${js}`);let u=[],_=0;for(let T=0;T<js;++T){let A=T/m,v=Math.exp(-A*A/2);u.push(v),T===0?_+=v:T<g&&(_+=2*v)}for(let T=0;T<u.length;T++)u[T]=u[T]/_;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=y,p.mipInt.value=x-i;let M=this._sizeLods[s],S=3*M*(s>x-Kr?s-x+Kr:0),w=4*(this._cubeSize-M);eh(e,S,w,3*M,2*M),c.setRenderTarget(e),c.render(f,xf)}};function _v(n){let t=[],e=[],i=[],s=n,r=n-Kr+1+q0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Kr?c=q0[o-n+Kr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,y=6,m=3,g=2,u=1,_=new Float32Array(m*y*d),x=new Float32Array(g*y*d),M=new Float32Array(u*y*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,A=w>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(v,m*y*w),x.set(p,g*y*w);let b=[w,w,w,w,w,w];M.set(b,u*y*w)}let S=new pe;S.setAttribute("position",new de(_,m)),S.setAttribute("uv",new de(x,g)),S.setAttribute("faceIndex",new de(M,u)),t.push(S),s>Kr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $0(n,t,e){let i=new xi(n,t,e);return i.texture.mapping=va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mv(n,t,e){let i=new Float32Array(js),s=new L(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pf(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function J0(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pf(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function K0(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Pf(){return`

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
	`}function vv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wr||c===xc,h=c===qs||c===Ys;if(l||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Qr(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Qr(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function bv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sv(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let d in p)t.update(p[d],n.ARRAY_BUFFER)}function l(f){let p=[],d=f.index,y=f.attributes.position,m=0;if(d!==null){let _=d.array;m=d.version;for(let x=0,M=_.length;x<M;x+=3){let S=_[x+0],w=_[x+1],T=_[x+2];p.push(S,w,w,T,T,S)}}else if(y!==void 0){let _=y.array;m=y.version;for(let x=0,M=_.length/3-1;x<M;x+=3){let S=x+0,w=x+1,T=x+2;p.push(S,w,w,T,T,S)}}else return;let g=new(uf(p)?Xo:Wo)(p,1);g.version=m;let u=r.get(f);u&&t.remove(u),r.set(f,g)}function h(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function wv(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function l(p,d,y){y!==0&&(n.drawElementsInstanced(i,d,r,p*o,y),e.update(d,i,y))}function h(p,d,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,y);let g=0;for(let u=0;u<y;u++)g+=d[u];e.update(g,i,1)}function f(p,d,y,m){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)l(p[u]/o,d[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,m,0,y);let u=0;for(let _=0;_<y;_++)u+=d[_]*m[_];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Tv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ev(n,t,e){let i=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let v=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;d===!0&&(x=1),y===!0&&(x=2),m===!0&&(x=3);let M=a.attributes.position.count*x,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*S*4*f),T=new Ho(w,M,S,f);T.type=Vn,T.needsUpdate=!0;let A=x*4;for(let b=0;b<f;b++){let R=g[b],U=u[b],F=_[b],V=M*S*4*b;for(let k=0;k<R.count;k++){let H=k*A;d===!0&&(s.fromBufferAttribute(R,k),w[V+H+0]=s.x,w[V+H+1]=s.y,w[V+H+2]=s.z,w[V+H+3]=0),y===!0&&(s.fromBufferAttribute(U,k),w[V+H+4]=s.x,w[V+H+5]=s.y,w[V+H+6]=s.z,w[V+H+7]=0),m===!0&&(s.fromBufferAttribute(F,k),w[V+H+8]=s.x,w[V+H+9]=s.y,w[V+H+10]=s.z,w[V+H+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:T,size:new $(M,S)},i.set(a,p),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let y=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Av(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var gm=new je,j0=new ta(1,1),xm=new Ho,ym=new zl,_m=new Yo,Q0=[],tm=[],em=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function to(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Q0[s];if(r===void 0&&(r=new Float32Array(s),Q0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sh(n,t){let e=tm[t];e===void 0&&(e=new Int32Array(t),tm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;im.set(i),n.uniformMatrix2fv(this.addr,!1,im),tn(e,i)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;nm.set(i),n.uniformMatrix3fv(this.addr,!1,nm),tn(e,i)}}function Uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;em.set(i),n.uniformMatrix4fv(this.addr,!1,em),tn(e,i)}}function Nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function Hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(j0.compareFunction=af,r=j0):r=gm,e.setTexture2D(t||r,s)}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ym,s)}function Xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_m,s)}function qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xm,s)}function Yv(n){switch(n){case 5126:return Cv;case 35664:return Rv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Fv;case 35668:case 35672:return Bv;case 35669:case 35673:return Ov;case 5125:return zv;case 36294:return kv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(n,t){n.uniform1fv(this.addr,t)}function $v(n,t){let e=to(t,this.size,2);n.uniform2fv(this.addr,e)}function Jv(n,t){let e=to(t,this.size,3);n.uniform3fv(this.addr,e)}function Kv(n,t){let e=to(t,this.size,4);n.uniform4fv(this.addr,e)}function jv(n,t){let e=to(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qv(n,t){let e=to(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function tb(n,t){let e=to(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function eb(n,t){n.uniform1iv(this.addr,t)}function nb(n,t){n.uniform2iv(this.addr,t)}function ib(n,t){n.uniform3iv(this.addr,t)}function sb(n,t){n.uniform4iv(this.addr,t)}function rb(n,t){n.uniform1uiv(this.addr,t)}function ob(n,t){n.uniform2uiv(this.addr,t)}function ab(n,t){n.uniform3uiv(this.addr,t)}function lb(n,t){n.uniform4uiv(this.addr,t)}function cb(n,t,e){let i=this.cache,s=t.length,r=sh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gm,r[o])}function hb(n,t,e){let i=this.cache,s=t.length,r=sh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ym,r[o])}function ub(n,t,e){let i=this.cache,s=t.length,r=sh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_m,r[o])}function fb(n,t,e){let i=this.cache,s=t.length,r=sh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xm,r[o])}function db(n){switch(n){case 5126:return Zv;case 35664:return $v;case 35665:return Jv;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return tb;case 5124:case 35670:return eb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return sb;case 5125:return rb;case 36294:return ob;case 36295:return ab;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return fb}}var Sf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},wf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=db(e.type)}},Tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},bf=/(\w+)(\])?(\[|\.)?/g;function sm(n,t){n.seq.push(t),n.map[t.id]=t}function pb(n,t,e){let i=n.name,s=i.length;for(bf.lastIndex=0;;){let r=bf.exec(i),o=bf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sm(e,l===void 0?new Sf(a,n,t):new wf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Tf(a),sm(e,f)),e=f}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);pb(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function rm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var mb=37297,gb=0;function xb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var om=new te;function yb(n){ge._getMatrix(om,ge.workingColorSpace,n);let t=`mat3( ${om.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case ko:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function am(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xb(n.getShaderSource(t),a)}else return r}function _b(n,t){let e=yb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mb(n,t){let e;switch(t){case y0:e="Linear";break;case _0:e="Reinhard";break;case M0:e="Cineon";break;case gc:e="ACESFilmic";break;case b0:e="AgX";break;case S0:e="Neutral";break;case v0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nh=new L;function vb(){ge.getLuminanceCoefficients(nh);let n=nh.x.toFixed(4),t=nh.y.toFixed(4),e=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Sb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Aa(n){return n!==""}function lm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(n){return n.replace(Tb,Ab)}var Eb=new Map;function Ab(n,t){let e=ee[t];if(e===void 0){let i=Eb.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ef(e)}var Cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(n){return n.replace(Cb,Rb)}function Rb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function um(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ib(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ma?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function Pb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Lb(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function Db(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ju:t="ENVMAP_BLENDING_MULTIPLY";break;case g0:t="ENVMAP_BLENDING_MIX";break;case x0:t="ENVMAP_BLENDING_ADD";break}return t}function Ub(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Nb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ib(e),l=Pb(e),h=Lb(e),f=Db(e),p=Ub(e),d=bb(e),y=Sb(r),m=s.createProgram(),g,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Aa).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Aa).join(`
`),u.length>0&&(u+=`
`)):(g=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),u=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?ee.tonemapping_pars_fragment:"",e.toneMapping!==ri?Mb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,_b("linearToOutputTexel",e.outputColorSpace),vb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=Ef(o),o=lm(o,e),o=cm(o,e),a=Ef(a),a=lm(a,e),a=cm(a,e),o=hm(o),a=hm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=_+g+o,M=_+u+a,S=rm(s,s.VERTEX_SHADER,x),w=rm(s,s.FRAGMENT_SHADER,M);s.attachShader(m,S),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(w)||"",k=U.trim(),H=F.trim(),j=V.trim(),B=!0,st=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,w);else{let dt=am(s,S,"vertex"),ft=am(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+dt+`
`+ft)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||j==="")&&(st=!1);st&&(R.diagnostics={runnable:B,programLog:k,vertexShader:{log:H,prefix:g},fragmentShader:{log:j,prefix:u}})}s.deleteShader(S),s.deleteShader(w),A=new jr(s,m),v=wb(s,m)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,mb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}var Fb=0,Af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cf(t),e.set(t,i)),i}},Cf=class{constructor(t){this.id=Fb++,this.code=t,this.usedTimes=0}};function Bb(n,t,e,i,s,r,o){let a=new Ur,c=new Af,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,R,U,F){let V=U.fog,k=F.geometry,H=v.isMeshStandardMaterial?U.environment:null,j=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),B=j&&j.mapping===va?j.image.height:null,st=y[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let dt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ft=dt!==void 0?dt.length:0,Ot=0;k.morphAttributes.position!==void 0&&(Ot=1),k.morphAttributes.normal!==void 0&&(Ot=2),k.morphAttributes.color!==void 0&&(Ot=3);let se,Jt,Wt,Z;if(st){let ye=Hn[st];se=ye.vertexShader,Jt=ye.fragmentShader}else se=v.vertexShader,Jt=v.fragmentShader,c.update(v),Wt=c.getVertexShaderID(v),Z=c.getFragmentShaderID(v);let et=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,Rt=F.isBatchedMesh===!0,he=!!v.map,Ce=!!v.matcap,D=!!j,it=!!v.aoMap,Q=!!v.lightMap,K=!!v.bumpMap,J=!!v.normalMap,mt=!!v.displacementMap,ot=!!v.emissiveMap,gt=!!v.metalnessMap,jt=!!v.roughnessMap,Kt=v.anisotropy>0,I=v.clearcoat>0,E=v.dispersion>0,G=v.iridescence>0,q=v.sheen>0,nt=v.transmission>0,Y=Kt&&!!v.anisotropyMap,Dt=I&&!!v.clearcoatMap,pt=I&&!!v.clearcoatNormalMap,It=I&&!!v.clearcoatRoughnessMap,Pt=G&&!!v.iridescenceMap,lt=G&&!!v.iridescenceThicknessMap,St=q&&!!v.sheenColorMap,qt=q&&!!v.sheenRoughnessMap,Nt=!!v.specularMap,vt=!!v.specularColorMap,ne=!!v.specularIntensityMap,N=nt&&!!v.transmissionMap,ut=nt&&!!v.thicknessMap,xt=!!v.gradientMap,At=!!v.alphaMap,ct=v.alphaTest>0,tt=!!v.alphaHash,Lt=!!v.extensions,Qt=ri;v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Qt=n.toneMapping);let Re={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:Jt,defines:v.defines,customVertexShaderID:Wt,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:zs,alphaToCoverage:!!v.alphaToCoverage,map:he,matcap:Ce,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:B,aoMap:it,lightMap:Q,bumpMap:K,normalMap:J,displacementMap:p&&mt,emissiveMap:ot,normalMapObjectSpace:J&&v.normalMapType===C0,normalMapTangentSpace:J&&v.normalMapType===of,metalnessMap:gt,roughnessMap:jt,anisotropy:Kt,anisotropyMap:Y,clearcoat:I,clearcoatMap:Dt,clearcoatNormalMap:pt,clearcoatRoughnessMap:It,dispersion:E,iridescence:G,iridescenceMap:Pt,iridescenceThicknessMap:lt,sheen:q,sheenColorMap:St,sheenRoughnessMap:qt,specularMap:Nt,specularColorMap:vt,specularIntensityMap:ne,transmission:nt,transmissionMap:N,thicknessMap:ut,gradientMap:xt,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:ct,alphaHash:tt,combine:v.combine,mapUv:he&&m(v.map.channel),aoMapUv:it&&m(v.aoMap.channel),lightMapUv:Q&&m(v.lightMap.channel),bumpMapUv:K&&m(v.bumpMap.channel),normalMapUv:J&&m(v.normalMap.channel),displacementMapUv:mt&&m(v.displacementMap.channel),emissiveMapUv:ot&&m(v.emissiveMap.channel),metalnessMapUv:gt&&m(v.metalnessMap.channel),roughnessMapUv:jt&&m(v.roughnessMap.channel),anisotropyMapUv:Y&&m(v.anisotropyMap.channel),clearcoatMapUv:Dt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:pt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:qt&&m(v.sheenRoughnessMap.channel),specularMapUv:Nt&&m(v.specularMap.channel),specularColorMapUv:vt&&m(v.specularColorMap.channel),specularIntensityMapUv:ne&&m(v.specularIntensityMap.channel),transmissionMapUv:N&&m(v.transmissionMap.channel),thicknessMapUv:ut&&m(v.thicknessMap.channel),alphaMapUv:At&&m(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(J||Kt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(he||At),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ot,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:he&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:ot&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pe,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function u(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(_(b,v),x(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let b=y[v.type],R;if(b){let U=Hn[b];R=z0.clone(U.uniforms)}else R=v.uniforms;return R}function S(v,b){let R;for(let U=0,F=h.length;U<F;U++){let V=h[U];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new Nb(n,b,v,r),h.push(R)),R}function w(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function T(v){c.remove(v)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:M,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:A}}function Ob(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,d,y,m,g){let u=n[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=y,u.renderOrder=f.renderOrder,u.z=m,u.group=g),t++,u}function a(f,p,d,y,m,g){let u=o(f,p,d,y,m,g);d.transmission>0?i.push(u):d.transparent===!0?s.push(u):e.push(u)}function c(f,p,d,y,m,g){let u=o(f,p,d,y,m,g);d.transmission>0?i.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||zb),i.length>1&&i.sort(p||fm),s.length>1&&s.sort(p||fm)}function h(){for(let f=t,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function kb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new dm,n.set(i,[o])):s>=r.length?(o=new dm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Gb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new rt};break;case"SpotLight":e={position:new L,direction:new L,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Vb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hb=0;function Wb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xb(n){let t=new Gb,e=Vb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new ae,o=new ae;function a(l){let h=0,f=0,p=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,y=0,m=0,g=0,u=0,_=0,x=0,M=0,S=0,w=0,T=0;l.sort(Wb);for(let v=0,b=l.length;v<b;v++){let R=l[v],U=R.color,F=R.intensity,V=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*F,f+=U.g*F,p+=U.b*F;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],F);T++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,B=e.get(R);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=H,d++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(U).multiplyScalar(F),H.distance=V,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[m]=H;let j=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[m]=j.matrix,R.castShadow){let B=e.get(R);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,i.spotShadow[m]=B,i.spotShadowMap[m]=k,M++}m++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(U).multiplyScalar(F),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=H,g++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let j=R.shadow,B=e.get(R);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,i.pointShadow[y]=B,i.pointShadowMap[y]=k,i.pointShadowMatrix[y]=R.shadow.matrix,x++}i.point[y]=H,y++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(F),H.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[u]=H,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==d||A.pointLength!==y||A.spotLength!==m||A.rectAreaLength!==g||A.hemiLength!==u||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==M||A.numSpotMaps!==S||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=m,i.rectArea.length=g,i.point.length=y,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,A.directionalLength=d,A.pointLength=y,A.spotLength=m,A.rectAreaLength=g,A.hemiLength=u,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=M,A.numSpotMaps=S,A.numLightProbes=T,i.version=Hb++)}function c(l,h){let f=0,p=0,d=0,y=0,m=0,g=h.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let x=l[u];if(x.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(x.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function pm(n){let t=new Xb(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pm(n),t.set(s,[a])):r>=o.length?(a=new pm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`;function $b(n,t,e){let i=new zr,s=new $,r=new $,o=new Se,a=new Jl({depthPacking:A0}),c=new Kl,l={},h=e.maxTextureSize,f={[ki]:an,[an]:ki,[Pe]:Pe},p=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:Yb,fragmentShader:Zb}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let y=new pe;y.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ie(y,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let u=this.type;this.render=function(w,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let v=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Hi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=u!==_i&&this.type===_i,V=u===_i&&this.type!==_i;for(let k=0,H=w.length;k<H;k++){let j=w[k],B=j.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let st=B.getFrameExtents();if(s.multiply(st),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,B.mapSize.y=r.y)),B.map===null||F===!0||V===!0){let ft=this.type!==_i?{minFilter:vn,magFilter:vn}:{};B.map!==null&&B.map.dispose(),B.map=new xi(s.x,s.y,ft),B.map.texture.name=j.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let dt=B.getViewportCount();for(let ft=0;ft<dt;ft++){let Ot=B.getViewport(ft);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),U.viewport(o),B.updateMatrices(j,ft),i=B.getFrustum(),M(T,A,B.camera,j,this.type)}B.isPointLightShadow!==!0&&this.type===_i&&_(B,A),B.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(v,b,R)};function _(w,T){let A=t.update(m);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new xi(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,A,p,m,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,A,d,m,null)}function x(w,T,A,v){let b=null,R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=b.uuid,F=T.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let k=V[F];k===void 0&&(k=b.clone(),V[F]=k,T.addEventListener("dispose",S)),b=k}if(b.visible=T.visible,b.wireframe=T.wireframe,v===_i?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:f[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=n.properties.get(b);U.light=A}return b}function M(w,T,A,v,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===_i)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let F=t.update(w),V=w.material;if(Array.isArray(V)){let k=F.groups;for(let H=0,j=k.length;H<j;H++){let B=k[H],st=V[B.materialIndex];if(st&&st.visible){let dt=x(w,st,v,b);w.onBeforeShadow(n,w,T,A,F,dt,B),n.renderBufferDirect(A,null,F,dt,w,B),w.onAfterShadow(n,w,T,A,F,dt,B)}}}else if(V.visible){let k=x(w,V,v,b);w.onBeforeShadow(n,w,T,A,F,k,null),n.renderBufferDirect(A,null,F,k,w,null),w.onAfterShadow(n,w,T,A,F,k,null)}}let U=w.children;for(let F=0,V=U.length;F<V;F++)M(U[F],T,A,v,b)}function S(w){w.target.removeEventListener("dispose",S);for(let A in l){let v=l[A],b=w.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var Jb={[cc]:hc,[uc]:pc,[fc]:mc,[Os]:dc,[hc]:cc,[pc]:uc,[mc]:fc,[dc]:Os};function Kb(n,t){function e(){let N=!1,ut=new Se,xt=null,At=new Se(0,0,0,0);return{setMask:function(ct){xt!==ct&&!N&&(n.colorMask(ct,ct,ct,ct),xt=ct)},setLocked:function(ct){N=ct},setClear:function(ct,tt,Lt,Qt,Re){Re===!0&&(ct*=Qt,tt*=Qt,Lt*=Qt),ut.set(ct,tt,Lt,Qt),At.equals(ut)===!1&&(n.clearColor(ct,tt,Lt,Qt),At.copy(ut))},reset:function(){N=!1,xt=null,At.set(-1,0,0,0)}}}function i(){let N=!1,ut=!1,xt=null,At=null,ct=null;return{setReversed:function(tt){if(ut!==tt){let Lt=t.get("EXT_clip_control");tt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ut=tt;let Qt=ct;ct=null,this.setClear(Qt)}},getReversed:function(){return ut},setTest:function(tt){tt?et(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(tt){xt!==tt&&!N&&(n.depthMask(tt),xt=tt)},setFunc:function(tt){if(ut&&(tt=Jb[tt]),At!==tt){switch(tt){case cc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=tt}},setLocked:function(tt){N=tt},setClear:function(tt){ct!==tt&&(ut&&(tt=1-tt),n.clearDepth(tt),ct=tt)},reset:function(){N=!1,xt=null,At=null,ct=null,ut=!1}}}function s(){let N=!1,ut=null,xt=null,At=null,ct=null,tt=null,Lt=null,Qt=null,Re=null;return{setTest:function(ye){N||(ye?et(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(ye){ut!==ye&&!N&&(n.stencilMask(ye),ut=ye)},setFunc:function(ye,Li,mi){(xt!==ye||At!==Li||ct!==mi)&&(n.stencilFunc(ye,Li,mi),xt=ye,At=Li,ct=mi)},setOp:function(ye,Li,mi){(tt!==ye||Lt!==Li||Qt!==mi)&&(n.stencilOp(ye,Li,mi),tt=ye,Lt=Li,Qt=mi)},setLocked:function(ye){N=ye},setClear:function(ye){Re!==ye&&(n.clearStencil(ye),Re=ye)},reset:function(){N=!1,ut=null,xt=null,At=null,ct=null,tt=null,Lt=null,Qt=null,Re=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,d=[],y=null,m=!1,g=null,u=null,_=null,x=null,M=null,S=null,w=null,T=new rt(0,0,0),A=0,v=!1,b=null,R=null,U=null,F=null,V=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=j>=2);let st=null,dt={},ft=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),se=new Se().fromArray(ft),Jt=new Se().fromArray(Ot);function Wt(N,ut,xt,At){let ct=new Uint8Array(4),tt=n.createTexture();n.bindTexture(N,tt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<xt;Lt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(ut+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return tt}let Z={};Z[n.TEXTURE_2D]=Wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(n.DEPTH_TEST),o.setFunc(Os),K(!1),J(qu),et(n.CULL_FACE),it(Hi);function et(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Tt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ft(N,ut){return f[N]!==ut?(n.bindFramebuffer(N,ut),f[N]=ut,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ut),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function Rt(N,ut){let xt=d,At=!1;if(N){xt=p.get(ut),xt===void 0&&(xt=[],p.set(ut,xt));let ct=N.textures;if(xt.length!==ct.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,Lt=ct.length;tt<Lt;tt++)xt[tt]=n.COLOR_ATTACHMENT0+tt;xt.length=ct.length,At=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,At=!0);At&&n.drawBuffers(xt)}function he(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let Ce={[us]:n.FUNC_ADD,[Qp]:n.FUNC_SUBTRACT,[t0]:n.FUNC_REVERSE_SUBTRACT};Ce[e0]=n.MIN,Ce[n0]=n.MAX;let D={[i0]:n.ZERO,[s0]:n.ONE,[r0]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[u0]:n.SRC_ALPHA_SATURATE,[c0]:n.DST_COLOR,[a0]:n.DST_ALPHA,[o0]:n.ONE_MINUS_SRC_COLOR,[Dl]:n.ONE_MINUS_SRC_ALPHA,[h0]:n.ONE_MINUS_DST_COLOR,[l0]:n.ONE_MINUS_DST_ALPHA,[f0]:n.CONSTANT_COLOR,[d0]:n.ONE_MINUS_CONSTANT_COLOR,[p0]:n.CONSTANT_ALPHA,[m0]:n.ONE_MINUS_CONSTANT_ALPHA};function it(N,ut,xt,At,ct,tt,Lt,Qt,Re,ye){if(N===Hi){m===!0&&(Tt(n.BLEND),m=!1);return}if(m===!1&&(et(n.BLEND),m=!0),N!==jp){if(N!==g||ye!==v){if((u!==us||M!==us)&&(n.blendEquation(n.FUNC_ADD),u=us,M=us),ye)switch(N){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yu:n.blendFunc(n.ONE,n.ONE);break;case Zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $u:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $u:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,x=null,S=null,w=null,T.set(0,0,0),A=0,g=N,v=ye}return}ct=ct||ut,tt=tt||xt,Lt=Lt||At,(ut!==u||ct!==M)&&(n.blendEquationSeparate(Ce[ut],Ce[ct]),u=ut,M=ct),(xt!==_||At!==x||tt!==S||Lt!==w)&&(n.blendFuncSeparate(D[xt],D[At],D[tt],D[Lt]),_=xt,x=At,S=tt,w=Lt),(Qt.equals(T)===!1||Re!==A)&&(n.blendColor(Qt.r,Qt.g,Qt.b,Re),T.copy(Qt),A=Re),g=N,v=!1}function Q(N,ut){N.side===Pe?Tt(n.CULL_FACE):et(n.CULL_FACE);let xt=N.side===an;ut&&(xt=!xt),K(xt),N.blending===Bs&&N.transparent===!1?it(Hi):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let At=N.stencilWrite;a.setTest(At),At&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(N){b!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),b=N)}function J(N){N!==$p?(et(n.CULL_FACE),N!==R&&(N===qu?n.cullFace(n.BACK):N===Jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),R=N}function mt(N){N!==U&&(H&&n.lineWidth(N),U=N)}function ot(N,ut,xt){N?(et(n.POLYGON_OFFSET_FILL),(F!==ut||V!==xt)&&(n.polygonOffset(ut,xt),F=ut,V=xt)):Tt(n.POLYGON_OFFSET_FILL)}function gt(N){N?et(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function jt(N){N===void 0&&(N=n.TEXTURE0+k-1),st!==N&&(n.activeTexture(N),st=N)}function Kt(N,ut,xt){xt===void 0&&(st===null?xt=n.TEXTURE0+k-1:xt=st);let At=dt[xt];At===void 0&&(At={type:void 0,texture:void 0},dt[xt]=At),(At.type!==N||At.texture!==ut)&&(st!==xt&&(n.activeTexture(xt),st=xt),n.bindTexture(N,ut||Z[N]),At.type=N,At.texture=ut)}function I(){let N=dt[st];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(N){se.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),se.copy(N))}function qt(N){Jt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Jt.copy(N))}function Nt(N,ut){let xt=l.get(ut);xt===void 0&&(xt=new WeakMap,l.set(ut,xt));let At=xt.get(N);At===void 0&&(At=n.getUniformBlockIndex(ut,N.name),xt.set(N,At))}function vt(N,ut){let At=l.get(ut).get(N);c.get(ut)!==At&&(n.uniformBlockBinding(ut,At,N.__bindingPointIndex),c.set(ut,At))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,dt={},f={},p=new WeakMap,d=[],y=null,m=!1,g=null,u=null,_=null,x=null,M=null,S=null,w=null,T=new rt(0,0,0),A=0,v=!1,b=null,R=null,U=null,F=null,V=null,se.set(0,0,n.canvas.width,n.canvas.height),Jt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:Tt,bindFramebuffer:Ft,drawBuffers:Rt,useProgram:he,setBlending:it,setMaterial:Q,setFlipSided:K,setCullFace:J,setLineWidth:mt,setPolygonOffset:ot,setScissorTest:gt,activeTexture:jt,bindTexture:Kt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Pt,texImage3D:lt,updateUBOMapping:Nt,uniformBlockBinding:vt,texStorage2D:pt,texStorage3D:It,texSubImage2D:q,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Dt,scissor:St,viewport:qt,reset:ne}}function jb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $,h=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,E){return d?new OffscreenCanvas(I,E):Vo("canvas")}function m(I,E,G){let q=1,nt=Kt(I);if((nt.width>G||nt.height>G)&&(q=G/Math.max(nt.width,nt.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor(q*nt.width),Dt=Math.floor(q*nt.height);f===void 0&&(f=y(Y,Dt));let pt=E?y(Y,Dt):f;return pt.width=Y,pt.height=Dt,pt.getContext("2d").drawImage(I,0,0,Y,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+Dt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function g(I){return I.generateMipmaps}function u(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(I,E,G,q,nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=E;if(E===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let Dt=nt?ko:ge.getTransfer(q);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=Dt===Me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(I,E){let G;return I?E===null||E===_s||E===Yr?G=n.DEPTH24_STENCIL8:E===Vn?G=n.DEPTH32F_STENCIL8:E===Xr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_s||E===Yr?G=n.DEPTH_COMPONENT24:E===Vn?G=n.DEPTH_COMPONENT32F:E===Xr&&(G=n.DEPTH_COMPONENT16),G}function S(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==vn&&I.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){let E=I.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),b(E)}function A(I){let E=i.get(I);if(E.__webglInit===void 0)return;let G=I.source,q=p.get(G);if(q){let nt=q[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&v(I),Object.keys(q).length===0&&p.delete(G)}i.remove(I)}function v(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let G=I.source,q=p.get(G);delete q[E.__cacheKey],o.memory.textures--}function b(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let nt=0;nt<E.__webglFramebuffer[q].length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[q][nt]);else n.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)n.deleteFramebuffer(E.__webglFramebuffer[q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=I.textures;for(let q=0,nt=G.length;q<nt;q++){let Y=i.get(G[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(G[q])}i.remove(I)}let R=0;function U(){R=0}function F(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function V(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function k(I,E){let G=i.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function H(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Z(G,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function j(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Z(G,I,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function B(I,E){let G=i.get(I);if(I.version>0&&G.__version!==I.version){et(G,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let st={[fs]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[Ul]:n.MIRRORED_REPEAT},dt={[vn]:n.NEAREST,[T0]:n.NEAREST_MIPMAP_NEAREST,[ba]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[yc]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},ft={[R0]:n.NEVER,[N0]:n.ALWAYS,[I0]:n.LESS,[af]:n.LEQUAL,[P0]:n.EQUAL,[U0]:n.GEQUAL,[L0]:n.GREATER,[D0]:n.NOTEQUAL};function Ot(I,E){if(E.type===Vn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===yc||E.magFilter===ba||E.magFilter===Mi||E.minFilter===mn||E.minFilter===yc||E.minFilter===ba||E.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,st[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,st[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,st[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,dt[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vn||E.minFilter!==ba&&E.minFilter!==Mi||E.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function se(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));let q=E.source,nt=p.get(q);nt===void 0&&(nt={},p.set(q,nt));let Y=V(E);if(Y!==I.__cacheKey){nt[Y]===void 0&&(nt[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[Y].usedTimes++;let Dt=nt[I.__cacheKey];Dt!==void 0&&(nt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&v(E)),I.__cacheKey=Y,I.__webglTexture=nt[Y].texture}return G}function Jt(I,E,G){return Math.floor(Math.floor(I/G)/E)}function Wt(I,E,G,q){let Y=I.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,q,E.data);else{Y.sort((lt,St)=>lt.start-St.start);let Dt=0;for(let lt=1;lt<Y.length;lt++){let St=Y[Dt],qt=Y[lt],Nt=St.start+St.count,vt=Jt(qt.start,E.width,4),ne=Jt(St.start,E.width,4);qt.start<=Nt+1&&vt===ne&&Jt(qt.start+qt.count-1,E.width,4)===vt?St.count=Math.max(St.count,qt.start+qt.count-St.start):(++Dt,Y[Dt]=qt)}Y.length=Dt+1;let pt=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let lt=0,St=Y.length;lt<St;lt++){let qt=Y[lt],Nt=Math.floor(qt.start/4),vt=Math.ceil(qt.count/4),ne=Nt%E.width,N=Math.floor(Nt/E.width),ut=vt,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,ne,N,ut,xt,G,q,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Z(I,E,G){let q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=n.TEXTURE_3D);let nt=se(I,E),Y=E.source;e.bindTexture(q,I.__webglTexture,n.TEXTURE0+G);let Dt=i.get(Y);if(Y.version!==Dt.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let pt=ge.getPrimaries(ge.workingColorSpace),It=E.colorSpace===Wi?null:ge.getPrimaries(E.colorSpace),Pt=E.colorSpace===Wi||pt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let lt=m(E.image,!1,s.maxTextureSize);lt=jt(E,lt);let St=r.convert(E.format,E.colorSpace),qt=r.convert(E.type),Nt=x(E.internalFormat,St,qt,E.colorSpace,E.isVideoTexture);Ot(q,E);let vt,ne=E.mipmaps,N=E.isVideoTexture!==!0,ut=Dt.__version===void 0||nt===!0,xt=Y.dataReady,At=S(E,lt);if(E.isDepthTexture)Nt=M(E.format===Zr,E.type),ut&&(N?e.texStorage2D(n.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,lt.width,lt.height,0,St,qt,null));else if(E.isDataTexture)if(ne.length>0){N&&ut&&e.texStorage2D(n.TEXTURE_2D,At,Nt,ne[0].width,ne[0].height);for(let ct=0,tt=ne.length;ct<tt;ct++)vt=ne[ct],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,qt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,Nt,vt.width,vt.height,0,St,qt,vt.data);E.generateMipmaps=!1}else N?(ut&&e.texStorage2D(n.TEXTURE_2D,At,Nt,lt.width,lt.height),xt&&Wt(E,lt,St,qt)):e.texImage2D(n.TEXTURE_2D,0,Nt,lt.width,lt.height,0,St,qt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Nt,ne[0].width,ne[0].height,lt.depth);for(let ct=0,tt=ne.length;ct<tt;ct++)if(vt=ne[ct],E.format!==Un)if(St!==null)if(N){if(xt)if(E.layerUpdates.size>0){let Lt=gf(vt.width,vt.height,E.format,E.type);for(let Qt of E.layerUpdates){let Re=vt.data.subarray(Qt*Lt/vt.data.BYTES_PER_ELEMENT,(Qt+1)*Lt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Qt,vt.width,vt.height,1,St,Re)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,lt.depth,St,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Nt,vt.width,vt.height,lt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,lt.depth,St,qt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Nt,vt.width,vt.height,lt.depth,0,St,qt,vt.data)}else{N&&ut&&e.texStorage2D(n.TEXTURE_2D,At,Nt,ne[0].width,ne[0].height);for(let ct=0,tt=ne.length;ct<tt;ct++)vt=ne[ct],E.format!==Un?St!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Nt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,qt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,Nt,vt.width,vt.height,0,St,qt,vt.data)}else if(E.isDataArrayTexture)if(N){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Nt,lt.width,lt.height,lt.depth),xt)if(E.layerUpdates.size>0){let ct=gf(lt.width,lt.height,E.format,E.type);for(let tt of E.layerUpdates){let Lt=lt.data.subarray(tt*ct/lt.data.BYTES_PER_ELEMENT,(tt+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,St,qt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,qt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,St,qt,lt.data);else if(E.isData3DTexture)N?(ut&&e.texStorage3D(n.TEXTURE_3D,At,Nt,lt.width,lt.height,lt.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,qt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,St,qt,lt.data);else if(E.isFramebufferTexture){if(ut)if(N)e.texStorage2D(n.TEXTURE_2D,At,Nt,lt.width,lt.height);else{let ct=lt.width,tt=lt.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Nt,ct,tt,0,St,qt,null),ct>>=1,tt>>=1}}else if(ne.length>0){if(N&&ut){let ct=Kt(ne[0]);e.texStorage2D(n.TEXTURE_2D,At,Nt,ct.width,ct.height)}for(let ct=0,tt=ne.length;ct<tt;ct++)vt=ne[ct],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,St,qt,vt):e.texImage2D(n.TEXTURE_2D,ct,Nt,St,qt,vt);E.generateMipmaps=!1}else if(N){if(ut){let ct=Kt(lt);e.texStorage2D(n.TEXTURE_2D,At,Nt,ct.width,ct.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,qt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,St,qt,lt);g(E)&&u(q),Dt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function et(I,E,G){if(E.image.length!==6)return;let q=se(I,E),nt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let Y=i.get(nt);if(nt.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+G);let Dt=ge.getPrimaries(ge.workingColorSpace),pt=E.colorSpace===Wi?null:ge.getPrimaries(E.colorSpace),It=E.colorSpace===Wi||Dt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,St=[];for(let tt=0;tt<6;tt++)!Pt&&!lt?St[tt]=m(E.image[tt],!0,s.maxCubemapSize):St[tt]=lt?E.image[tt].image:E.image[tt],St[tt]=jt(E,St[tt]);let qt=St[0],Nt=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),ne=x(E.internalFormat,Nt,vt,E.colorSpace),N=E.isVideoTexture!==!0,ut=Y.__version===void 0||q===!0,xt=nt.dataReady,At=S(E,qt);Ot(n.TEXTURE_CUBE_MAP,E);let ct;if(Pt){N&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ne,qt.width,qt.height);for(let tt=0;tt<6;tt++){ct=St[tt].mipmaps;for(let Lt=0;Lt<ct.length;Lt++){let Qt=ct[Lt];E.format!==Un?Nt!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,0,0,Qt.width,Qt.height,Nt,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,ne,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,0,0,Qt.width,Qt.height,Nt,vt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,ne,Qt.width,Qt.height,0,Nt,vt,Qt.data)}}}else{if(ct=E.mipmaps,N&&ut){ct.length>0&&At++;let tt=Kt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,St[tt].width,St[tt].height,Nt,vt,St[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,St[tt].width,St[tt].height,0,Nt,vt,St[tt].data);for(let Lt=0;Lt<ct.length;Lt++){let Re=ct[Lt].image[tt].image;N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,0,0,Re.width,Re.height,Nt,vt,Re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,ne,Re.width,Re.height,0,Nt,vt,Re.data)}}else{N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Nt,vt,St[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Nt,vt,St[tt]);for(let Lt=0;Lt<ct.length;Lt++){let Qt=ct[Lt];N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,0,0,Nt,vt,Qt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,ne,Nt,vt,Qt.image[tt])}}}g(E)&&u(n.TEXTURE_CUBE_MAP),Y.__version=nt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Tt(I,E,G,q,nt,Y){let Dt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),It=x(G.internalFormat,Dt,pt,G.colorSpace),Pt=i.get(E),lt=i.get(G);if(lt.__renderTarget=E,!Pt.__hasExternalTextures){let St=Math.max(1,E.width>>Y),qt=Math.max(1,E.height>>Y);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Y,It,St,qt,E.depth,0,Dt,pt,null):e.texImage2D(nt,Y,It,St,qt,0,Dt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,nt,lt.__webglTexture,0,mt(E)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,nt,lt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(I,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let q=E.depthTexture,nt=q&&q.isDepthTexture?q.type:null,Y=M(E.stencilBuffer,nt),Dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=mt(E);ot(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Y,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,I)}else{let q=E.textures;for(let nt=0;nt<q.length;nt++){let Y=q[nt],Dt=r.convert(Y.format,Y.colorSpace),pt=r.convert(Y.type),It=x(Y.internalFormat,Dt,pt,Y.colorSpace),Pt=mt(E);G&&ot(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,It,E.width,E.height):ot(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,It,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,It,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let nt=q.__webglTexture,Y=mt(E);if(E.depthTexture.format===Ir)ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Zr)ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function he(I){let E=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",nt)};q.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=q}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?Rt(E.__webglFramebuffer[0],I):Rt(E.__webglFramebuffer,I)}else if(G){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=n.createRenderbuffer(),Ft(E.__webglDepthbuffer[q],I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ft(E.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(I,E,G){let q=i.get(I);E!==void 0&&Tt(q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&he(I)}function D(I){let E=I.texture,G=i.get(I),q=i.get(E);I.addEventListener("dispose",T);let nt=I.textures,Y=I.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=E.version,o.memory.textures++),Y){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let It=0;It<E.mipmaps.length;It++)G.__webglFramebuffer[pt][It]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let pt=0,It=nt.length;pt<It;pt++){let Pt=i.get(nt[pt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ot(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){let It=nt[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let Pt=r.convert(It.format,It.colorSpace),lt=r.convert(It.type),St=x(It.internalFormat,Pt,lt,It.colorSpace,I.isXRRenderTarget===!0),qt=mt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,St,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)Tt(G.__webglFramebuffer[pt][It],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It);else Tt(G.__webglFramebuffer[pt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(E)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let pt=0,It=nt.length;pt<It;pt++){let Pt=nt[pt],lt=i.get(Pt),St=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(St=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,lt.__webglTexture),Ot(St,Pt),Tt(G.__webglFramebuffer,I,Pt,n.COLOR_ATTACHMENT0+pt,St,0),g(Pt)&&u(St)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),Ot(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)Tt(G.__webglFramebuffer[It],I,E,n.COLOR_ATTACHMENT0,pt,It);else Tt(G.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,pt,0);g(E)&&u(pt),e.unbindTexture()}I.depthBuffer&&he(I)}function it(I){let E=I.textures;for(let G=0,q=E.length;G<q;G++){let nt=E[G];if(g(nt)){let Y=_(I),Dt=i.get(nt).__webglTexture;e.bindTexture(Y,Dt),u(Y),e.unbindTexture()}}}let Q=[],K=[];function J(I){if(I.samples>0){if(ot(I)===!1){let E=I.textures,G=I.width,q=I.height,nt=n.COLOR_BUFFER_BIT,Y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(I),pt=E.length>1;if(pt)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let It=I.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let lt=i.get(E[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,nt,n.NEAREST),c===!0&&(Q.length=0,K.length=0,Q.push(n.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Q.push(Y),K.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let lt=i.get(E[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function mt(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function gt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function jt(I,E){let G=I.colorSpace,q=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==zs&&G!==Wi&&(ge.getTransfer(G)===Me?(q!==Un||nt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=B,this.rebindTextures=Ce,this.setupRenderTarget=D,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ot}function Qb(n,t){function e(i,s=Wi){let r,o=ge.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===Mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ju)return n.BYTE;if(i===Qu)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===_s)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===qr)return n.HALF_FLOAT;if(i===nf)return n.ALPHA;if(i===sf)return n.RGB;if(i===Un)return n.RGBA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===bc)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===rf)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Ta||i===Ea)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Ac||i===Cc||i===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Pc||i===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Pc)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dc||i===Uc||i===Nc||i===Fc||i===Bc||i===Oc||i===zc||i===kc||i===Gc||i===Vc||i===Hc||i===Wc||i===Xc||i===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Zc||i===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===Kc||i===jc||i===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bn({vertexShader:t2,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},If=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,y=null,m=typeof XRWebGLBinding<"u",g=new Rf,u={},_=e.getContextAttributes(),x=null,M=null,S=[],w=[],T=new $,A=null,v=new on;v.viewport=new Se;let b=new on;b.viewport=new Se;let R=[v,b],U=new lc,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=S[Z];return et===void 0&&(et=new Nr,S[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=S[Z];return et===void 0&&(et=new Nr,S[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=S[Z];return et===void 0&&(et=new Nr,S[Z]=et),et.getHandSpace()};function k(Z){let et=w.indexOf(Z.inputSource);if(et===-1)return;let Tt=S[et];Tt!==void 0&&(Tt.update(Z.inputSource,Z.frame,l||o),Tt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<S.length;Z++){let et=w[Z];et!==null&&(w[Z]=null,S[Z].disconnect(et))}F=null,V=null,g.reset();for(let Z in u)delete u[Z];t.setRenderTarget(x),d=null,p=null,f=null,s=null,M=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ft=null,Rt=null;_.depth&&(Rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?Zr:Ir,Ft=_.stencil?Yr:_s);let he={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(he),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new xi(p.textureWidth,p.textureHeight,{format:Un,type:oi,depthTexture:new ta(p.textureWidth,p.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new xi(d.framebufferWidth,d.framebufferHeight,{format:Un,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Z){for(let et=0;et<Z.removed.length;et++){let Tt=Z.removed[et],Ft=w.indexOf(Tt);Ft>=0&&(w[Ft]=null,S[Ft].disconnect(Tt))}for(let et=0;et<Z.added.length;et++){let Tt=Z.added[et],Ft=w.indexOf(Tt);if(Ft===-1){for(let he=0;he<S.length;he++)if(he>=w.length){w.push(Tt),Ft=he;break}else if(w[he]===null){w[he]=Tt,Ft=he;break}if(Ft===-1)break}let Rt=S[Ft];Rt&&Rt.connect(Tt)}}let B=new L,st=new L;function dt(Z,et,Tt){B.setFromMatrixPosition(et.matrixWorld),st.setFromMatrixPosition(Tt.matrixWorld);let Ft=B.distanceTo(st),Rt=et.projectionMatrix.elements,he=Tt.projectionMatrix.elements,Ce=Rt[14]/(Rt[10]-1),D=Rt[14]/(Rt[10]+1),it=(Rt[9]+1)/Rt[5],Q=(Rt[9]-1)/Rt[5],K=(Rt[8]-1)/Rt[0],J=(he[8]+1)/he[0],mt=Ce*K,ot=Ce*J,gt=Ft/(-K+J),jt=gt*-K;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(jt),Z.translateZ(gt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Rt[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Kt=Ce+gt,I=D+gt,E=mt-jt,G=ot+(Ft-jt),q=it*D/I*Kt,nt=Q*D/I*Kt;Z.projectionMatrix.makePerspective(E,G,q,nt,Kt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ft(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let et=Z.near,Tt=Z.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),U.near=b.near=v.near=et,U.far=b.far=v.far=Tt,(F!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,V=U.far),U.layers.mask=Z.layers.mask|6,v.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Ft=Z.parent,Rt=U.cameras;ft(U,Ft);for(let he=0;he<Rt.length;he++)ft(Rt[he],Ft);Rt.length===2?dt(U,v,b):U.projectionMatrix.copy(v.projectionMatrix),Ot(Z,U,Ft)};function Ot(Z,et,Tt){Tt===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(Tt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(Z){c=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Z){return u[Z]};let se=null;function Jt(Z,et){if(h=et.getViewerPose(l||o),y=et,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ft=!1;Tt.length!==U.cameras.length&&(U.cameras.length=0,Ft=!0);for(let D=0;D<Tt.length;D++){let it=Tt[D],Q=null;if(d!==null)Q=d.getViewport(it);else{let J=f.getViewSubImage(p,it);Q=J.viewport,D===0&&(t.setRenderTargetTextures(M,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(M))}let K=R[D];K===void 0&&(K=new on,K.layers.enable(D),K.viewport=new Se,R[D]=K),K.matrix.fromArray(it.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(it.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(U.matrix.copy(K.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ft===!0&&U.cameras.push(K)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let D=f.getDepthInformation(Tt[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Rt&&Rt.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let D=0;D<Tt.length;D++){let it=Tt[D].camera;if(it){let Q=u[it];Q||(Q=new ea,u[it]=Q);let K=f.getCameraImage(it);Q.sourceTexture=K}}}}for(let Tt=0;Tt<S.length;Tt++){let Ft=w[Tt],Rt=S[Tt];Ft!==null&&Rt!==void 0&&Rt.update(Ft,et,l||o)}se&&se(Z,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),y=null}let Wt=new mm;Wt.setAnimationLoop(Jt),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}},Js=new ei,n2=new ae;function i2(n,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,ff(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,_,x,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),p(g,u),u.isMeshPhysicalMaterial&&d(g,u,M)):u.isMeshMatcapMaterial?(r(g,u),y(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),m(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,_,x):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===an&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===an&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let _=t.get(u),x=_.envMap,M=_.envMapRotation;x&&(g.envMap.value=x,Js.copy(M),Js.x*=-1,Js.y*=-1,Js.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),g.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(Js)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,_,x){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*_,g.scale.value=x*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,_){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===an&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let _=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let M=x.program;i.uniformBlockBinding(_,M)}function l(_,x){let M=s[_.id];M===void 0&&(y(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",g));let S=x.program;i.updateUBOMapping(_,S);let w=t.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function h(_){let x=f();_.__bindingPointIndex=x;let M=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let x=s[_.id],M=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,T=M.length;w<T;w++){let A=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,b=A.length;v<b;v++){let R=A[v];if(d(R,w,v,S)===!0){let U=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],V=0;for(let k=0;k<F.length;k++){let H=F[k],j=m(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,U+V,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,M,S){let w=_.value,T=x+"_"+M;if(S[T]===void 0)return typeof w=="number"||typeof w=="boolean"?S[T]=w:S[T]=w.clone(),!0;{let A=S[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return S[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function y(_){let x=_.uniforms,M=0,S=16;for(let T=0,A=x.length;T<A;T++){let v=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,R=v.length;b<R;b++){let U=v[b],F=Array.isArray(U.value)?U.value:[U.value];for(let V=0,k=F.length;V<k;V++){let H=F[V],j=m(H),B=M%S,st=B%j.boundary,dt=B+st;M+=st,dt!==0&&S-dt<j.storage&&(M+=S-dt),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=j.storage}}}let w=M%S;return w>0&&(M+=S-w),_.__size=M,_.__cache={},this}function m(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var ih=class{constructor(t={}){let{canvas:e=F0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let y=new Uint32Array(4),m=new Int32Array(4),g=null,u=null,_=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,S=!1;this._outputColorSpace=He;let w=0,T=0,A=null,v=-1,b=null,R=new Se,U=new Se,F=null,V=new rt(0),k=0,H=e.width,j=e.height,B=1,st=null,dt=null,ft=new Se(0,0,H,j),Ot=new Se(0,0,H,j),se=!1,Jt=new zr,Wt=!1,Z=!1,et=new ae,Tt=new L,Ft=new Se,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Ce(){return A===null?B:1}let D=i;function it(C,O){return e.getContext(C,O)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){let O="webgl2";if(D=it(O,C),D===null)throw it(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,K,J,mt,ot,gt,jt,Kt,I,E,G,q,nt,Y,Dt,pt,It,Pt,lt,St,qt,Nt,vt,ne;function N(){Q=new bv(D),Q.init(),Nt=new Qb(D,Q),K=new mv(D,Q,t,Nt),J=new Kb(D,Q),K.reversedDepthBuffer&&p&&J.buffers.depth.setReversed(!0),mt=new Tv(D),ot=new Ob,gt=new jb(D,Q,J,ot,K,Nt,mt),jt=new xv(M),Kt=new vv(M),I=new Py(D),vt=new dv(D,I),E=new Sv(D,I,mt,vt),G=new Av(D,E,I,mt),lt=new Ev(D,K,gt),pt=new gv(ot),q=new Bb(M,jt,Kt,Q,K,vt,pt),nt=new i2(M,ot),Y=new kb,Dt=new qb(Q),Pt=new fv(M,jt,Kt,J,G,d,c),It=new $b(M,G,K),ne=new s2(D,mt,K,J),St=new pv(D,Q,mt),qt=new wv(D,Q,mt),mt.programs=q.programs,M.capabilities=K,M.extensions=Q,M.properties=ot,M.renderLists=Y,M.shadowMap=It,M.state=J,M.info=mt}N();let ut=new If(M,D);this.xr=ut,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(H,j,!1))},this.getSize=function(C){return C.set(H,j)},this.setSize=function(C,O,W=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,j=O,e.width=Math.floor(C*B),e.height=Math.floor(O*B),W===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(H*B,j*B).floor()},this.setDrawingBufferSize=function(C,O,W){H=C,j=O,B=W,e.width=Math.floor(C*W),e.height=Math.floor(O*W),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ft)},this.setViewport=function(C,O,W,X){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,O,W,X),J.viewport(R.copy(ft).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(Ot)},this.setScissor=function(C,O,W,X){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,O,W,X),J.scissor(U.copy(Ot).multiplyScalar(B).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){J.setScissorTest(se=C)},this.setOpaqueSort=function(C){st=C},this.setTransparentSort=function(C){dt=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,W=!0){let X=0;if(C){let z=!1;if(A!==null){let ht=A.texture.format;z=ht===Tc||ht===wc||ht===Sc}if(z){let ht=A.texture.type,bt=ht===oi||ht===_s||ht===Xr||ht===Yr||ht===Mc||ht===vc,Ct=Pt.getClearColor(),Et=Pt.getClearAlpha(),Xt=Ct.r,Yt=Ct.g,zt=Ct.b;bt?(y[0]=Xt,y[1]=Yt,y[2]=zt,y[3]=Et,D.clearBufferuiv(D.COLOR,0,y)):(m[0]=Xt,m[1]=Yt,m[2]=zt,m[3]=Et,D.clearBufferiv(D.COLOR,0,m))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Pt.dispose(),Y.dispose(),Dt.dispose(),ot.dispose(),jt.dispose(),Kt.dispose(),G.dispose(),vt.dispose(),ne.dispose(),q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",mi),ut.removeEventListener("sessionend",Zd),As.stop()};function xt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=mt.autoReset,O=It.enabled,W=It.autoUpdate,X=It.needsUpdate,z=It.type;N(),mt.autoReset=C,It.enabled=O,It.autoUpdate=W,It.needsUpdate=X,It.type=z}function ct(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let O=C.target;O.removeEventListener("dispose",tt),Lt(O)}function Lt(C){Qt(C),ot.remove(C)}function Qt(C){let O=ot.get(C).programs;O!==void 0&&(O.forEach(function(W){q.releaseProgram(W)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,W,X,z,ht){O===null&&(O=Rt);let bt=z.isMesh&&z.matrixWorld.determinant()<0,Ct=Zx(C,O,W,X,z);J.setMaterial(X,bt);let Et=W.index,Xt=1;if(X.wireframe===!0){if(Et=E.getWireframeAttribute(W),Et===void 0)return;Xt=2}let Yt=W.drawRange,zt=W.attributes.position,ue=Yt.start*Xt,be=(Yt.start+Yt.count)*Xt;ht!==null&&(ue=Math.max(ue,ht.start*Xt),be=Math.min(be,(ht.start+ht.count)*Xt)),Et!==null?(ue=Math.max(ue,0),be=Math.min(be,Et.count)):zt!=null&&(ue=Math.max(ue,0),be=Math.min(be,zt.count));let Ve=be-ue;if(Ve<0||Ve===1/0)return;vt.setup(z,X,Ct,W,Et);let Ue,Ee=St;if(Et!==null&&(Ue=I.get(Et),Ee=qt,Ee.setIndex(Ue)),z.isMesh)X.wireframe===!0?(J.setLineWidth(X.wireframeLinewidth*Ce()),Ee.setMode(D.LINES)):Ee.setMode(D.TRIANGLES);else if(z.isLine){let Vt=X.linewidth;Vt===void 0&&(Vt=1),J.setLineWidth(Vt*Ce()),z.isLineSegments?Ee.setMode(D.LINES):z.isLineLoop?Ee.setMode(D.LINE_LOOP):Ee.setMode(D.LINE_STRIP)}else z.isPoints?Ee.setMode(D.POINTS):z.isSprite&&Ee.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Ee.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Vt=z._multiDrawStarts,Oe=z._multiDrawCounts,xe=z._multiDrawCount,Cn=Et?I.get(Et).bytesPerElement:1,ur=ot.get(X).currentProgram.getUniforms();for(let Rn=0;Rn<xe;Rn++)ur.setValue(D,"_gl_DrawID",Rn),Ee.render(Vt[Rn]/Cn,Oe[Rn])}else if(z.isInstancedMesh)Ee.renderInstances(ue,Ve,z.count);else if(W.isInstancedBufferGeometry){let Vt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Oe=Math.min(W.instanceCount,Vt);Ee.renderInstances(ue,Ve,Oe)}else Ee.render(ue,Ve)};function Re(C,O,W){C.transparent===!0&&C.side===Pe&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,Qa(C,O,W),C.side=ki,C.needsUpdate=!0,Qa(C,O,W),C.side=Pe):Qa(C,O,W)}this.compile=function(C,O,W=null){W===null&&(W=C),u=Dt.get(W),u.init(O),x.push(u),W.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),C!==W&&C.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights();let X=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){let Ct=ht[bt];Re(Ct,W,z),X.add(Ct)}else Re(ht,W,z),X.add(ht)}),u=x.pop(),X},this.compileAsync=function(C,O,W=null){let X=this.compile(C,O,W);return new Promise(z=>{function ht(){if(X.forEach(function(bt){ot.get(bt).currentProgram.isReady()&&X.delete(bt)}),X.size===0){z(C);return}setTimeout(ht,10)}Q.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ye=null;function Li(C){ye&&ye(C)}function mi(){As.stop()}function Zd(){As.start()}let As=new mm;As.setAnimationLoop(Li),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(C){ye=C,ut.setAnimationLoop(C),C===null?As.stop():As.start()},ut.addEventListener("sessionstart",mi),ut.addEventListener("sessionend",Zd),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(O),O=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,O,A),u=Dt.get(C,x.length),u.init(O),x.push(u),et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Jt.setFromProjectionMatrix(et,Kn,O.reversedDepth),Z=this.localClippingEnabled,Wt=pt.init(this.clippingPlanes,Z),g=Y.get(C,_.length),g.init(),_.push(g),ut.enabled===!0&&ut.isPresenting===!0){let ht=M.xr.getDepthSensingMesh();ht!==null&&Qh(ht,O,-1/0,M.sortObjects)}Qh(C,O,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(st,dt),he=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,he&&Pt.addToRenderList(g,C),this.info.render.frame++,Wt===!0&&pt.beginShadows();let W=u.state.shadowsArray;It.render(W,C,O),Wt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,z=g.transmissive;if(u.setupLights(),O.isArrayCamera){let ht=O.cameras;if(z.length>0)for(let bt=0,Ct=ht.length;bt<Ct;bt++){let Et=ht[bt];Jd(X,z,C,Et)}he&&Pt.render(C);for(let bt=0,Ct=ht.length;bt<Ct;bt++){let Et=ht[bt];$d(g,C,Et,Et.viewport)}}else z.length>0&&Jd(X,z,C,O),he&&Pt.render(C),$d(g,C,O);A!==null&&T===0&&(gt.updateMultisampleRenderTarget(A),gt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(M,C,O),vt.resetDefaultState(),v=-1,b=null,x.pop(),x.length>0?(u=x[x.length-1],Wt===!0&&pt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Qh(C,O,W,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Jt.intersectsSprite(C)){X&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(et);let bt=G.update(C),Ct=C.material;Ct.visible&&g.push(C,bt,Ct,W,Ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Jt.intersectsObject(C))){let bt=G.update(C),Ct=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ft.copy(bt.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(et)),Array.isArray(Ct)){let Et=bt.groups;for(let Xt=0,Yt=Et.length;Xt<Yt;Xt++){let zt=Et[Xt],ue=Ct[zt.materialIndex];ue&&ue.visible&&g.push(C,bt,ue,W,Ft.z,zt)}}else Ct.visible&&g.push(C,bt,Ct,W,Ft.z,null)}}let ht=C.children;for(let bt=0,Ct=ht.length;bt<Ct;bt++)Qh(ht[bt],O,W,X)}function $d(C,O,W,X){let z=C.opaque,ht=C.transmissive,bt=C.transparent;u.setupLightsView(W),Wt===!0&&pt.setGlobalState(M.clippingPlanes,W),X&&J.viewport(R.copy(X)),z.length>0&&ja(z,O,W),ht.length>0&&ja(ht,O,W),bt.length>0&&ja(bt,O,W),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Jd(C,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new xi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?qr:oi,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let ht=u.state.transmissionRenderTarget[X.id],bt=X.viewport||R;ht.setSize(bt.z*M.transmissionResolutionScale,bt.w*M.transmissionResolutionScale);let Ct=M.getRenderTarget(),Et=M.getActiveCubeFace(),Xt=M.getActiveMipmapLevel();M.setRenderTarget(ht),M.getClearColor(V),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),he&&Pt.render(W);let Yt=M.toneMapping;M.toneMapping=ri;let zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),Wt===!0&&pt.setGlobalState(M.clippingPlanes,X),ja(C,W,X),gt.updateMultisampleRenderTarget(ht),gt.updateRenderTargetMipmap(ht),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let be=0,Ve=O.length;be<Ve;be++){let Ue=O[be],Ee=Ue.object,Vt=Ue.geometry,Oe=Ue.material,xe=Ue.group;if(Oe.side===Pe&&Ee.layers.test(X.layers)){let Cn=Oe.side;Oe.side=an,Oe.needsUpdate=!0,Kd(Ee,W,X,Vt,Oe,xe),Oe.side=Cn,Oe.needsUpdate=!0,ue=!0}}ue===!0&&(gt.updateMultisampleRenderTarget(ht),gt.updateRenderTargetMipmap(ht))}M.setRenderTarget(Ct,Et,Xt),M.setClearColor(V,k),zt!==void 0&&(X.viewport=zt),M.toneMapping=Yt}function ja(C,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ht=C.length;z<ht;z++){let bt=C[z],Ct=bt.object,Et=bt.geometry,Xt=bt.group,Yt=bt.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),Ct.layers.test(W.layers)&&Kd(Ct,O,W,Et,Yt,Xt)}}function Kd(C,O,W,X,z,ht){C.onBeforeRender(M,O,W,X,z,ht),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(M,O,W,X,C,ht),z.transparent===!0&&z.side===Pe&&z.forceSinglePass===!1?(z.side=an,z.needsUpdate=!0,M.renderBufferDirect(W,O,X,z,C,ht),z.side=ki,z.needsUpdate=!0,M.renderBufferDirect(W,O,X,z,C,ht),z.side=Pe):M.renderBufferDirect(W,O,X,z,C,ht),C.onAfterRender(M,O,W,X,z,ht)}function Qa(C,O,W){O.isScene!==!0&&(O=Rt);let X=ot.get(C),z=u.state.lights,ht=u.state.shadowsArray,bt=z.state.version,Ct=q.getParameters(C,z.state,ht,O,W),Et=q.getProgramCacheKey(Ct),Xt=X.programs;X.environment=C.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(C.isMeshStandardMaterial?Kt:jt).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",tt),Xt=new Map,X.programs=Xt);let Yt=Xt.get(Et);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===bt)return Qd(C,Ct),Yt}else Ct.uniforms=q.getUniforms(C),C.onBeforeCompile(Ct,M),Yt=q.acquireProgram(Ct,Et),Xt.set(Et,Yt),X.uniforms=Ct.uniforms;let zt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=pt.uniform),Qd(C,Ct),X.needsLights=Jx(C),X.lightsStateVersion=bt,X.needsLights&&(zt.ambientLightColor.value=z.state.ambient,zt.lightProbe.value=z.state.probe,zt.directionalLights.value=z.state.directional,zt.directionalLightShadows.value=z.state.directionalShadow,zt.spotLights.value=z.state.spot,zt.spotLightShadows.value=z.state.spotShadow,zt.rectAreaLights.value=z.state.rectArea,zt.ltc_1.value=z.state.rectAreaLTC1,zt.ltc_2.value=z.state.rectAreaLTC2,zt.pointLights.value=z.state.point,zt.pointLightShadows.value=z.state.pointShadow,zt.hemisphereLights.value=z.state.hemi,zt.directionalShadowMap.value=z.state.directionalShadowMap,zt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,zt.spotShadowMap.value=z.state.spotShadowMap,zt.spotLightMatrix.value=z.state.spotLightMatrix,zt.spotLightMap.value=z.state.spotLightMap,zt.pointShadowMap.value=z.state.pointShadowMap,zt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function jd(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=jr.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Qd(C,O){let W=ot.get(C);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Zx(C,O,W,X,z){O.isScene!==!0&&(O=Rt),gt.resetTextureUnits();let ht=O.fog,bt=X.isMeshStandardMaterial?O.environment:null,Ct=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:zs,Et=(X.isMeshStandardMaterial?Kt:jt).get(X.envMap||bt),Xt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!W.morphAttributes.position,ue=!!W.morphAttributes.normal,be=!!W.morphAttributes.color,Ve=ri;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ve=M.toneMapping);let Ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=Ue!==void 0?Ue.length:0,Vt=ot.get(X),Oe=u.state.lights;if(Wt===!0&&(Z===!0||C!==b)){let dn=C===b&&X.id===v;pt.setState(X,C,dn)}let xe=!1;X.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Oe.state.version||Vt.outputColorSpace!==Ct||z.isBatchedMesh&&Vt.batching===!1||!z.isBatchedMesh&&Vt.batching===!0||z.isBatchedMesh&&Vt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Vt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Vt.instancing===!1||!z.isInstancedMesh&&Vt.instancing===!0||z.isSkinnedMesh&&Vt.skinning===!1||!z.isSkinnedMesh&&Vt.skinning===!0||z.isInstancedMesh&&Vt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Vt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Vt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Vt.instancingMorph===!1&&z.morphTexture!==null||Vt.envMap!==Et||X.fog===!0&&Vt.fog!==ht||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==pt.numPlanes||Vt.numIntersection!==pt.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==Yt||Vt.morphTargets!==zt||Vt.morphNormals!==ue||Vt.morphColors!==be||Vt.toneMapping!==Ve||Vt.morphTargetsCount!==Ee)&&(xe=!0):(xe=!0,Vt.__version=X.version);let Cn=Vt.currentProgram;xe===!0&&(Cn=Qa(X,O,z));let ur=!1,Rn=!1,So=!1,ze=Cn.getUniforms(),Fn=Vt.uniforms;if(J.useProgram(Cn.program)&&(ur=!0,Rn=!0,So=!0),X.id!==v&&(v=X.id,Rn=!0),ur||b!==C){J.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ze.setValue(D,"projectionMatrix",C.projectionMatrix),ze.setValue(D,"viewMatrix",C.matrixWorldInverse);let Mn=ze.map.cameraPosition;Mn!==void 0&&Mn.setValue(D,Tt.setFromMatrixPosition(C.matrixWorld)),K.logarithmicDepthBuffer&&ze.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ze.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Rn=!0,So=!0)}if(z.isSkinnedMesh){ze.setOptional(D,z,"bindMatrix"),ze.setOptional(D,z,"bindMatrixInverse");let dn=z.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ze.setValue(D,"boneTexture",dn.boneTexture,gt))}z.isBatchedMesh&&(ze.setOptional(D,z,"batchingTexture"),ze.setValue(D,"batchingTexture",z._matricesTexture,gt),ze.setOptional(D,z,"batchingIdTexture"),ze.setValue(D,"batchingIdTexture",z._indirectTexture,gt),ze.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ze.setValue(D,"batchingColorTexture",z._colorsTexture,gt));let Bn=W.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&lt.update(z,W,Cn),(Rn||Vt.receiveShadow!==z.receiveShadow)&&(Vt.receiveShadow=z.receiveShadow,ze.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Fn.envMap.value=Et,Fn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Fn.envMapIntensity.value=O.environmentIntensity),Rn&&(ze.setValue(D,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&$x(Fn,So),ht&&X.fog===!0&&nt.refreshFogUniforms(Fn,ht),nt.refreshMaterialUniforms(Fn,X,B,j,u.state.transmissionRenderTarget[C.id]),jr.upload(D,jd(Vt),Fn,gt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(jr.upload(D,jd(Vt),Fn,gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ze.setValue(D,"center",z.center),ze.setValue(D,"modelViewMatrix",z.modelViewMatrix),ze.setValue(D,"normalMatrix",z.normalMatrix),ze.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let dn=X.uniformsGroups;for(let Mn=0,tu=dn.length;Mn<tu;Mn++){let Cs=dn[Mn];ne.update(Cs,Cn),ne.bind(Cs,Cn)}}return Cn}function $x(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Jx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,O,W){let X=ot.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ot.get(C.texture).__webglTexture=O,ot.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let W=ot.get(C);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let Kx=D.createFramebuffer();this.setRenderTarget=function(C,O=0,W=0){A=C,w=O,T=W;let X=!0,z=null,ht=!1,bt=!1;if(C){let Et=ot.get(C);if(Et.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)gt.setupRenderTarget(C);else if(Et.__hasExternalTextures)gt.rebindTextures(C,ot.get(C.texture).__webglTexture,ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(Et.__boundDepthTexture!==zt){if(zt!==null&&ot.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(C)}}let Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);let Yt=ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?z=Yt[O][W]:z=Yt[O],ht=!0):C.samples>0&&gt.useMultisampledRTT(C)===!1?z=ot.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[W]:z=Yt,R.copy(C.viewport),U.copy(C.scissor),F=C.scissorTest}else R.copy(ft).multiplyScalar(B).floor(),U.copy(Ot).multiplyScalar(B).floor(),F=se;if(W!==0&&(z=Kx),J.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&J.drawBuffers(C,z),J.viewport(R),J.scissor(U),J.setScissorTest(F),ht){let Et=ot.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,W)}else if(bt){let Et=O;for(let Xt=0;Xt<C.textures.length;Xt++){let Yt=ot.get(C.textures[Xt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,W,Et)}}else if(C!==null&&W!==0){let Et=ot.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(C,O,W,X,z,ht,bt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){J.bindFramebuffer(D.FRAMEBUFFER,Et);try{let Xt=C.textures[Ct],Yt=Xt.format,zt=Xt.type;if(!K.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&W>=0&&W<=C.height-z&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(O,W,X,z,Nt.convert(Yt),Nt.convert(zt),ht))}finally{let Xt=A!==null?ot.get(A).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,O,W,X,z,ht,bt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et)if(O>=0&&O<=C.width-X&&W>=0&&W<=C.height-z){J.bindFramebuffer(D.FRAMEBUFFER,Et);let Xt=C.textures[Ct],Yt=Xt.format,zt=Xt.type;if(!K.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(O,W,X,z,Nt.convert(Yt),Nt.convert(zt),0);let be=A!==null?ot.get(A).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,be);let Ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await B0(D,Ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(ue),D.deleteSync(Ve),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,W=0){let X=Math.pow(2,-W),z=Math.floor(C.image.width*X),ht=Math.floor(C.image.height*X),bt=O!==null?O.x:0,Ct=O!==null?O.y:0;gt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,bt,Ct,z,ht),J.unbindTexture()};let jx=D.createFramebuffer(),Qx=D.createFramebuffer();this.copyTextureToTexture=function(C,O,W=null,X=null,z=0,ht=null){ht===null&&(z!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=z,z=0):ht=0);let bt,Ct,Et,Xt,Yt,zt,ue,be,Ve,Ue=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(W!==null)bt=W.max.x-W.min.x,Ct=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Xt=W.min.x,Yt=W.min.y,zt=W.isBox3?W.min.z:0;else{let Bn=Math.pow(2,-z);bt=Math.floor(Ue.width*Bn),Ct=Math.floor(Ue.height*Bn),C.isDataArrayTexture?Et=Ue.depth:C.isData3DTexture?Et=Math.floor(Ue.depth*Bn):Et=1,Xt=0,Yt=0,zt=0}X!==null?(ue=X.x,be=X.y,Ve=X.z):(ue=0,be=0,Ve=0);let Ee=Nt.convert(O.format),Vt=Nt.convert(O.type),Oe;O.isData3DTexture?(gt.setTexture3D(O,0),Oe=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(gt.setTexture2DArray(O,0),Oe=D.TEXTURE_2D_ARRAY):(gt.setTexture2D(O,0),Oe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let xe=D.getParameter(D.UNPACK_ROW_LENGTH),Cn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ur=D.getParameter(D.UNPACK_SKIP_PIXELS),Rn=D.getParameter(D.UNPACK_SKIP_ROWS),So=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);let ze=C.isDataArrayTexture||C.isData3DTexture,Fn=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let Bn=ot.get(C),dn=ot.get(O),Mn=ot.get(Bn.__renderTarget),tu=ot.get(dn.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,Mn.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let Cs=0;Cs<Et;Cs++)ze&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(C).__webglTexture,z,zt+Cs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(O).__webglTexture,ht,Ve+Cs)),D.blitFramebuffer(Xt,Yt,bt,Ct,ue,be,bt,Ct,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||C.isRenderTargetTexture||ot.has(C)){let Bn=ot.get(C),dn=ot.get(O);J.bindFramebuffer(D.READ_FRAMEBUFFER,jx),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qx);for(let Mn=0;Mn<Et;Mn++)ze?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bn.__webglTexture,z,zt+Mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bn.__webglTexture,z),Fn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,ht,Ve+Mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,ht),z!==0?D.blitFramebuffer(Xt,Yt,bt,Ct,ue,be,bt,Ct,D.COLOR_BUFFER_BIT,D.NEAREST):Fn?D.copyTexSubImage3D(Oe,ht,ue,be,Ve+Mn,Xt,Yt,bt,Ct):D.copyTexSubImage2D(Oe,ht,ue,be,Xt,Yt,bt,Ct);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Fn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Oe,ht,ue,be,Ve,bt,Ct,Et,Ee,Vt,Ue.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Oe,ht,ue,be,Ve,bt,Ct,Et,Ee,Ue.data):D.texSubImage3D(Oe,ht,ue,be,Ve,bt,Ct,Et,Ee,Vt,Ue):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,ue,be,bt,Ct,Ee,Vt,Ue.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,ue,be,Ue.width,Ue.height,Ee,Ue.data):D.texSubImage2D(D.TEXTURE_2D,ht,ue,be,bt,Ct,Ee,Vt,Ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Cn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ur),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,So),ht===0&&O.generateMipmaps&&D.generateMipmap(Oe),J.unbindTexture()},this.initRenderTarget=function(C){ot.get(C).__webglFramebuffer===void 0&&gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?gt.setTextureCube(C,0):C.isData3DTexture?gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?gt.setTexture2DArray(C,0):gt.setTexture2D(C,0),J.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,J.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Sm=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],r2=18e4,wm=6e5,o2=1800,qi=n=>`last-floe/v32/${n}/`,eo=[],Ae={},no=new Map,Mm,Ca=0,Lf=0,Tm=0,Df=!1,Em=new Set,Am=()=>{},vm=()=>Em.forEach(n=>n()),Qs=()=>eo.filter(n=>n.connected),a2=()=>Mm||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=1",e.onload=n,e.onerror=()=>{Mm=null,t()},document.head.append(e)});async function Cm(){if(!eo.length){try{await a2()}catch{setTimeout(Cm,2e3);return}eo.length||(eo=Sm.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{Ae.code&&Rm(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{if(r.endsWith("/f")){let f=r.split("/")[3];if(Ae.code&&r.startsWith(qi(Ae.code))&&f!==Ae.pid&&o.length<3e3)try{Am(f,JSON.parse(o.toString()))}catch{}return}let a=Ae.code,c=r.split("/")[3];if(!a||!r.startsWith(qi(a))||c===Ae.pid)return;if(!o.length){no.delete(c)&&vm();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=no.get(c);h&&l.t<=h.t||(no.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-wm))}),vm())}),s}))}}function Rm(n){n.subscribe(qi(Ae.code)+"+/f",{qos:0}),n.subscribe(qi(Ae.code)+"+",{qos:0},t=>{!t&&!Ca&&(Ca=Date.now())}),rh([n])}function rh(n=Qs()){if(!Ae.code||!Ae.pid)return;Lf=Math.max(Lf+1,Date.now()),Tm=Date.now();let t=JSON.stringify({t:Lf,p:Ae});for(let e of n)e.publish(qi(Ae.code)+Ae.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:o2}}:{}})}function l2(){Df||(Df=!0,setTimeout(()=>{Df=!1,rh()},4))}setInterval(()=>{Ae.code&&Date.now()-Tm>2500&&rh()},1e3);var bm=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){bm=Date.now();return}Date.now()-bm>6e3?eo.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):rh()});Cm();var ai={fast(n){if(!Ae.code||!Ae.pid)return;let t=JSON.stringify(n);for(let e of Qs().slice(0,3))e.publish(qi(Ae.code)+Ae.pid+"/f",t,{qos:0})},onFast:n=>{Am=n},ready:Promise.resolve(!0),live:()=>!0,up:()=>Qs().length>0,connected:()=>Qs().length>0&&Ca>0&&Date.now()-Ca>2500,relays:()=>Qs().length,status:()=>Sm.map((n,t)=>[new URL(n).hostname,!!eo[t]?.connected]),onChange:n=>Em.add(n),publish(n){let t=Ae.code;if(t&&"code"in n&&n.code!==t)for(let e of Qs())e.publish(qi(t)+Ae.pid,"",{qos:0,retain:!0}),e.unsubscribe([qi(t)+"+",qi(t)+"+/f"]);Object.assign(Ae,n);for(let e in Ae)Ae[e]===null&&delete Ae[e];Ae.code!==t?(no.clear(),Ca=0,Ae.code&&Qs().forEach(Rm)):Ae.code&&l2()},age:n=>{let t=no.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...no.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?wm:r2)).map(t=>t.p)}};var li=(()=>{try{return localStorage.getItem("lf-look")!=="classic"}catch{return!0}})(),Uf=(n,t,e)=>({x:n,y:t,z:e}),oh={value:Uf(.2,.2,.2)},Pm={value:Uf(.16,.31,.62)},Lm={value:Uf(.24,.29,.36)},Im={day:{i:3.6,s:[.16,.31,.62],l:[.24,.29,.36]},dusk:{i:3.8,s:[.29,.25,.52],l:[.27,.26,.3]},night:{i:1.5,s:[.12,.2,.41],l:[.22,.27,.37]}};function Dm(n,t,e){let i=Im[n]||Im.day,s=.205*Math.min(2.2,(Math.max(.2,t)/3.6)**-.4),r=Math.max(.2,e)**.8;oh.value.x=oh.value.y=oh.value.z=s,["x","y","z"].forEach((o,a)=>{Pm.value[o]=i.s[a]*r,Lm.value[o]=i.l[a]*r})}if(li){let n=ee;for(let t of["physical","standard"])Object.assign(Hn[t].uniforms,{uLkK:oh,uLkS:Pm,uLkL:Lm});n.lights_pars_begin=`uniform vec3 uLkK, uLkS, uLkL;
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
#endif`}var Nf=n=>(li&&(n.defines={...n.defines,LKSOFT:""}),n),Ff={value:new $(400,800)},ah=new we({color:"#0d2c49",side:an});ah.toneMapped=!1;ah.onBeforeCompile=n=>{n.uniforms.uPx=Ff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ink; uniform vec2 uPx;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec3 iN = ink;
      #ifdef USE_INSTANCING
      iN = mat3(instanceMatrix) * iN;
      #endif
      vec2 iD = (projectionMatrix * vec4(normalMatrix * iN, 0.)).xy; float iL = length(iD);
      if (iL > 1e-6) gl_Position.xy += iD / iL * 2. / uPx * clamp(20. / gl_Position.w, .55, 1.7) * gl_Position.w;`)};function Um(n){if(n.attributes.ink)return!0;let t=n.attributes.position,e=n.attributes.normal;if(!t||!e||t.count>24e3)return!1;let i=new Map,s=new Array(t.count);for(let o=0;o<t.count;o++){let a=Math.round(t.getX(o)*500)+","+Math.round(t.getY(o)*500)+","+Math.round(t.getZ(o)*500),c=i.get(a);c||i.set(a,c=[0,0,0]),c[0]+=e.getX(o),c[1]+=e.getY(o),c[2]+=e.getZ(o),s[o]=c}let r=new Float32Array(t.count*3);for(let o=0;o<t.count;o++){let[a,c,l]=s[o],h=Math.hypot(a,c,l);h>.01?r.set([a/h,c/h,l/h],o*3):r.set([e.getX(o),e.getY(o),e.getZ(o)],o*3)}return n.setAttribute("ink",new de(r,3)),!0}var c2=[],h2=!0;function Nm(n){h2=n;for(let t of c2)t.visible=n}var Ra=[],lh=[],Bf={},Of=40,u2=["day","dusk","night","ice_c","p_beach","p_harbour","p_peaks","p_storm"],f2=n=>li&&u2.includes(n)?n+"2":n,d2=["ice_n","ice_c","ice_d","skin_n"],p2=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches,Fm=n=>"tex/"+f2(n)+(p2&&d2.includes(n)?"_s":"")+".webp?v="+Of;function zf(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=Fm(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=Fm(n)})}function ci(n,t){if(Bf[n])return Bf[n];let e=Bf[n]=new je;return e.wrapS=e.wrapT=fs,e.anisotropy=8,t&&(e.colorSpace=He),lh.push(e),Ra.push(zf(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}var vi=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c","#ff78bd","#2fcfe6","#92dc34","#f3f6f8","#2c323c","#8a5a34","#2f3fa8","#8f1f3e","#0c8a84","#ff9384","#b7a6ff","#cbb189"];var io=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}];var kf=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["trapper","Trapper hat",2],["phones","Headphones",3],["cone","Road cone",3],["chef","Chef hat",4],["top","Top hat",5],["frog","Frog beanie",5],["pan","Sunny side up",6],["duck","Rubber duck",6],["cowboy","Cowboy hat",7],["viking","Viking",8],["freeze","Brain freeze",8],["antlers","Party antlers",9],["pirate","Pirate",10],["igloo","Igloo",11],["crown","Crown",12],["cake","Birthday cake",13],["wizard","Wizard",14],["octo","Octopus",15],["cactus","Cactus",16],["shark","Shark bite",18],["knight","Knight",19],["halo","Halo",22],["space","Space helmet",26],["ufo","Tiny saucer",30]],Gf=[["solid","Classic scarf",0],["stripe","Team scarf",1],["bowtie","Bow tie",2],["dots","Bandana",3],["fair","Nordic cowl",5],["check","Plaid snood",6],["lei","Flower lei",8],["zig","Poncho",9],["leo","Leopard stole",11],["candy","Candy canes",13],["race","Racing scarf",17],["medal","Golden herring",20]],Vf=[["none","Nothing",0],["shades","Sunglasses",2],["carrot","Carrot nose",3],["tache","Moustache",5],["goggles","Ski goggles",8],["monocle","Monocle",14]],Hf=[["none","Nothing",0],["pack","Backpack",4],["surf","Surfboard",6],["cape","Cape",7],["balloons","Balloons",9],["tube","Pool ring",9],["shell","Turtle shell",11],["guitar","Electric guitar",12],["key","Wind-up key",14],["jet","Jetpack",16],["sushi","Salmon nigiri",18],["fish","Giant fish",20],["wings","Wings",25],["chick","Baby on board",28]];var tA={map:[0,io.length-1],maps:[0,(1<<io.length)-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],mtn:[0,4],cup:[1,8],len:[0,2],minis:[1,131071],pn:[3,12],prac:[0,2],game:[0,4],free:[0,1],chat:[0,2],swear:[0,1],pick:[0,2],go:[0,2],rot:[0,1],lvl:[0,2],bm:[0,4],bhp:[0,1],cam:[0,3],bpr:[0,1],bmap:[0,3]},ch={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7};var Wf=n=>n&&n.x==="shades"?{...n,x:"none",e:n.e&&n.e!=="none"?n.e:"shades"}:n;function Je(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new pe,l=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let y=0;y<d.count;++y)f.push(d.getX(y)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Bm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][p]);let y=Bm(d);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(y)}}return c}function Bm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new de(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let p=0,d=h.count;p<d;p++)for(let y=0;y<e;y++){let m=h.getComponent(p,y);a.setComponent(p+f,y,m)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Om(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let _=0,x=a.length;_<x;_++){let M=a[_],S=n.attributes[M];c[M]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);let w=n.morphAttributes[M];w&&(l[M]||(l[M]=[]),w.forEach((T,A)=>{let v=new T.array.constructor(T.count*T.itemSize);l[M][A]=new T.constructor(v,T.itemSize,T.normalized)}))}let d=t*.5,y=Math.log10(1/t),m=Math.pow(10,y),g=d*m;for(let _=0;_<r;_++){let x=i?i.getX(_):_,M="";for(let S=0,w=a.length;S<w;S++){let T=a[S],A=n.getAttribute(T),v=A.itemSize;for(let b=0;b<v;b++)M+=`${~~(A[f[b]](x)*m+g)},`}if(M in e)h.push(e[M]);else{for(let S=0,w=a.length;S<w;S++){let T=a[S],A=n.getAttribute(T),v=n.morphAttributes[T],b=A.itemSize,R=c[T],U=l[T];for(let F=0;F<b;F++){let V=f[F],k=p[F];if(R[k](o,A[V](x)),v)for(let H=0,j=v.length;H<j;H++)U[H][k](o,v[H][V](x))}}e[M]=o,h.push(o),o++}}let u=n.clone();for(let _ in n.attributes){let x=c[_];if(u.setAttribute(_,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),_ in l)for(let M=0;M<l[_].length;M++){let S=l[_][M];u.morphAttributes[_][M]=new S.constructor(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)}}return u.setIndex(h),u}var Ia=new L;function Wn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ia.copy(t),Ia[i]=0,Ia.normalize();let l=.5*o/(o+a),h=1-Ia.angleTo(n)/c;return Math.sign(Ia[e])===1?h*l:a/(o+a)+l+l*(1-h)}var un=class n extends We{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,y=f.length/6,m=new L,g=.5/o;for(let u=0,_=0;u<f.length;u+=3,_+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/y)){case 0:m.set(1,0,0),d[_+0]=Wn(m,l,"z","y",r,i),d[_+1]=1-Wn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[_+0]=1-Wn(m,l,"z","y",r,i),d[_+1]=1-Wn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[_+0]=1-Wn(m,l,"x","z",r,t),d[_+1]=Wn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[_+0]=1-Wn(m,l,"x","z",r,t),d[_+1]=1-Wn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[_+0]=1-Wn(m,l,"x","y",r,t),d[_+1]=1-Wn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[_+0]=Wn(m,l,"x","y",r,t),d[_+1]=1-Wn(m,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var mA=1/120;function hh(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}if(n==="waist")return 1+.2*(e*e-t*t);if(n==="rink"){let i=t*t/.64,s=e*e/1.44;return 1/Math.sqrt(Math.sqrt(i*i+s*s))}if(n==="claw"){let i=e*e-t*t,s=2*t*e;return 1.02+.06*(i*i-s*s)+.16*i*s+.05*i}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function m2(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*hh(n.shape,e/s,i/s)&&s>n.hole}var zm=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>m2(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);var bi={near:!0,mirror:!0,ink:!0},Yf=new Set,uh=new Map,Xf=null,Gm=n=>{Xf=n};function Pa(n,t,e={}){let i=new Ge;return i.geo=n,i.mat=t,i.o=e,i}var fh=n=>(Yf.add(n),n),Zf=n=>Yf.delete(n),qf=new Map,Vm=.76;function Hm(n){Vm=n;for(let t of qf.values())t.color.copy(t.src.color).multiplyScalar(n)}function g2(n){let t=qf.get(n);return t||(t=new we({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),t.src=n,t.color.copy(n.color).multiplyScalar(Vm),qf.set(n,t)),t}function km(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=uh.get(s);return r||(r=new yi(n,i?g2(t):t,64),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(lf),r.castShadow=!i&&!!e.cast,r.take=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),Xf.add(r),li&&!i&&e.cast&&!t.transparent&&e.ink!==!1&&Um(n)&&(r.ink=new yi(n,ah,1),r.ink.instanceMatrix=r.instanceMatrix,r.ink.count=0,r.ink.frustumCulled=!1,r.ink.renderOrder=r.renderOrder,Xf.add(r.ink)),uh.set(s,r),r)}function Wm(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?bi.near?n.geo.hi:n.geo.lo:n.geo,i=km(e,n.mat,n.o,!1);if(i.count<64&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=km(e,n.mat,n.o,!0);s.count<64&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)Wm(e,t)}}function $f(){for(let n of uh.values())n.count=0;for(let n of Yf)n.visible&&(n.updateMatrixWorld(!0),Wm(n,bi.mirror&&n.mirror!==!1&&!n.off&&n.position.y>-.05));for(let n of uh.values())n.visible=n.count>0,n.receiveShadow=n.take&&bi.near,n.count&&(n.instanceMatrix.needsUpdate=!0),n.ink&&(n.ink.count=n.count,n.ink.visible=n.visible&&bi.ink)}var sd={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},x2={day:1,dusk:1,night:1.5};li&&Object.assign(sd,{day:{sun:[-.5,.62,.5],c:"#fff3dc",i:3.7,env:1,lit:.95,amb:"#e6f4ff",water:"#0a5b8f",shelf:"#38d0e6"},dusk:{sun:[-.85,.46,.38],c:"#ffd49c",i:4.6,env:1,lit:.8,amb:"#ffd0ae",water:"#41539a",shelf:"#7ab4cc"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.4,amb:"#8fbcf5",water:"#0a3558",shelf:"#2cc0b8"}});var Xm=20;var tg=document.getElementById("view"),ir=matchMedia("(pointer:coarse)").matches,eg=new ih({canvas:tg,antialias:!0,powerPreference:"high-performance"}),qe=eg;qe.toneMapping=li?ri:gc;qe.toneMappingExposure=.95;qe.shadowMap.enabled=!0;qe.shadowMap.type=Ma;qe.shadowMap.autoUpdate=!1;var Te=new $o,le=new oe;Te.add(le);Gm(le);var Xe=new on(50,1,.3,900);Te.fog=new Zo("#dfeaf1",1e5,2e5);var en=new ya;en.castShadow=!0;en.shadow.mapSize.set(ir?1024:2048,ir?1024:2048);en.shadow.bias=-4e-4;en.shadow.normalBias=.03;en.shadow.radius=3;Object.assign(en.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Te.add(en,en.target);var ng=ci("ice_c",1),y2=ci("ice_d"),sr=ci("ice_n"),_2=ci("water_n"),ig=new $t({map:ng,roughnessMap:y2,normalMap:sr,normalScale:new $(.7,.7),roughness:1,transparent:!0}),xh=document.createElement("canvas");xh.width=xh.height=512;var Na=xh.getContext("2d");Na.fillStyle="#000";Na.fillRect(0,0,512,512);Na.lineCap="round";var wh=new Gn(xh);wh.generateMipmaps=!1;wh.minFilter=mn;var M2=0,td=!1;function v2(){Na.fillStyle="#000",Na.fillRect(0,0,512,512),td=!0}ig.onBeforeCompile=n=>{n.uniforms.uTrk={value:wh},n.uniforms.uAmb=Ze.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var sg=new we({map:ng}),b2=new rt("#4c8ea0"),S2=new $t({vertexColors:!0,normalMap:sr,normalScale:new $(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:Pe}),yh=new $t({color:"#a9dbe8",normalMap:sr,normalScale:new $(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),Ze={amb:{value:new rt},t:{value:0},shelf:{value:new rt},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new Se(0,0,-99,0))}},rd=new $t({roughness:.07,metalness:0,normalMap:_2,transparent:!0,normalScale:new $(.55,.55)});rd.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:Ze.t,uShelf:Ze.shelf,uR:Ze.R,uHole:Ze.hole,uSq:Ze.sq,uRip:Ze.rip,uRipOn:Ze.on,uAmb:Ze.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var Th=new ie(new Ws(0,200,96,24).rotateX(-Math.PI/2),rd);Th.position.y=-.42;Th.receiveShadow=!1;Th.renderOrder=-1;Te.add(Th);var w2=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},T2=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function qm(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((e-t)/.6)),l=[],h=[],f=[],p=(A,v,b)=>(A===r?A:A*hh(n,Math.cos(v),Math.sin(v)))*(1+(b?T2(v):0));for(let A=0;A<=c;A++)for(let v=0;v<=a;v++){let b=i+(s-i)*v/a,R=p(t+(e-t)*A/c,b,A===c||A===0&&t>0),U=Math.cos(b)*R,F=Math.sin(b)*R;if(l.push(U,A===c||A===0&&t>0?-.03:0,F),h.push(U/Xm+.5,-F/Xm+.5),A<c&&v<a){let V=A*(a+1)+v,k=V+a+1;f.push(V,V+1,k,k,V+1,k+1)}}let d=new pe;d.setAttribute("position",new Bt(l,3)),d.setAttribute("uv",new Bt(h,2)),d.setIndex(f),d.computeVertexNormals();let y=[],m=[],g=[],u=[],_=A=>{let v=[0,-.09,-.3,-.55,-1.1],b=y.length/3,R=A.length;v.forEach((U,F)=>A.forEach(([V,k,H,j,B],st)=>{let dt=F?(w2(st*7.3+F*3.1+B)-.45)*.13+(F>2?.22*(F-2):0):0;y.push(V+H*dt,U-.03,k+j*dt),m.push(st*.05,U*.4);let ft=[.95,.72,.42,.3,.2][F];if(g.push(ft*.62,ft*.93,ft),F&&st<R-1){let Ot=b+(F-1)*R+st,se=Ot+R;u.push(Ot,Ot+1,se,se,Ot+1,se+1)}}))},x=(A,v)=>Array.from({length:a*2+1},(b,R)=>{let U=i+(s-i)*R/a/2,F=p(A,U,!0);return[Math.cos(U)*F,Math.sin(U)*F,v*Math.cos(U),v*Math.sin(U),R===a*2&&o?-R*7.3:0]});if(_(x(e,1)),t>0&&_(x(t,-1)),!o)for(let A of[i,s])_(Array.from({length:6},(b,R)=>{let U=p(t+(e-t)*R/5,A,R===0||R===5);return[Math.cos(A)*U,Math.sin(A)*U,0,0,0]}));let M=new pe;M.setAttribute("position",new Bt(y,3)),M.setAttribute("uv",new Bt(m,2)),M.setAttribute("color",new Bt(g,3)),M.setIndex(u),M.computeVertexNormals();let S=new oe,w=new ie(d,ig),T=new ie(M,S2);if(w.receiveShadow=!0,S.add(w,T),o){let A=new ie(d,sg);A.position.y=-2.2,A.scale.set(1,1,1),S.add(A)}return S}var rg=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},dh,Jf=[],E2,Sn=io[0],ao=7,ed=[],Ms;function A2(n){let t=new si(1,5),e=t.attributes.position,i=new L;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}t.computeVertexNormals();let s=new ie(t,yh);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function og(n,t,e,i){let s=ao,r=Sn;if(Sn=io[n],ao=e,dh&&rg(dh),dh=qm(Sn.shape,Sn.hole,e,0,Math.PI*2,Sn.hole,!0),le.add(dh),i||v2(),Jf.forEach(o=>{le.remove(o),o.geometry.dispose()}),Jf=zm(Sn,t,e).map(A2),Jf.forEach(o=>le.add(o)),i&&r===Sn&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=qm(Sn.shape,e,s,o,c,Sn.hole,!1),h=(o+c)/2;Te.add(l),ed.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=c}}Ze.R.value=e,Ze.hole.value=Sn.hole,Ze.sq.value={circle:0,square:1,trefoil:2,waist:3,rink:4,claw:5}[Sn.shape],Ua||Ah(Sn.sky)}var ag=new we({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});var C2=new Qr(qe),Da={},nd="day",Eh=Promise.resolve();function Ah(n){if(n===Ms)return;Ms=nd=n;let t=sd[n];en.color.set(t.c),en.intensity=t.i,en.position.set(...t.sun).normalize().multiplyScalar(36),rd.color.set(t.water),Ze.shelf.value.set(t.shelf),Ze.amb.value.set(t.amb).multiplyScalar(t.lit),sg.color.copy(b2).multiplyScalar(t.lit),Hm(t.lit*.8),Te.environmentIntensity=t.env;let e=i=>{Ms===n&&(ph||(Te.background=_t.bg||i.t),Te.environment=i.e)};return Da[n]?e(Da[n]):(Te.background||(Te.background=new rt("#8fb4d0")),Eh=zf(n).then(i=>{let s=new je(i);s.needsUpdate=!0,s.mapping=Wr,s.colorSpace=He,Da[n]={t:s,e:C2.fromEquirectangular(s).texture},e(Da[n])}))}var ui=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new si(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);t.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let e=new $t({color:"#dff0f6",normalMap:sr,normalScale:new $(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=Ze.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=ir?80:130,s=new yi(n,e,i),r=new Ge;for(let o=0;o<i;o++){let a=ui()*6.283,c=13.5+Math.pow(ui(),1.5)*50,l=.12+Math.pow(ui(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+ui()*.6),l*(.6+ui()*.7)),r.rotation.y=ui()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Te.add(s)}{let n=new $t({vertexColors:!0,normalMap:sr,normalScale:new $(1.5,1.5),roughness:.5}),t=new rt("#1f8ea0"),e=new rt("#9fd3e6"),i=new rt("#f3f8fb"),s=new rt;for(let r=0;r<6;r++){let o=new si(1,ir?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=Om(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new L,f=new de(new Float32Array(a.count*2),2);o.setAttribute("uv",f);for(let g=0;g<a.count;g++){h.fromBufferAttribute(a,g);let u=0,_=1,x=1.7;for(let A=0;A<5;A++)u+=_*(1-Math.abs(Math.sin(h.x*x+l+A)*Math.cos(h.z*x*1.1+l*2-A)+.5*Math.sin(h.y*x*1.4+A+l))),_*=.5,x*=2.03;let M=.62+.34*u,S=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),w=h.y>0?h.y*M*S:h.y*.03;a.setXYZ(g,h.x*M,w,h.z*M);let T=Math.round(w*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,$r.smoothstep(w,-.02,.05)).lerp(i,$r.smoothstep(w,.05,.3)-T),c.push(s.r,s.g,s.b),f.setXY(g,h.x*M*1.2+h.z,w*1.2)}o.setAttribute("color",new Bt(c,3)),o.computeVertexNormals();let p=r/6*6.283+ui()*.7,d=62+ui()*55,y=5+ui()*7,m=new ie(o,n);m.position.set(Math.cos(p)*d,-.7,Math.sin(p)*d),m.scale.set(y,y*(.7+ui()*.5),y),m.rotation.y=ui()*6,Te.add(m)}}var R2=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Gn(n)})(),lg=new we({map:R2,transparent:!0,depthWrite:!1,toneMapped:!1}),I2=new rn(1.25,1.25).rotateX(-Math.PI/2);function cg(){let n=fh(Pa(I2,lg,{order:1}));return n.position.y=.008,n}var P2=[],L2=[],me=null,hi=0,hg=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new Gn(n);return e.colorSpace=He,e})(),_h=document.createElement("canvas");_h.width=_h.height=256;var Ch=new Gn(_h);Ch.colorSpace=He;Ch.anisotropy=4;function ug(){let n=_h.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,c=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),Ch.needsUpdate=!0}var D2=new Vi({map:hg,transparent:!0,depthWrite:!1,toneMapped:!1});ug();document.fonts?.load?.("400 176px Bagel","?").then(ug,()=>{});var U2=new $t({map:Ch,roughness:.72}),N2=new $t({color:"#f4f9fc",roughness:.85,normalMap:sr,normalScale:new $(.5,.5)}),Si=(n,t,e,i,s,r,o)=>{let a=new yt(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*t*h,c.getY(l)*e*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},EA=new un(.78,.78,.78,3,.045),Yi=.39,AA=Je([Si(.12,1.5,.24,.7,-.27,Yi,-.31),Si(.1,1.7,.2,.55,.02,Yi,-.34),Si(.13,1.1,.3,.9,.3,Yi,-.29),Si(.09,.6,.26,1.5,.345,Yi,-.04),Si(.08,.6,.22,1.3,-.35,Yi,-.06),Si(.075,1.4,.24,.7,-.26,Yi,.335),Si(.055,.5,1.5,.4,.385,Yi-.06,-.2),Si(.05,.5,1.4,.4,-.18,Yi-.05,-.385),Si(.045,.9,1.5,.4,-.29,Yi-.05,.385)]),CA=Je(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return Si(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));var fg=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new rt(n)),Ym=[];var F2=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new rt(n));function Rh(n,t,e,i,s,r=fg){for(;i--;)fn(n,t,e,wi()*s*1.6,1.2+Math.random()*s,wi()*s*1.6,.13,.75,r[i%6])}function dg(n=0,t=0,e=70){for(;e--;)fn(n+wi()*7,3+Math.random()*2.5,t+wi()*7,wi()*2,1+Math.random()*2.5,wi()*2,.16,2.2,fg[e%6],2.2)}var B2=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(c)*l,Math.sin(c)*l),t.stroke()}}return new Gn(n)})(),O2=new we({map:B2,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),RA=new rn(2.7,2.7).rotateX(-Math.PI/2),Zm=[];var IA=new Ws(.8,1,72).rotateX(-Math.PI/2),Kf=[];var PA=(()=>{let n=new Ut(.95,.74,.42,11,2),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getZ(e),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);t.setX(e,i*o),t.setZ(e,s*o),t.getY(e)>.1&&t.setY(e,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();var jf={};function id(n){if(jf[n])return jf[n];let t=640,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=d=>{let y=Math.sin(d*127.1+n*311.7)*43758.5453;return y-Math.floor(y)},r=23,o=t/5.2;i.translate(t/2,t/2),i.lineJoin="round";let a=Array.from({length:r},(d,y)=>[(y+(s(y)-.5)*.62)/r*6.2832,1+(y%2?.13:-.07)+(s(y+40)-.5)*.2]),c=(d,y=0)=>{i.beginPath(),a.forEach(([m,g])=>i.lineTo(Math.cos(m)*g*d*o,Math.sin(m)*g*d*o+y)),i.closePath()},l=i.createRadialGradient(0,0,o*.9,0,0,o*2.4);l.addColorStop(0,"rgba(240,250,255,.85)"),l.addColorStop(.35,"rgba(225,243,250,.32)"),l.addColorStop(1,"rgba(225,243,250,0)"),i.fillStyle=l,i.beginPath(),i.arc(0,0,o*2.45,0,7),i.fill();for(let d=0;d<17;d++){let y=(d+s(d+9)*.8)/17*6.2832,m=1,g=5+s(d+3)*5,u=1.45+s(d+70)*1.05;i.strokeStyle="rgba(248,253,255,.95)";let _=Math.cos(y)*o,x=Math.sin(y)*o;for(;m<u;){let M=m+.16+s(d*9+m*31)*.16;y+=(s(d*5+m*77)-.5)*.3;let S=Math.cos(y)*M*o,w=Math.sin(y)*M*o;if(i.lineWidth=Math.max(1,g*(1-(m-1)/(u-.95))),i.beginPath(),i.moveTo(_,x),i.lineTo(S,w),i.stroke(),s(d*3+m*13)<.4){let T=y+(s(d+m*9)-.5)*2.2;i.lineWidth*=.55,i.beginPath(),i.moveTo(S,w),i.lineTo(S+Math.cos(T)*o*.22,w+Math.sin(T)*o*.22),i.stroke()}_=S,x=w,m=M}}c(1.1),i.fillStyle="#f5fbfe",i.fill(),c(1.02),i.fillStyle="#cfeaf4",i.fill(),i.save(),c(.98),i.clip();let h=i.createLinearGradient(0,-o*1.15,0,o*.1);h.addColorStop(0,"#b9ecf5"),h.addColorStop(.45,"#4db9cd"),h.addColorStop(1,"#127a92"),i.fillStyle=h,i.fillRect(-t,-t,t*2,t*2),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let d=0;d<26;d++){let y=Math.PI+(d+s(d))/26*Math.PI,m=o*1.1;i.beginPath(),i.moveTo(Math.cos(y)*m,Math.sin(y)*m),i.lineTo(Math.cos(y)*m*.96,Math.sin(y)*m+o*.34),i.stroke()}c(.95,o*.24);let f=i.createRadialGradient(0,o*.35,0,0,o*.24,o*1.05);f.addColorStop(0,"#01161f"),f.addColorStop(.7,"#042a38"),f.addColorStop(1,"#0b4a5c"),i.fillStyle=f,i.fill(),i.lineWidth=7,i.strokeStyle="rgba(214,243,250,.75)",i.stroke(),i.lineWidth=2;for(let d=0;d<9;d++)i.strokeStyle=`rgba(150,215,230,${.12+.2*s(d+5)})`,i.beginPath(),i.ellipse((s(d)-.5)*o,o*(.05+s(d+20)*.7),o*(.1+s(d+2)*.22),o*.03,0,0,7),i.stroke();i.restore();let p=new Gn(e);return p.colorSpace=He,p.anisotropy=8,jf[n]=new we({map:p,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3})}var $m=[0,1,2].map(n=>{let t=new ii,e=5;for(let s=0;s<e;s++){let r=s/e*6.2832+n,o=.5*(.7+.5*Math.abs(Math.sin(s*3.7+n*2.1)));t[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o*.75)}return new Hs(t,{depth:.15,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(-Math.PI/2)});function od(n,t=1,e=13){let i=new oe,s=new ie(new rn(5.2*n,5.2*n).rotateX(-Math.PI/2),id(t));s.position.y=.014,s.renderOrder=1,i.add(s),i.slabs=[],i.bits=[];for(let r=0;r<e;r++){let o=(r+Math.random()*.7)/e*6.2832,a=.55+Math.random()*.75,c=new ie($m[r%3],yh);c.castShadow=!0,Object.assign(c,{a:o,big:a,r:n*(1.1+Math.random()*.2),lean:.25+Math.random()*.55,late:Math.random()*.12}),c.rotation.order="YXZ",c.rotation.y=Math.PI/2-o,i.add(c),i.slabs.push(c)}for(let r=0;r<6;r++){let o=new ie($m[r%3],yh);Object.assign(o,{a:r*1.9,r:n*(.35+Math.random()*.4),k:(.3+Math.random()*.35)*n}),o.scale.setScalar(o.k),i.add(o),i.bits.push(o)}return i.set=(r,o,a)=>{i.visible=r>.01,s.rotation.y=Math.PI/2-_t.az,s.scale.setScalar(Math.max(.01,r<1?r*(1.4-.4*r):1)),i.slabs.forEach(c=>{let l=Math.min(1,Math.max(0,(o-c.late)/.34)),h=Math.sin(l*Math.PI)*.7*c.big,f=c.big*n*.74*Math.min(1,l*3)*r;c.visible=f>.02,c.scale.set(f,f,f),c.position.set(Math.cos(c.a)*c.r*(.8+.2*l)*(.5+.5*r),.02+h,Math.sin(c.a)*c.r*(.8+.2*l)*(.5+.5*r)),c.rotation.x=-c.lean*(1+(1-l)*2.4)*r}),i.bits.forEach((c,l)=>{let h=c.a+a*.12*(l%2?1:-1),f=Math.max(.01,c.k*Math.min(1,Math.max(0,(o-.9)*2))*r);c.scale.setScalar(f),c.position.set(Math.cos(h)*c.r*r,-.05*n+.03*Math.sin(a*2.1+l*2),Math.sin(h)*c.r*r),c.rotation.set(.12*Math.sin(a*1.7+l),h*2,.12*Math.cos(a*1.4+l))})},i.set(0,0,0),i}function pg(){let n=new oe,t=new $t({color:"#8d99a6",roughness:.35,normalMap:sr,normalScale:new $(.25,.25)}),e=new $t({color:"#0b0a0c",roughness:.12}),i=new $t({color:"#e9edf0",roughness:.5}),s=new we({color:"#fff"}),r=(h,f,p,d,y,m=1,g=1,u=1,_=a)=>{let x=new ie(h,f);return x.position.set(p,d,y),x.scale.set(m,g,u),x.castShadow=!0,_.add(x),x},o=new yt(1,28,22),a=new oe;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let h of[-1,1]){r(o,e,h*.2,.72,.36,.085,.1,.06),r(o,s,h*.2-.025,.76,.41,.026,.03,.02);for(let p=0;p<3;p++){let d=r(new Ut(.006,.003,.34,5),i,h*.32,.5+p*.035,.43);d.rotation.z=Math.PI/2+h*(.18-p*.16)}let f=r(o,t,h*.55,.02,.12,.1,.3,.18);f.rotation.z=h*.9}let c=od(.76,2,9),l=new ie(new Ws(ch.sealR-.07,ch.sealR,60).rotateX(-Math.PI/2),new we({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return l.position.y=.013,l.renderOrder=2,n.add(a,c,l),n.body=a,n.hole=c,n.warn=l,n.visible=!1,le.add(n),n}function mg(n){n&&!me&&(me=pg()),me&&(hi>0&&!n||(me.visible=!!n,n&&(me.position.set(n[0],0,n[1]),me.at!==n[0]+","+n[1]&&(me.at=n[0]+","+n[1],me.t=0),me.soon=n[2]===0,me.warn.visible=!0,hi=0)))}function gg(){if(!me)return;me.visible=!0,hi=2.6,me.warn.visible=!1;let{x:n,z:t}=me.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;fn(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function Oa(){hi=0,me&&(me.visible=!1)}var xg=0,yg={value:new L(0,0,0)},Qf=new rt,La=0,ph=!1;function ad(n,t){xg=n,yg.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),Ih.geometry.setDrawRange(0,n===2?hd:n===1?420:240)}function za(n,t){let e=Math.hypot(n,t)||1;return ao*hh(Sn.shape,n/e,t/e)}var LA=[new gs([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new $(n,t)),40),new Zt(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new Ut(.17,.19,.05,28).translate(0,.435,0)],z2=[new $t({color:"#d8203c",roughness:.42}),new $t({color:"#f3f3ef",roughness:.5}),new $t({color:"#f3f3ef",roughness:.5})];function k2(n,t){for(let e=Kf.length;e--;){let i=Kf[e];i.t+=t;let s=i.t/.5;if(s>=1){le.remove(i),i.material.dispose(),Kf.splice(e,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(Zm=Zm.filter(e=>(e.t+=t,e.t>e.life?(le.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),Ym=Ym.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return le.remove(e),Rh(e.position.x,1.7,e.position.z,34,3.4,F2),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),P2.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+e.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let f=0;f<14;f++){let p=Math.random()*6.283;fn(e.position.x+Math.cos(p)*.45,.08,e.position.z+Math.sin(p)*.45,Math.cos(p)*2.4,.8+Math.random()*1.4,Math.sin(p)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+l*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-_t.az+e.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),me?.visible&&me.hole.set(hi>0?Math.min(1,hi*1.6):Math.min(1,.2+(me.t=(me.t||0)+t)*3),me.t||1,n),me?.visible){if(hi>0){hi-=t;let e=Math.min(1,(2.6-hi)*5)*Math.min(1,Math.max(0,hi)*2.2);me.body.position.y=-1.5+1.75*e,me.body.rotation.y=Math.sin(n*5)*.5,hi<=0&&(me.visible=!1)}else me.body.position.y=me.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),me.warn.material.opacity=me.soon?.55+.4*Math.sin(n*11):.3;me.body.rotation.y||=0}if(La+=((xg===2?1:0)-La)*Math.min(1,t*1.2),La>.02){let e=Xe.position.length(),i=Ms==="night";Qf.set(li?{day:"#cfeaf6",dusk:"#eccbb8",night:"#24486e"}[Ms]||"#cfeaf6":i?"#31506b":Ms==="dusk"?"#cdbcc8":"#dfeaf1"),ph=!0,Te.fog.color.copy(Qf),Te.fog.near=e-ao*.15+(1-La)*60,Te.fog.far=e+ao*.72+(1-La)*160,Te.background=Qf}else ph&&(ph=!1,Te.fog.near=1e5,Te.fog.far=2e5,Te.background=Da[Ms]?.t||Te.background);L2.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var lo=1200,ro=new Float32Array(lo*3).fill(-99),Mh=new Float32Array(lo*2),ld=[],Jm=0;for(let n=0;n<lo;n++)ld.push([0,0,0,0,1]);var nr=new pe;nr.setAttribute("position",new de(ro,3));nr.setAttribute("k",new de(Mh,2));var _g=new Float32Array(lo*3).fill(1);nr.setAttribute("c",new de(_g,3));var oo={value:600},cd=new Gr(nr,new bn({transparent:!0,depthWrite:!1,uniforms:{s:oo},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));cd.frustumCulled=!1;cd.renderOrder=5;Te.add(cd);var G2=new rt(.93,.97,1);function fn(n,t,e,i,s,r,o,a,c=_t.dust||G2,l=7){let h=Jm=(Jm+1)%lo;ro.set([n,t,e],h*3),ld[h]=[i,s,r,a,a,l],c.toArray(_g,h*3),Mh[h*2]=o,Mh[h*2+1]=.8}var wi=()=>Math.random()-.5;var Km=0,Mg=-99;function V2(n,t){Mg=Ze.t.value,Ze.rip.value[Km=(Km+1)%4].set(n,t,Ze.t.value,0)}function ka(n,t){V2(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;fn(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var hd=1100,vg=new Float32Array(hd*3);for(let n=0;n<hd;n++)vg.set([wi()*34,Math.random()*14,wi()*34],n*3);var ud=new pe;ud.setAttribute("position",new de(vg,3));var Ih=new Gr(ud,new bn({transparent:!0,depthWrite:!1,uniforms:{t:Ze.t,s:oo,w:yg},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));Ih.frustumCulled=!1;ud.setDrawRange(0,240);Ih.renderOrder=6;Te.add(Ih);var Zi={t:0,b:0,r:0},jm=new L,Qm=new L,_t={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},fe={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},Nn=0,xn=0,Fa=1,vh={fps:60,scale:1},H2=devicePixelRatio||1,fd=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],Ba=fd.length-1,fi=1,dd="auto",tr=.016,er=0,bh=0,mh=0,bg=0,gh=!1,W2=0;function Sh(n){fi=Math.max(0,Math.min(Ba,n));let t=fd[fi];Fa=Math.min(H2,t.pr),bi.mirror=!!t.mir,en.shadow.mapSize.x!==t.sh&&(en.shadow.mapSize.set(t.sh,t.sh),en.shadow.map?.dispose(),en.shadow.map=null),vh.level=fi,bi.ink=fi<3,Nm(bi.ink)}function Sg(n,t){dd=n,gh=!1,bg=mh=er=0,tr=.016,bh=1,Sh(n==="sharp"?0:n==="smooth"?Ba-1:t!==void 0?Math.max(ir?1:0,t-1):ir?1:0)}async function X2(){if(dd!=="auto")return;let n=qe.getContext(),t=new Uint8Array(4),e=()=>{let i=performance.now();return Ph(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,t),performance.now()-i};for(;;){e();let i=[e(),e(),e(),e()].sort((r,o)=>r-o),s=i[1];if(vh.ms=s,s<10.5||fi===Ba)break;Sh(s>60?Ba:fi+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}vh.onLevel?.(fi),tr=.016,er=0,bh=0}function q2(n){if(!(dd!=="auto"||n>.24||gh||!n)&&(tr+=(n-tr)*.08,!((bh+=n)<.8)&&(er=tr>.0188?er+n:Math.max(0,er-n*2),!(er<.6)))){if(er=0,bh=-.4,mh&&tr>mh*.93&&++bg>1){Sh(ir?1:0),gh=!0;return}mh=tr,fi<Ba?(Sh(fi+1),vh.onLevel?.(fi)):gh=!0}}function wg(){let n=innerWidth,t=innerHeight;n===Nn&&t===xn&&qe.getPixelRatio()===Fa||(Nn=n,xn=t,qe.setPixelRatio(Fa),qe.setSize(n,t,!1),Ff.value.set(n,t),Xe.aspect=n/t)}var so=new on(60,1,.3,260);function Y2(n){let[t,e,i,s]=n.r,r=xn-e-s;so.position.set(...n.p),so.lookAt(...n.l),so.aspect=i/s,so.updateProjectionMatrix();let o=oo.value;oo.value=s*Fa/(2*Math.tan(so.fov*Math.PI/360)),qe.setScissorTest(!0),qe.setScissor(t,r,i,s),qe.setViewport(t,r,i,s),qe.info.render.frame++,qe.render(Te,so),qe.setScissorTest(!1),qe.setViewport(0,0,Nn,xn),oo.value=o}function Ph(n,t){wg(),Ze.t.value=n;let e=Nn/xn,i=_t.mode==="lobby",s=_t.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=_t.mode==="replay"||_t.mode==="dress",c=_t.mode==="replay"?{p:.34,fov:e<1?58:40}:_t.mode==="dress"?{p:.16,fov:e<1?50:36}:_t.mode==="cards"?{p:e<1?.92:.8,fov:e<1?46:38}:s?{p:i?.47:.315,fov:e<1?56:42}:_t.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};_t.intro=Math.min(1,_t.intro+t/2);let l=1-Math.exp(-t*(_t.mode==="replay"?7:2.6*Math.min(1,.3+_t.intro*1.6)));fe.p+=(c.p-fe.p)*l,fe.fov+=(c.fov-fe.fov)*l;for(let y in Zi)Zi[y]+=((_t.pad?_t.pad[y]:0)-Zi[y])*Math.min(1,t*5);let h=Math.tan(fe.fov*Math.PI/360),f=Math.max(ao,4.2)*(Sn.shape==="square"?1.08:1.06)+.5,p=_t.mode==="cards"?Math.max(4.05/(h*e),4.6/h)*1.02:_t.mode==="replay"?e<1?8.5:7:_t.mode==="dress"?4.6:s?i?Math.max(8.6/(2*h*e)+1.5,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(f*Nn/(Nn-Zi.r)/(h*e),f*Math.sin(fe.p)*(_t.pad?1.2*xn/Math.max(120,xn-Zi.t-Zi.b):1.42)/h)+f*.1;fe.d+=(p-fe.d)*l;let d=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):_t.az;{let y=((d-fe.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;fe.az+=y*l}fe.ty+=((_t.mode==="dress"?e<1?.75-(_t.dressUp||.5)*2.35:.6:a?.4:s?i?e<1?-1.15-(_t.lift||0)*.0062-Math.max(0,780-innerHeight)*.0062:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-fe.ty)*l,fe.tx+=((a&&_t.focus?_t.focus[0]:i&&_t.follow?_t.follow[0]:0)-fe.tx)*l,fe.tz+=((a&&_t.focus?_t.focus[1]:i&&_t.follow?_t.follow[1]:0)-fe.tz)*l,_t.shake*=Math.exp(-t*7),Xe.fov=fe.fov,_t.mode==="race"?Xe.view?.enabled&&Xe.clearViewOffset():s&&r?Xe.setViewOffset(Nn,xn,Nn*.2,0,Nn,xn):_t.mode==="cards"?Xe.setViewOffset(Nn,xn,0,xn*(e<1?.075:.1),Nn,xn):_t.pad?Xe.setViewOffset(Nn,xn,Zi.r/2,(Zi.b-Zi.t)/2,Nn,xn):Xe.view?.enabled&&Xe.clearViewOffset(),Xe.position.set(fe.tx+Math.cos(fe.az)*Math.cos(fe.p)*fe.d+wi()*_t.shake,Math.sin(fe.p)*fe.d+wi()*_t.shake,fe.tz+Math.sin(fe.az)*Math.cos(fe.p)*fe.d);{let y=_t.track;y?(Xe.position.lerp(jm.set(...y.p),y.w),Qm.set(fe.tx,fe.ty,fe.tz).lerp(jm.set(...y.l),y.w),Xe.lookAt(Qm),Xe.fov=_t.mode==="race"?_t.fovR||60:y.fov?fe.fov+(y.fov-fe.fov)*y.w:fe.fov+9*y.w,y.roll&&Xe.rotateZ(y.roll*y.w)):Xe.lookAt(fe.tx,fe.ty,fe.tz)}if(Xe.updateProjectionMatrix(),Ua&&(le.position.set(0,_t.tilt?.[2]||0,0),le.rotation.set(_t.tilt?.[0]||0,0,_t.tilt?.[1]||0),_t.sunAt)){let[y,m,g]=_t.sunAt;en.target.position.set(y,m,g),en.position.set(...sd[Ms].sun).normalize().multiplyScalar(36).add(en.target.position)}oo.value=xn*Fa/(2*(Ua?Math.tan(Xe.fov*Math.PI/360):h));for(let y=0;y<lo;y++){let m=ld[y];if(m[3]<=0)continue;let g=t*(_t.slow??1);m[3]-=g,m[1]-=(m[5]||7)*g;let u=y*3;ro[u]+=m[0]*g,ro[u+1]+=m[1]*g,ro[u+2]+=m[2]*g,Mh[y*2+1]=Math.max(0,m[3]/m[4])*.85,m[3]<=0&&(ro[u+1]=-99)}nr.attributes.position.needsUpdate=nr.attributes.k.needsUpdate=nr.attributes.c.needsUpdate=!0,ed=ed.filter(y=>{y.t+=t;let m=Math.max(0,y.t);if(m>3.4)return rg(y.g),!1;let g=m*y.s;return y.g.position.set(y.dx*g*.9,-.02*m-Math.max(0,m-.5)**2*.22,y.dz*g*.9),y.g.rotation.set(y.rx*.12*m,0,y.rz*.12*m),!0});for(let y=0;y<2;y++)_t.dv+=(-_t.dip*70-_t.dv*7)*t/2,_t.dip+=_t.dv*t/2;Ua||(le.position.y=Math.sin(n*.7)*.022+Math.max(-.16,_t.dip)),Ua||le.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),td&&++M2%3===0&&(wh.needsUpdate=!0,td=!1),k2(n,t),E2&&(ag.opacity=.42+.16*Math.sin(n*3)),Ze.on.value=n-Mg<4?1:0,bi.near=s||a,$f(),qe.shadowMap.needsUpdate=++W2%fd[fi].ev===0,li&&Dm(nd,en.intensity,Te.environmentIntensity/x2[nd]),qe.info.render.frame++,qe.render(Te,Xe),_t.pip&&Y2(_t.pip),q2(t)}var DA=new _a,UA=new zn(new L(0,1,0),0),NA=new L;var Tg=!1;addEventListener("pagehide",()=>{Tg=!0,eg.forceContextLoss()});tg.addEventListener("webglcontextlost",n=>{n.preventDefault(),!Tg&&setTimeout(()=>location.reload(),400)});var Ua=null,FA=new rt;async function Eg(n=[],t=()=>{}){let e=()=>new Promise(a=>setTimeout(a,12));await Eh;let i=0;for(let a of lh)qe.initTexture(a),t(++i/lh.length*.5),await e();let s=new oe,r=new We(.01,.01,.01);s.position.y=-30;for(let a of[U2,N2,O2,new we({transparent:!0,depthWrite:!1,toneMapped:!1,side:Pe}),lg,ag,yh,id(1),id(2),...z2,...n]){let c=new ie(r,a),l=new yi(r,a,1);c.castShadow=l.castShadow=!a.transparent,s.add(c,l)}s.add(new ps(D2),new ps(new Vi({map:hg,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new ie(r,new we({side:Pe,transparent:!0,depthWrite:!1,toneMapped:!1})),new ie(r,new we({transparent:!0,depthWrite:!1,toneMapped:!1}))),Te.add(s),Z2(),me.visible=!0;let o=_t.mode;wg();for(let a of["aim",o])_t.mode=a,bi.near=a!=="aim",$f();t(.55);try{await Promise.race([qe.compileAsync(Te,Xe),new Promise(a=>setTimeout(a,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])_t.mode=a,Ph(performance.now()/1e3,0),t(a==="aim"?.9:1),await e();Te.remove(s),me.visible=!1,_t.mode=o,_t.shake=0,await X2()}function Z2(){me||(me=pg()),me.visible=!1}var wt=Math.PI,co=(n,t,e)=>new L(n,t,e),Xn=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e));function ve(n,t){let e=n.attributes.position,i=co(0,0,0);for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),t(i),e.setXYZ(s,i.x,i.y,i.z);return n.computeVertexNormals(),n}function ho(n){let t=[],e=new rt,i=(a,c,l=0,h=0,f=0)=>{a.index||a.setIndex([...Array(a.attributes.position.count).keys()]),a.translate(l,h,f);let p=a.attributes.position,d=new Float32Array(p.count*3);for(let y=0;y<p.count;y++)typeof c=="function"?c(e,p.getX(y),p.getY(y),p.getZ(y)):e.set(c),e.toArray(d,y*3);a.setAttribute("color",new de(d,3));for(let y in a.attributes)["position","normal","uv","color"].includes(y)||a.deleteAttribute(y);t.push(a)},s=new rt(vi[n]),r=new rt("#f4f1ea"),o=(a,c)=>s.clone().lerp(new rt(a),c);return{parts:t,add:i,M:s,W:r,mix:o,deep:o("#05070c",.45),light:o("#ffffff",.4),gold:"#d9a336",ball:(a,c=20,l=14)=>new yt(a,c,l),dome:(a,c,l=32,h=18)=>new yt(a,l,h,0,2*wt,0,wt/2).scale(1,c,1),tor:(a,c,l=40)=>new Zt(a,c,12,l).rotateX(wt/2),tube:(a,c,l=c,h=24,f=9)=>{let p=new ms(a.map(m=>co(...m))),d=new pa(p,h,1,f),y=d.attributes.position;for(let m=0;m<=h;m++){let g=p.getPointAt(m/h),u=c+(l-c)*(m/h);for(let _=0;_<=f;_++){let x=m*(f+1)+_;y.setXYZ(x,g.x+(y.getX(x)-g.x)*u,g.y+(y.getY(x)-g.y)*u,g.z+(y.getZ(x)-g.z)*u)}}return d},fuzz:(a,c=1,l=1,h=1)=>ve(new yt(a,26,20),f=>{let p=f.x/a,d=f.y/a,y=f.z/a,m=1+.07*Math.sin(p*13+1)*Math.sin(d*14)*Math.sin(y*12+2)+.05*Math.sin(p*25+y*21+d*17);f.set(f.x*m*c,f.y*m*l,f.z*m*h)}),done:()=>Je(t)}}var Ag=["cone","trapper","frog","freeze","pan","igloo","antlers","octo","knight","space"],Cg=["trapper","frog"];function Rg(n,t){let{add:e,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,dome:h,tor:f,tube:p,fuzz:d,done:y}=ho(t),m=.03;if(n==="cone"&&(e(new un(.42,.034,.42,3,.015),r("#14161a",.75),0,.29,m),e(new Ut(.028,.165,.44,34,40),(u,_,x)=>u.copy(x>.42&&x<.5||x>.58&&x<.63?s:i),0,.52,m),e(f(.026,.008,24),o,0,.74,m)),n==="trapper"){let u=r("#5a3a22",.35);e(h(.205,.92),u,0,.245,m),e(ve(d(.1,1.9,.62,.42),_=>{let x=_.x/.205,M=.2+_.z;_.x=Math.sin(x)*M,_.z=Math.cos(x)*M}),s,0,.292,m);for(let _ of[-1,1])e(d(.1,.42,1.55,.95),s,_*.206,.14,m-.035),e(l(.09).scale(.4,1.5,.85),u,_*.226,.16,m-.035),e(p([[_*.225,.02,m-.03],[_*.235,-.06,m],[_*.21,-.13,m+.02]],.008),u);e(d(.1,1.7,1,.5),s,0,.2,m-.175)}if(n==="frog"){e(h(.212,.98),i,0,.235,m),e(f(.203,.024),o,0,.24,m);for(let _ of[-1,1])e(l(.07),i,_*.105,.43,m+.055),e(l(.053),s,_*.112,.442,m+.09),e(l(.03),"#101317",_*.115,.446,m+.121),e(l(.011),"#ffffff",_*.108,.46,m+.146),e(l(.026).scale(1,.65,.5),"#ff8fa3",_*.135,.312,m+.152);let u=[];for(let _=0;_<=8;_++){let x=-.55+_/8*1.1,M=.335+.03*(x/.55)**2,S=.212*Math.sqrt(1-((M-.235)/.208)**2)+.004;u.push([Math.sin(x)*S,M,m+Math.cos(x)*S])}e(p(u,.009),"#12241a")}if(n==="freeze"){e(ve(new yt(.215,48,26,0,2*wt,0,wt*.55),_=>{let x=Math.atan2(_.z,_.x),M=Math.max(0,.1-_.y)/.1;_.y-=M*(.03*Math.sin(x*5)+.018*Math.sin(x*9+1));let S=1+.02*Math.sin(_.y*40+x*3);_.x*=S,_.z*=S}),(_,x,M)=>_.copy(i).lerp(s,.25),0,.265,m),e(f(.142,.017),"#b8792f",0,.475,m),e(ve(new Ie(.15,.4,72,46),_=>{}),(_,x,M,S)=>{let w=Math.atan2(S-m,x)/(2*wt),T=Math.abs(((w*12+M*11)%1+1)%1-.5),A=Math.abs(((w*12-M*11)%1+1)%1-.5);_.set("#e0a65a").lerp(new rt("#9c5f22"),Math.max(Xn(.38,.47,T),Xn(.38,.47,A)))},0,.675,m);let u=["#ffd23f","#ff5fa2","#4fd1ff","#ffffff","#7be05a"];for(let _=0;_<26;_++){let x=_*2.4,M=.05+_*7%26/26*.1,S=Math.sqrt(.215**2-M*M)+.003;Math.sin(x)>.2&&M<.07||e(new gn(.0065,.022,3,6).rotateZ(_),u[_%5],Math.cos(x)*S,.265+M,m+Math.sin(x)*S)}}if(n==="pan"){let u=r("#1b1e23",.55);e(new Ut(.25,.215,.022,44),u,0,.335,m),e(new Ut(.275,.245,.06,44,1,!0),i,0,.362,m),e(f(.275,.011,48),i,0,.392,m),e(new Ut(.268,.238,.056,44,1,!0).scale(-1,1,1),u,0,.363,m),e(new un(.055,.028,.34,3,.013).rotateX(.16),u,0,.405,m-.405),e(ve(new yt(.2,60,16),_=>{let x=Math.atan2(_.z,_.x),M=1+.1*Math.sin(x*3+.6)+.06*Math.sin(x*5+2);_.set(_.x*M,_.y*.13,_.z*M)}),"#fffdf6",0,.368,m),e(l(.082,28,18).scale(1,.72,1),"#ffb515",.015,.393,m+.015),e(l(.017).scale(1.4,.5,1),"#fff3c4",-.012,.442,m+.045);for(let _=0;_<9;_++)e(l(.0055,6,5),"#2a2420",Math.cos(_*2.4)*(.1+.008*_),.392,m+Math.sin(_*2.4)*(.1+.006*_))}if(n==="igloo"){let u=new rt("#86b4cf"),_=new rt("#f2f9fd");e(h(.225,1.02,150,60),(x,M,S,w)=>{let T=(S-.265)/.23,A=T*4.6,v=Math.atan2(w-m,M)/(2*wt)+.5,b=[15,14,12,9,5][Math.min(4,Math.floor(A))],R=v*b+Math.floor(A)%2*.5,U=Math.min(Math.abs(A-Math.round(A))*1,Math.abs(R-Math.round(R))*1);x.copy(_).lerp(u,1-Xn(.03,.1,U))},0,.265,m),e(new Ut(.088,.088,.12,28,1,!1,-wt/2,wt).rotateX(-wt/2).scale(1,1.15,1),_,0,.27,m+.22),e(new Zt(.082,.017,10,26,wt).scale(1,1.15,1),u,0,.27,m+.28),e(new Gs(.068,24,0,wt).scale(1,1.15,1),"#0d2334",0,.272,m+.2825),e(new Ut(.007,.007,.2,8),"#7b5a3a",0,.58,m),e(ve(new We(.16,.095,.007,12,4,1),x=>{x.z+=.014*Math.sin((x.x+.08)*40),x.y*=1-.25*(x.x+.08)/.16}),i,.085,.63,m)}if(n==="antlers"){e(new Zt(.2,.02,10,40,wt).scale(1,1,1.6),i,0,.2,m);let u=["#ff4b4b","#ffd23f","#4fd1ff","#6fe07a"],_=0;for(let x of[-1,1]){let M=[[x*.1,.345,m],[x*.2,.52,m-.02],[x*.33,.62,m],[x*.38,.78,m+.03]];e(p(M,.026,.012,26),"#8a5b34"),e(p([[x*.185,.5,m-.015],[x*.16,.6,m+.01],[x*.17,.68,m+.03]],.019,.009,14),"#8a5b34"),e(p([[x*.32,.615,m],[x*.41,.63,m+.02],[x*.47,.69,m+.03]],.017,.009,14),"#8a5b34"),e(p([[x*.355,.69,m+.01],[x*.3,.75,m+.02],[x*.285,.81,m+.03]],.014,.008,12),"#8a5b34"),e(l(.035).scale(1,.6,1),i,x*.103,.375,m);let S=new ms(M.map(T=>co(...T))),w=[];for(let T=0;T<=40;T++){let A=S.getPointAt(T/40),v=T*.75,b=.028-T*3e-4;w.push([A.x+Math.cos(v)*b,A.y+Math.sin(v)*b*.5,A.z+Math.sin(v)*b]),T%7===3&&e(l(.0205,12,10).scale(1,1.3,1),u[_++%4],A.x+Math.cos(v)*.03,A.y-.012,A.z+.036)}e(p(w,.0045,.0045,110,5),"#1d5a35")}}if(n==="octo"){e(ve(l(.165,34,26),u=>{u.y*=u.y>0?1.18:.8;let _=1-.12*Xn(.02,-.12,u.y);u.x*=_,u.z*=_}),(u,_,x,M)=>u.copy(i).lerp(a,.5*Xn(.5,.62,x)),0,.46,m);for(let u=0;u<8;u++){let _=(u+.5)/8*2*wt,x=Math.cos(_),M=Math.sin(_),S=M>.3?.07:0,w=u%2?.25:-.25,T=(A,v,b=0)=>[Math.cos(_+b)*A,v,m+Math.sin(_+b)*A];e(p([T(.07,.38),T(.17,.365),T(.225,.29+S*.7),T(.262,.215+S,w*.5),T(.315,.2+S,w),T(.335,.25+S,w*1.3),T(.3,.268+S,w*1.4)],.042,.013,30,10),i);for(let A=0;A<4;A++)e(l(.013-A*.0015,8,6),a,...T(.235+A*.026,.245+S-A*.012+(A>2?.012:0),w*A*.25))}for(let u of[-1,1])e(l(.044),s,u*.064,.46,m+.128),e(l(.023),"#101317",u*.066,.457,m+.156),e(l(.008,8,6),"#ffffff",u*.06,.468,m+.176);e(new Zt(.017,.007,8,18),o,0,.405,m+.143)}if(n==="knight"){let u=r("#a9b2bb",.82),_=r("#3c444c",.8);e(h(.222,1.02,40,22),u,0,.235,m),e(f(.219,.017),c,0,.24,m),e(ve(new yt(.226,26,14,wt*.72,wt*1.56-wt*0,wt*.5,wt*.26),M=>{}).rotateY(wt*0),u,0,.245,m);let x=new yt(.238,40,14,wt*.12,wt*.76,wt*.36,wt*.2);x.rotateX(-.72),e(x,_,0,.255,m);for(let M=-3;M<=3;M++){let S=M*.2;e(new gn(.006,.035,3,6).rotateX(-.95),"#0d1013",Math.sin(S)*.232,.41-Math.abs(M)*.006,m+Math.cos(S)*.182)}for(let M of[-1,1])e(new Ut(.027,.027,.025,18).rotateZ(wt/2),c,M*.226,.27,m+.01);for(let M=0;M<11;M++){let S=M/10,w=1.35+S*2.1,T=.17+.05*Math.sin(S*wt);e(d(.066*(1-.45*S),.62,1,1),M%2?i:r("#fff",.14),0,.42+Math.sin(w)*T-.02*S,m-.1+Math.cos(w)*T*1.35)}e(new Ut(.018,.026,.06,12),c,0,.475,m-.04)}if(n==="space"){e(f(.232,.036,48).scale(1,.9,1),i,0,0,.03),e(f(.24,.016,48),"#dfe5ea",0,.035,.03);for(let u=0;u<8;u++)e(l(.013,8,6),"#8b949c",Math.cos(u*.785+.4)*.268,0,.03+Math.sin(u*.785+.4)*.268);for(let u of[-1,1])e(new Ut(.055,.062,.05,24).rotateZ(wt/2),i,u*.34,.2,.05),e(new Ut(.034,.034,.02,20).rotateZ(wt/2),"#dfe5ea",u*.37,.2,.05);e(p([[.37,.22,.05],[.395,.36,.04],[.4,.5,.03]],.007),"#8b949c"),e(l(.026),"#ff4b3a",.4,.515,.03)}let g=y();return n==="pan"&&g.translate(0,-.34,-0).rotateX(.5).translate(0,.405,0),n!=="space"&&g.translate(0,-.24,0).rotateX(-.13).translate(0,.24+({cone:.045,trapper:.045,frog:.045,freeze:.02,pan:.03,igloo:.02,antlers:0,octo:0,knight:.035}[n]||0),-.008),g}var Ig=()=>new yt(.335,40,28).scale(1,.98,1.02).translate(0,.21,.055),Pg=["tache","carrot","goggles","monocle"];function Lg(n,t){let{add:e,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,tor:h,tube:f,done:p}=ho(t);if(n==="tache"){let d=r("#1d120b",.72);for(let y of[-1,1])for(let m=0;m<5;m++){let g=(m-2)*.011;e(f([[y*.008,.098+g*.7,.236],[y*.07,.088+g,.25],[y*.135,.066+g*.7,.222],[y*.19,.085+g*.3,.18],[y*.2,.128,.17],[y*.172,.14,.186]],.0185,.0055,26,8),d)}}if(n==="carrot"&&e(ve(new Ie(.056,.4,26,40).rotateX(wt/2),d=>{let y=(d.z+.2)/.4,m=1+.05*Math.sin(y*60)*(1-y);d.x*=m,d.y=d.y*m+.035*y*y,d.x+=.012*Math.sin(y*4)}),(d,y,m,g)=>d.set("#ff7f1e").lerp(new rt("#c94f08"),Math.max(0,Math.sin((g-.17)*150))**8*.7),0,.142,.385),n==="goggles"){e(((m,g)=>ve(m,u=>{let _=1+g*(1-(u.y/.065)**2);u.x*=_,u.z*=_}))(((m,g,u)=>new Ut(m,m,g,40,6,!0,-u,2*u))(.232,.118,1.2),.05),(m,g,u,_)=>m.set("#ff6a2b").lerp(new rt("#7a3bff"),Xn(.15,.26,u)).lerp(new rt("#ffd36b"),.65*Xn(.03,0,Math.abs(g+.09-(u-.2)*.8))),0,.205,.03);for(let m of[-.062,.062])e(new Zt(.236,.016,10,44,2.44).rotateX(wt/2).rotateY(-(wt/2-1.22)-0),i,0,.205+m,.03);for(let m of[-1,1])e(new gn(.018,.11,4,10),i,m*.222,.205,.03+.085);e(new Ut(.221,.221,.06,40,1,!0,1.15,2*wt-2.3),o,0,.205,.03),e(new Ut(.2225,.2225,.016,40,1,!0,1.15,2*wt-2.3),s,0,.205,.03)}if(n==="monocle"){let y=u=>u.rotateY(.68).translate(.13,.19,.192);e(y(new Zt(.068,.012,12,40)),c),e(y(new Zt(.058,.004,8,40).translate(0,0,.004)),i),e(l(.014),c,.185,.137,.15);let m=[];for(let u=0;u<=12;u++){let _=u/12;m.push([.185+.035*Math.sin(_*wt),.137-.2*_-.07*Math.sin(_*wt),.155+.02*_])}let g=new ms(m.map(u=>co(...u)));for(let u=0;u<30;u++){let _=g.getPointAt(u/29);e(new Zt(.0095,.0035,6,10).rotateY(u%2?1.57:0),c,_.x,_.y,_.z)}}return p()}var Dg=["bowtie","medal","lei"];function Ug(n,t,e){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,tor:f,tube:p,done:d}=ho(t);if(n==="bowtie"){i(f(.222,.04,44).scale(1,1.25,1),r,0,1.03,0);let y=e(.99)+.045;for(let m of[-1,1])i(ve(h(.1,26,18),g=>{let u=m*g.x/.1,_=.42+.58*Xn(-1,.75,u);g.x*=1.05,g.y*=.95*_,g.z*=.4*_,g.z+=.008*Math.sin(g.y*95)*Xn(.6,-.6,u)}),(g,u,_)=>g.copy(Math.hypot((u*24%1+1)%1-.5,(_*24%1+1)%1-.5)<.24?r:s),m*.105,1,y);i(h(.038).scale(.9,1.1,.8),a,0,1,y+.018)}if(n==="medal"){i(f(.222,.034,44).scale(1,1.35,1),s,0,1.035,0);for(let _ of[-1,1]){let x=new We(.058,1,.012,2,14,1);i(ve(x,M=>{let S=.5-M.y,w=1.04-S*(1.04-.7),T=M.x;M.set(_*.17*(1-S)+T,w,e(w)*Math.cos(Math.min(1,.2*(1-S)/.3))+.02+M.z-.03*(1-S))}),(M,S,w)=>{let T=Math.abs(S-_*.17*(1-(1.04-w)/.3400000000000001));M.copy(T<.013?r:s)})}let m=e(.62)+.035,g=-.05;((_,x,M,S)=>i(new Ut(_,_,x,44).rotateX(wt/2+g),M,0,.62,m+S))(.115,.03,l,0),i(new Zt(.108,.014,10,44).rotateX(g),"#f0c35a",0,.62,m+.014),i(h(.055,22,14).scale(1.05,.62,.32),"#fff0b8",-.015,.62,m+.02),i(new Ie(.036,.05,4).rotateZ(wt/2).scale(1,1,.35),"#fff0b8",.052,.62,m+.02),i(h(.007,8,6),"#6b4708",-.045,.628,m+.036),i(f(.02,.007,18).rotateX(wt/2),l,0,.742,m-.005)}if(n==="lei"){let y=[s,r,c,o("#ffd23f",.75)],m=15;for(let g=0;g<2;g++)for(let u=0;u<m;u++){let _=(u+g*.5)/m*2*wt,x=.235+g*.035,M=.055*Math.max(0,Math.sin(_))+g*.055,S=y[(u+g*2)%4],w=[],T=Math.cos(_)*x,A=Math.sin(_)*x,v=new Qn().setFromUnitVectors(co(0,0,1),co(Math.cos(_),.3-g*.45,Math.sin(_)).normalize());for(let b=0;b<5;b++){let R=b/5*2*wt+u,U=h(.031,10,8).scale(1,.72,.4).translate(.03,0,0).rotateZ(R).applyQuaternion(v);i(U,S,T,1.065-M,A)}i(h(.014,8,6).translate(0,0,.012).applyQuaternion(v),"#ffc531",T,1.065-M,A)}}return d()}var Ng=["stripe","dots","check","zig","candy","race","fair","leo"],Fg=["stripe","check","zig","fair","leo"];function Bg(n,t,e,i){let{add:s,M:r,W:o,mix:a,deep:c,light:l,ball:h,tor:f,tube:p,fuzz:d,done:y}=ho(t),m=(u,_,x,M,S,w,T={})=>{let A=ve(new We(1,1,1,8,40,1),v=>{let b=.5-v.y,R=x+(M-x)*b,U=v.x*S*(1+(T.flare||0)*b),F=u+(_-u)*b+U,V=i(R);v.set(F,R,e(R)-V+Math.sqrt(Math.max(.001,V*V-F*F))+.03+v.z*(T.thick||.034)+(T.off||0)+.006*Math.sin(b*11+F*9))});s(A,w)},g=(u,_,x,M,S,w=.085)=>{for(let T=0;T<M;T++){let A=u+((T+.5)/M-.5)*x,v=i(_);s(new Ut(.0085,.011,w,6),S,A,_-w/2+.008,e(_)-v+Math.sqrt(Math.max(.001,v*v-A*A))+.03)}};if(n==="stripe"){let u=(_,x)=>Math.floor((_-.02)/.105)%2?o:r;s(ve(new Zt(.215,.05,14,72).rotateX(wt/2),_=>{_.y=_.y*1.7-.03*Math.max(0,_.z/.2)}),(_,x,M,S)=>_.copy(Math.sin(Math.atan2(S,x)*7)>0?r:o),0,1.045,0);for(let _ of[-1,1]){let x=_>0?.42:.36;m(_*.125,_*.15,1.05,x,.165,(M,S,w)=>M.copy(u(w)),{thick:.036}),g(_*.15,x,.16,8,o)}}if(n==="dots"){let u=(x,M,S)=>{let w=S/.066,T=M/.076+(Math.floor(w)&1)*.5;x.copy(Math.hypot(T-Math.floor(T)-.5,(w-Math.floor(w)-.5)*.87)<.27?o:r)};s(ve(new Zt(.222,.036,14,60).rotateX(wt/2),x=>{let M=Math.atan2(x.z,x.x);x.y=x.y*1.5+.007*Math.sin(M*9)}),r,0,1.035,0);let _=ve(new rn(2,1,60,56),x=>{let M=.5-x.y,S=1.045-.4*M-.035*(1-M)*(1-x.x*x.x),w=x.x*1.25*Math.pow(1-M,.8),T=Math.max(.24,i(S));x.set(Math.sin(w)*T,S,e(S)-i(S)+Math.cos(w)*T+.034+.011*Math.sin(w*9)*(1-M)+.02*M)});s(_,u),s(ve(_.clone(),x=>{x.z-=.012}).scale(1,1,1),c),s(h(.045).scale(1.1,.9,.8),r,0,1.03,-.25);for(let x of[-1,1])s(ve(new Ie(.06,.2,14,6),M=>{M.z*=.3}).rotateZ(x*.75),r,x*.075,.95,-.29)}if(n==="check"){let u=a("#0a0c12",.62),_=a("#f7f0df",.72),x=S=>(w,T,A,v)=>{let b=(Math.atan2(v,T)/(2*wt)*13+20)%1,R=(A*9.5+20)%1,U=b<.42?1:0,F=R<.42?1:0;w.copy(U&&F?u:U||F?a("#0a0c12",.3):r),(Math.abs(b-.71)<.045||Math.abs(R-.71)<.05)&&w.copy(_)},M=(S,w,T,A,v)=>s(ve(new Zt(S,w,26,150).rotateX(wt/2),b=>{let R=Math.atan2(b.z,b.x),U=1+.035*Math.sin(R*5+A*40)+.02*Math.sin(R*11);b.x*=U,b.z*=U,b.y=b.y*1.12+A*b.x-v*Math.max(0,Math.sin(R))}),x(S),0,T,.012);M(.222,.068,1.095,.1,0),M(.272,.076,1,-.09,.05)}if(n==="zig"){let u=A=>.83-.25*Math.pow(Math.abs(Math.sin(A)),2.2),_=(A,v)=>{let R=1.075+(u(A)-1.075)*v,U=Math.max(.205+.03*v,i(R)*1.02+.05+.012*Math.sin(A*11)*v);return[Math.cos(A)*U,R,Math.sin(A)*U+(Math.sin(A)>0?e(R)-i(R):0)*Math.abs(Math.sin(A))]},S=new rn(1,1,132,40),w=[];ve(S,A=>{let v=-(A.x+.5)*2*wt,b=.5-A.y,R=_(v,b);w.push([v,b]),A.set(...R)});let T=0;s(S,A=>{let[v,b]=w[T++],R=b*5.2+.42*Math.abs((v/(2*wt)*18%1+1)%1-.5)*2;A.copy([r,o,r,c,r,o,l][Math.floor(R+.2)%7])}),s(f(.21,.034).scale(1,1.3,1),c,0,1.075,0);for(let A=0;A<76;A++){let v=A/76*2*wt,b=_(v,1);s(new Ut(.007,.0095,.062,5),A%2?o:r,b[0],b[1]-.026,b[2])}}if(n==="candy"){let _=x=>{let M=[];for(let S=0;S<=160;S++){let w=S/160*2*wt,T=w*7+x*wt,A=.232+.031*Math.cos(T);M.push([Math.cos(w)*A,1.04+.036*Math.sin(T)-.045*Math.max(0,Math.sin(w)),Math.sin(w)*A])}return M};s(p(_(0),.039,.039,220,10),r),s(p(_(1),.039,.039,220,10),"#fbf8f1");for(let x of[-1,1]){let S=e(.74)+.045,w=[],T=x*.085;w.push([T+x*.012,.56,S+.012],[T,.7,S],[T,.82,S-.02]);for(let R=1;R<=7;R++){let U=R/7*wt;w.push([T+x*.062*(1-Math.cos(U)),.83+.07*Math.sin(U)-(R===7?.02:0),S-.028])}let A=p(w,.029,.029,90,12),v=[];for(let R=0;R<=90;R++)for(let U=0;U<=12;U++)v.push((R/90*8+U/12)%1<.5?1:0);let b=0;s(A,R=>R.set(v[b++]?r:"#fbf8f1"));for(let[R,U]of[[w[0],0],[w[w.length-1],1]])s(h(.029,12,10),U?r:"#fbf8f1",...R);s(p([[T+x*.03,1,e(.98)+.03],[T+x*.05,.95,S-.02],[T+x*.06,.905,S-.03]],.008),c)}}if(n==="race"){s(ve(new Zt(.218,.05,16,72).rotateX(wt/2),u=>{let _=Math.atan2(u.z,u.x);u.y=u.y*1.25+.008*Math.sin(_*8)}),(u,_,x,M)=>u.copy(Math.abs(x-1.04)<.017?o:r),0,1.04,0),s(h(.066).scale(.85,1,1),c,.2,1.03,-.13);for(let[u,_,x,M]of[[.62,.1,.5,0],[.48,-.1,.66,2]]){let S=[],w=ve(new We(1,1,1,60,24,1),A=>{let v=A.x+.5,b=A.y,R=.125+.085*v,U=.075*v*Math.sin(v*9+M);S.push([v,b]),A.set(.22+x*v*.75+U*.9+A.z*.022,1.03+_*v+b*R+U*.55,-.14-u*v*.9+A.z*.012)}),T=0;s(w,A=>{let[v,b]=S[T++];A.copy(v>.86?(Math.floor((v-.86)/.047)+Math.floor((b+.5)*4))%2?o:new rt("#15181d"):Math.abs(b)<.13?o:r)})}}if(n==="fair"){let u=(x,M)=>{let S=Math.abs(x-.5),w=Math.abs(M-.5),T=Math.max(S,w),A=Math.min(S,w);return T<.42&&(A<.055||Math.abs(S-w)<.06)||Math.abs(T+A-.36)<.05&&A>.07},_=[];for(let x=0;x<=34;x++){let M=x/34;_.push(new $(.252+.062*Math.sin(M*wt)+.062*(1-M)**2,.885+.285*M))}s(new gs(_,200),(x,M,S,w)=>{let T=(S-.885)/.285,A=(Math.atan2(w,M)/(2*wt)*9+9.75)%1,v=T<.1||T>.9;x.copy(v||T>.14&&T<.18||T>.82&&T<.86||T>.2&&T<.8&&u(A,(T-.2)/.6)?o:r)},0,0,.012),s(f(.256,.026,60),o,0,1.165,.012),s(f(.314,.026,60),o,0,.89,.012);for(let[x,M]of[[-1,.66],[1,.59]]){let S=e(M)+.06;s(p([[x*.03,.93,.33],[x*.05,.82,e(.82)+.04],[x*.075,M+.05,S]],.011),o),s(d(.072),x>0?o:r,x*.078,M,S+.012)}}if(n==="leo"){let u=a("#e8c48a",.45),_=new rt("#1d130d"),x=[];for(let v=0;v<72;v++)x.push([v*.7549%1*2*wt,(v*.5698+.13)%1*2*wt,v]);let M=(v,b)=>1+.045*Math.sin(v.x*95+b)*Math.sin(v.y*88)*Math.sin(v.z*97+1)+.04*Math.sin(v.x*51+v.y*63+v.z*47),S=(v,b,R)=>v.copy(b<.022?a("#5a3413",.6):b<.042&&Math.sin(R*2)>-.7?_:u),w=.275,T=.093,A=new Zt(w,T,40,190).rotateX(wt/2);s(ve(A,v=>{let b=M(v,0),R=Math.atan2(v.z,v.x),U=Math.cos(R)*w,F=Math.sin(R)*w;v.set(U+(v.x-U)*b,v.y*b*1.08-.06*Math.max(0,Math.sin(R)),F+(v.z-F)*b)}),(v,b,R,U)=>{let F=Math.atan2(U,b),V=Math.atan2(R-1.03+.06*Math.max(0,Math.sin(F)),Math.hypot(b,U)-w),k=9,H=0;for(let[j,B,st]of x){let dt=F-j,ft=V-B;dt-=2*wt*Math.round(dt/(2*wt)),ft-=2*wt*Math.round(ft/(2*wt));let Ot=Math.hypot(dt*w,ft*T);Ot<k&&(k=Ot,H=Math.atan2(ft,dt)+st)}S(v,k,H)},0,1.03,0);for(let v of[-1,1]){let b=v>0?.43:.5,R=.96,U=ve(new yt(1,48,60),F=>{let V=R-b/2+F.y*b/2,k=M(F,v);F.set(v*.115+F.x*.093*k,V,e(Math.max(.3,V))+.012+F.z*.062*k)});s(U,(F,V,k)=>{let H=9,j=0;for(let B=0;B<22;B++){let st=V-v*.115-((B*.7549+.2)%1-.5)*.19,dt=k-(R-b*((B*.5698+.1)%1)),ft=Math.hypot(st,dt);ft<H&&(H=ft,j=Math.atan2(dt,st)+B)}S(F,H,j),k<R-b+.075&&F.copy(_)})}s(new Zt(.036,.012,10,26),"#e0ac3c",0,.96,.372)}return y()}var Og=["surf","balloons","guitar","key","sushi","chick"],zg=[0,.64,-.36];function kg(n,t,e){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,dome:f,tor:p,tube:d,fuzz:y,done:m}=ho(t),g=u=>{let _=new Zt(.24,.02,8,26,wt*1.1).rotateY(wt/2).rotateX(-.1);i(_,a,u*.2,.73,-.14)};if(n==="surf"){let u=ve(h(1,40,60),_=>{let x=_.y,M=.205*Math.pow(Math.max(0,1-x*x),.08)*(1-.12*x);_.set(_.x*M,x*.72,_.z*.032+.05*x*x)});i(u.rotateZ(.22),(_,x,M,S)=>{let w=x*Math.cos(.22)+(M-.72)*Math.sin(.22),T=(M-.72)*Math.cos(.22)-x*Math.sin(.22);_.copy(Math.abs(w)<.012?a:T>.36&&T<.42||T>.46&&T<.49||T<-.3?r:s)},0,.72,-.475),i(new Ie(.07,.17,4).scale(.16,1,1).rotateX(-1.9).rotateZ(.22),a,.12,.2,-.53),i(d([[-.3,.92,-.1],[-.18,.95,-.36],[0,.9,-.53],[.2,.8,-.38],[.33,.72,-.12]],.017),a);for(let _ of[-1,1])g(_)}if(n==="balloons"){let u=[[-.27,1.82,-.5,s,.215],[.25,1.98,-.56,c,.225],[.02,2.24,-.42,o("#05070c",.22),.21]];for(let[_,x,M,S,w]of u)i(ve(h(w,30,24),T=>{let A=Math.max(0,-T.y/w);T.x*=1-.32*A*A,T.z*=1-.32*A*A,T.y*=1.16}),S,_,x,M),i(new Ie(.026,.035,12),S,_,x-w*1.2,M),i(h(w*.17).scale(.7,1.3,.3),"#ffffff",_-w*.42,x+w*.5,M+w*.78),i(d([[_,x-w*1.2,M],[_*.75,x-w-.3,M+.03],[_*.2,1.15,-.46],[0,.82,-.4]],.005,.005,26,5),"#e9eef1");i(h(.045),l,0,.8,-.4);for(let _ of[-1,1])g(_),i(d([[_*.2,.86,-.32],[_*.1,.82,-.39],[0,.8,-.4]],.02),a)}if(n==="guitar"){let u=new ii;u.moveTo(0,-.24),u.bezierCurveTo(.2,-.26,.25,-.05,.13,.02),u.bezierCurveTo(.09,.06,.16,.12,.17,.24),u.bezierCurveTo(.12,.2,.06,.17,0,.17),u.bezierCurveTo(-.06,.17,-.12,.2,-.17,.24),u.bezierCurveTo(-.16,.12,-.09,.06,-.13,.02),u.bezierCurveTo(-.25,-.05,-.2,-.26,0,-.24);let _=[],x=(M,S,w=0,T=0,A=0)=>{M.translate(w,T,A),_.push([M,S])};x(new Hs(u,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:14}),s),x(new un(.056,.62,.032,2,.01),"#3b2416",0,.42,.08),x(new un(.1,.15,.03,2,.012),a,0,.79,.075);for(let M of[-.08,0,.07])x(new un(.1,.026,.016,2,.006),"#14161a",0,M,.07);x(new un(.12,.024,.026,2,.008),"#dfe5ea",0,-.145,.074);for(let M=0;M<7;M++)x(new We(.056,.006,.004),"#d9c48a",0,.26+M*.062,.098);for(let M=0;M<4;M++)x(new Ut(.0022,.0022,.88,4),"#ffffff",(M-1.5)*.012,.29,.1);for(let M of[-1,1])for(let S=0;S<3;S++)x(h(.014,8,6),"#dfe5ea",M*.063,.745+S*.045,.075);for(let[M,S]of _)M.rotateY(wt).rotateZ(-.7).translate(-.07,.56,-.41),i(M,S);i(d([[-.22,.44,-.42],[-.4,.62,-.12],[-.3,.82,.24],[.02,.98,.29],[.24,1,.06],[.24,.94,-.3],[.2,.86,-.42]],.018,.018,50),r)}if(n==="key"&&(i(new Ut(.075,.095,.045,26).rotateX(wt/2),s,0,.64,-.4),i(new Zt(.075,.012,10,28),l,0,.64,-.425)),n==="sushi"){{let x=new We(1,1,1,44,60,4),M=ve(x,S=>{let w=S.x*2,T=S.y*2,A=S.z+.5,v=Math.pow(Math.max(0,1-Math.abs(w)**6),.35)*Math.pow(Math.max(0,1-Math.abs(T)**7),.35),b=.62+T*.52,R=w*1.08,U=e(b)*.98+.03+(1-A)*.13*(.25+.75*v);S.set(Math.sin(R)*U,b,-Math.cos(R)*U-0)});i(M,(S,w,T,A)=>{let v=Math.sin((T+.55*Math.abs(w))*46);S.set("#ff7f4a").lerp(new rt("#ffd9c2"),Xn(.72,.92,v))})}let u=[];for(let x=0;x<=12;x++){let M=.5+x/12*.2;u.push(new $(e(M),M))}let _=new gs(u,72);i(ve(_,x=>{let M=Math.atan2(x.x,-x.z),S=Xn(1.35,.95,Math.abs(M)),w=1+(.025+S*.155)/Math.hypot(x.x,x.z);x.x*=w,x.z=x.z*w+.05*(1-S)}),(x,M,S,w)=>x.set("#17301f").lerp(new rt("#2c5236"),.5+.5*Math.sin(M*70+S*120)*Math.sin(w*90)))}if(n==="chick"){let u=new rt("#aab4bd"),_=new rt("#c9d1d8");i(y(.2,.95,1.15,.85),(x,M,S)=>x.copy(u).lerp(_,Xn(.6,.85,S)),0,.74,-.47),i(h(.135,30,22),(x,M,S,w)=>{let T=Math.abs(M),A=-(w+.49),v=A>.03&&S<1.075&&T<.12&&Math.hypot(T-.05,S-1.02)<.075;x.set(v?"#f3f4f2":"#22272d")},0,1.02,-.49);for(let x of[-1,1])i(h(.02,12,10),"#0c0e11",x*.052,1.035,-.612),i(h(.0065,6,5),"#ffffff",x*.048,1.043,-.63),i(y(.07,.4,1.2,.8).rotateZ(x*.55),u,x*.2,.86,-.47);i(new Ie(.022,.055,12).rotateX(-wt/2),"#2a2622",0,1.005,-.64),i(ve(new yt(.265,36,20,0,2*wt,wt*.45,wt*.55),x=>{x.y*=1.2,x.z*=.88}),s,0,.75,-.45),i(p(.262,.022,44).scale(1,1,.88),c,0,.765,-.45);for(let x of[-1,1])g(x)}return m()}function Gg(){let{add:n,gold:t,ball:e,done:i}=ho(0),s="#f0c35a";n(new Ut(.024,.024,.24,16).rotateX(wt/2),t,0,0,-.14);for(let r of[-1,1])n(new Zt(.088,.03,12,34).scale(1,.9,.8),s,r*.115,0,-.29);return n(e(.045),t,0,0,-.28),i()}var Ga=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,$2=(n,t,e)=>n+(t-n)*e,Yg=n=>Math.min(1,Math.max(0,n)),wn=(n,t,e)=>(e=Yg((e-n)/(t-n)),e*e*(3-2*e));function bs(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=_=>n[Math.min(n.length-1,Math.max(0,_))],[s,r]=i(e),[o,a]=i(e+1),[c,l]=i(e-1),[h,f]=i(e+2),p=o-s,d=Yg((t-s)/p),y=e?(a-l)/(o-c)*p:a-r,m=e<n.length-2?(f-r)/(h-s)*p:a-r,g=d*d,u=g*d;return r*(2*u-3*g+1)+y*(u-2*g+d)+a*(3*g-2*u)+m*(u-g)}var Uh=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],Nh=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],Ti=1.42,$i=.735;function Lh(n,t,e,i){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let f=$2(n,t,l/e),p=h/i*2*Math.PI-Math.PI,d=Math.cos(p),y=Math.sin(p),m=Math.max(.002,bs(Uh,f)),g=1+.1*wn(.03,.22,f)*(1-wn(.45,.68,f))*Math.max(0,d),u=1-.07*wn(.1,.4,f)*(1-wn(.6,.75,f))*Math.max(0,-d),_=f>.8?1.07:1,x=1+.025*wn(.35,.55,f)*(1-wn(.6,.7,f))*Math.pow(Math.max(0,d),8);s.push(y*m*(f>.78?.92:1.02),f*Ti,bs(Nh,f)+d*m*g*u*_*x*.97),r.push(h/i,f)}for(let l=0;l<e;l++)for(let h=0;h<i;h++){let f=l*(i+1)+h,p=f+i+1;o.push(f,f+1,p,p,f+1,p+1)}let a=new pe;a.setAttribute("position",new Bt(s,3)),a.setAttribute("uv",new Bt(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=e;l++){let h=l*(i+1),f=h+i,p=c.getX(h)+c.getX(f),d=c.getY(h)+c.getY(f),y=c.getZ(h)+c.getZ(f),m=Math.hypot(p,d,y)||1;c.setXYZ(h,p/m,d/m,y/m),c.setXYZ(f,p/m,d/m,y/m)}return a}function Fe(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new rt;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new de(i,3)),n}var gd=new rt("#141920"),J2=new rt("#2b353f"),K2=new rt("#e9ebe8");function Vg(n,t=18,e=24){let i=new yt(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),f=s.getZ(c),p=(1-h)/2,d=.118*(1-.28*p)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*p-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*f)*(1-.45*p)+n*.05*Math.sin(p*2.7),-p*.7+.06,f*d-.13*p*p+.02*Math.sin(p*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return Fe(i,(c,l,h,f)=>{let p=o[a++];c.copy(p>-.12?gd:K2),p<=-.12?c.lerp(gd,wn(.52,.66,-h)*.8+wn(.055,.1,Math.abs(f+.13*h*h))*.6):c.lerp(J2,wn(.02,.1,f))})}function j2(){let n=new rt("#120d0c"),t=[],e=(i,s,r,o,a,c)=>{let l=new rt(a),h=new yt(1,20,16),f=h.attributes.position;for(let p=0;p<f.count;p++){let d=Math.max(0,f.getZ(p)),y=1-.62*d*d;f.setXYZ(p,f.getX(p)*i*y,f.getY(p)*i*c*y-r*d*d*d,f.getZ(p)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),Fe(h,(p,d,y,m)=>p.copy(l).lerp(n,wn(.25,.8,(m-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var xd=1.232,Ji=.74;function pd(n,t=1){let e=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*Ji),c.translate(i*Math.sin(Ji)*.186,0,.03+Math.cos(Ji)*.186),e.push(c)};if(n==="happy"){let c=new Zt(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(Fe(c,l=>l.set("#eef2f4")));continue}let r=new Zt(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(Fe(r,c=>c.set("#f3f5f4")));let o=new yt(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(Fe(o,(c,l,h)=>{let f=Math.hypot(l,h);c.set("#4b2a18").lerp(new rt("#050405"),1-wn(.0165,.0195,f)).lerp(new rt("#0a0708"),wn(.026,.031,f))}));let a=new yt(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(Fe(a,c=>c.set("#ffffff")))}return Je(e)}var Zg=(n,t,e=0,i=0)=>(n.rotateY(t*Ji),n.translate(t*Math.sin(Ji)*(.186+i),e,.03+Math.cos(Ji)*(.186+i)),n),Q2=n=>Fe(new gn(.0125,.062,4,10).rotateZ(Math.PI/2),t=>t.set("#f3f5f4"));function tS(){let n=[];for(let t of[-1,1])for(let e of[-1,1])n.push(Fe(Zg(new gn(.0105,.062,4,8).rotateZ(e*Math.PI/4),t,0,.012),i=>i.set("#f6f8f8")));return Je(n)}function eS(){let n=new yt(.05,20,14).scale(.86,1,.5),t=new yt(.03,14,10).scale(1,.55,.5).translate(0,-.022,.014);return Je([Fe(n,e=>e.set("#3a0d10")),Fe(t,e=>e.set("#e2606a"))])}var Va="#f3ecd9",Ha=(n,t,e,i,s,r=0,o=0)=>{let a=[new gn(n,t,4,10)];for(let c of[-1,1])for(let l of[-1,1])a.push(new yt(n*1.35,10,8).translate(l*n*.8,c*(t/2+n*.4),0));return Fe(Je(a.map(c=>c.index?c.toNonIndexed():c)).rotateX(r).rotateZ(o).translate(e,i,s),c=>c.set(Va))};function nS(){let n=[];for(let t=0;t<7;t++)n.push(Fe(new yt(.05,12,8).scale(1.1,.62,1).translate(0,.28+t*.1,-.1+.06*Math.sin(t*.5)).toNonIndexed(),e=>e.set(Va)));for(let t=0;t<5;t++){let e=[.17,.23,.25,.23,.17][t];n.push(Fe(new Zt(e,.022,8,26,Math.PI*1.72).rotateZ(Math.PI*1.64).rotateX(Math.PI/2).scale(1,1,.82).translate(0,.42+t*.095,.07).toNonIndexed(),i=>i.set(Va)))}n.push(Fe(new Zt(.13,.038,10,22).rotateX(1.25).translate(0,.25,-.03).toNonIndexed(),t=>t.set(Va)));for(let t of[-1,1])n.push(Ha(.026,.15,t*.14,.13,.05,.2,t*.12),Ha(.024,.2,t*.15,.025,.12,Math.PI/2));return Je(n)}function iS(){let n=new yt(.185,28,22),t=n.attributes.position;for(let i=0;i<t.count;i++)t.getY(i)<-.05&&t.setX(i,t.getX(i)*.82);n.computeVertexNormals();let e=[Fe(n.translate(0,.16,.02).toNonIndexed(),i=>i.set(Va))];for(let i of[-1,1])e.push(Fe(Zg(new yt(.062,18,14).scale(1,1.06,.4),i,xd-$i*Ti,-.004).toNonIndexed(),s=>s.set("#1a1412")));for(let[i,s,r]of[[.04,.165,.17],[.032,.125,.13]])e.push(Fe(new Ie(i,r,14).rotateX(Math.PI/2).translate(0,s,.25).toNonIndexed(),o=>o.set("#d8c9a4")));return Je(e)}function sS(){return Je([Ha(.024,.2,0,-.12,0),Ha(.021,.18,0,-.37,-.02,.15),...[-1,0,1].map(n=>Ha(.013,.09,n*.032,-.55,-.05,.25,n*.25))])}function rS(){let n=Je(j2());return n.translate(0,-$i*Ti,0),n}function oS(n,t){if(!n||n==="none")return null;if(Ag.includes(n))return Rg(n,t);let e=[],i=(m,g,u=0,_=0,x=.03)=>{m.translate(u,_,x),e.push(Fe(m,typeof g=="function"?g:M=>M.set(g)))},s=new rt(vi[t]),r=new rt("#f4f1ea"),o=(m,g)=>s.clone().lerp(new rt(m),g),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",f=(m,g,u)=>{let _=new yt(m,32,18,0,Math.PI*2,0,Math.PI/2);return _.scale(1,g,1),_.translate(0,u,0),_},p=(m,g)=>new Zt(m,g,12,40).rotateX(Math.PI/2),d=m=>{let g=new yt(m,22,16),u=g.attributes.position;for(let _=0;_<u.count;_++){let x=u.getX(_)/m,M=u.getY(_)/m,S=u.getZ(_)/m,w=1+.13*Math.sin(x*11+1)*Math.sin(M*12)*Math.sin(S*10+2)+.07*Math.sin(x*23+S*19);u.setXYZ(_,x*m*w,M*m*w,S*m*w)}return g.computeVertexNormals(),g};if(n==="beanie"&&(i(f(.196,.98,.235),(m,g,u)=>m.copy(Math.sin(u*62)>.55?r:s)),i(p(.19,.031).scale(1,1.45,1),a,0,.24),i(d(.052),r,0,.458)),n==="santa"){let m=new Ie(.185,.36,30,14),g=m.attributes.position;for(let u=0;u<g.count;u++){let _=(g.getY(u)+.18)/.36,x=1+.05*Math.sin(_*16)*(1-_);g.setX(u,g.getX(u)*x+.2*_*_),g.setZ(u,g.getZ(u)*x),g.setY(u,g.getY(u)-.1*_*_*_)}m.computeVertexNormals(),i(m,s,0,.43),i(p(.186,.042),r,0,.255),i(d(.052),r,.205,.515)}if(n==="bow"){for(let m of[-1,1]){let g=new yt(.085,20,14),u=g.attributes.position;for(let _=0;_<u.count;_++){let x=Math.abs(u.getX(_))/.085,M=m*u.getX(_)<0?1-.55*x:1;u.setY(_,u.getY(_)*.8*M),u.setZ(_,u.getZ(_)*.42*M)}g.computeVertexNormals(),g.rotateZ(m*.32),i(g,(_,x,M)=>_.copy(s).lerp(a,.5*Math.max(0,Math.sin(M*160))**6),m*.083,.378,.07)}i(new yt(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new Ie(.115,.33,30,24),(m,g,u)=>m.copy(Math.sin(u*52)>.1?s:r),0,.485),i(d(.04),r,0,.652)),n==="prop"&&(i(f(.194,.8,.245),(m,g,u,_)=>m.copy(Math.floor((Math.atan2(_-.03,g)/Math.PI+1)*3+.001)%2?s:r)),i(new Ut(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new Ut(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new Zt(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let m of[-1,1]){let g=new Ut(.07,.064,.05,26);g.rotateZ(Math.PI/2*-m),i(g,s,m*.205,.19);let u=new Zt(.052,.017,10,26).rotateY(Math.PI/2);i(u,"#17191e",m*.185,.19)}}if(n==="top"&&(i(new Ut(.225,.225,.016,40),c,0,.3),i(new Zt(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new Ut(.152,.134,.25,40),c,0,.43),i(new Ut(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(f(.198,.85,.24),o("#8f979f",.35)),i(p(.195,.021),h,0,.245);let m=new Zt(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(m,h,0,.24);for(let g of[-1,1]){let u=new Ie(.045,.22,16,10),_=u.attributes.position;for(let x=0;x<_.count;x++){let M=(_.getY(x)+.11)/.22;_.setX(x,_.getX(x)+g*-.09*M*M)}u.computeVertexNormals(),u.rotateZ(-g*.85),i(u,"#e6d8b8",g*.24,.345)}}if(n==="crown"){i(new Ut(.155,.145,.07,36,1),h,0,.345),i(f(.142,.55,.355),s);for(let m=0;m<6;m++){let g=m/6*6.283;i(new Ie(.042,.11,10),h,Math.cos(g)*.137,.42,.03+Math.sin(g)*.137),i(new yt(.019,12,10),l,Math.cos(g)*.137,.482,.03+Math.sin(g)*.137)}}if(n==="chef"){i(new Ut(.185,.19,.15,36),(m,g,u)=>m.copy(u<.285?s:r),0,.3);for(let m=0;m<7;m++){let g=m/7*6.283;i(new yt(.105,18,14),r,Math.cos(g)*.125,.44+.015*Math.sin(m*2),.03+Math.sin(g)*.125)}i(new yt(.15,20,16),r,0,.48)}if(n==="cowboy"){let m=new Ut(.33,.33,.016,44,1),g=m.attributes.position;for(let M=0;M<g.count;M++){let S=g.getX(M)/.33;g.setY(M,g.getY(M)+.13*S*S*S*S+.03*Math.abs(S)),g.setX(M,g.getX(M)*.92)}m.computeVertexNormals();let u=o("#6b4323",.62);i(m,u,0,.27);let _=new Ut(.13,.175,.2,36,6),x=_.attributes.position;for(let M=0;M<x.count;M++){let S=(x.getY(M)+.1)/.2;x.setY(M,x.getY(M)-.05*S*Math.exp(-((x.getX(M)/.05)**2))),x.setX(M,x.getX(M)*(1-.12*S))}_.computeVertexNormals(),i(_,u,0,.37),i(new Ut(.168,.176,.04,36,1,!0),s,0,.3),i(new yt(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let m=new Ut(.3,.3,.018,48,1),g=m.attributes.position;for(let u=0;u<g.count;u++){let _=Math.atan2(g.getZ(u),g.getX(u)),x=Math.hypot(g.getX(u),g.getZ(u))/.3;g.setY(u,g.getY(u)+x*x*(.075+.085*Math.cos(3*_-Math.PI/2+Math.PI)))}m.computeVertexNormals(),i(m,(u,_,x,M)=>u.copy(Math.hypot(_,M-.03)>.275?s:c),0,.27),i(f(.18,.85,.27),c),i(new yt(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let u of[-1,1])i(new yt(.0115,8,8),"#0a0a0c",u*.017,.35,.219),i(new Ut(.009,.009,.13,6).rotateZ(u*.95),r,0,.305,.205)}if(n==="wizard"){let m=new Ie(.17,.5,34,18),g=m.attributes.position;for(let _=0;_<g.count;_++){let x=(g.getY(_)+.25)/.5;g.setX(_,g.getX(_)*(1+.05*Math.sin(x*24))-.13*x*x*x),g.setZ(_,g.getZ(_)*(1+.05*Math.sin(x*24))-.05*x*x)}m.computeVertexNormals();let u=o("#0b0a26",.5);i(m,u,0,.5),i(new Ut(.3,.31,.016,44),u,0,.262),i(new Ut(.163,.172,.045,34,1,!0),h,0,.292);for(let _=0;_<9;_++){let x=_*2.4,M=.36+_*.032,S=.172*(1-(M-.25)/.5)+.006;i(new fa(.017),"#ffe27a",Math.cos(x)*S-.13*((M-.25)/.5)**3,M,.03+Math.sin(x)*S)}}if(n==="shark"){let m=o("#5d7384",.55),g=new yt(.235,36,24,0,Math.PI*2,0,Math.PI*.56),u=g.attributes.position;for(let x=0;x<u.count;x++){let M=u.getZ(x)/.235;u.setZ(x,u.getZ(x)*(M>0?1.28:1.1)),u.setY(x,u.getY(x)*(.98-.2*Math.max(0,M)))}g.computeVertexNormals(),i(g,m,0,.235);let _=new Ie(.085,.2,4).scale(.25,1,1);_.rotateX(-.45),i(_,m,0,.52,-.05);for(let x of[-1,1])i(new yt(.03,14,10),r,x*.165,.345,.15),i(new yt(.016,10,8),"#0a0a0c",x*.181,.35,.17);for(let x=0;x<15;x++){let M=-.35+x/14*3.84;i(new Ie(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(M)*.218,.178,.03+Math.sin(M)*(Math.sin(M)>0?.285:.24))}}if(n==="halo"&&(i(new Zt(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new Zt(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),l,0,.572)),n==="duck"){let m="#ffd02e";i(new yt(.125,26,18).scale(1,.78,1.2),m,0,.4,.02);let g=new Ie(.05,.11,14).rotateX(-.9);i(g,m,0,.46,-.13),i(new yt(.083,24,18),m,0,.545,.1),i(new yt(.034,16,10).scale(1.15,.45,1.3),"#ff7a1c",0,.532,.19);for(let u of[-1,1])i(new yt(.0145,10,8),"#0a0a0c",u*.04,.568,.166),i(new yt(.055,16,12).scale(.35,.7,1.15),"#f2b90f",u*.118,.415,0);i(p(.128,.02),s,0,.345,.02)}if(n==="cake"){i(new Ut(.175,.175,.13,40,6),(m,g,u)=>m.copy(u>.335&&u<.36?r:s),0,.345),i(new Ut(.18,.18,.02,40),r,0,.415),i(new Ut(.112,.112,.095,34,4),o("#ffffff",.55),0,.47);for(let m=0;m<10;m++)i(new yt(.02,12,8),r,Math.cos(m*.628)*.17,.405-m%2*.022,.03+Math.sin(m*.628)*.17);for(let m=0;m<5;m++){let g=Math.cos(m*1.257)*.07,u=.03+Math.sin(m*1.257)*.07;i(new Ut(.009,.009,.085,8),m%2?"#58c7ff":"#ff6fa5",g,.56,u),i(new yt(.015,10,8).scale(.8,1.5,.8),"#ffc53a",g,.62,u)}}if(n==="cactus"){let m=(u,_)=>{let x=u.attributes.position;for(let M=0;M<x.count;M++){let S=Math.atan2(x.getZ(M),x.getX(M)),w=1+.1*Math.cos(S*9);x.setX(M,x.getX(M)*w),x.setZ(M,x.getZ(M)*w)}return u.computeVertexNormals(),u},g="#2f8f4a";i(new Ut(.15,.115,.12,30),s,0,.345),i(p(.15,.018),l,0,.405),i(m(new gn(.075,.2,8,36)),g,0,.53);for(let u of[-1,1])i(new gn(.032,.07,6,16).rotateZ(1.571),g,u*.1,.5+u*.035),i(new gn(.034,.08,6,16),g,u*.145,.555+u*.035);for(let u=0;u<5;u++)i(new yt(.024,10,8),"#ff7ab8",Math.cos(u*1.257)*.027,.71,.03+Math.sin(u*1.257)*.027);i(new yt(.018,10,8),"#ffd83d",0,.722)}if(n==="ufo"){i(new yt(.21,40,16).scale(1,.24,1),"#aab4bd",0,.56),i(new yt(.1,28,18).scale(1,.95,1),l,0,.6),i(new Ut(.075,.12,.04,30),s,0,.51);for(let m=0;m<8;m++)i(new yt(.021,12,8),m%2?"#fff27a":s,Math.cos(m*.785)*.188,.562,.03+Math.sin(m*.785)*.188);i(new Ut(.006,.006,.09,6),"#5d666e",0,.72),i(new yt(.018,12,8),"#ff4d4d",0,.77)}if(!e.length)return null;let y=$g(e);return n!=="phones"&&(y.translate(0,-.24,0),y.rotateX(-.13),y.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),y}var $g=n=>Je(n.some(t=>!t.index)?n.map(t=>t.index?t.toNonIndexed():t):n),yd=n=>bs(Uh,n/Ti),Hg=n=>bs(Nh,n/Ti)+yd(n);function Wg(n,t){if(!n||n==="none")return null;if(Og.includes(n))return kg(n,t,yd);let e=[],i=(l,h,f=0,p=0,d=0)=>{l.translate(f,p,d),e.push(Fe(l,typeof h=="function"?h:y=>y.set(h)))},s=new rt(vi[t]),r=new rt("#f6f4ee"),o=(l,h)=>s.clone().lerp(new rt(l),h),a=o("#05070c",.5),c=(l,h,f,...p)=>new Ut(l,h,f,26,...p);if(n==="shades"){for(let h of[-1,1]){let f=new Zt(.06,.0125,10,30),p=new yt(.06,22,14).scale(1,1,.3);for(let y of[f,p])y.scale(1.12,.95,1),y.rotateY(h*.68),y.translate(h*.127,.19,.188);i(f,s),i(p,"#07080b");let d=new We(.012,.016,.2);d.rotateY(h*.12),i(d,s,h*.2,.2,.06)}let l=new Zt(.062,.011,8,16,Math.PI);i(l,s,0,.185,.232)}if(n==="pack"){let l=new un(.4,.46,.22,4,.08);i(l,s,0,.62,-.43),i(new un(.3,.2,.1,3,.04),a,0,.52,-.56),i(new un(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new yt(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let f=new Zt(.24,.024,8,26,Math.PI*1.1);f.rotateY(Math.PI/2),f.rotateX(-.1),i(f,a,h*.2,.73,-.14)}}if(n==="cape"){let f=new rn(1,1,26,16),p=f.attributes.position;for(let d=0;d<p.count;d++){let y=p.getX(d)*2,m=.5-p.getY(d),g=.97-m*.88,u=y*(1.12+.25*m),_=.235+.3*Math.pow(m,.55)+.035*Math.sin(y*13)*m;p.setXYZ(d,Math.sin(u)*_,g,-Math.cos(u)*_*1.02-.01)}f.computeVertexNormals(),i(f,(d,y,m)=>d.copy(s).lerp(r,m<.14?.8:0)),i(new Zt(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let l=new yt(.42,84,60),h=l.attributes.position;for(let f=0;f<h.count;f++){let p=h.getZ(f);h.setXYZ(f,h.getX(f)*.93,h.getY(f)*1.02,p>0?p*.1:p*.72)}l.computeVertexNormals(),i(l,(f,p,d,y)=>{let m=Math.atan2(d-.56,p),g=Math.hypot(p,d-.56),u=g<.17?Math.abs(g-.16)<.012:Math.abs(Math.sin(m*3))<.07||Math.abs(g-.33)<.014;f.copy(u?a:s).lerp(r,u?0:.12*(g<.16?1:0))},0,.56,-.24),i(new Zt(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let l of[-1,1])i(c(.1,.1,.4),s,l*.125,.62,-.44),i(new yt(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,l*.125,.82,-.44),i(c(.06,.1,.09),"#4b5058",l*.125,.375,-.44),i(c(.103,.103,.035),r,l*.125,.52,-.44);i(new un(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new yt(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="tube"&&i(new Zt(.47,.105,18,60).rotateX(Math.PI/2),(l,h,f,p)=>l.copy(Math.floor((Math.atan2(p,h)/Math.PI+1)*4%8)%2?r:s),0,.42,0),n==="fish"){let l=d=>d.rotateZ(.95).translate(0,.62,-.4),h=o("#9fc3d6",.35),f=new yt(1,34,22).scale(.15,.4,.1),p=r;i(l(f),(d,y,m,g)=>d.copy(h).lerp(p,Math.sin(y*60)*Math.sin(m*60)>.35?.35:0));for(let d of[-1,1])i(l(new Ie(.085,.2,16).scale(1,1,.3).rotateZ(Math.PI+d*.5).translate(d*.06,-.46,0)),a);i(l(new Ie(.07,.2,14).scale(1,1,.25).rotateZ(-1.2).translate(.16,.02,0)),a);for(let d of[-1,1])i(l(new yt(.032,14,10).translate(-.045,.25,d*.075)),r),i(l(new yt(.018,10,8).translate(-.045,.25,d*.099)),"#0a0a0c")}if(n==="wings")for(let l of[-1,1])for(let h=0;h<2;h++)for(let f=0;f<7;f++){let p=(h?.34:.56)*(1-f*.075),d=new yt(1,12,10).scale(.055,p/2,.016);d.translate(0,-p/2,0),d.rotateZ(l*(2.15-f*.235)),i(d,(y,m,g)=>y.copy(r).lerp(s,h?.55:.12),l*(.09+f*.012),.86-f*.012,-.37-h*.022)}return e.length?$g(e):null}var aS=n=>{let t=new yt(1,14,8);return t.scale(.17,.008,.03),Fe(t,e=>e.set(vi[n]).lerp(new rt("#fff"),.25))};function lS(n){let t=new Zt(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new rt(n),i=new rt("#fffaf0");return Fe(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function cS(){let n=new ii;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new da(n)}function hS(){let n=[];for(let e of[-1,1]){let i=new yt(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(Fe(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new gn(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(Fe(o,(c,l,h,f)=>c.set("#c0907f").lerp(new rt("#5a3f39"),wn(.03,0,h)*.6)));let a=new Ie(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(Fe(a,c=>c.set("#1b1615")))}}let t=new Ie(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(Fe(t,e=>e.copy(gd))),Je(n.map(e=>(e.index,e)))}function Jg(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,f=s/128,p=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,f*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(f*2))%2:n==="zig"?(f*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+f*2)%1<.45:n==="race"?Math.abs(f*2%1-.5)<.2:0;e[l]=e[l+1]=e[l+2]=Math.min(255,c),e[l+3]=p?0:255}let i=new ks(e,128,128);return i.wrapS=i.wrapT=fs,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=Mi,i.magFilter=mn,i.anisotropy=4,i.needsUpdate=!0,i}function Xg(n=1){let t=new Zt(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,c)=>{let l=new We(.125,r,.032,4,8,1),h=l.attributes.position;for(let f=0;f<h.count;f++){let p=.5-h.getY(f)/r,d=(1.02-p*r)/Ti,y=bs(Uh,d);h.setZ(f,h.getZ(f)+bs(Nh,d)+y*.97*(1+.1*(1-wn(.45,.68,d)))*Math.cos(Math.min(1,o/y))+.034+.008*Math.sin(p*9+o*20)),h.setX(f,h.getX(f)*(1+.12*p))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),e.push(l),n===1)for(let f=0;f<6;f++){let p=new Ut(.007,.009,.07,5),d=(1-r)/Ti;p.translate((f-2.5)*.023,-r/2-.03,bs(Nh,d)+bs(Uh,d)*1.04+.04),p.rotateZ(a),p.translate(o,1.02-r/2,c),e.push(p)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=Je(e);return s.computeVertexNormals(),s}var vs;function Kg(){let n=new $t({color:"#d8f1ff",transparent:!0,opacity:1,roughness:.04,envMapIntensity:1.6,depthWrite:!1});return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float gv = 1. - saturate(dot(normal, normalize(vViewPosition))); diffuseColor.a = .07 + .8 * pow(gv, 2.6) + .9 * smoothstep(.93, .97, dot(normal, normalize(vec3(-.45, .55, .7))));
 outgoingLight += .35 * pow(gv, 3.);
#include <opaque_fragment>`)},n}function Dh(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function Wa(){if(vs)return vs;let n=ci("skin_c",1),t=ci("skin_n"),e=s=>(s.translate(0,-$i*Ti,0),s),i=ci("ice_n");vs={body:{hi:Lh(0,$i+.035,44,44),lo:Lh(0,$i+.035,20,22)},head:{hi:e(Lh($i-.035,1,28,38)),lo:e(Lh($i-.035,1,15,22))},hg:rS(),feet:hS(),fl:[-1,1].map(s=>({hi:Vg(s),lo:Vg(s,8,10)})),scarf:{hi:Xg(),lo:Xg(.55)},eye:{hi:pd(),lo:pd("",.5)},happy:pd("happy"),prop:{},star:cS(),rings:{},hats:{},gear:{},pats:{},sheet:new $t({vertexColors:!0,roughness:.75,side:Pe}),mstar:new we({color:"#ffd83d",side:Pe,toneMapped:!1}),ring:new $t({vertexColors:!0,roughness:.28}),cloth:new $t({vertexColors:!0,roughness:.55}),wool:Dh(new $t({vertexColors:!0,roughness:1,bumpMap:Jg("solid"),bumpScale:2.6}),".7"),yarn:Dh(new $t({vertexColors:!0,roughness:1,side:Pe}),".6"),ball:new si(.36,4),skin:Nf(Dh(new $t({map:n,normalMap:t,normalScale:new $(.55,.55),roughness:.6}),"1.1")),wing:Dh(new $t({vertexColors:!0,normalMap:t,normalScale:new $(.45,.45),roughness:.55,side:Pe}),".8"),gloss:new $t({vertexColors:!0,roughness:.16}),foot:new $t({vertexColors:!0,roughness:.5}),ghost:new $t({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),coal:new $t({color:"#161413",roughness:1,normalMap:i,normalScale:new $(1.4,1.4)}),stone:new $t({color:"#8d949b",normalMap:i,normalScale:new $(2.2,2.2),roughness:.92}),mw:new $t({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new $(1.2,1.2)})};{let s=vs.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}vs.ball.computeVertexNormals()}return vs}function jg(n,t){let e=Wa(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=Jg(t),r=new $t({color:vi[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}function uS(n){let t=Wa(),e=t.coats||={};if(e[n])return e[n];let i=new rt(vi[n]),s=i.r*.3+i.g*.59+i.b*.11,r=(o,a)=>{let c=o.map?Nf(o.clone()):o.clone();return c.onBeforeCompile=l=>{l.uniforms.uTint={value:i},l.uniforms.uRim={value:a},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint; uniform float uRim;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`).replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>"coat",c};return e[n]={skin:r(t.skin,.8),wing:r(t.wing,.6),foot:r(t.foot,0)}}var fS=.05,dS=1.2;function pS(n,t){let e=Wa(),i=t.f===0?uS(n):e,s=new oe,r=new oe,o=new oe,a=new oe;s.add(r),r.add(o,a),o.scale.set(1.02,.9,1.02),a.position.y=.925,a.scale.setScalar(dS);let c=[],l=(k,H,j=o,B={})=>{let st=Pa(k,H,{receive:!0,...B});return st.base=H,j.add(st),c.push(st),st},h={cast:!0,mirror:!0};l(e.body,i.skin,o,h),l(e.feet,e.foot).scale.set(1.12,1.3,1.12);let f=Dg.includes(t.p),p=Ng.includes(t.p),d=f?l(e.gear[t.p+n]||=Ug(t.p,n,Hg),t.p==="medal"?e.ring:e.cloth,o,h):p?l(e.gear[t.p+n]||=Bg(t.p,n,Hg,yd),Fg.includes(t.p)?e.yarn:t.p==="candy"?e.ring:e.sheet,o,h):l(e.scarf,jg(n,"solid"),o,{mirror:!0});d.scale.set(p?1.03:1.12,p?1.06:1,p?1.03:1.12),p&&(d.position.y=-.05),d.tuck=f||p?.08:.45,l(e.head,i.skin,a,h),l(e.hg,e.gloss,a,{mirror:!0});let y=l(e.eye,e.gloss,a,{mirror:!0}),m=l(e.happy,e.gloss,a);y.position.y=m.position.y=xd-$i*Ti,m.visible=!1;let g=[l(e.fl[0],i.wing,o,{cast:!0}),l(e.fl[1],i.wing,o,{cast:!0})];g[0].position.set(-.335,.9,0),g[1].position.set(.335,.9,0),g.forEach(k=>k.scale.set(1.1,.92,1.1));let u=t.h&&t.h!=="none"?e.hats[t.h+n]||=oS(t.h,n):null,_=null;u&&l(u,["beanie","santa",...Cg].includes(t.h)?e.wool:e.cloth,a,h);let x=t.x&&t.x!=="none"&&t.x!=="shades"?e.gear[t.x+n]||=Wg(t.x,n):null;x&&l(x,t.x==="cape"||t.x==="wings"?e.sheet:e.cloth,o,h);let M=t.e&&t.e!=="none"?t.e:t.x==="shades"?"shades":null;if(M){let k=M==="shades"?e.gear[M+n]||=Wg(M,n):Pg.includes(M)?e.gear[M+n]||=Lg(M,n):null;k&&l(k,["shades","goggles","monocle"].includes(M)?e.gloss:e.cloth,a,h)}let S=t.h==="space"?l(e.bubble||=Ig(),e.glass||=Kg(),a,{order:4}):null,w=null;t.x==="key"&&(w=l(e.keyG||=Gg(),e.gloss,o,h),w.position.set(...zg)),t.h==="prop"&&(_=l(e.prop[n]||=aS(n),e.cloth,a),_.position.set(0,.515,0));let T=xd-$i*Ti,A=[-1,1].map(k=>{let H=new oe,j=l(e.brow||=Q2(),e.gloss,H);return H.rotation.y=k*Ji,H.position.set(k*Math.sin(Ji)*.2,T+.068,.03+Math.cos(Ji)*.2),a.add(H),H.visible=!1,H.b=j,H}),v=l(e.ko||=tS(),e.gloss,a),b=l(e.wail||=eS(),e.gloss,a);v.position.y=T,v.visible=!1,b.position.set(0,T-.118,.208),b.visible=!1;let R=[0,1,2,3].map(()=>{let k=l(e.tear||=new yt(.02,10,8).scale(1,1.35,1),e.drop||=new $t({color:"#7fd0ff",roughness:.05,emissive:"#2a86c8",emissiveIntensity:.35}),a);return k.visible=!1,k}),U=[l(e.sb||=nS(),e.boneM||=new $t({vertexColors:!0,roughness:.55}),o,h),l(e.sh||=iS(),e.boneM,a,h),...g.map(k=>l(e.sa||=sS(),e.boneM,k,{cast:!0}))];U.forEach(k=>{k.visible=!1});let F=l(e.rings[n]||=lS(vi[n]),e.ring,r);F.position.y=.34,F.visible=!1;let V=new oe;for(let k=0;k<4;k++)V.add(Pa(e.star,e.mstar));return V.position.y=.62,a.add(V),V.visible=!1,{g:s,tilt:r,head:a,torso:o,fl:g,all:c,eye:y,happy:m,ring:F,prop:_,key:w,bowl:S,stars:V,brows:A,ko:v,mouth:b,tears:R,sk:U}}var Ht=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Le=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,mS={angry:{a:.5,y:-.016,lid:.8},sad:{a:-.5,y:.006,lid:.9,m:.62},shock:{a:-.18,y:.034,e:1.12,m:1},smug:{a:.12,y:.004,lid:.55},ko:{a:-.3,y:.02,m:.55}},md=3.5;function qg(n,t){let e={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Le(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*Ht(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=Ht(1.55,1.8,t)*(1-Ht(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else if(n===3){let i=Ht(.35,1.05,t),s=Ht(1.5,2.25,t),r=Le(.35,1.05,t),o=Le(1.5,2.25,t),a=Le(.1,.38,t)+Le(1.2,1.52,t),c=Le(1.03,1.3,t)+Le(2.23,2.55,t);e.y=1.25*r+1.7*o,e.flip=-6.28318*(i+s),e.yaw=6.28318*s,e.sq=-.32*a-.3*c+.1*(r+o),e.fl=e.fr=.3+2*Math.max(r,o)+2.1*Ht(2.4,2.65,t),e.smile=t>2.4,e.eye=1.25,e.hx=-.15*Ht(2.4,2.6,t)}else if(n===4){let i=Ht(.05,.3,t)*(1-Ht(3.05,3.35,t)),s=t*8.6;e.lie=i,e.flip=.42*Math.sin(s)*i,e.y=.16*Math.abs(Math.sin(s))*i,e.z=(.55*Math.sin(t*1.9)-.1)*i,e.sq=.16*Math.sin(s+1.2)*i,e.fl=e.fr=1.5+.5*Math.sin(s+2),e.hx=-.35*Math.sin(s-.8)*i-.15,e.eye=1.15,e.smile=t%1.2>.75,e.yaw=.9*Math.sin(t*1.1)*i}else if(n===5){let i=Ht(.1,.35,t)*(1-Ht(2.35,2.5,t)),s=Ht(2.35,2.85,t),r=Math.sin(t*11);e.yaw=1.5708*i+12.56637*s,e.z=(.85-1.7*Ht(.3,2.35,t))*i,e.pitch=(-.13+.05*r)*i,e.roll=.05*r*i,e.hx=(.16*Math.sin(t*5.5)+.06)*i,e.sq=-.05*Math.abs(r)*i,e.fl=.25+.35*i*(r>0?1:0),e.fr=.25+.35*i*(r>0?0:1)+2.45*Ht(2.8,2.95,t),e.hz=-.28*Ht(2.8,2.95,t),e.smile=t>2.85,e.y=.28*Le(2.35,2.85,t),e.feet=.5*r*i}else if(n===6){let i=Ht(.25,.6,t)*(1-Ht(2.55,2.95,t)),s=Ht(.5,1.3,t)+Ht(1,2.6,t)*3;e.flip=Math.PI*i,e.y=.3*Le(.2,.62,t)+.35*Le(2.5,3,t)+.02*i*Math.abs(Math.sin(t*16)),e.yaw=6.28318*s,e.sq=-.2*Le(.05,.3,t)-.25*Le(2.92,3.2,t),e.fl=e.fr=.4+1.1*i+2*Ht(2.95,3.1,t),e.feet=.7*Math.sin(t*13)*i,e.eye=1.3,e.smile=t>2.95}else if(n===7){let i=Ht(.1,.35,t)*(1-Ht(2.5,2.7,t)),s=t*7.5,r=Le(1.35,2.35,t),o=Ht(2.65,2.85,t);e.pitch=.42*i,e.yaw=1.1*Math.sin(t*1.6)*i,e.roll=.2*Math.sin(s)*i,e.fl=.4+1.35*i*(1+Math.sin(s))+.1,e.fr=.4+1.35*i*(1-Math.sin(s))+2.1*o+.35*o*Math.sin(t*22),e.sq=-.62*r,e.x=.16*Math.sin(s*.5)*i,e.hy=.55*Math.sin(s*.5)*i,e.hx=-.2*i,e.y=.05*Math.abs(Math.sin(s))*i+.22*Le(2.4,2.75,t),e.eye=r>.5?.5:1.1,e.smile=o>.5}else if(n===8){let i=Ht(1.25,1.55,t)*(1-Ht(2.95,3.25,t)),s=Math.sin(t*27),r=Ht(.05,.2,t)*(1-Ht(1.1,1.3,t));e.yaw=1.05*i,e.flip=-1.42*i,e.y=-.2*i+.05*Math.abs(s)*(1-i)+.03*Math.abs(s)*i,e.pitch=-.2*r+.07*s*r,e.sq=.09*s,e.fr=.25+1.45*r+i*.35,e.fl=.15+i*(.3+.25*Math.abs(s)),e.swing=-1.25*r,e.hx=-.3*r-.1*s,e.hz=.12*Math.sin(t*9),e.roll=.2*Math.sin(t*7)*i,e.feet=.5*Math.sin(t*19)*i,e.smile=!0}else if(n===9){let i=Ht(.3,.62,t)*(1-Ht(2.7,2.95,t)),s=Math.sin((t-.7)*6.2);e.yaw=1.2*i,e.flip=-1.5*i,e.y=-.23*i+.45*Le(2.66,3.05,t)+.1*Le(.3,.6,t),e.sq=-.2*Le(.58,.85,t),e.fl=e.fr=.3+(.95+.85*s)*i+2.2*Ht(2.8,3,t),e.feet=.3*s*i,e.hz=.1*s*i,e.smile=t>.7,e.hx=-.15*Ht(2.8,3,t)}else if(n===10){let s=[[0,1.57,.2,0,0],[.6,1.57,1.57,.7,0],[.6,.2,1.57,-.7,0],[-.6,.2,2.6,-.7,.22],[-.6,1.57,2.6,.5,-.22],[0,2.6,1.57,0,0],[0,1.57,1.57,.8,.2],[0,1.57,1.57,-.8,-.2]],r=Math.min(7,Math.floor(t/.32)),o=s[Math.max(0,r-1)],a=s[r],c=Ht(0,.09,t-r*.32),l=Ht(2.62,3.05,t),h=f=>o[f]+(a[f]-o[f])*c;e.yaw=h(0),e.fl=h(1)*(1-l)+.05*l,e.fr=h(2)*(1-l)+.05*l,e.hy=h(3)*(1-l),e.hz=h(4)*(1-l),e.sq=.06*Le(0,.12,t-r*.32)-.12*l,e.hx=.62*l,e.pitch=.24*l,e.eye=l>.5?.12:1.1}else if(n===11){let i=Ht(1.15,1.5,t)*(1-Ht(3.05,3.3,t)),s=Ht(0,.15,t)*(1-Ht(1.05,1.2,t)),r=t>2.55&&t<3.05;e.yaw=6.28318*Ht(.25,1.15,t),e.roll=.24*Math.sin(t*9)*s+1.5*i,e.x=.1*Math.sin(t*9)*s,e.y=.4*i+.13*Le(1.48,1.68,t)+.35*Le(3,3.3,t),e.fr=.1+2.3*s+.6*i+.7*Le(1.95,2.2,t),e.fl=.1+.2*i,e.hx=-.4*s-.15*i,e.feet=.5*Le(1.95,2.2,t),e.sq=-.16*Le(1.48,1.72,t),e.face=t<1.2?"shock":t>1.4&&!r&&t<3.05?"ko":"",e.hy=r?.5*Math.sin((t-2.55)*12):0,e.smile=t>3.1}else if(n===12){let i=Ht(0,.5,t)*(1-Ht(.75,.82,t)),s=t>.75&&t<1.75,r=t>=1.75&&t<2.8,o=Ht(2.8,3.12,t);e.sq=-.34*i+(t>.8&&t<1.2?.25:0)-.16*Le(1.75,1.95,t),e.x=.03*Math.sin(t*70)*i,e.y=s?5.2*Math.sin(Math.PI*(t-.75)/1):0,e.flip=3.14159*(Ht(1.15,1.45,t)+o),t>1.45&&t<2.8&&(e.y+=-.12),e.y+=.75*Le(2.78,3.15,t)-(t>=2.8?.12*(1-o):0),e.fl=e.fr=r?1.2+.7*Math.sin(t*24):s?t<1.2?.05:2.4:.3+.5*i+2.2*Ht(3.05,3.2,t),r&&(e.fr=1.2-.7*Math.sin(t*24),e.roll=.13*Math.sin(t*17),e.feet=.6*Math.sin(t*24)),e.eye=1.3,e.face=s?"shock":"",e.smile=t>3.1}else{let i=1-Ht(1.4,1.6,t),s=Ht(1.42,1.62,t)*(1-Ht(2.6,2.78,t)),r=Ht(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*Ht(0,.25,t)+Math.PI*3*Ht(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*Le(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*Ht(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var Fh=class{constructor(t,e={}){vi[e.c]&&(t=e.c),this.p=pS(t,e),this.wear={ci:t,...e},fh(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}effect(t){if(this.fx===t)return;this.fx=t;let e=t&&Wa()[t];this.p.all.forEach((i,s)=>{i!==this.p.bowl&&(i.mat=e&&!(t==="stone"&&s===2)&&!(t==="coal"&&(s===5||s===6||i.base===vs.gloss||i.base===vs.drop))?e:i.base)}),this.p.g.mirror=t!=="ghost"}feel(t,e=1.6){this.mind=t,this.mindT=e}bare(t){if(!!this.bones==!!t)return;this.bones=t;let e=this.p;e.sk.forEach(i=>{i.visible=t});for(let i of[0,1,3,4])e.all[i].visible=!t;for(let i of e.fl)t?(i.g0=i.geo,i.geo=null):i.g0&&(i.geo=i.g0)}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){this.mood=t,this.moodT=md,e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=Ga(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",c=a?0:1,l=t*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let f=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,p=this.moodT>0||!this.cheer&&this.dk>.004?qg(this.mood,md-this.moodT):qg(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&f?f:0)-this.dk)*Math.min(1,e*11);let d=this.dk<.004?0:this.dk>.97?1:this.dk;d<1&&(p.flip=Ga(p.flip),p.yaw=Ga(p.yaw));let y=1-d,m=this.floating?0:p.lie*d,g=Math.min(1,this.lie+m),u=1-g;for(let B=0;B<2;B++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let _=Math.sin(l*2.1),x=Math.sin(l*2.1)*.014,M=(Math.sin(l*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*u*y,S=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*u*y,w=this.look?$r.clamp(Ga(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(w*u-this.hy)*Math.min(1,e*5)*c,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,e*3);let T=Math.sin(l*.53+1)*.06*u*y-g*.9+p.hx*d+this.doze*(.42+.07*Math.sin(t*1.6)),A=Math.sin(l*.31+2)*.16*u*y,v=this.doze>.5||!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(p.eye-1)*d,b=h||this.scared?1.22:1,R=d>.5&&p.smile&&!h,U=this.big,F=this.sq+p.sq*d,V=1+F*.8-x,k=1-F*.55+x,H=this.yaw+(Ga(this.face-this.yaw)+p.yaw)*d,j=p.x*d;{let B=this.p;B.g.position.set(this.x+Math.cos(H)*j,this.y+S+p.y*d+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(H)*j),B.g.rotation.y=H,B.g.scale.setScalar(U),B.tilt.rotation.set(g*1.42+this.spin+p.pitch*d,0,M+p.roll*d+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),B.tilt.position.set(0,g*(.37+fS+Math.max(0,k-1)*.5),-g*.55),B.tilt.scale.set(k,V,k),B.head.rotation.set(T,this.hy*y+p.hy*d,A-M*.9+p.hz*d),this.mindT=Math.max(0,(this.mindT||0)-e);let st=this.mindT>0?this.mind:p.face&&d>.5?p.face:h||this.scared?"shock":d>.5&&this.moodT>0&&this.mood===1?"sad":"",dt=st==="ko",ft=mS[st];if(B.ko.visible=dt,B.eye.visible=!R&&!dt,B.happy.visible=R&&!dt,B.eye.scale.set(b*(ft?.e||1),v*b*(ft?.e||1)*(ft?.lid||1),1),B.brows.forEach((Jt,Wt)=>{if(Jt.visible=!!ft&&!R,ft){let Z=Wt?1:-1;Jt.b.rotation.z+=(Z*ft.a-Jt.b.rotation.z)*Math.min(1,e*16),Jt.b.position.y+=(ft.y+(st==="smug"&&Wt?.022:0)-Jt.b.position.y)*Math.min(1,e*16)}}),B.mouth.visible=!!ft?.m&&!this.bones,ft?.m&&B.mouth.scale.set(ft.m,ft.m*(1+.22*Math.sin(t*27)),1),B.tears.forEach((Jt,Wt)=>{let Z=st==="sad"&&!this.bones,et=(t*1.5+Wt*.5+(Wt>1?.25:0))%1,Tt=Wt%2?1:-1;Jt.visible=Z,Z&&Jt.position.set(Tt*(.128+.07*et),.19-.02+.05*et-.3*et*et,.17+.09*et)}),B.all[1].rotation.x=g*1.25,B.all[2].scale.z=B.all[2].scale.x-g*B.all[2].tuck,p.flip||this.roll){let Jt=p.flip*d+(this.roll||0),Wt=B.tilt.rotation.x;B.tilt.rotation.x+=Jt,B.tilt.position.y+=.62*(Math.cos(Wt)-Math.cos(Wt+Jt)),B.tilt.position.z+=.62*(Math.sin(Wt)-Math.sin(Wt+Jt))}p.z&&(B.g.position.x+=Math.sin(this.face)*p.z*d*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*p.z*d:0),B.g.position.z+=Math.cos(this.face)*p.z*d*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*p.z*d:0)),B.all[1].rotation.y=(p.feet||0)*d;let Ot=(.3+.1*Math.max(0,_)*u+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*y,se=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(t*11))*y:0;B.fl[0].rotation.z=-Ot-p.fl*d,B.fl[1].rotation.z=Ot+se+p.fr*d,B.fl[0].rotation.x=B.fl[1].rotation.x=this.lie*.35,B.fl[1].rotation.x+=(p.swing||0)*d,B.ring.visible=this.ringOn||this.floating,B.prop&&(B.prop.rotation.y=t*(6+r*5)),B.key&&(B.key.rotation.z=-t*(1.6+r*2)-.5*Math.sin(t*6)),B.stars.visible=this.dizzy>0,this.dizzy&&B.stars.children.forEach((Jt,Wt)=>{let Z=t*5+Wt*1.571;Jt.position.set(Math.cos(Z)*.24,.03*Math.sin(t*8+Wt),Math.sin(Z)*.24),Jt.rotation.y=t*4+Wt})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=md-this.moodT,e=this.mood;return this.moodT?e<2?e:e===2?t>1.6&&t<2.6?2:-1:e===3?t>2.25?0:-1:e===4?t>.3&&t<3?2:-1:e===7?t>.3&&t<2.4?2:-1:e===8?t>.3&&t<2.9?2:-1:e===11?-1:t>2.8?0:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){Zf(this.p.g)}};var Qg=()=>{let n=Wa();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.yarn,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,n.glass||=Kg(),jg(0,"solid")]};var Oh=1.15,rx=new $t({vertexColors:!0,roughness:.62}),bd=ci("fur_n");bd.repeat.set(1,1);var _d=(n,t,e)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${e}) * rm * rm * rm * ${t};`)},n.customProgramCacheKey=()=>"rim"+t+e,n),gS=[_d(new $t({vertexColors:!0,roughness:.82,normalMap:bd,normalScale:new $(.6,.6),side:Pe}),".30",".85,.93,1."),_d(new ma({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:Pe}),".22",".6,.85,1."),_d(new $t({vertexColors:!0,roughness:.72,normalMap:bd,normalScale:new $(.45,.45),side:Pe}),".16",".9,.85,.8")],xS=["bear","orca","skua"],yS=[2.3,1,3.4],ox=null;async function _S(n,t,e){let i=await(await fetch(`tex/${n}.bin?v=${Of}`)).arrayBuffer(),s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=4+s,a=r.v,c=(x,M)=>{let S=new x(i,o,M);return o+=S.byteLength+(4-S.byteLength%4)%4,S},l=c(Int16Array,a*3),h=c(Int16Array,a*2),f=c(Int8Array,a*3),p=c(Uint8Array,a*3),d=c(Uint8Array,a*3),y=c(Uint8Array,a*3),m=c(r.big?Uint32Array:Uint16Array,r.t*3),g=new pe,u=(x,M,S)=>{let w=new Float32Array(x.length);for(let T=0;T<x.length;T++)w[T]=S(x[T]);return new de(w,M)},_=(x,M)=>{let S=new M(a*4);for(let w=0;w<a;w++)for(let T=0;T<3;T++)S[w*4+T]=x[w*3+T];return S};return g.setAttribute("position",u(l,3,x=>x/32767*r.s)),g.setAttribute("uv",u(h,2,x=>x/32767*r.us*e)),g.setAttribute("normal",u(f,3,x=>x/127)),g.setAttribute("color",u(p,3,x=>(x/255)**2)),g.setAttribute("skinIndex",new de(_(d,Uint8Array),4)),g.setAttribute("skinWeight",new de(_(y,Uint8Array),4,!0)),g.setIndex(new de(m,1)),()=>{let x=r.bones.map(T=>{let A=new Br;return A.name=T.n,A});r.bones.forEach((T,A)=>{let v=T.p<0?[0,0,0]:r.bones[T.p].at;x[A].position.set(T.at[0]-v[0],T.at[1]-v[1],T.at[2]-v[2]),T.p>=0&&x[T.p].add(x[A])});let M=new Ko(g,t),S=new oe,w=new oe;M.add(x[0]),M.updateMatrixWorld(!0),M.bind(new jo(x)),M.castShadow=!0,M.frustumCulled=!1,w.add(M),S.add(w),S.b=w,S.k=Object.fromEntries(x.map(T=>[T.name,T]));for(let T of x)T.rest=T.position.clone();return S}}var MS=()=>ox||=Promise.all(xS.map((n,t)=>_S(n,gS[t],yS[t]).then(e=>e())));var nn=()=>Math.random()-.5;var ji=n=>new rt(n),Ed=ji("#d0121b"),vS=ji("#8f0710"),tx=ji("#f7f1df"),bS=[ji("#1a1e26"),ji("#ffffff"),ji("#c9d2da")],QA=ji("#eef2f5"),Ad=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new rt;for(let r=0;r<e.count;r++)typeof t=="function"?t(s,e.getX(r),e.getY(r),e.getZ(r)):s.copy(t),s.toArray(i,r*3);return n.setAttribute("color",new de(i,3)),n},Sd=(n,t,e,i,s,r=s,o=s,a=0,c=0)=>Ad(new yt(1,22,16).scale(s,r,o).rotateX(a).rotateZ(c).translate(t,e,i),n);var SS=(n,t=rx)=>{let e=new ie(Je(n),t);return e.castShadow=!0,e};var wS=()=>Je([Ad(new Ut(.035,.035,.3,8),tx),...[-1,1].flatMap(n=>[-1,1].map(t=>Sd(tx,t*.035,n*.16,0,.05)))]),TS=()=>SS([-1,1].flatMap(n=>[Sd(ji("#f0a088"),n*.17,.04,.06,.14,.04,.19),Ad(new Ut(.06,.07,.12,10).translate(n*.17,.1,0),ji("#f0a088")),Sd(Ed,n*.17,.165,0,.062,.02,.062)])),Cd=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.translate(n/2,n/2),t(i,n/2);let s=new Gn(e);return s.colorSpace=He,s.anisotropy=4,s},ES=null,ax=()=>ES||=[0,1].map(n=>new we({transparent:!0,depthWrite:!1,map:Cd(256,t=>{let e=11+n*37,i=()=>(e=e*16807%2147483647)/2147483647,s=(r,o)=>{t.fillStyle=r,t.beginPath();for(let a=0;a<=90;a++){let c=a/90*6.2832,l=58+12*Math.sin(c*3+n)+20*Math.max(0,Math.sin(c*(9+n*2)))**3+11*Math.sin(c*5+2)+o;t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.fill(),e=91+n;for(let a=0;a<22;a++){let c=i()*6.28,l=82+i()*36,h=2+i()*7;t.beginPath(),t.ellipse(Math.cos(c)*l,Math.sin(c)*l,h*1.6+o,h+o,c,0,7),t.fill()}};s("#6f040b",4),s("#c9101a",0),t.fillStyle="rgba(255,255,255,.3)",t.beginPath(),t.ellipse(-20,-26,19,7,-.6,0,7),t.fill()})})),lx=new rn(1,1).rotateX(-Math.PI/2),Xa=[],kh=[],wd=[],ex;function zh(n,t,e){if(Math.hypot(n,t)+e*.3>za(n,t))return;let i=new ie(lx,ax()[Math.random()*2|0]);i.position.set(n,.006+Xa.length%8*6e-4,t),i.rotation.y=Math.random()*6.28,i.t=0,i.s=e,i.scale.setScalar(.01),i.renderOrder=1,le.add(i),Xa.push(i),Xa.length>14&&le.remove(Xa.shift())}var AS={},CS=n=>AS[n]||=new Vi({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:Cd(512,t=>{let e=(s,r,o)=>{t.fillStyle=o,t.beginPath();for(let a=0;a<28;a++){let c=a/28*6.2832-.1,l=a%2?r:s*(.88+.12*Math.sin(a*5.3));t.lineTo(Math.cos(c)*l,Math.sin(c)*l*.74)}t.closePath(),t.fill()};e(252,176,"#14060a"),e(238,164,"#e0141f"),e(204,142,"#ffd62e"),t.rotate(-.1);let i=128;t.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/t.measureText(n).width),t.font=`400 ${i}px Bagel, Impact, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=24,t.strokeStyle="#14060a",t.strokeText(n,0,6),t.fillStyle="#fff",t.fillText(n,0,6)})});function Ki(n,t,e,i,s=2.9){kh.splice(0).forEach(o=>le.remove(o));let r=new ps(CS(n));r.position.set(t*.82,e,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),le.add(r),kh.push(r)}function fo(n,t,e,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;fn(n,t,e,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?Ed:vS,10)}}var po=(n,t,e,i=14)=>{for(;i--;)fn(n+nn()*.7,t+nn()*.5,e+nn()*.7,nn()*5,1+Math.random()*3,nn()*5,.15,1.5,bS[i%3],2.3)};function Md(n,t,e,i,s=1){for(ex||=wS();i--;){let r=new ie(ex,rx),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,t,e),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[nn()*20,nn()*20],r.t=0,le.add(r),wd.push(r)}}var nx,ix=()=>{nx||=new we({transparent:!0,depthWrite:!1,opacity:.55,map:Cd(64,t=>{let e=t.createRadialGradient(0,0,3,0,0,31);e.addColorStop(0,"rgba(3,10,18,1)"),e.addColorStop(1,"rgba(3,10,18,0)"),t.fillStyle=e,t.fillRect(-32,-32,64,64)})});let n=new ie(lx,nx);return n.renderOrder=2,n.position.y=.02,le.add(n),n},Gh=null,mo=[],Rd=()=>{ax(),MS().then(n=>{Gh||(Gh=n,n.forEach(t=>{t.position.y=-60,le.add(t)}),setTimeout(()=>n.forEach(t=>{t.position.y===-60&&le.remove(t)}),500))},()=>{ox=null})};var RS=new L,t3=new L,Tn=n=>n*n*(3-2*n),Ye=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Gt=(n,t,e,i,s)=>{n.rotation[t]+=(e-n.rotation[t])*(1-Math.exp(-i*s))},cx=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,sx=(n,t,e,i,s)=>{n.rotation.y+=cx(Math.atan2(t-n.position.x,e-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))},IS=n=>{for(let t in n.k)n.k[t].rotation.set(0,0,0);n.b.position.set(0,0,0),n.b.rotation.set(0,0,0),n.rotation.set(0,0,0,"YXZ"),n.scale.setScalar(1)};function Id(n,t,e){if(!Gh){Rd();return}mo.forEach(Td),mo=[];let i=Gh[n],s=Math.atan2(t.z,t.x+.001),r=za(t.x||1,t.z)+1.2;IS(i),i.visible=!0,le.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;mo.push({kind:n,k:t,o:i,snd:e,t:0,x:t.x,z:t.z,x0:o,z0:a,hit:null,extra:[],ph:0}),n===0&&ka(o,a),e.beast(n)}function Vh(n){let t=mo[0];if(!t)return;t.hit=t.t,t.res=n;let{x:e,z:i,kind:s,k:r,snd:o}=t;if(_t.shake=Math.max(_t.shake,s===1?.34:.2),_t.dv-=.8,n==="eaten"&&(r.p.g.mirror=!1),n!=="eaten"){Ki({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",e,2.9,i,2.3),(n==="stone"?o.clang:o.whiff)();return}Ki(["CHOMP!","GULP!","YOINK!"][s],e,s===1?4.1:3.1,i,2.5),o.chomp(),fo(e,.8,i,s===2?16:34,.8),po(e,1,i,12),s!==1&&zh(e,i,s===2?1.3:2.1);try{navigator.vibrate?.([60,40,90])}catch{}}var PS=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function Td(n){le.remove(n.o),n.extra.forEach(t=>le.remove(t)),n.sh&&le.remove(n.sh),n.res==="eaten"&&(n.k.show(!1),PS(n.k))}var uo=(n,t,e)=>Math.random()<t*e,di=(n,t,e)=>!n[t]&&e&&(n[t]=!0),Bh=(n,t,e,i)=>le.worldToLocal(n.localToWorld(RS.set(t,e,i)));function vd(n,t,e,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:c,fpR:l,huL:h,huR:f,hlL:p,hlR:d,hpL:y,hpR:m,hips:g,neck:u,head:_}=n.k,x=Math.sin,M=26,S=(T,A,v,b)=>{Gt(T,"x",e*(-.12+.78*x(b)),M,i),Gt(A,"x",e*.95*Math.max(0,x(b+1.9))**1.4,M,i),Gt(v,"x",e*.5*x(b+2.3),M,i)},w=(T,A,v,b)=>{Gt(T,"x",e*(.02+.8*x(b)),M,i),Gt(A,"x",e*.8*Math.max(0,x(b+2)),M,i),Gt(v,"x",e*-.55*Math.max(0,x(b+1.7)),M,i)};S(s,o,c,t),S(r,a,l,t-.65),w(h,p,y,t+2.75),w(f,d,m,t+2.35),Gt(g,"x",e*.2*x(t+2.5),M,i),Gt(u,"x",e*(-.05+.16*x(t+2.2)),M,i),Gt(_,"x",e*-.13*x(t+2.2),M,i),n.b.position.y=e*(.09+.13*x(t-1.1)),n.b.rotation.x=e*.1*x(t+.35)}var LS=[(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k,c=n.res==="eaten",l=r.position.x,h=r.position.z;if(e<0){let d=Ye(t/Oh),y=n.x-n.x0,m=n.z-n.z0,g=Math.hypot(y,m)||1,u=Math.max(.1,g-1.72),_=d*d*(1.7-.7*d),x=Ye((d-.74)/.26),M=Ye(d/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(y,m)),r.position.set(n.x0+y/g*u*_,-1.7*(1-Tn(M))+.42*Math.sin(x*Math.PI),n.z0+m/g*u*_),sx(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-l,r.position.z-h)*2.7+s*4;let S=Math.sin(M*Math.PI);if(vd(r,n.ph,1-x*.9,s),r.b.rotation.x-=.55*S+.22*Math.sin(x*Math.PI),x>0){for(let w of["fuL","fuR"])Gt(a[w],"x",-1.05,22,s);for(let w of["huL","huR"])Gt(a[w],"x",.7,22,s)}Gt(a.jaw,"x",.12+.62*Tn(x),24,s),Gt(a.head,"x",-.25*x,20,s),uo(n,s,26)&&M===1&&fn(r.position.x+nn(),.06,r.position.z+nn(),nn()*2,1+Math.random(),nn()*2,.13,.5);return}let f=c?2.55:.95;if(e<f){if(vd(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),c){let d=Tn(Ye(e/.12))*(1-Tn(Ye((e-.85)/.15))),y=Tn(Ye((e-.92)/.2))*(1-Tn(Ye((e-1.34)/.22))),m=Math.sin(e*19)*d,g=e>1.4&&e<2?Math.max(0,Math.sin(e*21))*.26:0,u=Tn(Ye((e-2.02)/.12))*(1-Tn(Ye((e-2.3)/.15)));if(Gt(a.neck,"y",m*.42,40,s),Gt(a.head,"y",m*.5,40,s),Gt(a.head,"z",m*.25,40,s),Gt(a.hips,"y",-m*.14,30,s),Gt(a.neck,"x",.3*(1-y)*Ye(1.5-e)-.62*y-.12*u,16,s),Gt(a.head,"x",.12-.75*y-.3*u,16,s),Gt(a.jaw,"x",e<.92?.34:.3*(1-Ye((e-1.3)/.06))+.35*y*(e<1.3)+g+.55*u,30,s),e<1.36){r.updateMatrixWorld(!0);let _=Tn(Ye((e-1.1)/.24)),x=Bh(a.head,0,-.06+.16*y,.47-.3*_);o.big=o.bigTo=1-.72*_,o.x=x.x,o.y=x.y-.62*o.big,o.z=x.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-y)+.4*m,o.scared=1,o.pose(i,s),uo(n,s,26*d)&&(fo(x.x,x.y,x.z,3,.8),Math.random()<.3&&zh(x.x+nn()*2.4,x.z+nn()*2.4,.25+Math.random()*.45)),uo(n,s,12*d)&&po(x.x,x.y,x.z,2)}if(di(n,"gone",e>=1.36)){let _=Bh(a.head,0,-.05,.4);o.show(!1),Ki("CRUNCH!",_.x,3.4,_.z,2.4),n.snd.chomp(),fo(_.x,_.y,_.z,22,.7),po(_.x,_.y,_.z,10),Md(_.x,_.y,_.z,6,.7)}if(di(n,"bp",e>2.05)){let _=Bh(a.head,0,0,.5);Ki("BURP!",_.x,3.2,_.z,2.1),n.snd.burp()}}else{let d=Math.sin(e*24)*(1-e/f);Gt(a.head,"y",d*.5,30,s),Gt(a.neck,"x",-.25,10,s),Gt(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let d of["neck","head","hips"])Gt(a[d],"y",0,10,s),Gt(a[d],"z",0,10,s);Gt(a.jaw,"x",.06,10,s),sx(r,n.x0*1.6,n.z0*1.6,5.5,s);let p=Math.max(0,Math.cos(cx(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*p)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*p)*s,n.ph+=n.v*s*2.7,vd(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>za(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,di(n,"wet",r.position.y<-.9)&&ka(r.position.x,r.position.z),r.position.y<-2.6)?!0:e>6},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;if(n.hs||(n.hs=od(1.3,1),le.add(n.hs),n.extra.push(n.hs),n.sh=ix()),e<0){let p=Ye(t/Oh),d=t*4.2,y=2.1*(1-Tn(p));if(n.sh.position.x=n.x+Math.cos(d)*y,n.sh.position.z=n.z+Math.sin(d)*y,n.sh.scale.set(1+1.6*p,1,2.4+.9*p),n.sh.rotation.y=-d,r.position.set(n.x,-14,n.z),p>.55&&(_t.shake=Math.max(_t.shake,.12*(p-.55)),uo(n,s,30))){let m=Math.random()*6.28;fn(n.x+Math.cos(m)*1.1,.05,n.z+Math.sin(m)*1.1,Math.cos(m),1.6,Math.sin(m),.11,.5)}return}di(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-_t.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let c=1.2-20*(e-.5)**2,l=-40*(e-.5),h=Ye((e-.2)/.09),f=e>.42&&e<.8?Math.max(0,Math.sin(e*26))*.2:0;if(r.position.set(n.x,c,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(e*3),Gt(a.jaw,"x",.78*(1-Tn(h))+f,34,s),Gt(a.head,"x",-.34*(1-Tn(h))-f*.4,34,s),Gt(a.tail,"x",Ye(l*.025,-.4,.4),9,s),Gt(a.fluke,"x",Ye(l*.04,-.6,.6)+.25*Math.sin(e*13),9,s),Gt(a.pecL,"z",.5-l*.02,8,s),Gt(a.pecR,"z",-.5+l*.02,8,s),di(n,"burst",e>.06)){n.hs.position.set(n.x,0,n.z),ka(n.x,n.z);for(let p=0;p<80;p++){let d=Math.random()*6.28,y=1.2+Math.random()*3;fn(n.x+Math.cos(d)*1.15,.1,n.z+Math.sin(d)*1.15,Math.cos(d)*y,3+Math.random()*6,Math.sin(d)*y,.2,1.1)}}if(n.res==="eaten"){if(e<.27){r.updateMatrixWorld(!0);let p=Bh(a.head,0,-.1,.75);o.y=Math.max(0,p.y-.25),o.big=o.bigTo=1-.25*Ye(e/.27),o.spin=e*3,o.scared=1,o.pose(i,s)}if(di(n,"gone",e>=.27)){o.show(!1);let p=c+2.2;fo(n.x,p,n.z,30,.8),po(n.x,p,n.z,14)}if(e>.3&&e<.8&&uo(n,s,22)&&fo(n.x,c+2.1,n.z,3,.7),di(n,"cr",e>.55)){Ki("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let p=0;p<4;p++){let d=Math.random()*6.28;zh(n.x+Math.cos(d)*1.9,n.z+Math.sin(d)*1.9,.4+Math.random()*.6)}}di(n,"bp",e>1.9)&&(Ki("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),Md(n.x,.1,n.z,8,.9),po(n.x,.5,n.z,6))}return di(n,"back",e>1)&&ka(n.x,n.z),c<-7&&(r.visible=!1),n.hs.set(e>.06?Math.min(1,.55+(e-.06)*5)*(1-Tn(Ye((e-2.5)/.9))):0,e-.06,i),e>3.45},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=ix(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let c=-Math.sin(n.az),l=-Math.cos(n.az),h=(m,g,u)=>{Gt(a.wiL,"z",m,u,s),Gt(a.wiR,"z",-m,u,s),Gt(a.woL,"z",g,u,s),Gt(a.woR,"z",-g,u,s)},f=(m,g)=>{Gt(a.wiL,"y",m,g,s),Gt(a.wiR,"y",-m,g,s),Gt(a.woL,"y",m*1.4,g,s),Gt(a.woR,"y",-m*1.4,g,s)},p=2.12;if(e<0){let m=Ye(t/Oh),g=1-m,u=2*m*g,_=g*g;r.position.set(n.x-c*(10*_+2.6*u),p*m*m+9.5*_+2.7*u,n.z-l*(10*_+2.6*u)),r.rotation.y=Math.atan2(c,l);let x=Tn(Ye((m-.72)/.28));Gt(r.b,"x",.62*(1-m)-.55*x,14,s),Gt(r.b,"z",.35*Math.sin(m*3)*g,10,s),h(-.12*(1-x)+.75*x,.1+.25*x,13),f(.55*(1-x),10);for(let M of["legL","legR"])Gt(a[M],"x",x?-.75*x:.9,16,s);Gt(a.head,"x",-.35*g+.3*x,10,s),Gt(a.jaw,"x",.35*x,14,s),Gt(a.tail,"x",-.45*x,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*m,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(e<1.6?19:15);let d=4.5*e+1.5*e*e,y=Math.sin(n.wp);r.position.set(n.x+c*d,p+1.5*e+1.6*e*e-.13*y*Ye(e*4),n.z+l*d),e<.1&&(r.position.y-=.1*Math.sin(e*31)),h(.18+.72*y,.5*Math.sin(n.wp-1.05),34),f(.1-.18*Math.cos(n.wp),20),Gt(r.b,"x",-.38+.06*y,7,s),Gt(r.b,"z",0,6,s),Gt(a.tail,"x",.12+.1*y,10,s),Gt(a.head,"x",.25,8,s),Gt(a.jaw,"x",e<.3||e>1.05&&e<1.4?.4:.05,14,s);for(let m of["legL","legR"])Gt(a[m],"x",n.res==="eaten"&&e<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-e),1,Math.max(.01,1.7-e*.5)),n.res==="eaten"){if(di(n,"ftt",!0)){let m=TS();m.position.set(n.x,0,n.z),m.rotation.y=o.yaw,le.add(m),n.extra.push(m),n.y0=o.yaw}e<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(e*9),o.spin=-.28*Ye(e*3)+.2*Math.sin(e*11),o.scared=1,o.pose(i,s),uo(n,s,30)&&(fn(o.x+nn()*.2,o.y+.1,o.z+nn()*.2,nn()*.5,0,nn()*.5,.13,.8,Ed,11),Math.random()<.16&&zh(o.x+nn()*.4,o.z+nn()*.4,.22+Math.random()*.35))):di(n,"gone",!0)&&(o.show(!1),Ki("RIP!",o.x,o.y+1.6,o.z,2.4),fo(o.x,o.y+.6,o.z,34,.7),po(o.x,o.y+.7,o.z,20),Md(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return e>2.6}];function hx(n,t){mo=mo.filter(e=>(e.t+=t,e.hit===null&&(e.k.dead||(e.x=e.k.x,e.z=e.k.z),e.t>Oh+1.4)||LS[e.kind](e,e.t,e.hit===null?-1:e.t-e.hit,n,t)?(Td(e),!1):!0)),Xa.forEach(e=>{e.t>1||(e.t+=t*6,e.scale.setScalar(e.s*Math.min(1,e.t)*(1+.15*Math.sin(Math.min(1,e.t)*Math.PI))))}),kh=kh.filter(e=>{if(e.t+=t,e.t>1.05)return le.remove(e),!1;let i=Math.min(1,e.t*9);return e.scale.setScalar(Math.max(.01,e.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-e.t)*7))),e.position.y+=t*.35,!0}),wd=wd.filter(e=>{if(e.t+=t,e.t>2.6)return le.remove(e),!1;if(e.v){let[i,,s]=e.v;e.v[1]-=13*t,e.position.x+=i*t,e.position.y+=e.v[1]*t,e.position.z+=s*t,e.rotation.x+=e.r[0]*t,e.rotation.z+=e.r[1]*t,e.position.y<.06&&Math.hypot(e.position.x,e.position.z)<za(e.position.x,e.position.z)&&(e.position.y=.06,e.v[1]<-2.5?e.v=[i*.5,-e.v[1]*.35,s*.5]:(e.v=null,e.rotation.x=Math.PI/2))}return e.scale.setScalar(Math.min(1,(2.6-e.t)*4)),!0})}var pi=(n,t={})=>new $t({color:n,roughness:.68,...t}),rr=pi("#e2452f"),Ai=pi("#eef3f5"),Qi=pi("#2b3a44",{roughness:.5}),Hh=pi("#f2b61f"),ux=pi("#f4f9fc",{roughness:.92}),qa=pi("#9aa9b3",{metalness:.55,roughness:.35}),Wh=pi("#a8743f"),Xh=pi("#2f7df0"),fx=pi("#1fb574"),qh=pi("#f27a2c"),go=n=>new $t({color:n,emissive:n,emissiveIntensity:1.3,roughness:.4}),Pd=new rt("#8e9ba3"),i3=new rt("#ffd36b"),DS=2.85,dx=4.15,US=7.7,or=n=>Math.PI/2-n*Math.PI/3,Ld=(n,t=DS)=>{let e=or(n);return[Math.cos(e)*t,Math.sin(e)*t]};function kt(n,t,e=0,i=0,s=0,r){let o=new ie(n,t);return o.position.set(e,i,s),o.castShadow=o.receiveShadow=!0,(r||null)?.add(o),o}var De=(n,t,e)=>new We(n,t,e),yn=(n,t,e,i=14)=>new Ut(n,t,e,i),NS=[function(t){let e=kt(new yt(1.15,28,14,0,Math.PI*2,0,Math.PI/2),ux,0,0,0,t);for(let a=1;a<4;a++)kt(new Zt(1.15*Math.cos(a*.38),.018,6,40),pi("#d6e6ee"),0,1.15*Math.sin(a*.38),0,t).rotation.x=Math.PI/2;kt(yn(.46,.46,.9,18),ux,0,.02,.95,t).rotation.x=Math.PI/2,kt(new Gs(.3,16),Qi,0,.16,1.405,t);let i=kt(yn(.035,.04,2.6),qa,-.95,1.3,.2,t),s=new oe;s.position.set(-.95,2.35,.2),t.add(s);let r=kt(new rn(.75,.48,8,1),new $t({color:"#f2b61f",side:Pe,roughness:.8}),.38,0,0,s),o=go("#ffd36b");return kt(new yt(.11,12,8),o,0,1.17,0,t),{glow:o,tick(a,c){let l=r.geometry.attributes.position;for(let h=0;h<l.count;h++){let f=l.getX(h);l.setZ(h,Math.sin(a*(4+c*8)+f*6)*.07*(f+.38))}l.needsUpdate=!0,s.rotation.y=Math.sin(a*.7)*.3+c*a*6},top:[0,1.3,0]}},function(t){kt(De(1.7,1.1,1.3),rr,0,.55,0,t),kt(De(1.86,.12,1.46),Ai,0,1.16,0,t),kt(De(.42,.72,.04),Qi,-.3,.36,.66,t);let e=go("#ffd36b");kt(De(.42,.28,.04),e,.42,.72,.66,t),kt(yn(.12,.15,.75),Qi,-.5,1.55,-.25,t);let i=new oe;i.position.set(1.05,0,-.55),t.add(i),kt(yn(.045,.06,2.5),qa,0,1.25,0,i);let s=new oe;s.position.set(0,2.5,.08),i.add(s),kt(new yt(.08,10,8),Ai,0,0,0,s);for(let a=0;a<3;a++){let c=kt(De(.09,.8,.03),Ai,0,.4,0),l=new oe;l.rotation.z=a*2.094,l.add(c),s.add(l)}let r=0,o=0;return{glow:e,tick(a,c,l){if(o+=l*(2+c*14),s.rotation.z=o,(r-=l)<0){r=c>.1?.05:.35;let h=t.localToWorld(new L(-.5,1.95,-.25));le.worldToLocal(h),fn(h.x,h.y,h.z,(Math.random()-.5)*.4,1+c*2,(Math.random()-.5)*.4,.16+c*.1,1.4,c>.1?FS:Pd,-.6)}},top:[0,1.25,0]}},function(t){kt(De(1.1,.85,1),Ai,0,.42,0,t),kt(De(1.12,.14,1.02),rr,0,.62,0,t),kt(De(.36,.6,.04),Qi,0,.3,.51,t);let e=new oe;e.position.set(0,.85,-.15),t.add(e);for(let[c,l]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){let h=kt(yn(.025,.03,3.1,6),rr,c*.55,1.55,l*.55,e);h.rotation.z=-c*.1,h.rotation.x=l*.1}for(let c=.3;c<3;c+=.42)kt(De(.34-c*.07,.035,.34-c*.07),Ai,0,c,0,e);let i=go("#ff4b3a");kt(new yt(.09,10,8),i,0,3.15,0,e);let s=new oe;s.position.set(0,2,.18),e.add(s),kt(new yt(.5,18,8,0,Math.PI*2,0,.9),new $t({color:"#eef3f5",side:Pe,roughness:.5}),0,-.38,0,s).rotation.x=0,s.rotation.x=1.1,kt(yn(.02,.02,.5,6),qa,0,.1,0,s);let r=[],o=new we({color:"#7fe0ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let c=0;c<3;c++){let l=new ie(new Zt(.3,.03,6,30),o.clone());l.position.set(0,3.15,0),l.rotation.x=Math.PI/2,e.add(l),r.push(l)}let a=1.1;return{glow:i,tick(c,l,h,f){i.emissiveIntensity=(Math.sin(c*4)>0?1.6:.2)+l*3,s.rotation.y+=((f.aim||0)-s.rotation.y)*Math.min(1,h*3),r.forEach((p,d)=>{let y=l*3-d*.25,m=Math.max(0,Math.min(1,1-y));p.scale.setScalar(1+(1-m)*5),p.material.opacity=l>0&&y>0&&y<1?.8*m:0})},top:[0,4,-.15]}},function(t){kt(De(2,1.2,.12),Wh,0,.6,-.6,t),kt(De(.12,1.2,1.2),Wh,-.95,.6,0,t),kt(De(.12,1.2,1.2),Wh,.95,.6,0,t);let e=kt(De(2.2,.1,1.5),Xh,0,1.28,0,t);e.rotation.x=.12;let i=[rr,Xh,Hh,fx],s=De(.36,.36,.36);[[-.55,.18,-.25,0],[-.15,.18,-.25,1],[-.35,.54,-.25,2],[.45,.18,.1,3],[.45,.54,.1,0]].forEach(([l,h,f,p])=>kt(s,i[p],l,h,f,t).rotation.y=l*7%.4);for(let l of[.1,.3])kt(yn(.14,.14,.34),qh,l,.17,.35,t);let r=new oe;r.position.set(1.25,0,.5),t.add(r),kt(yn(.06,.08,1.9),Hh,0,.95,0,r);let o=new oe;o.position.y=1.85,r.add(o),kt(De(1.2,.09,.09),Hh,-.45,0,0,o),kt(yn(.008,.008,.5,4),Qi,-.95,-.25,0,o);let a=kt(s,rr,-.95,-.62,0,o),c=go("#ffd36b");return kt(De(.5,.08,.08),c,0,1.18,.55,t),{glow:c,tick(l,h,f,p){o.rotation.y+=((p.swing||0)-o.rotation.y)*Math.min(1,f*2.5),a.position.y=-.62+Math.sin(l*1.3)*.03},top:[0,1.4,0]}},function(t){let e=new oe;e.position.y=.55,t.add(e),kt(De(2.1,.85,1),rr,0,.42,0,e),kt(De(2.12,.1,1.02),Ai,0,.62,0,e),kt(De(2.16,.08,1.06),Ai,0,.88,0,e);for(let[r,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])kt(yn(.05,.05,.55,6),Qi,r,-.27,o,e);let i=go("#ffd36b");for(let r of[-.6,0,.6])kt(De(.32,.26,.04),i,r,.36,.51,e);kt(De(.34,.65,.04),Qi,.85,.3,.51,e);for(let r=0;r<3;r++)kt(De(.4,.06,.16),qa,.85,-.1-r*.15,.62+r*.13,e);kt(yn(.02,.02,.8,5),qa,-.8,1.3,-.2,e);let s=0;return{glow:i,tick(r,o,a){if((s-=a)<0){s=.5;let c=t.localToWorld(new L(.5,1.5,-.3));le.worldToLocal(c),fn(c.x,c.y,c.z,0,.6,0,.1,1.2,Pd,-.4)}},top:[0,1.5,0]}},function(t){let e=new si(1.05,1),i=kt(e,new $t({color:"#f4f8fa",flatShading:!0,roughness:.5}),0,.05,0,t);i.scale.y=.92,kt(yn(1,1.02,.22,24),Xh,0,.11,0,t),kt(De(.4,.62,.3),Ai,0,.31,.92,t),kt(De(.28,.5,.04),Qi,0,.27,1.08,t);let s=go("#8fe8ff");kt(new yt(.16,10,8),s,0,1.05,0,t);let r=new oe;t.add(r),kt(new yt(.32,16,12),Ai,0,0,0,r),kt(De(.12,.1,.12),qh,0,-.42,0,r);let o=kt(yn(.006,.006,1,4),Qi,0,0,0,t);return{glow:s,tick(a,c,l,h){h.fly=h.fly?h.fly+l:0;let f=h.fly?h.fly*h.fly*1.4:0;r.position.set(1.15+Math.sin(a*.8)*.06,2.3+Math.sin(a*1.1)*.08+f,-.2),o.visible=!h.fly,o.position.set(1.15,1.15+.58,-.2),o.scale.y=1.15,h.fly>7&&(h.fly=0)},top:[0,1.2,0]}}],FS=new rt("#4d5961"),Ei=null,ts=[];function px(){if(Ei)return;Ei=new oe,le.add(Ei);for(let o=0;o<6;o++){let a=new oe,[c,l]=Ld(o),h=or(o);a.position.set(c,0,l),a.rotation.y=Math.atan2(Math.cos(h),Math.sin(h)),Ei.add(a);let f=new oe;a.add(f);let p=NS[o](f);ts.push({g:a,inner:f,...p,pulse:0,shake:0,s:0,on:!1})}let n=new oe;Ei.add(n),kt(yn(.05,.06,1.6,8),Wh,0,.8,0,n);for(let o=0;o<6;o++){let a=or(o),c=kt(De(.55,.13,.04),[rr,Ai,Hh,Xh,qh,fx][o],.3,1.45-o*.17,0),l=new oe;l.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))-Math.PI/2,l.add(c),n.add(l)}let t=ts[2],e=t.g.localToWorld(new L(0,3.9,-.15));Ei.worldToLocal(e);let i=new kr({color:"#2b3a44"}),s=new yt(.045,8,6),r=["#ff5a4a","#ffd36b","#7fe0ff","#9dff8a"].map(o=>new we({color:o,toneMapped:!1}));for(let o of[0,1,3,4,5]){let a=ts[o].g.localToWorld(new L(...ts[o].top));Ei.worldToLocal(a);let c=[];for(let l=0;l<=12;l++){let h=l/12,f=e.clone().lerp(a,h);if(f.y-=Math.sin(h*Math.PI)*.55,c.push(f),l&&l<12){let p=new ie(s,r[l%4]);p.position.copy(f),p.position.y-=.05,Ei.add(p)}}Ei.add(new Qo(new pe().setFromPoints(c),i))}for(let[o,a]of[[1.2,-1.3],[1.45,-1.1],[-1.6,1]])kt(yn(.17,.17,.42),qh,o,.21,a,Ei)}function mx(n){ts.forEach((t,e)=>{t.on=e<n,t.glow.emissiveIntensity=t.on?1.3:.12})}function Dd(n,t){let e=ts[n];if(!e)return;let i=e.g.position;if(t)e.pulse=1,e.s=1,Rh(i.x,1.6,i.z,10,2.2),n===3&&(e.swing=(e.swing||0)+Math.PI/2),n===2&&(e.aim=(Math.random()-.5)*2);else{e.shake=1;for(let s=0;s<12;s++)fn(i.x+(Math.random()-.5),1.2,i.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,.2,.9,Pd,1)}}function gx(){let n=ts[5];n&&!n.fly&&(n.fly=.001)}function Ud(){ts.forEach((n,t)=>{n.pulse=1,n.s=1.4;let e=n.g.position;Rh(e.x,2,e.z,16,3)})}function xx(n,t){for(let e of ts){e.pulse=Math.max(0,e.pulse-t*2.2),e.shake=Math.max(0,e.shake-t*2.5),e.s=Math.max(0,e.s-t*.7);let i=Math.sin(e.pulse*Math.PI*2.5)*e.pulse;e.inner.scale.set(1+i*.07,1-i*.09,1+i*.07),e.inner.rotation.z=Math.sin(n*40)*.05*e.shake,e.tick(n,e.s,t,e)}}var Ya=-1,BS=["day","dusk","night"],OS=n=>4.75+Math.max(0,n)*.295;function Za(n,t=1){let e=OS(n),i=BS[(t-1)%3];if(Ya<0||Math.abs(e-Ya)>.01){let s=Ya>0&&e<Ya;og(0,US,e,s),s&&(_t.shake=Math.max(_t.shake,.25),_t.dv-=.6),Ya=e}Ah(i)}async function yx(){for(let n of["night","dusk","day"])Ah(n),await Eh}var _x=[["Herring","Krill","Squid","Cod"],["Low","Mid","High","Max"],["Slush","Snow","Ice","Berg"],["Beta","Live","Viral","Legend"],["Calm","Breezy","Gusty","Gale"],["Nap","Snack","Work","Party"]],Mx=["N","NE","E","SE","S","SW","W","NW"],vx=[["red","#e8413c"],["blue","#2f7df0"],["yellow","#f2b61f"],["green","#1fb574"]],Nd=["88.5","92.1","97.3","101.9","104.7"],xo={knob:{t:"pick"},compass:{t:"pick"},crates:{t:"pick"},tuner:{t:"pick"},lever:{t:"lev",max:5},scale:{t:"lev",max:6},thermo:{t:"lev",max:6},toggle:{t:"tog"},button:{t:"tap",need:1},morse:{t:"tap",need:3},hold:{t:"tap",need:1},crank:{t:"tap",need:2}},Yh=n=>xo[n.k].t,bx=n=>xo[n.k].need||0,Sx=n=>n.k==="knob"?4:n.k==="compass"?8:n.k==="crates"?4:n.k==="tuner"?5:xo[n.k].t==="lev"?xo[n.k].max+1:2,zS=["Press","Smash","Bonk","Slap"];function Fd(n,t){switch(n.k){case"knob":return`Turn ${n.n} to ${_x[n.o][t]}`;case"compass":return`Aim ${n.n} ${Mx[t]}`;case"crates":return`Load the ${vx[t][0]} crate on ${n.n}`;case"tuner":return`Tune ${n.n} to ${Nd[t]}`;case"lever":return`Set ${n.n} to ${t}`;case"scale":return`Weigh ${t} fish on ${n.n}`;case"thermo":return`Set ${n.n} to ${t>3?"+":""}${t-3}\xB0`;case"toggle":return`Switch ${n.n} ${t?"ON":"OFF"}`;case"button":return`${zS[t%4]} ${n.n}`;case"morse":return`Tap ${n.n} three times`;case"hold":return`Hold down ${n.n}`;case"crank":return`Crank ${n.n} twice`}}var kS=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),GS='<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="#2f7df0"/><path d="M17 7l5-4v8z" fill="#2f7df0"/><circle cx="6" cy="6" r="1.2" fill="#fff"/></svg>';function VS(n){let t=n.i,e="";switch(n.k){case"knob":e=`<div class="knob"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="31" fill="#0b2b3c"/><circle cx="50" cy="50" r="31" fill="#3b5b6b"/><circle cx="50" cy="50" r="24" fill="#5a7c8c"/><g class="kp"><rect x="46.5" y="20" width="7" height="24" rx="3.5" fill="#ffc51f"/></g></svg>${_x[n.o].map((i,s)=>`<button class="kl k${s}" data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div>`;break;case"compass":e=`<div class="comp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#dfe9ee"/><g class="dp"><path d="M50 30 L60 52 L50 47 L40 52Z" fill="#e5341f"/><circle cx="50" cy="56" r="6" fill="#0b2b3c"/></g></svg>${Mx.map((i,s)=>{let r=s*Math.PI/4;return`<button class="cd" style="left:${50+Math.sin(r)*39}%;top:${50-Math.cos(r)*39}%" data-pick="${t}" data-v="${s}">${i}</button>`}).join("")}</div>`;break;case"crates":e=`<div class="crates">${vx.map(([i,s],r)=>`<button class="crate" style="--c:${s}" data-pick="${t}" data-v="${r}"><i></i><span>${i}</span></button>`).join("")}</div>`;break;case"tuner":e=`<div class="tuner"><div class="scope"><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path class="wave" fill="none" stroke="#7fe0ff" stroke-width="2.5"/></svg><b class="fq">88.5</b></div><div class="presets">${Nd.map((i,s)=>`<button data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div></div>`;break;case"lever":e=`<div class="lever" data-lev="${t}" data-max="5"><div class="slot">${[0,1,2,3,4,5].map(i=>`<span style="left:${i*20}%">${i}</span>`).join("")}</div><div class="hdl"></div></div>`;break;case"scale":e=`<div class="scale"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u2212</button><div class="pan"><div class="fishes"></div><i></i></div><button class="st" data-step="${t}" data-d="1" data-max="6">+</button></div>`;break;case"thermo":e=`<div class="thermo"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u25BC</button><div class="tube"><i></i><b>0\xB0</b></div><button class="st" data-step="${t}" data-d="1" data-max="6">\u25B2</button></div>`;break;case"toggle":e=`<button class="tog" data-tog="${t}"><span>OFF</span><i></i></button>`;break;case"button":e=`<button class="push" data-tap="${t}"><span>PUSH</span></button>`;break;case"morse":e=`<div class="morse"><button class="key" data-tap="${t}" data-morse="1"><i></i></button><div class="dots"></div></div>`;break;case"hold":e=`<button class="hold" data-hold="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#dfe9ee" stroke-width="9"/><circle class="ring" cx="50" cy="50" r="42" fill="none" stroke="#1fb574" stroke-width="9" stroke-dasharray="264" stroke-dashoffset="264" transform="rotate(-90 50 50)"/><path d="M42 30h16v26l-5 5v12h-6V61l-5-5z" fill="#0b2b3c"/></svg><span>HOLD</span></button>`;break;case"crank":e=`<div class="crank" data-crank="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#5a7c8c"/><circle cx="50" cy="50" r="30" fill="#3b5b6b"/><g class="arm"><rect x="46" y="14" width="8" height="38" rx="4" fill="#dfe9ee"/><circle cx="50" cy="16" r="10" fill="#e5341f"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg><div class="cdots"><i></i><i></i></div></div>`;break}return`<div class="ctl" data-k="${n.k}" data-c="${t}"><label>${kS(n.n)}</label>${e}</div>`}function wx(n){return`<div class="stn">${n.c.map(VS).join("")}</div>`}function Bd(n,t,e,i){for(let s of t.c){let r=n.querySelector(`.ctl[data-c="${s.i}"]`);if(!r)continue;let o=+(e.c[s.i]||0);if(r.classList.toggle("stolen",s.i===i),r.querySelector("label").textContent=s.i===i?"??? a skua took the label":s.n,r.querySelectorAll("[data-pick]").forEach(a=>a.classList.toggle("on",+a.dataset.v===o)),s.k==="knob"&&(r.querySelector(".kp").style.transform=`rotate(${[-45,45,135,225][o]}deg)`),s.k==="compass"&&(r.querySelector(".dp").style.transform=`rotate(${o*45}deg)`),s.k==="tuner"){let a=2+o*1.6,c="M0 20";for(let l=0;l<=200;l+=4)c+=` L${l} ${20+Math.sin(l/200*a*6.283)*14}`;r.querySelector(".wave").setAttribute("d",c),r.querySelector(".fq").textContent=Nd[o]+" MHz"}if(s.k==="lever"&&(r.querySelector(".hdl").style.left=`${o*20}%`),s.k==="scale"&&(r.querySelector(".fishes").innerHTML=Array.from({length:o},()=>GS).join("")||"<em>empty</em>"),s.k==="thermo"&&(r.querySelector(".tube i").style.height=`${8+o/6*84}%`,r.querySelector(".tube b").textContent=`${o>3?"+":""}${o-3}\xB0`),s.k==="toggle"){let a=r.querySelector(".tog");a.classList.toggle("on",!!o),a.firstChild.textContent=o?"ON":"OFF"}}}function Tx(n,t,e){let i=null,s=null,r=(f,p)=>{t.c[f]=p,e("set",f)},o=(f,p=1)=>{t.t[f]=(t.t[f]||0)+p,e("tap",f)};n.addEventListener("pointerdown",f=>{let p=f.target.closest("[data-pick],[data-step],[data-tog],[data-tap],[data-hold],[data-lev],[data-crank]");if(!p)return;f.preventDefault();let d=p.dataset;if(d.pick)r(d.pick,+d.v);else if(d.step)r(d.step,Math.max(0,Math.min(+d.max,(+t.c[d.step]||0)+ +d.d)));else if(d.tog)r(d.tog,t.c[d.tog]?0:1);else if(d.tap){if(o(d.tap),d.morse){let y=p.parentNode.querySelector(".dots");for(y.insertAdjacentHTML("beforeend","<i></i>");y.children.length>6;)y.firstChild.remove()}p.classList.remove("hit"),p.offsetWidth,p.classList.add("hit")}else if(d.hold){p.classList.add("down");let y=p.querySelector(".ring"),m=performance.now();i={b:p,id:d.hold};let g=()=>{if(!i||i.b!==p)return;let u=Math.min(1,(performance.now()-m)/1100);if(y.style.strokeDashoffset=264*(1-u),u>=1){o(d.hold),a(),p.classList.add("hit");return}requestAnimationFrame(g)};e("hold",d.hold),g()}else if(d.lev)p.setPointerCapture(f.pointerId),s={k:"lev",b:p,id:d.lev,max:+d.max},c(f);else if(d.crank){p.setPointerCapture(f.pointerId);let y=p.getBoundingClientRect();s={k:"crank",b:p,id:d.crank,cx:y.left+y.width/2,cy:y.top+y.height/2,a:null,sum:0},l(f)}});let a=()=>{if(i){i.b.classList.remove("down");let f=i.b.querySelector(".ring");f.style.strokeDashoffset=264,i=null}},c=f=>{let p=s.b.querySelector(".slot").getBoundingClientRect(),d=(f.clientX-p.left)/p.width,y=Math.max(0,Math.min(s.max,Math.round(d*s.max)));y!==+(t.c[s.id]||0)&&r(s.id,y)},l=f=>{let p=Math.atan2(f.clientX-s.cx,-(f.clientY-s.cy));if(s.a!==null){let d=p-s.a;if(d>Math.PI&&(d-=6.283),d<-Math.PI&&(d+=6.283),s.sum+=d,s.b.rot=(s.b.rot||0)+d,s.b.querySelector(".arm").style.transform=`rotate(${s.b.rot}rad)`,Math.floor(Math.abs(s.sum)/6.283)>=1){s.sum=0,o(s.id);let m=s.b.querySelectorAll(".cdots i"),g=s.b.n=((s.b.n||0)+1)%3;m.forEach((u,_)=>u.classList.toggle("on",_<g))}else e("crank",s.id)}s.a=p};n.addEventListener("pointermove",f=>{s&&(s.k==="lev"?c(f):l(f))});let h=()=>{s=null,a()};n.addEventListener("pointerup",h),n.addEventListener("pointercancel",h),n.addEventListener("pointerleave",f=>{i&&f.target===n&&a()})}var at=n=>document.querySelector(n),HS=n=>[...document.querySelectorAll(n)],WS=n=>Array.from({length:n},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),Ri=n=>n[Math.random()*n.length|0],Ja=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n},ar=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),cr=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},ce=sessionStorage.getItem("cc-pid");ce||(ce=WS(10),sessionStorage.setItem("cc-pid",ce));var bo=()=>(cr("lf-nick")||"Penguin").slice(0,12),ws=(n,t,e)=>n.some(i=>i[0]===t)?t:e,Ka=(()=>{let n={};try{n=Wf(JSON.parse(cr("lf-fit")))||{}}catch{}return{h:ws(kf,n.h,"none"),p:ws(Gf,n.p,"solid"),x:ws(Hf,n.x,"none"),e:ws(Vf,n.e,"none")}})(),Ii=[{n:"Director",b:"Command Igloo",c:"#f2b61f",st:["Throne","Signal Deck","Launch Pad"],k:["knob","compass","hold","button","lever","toggle"],w:["Vision Beam","Board Bell","Pivot Lever","Crown Polish","Mission Gong","Speech Mic","Flag Hoist","Investor Wave","Throne Warmer","Synergy Scepter","Season Drum","Founder Flag","Launch Key","Royal Fan"]},{n:"Engineer",b:"Generator Shed",c:"#e8413c",st:["Boiler","Fuse Box","Pipe Works"],k:["lever","toggle","crank","knob","button","thermo"],w:["Fish Cannon","Snow Compiler","Krill Throttle","Bug Net","Deploy Sled","Frost Firewall","Beak Bot","Debug Flipper","Robo Waddle","Cache Freezer","Boiler Valve","Turbine Brake","Fuse Twelve","Pipe Wrench"]},{n:"Comms",b:"Radio Mast",c:"#2f7df0",st:["Radio Desk","Dish Roof","Telegraph"],k:["tuner","compass","morse","toggle","knob","button"],w:["Radio Dial","Satellite Dish","Hype Horn","Morse Key","Billboard Glow","Viral Waddle","Snowstagram Filter","Slogan Mixer","Ad Blimp","Meme Machine","Jingle Organ","Static Scrubber","Signal Booster","Echo Chamber"]},{n:"Fish Keeper",b:"Fish Depot",c:"#1fb574",st:["Weigh Station","Loading Dock","Vault"],k:["scale","crates","knob","lever","button","toggle"],w:["Fish Vault","Krill Futures","Herring Hedge","Burn Valve","Cod Coupons","Tax Glacier","Runway Ruler","Salmon Shares","Coin Flipper","Audit Lamp","Budget Blender","Profit Pump","Fish Scale","Crate Crane"]},{n:"People & Ops",b:"Bunkhouse",c:"#f27a2c",st:["Bunk Room","Mess Hall","Heater Room"],k:["thermo","toggle","knob","button","crates","lever"],w:["Huddle Heater","Nap Schedule","Snack Chute","Hiring Slide","Morale Mittens","Igloo Wi-Fi","Fish Pizza Oven","Waddle Desk","Culture Kazoo","Molting Leave","Badge Printer","Cocoa Glacier","Bunk Bell","Sock Dryer"]},{n:"Scientist",b:"Lab Dome",c:"#b25be8",st:["Microscope","Core Drill","Sample Lab"],k:["lever","crank","toggle","tuner","hold","knob"],w:["Microscope Focus","Ice Core Drill","Sample Mixer","Krill Counter","Aurora Lamp","Balloon Winch","Petri Fridge","Plankton Zoom","Gizmo Lever","Data Igloo","Spectro Dial","Lab Goggles","Beaker Bubbler","Tide Gauge"]}],XS=["Launch the weather balloon","Send the supply signal","Fire up the aurora lamp","Ship the fish export","Survive the board meeting","Pitch the walrus investors","Restart the big generator","Beam the quarterly report"],Vd=n=>"\u{1F41F}"+(n>=1e12?(n/1e12).toFixed(1)+"T":n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?Math.round(n/1e3)+"K":Math.round(n)),yo,Ke=(n,t=.09,e="square",i=.05)=>{try{yo||=new(window.AudioContext||window.webkitAudioContext);let s=yo.createOscillator(),r=yo.createGain();s.type=e,s.frequency.value=n,r.gain.value=i,r.gain.exponentialRampToValueAtTime(1e-4,yo.currentTime+t),s.connect(r).connect(yo.destination),s.start(),s.stop(yo.currentTime+t)}catch{}},Ts=n=>{try{navigator.vibrate?.(n)}catch{}},Ex=new Proxy({},{get:(n,t)=>t==="beast"?()=>{Ke(90,.5,"sawtooth",.08)}:()=>{}}),es=null,Be=!1,P=null,Nx=0,Od=0,_n={c:{},t:{},h:0,l:0},Pi=()=>P&&P.host===ce;function Es(){ai.publish({pid:ce,nick:bo(),fit:Ka,code:Be?null:es,in:_n,g:Pi()&&!Be?P:null})}var Hd=()=>ai.peers().filter(n=>n.code===es),qS={c:{},t:{},h:0,l:0};function ns(n){return n===ce?_n:ai.peers().find(e=>e.pid===n)?.in||qS}var YS=()=>Date.now()+Nx,Wd=n=>(P.P[n]||[]).flatMap(t=>t.c),ZS=(n,t)=>Wd(n).find(e=>e.i===t);function Fx(){P={host:ce,ph:"lobby",pl:[],q:0,run:10,prog:0,tgt:0,ok:0,miss:0,val:0,P:{},I:{},M:null,E:null,nev:0,nmis:0,lead:null,fx:{},now:Date.now()}}var Zh=(n,t,e={})=>({id:n,n:String(t||"Penguin").slice(0,12),h:ws(kf,e.h,"none"),p:ws(Gf,e.p,"solid"),x:ws(Hf,e.x,"none"),e:ws(Vf,Wf(e).e,"none")});function $S(n){let t={};return P.pl.forEach((e,i)=>{let s=Ii[e.r],r=Be?Ja(Object.keys(xo)).slice(0,6):Ja(s.k),o=Ja(Be?Ii.flatMap(c=>c.w):s.w),a=Be?Ja(Ii.flatMap(c=>c.st)).slice(0,3):s.st;t[e.id]=a.map((c,l)=>({n:c,c:[0,1].map(h=>{let f=r[l*2+h];return{i:`${n}${i}${l}${h}`,n:o[l*2+h],k:f,...f==="knob"?{o:Math.random()*6|0}:{}}})}))}),t}function Kh(n){let t=P.pl.length,e=Date.now();P.q=n,P.prog=0,P.ph="play",P.I={},P.E=null,P.M=null,P.fx={},P.tgt=Be?8+n*3:6+t*5+n*3,P.lead=Be?ce:P.pl[(n-1)%t].id,P.P=$S(n),P.nev=e+(n>=2?13e3+Math.random()*8e3:1e13),P.nmis=e+(Be||t<2?1e13:9e3),P.pl.forEach((i,s)=>lr(i.id,e+3e3+s*700))}var JS=()=>Math.max(5e3,12500-P.q*900),KS=(n,t)=>+(ns(n).c[t.i]||0);function jS(){let n=new Set(Object.values(P.I).filter(Boolean).map(t=>t.c));return P.M?.reqs.forEach(t=>n.add(t.c)),n}function Bx(n){let t=jS(),e=[];for(let i of P.pl)for(let s of Wd(i.id))!t.has(s.i)&&n(i.id,s)&&e.push([i.id,s]);return e}function Ox(n,t){let e=KS(n,t),i=Yh(t);if(i==="tap")return Math.random()*4|0;if(i==="tog")return e?0:1;let s;do s=Math.random()*Sx(t)|0;while(s===e);return s}function lr(n,t=Date.now()){if(P.M&&P.M.lead===n){P.I[n]=null;return}let e=Bx(()=>!0);if(!e.length){P.I[n]=null;return}let i=e.filter(([l])=>l!==n),s=e.filter(([l])=>l===n),[r,o]=i.length&&(Math.random()<.8||!s.length)?Ri(i):Ri(s),a=Ox(r,o),c=JS();P.I[n]={c:o.i,o:r,v:a,b:+(ns(r).t[o.i]||0),n:bx(o),x:Fd(o,a),s:t,e:t+c,d:c}}var Ax=(n,t,e,i,s)=>{let r=ZS(n,t);if(!r)return!1;let o=ns(n);return Yh(r)==="tap"?+(o.t[t]||0)-i>=s:+(o.c[t]||0)===e};function QS(n){P.pl=P.pl.filter(t=>t.id!==n),delete P.P[n],delete P.I[n];for(let t in P.I)P.I[t]&&P.I[t].o===n&&lr(t);P.M&&(P.M.lead===n||P.M.reqs.some(t=>t.o===n))&&(P.M=null),P.lead===n&&P.pl.length&&(P.lead=P.pl[0].id),P.pl.length||(P.ph="over")}function tw(n){let t=P.lead,e=P.pl.length,i=Bx((o,a)=>(o!==t||e<2)&&Yh(a)!=="tap"),s=[];for(let[o,a]of Ja(i)){if(s.length>=(e>3?3:2))break;if(s.some(l=>l.o===o)&&i.some(([l])=>!s.some(h=>h.o===l)))continue;let c=Ox(o,a);s.push({c:a.i,o,v:c,x:Fd(a,c),r:P.pl.findIndex(l=>l.id===o),d:0})}if(s.length<2){P.nmis=n+5e3;return}let r=Math.max(16e3,26e3-P.q*900);P.M={lead:t,m:Ri(XS),reqs:s,s:n,e:n+r,d:r},P.I[t]=null,P.nmis=n+1e13}function ew(){let n=Date.now(),t=P.pl.map(r=>r.id),e=["seal","blizzard","crack","skua"];P.q>=3&&t.length>1&&e.push("orca","orca");let i=Ri(e),s=Ri(t);if(i==="orca"||i==="seal"){let r=i==="orca"?6500:7e3;P.E={k:i,e:n+r,t:s,b:Object.fromEntries(t.map(o=>[o,i==="orca"?ns(o).h:ns(o).l]))};for(let o in P.I)P.I[o]&&(P.I[o].e+=r);P.M&&(P.M.e+=r)}else if(i==="skua"){let r=Ri(Wd(s));P.E={k:i,e:n+12e3,t:s,c:r?.i}}else P.E={k:i,e:n+(i==="blizzard"?14e3:11e3),t:s};P.nev=n+17e3+Math.random()*12e3-Math.min(6e3,P.q*700)}function nw(){if(!Pi())return;let n=Date.now(),t=!1;if(P.ph==="lobby"){let e=[Zh(ce,bo(),Ka),...Hd().filter(i=>!i.g&&ai.age(i.pid)<15e3).map(i=>Zh(i.pid,i.nick,i.fit))].slice(0,6);JSON.stringify(e)!==JSON.stringify(P.pl)&&(P.pl=e,t=!0)}else if(P.ph==="play"){if(!Be)for(let i of[...P.pl])i.id!==ce&&ai.age(i.id)>2e4&&(QS(i.id),t=!0);let e=i=>25e4*P.q*P.q*(1+P.pl.length/3)*i;for(let i of P.pl){let s=P.I[i.id];if(!s){P.M&&P.M.lead===i.id||(lr(i.id),t=!0);continue}n<s.s||(Ax(s.o,s.c,s.v,s.b,s.n)?(P.prog++,P.ok++,P.val+=e(1),P.fx[i.id]={k:"ok",t:n,o:s.o},lr(i.id),t=!0):n>s.e&&(P.run--,P.miss++,P.fx[i.id]={k:"miss",t:n,o:s.o},lr(i.id),t=!0))}if(P.M){let i=P.M,s=!0;for(let r of i.reqs){let o=Ax(r.o,r.c,r.v)?1:0;o!==r.d&&(r.d=o,t=!0),o||(s=!1)}s?(P.prog+=3,P.ok++,P.val+=e(4),P.fx._={k:"mission",t:n,m:i.m},P.M=null,lr(i.lead,n+800),P.nmis=n+15e3+Math.random()*9e3,t=!0):n>i.e&&(P.run-=2,P.miss++,P.fx._={k:"missionmiss",t:n,m:i.m},P.M=null,lr(i.lead,n+800),P.nmis=n+15e3+Math.random()*9e3,t=!0)}else n>P.nmis&&(tw(n),t=!0);if(P.E){let i=P.E;if(i.k==="orca"||i.k==="seal"){let s=i.k==="orca"?1:5;P.pl.every(o=>(i.k==="orca"?ns(o.id).h:ns(o.id).l)-(i.b[o.id]??0)>=s)?(P.E=null,P.prog++,P.fx._={k:i.k+"ok",t:n,p:i.t},t=!0):n>i.e&&(P.run-=i.k==="orca"?2:1,P.E=null,P.fx._={k:i.k+"miss",t:n,p:i.t},t=!0)}else n>i.e&&(P.E=null,t=!0)}else n>P.nev&&(ew(),t=!0);P.run<=0?(P.run=0,P.ph="over",t=!0):P.prog>=P.tgt&&(P.ph="q",P.qe=n+5500,P.run=Math.min(10,P.run+2),P.val*=1.25,P.M=null,P.E=null,t=!0)}else P.ph==="q"&&n>P.qe&&(Kh(P.q+1),t=!0);(t||n-P.now>1e3)&&(P.now=n,Be||Es(),hr())}setInterval(nw,90);ai.onChange(()=>{if(!es||Pi()||Be)return;let n=Hd().find(t=>t.g&&t.g.host===t.pid);n&&n.g.now!==Od&&(Od=n.g.now,Nx=n.g.now-Date.now(),P=n.g,hr())});var En={fx:{},run:10,q:0,ph:"",E:""},$h=!1;function hr(){if(!P)return;for(let i of P.pl){let s=P.fx?.[i.id],r=En.fx[i.id];s&&(!r||r.t!==s.t)&&Cx(i.id,s)}let n=P.fx?._,t=En.fx._;n&&(!t||t.t!==n.t)&&Cx(null,n),En.fx=JSON.parse(JSON.stringify(P.fx||{})),P.ph!==En.ph&&sw(En.ph,P.ph),(P.run!==En.run||P.q!==En.q)&&(Za(P.ph==="lobby"?10:P.run,Math.max(1,P.q)),P.run<En.run&&P.ph!=="lobby"&&(Ke(110,.4,"sawtooth",.07),Ts(150)),En.run=P.run,En.q=P.q);let e=P.E?P.E.k+P.E.e:"";e!==En.E&&(iw(P.E),En.E=e),jh()}var Mo=n=>P?P.pl.findIndex(t=>t.id===n):-1;function Cx(n,t){let e=Mo(n),i=Mo(t.o);if(t.k==="ok")i>=0&&Dd(i,!0),An[e]&&An[e].emote(Ri([0,3,5])),i>=0&&An[i]&&i!==e&&An[i].emote(Ri([0,2,4])),n===ce&&(Ke(880,.08),setTimeout(()=>Ke(1320,.1),70),Lx("ok"));else if(t.k==="miss")i>=0&&Dd(i,!1),An[e]&&An[e].emote(1),n===ce&&(Ke(160,.25,"sawtooth"),Ts(120),Lx("miss"));else if(t.k==="mission"){Ud(),gx(),dg(0,0,90),An.forEach(s=>s?.emote(Ri([0,3,5]))),Ci(`Mission done: ${t.m}!`),Gx(3500);for(let s=0;s<4;s++)setTimeout(()=>Ke(523+s*131,.15,"triangle",.07),s*110)}else t.k==="missionmiss"?(Ci(`Mission failed: ${t.m}. The ice cracked`),An.forEach(s=>s?.emote(1)),Ts(250)):t.k==="orcaok"?(Vh("miss"),Ci("Huddle held! The orca missed"),Ke(660,.1),setTimeout(()=>Ke(990,.15),90)):t.k==="orcamiss"?(Vh("miss"),Ki("CRUNCH!",0,3,0,2.6),Ci("The orca took a bite of the ice!"),Ts(300)):t.k==="sealok"?(Oa(),Ci("The seal slid away"),Ke(700,.1)):t.k==="sealmiss"&&(Oa(),Ci("The seal broke the ice"),Ts(200))}function iw(n){if(ad(n&&n.k==="blizzard"?2:0),!n){Oa(),qd(),at("#panelWrap").classList.remove("flip");return}let t=Mo(n.t),e=An[t];if(n.k==="orca"&&e&&(Id(0,e,Ex),Gx(2600,t)),n.k==="skua"&&e&&(Id(2,e,Ex),setTimeout(()=>{P?.E?.k==="skua"&&Vh("miss")},2200)),n.k==="seal"&&e){let i=or(t),s=1.4;mg([Math.cos(i)*s,Math.sin(i)*s,0]),gg()}n.k==="crack"&&(_t.shake=.35),n.t===ce&&(n.k==="blizzard"&&fw(),n.k==="crack"&&(at("#panelWrap").classList.add("flip"),Ci("Ice crack! Your console flipped. Turn your phone around")),n.k==="skua"&&Ci("A skua stole one of your labels!"))}function sw(n,t){if(En.ph=t,t==="q"){for(let e=0;e<3;e++)setTimeout(()=>Ke([523,659,784][e],.15),e*120);Ud(),P.q>=3&&!$h&&!Be&&($h=!0,cr("lf-wins",String((+cr("lf-wins")||0)+1)),Ci("+1 Pen Island win toward new outfits"))}if(t==="over"){Ke(110,.6,"triangle",.08);let e=Math.max(0,P.q-1);cr("cc-best",Math.max(e,+cr("cc-best")||0))}t==="play"&&(qn=0,vo="")}var An=[],$a=[];function zx(){let n=P?P.pl:[{id:ce,n:bo(),...Ka}];for(let t=0;t<6;t++){let e=n[t],i=An[t];if(e&&(!i||i.who!==e.id+e.h+e.p+e.x+e.e)){i?.dispose();let s=new Fh(t,{h:e.h,p:e.p,x:e.x,e:e.e});s.who=e.id+e.h+e.p+e.x+e.e;let[r,o]=Ld(t,dx);s.x=r,s.z=o,s.yaw=s.face=Math.atan2(r,o),An[t]=s,$a[t]||=cg(),$a[t].visible=!0,$a[t].position.set(r,.008,o)}else!e&&i&&(i.dispose(),An[t]=null,$a[t]&&($a[t].visible=!1))}mx(n.length)}var Jh=new L(0,9,16),Rx=new L(0,.6,0),_o=new L,kx=0,zd=-1;function Gx(n,t=-1){kx=performance.now()+n,zd=t}function rw(n,t){let e=Mo(ce),i=P&&P.ph==="play"&&e>=0,s=performance.now()<kx,r,o,a=46;if(i&&!s){let f=or(e),p=[Math.cos(f),Math.sin(f)];r=[p[0]*11.8+p[1]*2,6.6,p[1]*11.8-p[0]*2],o=[p[0]*2.9,.75,p[1]*2.9],a=46}else if(s&&zd>=0){let f=or(zd),p=[Math.cos(f),Math.sin(f)];r=[p[0]*9+p[1]*3,5.5,p[1]*9-p[0]*3],o=[p[0]*4,.6,p[1]*4]}else{let f=n*.06+1.1;r=[Math.cos(f)*15.5,9.5,Math.sin(f)*15.5],o=[0,.4,0],a=P?.ph==="play"?48:44}let c=1-Math.exp(-t*2.2);Jh.lerp(_o.set(...r),c),Rx.lerp(_o.set(...o),c),_t.track={p:Jh.toArray(),l:Rx.toArray(),w:1,fov:a};let l=at("#sheet"),h=l&&!l.hidden?l.offsetHeight:0;_t.pad={t:0,b:h*.92,r:0}}function ow(){let n=P?P.pl:[],t="";n.forEach((i,s)=>{let r=An[s];if(!r||(_o.set(r.x,1.78+le.position.y,r.z).project(Xe),_o.z>1))return;let o=(_o.x*.5+.5)*innerWidth,a=(-_o.y*.5+.5)*innerHeight,c=P&&P.ph!=="lobby"&&P.lead===i.id;t+=`<div class="tag${i.id===ce?" me":""}${c?" lead":""}" style="--c:${Ii[s].c};transform:translate(${o.toFixed(0)}px,${a.toFixed(0)}px) translate(-50%,-100%)">${c?"<em>Chief</em>":""}${ar(i.n)}<small>${Ii[s].n}</small></div>`});let e=at("#tags");e.innerHTML!==t&&(e.innerHTML=t)}function Ss(n){iu(!!P&&P.ph==="play"),HS(".pane").forEach(t=>t.hidden=t.id!==n),at("#sheet").hidden=!n,at("#title").hidden=n!=="home",at("#hud").hidden=!(P&&(P.ph==="play"||P.ph==="q"))}var vo="",qn=0;function jh(){if(!P)return;let n=P.ph;if(n==="lobby")Ss("lobby"),kd();else if(n==="play"){if(Mo(ce)<0){Ss("lobby"),kd(),at("#lobT").textContent="This crew is already playing. Wait for the next round.";return}Ss("play"),lw()}else n==="q"?(Ss("qscr"),cw()):n==="over"&&(Ss("over"),hw());aw(),uw()}function aw(){if(!P||P.ph==="lobby")return;let n=P.pl.find(t=>t.id===P.lead);at("#sL").textContent=`Season ${P.q}`,at("#cL").textContent=n?`Chief: ${n.id===ce?"you":n.n}`:"",at("#vL").textContent=Vd(P.val),at("#iceB i").style.width=P.run*10+"%",at("#iceB").classList.toggle("low",P.run<=3),at("#prgB i").style.width=Math.min(100,P.prog/Math.max(1,P.tgt)*100)+"%",at("#pL").textContent=`${P.prog}/${P.tgt}`}function kd(){at("#cCode").textContent=es?es.slice(3):"",at("#crewL").innerHTML=P.pl.map((t,e)=>`<div class="mate" style="--c:${Ii[e].c}"><b>${ar(t.n)}${t.id===ce?" (you)":""}</b><small>${Ii[e].n} \xB7 ${Ii[e].b}</small></div>`).join("");let n=P.pl.length;at("#bStart").hidden=!Pi(),at("#bStart").disabled=n<2,at("#lobT").textContent=Pi()?n<2?"Need at least 2 penguins. Up to 6 can play.":`${n} penguins ready. Same room, sound on!`:"Waiting for the host to start\u2026",at("#netL").textContent=ai.connected()?"Live":"Connecting\u2026"}function lw(){let n=P.P[ce]||[],t=Mo(ce),e=Be?{n:"Solo founder",b:"Every station",c:"#f2b61f"}:Ii[t];document.documentElement.style.setProperty("--rc",e.c),at("#roleL").innerHTML=`${ar(e.n)} <small>${ar(e.b)}</small>`;let i=n.map(o=>o.c.map(a=>a.i).join()).join("|")+qn;i!==vo&&(vo=i,at("#tabs").innerHTML=n.map((o,a)=>`<button class="${a===qn?"on":""}" data-tab="${a}">${ar(o.n)}</button>`).join(""),at("#panel").innerHTML=n[qn]?wx(n[qn]):""),n[qn]&&Bd(at("#panel"),n[qn],_n,P.E&&P.E.k==="skua"&&P.E.t===ce?P.E.c:null);let s=P.M,r=s&&s.lead===ce;at("#mis").hidden=!r,at("#ord").hidden=!!r,at("#heads").hidden=!(s&&!r),r&&(at("#misT").textContent=s.m,at("#misL").innerHTML=s.reqs.map(o=>`<li class="${o.d?"done":""}" style="--c:${Ii[o.r]?.c||"#fff"}"><b>${ar(P.pl[o.r]?.n||"")}</b> ${ar(o.x)}</li>`).join(""))}function cw(){let n=P.pl[P.q%Math.max(1,P.pl.length)];at("#qT").textContent=`Season ${P.q} done!`,at("#qP").textContent=`The ice grew back a little. ${Be?"":`Next Station Chief: ${n?.id===ce?"you":n?.n||""}.`}`,at("#qS").innerHTML=`<div><small>Valuation</small><b>${Vd(P.val)}</b></div><div><small>Ice sheet</small><b>${P.run}/10</b></div><div><small>Orders done</small><b>${P.ok}</b></div><div><small>Missed</small><b>${P.miss}</b></div>`}var Ix="";function hw(){let n=Math.max(0,P.q-1),t=Math.max(n,+cr("cc-best")||0);if(at("#oT").textContent=P.pl.length?"The station sank":"The crew left",at("#oP").textContent=n?`Your crew ran Floe Station for ${n} season${n>1?"s":""}.`:"The station sank in its first season. Shout louder!",at("#oS").innerHTML=`<div><small>Valuation</small><b>${Vd(P.val)}</b></div><div><small>Seasons</small><b>${n}</b></div><div><small>Orders done</small><b>${P.ok}</b></div><div><small>Best ever</small><b>${t}</b></div>`,Ix!==P.ok+":"+P.val&&P.pl.length){Ix=P.ok+":"+P.val;let e=10+n*8+Math.min(40,P.ok),i=ap({game:"crew",won:n>0&&n>=t,friends:P.pl.length>1,fish:e});at("#oF").textContent=[`+${e} fish. You have ${tl()}.`,...i].join(`
`)}at("#bAgain").hidden=!Pi()}var Px;function Lx(n){let t=at("#ord");t.classList.remove("ok","miss"),t.offsetWidth,t.classList.add(n),clearTimeout(Px),Px=setTimeout(()=>t.classList.remove(n),400)}var Dx;function Ci(n){let t=at("#toast");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout(Dx),Dx=setTimeout(()=>t.classList.remove("on"),2600)}var Vx=(n,t)=>{if(n==="set")Ke(320+Math.random()*300,.04);else if(n==="tap")Ke(440,.06),Ts(12);else if(n==="hold")Ke(260,.05,"triangle");else if(n==="crank"){Math.random()<.25&&Ke(180+Math.random()*60,.02);return}Be||Es(),P?.P[ce]?.[qn]&&Bd(at("#panel"),P.P[ce][qn],_n,null)};Tx(at("#panel"),_n,Vx);at("#tabs").addEventListener("pointerdown",n=>{let t=n.target.closest("[data-tab]");t&&(qn=+t.dataset.tab,Ke(600,.03,"triangle"),jh())});{let n=null,t=at("#panel");t.addEventListener("touchstart",e=>{n=e.target.closest("[data-lev],[data-crank],[data-hold]")?null:e.touches[0].clientX},{passive:!0}),t.addEventListener("touchend",e=>{if(n===null||!P?.P[ce])return;let i=e.changedTouches[0].clientX-n;if(Math.abs(i)>70){let s=P.P[ce].length;qn=(qn+(i<0?1:s-1))%s,Ke(600,.03,"triangle"),jh()}n=null})}var Xd=!1,Gd=0;function uw(){let n=P&&P.ph==="play"?P.E:null;if(at("#orca").hidden=!(n&&n.k==="orca"),n&&n.k==="orca"){let e=ns(ce).h-(n.b[ce]??0)>=1,i=P.pl.filter(s=>ns(s.id).h-(n.b[s.id]??0)<1).length;at("#hud2").classList.toggle("done",e),at("#hud2").textContent=e?"HUDDLED":"HUDDLE",at("#orcaN").textContent=Pi()||Be?`${i} still to huddle`:"Everyone has to tap!"}let t=!!n&&n.k==="seal";t&&at("#seal").hidden&&(at("#seal").hidden=!1,Hx()),t||(at("#seal").hidden=!0),document.body.classList.toggle("quake",t)}function Hx(){let n=at("#sealB");n.style.left=20+Math.random()*(innerWidth-150)+"px",n.style.top=innerHeight*.45+Math.random()*(innerHeight*.4)+"px"}at("#sealB").addEventListener("pointerdown",n=>{n.preventDefault(),_n.l++,Ke(200+_n.l%5*60,.06),Ts(15),Hx(),Be||Es()});at("#hud2").addEventListener("pointerdown",n=>{n.preventDefault(),_n.h++,Ke(700,.1),Ts(30),Be||Es(),jh()});function fw(){Xd=!0,Gd=0;let n=at("#frost"),t=Math.min(2,devicePixelRatio||1);n.width=innerWidth*t,n.height=innerHeight*t;let e=n.getContext("2d");e.scale(t,t),e.fillStyle="rgba(240,248,252,.96)",e.fillRect(0,0,innerWidth,innerHeight);for(let i=0;i<260;i++)e.fillStyle=`rgba(255,255,255,${Math.random()*.9})`,e.beginPath(),e.arc(Math.random()*innerWidth,Math.random()*innerHeight,2+Math.random()*9,0,7),e.fill();n.hidden=!1,at("#frostT").hidden=!1}function qd(){Xd=!1,at("#frost").hidden=!0,at("#frostT").hidden=!0}{let n=at("#frost"),t,e,i=s=>{if(!Xd)return;let r=n.getContext("2d");r.globalCompositeOperation="destination-out",r.lineWidth=70,r.lineCap="round",r.beginPath(),r.moveTo(t??s.clientX,e??s.clientY),r.lineTo(s.clientX,s.clientY),r.stroke(),r.globalCompositeOperation="source-over",Gd+=Math.hypot(s.clientX-(t??s.clientX),s.clientY-(e??s.clientY)),t=s.clientX,e=s.clientY,Gd>innerWidth*9&&qd()};n.addEventListener("pointerdown",s=>{t=s.clientX,e=s.clientY,i(s)}),n.addEventListener("pointermove",s=>{(s.buttons||s.pointerType==="touch")&&i(s)}),n.addEventListener("pointerup",()=>{t=e=void 0})}var Ux=performance.now()/1e3,Wx=/[?&]still\b/.test(location.search);function Xx(){requestAnimationFrame(Xx);let n=performance.now()/1e3,t=Math.min(.1,n-Ux);Ux=n,zx(),An.forEach((e,i)=>{e&&(e.look=[Jh.x,Jh.z],e.pose(n,t))}),Wx||(xx(n,t),hx(n,t),rw(n,t),Ph(n,t),ow()),dw()}function dw(){if(!P||P.ph!=="play")return;let n=YS();if(P.M&&P.M.lead===ce){let r=Math.max(0,(P.M.e-n)/P.M.d);at("#misB i").style.width=r*100+"%";return}let t=P.I[ce],e=at("#ordT");if(!t){e.textContent=P.M?"Listen to the Chief!":"Stand by\u2026",at("#tm i").style.width="0",at("#ordS").textContent="";return}if(n<t.s){e.textContent="Get ready\u2026",at("#ordS").textContent="Read your orders out loud",at("#tm i").style.width="100%";return}e.dataset.k!==t.c+t.s&&(e.dataset.k=t.c+t.s,e.textContent=t.x,Ke(520,.04,"triangle"));let i=t.o===ce?"This one is on your console!":Be?"":"Shout it! Someone else has this control";at("#ordS").textContent!==i&&(at("#ordS").textContent=i);let s=Math.max(0,(t.e-n)/t.d);at("#tm i").style.width=s*100+"%",at("#tm i").classList.toggle("low",s<.3)}var pw="BCDFGHJKLMNPQRSTVWXZ",qx=()=>{for(let n of["c","t"])_n[n]={};_n.h=_n.l=0};function Yx(n){es="cc-"+n,Be=!1,P=null,Od=0,vo="",$h=!1,qx(),Ss("lobby"),at("#cCode").textContent=n,at("#crewL").innerHTML="",at("#lobT").textContent="Finding the crew\u2026",at("#bStart").hidden=!0,Es()}var mw=n=>()=>lp(()=>{let t=at("#nick");t&&!t.value&&(t.value=Ps("lf-nick")),n()});at("#bNew").onclick=mw(()=>{let n=Array.from({length:4},()=>Ri([...pw])).join("");Yx(n),Fx(),P.pl=[Zh(ce,bo(),Ka)],Es(),hr()});at("#bJoin").onclick=()=>{let n=at("#inCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(n.length!==4){Ci("Enter the 4-letter crew code");return}Yx(n)};at("#inCode").addEventListener("keydown",n=>{n.key==="Enter"&&at("#bJoin").click()});at("#bSolo").onclick=()=>{Be=!0,es=null,vo="",qx(),Fx(),P.pl=[Zh(ce,bo(),Ka)],P.pl[0].r=0,P.run=10,Kh(1),hr()};at("#bStart").onclick=()=>{!Pi()||P.pl.length<2||(P.pl.forEach((n,t)=>n.r=t),P.run=10,P.ok=P.miss=P.val=0,Kh(1),P.now=Date.now(),Es(),hr())};at("#bAgain").onclick=()=>{if(Pi()){if(vo="",$h=!1,P.run=10,P.ok=P.miss=P.val=0,Be){Kh(1),hr();return}P.ph="lobby",P.q=0,P.now=Date.now(),Es(),hr()}};var Yd=()=>{es=null,Be=!1,P=null,qd(),ad(0),Oa(),En={fx:{},run:10,q:0,ph:"",E:""},Za(10,1),ai.publish({pid:ce,code:null,g:null,in:null}),Ss("home")};at("#bLeave").onclick=Yd;at("#bHome").onclick=Yd;at("#bQuit").onclick=()=>{let n=at("#bQuit");if(n.dataset.sure){delete n.dataset.sure,n.textContent="Quit",Yd();return}n.dataset.sure=1,n.textContent="Tap again",setTimeout(()=>{delete n.dataset.sure,n.textContent="Quit"},2500)};at("#bBack").onclick=()=>{location.href="./"};setInterval(()=>{if(at("#netS").textContent=ai.connected()?`Playing as ${bo()}`:"Connecting to the colony\u2026",es&&!Be&&P&&!Pi()){let n=Hd().find(t=>t.g&&t.g.host===t.pid);(!n||ai.age(n.pid)>15e3)&&(at("#lobT").textContent="Lost the host. Waiting for them to come back\u2026")}P&&P.ph==="lobby"&&kd()},1e3);window.__cc={get g(){return P},pid:ce,me:_n,act:(n,t,e)=>{e?_n.t[n]=(_n.t[n]||0)+e:_n.c[n]=t,Vx("set",n)}};(async()=>{let n=at("#load i"),t=0;Ra.forEach(e=>e.then(()=>{n.style.width=10+50*++t/Ra.length+"%"},()=>{})),Sg("auto"),px(),Za(10,1),zx(),Rd(),await Promise.all(Ra).catch(()=>{}),await yx(),Za(10,1),Wx||await Eg([...Qg()],e=>{n.style.width=60+40*e+"%"}).catch(()=>{}),requestAnimationFrame(Xx),at("#load").classList.add("out"),setTimeout(()=>at("#load").hidden=!0,500),Ss("home")})();export{Ii as ROLES};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

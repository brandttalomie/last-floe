var Hs=(n,t=null)=>{try{return localStorage.getItem(n)??t}catch{return t}},Vs=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},Uu=(n,t)=>{try{return JSON.parse(Hs(n))||t}catch{return t}},Cl=()=>+Hs("lf-fish",0)||0,Bp=n=>(Vs("lf-fish",Cl()+Math.max(0,Math.round(n))),Cl()),vT=(()=>{let n=Hs("lf-did");return n||Vs("lf-did",n=Math.random().toString(36).slice(2,12)),n})();var Gp=()=>Uu("lf-record",{}),Qy=[["first","First waddle","Finish any game",n=>Gs(n,"p")>=1],["win","Top bird","Win any game",n=>Gs(n,"w")>=1],["five","All-rounder","Play all five room games",n=>["slide","cards","dash","party","brawl"].every(t=>n[t]?.p)],["ten","Regular","Finish 10 games",n=>Gs(n,"p")>=10],["fifty","Part of the ice","Finish 50 games",n=>Gs(n,"p")>=50],["w10","Show-off","Win 10 games",n=>Gs(n,"w")>=10],["w25","Emperor","Win 25 games",n=>Gs(n,"w")>=25],["slide","Cold shoulder","Win 5 at Penguin Slide",n=>(n.slide?.w||0)>=5],["cards","Card shark","Win 5 at Crazy Eights",n=>(n.cards?.w||0)>=5],["dash","Downhill all the way","Win 3 cups in Downhill Dash",n=>(n.dash?.w||0)>=3],["party","Life of the party","Win 3 at Penguin Party",n=>(n.party?.w||0)>=3],["games","Last bird standing","Win The Flipper Games",n=>(n.brawl?.g||0)>=1],["kos","Snow problem","50 knockouts in Snowbrawl",n=>(n.brawl?.k||0)>=50],["friends","Better together","Finish 10 games with friends",n=>Gs(n,"f")>=10]],Gs=(n,t)=>Object.values(n).reduce((e,i)=>e+(i?.[t]||0),0),zp=()=>Qy.filter(n=>n[3](Gp())),Vp=[["p2","Finish 2 games",2,()=>1],["p4","Finish 4 games",4,()=>1],["w1","Win a game",1,n=>+n.won],["w2","Win 2 games",2,n=>+n.won],["f1","Finish a game with a friend",1,n=>+!!n.friends],["slide","Finish a Penguin Slide",1,n=>+(n.game==="slide")],["cards","Finish a Crazy Eights",1,n=>+(n.game==="cards")],["dash","Finish a Downhill Dash cup",1,n=>+(n.game==="dash")],["party","Finish a Penguin Party",1,n=>+(n.game==="party")],["brawl","Finish a Snowbrawl",1,n=>+(n.game==="brawl")],["ko","Get 5 knockouts",5,n=>n.kos||0]],Op=40,Hp=()=>{let n=new Date;return n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate()};function tx(){let n=Hp(),t=Uu("lf-day",{}),e=n;t.d!==n&&Vs("lf-day",JSON.stringify(t={d:n,n:{}}));let i=o=>(e=e*48271%2147483647)%o,s=Vp.slice(),r=[];for(i(9);r.length<3;){let o=s.splice(i(s.length),1)[0];r.some(a=>a[0][0]===o[0][0])||r.push(o)}return r.map(([o,a,c])=>({id:o,text:a,goal:c,n:Math.min(c,t.n[o]||0)}))}function Wp(n){let t=zp().map(a=>a[0]),e=Gp(),i=e[n.game]||={p:0,w:0},s=[];i.p++,n.won&&i.w++,n.friends&&(i.f=(i.f||0)+1),n.kos&&(i.k=(i.k||0)+n.kos),n.won&&n.games&&(i.g=(i.g||0)+1),Vs("lf-record",JSON.stringify(e)),n.won&&Vs("lf-wins",(+Hs("lf-wins",0)||0)+1);let r=tx(),o=Uu("lf-day",{d:Hp(),n:{}});for(let a of r)a.n>=a.goal||(o.n[a.id]=(o.n[a.id]||0)+Vp.find(c=>c[0]===a.id)[3](n),o.n[a.id]>=a.goal&&(Bp(Op),s.push(`Challenge done: ${a.text}. +${Op} fish`)));Vs("lf-day",JSON.stringify(o)),n.fish&&Bp(n.fish);for(let a of zp())t.includes(a[0])||s.unshift(`Trophy: ${a[1]}`);return s}var ds=null,Du=!1;async function Nu(n){Du=n;try{n&&!ds&&!document.hidden?(ds=await navigator.wakeLock?.request("screen"),ds?.addEventListener("release",()=>ds=null),Du||ds?.release()):!n&&ds&&ds.release()}catch{ds=null}}document.addEventListener("visibilitychange",()=>{!document.hidden&&Du&&Nu(!0)});var kp=["Frosty","Waddle","Noodle","Pickles","Captain","Turbo","Snowball","Gumbo","Dizzy","Pudding","Zippy","Mango"],ex=()=>!!(Hs("lf-nick")||"").trim();function Xp(n){if(ex())return n();let t=document.createElement("form"),e=kp[Math.random()*kp.length|0];t.id="ask",t.innerHTML='<style>#ask{position:fixed;inset:0;z-index:30;background:rgba(3,20,30,.6);display:grid;place-content:start center;grid-template-columns:minmax(0,380px);padding:calc(env(safe-area-inset-top) + 70px) 16px 16px}#ask>div{background:#eff6f7;color:#0b2b3c;border-radius:16px;padding:18px;display:grid;gap:12px;font:550 16px/1.35 Archivo,system-ui,sans-serif}#ask label{font:400 27px/1.05 Bagel,sans-serif}#ask input{height:52px;border:2px solid #0b2b3c;border-radius:10px;padding:0 14px;font:650 19px Archivo,sans-serif;background:#fff;color:#0b2b3c;width:100%;user-select:text;-webkit-user-select:text}#ask button{min-height:54px;border:0;border-radius:10px;background:#ffc51f;box-shadow:0 5px 0 #c98c00;color:#0b2b3c;font:400 21px Bagel,sans-serif}</style><div><label for="askN">What should we call you?</label><input id="askN" maxlength="12" autocomplete="off" spellcheck="false"><button>Let\u2019s go</button></div>',document.body.append(t);let i=t.querySelector("input");i.placeholder=e,i.focus(),t.onsubmit=s=>{s.preventDefault(),Vs("lf-nick",i.value.trim().slice(0,12)||e),t.remove(),n()}}var L0=0,Tf=1,D0=2;var Va=1,U0=2,Ri=3,ji=0,wn=1,Me=2,es=0,Zs=1,sr=2,Ef=3,Af=4,N0=5,_s=100,F0=101,B0=102,z0=103,O0=104,k0=200,G0=201,V0=202,H0=203,oc=204,ac=205,W0=206,X0=207,q0=208,Y0=209,$0=210,Z0=211,J0=212,K0=213,j0=214,Bc=0,zc=1,Oc=2,Js=3,kc=4,Gc=5,Vc=6,Hc=7,Cf=0,Q0=1,tm=2,ns=0,em=1,nm=2,im=3,Wc=4,sm=5,rm=6,om=7,ff="attached",am="detached",Rf=300,rr=301,or=302,ro=303,Xc=304,Ha=306,bs=1e3,Ms=1001,lc=1002,Cn=1003,lm=1004;var Wa=1005;var bn=1006,qc=1007;var Ii=1008;var yi=1009,If=1010,Pf=1011,oo=1012,Yc=1013,Is=1014,Jn=1015,ao=1016,$c=1017,Zc=1018,lo=1020,Lf=35902,Df=35899,Uf=1021,Nf=1022,zn=1023,Xr=1026,co=1027,Jc=1028,Kc=1029,Ff=1030,jc=1031;var Qc=1033,Xa=33776,qa=33777,Ya=33778,$a=33779,th=35840,eh=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37808,lh=37809,ch=37810,hh=37811,uh=37812,fh=37813,dh=37814,ph=37815,mh=37816,gh=37817,yh=37818,xh=37819,vh=37820,Mh=37821,_h=36492,bh=36494,Sh=36495,wh=36283,Th=36284,Eh=36285,Ah=36286;var aa=2300,cc=2301,rc=2302,df=2400,pf=2401,mf=2402;var cm=3200,hm=3201;var Bf=0,um=1,is="",qe="srgb",Ks="srgb-linear",la="linear",Te="srgb";var $s=7680;var gf=519,fm=512,dm=513,pm=514,zf=515,mm=516,gm=517,ym=518,xm=519,hc=35044,Of=35048;var kf="300 es",ci=2e3,ca=2001;var Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,ia=Math.PI/180,qr=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Gf(n,t){return(n%t+t)%t}function ix(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function sx(n,t,e){return n!==t?(e-n)/(t-n):0}function sa(n,t,e){return(1-e)*n+e*t}function rx(n,t,e,i){return sa(n,t,1-Math.exp(-e*i))}function ox(n,t=1){return t-Math.abs(Gf(n,t*2)-t)}function ax(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function lx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function cx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hx(n,t){return n+Math.random()*(t-n)}function ux(n){return n*(.5-Math.random())}function fx(n){n!==void 0&&(qp=n);let t=qp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dx(n){return n*ia}function px(n){return n*qr}function mx(n){return(n&n-1)===0&&n!==0}function gx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),p=o((t-i)/2),d=r((i-t)/2),v=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*v,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*v,a*l);break;case"ZYZ":n.set(c*v,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ho={DEG2RAD:ia,RAD2DEG:qr,generateUUID:hi,clamp:ce,euclideanModulo:Gf,mapLinear:ix,inverseLerp:sx,lerp:sa,damp:rx,pingpong:ox,smoothstep:ax,smootherstep:lx,randInt:cx,randFloat:hx,randFloatSpread:ux,seededRandom:fx,degToRad:dx,radToDeg:px,isPowerOfTwo:mx,ceilPowerOfTwo:gx,floorPowerOfTwo:yx,setQuaternionFromProperEuler:xx,normalize:we,denormalize:li},J=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],d=r[o+1],v=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=v,t[e+3]=m;return}if(f!==m||c!==p||l!==d||h!==v){let g=1-a,u=c*p+l*d+h*v+f*m,x=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let b=Math.sqrt(y),w=Math.atan2(b,u*x);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b}let M=a*x;if(c=c*g+p*M,l=l*g+d*M,h=h*g+v*M,f=f*g+m*M,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],p=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*f+c*d-l*p,t[e+1]=c*v+h*p+l*f-a*d,t[e+2]=l*v+h*d+a*p-c*f,t[e+3]=h*v-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),p=c(i/2),d=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*d*v,this._y=l*d*f-p*h*v,this._z=l*h*v+p*d*f,this._w=l*h*f-p*d*v;break;case"YXZ":this._x=p*h*f+l*d*v,this._y=l*d*f-p*h*v,this._z=l*h*v-p*d*f,this._w=l*h*f+p*d*v;break;case"ZXY":this._x=p*h*f-l*d*v,this._y=l*d*f+p*h*v,this._z=l*h*v+p*d*f,this._w=l*h*f-p*d*v;break;case"ZYX":this._x=p*h*f-l*d*v,this._y=l*d*f+p*h*v,this._z=l*h*v-p*d*f,this._w=l*h*f+p*d*v;break;case"YZX":this._x=p*h*f+l*d*v,this._y=l*d*f+p*h*v,this._z=l*h*v-p*d*f,this._w=l*h*f-p*d*v;break;case"XZY":this._x=p*h*f-l*d*v,this._y=l*d*f-p*h*v,this._z=l*h*v+p*d*f,this._w=l*h*f+p*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fu.copy(this).projectOnVector(t),this.sub(Fu)}reflect(t){return this.sub(Fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fu=new L,Yp=new ui,re=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],d=i[5],v=i[8],m=s[0],g=s[3],u=s[6],x=s[1],y=s[4],M=s[7],b=s[2],w=s[5],T=s[8];return r[0]=o*m+a*x+c*b,r[3]=o*g+a*y+c*w,r[6]=o*u+a*M+c*T,r[1]=l*m+h*x+f*b,r[4]=l*g+h*y+f*w,r[7]=l*u+h*M+f*T,r[2]=p*m+d*x+v*b,r[5]=p*g+d*y+v*w,r[8]=p*u+d*M+v*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,d=l*r-o*c,v=e*f+i*p+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(a*i-s*o)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bu.makeScale(t,e)),this}rotate(t){return this.premultiply(Bu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new re;function Vf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vm(){let n=ha("canvas");return n.style.display="block",n}var $p={};function Yr(n){n in $p||($p[n]=!0,console.warn(n))}function Mm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zp=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vx(){let n={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ks]:{primaries:t,whitePoint:i,transfer:la,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),n}var ye=vx();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ar===void 0&&(Ar=ha("canvas")),Ar.width=t.width,Ar.height=t.height;let s=Ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mx=0,$r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zu(s[o].image)):r.push(zu(s[o]))}else r=zu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _x=0,Ou=new L,sn=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ms,s=Ms,r=bn,o=Ii,a=zn,c=yi,l=n.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=hi(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Rf;sn.DEFAULT_ANISOTROPY=1;var Ce=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],v=c[9],m=c[2],g=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(v+g)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(d+1)/2,b=(u+1)/2,w=(h+p)/4,T=(f+m)/4,A=(v+g)/4;return y>M&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=T/i):M>b?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=A/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-v)*(g-v)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(f-m)/x,this.z=(p-h)/x,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends Qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new sn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ua=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(t.matrixWorld),this.union(Rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qo),Il.subVectors(this.max,qo),Cr.subVectors(t.a,qo),Rr.subVectors(t.b,qo),Ir.subVectors(t.c,qo),ps.subVectors(Rr,Cr),ms.subVectors(Ir,Rr),Ws.subVectors(Cr,Ir);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ws.z,Ws.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ws.z,0,-Ws.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ws.y,Ws.x,0];return!ku(e,Cr,Rr,Ir,Il)||(e=[1,0,0,0,1,0,0,0,1],!ku(e,Cr,Rr,Ir,Il))?!1:(Pl.crossVectors(ps,ms),e=[Pl.x,Pl.y,Pl.z],ku(e,Cr,Rr,Ir,Il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new L,new L,new L,new L,new L,new L,new L,new L],ri=new L,Rl=new fi,Cr=new L,Rr=new L,Ir=new L,ps=new L,ms=new L,Ws=new L,qo=new L,Il=new L,Pl=new L,Xs=new L;function ku(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xs.fromArray(n,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=t.dot(Xs),l=e.dot(Xs),h=i.dot(Xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var bx=new fi,Yo=new L,Gu=new L,$n=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(Gu)),this.expandByPoint(Yo.copy(t.center).sub(Gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qi=new L,Vu=new L,Ll=new L,gs=new L,Hu=new L,Dl=new L,Wu=new L,Ss=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vu.copy(t).add(e).multiplyScalar(.5),Ll.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(Vu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ll),a=gs.dot(this.direction),c=-gs.dot(Ll),l=gs.lengthSq(),h=Math.abs(1-o*o),f,p,d,v;if(h>0)if(f=o*c-a,p=o*a-c,v=r*h,f>=0)if(p>=-v)if(p<=v){let m=1/h;f*=m,p*=m,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-v?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=v?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vu).addScaledVector(Ll,p),d}intersectSphere(t,e){qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,i,s,r){Hu.subVectors(e,t),Dl.subVectors(i,t),Wu.crossVectors(Hu,Dl);let o=this.direction.dot(Wu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,t);let c=a*this.direction.dot(Dl.crossVectors(gs,Dl));if(c<0)return null;let l=a*this.direction.dot(Hu.cross(gs));if(l<0||c+l>o)return null;let h=-a*gs.dot(Wu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,p,d,v,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,p,d,v,m,g)}set(t,e,i,s,r,o,a,c,l,h,f,p,d,v,m,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=v,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*f,v=a*h,m=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+v*l,e[5]=p-m*l,e[9]=-a*c,e[2]=m-p*l,e[6]=v+d*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,d=c*f,v=l*h,m=l*f;e[0]=p+m*a,e[4]=v*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=m+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,d=c*f,v=l*h,m=l*f;e[0]=p-m*a,e[4]=-o*f,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=m-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,d=o*f,v=a*h,m=a*f;e[0]=c*h,e[4]=v*l-d,e[8]=p*l+m,e[1]=c*f,e[5]=m*l+p,e[9]=d*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,d=o*l,v=a*c,m=a*l;e[0]=c*h,e[4]=m-p*f,e[8]=v*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+v,e[10]=p-m*f}else if(t.order==="XZY"){let p=o*c,d=o*l,v=a*c,m=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+m,e[5]=o*h,e[9]=d*f-v,e[2]=v*f-d,e[6]=a*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sx,t,wx)}lookAt(t,e,i){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ys.crossVectors(i,Un),ys.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ys.crossVectors(i,Un)),ys.normalize(),Ul.crossVectors(Un,ys),s[0]=ys.x,s[4]=Ul.x,s[8]=Un.x,s[1]=ys.y,s[5]=Ul.y,s[9]=Un.y,s[2]=ys.z,s[6]=Ul.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],d=i[13],v=i[2],m=i[6],g=i[10],u=i[14],x=i[3],y=i[7],M=i[11],b=i[15],w=s[0],T=s[4],A=s[8],_=s[12],S=s[1],I=s[5],U=s[9],F=s[13],V=s[2],H=s[6],k=s[10],Z=s[14],B=s[3],ot=s[7],ht=s[11],dt=s[15];return r[0]=o*w+a*S+c*V+l*B,r[4]=o*T+a*I+c*H+l*ot,r[8]=o*A+a*U+c*k+l*ht,r[12]=o*_+a*F+c*Z+l*dt,r[1]=h*w+f*S+p*V+d*B,r[5]=h*T+f*I+p*H+d*ot,r[9]=h*A+f*U+p*k+d*ht,r[13]=h*_+f*F+p*Z+d*dt,r[2]=v*w+m*S+g*V+u*B,r[6]=v*T+m*I+g*H+u*ot,r[10]=v*A+m*U+g*k+u*ht,r[14]=v*_+m*F+g*Z+u*dt,r[3]=x*w+y*S+M*V+b*B,r[7]=x*T+y*I+M*H+b*ot,r[11]=x*A+y*U+M*k+b*ht,r[15]=x*_+y*F+M*Z+b*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],d=t[14],v=t[3],m=t[7],g=t[11],u=t[15];return v*(+r*c*f-s*l*f-r*a*p+i*l*p+s*a*d-i*c*d)+m*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+g*(+e*l*f-e*a*d-r*o*f+i*o*d+r*a*h-i*l*h)+u*(-s*a*h-e*c*f+e*a*p+s*o*f-i*o*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],d=t[11],v=t[12],m=t[13],g=t[14],u=t[15],x=f*g*l-m*p*l+m*c*d-a*g*d-f*c*u+a*p*u,y=v*p*l-h*g*l-v*c*d+o*g*d+h*c*u-o*p*u,M=h*m*l-v*f*l+v*a*d-o*m*d-h*a*u+o*f*u,b=v*f*c-h*m*c-v*a*p+o*m*p+h*a*g-o*f*g,w=e*x+i*y+s*M+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=x*T,t[1]=(m*p*r-f*g*r-m*s*d+i*g*d+f*s*u-i*p*u)*T,t[2]=(a*g*r-m*c*r+m*s*l-i*g*l-a*s*u+i*c*u)*T,t[3]=(f*c*r-a*p*r-f*s*l+i*p*l+a*s*d-i*c*d)*T,t[4]=y*T,t[5]=(h*g*r-v*p*r+v*s*d-e*g*d-h*s*u+e*p*u)*T,t[6]=(v*c*r-o*g*r-v*s*l+e*g*l+o*s*u-e*c*u)*T,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*T,t[8]=M*T,t[9]=(v*f*r-h*m*r-v*i*d+e*m*d+h*i*u-e*f*u)*T,t[10]=(o*m*r-v*a*r+v*i*l-e*m*l-o*i*u+e*a*u)*T,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*d-e*a*d)*T,t[12]=b*T,t[13]=(h*m*s-v*f*s+v*i*p-e*m*p-h*i*g+e*f*g)*T,t[14]=(v*a*s-o*m*s-v*i*c+e*m*c+o*i*g-e*a*g)*T,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*p+e*a*p)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,d=r*h,v=r*f,m=o*h,g=o*f,u=a*f,x=c*l,y=c*h,M=c*f,b=i.x,w=i.y,T=i.z;return s[0]=(1-(m+u))*b,s[1]=(d+M)*b,s[2]=(v-y)*b,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(p+u))*w,s[6]=(g+x)*w,s[7]=0,s[8]=(v+y)*T,s[9]=(g-x)*T,s[10]=(1-(p+m))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let l=1/r,h=1/o,f=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,e.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ci,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),v,m;if(c)v=r/(o-r),m=o*r/(o-r);else if(a===ci)v=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ca)v=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ci,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),d=-(i+s)/(i-s),v,m;if(c)v=1/(o-r),m=o/(o-r);else if(a===ci)v=-2/(o-r),m=-(o+r)/(o-r);else if(a===ca)v=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Pr=new L,oi=new ue,Sx=new L(0,0,0),wx=new L(1,1,1),ys=new L,Ul=new L,Un=new L,Kp=new ue,jp=new ui,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jp.setFromEuler(this),this.setFromQuaternion(jp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tx=0,Qp=new L,Lr=new ui,Yi=new ue,Nl=new L,$o=new L,Ex=new L,Ax=new ui,t0=new L(1,0,0),e0=new L(0,1,0),n0=new L(0,0,1),i0={type:"added"},Cx={type:"removed"},Dr={type:"childadded",child:null},Xu={type:"childremoved",child:null},We=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new di,i=new ui,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new re}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(t0,t)}rotateY(t){return this.rotateOnAxis(e0,t)}rotateZ(t){return this.rotateOnAxis(n0,t)}translateOnAxis(t,e){return Qp.copy(t).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(t0,t)}translateY(t){return this.translateOnAxis(e0,t)}translateZ(t){return this.translateOnAxis(n0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Nl.copy(t):Nl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt($o,Nl,this.up):Yi.lookAt(Nl,$o,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(i0),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cx),Xu.child=t,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(i0),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,Ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,Ax,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};We.DEFAULT_UP=new L(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new L,$i=new L,qu=new L,Zi=new L,Ur=new L,Nr=new L,s0=new L,Yu=new L,$u=new L,Zu=new L,Ju=new Ce,Ku=new Ce,ju=new Ce,Ji=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ai.subVectors(s,e),$i.subVectors(i,e),qu.subVectors(t,e);let o=ai.dot(ai),a=ai.dot($i),c=ai.dot(qu),l=$i.dot($i),h=$i.dot(qu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-a*h)*p,v=(o*h-a*c)*p;return r.set(1-d-v,v,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zi.x),c.addScaledVector(o,Zi.y),c.addScaledVector(a,Zi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ju.setScalar(0),Ku.setScalar(0),ju.setScalar(0),Ju.fromBufferAttribute(t,e),Ku.fromBufferAttribute(t,i),ju.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ju,r.x),o.addScaledVector(Ku,r.y),o.addScaledVector(ju,r.z),o}static isFrontFacing(t,e,i,s){return ai.subVectors(i,e),$i.subVectors(t,e),ai.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),ai.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ur.subVectors(s,i),Nr.subVectors(r,i),Yu.subVectors(t,i);let c=Ur.dot(Yu),l=Nr.dot(Yu);if(c<=0&&l<=0)return e.copy(i);$u.subVectors(t,s);let h=Ur.dot($u),f=Nr.dot($u);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Ur,o);Zu.subVectors(t,r);let d=Ur.dot(Zu),v=Nr.dot(Zu);if(v>=0&&d<=v)return e.copy(r);let m=d*l-c*v;if(m<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(i).addScaledVector(Nr,a);let g=h*v-d*f;if(g<=0&&f-h>=0&&d-v>=0)return s0.subVectors(r,s),a=(f-h)/(f-h+(d-v)),e.copy(s).addScaledVector(s0,a);let u=1/(g+m+p);return o=m*u,a=p*u,e.copy(i).addScaledVector(Ur,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Qu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var it=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=Gf(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Qu(o,r,t+1/3),this.g=Qu(o,r,t),this.b=Qu(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let i=_m[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ye.workingToColorSpace(gn.copy(this),t),Math.round(ce(gn.r*255,0,255))*65536+Math.round(ce(gn.g*255,0,255))*256+Math.round(ce(gn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=qe){ye.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(Fl);let i=sa(xs.h,Fl.h,e),s=sa(xs.s,Fl.s,e),r=sa(xs.l,Fl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new it;it.NAMES=_m;var Rx=0,pi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Zs,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oc&&(i.blendSrc=this.blendSrc),this.blendDst!==ac&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},be=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new L,Bl=new J,Ix=0,xe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Bl.fromBufferAttribute(this,e),Bl.applyMatrix3(t),this.setXY(e,Bl.x,Bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}};var fa=class extends xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var da=class extends xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Px=0,qn=new ue,tf=new We,Fr=new L,Nn=new fi,Zo=new fi,hn=new L,pe=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vf(t)?da:fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return tf.lookAt(t),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Nn.min,Zo.min),Nn.expandByPoint(hn),hn.addVectors(Nn.max,Zo.max),Nn.expandByPoint(hn)):(Nn.expandByPoint(Zo.min),Nn.expandByPoint(Zo.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hn.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(t,l),hn.add(Fr)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new L,c[A]=new L;let l=new L,h=new L,f=new L,p=new J,d=new J,v=new J,m=new L,g=new L;function u(A,_,S){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,S),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,_),v.fromBufferAttribute(r,S),h.sub(l),f.sub(l),d.sub(p),v.sub(p);let I=1/(d.x*v.y-v.x*d.y);isFinite(I)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(I),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(I),a[A].add(m),a[_].add(m),a[S].add(m),c[A].add(g),c[_].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,_=x.length;A<_;++A){let S=x[A],I=S.start,U=S.count;for(let F=I,V=I+U;F<V;F+=3)u(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new L,M=new L,b=new L,w=new L;function T(A){b.fromBufferAttribute(s,A),w.copy(b);let _=a[A];y.copy(_),y.sub(b.multiplyScalar(b.dot(_))).normalize(),M.crossVectors(w,_);let I=M.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,I)}for(let A=0,_=x.length;A<_;++A){let S=x[A],I=S.start,U=S.count;for(let F=I,V=I+U;F<V;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,f=new L;if(t)for(let p=0,d=t.count;p<d;p+=3){let v=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),d=0,v=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let u=0;u<h;u++)p[v++]=l[d++]}return new xe(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],d=t(p,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},r0=new ue,qs=new Ss,zl=new $n,o0=new L,Ol=new L,kl=new L,Gl=new L,ef=new L,Vl=new L,a0=new L,Hl=new L,Qt=class extends We{constructor(t=new pe,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(ef.fromBufferAttribute(f,t),o?Vl.addScaledVector(ef,h):Vl.addScaledVector(ef.sub(e),h))}e.add(Vl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(zl.containsPoint(qs.origin)===!1&&(qs.intersectSphere(zl,o0)===null||qs.origin.distanceToSquared(o0)>(t.far-t.near)**2))&&(r0.copy(r).invert(),qs.copy(t.ray).applyMatrix4(r0),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,m=p.length;v<m;v++){let g=p[v],u=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,b=y;M<b;M+=3){let w=a.getX(M),T=a.getX(M+1),A=a.getX(M+2);s=Wl(this,u,t,i,l,h,f,w,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=v,u=m;g<u;g+=3){let x=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=Wl(this,o,t,i,l,h,f,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,m=p.length;v<m;v++){let g=p[v],u=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,b=y;M<b;M+=3){let w=M,T=M+1,A=M+2;s=Wl(this,u,t,i,l,h,f,w,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let g=v,u=m;g<u;g+=3){let x=g,y=g+1,M=g+2;s=Wl(this,o,t,i,l,h,f,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lx(n,t,e,i,s,r,o,a){let c;if(t.side===wn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ji,a),c===null)return null;Hl.copy(a),Hl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Hl);return l<e.near||l>e.far?null:{distance:l,point:Hl.clone(),object:n}}function Wl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ol),n.getVertexPosition(c,kl),n.getVertexPosition(l,Gl);let h=Lx(n,t,e,i,Ol,kl,Gl,a0);if(h){let f=new L;Ji.getBarycoord(a0,Ol,kl,Gl,f),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,c,l,f,new J)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,c,l,f,new J)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,c,l,f,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new L,materialIndex:0};Ji.getNormal(Ol,kl,Gl,p.normal),h.face=p,h.barycoord=f}return h}var Ye=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,d=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2));function v(m,g,u,x,y,M,b,w,T,A,_){let S=M/T,I=b/A,U=M/2,F=b/2,V=w/2,H=T+1,k=A+1,Z=0,B=0,ot=new L;for(let ht=0;ht<k;ht++){let dt=ht*I-F;for(let Ot=0;Ot<H;Ot++){let le=Ot*S-U;ot[m]=le*x,ot[g]=dt*y,ot[u]=V,l.push(ot.x,ot.y,ot.z),ot[m]=0,ot[g]=0,ot[u]=w>0?1:-1,h.push(ot.x,ot.y,ot.z),f.push(Ot/T),f.push(1-ht/A),Z+=1}}for(let ht=0;ht<A;ht++)for(let dt=0;dt<T;dt++){let Ot=p+dt+H*ht,le=p+dt+H*(ht+1),te=p+(dt+1)+H*(ht+1),qt=p+(dt+1)+H*ht;c.push(Ot,le,qt),c.push(le,te,qt),B+=6}a.addGroup(d,B,_),d+=B,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function xn(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Dx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var bm={clone:ar,merge:xn},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=Dx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},pa=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new L,l0=new J,c0=new J,dn=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,l0,c0),e.subVectors(c0,l0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ia*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Br=-90,zr=1,pc=class extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new dn(Br,zr,t,e);r.layers=this.layers,this.add(r);let o=new dn(Br,zr,t,e);o.layers=this.layers,this.add(o);let a=new dn(Br,zr,t,e);a.layers=this.layers,this.add(a);let c=new dn(Br,zr,t,e);c.layers=this.layers,this.add(c);let l=new dn(Br,zr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ma=class extends sn{constructor(t=[],e=rr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mc=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:es});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=bn),new pc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},jt=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),u=this._getHandJoint(l,m);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,v=.005;l.inputState.pinching&&p>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ga=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new it(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ya=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new L,Kr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ts=class extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Or,Jo=new L,kr=new L,Gr=new L,Vr=new J,Ko=new J,Sm=new ue,Xl=new L,jo=new L,ql=new L,h0=new J,nf=new J,u0=new J,ws=class extends We{constructor(t=new ts){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xa(e,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new Kr(i,3,0,!1)),Or.setAttribute("uv",new Kr(i,2,3,!1))}this.geometry=Or,this.material=t,this.center=new J(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),Sm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Gr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Yl(Xl.set(-.5,-.5,0),Gr,o,kr,s,r),Yl(jo.set(.5,-.5,0),Gr,o,kr,s,r),Yl(ql.set(.5,.5,0),Gr,o,kr,s,r),h0.set(0,0),nf.set(1,0),u0.set(1,1);let a=t.ray.intersectTriangle(Xl,jo,ql,!1,Jo);if(a===null&&(Yl(jo.set(-.5,.5,0),Gr,o,kr,s,r),nf.set(0,1),a=t.ray.intersectTriangle(Xl,ql,jo,!1,Jo),a===null))return;let c=t.ray.origin.distanceTo(Jo);c<t.near||c>t.far||e.push({distance:c,point:Jo.clone(),uv:Ji.getInterpolation(Jo,Xl,jo,ql,h0,nf,u0,new J),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Yl(n,t,e,i,s,r){Vr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ko.x=r*Vr.x-s*Vr.y,Ko.y=s*Vr.x+r*Vr.y):Ko.copy(Vr),n.copy(t),n.x+=Ko.x,n.y+=Ko.y,n.applyMatrix4(Sm)}var f0=new L,d0=new Ce,p0=new Ce,Bx=new L,m0=new ue,$l=new L,sf=new $n,g0=new ue,rf=new Ss,va=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ff,this.bindMatrix=new ue,this.bindMatrixInverse=new ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new fi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,$l),this.boundingBox.expandByPoint($l)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,$l),this.boundingSphere.expandByPoint($l)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sf.copy(this.boundingSphere),sf.applyMatrix4(s),t.ray.intersectsSphere(sf)!==!1&&(g0.copy(s).invert(),rf.copy(t.ray).applyMatrix4(g0),!(this.boundingBox!==null&&rf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,rf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ff?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===am?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;d0.fromBufferAttribute(s.attributes.skinIndex,t),p0.fromBufferAttribute(s.attributes.skinWeight,t),f0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=p0.getComponent(r);if(o!==0){let a=d0.getComponent(r);m0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Bx.copy(f0).applyMatrix4(m0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},jr=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},js=class extends sn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Cn,h=Cn,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},y0=new ue,zx=new ue,Ma=class n{constructor(t=[],e=[]){this.uuid=hi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ue)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ue;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:zx;y0.multiplyMatrices(a,e[r]),y0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new js(e,t,t,zn,Jn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jr),this.bones.push(o),this.boneInverses.push(new ue().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Qr=class extends xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hr=new ue,x0=new ue,Zl=[],v0=new fi,Ox=new ue,Qo=new Qt,ta=new $n,Ts=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hr),v0.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(v0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hr),ta.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(i),t.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),x0.multiplyMatrices(i,Hr),Qo.matrixWorld=x0,Qo.raycast(t,Zl);for(let o=0,a=Zl.length;o<a;o++){let c=Zl[o];c.instanceId=r,c.object=this,e.push(c)}Zl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,Jc,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},of=new L,kx=new L,Gx=new re,Yn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=of.subVectors(i,e).cross(kx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(of),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gx.getNormalMatrix(t),s=this.coplanarPoint(of).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new $n,Vx=new J(.5,.5),Jl=new L,to=class{constructor(t=new Yn,e=new Yn,i=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],d=r[7],v=r[8],m=r[9],g=r[10],u=r[11],x=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,u-v,b-x).normalize(),s[1].setComponents(l+o,d+h,u+v,b+x).normalize(),s[2].setComponents(l+a,d+f,u+m,b+y).normalize(),s[3].setComponents(l-a,d-f,u-m,b-y).normalize(),i)s[4].setComponents(c,p,g,M).normalize(),s[5].setComponents(l-c,d-p,u-g,b-M).normalize();else if(s[4].setComponents(l-c,d-p,u-g,b-M).normalize(),e===ci)s[5].setComponents(l+c,d+p,u+g,b+M).normalize();else if(e===ca)s[5].setComponents(c,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let e=Vx.distanceTo(t.center);return Ys.radius=.7071067811865476+e,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eo=class extends pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gc=new L,yc=new L,M0=new ue,ea=new Ss,Kl=new $n,af=new L,_0=new L,_a=class extends We{constructor(t=new pe,e=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)gc.fromBufferAttribute(e,s-1),yc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=gc.distanceTo(yc);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,t.ray.intersectsSphere(Kl)===!1)return;M0.copy(s).invert(),ea.copy(t.ray).applyMatrix4(M0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let m=d,g=v-1;m<g;m+=l){let u=h.getX(m),x=h.getX(m+1),y=jl(this,t,ea,c,u,x,m);y&&e.push(y)}if(this.isLineLoop){let m=h.getX(v-1),g=h.getX(d),u=jl(this,t,ea,c,m,g,v-1);u&&e.push(u)}}else{let d=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let m=d,g=v-1;m<g;m+=l){let u=jl(this,t,ea,c,m,m+1,m);u&&e.push(u)}if(this.isLineLoop){let m=jl(this,t,ea,c,v-1,d,v-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(gc.fromBufferAttribute(a,s),yc.fromBufferAttribute(a,r),e.distanceSqToSegment(gc,yc,af,_0)>i)return;af.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(af);if(!(l<t.near||l>t.far))return{distance:l,point:_0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var xc=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},b0=new ue,yf=new Ss,Ql=new $n,tc=new L,no=class extends We{constructor(t=new pe,e=new xc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;b0.copy(s).invert(),yf.copy(t.ray).applyMatrix4(b0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let v=p,m=d;v<m;v++){let g=l.getX(v);tc.fromBufferAttribute(f,g),S0(tc,g,c,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let v=p,m=d;v<m;v++)tc.fromBufferAttribute(f,v),S0(tc,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function S0(n,t,e,i,s,r,o){let a=yf.distanceSqToPoint(n);if(a<e){let c=new L;yf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zn=class extends sn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ba=class extends sn{constructor(t,e,i=Is,s,r,o,a=Cn,c=Cn,l,h=Xr,f=1){if(h!==Xr&&h!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sa=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class n extends pe{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,f=Math.PI/2*t,p=e,d=2*f+p,v=i*2+r,m=s+1,g=new L,u=new L;for(let x=0;x<=v;x++){let y=0,M=0,b=0,w=0;if(x<=i){let _=x/i,S=_*Math.PI/2;M=-h-t*Math.cos(S),b=t*Math.sin(S),w=-t*Math.cos(S),y=_*f}else if(x<=i+r){let _=(x-i)/r;M=-h+_*e,b=t,w=0,y=f+_*p}else{let _=(x-i-r)/i,S=_*Math.PI/2;M=h+t*Math.sin(S),b=t*Math.cos(S),w=t*Math.sin(S),y=f+p+_*f}let T=Math.max(0,Math.min(1,y/d)),A=0;x===0?A=.5/s:x===v&&(A=-.5/s);for(let _=0;_<=s;_++){let S=_/s,I=S*Math.PI*2,U=Math.sin(I),F=Math.cos(I);u.x=-b*F,u.y=M,u.z=b*U,a.push(u.x,u.y,u.z),g.set(-b*F,w,b*U),g.normalize(),c.push(g.x,g.y,g.z),l.push(S+A,T)}if(x>0){let _=(x-1)*m;for(let S=0;S<s;S++){let I=_+S,U=_+S+1,F=x*m+S,V=x*m+S+1;o.push(I,U,F),o.push(U,V,F)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qs=class n extends pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new J;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},It=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],v=0,m=[],g=i/2,u=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(d,2));function x(){let M=new L,b=new L,w=0,T=(e-t)/i;for(let A=0;A<=r;A++){let _=[],S=A/r,I=S*(e-t)+t;for(let U=0;U<=s;U++){let F=U/s,V=F*c+a,H=Math.sin(V),k=Math.cos(V);b.x=I*H,b.y=-S*i+g,b.z=I*k,f.push(b.x,b.y,b.z),M.set(H,T,k).normalize(),p.push(M.x,M.y,M.z),d.push(F,1-S),_.push(v++)}m.push(_)}for(let A=0;A<s;A++)for(let _=0;_<r;_++){let S=m[_][A],I=m[_+1][A],U=m[_+1][A+1],F=m[_][A+1];(t>0||_!==0)&&(h.push(S,I,F),w+=3),(e>0||_!==r-1)&&(h.push(I,U,F),w+=3)}l.addGroup(u,w,0),u+=w}function y(M){let b=v,w=new J,T=new L,A=0,_=M===!0?t:e,S=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*S,0),p.push(0,S,0),d.push(.5,.5),v++;let I=v;for(let U=0;U<=s;U++){let V=U/s*c+a,H=Math.cos(V),k=Math.sin(V);T.x=_*k,T.y=g*S,T.z=_*H,f.push(T.x,T.y,T.z),p.push(0,S,0),w.x=H*.5+.5,w.y=k*.5*S+.5,d.push(w.x,w.y),v++}for(let U=0;U<s;U++){let F=b+U,V=I+U;M===!0?h.push(V,V+1,F):h.push(V+1,V,F),A+=3}l.addGroup(u,A,M===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Se=class n extends It{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new L,M=new L,b=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],M),d(e[w+2],b),c(y,M,b,x)}function c(x,y,M,b){let w=b+1,T=[];for(let A=0;A<=w;A++){T[A]=[];let _=x.clone().lerp(M,A/w),S=y.clone().lerp(M,A/w),I=w-A;for(let U=0;U<=I;U++)U===0&&A===w?T[A][U]=_:T[A][U]=_.clone().lerp(S,U/I)}for(let A=0;A<w;A++)for(let _=0;_<2*(w-A)-1;_++){let S=Math.floor(_/2);_%2===0?(p(T[A][S+1]),p(T[A+1][S]),p(T[A][S])):(p(T[A][S+1]),p(T[A+1][S+1]),p(T[A+1][S]))}}function l(x){let y=new L;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let x=new L;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=g(x)/2/Math.PI+.5,b=u(x)/Math.PI+.5;o.push(M,1-b)}v(),f()}function f(){for(let x=0;x<o.length;x+=6){let y=o[x+0],M=o[x+2],b=o[x+4],w=Math.max(y,M,b),T=Math.min(y,M,b);w>.9&&T<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function d(x,y){let M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function v(){let x=new L,y=new L,M=new L,b=new L,w=new J,T=new J,A=new J;for(let _=0,S=0;_<r.length;_+=9,S+=6){x.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),w.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),b.copy(x).add(y).add(M).divideScalar(3);let I=g(b);m(w,S+0,x,I),m(T,S+2,y,I),m(A,S+4,M,I)}}function m(x,y,M,b){b<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=b/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new J:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new ue;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},io=class extends Fn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new J){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*f+this.aX,l=p*f+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends io{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ec=new L,lf=new Wf,cf=new Wf,hf=new Wf,Es=class extends Fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ec.subVectors(s[0],s[1]).add(s[0]),l=ec);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ec.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ec),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);m<1e-4&&(m=1),v<1e-4&&(v=m),g<1e-4&&(g=m),lf.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,v,m,g),cf.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,v,m,g),hf.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,v,m,g)}else this.curveType==="catmullrom"&&(lf.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),cf.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),hf.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(lf.calc(c),cf.calc(c),hf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function w0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Hx(n,t){let e=1-n;return e*e*t}function Wx(n,t){return 2*(1-n)*n*t}function Xx(n,t){return n*n*t}function ra(n,t,e,i){return Hx(n,t)+Wx(n,e)+Xx(n,i)}function qx(n,t){let e=1-n;return e*e*e*t}function Yx(n,t){let e=1-n;return 3*e*e*n*t}function $x(n,t){return 3*(1-n)*n*n*t}function Zx(n,t){return n*n*n*t}function oa(n,t,e,i,s){return qx(n,t)+Yx(n,e)+$x(n,i)+Zx(n,s)}var Ta=class extends Fn{constructor(t=new J,e=new J,i=new J,s=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new J){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oa(t,s.x,r.x,o.x,a.x),oa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mc=class extends Fn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oa(t,s.x,r.x,o.x,a.x),oa(t,s.y,r.y,o.y,a.y),oa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Fn{constructor(t=new J,e=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new J){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends Fn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Fn{constructor(t=new J,e=new J,i=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new J){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ra(t,s.x,r.x,o.x),ra(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Fn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ra(t,s.x,r.x,o.x),ra(t,s.y,r.y,o.y),ra(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new J){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(w0(a,c.x,l.x,h.x,f.x),w0(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Es,CubicBezierCurve:Ta,CubicBezierCurve3:Mc,EllipseCurve:io,LineCurve:Ea,LineCurve3:_c,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ca,SplineCurve:Ra}),Sc=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new bc[s.type]().fromJSON(s))}return this}},Ia=class extends Sc{constructor(t){super(),this.type="Path",this.currentPoint=new J,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ea(this.currentPoint.clone(),new J(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Aa(this.currentPoint.clone(),new J(t,e),new J(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ta(this.currentPoint.clone(),new J(t,e),new J(i,s),new J(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ra(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new io(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mi=class extends Ia{constructor(t){super(t),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ia().fromJSON(s))}return this}};function Jx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=wm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=ev(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){let d=n[p],v=n[p+1];d<a&&(a=d),v<c&&(c=v),d>h&&(h=d),v>f&&(f=v)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Pa(r,o,e,a,c,l,0),o}function wm(n,t,e,i,s){let r;if(s===fv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=T0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=T0(o/i|0,n[o],n[o+1],r);return r&&so(r,r.next)&&(Da(r),r=r.next),r}function tr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(so(e,e.next)||He(e.prev,e,e.next)===0)){if(Da(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Pa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ov(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?jx(n,i,s,r):Kx(n)){t.push(c.i,n.i,l.i),Da(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Qx(tr(n),t),Pa(n,t,e,i,s,r,2)):o===2&&tv(n,t,e,i,s,r):Pa(tr(n),t,e,i,s,r,1);break}}}function Kx(n){let t=n.prev,e=n,i=n.next;if(He(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),d=Math.max(a,c,l),v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=p&&v.y>=f&&v.y<=d&&na(s,a,r,c,o,l,v.x,v.y)&&He(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function jx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(He(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,d=Math.min(a,c,l),v=Math.min(h,f,p),m=Math.max(a,c,l),g=Math.max(h,f,p),u=xf(d,v,t,e,i),x=xf(m,g,t,e,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=u&&M&&M.z<=x;){if(y.x>=d&&y.x<=m&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&na(a,h,c,f,l,p,y.x,y.y)&&He(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=m&&M.y>=v&&M.y<=g&&M!==s&&M!==o&&na(a,h,c,f,l,p,M.x,M.y)&&He(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=u;){if(y.x>=d&&y.x<=m&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&na(a,h,c,f,l,p,y.x,y.y)&&He(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=m&&M.y>=v&&M.y<=g&&M!==s&&M!==o&&na(a,h,c,f,l,p,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!so(i,s)&&Em(i,e,e.next,s)&&La(i,s)&&La(s,i)&&(t.push(i.i,e.i,s.i),Da(e),Da(e.next),e=n=s),e=e.next}while(e!==n);return tr(e)}function tv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cv(o,a)){let c=Am(o,a);o=tr(o,o.next),c=tr(c,c.next),Pa(o,t,e,i,s,r,0),Pa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ev(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=wm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(lv(l))}s.sort(nv);for(let r=0;r<s.length;r++)e=iv(s[r],e);return e}function nv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function iv(n,t){let e=sv(n,t);if(!e)return t;let i=Am(e,n);return tr(i,i.next),tr(e,e.next)}function sv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(so(n,e))return e;do{if(so(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Tm(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);La(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&rv(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function rv(n,t){return He(n.prev,n,t.prev)<0&&He(t.next,n,n.next)<0}function ov(n,t,e,i){let s=n;do s.z===0&&(s.z=xf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,av(s)}function av(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function xf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function lv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Tm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function na(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Tm(n,t,e,i,s,r,o,a)}function cv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!hv(n,t)&&(La(n,t)&&La(t,n)&&uv(n,t)&&(He(n.prev,n,t.prev)||He(n,t.prev,t))||so(n,t)&&He(n.prev,n,n.next)>0&&He(t.prev,t,t.next)>0)}function He(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function so(n,t){return n.x===t.x&&n.y===t.y}function Em(n,t,e,i){let s=ic(He(n,t,e)),r=ic(He(n,t,i)),o=ic(He(e,i,n)),a=ic(He(e,i,t));return!!(s!==r&&o!==a||s===0&&nc(n,e,t)||r===0&&nc(n,i,t)||o===0&&nc(e,n,i)||a===0&&nc(e,t,i))}function nc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ic(n){return n>0?1:n<0?-1:0}function hv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Em(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function La(n,t){return He(n.prev,n,n.next)<0?He(n,t,n.next)>=0&&He(n,n.prev,t)>=0:He(n,t,n.prev)<0||He(n,n.next,t)<0}function uv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Am(n,t){let e=vf(n.i,n.x,n.y),i=vf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function T0(n,t,e,i){let s=vf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Mf=class{static triangulate(t,e,i=2){return Jx(t,e,i)}},Ai=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];E0(t),A0(i,t);let o=t.length;e.forEach(E0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,A0(i,e[c]);let a=Mf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function E0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function A0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var er=class n extends pe{constructor(t=new mi([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:dv,y,M=!1,b,w,T,A;u&&(y=u.getSpacedPoints(h),M=!0,p=!1,b=u.computeFrenetFrames(h,!1),w=new L,T=new L,A=new L),p||(g=0,d=0,v=0,m=0);let _=a.extractPoints(l),S=_.shape,I=_.holes;if(!Ai.isClockWise(S)){S=S.reverse();for(let rt=0,Q=I.length;rt<Q;rt++){let j=I[rt];Ai.isClockWise(j)&&(I[rt]=j.reverse())}}function F(rt){let j=10000000000000001e-36,K=rt[0];for(let gt=1;gt<=rt.length;gt++){let at=gt%rt.length,yt=rt[at],ie=yt.x-K.x,ee=yt.y-K.y,P=ie*ie+ee*ee,E=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(K.x),Math.abs(K.y)),G=j*E*E;if(P<=G){rt.splice(at,1),gt--;continue}K=yt}}F(S),I.forEach(F);let V=I.length,H=S;for(let rt=0;rt<V;rt++){let Q=I[rt];S=S.concat(Q)}function k(rt,Q,j){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(Q,j)}let Z=S.length;function B(rt,Q,j){let K,gt,at,yt=rt.x-Q.x,ie=rt.y-Q.y,ee=j.x-rt.x,P=j.y-rt.y,E=yt*yt+ie*ie,G=yt*P-ie*ee;if(Math.abs(G)>Number.EPSILON){let q=Math.sqrt(E),st=Math.sqrt(ee*ee+P*P),Y=Q.x-ie/q,Nt=Q.y+yt/q,pt=j.x-P/st,Lt=j.y+ee/st,Dt=((pt-Y)*P-(Lt-Nt)*ee)/(yt*P-ie*ee);K=Y+yt*Dt-rt.x,gt=Nt+ie*Dt-rt.y;let lt=K*K+gt*gt;if(lt<=2)return new J(K,gt);at=Math.sqrt(lt/2)}else{let q=!1;yt>Number.EPSILON?ee>Number.EPSILON&&(q=!0):yt<-Number.EPSILON?ee<-Number.EPSILON&&(q=!0):Math.sign(ie)===Math.sign(P)&&(q=!0),q?(K=-ie,gt=yt,at=Math.sqrt(E)):(K=yt,gt=ie,at=Math.sqrt(E/2))}return new J(K/at,gt/at)}let ot=[];for(let rt=0,Q=H.length,j=Q-1,K=rt+1;rt<Q;rt++,j++,K++)j===Q&&(j=0),K===Q&&(K=0),ot[rt]=B(H[rt],H[j],H[K]);let ht=[],dt,Ot=ot.concat();for(let rt=0,Q=V;rt<Q;rt++){let j=I[rt];dt=[];for(let K=0,gt=j.length,at=gt-1,yt=K+1;K<gt;K++,at++,yt++)at===gt&&(at=0),yt===gt&&(yt=0),dt[K]=B(j[K],j[at],j[yt]);ht.push(dt),Ot=Ot.concat(dt)}let le;if(g===0)le=Ai.triangulateShape(H,I);else{let rt=[],Q=[];for(let j=0;j<g;j++){let K=j/g,gt=d*Math.cos(K*Math.PI/2),at=v*Math.sin(K*Math.PI/2)+m;for(let yt=0,ie=H.length;yt<ie;yt++){let ee=k(H[yt],ot[yt],at);Bt(ee.x,ee.y,-gt),K===0&&rt.push(ee)}for(let yt=0,ie=V;yt<ie;yt++){let ee=I[yt];dt=ht[yt];let P=[];for(let E=0,G=ee.length;E<G;E++){let q=k(ee[E],dt[E],at);Bt(q.x,q.y,-gt),K===0&&P.push(q)}K===0&&Q.push(P)}}le=Ai.triangulateShape(rt,Q)}let te=le.length,qt=v+m;for(let rt=0;rt<Z;rt++){let Q=p?k(S[rt],Ot[rt],qt):S[rt];M?(T.copy(b.normals[0]).multiplyScalar(Q.x),w.copy(b.binormals[0]).multiplyScalar(Q.y),A.copy(y[0]).add(T).add(w),Bt(A.x,A.y,A.z)):Bt(Q.x,Q.y,0)}for(let rt=1;rt<=h;rt++)for(let Q=0;Q<Z;Q++){let j=p?k(S[Q],Ot[Q],qt):S[Q];M?(T.copy(b.normals[rt]).multiplyScalar(j.x),w.copy(b.binormals[rt]).multiplyScalar(j.y),A.copy(y[rt]).add(T).add(w),Bt(A.x,A.y,A.z)):Bt(j.x,j.y,f/h*rt)}for(let rt=g-1;rt>=0;rt--){let Q=rt/g,j=d*Math.cos(Q*Math.PI/2),K=v*Math.sin(Q*Math.PI/2)+m;for(let gt=0,at=H.length;gt<at;gt++){let yt=k(H[gt],ot[gt],K);Bt(yt.x,yt.y,f+j)}for(let gt=0,at=I.length;gt<at;gt++){let yt=I[gt];dt=ht[gt];for(let ie=0,ee=yt.length;ie<ee;ie++){let P=k(yt[ie],dt[ie],K);M?Bt(P.x,P.y+y[h-1].y,y[h-1].x+j):Bt(P.x,P.y,f+j)}}}$(),nt();function $(){let rt=s.length/3;if(p){let Q=0,j=Z*Q;for(let K=0;K<te;K++){let gt=le[K];Pt(gt[2]+j,gt[1]+j,gt[0]+j)}Q=h+g*2,j=Z*Q;for(let K=0;K<te;K++){let gt=le[K];Pt(gt[0]+j,gt[1]+j,gt[2]+j)}}else{for(let Q=0;Q<te;Q++){let j=le[Q];Pt(j[2],j[1],j[0])}for(let Q=0;Q<te;Q++){let j=le[Q];Pt(j[0]+Z*h,j[1]+Z*h,j[2]+Z*h)}}i.addGroup(rt,s.length/3-rt,0)}function nt(){let rt=s.length/3,Q=0;Et(H,Q),Q+=H.length;for(let j=0,K=I.length;j<K;j++){let gt=I[j];Et(gt,Q),Q+=gt.length}i.addGroup(rt,s.length/3-rt,1)}function Et(rt,Q){let j=rt.length;for(;--j>=0;){let K=j,gt=j-1;gt<0&&(gt=rt.length-1);for(let at=0,yt=h+g*2;at<yt;at++){let ie=Z*at,ee=Z*(at+1),P=Q+K+ie,E=Q+gt+ie,G=Q+gt+ee,q=Q+K+ee;fe(P,E,G,q)}}}function Bt(rt,Q,j){c.push(rt),c.push(Q),c.push(j)}function Pt(rt,Q,j){Le(rt),Le(Q),Le(j);let K=s.length/3,gt=x.generateTopUV(i,s,K-3,K-2,K-1);D(gt[0]),D(gt[1]),D(gt[2])}function fe(rt,Q,j,K){Le(rt),Le(Q),Le(K),Le(Q),Le(j),Le(K);let gt=s.length/3,at=x.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);D(at[0]),D(at[1]),D(at[3]),D(at[1]),D(at[2]),D(at[3])}function Le(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function D(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return pv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bc[s.type]().fromJSON(s)),new n(i,t.options)}},dv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new J(r,o),new J(a,c),new J(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],d=t[s*3+1],v=t[s*3+2],m=t[r*3],g=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new J(o,1-c),new J(l,1-f),new J(p,1-v),new J(m,1-u)]:[new J(a,1-c),new J(h,1-f),new J(d,1-v),new J(g,1-u)]}};function pv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gi=class n extends wa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},As=class n extends pe{constructor(t=[new J(0,-.5),new J(.5,0),new J(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new L,p=new J,d=new L,v=new L,m=new L,g=0,u=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,u=t[x+1].y-t[x].y,d.x=u*1,d.y=-g,d.z=u*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[x+1].x-t[x].x,u=t[x+1].y-t[x].y,d.x=u*1,d.y=-g,d.z=u*0,v.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(v)}for(let x=0;x<=e;x++){let y=i+x*h*s,M=Math.sin(y),b=Math.cos(y);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*b,o.push(f.x,f.y,f.z),p.x=x/e,p.y=w/(t.length-1),a.push(p.x,p.y);let T=c[3*w+0]*M,A=c[3*w+1],_=c[3*w+0]*b;l.push(T,A,_)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let M=y+x*t.length,b=M,w=M+t.length,T=M+t.length+1,A=M+1;r.push(b,w,A),r.push(T,A,w)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ua=class n extends wa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},rn=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,d=[],v=[],m=[],g=[];for(let u=0;u<h;u++){let x=u*p-o;for(let y=0;y<l;y++){let M=y*f-r;v.push(M,-x,0),m.push(0,0,1),g.push(y/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let x=0;x<a;x++){let y=x+l*u,M=x+l*(u+1),b=x+1+l*(u+1),w=x+1+l*u;d.push(y,M,w),d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(m,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},nr=class n extends pe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,p=(e-t)/s,d=new L,v=new J;for(let m=0;m<=s;m++){for(let g=0;g<=i;g++){let u=r+g/i*o;d.x=f*Math.cos(u),d.y=f*Math.sin(u),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,h.push(v.x,v.y)}f+=p}for(let m=0;m<s;m++){let g=m*(i+1);for(let u=0;u<i;u++){let x=u+g,y=x,M=x+i+1,b=x+i+2,w=x+1;a.push(y,M,w),a.push(M,b,w)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Na=class n extends pe{constructor(t=new mi([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function l(h){let f=s.length/3,p=h.extractPoints(e),d=p.shape,v=p.holes;Ai.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,u=v.length;g<u;g++){let x=v[g];Ai.isClockWise(x)===!0&&(v[g]=x.reverse())}let m=Ai.triangulateShape(d,v);for(let g=0,u=v.length;g<u;g++){let x=v[g];d=d.concat(x)}for(let g=0,u=d.length;g<u;g++){let x=d[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,u=m.length;g<u;g++){let x=m[g],y=x[0]+f,M=x[1]+f,b=x[2]+f;i.push(y,M,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function mv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var mt=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new L,p=new L,d=[],v=[],m=[],g=[];for(let u=0;u<=i;u++){let x=[],y=u/i,M=0;u===0&&o===0?M=.5/e:u===i&&c===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let w=b/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),v.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),g.push(w+M,1-y),x.push(l++)}h.push(x)}for(let u=0;u<i;u++)for(let x=0;x<e;x++){let y=h[u][x+1],M=h[u][x],b=h[u+1][x],w=h[u+1][x+1];(u!==0||o>0)&&d.push(y,M,w),(u!==i-1||c<Math.PI)&&d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(m,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zt=class n extends pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,f=new L,p=new L;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){let m=v/s*r,g=d/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(m),f.y=(t+e*Math.cos(g))*Math.sin(m),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(v/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){let m=(s+1)*d+v-1,g=(s+1)*(d-1)+v-1,u=(s+1)*(d-1)+v,x=(s+1)*d+v;o.push(m,g,x),o.push(g,u,x)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fa=class n extends pe{constructor(t=new Ca(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new J,h=new L,f=[],p=[],d=[],v=[];m(),this.setIndex(v),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(d,2));function m(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),x(),u()}function g(y){h=t.getPointAt(y/e,h);let M=o.normals[y],b=o.binormals[y];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,A=Math.sin(T),_=-Math.cos(T);c.x=_*M.x+A*b.x,c.y=_*M.y+A*b.y,c.z=_*M.z+A*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let b=(s+1)*(y-1)+(M-1),w=(s+1)*y+(M-1),T=(s+1)*y+M,A=(s+1)*(y-1)+M;v.push(b,w,A),v.push(w,T,A)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)l.x=y/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new bc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ht=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ba=class extends Ht{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var wc=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tc=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function gv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ir=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends ir{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pf:r=t,a=2*e-i;break;case mf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case pf:o=t,c=2*i-e;break;case mf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,v=(i-e)/(s-e),m=v*v,g=m*v,u=-p*g+2*p*m-p*v,x=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*v+1,y=(-1-d)*g+(1.5+d)*m+.5*v,M=d*g-d*m;for(let b=0;b!==a;++b)r[b]=u*o[h+b]+x*o[l+b]+y*o[c+b]+M*o[f+b];return r}},Ac=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*h;return r}},Cc=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sc(e,this.TimeBufferType),this.values=sc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sc(t.times,Array),values:sc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case cc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&gv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,p=f-i,d=f+i;for(let v=0;v!==i;++v){let m=e[f+v];if(m!==e[p+v]||m!==e[d+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=cc;var Cs=class extends Bn{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=aa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Rc.prototype.ValueTypeName="color";var Ic=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Ic.prototype.ValueTypeName="number";var Pc=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ui.slerpFlat(r,0,o,l-a,o,l,c);return r}},za=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Bn{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=aa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Lc.prototype.ValueTypeName="vector";var Dc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],v=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cm=new Dc,Uc=class{constructor(t){this.manager=t!==void 0?t:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nc=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var uf=new ue,C0=new L,R0=new L,_f=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;C0.setFromMatrixPosition(t.matrixWorld),e.position.copy(C0),R0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(R0),e.updateMatrixWorld(),uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Oa=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bf=class extends _f{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Nc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fc=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Xf="\\[\\]\\.:\\/",yv=new RegExp("["+Xf+"]","g"),qf="[^"+Xf+"]",xv="[^"+Xf.replace("\\.","")+"]",vv=/((?:WC+[\/:])*)/.source.replace("WC",qf),Mv=/(WCOD+)?/.source.replace("WCOD",xv),_v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qf),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qf),Sv=new RegExp("^"+vv+Mv+_v+bv+"$"),wv=["material","materials","bones","map"],Sf=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yv,"")}static parseTrackName(t){let e=Sv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Sf;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MT=new Float32Array(1);var I0=new ue,Ga=class{constructor(t,e,i=0,s=1/0){this.ray=new Ss(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return I0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I0),this}intersectObject(t,e=!0,i=[]){return wf(t,this,i,e),i.sort(P0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wf(t[s],this,i,e);return i.sort(P0),i}};function P0(n,t){return n.distance-t.distance}function wf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)wf(r[o],t,e,!0)}}function Yf(n,t,e,i){let s=Tv(i);switch(e){case Uf:return n*t;case Jc:return n*t/s.components*s.byteLength;case Kc:return n*t/s.components*s.byteLength;case Ff:return n*t*2/s.components*s.byteLength;case jc:return n*t*2/s.components*s.byteLength;case Nf:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case Qc:return n*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ya:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:case ih:return Math.max(n,16)*Math.max(t,8)/4;case th:case nh:return Math.max(n,8)*Math.max(t,8)/2;case sh:case rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _h:case bh:case Sh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wh:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Eh:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tv(n){switch(n){case yi:case If:return{byteLength:1,components:1};case oo:case Pf:case ao:return{byteLength:2,components:1};case $c:case Zc:return{byteLength:2,components:4};case Is:case Yc:case Jn:return{byteLength:4,components:1};case Lf:case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Iv(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,v)=>d.start-v.start);let p=0;for(let d=1;d<f.length;d++){let v=f[p],m=f[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){let m=f[d];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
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
#endif`,zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ov=`#ifdef USE_BATCHING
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
#endif`,kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Xv=`#ifdef USE_BUMPMAP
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tM=`#define PI 3.141592653589793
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
} // validated`,eM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nM=`vec3 transformedNormal = objectNormal;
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
#endif`,iM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aM="gl_FragColor = linearToOutputTexel( gl_FragColor );",lM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,pM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xM=`#ifdef USE_GRADIENTMAP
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
}`,vM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bM=`uniform bool receiveShadow;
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
#endif`,SM=`#ifdef USE_ENVMAP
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
#endif`,wM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CM=`PhysicalMaterial material;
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
#endif`,RM=`struct PhysicalMaterial {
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
}`,IM=`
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
#endif`,PM=`#if defined( RE_IndirectDiffuse )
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kM=`#if defined( USE_POINTS_UV )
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
#endif`,GM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,XM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qM=`#ifdef USE_MORPHTARGETS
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
#endif`,YM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$M=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,QM=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m_=`float getShadowMask() {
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
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,K_=`#define NORMAL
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
}`,j_=`#define PHONG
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
}`,Q_=`#define PHONG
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
}`,tb=`#define STANDARD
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
}`,eb=`#define STANDARD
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
}`,nb=`#define TOON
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
}`,ib=`#define TOON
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
}`,sb=`uniform float size;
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
}`,rb=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,lb=`uniform float rotation;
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
}`,cb=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Pv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:Uv,alphatest_fragment:Nv,alphatest_pars_fragment:Fv,aomap_fragment:Bv,aomap_pars_fragment:zv,batching_pars_vertex:Ov,batching_vertex:kv,begin_vertex:Gv,beginnormal_vertex:Vv,bsdfs:Hv,iridescence_fragment:Wv,bumpmap_pars_fragment:Xv,clipping_planes_fragment:qv,clipping_planes_pars_fragment:Yv,clipping_planes_pars_vertex:$v,clipping_planes_vertex:Zv,color_fragment:Jv,color_pars_fragment:Kv,color_pars_vertex:jv,color_vertex:Qv,common:tM,cube_uv_reflection_fragment:eM,defaultnormal_vertex:nM,displacementmap_pars_vertex:iM,displacementmap_vertex:sM,emissivemap_fragment:rM,emissivemap_pars_fragment:oM,colorspace_fragment:aM,colorspace_pars_fragment:lM,envmap_fragment:cM,envmap_common_pars_fragment:hM,envmap_pars_fragment:uM,envmap_pars_vertex:fM,envmap_physical_pars_fragment:SM,envmap_vertex:dM,fog_vertex:pM,fog_pars_vertex:mM,fog_fragment:gM,fog_pars_fragment:yM,gradientmap_pars_fragment:xM,lightmap_pars_fragment:vM,lights_lambert_fragment:MM,lights_lambert_pars_fragment:_M,lights_pars_begin:bM,lights_toon_fragment:wM,lights_toon_pars_fragment:TM,lights_phong_fragment:EM,lights_phong_pars_fragment:AM,lights_physical_fragment:CM,lights_physical_pars_fragment:RM,lights_fragment_begin:IM,lights_fragment_maps:PM,lights_fragment_end:LM,logdepthbuf_fragment:DM,logdepthbuf_pars_fragment:UM,logdepthbuf_pars_vertex:NM,logdepthbuf_vertex:FM,map_fragment:BM,map_pars_fragment:zM,map_particle_fragment:OM,map_particle_pars_fragment:kM,metalnessmap_fragment:GM,metalnessmap_pars_fragment:VM,morphinstance_vertex:HM,morphcolor_vertex:WM,morphnormal_vertex:XM,morphtarget_pars_vertex:qM,morphtarget_vertex:YM,normal_fragment_begin:$M,normal_fragment_maps:ZM,normal_pars_fragment:JM,normal_pars_vertex:KM,normal_vertex:jM,normalmap_pars_fragment:QM,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:n_,iridescence_pars_fragment:i_,opaque_fragment:s_,packing:r_,premultiplied_alpha_fragment:o_,project_vertex:a_,dithering_fragment:l_,dithering_pars_fragment:c_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:d_,shadowmap_vertex:p_,shadowmask_pars_fragment:m_,skinbase_vertex:g_,skinning_pars_vertex:y_,skinning_vertex:x_,skinnormal_vertex:v_,specularmap_fragment:M_,specularmap_pars_fragment:__,tonemapping_fragment:b_,tonemapping_pars_fragment:S_,transmission_fragment:w_,transmission_pars_fragment:T_,uv_pars_fragment:E_,uv_pars_vertex:A_,uv_vertex:C_,worldpos_vertex:R_,background_vert:I_,background_frag:P_,backgroundCube_vert:L_,backgroundCube_frag:D_,cube_vert:U_,cube_frag:N_,depth_vert:F_,depth_frag:B_,distanceRGBA_vert:z_,distanceRGBA_frag:O_,equirect_vert:k_,equirect_frag:G_,linedashed_vert:V_,linedashed_frag:H_,meshbasic_vert:W_,meshbasic_frag:X_,meshlambert_vert:q_,meshlambert_frag:Y_,meshmatcap_vert:$_,meshmatcap_frag:Z_,meshnormal_vert:J_,meshnormal_frag:K_,meshphong_vert:j_,meshphong_frag:Q_,meshphysical_vert:tb,meshphysical_frag:eb,meshtoon_vert:nb,meshtoon_frag:ib,points_vert:sb,points_frag:rb,shadow_vert:ob,shadow_frag:ab,sprite_vert:lb,sprite_frag:cb},_t={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Pi={basic:{uniforms:xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new it(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:xn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:xn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new it(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:xn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:xn([_t.points,_t.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:xn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:xn([_t.common,_t.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:xn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:xn([_t.sprite,_t.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:xn([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:xn([_t.lights,_t.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Pi.physical={uniforms:xn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ch={r:0,b:0,g:0},lr=new di,hb=new ue;function ub(n,t,e,i,s,r,o){let a=new it(0),c=r===!0?0:1,l,h,f=null,p=0,d=null;function v(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function m(y){let M=!1,b=v(y);b===null?u(a,c):b&&b.isColor&&(u(b,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,M){let b=v(M);b&&(b.isCubeTexture||b.mapping===Ha)?(h===void 0&&(h=new Qt(new Ye(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ar(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),lr.copy(M.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(lr)),h.material.toneMapped=ye.getTransfer(b.colorSpace)!==Te,(f!==b||p!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Qt(new rn(2,2),new yn({name:"BackgroundMaterial",uniforms:ar(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ye.getTransfer(b.colorSpace)!==Te,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function u(y,M){y.getRGB(Ch,Hf(n)),i.buffers.color.setClear(Ch.r,Ch.g,Ch.b,M,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,u(a,c)},render:m,addToRenderList:g,dispose:x}}function fb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(S,I,U,F,V){let H=!1,k=f(F,U,I);r!==k&&(r=k,l(r.object)),H=d(S,F,U,V),H&&v(S,F,U,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(S,I,U,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,I,U){let F=U.wireframe===!0,V=i[S.id];V===void 0&&(V={},i[S.id]=V);let H=V[I.id];H===void 0&&(H={},V[I.id]=H);let k=H[F];return k===void 0&&(k=p(c()),H[F]=k),k}function p(S){let I=[],U=[],F=[];for(let V=0;V<e;V++)I[V]=0,U[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,I,U,F){let V=r.attributes,H=I.attributes,k=0,Z=U.getAttributes();for(let B in Z)if(Z[B].location>=0){let ht=V[B],dt=H[B];if(dt===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),ht===void 0||ht.attribute!==dt||dt&&ht.data!==dt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function v(S,I,U,F){let V={},H=I.attributes,k=0,Z=U.getAttributes();for(let B in Z)if(Z[B].location>=0){let ht=H[B];ht===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));let dt={};dt.attribute=ht,ht&&ht.data&&(dt.data=ht.data),V[B]=dt,k++}r.attributes=V,r.attributesNum=k,r.index=F}function m(){let S=r.newAttributes;for(let I=0,U=S.length;I<U;I++)S[I]=0}function g(S){u(S,0)}function u(S,I){let U=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;U[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),V[S]!==I&&(n.vertexAttribDivisor(S,I),V[S]=I)}function x(){let S=r.newAttributes,I=r.enabledAttributes;for(let U=0,F=I.length;U<F;U++)I[U]!==S[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function y(S,I,U,F,V,H,k){k===!0?n.vertexAttribIPointer(S,I,U,V,H):n.vertexAttribPointer(S,I,U,F,V,H)}function M(S,I,U,F){m();let V=F.attributes,H=U.getAttributes(),k=I.defaultAttributeValues;for(let Z in H){let B=H[Z];if(B.location>=0){let ot=V[Z];if(ot===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),ot!==void 0){let ht=ot.normalized,dt=ot.itemSize,Ot=t.get(ot);if(Ot===void 0)continue;let le=Ot.buffer,te=Ot.type,qt=Ot.bytesPerElement,$=te===n.INT||te===n.UNSIGNED_INT||ot.gpuType===Yc;if(ot.isInterleavedBufferAttribute){let nt=ot.data,Et=nt.stride,Bt=ot.offset;if(nt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<B.locationSize;Pt++)u(B.location+Pt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Pt=0;Pt<B.locationSize;Pt++)g(B.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,le);for(let Pt=0;Pt<B.locationSize;Pt++)y(B.location+Pt,dt/B.locationSize,te,ht,Et*qt,(Bt+dt/B.locationSize*Pt)*qt,$)}else{if(ot.isInstancedBufferAttribute){for(let nt=0;nt<B.locationSize;nt++)u(B.location+nt,ot.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let nt=0;nt<B.locationSize;nt++)g(B.location+nt);n.bindBuffer(n.ARRAY_BUFFER,le);for(let nt=0;nt<B.locationSize;nt++)y(B.location+nt,dt/B.locationSize,te,ht,dt*qt,dt/B.locationSize*nt*qt,$)}}else if(k!==void 0){let ht=k[Z];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(B.location,ht);break;case 3:n.vertexAttrib3fv(B.location,ht);break;case 4:n.vertexAttrib4fv(B.location,ht);break;default:n.vertexAttrib1fv(B.location,ht)}}}}x()}function b(){A();for(let S in i){let I=i[S];for(let U in I){let F=I[U];for(let V in F)h(F[V].object),delete F[V];delete I[U]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let U in I){let F=I[U];for(let V in F)h(F[V].object),delete F[V];delete I[U]}delete i[S.id]}function T(S){for(let I in i){let U=i[I];if(U[S.id]===void 0)continue;let F=U[S.id];for(let V in F)h(F[V].object),delete F[V];delete U[S.id]}}function A(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function db(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let d=0;for(let v=0;v<f;v++)d+=h[v];e.update(d,i,1)}function c(l,h,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)o(l[v],h[v],p[v]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m]*p[m];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pb(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==zn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==yi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Jn&&!A)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=v>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:b,maxSamples:w}}function mb(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Yn,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||i!==0||s;return s=p,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){let v=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,u=n.get(f);if(!s||v===null||v.length===0||r&&!g)r?h(null):l();else{let x=r?0:i,y=x*4,M=u.clippingState||null;c.value=M,M=h(v,p,y,d);for(let b=0;b!==y;++b)M[b]=e[b];u.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,d,v){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=c.value,v!==!0||g===null){let u=d+m*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<u)&&(g=new Float32Array(u));for(let y=0,M=d;y!==m;++y,M+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function gb(n){let t=new WeakMap;function e(o,a){return a===ro?o.mapping=rr:a===Xc&&(o.mapping=or),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ro||a===Xc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new mc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var fo=4,Rm=[.125,.215,.35,.446,.526,.582],ur=20,$f=new Oa,Im=new it,Zf=null,Jf=0,Kf=0,jf=!1,hr=(1+Math.sqrt(5))/2,uo=1/hr,Pm=[new L(-hr,uo,0),new L(hr,uo,0),new L(-uo,0,hr),new L(uo,0,hr),new L(0,hr,-uo),new L(0,hr,uo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],yb=new L,mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=yb}=r;Zf=this._renderer.getRenderTarget(),Jf=this._renderer.getActiveCubeFace(),Kf=this._renderer.getActiveMipmapLevel(),jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zf,Jf,Kf),this._renderer.xr.enabled=jf,t.scissorTest=!1,Rh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zf=this._renderer.getRenderTarget(),Jf=this._renderer.getActiveCubeFace(),Kf=this._renderer.getActiveMipmapLevel(),jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:ao,format:zn,colorSpace:Ks,depthBuffer:!1},s=Lm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xb(r)),this._blurMaterial=vb(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,$f)}_sceneToCubeUV(t,e,i,s,r){let c=new dn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Im),f.toneMapping=ns,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let m=new be({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new Qt(new Ye,m),u=!1,x=t.background;x?x.isColor&&(m.color.copy(x),t.background=null,u=!0):(m.color.copy(Im),u=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let b=this._cubeSize;Rh(s,M*b,y>2?b:0,b,b),f.setRenderTarget(s),u&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Rh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,$f)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pm[(s-r-1)%Pm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Qt(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ur-1),m=r/v,g=isFinite(r)?1+Math.floor(h*m):ur;g>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let u=[],x=0;for(let T=0;T<ur;++T){let A=T/m,_=Math.exp(-A*A/2);u.push(_),T===0?x+=_:T<g&&(x+=2*_)}for(let T=0;T<u.length;T++)u[T]=u[T]/x;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=v,p.mipInt.value=y-i;let M=this._sizeLods[s],b=3*M*(s>y-fo?s-y+fo:0),w=4*(this._cubeSize-M);Rh(e,b,w,3*M,2*M),c.setRenderTarget(e),c.render(f,$f)}};function xb(n){let t=[],e=[],i=[],s=n,r=n-fo+1+Rm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-fo?c=Rm[o-n+fo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,v=6,m=3,g=2,u=1,x=new Float32Array(m*v*d),y=new Float32Array(g*v*d),M=new Float32Array(u*v*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,A=w>2?0:-1,_=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];x.set(_,m*v*w),y.set(p,g*v*w);let S=[w,w,w,w,w,w];M.set(S,u*v*w)}let b=new pe;b.setAttribute("position",new xe(x,m)),b.setAttribute("uv",new xe(y,g)),b.setAttribute("faceIndex",new xe(M,u)),t.push(b),s>fo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lm(n,t,e){let i=new Ci(n,t,e);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function vb(n,t,e){let i=new Float32Array(ur),s=new L(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ld(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Dm(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ld(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Um(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function ld(){return`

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
	`}function Mb(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ro||c===Xc,h=c===rr||c===or;if(l||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new mo(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new mo(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _b(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bb(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let d in p)t.update(p[d],n.ARRAY_BUFFER)}function l(f){let p=[],d=f.index,v=f.attributes.position,m=0;if(d!==null){let x=d.array;m=d.version;for(let y=0,M=x.length;y<M;y+=3){let b=x[y+0],w=x[y+1],T=x[y+2];p.push(b,w,w,T,T,b)}}else if(v!==void 0){let x=v.array;m=v.version;for(let y=0,M=x.length/3-1;y<M;y+=3){let b=y+0,w=y+1,T=y+2;p.push(b,w,w,T,T,b)}}else return;let g=new(Vf(p)?da:fa)(p,1);g.version=m;let u=r.get(f);u&&t.remove(u),r.set(f,g)}function h(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Sb(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function l(p,d,v){v!==0&&(n.drawElementsInstanced(i,d,r,p*o,v),e.update(d,i,v))}function h(p,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,v);let g=0;for(let u=0;u<v;u++)g+=d[u];e.update(g,i,1)}function f(p,d,v,m){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)l(p[u]/o,d[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,m,0,v);let u=0;for(let x=0;x<v;x++)u+=d[x]*m[x];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function wb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Tb(n,t,e){let i=new WeakMap,s=new Ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let _=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;d===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*b*4*f),T=new ua(w,M,b,f);T.type=Jn,T.needsUpdate=!0;let A=y*4;for(let S=0;S<f;S++){let I=g[S],U=u[S],F=x[S],V=M*b*4*S;for(let H=0;H<I.count;H++){let k=H*A;d===!0&&(s.fromBufferAttribute(I,H),w[V+k+0]=s.x,w[V+k+1]=s.y,w[V+k+2]=s.z,w[V+k+3]=0),v===!0&&(s.fromBufferAttribute(U,H),w[V+k+4]=s.x,w[V+k+5]=s.y,w[V+k+6]=s.z,w[V+k+7]=0),m===!0&&(s.fromBufferAttribute(F,H),w[V+k+8]=s.x,w[V+k+9]=s.y,w[V+k+10]=s.z,w[V+k+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:T,size:new J(M,b)},i.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let v=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Eb(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Qm=new sn,Nm=new ba(1,1),tg=new ua,eg=new dc,ng=new ma,Fm=[],Bm=[],zm=new Float32Array(16),Om=new Float32Array(9),km=new Float32Array(4);function go(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Fm[s];if(r===void 0&&(r=new Float32Array(s),Fm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lh(n,t){let e=Bm[t];e===void 0&&(e=new Int32Array(t),Bm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ab(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function Ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function Pb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;km.set(i),n.uniformMatrix2fv(this.addr,!1,km),an(e,i)}}function Lb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Om.set(i),n.uniformMatrix3fv(this.addr,!1,Om),an(e,i)}}function Db(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;zm.set(i),n.uniformMatrix4fv(this.addr,!1,zm),an(e,i)}}function Ub(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function Fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function Bb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function zb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function Gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function Vb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nm.compareFunction=zf,r=Nm):r=Qm,e.setTexture2D(t||r,s)}function Hb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||eg,s)}function Wb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ng,s)}function Xb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tg,s)}function qb(n){switch(n){case 5126:return Ab;case 35664:return Cb;case 35665:return Rb;case 35666:return Ib;case 35674:return Pb;case 35675:return Lb;case 35676:return Db;case 5124:case 35670:return Ub;case 35667:case 35671:return Nb;case 35668:case 35672:return Fb;case 35669:case 35673:return Bb;case 5125:return zb;case 36294:return Ob;case 36295:return kb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}function Yb(n,t){n.uniform1fv(this.addr,t)}function $b(n,t){let e=go(t,this.size,2);n.uniform2fv(this.addr,e)}function Zb(n,t){let e=go(t,this.size,3);n.uniform3fv(this.addr,e)}function Jb(n,t){let e=go(t,this.size,4);n.uniform4fv(this.addr,e)}function Kb(n,t){let e=go(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jb(n,t){let e=go(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Qb(n,t){let e=go(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function t2(n,t){n.uniform1iv(this.addr,t)}function e2(n,t){n.uniform2iv(this.addr,t)}function n2(n,t){n.uniform3iv(this.addr,t)}function i2(n,t){n.uniform4iv(this.addr,t)}function s2(n,t){n.uniform1uiv(this.addr,t)}function r2(n,t){n.uniform2uiv(this.addr,t)}function o2(n,t){n.uniform3uiv(this.addr,t)}function a2(n,t){n.uniform4uiv(this.addr,t)}function l2(n,t,e){let i=this.cache,s=t.length,r=Lh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qm,r[o])}function c2(n,t,e){let i=this.cache,s=t.length,r=Lh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||eg,r[o])}function h2(n,t,e){let i=this.cache,s=t.length,r=Lh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ng,r[o])}function u2(n,t,e){let i=this.cache,s=t.length,r=Lh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tg,r[o])}function f2(n){switch(n){case 5126:return Yb;case 35664:return $b;case 35665:return Zb;case 35666:return Jb;case 35674:return Kb;case 35675:return jb;case 35676:return Qb;case 5124:case 35670:return t2;case 35667:case 35671:return e2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return o2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return u2}}var td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qb(e.type)}},ed=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f2(e.type)}},nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Qf=/(\w+)(\])?(\[|\.)?/g;function Gm(n,t){n.seq.push(t),n.map[t.id]=t}function d2(n,t,e){let i=n.name,s=i.length;for(Qf.lastIndex=0;;){let r=Qf.exec(i),o=Qf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gm(e,l===void 0?new td(a,n,t):new ed(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new nd(a),Gm(e,f)),e=f}}}var po=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Vm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var p2=37297,m2=0;function g2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Hm=new re;function y2(n){ye._getMatrix(Hm,ye.workingColorSpace,n);let t=`mat3( ${Hm.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case la:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+g2(n.getShaderSource(t),a)}else return r}function x2(n,t){let e=y2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v2(n,t){let e;switch(t){case em:e="Linear";break;case nm:e="Reinhard";break;case im:e="Cineon";break;case Wc:e="ACESFilmic";break;case rm:e="AgX";break;case om:e="Neutral";break;case sm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ih=new L;function M2(){ye.getLuminanceCoefficients(Ih);let n=Ih.x.toFixed(4),t=Ih.y.toFixed(4),e=Ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function b2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function S2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Za(n){return n!==""}function Xm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w2=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(n){return n.replace(w2,E2)}var T2=new Map;function E2(n,t){let e=he[t];if(e===void 0){let i=T2.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return id(e)}var A2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ym(n){return n.replace(A2,C2)}function C2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $m(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function R2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Va?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===U0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function I2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===or&&(t="ENVMAP_MODE_REFRACTION"),t}function L2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Cf:t="ENVMAP_BLENDING_MULTIPLY";break;case Q0:t="ENVMAP_BLENDING_MIX";break;case tm:t="ENVMAP_BLENDING_ADD";break}return t}function D2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function U2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=R2(e),l=I2(e),h=P2(e),f=L2(e),p=D2(e),d=_2(e),v=b2(r),m=s.createProgram(),g,u,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Za).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Za).join(`
`),u.length>0&&(u+=`
`)):(g=[$m(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),u=[$m(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?he.tonemapping_pars_fragment:"",e.toneMapping!==ns?v2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,x2("linearToOutputTexel",e.outputColorSpace),M2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),o=id(o),o=Xm(o,e),o=qm(o,e),a=id(a),a=Xm(a,e),a=qm(a,e),o=Ym(o),a=Ym(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=x+g+o,M=x+u+a,b=Vm(s,s.VERTEX_SHADER,y),w=Vm(s,s.FRAGMENT_SHADER,M);s.attachShader(m,b),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(w)||"",H=U.trim(),k=F.trim(),Z=V.trim(),B=!0,ot=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,w);else{let ht=Wm(s,b,"vertex"),dt=Wm(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+ht+`
`+dt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||Z==="")&&(ot=!1);ot&&(I.diagnostics={runnable:B,programLog:H,vertexShader:{log:k,prefix:g},fragmentShader:{log:Z,prefix:u}})}s.deleteShader(b),s.deleteShader(w),A=new po(s,m),_=S2(s,m)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,p2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}var N2=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rd(t),e.set(t,i)),i}},rd=class{constructor(t){this.id=N2++,this.code=t,this.usedTimes=0}};function F2(n,t,e,i,s,r,o){let a=new Zr,c=new sd,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,I,U,F){let V=U.fog,H=F.geometry,k=_.isMeshStandardMaterial?U.environment:null,Z=(_.isMeshStandardMaterial?e:t).get(_.envMap||k),B=Z&&Z.mapping===Ha?Z.image.height:null,ot=v[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,dt=ht!==void 0?ht.length:0,Ot=0;H.morphAttributes.position!==void 0&&(Ot=1),H.morphAttributes.normal!==void 0&&(Ot=2),H.morphAttributes.color!==void 0&&(Ot=3);let le,te,qt,$;if(ot){let _e=Pi[ot];le=_e.vertexShader,te=_e.fragmentShader}else le=_.vertexShader,te=_.fragmentShader,c.update(_),qt=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);let nt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Bt=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,fe=!!_.map,Le=!!_.matcap,D=!!Z,rt=!!_.aoMap,Q=!!_.lightMap,j=!!_.bumpMap,K=!!_.normalMap,gt=!!_.displacementMap,at=!!_.emissiveMap,yt=!!_.metalnessMap,ie=!!_.roughnessMap,ee=_.anisotropy>0,P=_.clearcoat>0,E=_.dispersion>0,G=_.iridescence>0,q=_.sheen>0,st=_.transmission>0,Y=ee&&!!_.anisotropyMap,Nt=P&&!!_.clearcoatMap,pt=P&&!!_.clearcoatNormalMap,Lt=P&&!!_.clearcoatRoughnessMap,Dt=G&&!!_.iridescenceMap,lt=G&&!!_.iridescenceThicknessMap,wt=q&&!!_.sheenColorMap,$t=q&&!!_.sheenRoughnessMap,Ft=!!_.specularMap,bt=!!_.specularColorMap,ae=!!_.specularIntensityMap,N=st&&!!_.transmissionMap,ft=st&&!!_.thicknessMap,vt=!!_.gradientMap,Ct=!!_.alphaMap,ct=_.alphaTest>0,tt=!!_.alphaHash,Ut=!!_.extensions,se=ns;_.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(se=n.toneMapping);let De={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:le,fragmentShader:te,defines:_.defines,customVertexShaderID:qt,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&F.instanceColor!==null,instancingMorph:Bt&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ks,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:Le,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:B,aoMap:rt,lightMap:Q,bumpMap:j,normalMap:K,displacementMap:p&&gt,emissiveMap:at,normalMapObjectSpace:K&&_.normalMapType===um,normalMapTangentSpace:K&&_.normalMapType===Bf,metalnessMap:yt,roughnessMap:ie,anisotropy:ee,anisotropyMap:Y,clearcoat:P,clearcoatMap:Nt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Lt,dispersion:E,iridescence:G,iridescenceMap:Dt,iridescenceThicknessMap:lt,sheen:q,sheenColorMap:wt,sheenRoughnessMap:$t,specularMap:Ft,specularColorMap:bt,specularIntensityMap:ae,transmission:st,transmissionMap:N,thicknessMap:ft,gradientMap:vt,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ct,alphaHash:tt,combine:_.combine,mapUv:fe&&m(_.map.channel),aoMapUv:rt&&m(_.aoMap.channel),lightMapUv:Q&&m(_.lightMap.channel),bumpMapUv:j&&m(_.bumpMap.channel),normalMapUv:K&&m(_.normalMap.channel),displacementMapUv:gt&&m(_.displacementMap.channel),emissiveMapUv:at&&m(_.emissiveMap.channel),metalnessMapUv:yt&&m(_.metalnessMap.channel),roughnessMapUv:ie&&m(_.roughnessMap.channel),anisotropyMapUv:Y&&m(_.anisotropyMap.channel),clearcoatMapUv:Nt&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:pt&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:$t&&m(_.sheenRoughnessMap.channel),specularMapUv:Ft&&m(_.specularMap.channel),specularColorMapUv:bt&&m(_.specularColorMap.channel),specularIntensityMapUv:ae&&m(_.specularIntensityMap.channel),transmissionMapUv:N&&m(_.transmissionMap.channel),thicknessMapUv:ft&&m(_.thicknessMap.channel),alphaMapUv:Ct&&m(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(K||ee),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(fe||Ct),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Et,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&ye.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:at&&_.emissiveMap.isVideoTexture===!0&&ye.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Me,flipSided:_.side===wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function u(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(x(S,_),y(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let S=v[_.type],I;if(S){let U=Pi[S];I=bm.clone(U.uniforms)}else I=_.uniforms;return I}function b(_,S){let I;for(let U=0,F=h.length;U<F;U++){let V=h[U];if(V.cacheKey===S){I=V,++I.usedTimes;break}}return I===void 0&&(I=new U2(n,S,_,r),h.push(I)),I}function w(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function T(_){c.remove(_)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:M,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:A}}function B2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function z2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,d,v,m,g){let u=n[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=m,u.group=g),t++,u}function a(f,p,d,v,m,g){let u=o(f,p,d,v,m,g);d.transmission>0?i.push(u):d.transparent===!0?s.push(u):e.push(u)}function c(f,p,d,v,m,g){let u=o(f,p,d,v,m,g);d.transmission>0?i.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||z2),i.length>1&&i.sort(p||Zm),s.length>1&&s.sort(p||Zm)}function h(){for(let f=t,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function O2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Jm,n.set(i,[o])):s>=r.length?(o=new Jm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function k2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new it};break;case"SpotLight":e={position:new L,direction:new L,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function G2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var V2=0;function H2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function W2(n){let t=new k2,e=G2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new ue,o=new ue;function a(l){let h=0,f=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,v=0,m=0,g=0,u=0,x=0,y=0,M=0,b=0,w=0,T=0;l.sort(H2);for(let _=0,S=l.length;_<S;_++){let I=l[_],U=I.color,F=I.intensity,V=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*F,f+=U.g*F,p+=U.b*F;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],F);T++}else if(I.isDirectionalLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,B=e.get(I);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=I.shadow.matrix,x++}i.directional[d]=k,d++}else if(I.isSpotLight){let k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(U).multiplyScalar(F),k.distance=V,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[m]=k;let Z=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[m]=Z.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,i.spotShadow[m]=B,i.spotShadowMap[m]=H,M++}m++}else if(I.isRectAreaLight){let k=t.get(I);k.color.copy(U).multiplyScalar(F),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=k,g++}else if(I.isPointLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let Z=I.shadow,B=e.get(I);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,B.shadowCameraNear=Z.camera.near,B.shadowCameraFar=Z.camera.far,i.pointShadow[v]=B,i.pointShadowMap[v]=H,i.pointShadowMatrix[v]=I.shadow.matrix,y++}i.point[v]=k,v++}else if(I.isHemisphereLight){let k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(F),k.groundColor.copy(I.groundColor).multiplyScalar(F),i.hemi[u]=k,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==d||A.pointLength!==v||A.spotLength!==m||A.rectAreaLength!==g||A.hemiLength!==u||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==M||A.numSpotMaps!==b||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=m,i.rectArea.length=g,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,A.directionalLength=d,A.pointLength=v,A.spotLength=m,A.rectAreaLength=g,A.hemiLength=u,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=M,A.numSpotMaps=b,A.numLightProbes=T,i.version=V2++)}function c(l,h){let f=0,p=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let u=0,x=l.length;u<x;u++){let y=l[u];if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function Km(n){let t=new W2(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function X2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Km(n),t.set(s,[a])):r>=o.length?(a=new Km(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y2=`uniform sampler2D shadow_pass;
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
}`;function $2(n,t,e){let i=new to,s=new J,r=new J,o=new Ce,a=new wc({depthPacking:hm}),c=new Tc,l={},h=e.maxTextureSize,f={[ji]:wn,[wn]:ji,[Me]:Me},p=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:q2,fragmentShader:Y2}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let v=new pe;v.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Qt(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let u=this.type;this.render=function(w,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let _=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(es),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=u!==Ri&&this.type===Ri,V=u===Ri&&this.type!==Ri;for(let H=0,k=w.length;H<k;H++){let Z=w[H],B=Z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ot=B.getFrameExtents();if(s.multiply(ot),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,B.mapSize.y=r.y)),B.map===null||F===!0||V===!0){let dt=this.type!==Ri?{minFilter:Cn,magFilter:Cn}:{};B.map!==null&&B.map.dispose(),B.map=new Ci(s.x,s.y,dt),B.map.texture.name=Z.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let ht=B.getViewportCount();for(let dt=0;dt<ht;dt++){let Ot=B.getViewport(dt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),U.viewport(o),B.updateMatrices(Z,dt),i=B.getFrustum(),M(T,A,B.camera,Z,this.type)}B.isPointLightShadow!==!0&&this.type===Ri&&x(B,A),B.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(_,S,I)};function x(w,T){let A=t.update(m);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ci(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,A,p,m,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,A,d,m,null)}function y(w,T,A,_){let S=null,I=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)S=I;else if(S=A.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=S.uuid,F=T.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let H=V[F];H===void 0&&(H=S.clone(),V[F]=H,T.addEventListener("dispose",b)),S=H}if(S.visible=T.visible,S.wireframe=T.wireframe,_===Ri?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=n.properties.get(S);U.light=A}return S}function M(w,T,A,_,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Ri)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let F=t.update(w),V=w.material;if(Array.isArray(V)){let H=F.groups;for(let k=0,Z=H.length;k<Z;k++){let B=H[k],ot=V[B.materialIndex];if(ot&&ot.visible){let ht=y(w,ot,_,S);w.onBeforeShadow(n,w,T,A,F,ht,B),n.renderBufferDirect(A,null,F,ht,w,B),w.onAfterShadow(n,w,T,A,F,ht,B)}}}else if(V.visible){let H=y(w,V,_,S);w.onBeforeShadow(n,w,T,A,F,H,null),n.renderBufferDirect(A,null,F,H,w,null),w.onAfterShadow(n,w,T,A,F,H,null)}}let U=w.children;for(let F=0,V=U.length;F<V;F++)M(U[F],T,A,_,S)}function b(w){w.target.removeEventListener("dispose",b);for(let A in l){let _=l[A],S=w.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var Z2={[Bc]:zc,[Oc]:Vc,[kc]:Hc,[Js]:Gc,[zc]:Bc,[Vc]:Oc,[Hc]:kc,[Gc]:Js};function J2(n,t){function e(){let N=!1,ft=new Ce,vt=null,Ct=new Ce(0,0,0,0);return{setMask:function(ct){vt!==ct&&!N&&(n.colorMask(ct,ct,ct,ct),vt=ct)},setLocked:function(ct){N=ct},setClear:function(ct,tt,Ut,se,De){De===!0&&(ct*=se,tt*=se,Ut*=se),ft.set(ct,tt,Ut,se),Ct.equals(ft)===!1&&(n.clearColor(ct,tt,Ut,se),Ct.copy(ft))},reset:function(){N=!1,vt=null,Ct.set(-1,0,0,0)}}}function i(){let N=!1,ft=!1,vt=null,Ct=null,ct=null;return{setReversed:function(tt){if(ft!==tt){let Ut=t.get("EXT_clip_control");tt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ft=tt;let se=ct;ct=null,this.setClear(se)}},getReversed:function(){return ft},setTest:function(tt){tt?nt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(tt){vt!==tt&&!N&&(n.depthMask(tt),vt=tt)},setFunc:function(tt){if(ft&&(tt=Z2[tt]),Ct!==tt){switch(tt){case Bc:n.depthFunc(n.NEVER);break;case zc:n.depthFunc(n.ALWAYS);break;case Oc:n.depthFunc(n.LESS);break;case Js:n.depthFunc(n.LEQUAL);break;case kc:n.depthFunc(n.EQUAL);break;case Gc:n.depthFunc(n.GEQUAL);break;case Vc:n.depthFunc(n.GREATER);break;case Hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=tt}},setLocked:function(tt){N=tt},setClear:function(tt){ct!==tt&&(ft&&(tt=1-tt),n.clearDepth(tt),ct=tt)},reset:function(){N=!1,vt=null,Ct=null,ct=null,ft=!1}}}function s(){let N=!1,ft=null,vt=null,Ct=null,ct=null,tt=null,Ut=null,se=null,De=null;return{setTest:function(_e){N||(_e?nt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(_e){ft!==_e&&!N&&(n.stencilMask(_e),ft=_e)},setFunc:function(_e,Wi,Ei){(vt!==_e||Ct!==Wi||ct!==Ei)&&(n.stencilFunc(_e,Wi,Ei),vt=_e,Ct=Wi,ct=Ei)},setOp:function(_e,Wi,Ei){(tt!==_e||Ut!==Wi||se!==Ei)&&(n.stencilOp(_e,Wi,Ei),tt=_e,Ut=Wi,se=Ei)},setLocked:function(_e){N=_e},setClear:function(_e){De!==_e&&(n.clearStencil(_e),De=_e)},reset:function(){N=!1,ft=null,vt=null,Ct=null,ct=null,tt=null,Ut=null,se=null,De=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,d=[],v=null,m=!1,g=null,u=null,x=null,y=null,M=null,b=null,w=null,T=new it(0,0,0),A=0,_=!1,S=null,I=null,U=null,F=null,V=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=Z>=2);let ot=null,ht={},dt=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),le=new Ce().fromArray(dt),te=new Ce().fromArray(Ot);function qt(N,ft,vt,Ct){let ct=new Uint8Array(4),tt=n.createTexture();n.bindTexture(N,tt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<vt;Ut++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(ft+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return tt}let $={};$[n.TEXTURE_2D]=qt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(Js),j(!1),K(Tf),nt(n.CULL_FACE),rt(es);function nt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Et(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Bt(N,ft){return f[N]!==ft?(n.bindFramebuffer(N,ft),f[N]=ft,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ft),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Pt(N,ft){let vt=d,Ct=!1;if(N){vt=p.get(ft),vt===void 0&&(vt=[],p.set(ft,vt));let ct=N.textures;if(vt.length!==ct.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,Ut=ct.length;tt<Ut;tt++)vt[tt]=n.COLOR_ATTACHMENT0+tt;vt.length=ct.length,Ct=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(vt)}function fe(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let Le={[_s]:n.FUNC_ADD,[F0]:n.FUNC_SUBTRACT,[B0]:n.FUNC_REVERSE_SUBTRACT};Le[z0]=n.MIN,Le[O0]=n.MAX;let D={[k0]:n.ZERO,[G0]:n.ONE,[V0]:n.SRC_COLOR,[oc]:n.SRC_ALPHA,[$0]:n.SRC_ALPHA_SATURATE,[q0]:n.DST_COLOR,[W0]:n.DST_ALPHA,[H0]:n.ONE_MINUS_SRC_COLOR,[ac]:n.ONE_MINUS_SRC_ALPHA,[Y0]:n.ONE_MINUS_DST_COLOR,[X0]:n.ONE_MINUS_DST_ALPHA,[Z0]:n.CONSTANT_COLOR,[J0]:n.ONE_MINUS_CONSTANT_COLOR,[K0]:n.CONSTANT_ALPHA,[j0]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(N,ft,vt,Ct,ct,tt,Ut,se,De,_e){if(N===es){m===!0&&(Et(n.BLEND),m=!1);return}if(m===!1&&(nt(n.BLEND),m=!0),N!==N0){if(N!==g||_e!==_){if((u!==_s||M!==_s)&&(n.blendEquation(n.FUNC_ADD),u=_s,M=_s),_e)switch(N){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sr:n.blendFunc(n.ONE,n.ONE);break;case Ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Af:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ef:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Af:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,y=null,b=null,w=null,T.set(0,0,0),A=0,g=N,_=_e}return}ct=ct||ft,tt=tt||vt,Ut=Ut||Ct,(ft!==u||ct!==M)&&(n.blendEquationSeparate(Le[ft],Le[ct]),u=ft,M=ct),(vt!==x||Ct!==y||tt!==b||Ut!==w)&&(n.blendFuncSeparate(D[vt],D[Ct],D[tt],D[Ut]),x=vt,y=Ct,b=tt,w=Ut),(se.equals(T)===!1||De!==A)&&(n.blendColor(se.r,se.g,se.b,De),T.copy(se),A=De),g=N,_=!1}function Q(N,ft){N.side===Me?Et(n.CULL_FACE):nt(n.CULL_FACE);let vt=N.side===wn;ft&&(vt=!vt),j(vt),N.blending===Zs&&N.transparent===!1?rt(es):rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ct=N.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),at(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function K(N){N!==L0?(nt(n.CULL_FACE),N!==I&&(N===Tf?n.cullFace(n.BACK):N===D0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),I=N}function gt(N){N!==U&&(k&&n.lineWidth(N),U=N)}function at(N,ft,vt){N?(nt(n.POLYGON_OFFSET_FILL),(F!==ft||V!==vt)&&(n.polygonOffset(ft,vt),F=ft,V=vt)):Et(n.POLYGON_OFFSET_FILL)}function yt(N){N?nt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function ie(N){N===void 0&&(N=n.TEXTURE0+H-1),ot!==N&&(n.activeTexture(N),ot=N)}function ee(N,ft,vt){vt===void 0&&(ot===null?vt=n.TEXTURE0+H-1:vt=ot);let Ct=ht[vt];Ct===void 0&&(Ct={type:void 0,texture:void 0},ht[vt]=Ct),(Ct.type!==N||Ct.texture!==ft)&&(ot!==vt&&(n.activeTexture(vt),ot=vt),n.bindTexture(N,ft||$[N]),Ct.type=N,Ct.texture=ft)}function P(){let N=ht[ot];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(N){le.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),le.copy(N))}function $t(N){te.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),te.copy(N))}function Ft(N,ft){let vt=l.get(ft);vt===void 0&&(vt=new WeakMap,l.set(ft,vt));let Ct=vt.get(N);Ct===void 0&&(Ct=n.getUniformBlockIndex(ft,N.name),vt.set(N,Ct))}function bt(N,ft){let Ct=l.get(ft).get(N);c.get(ft)!==Ct&&(n.uniformBlockBinding(ft,Ct,N.__bindingPointIndex),c.set(ft,Ct))}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,ht={},f={},p=new WeakMap,d=[],v=null,m=!1,g=null,u=null,x=null,y=null,M=null,b=null,w=null,T=new it(0,0,0),A=0,_=!1,S=null,I=null,U=null,F=null,V=null,le.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Et,bindFramebuffer:Bt,drawBuffers:Pt,useProgram:fe,setBlending:rt,setMaterial:Q,setFlipSided:j,setCullFace:K,setLineWidth:gt,setPolygonOffset:at,setScissorTest:yt,activeTexture:ie,bindTexture:ee,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Dt,texImage3D:lt,updateUBOMapping:Ft,uniformBlockBinding:bt,texStorage2D:pt,texStorage3D:Lt,texSubImage2D:q,texSubImage3D:st,compressedTexSubImage2D:Y,compressedTexSubImage3D:Nt,scissor:wt,viewport:$t,reset:ae}}function K2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,h=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,E){return d?new OffscreenCanvas(P,E):ha("canvas")}function m(P,E,G){let q=1,st=ee(P);if((st.width>G||st.height>G)&&(q=G/Math.max(st.width,st.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Y=Math.floor(q*st.width),Nt=Math.floor(q*st.height);f===void 0&&(f=v(Y,Nt));let pt=E?v(Y,Nt):f;return pt.width=Y,pt.height=Nt,pt.getContext("2d").drawImage(P,0,0,Y,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Y+"x"+Nt+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function g(P){return P.generateMipmaps}function u(P){n.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,E,G,q,st=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=E;if(E===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let Nt=st?la:ye.getTransfer(q);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=Nt===Te?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(P,E){let G;return P?E===null||E===Is||E===lo?G=n.DEPTH24_STENCIL8:E===Jn?G=n.DEPTH32F_STENCIL8:E===oo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Is||E===lo?G=n.DEPTH_COMPONENT24:E===Jn?G=n.DEPTH_COMPONENT32F:E===oo&&(G=n.DEPTH_COMPONENT16),G}function b(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Cn&&P.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){let E=P.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),S(E)}function A(P){let E=i.get(P);if(E.__webglInit===void 0)return;let G=P.source,q=p.get(G);if(q){let st=q[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&_(P),Object.keys(q).length===0&&p.delete(G)}i.remove(P)}function _(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let G=P.source,q=p.get(G);delete q[E.__cacheKey],o.memory.textures--}function S(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let st=0;st<E.__webglFramebuffer[q].length;st++)n.deleteFramebuffer(E.__webglFramebuffer[q][st]);else n.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)n.deleteFramebuffer(E.__webglFramebuffer[q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=P.textures;for(let q=0,st=G.length;q<st;q++){let Y=i.get(G[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(G[q])}i.remove(P)}let I=0;function U(){I=0}function F(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function V(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function H(P,E){let G=i.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function k(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){$(G,P,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Z(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){$(G,P,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function B(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){nt(G,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let ot={[bs]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},ht={[Cn]:n.NEAREST,[lm]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[qc]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},dt={[fm]:n.NEVER,[xm]:n.ALWAYS,[dm]:n.LESS,[zf]:n.LEQUAL,[pm]:n.EQUAL,[ym]:n.GEQUAL,[mm]:n.GREATER,[gm]:n.NOTEQUAL};function Ot(P,E){if(E.type===Jn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===qc||E.magFilter===Wa||E.magFilter===Ii||E.minFilter===bn||E.minFilter===qc||E.minFilter===Wa||E.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ot[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ot[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ot[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ht[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Cn||E.minFilter!==Wa&&E.minFilter!==Ii||E.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function le(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));let q=E.source,st=p.get(q);st===void 0&&(st={},p.set(q,st));let Y=V(E);if(Y!==P.__cacheKey){st[Y]===void 0&&(st[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[Y].usedTimes++;let Nt=st[P.__cacheKey];Nt!==void 0&&(st[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&_(E)),P.__cacheKey=Y,P.__webglTexture=st[Y].texture}return G}function te(P,E,G){return Math.floor(Math.floor(P/G)/E)}function qt(P,E,G,q){let Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,q,E.data);else{Y.sort((lt,wt)=>lt.start-wt.start);let Nt=0;for(let lt=1;lt<Y.length;lt++){let wt=Y[Nt],$t=Y[lt],Ft=wt.start+wt.count,bt=te($t.start,E.width,4),ae=te(wt.start,E.width,4);$t.start<=Ft+1&&bt===ae&&te($t.start+$t.count-1,E.width,4)===bt?wt.count=Math.max(wt.count,$t.start+$t.count-wt.start):(++Nt,Y[Nt]=$t)}Y.length=Nt+1;let pt=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let lt=0,wt=Y.length;lt<wt;lt++){let $t=Y[lt],Ft=Math.floor($t.start/4),bt=Math.ceil($t.count/4),ae=Ft%E.width,N=Math.floor(Ft/E.width),ft=bt,vt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,ae,N,ft,vt,G,q,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function $(P,E,G){let q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=n.TEXTURE_3D);let st=le(P,E),Y=E.source;e.bindTexture(q,P.__webglTexture,n.TEXTURE0+G);let Nt=i.get(Y);if(Y.version!==Nt.__version||st===!0){e.activeTexture(n.TEXTURE0+G);let pt=ye.getPrimaries(ye.workingColorSpace),Lt=E.colorSpace===is?null:ye.getPrimaries(E.colorSpace),Dt=E.colorSpace===is||pt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let lt=m(E.image,!1,s.maxTextureSize);lt=ie(E,lt);let wt=r.convert(E.format,E.colorSpace),$t=r.convert(E.type),Ft=y(E.internalFormat,wt,$t,E.colorSpace,E.isVideoTexture);Ot(q,E);let bt,ae=E.mipmaps,N=E.isVideoTexture!==!0,ft=Nt.__version===void 0||st===!0,vt=Y.dataReady,Ct=b(E,lt);if(E.isDepthTexture)Ft=M(E.format===co,E.type),ft&&(N?e.texStorage2D(n.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,lt.width,lt.height,0,wt,$t,null));else if(E.isDataTexture)if(ae.length>0){N&&ft&&e.texStorage2D(n.TEXTURE_2D,Ct,Ft,ae[0].width,ae[0].height);for(let ct=0,tt=ae.length;ct<tt;ct++)bt=ae[ct],N?vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,wt,$t,bt.data):e.texImage2D(n.TEXTURE_2D,ct,Ft,bt.width,bt.height,0,wt,$t,bt.data);E.generateMipmaps=!1}else N?(ft&&e.texStorage2D(n.TEXTURE_2D,Ct,Ft,lt.width,lt.height),vt&&qt(E,lt,wt,$t)):e.texImage2D(n.TEXTURE_2D,0,Ft,lt.width,lt.height,0,wt,$t,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Ft,ae[0].width,ae[0].height,lt.depth);for(let ct=0,tt=ae.length;ct<tt;ct++)if(bt=ae[ct],E.format!==zn)if(wt!==null)if(N){if(vt)if(E.layerUpdates.size>0){let Ut=Yf(bt.width,bt.height,E.format,E.type);for(let se of E.layerUpdates){let De=bt.data.subarray(se*Ut/bt.data.BYTES_PER_ELEMENT,(se+1)*Ut/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,se,bt.width,bt.height,1,wt,De)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,bt.width,bt.height,lt.depth,wt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Ft,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,bt.width,bt.height,lt.depth,wt,$t,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Ft,bt.width,bt.height,lt.depth,0,wt,$t,bt.data)}else{N&&ft&&e.texStorage2D(n.TEXTURE_2D,Ct,Ft,ae[0].width,ae[0].height);for(let ct=0,tt=ae.length;ct<tt;ct++)bt=ae[ct],E.format!==zn?wt!==null?N?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,wt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Ft,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,wt,$t,bt.data):e.texImage2D(n.TEXTURE_2D,ct,Ft,bt.width,bt.height,0,wt,$t,bt.data)}else if(E.isDataArrayTexture)if(N){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Ft,lt.width,lt.height,lt.depth),vt)if(E.layerUpdates.size>0){let ct=Yf(lt.width,lt.height,E.format,E.type);for(let tt of E.layerUpdates){let Ut=lt.data.subarray(tt*ct/lt.data.BYTES_PER_ELEMENT,(tt+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,wt,$t,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,wt,$t,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,wt,$t,lt.data);else if(E.isData3DTexture)N?(ft&&e.texStorage3D(n.TEXTURE_3D,Ct,Ft,lt.width,lt.height,lt.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,wt,$t,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,wt,$t,lt.data);else if(E.isFramebufferTexture){if(ft)if(N)e.texStorage2D(n.TEXTURE_2D,Ct,Ft,lt.width,lt.height);else{let ct=lt.width,tt=lt.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,Ft,ct,tt,0,wt,$t,null),ct>>=1,tt>>=1}}else if(ae.length>0){if(N&&ft){let ct=ee(ae[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Ft,ct.width,ct.height)}for(let ct=0,tt=ae.length;ct<tt;ct++)bt=ae[ct],N?vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,wt,$t,bt):e.texImage2D(n.TEXTURE_2D,ct,Ft,wt,$t,bt);E.generateMipmaps=!1}else if(N){if(ft){let ct=ee(lt);e.texStorage2D(n.TEXTURE_2D,Ct,Ft,ct.width,ct.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,$t,lt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,wt,$t,lt);g(E)&&u(q),Nt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function nt(P,E,G){if(E.image.length!==6)return;let q=le(P,E),st=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let Y=i.get(st);if(st.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+G);let Nt=ye.getPrimaries(ye.workingColorSpace),pt=E.colorSpace===is?null:ye.getPrimaries(E.colorSpace),Lt=E.colorSpace===is||Nt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,wt=[];for(let tt=0;tt<6;tt++)!Dt&&!lt?wt[tt]=m(E.image[tt],!0,s.maxCubemapSize):wt[tt]=lt?E.image[tt].image:E.image[tt],wt[tt]=ie(E,wt[tt]);let $t=wt[0],Ft=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),ae=y(E.internalFormat,Ft,bt,E.colorSpace),N=E.isVideoTexture!==!0,ft=Y.__version===void 0||q===!0,vt=st.dataReady,Ct=b(E,$t);Ot(n.TEXTURE_CUBE_MAP,E);let ct;if(Dt){N&&ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ae,$t.width,$t.height);for(let tt=0;tt<6;tt++){ct=wt[tt].mipmaps;for(let Ut=0;Ut<ct.length;Ut++){let se=ct[Ut];E.format!==zn?Ft!==null?N?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,se.width,se.height,Ft,se.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,ae,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,se.width,se.height,Ft,bt,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,ae,se.width,se.height,0,Ft,bt,se.data)}}}else{if(ct=E.mipmaps,N&&ft){ct.length>0&&Ct++;let tt=ee(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ae,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){N?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,wt[tt].width,wt[tt].height,Ft,bt,wt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ae,wt[tt].width,wt[tt].height,0,Ft,bt,wt[tt].data);for(let Ut=0;Ut<ct.length;Ut++){let De=ct[Ut].image[tt].image;N?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,De.width,De.height,Ft,bt,De.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,ae,De.width,De.height,0,Ft,bt,De.data)}}else{N?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ft,bt,wt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ae,Ft,bt,wt[tt]);for(let Ut=0;Ut<ct.length;Ut++){let se=ct[Ut];N?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,Ft,bt,se.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,ae,Ft,bt,se.image[tt])}}}g(E)&&u(n.TEXTURE_CUBE_MAP),Y.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Et(P,E,G,q,st,Y){let Nt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),Lt=y(G.internalFormat,Nt,pt,G.colorSpace),Dt=i.get(E),lt=i.get(G);if(lt.__renderTarget=E,!Dt.__hasExternalTextures){let wt=Math.max(1,E.width>>Y),$t=Math.max(1,E.height>>Y);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,Y,Lt,wt,$t,E.depth,0,Nt,pt,null):e.texImage2D(st,Y,Lt,wt,$t,0,Nt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),at(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,st,lt.__webglTexture,0,gt(E)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,st,lt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(P,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let q=E.depthTexture,st=q&&q.isDepthTexture?q.type:null,Y=M(E.stencilBuffer,st),Nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=gt(E);at(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Y,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,P)}else{let q=E.textures;for(let st=0;st<q.length;st++){let Y=q[st],Nt=r.convert(Y.format,Y.colorSpace),pt=r.convert(Y.type),Lt=y(Y.internalFormat,Nt,pt,Y.colorSpace),Dt=gt(E);G&&at(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Lt,E.width,E.height):at(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let st=q.__webglTexture,Y=gt(E);if(E.depthTexture.format===Xr)at(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(E.depthTexture.format===co)at(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function fe(P){let E=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",st)};q.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=q}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let q=P.texture.mipmaps;q&&q.length>0?Pt(E.__webglFramebuffer[0],P):Pt(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=n.createRenderbuffer(),Bt(E.__webglDepthbuffer[q],P,!1);else{let st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Y)}}else{let q=P.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Bt(E.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(P,E,G){let q=i.get(P);E!==void 0&&Et(q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&fe(P)}function D(P){let E=P.texture,G=i.get(P),q=i.get(E);P.addEventListener("dispose",T);let st=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Nt=st.length>1;if(Nt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=E.version,o.memory.textures++),Y){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)G.__webglFramebuffer[pt][Lt]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let pt=0,Lt=st.length;pt<Lt;pt++){let Dt=i.get(st[pt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&at(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<st.length;pt++){let Lt=st[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let Dt=r.convert(Lt.format,Lt.colorSpace),lt=r.convert(Lt.type),wt=y(Lt.internalFormat,Dt,lt,Lt.colorSpace,P.isXRRenderTarget===!0),$t=gt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,wt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Bt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Et(G.__webglFramebuffer[pt][Lt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt);else Et(G.__webglFramebuffer[pt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(E)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let pt=0,Lt=st.length;pt<Lt;pt++){let Dt=st[pt],lt=i.get(Dt),wt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,lt.__webglTexture),Ot(wt,Dt),Et(G.__webglFramebuffer,P,Dt,n.COLOR_ATTACHMENT0+pt,wt,0),g(Dt)&&u(wt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),Ot(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Et(G.__webglFramebuffer[Lt],P,E,n.COLOR_ATTACHMENT0,pt,Lt);else Et(G.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,pt,0);g(E)&&u(pt),e.unbindTexture()}P.depthBuffer&&fe(P)}function rt(P){let E=P.textures;for(let G=0,q=E.length;G<q;G++){let st=E[G];if(g(st)){let Y=x(P),Nt=i.get(st).__webglTexture;e.bindTexture(Y,Nt),u(Y),e.unbindTexture()}}}let Q=[],j=[];function K(P){if(P.samples>0){if(at(P)===!1){let E=P.textures,G=P.width,q=P.height,st=n.COLOR_BUFFER_BIT,Y=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(P),pt=E.length>1;if(pt)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let lt=i.get(E[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,st,n.NEAREST),c===!0&&(Q.length=0,j.length=0,Q.push(n.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Q.push(Y),j.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let lt=i.get(E[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function at(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ie(P,E){let G=P.colorSpace,q=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ks&&G!==is&&(ye.getTransfer(G)===Te?(q!==zn||st!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=B,this.rebindTextures=Le,this.setupRenderTarget=D,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=at}function j2(n,t){function e(i,s=is){let r,o=ye.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Df)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===If)return n.BYTE;if(i===Pf)return n.SHORT;if(i===oo)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===Is)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===ao)return n.HALF_FLOAT;if(i===Uf)return n.ALPHA;if(i===Nf)return n.RGB;if(i===zn)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===co)return n.DEPTH_STENCIL;if(i===Jc)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===Ff)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===Xa||i===qa||i===Ya||i===$a)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===eh||i===nh||i===ih)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===oh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===yh||i===xh||i===vh||i===Mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ah)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ch)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ph)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_h||i===bh||i===Sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_h)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Th||i===Eh||i===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Q2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tS=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new yn({vertexShader:Q2,fragmentShader:tS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,v=null,m=typeof XRWebGLBinding<"u",g=new od,u={},x=e.getContextAttributes(),y=null,M=null,b=[],w=[],T=new J,A=null,_=new dn;_.viewport=new Ce;let S=new dn;S.viewport=new Ce;let I=[_,S],U=new Fc,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=b[$];return nt===void 0&&(nt=new Jr,b[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=b[$];return nt===void 0&&(nt=new Jr,b[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=b[$];return nt===void 0&&(nt=new Jr,b[$]=nt),nt.getHandSpace()};function H($){let nt=w.indexOf($.inputSource);if(nt===-1)return;let Et=b[nt];Et!==void 0&&(Et.update($.inputSource,$.frame,l||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<b.length;$++){let nt=w[$];nt!==null&&(w[$]=null,b[$].disconnect(nt))}F=null,V=null,g.reset();for(let $ in u)delete u[$];t.setRenderTarget(y),d=null,p=null,f=null,s=null,M=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Bt=null,Pt=null;x.depth&&(Pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=x.stencil?co:Xr,Bt=x.stencil?lo:Is);let fe={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(fe),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Ci(p.textureWidth,p.textureHeight,{format:zn,type:yi,depthTexture:new ba(p.textureWidth,p.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ci(d.framebufferWidth,d.framebufferHeight,{format:zn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z($){for(let nt=0;nt<$.removed.length;nt++){let Et=$.removed[nt],Bt=w.indexOf(Et);Bt>=0&&(w[Bt]=null,b[Bt].disconnect(Et))}for(let nt=0;nt<$.added.length;nt++){let Et=$.added[nt],Bt=w.indexOf(Et);if(Bt===-1){for(let fe=0;fe<b.length;fe++)if(fe>=w.length){w.push(Et),Bt=fe;break}else if(w[fe]===null){w[fe]=Et,Bt=fe;break}if(Bt===-1)break}let Pt=b[Bt];Pt&&Pt.connect(Et)}}let B=new L,ot=new L;function ht($,nt,Et){B.setFromMatrixPosition(nt.matrixWorld),ot.setFromMatrixPosition(Et.matrixWorld);let Bt=B.distanceTo(ot),Pt=nt.projectionMatrix.elements,fe=Et.projectionMatrix.elements,Le=Pt[14]/(Pt[10]-1),D=Pt[14]/(Pt[10]+1),rt=(Pt[9]+1)/Pt[5],Q=(Pt[9]-1)/Pt[5],j=(Pt[8]-1)/Pt[0],K=(fe[8]+1)/fe[0],gt=Le*j,at=Le*K,yt=Bt/(-j+K),ie=yt*-j;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ie),$.translateZ(yt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pt[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let ee=Le+yt,P=D+yt,E=gt-ie,G=at+(Bt-ie),q=rt*D/P*ee,st=Q*D/P*ee;$.projectionMatrix.makePerspective(E,G,q,st,ee,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function dt($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let nt=$.near,Et=$.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),U.near=S.near=_.near=nt,U.far=S.far=_.far=Et,(F!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,V=U.far),U.layers.mask=$.layers.mask|6,_.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let Bt=$.parent,Pt=U.cameras;dt(U,Bt);for(let fe=0;fe<Pt.length;fe++)dt(Pt[fe],Bt);Pt.length===2?ht(U,_,S):U.projectionMatrix.copy(_.projectionMatrix),Ot($,U,Bt)};function Ot($,nt,Et){Et===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function($){c=$,p!==null&&(p.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function($){return u[$]};let le=null;function te($,nt){if(h=nt.getViewerPose(l||o),v=nt,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Bt=!1;Et.length!==U.cameras.length&&(U.cameras.length=0,Bt=!0);for(let D=0;D<Et.length;D++){let rt=Et[D],Q=null;if(d!==null)Q=d.getViewport(rt);else{let K=f.getViewSubImage(p,rt);Q=K.viewport,D===0&&(t.setRenderTargetTextures(M,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(M))}let j=I[D];j===void 0&&(j=new dn,j.layers.enable(D),j.viewport=new Ce,I[D]=j),j.matrix.fromArray(rt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(rt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Bt===!0&&U.cameras.push(j)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let D=f.getDepthInformation(Et[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Pt&&Pt.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let D=0;D<Et.length;D++){let rt=Et[D].camera;if(rt){let Q=u[rt];Q||(Q=new Sa,u[rt]=Q);let j=f.getCameraImage(rt);Q.sourceTexture=j}}}}for(let Et=0;Et<b.length;Et++){let Bt=w[Et],Pt=b[Et];Bt!==null&&Pt!==void 0&&Pt.update(Bt,nt,l||o)}le&&le($,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),v=null}let qt=new jm;qt.setAnimationLoop(te),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},cr=new di,eS=new ue;function nS(n,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,Hf(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,x,y,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),p(g,u),u.isMeshPhysicalMaterial&&d(g,u,M)):u.isMeshMatcapMaterial?(r(g,u),v(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),m(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,x,y):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===wn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===wn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let x=t.get(u),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,cr.copy(M),cr.x*=-1,cr.y*=-1,cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),g.envMapRotation.value.setFromMatrix4(eS.makeRotationFromEuler(cr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,x,y){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*x,g.scale.value=y*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,x){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===wn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let x=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iS(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){let M=y.program;i.uniformBlockBinding(x,M)}function l(x,y){let M=s[x.id];M===void 0&&(v(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",g));let b=y.program;i.updateUBOMapping(x,b);let w=t.render.frame;r[x.id]!==w&&(p(x),r[x.id]=w)}function h(x){let y=f();x.__bindingPointIndex=y;let M=n.createBuffer(),b=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){let y=s[x.id],M=x.uniforms,b=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,T=M.length;w<T;w++){let A=Array.isArray(M[w])?M[w]:[M[w]];for(let _=0,S=A.length;_<S;_++){let I=A[_];if(d(I,w,_,b)===!0){let U=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],V=0;for(let H=0;H<F.length;H++){let k=F[H],Z=m(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,U+V,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,V),V+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,y,M,b){let w=x.value,T=y+"_"+M;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{let A=b[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return b[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function v(x){let y=x.uniforms,M=0,b=16;for(let T=0,A=y.length;T<A;T++){let _=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,I=_.length;S<I;S++){let U=_[S],F=Array.isArray(U.value)?U.value:[U.value];for(let V=0,H=F.length;V<H;V++){let k=F[V],Z=m(k),B=M%b,ot=B%Z.boundary,ht=B+ot;M+=ot,ht!==0&&b-ht<Z.storage&&(M+=b-ht),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=Z.storage}}}let w=M%b;return w>0&&(M+=b-w),x.__size=M,x.__cache={},this}function m(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Ph=class{constructor(t={}){let{canvas:e=vm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),m=new Int32Array(4),g=null,u=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,b=!1;this._outputColorSpace=qe;let w=0,T=0,A=null,_=-1,S=null,I=new Ce,U=new Ce,F=null,V=new it(0),H=0,k=e.width,Z=e.height,B=1,ot=null,ht=null,dt=new Ce(0,0,k,Z),Ot=new Ce(0,0,k,Z),le=!1,te=new to,qt=!1,$=!1,nt=new ue,Et=new L,Bt=new Ce,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Le(){return A===null?B:1}let D=i;function rt(C,z){return e.getContext(C,z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){let z="webgl2";if(D=rt(z,C),D===null)throw rt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,j,K,gt,at,yt,ie,ee,P,E,G,q,st,Y,Nt,pt,Lt,Dt,lt,wt,$t,Ft,bt,ae;function N(){Q=new _b(D),Q.init(),Ft=new j2(D,Q),j=new pb(D,Q,t,Ft),K=new J2(D,Q),j.reversedDepthBuffer&&p&&K.buffers.depth.setReversed(!0),gt=new wb(D),at=new B2,yt=new K2(D,Q,K,at,j,Ft,gt),ie=new gb(M),ee=new Mb(M),P=new Iv(D),bt=new fb(D,P),E=new bb(D,P,gt,bt),G=new Eb(D,E,P,gt),lt=new Tb(D,j,yt),pt=new mb(at),q=new F2(M,ie,ee,Q,j,bt,pt),st=new nS(M,at),Y=new O2,Nt=new X2(Q),Dt=new ub(M,ie,ee,K,G,d,c),Lt=new $2(M,G,j),ae=new iS(D,gt,j,K),wt=new db(D,Q,gt),$t=new Sb(D,Q,gt),gt.programs=q.programs,M.capabilities=j,M.extensions=Q,M.properties=at,M.renderLists=Y,M.shadowMap=Lt,M.state=K,M.info=gt}N();let ft=new ad(M,D);this.xr=ft,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(k,Z,!1))},this.getSize=function(C){return C.set(k,Z)},this.setSize=function(C,z,W=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,Z=z,e.width=Math.floor(C*B),e.height=Math.floor(z*B),W===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(k*B,Z*B).floor()},this.setDrawingBufferSize=function(C,z,W){k=C,Z=z,B=W,e.width=Math.floor(C*W),e.height=Math.floor(z*W),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,z,W,X){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,z,W,X),K.viewport(I.copy(dt).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(Ot)},this.setScissor=function(C,z,W,X){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,z,W,X),K.scissor(U.copy(Ot).multiplyScalar(B).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(C){K.setScissorTest(le=C)},this.setOpaqueSort=function(C){ot=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,W=!0){let X=0;if(C){let O=!1;if(A!==null){let ut=A.texture.format;O=ut===Qc||ut===jc||ut===Kc}if(O){let ut=A.texture.type,St=ut===yi||ut===Is||ut===oo||ut===lo||ut===$c||ut===Zc,Rt=Dt.getClearColor(),At=Dt.getClearAlpha(),Yt=Rt.r,Kt=Rt.g,kt=Rt.b;St?(v[0]=Yt,v[1]=Kt,v[2]=kt,v[3]=At,D.clearBufferuiv(D.COLOR,0,v)):(m[0]=Yt,m[1]=Kt,m[2]=kt,m[3]=At,D.clearBufferiv(D.COLOR,0,m))}else X|=D.COLOR_BUFFER_BIT}z&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Dt.dispose(),Y.dispose(),Nt.dispose(),at.dispose(),ie.dispose(),ee.dispose(),G.dispose(),bt.dispose(),ae.dispose(),q.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ei),ft.removeEventListener("sessionend",Pp),Os.stop()};function vt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=gt.autoReset,z=Lt.enabled,W=Lt.autoUpdate,X=Lt.needsUpdate,O=Lt.type;N(),gt.autoReset=C,Lt.enabled=z,Lt.autoUpdate=W,Lt.needsUpdate=X,Lt.type=O}function ct(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let z=C.target;z.removeEventListener("dispose",tt),Ut(z)}function Ut(C){se(C),at.remove(C)}function se(C){let z=at.get(C).programs;z!==void 0&&(z.forEach(function(W){q.releaseProgram(W)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,W,X,O,ut){z===null&&(z=Pt);let St=O.isMesh&&O.matrixWorld.determinant()<0,Rt=Yy(C,z,W,X,O);K.setMaterial(X,St);let At=W.index,Yt=1;if(X.wireframe===!0){if(At=E.getWireframeAttribute(W),At===void 0)return;Yt=2}let Kt=W.drawRange,kt=W.attributes.position,de=Kt.start*Yt,Ae=(Kt.start+Kt.count)*Yt;ut!==null&&(de=Math.max(de,ut.start*Yt),Ae=Math.min(Ae,(ut.start+ut.count)*Yt)),At!==null?(de=Math.max(de,0),Ae=Math.min(Ae,At.count)):kt!=null&&(de=Math.max(de,0),Ae=Math.min(Ae,kt.count));let Xe=Ae-de;if(Xe<0||Xe===1/0)return;bt.setup(O,X,Rt,W,At);let Ne,Re=wt;if(At!==null&&(Ne=P.get(At),Re=$t,Re.setIndex(Ne)),O.isMesh)X.wireframe===!0?(K.setLineWidth(X.wireframeLinewidth*Le()),Re.setMode(D.LINES)):Re.setMode(D.TRIANGLES);else if(O.isLine){let Vt=X.linewidth;Vt===void 0&&(Vt=1),K.setLineWidth(Vt*Le()),O.isLineSegments?Re.setMode(D.LINES):O.isLineLoop?Re.setMode(D.LINE_LOOP):Re.setMode(D.LINE_STRIP)}else O.isPoints?Re.setMode(D.POINTS):O.isSprite&&Re.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Vt=O._multiDrawStarts,Ge=O._multiDrawCounts,ve=O._multiDrawCount,Ln=At?P.get(At).bytesPerElement:1,Er=at.get(X).currentProgram.getUniforms();for(let Dn=0;Dn<ve;Dn++)Er.setValue(D,"_gl_DrawID",Dn),Re.render(Vt[Dn]/Ln,Ge[Dn])}else if(O.isInstancedMesh)Re.renderInstances(de,Xe,O.count);else if(W.isInstancedBufferGeometry){let Vt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ge=Math.min(W.instanceCount,Vt);Re.renderInstances(de,Xe,Ge)}else Re.render(de,Xe)};function De(C,z,W){C.transparent===!0&&C.side===Me&&C.forceSinglePass===!1?(C.side=wn,C.needsUpdate=!0,Al(C,z,W),C.side=ji,C.needsUpdate=!0,Al(C,z,W),C.side=Me):Al(C,z,W)}this.compile=function(C,z,W=null){W===null&&(W=C),u=Nt.get(W),u.init(z),y.push(u),W.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),C!==W&&C.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();let X=new Set;return C.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ut=O.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let Rt=ut[St];De(Rt,W,O),X.add(Rt)}else De(ut,W,O),X.add(ut)}),u=y.pop(),X},this.compileAsync=function(C,z,W=null){let X=this.compile(C,z,W);return new Promise(O=>{function ut(){if(X.forEach(function(St){at.get(St).currentProgram.isReady()&&X.delete(St)}),X.size===0){O(C);return}setTimeout(ut,10)}Q.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let _e=null;function Wi(C){_e&&_e(C)}function Ei(){Os.stop()}function Pp(){Os.start()}let Os=new jm;Os.setAnimationLoop(Wi),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(C){_e=C,ft.setAnimationLoop(C),C===null?Os.stop():Os.start()},ft.addEventListener("sessionstart",Ei),ft.addEventListener("sessionend",Pp),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(z),z=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,z,A),u=Nt.get(C,y.length),u.init(z),y.push(u),nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),te.setFromProjectionMatrix(nt,ci,z.reversedDepth),$=this.localClippingEnabled,qt=pt.init(this.clippingPlanes,$),g=Y.get(C,x.length),g.init(),x.push(g),ft.enabled===!0&&ft.isPresenting===!0){let ut=M.xr.getDepthSensingMesh();ut!==null&&Pu(ut,z,-1/0,M.sortObjects)}Pu(C,z,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ot,ht),fe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,fe&&Dt.addToRenderList(g,C),this.info.render.frame++,qt===!0&&pt.beginShadows();let W=u.state.shadowsArray;Lt.render(W,C,z),qt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,O=g.transmissive;if(u.setupLights(),z.isArrayCamera){let ut=z.cameras;if(O.length>0)for(let St=0,Rt=ut.length;St<Rt;St++){let At=ut[St];Dp(X,O,C,At)}fe&&Dt.render(C);for(let St=0,Rt=ut.length;St<Rt;St++){let At=ut[St];Lp(g,C,At,At.viewport)}}else O.length>0&&Dp(X,O,C,z),fe&&Dt.render(C),Lp(g,C,z);A!==null&&T===0&&(yt.updateMultisampleRenderTarget(A),yt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(M,C,z),bt.resetDefaultState(),_=-1,S=null,y.pop(),y.length>0?(u=y[y.length-1],qt===!0&&pt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Pu(C,z,W,X){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){X&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(nt);let St=G.update(C),Rt=C.material;Rt.visible&&g.push(C,St,Rt,W,Bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let St=G.update(C),Rt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Bt.copy(St.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(nt)),Array.isArray(Rt)){let At=St.groups;for(let Yt=0,Kt=At.length;Yt<Kt;Yt++){let kt=At[Yt],de=Rt[kt.materialIndex];de&&de.visible&&g.push(C,St,de,W,Bt.z,kt)}}else Rt.visible&&g.push(C,St,Rt,W,Bt.z,null)}}let ut=C.children;for(let St=0,Rt=ut.length;St<Rt;St++)Pu(ut[St],z,W,X)}function Lp(C,z,W,X){let O=C.opaque,ut=C.transmissive,St=C.transparent;u.setupLightsView(W),qt===!0&&pt.setGlobalState(M.clippingPlanes,W),X&&K.viewport(I.copy(X)),O.length>0&&El(O,z,W),ut.length>0&&El(ut,z,W),St.length>0&&El(St,z,W),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Dp(C,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new Ci(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ao:yi,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let ut=u.state.transmissionRenderTarget[X.id],St=X.viewport||I;ut.setSize(St.z*M.transmissionResolutionScale,St.w*M.transmissionResolutionScale);let Rt=M.getRenderTarget(),At=M.getActiveCubeFace(),Yt=M.getActiveMipmapLevel();M.setRenderTarget(ut),M.getClearColor(V),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),fe&&Dt.render(W);let Kt=M.toneMapping;M.toneMapping=ns;let kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),qt===!0&&pt.setGlobalState(M.clippingPlanes,X),El(C,W,X),yt.updateMultisampleRenderTarget(ut),yt.updateRenderTargetMipmap(ut),Q.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ae=0,Xe=z.length;Ae<Xe;Ae++){let Ne=z[Ae],Re=Ne.object,Vt=Ne.geometry,Ge=Ne.material,ve=Ne.group;if(Ge.side===Me&&Re.layers.test(X.layers)){let Ln=Ge.side;Ge.side=wn,Ge.needsUpdate=!0,Up(Re,W,X,Vt,Ge,ve),Ge.side=Ln,Ge.needsUpdate=!0,de=!0}}de===!0&&(yt.updateMultisampleRenderTarget(ut),yt.updateRenderTargetMipmap(ut))}M.setRenderTarget(Rt,At,Yt),M.setClearColor(V,H),kt!==void 0&&(X.viewport=kt),M.toneMapping=Kt}function El(C,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let O=0,ut=C.length;O<ut;O++){let St=C[O],Rt=St.object,At=St.geometry,Yt=St.group,Kt=St.material;Kt.allowOverride===!0&&X!==null&&(Kt=X),Rt.layers.test(W.layers)&&Up(Rt,z,W,At,Kt,Yt)}}function Up(C,z,W,X,O,ut){C.onBeforeRender(M,z,W,X,O,ut),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),O.onBeforeRender(M,z,W,X,C,ut),O.transparent===!0&&O.side===Me&&O.forceSinglePass===!1?(O.side=wn,O.needsUpdate=!0,M.renderBufferDirect(W,z,X,O,C,ut),O.side=ji,O.needsUpdate=!0,M.renderBufferDirect(W,z,X,O,C,ut),O.side=Me):M.renderBufferDirect(W,z,X,O,C,ut),C.onAfterRender(M,z,W,X,O,ut)}function Al(C,z,W){z.isScene!==!0&&(z=Pt);let X=at.get(C),O=u.state.lights,ut=u.state.shadowsArray,St=O.state.version,Rt=q.getParameters(C,O.state,ut,z,W),At=q.getProgramCacheKey(Rt),Yt=X.programs;X.environment=C.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(C.isMeshStandardMaterial?ee:ie).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",tt),Yt=new Map,X.programs=Yt);let Kt=Yt.get(At);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===St)return Fp(C,Rt),Kt}else Rt.uniforms=q.getUniforms(C),C.onBeforeCompile(Rt,M),Kt=q.acquireProgram(Rt,At),Yt.set(At,Kt),X.uniforms=Rt.uniforms;let kt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(kt.clippingPlanes=pt.uniform),Fp(C,Rt),X.needsLights=Zy(C),X.lightsStateVersion=St,X.needsLights&&(kt.ambientLightColor.value=O.state.ambient,kt.lightProbe.value=O.state.probe,kt.directionalLights.value=O.state.directional,kt.directionalLightShadows.value=O.state.directionalShadow,kt.spotLights.value=O.state.spot,kt.spotLightShadows.value=O.state.spotShadow,kt.rectAreaLights.value=O.state.rectArea,kt.ltc_1.value=O.state.rectAreaLTC1,kt.ltc_2.value=O.state.rectAreaLTC2,kt.pointLights.value=O.state.point,kt.pointLightShadows.value=O.state.pointShadow,kt.hemisphereLights.value=O.state.hemi,kt.directionalShadowMap.value=O.state.directionalShadowMap,kt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,kt.spotShadowMap.value=O.state.spotShadowMap,kt.spotLightMatrix.value=O.state.spotLightMatrix,kt.spotLightMap.value=O.state.spotLightMap,kt.pointShadowMap.value=O.state.pointShadowMap,kt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Kt,X.uniformsList=null,Kt}function Np(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=po.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Fp(C,z){let W=at.get(C);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Yy(C,z,W,X,O){z.isScene!==!0&&(z=Pt),yt.resetTextureUnits();let ut=z.fog,St=X.isMeshStandardMaterial?z.environment:null,Rt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ks,At=(X.isMeshStandardMaterial?ee:ie).get(X.envMap||St),Yt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Kt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),kt=!!W.morphAttributes.position,de=!!W.morphAttributes.normal,Ae=!!W.morphAttributes.color,Xe=ns;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Xe=M.toneMapping);let Ne=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Re=Ne!==void 0?Ne.length:0,Vt=at.get(X),Ge=u.state.lights;if(qt===!0&&($===!0||C!==S)){let Mn=C===S&&X.id===_;pt.setState(X,C,Mn)}let ve=!1;X.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ge.state.version||Vt.outputColorSpace!==Rt||O.isBatchedMesh&&Vt.batching===!1||!O.isBatchedMesh&&Vt.batching===!0||O.isBatchedMesh&&Vt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Vt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Vt.instancing===!1||!O.isInstancedMesh&&Vt.instancing===!0||O.isSkinnedMesh&&Vt.skinning===!1||!O.isSkinnedMesh&&Vt.skinning===!0||O.isInstancedMesh&&Vt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Vt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Vt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Vt.instancingMorph===!1&&O.morphTexture!==null||Vt.envMap!==At||X.fog===!0&&Vt.fog!==ut||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==pt.numPlanes||Vt.numIntersection!==pt.numIntersection)||Vt.vertexAlphas!==Yt||Vt.vertexTangents!==Kt||Vt.morphTargets!==kt||Vt.morphNormals!==de||Vt.morphColors!==Ae||Vt.toneMapping!==Xe||Vt.morphTargetsCount!==Re)&&(ve=!0):(ve=!0,Vt.__version=X.version);let Ln=Vt.currentProgram;ve===!0&&(Ln=Al(X,z,O));let Er=!1,Dn=!1,Xo=!1,Ve=Ln.getUniforms(),Wn=Vt.uniforms;if(K.useProgram(Ln.program)&&(Er=!0,Dn=!0,Xo=!0),X.id!==_&&(_=X.id,Dn=!0),Er||S!==C){K.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ve.setValue(D,"projectionMatrix",C.projectionMatrix),Ve.setValue(D,"viewMatrix",C.matrixWorldInverse);let An=Ve.map.cameraPosition;An!==void 0&&An.setValue(D,Et.setFromMatrixPosition(C.matrixWorld)),j.logarithmicDepthBuffer&&Ve.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ve.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Dn=!0,Xo=!0)}if(O.isSkinnedMesh){Ve.setOptional(D,O,"bindMatrix"),Ve.setOptional(D,O,"bindMatrixInverse");let Mn=O.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ve.setValue(D,"boneTexture",Mn.boneTexture,yt))}O.isBatchedMesh&&(Ve.setOptional(D,O,"batchingTexture"),Ve.setValue(D,"batchingTexture",O._matricesTexture,yt),Ve.setOptional(D,O,"batchingIdTexture"),Ve.setValue(D,"batchingIdTexture",O._indirectTexture,yt),Ve.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Ve.setValue(D,"batchingColorTexture",O._colorsTexture,yt));let Xn=W.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&lt.update(O,W,Ln),(Dn||Vt.receiveShadow!==O.receiveShadow)&&(Vt.receiveShadow=O.receiveShadow,Ve.setValue(D,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Wn.envMap.value=At,Wn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Wn.envMapIntensity.value=z.environmentIntensity),Dn&&(Ve.setValue(D,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&$y(Wn,Xo),ut&&X.fog===!0&&st.refreshFogUniforms(Wn,ut),st.refreshMaterialUniforms(Wn,X,B,Z,u.state.transmissionRenderTarget[C.id]),po.upload(D,Np(Vt),Wn,yt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(po.upload(D,Np(Vt),Wn,yt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ve.setValue(D,"center",O.center),Ve.setValue(D,"modelViewMatrix",O.modelViewMatrix),Ve.setValue(D,"normalMatrix",O.normalMatrix),Ve.setValue(D,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Mn=X.uniformsGroups;for(let An=0,Lu=Mn.length;An<Lu;An++){let ks=Mn[An];ae.update(ks,Ln),ae.bind(ks,Ln)}}return Ln}function $y(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Zy(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,z,W){let X=at.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),at.get(C.texture).__webglTexture=z,at.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let W=at.get(C);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};let Jy=D.createFramebuffer();this.setRenderTarget=function(C,z=0,W=0){A=C,w=z,T=W;let X=!0,O=null,ut=!1,St=!1;if(C){let At=at.get(C);if(At.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(At.__webglFramebuffer===void 0)yt.setupRenderTarget(C);else if(At.__hasExternalTextures)yt.rebindTextures(C,at.get(C.texture).__webglTexture,at.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let kt=C.depthTexture;if(At.__boundDepthTexture!==kt){if(kt!==null&&at.has(kt)&&(C.width!==kt.image.width||C.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(C)}}let Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(St=!0);let Kt=at.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[z])?O=Kt[z][W]:O=Kt[z],ut=!0):C.samples>0&&yt.useMultisampledRTT(C)===!1?O=at.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?O=Kt[W]:O=Kt,I.copy(C.viewport),U.copy(C.scissor),F=C.scissorTest}else I.copy(dt).multiplyScalar(B).floor(),U.copy(Ot).multiplyScalar(B).floor(),F=le;if(W!==0&&(O=Jy),K.bindFramebuffer(D.FRAMEBUFFER,O)&&X&&K.drawBuffers(C,O),K.viewport(I),K.scissor(U),K.setScissorTest(F),ut){let At=at.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,W)}else if(St){let At=z;for(let Yt=0;Yt<C.textures.length;Yt++){let Kt=at.get(C.textures[Yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Yt,Kt.__webglTexture,W,At)}}else if(C!==null&&W!==0){let At=at.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(C,z,W,X,O,ut,St,Rt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=at.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){K.bindFramebuffer(D.FRAMEBUFFER,At);try{let Yt=C.textures[Rt],Kt=Yt.format,kt=Yt.type;if(!j.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-X&&W>=0&&W<=C.height-O&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Rt),D.readPixels(z,W,X,O,Ft.convert(Kt),Ft.convert(kt),ut))}finally{let Yt=A!==null?at.get(A).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(C,z,W,X,O,ut,St,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=at.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At)if(z>=0&&z<=C.width-X&&W>=0&&W<=C.height-O){K.bindFramebuffer(D.FRAMEBUFFER,At);let Yt=C.textures[Rt],Kt=Yt.format,kt=Yt.type;if(!j.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,de),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Rt),D.readPixels(z,W,X,O,Ft.convert(Kt),Ft.convert(kt),0);let Ae=A!==null?at.get(A).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,Ae);let Xe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Mm(D,Xe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,de),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.deleteBuffer(de),D.deleteSync(Xe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,W=0){let X=Math.pow(2,-W),O=Math.floor(C.image.width*X),ut=Math.floor(C.image.height*X),St=z!==null?z.x:0,Rt=z!==null?z.y:0;yt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,St,Rt,O,ut),K.unbindTexture()};let Ky=D.createFramebuffer(),jy=D.createFramebuffer();this.copyTextureToTexture=function(C,z,W=null,X=null,O=0,ut=null){ut===null&&(O!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=O,O=0):ut=0);let St,Rt,At,Yt,Kt,kt,de,Ae,Xe,Ne=C.isCompressedTexture?C.mipmaps[ut]:C.image;if(W!==null)St=W.max.x-W.min.x,Rt=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Yt=W.min.x,Kt=W.min.y,kt=W.isBox3?W.min.z:0;else{let Xn=Math.pow(2,-O);St=Math.floor(Ne.width*Xn),Rt=Math.floor(Ne.height*Xn),C.isDataArrayTexture?At=Ne.depth:C.isData3DTexture?At=Math.floor(Ne.depth*Xn):At=1,Yt=0,Kt=0,kt=0}X!==null?(de=X.x,Ae=X.y,Xe=X.z):(de=0,Ae=0,Xe=0);let Re=Ft.convert(z.format),Vt=Ft.convert(z.type),Ge;z.isData3DTexture?(yt.setTexture3D(z,0),Ge=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(yt.setTexture2DArray(z,0),Ge=D.TEXTURE_2D_ARRAY):(yt.setTexture2D(z,0),Ge=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let ve=D.getParameter(D.UNPACK_ROW_LENGTH),Ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Er=D.getParameter(D.UNPACK_SKIP_PIXELS),Dn=D.getParameter(D.UNPACK_SKIP_ROWS),Xo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ne.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ne.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,kt);let Ve=C.isDataArrayTexture||C.isData3DTexture,Wn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let Xn=at.get(C),Mn=at.get(z),An=at.get(Xn.__renderTarget),Lu=at.get(Mn.__renderTarget);K.bindFramebuffer(D.READ_FRAMEBUFFER,An.__webglFramebuffer),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,Lu.__webglFramebuffer);for(let ks=0;ks<At;ks++)Ve&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(C).__webglTexture,O,kt+ks),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(z).__webglTexture,ut,Xe+ks)),D.blitFramebuffer(Yt,Kt,St,Rt,de,Ae,St,Rt,D.DEPTH_BUFFER_BIT,D.NEAREST);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||C.isRenderTargetTexture||at.has(C)){let Xn=at.get(C),Mn=at.get(z);K.bindFramebuffer(D.READ_FRAMEBUFFER,Ky),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,jy);for(let An=0;An<At;An++)Ve?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xn.__webglTexture,O,kt+An):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xn.__webglTexture,O),Wn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mn.__webglTexture,ut,Xe+An):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mn.__webglTexture,ut),O!==0?D.blitFramebuffer(Yt,Kt,St,Rt,de,Ae,St,Rt,D.COLOR_BUFFER_BIT,D.NEAREST):Wn?D.copyTexSubImage3D(Ge,ut,de,Ae,Xe+An,Yt,Kt,St,Rt):D.copyTexSubImage2D(Ge,ut,de,Ae,Yt,Kt,St,Rt);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Wn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ge,ut,de,Ae,Xe,St,Rt,At,Re,Vt,Ne.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Ge,ut,de,Ae,Xe,St,Rt,At,Re,Ne.data):D.texSubImage3D(Ge,ut,de,Ae,Xe,St,Rt,At,Re,Vt,Ne):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,de,Ae,St,Rt,Re,Vt,Ne.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,de,Ae,Ne.width,Ne.height,Re,Ne.data):D.texSubImage2D(D.TEXTURE_2D,ut,de,Ae,St,Rt,Re,Vt,Ne);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Er),D.pixelStorei(D.UNPACK_SKIP_ROWS,Dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xo),ut===0&&z.generateMipmaps&&D.generateMipmap(Ge),K.unbindTexture()},this.initRenderTarget=function(C){at.get(C).__webglFramebuffer===void 0&&yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?yt.setTextureCube(C,0):C.isData3DTexture?yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?yt.setTexture2DArray(C,0):yt.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,K.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var og=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],sS=18e4,ag=6e5,rS=1800,ss=n=>`last-floe/v25/${n}/`,yo=[],Ie={},xo=new Map,ig,Ja=0,cd=0,lg=0,hd=!1,cg=new Set,hg=()=>{},sg=()=>cg.forEach(n=>n()),fr=()=>yo.filter(n=>n.connected),oS=()=>ig||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=1",e.onload=n,e.onerror=()=>{ig=null,t()},document.head.append(e)});async function ug(){if(!yo.length){try{await oS()}catch{setTimeout(ug,2e3);return}yo.length||(yo=og.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{Ie.code&&fg(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{if(r.endsWith("/f")){let f=r.split("/")[3];if(Ie.code&&r.startsWith(ss(Ie.code))&&f!==Ie.pid&&o.length<3e3)try{hg(f,JSON.parse(o.toString()))}catch{}return}let a=Ie.code,c=r.split("/")[3];if(!a||!r.startsWith(ss(a))||c===Ie.pid)return;if(!o.length){xo.delete(c)&&sg();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=xo.get(c);h&&l.t<=h.t||(xo.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-ag))}),sg())}),s}))}}function fg(n){n.subscribe(ss(Ie.code)+"+/f",{qos:0}),n.subscribe(ss(Ie.code)+"+",{qos:0},t=>{!t&&!Ja&&(Ja=Date.now())}),Dh([n])}function Dh(n=fr()){if(!Ie.code||!Ie.pid)return;cd=Math.max(cd+1,Date.now()),lg=Date.now();let t=JSON.stringify({t:cd,p:Ie});for(let e of n)e.publish(ss(Ie.code)+Ie.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:rS}}:{}})}function aS(){hd||(hd=!0,setTimeout(()=>{hd=!1,Dh()},4))}setInterval(()=>{Ie.code&&Date.now()-lg>2500&&Dh()},1e3);var rg=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){rg=Date.now();return}Date.now()-rg>6e3?yo.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):Dh()});ug();var xi={fast(n){if(!Ie.code||!Ie.pid)return;let t=JSON.stringify(n);for(let e of fr().slice(0,3))e.publish(ss(Ie.code)+Ie.pid+"/f",t,{qos:0})},onFast:n=>{hg=n},ready:Promise.resolve(!0),live:()=>!0,up:()=>fr().length>0,connected:()=>fr().length>0&&Ja>0&&Date.now()-Ja>2500,relays:()=>fr().length,status:()=>og.map((n,t)=>[new URL(n).hostname,!!yo[t]?.connected]),onChange:n=>cg.add(n),publish(n){let t=Ie.code;if(t&&"code"in n&&n.code!==t)for(let e of fr())e.publish(ss(t)+Ie.pid,"",{qos:0,retain:!0}),e.unsubscribe([ss(t)+"+",ss(t)+"+/f"]);Object.assign(Ie,n);for(let e in Ie)Ie[e]===null&&delete Ie[e];Ie.code!==t?(xo.clear(),Ja=0,Ie.code&&fr().forEach(fg)):Ie.code&&aS()},age:n=>{let t=xo.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...xo.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?ag:sS)).map(t=>t.p)}};var Ka=[],Uh=[],ud={},fd=40,lS=["ice_n","ice_c","ice_d","skin_n"],cS=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches,dg=n=>"tex/"+n+(cS&&lS.includes(n)?"_s":"")+".webp?v="+fd;function dd(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=dg(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=dg(n)})}function vi(n,t){if(ud[n])return ud[n];let e=ud[n]=new sn;return e.wrapS=e.wrapT=bs,e.anisotropy=8,t&&(e.colorSpace=qe),Uh.push(e),Ka.push(dd(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}var Li=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c","#ff78bd","#2fcfe6","#92dc34","#f3f6f8","#2c323c","#8a5a34","#2f3fa8","#8f1f3e","#0c8a84","#ff9384","#b7a6ff","#cbb189"];var vo=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}];var pd=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["trapper","Trapper hat",2],["phones","Headphones",3],["cone","Road cone",3],["chef","Chef hat",4],["top","Top hat",5],["frog","Frog beanie",5],["pan","Sunny side up",6],["duck","Rubber duck",6],["cowboy","Cowboy hat",7],["viking","Viking",8],["freeze","Brain freeze",8],["antlers","Party antlers",9],["pirate","Pirate",10],["igloo","Igloo",11],["crown","Crown",12],["cake","Birthday cake",13],["wizard","Wizard",14],["octo","Octopus",15],["cactus","Cactus",16],["shark","Shark bite",18],["knight","Knight",19],["halo","Halo",22],["space","Space helmet",26],["ufo","Tiny saucer",30]],md=[["solid","Classic scarf",0],["stripe","Team scarf",1],["bowtie","Bow tie",2],["dots","Bandana",3],["fair","Nordic cowl",5],["check","Plaid snood",6],["lei","Flower lei",8],["zig","Poncho",9],["leo","Leopard stole",11],["candy","Candy canes",13],["race","Racing scarf",17],["medal","Golden herring",20]],gd=[["none","Nothing",0],["shades","Sunglasses",2],["carrot","Carrot nose",3],["tache","Moustache",5],["goggles","Ski goggles",8],["monocle","Monocle",14]],yd=[["none","Nothing",0],["pack","Backpack",4],["surf","Surfboard",6],["cape","Cape",7],["balloons","Balloons",9],["tube","Pool ring",9],["shell","Turtle shell",11],["guitar","Electric guitar",12],["key","Wind-up key",14],["jet","Jetpack",16],["sushi","Salmon nigiri",18],["fish","Giant fish",20],["wings","Wings",25],["chick","Baby on board",28]];var e3={map:[0,vo.length-1],maps:[0,(1<<vo.length)-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],mtn:[0,4],cup:[1,8],len:[0,2],minis:[1,4095],pn:[3,12],game:[0,5],free:[0,1],lvl:[0,2],bm:[0,3],bmap:[0,3]},Nh={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7};var xd=n=>n&&n.x==="shades"?{...n,x:"none",e:n.e&&n.e!=="none"?n.e:"shades"}:n;function nn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new pe,l=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(let h in r){let f=pg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][p]);let v=pg(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function pg(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new xe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let p=0,d=h.count;p<d;p++)for(let v=0;v<e;v++){let m=h.getComponent(p,v);a.setComponent(p+f,v,m)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function mg(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let x=0,y=a.length;x<y;x++){let M=a[x],b=n.attributes[M];c[M]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let w=n.morphAttributes[M];w&&(l[M]||(l[M]=[]),w.forEach((T,A)=>{let _=new T.array.constructor(T.count*T.itemSize);l[M][A]=new T.constructor(_,T.itemSize,T.normalized)}))}let d=t*.5,v=Math.log10(1/t),m=Math.pow(10,v),g=d*m;for(let x=0;x<r;x++){let y=i?i.getX(x):x,M="";for(let b=0,w=a.length;b<w;b++){let T=a[b],A=n.getAttribute(T),_=A.itemSize;for(let S=0;S<_;S++)M+=`${~~(A[f[S]](y)*m+g)},`}if(M in e)h.push(e[M]);else{for(let b=0,w=a.length;b<w;b++){let T=a[b],A=n.getAttribute(T),_=n.morphAttributes[T],S=A.itemSize,I=c[T],U=l[T];for(let F=0;F<S;F++){let V=f[F],H=p[F];if(I[H](o,A[V](y)),_)for(let k=0,Z=_.length;k<Z;k++)U[k][H](o,_[k][V](y))}}e[M]=o,h.push(o),o++}}let u=n.clone();for(let x in n.attributes){let y=c[x];if(u.setAttribute(x,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),x in l)for(let M=0;M<l[x].length;M++){let b=l[x][M];u.morphAttributes[x][M]=new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return u.setIndex(h),u}var ja=new L;function Kn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ja.copy(t),ja[i]=0,ja.normalize();let l=.5*o/(o+a),h=1-ja.angleTo(n)/c;return Math.sign(ja[e])===1?h*l:a/(o+a)+l+l*(1-h)}var vn=class n extends Ye{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,v=f.length/6,m=new L,g=.5/o;for(let u=0,x=0;u<f.length;u+=3,x+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/v)){case 0:m.set(1,0,0),d[x+0]=Kn(m,l,"z","y",r,i),d[x+1]=1-Kn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[x+0]=1-Kn(m,l,"z","y",r,i),d[x+1]=1-Kn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[x+0]=1-Kn(m,l,"x","z",r,t),d[x+1]=Kn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[x+0]=1-Kn(m,l,"x","z",r,t),d[x+1]=1-Kn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[x+0]=1-Kn(m,l,"x","y",r,t),d[x+1]=1-Kn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[x+0]=Kn(m,l,"x","y",r,t),d[x+1]=1-Kn(m,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var g3=1/120;function Qa(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}if(n==="waist")return 1+.2*(e*e-t*t);if(n==="rink"){let i=t*t/.64,s=e*e/1.44;return 1/Math.sqrt(Math.sqrt(i*i+s*s))}if(n==="claw"){let i=e*e-t*t,s=2*t*e;return 1.02+.06*(i*i-s*s)+.16*i*s+.05*i}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function hS(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*Qa(n.shape,e/s,i/s)&&s>n.hole}var gg=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>hS(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);var dr={near:!0,mirror:!0},Md=new Set,Fh=new Map,xg=null,vg=n=>{xg=n};function Mo(n,t,e={}){let i=new We;return i.geo=n,i.mat=t,i.o=e,i}var Bh=n=>(Md.add(n),n),_d=n=>Md.delete(n),vd=new Map,Mg=.76;function _g(n){Mg=n;for(let t of vd.values())t.color.copy(t.src.color).multiplyScalar(n)}function uS(n){let t=vd.get(n);return t||(t=new be({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),t.src=n,t.color.copy(n.color).multiplyScalar(Mg),vd.set(n,t)),t}function yg(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=Fh.get(s);return r||(r=new Ts(n,i?uS(t):t,64),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Of),r.castShadow=!i&&!!e.cast,r.take=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),xg.add(r),Fh.set(s,r),r)}function bg(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?dr.near?n.geo.hi:n.geo.lo:n.geo,i=yg(e,n.mat,n.o,!1);if(i.count<64&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=yg(e,n.mat,n.o,!0);s.count<64&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)bg(e,t)}}function bd(){for(let n of Fh.values())n.count=0;for(let n of Md)n.visible&&(n.updateMatrixWorld(!0),bg(n,dr.mirror&&n.mirror!==!1&&!n.off&&n.position.y>-.05));for(let n of Fh.values())n.visible=n.count>0,n.receiveShadow=n.take&&dr.near,n.count&&(n.instanceMatrix.needsUpdate=!0)}var Lg={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},Sg=20;var Dg=document.getElementById("view"),xr=matchMedia("(pointer:coarse)").matches,fS=new Ph({canvas:Dg,antialias:!0,powerPreference:"high-performance"}),Ze=fS;Ze.toneMapping=Wc;Ze.toneMappingExposure=.95;Ze.shadowMap.enabled=!0;Ze.shadowMap.type=Va;Ze.shadowMap.autoUpdate=!1;var Pe=new ya,Wt=new jt;Pe.add(Wt);vg(Wt);var $e=new dn(50,1,.3,900);Pe.fog=new ga("#dfeaf1",1e5,2e5);var un=new ka;un.castShadow=!0;un.shadow.mapSize.set(xr?1024:2048,xr?1024:2048);un.shadow.bias=-4e-4;un.shadow.normalBias=.03;un.shadow.radius=3;Object.assign(un.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Pe.add(un,un.target);var Ug=vi("ice_c",1),dS=vi("ice_d"),vr=vi("ice_n"),pS=vi("water_n"),Ng=new Ht({map:Ug,roughnessMap:dS,normalMap:vr,normalScale:new J(.7,.7),roughness:1,transparent:!0}),Vh=document.createElement("canvas");Vh.width=Vh.height=512;var il=Vh.getContext("2d");il.fillStyle="#000";il.fillRect(0,0,512,512);il.lineCap="round";var Jh=new Zn(Vh);Jh.generateMipmaps=!1;Jh.minFilter=bn;var mS=0,Ad=!1;function gS(){il.fillStyle="#000",il.fillRect(0,0,512,512),Ad=!0}Ng.onBeforeCompile=n=>{n.uniforms.uTrk={value:Jh},n.uniforms.uAmb=je.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var Fg=new be({map:Ug}),yS=new it("#4c8ea0"),xS=new Ht({vertexColors:!0,normalMap:vr,normalScale:new J(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:Me}),Hh=new Ht({color:"#a9dbe8",normalMap:vr,normalScale:new J(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),je={amb:{value:new it},t:{value:0},shelf:{value:new it},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new Ce(0,0,-99,0))}},Id=new Ht({roughness:.07,metalness:0,normalMap:pS,transparent:!0,normalScale:new J(.55,.55)});Id.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:je.t,uShelf:je.shelf,uR:je.R,uHole:je.hole,uSq:je.sq,uRip:je.rip,uRipOn:je.on,uAmb:je.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var Kh=new Qt(new nr(0,200,96,24).rotateX(-Math.PI/2),Id);Kh.position.y=-.42;Kh.receiveShadow=!1;Kh.renderOrder=-1;Pe.add(Kh);var vS=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},MS=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function wg(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((e-t)/.6)),l=[],h=[],f=[],p=(A,_,S)=>(A===r?A:A*Qa(n,Math.cos(_),Math.sin(_)))*(1+(S?MS(_):0));for(let A=0;A<=c;A++)for(let _=0;_<=a;_++){let S=i+(s-i)*_/a,I=p(t+(e-t)*A/c,S,A===c||A===0&&t>0),U=Math.cos(S)*I,F=Math.sin(S)*I;if(l.push(U,A===c||A===0&&t>0?-.03:0,F),h.push(U/Sg+.5,-F/Sg+.5),A<c&&_<a){let V=A*(a+1)+_,H=V+a+1;f.push(V,V+1,H,H,V+1,H+1)}}let d=new pe;d.setAttribute("position",new zt(l,3)),d.setAttribute("uv",new zt(h,2)),d.setIndex(f),d.computeVertexNormals();let v=[],m=[],g=[],u=[],x=A=>{let _=[0,-.09,-.3,-.55,-1.1],S=v.length/3,I=A.length;_.forEach((U,F)=>A.forEach(([V,H,k,Z,B],ot)=>{let ht=F?(vS(ot*7.3+F*3.1+B)-.45)*.13+(F>2?.22*(F-2):0):0;v.push(V+k*ht,U-.03,H+Z*ht),m.push(ot*.05,U*.4);let dt=[.95,.72,.42,.3,.2][F];if(g.push(dt*.62,dt*.93,dt),F&&ot<I-1){let Ot=S+(F-1)*I+ot,le=Ot+I;u.push(Ot,Ot+1,le,le,Ot+1,le+1)}}))},y=(A,_)=>Array.from({length:a*2+1},(S,I)=>{let U=i+(s-i)*I/a/2,F=p(A,U,!0);return[Math.cos(U)*F,Math.sin(U)*F,_*Math.cos(U),_*Math.sin(U),I===a*2&&o?-I*7.3:0]});if(x(y(e,1)),t>0&&x(y(t,-1)),!o)for(let A of[i,s])x(Array.from({length:6},(S,I)=>{let U=p(t+(e-t)*I/5,A,I===0||I===5);return[Math.cos(A)*U,Math.sin(A)*U,0,0,0]}));let M=new pe;M.setAttribute("position",new zt(v,3)),M.setAttribute("uv",new zt(m,2)),M.setAttribute("color",new zt(g,3)),M.setIndex(u),M.computeVertexNormals();let b=new jt,w=new Qt(d,Ng),T=new Qt(M,xS);if(w.receiveShadow=!0,b.add(w,T),o){let A=new Qt(d,Fg);A.position.y=-2.2,A.scale.set(1,1,1),b.add(A)}return b}var Bg=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},zh,Sd=[],Ls,Tn=vo[0],wo=7,Cd=[],gr;function _S(n){let t=new gi(1,5),e=t.attributes.position,i=new L;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}t.computeVertexNormals();let s=new Qt(t,Hh);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function Pd(n,t,e,i){let s=wo,r=Tn;if(Tn=vo[n],wo=e,zh&&Bg(zh),zh=wg(Tn.shape,Tn.hole,e,0,Math.PI*2,Tn.hole,!0),Wt.add(zh),i||gS(),Sd.forEach(o=>{Wt.remove(o),o.geometry.dispose()}),Sd=gg(Tn,t,e).map(_S),Sd.forEach(o=>Wt.add(o)),i&&r===Tn&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=wg(Tn.shape,e,s,o,c,Tn.hole,!1),h=(o+c)/2;Pe.add(l),Cd.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=c}}je.R.value=e,je.hole.value=Tn.hole,je.sq.value={circle:0,square:1,trefoil:2,waist:3,rink:4,claw:5}[Tn.shape],nl||Qh(Tn.sky)}var Wh=new be({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});function zg(n){if(Ls&&(Wt.remove(Ls),Ls.geometry.dispose(),Ls=null),!n)return;let t=[],e=[],i=150;for(let r=0;r<i;r++){let o=t.length/3;for(let a of[0,.55])for(let c of[-.03,.03]){let l=(r+a)/i*2*Math.PI,h=n*Qa(Tn.shape,Math.cos(l),Math.sin(l))+c*.8;t.push(Math.cos(l)*h,.012,Math.sin(l)*h)}e.push(o,o+2,o+1,o+1,o+2,o+3)}let s=new pe;s.setAttribute("position",new zt(t,3)),s.setIndex(e),Ls=new Qt(s,Wh),Wh.side=Me,Ls.renderOrder=3,Wt.add(Ls)}var bS=new mo(Ze),el={},jh=Promise.resolve();function Qh(n){if(n===gr)return;gr=n;let t=Lg[n];un.color.set(t.c),un.intensity=t.i,un.position.set(...t.sun).normalize().multiplyScalar(36),Id.color.set(t.water),je.shelf.value.set(t.shelf),je.amb.value.set(t.amb).multiplyScalar(t.lit),Fg.color.copy(yS).multiplyScalar(t.lit),_g(t.lit*.8),Pe.environmentIntensity=t.env;let e=i=>{gr===n&&(Oh||(Pe.background=Mt.bg||i.t),Pe.environment=i.e)};return el[n]?e(el[n]):(Pe.background||(Pe.background=new it("#8fb4d0")),jh=dd(n).then(i=>{let s=new sn(i);s.needsUpdate=!0,s.mapping=ro,s.colorSpace=qe,el[n]={t:s,e:bS.fromEquirectangular(s).texture},e(el[n])}))}var _i=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new gi(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);t.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let e=new Ht({color:"#dff0f6",normalMap:vr,normalScale:new J(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=je.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=xr?80:130,s=new Ts(n,e,i),r=new We;for(let o=0;o<i;o++){let a=_i()*6.283,c=13.5+Math.pow(_i(),1.5)*50,l=.12+Math.pow(_i(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+_i()*.6),l*(.6+_i()*.7)),r.rotation.y=_i()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Pe.add(s)}{let n=new Ht({vertexColors:!0,normalMap:vr,normalScale:new J(1.5,1.5),roughness:.5}),t=new it("#1f8ea0"),e=new it("#9fd3e6"),i=new it("#f3f8fb"),s=new it;for(let r=0;r<6;r++){let o=new gi(1,xr?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=mg(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new L,f=new xe(new Float32Array(a.count*2),2);o.setAttribute("uv",f);for(let g=0;g<a.count;g++){h.fromBufferAttribute(a,g);let u=0,x=1,y=1.7;for(let A=0;A<5;A++)u+=x*(1-Math.abs(Math.sin(h.x*y+l+A)*Math.cos(h.z*y*1.1+l*2-A)+.5*Math.sin(h.y*y*1.4+A+l))),x*=.5,y*=2.03;let M=.62+.34*u,b=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),w=h.y>0?h.y*M*b:h.y*.03;a.setXYZ(g,h.x*M,w,h.z*M);let T=Math.round(w*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,ho.smoothstep(w,-.02,.05)).lerp(i,ho.smoothstep(w,.05,.3)-T),c.push(s.r,s.g,s.b),f.setXY(g,h.x*M*1.2+h.z,w*1.2)}o.setAttribute("color",new zt(c,3)),o.computeVertexNormals();let p=r/6*6.283+_i()*.7,d=62+_i()*55,v=5+_i()*7,m=new Qt(o,n);m.position.set(Math.cos(p)*d,-.7,Math.sin(p)*d),m.scale.set(v,v*(.7+_i()*.5),v),m.rotation.y=_i()*6,Pe.add(m)}}var SS=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Zn(n)})(),Og=new be({map:SS,transparent:!0,depthWrite:!1,toneMapped:!1}),wS=new rn(1.25,1.25).rotateX(-Math.PI/2);function kg(){let n=Bh(Mo(wS,Og,{order:1}));return n.position.y=.008,n}var TS=[],ES=[],ge=null,Mi=0,Gg=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new Zn(n);return e.colorSpace=qe,e})(),Xh=document.createElement("canvas");Xh.width=Xh.height=256;var tu=new Zn(Xh);tu.colorSpace=qe;tu.anisotropy=4;function Vg(){let n=Xh.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,c=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),tu.needsUpdate=!0}var AS=new ts({map:Gg,transparent:!0,depthWrite:!1,toneMapped:!1});Vg();document.fonts?.load?.("400 176px Bagel","?").then(Vg,()=>{});var CS=new Ht({map:tu,roughness:.72}),RS=new Ht({color:"#f4f9fc",roughness:.85,normalMap:vr,normalScale:new J(.5,.5)}),Di=(n,t,e,i,s,r,o)=>{let a=new mt(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*t*h,c.getY(l)*e*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},T3=new vn(.78,.78,.78,3,.045),rs=.39,E3=nn([Di(.12,1.5,.24,.7,-.27,rs,-.31),Di(.1,1.7,.2,.55,.02,rs,-.34),Di(.13,1.1,.3,.9,.3,rs,-.29),Di(.09,.6,.26,1.5,.345,rs,-.04),Di(.08,.6,.22,1.3,-.35,rs,-.06),Di(.075,1.4,.24,.7,-.26,rs,.335),Di(.055,.5,1.5,.4,.385,rs-.06,-.2),Di(.05,.5,1.4,.4,-.18,rs-.05,-.385),Di(.045,.9,1.5,.4,-.29,rs-.05,.385)]),A3=nn(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return Di(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));var Hg=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new it(n)),Tg=[];var IS=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new it(n));function bi(n,t,e,i,s,r=Hg){for(;i--;)Be(n,t,e,Ui()*s*1.6,1.2+Math.random()*s,Ui()*s*1.6,.13,.75,r[i%6])}function Ld(n=0,t=0,e=70){for(;e--;)Be(n+Ui()*7,3+Math.random()*2.5,t+Ui()*7,Ui()*2,1+Math.random()*2.5,Ui()*2,.16,2.2,Hg[e%6],2.2)}var PS=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(c)*l,Math.sin(c)*l),t.stroke()}}return new Zn(n)})(),LS=new be({map:PS,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),C3=new rn(2.7,2.7).rotateX(-Math.PI/2),Eg=[];var R3=new nr(.8,1,72).rotateX(-Math.PI/2),wd=[];var I3=(()=>{let n=new It(.95,.74,.42,11,2),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getZ(e),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);t.setX(e,i*o),t.setZ(e,s*o),t.getY(e)>.1&&t.setY(e,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();var Td={};function Rd(n){if(Td[n])return Td[n];let t=640,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=d=>{let v=Math.sin(d*127.1+n*311.7)*43758.5453;return v-Math.floor(v)},r=23,o=t/5.2;i.translate(t/2,t/2),i.lineJoin="round";let a=Array.from({length:r},(d,v)=>[(v+(s(v)-.5)*.62)/r*6.2832,1+(v%2?.13:-.07)+(s(v+40)-.5)*.2]),c=(d,v=0)=>{i.beginPath(),a.forEach(([m,g])=>i.lineTo(Math.cos(m)*g*d*o,Math.sin(m)*g*d*o+v)),i.closePath()},l=i.createRadialGradient(0,0,o*.9,0,0,o*2.4);l.addColorStop(0,"rgba(240,250,255,.85)"),l.addColorStop(.35,"rgba(225,243,250,.32)"),l.addColorStop(1,"rgba(225,243,250,0)"),i.fillStyle=l,i.beginPath(),i.arc(0,0,o*2.45,0,7),i.fill();for(let d=0;d<17;d++){let v=(d+s(d+9)*.8)/17*6.2832,m=1,g=5+s(d+3)*5,u=1.45+s(d+70)*1.05;i.strokeStyle="rgba(248,253,255,.95)";let x=Math.cos(v)*o,y=Math.sin(v)*o;for(;m<u;){let M=m+.16+s(d*9+m*31)*.16;v+=(s(d*5+m*77)-.5)*.3;let b=Math.cos(v)*M*o,w=Math.sin(v)*M*o;if(i.lineWidth=Math.max(1,g*(1-(m-1)/(u-.95))),i.beginPath(),i.moveTo(x,y),i.lineTo(b,w),i.stroke(),s(d*3+m*13)<.4){let T=v+(s(d+m*9)-.5)*2.2;i.lineWidth*=.55,i.beginPath(),i.moveTo(b,w),i.lineTo(b+Math.cos(T)*o*.22,w+Math.sin(T)*o*.22),i.stroke()}x=b,y=w,m=M}}c(1.1),i.fillStyle="#f5fbfe",i.fill(),c(1.02),i.fillStyle="#cfeaf4",i.fill(),i.save(),c(.98),i.clip();let h=i.createLinearGradient(0,-o*1.15,0,o*.1);h.addColorStop(0,"#b9ecf5"),h.addColorStop(.45,"#4db9cd"),h.addColorStop(1,"#127a92"),i.fillStyle=h,i.fillRect(-t,-t,t*2,t*2),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let d=0;d<26;d++){let v=Math.PI+(d+s(d))/26*Math.PI,m=o*1.1;i.beginPath(),i.moveTo(Math.cos(v)*m,Math.sin(v)*m),i.lineTo(Math.cos(v)*m*.96,Math.sin(v)*m+o*.34),i.stroke()}c(.95,o*.24);let f=i.createRadialGradient(0,o*.35,0,0,o*.24,o*1.05);f.addColorStop(0,"#01161f"),f.addColorStop(.7,"#042a38"),f.addColorStop(1,"#0b4a5c"),i.fillStyle=f,i.fill(),i.lineWidth=7,i.strokeStyle="rgba(214,243,250,.75)",i.stroke(),i.lineWidth=2;for(let d=0;d<9;d++)i.strokeStyle=`rgba(150,215,230,${.12+.2*s(d+5)})`,i.beginPath(),i.ellipse((s(d)-.5)*o,o*(.05+s(d+20)*.7),o*(.1+s(d+2)*.22),o*.03,0,0,7),i.stroke();i.restore();let p=new Zn(e);return p.colorSpace=qe,p.anisotropy=8,Td[n]=new be({map:p,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3})}var Ag=[0,1,2].map(n=>{let t=new mi,e=5;for(let s=0;s<e;s++){let r=s/e*6.2832+n,o=.5*(.7+.5*Math.abs(Math.sin(s*3.7+n*2.1)));t[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o*.75)}return new er(t,{depth:.15,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(-Math.PI/2)});function Dd(n,t=1,e=13){let i=new jt,s=new Qt(new rn(5.2*n,5.2*n).rotateX(-Math.PI/2),Rd(t));s.position.y=.014,s.renderOrder=1,i.add(s),i.slabs=[],i.bits=[];for(let r=0;r<e;r++){let o=(r+Math.random()*.7)/e*6.2832,a=.55+Math.random()*.75,c=new Qt(Ag[r%3],Hh);c.castShadow=!0,Object.assign(c,{a:o,big:a,r:n*(1.1+Math.random()*.2),lean:.25+Math.random()*.55,late:Math.random()*.12}),c.rotation.order="YXZ",c.rotation.y=Math.PI/2-o,i.add(c),i.slabs.push(c)}for(let r=0;r<6;r++){let o=new Qt(Ag[r%3],Hh);Object.assign(o,{a:r*1.9,r:n*(.35+Math.random()*.4),k:(.3+Math.random()*.35)*n}),o.scale.setScalar(o.k),i.add(o),i.bits.push(o)}return i.set=(r,o,a)=>{i.visible=r>.01,s.rotation.y=Math.PI/2-Mt.az,s.scale.setScalar(Math.max(.01,r<1?r*(1.4-.4*r):1)),i.slabs.forEach(c=>{let l=Math.min(1,Math.max(0,(o-c.late)/.34)),h=Math.sin(l*Math.PI)*.7*c.big,f=c.big*n*.74*Math.min(1,l*3)*r;c.visible=f>.02,c.scale.set(f,f,f),c.position.set(Math.cos(c.a)*c.r*(.8+.2*l)*(.5+.5*r),.02+h,Math.sin(c.a)*c.r*(.8+.2*l)*(.5+.5*r)),c.rotation.x=-c.lean*(1+(1-l)*2.4)*r}),i.bits.forEach((c,l)=>{let h=c.a+a*.12*(l%2?1:-1),f=Math.max(.01,c.k*Math.min(1,Math.max(0,(o-.9)*2))*r);c.scale.setScalar(f),c.position.set(Math.cos(h)*c.r*r,-.05*n+.03*Math.sin(a*2.1+l*2),Math.sin(h)*c.r*r),c.rotation.set(.12*Math.sin(a*1.7+l),h*2,.12*Math.cos(a*1.4+l))})},i.set(0,0,0),i}function Wg(){let n=new jt,t=new Ht({color:"#8d99a6",roughness:.35,normalMap:vr,normalScale:new J(.25,.25)}),e=new Ht({color:"#0b0a0c",roughness:.12}),i=new Ht({color:"#e9edf0",roughness:.5}),s=new be({color:"#fff"}),r=(h,f,p,d,v,m=1,g=1,u=1,x=a)=>{let y=new Qt(h,f);return y.position.set(p,d,v),y.scale.set(m,g,u),y.castShadow=!0,x.add(y),y},o=new mt(1,28,22),a=new jt;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let h of[-1,1]){r(o,e,h*.2,.72,.36,.085,.1,.06),r(o,s,h*.2-.025,.76,.41,.026,.03,.02);for(let p=0;p<3;p++){let d=r(new It(.006,.003,.34,5),i,h*.32,.5+p*.035,.43);d.rotation.z=Math.PI/2+h*(.18-p*.16)}let f=r(o,t,h*.55,.02,.12,.1,.3,.18);f.rotation.z=h*.9}let c=Dd(.76,2,9),l=new Qt(new nr(Nh.sealR-.07,Nh.sealR,60).rotateX(-Math.PI/2),new be({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return l.position.y=.013,l.renderOrder=2,n.add(a,c,l),n.body=a,n.hole=c,n.warn=l,n.visible=!1,Wt.add(n),n}function Xg(n){n&&!ge&&(ge=Wg()),ge&&(Mi>0&&!n||(ge.visible=!!n,n&&(ge.position.set(n[0],0,n[1]),ge.at!==n[0]+","+n[1]&&(ge.at=n[0]+","+n[1],ge.t=0),ge.soon=n[2]===0,ge.warn.visible=!0,Mi=0)))}function qg(){if(!ge)return;ge.visible=!0,Mi=2.6,ge.warn.visible=!1;let{x:n,z:t}=ge.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;Be(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function ol(){Mi=0,ge&&(ge.visible=!1)}var Yg=0,$g={value:new L(0,0,0)},Ed=new it,tl=0,Oh=!1;function Ud(n,t){Yg=n,$g.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),eu.geometry.setDrawRange(0,n===2?Bd:n===1?420:240)}function al(n,t){let e=Math.hypot(n,t)||1;return wo*Qa(Tn.shape,n/e,t/e)}var P3=[new As([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new J(n,t)),40),new Zt(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new It(.17,.19,.05,28).translate(0,.435,0)],DS=[new Ht({color:"#d8203c",roughness:.42}),new Ht({color:"#f3f3ef",roughness:.5}),new Ht({color:"#f3f3ef",roughness:.5})];function US(n,t){for(let e=wd.length;e--;){let i=wd[e];i.t+=t;let s=i.t/.5;if(s>=1){Wt.remove(i),i.material.dispose(),wd.splice(e,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(Eg=Eg.filter(e=>(e.t+=t,e.t>e.life?(Wt.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),Tg=Tg.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return Wt.remove(e),bi(e.position.x,1.7,e.position.z,34,3.4,IS),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),TS.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+e.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let f=0;f<14;f++){let p=Math.random()*6.283;Be(e.position.x+Math.cos(p)*.45,.08,e.position.z+Math.sin(p)*.45,Math.cos(p)*2.4,.8+Math.random()*1.4,Math.sin(p)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+l*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-Mt.az+e.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),ge?.visible&&ge.hole.set(Mi>0?Math.min(1,Mi*1.6):Math.min(1,.2+(ge.t=(ge.t||0)+t)*3),ge.t||1,n),ge?.visible){if(Mi>0){Mi-=t;let e=Math.min(1,(2.6-Mi)*5)*Math.min(1,Math.max(0,Mi)*2.2);ge.body.position.y=-1.5+1.75*e,ge.body.rotation.y=Math.sin(n*5)*.5,Mi<=0&&(ge.visible=!1)}else ge.body.position.y=ge.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),ge.warn.material.opacity=ge.soon?.55+.4*Math.sin(n*11):.3;ge.body.rotation.y||=0}if(tl+=((Yg===2?1:0)-tl)*Math.min(1,t*1.2),tl>.02){let e=$e.position.length(),i=gr==="night";Ed.set(i?"#31506b":gr==="dusk"?"#cdbcc8":"#dfeaf1"),Oh=!0,Pe.fog.color.copy(Ed),Pe.fog.near=e-wo*.15+(1-tl)*60,Pe.fog.far=e+wo*.72+(1-tl)*160,Pe.background=Ed}else Oh&&(Oh=!1,Pe.fog.near=1e5,Pe.fog.far=2e5,Pe.background=el[gr]?.t||Pe.background);ES.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var To=1200,bo=new Float32Array(To*3).fill(-99),qh=new Float32Array(To*2),Nd=[],Cg=0;for(let n=0;n<To;n++)Nd.push([0,0,0,0,1]);var yr=new pe;yr.setAttribute("position",new xe(bo,3));yr.setAttribute("k",new xe(qh,2));var Zg=new Float32Array(To*3).fill(1);yr.setAttribute("c",new xe(Zg,3));var So={value:600},Fd=new no(yr,new yn({transparent:!0,depthWrite:!1,uniforms:{s:So},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));Fd.frustumCulled=!1;Fd.renderOrder=5;Pe.add(Fd);var NS=new it(.93,.97,1);function Be(n,t,e,i,s,r,o,a,c=Mt.dust||NS,l=7){let h=Cg=(Cg+1)%To;bo.set([n,t,e],h*3),Nd[h]=[i,s,r,a,a,l],c.toArray(Zg,h*3),qh[h*2]=o,qh[h*2+1]=.8}var Ui=()=>Math.random()-.5;var Rg=0,Jg=-99;function FS(n,t){Jg=je.t.value,je.rip.value[Rg=(Rg+1)%4].set(n,t,je.t.value,0)}function Mr(n,t){FS(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;Be(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var Bd=1100,Kg=new Float32Array(Bd*3);for(let n=0;n<Bd;n++)Kg.set([Ui()*34,Math.random()*14,Ui()*34],n*3);var zd=new pe;zd.setAttribute("position",new xe(Kg,3));var eu=new no(zd,new yn({transparent:!0,depthWrite:!1,uniforms:{t:je.t,s:So,w:$g},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));eu.frustumCulled=!1;zd.setDrawRange(0,240);eu.renderOrder=6;Pe.add(eu);var os={t:0,b:0,r:0},Ig=new L,Pg=new L,Mt={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},me={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},On=0,En=0,sl=1,Yh={fps:60,scale:1},BS=devicePixelRatio||1,Od=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],rl=Od.length-1,Ni=1,kd="auto",pr=.016,mr=0,$h=0,kh=0,jg=0,Gh=!1,zS=0;function Zh(n){Ni=Math.max(0,Math.min(rl,n));let t=Od[Ni];sl=Math.min(BS,t.pr),dr.mirror=!!t.mir,un.shadow.mapSize.x!==t.sh&&(un.shadow.mapSize.set(t.sh,t.sh),un.shadow.map?.dispose(),un.shadow.map=null),Yh.level=Ni}function Qg(n,t){kd=n,Gh=!1,jg=kh=mr=0,pr=.016,$h=1,Zh(n==="sharp"?0:n==="smooth"?rl-1:t!==void 0?Math.max(xr?1:0,t-1):xr?1:0)}async function OS(){if(kd!=="auto")return;let n=Ze.getContext(),t=new Uint8Array(4),e=()=>{let i=performance.now();return nu(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,t),performance.now()-i};for(;;){e();let i=[e(),e(),e(),e()].sort((r,o)=>r-o),s=i[1];if(Yh.ms=s,s<10.5||Ni===rl)break;Zh(s>60?rl:Ni+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}Yh.onLevel?.(Ni),pr=.016,mr=0,$h=0}function kS(n){if(!(kd!=="auto"||n>.24||Gh||!n)&&(pr+=(n-pr)*.08,!(($h+=n)<.8)&&(mr=pr>.0188?mr+n:Math.max(0,mr-n*2),!(mr<.6)))){if(mr=0,$h=-.4,kh&&pr>kh*.93&&++jg>1){Zh(xr?1:0),Gh=!0;return}kh=pr,Ni<rl?(Zh(Ni+1),Yh.onLevel?.(Ni)):Gh=!0}}function t1(){let n=innerWidth,t=innerHeight;n===On&&t===En&&Ze.getPixelRatio()===sl||(On=n,En=t,Ze.setPixelRatio(sl),Ze.setSize(n,t,!1),$e.aspect=n/t)}var _o=new dn(60,1,.3,260);function GS(n){let[t,e,i,s]=n.r,r=En-e-s;_o.position.set(...n.p),_o.lookAt(...n.l),_o.aspect=i/s,_o.updateProjectionMatrix();let o=So.value;So.value=s*sl/(2*Math.tan(_o.fov*Math.PI/360)),Ze.setScissorTest(!0),Ze.setScissor(t,r,i,s),Ze.setViewport(t,r,i,s),Ze.info.render.frame++,Ze.render(Pe,_o),Ze.setScissorTest(!1),Ze.setViewport(0,0,On,En),So.value=o}function nu(n,t){t1(),je.t.value=n;let e=On/En,i=Mt.mode==="lobby",s=Mt.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=Mt.mode==="replay"||Mt.mode==="dress",c=Mt.mode==="replay"?{p:.34,fov:e<1?58:40}:Mt.mode==="dress"?{p:.16,fov:e<1?50:36}:Mt.mode==="cards"?{p:e<1?.92:.8,fov:e<1?46:38}:s?{p:.315,fov:e<1?56:42}:Mt.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};Mt.intro=Math.min(1,Mt.intro+t/2);let l=1-Math.exp(-t*(Mt.mode==="replay"?7:2.6*Math.min(1,.3+Mt.intro*1.6)));me.p+=(c.p-me.p)*l,me.fov+=(c.fov-me.fov)*l;for(let v in os)os[v]+=((Mt.pad?Mt.pad[v]:0)-os[v])*Math.min(1,t*5);let h=Math.tan(me.fov*Math.PI/360),f=Math.max(wo,4.2)*(Tn.shape==="square"?1.08:1.06)+.5,p=Mt.mode==="cards"?Math.max(4.05/(h*e),4.6/h)*1.02:Mt.mode==="replay"?e<1?8.5:7:Mt.mode==="dress"?4.6:s?i?Math.max(5.7/(2*h*e)+4.1,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(f*On/(On-os.r)/(h*e),f*Math.sin(me.p)*(Mt.pad?1.2*En/Math.max(120,En-os.t-os.b):1.42)/h)+f*.1;me.d+=(p-me.d)*l;let d=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):Mt.az;{let v=((d-me.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;me.az+=v*l}me.ty+=((Mt.mode==="dress"?e<1?.75-(Mt.dressUp||.5)*2.35:.6:a?.4:s?i?e<1?-1.15-(Mt.lift||0)*.0062-Math.max(0,780-innerHeight)*.0062:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-me.ty)*l,me.tx+=((a&&Mt.focus?Mt.focus[0]:0)-me.tx)*l,me.tz+=((a&&Mt.focus?Mt.focus[1]:0)-me.tz)*l,Mt.shake*=Math.exp(-t*7),Mt.punch=Math.max(0,(Mt.punch||0)*Math.exp(-t*9)-t*.01),$e.fov=me.fov*(1-Mt.punch),Mt.mode==="race"?$e.view?.enabled&&$e.clearViewOffset():s&&r?$e.setViewOffset(On,En,On*.2,0,On,En):Mt.mode==="cards"?$e.setViewOffset(On,En,0,En*(e<1?.075:.1),On,En):Mt.pad?$e.setViewOffset(On,En,os.r/2,(os.b-os.t)/2,On,En):$e.view?.enabled&&$e.clearViewOffset(),$e.position.set(me.tx+Math.cos(me.az)*Math.cos(me.p)*me.d+Ui()*Mt.shake,Math.sin(me.p)*me.d+Ui()*Mt.shake,me.tz+Math.sin(me.az)*Math.cos(me.p)*me.d);{let v=Mt.track;v?($e.position.lerp(Ig.set(...v.p),v.w),Pg.set(me.tx,me.ty,me.tz).lerp(Ig.set(...v.l),v.w),$e.lookAt(Pg),$e.fov=Mt.mode==="race"?Mt.fovR||60:v.fov?me.fov+(v.fov-me.fov)*v.w:me.fov+9*v.w,v.roll&&$e.rotateZ(v.roll*v.w)):$e.lookAt(me.tx,me.ty,me.tz)}if($e.updateProjectionMatrix(),nl&&(Wt.position.set(0,Mt.tilt?.[2]||0,0),Wt.rotation.set(Mt.tilt?.[0]||0,0,Mt.tilt?.[1]||0),Mt.sunAt)){let[v,m,g]=Mt.sunAt;un.target.position.set(v,m,g),un.position.set(...Lg[gr].sun).normalize().multiplyScalar(36).add(un.target.position)}So.value=En*sl/(2*(nl?Math.tan($e.fov*Math.PI/360):h));for(let v=0;v<To;v++){let m=Nd[v];if(m[3]<=0)continue;let g=t*(Mt.slow??1);m[3]-=g,m[1]-=(m[5]||7)*g;let u=v*3;bo[u]+=m[0]*g,bo[u+1]+=m[1]*g,bo[u+2]+=m[2]*g,qh[v*2+1]=Math.max(0,m[3]/m[4])*.85,m[3]<=0&&(bo[u+1]=-99)}yr.attributes.position.needsUpdate=yr.attributes.k.needsUpdate=yr.attributes.c.needsUpdate=!0,Cd=Cd.filter(v=>{v.t+=t;let m=Math.max(0,v.t);if(m>3.4)return Bg(v.g),!1;let g=m*v.s;return v.g.position.set(v.dx*g*.9,-.02*m-Math.max(0,m-.5)**2*.22,v.dz*g*.9),v.g.rotation.set(v.rx*.12*m,0,v.rz*.12*m),!0});for(let v=0;v<2;v++)Mt.dv+=(-Mt.dip*70-Mt.dv*7)*t/2,Mt.dip+=Mt.dv*t/2;nl||(Wt.position.y=Math.sin(n*.7)*.022+Math.max(-.16,Mt.dip)),nl||Wt.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),Ad&&++mS%3===0&&(Jh.needsUpdate=!0,Ad=!1),US(n,t),Ls&&(Wh.opacity=.42+.16*Math.sin(n*3)),je.on.value=n-Jg<4?1:0,dr.near=s||a,bd(),Ze.shadowMap.needsUpdate=++zS%Od[Ni].ev===0,Ze.info.render.frame++,Ze.render(Pe,$e),Mt.pip&&GS(Mt.pip),kS(t)}var L3=new Ga,D3=new Yn(new L(0,1,0),0),U3=new L;Dg.addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),400)});var nl=null,N3=new it;async function e1(n=[],t=()=>{}){let e=()=>new Promise(a=>setTimeout(a,12));await jh;let i=0;for(let a of Uh)Ze.initTexture(a),t(++i/Uh.length*.5),await e();let s=new jt,r=new Ye(.01,.01,.01);s.position.y=-30;for(let a of[CS,RS,LS,new be({transparent:!0,depthWrite:!1,toneMapped:!1,side:Me}),Og,Wh,Hh,Rd(1),Rd(2),...DS,...n]){let c=new Qt(r,a),l=new Ts(r,a,1);c.castShadow=l.castShadow=!a.transparent,s.add(c,l)}s.add(new ws(AS),new ws(new ts({map:Gg,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new Qt(r,new be({side:Me,transparent:!0,depthWrite:!1,toneMapped:!1})),new Qt(r,new be({transparent:!0,depthWrite:!1,toneMapped:!1}))),Pe.add(s),VS(),ge.visible=!0;let o=Mt.mode;t1();for(let a of["aim",o])Mt.mode=a,dr.near=a!=="aim",bd();t(.55);try{await Promise.race([Ze.compileAsync(Pe,$e),new Promise(a=>setTimeout(a,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])Mt.mode=a,nu(performance.now()/1e3,0),t(a==="aim"?.9:1),await e();Pe.remove(s),ge.visible=!1,Mt.mode=o,Mt.shake=0,await OS()}function VS(){ge||(ge=Wg()),ge.visible=!1}var Tt=Math.PI,Eo=(n,t,e)=>new L(n,t,e),jn=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e));function Ee(n,t){let e=n.attributes.position,i=Eo(0,0,0);for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),t(i),e.setXYZ(s,i.x,i.y,i.z);return n.computeVertexNormals(),n}function Ao(n){let t=[],e=new it,i=(a,c,l=0,h=0,f=0)=>{a.index||a.setIndex([...Array(a.attributes.position.count).keys()]),a.translate(l,h,f);let p=a.attributes.position,d=new Float32Array(p.count*3);for(let v=0;v<p.count;v++)typeof c=="function"?c(e,p.getX(v),p.getY(v),p.getZ(v)):e.set(c),e.toArray(d,v*3);a.setAttribute("color",new xe(d,3));for(let v in a.attributes)["position","normal","uv","color"].includes(v)||a.deleteAttribute(v);t.push(a)},s=new it(Li[n]),r=new it("#f4f1ea"),o=(a,c)=>s.clone().lerp(new it(a),c);return{parts:t,add:i,M:s,W:r,mix:o,deep:o("#05070c",.45),light:o("#ffffff",.4),gold:"#d9a336",ball:(a,c=20,l=14)=>new mt(a,c,l),dome:(a,c,l=32,h=18)=>new mt(a,l,h,0,2*Tt,0,Tt/2).scale(1,c,1),tor:(a,c,l=40)=>new Zt(a,c,12,l).rotateX(Tt/2),tube:(a,c,l=c,h=24,f=9)=>{let p=new Es(a.map(m=>Eo(...m))),d=new Fa(p,h,1,f),v=d.attributes.position;for(let m=0;m<=h;m++){let g=p.getPointAt(m/h),u=c+(l-c)*(m/h);for(let x=0;x<=f;x++){let y=m*(f+1)+x;v.setXYZ(y,g.x+(v.getX(y)-g.x)*u,g.y+(v.getY(y)-g.y)*u,g.z+(v.getZ(y)-g.z)*u)}}return d},fuzz:(a,c=1,l=1,h=1)=>Ee(new mt(a,26,20),f=>{let p=f.x/a,d=f.y/a,v=f.z/a,m=1+.07*Math.sin(p*13+1)*Math.sin(d*14)*Math.sin(v*12+2)+.05*Math.sin(p*25+v*21+d*17);f.set(f.x*m*c,f.y*m*l,f.z*m*h)}),done:()=>nn(t)}}var n1=["cone","trapper","frog","freeze","pan","igloo","antlers","octo","knight","space"],i1=["trapper","frog"];function s1(n,t){let{add:e,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,dome:h,tor:f,tube:p,fuzz:d,done:v}=Ao(t),m=.03;if(n==="cone"&&(e(new vn(.42,.034,.42,3,.015),r("#14161a",.75),0,.29,m),e(new It(.028,.165,.44,34,40),(u,x,y)=>u.copy(y>.42&&y<.5||y>.58&&y<.63?s:i),0,.52,m),e(f(.026,.008,24),o,0,.74,m)),n==="trapper"){let u=r("#5a3a22",.35);e(h(.205,.92),u,0,.245,m),e(Ee(d(.1,1.9,.62,.42),x=>{let y=x.x/.205,M=.2+x.z;x.x=Math.sin(y)*M,x.z=Math.cos(y)*M}),s,0,.292,m);for(let x of[-1,1])e(d(.1,.42,1.55,.95),s,x*.206,.14,m-.035),e(l(.09).scale(.4,1.5,.85),u,x*.226,.16,m-.035),e(p([[x*.225,.02,m-.03],[x*.235,-.06,m],[x*.21,-.13,m+.02]],.008),u);e(d(.1,1.7,1,.5),s,0,.2,m-.175)}if(n==="frog"){e(h(.212,.98),i,0,.235,m),e(f(.203,.024),o,0,.24,m);for(let x of[-1,1])e(l(.07),i,x*.105,.43,m+.055),e(l(.053),s,x*.112,.442,m+.09),e(l(.03),"#101317",x*.115,.446,m+.121),e(l(.011),"#ffffff",x*.108,.46,m+.146),e(l(.026).scale(1,.65,.5),"#ff8fa3",x*.135,.312,m+.152);let u=[];for(let x=0;x<=8;x++){let y=-.55+x/8*1.1,M=.335+.03*(y/.55)**2,b=.212*Math.sqrt(1-((M-.235)/.208)**2)+.004;u.push([Math.sin(y)*b,M,m+Math.cos(y)*b])}e(p(u,.009),"#12241a")}if(n==="freeze"){e(Ee(new mt(.215,48,26,0,2*Tt,0,Tt*.55),x=>{let y=Math.atan2(x.z,x.x),M=Math.max(0,.1-x.y)/.1;x.y-=M*(.03*Math.sin(y*5)+.018*Math.sin(y*9+1));let b=1+.02*Math.sin(x.y*40+y*3);x.x*=b,x.z*=b}),(x,y,M)=>x.copy(i).lerp(s,.25),0,.265,m),e(f(.142,.017),"#b8792f",0,.475,m),e(Ee(new Se(.15,.4,72,46),x=>{}),(x,y,M,b)=>{let w=Math.atan2(b-m,y)/(2*Tt),T=Math.abs(((w*12+M*11)%1+1)%1-.5),A=Math.abs(((w*12-M*11)%1+1)%1-.5);x.set("#e0a65a").lerp(new it("#9c5f22"),Math.max(jn(.38,.47,T),jn(.38,.47,A)))},0,.675,m);let u=["#ffd23f","#ff5fa2","#4fd1ff","#ffffff","#7be05a"];for(let x=0;x<26;x++){let y=x*2.4,M=.05+x*7%26/26*.1,b=Math.sqrt(.215**2-M*M)+.003;Math.sin(y)>.2&&M<.07||e(new Sn(.0065,.022,3,6).rotateZ(x),u[x%5],Math.cos(y)*b,.265+M,m+Math.sin(y)*b)}}if(n==="pan"){let u=r("#1b1e23",.55);e(new It(.25,.215,.022,44),u,0,.335,m),e(new It(.275,.245,.06,44,1,!0),i,0,.362,m),e(f(.275,.011,48),i,0,.392,m),e(new It(.268,.238,.056,44,1,!0).scale(-1,1,1),u,0,.363,m),e(new vn(.055,.028,.34,3,.013).rotateX(.16),u,0,.405,m-.405),e(Ee(new mt(.2,60,16),x=>{let y=Math.atan2(x.z,x.x),M=1+.1*Math.sin(y*3+.6)+.06*Math.sin(y*5+2);x.set(x.x*M,x.y*.13,x.z*M)}),"#fffdf6",0,.368,m),e(l(.082,28,18).scale(1,.72,1),"#ffb515",.015,.393,m+.015),e(l(.017).scale(1.4,.5,1),"#fff3c4",-.012,.442,m+.045);for(let x=0;x<9;x++)e(l(.0055,6,5),"#2a2420",Math.cos(x*2.4)*(.1+.008*x),.392,m+Math.sin(x*2.4)*(.1+.006*x))}if(n==="igloo"){let u=new it("#86b4cf"),x=new it("#f2f9fd");e(h(.225,1.02,150,60),(y,M,b,w)=>{let T=(b-.265)/.23,A=T*4.6,_=Math.atan2(w-m,M)/(2*Tt)+.5,S=[15,14,12,9,5][Math.min(4,Math.floor(A))],I=_*S+Math.floor(A)%2*.5,U=Math.min(Math.abs(A-Math.round(A))*1,Math.abs(I-Math.round(I))*1);y.copy(x).lerp(u,1-jn(.03,.1,U))},0,.265,m),e(new It(.088,.088,.12,28,1,!1,-Tt/2,Tt).rotateX(-Tt/2).scale(1,1.15,1),x,0,.27,m+.22),e(new Zt(.082,.017,10,26,Tt).scale(1,1.15,1),u,0,.27,m+.28),e(new Qs(.068,24,0,Tt).scale(1,1.15,1),"#0d2334",0,.272,m+.2825),e(new It(.007,.007,.2,8),"#7b5a3a",0,.58,m),e(Ee(new Ye(.16,.095,.007,12,4,1),y=>{y.z+=.014*Math.sin((y.x+.08)*40),y.y*=1-.25*(y.x+.08)/.16}),i,.085,.63,m)}if(n==="antlers"){e(new Zt(.2,.02,10,40,Tt).scale(1,1,1.6),i,0,.2,m);let u=["#ff4b4b","#ffd23f","#4fd1ff","#6fe07a"],x=0;for(let y of[-1,1]){let M=[[y*.1,.345,m],[y*.2,.52,m-.02],[y*.33,.62,m],[y*.38,.78,m+.03]];e(p(M,.026,.012,26),"#8a5b34"),e(p([[y*.185,.5,m-.015],[y*.16,.6,m+.01],[y*.17,.68,m+.03]],.019,.009,14),"#8a5b34"),e(p([[y*.32,.615,m],[y*.41,.63,m+.02],[y*.47,.69,m+.03]],.017,.009,14),"#8a5b34"),e(p([[y*.355,.69,m+.01],[y*.3,.75,m+.02],[y*.285,.81,m+.03]],.014,.008,12),"#8a5b34"),e(l(.035).scale(1,.6,1),i,y*.103,.375,m);let b=new Es(M.map(T=>Eo(...T))),w=[];for(let T=0;T<=40;T++){let A=b.getPointAt(T/40),_=T*.75,S=.028-T*3e-4;w.push([A.x+Math.cos(_)*S,A.y+Math.sin(_)*S*.5,A.z+Math.sin(_)*S]),T%7===3&&e(l(.0205,12,10).scale(1,1.3,1),u[x++%4],A.x+Math.cos(_)*.03,A.y-.012,A.z+.036)}e(p(w,.0045,.0045,110,5),"#1d5a35")}}if(n==="octo"){e(Ee(l(.165,34,26),u=>{u.y*=u.y>0?1.18:.8;let x=1-.12*jn(.02,-.12,u.y);u.x*=x,u.z*=x}),(u,x,y,M)=>u.copy(i).lerp(a,.5*jn(.5,.62,y)),0,.46,m);for(let u=0;u<8;u++){let x=(u+.5)/8*2*Tt,y=Math.cos(x),M=Math.sin(x),b=M>.3?.07:0,w=u%2?.25:-.25,T=(A,_,S=0)=>[Math.cos(x+S)*A,_,m+Math.sin(x+S)*A];e(p([T(.07,.38),T(.17,.365),T(.225,.29+b*.7),T(.262,.215+b,w*.5),T(.315,.2+b,w),T(.335,.25+b,w*1.3),T(.3,.268+b,w*1.4)],.042,.013,30,10),i);for(let A=0;A<4;A++)e(l(.013-A*.0015,8,6),a,...T(.235+A*.026,.245+b-A*.012+(A>2?.012:0),w*A*.25))}for(let u of[-1,1])e(l(.044),s,u*.064,.46,m+.128),e(l(.023),"#101317",u*.066,.457,m+.156),e(l(.008,8,6),"#ffffff",u*.06,.468,m+.176);e(new Zt(.017,.007,8,18),o,0,.405,m+.143)}if(n==="knight"){let u=r("#a9b2bb",.82),x=r("#3c444c",.8);e(h(.222,1.02,40,22),u,0,.235,m),e(f(.219,.017),c,0,.24,m),e(Ee(new mt(.226,26,14,Tt*.72,Tt*1.56-Tt*0,Tt*.5,Tt*.26),M=>{}).rotateY(Tt*0),u,0,.245,m);let y=new mt(.238,40,14,Tt*.12,Tt*.76,Tt*.36,Tt*.2);y.rotateX(-.72),e(y,x,0,.255,m);for(let M=-3;M<=3;M++){let b=M*.2;e(new Sn(.006,.035,3,6).rotateX(-.95),"#0d1013",Math.sin(b)*.232,.41-Math.abs(M)*.006,m+Math.cos(b)*.182)}for(let M of[-1,1])e(new It(.027,.027,.025,18).rotateZ(Tt/2),c,M*.226,.27,m+.01);for(let M=0;M<11;M++){let b=M/10,w=1.35+b*2.1,T=.17+.05*Math.sin(b*Tt);e(d(.066*(1-.45*b),.62,1,1),M%2?i:r("#fff",.14),0,.42+Math.sin(w)*T-.02*b,m-.1+Math.cos(w)*T*1.35)}e(new It(.018,.026,.06,12),c,0,.475,m-.04)}if(n==="space"){e(f(.232,.036,48).scale(1,.9,1),i,0,0,.03),e(f(.24,.016,48),"#dfe5ea",0,.035,.03);for(let u=0;u<8;u++)e(l(.013,8,6),"#8b949c",Math.cos(u*.785+.4)*.268,0,.03+Math.sin(u*.785+.4)*.268);for(let u of[-1,1])e(new It(.055,.062,.05,24).rotateZ(Tt/2),i,u*.34,.2,.05),e(new It(.034,.034,.02,20).rotateZ(Tt/2),"#dfe5ea",u*.37,.2,.05);e(p([[.37,.22,.05],[.395,.36,.04],[.4,.5,.03]],.007),"#8b949c"),e(l(.026),"#ff4b3a",.4,.515,.03)}let g=v();return n==="pan"&&g.translate(0,-.34,-0).rotateX(.5).translate(0,.405,0),n!=="space"&&g.translate(0,-.24,0).rotateX(-.13).translate(0,.24+({cone:.045,trapper:.045,frog:.045,freeze:.02,pan:.03,igloo:.02,antlers:0,octo:0,knight:.035}[n]||0),-.008),g}var r1=()=>new mt(.335,40,28).scale(1,.98,1.02).translate(0,.21,.055),o1=["tache","carrot","goggles","monocle"];function a1(n,t){let{add:e,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,tor:h,tube:f,done:p}=Ao(t);if(n==="tache"){let d=r("#1d120b",.72);for(let v of[-1,1])for(let m=0;m<5;m++){let g=(m-2)*.011;e(f([[v*.008,.098+g*.7,.236],[v*.07,.088+g,.25],[v*.135,.066+g*.7,.222],[v*.19,.085+g*.3,.18],[v*.2,.128,.17],[v*.172,.14,.186]],.0185,.0055,26,8),d)}}if(n==="carrot"&&e(Ee(new Se(.056,.4,26,40).rotateX(Tt/2),d=>{let v=(d.z+.2)/.4,m=1+.05*Math.sin(v*60)*(1-v);d.x*=m,d.y=d.y*m+.035*v*v,d.x+=.012*Math.sin(v*4)}),(d,v,m,g)=>d.set("#ff7f1e").lerp(new it("#c94f08"),Math.max(0,Math.sin((g-.17)*150))**8*.7),0,.142,.385),n==="goggles"){e(((m,g)=>Ee(m,u=>{let x=1+g*(1-(u.y/.065)**2);u.x*=x,u.z*=x}))(((m,g,u)=>new It(m,m,g,40,6,!0,-u,2*u))(.232,.118,1.2),.05),(m,g,u,x)=>m.set("#ff6a2b").lerp(new it("#7a3bff"),jn(.15,.26,u)).lerp(new it("#ffd36b"),.65*jn(.03,0,Math.abs(g+.09-(u-.2)*.8))),0,.205,.03);for(let m of[-.062,.062])e(new Zt(.236,.016,10,44,2.44).rotateX(Tt/2).rotateY(-(Tt/2-1.22)-0),i,0,.205+m,.03);for(let m of[-1,1])e(new Sn(.018,.11,4,10),i,m*.222,.205,.03+.085);e(new It(.221,.221,.06,40,1,!0,1.15,2*Tt-2.3),o,0,.205,.03),e(new It(.2225,.2225,.016,40,1,!0,1.15,2*Tt-2.3),s,0,.205,.03)}if(n==="monocle"){let v=u=>u.rotateY(.68).translate(.13,.19,.192);e(v(new Zt(.068,.012,12,40)),c),e(v(new Zt(.058,.004,8,40).translate(0,0,.004)),i),e(l(.014),c,.185,.137,.15);let m=[];for(let u=0;u<=12;u++){let x=u/12;m.push([.185+.035*Math.sin(x*Tt),.137-.2*x-.07*Math.sin(x*Tt),.155+.02*x])}let g=new Es(m.map(u=>Eo(...u)));for(let u=0;u<30;u++){let x=g.getPointAt(u/29);e(new Zt(.0095,.0035,6,10).rotateY(u%2?1.57:0),c,x.x,x.y,x.z)}}return p()}var l1=["bowtie","medal","lei"];function c1(n,t,e){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,tor:f,tube:p,done:d}=Ao(t);if(n==="bowtie"){i(f(.222,.04,44).scale(1,1.25,1),r,0,1.03,0);let v=e(.99)+.045;for(let m of[-1,1])i(Ee(h(.1,26,18),g=>{let u=m*g.x/.1,x=.42+.58*jn(-1,.75,u);g.x*=1.05,g.y*=.95*x,g.z*=.4*x,g.z+=.008*Math.sin(g.y*95)*jn(.6,-.6,u)}),(g,u,x)=>g.copy(Math.hypot((u*24%1+1)%1-.5,(x*24%1+1)%1-.5)<.24?r:s),m*.105,1,v);i(h(.038).scale(.9,1.1,.8),a,0,1,v+.018)}if(n==="medal"){i(f(.222,.034,44).scale(1,1.35,1),s,0,1.035,0);for(let x of[-1,1]){let y=new Ye(.058,1,.012,2,14,1);i(Ee(y,M=>{let b=.5-M.y,w=1.04-b*(1.04-.7),T=M.x;M.set(x*.17*(1-b)+T,w,e(w)*Math.cos(Math.min(1,.2*(1-b)/.3))+.02+M.z-.03*(1-b))}),(M,b,w)=>{let T=Math.abs(b-x*.17*(1-(1.04-w)/.3400000000000001));M.copy(T<.013?r:s)})}let m=e(.62)+.035,g=-.05;((x,y,M,b)=>i(new It(x,x,y,44).rotateX(Tt/2+g),M,0,.62,m+b))(.115,.03,l,0),i(new Zt(.108,.014,10,44).rotateX(g),"#f0c35a",0,.62,m+.014),i(h(.055,22,14).scale(1.05,.62,.32),"#fff0b8",-.015,.62,m+.02),i(new Se(.036,.05,4).rotateZ(Tt/2).scale(1,1,.35),"#fff0b8",.052,.62,m+.02),i(h(.007,8,6),"#6b4708",-.045,.628,m+.036),i(f(.02,.007,18).rotateX(Tt/2),l,0,.742,m-.005)}if(n==="lei"){let v=[s,r,c,o("#ffd23f",.75)],m=15;for(let g=0;g<2;g++)for(let u=0;u<m;u++){let x=(u+g*.5)/m*2*Tt,y=.235+g*.035,M=.055*Math.max(0,Math.sin(x))+g*.055,b=v[(u+g*2)%4],w=[],T=Math.cos(x)*y,A=Math.sin(x)*y,_=new ui().setFromUnitVectors(Eo(0,0,1),Eo(Math.cos(x),.3-g*.45,Math.sin(x)).normalize());for(let S=0;S<5;S++){let I=S/5*2*Tt+u,U=h(.031,10,8).scale(1,.72,.4).translate(.03,0,0).rotateZ(I).applyQuaternion(_);i(U,b,T,1.065-M,A)}i(h(.014,8,6).translate(0,0,.012).applyQuaternion(_),"#ffc531",T,1.065-M,A)}}return d()}var h1=["stripe","dots","check","zig","candy","race","fair","leo"],u1=["stripe","check","zig","fair","leo"];function f1(n,t,e,i){let{add:s,M:r,W:o,mix:a,deep:c,light:l,ball:h,tor:f,tube:p,fuzz:d,done:v}=Ao(t),m=(u,x,y,M,b,w,T={})=>{let A=Ee(new Ye(1,1,1,8,40,1),_=>{let S=.5-_.y,I=y+(M-y)*S,U=_.x*b*(1+(T.flare||0)*S),F=u+(x-u)*S+U,V=i(I);_.set(F,I,e(I)-V+Math.sqrt(Math.max(.001,V*V-F*F))+.03+_.z*(T.thick||.034)+(T.off||0)+.006*Math.sin(S*11+F*9))});s(A,w)},g=(u,x,y,M,b,w=.085)=>{for(let T=0;T<M;T++){let A=u+((T+.5)/M-.5)*y,_=i(x);s(new It(.0085,.011,w,6),b,A,x-w/2+.008,e(x)-_+Math.sqrt(Math.max(.001,_*_-A*A))+.03)}};if(n==="stripe"){let u=(x,y)=>Math.floor((x-.02)/.105)%2?o:r;s(Ee(new Zt(.215,.05,14,72).rotateX(Tt/2),x=>{x.y=x.y*1.7-.03*Math.max(0,x.z/.2)}),(x,y,M,b)=>x.copy(Math.sin(Math.atan2(b,y)*7)>0?r:o),0,1.045,0);for(let x of[-1,1]){let y=x>0?.42:.36;m(x*.125,x*.15,1.05,y,.165,(M,b,w)=>M.copy(u(w)),{thick:.036}),g(x*.15,y,.16,8,o)}}if(n==="dots"){let u=(y,M,b)=>{let w=b/.066,T=M/.076+(Math.floor(w)&1)*.5;y.copy(Math.hypot(T-Math.floor(T)-.5,(w-Math.floor(w)-.5)*.87)<.27?o:r)};s(Ee(new Zt(.222,.036,14,60).rotateX(Tt/2),y=>{let M=Math.atan2(y.z,y.x);y.y=y.y*1.5+.007*Math.sin(M*9)}),r,0,1.035,0);let x=Ee(new rn(2,1,60,56),y=>{let M=.5-y.y,b=1.045-.4*M-.035*(1-M)*(1-y.x*y.x),w=y.x*1.25*Math.pow(1-M,.8),T=Math.max(.24,i(b));y.set(Math.sin(w)*T,b,e(b)-i(b)+Math.cos(w)*T+.034+.011*Math.sin(w*9)*(1-M)+.02*M)});s(x,u),s(Ee(x.clone(),y=>{y.z-=.012}).scale(1,1,1),c),s(h(.045).scale(1.1,.9,.8),r,0,1.03,-.25);for(let y of[-1,1])s(Ee(new Se(.06,.2,14,6),M=>{M.z*=.3}).rotateZ(y*.75),r,y*.075,.95,-.29)}if(n==="check"){let u=a("#0a0c12",.62),x=a("#f7f0df",.72),y=b=>(w,T,A,_)=>{let S=(Math.atan2(_,T)/(2*Tt)*13+20)%1,I=(A*9.5+20)%1,U=S<.42?1:0,F=I<.42?1:0;w.copy(U&&F?u:U||F?a("#0a0c12",.3):r),(Math.abs(S-.71)<.045||Math.abs(I-.71)<.05)&&w.copy(x)},M=(b,w,T,A,_)=>s(Ee(new Zt(b,w,26,150).rotateX(Tt/2),S=>{let I=Math.atan2(S.z,S.x),U=1+.035*Math.sin(I*5+A*40)+.02*Math.sin(I*11);S.x*=U,S.z*=U,S.y=S.y*1.12+A*S.x-_*Math.max(0,Math.sin(I))}),y(b),0,T,.012);M(.222,.068,1.095,.1,0),M(.272,.076,1,-.09,.05)}if(n==="zig"){let u=A=>.83-.25*Math.pow(Math.abs(Math.sin(A)),2.2),x=(A,_)=>{let I=1.075+(u(A)-1.075)*_,U=Math.max(.205+.03*_,i(I)*1.02+.05+.012*Math.sin(A*11)*_);return[Math.cos(A)*U,I,Math.sin(A)*U+(Math.sin(A)>0?e(I)-i(I):0)*Math.abs(Math.sin(A))]},b=new rn(1,1,132,40),w=[];Ee(b,A=>{let _=-(A.x+.5)*2*Tt,S=.5-A.y,I=x(_,S);w.push([_,S]),A.set(...I)});let T=0;s(b,A=>{let[_,S]=w[T++],I=S*5.2+.42*Math.abs((_/(2*Tt)*18%1+1)%1-.5)*2;A.copy([r,o,r,c,r,o,l][Math.floor(I+.2)%7])}),s(f(.21,.034).scale(1,1.3,1),c,0,1.075,0);for(let A=0;A<76;A++){let _=A/76*2*Tt,S=x(_,1);s(new It(.007,.0095,.062,5),A%2?o:r,S[0],S[1]-.026,S[2])}}if(n==="candy"){let x=y=>{let M=[];for(let b=0;b<=160;b++){let w=b/160*2*Tt,T=w*7+y*Tt,A=.232+.031*Math.cos(T);M.push([Math.cos(w)*A,1.04+.036*Math.sin(T)-.045*Math.max(0,Math.sin(w)),Math.sin(w)*A])}return M};s(p(x(0),.039,.039,220,10),r),s(p(x(1),.039,.039,220,10),"#fbf8f1");for(let y of[-1,1]){let b=e(.74)+.045,w=[],T=y*.085;w.push([T+y*.012,.56,b+.012],[T,.7,b],[T,.82,b-.02]);for(let I=1;I<=7;I++){let U=I/7*Tt;w.push([T+y*.062*(1-Math.cos(U)),.83+.07*Math.sin(U)-(I===7?.02:0),b-.028])}let A=p(w,.029,.029,90,12),_=[];for(let I=0;I<=90;I++)for(let U=0;U<=12;U++)_.push((I/90*8+U/12)%1<.5?1:0);let S=0;s(A,I=>I.set(_[S++]?r:"#fbf8f1"));for(let[I,U]of[[w[0],0],[w[w.length-1],1]])s(h(.029,12,10),U?r:"#fbf8f1",...I);s(p([[T+y*.03,1,e(.98)+.03],[T+y*.05,.95,b-.02],[T+y*.06,.905,b-.03]],.008),c)}}if(n==="race"){s(Ee(new Zt(.218,.05,16,72).rotateX(Tt/2),u=>{let x=Math.atan2(u.z,u.x);u.y=u.y*1.25+.008*Math.sin(x*8)}),(u,x,y,M)=>u.copy(Math.abs(y-1.04)<.017?o:r),0,1.04,0),s(h(.066).scale(.85,1,1),c,.2,1.03,-.13);for(let[u,x,y,M]of[[.62,.1,.5,0],[.48,-.1,.66,2]]){let b=[],w=Ee(new Ye(1,1,1,60,24,1),A=>{let _=A.x+.5,S=A.y,I=.125+.085*_,U=.075*_*Math.sin(_*9+M);b.push([_,S]),A.set(.22+y*_*.75+U*.9+A.z*.022,1.03+x*_+S*I+U*.55,-.14-u*_*.9+A.z*.012)}),T=0;s(w,A=>{let[_,S]=b[T++];A.copy(_>.86?(Math.floor((_-.86)/.047)+Math.floor((S+.5)*4))%2?o:new it("#15181d"):Math.abs(S)<.13?o:r)})}}if(n==="fair"){let u=(y,M)=>{let b=Math.abs(y-.5),w=Math.abs(M-.5),T=Math.max(b,w),A=Math.min(b,w);return T<.42&&(A<.055||Math.abs(b-w)<.06)||Math.abs(T+A-.36)<.05&&A>.07},x=[];for(let y=0;y<=34;y++){let M=y/34;x.push(new J(.252+.062*Math.sin(M*Tt)+.062*(1-M)**2,.885+.285*M))}s(new As(x,200),(y,M,b,w)=>{let T=(b-.885)/.285,A=(Math.atan2(w,M)/(2*Tt)*9+9.75)%1,_=T<.1||T>.9;y.copy(_||T>.14&&T<.18||T>.82&&T<.86||T>.2&&T<.8&&u(A,(T-.2)/.6)?o:r)},0,0,.012),s(f(.256,.026,60),o,0,1.165,.012),s(f(.314,.026,60),o,0,.89,.012);for(let[y,M]of[[-1,.66],[1,.59]]){let b=e(M)+.06;s(p([[y*.03,.93,.33],[y*.05,.82,e(.82)+.04],[y*.075,M+.05,b]],.011),o),s(d(.072),y>0?o:r,y*.078,M,b+.012)}}if(n==="leo"){let u=a("#e8c48a",.45),x=new it("#1d130d"),y=[];for(let _=0;_<72;_++)y.push([_*.7549%1*2*Tt,(_*.5698+.13)%1*2*Tt,_]);let M=(_,S)=>1+.045*Math.sin(_.x*95+S)*Math.sin(_.y*88)*Math.sin(_.z*97+1)+.04*Math.sin(_.x*51+_.y*63+_.z*47),b=(_,S,I)=>_.copy(S<.022?a("#5a3413",.6):S<.042&&Math.sin(I*2)>-.7?x:u),w=.275,T=.093,A=new Zt(w,T,40,190).rotateX(Tt/2);s(Ee(A,_=>{let S=M(_,0),I=Math.atan2(_.z,_.x),U=Math.cos(I)*w,F=Math.sin(I)*w;_.set(U+(_.x-U)*S,_.y*S*1.08-.06*Math.max(0,Math.sin(I)),F+(_.z-F)*S)}),(_,S,I,U)=>{let F=Math.atan2(U,S),V=Math.atan2(I-1.03+.06*Math.max(0,Math.sin(F)),Math.hypot(S,U)-w),H=9,k=0;for(let[Z,B,ot]of y){let ht=F-Z,dt=V-B;ht-=2*Tt*Math.round(ht/(2*Tt)),dt-=2*Tt*Math.round(dt/(2*Tt));let Ot=Math.hypot(ht*w,dt*T);Ot<H&&(H=Ot,k=Math.atan2(dt,ht)+ot)}b(_,H,k)},0,1.03,0);for(let _ of[-1,1]){let S=_>0?.43:.5,I=.96,U=Ee(new mt(1,48,60),F=>{let V=I-S/2+F.y*S/2,H=M(F,_);F.set(_*.115+F.x*.093*H,V,e(Math.max(.3,V))+.012+F.z*.062*H)});s(U,(F,V,H)=>{let k=9,Z=0;for(let B=0;B<22;B++){let ot=V-_*.115-((B*.7549+.2)%1-.5)*.19,ht=H-(I-S*((B*.5698+.1)%1)),dt=Math.hypot(ot,ht);dt<k&&(k=dt,Z=Math.atan2(ht,ot)+B)}b(F,k,Z),H<I-S+.075&&F.copy(x)})}s(new Zt(.036,.012,10,26),"#e0ac3c",0,.96,.372)}return v()}var d1=["surf","balloons","guitar","key","sushi","chick"],p1=[0,.64,-.36];function m1(n,t,e){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,dome:f,tor:p,tube:d,fuzz:v,done:m}=Ao(t),g=u=>{let x=new Zt(.24,.02,8,26,Tt*1.1).rotateY(Tt/2).rotateX(-.1);i(x,a,u*.2,.73,-.14)};if(n==="surf"){let u=Ee(h(1,40,60),x=>{let y=x.y,M=.205*Math.pow(Math.max(0,1-y*y),.08)*(1-.12*y);x.set(x.x*M,y*.72,x.z*.032+.05*y*y)});i(u.rotateZ(.22),(x,y,M,b)=>{let w=y*Math.cos(.22)+(M-.72)*Math.sin(.22),T=(M-.72)*Math.cos(.22)-y*Math.sin(.22);x.copy(Math.abs(w)<.012?a:T>.36&&T<.42||T>.46&&T<.49||T<-.3?r:s)},0,.72,-.475),i(new Se(.07,.17,4).scale(.16,1,1).rotateX(-1.9).rotateZ(.22),a,.12,.2,-.53),i(d([[-.3,.92,-.1],[-.18,.95,-.36],[0,.9,-.53],[.2,.8,-.38],[.33,.72,-.12]],.017),a);for(let x of[-1,1])g(x)}if(n==="balloons"){let u=[[-.27,1.82,-.5,s,.215],[.25,1.98,-.56,c,.225],[.02,2.24,-.42,o("#05070c",.22),.21]];for(let[x,y,M,b,w]of u)i(Ee(h(w,30,24),T=>{let A=Math.max(0,-T.y/w);T.x*=1-.32*A*A,T.z*=1-.32*A*A,T.y*=1.16}),b,x,y,M),i(new Se(.026,.035,12),b,x,y-w*1.2,M),i(h(w*.17).scale(.7,1.3,.3),"#ffffff",x-w*.42,y+w*.5,M+w*.78),i(d([[x,y-w*1.2,M],[x*.75,y-w-.3,M+.03],[x*.2,1.15,-.46],[0,.82,-.4]],.005,.005,26,5),"#e9eef1");i(h(.045),l,0,.8,-.4);for(let x of[-1,1])g(x),i(d([[x*.2,.86,-.32],[x*.1,.82,-.39],[0,.8,-.4]],.02),a)}if(n==="guitar"){let u=new mi;u.moveTo(0,-.24),u.bezierCurveTo(.2,-.26,.25,-.05,.13,.02),u.bezierCurveTo(.09,.06,.16,.12,.17,.24),u.bezierCurveTo(.12,.2,.06,.17,0,.17),u.bezierCurveTo(-.06,.17,-.12,.2,-.17,.24),u.bezierCurveTo(-.16,.12,-.09,.06,-.13,.02),u.bezierCurveTo(-.25,-.05,-.2,-.26,0,-.24);let x=[],y=(M,b,w=0,T=0,A=0)=>{M.translate(w,T,A),x.push([M,b])};y(new er(u,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:14}),s),y(new vn(.056,.62,.032,2,.01),"#3b2416",0,.42,.08),y(new vn(.1,.15,.03,2,.012),a,0,.79,.075);for(let M of[-.08,0,.07])y(new vn(.1,.026,.016,2,.006),"#14161a",0,M,.07);y(new vn(.12,.024,.026,2,.008),"#dfe5ea",0,-.145,.074);for(let M=0;M<7;M++)y(new Ye(.056,.006,.004),"#d9c48a",0,.26+M*.062,.098);for(let M=0;M<4;M++)y(new It(.0022,.0022,.88,4),"#ffffff",(M-1.5)*.012,.29,.1);for(let M of[-1,1])for(let b=0;b<3;b++)y(h(.014,8,6),"#dfe5ea",M*.063,.745+b*.045,.075);for(let[M,b]of x)M.rotateY(Tt).rotateZ(-.7).translate(-.07,.56,-.41),i(M,b);i(d([[-.22,.44,-.42],[-.4,.62,-.12],[-.3,.82,.24],[.02,.98,.29],[.24,1,.06],[.24,.94,-.3],[.2,.86,-.42]],.018,.018,50),r)}if(n==="key"&&(i(new It(.075,.095,.045,26).rotateX(Tt/2),s,0,.64,-.4),i(new Zt(.075,.012,10,28),l,0,.64,-.425)),n==="sushi"){{let y=new Ye(1,1,1,44,60,4),M=Ee(y,b=>{let w=b.x*2,T=b.y*2,A=b.z+.5,_=Math.pow(Math.max(0,1-Math.abs(w)**6),.35)*Math.pow(Math.max(0,1-Math.abs(T)**7),.35),S=.62+T*.52,I=w*1.08,U=e(S)*.98+.03+(1-A)*.13*(.25+.75*_);b.set(Math.sin(I)*U,S,-Math.cos(I)*U-0)});i(M,(b,w,T,A)=>{let _=Math.sin((T+.55*Math.abs(w))*46);b.set("#ff7f4a").lerp(new it("#ffd9c2"),jn(.72,.92,_))})}let u=[];for(let y=0;y<=12;y++){let M=.5+y/12*.2;u.push(new J(e(M),M))}let x=new As(u,72);i(Ee(x,y=>{let M=Math.atan2(y.x,-y.z),b=jn(1.35,.95,Math.abs(M)),w=1+(.025+b*.155)/Math.hypot(y.x,y.z);y.x*=w,y.z=y.z*w+.05*(1-b)}),(y,M,b,w)=>y.set("#17301f").lerp(new it("#2c5236"),.5+.5*Math.sin(M*70+b*120)*Math.sin(w*90)))}if(n==="chick"){let u=new it("#aab4bd"),x=new it("#c9d1d8");i(v(.2,.95,1.15,.85),(y,M,b)=>y.copy(u).lerp(x,jn(.6,.85,b)),0,.74,-.47),i(h(.135,30,22),(y,M,b,w)=>{let T=Math.abs(M),A=-(w+.49),_=A>.03&&b<1.075&&T<.12&&Math.hypot(T-.05,b-1.02)<.075;y.set(_?"#f3f4f2":"#22272d")},0,1.02,-.49);for(let y of[-1,1])i(h(.02,12,10),"#0c0e11",y*.052,1.035,-.612),i(h(.0065,6,5),"#ffffff",y*.048,1.043,-.63),i(v(.07,.4,1.2,.8).rotateZ(y*.55),u,y*.2,.86,-.47);i(new Se(.022,.055,12).rotateX(-Tt/2),"#2a2622",0,1.005,-.64),i(Ee(new mt(.265,36,20,0,2*Tt,Tt*.45,Tt*.55),y=>{y.y*=1.2,y.z*=.88}),s,0,.75,-.45),i(p(.262,.022,44).scale(1,1,.88),c,0,.765,-.45);for(let y of[-1,1])g(y)}return m()}function g1(){let{add:n,gold:t,ball:e,done:i}=Ao(0),s="#f0c35a";n(new It(.024,.024,.24,16).rotateX(Tt/2),t,0,0,-.14);for(let r of[-1,1])n(new Zt(.088,.03,12,34).scale(1,.9,.8),s,r*.115,0,-.29);return n(e(.045),t,0,0,-.28),i()}var ll=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,HS=(n,t,e)=>n+(t-n)*e,b1=n=>Math.min(1,Math.max(0,n)),Rn=(n,t,e)=>(e=b1((e-n)/(t-n)),e*e*(3-2*e));function Us(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=x=>n[Math.min(n.length-1,Math.max(0,x))],[s,r]=i(e),[o,a]=i(e+1),[c,l]=i(e-1),[h,f]=i(e+2),p=o-s,d=b1((t-s)/p),v=e?(a-l)/(o-c)*p:a-r,m=e<n.length-2?(f-r)/(h-s)*p:a-r,g=d*d,u=g*d;return r*(2*u-3*g+1)+v*(u-2*g+d)+a*(3*g-2*u)+m*(u-g)}var ru=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],ou=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],Fi=1.42,as=.735;function iu(n,t,e,i){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let f=HS(n,t,l/e),p=h/i*2*Math.PI-Math.PI,d=Math.cos(p),v=Math.sin(p),m=Math.max(.002,Us(ru,f)),g=1+.1*Rn(.03,.22,f)*(1-Rn(.45,.68,f))*Math.max(0,d),u=1-.07*Rn(.1,.4,f)*(1-Rn(.6,.75,f))*Math.max(0,-d),x=f>.8?1.07:1,y=1+.025*Rn(.35,.55,f)*(1-Rn(.6,.7,f))*Math.pow(Math.max(0,d),8);s.push(v*m*(f>.78?.92:1.02),f*Fi,Us(ou,f)+d*m*g*u*x*y*.97),r.push(h/i,f)}for(let l=0;l<e;l++)for(let h=0;h<i;h++){let f=l*(i+1)+h,p=f+i+1;o.push(f,f+1,p,p,f+1,p+1)}let a=new pe;a.setAttribute("position",new zt(s,3)),a.setAttribute("uv",new zt(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=e;l++){let h=l*(i+1),f=h+i,p=c.getX(h)+c.getX(f),d=c.getY(h)+c.getY(f),v=c.getZ(h)+c.getZ(f),m=Math.hypot(p,d,v)||1;c.setXYZ(h,p/m,d/m,v/m),c.setXYZ(f,p/m,d/m,v/m)}return a}function ze(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new it;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new xe(i,3)),n}var Hd=new it("#141920"),WS=new it("#2b353f"),XS=new it("#e9ebe8");function y1(n,t=18,e=24){let i=new mt(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),f=s.getZ(c),p=(1-h)/2,d=.118*(1-.28*p)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*p-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*f)*(1-.45*p)+n*.05*Math.sin(p*2.7),-p*.7+.06,f*d-.13*p*p+.02*Math.sin(p*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return ze(i,(c,l,h,f)=>{let p=o[a++];c.copy(p>-.12?Hd:XS),p<=-.12?c.lerp(Hd,Rn(.52,.66,-h)*.8+Rn(.055,.1,Math.abs(f+.13*h*h))*.6):c.lerp(WS,Rn(.02,.1,f))})}function qS(){let n=new it("#120d0c"),t=[],e=(i,s,r,o,a,c)=>{let l=new it(a),h=new mt(1,20,16),f=h.attributes.position;for(let p=0;p<f.count;p++){let d=Math.max(0,f.getZ(p)),v=1-.62*d*d;f.setXYZ(p,f.getX(p)*i*v,f.getY(p)*i*c*v-r*d*d*d,f.getZ(p)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),ze(h,(p,d,v,m)=>p.copy(l).lerp(n,Rn(.25,.8,(m-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var Wd=1.232,ls=.74;function Gd(n,t=1){let e=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*ls),c.translate(i*Math.sin(ls)*.186,0,.03+Math.cos(ls)*.186),e.push(c)};if(n==="happy"){let c=new Zt(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(ze(c,l=>l.set("#eef2f4")));continue}let r=new Zt(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(ze(r,c=>c.set("#f3f5f4")));let o=new mt(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(ze(o,(c,l,h)=>{let f=Math.hypot(l,h);c.set("#4b2a18").lerp(new it("#050405"),1-Rn(.0165,.0195,f)).lerp(new it("#0a0708"),Rn(.026,.031,f))}));let a=new mt(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(ze(a,c=>c.set("#ffffff")))}return nn(e)}var S1=(n,t,e=0,i=0)=>(n.rotateY(t*ls),n.translate(t*Math.sin(ls)*(.186+i),e,.03+Math.cos(ls)*(.186+i)),n),YS=n=>ze(new Sn(.0125,.062,4,10).rotateZ(Math.PI/2),t=>t.set("#f3f5f4"));function $S(){let n=[];for(let t of[-1,1])for(let e of[-1,1])n.push(ze(S1(new Sn(.0105,.062,4,8).rotateZ(e*Math.PI/4),t,0,.012),i=>i.set("#f6f8f8")));return nn(n)}function ZS(){let n=new mt(.05,20,14).scale(.86,1,.5),t=new mt(.03,14,10).scale(1,.55,.5).translate(0,-.022,.014);return nn([ze(n,e=>e.set("#3a0d10")),ze(t,e=>e.set("#e2606a"))])}var cl="#f3ecd9",hl=(n,t,e,i,s,r=0,o=0)=>{let a=[new Sn(n,t,4,10)];for(let c of[-1,1])for(let l of[-1,1])a.push(new mt(n*1.35,10,8).translate(l*n*.8,c*(t/2+n*.4),0));return ze(nn(a.map(c=>c.index?c.toNonIndexed():c)).rotateX(r).rotateZ(o).translate(e,i,s),c=>c.set(cl))};function JS(){let n=[];for(let t=0;t<7;t++)n.push(ze(new mt(.05,12,8).scale(1.1,.62,1).translate(0,.28+t*.1,-.1+.06*Math.sin(t*.5)).toNonIndexed(),e=>e.set(cl)));for(let t=0;t<5;t++){let e=[.17,.23,.25,.23,.17][t];n.push(ze(new Zt(e,.022,8,26,Math.PI*1.72).rotateZ(Math.PI*1.64).rotateX(Math.PI/2).scale(1,1,.82).translate(0,.42+t*.095,.07).toNonIndexed(),i=>i.set(cl)))}n.push(ze(new Zt(.13,.038,10,22).rotateX(1.25).translate(0,.25,-.03).toNonIndexed(),t=>t.set(cl)));for(let t of[-1,1])n.push(hl(.026,.15,t*.14,.13,.05,.2,t*.12),hl(.024,.2,t*.15,.025,.12,Math.PI/2));return nn(n)}function KS(){let n=new mt(.185,28,22),t=n.attributes.position;for(let i=0;i<t.count;i++)t.getY(i)<-.05&&t.setX(i,t.getX(i)*.82);n.computeVertexNormals();let e=[ze(n.translate(0,.16,.02).toNonIndexed(),i=>i.set(cl))];for(let i of[-1,1])e.push(ze(S1(new mt(.062,18,14).scale(1,1.06,.4),i,Wd-as*Fi,-.004).toNonIndexed(),s=>s.set("#1a1412")));for(let[i,s,r]of[[.04,.165,.17],[.032,.125,.13]])e.push(ze(new Se(i,r,14).rotateX(Math.PI/2).translate(0,s,.25).toNonIndexed(),o=>o.set("#d8c9a4")));return nn(e)}function jS(){return nn([hl(.024,.2,0,-.12,0),hl(.021,.18,0,-.37,-.02,.15),...[-1,0,1].map(n=>hl(.013,.09,n*.032,-.55,-.05,.25,n*.25))])}function QS(){let n=nn(qS());return n.translate(0,-as*Fi,0),n}function w1(n,t){if(!n||n==="none")return null;if(n1.includes(n))return s1(n,t);let e=[],i=(m,g,u=0,x=0,y=.03)=>{m.translate(u,x,y),e.push(ze(m,typeof g=="function"?g:M=>M.set(g)))},s=new it(Li[t]),r=new it("#f4f1ea"),o=(m,g)=>s.clone().lerp(new it(m),g),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",f=(m,g,u)=>{let x=new mt(m,32,18,0,Math.PI*2,0,Math.PI/2);return x.scale(1,g,1),x.translate(0,u,0),x},p=(m,g)=>new Zt(m,g,12,40).rotateX(Math.PI/2),d=m=>{let g=new mt(m,22,16),u=g.attributes.position;for(let x=0;x<u.count;x++){let y=u.getX(x)/m,M=u.getY(x)/m,b=u.getZ(x)/m,w=1+.13*Math.sin(y*11+1)*Math.sin(M*12)*Math.sin(b*10+2)+.07*Math.sin(y*23+b*19);u.setXYZ(x,y*m*w,M*m*w,b*m*w)}return g.computeVertexNormals(),g};if(n==="beanie"&&(i(f(.196,.98,.235),(m,g,u)=>m.copy(Math.sin(u*62)>.55?r:s)),i(p(.19,.031).scale(1,1.45,1),a,0,.24),i(d(.052),r,0,.458)),n==="santa"){let m=new Se(.185,.36,30,14),g=m.attributes.position;for(let u=0;u<g.count;u++){let x=(g.getY(u)+.18)/.36,y=1+.05*Math.sin(x*16)*(1-x);g.setX(u,g.getX(u)*y+.2*x*x),g.setZ(u,g.getZ(u)*y),g.setY(u,g.getY(u)-.1*x*x*x)}m.computeVertexNormals(),i(m,s,0,.43),i(p(.186,.042),r,0,.255),i(d(.052),r,.205,.515)}if(n==="bow"){for(let m of[-1,1]){let g=new mt(.085,20,14),u=g.attributes.position;for(let x=0;x<u.count;x++){let y=Math.abs(u.getX(x))/.085,M=m*u.getX(x)<0?1-.55*y:1;u.setY(x,u.getY(x)*.8*M),u.setZ(x,u.getZ(x)*.42*M)}g.computeVertexNormals(),g.rotateZ(m*.32),i(g,(x,y,M)=>x.copy(s).lerp(a,.5*Math.max(0,Math.sin(M*160))**6),m*.083,.378,.07)}i(new mt(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new Se(.115,.33,30,24),(m,g,u)=>m.copy(Math.sin(u*52)>.1?s:r),0,.485),i(d(.04),r,0,.652)),n==="prop"&&(i(f(.194,.8,.245),(m,g,u,x)=>m.copy(Math.floor((Math.atan2(x-.03,g)/Math.PI+1)*3+.001)%2?s:r)),i(new It(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new It(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new Zt(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let m of[-1,1]){let g=new It(.07,.064,.05,26);g.rotateZ(Math.PI/2*-m),i(g,s,m*.205,.19);let u=new Zt(.052,.017,10,26).rotateY(Math.PI/2);i(u,"#17191e",m*.185,.19)}}if(n==="top"&&(i(new It(.225,.225,.016,40),c,0,.3),i(new Zt(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new It(.152,.134,.25,40),c,0,.43),i(new It(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(f(.198,.85,.24),o("#8f979f",.35)),i(p(.195,.021),h,0,.245);let m=new Zt(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(m,h,0,.24);for(let g of[-1,1]){let u=new Se(.045,.22,16,10),x=u.attributes.position;for(let y=0;y<x.count;y++){let M=(x.getY(y)+.11)/.22;x.setX(y,x.getX(y)+g*-.09*M*M)}u.computeVertexNormals(),u.rotateZ(-g*.85),i(u,"#e6d8b8",g*.24,.345)}}if(n==="crown"){i(new It(.155,.145,.07,36,1),h,0,.345),i(f(.142,.55,.355),s);for(let m=0;m<6;m++){let g=m/6*6.283;i(new Se(.042,.11,10),h,Math.cos(g)*.137,.42,.03+Math.sin(g)*.137),i(new mt(.019,12,10),l,Math.cos(g)*.137,.482,.03+Math.sin(g)*.137)}}if(n==="chef"){i(new It(.185,.19,.15,36),(m,g,u)=>m.copy(u<.285?s:r),0,.3);for(let m=0;m<7;m++){let g=m/7*6.283;i(new mt(.105,18,14),r,Math.cos(g)*.125,.44+.015*Math.sin(m*2),.03+Math.sin(g)*.125)}i(new mt(.15,20,16),r,0,.48)}if(n==="cowboy"){let m=new It(.33,.33,.016,44,1),g=m.attributes.position;for(let M=0;M<g.count;M++){let b=g.getX(M)/.33;g.setY(M,g.getY(M)+.13*b*b*b*b+.03*Math.abs(b)),g.setX(M,g.getX(M)*.92)}m.computeVertexNormals();let u=o("#6b4323",.62);i(m,u,0,.27);let x=new It(.13,.175,.2,36,6),y=x.attributes.position;for(let M=0;M<y.count;M++){let b=(y.getY(M)+.1)/.2;y.setY(M,y.getY(M)-.05*b*Math.exp(-((y.getX(M)/.05)**2))),y.setX(M,y.getX(M)*(1-.12*b))}x.computeVertexNormals(),i(x,u,0,.37),i(new It(.168,.176,.04,36,1,!0),s,0,.3),i(new mt(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let m=new It(.3,.3,.018,48,1),g=m.attributes.position;for(let u=0;u<g.count;u++){let x=Math.atan2(g.getZ(u),g.getX(u)),y=Math.hypot(g.getX(u),g.getZ(u))/.3;g.setY(u,g.getY(u)+y*y*(.075+.085*Math.cos(3*x-Math.PI/2+Math.PI)))}m.computeVertexNormals(),i(m,(u,x,y,M)=>u.copy(Math.hypot(x,M-.03)>.275?s:c),0,.27),i(f(.18,.85,.27),c),i(new mt(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let u of[-1,1])i(new mt(.0115,8,8),"#0a0a0c",u*.017,.35,.219),i(new It(.009,.009,.13,6).rotateZ(u*.95),r,0,.305,.205)}if(n==="wizard"){let m=new Se(.17,.5,34,18),g=m.attributes.position;for(let x=0;x<g.count;x++){let y=(g.getY(x)+.25)/.5;g.setX(x,g.getX(x)*(1+.05*Math.sin(y*24))-.13*y*y*y),g.setZ(x,g.getZ(x)*(1+.05*Math.sin(y*24))-.05*y*y)}m.computeVertexNormals();let u=o("#0b0a26",.5);i(m,u,0,.5),i(new It(.3,.31,.016,44),u,0,.262),i(new It(.163,.172,.045,34,1,!0),h,0,.292);for(let x=0;x<9;x++){let y=x*2.4,M=.36+x*.032,b=.172*(1-(M-.25)/.5)+.006;i(new Ua(.017),"#ffe27a",Math.cos(y)*b-.13*((M-.25)/.5)**3,M,.03+Math.sin(y)*b)}}if(n==="shark"){let m=o("#5d7384",.55),g=new mt(.235,36,24,0,Math.PI*2,0,Math.PI*.56),u=g.attributes.position;for(let y=0;y<u.count;y++){let M=u.getZ(y)/.235;u.setZ(y,u.getZ(y)*(M>0?1.28:1.1)),u.setY(y,u.getY(y)*(.98-.2*Math.max(0,M)))}g.computeVertexNormals(),i(g,m,0,.235);let x=new Se(.085,.2,4).scale(.25,1,1);x.rotateX(-.45),i(x,m,0,.52,-.05);for(let y of[-1,1])i(new mt(.03,14,10),r,y*.165,.345,.15),i(new mt(.016,10,8),"#0a0a0c",y*.181,.35,.17);for(let y=0;y<15;y++){let M=-.35+y/14*3.84;i(new Se(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(M)*.218,.178,.03+Math.sin(M)*(Math.sin(M)>0?.285:.24))}}if(n==="halo"&&(i(new Zt(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new Zt(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),l,0,.572)),n==="duck"){let m="#ffd02e";i(new mt(.125,26,18).scale(1,.78,1.2),m,0,.4,.02);let g=new Se(.05,.11,14).rotateX(-.9);i(g,m,0,.46,-.13),i(new mt(.083,24,18),m,0,.545,.1),i(new mt(.034,16,10).scale(1.15,.45,1.3),"#ff7a1c",0,.532,.19);for(let u of[-1,1])i(new mt(.0145,10,8),"#0a0a0c",u*.04,.568,.166),i(new mt(.055,16,12).scale(.35,.7,1.15),"#f2b90f",u*.118,.415,0);i(p(.128,.02),s,0,.345,.02)}if(n==="cake"){i(new It(.175,.175,.13,40,6),(m,g,u)=>m.copy(u>.335&&u<.36?r:s),0,.345),i(new It(.18,.18,.02,40),r,0,.415),i(new It(.112,.112,.095,34,4),o("#ffffff",.55),0,.47);for(let m=0;m<10;m++)i(new mt(.02,12,8),r,Math.cos(m*.628)*.17,.405-m%2*.022,.03+Math.sin(m*.628)*.17);for(let m=0;m<5;m++){let g=Math.cos(m*1.257)*.07,u=.03+Math.sin(m*1.257)*.07;i(new It(.009,.009,.085,8),m%2?"#58c7ff":"#ff6fa5",g,.56,u),i(new mt(.015,10,8).scale(.8,1.5,.8),"#ffc53a",g,.62,u)}}if(n==="cactus"){let m=(u,x)=>{let y=u.attributes.position;for(let M=0;M<y.count;M++){let b=Math.atan2(y.getZ(M),y.getX(M)),w=1+.1*Math.cos(b*9);y.setX(M,y.getX(M)*w),y.setZ(M,y.getZ(M)*w)}return u.computeVertexNormals(),u},g="#2f8f4a";i(new It(.15,.115,.12,30),s,0,.345),i(p(.15,.018),l,0,.405),i(m(new Sn(.075,.2,8,36)),g,0,.53);for(let u of[-1,1])i(new Sn(.032,.07,6,16).rotateZ(1.571),g,u*.1,.5+u*.035),i(new Sn(.034,.08,6,16),g,u*.145,.555+u*.035);for(let u=0;u<5;u++)i(new mt(.024,10,8),"#ff7ab8",Math.cos(u*1.257)*.027,.71,.03+Math.sin(u*1.257)*.027);i(new mt(.018,10,8),"#ffd83d",0,.722)}if(n==="ufo"){i(new mt(.21,40,16).scale(1,.24,1),"#aab4bd",0,.56),i(new mt(.1,28,18).scale(1,.95,1),l,0,.6),i(new It(.075,.12,.04,30),s,0,.51);for(let m=0;m<8;m++)i(new mt(.021,12,8),m%2?"#fff27a":s,Math.cos(m*.785)*.188,.562,.03+Math.sin(m*.785)*.188);i(new It(.006,.006,.09,6),"#5d666e",0,.72),i(new mt(.018,12,8),"#ff4d4d",0,.77)}if(!e.length)return null;let v=T1(e);return n!=="phones"&&(v.translate(0,-.24,0),v.rotateX(-.13),v.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),v}var T1=n=>nn(n.some(t=>!t.index)?n.map(t=>t.index?t.toNonIndexed():t):n),Xd=n=>Us(ru,n/Fi),x1=n=>Us(ou,n/Fi)+Xd(n);function v1(n,t){if(!n||n==="none")return null;if(d1.includes(n))return m1(n,t,Xd);let e=[],i=(l,h,f=0,p=0,d=0)=>{l.translate(f,p,d),e.push(ze(l,typeof h=="function"?h:v=>v.set(h)))},s=new it(Li[t]),r=new it("#f6f4ee"),o=(l,h)=>s.clone().lerp(new it(l),h),a=o("#05070c",.5),c=(l,h,f,...p)=>new It(l,h,f,26,...p);if(n==="shades"){for(let h of[-1,1]){let f=new Zt(.06,.0125,10,30),p=new mt(.06,22,14).scale(1,1,.3);for(let v of[f,p])v.scale(1.12,.95,1),v.rotateY(h*.68),v.translate(h*.127,.19,.188);i(f,s),i(p,"#07080b");let d=new Ye(.012,.016,.2);d.rotateY(h*.12),i(d,s,h*.2,.2,.06)}let l=new Zt(.062,.011,8,16,Math.PI);i(l,s,0,.185,.232)}if(n==="pack"){let l=new vn(.4,.46,.22,4,.08);i(l,s,0,.62,-.43),i(new vn(.3,.2,.1,3,.04),a,0,.52,-.56),i(new vn(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new mt(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let f=new Zt(.24,.024,8,26,Math.PI*1.1);f.rotateY(Math.PI/2),f.rotateX(-.1),i(f,a,h*.2,.73,-.14)}}if(n==="cape"){let f=new rn(1,1,26,16),p=f.attributes.position;for(let d=0;d<p.count;d++){let v=p.getX(d)*2,m=.5-p.getY(d),g=.97-m*.88,u=v*(1.12+.25*m),x=.235+.3*Math.pow(m,.55)+.035*Math.sin(v*13)*m;p.setXYZ(d,Math.sin(u)*x,g,-Math.cos(u)*x*1.02-.01)}f.computeVertexNormals(),i(f,(d,v,m)=>d.copy(s).lerp(r,m<.14?.8:0)),i(new Zt(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let l=new mt(.42,84,60),h=l.attributes.position;for(let f=0;f<h.count;f++){let p=h.getZ(f);h.setXYZ(f,h.getX(f)*.93,h.getY(f)*1.02,p>0?p*.1:p*.72)}l.computeVertexNormals(),i(l,(f,p,d,v)=>{let m=Math.atan2(d-.56,p),g=Math.hypot(p,d-.56),u=g<.17?Math.abs(g-.16)<.012:Math.abs(Math.sin(m*3))<.07||Math.abs(g-.33)<.014;f.copy(u?a:s).lerp(r,u?0:.12*(g<.16?1:0))},0,.56,-.24),i(new Zt(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let l of[-1,1])i(c(.1,.1,.4),s,l*.125,.62,-.44),i(new mt(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,l*.125,.82,-.44),i(c(.06,.1,.09),"#4b5058",l*.125,.375,-.44),i(c(.103,.103,.035),r,l*.125,.52,-.44);i(new vn(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new mt(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="tube"&&i(new Zt(.47,.105,18,60).rotateX(Math.PI/2),(l,h,f,p)=>l.copy(Math.floor((Math.atan2(p,h)/Math.PI+1)*4%8)%2?r:s),0,.42,0),n==="fish"){let l=d=>d.rotateZ(.95).translate(0,.62,-.4),h=o("#9fc3d6",.35),f=new mt(1,34,22).scale(.15,.4,.1),p=r;i(l(f),(d,v,m,g)=>d.copy(h).lerp(p,Math.sin(v*60)*Math.sin(m*60)>.35?.35:0));for(let d of[-1,1])i(l(new Se(.085,.2,16).scale(1,1,.3).rotateZ(Math.PI+d*.5).translate(d*.06,-.46,0)),a);i(l(new Se(.07,.2,14).scale(1,1,.25).rotateZ(-1.2).translate(.16,.02,0)),a);for(let d of[-1,1])i(l(new mt(.032,14,10).translate(-.045,.25,d*.075)),r),i(l(new mt(.018,10,8).translate(-.045,.25,d*.099)),"#0a0a0c")}if(n==="wings")for(let l of[-1,1])for(let h=0;h<2;h++)for(let f=0;f<7;f++){let p=(h?.34:.56)*(1-f*.075),d=new mt(1,12,10).scale(.055,p/2,.016);d.translate(0,-p/2,0),d.rotateZ(l*(2.15-f*.235)),i(d,(v,m,g)=>v.copy(r).lerp(s,h?.55:.12),l*(.09+f*.012),.86-f*.012,-.37-h*.022)}return e.length?T1(e):null}var tw=n=>{let t=new mt(1,14,8);return t.scale(.17,.008,.03),ze(t,e=>e.set(Li[n]).lerp(new it("#fff"),.25))};function ew(n){let t=new Zt(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new it(n),i=new it("#fffaf0");return ze(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function nw(){let n=new mi;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new Na(n)}function iw(){let n=[];for(let e of[-1,1]){let i=new mt(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(ze(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new Sn(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(ze(o,(c,l,h,f)=>c.set("#c0907f").lerp(new it("#5a3f39"),Rn(.03,0,h)*.6)));let a=new Se(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(ze(a,c=>c.set("#1b1615")))}}let t=new Se(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(ze(t,e=>e.copy(Hd))),nn(n.map(e=>(e.index,e)))}function E1(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,f=s/128,p=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,f*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(f*2))%2:n==="zig"?(f*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+f*2)%1<.45:n==="race"?Math.abs(f*2%1-.5)<.2:0;e[l]=e[l+1]=e[l+2]=Math.min(255,c),e[l+3]=p?0:255}let i=new js(e,128,128);return i.wrapS=i.wrapT=bs,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=Ii,i.magFilter=bn,i.anisotropy=4,i.needsUpdate=!0,i}function M1(n=1){let t=new Zt(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,c)=>{let l=new Ye(.125,r,.032,4,8,1),h=l.attributes.position;for(let f=0;f<h.count;f++){let p=.5-h.getY(f)/r,d=(1.02-p*r)/Fi,v=Us(ru,d);h.setZ(f,h.getZ(f)+Us(ou,d)+v*.97*(1+.1*(1-Rn(.45,.68,d)))*Math.cos(Math.min(1,o/v))+.034+.008*Math.sin(p*9+o*20)),h.setX(f,h.getX(f)*(1+.12*p))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),e.push(l),n===1)for(let f=0;f<6;f++){let p=new It(.007,.009,.07,5),d=(1-r)/Fi;p.translate((f-2.5)*.023,-r/2-.03,Us(ou,d)+Us(ru,d)*1.04+.04),p.rotateZ(a),p.translate(o,1.02-r/2,c),e.push(p)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=nn(e);return s.computeVertexNormals(),s}var Ds;function A1(){let n=new Ht({color:"#d8f1ff",transparent:!0,opacity:1,roughness:.04,envMapIntensity:1.6,depthWrite:!1});return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float gv = 1. - saturate(dot(normal, normalize(vViewPosition))); diffuseColor.a = .07 + .8 * pow(gv, 2.6) + .9 * smoothstep(.93, .97, dot(normal, normalize(vec3(-.45, .55, .7))));
 outgoingLight += .35 * pow(gv, 3.);
#include <opaque_fragment>`)},n}function su(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function Co(){if(Ds)return Ds;let n=vi("skin_c",1),t=vi("skin_n"),e=s=>(s.translate(0,-as*Fi,0),s),i=vi("ice_n");Ds={body:{hi:iu(0,as+.035,44,44),lo:iu(0,as+.035,20,22)},head:{hi:e(iu(as-.035,1,28,38)),lo:e(iu(as-.035,1,15,22))},hg:QS(),feet:iw(),fl:[-1,1].map(s=>({hi:y1(s),lo:y1(s,8,10)})),scarf:{hi:M1(),lo:M1(.55)},eye:{hi:Gd(),lo:Gd("",.5)},happy:Gd("happy"),prop:{},star:nw(),rings:{},hats:{},gear:{},pats:{},sheet:new Ht({vertexColors:!0,roughness:.75,side:Me}),mstar:new be({color:"#ffd83d",side:Me,toneMapped:!1}),ring:new Ht({vertexColors:!0,roughness:.28}),cloth:new Ht({vertexColors:!0,roughness:.55}),wool:su(new Ht({vertexColors:!0,roughness:1,bumpMap:E1("solid"),bumpScale:2.6}),".7"),yarn:su(new Ht({vertexColors:!0,roughness:1,side:Me}),".6"),ball:new gi(.36,4),skin:su(new Ht({map:n,normalMap:t,normalScale:new J(.55,.55),roughness:.6}),"1.1"),wing:su(new Ht({vertexColors:!0,normalMap:t,normalScale:new J(.45,.45),roughness:.55,side:Me}),".8"),gloss:new Ht({vertexColors:!0,roughness:.16}),foot:new Ht({vertexColors:!0,roughness:.5}),ghost:new Ht({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),coal:new Ht({color:"#161413",roughness:1,normalMap:i,normalScale:new J(1.4,1.4)}),stone:new Ht({color:"#8d949b",normalMap:i,normalScale:new J(2.2,2.2),roughness:.92}),mw:new Ht({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new J(1.2,1.2)})};{let s=Ds.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}Ds.ball.computeVertexNormals()}return Ds}function C1(n,t){let e=Co(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=E1(t),r=new Ht({color:Li[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}function sw(n){let t=Co(),e=t.coats||={};if(e[n])return e[n];let i=new it(Li[n]),s=i.r*.3+i.g*.59+i.b*.11,r=(o,a)=>{let c=o.clone();return c.onBeforeCompile=l=>{l.uniforms.uTint={value:i},l.uniforms.uRim={value:a},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint; uniform float uRim;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`).replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>"coat",c};return e[n]={skin:r(t.skin,.8),wing:r(t.wing,.6),foot:r(t.foot,0)}}var rw=.05,ow=1.2;function aw(n,t){let e=Co(),i=t.f===0?sw(n):e,s=new jt,r=new jt,o=new jt,a=new jt;s.add(r),r.add(o,a),o.scale.set(1.02,.9,1.02),a.position.y=.925,a.scale.setScalar(ow);let c=[],l=(k,Z,B=o,ot={})=>{let ht=Mo(k,Z,{receive:!0,...ot});return ht.base=Z,B.add(ht),c.push(ht),ht},h={cast:!0,mirror:!0};l(e.body,i.skin,o,h),l(e.feet,e.foot).scale.set(1.12,1.3,1.12);let f=l1.includes(t.p),p=h1.includes(t.p),d=f?l(e.gear[t.p+n]||=c1(t.p,n,x1),t.p==="medal"?e.ring:e.cloth,o,h):p?l(e.gear[t.p+n]||=f1(t.p,n,x1,Xd),u1.includes(t.p)?e.yarn:t.p==="candy"?e.ring:e.sheet,o,h):l(e.scarf,C1(n,"solid"),o,{mirror:!0});d.scale.set(p?1.03:1.12,p?1.06:1,p?1.03:1.12),p&&(d.position.y=-.05),d.tuck=f||p?.08:.45,l(e.head,i.skin,a,h),l(e.hg,e.gloss,a,{mirror:!0});let v=l(e.eye,e.gloss,a,{mirror:!0}),m=l(e.happy,e.gloss,a);v.position.y=m.position.y=Wd-as*Fi,m.visible=!1;let g=[l(e.fl[0],i.wing,o,{cast:!0}),l(e.fl[1],i.wing,o,{cast:!0})];g[0].position.set(-.335,.9,0),g[1].position.set(.335,.9,0),g.forEach(k=>k.scale.set(1.1,.92,1.1));let u=t.h&&t.h!=="none"?e.hats[t.h+n]||=w1(t.h,n):null,x=null,y=null;u&&(y=l(u,["beanie","santa",...i1].includes(t.h)?e.wool:e.cloth,a,h));let M=t.x&&t.x!=="none"&&t.x!=="shades"?e.gear[t.x+n]||=v1(t.x,n):null;M&&l(M,t.x==="cape"||t.x==="wings"?e.sheet:e.cloth,o,h);let b=t.e&&t.e!=="none"?t.e:t.x==="shades"?"shades":null;if(b){let k=b==="shades"?e.gear[b+n]||=v1(b,n):o1.includes(b)?e.gear[b+n]||=a1(b,n):null;k&&l(k,["shades","goggles","monocle"].includes(b)?e.gloss:e.cloth,a,h)}let w=t.h==="space"?l(e.bubble||=r1(),e.glass||=A1(),a,{order:4}):null,T=null;t.x==="key"&&(T=l(e.keyG||=g1(),e.gloss,o,h),T.position.set(...p1)),t.h==="prop"&&(x=l(e.prop[n]||=tw(n),e.cloth,a),x.position.set(0,.515,0));let A=Wd-as*Fi,_=[-1,1].map(k=>{let Z=new jt,B=l(e.brow||=YS(),e.gloss,Z);return Z.rotation.y=k*ls,Z.position.set(k*Math.sin(ls)*.2,A+.068,.03+Math.cos(ls)*.2),a.add(Z),Z.visible=!1,Z.b=B,Z}),S=l(e.ko||=$S(),e.gloss,a),I=l(e.wail||=ZS(),e.gloss,a);S.position.y=A,S.visible=!1,I.position.set(0,A-.118,.208),I.visible=!1;let U=[0,1,2,3].map(()=>{let k=l(e.tear||=new mt(.02,10,8).scale(1,1.35,1),e.drop||=new Ht({color:"#7fd0ff",roughness:.05,emissive:"#2a86c8",emissiveIntensity:.35}),a);return k.visible=!1,k}),F=[l(e.sb||=JS(),e.boneM||=new Ht({vertexColors:!0,roughness:.55}),o,h),l(e.sh||=KS(),e.boneM,a,h),...g.map(k=>l(e.sa||=jS(),e.boneM,k,{cast:!0}))];F.forEach(k=>{k.visible=!1});let V=l(e.rings[n]||=ew(Li[n]),e.ring,r);V.position.y=.34,V.visible=!1;let H=new jt;for(let k=0;k<4;k++)H.add(Mo(e.star,e.mstar));return H.position.y=.62,a.add(H),H.visible=!1,{g:s,tilt:r,head:a,torso:o,fl:g,all:c,eye:v,happy:m,ring:V,prop:x,key:T,bowl:w,stars:H,brows:_,ko:S,mouth:I,tears:U,sk:F,hat:y}}var Xt=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Ue=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,lw={angry:{a:.5,y:-.016,lid:.8},sad:{a:-.5,y:.006,lid:.9,m:.62},shock:{a:-.18,y:.034,e:1.12,m:1},smug:{a:.12,y:.004,lid:.55},ko:{a:-.3,y:.02,m:.55}},Vd=3.5;function _1(n,t){let e={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Ue(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*Xt(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=Xt(1.55,1.8,t)*(1-Xt(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else if(n===3){let i=Xt(.35,1.05,t),s=Xt(1.5,2.25,t),r=Ue(.35,1.05,t),o=Ue(1.5,2.25,t),a=Ue(.1,.38,t)+Ue(1.2,1.52,t),c=Ue(1.03,1.3,t)+Ue(2.23,2.55,t);e.y=1.25*r+1.7*o,e.flip=-6.28318*(i+s),e.yaw=6.28318*s,e.sq=-.32*a-.3*c+.1*(r+o),e.fl=e.fr=.3+2*Math.max(r,o)+2.1*Xt(2.4,2.65,t),e.smile=t>2.4,e.eye=1.25,e.hx=-.15*Xt(2.4,2.6,t)}else if(n===4){let i=Xt(.05,.3,t)*(1-Xt(3.05,3.35,t)),s=t*8.6;e.lie=i,e.flip=.42*Math.sin(s)*i,e.y=.16*Math.abs(Math.sin(s))*i,e.z=(.55*Math.sin(t*1.9)-.1)*i,e.sq=.16*Math.sin(s+1.2)*i,e.fl=e.fr=1.5+.5*Math.sin(s+2),e.hx=-.35*Math.sin(s-.8)*i-.15,e.eye=1.15,e.smile=t%1.2>.75,e.yaw=.9*Math.sin(t*1.1)*i}else if(n===5){let i=Xt(.1,.35,t)*(1-Xt(2.35,2.5,t)),s=Xt(2.35,2.85,t),r=Math.sin(t*11);e.yaw=1.5708*i+12.56637*s,e.z=(.85-1.7*Xt(.3,2.35,t))*i,e.pitch=(-.13+.05*r)*i,e.roll=.05*r*i,e.hx=(.16*Math.sin(t*5.5)+.06)*i,e.sq=-.05*Math.abs(r)*i,e.fl=.25+.35*i*(r>0?1:0),e.fr=.25+.35*i*(r>0?0:1)+2.45*Xt(2.8,2.95,t),e.hz=-.28*Xt(2.8,2.95,t),e.smile=t>2.85,e.y=.28*Ue(2.35,2.85,t),e.feet=.5*r*i}else if(n===6){let i=Xt(.25,.6,t)*(1-Xt(2.55,2.95,t)),s=Xt(.5,1.3,t)+Xt(1,2.6,t)*3;e.flip=Math.PI*i,e.y=.3*Ue(.2,.62,t)+.35*Ue(2.5,3,t)+.02*i*Math.abs(Math.sin(t*16)),e.yaw=6.28318*s,e.sq=-.2*Ue(.05,.3,t)-.25*Ue(2.92,3.2,t),e.fl=e.fr=.4+1.1*i+2*Xt(2.95,3.1,t),e.feet=.7*Math.sin(t*13)*i,e.eye=1.3,e.smile=t>2.95}else if(n===7){let i=Xt(.1,.35,t)*(1-Xt(2.5,2.7,t)),s=t*7.5,r=Ue(1.35,2.35,t),o=Xt(2.65,2.85,t);e.pitch=.42*i,e.yaw=1.1*Math.sin(t*1.6)*i,e.roll=.2*Math.sin(s)*i,e.fl=.4+1.35*i*(1+Math.sin(s))+.1,e.fr=.4+1.35*i*(1-Math.sin(s))+2.1*o+.35*o*Math.sin(t*22),e.sq=-.62*r,e.x=.16*Math.sin(s*.5)*i,e.hy=.55*Math.sin(s*.5)*i,e.hx=-.2*i,e.y=.05*Math.abs(Math.sin(s))*i+.22*Ue(2.4,2.75,t),e.eye=r>.5?.5:1.1,e.smile=o>.5}else if(n===8){let i=Xt(1.25,1.55,t)*(1-Xt(2.95,3.25,t)),s=Math.sin(t*27),r=Xt(.05,.2,t)*(1-Xt(1.1,1.3,t));e.yaw=1.05*i,e.flip=-1.42*i,e.y=-.2*i+.05*Math.abs(s)*(1-i)+.03*Math.abs(s)*i,e.pitch=-.2*r+.07*s*r,e.sq=.09*s,e.fr=.25+1.45*r+i*.35,e.fl=.15+i*(.3+.25*Math.abs(s)),e.swing=-1.25*r,e.hx=-.3*r-.1*s,e.hz=.12*Math.sin(t*9),e.roll=.2*Math.sin(t*7)*i,e.feet=.5*Math.sin(t*19)*i,e.smile=!0}else if(n===9){let i=Xt(.3,.62,t)*(1-Xt(2.7,2.95,t)),s=Math.sin((t-.7)*6.2);e.yaw=1.2*i,e.flip=-1.5*i,e.y=-.23*i+.45*Ue(2.66,3.05,t)+.1*Ue(.3,.6,t),e.sq=-.2*Ue(.58,.85,t),e.fl=e.fr=.3+(.95+.85*s)*i+2.2*Xt(2.8,3,t),e.feet=.3*s*i,e.hz=.1*s*i,e.smile=t>.7,e.hx=-.15*Xt(2.8,3,t)}else if(n===10){let s=[[0,1.57,.2,0,0],[.6,1.57,1.57,.7,0],[.6,.2,1.57,-.7,0],[-.6,.2,2.6,-.7,.22],[-.6,1.57,2.6,.5,-.22],[0,2.6,1.57,0,0],[0,1.57,1.57,.8,.2],[0,1.57,1.57,-.8,-.2]],r=Math.min(7,Math.floor(t/.32)),o=s[Math.max(0,r-1)],a=s[r],c=Xt(0,.09,t-r*.32),l=Xt(2.62,3.05,t),h=f=>o[f]+(a[f]-o[f])*c;e.yaw=h(0),e.fl=h(1)*(1-l)+.05*l,e.fr=h(2)*(1-l)+.05*l,e.hy=h(3)*(1-l),e.hz=h(4)*(1-l),e.sq=.06*Ue(0,.12,t-r*.32)-.12*l,e.hx=.62*l,e.pitch=.24*l,e.eye=l>.5?.12:1.1}else if(n===11){let i=Xt(1.15,1.5,t)*(1-Xt(3.05,3.3,t)),s=Xt(0,.15,t)*(1-Xt(1.05,1.2,t)),r=t>2.55&&t<3.05;e.yaw=6.28318*Xt(.25,1.15,t),e.roll=.24*Math.sin(t*9)*s+1.5*i,e.x=.1*Math.sin(t*9)*s,e.y=.4*i+.13*Ue(1.48,1.68,t)+.35*Ue(3,3.3,t),e.fr=.1+2.3*s+.6*i+.7*Ue(1.95,2.2,t),e.fl=.1+.2*i,e.hx=-.4*s-.15*i,e.feet=.5*Ue(1.95,2.2,t),e.sq=-.16*Ue(1.48,1.72,t),e.face=t<1.2?"shock":t>1.4&&!r&&t<3.05?"ko":"",e.hy=r?.5*Math.sin((t-2.55)*12):0,e.smile=t>3.1}else if(n===12){let i=Xt(0,.5,t)*(1-Xt(.75,.82,t)),s=t>.75&&t<1.75,r=t>=1.75&&t<2.8,o=Xt(2.8,3.12,t);e.sq=-.34*i+(t>.8&&t<1.2?.25:0)-.16*Ue(1.75,1.95,t),e.x=.03*Math.sin(t*70)*i,e.y=s?5.2*Math.sin(Math.PI*(t-.75)/1):0,e.flip=3.14159*(Xt(1.15,1.45,t)+o),t>1.45&&t<2.8&&(e.y+=-.12),e.y+=.75*Ue(2.78,3.15,t)-(t>=2.8?.12*(1-o):0),e.fl=e.fr=r?1.2+.7*Math.sin(t*24):s?t<1.2?.05:2.4:.3+.5*i+2.2*Xt(3.05,3.2,t),r&&(e.fr=1.2-.7*Math.sin(t*24),e.roll=.13*Math.sin(t*17),e.feet=.6*Math.sin(t*24)),e.eye=1.3,e.face=s?"shock":"",e.smile=t>3.1}else{let i=1-Xt(1.4,1.6,t),s=Xt(1.42,1.62,t)*(1-Xt(2.6,2.78,t)),r=Xt(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*Xt(0,.25,t)+Math.PI*3*Xt(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*Ue(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*Xt(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var au=class{constructor(t,e={}){Li[e.c]&&(t=e.c),this.p=aw(t,e),this.wear={ci:t,...e},Bh(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}haunt(t){if(!t==!this.spook)return;if(this.spook=!1,this.effect(""),!t){this.p.halo&&(this.p.halo.visible=!1);return}this.bare(!1),this.whole(),this.effect("ghost"),this.spook=!0;let e=Co();this.dizzy=0;let i=this.p.halo||=(()=>{let s=Mo(e.hats["halo"+this.wear.ci]||=w1("halo",this.wear.ci),e.gloss,{});return this.p.head.add(s),s})();i.visible=!0}whole(){this.p.head.visible=!0,this.p.hat&&(this.p.hat.visible=!0),this.p.prop&&(this.p.prop.visible=!0)}effect(t){if(this.fx===t||this.spook)return;this.fx=t;let e=t&&Co()[t];this.p.all.forEach((i,s)=>{i!==this.p.bowl&&(i.mat=e&&!(t==="stone"&&s===2)&&!(t==="coal"&&(s===5||s===6||i.base===Ds.gloss||i.base===Ds.drop))?e:i.base)}),this.p.g.mirror=t!=="ghost"}feel(t,e=1.6){this.mind=t,this.mindT=e}bare(t){if(!!this.bones==!!t)return;this.bones=t;let e=this.p;e.sk.forEach(i=>{i.visible=t});for(let i of[0,1,3,4])e.all[i].visible=!t;for(let i of e.fl)t?(i.g0=i.geo,i.geo=null):i.g0&&(i.geo=i.g0)}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){this.mood=t,this.moodT=Vd,e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=ll(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",c=a?0:1,l=t*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let f=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,p=this.moodT>0||!this.cheer&&this.dk>.004?_1(this.mood,Vd-this.moodT):_1(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&f?f:0)-this.dk)*Math.min(1,e*11);let d=this.dk<.004?0:this.dk>.97?1:this.dk;d<1&&(p.flip=ll(p.flip),p.yaw=ll(p.yaw));let v=1-d,m=this.floating?0:p.lie*d,g=Math.min(1,this.lie+m),u=1-g;for(let B=0;B<2;B++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let x=Math.sin(l*2.1),y=Math.sin(l*2.1)*.014,M=(Math.sin(l*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*u*v,b=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*u*v,w=this.look?ho.clamp(ll(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(w*u-this.hy)*Math.min(1,e*5)*c,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,e*3);let T=Math.sin(l*.53+1)*.06*u*v-g*.9+p.hx*d+this.doze*(.42+.07*Math.sin(t*1.6)),A=Math.sin(l*.31+2)*.16*u*v,_=this.doze>.5||!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(p.eye-1)*d,S=h||this.scared?1.22:1,I=d>.5&&p.smile&&!h,U=this.big,F=this.sq+p.sq*d,V=1+F*.8-y,H=1-F*.55+y,k=this.yaw+(ll(this.face-this.yaw)+p.yaw)*d,Z=p.x*d;{let B=this.p;B.g.position.set(this.x+Math.cos(k)*Z,this.y+b+p.y*d+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(k)*Z),B.g.rotation.y=k,B.g.scale.setScalar(U),B.tilt.rotation.set(g*1.42+this.spin+p.pitch*d,0,M+p.roll*d+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),B.tilt.position.set(0,g*(.37+rw+Math.max(0,H-1)*.5),-g*.55),B.tilt.scale.set(H,V,H),B.head.rotation.set(T,this.hy*v+p.hy*d,A-M*.9+p.hz*d),this.mindT=Math.max(0,(this.mindT||0)-e);let ot=this.mindT>0?this.mind:p.face&&d>.5?p.face:h||this.scared?"shock":d>.5&&this.moodT>0&&this.mood===1?"sad":"",ht=ot==="ko",dt=lw[ot];if(B.ko.visible=ht,B.eye.visible=!I&&!ht,B.happy.visible=I&&!ht,B.eye.scale.set(S*(dt?.e||1),_*S*(dt?.e||1)*(dt?.lid||1),1),B.brows.forEach((te,qt)=>{if(te.visible=!!dt&&!I,dt){let $=qt?1:-1;te.b.rotation.z+=($*dt.a-te.b.rotation.z)*Math.min(1,e*16),te.b.position.y+=(dt.y+(ot==="smug"&&qt?.022:0)-te.b.position.y)*Math.min(1,e*16)}}),B.mouth.visible=!!dt?.m&&!this.bones,dt?.m&&B.mouth.scale.set(dt.m,dt.m*(1+.22*Math.sin(t*27)),1),B.tears.forEach((te,qt)=>{let $=ot==="sad"&&!this.bones,nt=(t*1.5+qt*.5+(qt>1?.25:0))%1,Et=qt%2?1:-1;te.visible=$,$&&te.position.set(Et*(.128+.07*nt),.19-.02+.05*nt-.3*nt*nt,.17+.09*nt)}),B.all[1].rotation.x=g*1.25,B.all[1].position.y=g*.17,B.all[1].position.z=-g*.03,B.all[2].scale.z=B.all[2].scale.x-g*B.all[2].tuck,p.flip||this.roll){let te=p.flip*d+(this.roll||0),qt=B.tilt.rotation.x;B.tilt.rotation.x+=te,B.tilt.position.y+=.62*(Math.cos(qt)-Math.cos(qt+te)),B.tilt.position.z+=.62*(Math.sin(qt)-Math.sin(qt+te))}p.z&&(B.g.position.x+=Math.sin(this.face)*p.z*d*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*p.z*d:0),B.g.position.z+=Math.cos(this.face)*p.z*d*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*p.z*d:0)),B.all[1].rotation.y=(p.feet||0)*d;let Ot=(.3+.1*Math.max(0,x)*u+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*v,le=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(t*11))*v:0;B.fl[0].rotation.z=-Ot-p.fl*d,B.fl[1].rotation.z=Ot+le+p.fr*d,B.fl[0].rotation.x=B.fl[1].rotation.x=this.lie*.35,B.fl[1].rotation.x+=(p.swing||0)*d,B.ring.visible=(this.ringOn||this.floating)&&!this.spook,B.prop&&(B.prop.rotation.y=t*(6+r*5)),B.key&&(B.key.rotation.z=-t*(1.6+r*2)-.5*Math.sin(t*6)),B.stars.visible=this.dizzy>0,this.dizzy&&B.stars.children.forEach((te,qt)=>{let $=t*5+qt*1.571;te.position.set(Math.cos($)*.24,.03*Math.sin(t*8+qt),Math.sin($)*.24),te.rotation.y=t*4+qt})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=Vd-this.moodT,e=this.mood;return this.moodT?e<2?e:e===2?t>1.6&&t<2.6?2:-1:e===3?t>2.25?0:-1:e===4?t>.3&&t<3?2:-1:e===7?t>.3&&t<2.4?2:-1:e===8?t>.3&&t<2.9?2:-1:e===11?-1:t>2.8?0:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){_d(this.p.g)}};var R1=()=>{let n=Co();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.yarn,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,n.glass||=A1(),C1(0,"solid")]};var cu=1.15,N1=new Ht({vertexColors:!0,roughness:.62}),Zd=vi("fur_n");Zd.repeat.set(1,1);var qd=(n,t,e)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${e}) * rm * rm * rm * ${t};`)},n.customProgramCacheKey=()=>"rim"+t+e,n),cw=[qd(new Ht({vertexColors:!0,roughness:.82,normalMap:Zd,normalScale:new J(.6,.6),side:Me}),".30",".85,.93,1."),qd(new Ba({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:Me}),".22",".6,.85,1."),qd(new Ht({vertexColors:!0,roughness:.72,normalMap:Zd,normalScale:new J(.45,.45),side:Me}),".16",".9,.85,.8")],hw=["bear","orca","skua"],uw=[2.3,1,3.4],F1=null;async function fw(n,t,e){let i=await(await fetch(`tex/${n}.bin?v=${fd}`)).arrayBuffer(),s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=4+s,a=r.v,c=(y,M)=>{let b=new y(i,o,M);return o+=b.byteLength+(4-b.byteLength%4)%4,b},l=c(Int16Array,a*3),h=c(Int16Array,a*2),f=c(Int8Array,a*3),p=c(Uint8Array,a*3),d=c(Uint8Array,a*3),v=c(Uint8Array,a*3),m=c(r.big?Uint32Array:Uint16Array,r.t*3),g=new pe,u=(y,M,b)=>{let w=new Float32Array(y.length);for(let T=0;T<y.length;T++)w[T]=b(y[T]);return new xe(w,M)},x=(y,M)=>{let b=new M(a*4);for(let w=0;w<a;w++)for(let T=0;T<3;T++)b[w*4+T]=y[w*3+T];return b};return g.setAttribute("position",u(l,3,y=>y/32767*r.s)),g.setAttribute("uv",u(h,2,y=>y/32767*r.us*e)),g.setAttribute("normal",u(f,3,y=>y/127)),g.setAttribute("color",u(p,3,y=>(y/255)**2)),g.setAttribute("skinIndex",new xe(x(d,Uint8Array),4)),g.setAttribute("skinWeight",new xe(x(v,Uint8Array),4,!0)),g.setIndex(new xe(m,1)),()=>{let y=r.bones.map(T=>{let A=new jr;return A.name=T.n,A});r.bones.forEach((T,A)=>{let _=T.p<0?[0,0,0]:r.bones[T.p].at;y[A].position.set(T.at[0]-_[0],T.at[1]-_[1],T.at[2]-_[2]),T.p>=0&&y[T.p].add(y[A])});let M=new va(g,t),b=new jt,w=new jt;M.add(y[0]),M.updateMatrixWorld(!0),M.bind(new Ma(y)),M.castShadow=!0,M.frustumCulled=!1,w.add(M),b.add(w),b.b=w,b.k=Object.fromEntries(y.map(T=>[T.name,T]));for(let T of y)T.rest=T.position.clone();return b}}var dw=()=>F1||=Promise.all(hw.map((n,t)=>fw(n,cw[t],uw[t]).then(e=>e())));var ln=()=>Math.random()-.5;var cs=n=>new it(n),Qd=cs("#d0121b"),pw=cs("#8f0710"),I1=cs("#f7f1df"),mw=[cs("#1a1e26"),cs("#ffffff"),cs("#c9d2da")],K3=cs("#eef2f5"),tp=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new it;for(let r=0;r<e.count;r++)typeof t=="function"?t(s,e.getX(r),e.getY(r),e.getZ(r)):s.copy(t),s.toArray(i,r*3);return n.setAttribute("color",new xe(i,3)),n},Jd=(n,t,e,i,s,r=s,o=s,a=0,c=0)=>tp(new mt(1,22,16).scale(s,r,o).rotateX(a).rotateZ(c).translate(t,e,i),n);var gw=(n,t=N1)=>{let e=new Qt(nn(n),t);return e.castShadow=!0,e};var yw=()=>nn([tp(new It(.035,.035,.3,8),I1),...[-1,1].flatMap(n=>[-1,1].map(t=>Jd(I1,t*.035,n*.16,0,.05)))]),xw=()=>gw([-1,1].flatMap(n=>[Jd(cs("#f0a088"),n*.17,.04,.06,.14,.04,.19),tp(new It(.06,.07,.12,10).translate(n*.17,.1,0),cs("#f0a088")),Jd(Qd,n*.17,.165,0,.062,.02,.062)])),ep=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.translate(n/2,n/2),t(i,n/2);let s=new Zn(e);return s.colorSpace=qe,s.anisotropy=4,s},vw=null,B1=()=>vw||=[0,1].map(n=>new be({transparent:!0,depthWrite:!1,map:ep(256,t=>{let e=11+n*37,i=()=>(e=e*16807%2147483647)/2147483647,s=(r,o)=>{t.fillStyle=r,t.beginPath();for(let a=0;a<=90;a++){let c=a/90*6.2832,l=58+12*Math.sin(c*3+n)+20*Math.max(0,Math.sin(c*(9+n*2)))**3+11*Math.sin(c*5+2)+o;t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.fill(),e=91+n;for(let a=0;a<22;a++){let c=i()*6.28,l=82+i()*36,h=2+i()*7;t.beginPath(),t.ellipse(Math.cos(c)*l,Math.sin(c)*l,h*1.6+o,h+o,c,0,7),t.fill()}};s("#6f040b",4),s("#c9101a",0),t.fillStyle="rgba(255,255,255,.3)",t.beginPath(),t.ellipse(-20,-26,19,7,-.6,0,7),t.fill()})})),z1=new rn(1,1).rotateX(-Math.PI/2),ul=[],uu=[],Kd=[],P1;function hu(n,t,e){if(Math.hypot(n,t)+e*.3>al(n,t))return;let i=new Qt(z1,B1()[Math.random()*2|0]);i.position.set(n,.006+ul.length%8*6e-4,t),i.rotation.y=Math.random()*6.28,i.t=0,i.s=e,i.scale.setScalar(.01),i.renderOrder=1,Wt.add(i),ul.push(i),ul.length>34&&Wt.remove(ul.shift())}var Mw={},_w=n=>Mw[n]||=new ts({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:ep(512,t=>{let e=(s,r,o)=>{t.fillStyle=o,t.beginPath();for(let a=0;a<28;a++){let c=a/28*6.2832-.1,l=a%2?r:s*(.88+.12*Math.sin(a*5.3));t.lineTo(Math.cos(c)*l,Math.sin(c)*l*.74)}t.closePath(),t.fill()};e(252,176,"#14060a"),e(238,164,"#e0141f"),e(204,142,"#ffd62e"),t.rotate(-.1);let i=128;t.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/t.measureText(n).width),t.font=`400 ${i}px Bagel, Impact, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=24,t.strokeStyle="#14060a",t.strokeText(n,0,6),t.fillStyle="#fff",t.fillText(n,0,6)})});function Bi(n,t,e,i,s=2.9){uu.splice(0).forEach(o=>Wt.remove(o));let r=new ws(_w(n));r.position.set(t*.82,e,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),Wt.add(r),uu.push(r)}function Io(n,t,e,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;Be(n,t,e,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?Qd:pw,10)}}var Po=(n,t,e,i=14)=>{for(;i--;)Be(n+ln()*.7,t+ln()*.5,e+ln()*.7,ln()*5,1+Math.random()*3,ln()*5,.15,1.5,mw[i%3],2.3)};function Yd(n,t,e,i,s=1){for(P1||=yw();i--;){let r=new Qt(P1,N1),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,t,e),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[ln()*20,ln()*20],r.t=0,Wt.add(r),Kd.push(r)}}var L1,D1=()=>{L1||=new be({transparent:!0,depthWrite:!1,opacity:.55,map:ep(64,t=>{let e=t.createRadialGradient(0,0,3,0,0,31);e.addColorStop(0,"rgba(3,10,18,1)"),e.addColorStop(1,"rgba(3,10,18,0)"),t.fillStyle=e,t.fillRect(-32,-32,64,64)})});let n=new Qt(z1,L1);return n.renderOrder=2,n.position.y=.02,Wt.add(n),n},fu=null,Lo=[],np=()=>{B1(),dw().then(n=>{fu||(fu=n,n.forEach(t=>{t.position.y=-60,Wt.add(t)}),setTimeout(()=>n.forEach(t=>{t.position.y===-60&&Wt.remove(t)}),500))},()=>{F1=null})};var bw=new L,j3=new L,In=n=>n*n*(3-2*n),Je=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Gt=(n,t,e,i,s)=>{n.rotation[t]+=(e-n.rotation[t])*(1-Math.exp(-i*s))},O1=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,U1=(n,t,e,i,s)=>{n.rotation.y+=O1(Math.atan2(t-n.position.x,e-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))},Sw=n=>{for(let t in n.k)n.k[t].rotation.set(0,0,0);n.b.position.set(0,0,0),n.b.rotation.set(0,0,0),n.rotation.set(0,0,0,"YXZ"),n.scale.setScalar(1)};function ip(n,t,e){if(!fu){np();return}Lo.forEach(jd),Lo=[];let i=fu[n],s=Math.atan2(t.z,t.x+.001),r=al(t.x||1,t.z)+1.2;Sw(i),i.visible=!0,Wt.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;Lo.push({kind:n,k:t,o:i,snd:e,t:0,x:t.x,z:t.z,x0:o,z0:a,hit:null,extra:[],ph:0}),n===0&&Mr(o,a),e.beast(n)}function du(n){let t=Lo[0];if(!t)return;t.hit=t.t,t.res=n;let{x:e,z:i,kind:s,k:r,snd:o}=t;if(Mt.shake=Math.max(Mt.shake,s===1?.34:.2),Mt.dv-=.8,n==="eaten"&&(r.p.g.mirror=!1),n!=="eaten"){Bi({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",e,2.9,i,2.3),(n==="stone"?o.clang:o.whiff)();return}Bi(["CHOMP!","GULP!","YOINK!"][s],e,s===1?4.1:3.1,i,2.5),o.chomp(),Io(e,.8,i,s===2?16:34,.8),Po(e,1,i,12),s!==1&&hu(e,i,s===2?1.3:2.1);try{navigator.vibrate?.([60,40,90])}catch{}}var ww=[];var Tw=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function jd(n){Wt.remove(n.o),n.extra.forEach(t=>Wt.remove(t)),n.sh?.isObject3D&&Wt.remove(n.sh),!n.sea&&n.res==="eaten"&&(n.k.show(!1),Tw(n.k))}var Ro=(n,t,e)=>Math.random()<t*e,Si=(n,t,e)=>!n[t]&&e&&(n[t]=!0),lu=(n,t,e,i)=>Wt.worldToLocal(n.localToWorld(bw.set(t,e,i)));function $d(n,t,e,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:c,fpR:l,huL:h,huR:f,hlL:p,hlR:d,hpL:v,hpR:m,hips:g,neck:u,head:x}=n.k,y=Math.sin,M=26,b=(T,A,_,S)=>{Gt(T,"x",e*(-.12+.78*y(S)),M,i),Gt(A,"x",e*.95*Math.max(0,y(S+1.9))**1.4,M,i),Gt(_,"x",e*.5*y(S+2.3),M,i)},w=(T,A,_,S)=>{Gt(T,"x",e*(.02+.8*y(S)),M,i),Gt(A,"x",e*.8*Math.max(0,y(S+2)),M,i),Gt(_,"x",e*-.55*Math.max(0,y(S+1.7)),M,i)};b(s,o,c,t),b(r,a,l,t-.65),w(h,p,v,t+2.75),w(f,d,m,t+2.35),Gt(g,"x",e*.2*y(t+2.5),M,i),Gt(u,"x",e*(-.05+.16*y(t+2.2)),M,i),Gt(x,"x",e*-.13*y(t+2.2),M,i),n.b.position.y=e*(.09+.13*y(t-1.1)),n.b.rotation.x=e*.1*y(t+.35)}var Ew=[(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k,c=n.res==="eaten",l=r.position.x,h=r.position.z;if(e<0){let d=Je(t/cu),v=n.x-n.x0,m=n.z-n.z0,g=Math.hypot(v,m)||1,u=Math.max(.1,g-1.72),x=d*d*(1.7-.7*d),y=Je((d-.74)/.26),M=Je(d/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(v,m)),r.position.set(n.x0+v/g*u*x,-1.7*(1-In(M))+.42*Math.sin(y*Math.PI),n.z0+m/g*u*x),U1(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-l,r.position.z-h)*2.7+s*4;let b=Math.sin(M*Math.PI);if($d(r,n.ph,1-y*.9,s),r.b.rotation.x-=.55*b+.22*Math.sin(y*Math.PI),y>0){for(let w of["fuL","fuR"])Gt(a[w],"x",-1.05,22,s);for(let w of["huL","huR"])Gt(a[w],"x",.7,22,s)}Gt(a.jaw,"x",.12+.62*In(y),24,s),Gt(a.head,"x",-.25*y,20,s),Ro(n,s,26)&&M===1&&Be(r.position.x+ln(),.06,r.position.z+ln(),ln()*2,1+Math.random(),ln()*2,.13,.5);return}let f=c?2.55:.95;if(e<f){if($d(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),c){let d=In(Je(e/.12))*(1-In(Je((e-.85)/.15))),v=In(Je((e-.92)/.2))*(1-In(Je((e-1.34)/.22))),m=Math.sin(e*19)*d,g=e>1.4&&e<2?Math.max(0,Math.sin(e*21))*.26:0,u=In(Je((e-2.02)/.12))*(1-In(Je((e-2.3)/.15)));if(Gt(a.neck,"y",m*.42,40,s),Gt(a.head,"y",m*.5,40,s),Gt(a.head,"z",m*.25,40,s),Gt(a.hips,"y",-m*.14,30,s),Gt(a.neck,"x",.3*(1-v)*Je(1.5-e)-.62*v-.12*u,16,s),Gt(a.head,"x",.12-.75*v-.3*u,16,s),Gt(a.jaw,"x",e<.92?.34:.3*(1-Je((e-1.3)/.06))+.35*v*(e<1.3)+g+.55*u,30,s),e<1.36){r.updateMatrixWorld(!0);let x=In(Je((e-1.1)/.24)),y=lu(a.head,0,-.06+.16*v,.47-.3*x);o.big=o.bigTo=1-.72*x,o.x=y.x,o.y=y.y-.62*o.big,o.z=y.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-v)+.4*m,o.scared=1,o.pose(i,s),Ro(n,s,26*d)&&(Io(y.x,y.y,y.z,3,.8),Math.random()<.3&&hu(y.x+ln()*2.4,y.z+ln()*2.4,.25+Math.random()*.45)),Ro(n,s,12*d)&&Po(y.x,y.y,y.z,2)}if(Si(n,"gone",e>=1.36)){let x=lu(a.head,0,-.05,.4);o.show(!1),Bi("CRUNCH!",x.x,3.4,x.z,2.4),n.snd.chomp(),Io(x.x,x.y,x.z,22,.7),Po(x.x,x.y,x.z,10),Yd(x.x,x.y,x.z,6,.7)}if(Si(n,"bp",e>2.05)){let x=lu(a.head,0,0,.5);Bi("BURP!",x.x,3.2,x.z,2.1),n.snd.burp()}}else{let d=Math.sin(e*24)*(1-e/f);Gt(a.head,"y",d*.5,30,s),Gt(a.neck,"x",-.25,10,s),Gt(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let d of["neck","head","hips"])Gt(a[d],"y",0,10,s),Gt(a[d],"z",0,10,s);Gt(a.jaw,"x",.06,10,s),U1(r,n.x0*1.6,n.z0*1.6,5.5,s);let p=Math.max(0,Math.cos(O1(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*p)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*p)*s,n.ph+=n.v*s*2.7,$d(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>al(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,Si(n,"wet",r.position.y<-.9)&&Mr(r.position.x,r.position.z),r.position.y<-2.6)?!0:e>6},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;if(n.hs||(n.hs=Dd(1.3,1),Wt.add(n.hs),n.extra.push(n.hs),n.sh=D1()),e<0){let p=Je(t/cu),d=t*4.2,v=2.1*(1-In(p));if(n.sh.position.x=n.x+Math.cos(d)*v,n.sh.position.z=n.z+Math.sin(d)*v,n.sh.scale.set(1+1.6*p,1,2.4+.9*p),n.sh.rotation.y=-d,r.position.set(n.x,-14,n.z),p>.55&&(Mt.shake=Math.max(Mt.shake,.12*(p-.55)),Ro(n,s,30))){let m=Math.random()*6.28;Be(n.x+Math.cos(m)*1.1,.05,n.z+Math.sin(m)*1.1,Math.cos(m),1.6,Math.sin(m),.11,.5)}return}Si(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-Mt.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let c=1.2-20*(e-.5)**2,l=-40*(e-.5),h=Je((e-.2)/.09),f=e>.42&&e<.8?Math.max(0,Math.sin(e*26))*.2:0;if(r.position.set(n.x,c,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(e*3),Gt(a.jaw,"x",.78*(1-In(h))+f,34,s),Gt(a.head,"x",-.34*(1-In(h))-f*.4,34,s),Gt(a.tail,"x",Je(l*.025,-.4,.4),9,s),Gt(a.fluke,"x",Je(l*.04,-.6,.6)+.25*Math.sin(e*13),9,s),Gt(a.pecL,"z",.5-l*.02,8,s),Gt(a.pecR,"z",-.5+l*.02,8,s),Si(n,"burst",e>.06)){n.hs.position.set(n.x,0,n.z),Mr(n.x,n.z);for(let p=0;p<80;p++){let d=Math.random()*6.28,v=1.2+Math.random()*3;Be(n.x+Math.cos(d)*1.15,.1,n.z+Math.sin(d)*1.15,Math.cos(d)*v,3+Math.random()*6,Math.sin(d)*v,.2,1.1)}}if(n.res==="eaten"){if(e<.27){r.updateMatrixWorld(!0);let p=lu(a.head,0,-.1,.75);o.y=Math.max(0,p.y-.25),o.big=o.bigTo=1-.25*Je(e/.27),o.spin=e*3,o.scared=1,o.pose(i,s)}if(Si(n,"gone",e>=.27)){o.show(!1);let p=c+2.2;Io(n.x,p,n.z,30,.8),Po(n.x,p,n.z,14)}if(e>.3&&e<.8&&Ro(n,s,22)&&Io(n.x,c+2.1,n.z,3,.7),Si(n,"cr",e>.55)){Bi("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let p=0;p<4;p++){let d=Math.random()*6.28;hu(n.x+Math.cos(d)*1.9,n.z+Math.sin(d)*1.9,.4+Math.random()*.6)}}Si(n,"bp",e>1.9)&&(Bi("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),Yd(n.x,.1,n.z,8,.9),Po(n.x,.5,n.z,6))}return Si(n,"back",e>1)&&Mr(n.x,n.z),c<-7&&(r.visible=!1),n.hs.set(e>.06?Math.min(1,.55+(e-.06)*5)*(1-In(Je((e-2.5)/.9))):0,e-.06,i),e>3.45},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=D1(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let c=-Math.sin(n.az),l=-Math.cos(n.az),h=(m,g,u)=>{Gt(a.wiL,"z",m,u,s),Gt(a.wiR,"z",-m,u,s),Gt(a.woL,"z",g,u,s),Gt(a.woR,"z",-g,u,s)},f=(m,g)=>{Gt(a.wiL,"y",m,g,s),Gt(a.wiR,"y",-m,g,s),Gt(a.woL,"y",m*1.4,g,s),Gt(a.woR,"y",-m*1.4,g,s)},p=2.12;if(e<0){let m=Je(t/cu),g=1-m,u=2*m*g,x=g*g;r.position.set(n.x-c*(10*x+2.6*u),p*m*m+9.5*x+2.7*u,n.z-l*(10*x+2.6*u)),r.rotation.y=Math.atan2(c,l);let y=In(Je((m-.72)/.28));Gt(r.b,"x",.62*(1-m)-.55*y,14,s),Gt(r.b,"z",.35*Math.sin(m*3)*g,10,s),h(-.12*(1-y)+.75*y,.1+.25*y,13),f(.55*(1-y),10);for(let M of["legL","legR"])Gt(a[M],"x",y?-.75*y:.9,16,s);Gt(a.head,"x",-.35*g+.3*y,10,s),Gt(a.jaw,"x",.35*y,14,s),Gt(a.tail,"x",-.45*y,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*m,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(e<1.6?19:15);let d=4.5*e+1.5*e*e,v=Math.sin(n.wp);r.position.set(n.x+c*d,p+1.5*e+1.6*e*e-.13*v*Je(e*4),n.z+l*d),e<.1&&(r.position.y-=.1*Math.sin(e*31)),h(.18+.72*v,.5*Math.sin(n.wp-1.05),34),f(.1-.18*Math.cos(n.wp),20),Gt(r.b,"x",-.38+.06*v,7,s),Gt(r.b,"z",0,6,s),Gt(a.tail,"x",.12+.1*v,10,s),Gt(a.head,"x",.25,8,s),Gt(a.jaw,"x",e<.3||e>1.05&&e<1.4?.4:.05,14,s);for(let m of["legL","legR"])Gt(a[m],"x",n.res==="eaten"&&e<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-e),1,Math.max(.01,1.7-e*.5)),n.res==="eaten"){if(Si(n,"ftt",!0)){let m=xw();m.position.set(n.x,0,n.z),m.rotation.y=o.yaw,Wt.add(m),n.extra.push(m),n.y0=o.yaw}e<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(e*9),o.spin=-.28*Je(e*3)+.2*Math.sin(e*11),o.scared=1,o.pose(i,s),Ro(n,s,30)&&(Be(o.x+ln()*.2,o.y+.1,o.z+ln()*.2,ln()*.5,0,ln()*.5,.13,.8,Qd,11),Math.random()<.16&&hu(o.x+ln()*.4,o.z+ln()*.4,.22+Math.random()*.35))):Si(n,"gone",!0)&&(o.show(!1),Bi("RIP!",o.x,o.y+1.6,o.z,2.4),Io(o.x,o.y+.6,o.z,34,.7),Po(o.x,o.y+.7,o.z,20),Yd(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return e>2.6}];function k1(n,t){ww.forEach(e=>e.tick(n,t)),Lo=Lo.filter(e=>(e.t+=t,e.hit===null&&(e.k.dead||(e.x=e.k.x,e.z=e.k.z),e.t>cu+1.4)||Ew[e.kind](e,e.t,e.hit===null?-1:e.t-e.hit,n,t)?(jd(e),!1):!0)),ul.forEach(e=>{e.t>1||(e.t+=t*6,e.scale.setScalar(e.s*Math.min(1,e.t)*(1+.15*Math.sin(Math.min(1,e.t)*Math.PI))))}),uu=uu.filter(e=>{if(e.t+=t,e.t>1.05)return Wt.remove(e),!1;let i=Math.min(1,e.t*9);return e.scale.setScalar(Math.max(.01,e.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-e.t)*7))),e.position.y+=t*.35,!0}),Kd=Kd.filter(e=>{if(e.t+=t,e.t>2.6)return Wt.remove(e),!1;if(e.v){let[i,,s]=e.v;e.v[1]-=13*t,e.position.x+=i*t,e.position.y+=e.v[1]*t,e.position.z+=s*t,e.rotation.x+=e.r[0]*t,e.rotation.z+=e.r[1]*t,e.position.y<.06&&Math.hypot(e.position.x,e.position.z)<al(e.position.x,e.position.z)&&(e.position.y=.06,e.v[1]<-2.5?e.v=[i*.5,-e.v[1]*.35,s*.5]:(e.v=null,e.rotation.x=Math.PI/2))}return e.scale.setScalar(Math.min(1,(2.6-e.t)*4)),!0})}var Vn=(n,t={})=>new Ht({color:n,roughness:.68,...t}),ni=Vn("#e2452f"),Qn=Vn("#eef3f5"),wi=Vn("#2b3a44",{roughness:.5}),br=Vn("#f2b61f"),fl=Vn("#f4f9fc",{roughness:.92}),Do=Vn("#9aa9b3",{metalness:.55,roughness:.35}),pl=Vn("#a8743f"),pu=Vn("#2f7df0"),op=Vn("#1fb574"),yu=Vn("#f27a2c"),zi=n=>new Ht({color:n,emissive:n,emissiveIntensity:1.3,roughness:.4}),sp=new it("#8e9ba3"),Aw=new it("#ffd36b"),Cw=2.85,ap=4.15,V1=7.7,Ns=n=>Math.PI/2-n*Math.PI/3,Fo=(n,t=Cw)=>{let e=Ns(n);return[Math.cos(e)*t,Math.sin(e)*t]};function xt(n,t,e=0,i=0,s=0,r){let o=new Qt(n,t);return o.position.set(e,i,s),o.castShadow=o.receiveShadow=!0,(r||null)?.add(o),o}var oe=(n,t,e)=>new Ye(n,t,e),cn=(n,t,e,i=14)=>new It(n,t,e,i),Rw=[function(t){let e=xt(new mt(1.15,28,14,0,Math.PI*2,0,Math.PI/2),fl,0,0,0,t);for(let a=1;a<4;a++)xt(new Zt(1.15*Math.cos(a*.38),.018,6,40),Vn("#d6e6ee"),0,1.15*Math.sin(a*.38),0,t).rotation.x=Math.PI/2;xt(cn(.46,.46,.9,18),fl,0,.02,.95,t).rotation.x=Math.PI/2,xt(new Qs(.3,16),wi,0,.16,1.405,t);let i=xt(cn(.035,.04,2.6),Do,-.95,1.3,.2,t),s=new jt;s.position.set(-.95,2.35,.2),t.add(s);let r=xt(new rn(.75,.48,8,1),new Ht({color:"#f2b61f",side:Me,roughness:.8}),.38,0,0,s),o=zi("#ffd36b");return xt(new mt(.11,12,8),o,0,1.17,0,t),{glow:o,tick(a,c){let l=r.geometry.attributes.position;for(let h=0;h<l.count;h++){let f=l.getX(h);l.setZ(h,Math.sin(a*(4+c*8)+f*6)*.07*(f+.38))}l.needsUpdate=!0,s.rotation.y=Math.sin(a*.7)*.3+c*a*6},top:[0,1.3,0]}},function(t){xt(oe(1.7,1.1,1.3),ni,0,.55,0,t),xt(oe(1.86,.12,1.46),Qn,0,1.16,0,t),xt(oe(1.7,.1,1.3),fl,.05,1.27,-.02,t),xt(oe(.42,.72,.04),wi,-.3,.36,.66,t);let e=zi("#ffd36b");xt(oe(.42,.28,.04),e,.42,.72,.66,t),xt(cn(.12,.15,.75),wi,-.5,1.55,-.25,t);let i=new jt;i.position.set(1.05,0,-.55),t.add(i),xt(cn(.045,.06,2.5),Do,0,1.25,0,i);let s=new jt;s.position.set(0,2.5,.08),i.add(s),xt(new mt(.08,10,8),Qn,0,0,0,s);for(let a=0;a<3;a++){let c=xt(oe(.09,.8,.03),Qn,0,.4,0),l=new jt;l.rotation.z=a*2.094,l.add(c),s.add(l)}let r=0,o=0;return{glow:e,tick(a,c,l){if(o+=l*(2+c*14),s.rotation.z=o,(r-=l)<0){r=c>.1?.05:.35;let h=t.localToWorld(new L(-.5,1.95,-.25));Wt.worldToLocal(h),Be(h.x,h.y,h.z,(Math.random()-.5)*.4,1+c*2,(Math.random()-.5)*.4,.16+c*.1,1.4,c>.1?Iw:sp,-.6)}},top:[0,1.25,0]}},function(t){xt(oe(1.1,.85,1),Qn,0,.42,0,t),xt(oe(1.12,.14,1.02),ni,0,.62,0,t),xt(oe(1.05,.08,.95),fl,0,.89,0,t),xt(oe(.36,.6,.04),wi,0,.3,.51,t);let e=new jt;e.position.set(0,.85,-.15),t.add(e);for(let[c,l]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){let h=xt(cn(.025,.03,3.1,6),ni,c*.55,1.55,l*.55,e);h.rotation.z=-c*.1,h.rotation.x=l*.1}for(let c=.3;c<3;c+=.42)xt(oe(.34-c*.07,.035,.34-c*.07),Qn,0,c,0,e);let i=zi("#ff4b3a");xt(new mt(.09,10,8),i,0,3.15,0,e);let s=new jt;s.position.set(0,2,.18),e.add(s),xt(new mt(.5,18,8,0,Math.PI*2,0,.9),new Ht({color:"#eef3f5",side:Me,roughness:.5}),0,-.38,0,s).rotation.x=0,s.rotation.x=1.1,xt(cn(.02,.02,.5,6),Do,0,.1,0,s);let r=[],o=new be({color:"#7fe0ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let c=0;c<3;c++){let l=new Qt(new Zt(.3,.03,6,30),o.clone());l.position.set(0,3.15,0),l.rotation.x=Math.PI/2,e.add(l),r.push(l)}let a=1.1;return{glow:i,tick(c,l,h,f){i.emissiveIntensity=(Math.sin(c*4)>0?1.6:.2)+l*3,s.rotation.y+=((f.aim||0)-s.rotation.y)*Math.min(1,h*3),r.forEach((p,d)=>{let v=l*3-d*.25,m=Math.max(0,Math.min(1,1-v));p.scale.setScalar(1+(1-m)*5),p.material.opacity=l>0&&v>0&&v<1?.8*m:0})},top:[0,4,-.15]}},function(t){xt(oe(2,1.2,.12),pl,0,.6,-.6,t),xt(oe(.12,1.2,1.2),pl,-.95,.6,0,t),xt(oe(.12,1.2,1.2),pl,.95,.6,0,t);let e=xt(oe(2.2,.1,1.5),pu,0,1.28,0,t);e.rotation.x=.12;let i=[ni,pu,br,op],s=oe(.36,.36,.36);[[-.55,.18,-.25,0],[-.15,.18,-.25,1],[-.35,.54,-.25,2],[.45,.18,.1,3],[.45,.54,.1,0]].forEach(([l,h,f,p])=>xt(s,i[p],l,h,f,t).rotation.y=l*7%.4);for(let l of[.1,.3])xt(cn(.14,.14,.34),yu,l,.17,.35,t);let r=new jt;r.position.set(1.25,0,.5),t.add(r),xt(cn(.06,.08,1.9),br,0,.95,0,r);let o=new jt;o.position.y=1.85,r.add(o),xt(oe(1.2,.09,.09),br,-.45,0,0,o),xt(cn(.008,.008,.5,4),wi,-.95,-.25,0,o);let a=xt(s,ni,-.95,-.62,0,o),c=zi("#ffd36b");return xt(oe(.5,.08,.08),c,0,1.18,.55,t),{glow:c,tick(l,h,f,p){o.rotation.y+=((p.swing||0)-o.rotation.y)*Math.min(1,f*2.5),a.position.y=-.62+Math.sin(l*1.3)*.03},top:[0,1.4,0]}},function(t){let e=new jt;e.position.y=.55,t.add(e),xt(oe(2.1,.85,1),ni,0,.42,0,e),xt(oe(2.12,.1,1.02),Qn,0,.62,0,e),xt(oe(2.16,.08,1.06),Qn,0,.88,0,e),xt(oe(2,.1,.95),fl,.02,.97,0,e);for(let[r,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])xt(cn(.05,.05,.55,6),wi,r,-.27,o,e);let i=zi("#ffd36b");for(let r of[-.6,0,.6])xt(oe(.32,.26,.04),i,r,.36,.51,e);xt(oe(.34,.65,.04),wi,.85,.3,.51,e);for(let r=0;r<3;r++)xt(oe(.4,.06,.16),Do,.85,-.1-r*.15,.62+r*.13,e);xt(cn(.02,.02,.8,5),Do,-.8,1.3,-.2,e);let s=0;return{glow:i,tick(r,o,a){if((s-=a)<0){s=.5;let c=t.localToWorld(new L(.5,1.5,-.3));Wt.worldToLocal(c),Be(c.x,c.y,c.z,0,.6,0,.1,1.2,sp,-.4)}},top:[0,1.5,0]}},function(t){let e=new gi(1.05,1),i=xt(e,new Ht({color:"#f4f8fa",flatShading:!0,roughness:.5}),0,.05,0,t);i.scale.y=.92,xt(cn(1,1.02,.22,24),pu,0,.11,0,t),xt(oe(.4,.62,.3),Qn,0,.31,.92,t),xt(oe(.28,.5,.04),wi,0,.27,1.08,t);let s=zi("#8fe8ff");xt(new mt(.16,10,8),s,0,1.05,0,t);let r=new jt;t.add(r),xt(new mt(.32,16,12),Qn,0,0,0,r),xt(oe(.12,.1,.12),yu,0,-.42,0,r);let o=xt(cn(.006,.006,1,4),wi,0,0,0,t);return{glow:s,tick(a,c,l,h){h.fly=h.fly?h.fly+l:0;let f=h.fly?h.fly*h.fly*1.4:0;r.position.set(1.15+Math.sin(a*.8)*.06,2.3+Math.sin(a*1.1)*.08+f,-.2),o.visible=!h.fly,o.position.set(1.15,1.15+.58,-.2),o.scale.y=1.15,h.fly>7&&(h.fly=0)},top:[0,1.2,0]}}],Iw=new it("#4d5961"),kn=null,Gn=[];function H1(){if(kn)return;kn=new jt,Wt.add(kn),Uw();for(let o=0;o<6;o++){let a=new jt,[c,l]=Fo(o),h=Ns(o);a.position.set(c,0,l),a.rotation.y=Math.atan2(Math.cos(h),Math.sin(h)),kn.add(a);let f=new jt;a.add(f);let p=Rw[o](f);Gn.push({g:a,inner:f,...p,pulse:0,shake:0,s:0,on:!1})}let n=new jt;kn.add(n),xt(cn(.05,.06,1.6,8),pl,0,.8,0,n);for(let o=0;o<6;o++){let a=Ns(o),c=xt(oe(.55,.13,.04),[ni,Qn,br,pu,yu,op][o],.3,1.45-o*.17,0),l=new jt;l.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))-Math.PI/2,l.add(c),n.add(l)}let t=Gn[2],e=t.g.localToWorld(new L(0,3.9,-.15));kn.worldToLocal(e);let i=new eo({color:"#2b3a44"}),s=new mt(.045,8,6),r=["#ff5a4a","#ffd36b","#7fe0ff","#9dff8a"].map(o=>new be({color:o,toneMapped:!1}));for(let o of[0,1,3,4,5]){let a=Gn[o].g.localToWorld(new L(...Gn[o].top));kn.worldToLocal(a);let c=[];for(let l=0;l<=12;l++){let h=l/12,f=e.clone().lerp(a,h);if(f.y-=Math.sin(h*Math.PI)*.55,c.push(f),l&&l<12){let p=new Qt(s,r[l%4]);p.position.copy(f),p.position.y-=.05,kn.add(p)}}kn.add(new _a(new pe().setFromPoints(c),i))}for(let[o,a]of[[1.2,-1.3],[1.45,-1.1],[-1.6,1]])xt(cn(.17,.17,.42),yu,o,.21,a,kn)}function W1(n){Gn.forEach((t,e)=>{t.on=e<n,t.glow.emissiveIntensity=t.on?1.3:.12})}function lp(n,t){let e=Gn[n];if(!e)return;let i=e.g.position;if(t)e.pulse=1,e.s=1,bi(i.x,1.6,i.z,10,2.2),n===3&&(e.swing=(e.swing||0)+Math.PI/2),n===2&&(e.aim=(Math.random()-.5)*2);else{e.shake=1;for(let s=0;s<12;s++)Be(i.x+(Math.random()-.5),1.2,i.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,.2,.9,sp,1)}}function X1(){let n=Gn[5];n&&!n.fly&&(n.fly=.001)}function cp(){Gn.forEach((n,t)=>{n.pulse=1,n.s=1.4;let e=n.g.position;bi(e.x,2,e.z,16,3)})}var ml=[],Pw=new it("#ffe27a"),q1=new it("#ff9a4a"),mu=new it("#ffffff"),Lw=new it("#7fe0ff"),Dw=new be({color:"#7fe0ff",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1});function xu(n,t=0){let e=Gn[n],i=e.g.localToWorld(new L(e.top[0],e.top[1]+t,e.top[2]));return Wt.worldToLocal(i),i}function G1(n,t){let e=new Qt(new Zt(.25,.035,6,32),Dw.clone());e.material.color.set(t),e.position.copy(n),e.rotation.x=Math.PI/2,Wt.add(e),ml.push({k:"ring",o:e,t:0,T:1})}function Y1(n,t="#ff6b57"){let e=new Qt(new mt(.09,8,6),new be({color:t,toneMapped:!1}));e.position.copy(n),Wt.add(e),ml.push({k:"rocket",o:e,t:0,T:1.1,vy:7,col:t})}function $1(n,t,e=0){let i=Gn[t];if(!i)return;let s=xu(t),r=i.g.position;switch(i.pulse=Math.max(i.pulse,.6),n){case"valve":for(let o=0;o<14;o++)Be(s.x+(Math.random()-.5)*.3,s.y,s.z+(Math.random()-.5)*.3,(Math.random()-.5)*.6,3+Math.random()*2,(Math.random()-.5)*.6,.22,1.3,mu,-.5);break;case"fuse":bi(s.x,s.y,s.z,14,2.4),i.glow.emissiveIntensity=4,setTimeout(()=>{i.glow.emissiveIntensity=i.on?1.3:.12},160);break;case"tuner":case"morse":case"dish":G1(s,n==="morse"?"#ffd36b":"#7fe0ff"),setTimeout(()=>G1(s,"#7fe0ff"),160),n==="dish"&&t===2&&(i.aim=(e-1)*.9);break;case"catch":for(let o=0;o<3;o++)hp([r.x,r.z],[r.x+(Math.random()-.5)*1.6,r.z+(Math.random()-.5)*1.6]);break;case"scale":case"vault":case"stamp":bi(s.x,s.y+.2,s.z,12,2);for(let o=0;o<6;o++)Be(s.x,s.y,s.z,(Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3,.08,1,Pw,3);break;case"bunk":i.glow.emissiveIntensity=.05,setTimeout(()=>{i.glow.emissiveIntensity=i.on?1.3:.12},600);for(let o=0;o<3;o++)setTimeout(()=>Be(s.x,s.y,s.z,.3,.8,0,.12,1.4,mu,-.3),o*200);break;case"heater":for(let o=0;o<10;o++)Be(s.x,s.y,s.z,(Math.random()-.5)*.4,1.6+Math.random(),(Math.random()-.5)*.4,.2,1.4,q1,-.6);break;case"scope":i.glow.emissiveIntensity=4,setTimeout(()=>{i.glow.emissiveIntensity=i.on?1.3:.12},300);for(let o=0;o<8;o++)Be(s.x,s.y,s.z,(Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2,.07,.8,Lw,0);break;case"drill":Mt.shake=Math.max(Mt.shake,.12);for(let o=0;o<16;o++)Be(r.x+(Math.random()-.5),.1,r.z+(Math.random()-.5),(Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3,.07,.7,mu,4);break;case"key":Y1(s);break;case"flags":bi(s.x,s.y+.4,s.z,10,2);break}}var ti=null;function Z1(){ti||(ti=new Qt(new It(.12,.7,30,16,1,!0),new be({color:"#fff3b0",transparent:!0,opacity:0,depthWrite:!1,blending:sr,side:Me,toneMapped:!1})),Wt.add(ti));let n=xu(2);ti.position.set(n.x,n.y+15,n.z),ti.t=4;for(let t=0;t<5;t++)setTimeout(()=>Y1(xu(2),["#ff6b57","#ffd36b","#7fe0ff","#9dff8a","#ff8fd0"][t]),t*250)}var Ke=null;function J1(){if(!Ke){Ke=new jt;let n=xt(new It(.28,.2,2.6,10),Vn("#f4f6f8"),0,0,0,Ke);n.rotation.z=Math.PI/2,xt(oe(.5,.06,3.2),ni,0,.05,0,Ke),xt(oe(.12,.55,.05),ni,-1.15,.3,0,Ke),xt(oe(.3,.05,1.1),ni,-1.15,.1,0,Ke),Ke.visible=!1,Wt.add(Ke)}Ke.visible=!0,Ke.t=0,Ke.drop=!1}var Qe=null,ei=null,No=null,rp="day";function Uw(){if(ei)return;let n=new yn({transparent:!0,depthWrite:!1,blending:sr,side:Me,uniforms:{t:{value:0},a:{value:0}},vertexShader:"varying vec2 vUv; uniform float t; void main(){ vUv=uv; vec3 p=position; p.z+=sin(p.x*.12+t*.4)*3.0; p.y+=sin(p.x*.2+t*.7)*.6; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0); }",fragmentShader:"varying vec2 vUv; uniform float t; uniform float a; void main(){ float band=smoothstep(0.0,.25,vUv.y)*smoothstep(1.0,.35,vUv.y); float w=.55+.45*sin(vUv.x*40.0+t*1.3)*sin(vUv.x*13.0-t*.6); vec3 c=mix(vec3(.15,1.0,.55),vec3(.55,.35,1.0),vUv.y); gl_FragColor=vec4(c*band*w*a,band*w*a*.8); }"});ei=new jt;for(let e=0;e<3;e++){let i=new Qt(new rn(90,14,60,1),n);i.position.set(Math.cos(e*2.1)*30,9+e*2.5,Math.sin(e*2.1)*30),i.lookAt(0,9,0),ei.add(i)}ei.mat=n,Wt.add(ei),No=new jt;let t=new be({color:"#fff6d0",transparent:!0,opacity:.14,depthWrite:!1,blending:sr,side:Me,toneMapped:!1});for(let e=0;e<2;e++){let i=new Qt(new It(.05,1.6,12,16,1,!0),t);i.geometry.translate(0,6,0);let s=new jt;s.add(i),No.add(s)}Wt.add(No)}var _r={},Nw=n=>Fo(n+.5,4.45),Fw={greenhouse(n){xt(oe(1.1,.7,.8),new Ht({color:"#bff5d0",transparent:!0,opacity:.55,roughness:.1}),0,.35,0,n),xt(oe(1.14,.06,.84),Qn,0,.72,0,n);for(let e of[-.3,0,.3])xt(new mt(.13,8,6),op,e,.2,0,n);let t=zi("#9dff8a");t.emissiveIntensity=.6,xt(oe(.9,.04,.04),t,0,.66,.4,n)},helipad(n){xt(cn(.75,.75,.06,24),wi,0,.03,0,n),xt(oe(.12,.02,.6),br,-.18,.07,0,n),xt(oe(.12,.02,.6),br,.18,.07,0,n),xt(oe(.36,.02,.12),br,0,.07,0,n);for(let t=0;t<8;t++){let e=t*.785;xt(new mt(.04,6,4),zi("#ff6b57"),Math.cos(e)*.7,.08,Math.sin(e)*.7,n)}},lamp(n){xt(cn(.05,.07,2.4),Do,0,1.2,0,n);let t=xt(new mt(.24,16,12),zi("#b58cff"),0,2.5,0,n);t.material.emissiveIntensity=2},rocket(n){xt(cn(.5,.55,.12,16),wi,0,.06,0,n),xt(cn(.16,.2,1.1,14),Qn,0,.72,0,n),xt(new Se(.16,.35,14),ni,0,1.44,0,n);for(let t=0;t<3;t++){let e=xt(oe(.04,.3,.22),ni,Math.cos(t*2.09)*.18,.3,Math.sin(t*2.09)*.18,n);e.rotation.y=-t*2.09}},hotel(n){let t=new Ht({color:"#cfefff",transparent:!0,opacity:.8,roughness:.15});for(let[i,s,r,o]of[[-.3,.25,0,.55],[.3,.25,0,.55],[0,.72,0,.6]])xt(oe(o,.5,.6),t,i,s,r,n);let e=zi("#7fe0ff");e.emissiveIntensity=.8,xt(oe(.2,.3,.02),e,0,.2,.31,n)}};function K1(n){if(!kn)return;["greenhouse","helipad","lamp","rocket","hotel"].forEach((e,i)=>{let s=n.includes(e);if(s&&!_r[e]){let r=new jt,[o,a]=Nw(i),c=Ns(i+.5);r.position.set(o,0,a),r.rotation.y=Math.atan2(Math.cos(c),Math.sin(c)),Fw[e](r),kn.add(r),_r[e]=r,r.scale.setScalar(.01),r.grow=0,bi(o,1,a,20,3)}!s&&_r[e]&&(kn.remove(_r[e]),delete _r[e])})}function Bw(n,t){for(let e=ml.length-1;e>=0;e--){let i=ml[e];i.t+=t;let s=i.t/i.T;if(i.k==="ring"&&(i.o.scale.setScalar(1+s*6),i.o.material.opacity=.8*(1-s),i.o.position.y+=t*.6),i.k==="rocket"&&(i.o.position.y+=i.vy*t,i.vy-=4*t,Be(i.o.position.x,i.o.position.y,i.o.position.z,0,-.5,0,.07,.5,q1,0),s>=1)){let r=i.o.position;bi(r.x,r.y,r.z,26,4.2)}s>=1&&(Wt.remove(i.o),i.o.geometry.dispose(),i.o.material.dispose?.(),ml.splice(e,1))}if(ti&&(ti.t=Math.max(0,(ti.t||0)-t),ti.material.opacity=Math.min(.5,ti.t*.3)*(.8+.2*Math.sin(n*20)),ti.visible=ti.t>0),Ke&&Ke.visible){Ke.t+=t;let e=Ke.t/6;if(Ke.position.set(-26+e*52,8.5-Math.sin(e*Math.PI)*1.2,-6+e*8),Ke.rotation.set(Math.sin(n*2)*.05,-.15,0),!Ke.drop&&Ke.position.x>-2){if(Ke.drop=!0,!Qe){Qe=new jt,xt(oe(.45,.45,.45),pl,0,0,0,Qe);let i=xt(new mt(.7,14,6,0,6.283,0,1.3),new Ht({color:"#ff8a3a",side:Me}),0,1.4,0,Qe);i.castShadow=!1,Wt.add(Qe)}Qe.visible=!0,Qe.position.copy(Ke.position),Qe.vy=0}e>1&&(Ke.visible=!1)}if(Qe&&Qe.visible&&(Qe.vy=Math.min(Qe.vy+t*4,1.6),Qe.position.y-=Qe.vy*t,Qe.rotation.y+=t,Qe.position.y<.25)){Qe.visible=!1,bi(Qe.position.x,.6,Qe.position.z,30,3.5);for(let e=0;e<10;e++)Be(Qe.position.x,.3,Qe.position.z,(Math.random()-.5)*3,1,(Math.random()-.5)*3,.2,.9,mu,2)}for(let e in _r){let i=_r[e];if(i.grow<1){i.grow=Math.min(1,i.grow+t*1.6);let s=1+Math.sin(i.grow*Math.PI)*.25;i.scale.setScalar(i.grow*s)}}if(ei){let e=rp==="night"?1:rp==="dusk"?.35:0;ei.mat.uniforms.t.value=n,ei.mat.uniforms.a.value+=(e-ei.mat.uniforms.a.value)*Math.min(1,t),ei.visible=ei.mat.uniforms.a.value>.01;let i=xu(2);No.position.set(i.x,i.y-.2,i.z),No.children.forEach((s,r)=>{s.rotation.set(1+Math.sin(n*.5+r)*.25,n*.45+r*Math.PI,0),s.children[0].material.opacity=.16*ei.mat.uniforms.a.value}),No.visible=e>.3}}var zw=(()=>{let n=new Se(.09,.32,10);n.rotateZ(-Math.PI/2);let t=new Se(.08,.14,3);return t.rotateZ(Math.PI/2),t.translate(-.2,0,0),[n,t]})(),Ow=Vn("#3d8ee8",{roughness:.35,metalness:.2}),gu=[];function hp(n,t,e){let i=new jt;zw.forEach(r=>xt(r,Ow,0,0,0,i)),i.position.set(n[0],1.1,n[1]),Wt.add(i);let s=Math.hypot(t[0]-n[0],t[1]-n[1]);gu.push({g:i,a:n,b:t,t:0,T:.55+s*.06,h:1.4+s*.22,done:e})}var dl=0,gl=0;function j1(n){if(gl=n?1:0,n){for(let t of Gn){let e=t.g.position;Mr(e.x,e.z)}Pd(0,V1,2.4,!0),Uo=2.4,Mt.shake=.5}}function Q1(n,t){for(let e=gu.length-1;e>=0;e--){let i=gu[e];i.t+=t;let s=Math.min(1,i.t/i.T),r=i.a[0]+(i.b[0]-i.a[0])*s,o=i.a[1]+(i.b[1]-i.a[1])*s,a=1.1+Math.sin(s*Math.PI)*i.h;i.g.lookAt(r+(i.b[0]-i.a[0])*.01,a+Math.cos(s*Math.PI)*i.h*.03,o+(i.b[1]-i.a[1])*.01),i.g.position.set(r,a,o),i.g.rotateX(n*20),Math.random()<.5&&Be(r,a,o,0,.2,0,.06,.35,Aw,0),s>=1&&(Wt.remove(i.g),gu.splice(e,1),bi(r,a,o,8,1.6),i.done?.())}dl+=(gl-dl)*Math.min(1,t*(gl?.7:3)),Gn.forEach((e,i)=>{e.g.position.y=-dl*(1.2+i%3*.3),e.g.rotation.z=dl*(i%2?.25:-.2),e.g.rotation.x=dl*.15*(i%3-1)}),Bw(n,t);for(let e of Gn){e.pulse=Math.max(0,e.pulse-t*2.2),e.shake=Math.max(0,e.shake-t*2.5),e.s=Math.max(0,e.s-t*.7);let i=Math.sin(e.pulse*Math.PI*2.5)*e.pulse;e.inner.scale.set(1+i*.07,1-i*.09,1+i*.07),e.inner.rotation.z=Math.sin(n*40)*.05*e.shake,e.tick(n,e.s,t,e)}}var Uo=-1,kw=["day","dusk","night"],Gw=n=>4.75+Math.max(0,n)*.295;function yl(n,t=1){let e=Gw(n),i=kw[(t-1)%3];if(zg(n>0&&n<=3?e:0),gl&&n>=10&&(gl=0),Uo<0||Math.abs(e-Uo)>.01){let s=Uo>0&&e<Uo;Pd(0,V1,e,s),s&&(Mt.shake=Math.max(Mt.shake,.25),Mt.dv-=.6),Uo=e}Qh(i),rp=i}async function ty(){for(let n of["night","dusk","day"])Qh(n),await jh}var Mu=[["red","#e8413c"],["blue","#2f7df0"],["yellow","#f2b61f"],["green","#1fb574"]],ry=["88.5","92.1","97.3","101.9","104.7"],ey=ry.map(Number),_u=["KRILL-1","ORCA-SAT","FISHNET"],dp=["\u2022\u2013","\u2022\u2022\u2013","\u2013\u2022\u2013","\u2013\u2013\u2013"],pp=["Chilly","Cozy","Toasty","Roasting"],bu=["krill","snowflake","germ","fish egg"],oy=["Fish","Iceberg","Party","Help"],ay=["walrus loan","orca merger","seal contract"],xl={valve:{t:"pick",n:5},fuse:{t:"pick",n:4},tuner:{t:"pick",n:5},dish:{t:"pick",n:3},morse:{t:"pick",n:4},catch:{t:"tap",need:3},scale:{t:"pick",n:7},vault:{t:"pick",n:10},bunk:{t:"pick",n:4},heater:{t:"pick",n:4},scope:{t:"pick",n:4},drill:{t:"tap",need:1},key:{t:"tap",need:1},flags:{t:"pick",n:4},stamp:{t:"pick",n:3}},wu=n=>xl[n.k].t,ly=n=>xl[n.k].need||0,cy=n=>xl[n.k].n||2,hy=n=>["vault","morse","tuner","scale","valve"].includes(n.k);function mp(n,t){switch(n.k){case"valve":return String(t+1);case"fuse":case"bunk":return Mu[t][0];case"tuner":return ry[t];case"dish":return _u[t];case"morse":return dp[t];case"scale":case"vault":return String(t);case"heater":return pp[t];case"scope":return bu[t];case"flags":return oy[t];case"stamp":return ay[t];default:return""}}function Tu(n,t){let e=n.n,i=mp(n,t);switch(n.k){case"valve":return`Vent ${e} at ${i}`;case"fuse":return`Plug ${e} into ${i}`;case"tuner":return`Tune ${e} to ${i}`;case"dish":return`Track ${i} on ${e}`;case"morse":return`Send ${i} on ${e}`;case"catch":return`Catch 3 fish with ${e}`;case"scale":return`Weigh ${i} fish on ${e}`;case"vault":return`Open ${e} on ${i}`;case"bunk":return`Put the ${i} penguin to bed in ${e}`;case"heater":return`Set ${e} to ${i}`;case"scope":return`Focus ${e} on the ${i}`;case"drill":return`Drill a core with ${e}`;case"key":return`Turn the key on ${e}`;case"flags":return`Signal ${i} with ${e}`;case"stamp":return`Approve the ${i} on ${e}`}}function uy(n){return{valve:`Vent ${n.n}`,tuner:`Tune ${n.n}`,morse:`Send the signal on ${n.n}`,scale:`Weigh the fish on ${n.n}`,vault:`Open ${n.n}`}[n.k]||Tu(n,0)}var Vw=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),hs=(n,t,e)=>Math.max(t,Math.min(e,n)),ny=n=>{let t=9;for(let e of String(n))t=Math.imul(t^e.charCodeAt(0),2654435761);return()=>((t=Math.imul(t^t>>>15,2246822507)^Math.imul(t^t>>>13,3266489909))>>>0)/4294967296},vu=(n="#3d8ee8")=>`<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="${n}"/><path d="M17 7l5-4v8z" fill="${n}"/><circle cx="6" cy="6" r="1.3" fill="#fff"/></svg>`,iy=n=>`<svg viewBox="0 0 30 36"><ellipse cx="15" cy="21" rx="11" ry="13" fill="#0b2b3c"/><ellipse cx="15" cy="24" rx="7" ry="9" fill="#fff"/><circle cx="11.5" cy="14" r="1.6" fill="#fff"/><circle cx="18.5" cy="14" r="1.6" fill="#fff"/><path d="M13 17h4l-2 2.5z" fill="#ffb21f"/><rect x="6" y="18.5" width="18" height="3.5" rx="1.7" fill="${n}"/></svg>`,Hw=['<g fill="#ff9a8a" stroke="#c4473a" stroke-width="2"><path d="M20 50q30-30 60 0q-30 18-60 0z"/><path d="M80 50l14-8M80 50l14 8M30 56l-6 14M42 58l-3 14M54 58l0 14M66 56l3 14" fill="none"/><circle cx="72" cy="45" r="3" fill="#0b2b3c"/></g>','<g stroke="#bfe9fb" stroke-width="5" stroke-linecap="round"><path d="M50 12v76M17 31l66 38M17 69l66-38"/><path d="M50 24l-8-8M50 24l8-8M50 76l-8 8M50 76l8 8M27 37l-11 0M27 37l-4-10M73 63l11 0M73 63l4 10M27 63l-11 0M27 63l-4 10M73 37l11 0M73 37l4-10"/></g>','<g fill="#8dde6a" stroke="#3c8c2b" stroke-width="2"><circle cx="50" cy="50" r="22"/><path d="M50 28v-12M50 72v12M28 50h-12M72 50h12M35 35l-8-8M65 65l8 8M35 65l-8 8M65 35l8-8" fill="none" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="45" r="4" fill="#0b2b3c"/><circle cx="57" cy="45" r="4" fill="#0b2b3c"/><path d="M42 57q8 6 16 0" fill="none" stroke="#0b2b3c"/></g>','<g><circle cx="50" cy="50" r="26" fill="#ffd36b" stroke="#c98c00" stroke-width="3"/><circle cx="50" cy="50" r="12" fill="#f27a2c"/><circle cx="45" cy="45" r="4" fill="#fff" opacity=".8"/></g>'];function Fs(n,t,e,i){n.addEventListener("pointerdown",s=>{if(t&&t(s)===!1)return;s.preventDefault();try{n.setPointerCapture(s.pointerId)}catch{}let r=s.clientX,o=s.clientY,a=l=>{e?.(l.clientX-r,l.clientY-o,l),r=l.clientX,o=l.clientY},c=l=>{n.removeEventListener("pointermove",a),n.removeEventListener("pointerup",c),n.removeEventListener("pointercancel",c),i?.(l)};n.addEventListener("pointermove",a),n.addEventListener("pointerup",c),n.addEventListener("pointercancel",c)})}function up(n){let t=n.querySelector("canvas"),e=Math.min(2,devicePixelRatio||1),i=t.getBoundingClientRect();t.width=Math.max(10,i.width*e),t.height=Math.max(10,i.height*e);let s=t.getContext("2d");return s.setTransform(e,0,0,e,0,0),{cv:t,x:s,w:i.width,h:i.height}}var Bo=(n,t)=>{let e=n.getBoundingClientRect();return Math.atan2(t.clientX-(e.left+e.width/2),-(t.clientY-(e.top+e.height/2)))},fp=n=>n>Math.PI?n-6.283:n<-Math.PI?n+6.283:n,gp={valve:{html:()=>`<div class="row2"><svg class="gauge" viewBox="0 0 200 112">${[0,1,2,3,4].map(n=>{let t=Math.PI+n*Math.PI/5,e=t+Math.PI/5,i=80;return`<path d="M${100+Math.cos(t)*i} ${100+Math.sin(t)*i}A${i} ${i} 0 0 1 ${100+Math.cos(e)*i} ${100+Math.sin(e)*i}" stroke="${["#5fb6dd","#7fd08a","#f2d34a","#f29a3a","#e8413c"][n]}" stroke-width="20" fill="none"/><text x="${100+Math.cos(t+.31)*56}" y="${100+Math.sin(t+.31)*56+6}" text-anchor="middle" class="gn">${n+1}</text>`}).join("")}<g class="ndl"><path d="M96 100L100 24L104 100z" fill="#0b2b3c"/></g><circle cx="100" cy="100" r="9" fill="#0b2b3c"/></svg><div class="col"><b class="lcd v"></b><button class="bigbtn vent">VENT</button></div></div><div class="steam"></div>`,init(n,t){t.ph=Math.random()*6,t.sp=2.1+Math.random()*.7,t.a=0,t.el.querySelector(".vent").addEventListener("pointerdown",e=>{e.preventDefault();let i=hs(Math.floor(t.a/(Math.PI/5)),0,4);t.set(i),t.sfx("vent");let s=t.el.querySelector(".steam");s.classList.remove("go"),s.offsetWidth,s.classList.add("go")})},frame(n,t,e){t.ph+=e*t.sp,t.a=Math.PI*(.5+.5*Math.sin(t.ph)),t.el.querySelector(".ndl").style.transform=`rotate(${t.a*57.3-90}deg)`,t.text(".v",`SET ${t.v()+1}`)}},fuse:{html:()=>`<div class="fusebox">${Mu.map(([n,t],e)=>`<div class="fslot" data-i="${e}" style="--c:${t}"><i></i><span>${n}</span></div>`).join("")}<div class="fuse"><i></i></div></div>`,init(n,t){let e=t.el.querySelector(".fusebox"),i=t.el.querySelector(".fuse"),s=0,r=0,o=()=>{let a=e.children[t.v()]?.getBoundingClientRect(),c=e.getBoundingClientRect();a&&(i.style.left=a.left-c.left+a.width/2+"px",i.style.top=a.top-c.top+a.height*.42+"px")};t.home=o,requestAnimationFrame(o),Fs(i,()=>{i.classList.add("up"),t.sfx("grab")},(a,c)=>{s+=a,r+=c,i.style.transform=`translate(calc(-50% + ${s}px), calc(-50% + ${r}px)) rotate(${s*.2}deg)`},a=>{i.classList.remove("up");let c=[...e.querySelectorAll(".fslot")].find(l=>{let h=l.getBoundingClientRect();return a.clientX>h.left&&a.clientX<h.right&&a.clientY>h.top-24&&a.clientY<h.bottom+24});s=r=0,i.style.transform="",c&&(t.set(+c.dataset.i),t.sfx("zap"),c.classList.remove("zap"),c.offsetWidth,c.classList.add("zap")),o()})},frame(n,t){t.lastV!==t.v()&&(t.lastV=t.v(),t.home?.())}},tuner:{html:()=>'<div class="scr"><canvas></canvas><b class="lcd f"></b><i class="led"></i></div><div class="strip"><div class="ticks"></div><i class="ptr"></i></div>',init(n,t){t.f=ey[t.v()],t.hold=0,Fs(t.el.querySelector(".strip"),()=>t.sfx("grab"),e=>{t.f=hs(t.f-e*.035,87.5,108)}),t.cv=up(t.el)},frame(n,t,e){let i=0,s=99;ey.forEach((p,d)=>{let v=Math.abs(p-t.f);v<s&&(s=v,i=d)});let r=s<.18;t.hold=r?t.hold+e:0,r&&t.hold>.7&&t.v()!==i&&(t.set(i),t.sfx("lock"));let o=r&&t.v()===i;t.text(".f",t.f.toFixed(1)+" MHz"),t.el.querySelector(".led").classList.toggle("on",o),t.el.querySelector(".ticks").style.backgroundPositionX=`${-t.f*40}px`;let{x:a,w:c,h:l}=t.cv;a.clearRect(0,0,c,l),a.strokeStyle=o?"#7dffa8":"#7fe0ff",a.lineWidth=2.5,a.beginPath();let h=hs(s/1.5,0,1),f=performance.now()/1e3;for(let p=0;p<=c;p+=3){let d=l/2+Math.sin(p/c*6.283*3+f*6)*l*.28*(1-h*.6)+(Math.random()-.5)*l*.8*h;p?a.lineTo(p,d):a.moveTo(p,d)}a.stroke()}},dish:{html:()=>'<div class="scr radar"><canvas></canvas><b class="lcd s"></b></div>',init(n,t){t.cv=up(t.el),t.cx=.5,t.cy=.5,t.hold=[0,0,0];let e=ny(n.i);t.orb=_u.map(()=>[e()*6,.3+e()*.3,.5+e()*.5,e()*6]);let i=t.cv.cv,s=r=>{let o=i.getBoundingClientRect();t.cx=hs((r.clientX-o.left)/o.width,0,1),t.cy=hs((r.clientY-o.top)/o.height,0,1)};Fs(i,r=>{s(r)},(r,o,a)=>s(a))},frame(n,t,e){let{x:i,w:s,h:r}=t.cv,o=performance.now()/1e3;i.clearRect(0,0,s,r),i.strokeStyle="rgba(125,255,168,.25)",i.lineWidth=1;for(let f of[.15,.3,.45])i.beginPath(),i.ellipse(s/2,r/2,s*f,r*f,0,0,7),i.stroke();let a=o*1.8;i.strokeStyle="rgba(125,255,168,.5)",i.beginPath(),i.moveTo(s/2,r/2),i.lineTo(s/2+Math.cos(a)*s*.5,r/2+Math.sin(a)*r*.5),i.stroke();let c=-1;t.orb.forEach(([f,p,d,v],m)=>{let g=f+o*d*.6,u=.5+Math.cos(g)*p*.8,x=.5+Math.sin(g*1.3+v)*p*.75,y=Math.hypot((u-t.cx)*s,(x-t.cy)*r);t.hold[m]=y<24?t.hold[m]+e:Math.max(0,t.hold[m]-e*2),t.hold[m]>1.1&&t.v()!==m&&(t.set(m),t.sfx("lock"),t.hold[m]=0),i.fillStyle=t.v()===m?"#7dffa8":"#ffd36b",i.fillRect(u*s-8,x*r-3,16,6),i.fillRect(u*s-2,x*r-7,4,14),i.font="800 10px Archivo,sans-serif",i.fillText(_u[m],u*s+10,x*r+4),t.hold[m]>.05&&(c=m)}),i.strokeStyle="#ff6b57",i.lineWidth=2;let l=t.cx*s,h=t.cy*r;i.beginPath(),i.arc(l,h,14,0,7),i.moveTo(l-22,h),i.lineTo(l+22,h),i.moveTo(l,h-22),i.lineTo(l,h+22),i.stroke(),c>=0&&(i.strokeStyle="#7dffa8",i.lineWidth=4,i.beginPath(),i.arc(l,h,18,-1.57,-1.57+6.283*t.hold[c]/1.1),i.stroke()),t.text(".s",`TRACKING ${_u[t.v()]}`)}},morse:{html:()=>'<div class="row2"><button class="mkey"><i></i></button><div class="col"><div class="tape2"><span class="buf"></span></div><b class="lcd m"></b><div class="muted2">Short tap \u2022 \xB7 long press \u2013</div></div></div>',init(n,t){t.buf="";let e=t.el.querySelector(".mkey");e.addEventListener("pointerdown",s=>{s.preventDefault(),t.t0=performance.now(),e.classList.add("down"),t.sfx("beepOn")});let i=()=>{if(!t.t0)return;let s=performance.now()-t.t0;t.t0=0,e.classList.remove("down"),t.sfx("beepOff"),t.buf+=s<230?"\u2022":"\u2013",t.last=performance.now()};e.addEventListener("pointerup",i),e.addEventListener("pointerleave",i),e.addEventListener("pointercancel",i)},frame(n,t){if(t.text(".buf",t.buf||"\u2026"),t.text(".m",`SENT ${dp[t.v()]}`),t.buf&&!t.t0&&performance.now()-t.last>900){let e=dp.indexOf(t.buf);e>=0?(t.set(e),t.sfx("lock")):t.sfx("err"),t.flash(e>=0),t.buf=""}}},catch:{html:()=>'<div class="scr sea"><canvas></canvas><b class="lcd n"></b></div>',init(n,t){t.cv=up(t.el),t.fish=[],t.next=0,t.got=0,t.pops=[],t.cv.cv.addEventListener("pointerdown",e=>{e.preventDefault();let i=t.cv.cv.getBoundingClientRect(),s=e.clientX-i.left,r=e.clientY-i.top,o=t.fish.findIndex(a=>Math.hypot(a.x-s,a.y-r)<32);if(o>=0){let a=t.fish.splice(o,1)[0];t.got++,t.tap(1),t.sfx("catch"),t.pops.push({x:a.x,y:a.y,t:0})}else t.sfx("miss")})},frame(n,t,e){let{x:i,w:s,h:r}=t.cv;i.clearRect(0,0,s,r),t.next-=e,t.next<0&&(t.next=.5+Math.random()*.55,t.fish.push({x:24+Math.random()*(s-48),y:r+10,vx:(Math.random()-.5)*90,vy:-Math.sqrt(2*r*3.4*r*(.55+Math.random()*.35))})),i.fillStyle="rgba(127,224,255,.3)";for(let o=0;o<s;o+=18)i.fillRect(o,r-10+Math.sin(o*.1+performance.now()/300)*3,10,12);t.fish=t.fish.filter(o=>(o.vy+=r*3.4*e,o.x+=o.vx*e,o.y+=o.vy*e,i.save(),i.translate(o.x,o.y),i.rotate(Math.atan2(o.vy,o.vx)+Math.PI),i.fillStyle="#ffd36b",i.beginPath(),i.ellipse(0,0,13,7,0,0,7),i.fill(),i.beginPath(),i.moveTo(11,0),i.lineTo(21,-7),i.lineTo(21,7),i.fill(),i.fillStyle="#0b2b3c",i.beginPath(),i.arc(-6,-2,1.8,0,7),i.fill(),i.restore(),o.y<r+30)),t.pops=t.pops.filter(o=>(o.t+=e,i.fillStyle=`rgba(125,255,168,${Math.max(0,1-o.t*2)})`,i.font="400 18px Bagel,sans-serif",i.fillText("+1",o.x-10,o.y-o.t*60),o.t<.5)),t.text(".n",`CAUGHT ${t.got}`)}},scale:{html:()=>`<div class="row2"><button class="pile">${vu()}${vu("#5aa8ff")}${vu()}<span>tap to add</span></button><div class="col"><div class="pan"><div class="fishes"></div><i></i></div><svg class="mini" viewBox="0 0 100 56"><path d="M10 50A40 40 0 0 1 90 50" fill="none" stroke="#cfdde3" stroke-width="8"/><g class="ndl2"><path d="M48 50L50 14L52 50z" fill="#e8413c"/></g><circle cx="50" cy="50" r="5" fill="#0b2b3c"/></svg><b class="lcd w"></b></div></div>`,init(n,t){t.a=0,t.va=0,t.el.querySelector(".pile").addEventListener("pointerdown",e=>{e.preventDefault(),t.v()<6&&(t.set(t.v()+1),t.sfx("plop"),t.va+=3)}),t.el.querySelector(".pan").addEventListener("pointerdown",e=>{e.preventDefault(),t.v()>0&&(t.set(t.v()-1),t.sfx("plop"),t.va-=3)})},frame(n,t,e){let i=(t.v()/6-.5)*2.6;t.va+=(i-t.a)*60*e,t.va*=Math.pow(.02,e),t.a+=t.va*e,t.el.querySelector(".ndl2").style.transform=`rotate(${t.a*57.3}deg)`,t.lastV!==t.v()&&(t.lastV=t.v(),t.el.querySelector(".fishes").innerHTML=Array.from({length:t.v()},()=>vu()).join("")||"<em>empty \xB7 tap pan to remove</em>"),t.text(".w",`${t.v()} FISH`)}},vault:{html:()=>`<div class="row2"><div class="dial"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#3b5b6b"/><g class="drot">${[...Array(10)].map((n,t)=>`<text x="${60+Math.sin(t*.628)*42}" y="${60-Math.cos(t*.628)*42+6}" text-anchor="middle" class="dn">${t}</text>`).join("")}<circle cx="60" cy="60" r="26" fill="#5a7c8c"/><rect x="56" y="36" width="8" height="48" rx="4" fill="#8fa8b4"/></g><path d="M54 2h12l-6 10z" fill="#ffc51f"/></svg></div><div class="col"><b class="lcd at"></b><button class="bigbtn open">OPEN</button></div></div>`,init(n,t){t.rot=-t.v()*.628,t.num=t.v();let e=t.el.querySelector(".dial"),i=0;Fs(e,s=>{i=Bo(e,s)},(s,r,o)=>{let a=Bo(e,o);t.rot+=fp(a-i),i=a;let c=(Math.round(-t.rot/.628)%10+10)%10;c!==t.num&&(t.num=c,t.sfx("click"))}),t.el.querySelector(".open").addEventListener("pointerdown",s=>{s.preventDefault(),t.set(t.num),t.sfx("clunk"),t.flash(!0)})},frame(n,t){t.el.querySelector(".drot").style.transform=`rotate(${t.rot*57.3}deg)`,t.text(".at",`DIAL ${t.num} \xB7 OPEN ${t.v()}`)}},bunk:{html:()=>`<div class="bunks"><div class="bed"><div class="sleeper"></div><i class="blanket"></i><b class="zzz">z z z</b></div><div class="queue">${Mu.map(([n,t],e)=>`<div class="pg" data-i="${e}">${iy(t)}</div>`).join("")}</div></div>`,init(n,t){let e=t.el.querySelector(".bed");t.el.querySelectorAll(".pg").forEach(i=>{let s=0,r=0;Fs(i,()=>{i.classList.add("up"),t.sfx("grab")},(o,a)=>{s+=o,r+=a,i.style.transform=`translate(${s}px,${r}px) scale(1.15)`},o=>{i.classList.remove("up"),i.style.transform="",s=r=0;let a=e.getBoundingClientRect();o.clientX>a.left-14&&o.clientX<a.right+14&&o.clientY>a.top-24&&o.clientY<a.bottom+24&&(t.set(+i.dataset.i),t.sfx("plop"))})})},frame(n,t){t.lastV!==t.v()&&(t.lastV=t.v(),t.el.querySelector(".sleeper").innerHTML=iy(Mu[t.v()][1]),t.el.querySelectorAll(".pg").forEach(e=>e.classList.toggle("gone",+e.dataset.i===t.v())))}},heater:{html:()=>`<div class="therm"><div class="zones">${pp.map((n,t)=>`<span>${n}</span>`).join("")}</div><div class="merc"><i></i></div><div class="row2"><button class="bigbtn heat">HOLD TO HEAT</button><b class="lcd h"></b></div></div>`,init(n,t){t.T=t.v()*25+12,t.hold=0;let e=t.el.querySelector(".heat");e.addEventListener("pointerdown",s=>{s.preventDefault(),t.on=1,e.classList.add("down"),t.sfx("heat")});let i=()=>{t.on=0,e.classList.remove("down")};e.addEventListener("pointerup",i),e.addEventListener("pointerleave",i),e.addEventListener("pointercancel",i)},frame(n,t,e){t.T=hs(t.T+(t.on?38:-17)*e,0,100);let i=Math.min(3,Math.floor(t.T/25));t.hold=i===t.z?t.hold+e:0,t.z=i,t.hold>1.2&&t.v()!==i&&(t.set(i),t.sfx("lock")),t.el.querySelector(".merc i").style.width=t.T+"%",t.el.querySelectorAll(".zones span").forEach((s,r)=>{s.classList.toggle("cur",r===i),s.classList.toggle("set",r===t.v()),s.style.setProperty("--p",r===i&&t.v()!==i?Math.min(1,t.hold/1.2):0)}),t.text(".h",`SET ${pp[t.v()].toUpperCase()}`)}},scope:{html:()=>'<div class="row2"><div class="lens"><svg viewBox="0 0 100 100" class="spec"></svg></div><div class="col"><div class="strip focus"><div class="ticks"></div><i class="ptr"></i></div><b class="lcd sp"></b><div class="muted2">Drag the focus strip</div></div></div>',init(n,t){let e=ny(n.i);t.stops=bu.map((i,s)=>.08+s*.28+e()*.06),t.pos=t.stops[t.v()],t.hold=0,Fs(t.el.querySelector(".focus"),()=>t.sfx("grab"),i=>{t.pos=hs(t.pos+i/600,0,1)})},frame(n,t,e){let i=0,s=9;t.stops.forEach((a,c)=>{let l=Math.abs(a-t.pos);l<s&&(s=l,i=c)});let r=Math.min(10,s*160);t.hold=r<.9?t.hold+e:0,t.hold>.6&&t.v()!==i&&(t.set(i),t.sfx("lock"));let o=t.el.querySelector(".spec");o.dataset.j!==String(i)&&(o.dataset.j=i,o.innerHTML=Hw[i]),o.style.filter=`blur(${r.toFixed(1)}px)`,t.el.querySelector(".focus .ticks").style.backgroundPositionX=`${-t.pos*600}px`,t.text(".sp",r<.9?`SHARP: ${bu[i].toUpperCase()}`:`ON: ${bu[t.v()].toUpperCase()}`)}},drill:{html:()=>'<div class="row2"><div class="crank"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#5a7c8c"/><circle cx="50" cy="50" r="33" fill="#3b5b6b"/><g class="arm"><rect x="46" y="12" width="8" height="40" rx="4" fill="#dfe9ee"/><circle cx="50" cy="14" r="11" fill="#e8413c"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg></div><div class="col"><div class="bar2"><span>DEPTH</span><i class="dep"></i></div><div class="bar2 hot"><span>HEAT</span><i class="ht"></i></div><b class="lcd d"></b></div></div>',init(n,t){t.rot=0,t.dep=0,t.heat=0,t.jam=0;let e=t.el.querySelector(".crank"),i=0;Fs(e,s=>{i=Bo(e,s)},(s,r,o)=>{let a=Bo(e,o),c=fp(a-i);i=a,!(t.jam>0)&&(t.rot+=c,t.dep+=Math.abs(c)/(6.283*3),t.heat+=Math.abs(c)*8,Math.random()<.3&&t.sfx("grind"),t.dep>=1&&(t.dep=0,t.tap(1),t.sfx("core"),t.flash(!0)))})},frame(n,t,e){t.heat=Math.max(0,t.heat-30*e),t.heat>100&&t.jam<=0&&(t.jam=1.6,t.sfx("err")),t.jam>0&&(t.jam-=e,t.jam<=0&&(t.heat=40)),t.el.querySelector(".arm").style.transform=`rotate(${t.rot}rad)`,t.el.querySelector(".dep").style.width=t.dep*100+"%",t.el.querySelector(".ht").style.width=Math.min(100,t.heat)+"%",t.el.classList.toggle("jam",t.jam>0),t.text(".d",t.jam>0?"OVERHEATED!":"CRANK \xB7 NOT TOO FAST")}},key:{html:()=>'<div class="row2"><div class="keyhole"><div class="plate"><i class="slot"></i></div><div class="kkey"><svg viewBox="0 0 40 90"><circle cx="20" cy="18" r="15" fill="#f2b61f" stroke="#c98c00" stroke-width="3"/><circle cx="20" cy="18" r="5" fill="#3b5b6b"/><rect x="16" y="30" width="8" height="52" fill="#f2b61f"/><rect x="24" y="60" width="8" height="6" fill="#f2b61f"/><rect x="24" y="72" width="6" height="6" fill="#f2b61f"/></svg></div></div><div class="col"><b class="lcd k"></b><div class="muted2">Drag the key down, then turn it</div></div></div>',init(n,t){t.st=0,t.dy=0,t.ang=0;let e=t.el.querySelector(".kkey"),i=t.el.querySelector(".keyhole"),s=0;Fs(e,r=>{s=Bo(i,r)},(r,o,a)=>{if(t.st===0)t.dy=hs(t.dy+o,0,46),t.dy>=44&&(t.st=1,t.sfx("click"));else if(t.st===1){let c=Bo(i,a);t.ang=hs(t.ang+fp(c-s)*57.3,0,95),s=c,t.ang>85&&(t.st=2,t.tap(1),t.sfx("launch"),t.flash(!0),setTimeout(()=>{t.st=0,t.dy=0,t.ang=0},900))}},()=>{t.st===0&&(t.dy=0),t.st===1&&t.ang<85&&(t.ang=0)})},frame(n,t){t.el.querySelector(".kkey").style.transform=`translateY(${t.dy}px) rotate(${t.ang}deg)`,t.text(".k",t.st===2?"LAUNCHED!":t.st===1?"NOW TURN IT":"INSERT KEY")}},flags:{html:()=>'<div class="row2"><div class="sema"><svg viewBox="0 0 120 110"><g class="armL"><rect x="30" y="58" width="30" height="5" rx="2" fill="#0b2b3c"/><path d="M24 44h16v16H24z" fill="#e8413c"/></g><g class="armR"><rect x="60" y="58" width="30" height="5" rx="2" fill="#0b2b3c"/><path d="M80 44h16v16H80z" fill="#f2b61f"/></g><ellipse cx="60" cy="72" rx="20" ry="26" fill="#0b2b3c"/><ellipse cx="60" cy="78" rx="12" ry="17" fill="#fff"/><circle cx="54" cy="58" r="2.4" fill="#fff"/><circle cx="66" cy="58" r="2.4" fill="#fff"/><path d="M57 63h6l-3 4z" fill="#ffb21f"/></svg><button class="hl" aria-label="left flag"></button><button class="hr" aria-label="right flag"></button></div><div class="col"><b class="lcd p"></b><div class="muted2">Tap a wing to raise or lower its flag</div></div></div>',init(n,t){t.el.querySelector(".hl").addEventListener("pointerdown",e=>{e.preventDefault(),t.set(t.v()^1),t.sfx("flap")}),t.el.querySelector(".hr").addEventListener("pointerdown",e=>{e.preventDefault(),t.set(t.v()^2),t.sfx("flap")})},frame(n,t){let e=t.v();t.el.querySelector(".armL").style.transform=`rotate(${e&1?60:-25}deg)`,t.el.querySelector(".armR").style.transform=`rotate(${e&2?-60:25}deg)`,t.text(".p",`SIGNAL: ${oy[e].toUpperCase()}`)}},stamp:{html:()=>'<div class="row2"><div class="memos"><button class="prev" aria-label="previous memo">\u2039</button><div class="memo"><small>MEMO</small><b class="mt"></b><i class="stampmark">APPROVED</i></div><button class="next" aria-label="next memo">\u203A</button></div><button class="bigbtn stampb">STAMP</button></div>',init(n,t){t.cur=(t.v()+1)%3;let e=t.el.querySelector(".memo"),i=r=>{t.cur=(t.cur+r+3)%3,t.sfx("flap"),e.classList.remove("slide"),e.offsetWidth,e.classList.add("slide")};t.el.querySelector(".prev").addEventListener("pointerdown",r=>{r.preventDefault(),i(-1)}),t.el.querySelector(".next").addEventListener("pointerdown",r=>{r.preventDefault(),i(1)});let s=0;e.addEventListener("pointerdown",r=>{s=r.clientX}),e.addEventListener("pointerup",r=>{let o=r.clientX-s;Math.abs(o)>30&&i(o<0?1:-1)}),t.el.querySelector(".stampb").addEventListener("pointerdown",r=>{r.preventDefault(),t.set(t.cur),t.sfx("stamp");let o=t.el.querySelector(".stampmark");o.classList.remove("slam"),o.offsetWidth,o.classList.add("slam")})},frame(n,t){t.text(".mt",ay[t.cur].replace(/^./,e=>e.toUpperCase())),t.el.querySelector(".stampmark").classList.toggle("on",t.cur===t.v())}}},Su=[];function fy(n){return`<div class="stn">${n.c.map(t=>`<div class="ctl" data-k="${t.k}" data-c="${t.i}"><label><span class="tape">${Vw(t.n)}</span><i class="lamp"></i></label><div class="gbody">${gp[t.k].html(t)}</div></div>`).join("")}</div>`}function dy(n,t,e,i){Su.length=0;for(let s of t.c){let r=n.querySelector(`.ctl[data-c="${s.i}"]`);if(!r)continue;let o={el:r,c:s,v:()=>+(e.c[s.i]||0),set:a=>{e.c[s.i]=a,i("set",s.i,s.k),sy(r)},tap:a=>{e.t[s.i]=(e.t[s.i]||0)+a,i("tap",s.i,s.k),sy(r)},sfx:a=>i("sfx",s.i,a),text:(a,c)=>{let l=r.querySelector(a);l&&l.textContent!==c&&(l.textContent=c)},flash:a=>{r.classList.remove("good","bad"),r.offsetWidth,r.classList.add(a?"good":"bad")}};gp[s.k].init(s,o),Su.push(o)}}function sy(n){let t=n.querySelector(".lamp");t.classList.remove("blink"),t.offsetWidth,t.classList.add("blink")}function py(n){for(let t of Su)t.el.isConnected&&gp[t.c.k].frame(t.c,t,n)}function my(n,t){for(let e of Su){let i=e.c.i===t;e.el.classList.toggle("stolen",i);let s=e.el.querySelector(".tape"),r=i?"??? (a skua took it)":e.c.n;s.textContent!==r&&(s.textContent=r)}}var et=n=>document.querySelector(n),Ry=n=>[...document.querySelectorAll(n)],Ww=n=>Array.from({length:n},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),Hn=n=>n[Math.random()*n.length|0],vl=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n},us=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ti=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},Tp=/[?&]still\b/.test(location.search),ne=sessionStorage.getItem("cc-pid");ne||(ne=Ww(10),sessionStorage.setItem("cc-pid",ne));var Wo=()=>(Ti("lf-nick")||"Penguin").slice(0,12),zs=(n,t,e)=>n.some(i=>i[0]===t)?t:e,wl=(()=>{let n={};try{n=xd(JSON.parse(Ti("lf-fit")))||{}}catch{}return{h:zs(pd,n.h,"none"),p:zs(md,n.p,"solid"),x:zs(yd,n.x,"none"),e:zs(gd,n.e,"none")}})(),ki=[{n:"Director",b:"Command Igloo",c:"#f2b61f",st:["Throne","Signal Deck","Launch Pad"],k:["key","flags","stamp","vault","heater","dish"],w:["Vision Beam","Board Bell","Pivot Lever","Crown Polish","Mission Gong","Speech Mic","Flag Hoist","Investor Wave","Throne Warmer","Synergy Scepter","Season Drum","Founder Flag","Launch Key","Royal Fan"]},{n:"Engineer",b:"Generator Shed",c:"#e8413c",st:["Boiler","Fuse Box","Pipe Works"],k:["valve","fuse","drill","heater","tuner","key"],w:["Fish Cannon","Snow Compiler","Krill Throttle","Bug Net","Deploy Sled","Frost Firewall","Beak Bot","Debug Flipper","Robo Waddle","Cache Freezer","Boiler Valve","Turbine Brake","Fuse Twelve","Pipe Wrench"]},{n:"Comms",b:"Radio Mast",c:"#2f7df0",st:["Radio Desk","Dish Roof","Telegraph"],k:["tuner","dish","morse","flags","fuse","stamp"],w:["Radio Dial","Satellite Dish","Hype Horn","Morse Key","Billboard Glow","Viral Waddle","Snowstagram Filter","Slogan Mixer","Ad Blimp","Meme Machine","Jingle Organ","Static Scrubber","Signal Booster","Echo Chamber"]},{n:"Fish Keeper",b:"Fish Depot",c:"#1fb574",st:["Weigh Station","Loading Dock","Vault"],k:["catch","scale","vault","bunk","valve","morse"],w:["Fish Vault","Krill Futures","Herring Hedge","Burn Valve","Cod Coupons","Tax Glacier","Runway Ruler","Salmon Shares","Coin Flipper","Audit Lamp","Budget Blender","Profit Pump","Fish Scale","Crate Crane"]},{n:"People & Ops",b:"Bunkhouse",c:"#f27a2c",st:["Bunk Room","Mess Hall","Heater Room"],k:["bunk","heater","catch","stamp","scale","fuse"],w:["Huddle Heater","Nap Schedule","Snack Chute","Hiring Slide","Morale Mittens","Igloo Wi-Fi","Fish Pizza Oven","Waddle Desk","Culture Kazoo","Molting Leave","Badge Printer","Cocoa Glacier","Bunk Bell","Sock Dryer"]},{n:"Scientist",b:"Lab Dome",c:"#b25be8",st:["Microscope","Core Drill","Sample Lab"],k:["scope","drill","tuner","valve","dish","flags"],w:["Microscope Focus","Ice Core Drill","Sample Mixer","Krill Counter","Aurora Lamp","Balloon Winch","Petri Fridge","Plankton Zoom","Gizmo Lever","Data Igloo","Spectro Dial","Lab Goggles","Beaker Bubbler","Tide Gauge"]}],Xw=["Launch the weather balloon","Send the supply signal","Fire up the aurora lamp","Ship the fish export","Survive the board meeting","Pitch the walrus investors","Restart the big generator","Beam the quarterly report"],Ml=n=>"\u{1F41F}"+(n>=1e12?(n/1e12).toFixed(1)+"T":n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?Math.round(n/1e3)+"K":Math.round(n)),ii,Jt=(n,t=.09,e="square",i=.05)=>{try{ii||=new(window.AudioContext||window.webkitAudioContext);let s=ii.createOscillator(),r=ii.createGain();s.type=e,s.frequency.value=n,r.gain.value=i,r.gain.exponentialRampToValueAtTime(1e-4,ii.currentTime+t),s.connect(r).connect(ii.destination),s.start(),s.stop(ii.currentTime+t)}catch{}},tn=n=>{try{navigator.vibrate?.(n)}catch{}},gy=new Proxy({},{get:(n,t)=>t==="beast"?()=>{Jt(90,.5,"sawtooth",.08)}:()=>{}}),fs=null,Oe=!1,R=null,Iy=0,yp=0,pn={c:{},t:{},h:0,l:0},Vi=()=>R&&R.host===ne;function Hi(){xi.publish({pid:ne,nick:Wo(),fit:wl,code:Oe?null:fs,in:pn,g:Vi()&&!Oe?R:null})}var Ep=()=>xi.peers().filter(n=>n.code===fs),qw={c:{},t:{},h:0,l:0};function si(n){return n===ne?pn:xi.peers().find(e=>e.pid===n)?.in||qw}var Py=()=>Date.now()+Iy,Sl=n=>(R.P[n]||[]).flatMap(t=>t.c),Ly=(n,t)=>Sl(n).find(e=>e.i===t),xp=[["greenhouse","Greenhouse",1e7],["helipad","Helipad",6e7],["lamp","Aurora Lamp",25e7],["rocket","Rocket Pad",1e9],["hotel","Ice Hotel",5e9]],vp=()=>{try{let n=JSON.parse(Ti("cc-station"));if(n&&typeof n.f=="number"&&Array.isArray(n.u))return n}catch{}return{f:0,u:[]}};function Yw(){let n=vp();n.f+=R.val;let t=xp.filter(([e,,i])=>n.f>=i&&!n.u.includes(e));n.u.push(...t.map(e=>e[0])),Ti("cc-station",JSON.stringify(n)),R.up=n.u,R.unl=t.map(e=>e[1]),R.sf=n.f}function Dy(){R={host:ne,ph:"lobby",pl:[],q:0,run:10,prog:0,tgt:0,ok:0,miss:0,val:0,st:0,best:0,P:{},I:{},M:null,E:null,nev:0,nmis:0,lead:null,fx:{},now:Date.now(),up:vp().u,sf:vp().f,unl:[]}}var Eu=(n,t,e={})=>({id:n,n:String(t||"Penguin").slice(0,12),h:zs(pd,e.h,"none"),p:zs(md,e.p,"solid"),x:zs(yd,e.x,"none"),e:zs(gd,xd(e).e,"none")});function $w(n){let t={};return R.pl.forEach((e,i)=>{let s=ki[e.r],r=Oe?vl(Object.keys(xl)).slice(0,6):vl(s.k),o=vl(Oe?ki.flatMap(c=>c.w):s.w),a=Oe?vl(ki.flatMap(c=>c.st)).slice(0,3):s.st;t[e.id]=a.map((c,l)=>({n:c,c:[0,1].map(h=>{let f=r[l*2+h];return{i:`${n}${i}${l}${h}`,n:o[l*2+h],k:f}})}))}),t}function Ru(n){let t=R.pl.length,e=Date.now();R.q=n,R.prog=0,R.ph="play",R.I={},R.E=null,R.M=null,R.fx={},R.tgt=Oe?8+n*3:6+t*5+n*3,R.lead=Oe?ne:R.pl[(n-1)%t].id,R.P=$w(n),R.nev=e+(n>=2?13e3+Math.random()*8e3:1e13),R.nmis=e+(Oe||t<2?1e13:9e3),R.pl.forEach((i,s)=>Sr(i.id,e+3e3+s*700))}var Zw=()=>Math.max(5e3,12500-R.q*900)+(R.q===1&&R.ok<6?3e3:0),Jw=(n,t)=>+(si(n).c[t.i]||0);function Kw(){let n=new Set(Object.values(R.I).filter(Boolean).map(t=>t.c));return R.M?.reqs.forEach(t=>n.add(t.c)),n}function Uy(n){let t=Kw(),e=[];for(let i of R.pl)for(let s of Sl(i.id))!t.has(s.i)&&n(i.id,s)&&e.push([i.id,s]);return e}function Ny(n,t){let e=Jw(n,t),i=wu(t);if(i==="tap")return Math.random()*4|0;if(i==="tog")return e?0:1;let s;do s=Math.random()*cy(t)|0;while(s===e);return s}function Sr(n,t=Date.now()){if(R.M&&R.M.lead===n){R.I[n]=null;return}let e=Uy(()=>!0);if(!e.length){R.I[n]=null;return}let i=e.filter(([f])=>f!==n),s=e.filter(([f])=>f===n),[r,o]=i.length&&(Math.random()<.8||!s.length)?Hn(i):Hn(s),a=Ny(r,o),c=Zw(),l={c:o.i,o:r,v:a,b:+(si(r).t[o.i]||0),n:ly(o),x:Tu(o,a),s:t,e:t+c,d:c},h=R.pl.filter(f=>f.id!==n&&f.id!==r);if(hy(o)&&h.length&&R.q>=1&&Math.random()<.3){let f=Hn(h);l.r=f.id,l.code=mp(o,a),l.x=`${uy(o)}. ${f.n} has the code!`,l.d+=3e3,l.e+=3e3}R.I[n]=l}var yy=(n,t,e,i,s)=>{let r=Ly(n,t);if(!r)return!1;let o=si(n);return wu(r)==="tap"?+(o.t[t]||0)-i>=s:+(o.c[t]||0)===e};function jw(n){R.pl=R.pl.filter(t=>t.id!==n),delete R.P[n],delete R.I[n];for(let t in R.I)R.I[t]&&R.I[t].o===n&&Sr(t);R.M&&(R.M.lead===n||R.M.reqs.some(t=>t.o===n))&&(R.M=null),R.lead===n&&R.pl.length&&(R.lead=R.pl[0].id),R.pl.length||(R.ph="over")}function Qw(n){let t=R.lead,e=R.pl.length,i=Uy((o,a)=>(o!==t||e<2)&&wu(a)!=="tap"),s=[];for(let[o,a]of vl(i)){if(s.length>=(e>3?3:2))break;if(s.some(l=>l.o===o)&&i.some(([l])=>!s.some(h=>h.o===l)))continue;let c=Ny(o,a);s.push({c:a.i,o,v:c,x:Tu(a,c),r:R.pl.findIndex(l=>l.id===o),d:0})}if(s.length<2){R.nmis=n+5e3;return}let r=Math.max(16e3,26e3-R.q*900);R.M={lead:t,m:Hn(Xw),reqs:s,s:n,e:n+r,d:r},R.I[t]=null,R.nmis=n+1e13}function tT(){let n=Date.now(),t=R.pl.map(r=>r.id),e=["seal","blizzard","crack","skua"];R.q>=3&&t.length>1&&e.push("orca","orca"),e.push("freeze"),t.length>1&&R.q>=2&&e.push("beacon");let i=Hn(e),s=Hn(t);if(i==="orca"||i==="seal"){let r=i==="orca"?6500:7e3;R.E={k:i,e:n+r,t:s,b:Object.fromEntries(t.map(o=>[o,i==="orca"?si(o).h:si(o).l]))};for(let o in R.I)R.I[o]&&(R.I[o].e+=r);R.M&&(R.M.e+=r)}else if(i==="skua"){let r=Hn(Sl(s));R.E={k:i,e:n+12e3,t:s,c:r?.i}}else if(i==="freeze"){let r=Hn(Sl(s));R.E={k:i,e:n+15e3,t:s,c:r?.i}}else if(i==="beacon"){R.E={k:i,e:n+1e4,t:s,hs:0};for(let r in R.I)R.I[r]&&(R.I[r].e+=1e4);R.M&&(R.M.e+=1e4)}else R.E={k:i,e:n+(i==="blizzard"?14e3:11e3),t:s};R.nev=n+17e3+Math.random()*12e3-Math.min(6e3,R.q*700)}function eT(){if(!Vi())return;let n=Date.now(),t=!1;if(R.ph==="lobby"){R.unl?.length&&(R.unl=[]);let e=[Eu(ne,Wo(),wl),...Ep().filter(i=>!i.g&&xi.age(i.pid)<15e3).map(i=>Eu(i.pid,i.nick,i.fit))].slice(0,6);JSON.stringify(e)!==JSON.stringify(R.pl)&&(R.pl=e,t=!0)}else if(R.ph==="play"){if(!Oe)for(let i of[...R.pl])i.id!==ne&&xi.age(i.id)>2e4&&(jw(i.id),t=!0);let e=i=>25e4*R.q*R.q*(1+R.pl.length/3)*i*(1+Math.min(R.st,10)*.1);for(let i of R.pl){let s=R.I[i.id];if(!s){R.M&&R.M.lead===i.id||(Sr(i.id),t=!0);continue}n<s.s||(yy(s.o,s.c,s.v,s.b,s.n)?(R.prog++,R.ok++,R.st++,R.best=Math.max(R.best||0,R.st),R.val+=e(1),R.fx[i.id]={k:"ok",t:n,o:s.o},Sr(i.id),t=!0):n>s.e&&(R.run--,R.miss++,R.st=0,R.fx[i.id]={k:"miss",t:n,o:s.o},Sr(i.id),t=!0))}if(R.M){let i=R.M,s=!0;for(let r of i.reqs){let o=yy(r.o,r.c,r.v)?1:0;o!==r.d&&(r.d=o,t=!0),o||(s=!1)}s?(R.prog+=3,R.ok++,R.val+=e(4),R.fx._={k:"mission",t:n,m:i.m},R.M=null,Sr(i.lead,n+800),R.nmis=n+15e3+Math.random()*9e3,t=!0):n>i.e&&(R.run-=2,R.miss++,R.fx._={k:"missionmiss",t:n,m:i.m},R.M=null,Sr(i.lead,n+800),R.nmis=n+15e3+Math.random()*9e3,t=!0)}else n>R.nmis&&(Qw(n),t=!0);if(R.E){let i=R.E;if(i.k==="orca"||i.k==="seal"){let s=i.k==="orca"?1:5;R.pl.every(o=>(i.k==="orca"?si(o.id).h:si(o.id).l)-(i.b[o.id]??0)>=s)?(R.E=null,R.prog++,R.fx._={k:i.k+"ok",t:n,p:i.t},t=!0):n>i.e&&(R.run-=i.k==="orca"?2:1,R.E=null,R.fx._={k:i.k+"miss",t:n,p:i.t},t=!0)}else if(i.k==="beacon"){let s=R.pl.every(r=>si(r.id).hb);s&&!i.hs&&(i.hs=n,t=!0),!s&&i.hs&&(i.hs=0,t=!0),i.hs&&n-i.hs>1500?(R.E=null,R.prog+=2,R.fx._={k:"beaconok",t:n},t=!0):n>i.e&&(R.run--,R.E=null,R.fx._={k:"beaconmiss",t:n},t=!0)}else n>i.e&&(R.E=null,t=!0)}else n>R.nev&&(tT(),t=!0);R.run<=0?(R.run=0,R.ph="over",Yw(),t=!0):R.prog>=R.tgt&&(R.ph="q",R.qe=n+5500,R.run=Math.min(10,R.run+2),R.val*=1.25,R.M=null,R.E=null,t=!0)}else R.ph==="q"&&n>R.qe&&(Ru(R.q+1),t=!0);(t||n-R.now>1e3)&&(R.now=n,Oe||Hi(),Tr())}setInterval(eT,90);xi.onChange(()=>{if(!fs||Vi()||Oe)return;let n=Ep().find(t=>t.g&&t.g.host===t.pid);n&&n.g.now!==yp&&(yp=n.g.now,Iy=n.g.now-Date.now(),R=n.g,Tr())});var fn={fx:{},run:10,q:0,ph:"",E:"",M:0,U:""},Au=!1,Vo=0;function Tr(){if(!R)return;for(let r of R.pl){let o=R.fx?.[r.id],a=fn.fx[r.id];o&&(!a||a.t!==o.t)&&xy(r.id,o)}let n=R.fx?._,t=fn.fx._;n&&(!t||t.t!==n.t)&&xy(null,n),fn.fx=JSON.parse(JSON.stringify(R.fx||{})),R.ph!==fn.ph&&iT(fn.ph,R.ph),(R.run!==fn.run||R.q!==fn.q)&&(yl(R.ph==="lobby"?10:R.run,Math.max(1,R.q)),R.run<fn.run&&R.ph!=="lobby"&&(Jt(110,.4,"sawtooth",.07),tn(150)),fn.run=R.run,fn.q=R.q);let e=R.E?R.E.k+R.E.e:"";e!==fn.E&&(nT(R.E),fn.E=e);let i=R.M?R.M.s:0;if(i!==fn.M){let r=Gi(R.M?.lead??R.lead),o=ke[r];if(ke.forEach(a=>{a&&(a.bigTo=1)}),R.M&&o)if(o.bigTo=1.3,o.emote(0),Bi("MISSION!",o.x,3.2,o.z,2.2),Iu(2200,r),R.M.lead===ne){tn([60,40,60]);for(let a=0;a<3;a++)setTimeout(()=>Jt(700+a*150,.1,"triangle",.07),a*90)}else Jt(500,.2,"triangle");fn.M=i}let s=(R.up||[]).join();s!==fn.U&&(K1(R.up||[]),fn.U=s),Fy(),Tl()}var Gi=n=>R?R.pl.findIndex(t=>t.id===n):-1;function xy(n,t){let e=Gi(n),i=Gi(t.o);if(t.k==="ok"){i>=0&&lp(i,!0);let s=ke[i],r=ke[e];s&&r&&i!==e?(s.face=Math.atan2(r.x-s.x,r.z-s.z),s.emote(2),hp([s.x,s.z],[r.x,r.z],()=>{r.emote(Hn([0,3,5])),r.sv=4})):r&&r.emote(Hn([0,3,5])),n===ne&&(Jt(880,.08),setTimeout(()=>Jt(1320,.1),70),wy("ok"),uT(R.st>2?`+1 \xB7 streak ${R.st}`:"+1"))}else if(t.k==="miss")i>=0&&lp(i,!1),ke[e]&&(ke[e].bonk(7),ke[e].emote(1)),n===ne&&(Jt(160,.25,"sawtooth"),tn(120),wy("miss"));else if(t.k==="beaconok"){Z1(),Pn("Beacon lit! The whole crew held it");for(let s=0;s<4;s++)setTimeout(()=>Jt(523+s*131,.15,"triangle",.07),s*110)}else if(t.k==="beaconmiss")Pn("The beacon went dark. Someone let go!"),tn(200);else if(t.k==="mission"){J1(),cp(),X1(),Ld(0,0,90),ke.forEach(s=>s?.emote(Hn([0,3,5]))),Pn(`Mission done: ${t.m}!`),Iu(3500);for(let s=0;s<4;s++)setTimeout(()=>Jt(523+s*131,.15,"triangle",.07),s*110)}else t.k==="missionmiss"?(Pn(`Mission failed: ${t.m}. The ice cracked`),ke.forEach(s=>s?.emote(1)),tn(250)):t.k==="orcaok"?(du("miss"),Pn("Huddle held! The orca missed"),Jt(660,.1),setTimeout(()=>Jt(990,.15),90)):t.k==="orcamiss"?(du("miss"),Bi("CRUNCH!",0,3,0,2.6),Pn("The orca took a bite of the ice!"),tn(300)):t.k==="sealok"?(ol(),Pn("The seal slid away"),Jt(700,.1)):t.k==="sealmiss"&&(ol(),Pn("The seal broke the ice"),tn(200))}function nT(n){if(Ud(n&&n.k==="blizzard"?2:0),!n){ol(),Cp(),et("#panelWrap").classList.remove("flip");return}let t=Gi(n.t),e=ke[t];if(n.k==="orca"&&e&&(ip(0,e,gy),Iu(2600,t)),n.k==="skua"&&e&&(ip(2,e,gy),setTimeout(()=>{R?.E?.k==="skua"&&du("miss")},2200)),n.k==="seal"&&e){let i=Ns(t),s=1.4;Xg([Math.cos(i)*s,Math.sin(i)*s,0]),qg()}n.k==="crack"&&(Mt.shake=.35),n.k==="freeze"&&e&&(e.scared=1,setTimeout(()=>{e&&(e.scared=0)},1500)),n.t===ne&&(n.k==="freeze"&&(Vo=0,Pn("A control froze solid! Tap the ice to break it")),n.k==="blizzard"&&mT(),n.k==="crack"&&(et("#panelWrap").classList.add("flip"),Pn("Ice crack! Your console flipped. Turn your phone around")),n.k==="skua"&&Pn("A skua stole one of your labels!"))}function iT(n,t){if(fn.ph=t,t==="q"){for(let e=0;e<3;e++)setTimeout(()=>Jt([523,659,784][e],.15),e*120);cp(),R.q>=3&&!Au&&!Oe&&(Au=!0,Ti("lf-wins",String((+Ti("lf-wins")||0)+1)),Pn("+1 Pen Island win toward new outfits"))}if(t==="over"){Jt(110,.6,"triangle",.08);let e=Math.max(0,R.q-1);Ti("cc-best",Math.max(e,+Ti("cc-best")||0))}t==="play"&&(Oi=0,Ho="",vy(!1)),t==="q"&&vy(!0),t==="over"&&(j1(!0),ke.forEach((e,i)=>{e&&(e.floating=!0,e.y=-.32,e.emote(1))})),(t==="lobby"||n==="over"&&t!=="over")&&ke.forEach(e=>{e&&(e.floating=!1,e.y=0)})}var Mp={};function Fy(){!R||R.ph!=="play"||R.pl.forEach((n,t)=>{let e=si(n.id),i=Mp[n.id]||={c:{},t:{}};for(let s of Sl(n.id)){let r=e.c?.[s.i]??0,o=e.t?.[s.i]??0,a=i.c[s.i],c=i.t[s.i];if(i.c[s.i]=r,i.t[s.i]=o,a!==void 0&&a!==r||c!==void 0&&c!==o){$1(s.k,t,r),ke[t]&&(ke[t].workT=1.2);let l=R.I[ne];l&&l.o===n.id&&l.c===s.i&&n.id!==ne&&!Tp&&Iu(1300,t)}}})}var ke=[],wr=[];function By(){let n=R?R.pl:[{id:ne,n:Wo(),...wl}];for(let t=0;t<6;t++){let e=n[t],i=ke[t];if(e&&(!i||i.who!==e.id+e.h+e.p+e.x+e.e)){i?.dispose();let s=new au(t,{h:e.h,p:e.p,x:e.x,e:e.e});s.who=e.id+e.h+e.p+e.x+e.e;let[r,o]=Fo(t,ap);s.x=r,s.z=o,s.yaw=s.face=Math.atan2(r,o),ke[t]=s,wr[t]||=kg(),wr[t].visible=!0,wr[t].position.set(r,.008,o)}else!e&&i&&(i.dispose(),ke[t]=null,wr[t]&&(wr[t].visible=!1))}W1(n.length)}function vy(n){ke.forEach((t,e)=>{if(!t)return;let[i,s]=n?Fo(e,1.15+e%2*.5):Fo(e,ap);t.tx=i,t.tz=s})}function sT(n,t,e){if(n.tx===void 0){n.pose(performance.now()/1e3,e);return}let i=n.tx-n.x,s=n.tz-n.z,r=Math.hypot(i,s),o=Math.min(r/e,5.5),a=0,c=0;if(r>.05?(a=i/r*o,c=s/r*o,n.x+=a*e,n.z+=c*e):n.moving&&(n.moving=!1,n.yaw=n.face=Math.atan2(n.x,n.z)+(R?.ph==="q"?Math.PI:0),R?.ph==="q"&&n.emote(Hn([0,3,4,5]))),r>.05&&(n.moving=!0),wr[t]&&wr[t].position.set(n.x,.008,n.z),!n.moving&&R?.ph==="play"){n.workT=Math.max(0,(n.workT||0)-e);let h=Math.atan2(n.x,n.z)+(n.workT>0?Math.PI:0)-n.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),n.yaw+=h*Math.min(1,e*8),n.face=n.yaw}n.pose(performance.now()/1e3,e,a,c)}var Cu=new L(0,9,16),My=new L(0,.6,0),ko=new L,zy=0,_p=-1;function Iu(n,t=-1){zy=performance.now()+n,_p=t}function rT(n,t){let e=Gi(ne),i=R&&R.ph==="play"&&e>=0,s=performance.now()<zy,r,o,a=46;if(i&&!s){let f=Ns(e),p=[Math.cos(f),Math.sin(f)];r=[p[0]*13.4+p[1]*2.4,7.8,p[1]*13.4-p[0]*2.4],o=[p[0]*2.4,.9,p[1]*2.4],a=50}else if(s&&_p>=0){let f=Ns(_p),p=[Math.cos(f),Math.sin(f)];r=[p[0]*9+p[1]*3,5.5,p[1]*9-p[0]*3],o=[p[0]*4,.6,p[1]*4]}else{let f=n*.06+1.1;r=[Math.cos(f)*15.5,9.5,Math.sin(f)*15.5],o=[0,.4,0],a=R?.ph==="play"?48:44}let c=1-Math.exp(-t*2.2);Cu.lerp(ko.set(...r),c),My.lerp(ko.set(...o),c),Mt.track={p:Cu.toArray(),l:My.toArray(),w:1,fov:a};let l=et("#sheet"),h=l&&!l.hidden?l.offsetHeight:0;Mt.pad={t:0,b:h*.92,r:0}}function oT(){let n=R?R.pl:[],t="";n.forEach((i,s)=>{let r=ke[s];if(!r||(ko.set(r.x,1.78+Wt.position.y,r.z).project($e),ko.z>1))return;let o=(ko.x*.5+.5)*innerWidth,a=(-ko.y*.5+.5)*innerHeight,c=R&&R.ph!=="lobby"&&R.lead===i.id;t+=`<div class="tag${i.id===ne?" me":""}${c?" lead":""}" style="--c:${ki[s].c};transform:translate(${o.toFixed(0)}px,${a.toFixed(0)}px) translate(-50%,-100%)">${c?"<em>Chief</em>":""}${us(i.n)}<small>${ki[s].n}</small></div>`});let e=et("#tags");e.innerHTML!==t&&(e.innerHTML=t)}function Bs(n){Nu(!!R&&R.ph==="play"),Ry(".pane").forEach(t=>t.hidden=t.id!==n),et("#sheet").hidden=!n,et("#title").hidden=n!=="home",et("#hud").hidden=!(R&&(R.ph==="play"||R.ph==="q"))}var Ho="",Oi=0;function Tl(){if(!R)return;let n=R.ph;if(n==="lobby")Bs("lobby"),bp();else if(n==="play"){if(Gi(ne)<0){Bs("lobby"),bp(),et("#lobT").textContent="This crew is already playing. Wait for the next round.";return}Bs("play"),lT()}else n==="q"?(Bs("qscr"),cT()):n==="over"&&(Bs("over"),hT());aT(),pT()}function aT(){if(!R||R.ph==="lobby")return;let n=R.pl.find(t=>t.id===R.lead);et("#sL").textContent=`Season ${R.q}`,et("#cL").textContent=n?`Chief: ${n.id===ne?"you":n.n}`:"",et("#vL").textContent=Ml(R.val),et("#stL").hidden=!(R.st>2),et("#stL").textContent=`Streak ${R.st} \xB7 x${(1+Math.min(R.st,10)*.1).toFixed(1)}`,et("#iceB i").style.width=R.run*10+"%",et("#iceB").classList.toggle("low",R.run<=3),et("#prgB i").style.width=Math.min(100,R.prog/Math.max(1,R.tgt)*100)+"%",et("#pL").textContent=`${R.prog}/${R.tgt}`}function bp(){et("#cCode").textContent=fs?fs.slice(3):"",et("#crewL").innerHTML=R.pl.map((t,e)=>`<div class="mate" style="--c:${ki[e].c}"><b>${us(t.n)}${t.id===ne?" (you)":""}</b><small>${ki[e].n} \xB7 ${ki[e].b}</small></div>`).join("");let n=R.pl.length;et("#bStart").hidden=!Vi(),et("#bStart").disabled=n<2,et("#lobT").textContent=Vi()?n<2?"Need at least 2 penguins. Up to 6 can play.":`${n} penguins ready. Same room, sound on!`:"Waiting for the host to start\u2026",et("#netL").textContent=xi.connected()?"Live":"Connecting\u2026"}function lT(){let n=R.P[ne]||[],t=Gi(ne),e=Oe?{n:"Solo founder",b:"Every station",c:"#f2b61f"}:ki[t];document.documentElement.style.setProperty("--rc",e.c),et("#roleL").textContent=e.n;let i=n.map(o=>o.c.map(a=>a.i).join()).join("|")+Oi;i!==Ho&&(Ho=i,et("#tabs").innerHTML=n.map((o,a)=>`<button class="${a===Oi?"on":""}" data-tab="${a}">${us(o.n)}</button>`).join(""),et("#panel").innerHTML=n[Oi]?fy(n[Oi]):"",n[Oi]&&dy(et("#panel"),n[Oi],pn,Gy)),my(et("#panel"),R.E&&R.E.k==="skua"&&R.E.t===ne?R.E.c:null),Oy(),dT();let s=R.M,r=s&&s.lead===ne;et("#mis").hidden=!r,et("#ord").hidden=!!r,et("#heads").hidden=!(s&&!r),r&&(et("#misT").textContent=s.m,et("#misL").innerHTML=s.reqs.map(o=>`<li class="${o.d?"done":""}" style="--c:${ki[o.r]?.c||"#fff"}"><b>${us(R.pl[o.r]?.n||"")}</b> ${us(o.x)}</li>`).join(""))}function cT(){let n=R.pl[R.q%Math.max(1,R.pl.length)];et("#qT").textContent=`Season ${R.q} done!`,et("#qP").textContent=`The ice grew back a little. ${Oe?"":`Next Station Chief: ${n?.id===ne?"you":n?.n||""}.`}`,et("#qS").innerHTML=`<div><small>Valuation</small><b>${Ml(R.val)}</b></div><div><small>Ice sheet</small><b>${R.run}/10</b></div><div><small>Orders done</small><b>${R.ok}</b></div><div><small>Missed</small><b>${R.miss}</b></div>`}var _y="";function hT(){let n=Math.max(0,R.q-1),t=Math.max(n,+Ti("cc-best")||0);if(et("#oT").textContent=R.pl.length?"The station sank":"The crew left",et("#oP").textContent=n?`Your crew ran Floe Station for ${n} season${n>1?"s":""}.`:"The station sank in its first season. Shout louder!",et("#oS").innerHTML=`<div><small>Valuation</small><b>${Ml(R.val)}</b></div><div><small>Seasons</small><b>${n}</b></div><div><small>Orders done</small><b>${R.ok}</b></div><div><small>Best ever</small><b>${t}</b></div>`,_y!==R.ok+":"+R.val&&R.pl.length){_y=R.ok+":"+R.val;let i=10+n*8+Math.min(40,R.ok),s=Wp({game:"crew",won:n>0&&n>=t,friends:R.pl.length>1,fish:i});et("#oF").textContent=[`+${i} fish. You have ${Cl()}.`,...s].join(`
`)}et("#bAgain").hidden=!Vi();let e=xp.find(([i])=>!(R.up||[]).includes(i));et("#oU").innerHTML=(R.unl?.length?`<b>New at Floe Station: ${R.unl.map(us).join(", ")}!</b> `:"")+`Station upgrades: ${(R.up||[]).length} of ${xp.length}.`+(e?` Next: ${e[1]} at ${Ml(e[2])} earned (crew has ${Ml(R.sf||0)}).`:" Fully built!")}function uT(n){let t=document.createElement("div");t.className="pop",t.textContent=n,et("#ord").append(t),setTimeout(()=>t.remove(),900)}function Oy(){let n=R?.E,t=n&&n.k==="freeze"&&n.t===ne&&Vo<6?n.c:null;Ry("#panel .ctl").forEach(e=>{let i=e.dataset.c===t;e.classList.toggle("frozen",i);let s=e.querySelector(".ice");i&&!s?e.insertAdjacentHTML("beforeend",'<button class="ice"><b>FROZEN</b><small>tap to crack</small></button>'):!i&&s&&s.remove(),i&&e.querySelector(".ice").style.setProperty("--crack",Vo/6)})}et("#panel").addEventListener("pointerdown",n=>{let t=n.target.closest(".ice");if(!t){n.target.closest(".frozen")&&(n.stopImmediatePropagation(),n.preventDefault());return}n.stopImmediatePropagation(),n.preventDefault(),Vo++,Jt(1400-Vo*120,.05,"triangle"),tn(15),t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),Vo>=6&&(Jt(300,.2,"sawtooth"),Pn("Cracked it!")),Oy()},!0);var Go=Ti("cc-mute")==="1",by=0,zo=0;function ky(){clearTimeout(by);let n=R&&R.ph==="play"&&!Go,t=R?.I?.[ne],e=Py(),i=t?(t.e-e)/t.d:1,s=R?(R.run<=3?.25:0)+(i<.3?.2:0)+Math.min(.3,R.q*.04):0,r=300*(1-s);if(n){let o=[55,55,65.4,49][zo>>2&3];zo%2===0&&Jt(o*(zo%4?1.5:1),.12,"triangle",.07),zo%2&&Jt(5200,.02,"square",.012),zo%8===4&&Jt(180,.05,"sawtooth",.03),zo++}by=setTimeout(ky,n?r:500)}ky();et("#bMute").onclick=()=>{Go=!Go,Ti("cc-mute",Go?"1":"0"),et("#bMute").classList.toggle("off",Go)};et("#bMute").classList.toggle("off",Go);var Sy;function wy(n){let t=et("#ord");t.classList.remove("ok","miss"),t.offsetWidth,t.classList.add(n),clearTimeout(Sy),Sy=setTimeout(()=>t.classList.remove(n),400)}var Ty;function Pn(n){let t=et("#toast");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout(Ty),Ty=setTimeout(()=>t.classList.remove("on"),2600)}var Oo=null,fT={grab:()=>Jt(500,.03,"triangle",.04),vent:()=>{for(let n=0;n<6;n++)setTimeout(()=>Jt(2e3+Math.random()*3e3,.05,"sawtooth",.015),n*25)},zap:()=>{Jt(1200,.05,"square",.05),setTimeout(()=>Jt(1800,.08,"square",.04),50),tn(20)},lock:()=>{Jt(880,.06,"triangle",.06),setTimeout(()=>Jt(1320,.1,"triangle",.06),60),tn(25)},err:()=>{Jt(140,.2,"sawtooth",.06),tn(80)},beepOn:()=>{try{ii||=new(window.AudioContext||window.webkitAudioContext),Oo=ii.createOscillator();let n=ii.createGain();n.gain.value=.05,Oo.frequency.value=760,Oo.connect(n).connect(ii.destination),Oo.start()}catch{}},beepOff:()=>{try{Oo?.stop()}catch{}Oo=null},catch:()=>{Jt(990,.05,"square",.05),setTimeout(()=>Jt(1480,.07,"square",.04),45),tn(15)},miss:()=>Jt(220,.04,"triangle",.03),plop:()=>Jt(300+Math.random()*100,.06,"sine",.08),click:()=>{Jt(2600,.012,"square",.04),tn(6)},clunk:()=>{Jt(90,.18,"square",.08),tn(40)},heat:()=>Jt(180,.08,"sawtooth",.03),grind:()=>Jt(120+Math.random()*60,.03,"sawtooth",.03),core:()=>{Jt(523,.1,"triangle",.07),setTimeout(()=>Jt(784,.14,"triangle",.07),90),tn(30)},launch:()=>{for(let n=0;n<8;n++)setTimeout(()=>Jt(300+n*120,.06,"sawtooth",.03),n*30);tn(50)},flap:()=>Jt(420,.04,"triangle",.05),stamp:()=>{Jt(70,.15,"square",.1),tn(45)}},_l=0,Gy=(n,t,e)=>{if(n==="sfx"){fT[e]?.(),_l=.8;return}_l=1,Oe||Hi()};et("#panel").addEventListener("pointerdown",()=>{try{ii||=new(window.AudioContext||window.webkitAudioContext),ii.resume?.()}catch{}},!0);function dT(){let t=Object.entries(R.I||{}).filter(([i,s])=>s&&s.r===ne&&i!==ne).map(([i,s])=>{let r=Ly(s.o,s.c),o=R.pl.find(a=>a.id===i);return r?`<div><b>${us(o?.n||"")}</b> needs the code for <b>${us(r.n)}</b>: <em>${us(s.code)}</em></div>`:""}).join(""),e=et("#intel");e.hidden=!t,e.dataset.h!==t&&(e.dataset.h=t,e.innerHTML=`<span class="lbl">You have the code. Shout it!</span>${t}`,t&&(Jt(1100,.05,"triangle",.05),setTimeout(()=>Jt(1100,.05,"triangle",.05),120),tn([30,40,30])))}et("#tabs").addEventListener("pointerdown",n=>{let t=n.target.closest("[data-tab]");t&&(Oi=+t.dataset.tab,Jt(600,.03,"triangle"),Tl())});{let n=null,t=et("#panel");t.addEventListener("touchstart",e=>{n=e.target.closest("[data-lev],[data-crank],[data-hold]")?null:e.touches[0].clientX},{passive:!0}),t.addEventListener("touchend",e=>{if(n===null||!R?.P[ne])return;let i=e.changedTouches[0].clientX-n;if(Math.abs(i)>70){let s=R.P[ne].length;Oi=(Oi+(i<0?1:s-1))%s,Jt(600,.03,"triangle"),Tl()}n=null})}var Ap=!1,Sp=0;function pT(){let n=R&&R.ph==="play"?R.E:null;if(et("#orca").hidden=!(n&&n.k==="orca"),n&&n.k==="orca"){let e=si(ne).h-(n.b[ne]??0)>=1,i=R.pl.filter(s=>si(s.id).h-(n.b[s.id]??0)<1).length;et("#hud2").classList.toggle("done",e),et("#hud2").textContent=e?"HUDDLED":"HUDDLE",et("#orcaN").textContent=Vi()||Oe?`${i} still to huddle`:"Everyone has to tap!"}if(et("#beaconOv").hidden=!(n&&n.k==="beacon"),n&&n.k==="beacon"){let e=R.pl.filter(i=>si(i.id).hb).length;et("#beaconN").textContent=`${e} of ${R.pl.length} holding${n.hs?" \xB7 KEEP HOLDING!":""}`,et("#beaconB").classList.toggle("lit",!!n.hs)}let t=!!n&&n.k==="seal";t&&et("#seal").hidden&&(et("#seal").hidden=!1,Vy()),t||(et("#seal").hidden=!0),document.body.classList.toggle("quake",t)}function Vy(){let n=et("#sealB");n.style.left=20+Math.random()*(innerWidth-150)+"px",n.style.top=innerHeight*.45+Math.random()*(innerHeight*.4)+"px"}et("#sealB").addEventListener("pointerdown",n=>{n.preventDefault(),pn.l++,Jt(200+pn.l%5*60,.06),tn(15),Vy(),Oe||Hi()});{let n=et("#beaconB"),t=e=>i=>{i.preventDefault(),pn.hb!==e&&(pn.hb=e,n.classList.toggle("down",!!e),e&&(Jt(330,.1,"triangle"),tn(30)),Oe||Hi(),Tl())};n.addEventListener("pointerdown",t(1));for(let e of["pointerup","pointerleave","pointercancel"])n.addEventListener(e,t(0))}et("#hud2").addEventListener("pointerdown",n=>{n.preventDefault(),pn.h++,Jt(700,.1),tn(30),Oe||Hi(),Tl()});function mT(){Ap=!0,Sp=0;let n=et("#frost"),t=Math.min(2,devicePixelRatio||1);n.width=innerWidth*t,n.height=innerHeight*t;let e=n.getContext("2d");e.scale(t,t),e.fillStyle="rgba(240,248,252,.96)",e.fillRect(0,0,innerWidth,innerHeight);for(let i=0;i<260;i++)e.fillStyle=`rgba(255,255,255,${Math.random()*.9})`,e.beginPath(),e.arc(Math.random()*innerWidth,Math.random()*innerHeight,2+Math.random()*9,0,7),e.fill();n.hidden=!1,et("#frostT").hidden=!1}function Cp(){Ap=!1,et("#frost").hidden=!0,et("#frostT").hidden=!0}{let n=et("#frost"),t,e,i=s=>{if(!Ap)return;let r=n.getContext("2d");r.globalCompositeOperation="destination-out",r.lineWidth=70,r.lineCap="round",r.beginPath(),r.moveTo(t??s.clientX,e??s.clientY),r.lineTo(s.clientX,s.clientY),r.stroke(),r.globalCompositeOperation="source-over",Sp+=Math.hypot(s.clientX-(t??s.clientX),s.clientY-(e??s.clientY)),t=s.clientX,e=s.clientY,Sp>innerWidth*9&&Cp()};n.addEventListener("pointerdown",s=>{t=s.clientX,e=s.clientY,i(s)}),n.addEventListener("pointermove",s=>{(s.buttons||s.pointerType==="touch")&&i(s)}),n.addEventListener("pointerup",()=>{t=e=void 0})}var Ey=performance.now()/1e3,Ay=0;function Hy(){requestAnimationFrame(Hy);let n=performance.now()/1e3,t=Math.min(.1,n-Ey);Ey=n,By(),ke.forEach((e,i)=>{e&&(e.look=[Cu.x,Cu.z],sT(e,i,t))}),R?.ph==="q"&&Math.random()<t*.8&&Ld(0,0,30),py(t),ke[Gi(ne)]&&_l>0&&(ke[Gi(ne)].workT=Math.max(ke[Gi(ne)].workT||0,_l),_l=0),(Ay+=t)>.1&&(Ay=0,Fy()),Tp||(Q1(n,t),k1(n,t),rT(n,t),nu(n,t),oT()),gT()}var Cy=0;function gT(){if(!R||R.ph!=="play")return;let n=Py();if(R.M&&R.M.lead===ne){let o=Math.max(0,(R.M.e-n)/R.M.d);et("#misB i").style.width=o*100+"%";return}let t=R.I[ne],e=et("#ordT");if(!t){e.textContent=R.M?"Listen to the Chief!":"Stand by\u2026",et("#tm i").style.width="0",et("#ordS").textContent="";return}if(n<t.s){e.textContent="Get ready\u2026",et("#ordS").textContent="Read your orders out loud",et("#tm i").style.width="100%";return}e.dataset.k!==t.c+t.s&&(e.dataset.k=t.c+t.s,e.textContent=t.x,Jt(520,.04,"triangle"),e.classList.remove("slam"),e.offsetWidth,e.classList.add("slam"));let i=Oe?t.o===ne?"On your console":"":"Check your console, then shout it!";et("#ordS").textContent!==i&&(et("#ordS").textContent=i);let s=Math.max(0,(t.e-n)/t.d);et("#tm i").style.width=s*100+"%",et("#tm i").classList.toggle("low",s<.3),et("#ord").classList.toggle("hurry",s<.3);let r=Math.ceil((t.e-n)/1e3);s<.3&&r!==Cy&&(Cy=r,Jt(1e3,.03,"square",.03))}var yT="BCDFGHJKLMNPQRSTVWXZ",wp=new URLSearchParams(location.search),bl=/^[A-Z]{4}$/i.test(wp.get("room")||"")?wp.get("room").toUpperCase():null,Wy=()=>{location.href="./"+(bl?"#"+bl:"")};function Xy(n){Rp(n),Dy(),R.pl=[Eu(ne,Wo(),wl)],Hi(),Tr()}var qy=()=>{for(let n of["c","t"])pn[n]={};pn.h=pn.l=pn.hb=0;for(let n in Mp)delete Mp[n]};function Rp(n){fs="cc-"+n,Oe=!1,R=null,yp=0,Ho="",Au=!1,qy(),Bs("lobby"),et("#cCode").textContent=n,et("#crewL").innerHTML="",et("#lobT").textContent="Finding the crew\u2026",et("#bStart").hidden=!0,Hi()}var xT=n=>()=>Xp(()=>{let t=et("#nick");t&&!t.value&&(t.value=Hs("lf-nick")),n()});et("#bNew").onclick=xT(()=>Xy(Array.from({length:4},()=>Hn([...yT])).join("")));et("#bJoin").onclick=()=>{let n=et("#inCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(n.length!==4){Pn("Enter the 4-letter crew code");return}Rp(n)};et("#inCode").addEventListener("keydown",n=>{n.key==="Enter"&&et("#bJoin").click()});et("#bSolo").onclick=()=>{Oe=!0,fs=null,Ho="",qy(),Dy(),R.pl=[Eu(ne,Wo(),wl)],R.pl[0].r=0,R.run=10,Ru(1),Tr()};et("#bStart").onclick=()=>{!Vi()||R.pl.length<2||(R.pl.forEach((n,t)=>n.r=t),R.run=10,R.ok=R.miss=R.val=0,Ru(1),R.now=Date.now(),Hi(),Tr())};et("#bAgain").onclick=()=>{if(Vi()){if(Ho="",Au=!1,R.run=10,R.ok=R.miss=R.val=0,Oe){Ru(1),Tr();return}R.ph="lobby",R.q=0,R.now=Date.now(),Hi(),Tr()}};var Ip=()=>{fs=null,Oe=!1,R=null,Cp(),Ud(0),ol(),fn={fx:{},run:10,q:0,ph:"",E:"",M:0},ke.forEach(n=>{n&&(n.floating=!1,n.y=0)}),yl(10,1),xi.publish({pid:ne,code:null,g:null,in:null}),Bs("home")};et("#bLeave").onclick=Ip;et("#bHome").onclick=Ip;et("#bQuit").onclick=()=>{let n=et("#bQuit");if(n.dataset.sure){delete n.dataset.sure,n.textContent="Quit",Ip();return}n.dataset.sure=1,n.textContent="Tap again",setTimeout(()=>{delete n.dataset.sure,n.textContent="Quit"},2500)};et("#bBack").onclick=Wy;et("#bPI").onclick=Wy;setInterval(()=>{if(et("#netS").textContent=xi.connected()?`Playing as ${Wo()}`:"Connecting to the colony\u2026",fs&&!Oe&&R&&!Vi()){let n=Ep().find(t=>t.g&&t.g.host===t.pid);(!n||xi.age(n.pid)>15e3)&&(et("#lobT").textContent="Lost the host. Waiting for them to come back\u2026")}R&&R.ph==="lobby"&&bp()},1e3);window.__cc={get g(){return R},pid:ne,me:pn,hold:n=>{pn.hb=n,Hi()},act:(n,t,e)=>{e?pn.t[n]=(pn.t[n]||0)+e:pn.c[n]=t,Gy("set",n)}};(async()=>{let n=et("#load i"),t=0;Ka.forEach(e=>e.then(()=>{n.style.width=10+50*++t/Ka.length+"%"},()=>{})),Qg("auto"),H1(),yl(10,1),By(),np(),await Promise.all(Ka).catch(()=>{}),await ty(),yl(10,1),Tp||await e1([...R1()],e=>{n.style.width=60+40*e+"%"}).catch(()=>{}),requestAnimationFrame(Hy),et("#load").classList.add("out"),setTimeout(()=>et("#load").hidden=!0,500),Bs("home"),bl&&(wp.get("host")==="1"?Xy(bl):Rp(bl))})();export{ki as ROLES,xp as UPG};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

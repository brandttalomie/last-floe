var vs=(n,t=null)=>{try{return localStorage.getItem(n)??t}catch{return t}},_s=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},Hh=(n,t)=>{try{return JSON.parse(vs(n))||t}catch{return t}},Xa=()=>+vs("lf-fish",0)||0,Fd=n=>(_s("lf-fish",Xa()+Math.max(0,Math.round(n))),Xa()),Tw=(()=>{let n=vs("lf-did");return n||_s("lf-did",n=Math.random().toString(36).slice(2,12)),n})();var kd=()=>Hh("lf-record",{}),fx=[["first","First waddle","Finish any game",n=>ys(n,"p")>=1],["win","Top bird","Win any game",n=>ys(n,"w")>=1],["five","All-rounder","Play all five room games",n=>["slide","cards","dash","party","brawl"].every(t=>n[t]?.p)],["ten","Regular","Finish 10 games",n=>ys(n,"p")>=10],["fifty","Part of the ice","Finish 50 games",n=>ys(n,"p")>=50],["w10","Show-off","Win 10 games",n=>ys(n,"w")>=10],["w25","Emperor","Win 25 games",n=>ys(n,"w")>=25],["slide","Cold shoulder","Win 5 at Penguin Slide",n=>(n.slide?.w||0)>=5],["cards","Card shark","Win 5 at Crazy Eights",n=>(n.cards?.w||0)>=5],["dash","Downhill all the way","Win 3 cups in Downhill Dash",n=>(n.dash?.w||0)>=3],["party","Life of the party","Win 3 at Penguin Party",n=>(n.party?.w||0)>=3],["games","Last bird standing","Win The Flipper Games",n=>(n.brawl?.g||0)>=1],["kos","Snow problem","50 knockouts in Snowbrawl",n=>(n.brawl?.k||0)>=50],["friends","Better together","Finish 10 games with friends",n=>ys(n,"f")>=10]],ys=(n,t)=>Object.values(n).reduce((e,i)=>e+(i?.[t]||0),0),Bd=()=>fx.filter(n=>n[3](kd())),Gd=[["p2","Finish 2 games",2,()=>1],["p4","Finish 4 games",4,()=>1],["w1","Win a game",1,n=>+n.won],["w2","Win 2 games",2,n=>+n.won],["f1","Finish a game with a friend",1,n=>+!!n.friends],["slide","Finish a Penguin Slide",1,n=>+(n.game==="slide")],["cards","Finish a Crazy Eights",1,n=>+(n.game==="cards")],["dash","Finish a Downhill Dash cup",1,n=>+(n.game==="dash")],["party","Finish a Penguin Party",1,n=>+(n.game==="party")],["brawl","Finish a Snowbrawl",1,n=>+(n.game==="brawl")],["ko","Get 5 knockouts",5,n=>n.kos||0]],Od=40,Vd=()=>{let n=new Date;return n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate()};function dx(){let n=Vd(),t=Hh("lf-day",{}),e=n;t.d!==n&&_s("lf-day",JSON.stringify(t={d:n,n:{}}));let i=o=>(e=e*48271%2147483647)%o,s=Gd.slice(),r=[];for(i(9);r.length<3;){let o=s.splice(i(s.length),1)[0];r.some(a=>a[0][0]===o[0][0])||r.push(o)}return r.map(([o,a,c])=>({id:o,text:a,goal:c,n:Math.min(c,t.n[o]||0)}))}function Hd(n){let t=Bd().map(a=>a[0]),e=kd(),i=e[n.game]||={p:0,w:0},s=[];i.p++,n.won&&i.w++,n.friends&&(i.f=(i.f||0)+1),n.kos&&(i.k=(i.k||0)+n.kos),n.won&&n.games&&(i.g=(i.g||0)+1),_s("lf-record",JSON.stringify(e)),n.won&&_s("lf-wins",(+vs("lf-wins",0)||0)+1);let r=dx(),o=Hh("lf-day",{d:Vd(),n:{}});for(let a of r)a.n>=a.goal||(o.n[a.id]=(o.n[a.id]||0)+Gd.find(c=>c[0]===a.id)[3](n),o.n[a.id]>=a.goal&&(Fd(Od),s.push(`Challenge done: ${a.text}. +${Od} fish`)));_s("lf-day",JSON.stringify(o)),n.fish&&Fd(n.fish);for(let a of Bd())t.includes(a[0])||s.unshift(`Trophy: ${a[1]}`);return s}var $i=null,Vh=!1;async function Wh(n){Vh=n;try{n&&!$i&&!document.hidden?($i=await navigator.wakeLock?.request("screen"),$i?.addEventListener("release",()=>$i=null),Vh||$i?.release()):!n&&$i&&$i.release()}catch{$i=null}}document.addEventListener("visibilitychange",()=>{!document.hidden&&Vh&&Wh(!0)});var zd=["Frosty","Waddle","Noodle","Pickles","Captain","Turbo","Snowball","Gumbo","Dizzy","Pudding","Zippy","Mango"],px=()=>!!(vs("lf-nick")||"").trim();function Wd(n){if(px())return n();let t=document.createElement("form"),e=zd[Math.random()*zd.length|0];t.id="ask",t.innerHTML='<style>#ask{position:fixed;inset:0;z-index:30;background:rgba(3,20,30,.6);display:grid;place-content:start center;grid-template-columns:minmax(0,380px);padding:calc(env(safe-area-inset-top) + 70px) 16px 16px}#ask>div{background:#eff6f7;color:#0b2b3c;border-radius:16px;padding:18px;display:grid;gap:12px;font:550 16px/1.35 Archivo,system-ui,sans-serif}#ask label{font:400 27px/1.05 Bagel,sans-serif}#ask input{height:52px;border:2px solid #0b2b3c;border-radius:10px;padding:0 14px;font:650 19px Archivo,sans-serif;background:#fff;color:#0b2b3c;width:100%;user-select:text;-webkit-user-select:text}#ask button{min-height:54px;border:0;border-radius:10px;background:#ffc51f;box-shadow:0 5px 0 #c98c00;color:#0b2b3c;font:400 21px Bagel,sans-serif}</style><div><label for="askN">What should we call you?</label><input id="askN" maxlength="12" autocomplete="off" spellcheck="false"><button>Let\u2019s go</button></div>',document.body.append(t);let i=t.querySelector("input");i.placeholder=e,i.focus(),t.onsubmit=s=>{s.preventDefault(),_s("lf-nick",i.value.trim().slice(0,12)||e),t.remove(),n()}}var Pp=0,Uu=1,Lp=2;var ua=1,Dp=2,ci=3,Ri=0,un=1,Pe=2,Ui=0,Es=1,Nu=2,Fu=3,Bu=4,Up=5,ns=100,Np=101,Fp=102,Bp=103,Op=104,zp=200,kp=201,Gp=202,Vp=203,Sl=204,wl=205,Hp=206,Wp=207,Xp=208,qp=209,Yp=210,$p=211,Zp=212,Jp=213,Kp=214,ec=0,nc=1,ic=2,As=3,sc=4,rc=5,oc=6,ac=7,Ou=0,jp=1,Qp=2,Ni=0,t0=1,e0=2,n0=3,lc=4,i0=5,s0=6,r0=7,vu="attached",o0="detached",zu=300,Ds=301,Us=302,Ur=303,cc=304,fa=306,is=1e3,es=1001,Tl=1002,xn=1003,a0=1004;var da=1005;var cn=1006,hc=1007;var hi=1008;var jn=1009,ku=1010,Gu=1011,Nr=1012,uc=1013,cs=1014,On=1015,Fr=1016,fc=1017,dc=1018,Br=1020,Vu=35902,Hu=35899,Wu=1021,Xu=1022,In=1023,vr=1026,Or=1027,pc=1028,mc=1029,qu=1030,gc=1031;var xc=1033,pa=33776,ma=33777,ga=33778,xa=33779,yc=35840,_c=35841,vc=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Ic=37813,Pc=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Bc=37820,Oc=37821,zc=36492,kc=36494,Gc=36495,Vc=36283,Hc=36284,Wc=36285,Xc=36286;var Ro=2300,El=2301,bl=2302,Mu=2400,bu=2401,Su=2402;var l0=3200,c0=3201;var Yu=0,h0=1,Fi="",ze="srgb",Cs="srgb-linear",Io="linear",ye="srgb";var Ts=7680;var wu=519,u0=512,f0=513,d0=514,$u=515,p0=516,m0=517,g0=518,x0=519,Al=35044,Zu=35048;var Ju="300 es",Xn=2e3,Po=2001;var Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,To=Math.PI/180,Mr=180/Math.PI;function qn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Ku(n,t){return(n%t+t)%t}function gx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function xx(n,t,e){return n!==t?(e-n)/(t-n):0}function Eo(n,t,e){return(1-e)*n+e*t}function yx(n,t,e,i){return Eo(n,t,1-Math.exp(-e*i))}function _x(n,t=1){return t-Math.abs(Ku(n,t*2)-t)}function vx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Mx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function bx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Sx(n,t){return n+Math.random()*(t-n)}function wx(n){return n*(.5-Math.random())}function Tx(n){n!==void 0&&(Xd=n);let t=Xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ex(n){return n*To}function Ax(n){return n*Mr}function Cx(n){return(n&n-1)===0&&n!==0}function Rx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ix(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Px(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zr={DEG2RAD:To,RAD2DEG:Mr,generateUUID:qn,clamp:te,euclideanModulo:Ku,mapLinear:gx,inverseLerp:xx,lerp:Eo,damp:yx,pingpong:_x,smoothstep:vx,smootherstep:Mx,randInt:bx,randFloat:Sx,randFloatSpread:wx,seededRandom:Tx,degToRad:Ex,radToDeg:Ax,isPowerOfTwo:Cx,ceilPowerOfTwo:Rx,floorPowerOfTwo:Ix,setQuaternionFromProperEuler:Px,normalize:xe,denormalize:Wn},J=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=1-a,p=c*d+l*f+h*x+u*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,p*v);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let _=a*v;if(c=c*m+d*_,l=l*m+f*_,h=h*m+x*_,u=u*m+g*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*f-l*d,t[e+1]=c*x+h*d+l*u-a*f,t[e+2]=l*x+h*f+a*d-c*u,t[e+3]=h*x-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new L,qd=new Pi,Jt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],g=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],T=s[2],E=s[5],C=s[8];return r[0]=o*g+a*v+c*T,r[3]=o*m+a*y+c*E,r[6]=o*p+a*_+c*C,r[1]=l*g+h*v+u*T,r[4]=l*m+h*y+u*E,r[7]=l*p+h*_+u*C,r[2]=d*g+f*v+x*T,r[5]=d*m+f*y+x*E,r[8]=d*p+f*_+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=e*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qh.makeScale(t,e)),this}rotate(t){return this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qh=new Jt;function ju(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y0(){let n=Lo("canvas");return n.style.display="block",n}var Yd={};function br(n){n in Yd||(Yd[n]=!0,console.warn(n))}function _0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $d=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lx(){let n={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cs]:{primaries:t,whitePoint:i,transfer:Io,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),n}var fe=Lx();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr,Cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{nr===void 0&&(nr=Lo("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dx=0,Sr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yh(s[o].image)):r.push(Yh(s[o]))}else r=Yh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Yh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ux=0,$h=new L,qe=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=es,s=es,r=cn,o=hi,a=In,c=jn,l=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=qn(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=zu;qe.DEFAULT_ANISOTROPY=1;var ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(f+1)/2,T=(p+1)/2,E=(h+d)/4,C=(u+g)/4,R=(x+m)/4;return y>_&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=C/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Ii{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new qe(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Do=class extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(po),Ya.subVectors(this.max,po),ir.subVectors(t.a,po),sr.subVectors(t.b,po),rr.subVectors(t.c,po),Zi.subVectors(sr,ir),Ji.subVectors(rr,sr),Ms.subVectors(ir,rr);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Ms.z,Ms.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Ms.z,0,-Ms.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Ms.y,Ms.x,0];return!Zh(e,ir,sr,rr,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Zh(e,ir,sr,rr,Ya))?!1:($a.crossVectors(Zi,Ji),e=[$a.x,$a.y,$a.z],Zh(e,ir,sr,rr,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new L,new L,new L,new L,new L,new L,new L,new L],Gn=new L,qa=new Yn,ir=new L,sr=new L,rr=new L,Zi=new L,Ji=new L,Ms=new L,po=new L,Ya=new L,$a=new L,bs=new L;function Zh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bs.fromArray(n,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=t.dot(bs),l=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Nx=new Yn,mo=new L,Jh=new L,Fn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Nx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);let e=mo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(Jh)),this.expandByPoint(mo.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Si=new L,Kh=new L,Za=new L,Ki=new L,jh=new L,Ja=new L,Qh=new L,ss=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Kh.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=Ki.dot(this.direction),c=-Ki.dot(Za),l=Ki.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kh).addScaledVector(Za,d),f}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){jh.subVectors(e,t),Ja.subVectors(i,t),Qh.crossVectors(jh,Ja);let o=this.direction.dot(Qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let c=a*this.direction.dot(Ja.crossVectors(Ki,Ja));if(c<0)return null;let l=a*this.direction.dot(jh.cross(Ki));if(l<0||c+l>o)return null;let h=-a*Ki.dot(Qh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,x,g,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+x*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,x=l*h,g=l*u;e[0]=d+g*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,x=l*h,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=x*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fx,t,Bx)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),ji.crossVectors(i,En),ji.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ji.crossVectors(i,En)),ji.normalize(),Ka.crossVectors(En,ji),s[0]=ji.x,s[4]=Ka.x,s[8]=En.x,s[1]=ji.y,s[5]=Ka.y,s[9]=En.y,s[2]=ji.z,s[6]=Ka.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],g=i[6],m=i[10],p=i[14],v=i[3],y=i[7],_=i[11],T=i[15],E=s[0],C=s[4],R=s[8],b=s[12],M=s[1],P=s[5],N=s[9],z=s[13],G=s[2],X=s[6],H=s[10],et=s[14],O=s[3],ct=s[7],xt=s[11],mt=s[15];return r[0]=o*E+a*M+c*G+l*O,r[4]=o*C+a*P+c*X+l*ct,r[8]=o*R+a*N+c*H+l*xt,r[12]=o*b+a*z+c*et+l*mt,r[1]=h*E+u*M+d*G+f*O,r[5]=h*C+u*P+d*X+f*ct,r[9]=h*R+u*N+d*H+f*xt,r[13]=h*b+u*z+d*et+f*mt,r[2]=x*E+g*M+m*G+p*O,r[6]=x*C+g*P+m*X+p*ct,r[10]=x*R+g*N+m*H+p*xt,r[14]=x*b+g*z+m*et+p*mt,r[3]=v*E+y*M+_*G+T*O,r[7]=v*C+y*P+_*X+T*ct,r[11]=v*R+y*N+_*H+T*xt,r[15]=v*b+y*z+_*et+T*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+g*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],g=t[13],m=t[14],p=t[15],v=u*m*l-g*d*l+g*c*f-a*m*f-u*c*p+a*d*p,y=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,_=h*g*l-x*u*l+x*a*f-o*g*f-h*a*p+o*u*p,T=x*u*c-h*g*c-x*a*d+o*g*d+h*a*m-o*u*m,E=e*v+i*y+s*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=v*C,t[1]=(g*d*r-u*m*r-g*s*f+i*m*f+u*s*p-i*d*p)*C,t[2]=(a*m*r-g*c*r+g*s*l-i*m*l-a*s*p+i*c*p)*C,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*C,t[4]=y*C,t[5]=(h*m*r-x*d*r+x*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*C,t[8]=_*C,t[9]=(x*u*r-h*g*r-x*i*f+e*g*f+h*i*p-e*u*p)*C,t[10]=(o*g*r-x*a*r+x*i*l-e*g*l-o*i*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*C,t[12]=T*C,t[13]=(h*g*s-x*u*s+x*i*d-e*g*d-h*i*m+e*u*m)*C,t[14]=(x*a*s-o*g*s-x*i*c+e*g*c+o*i*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,g=o*h,m=o*u,p=a*u,v=c*l,y=c*h,_=c*u,T=i.x,E=i.y,C=i.z;return s[0]=(1-(g+p))*T,s[1]=(f+_)*T,s[2]=(x-y)*T,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(x+y)*C,s[9]=(m-v)*C,s[10]=(1-(d+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let l=1/r,h=1/o,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===Xn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Po)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===Xn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Po)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},or=new L,Vn=new se,Fx=new L(0,0,0),Bx=new L(1,1,1),ji=new L,Ka=new L,En=new L,Jd=new se,Kd=new Pi,$n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ox=0,jd=new L,ar=new Pi,wi=new se,ja=new L,go=new L,zx=new L,kx=new Pi,Qd=new L(1,0,0),tp=new L(0,1,0),ep=new L(0,0,1),np={type:"added"},Gx={type:"removed"},lr={type:"childadded",child:null},tu={type:"childremoved",child:null},Be=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new $n,i=new Pi,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tp,t)}rotateZ(t){return this.rotateOnAxis(ep,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tp,t)}translateZ(t){return this.translateOnAxis(ep,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ja.copy(t):ja.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(go,ja,this.up):wi.lookAt(ja,go,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(wi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(np),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gx),tu.child=t,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(np),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,zx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,kx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Be.DEFAULT_UP=new L(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new L,Ti=new L,eu=new L,Ei=new L,cr=new L,hr=new L,ip=new L,nu=new L,iu=new L,su=new L,ru=new ve,ou=new ve,au=new ve,Ai=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),Ti.subVectors(i,e),eu.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(Ti),c=Hn.dot(eu),l=Ti.dot(Ti),h=Ti.dot(eu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(t,e),ou.fromBufferAttribute(t,i),au.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),Ti.subVectors(t,e),Hn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Hn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,i),hr.subVectors(r,i),nu.subVectors(t,i);let c=cr.dot(nu),l=hr.dot(nu);if(c<=0&&l<=0)return e.copy(i);iu.subVectors(t,s);let h=cr.dot(iu),u=hr.dot(iu);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(cr,o);su.subVectors(t,r);let f=cr.dot(su),x=hr.dot(su);if(x>=0&&f<=x)return e.copy(r);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(hr,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return ip.subVectors(r,s),a=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(ip,a);let p=1/(m+g+d);return o=g*p,a=d*p,e.copy(i).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function lu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Ku(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lu(o,r,t+1/3),this.g=lu(o,r,t),this.b=lu(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let i=v0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return fe.workingToColorSpace(sn.copy(this),t),Math.round(te(sn.r*255,0,255))*65536+Math.round(te(sn.g*255,0,255))*256+Math.round(te(sn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(sn.copy(this),e);let i=sn.r,s=sn.g,r=sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=ze){fe.workingToColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,s=sn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Qa);let i=Eo(Qi.h,Qa.h,e),s=Eo(Qi.s,Qa.s,e),r=Eo(Qi.l,Qa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new ft;ft.NAMES=v0;var Vx=0,Zn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Es,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==wl&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ae=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new L,tl=new J,Hx=0,pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Al,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}};var Uo=class extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var No=class extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wx=0,Un=new se,cu=new Be,ur=new L,An=new Yn,xo=new Yn,Je=new L,ue=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?No:Uo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(An.min,xo.min),An.expandByPoint(Je),Je.addVectors(An.max,xo.max),An.expandByPoint(Je)):(An.expandByPoint(xo.min),An.expandByPoint(xo.max))}An.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(t,l),Je.add(ur)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new L,c[R]=new L;let l=new L,h=new L,u=new L,d=new J,f=new J,x=new J,g=new L,m=new L;function p(R,b,M){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),x.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let P=1/(f.x*x.y-x.x*f.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(P),a[R].add(g),a[b].add(g),a[M].add(g),c[R].add(m),c[b].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){let M=v[R],P=M.start,N=M.count;for(let z=P,G=P+N;z<G;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new L,_=new L,T=new L,E=new L;function C(R){T.fromBufferAttribute(s,R),E.copy(T);let b=a[R];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(E,b);let P=_.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,b=v.length;R<b;++R){let M=v[R],P=M.start,N=M.count;for(let z=P,G=P+N;z<G;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sp=new se,Ss=new ss,el=new Fn,rp=new L,nl=new L,il=new L,sl=new L,hu=new L,rl=new L,op=new L,ol=new L,ne=class extends Be{constructor(t=new ue,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(hu.fromBufferAttribute(u,t),o?rl.addScaledVector(hu,h):rl.addScaledVector(hu.sub(e),h))}e.add(rl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(el.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(el,rp)===null||Ss.origin.distanceToSquared(rp)>(t.far-t.near)**2))&&(sp.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(sp),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let E=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=al(this,p,t,i,l,h,u,E,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=al(this,o,t,i,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let E=_,C=_+1,R=_+2;s=al(this,p,t,i,l,h,u,E,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let v=m,y=m+1,_=m+2;s=al(this,o,t,i,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Xx(n,t,e,i,s,r,o,a){let c;if(t.side===un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ri,a),c===null)return null;ol.copy(a),ol.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ol);return l<e.near||l>e.far?null:{distance:l,point:ol.clone(),object:n}}function al(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,nl),n.getVertexPosition(c,il),n.getVertexPosition(l,sl);let h=Xx(n,t,e,i,nl,il,sl,op);if(h){let u=new L;Ai.getBarycoord(op,nl,il,sl,u),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,c,l,u,new J)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,c,l,u,new J)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Ai.getNormal(nl,il,sl,d.normal),h.face=d,h.barycoord=u}return h}var en=class n extends ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function x(g,m,p,v,y,_,T,E,C,R,b){let M=_/C,P=T/R,N=_/2,z=T/2,G=E/2,X=C+1,H=R+1,et=0,O=0,ct=new L;for(let xt=0;xt<H;xt++){let mt=xt*P-z;for(let kt=0;kt<X;kt++){let Qt=kt*M-N;ct[g]=Qt*v,ct[m]=mt*y,ct[p]=G,l.push(ct.x,ct.y,ct.z),ct[g]=0,ct[m]=0,ct[p]=E>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(kt/C),u.push(1-xt/R),et+=1}}for(let xt=0;xt<R;xt++)for(let mt=0;mt<C;mt++){let kt=d+mt+X*xt,Qt=d+mt+X*(xt+1),Xt=d+(mt+1)+X*(xt+1),Gt=d+(mt+1)+X*xt;c.push(kt,Qt,Gt),c.push(Qt,Xt,Gt),O+=6}a.addGroup(f,O,b),f+=O,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ns(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function rn(n){let t={};for(let e=0;e<n.length;e++){let i=Ns(n[e]);for(let s in i)t[s]=i[s]}return t}function qx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var M0={clone:Ns,merge:rn},Yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yx,this.fragmentShader=$x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=qx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Fo=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new L,ap=new J,lp=new J,tn=class extends Fo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,ap,lp),e.subVectors(lp,ap)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fr=-90,dr=1,Pl=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new tn(fr,dr,t,e);r.layers=this.layers,this.add(r);let o=new tn(fr,dr,t,e);o.layers=this.layers,this.add(o);let a=new tn(fr,dr,t,e);a.layers=this.layers,this.add(a);let c=new tn(fr,dr,t,e);c.layers=this.layers,this.add(c);let l=new tn(fr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Bo=class extends qe{constructor(t=[],e=Ds,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ll=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ui});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=cn),new Pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ee=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zx={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Oo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zo=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ko=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new L,Er=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Li=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,yo=new L,mr=new L,gr=new L,xr=new J,_o=new J,b0=new se,ll=new L,vo=new L,cl=new L,cp=new J,uu=new J,hp=new J,rs=class extends Be{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ko(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Er(i,3,0,!1)),pr.setAttribute("uv",new Er(i,2,3,!1))}this.geometry=pr,this.material=t,this.center=new J(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),b0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;hl(ll.set(-.5,-.5,0),gr,o,mr,s,r),hl(vo.set(.5,-.5,0),gr,o,mr,s,r),hl(cl.set(.5,.5,0),gr,o,mr,s,r),cp.set(0,0),uu.set(1,0),hp.set(1,1);let a=t.ray.intersectTriangle(ll,vo,cl,!1,yo);if(a===null&&(hl(vo.set(-.5,.5,0),gr,o,mr,s,r),uu.set(0,1),a=t.ray.intersectTriangle(ll,cl,vo,!1,yo),a===null))return;let c=t.ray.origin.distanceTo(yo);c<t.near||c>t.far||e.push({distance:c,point:yo.clone(),uv:Ai.getInterpolation(yo,ll,vo,cl,cp,uu,hp,new J),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function hl(n,t,e,i,s,r){xr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(_o.x=r*xr.x-s*xr.y,_o.y=s*xr.x+r*xr.y):_o.copy(xr),n.copy(t),n.x+=_o.x,n.y+=_o.y,n.applyMatrix4(b0)}var up=new L,fp=new ve,dp=new ve,Jx=new L,pp=new se,ul=new L,fu=new Fn,mp=new se,du=new ss,Go=class extends ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ul),this.boundingBox.expandByPoint(ul)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ul),this.boundingSphere.expandByPoint(ul)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(s),t.ray.intersectsSphere(fu)!==!1&&(mp.copy(s).invert(),du.copy(t.ray).applyMatrix4(mp),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,du)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;fp.fromBufferAttribute(s.attributes.skinIndex,t),dp.fromBufferAttribute(s.attributes.skinWeight,t),up.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=dp.getComponent(r);if(o!==0){let a=fp.getComponent(r);pp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Jx.copy(up).applyMatrix4(pp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends Be{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rs=class extends qe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=xn,h=xn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gp=new se,Kx=new se,Vo=class n{constructor(t=[],e=[]){this.uuid=qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new se;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Kx;gp.multiplyMatrices(a,e[r]),gp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Rs(e,t,t,In,On);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new se().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Cr=class extends pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new se,xp=new se,fl=[],yp=new Yn,jx=new se,Mo=new ne,bo=new Fn,os=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),yp.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(yp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),bo.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),xp.multiplyMatrices(i,yr),Mo.matrixWorld=xp,Mo.raycast(t,fl);for(let o=0,a=fl.length;o<a;o++){let c=fl[o];c.instanceId=r,c.object=this,e.push(c)}fl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,pc,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pu=new L,Qx=new L,ty=new Jt,Nn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pu.subVectors(i,e).cross(Qx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ty.getNormalMatrix(t),s=this.coplanarPoint(pu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Fn,ey=new J(.5,.5),dl=new L,Rr=class{constructor(t=new Nn,e=new Nn,i=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,p-x,T-v).normalize(),s[1].setComponents(l+o,f+h,p+x,T+v).normalize(),s[2].setComponents(l+a,f+u,p+g,T+y).normalize(),s[3].setComponents(l-a,f-u,p-g,T-y).normalize(),i)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,T-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,T-_).normalize(),e===Xn)s[5].setComponents(l+c,f+d,p+m,T+_).normalize();else if(e===Po)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=ey.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(dl.x=s.normal.x>0?t.max.x:t.min.x,dl.y=s.normal.y>0?t.max.y:t.min.y,dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ir=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new L,Ul=new L,_p=new se,So=new ss,pl=new Fn,mu=new L,vp=new L,Ho=class extends Be{constructor(t=new ue,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Ul.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Dl.distanceTo(Ul);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;_p.copy(s).invert(),So.copy(t.ray).applyMatrix4(_p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=h.getX(g),v=h.getX(g+1),y=ml(this,t,So,c,p,v,g);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),p=ml(this,t,So,c,g,m,x-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=ml(this,t,So,c,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){let g=ml(this,t,So,c,x-1,f,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ml(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Ul.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Ul,mu,vp)>i)return;mu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(mu);if(!(l<t.near||l>t.far))return{distance:l,point:vp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Nl=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mp=new se,Tu=new ss,gl=new Fn,xl=new L,Pr=class extends Be{constructor(t=new ue,e=new Nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,t.ray.intersectsSphere(gl)===!1)return;Mp.copy(s).invert(),Tu.copy(t.ray).applyMatrix4(Mp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=d,g=f;x<g;x++){let m=l.getX(x);xl.fromBufferAttribute(u,m),bp(xl,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,g=f;x<g;x++)xl.fromBufferAttribute(u,x),bp(xl,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bp(n,t,e,i,s,r,o){let a=Tu.distanceSqToPoint(n);if(a<e){let c=new L;Tu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bn=class extends qe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wo=class extends qe{constructor(t,e,i=cs,s,r,o,a=xn,c=xn,l,h=vr,u=1){if(h!==vr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xo=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jn=class n extends ue{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=i*2+r,g=s+1,m=new L,p=new L;for(let v=0;v<=x;v++){let y=0,_=0,T=0,E=0;if(v<=i){let b=v/i,M=b*Math.PI/2;_=-h-t*Math.cos(M),T=t*Math.sin(M),E=-t*Math.cos(M),y=b*u}else if(v<=i+r){let b=(v-i)/r;_=-h+b*e,T=t,E=0,y=u+b*d}else{let b=(v-i-r)/i,M=b*Math.PI/2;_=h+t*Math.sin(M),T=t*Math.cos(M),E=t*Math.sin(M),y=u+d+b*u}let C=Math.max(0,Math.min(1,y/f)),R=0;v===0?R=.5/s:v===x&&(R=-.5/s);for(let b=0;b<=s;b++){let M=b/s,P=M*Math.PI*2,N=Math.sin(P),z=Math.cos(P);p.x=-T*z,p.y=_,p.z=T*N,a.push(p.x,p.y,p.z),m.set(-T*z,E,T*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+R,C)}if(v>0){let b=(v-1)*g;for(let M=0;M<s;M++){let P=b+M,N=b+M+1,z=v*g+M,G=v*g+M+1;o.push(P,N,z),o.push(N,G,z)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qo=class n extends ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new J;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jt=class n extends ue{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],m=i/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function v(){let _=new L,T=new L,E=0,C=(e-t)/i;for(let R=0;R<=r;R++){let b=[],M=R/r,P=M*(e-t)+t;for(let N=0;N<=s;N++){let z=N/s,G=z*c+a,X=Math.sin(G),H=Math.cos(G);T.x=P*X,T.y=-M*i+m,T.z=P*H,u.push(T.x,T.y,T.z),_.set(X,C,H).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-M),b.push(x++)}g.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=g[b][R],P=g[b+1][R],N=g[b+1][R+1],z=g[b][R+1];(t>0||b!==0)&&(h.push(M,P,z),E+=3),(e>0||b!==r-1)&&(h.push(P,N,z),E+=3)}l.addGroup(p,E,0),p+=E}function y(_){let T=x,E=new J,C=new L,R=0,b=_===!0?t:e,M=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),x++;let P=x;for(let N=0;N<=s;N++){let G=N/s*c+a,X=Math.cos(G),H=Math.sin(G);C.x=b*H,C.y=m*M,C.z=b*X,u.push(C.x,C.y,C.z),d.push(0,M,0),E.x=X*.5+.5,E.y=H*.5*M+.5,f.push(E.x,E.y),x++}for(let N=0;N<s;N++){let z=T+N,G=P+N;_===!0?h.push(G,G+1,z):h.push(G+1,G,z),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ke=class n extends jt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yo=class n extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new L,_=new L,T=new L;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],_),f(e[E+2],T),c(y,_,T,v)}function c(v,y,_,T){let E=T+1,C=[];for(let R=0;R<=E;R++){C[R]=[];let b=v.clone().lerp(_,R/E),M=y.clone().lerp(_,R/E),P=E-R;for(let N=0;N<=P;N++)N===0&&R===E?C[R][N]=b:C[R][N]=b.clone().lerp(M,N/P)}for(let R=0;R<E;R++)for(let b=0;b<2*(E-R)-1;b++){let M=Math.floor(b/2);b%2===0?(d(C[R][M+1]),d(C[R+1][M]),d(C[R][M])):(d(C[R][M+1]),d(C[R+1][M+1]),d(C[R+1][M]))}}function l(v){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(_,1-T)}x(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],T=o[v+4],E=Math.max(y,_,T),C=Math.min(y,_,T);E>.9&&C<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function x(){let v=new L,y=new L,_=new L,T=new L,E=new J,C=new J,R=new J;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),T.copy(v).add(y).add(_).divideScalar(3);let P=m(T);g(E,M+0,v,P),g(C,M+2,y,P),g(R,M+4,_,P)}}function g(v,y,_,T){T<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new J:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new se;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends Cn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new J){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Lr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var yl=new L,gu=new tf,xu=new tf,yu=new tf,Bl=class extends Cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(yl.subVectors(s[0],s[1]).add(s[0]),l=yl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),gu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),xu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),yu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),xu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),yu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(gu.calc(c),xu.calc(c),yu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function ny(n,t){let e=1-n;return e*e*t}function iy(n,t){return 2*(1-n)*n*t}function sy(n,t){return n*n*t}function Ao(n,t,e,i){return ny(n,t)+iy(n,e)+sy(n,i)}function ry(n,t){let e=1-n;return e*e*e*t}function oy(n,t){let e=1-n;return 3*e*e*n*t}function ay(n,t){return 3*(1-n)*n*n*t}function ly(n,t){return n*n*n*t}function Co(n,t,e,i,s){return ry(n,t)+oy(n,e)+ay(n,i)+ly(n,s)}var $o=class extends Cn{constructor(t=new J,e=new J,i=new J,s=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new J){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends Cn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends Cn{constructor(t=new J,e=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new J){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Cn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Cn{constructor(t=new J,e=new J,i=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new J){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends Cn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y),Ao(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new J){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Sp(a,c.x,l.x,h.x,u.x),Sp(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Bl,CubicBezierCurve:$o,CubicBezierCurve3:Ol,EllipseCurve:Lr,LineCurve:Zo,LineCurve3:zl,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:kl,SplineCurve:Ko}),Gl=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Eu[s.type]().fromJSON(s))}return this}},jo=class extends Gl{constructor(t){super(),this.type="Path",this.currentPoint=new J,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zo(this.currentPoint.clone(),new J(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Jo(this.currentPoint.clone(),new J(t,e),new J(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new $o(this.currentPoint.clone(),new J(t,e),new J(i,s),new J(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ko(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Lr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class extends jo{constructor(t){super(t),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new jo().fromJSON(s))}return this}};function cy(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=S0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=py(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=n[d],x=n[d+1];f<a&&(a=f),x<c&&(c=x),f>h&&(h=f),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Qo(r,o,e,a,c,l,0),o}function S0(n,t,e,i,s){let r;if(s===Ty(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=wp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=wp(o/i|0,n[o],n[o+1],r);return r&&Dr(r,r.next)&&(ea(r),r=r.next),r}function Is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Dr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_y(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?uy(n,i,s,r):hy(n)){t.push(c.i,n.i,l.i),ea(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=fy(Is(n),t),Qo(n,t,e,i,s,r,2)):o===2&&dy(n,t,e,i,s,r):Qo(Is(n),t,e,i,s,r,1);break}}}function hy(n){let t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&wo(s,a,r,c,o,l,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function uy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),x=Math.min(h,u,d),g=Math.max(a,c,l),m=Math.max(h,u,d),p=Au(f,x,t,e,i),v=Au(g,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=f&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&wo(a,h,c,u,l,d,y.x,y.y)&&Fe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&wo(a,h,c,u,l,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&wo(a,h,c,u,l,d,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&wo(a,h,c,u,l,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fy(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Dr(i,s)&&T0(i,e,e.next,s)&&ta(i,s)&&ta(s,i)&&(t.push(i.i,e.i,s.i),ea(e),ea(e.next),e=n=s),e=e.next}while(e!==n);return Is(e)}function dy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&by(o,a)){let c=E0(o,a);o=Is(o,o.next),c=Is(c,c.next),Qo(o,t,e,i,s,r,0),Qo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function py(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=S0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(My(l))}s.sort(my);for(let r=0;r<s.length;r++)e=gy(s[r],e);return e}function my(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function gy(n,t){let e=xy(n,t);if(!e)return t;let i=E0(e,n);return Is(i,i.next),Is(e,e.next)}function xy(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Dr(n,e))return e;do{if(Dr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&w0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ta(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&yy(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function yy(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function _y(n,t,e,i){let s=n;do s.z===0&&(s.z=Au(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vy(s)}function vy(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Au(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function My(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function w0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function wo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&w0(n,t,e,i,s,r,o,a)}function by(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Sy(n,t)&&(ta(n,t)&&ta(t,n)&&wy(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||Dr(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Dr(n,t){return n.x===t.x&&n.y===t.y}function T0(n,t,e,i){let s=vl(Fe(n,t,e)),r=vl(Fe(n,t,i)),o=vl(Fe(e,i,n)),a=vl(Fe(e,i,t));return!!(s!==r&&o!==a||s===0&&_l(n,e,t)||r===0&&_l(n,i,t)||o===0&&_l(e,n,i)||a===0&&_l(e,t,i))}function _l(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vl(n){return n>0?1:n<0?-1:0}function Sy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&T0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ta(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function wy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function E0(n,t){let e=Cu(n.i,n.x,n.y),i=Cu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function wp(n,t,e,i){let s=Cu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ty(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ru=class{static triangulate(t,e,i=2){return cy(t,e,i)}},ai=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Tp(t),Ep(i,t);let o=t.length;e.forEach(Tp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ep(i,e[c]);let a=Ru.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Tp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ep(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var na=class n extends ue{constructor(t=new Di([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ey,y,_=!1,T,E,C,R;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,T=p.computeFrenetFrames(h,!1),E=new L,C=new L,R=new L),d||(m=0,f=0,x=0,g=0);let b=a.extractPoints(l),M=b.shape,P=b.holes;if(!ai.isClockWise(M)){M=M.reverse();for(let it=0,j=P.length;it<j;it++){let K=P[it];ai.isClockWise(K)&&(P[it]=K.reverse())}}function z(it){let K=10000000000000001e-36,Z=it[0];for(let dt=1;dt<=it.length;dt++){let st=dt%it.length,pt=it[st],$t=pt.x-Z.x,qt=pt.y-Z.y,A=$t*$t+qt*qt,S=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(Z.x),Math.abs(Z.y)),k=K*S*S;if(A<=k){it.splice(st,1),dt--;continue}Z=pt}}z(M),P.forEach(z);let G=P.length,X=M;for(let it=0;it<G;it++){let j=P[it];M=M.concat(j)}function H(it,j,K){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(j,K)}let et=M.length;function O(it,j,K){let Z,dt,st,pt=it.x-j.x,$t=it.y-j.y,qt=K.x-it.x,A=K.y-it.y,S=pt*pt+$t*$t,k=pt*A-$t*qt;if(Math.abs(k)>Number.EPSILON){let q=Math.sqrt(S),nt=Math.sqrt(qt*qt+A*A),Y=j.x-$t/q,Lt=j.y+pt/q,ut=K.x-A/nt,Rt=K.y+qt/nt,It=((ut-Y)*A-(Rt-Lt)*qt)/(pt*A-$t*qt);Z=Y+pt*It-it.x,dt=Lt+$t*It-it.y;let ot=Z*Z+dt*dt;if(ot<=2)return new J(Z,dt);st=Math.sqrt(ot/2)}else{let q=!1;pt>Number.EPSILON?qt>Number.EPSILON&&(q=!0):pt<-Number.EPSILON?qt<-Number.EPSILON&&(q=!0):Math.sign($t)===Math.sign(A)&&(q=!0),q?(Z=-$t,dt=pt,st=Math.sqrt(S)):(Z=pt,dt=$t,st=Math.sqrt(S/2))}return new J(Z/st,dt/st)}let ct=[];for(let it=0,j=X.length,K=j-1,Z=it+1;it<j;it++,K++,Z++)K===j&&(K=0),Z===j&&(Z=0),ct[it]=O(X[it],X[K],X[Z]);let xt=[],mt,kt=ct.concat();for(let it=0,j=G;it<j;it++){let K=P[it];mt=[];for(let Z=0,dt=K.length,st=dt-1,pt=Z+1;Z<dt;Z++,st++,pt++)st===dt&&(st=0),pt===dt&&(pt=0),mt[Z]=O(K[Z],K[st],K[pt]);xt.push(mt),kt=kt.concat(mt)}let Qt;if(m===0)Qt=ai.triangulateShape(X,P);else{let it=[],j=[];for(let K=0;K<m;K++){let Z=K/m,dt=f*Math.cos(Z*Math.PI/2),st=x*Math.sin(Z*Math.PI/2)+g;for(let pt=0,$t=X.length;pt<$t;pt++){let qt=H(X[pt],ct[pt],st);Ut(qt.x,qt.y,-dt),Z===0&&it.push(qt)}for(let pt=0,$t=G;pt<$t;pt++){let qt=P[pt];mt=xt[pt];let A=[];for(let S=0,k=qt.length;S<k;S++){let q=H(qt[S],mt[S],st);Ut(q.x,q.y,-dt),Z===0&&A.push(q)}Z===0&&j.push(A)}}Qt=ai.triangulateShape(it,j)}let Xt=Qt.length,Gt=x+g;for(let it=0;it<et;it++){let j=d?H(M[it],kt[it],Gt):M[it];_?(C.copy(T.normals[0]).multiplyScalar(j.x),E.copy(T.binormals[0]).multiplyScalar(j.y),R.copy(y[0]).add(C).add(E),Ut(R.x,R.y,R.z)):Ut(j.x,j.y,0)}for(let it=1;it<=h;it++)for(let j=0;j<et;j++){let K=d?H(M[j],kt[j],Gt):M[j];_?(C.copy(T.normals[it]).multiplyScalar(K.x),E.copy(T.binormals[it]).multiplyScalar(K.y),R.copy(y[it]).add(C).add(E),Ut(R.x,R.y,R.z)):Ut(K.x,K.y,u/h*it)}for(let it=m-1;it>=0;it--){let j=it/m,K=f*Math.cos(j*Math.PI/2),Z=x*Math.sin(j*Math.PI/2)+g;for(let dt=0,st=X.length;dt<st;dt++){let pt=H(X[dt],ct[dt],Z);Ut(pt.x,pt.y,u+K)}for(let dt=0,st=P.length;dt<st;dt++){let pt=P[dt];mt=xt[dt];for(let $t=0,qt=pt.length;$t<qt;$t++){let A=H(pt[$t],mt[$t],Z);_?Ut(A.x,A.y+y[h-1].y,y[h-1].x+K):Ut(A.x,A.y,u+K)}}}$(),tt();function $(){let it=s.length/3;if(d){let j=0,K=et*j;for(let Z=0;Z<Xt;Z++){let dt=Qt[Z];Ct(dt[2]+K,dt[1]+K,dt[0]+K)}j=h+m*2,K=et*j;for(let Z=0;Z<Xt;Z++){let dt=Qt[Z];Ct(dt[0]+K,dt[1]+K,dt[2]+K)}}else{for(let j=0;j<Xt;j++){let K=Qt[j];Ct(K[2],K[1],K[0])}for(let j=0;j<Xt;j++){let K=Qt[j];Ct(K[0]+et*h,K[1]+et*h,K[2]+et*h)}}i.addGroup(it,s.length/3-it,0)}function tt(){let it=s.length/3,j=0;wt(X,j),j+=X.length;for(let K=0,Z=P.length;K<Z;K++){let dt=P[K];wt(dt,j),j+=dt.length}i.addGroup(it,s.length/3-it,1)}function wt(it,j){let K=it.length;for(;--K>=0;){let Z=K,dt=K-1;dt<0&&(dt=it.length-1);for(let st=0,pt=h+m*2;st<pt;st++){let $t=et*st,qt=et*(st+1),A=j+Z+$t,S=j+dt+$t,k=j+dt+qt,q=j+Z+qt;ae(A,S,k,q)}}}function Ut(it,j,K){c.push(it),c.push(j),c.push(K)}function Ct(it,j,K){Te(it),Te(j),Te(K);let Z=s.length/3,dt=v.generateTopUV(i,s,Z-3,Z-2,Z-1);D(dt[0]),D(dt[1]),D(dt[2])}function ae(it,j,K,Z){Te(it),Te(j),Te(Z),Te(j),Te(K),Te(Z);let dt=s.length/3,st=v.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);D(st[0]),D(st[1]),D(st[3]),D(st[1]),D(st[2]),D(st[3])}function Te(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function D(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ay(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eu[s.type]().fromJSON(s)),new n(i,t.options)}},Ey={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new J(r,o),new J(a,c),new J(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new J(o,1-c),new J(l,1-u),new J(d,1-x),new J(g,1-p)]:[new J(a,1-c),new J(h,1-u),new J(f,1-x),new J(m,1-p)]}};function Ay(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kn=class n extends Yo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ia=class n extends ue{constructor(t=[new J(0,-.5),new J(.5,0),new J(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,d=new J,f=new L,x=new L,g=new L,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let v=0;v<=e;v++){let y=i+v*h*s,_=Math.sin(y),T=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),d.x=v/e,d.y=E/(t.length-1),a.push(d.x,d.y);let C=c[3*E+0]*_,R=c[3*E+1],b=c[3*E+0]*T;l.push(C,R,b)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,T=_,E=_+t.length,C=_+t.length+1,R=_+1;r.push(T,E,R),r.push(C,R,E)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},sa=class n extends Yo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},hn=class n extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let y=0;y<l;y++){let _=y*u-r;x.push(_,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),T=v+1+l*(p+1),E=v+1+l*p;f.push(y,_,E),f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ps=class n extends ue{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new L,x=new J;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){let m=g*(i+1);for(let p=0;p<i;p++){let v=p+m,y=v,_=v+i+1,T=v+i+2,E=v+1;a.push(y,_,E),a.push(_,T,E)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ra=class n extends ue{constructor(t=new Di([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,x=d.holes;ai.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=x.length;m<p;m++){let v=x[m];ai.isClockWise(v)===!0&&(x[m]=v.reverse())}let g=ai.triangulateShape(f,x);for(let m=0,p=x.length;m<p;m++){let v=x[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=g.length;m<p;m++){let v=g[m],y=v[0]+u,_=v[1]+u,T=v[2]+u;i.push(y,_,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Cy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var St=class n extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){let v=[],y=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(E+_,1-y),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let y=h[p][v+1],_=h[p][v],T=h[p+1][v],E=h[p+1][v+1];(p!==0||o>0)&&f.push(y,_,E),(p!==i-1||c<Math.PI)&&f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Me=class n extends ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let g=x/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let g=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,v=(s+1)*f+x;o.push(g,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Yt=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oa=class extends Yt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Vl=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ml(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ry(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ls=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends Ls{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=t,a=2*e-i;break;case Su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bu:o=t,c=2*i-e;break;case Su:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,y=(-1-f)*m+(1.5+f)*g+.5*x,_=f*m-f*g;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[l+T]+y*o[c+T]+_*o[u+T];return r}},Xl=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ql=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ml(e,this.TimeBufferType),this.values=Ml(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ml(t.times,Array),values:Ml(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ry(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[f+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=El;var as=class extends Rn{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ro;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Yl.prototype.ValueTypeName="color";var $l=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="number";var Zl=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Pi.slerpFlat(r,0,o,l-a,o,l,c);return r}},aa=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Rn{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ro;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Jl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},A0=new Kl,jl=class{constructor(t){this.manager=t!==void 0?t:A0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ql=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var _u=new se,Ap=new L,Cp=new L,Iu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ap),Cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cp),e.updateMatrixWorld(),_u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_u)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var la=class extends Fo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pu=class extends Iu{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends Ql{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tc=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ef="\\[\\]\\.:\\/",Iy=new RegExp("["+ef+"]","g"),nf="[^"+ef+"]",Py="[^"+ef.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",nf),Dy=/(WCOD+)?/.source.replace("WCOD",Py),Uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),Ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),Fy=new RegExp("^"+Ly+Dy+Uy+Ny+"$"),By=["material","materials","bones","map"],Lu=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(t){let e=Fy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);By.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Lu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ew=new Float32Array(1);var Rp=new se,ha=class{constructor(t,e,i=0,s=1/0){this.ray=new ss(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rp),this}intersectObject(t,e=!0,i=[]){return Du(t,this,i,e),i.sort(Ip),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Du(t[s],this,i,e);return i.sort(Ip),i}};function Ip(n,t){return n.distance-t.distance}function Du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Du(r[o],t,e,!0)}}function sf(n,t,e,i){let s=Oy(i);switch(e){case Wu:return n*t;case pc:return n*t/s.components*s.byteLength;case mc:return n*t/s.components*s.byteLength;case qu:return n*t*2/s.components*s.byteLength;case gc:return n*t*2/s.components*s.byteLength;case Xu:return n*t*3/s.components*s.byteLength;case In:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:case Mc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case vc:return Math.max(n,8)*Math.max(t,8)/2;case bc:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zc:case kc:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Oy(n){switch(n){case jn:case ku:return{byteLength:1,components:1};case Nr:case Gu:case Fr:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case cs:case uc:case On:return{byteLength:4,components:1};case Vu:case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function K0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Hy(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xy=`#ifdef USE_ALPHAHASH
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
#endif`,qy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jy=`#ifdef USE_AOMAP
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
#endif`,Ky=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jy=`#ifdef USE_BATCHING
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
#endif`,Qy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i_=`#ifdef USE_IRIDESCENCE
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
#endif`,s_=`#ifdef USE_BUMPMAP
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d_=`#define PI 3.141592653589793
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
} // validated`,p_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v_="gl_FragColor = linearToOutputTexel( gl_FragColor );",M_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N_=`uniform bool receiveShadow;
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
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G_=`PhysicalMaterial material;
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
#endif`,V_=`struct PhysicalMaterial {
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
}`,H_=`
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q_=`#if defined( USE_POINTS_UV )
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
#endif`,tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`#ifdef USE_MORPHTARGETS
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
#endif`,ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fv=`#ifdef USE_NORMALMAP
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
#endif`,dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cv=`float getShadowMask() {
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
}`,Rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wv=`uniform sampler2D t2D;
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`#include <common>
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
}`,Jv=`#if DEPTH_PACKING == 3200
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
}`,Kv=`#define DISTANCE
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
}`,jv=`#define DISTANCE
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`uniform float scale;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define MATCAP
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
}`,l1=`#define MATCAP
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
}`,c1=`#define NORMAL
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
}`,h1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,d1=`#define STANDARD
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
}`,p1=`#define STANDARD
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
}`,m1=`#define TOON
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
}`,g1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,y1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,v1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,b1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Wy,alphahash_pars_fragment:Xy,alphamap_fragment:qy,alphamap_pars_fragment:Yy,alphatest_fragment:$y,alphatest_pars_fragment:Zy,aomap_fragment:Jy,aomap_pars_fragment:Ky,batching_pars_vertex:jy,batching_vertex:Qy,begin_vertex:t_,beginnormal_vertex:e_,bsdfs:n_,iridescence_fragment:i_,bumpmap_pars_fragment:s_,clipping_planes_fragment:r_,clipping_planes_pars_fragment:o_,clipping_planes_pars_vertex:a_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:h_,color_pars_vertex:u_,color_vertex:f_,common:d_,cube_uv_reflection_fragment:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:x_,emissivemap_fragment:y_,emissivemap_pars_fragment:__,colorspace_fragment:v_,colorspace_pars_fragment:M_,envmap_fragment:b_,envmap_common_pars_fragment:S_,envmap_pars_fragment:w_,envmap_pars_vertex:T_,envmap_physical_pars_fragment:F_,envmap_vertex:E_,fog_vertex:A_,fog_pars_vertex:C_,fog_fragment:R_,fog_pars_fragment:I_,gradientmap_pars_fragment:P_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:U_,lights_pars_begin:N_,lights_toon_fragment:B_,lights_toon_pars_fragment:O_,lights_phong_fragment:z_,lights_phong_pars_fragment:k_,lights_physical_fragment:G_,lights_physical_pars_fragment:V_,lights_fragment_begin:H_,lights_fragment_maps:W_,lights_fragment_end:X_,logdepthbuf_fragment:q_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:$_,logdepthbuf_vertex:Z_,map_fragment:J_,map_pars_fragment:K_,map_particle_fragment:j_,map_particle_pars_fragment:Q_,metalnessmap_fragment:tv,metalnessmap_pars_fragment:ev,morphinstance_vertex:nv,morphcolor_vertex:iv,morphnormal_vertex:sv,morphtarget_pars_vertex:rv,morphtarget_vertex:ov,normal_fragment_begin:av,normal_fragment_maps:lv,normal_pars_fragment:cv,normal_pars_vertex:hv,normal_vertex:uv,normalmap_pars_fragment:fv,clearcoat_normal_fragment_begin:dv,clearcoat_normal_fragment_maps:pv,clearcoat_pars_fragment:mv,iridescence_pars_fragment:gv,opaque_fragment:xv,packing:yv,premultiplied_alpha_fragment:_v,project_vertex:vv,dithering_fragment:Mv,dithering_pars_fragment:bv,roughnessmap_fragment:Sv,roughnessmap_pars_fragment:wv,shadowmap_pars_fragment:Tv,shadowmap_pars_vertex:Ev,shadowmap_vertex:Av,shadowmask_pars_fragment:Cv,skinbase_vertex:Rv,skinning_pars_vertex:Iv,skinning_vertex:Pv,skinnormal_vertex:Lv,specularmap_fragment:Dv,specularmap_pars_fragment:Uv,tonemapping_fragment:Nv,tonemapping_pars_fragment:Fv,transmission_fragment:Bv,transmission_pars_fragment:Ov,uv_pars_fragment:zv,uv_pars_vertex:kv,uv_vertex:Gv,worldpos_vertex:Vv,background_vert:Hv,background_frag:Wv,backgroundCube_vert:Xv,backgroundCube_frag:qv,cube_vert:Yv,cube_frag:$v,depth_vert:Zv,depth_frag:Jv,distanceRGBA_vert:Kv,distanceRGBA_frag:jv,equirect_vert:Qv,equirect_frag:t1,linedashed_vert:e1,linedashed_frag:n1,meshbasic_vert:i1,meshbasic_frag:s1,meshlambert_vert:r1,meshlambert_frag:o1,meshmatcap_vert:a1,meshmatcap_frag:l1,meshnormal_vert:c1,meshnormal_frag:h1,meshphong_vert:u1,meshphong_frag:f1,meshphysical_vert:d1,meshphysical_frag:p1,meshtoon_vert:m1,meshtoon_frag:g1,points_vert:x1,points_frag:y1,shadow_vert:_1,shadow_frag:v1,sprite_vert:M1,sprite_frag:b1},yt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ui={basic:{uniforms:rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ft(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:rn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:rn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ft(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:rn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:rn([yt.points,yt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:rn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:rn([yt.common,yt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:rn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:rn([yt.sprite,yt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:rn([yt.common,yt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:rn([yt.lights,yt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ui.physical={uniforms:rn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var qc={r:0,b:0,g:0},Fs=new $n,S1=new se;function w1(n,t,e,i,s,r,o){let a=new ft(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1,T=x(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){let T=x(_);T&&(T.isCubeTexture||T.mapping===fa)?(h===void 0&&(h=new ne(new en(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ns(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(_.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Fs)),h.material.toneMapped=fe.getTransfer(T.colorSpace)!==ye,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ne(new hn(2,2),new yn({name:"BackgroundMaterial",uniforms:Ns(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(T.colorSpace)!==ye,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(qc,Qu(n)),i.buffers.color.setClear(qc.r,qc.g,qc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:g,addToRenderList:m,dispose:v}}function T1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,P,N,z,G){let X=!1,H=u(z,N,P);r!==H&&(r=H,l(r.object)),X=f(M,z,N,G),X&&x(M,z,N,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(M,P,N,z),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,N){let z=N.wireframe===!0,G=i[M.id];G===void 0&&(G={},i[M.id]=G);let X=G[P.id];X===void 0&&(X={},G[P.id]=X);let H=X[z];return H===void 0&&(H=d(c()),X[z]=H),H}function d(M){let P=[],N=[],z=[];for(let G=0;G<e;G++)P[G]=0,N[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,P,N,z){let G=r.attributes,X=P.attributes,H=0,et=N.getAttributes();for(let O in et)if(et[O].location>=0){let xt=G[O],mt=X[O];if(mt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),xt===void 0||xt.attribute!==mt||mt&&xt.data!==mt.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function x(M,P,N,z){let G={},X=P.attributes,H=0,et=N.getAttributes();for(let O in et)if(et[O].location>=0){let xt=X[O];xt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor));let mt={};mt.attribute=xt,xt&&xt.data&&(mt.data=xt.data),G[O]=mt,H++}r.attributes=G,r.attributesNum=H,r.index=z}function g(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let N=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;N[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),G[M]!==P&&(n.vertexAttribDivisor(M,P),G[M]=P)}function v(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==M[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function y(M,P,N,z,G,X,H){H===!0?n.vertexAttribIPointer(M,P,N,G,X):n.vertexAttribPointer(M,P,N,z,G,X)}function _(M,P,N,z){g();let G=z.attributes,X=N.getAttributes(),H=P.defaultAttributeValues;for(let et in X){let O=X[et];if(O.location>=0){let ct=G[et];if(ct===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let xt=ct.normalized,mt=ct.itemSize,kt=t.get(ct);if(kt===void 0)continue;let Qt=kt.buffer,Xt=kt.type,Gt=kt.bytesPerElement,$=Xt===n.INT||Xt===n.UNSIGNED_INT||ct.gpuType===uc;if(ct.isInterleavedBufferAttribute){let tt=ct.data,wt=tt.stride,Ut=ct.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<O.locationSize;Ct++)p(O.location+Ct,tt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<O.locationSize;Ct++)m(O.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Ct=0;Ct<O.locationSize;Ct++)y(O.location+Ct,mt/O.locationSize,Xt,xt,wt*Gt,(Ut+mt/O.locationSize*Ct)*Gt,$)}else{if(ct.isInstancedBufferAttribute){for(let tt=0;tt<O.locationSize;tt++)p(O.location+tt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let tt=0;tt<O.locationSize;tt++)m(O.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let tt=0;tt<O.locationSize;tt++)y(O.location+tt,mt/O.locationSize,Xt,xt,mt*Gt,mt/O.locationSize*tt*Gt,$)}}else if(H!==void 0){let xt=H[et];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(O.location,xt);break;case 3:n.vertexAttrib3fv(O.location,xt);break;case 4:n.vertexAttrib4fv(O.location,xt);break;default:n.vertexAttrib1fv(O.location,xt)}}}}v()}function T(){R();for(let M in i){let P=i[M];for(let N in P){let z=P[N];for(let G in z)h(z[G].object),delete z[G];delete P[N]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let N in P){let z=P[N];for(let G in z)h(z[G].object),delete z[G];delete P[N]}delete i[M.id]}function C(M){for(let P in i){let N=i[P];if(N[M.id]===void 0)continue;let z=N[M.id];for(let G in z)h(z[G].object),delete z[G];delete N[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function E1(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function A1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==In&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==jn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==On&&!R)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function C1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Nn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,y=v*4,_=p.clippingState||null;c.value=_,_=h(x,d,y,f);for(let T=0;T!==y;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function R1(n){let t=new WeakMap;function e(o,a){return a===Ur?o.mapping=Ds:a===cc&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ur||a===cc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ll(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Gr=4,C0=[.125,.215,.35,.446,.526,.582],zs=20,rf=new la,R0=new ft,of=null,af=0,lf=0,cf=!1,Os=(1+Math.sqrt(5))/2,kr=1/Os,I0=[new L(-Os,kr,0),new L(Os,kr,0),new L(-kr,0,Os),new L(kr,0,Os),new L(0,Os,-kr),new L(0,Os,kr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],I1=new L,Hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=I1}=r;of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(of,af,lf),this._renderer.xr.enabled=cf,t.scissorTest=!1,Yc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Fr,format:In,colorSpace:Cs,depthBuffer:!1},s=P0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(r)),this._blurMaterial=L1(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,rf)}_sceneToCubeUV(t,e,i,s,r){let c=new tn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(R0),u.toneMapping=Ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Ae({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new ne(new en,g),p=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,p=!0):(g.color.copy(R0),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Yc(s,_*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=D0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Yc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,rf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=I0[(s-r-1)%I0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ne(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zs-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):zs;m>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);let p=[],v=0;for(let C=0;C<zs;++C){let R=C/g,b=Math.exp(-R*R/2);p.push(b),C===0?v+=b:C<m&&(v+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-i;let _=this._sizeLods[s],T=3*_*(s>y-Gr?s-y+Gr:0),E=4*(this._cubeSize-_);Yc(e,T,E,3*_,2*_),c.setRenderTarget(e),c.render(u,rf)}};function P1(n){let t=[],e=[],i=[],s=n,r=n-Gr+1+C0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Gr?c=C0[o-n+Gr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,v=new Float32Array(g*x*f),y=new Float32Array(m*x*f),_=new Float32Array(p*x*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,R=E>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(b,g*x*E),y.set(d,m*x*E);let M=[E,E,E,E,E,E];_.set(M,p*x*E)}let T=new ue;T.setAttribute("position",new pe(v,g)),T.setAttribute("uv",new pe(y,m)),T.setAttribute("faceIndex",new pe(_,p)),t.push(T),s>Gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function P0(n,t,e){let i=new li(n,t,e);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function L1(n,t,e){let i=new Float32Array(zs),s=new L(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_f(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function L0(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function D0(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function _f(){return`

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
	`}function D1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ur||c===cc,h=c===Ds||c===Us;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Hr(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Hr(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function U1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function N1(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],E=v[y+1],C=v[y+2];d.push(T,E,E,C,C,T)}}else if(x!==void 0){let v=x.array;g=x.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,E=y+1,C=y+2;d.push(T,E,E,C,C,T)}}else return;let m=new(ju(d)?No:Uo)(d,1);m.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function F1(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,d*o,x),e.update(f,i,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,i,1)}function u(d,f,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,x);let p=0;for(let v=0;v<x;v++)p+=f[v]*g[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function B1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function O1(n,t,e){let i=new WeakMap,s=new ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*T*4*u),C=new Do(E,_,T,u);C.type=On,C.needsUpdate=!0;let R=y*4;for(let M=0;M<u;M++){let P=m[M],N=p[M],z=v[M],G=_*T*4*M;for(let X=0;X<P.count;X++){let H=X*R;f===!0&&(s.fromBufferAttribute(P,X),E[G+H+0]=s.x,E[G+H+1]=s.y,E[G+H+2]=s.z,E[G+H+3]=0),x===!0&&(s.fromBufferAttribute(N,X),E[G+H+4]=s.x,E[G+H+5]=s.y,E[G+H+6]=s.z,E[G+H+7]=0),g===!0&&(s.fromBufferAttribute(z,X),E[G+H+8]=s.x,E[G+H+9]=s.y,E[G+H+10]=s.z,E[G+H+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new J(_,T)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function z1(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var j0=new qe,U0=new Wo(1,1),Q0=new Do,tm=new Il,em=new Bo,N0=[],F0=[],B0=new Float32Array(16),O0=new Float32Array(9),z0=new Float32Array(4);function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=N0[s];if(r===void 0&&(r=new Float32Array(s),N0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jc(n,t){let e=F0[t];e===void 0&&(e=new Int32Array(t),F0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function k1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function G1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function V1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function W1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;z0.set(i),n.uniformMatrix2fv(this.addr,!1,z0),$e(e,i)}}function X1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;O0.set(i),n.uniformMatrix3fv(this.addr,!1,O0),$e(e,i)}}function q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;B0.set(i),n.uniformMatrix4fv(this.addr,!1,B0),$e(e,i)}}function Y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function K1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function tM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function eM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(U0.compareFunction=$u,r=U0):r=j0,e.setTexture2D(t||r,s)}function nM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tm,s)}function iM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||em,s)}function sM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Q0,s)}function rM(n){switch(n){case 5126:return k1;case 35664:return G1;case 35665:return V1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return $1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return j1;case 36295:return Q1;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}function oM(n,t){n.uniform1fv(this.addr,t)}function aM(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function lM(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function cM(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function hM(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function uM(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fM(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dM(n,t){n.uniform1iv(this.addr,t)}function pM(n,t){n.uniform2iv(this.addr,t)}function mM(n,t){n.uniform3iv(this.addr,t)}function gM(n,t){n.uniform4iv(this.addr,t)}function xM(n,t){n.uniform1uiv(this.addr,t)}function yM(n,t){n.uniform2uiv(this.addr,t)}function _M(n,t){n.uniform3uiv(this.addr,t)}function vM(n,t){n.uniform4uiv(this.addr,t)}function MM(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||j0,r[o])}function bM(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tm,r[o])}function SM(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||em,r[o])}function wM(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Q0,r[o])}function TM(n){switch(n){case 5126:return oM;case 35664:return aM;case 35665:return lM;case 35666:return cM;case 35674:return hM;case 35675:return uM;case 35676:return fM;case 5124:case 35670:return dM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return xM;case 36294:return yM;case 36295:return _M;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return wM}}var uf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rM(e.type)}},ff=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=TM(e.type)}},df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},hf=/(\w+)(\])?(\[|\.)?/g;function k0(n,t){n.seq.push(t),n.map[t.id]=t}function EM(n,t,e){let i=n.name,s=i.length;for(hf.lastIndex=0;;){let r=hf.exec(i),o=hf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){k0(e,l===void 0?new uf(a,n,t):new ff(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new df(a),k0(e,u)),e=u}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);EM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function G0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var AM=37297,CM=0;function RM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var V0=new Jt;function IM(n){fe._getMatrix(V0,fe.workingColorSpace,n);let t=`mat3( ${V0.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Io:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function H0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+RM(n.getShaderSource(t),a)}else return r}function PM(n,t){let e=IM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function LM(n,t){let e;switch(t){case t0:e="Linear";break;case e0:e="Reinhard";break;case n0:e="Cineon";break;case lc:e="ACESFilmic";break;case s0:e="AgX";break;case r0:e="Neutral";break;case i0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new L;function DM(){fe.getLuminanceCoefficients($c);let n=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function NM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function FM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ya(n){return n!==""}function W0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function X0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var BM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(n){return n.replace(BM,zM)}var OM=new Map;function zM(n,t){let e=ie[t];if(e===void 0){let i=OM.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pf(e)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(n){return n.replace(kM,GM)}function GM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function VM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ua?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Dp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function HM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function WM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function XM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ou:t="ENVMAP_BLENDING_MULTIPLY";break;case jp:t="ENVMAP_BLENDING_MIX";break;case Qp:t="ENVMAP_BLENDING_ADD";break}return t}function qM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function YM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=VM(e),l=HM(e),h=WM(e),u=XM(e),d=qM(e),f=UM(e),x=NM(r),g=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(m=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ni?LM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,PM("linearToOutputTexel",e.outputColorSpace),DM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=pf(o),o=W0(o,e),o=X0(o,e),a=pf(a),a=W0(a,e),a=X0(a,e),o=q0(o),a=q0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,T=G0(s,s.VERTEX_SHADER,y),E=G0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,T),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(E)||"",X=N.trim(),H=z.trim(),et=G.trim(),O=!0,ct=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,E);else{let xt=H0(s,T,"vertex"),mt=H0(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+xt+`
`+mt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||et==="")&&(ct=!1);ct&&(P.diagnostics={runnable:O,programLog:X,vertexShader:{log:H,prefix:m},fragmentShader:{log:et,prefix:p}})}s.deleteShader(T),s.deleteShader(E),R=new Vr(s,g),b=FM(s,g)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,AM)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=CM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}var $M=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gf(t),e.set(t,i)),i}},gf=class{constructor(t){this.id=$M++,this.code=t,this.usedTimes=0}};function ZM(n,t,e,i,s,r,o){let a=new wr,c=new mf,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,N,z){let G=N.fog,X=z.geometry,H=b.isMeshStandardMaterial?N.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),O=et&&et.mapping===fa?et.image.height:null,ct=x[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,mt=xt!==void 0?xt.length:0,kt=0;X.morphAttributes.position!==void 0&&(kt=1),X.morphAttributes.normal!==void 0&&(kt=2),X.morphAttributes.color!==void 0&&(kt=3);let Qt,Xt,Gt,$;if(ct){let me=ui[ct];Qt=me.vertexShader,Xt=me.fragmentShader}else Qt=b.vertexShader,Xt=b.fragmentShader,c.update(b),Gt=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);let tt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Ut=z.isInstancedMesh===!0,Ct=z.isBatchedMesh===!0,ae=!!b.map,Te=!!b.matcap,D=!!et,it=!!b.aoMap,j=!!b.lightMap,K=!!b.bumpMap,Z=!!b.normalMap,dt=!!b.displacementMap,st=!!b.emissiveMap,pt=!!b.metalnessMap,$t=!!b.roughnessMap,qt=b.anisotropy>0,A=b.clearcoat>0,S=b.dispersion>0,k=b.iridescence>0,q=b.sheen>0,nt=b.transmission>0,Y=qt&&!!b.anisotropyMap,Lt=A&&!!b.clearcoatMap,ut=A&&!!b.clearcoatNormalMap,Rt=A&&!!b.clearcoatRoughnessMap,It=k&&!!b.iridescenceMap,ot=k&&!!b.iridescenceThicknessMap,bt=q&&!!b.sheenColorMap,Ht=q&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,_t=!!b.specularColorMap,Kt=!!b.specularIntensityMap,U=nt&&!!b.transmissionMap,ht=nt&&!!b.thicknessMap,gt=!!b.gradientMap,Et=!!b.alphaMap,at=b.alphaTest>0,Q=!!b.alphaHash,Pt=!!b.extensions,Zt=Ni;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let Ee={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:Qt,fragmentShader:Xt,defines:b.defines,customVertexShaderID:Gt,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&z._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&z.instanceColor!==null,instancingMorph:Ut&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Cs,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:Te,envMap:D,envMapMode:D&&et.mapping,envMapCubeUVHeight:O,aoMap:it,lightMap:j,bumpMap:K,normalMap:Z,displacementMap:d&&dt,emissiveMap:st,normalMapObjectSpace:Z&&b.normalMapType===h0,normalMapTangentSpace:Z&&b.normalMapType===Yu,metalnessMap:pt,roughnessMap:$t,anisotropy:qt,anisotropyMap:Y,clearcoat:A,clearcoatMap:Lt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Rt,dispersion:S,iridescence:k,iridescenceMap:It,iridescenceThicknessMap:ot,sheen:q,sheenColorMap:bt,sheenRoughnessMap:Ht,specularMap:Dt,specularColorMap:_t,specularIntensityMap:Kt,transmission:nt,transmissionMap:U,thicknessMap:ht,gradientMap:gt,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:Et,alphaTest:at,alphaHash:Q,combine:b.combine,mapUv:ae&&g(b.map.channel),aoMapUv:it&&g(b.aoMap.channel),lightMapUv:j&&g(b.lightMap.channel),bumpMapUv:K&&g(b.bumpMap.channel),normalMapUv:Z&&g(b.normalMap.channel),displacementMapUv:dt&&g(b.displacementMap.channel),emissiveMapUv:st&&g(b.emissiveMap.channel),metalnessMapUv:pt&&g(b.metalnessMap.channel),roughnessMapUv:$t&&g(b.roughnessMap.channel),anisotropyMapUv:Y&&g(b.anisotropyMap.channel),clearcoatMapUv:Lt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&g(b.sheenRoughnessMap.channel),specularMapUv:Dt&&g(b.specularMap.channel),specularColorMapUv:_t&&g(b.specularColorMap.channel),specularIntensityMapUv:Kt&&g(b.specularIntensityMap.channel),transmissionMapUv:U&&g(b.transmissionMap.channel),thicknessMapUv:ht&&g(b.thicknessMap.channel),alphaMapUv:Et&&g(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Z||qt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(ae||Et),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:kt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===ye,decodeVideoTextureEmissive:st&&b.emissiveMap.isVideoTexture===!0&&fe.getTransfer(b.emissiveMap.colorSpace)===ye,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pe,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=x[b.type],P;if(M){let N=ui[M];P=M0.clone(N.uniforms)}else P=b.uniforms;return P}function T(b,M){let P;for(let N=0,z=h.length;N<z;N++){let G=h[N];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new YM(n,M,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:R}}function JM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function KM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Z0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,x,g,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||KM),i.length>1&&i.sort(d||$0),s.length>1&&s.sort(d||$0)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function jM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Z0,n.set(i,[o])):s>=r.length?(o=new Z0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function QM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ft};break;case"SpotLight":e={position:new L,direction:new L,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function tb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var eb=0;function nb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ib(n){let t=new QM,e=tb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new se,o=new se;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,v=0,y=0,_=0,T=0,E=0,C=0;l.sort(nb);for(let b=0,M=l.length;b<M;b++){let P=l[b],N=P.color,z=P.intensity,G=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*z,u+=N.g*z,d+=N.b*z;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],z);C++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,O=e.get(P);O.shadowIntensity=et.intensity,O.shadowBias=et.bias,O.shadowNormalBias=et.normalBias,O.shadowRadius=et.radius,O.shadowMapSize=et.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=P.shadow.matrix,v++}i.directional[f]=H,f++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(N).multiplyScalar(z),H.distance=G,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[g]=H;let et=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,et.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[g]=et.matrix,P.castShadow){let O=e.get(P);O.shadowIntensity=et.intensity,O.shadowBias=et.bias,O.shadowNormalBias=et.normalBias,O.shadowRadius=et.radius,O.shadowMapSize=et.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=X,_++}g++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(N).multiplyScalar(z),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=H,m++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let et=P.shadow,O=e.get(P);O.shadowIntensity=et.intensity,O.shadowBias=et.bias,O.shadowNormalBias=et.normalBias,O.shadowRadius=et.radius,O.shadowMapSize=et.mapSize,O.shadowCameraNear=et.camera.near,O.shadowCameraFar=et.camera.far,i.pointShadow[x]=O,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=P.shadow.matrix,y++}i.point[x]=H,x++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(z),H.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,R.directionalLength=f,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=C,i.version=eb++)}function c(l,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function J0(n){let t=new ib(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new J0(n),t.set(s,[a])):r>=o.length?(a=new J0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`;function ab(n,t,e){let i=new Rr,s=new J,r=new J,o=new ve,a=new Vl({depthPacking:c0}),c=new Hl,l={},h=e.maxTextureSize,u={[Ri]:un,[un]:Ri,[Pe]:Pe},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:rb,fragmentShader:ob}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ue;x.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ne(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let p=this.type;this.render=function(E,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ui),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==ci&&this.type===ci,G=p===ci&&this.type!==ci;for(let X=0,H=E.length;X<H;X++){let et=E[X],O=et.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ct=O.getFrameExtents();if(s.multiply(ct),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,O.mapSize.y=r.y)),O.map===null||z===!0||G===!0){let mt=this.type!==ci?{minFilter:xn,magFilter:xn}:{};O.map!==null&&O.map.dispose(),O.map=new li(s.x,s.y,mt),O.map.texture.name=et.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let xt=O.getViewportCount();for(let mt=0;mt<xt;mt++){let kt=O.getViewport(mt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),N.viewport(o),O.updateMatrices(et,mt),i=O.getFrustum(),_(C,R,O.camera,et,this.type)}O.isPointLightShadow!==!0&&this.type===ci&&v(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,P)};function v(E,C){let R=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new li(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,R,d,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,R,f,g,null)}function y(E,C,R,b){let M=null,P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=M.uuid,z=C.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let X=G[z];X===void 0&&(X=M.clone(),G[z]=X,C.addEventListener("dispose",T)),M=X}if(M.visible=C.visible,M.wireframe=C.wireframe,b===ci?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=R}return M}function _(E,C,R,b,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ci)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let z=t.update(E),G=E.material;if(Array.isArray(G)){let X=z.groups;for(let H=0,et=X.length;H<et;H++){let O=X[H],ct=G[O.materialIndex];if(ct&&ct.visible){let xt=y(E,ct,b,M);E.onBeforeShadow(n,E,C,R,z,xt,O),n.renderBufferDirect(R,null,z,xt,E,O),E.onAfterShadow(n,E,C,R,z,xt,O)}}}else if(G.visible){let X=y(E,G,b,M);E.onBeforeShadow(n,E,C,R,z,X,null),n.renderBufferDirect(R,null,z,X,E,null),E.onAfterShadow(n,E,C,R,z,X,null)}}let N=E.children;for(let z=0,G=N.length;z<G;z++)_(N[z],C,R,b,M)}function T(E){E.target.removeEventListener("dispose",T);for(let R in l){let b=l[R],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var lb={[ec]:nc,[ic]:oc,[sc]:ac,[As]:rc,[nc]:ec,[oc]:ic,[ac]:sc,[rc]:As};function cb(n,t){function e(){let U=!1,ht=new ve,gt=null,Et=new ve(0,0,0,0);return{setMask:function(at){gt!==at&&!U&&(n.colorMask(at,at,at,at),gt=at)},setLocked:function(at){U=at},setClear:function(at,Q,Pt,Zt,Ee){Ee===!0&&(at*=Zt,Q*=Zt,Pt*=Zt),ht.set(at,Q,Pt,Zt),Et.equals(ht)===!1&&(n.clearColor(at,Q,Pt,Zt),Et.copy(ht))},reset:function(){U=!1,gt=null,Et.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,gt=null,Et=null,at=null;return{setReversed:function(Q){if(ht!==Q){let Pt=t.get("EXT_clip_control");Q?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ht=Q;let Zt=at;at=null,this.setClear(Zt)}},getReversed:function(){return ht},setTest:function(Q){Q?tt(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(Q){gt!==Q&&!U&&(n.depthMask(Q),gt=Q)},setFunc:function(Q){if(ht&&(Q=lb[Q]),Et!==Q){switch(Q){case ec:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case oc:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=Q}},setLocked:function(Q){U=Q},setClear:function(Q){at!==Q&&(ht&&(Q=1-Q),n.clearDepth(Q),at=Q)},reset:function(){U=!1,gt=null,Et=null,at=null,ht=!1}}}function s(){let U=!1,ht=null,gt=null,Et=null,at=null,Q=null,Pt=null,Zt=null,Ee=null;return{setTest:function(me){U||(me?tt(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(me){ht!==me&&!U&&(n.stencilMask(me),ht=me)},setFunc:function(me,Mi,oi){(gt!==me||Et!==Mi||at!==oi)&&(n.stencilFunc(me,Mi,oi),gt=me,Et=Mi,at=oi)},setOp:function(me,Mi,oi){(Q!==me||Pt!==Mi||Zt!==oi)&&(n.stencilOp(me,Mi,oi),Q=me,Pt=Mi,Zt=oi)},setLocked:function(me){U=me},setClear:function(me){Ee!==me&&(n.clearStencil(me),Ee=me)},reset:function(){U=!1,ht=null,gt=null,Et=null,at=null,Q=null,Pt=null,Zt=null,Ee=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,v=null,y=null,_=null,T=null,E=null,C=new ft(0,0,0),R=0,b=!1,M=null,P=null,N=null,z=null,G=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=et>=1):O.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=et>=2);let ct=null,xt={},mt=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),Qt=new ve().fromArray(mt),Xt=new ve().fromArray(kt);function Gt(U,ht,gt,Et){let at=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<gt;Pt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(ht+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return Q}let $={};$[n.TEXTURE_2D]=Gt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(As),K(!1),Z(Uu),tt(n.CULL_FACE),it(Ui);function tt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ut(U,ht){return u[U]!==ht?(n.bindFramebuffer(U,ht),u[U]=ht,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ct(U,ht){let gt=f,Et=!1;if(U){gt=d.get(ht),gt===void 0&&(gt=[],d.set(ht,gt));let at=U.textures;if(gt.length!==at.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Pt=at.length;Q<Pt;Q++)gt[Q]=n.COLOR_ATTACHMENT0+Q;gt.length=at.length,Et=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(gt)}function ae(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let Te={[ns]:n.FUNC_ADD,[Np]:n.FUNC_SUBTRACT,[Fp]:n.FUNC_REVERSE_SUBTRACT};Te[Bp]=n.MIN,Te[Op]=n.MAX;let D={[zp]:n.ZERO,[kp]:n.ONE,[Gp]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[Yp]:n.SRC_ALPHA_SATURATE,[Xp]:n.DST_COLOR,[Hp]:n.DST_ALPHA,[Vp]:n.ONE_MINUS_SRC_COLOR,[wl]:n.ONE_MINUS_SRC_ALPHA,[qp]:n.ONE_MINUS_DST_COLOR,[Wp]:n.ONE_MINUS_DST_ALPHA,[$p]:n.CONSTANT_COLOR,[Zp]:n.ONE_MINUS_CONSTANT_COLOR,[Jp]:n.CONSTANT_ALPHA,[Kp]:n.ONE_MINUS_CONSTANT_ALPHA};function it(U,ht,gt,Et,at,Q,Pt,Zt,Ee,me){if(U===Ui){g===!0&&(wt(n.BLEND),g=!1);return}if(g===!1&&(tt(n.BLEND),g=!0),U!==Up){if(U!==m||me!==b){if((p!==ns||_!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,_=ns),me)switch(U){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,T=null,E=null,C.set(0,0,0),R=0,m=U,b=me}return}at=at||ht,Q=Q||gt,Pt=Pt||Et,(ht!==p||at!==_)&&(n.blendEquationSeparate(Te[ht],Te[at]),p=ht,_=at),(gt!==v||Et!==y||Q!==T||Pt!==E)&&(n.blendFuncSeparate(D[gt],D[Et],D[Q],D[Pt]),v=gt,y=Et,T=Q,E=Pt),(Zt.equals(C)===!1||Ee!==R)&&(n.blendColor(Zt.r,Zt.g,Zt.b,Ee),C.copy(Zt),R=Ee),m=U,b=!1}function j(U,ht){U.side===Pe?wt(n.CULL_FACE):tt(n.CULL_FACE);let gt=U.side===un;ht&&(gt=!gt),K(gt),U.blending===Es&&U.transparent===!1?it(Ui):it(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Et=U.stencilWrite;a.setTest(Et),Et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),st(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Z(U){U!==Pp?(tt(n.CULL_FACE),U!==P&&(U===Uu?n.cullFace(n.BACK):U===Lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),P=U}function dt(U){U!==N&&(H&&n.lineWidth(U),N=U)}function st(U,ht,gt){U?(tt(n.POLYGON_OFFSET_FILL),(z!==ht||G!==gt)&&(n.polygonOffset(ht,gt),z=ht,G=gt)):wt(n.POLYGON_OFFSET_FILL)}function pt(U){U?tt(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function $t(U){U===void 0&&(U=n.TEXTURE0+X-1),ct!==U&&(n.activeTexture(U),ct=U)}function qt(U,ht,gt){gt===void 0&&(ct===null?gt=n.TEXTURE0+X-1:gt=ct);let Et=xt[gt];Et===void 0&&(Et={type:void 0,texture:void 0},xt[gt]=Et),(Et.type!==U||Et.texture!==ht)&&(ct!==gt&&(n.activeTexture(gt),ct=gt),n.bindTexture(U,ht||$[U]),Et.type=U,Et.texture=ht)}function A(){let U=xt[ct];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(U){Qt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Qt.copy(U))}function Ht(U){Xt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Xt.copy(U))}function Dt(U,ht){let gt=l.get(ht);gt===void 0&&(gt=new WeakMap,l.set(ht,gt));let Et=gt.get(U);Et===void 0&&(Et=n.getUniformBlockIndex(ht,U.name),gt.set(U,Et))}function _t(U,ht){let Et=l.get(ht).get(U);c.get(ht)!==Et&&(n.uniformBlockBinding(ht,Et,U.__bindingPointIndex),c.set(ht,Et))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,xt={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,v=null,y=null,_=null,T=null,E=null,C=new ft(0,0,0),R=0,b=!1,M=null,P=null,N=null,z=null,G=null,Qt.set(0,0,n.canvas.width,n.canvas.height),Xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:wt,bindFramebuffer:Ut,drawBuffers:Ct,useProgram:ae,setBlending:it,setMaterial:j,setFlipSided:K,setCullFace:Z,setLineWidth:dt,setPolygonOffset:st,setScissorTest:pt,activeTexture:$t,bindTexture:qt,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:It,texImage3D:ot,updateUBOMapping:Dt,uniformBlockBinding:_t,texStorage2D:ut,texStorage3D:Rt,texSubImage2D:q,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Lt,scissor:bt,viewport:Ht,reset:Kt}}function hb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return f?new OffscreenCanvas(A,S):Lo("canvas")}function g(A,S,k){let q=1,nt=qt(A);if((nt.width>k||nt.height>k)&&(q=k/Math.max(nt.width,nt.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(q*nt.width),Lt=Math.floor(q*nt.height);u===void 0&&(u=x(Y,Lt));let ut=S?x(Y,Lt):u;return ut.width=Y,ut.height=Lt,ut.getContext("2d").drawImage(A,0,0,Y,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+Lt+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,S,k,q,nt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=S;if(S===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),S===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){let Lt=nt?Io:fe.getTransfer(q);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=Lt===ye?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(A,S){let k;return A?S===null||S===cs||S===Br?k=n.DEPTH24_STENCIL8:S===On?k=n.DEPTH32F_STENCIL8:S===Nr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===cs||S===Br?k=n.DEPTH_COMPONENT24:S===On?k=n.DEPTH_COMPONENT32F:S===Nr&&(k=n.DEPTH_COMPONENT16),k}function T(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==xn&&A.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){let S=A.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function C(A){let S=A.target;S.removeEventListener("dispose",C),M(S)}function R(A){let S=i.get(A);if(S.__webglInit===void 0)return;let k=A.source,q=d.get(k);if(q){let nt=q[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(A),Object.keys(q).length===0&&d.delete(k)}i.remove(A)}function b(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let k=A.source,q=d.get(k);delete q[S.__cacheKey],o.memory.textures--}function M(A){let S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let nt=0;nt<S.__webglFramebuffer[q].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[q][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=A.textures;for(let q=0,nt=k.length;q<nt;q++){let Y=i.get(k[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(k[q])}i.remove(A)}let P=0;function N(){P=0}function z(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function G(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function X(A,S){let k=i.get(A);if(A.isVideoTexture&&pt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,A,S);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function H(A,S){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function et(A,S){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function O(A,S){let k=i.get(A);if(A.version>0&&k.__version!==A.version){tt(k,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let ct={[is]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},xt={[xn]:n.NEAREST,[a0]:n.NEAREST_MIPMAP_NEAREST,[da]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},mt={[u0]:n.NEVER,[x0]:n.ALWAYS,[f0]:n.LESS,[$u]:n.LEQUAL,[d0]:n.EQUAL,[g0]:n.GEQUAL,[p0]:n.GREATER,[m0]:n.NOTEQUAL};function kt(A,S){if(S.type===On&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===cn||S.magFilter===hc||S.magFilter===da||S.magFilter===hi||S.minFilter===cn||S.minFilter===hc||S.minFilter===da||S.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ct[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ct[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ct[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,xt[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,xt[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==da&&S.minFilter!==hi||S.type===On&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(A,S){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));let q=S.source,nt=d.get(q);nt===void 0&&(nt={},d.set(q,nt));let Y=G(S);if(Y!==A.__cacheKey){nt[Y]===void 0&&(nt[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),nt[Y].usedTimes++;let Lt=nt[A.__cacheKey];Lt!==void 0&&(nt[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(S)),A.__cacheKey=Y,A.__webglTexture=nt[Y].texture}return k}function Xt(A,S,k){return Math.floor(Math.floor(A/k)/S)}function Gt(A,S,k,q){let Y=A.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,q,S.data);else{Y.sort((ot,bt)=>ot.start-bt.start);let Lt=0;for(let ot=1;ot<Y.length;ot++){let bt=Y[Lt],Ht=Y[ot],Dt=bt.start+bt.count,_t=Xt(Ht.start,S.width,4),Kt=Xt(bt.start,S.width,4);Ht.start<=Dt+1&&_t===Kt&&Xt(Ht.start+Ht.count-1,S.width,4)===_t?bt.count=Math.max(bt.count,Ht.start+Ht.count-bt.start):(++Lt,Y[Lt]=Ht)}Y.length=Lt+1;let ut=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ot=0,bt=Y.length;ot<bt;ot++){let Ht=Y[ot],Dt=Math.floor(Ht.start/4),_t=Math.ceil(Ht.count/4),Kt=Dt%S.width,U=Math.floor(Dt/S.width),ht=_t,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Kt,U,ht,gt,k,q,S.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function $(A,S,k){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);let nt=Qt(A,S),Y=S.source;e.bindTexture(q,A.__webglTexture,n.TEXTURE0+k);let Lt=i.get(Y);if(Y.version!==Lt.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let ut=fe.getPrimaries(fe.workingColorSpace),Rt=S.colorSpace===Fi?null:fe.getPrimaries(S.colorSpace),It=S.colorSpace===Fi||ut===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let ot=g(S.image,!1,s.maxTextureSize);ot=$t(S,ot);let bt=r.convert(S.format,S.colorSpace),Ht=r.convert(S.type),Dt=y(S.internalFormat,bt,Ht,S.colorSpace,S.isVideoTexture);kt(q,S);let _t,Kt=S.mipmaps,U=S.isVideoTexture!==!0,ht=Lt.__version===void 0||nt===!0,gt=Y.dataReady,Et=T(S,ot);if(S.isDepthTexture)Dt=_(S.format===Or,S.type),ht&&(U?e.texStorage2D(n.TEXTURE_2D,1,Dt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Dt,ot.width,ot.height,0,bt,Ht,null));else if(S.isDataTexture)if(Kt.length>0){U&&ht&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,Kt[0].width,Kt[0].height);for(let at=0,Q=Kt.length;at<Q;at++)_t=Kt[at],U?gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,_t.width,_t.height,bt,Ht,_t.data):e.texImage2D(n.TEXTURE_2D,at,Dt,_t.width,_t.height,0,bt,Ht,_t.data);S.generateMipmaps=!1}else U?(ht&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,ot.width,ot.height),gt&&Gt(S,ot,bt,Ht)):e.texImage2D(n.TEXTURE_2D,0,Dt,ot.width,ot.height,0,bt,Ht,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Dt,Kt[0].width,Kt[0].height,ot.depth);for(let at=0,Q=Kt.length;at<Q;at++)if(_t=Kt[at],S.format!==In)if(bt!==null)if(U){if(gt)if(S.layerUpdates.size>0){let Pt=sf(_t.width,_t.height,S.format,S.type);for(let Zt of S.layerUpdates){let Ee=_t.data.subarray(Zt*Pt/_t.data.BYTES_PER_ELEMENT,(Zt+1)*Pt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Zt,_t.width,_t.height,1,bt,Ee)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ot.depth,bt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Dt,_t.width,_t.height,ot.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ot.depth,bt,Ht,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Dt,_t.width,_t.height,ot.depth,0,bt,Ht,_t.data)}else{U&&ht&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,Kt[0].width,Kt[0].height);for(let at=0,Q=Kt.length;at<Q;at++)_t=Kt[at],S.format!==In?bt!==null?U?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,_t.width,_t.height,bt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,_t.width,_t.height,bt,Ht,_t.data):e.texImage2D(n.TEXTURE_2D,at,Dt,_t.width,_t.height,0,bt,Ht,_t.data)}else if(S.isDataArrayTexture)if(U){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Dt,ot.width,ot.height,ot.depth),gt)if(S.layerUpdates.size>0){let at=sf(ot.width,ot.height,S.format,S.type);for(let Q of S.layerUpdates){let Pt=ot.data.subarray(Q*at/ot.data.BYTES_PER_ELEMENT,(Q+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,bt,Ht,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,bt,Ht,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,ot.width,ot.height,ot.depth,0,bt,Ht,ot.data);else if(S.isData3DTexture)U?(ht&&e.texStorage3D(n.TEXTURE_3D,Et,Dt,ot.width,ot.height,ot.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,bt,Ht,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,ot.width,ot.height,ot.depth,0,bt,Ht,ot.data);else if(S.isFramebufferTexture){if(ht)if(U)e.texStorage2D(n.TEXTURE_2D,Et,Dt,ot.width,ot.height);else{let at=ot.width,Q=ot.height;for(let Pt=0;Pt<Et;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,Dt,at,Q,0,bt,Ht,null),at>>=1,Q>>=1}}else if(Kt.length>0){if(U&&ht){let at=qt(Kt[0]);e.texStorage2D(n.TEXTURE_2D,Et,Dt,at.width,at.height)}for(let at=0,Q=Kt.length;at<Q;at++)_t=Kt[at],U?gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,bt,Ht,_t):e.texImage2D(n.TEXTURE_2D,at,Dt,bt,Ht,_t);S.generateMipmaps=!1}else if(U){if(ht){let at=qt(ot);e.texStorage2D(n.TEXTURE_2D,Et,Dt,at.width,at.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Ht,ot)}else e.texImage2D(n.TEXTURE_2D,0,Dt,bt,Ht,ot);m(S)&&p(q),Lt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function tt(A,S,k){if(S.image.length!==6)return;let q=Qt(A,S),nt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let Y=i.get(nt);if(nt.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+k);let Lt=fe.getPrimaries(fe.workingColorSpace),ut=S.colorSpace===Fi?null:fe.getPrimaries(S.colorSpace),Rt=S.colorSpace===Fi||Lt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let Q=0;Q<6;Q++)!It&&!ot?bt[Q]=g(S.image[Q],!0,s.maxCubemapSize):bt[Q]=ot?S.image[Q].image:S.image[Q],bt[Q]=$t(S,bt[Q]);let Ht=bt[0],Dt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),Kt=y(S.internalFormat,Dt,_t,S.colorSpace),U=S.isVideoTexture!==!0,ht=Y.__version===void 0||q===!0,gt=nt.dataReady,Et=T(S,Ht);kt(n.TEXTURE_CUBE_MAP,S);let at;if(It){U&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Kt,Ht.width,Ht.height);for(let Q=0;Q<6;Q++){at=bt[Q].mipmaps;for(let Pt=0;Pt<at.length;Pt++){let Zt=at[Pt];S.format!==In?Dt!==null?U?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,Zt.width,Zt.height,Dt,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,Kt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,Zt.width,Zt.height,Dt,_t,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,Kt,Zt.width,Zt.height,0,Dt,_t,Zt.data)}}}else{if(at=S.mipmaps,U&&ht){at.length>0&&Et++;let Q=qt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,bt[Q].width,bt[Q].height,Dt,_t,bt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,bt[Q].width,bt[Q].height,0,Dt,_t,bt[Q].data);for(let Pt=0;Pt<at.length;Pt++){let Ee=at[Pt].image[Q].image;U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,Ee.width,Ee.height,Dt,_t,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,Kt,Ee.width,Ee.height,0,Dt,_t,Ee.data)}}else{U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt,_t,bt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Dt,_t,bt[Q]);for(let Pt=0;Pt<at.length;Pt++){let Zt=at[Pt];U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,Dt,_t,Zt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,Kt,Dt,_t,Zt.image[Q])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Y.__version=nt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function wt(A,S,k,q,nt,Y){let Lt=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),Rt=y(k.internalFormat,Lt,ut,k.colorSpace),It=i.get(S),ot=i.get(k);if(ot.__renderTarget=S,!It.__hasExternalTextures){let bt=Math.max(1,S.width>>Y),Ht=Math.max(1,S.height>>Y);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Y,Rt,bt,Ht,S.depth,0,Lt,ut,null):e.texImage2D(nt,Y,Rt,bt,Ht,0,Lt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),st(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,nt,ot.__webglTexture,0,dt(S)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,nt,ot.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(A,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){let q=S.depthTexture,nt=q&&q.isDepthTexture?q.type:null,Y=_(S.stencilBuffer,nt),Lt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=dt(S);st(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,Y,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,A)}else{let q=S.textures;for(let nt=0;nt<q.length;nt++){let Y=q[nt],Lt=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),Rt=y(Y.internalFormat,Lt,ut,Y.colorSpace),It=dt(S);k&&st(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Rt,S.width,S.height):st(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let nt=q.__webglTexture,Y=dt(S);if(S.depthTexture.format===vr)st(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Or)st(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ae(A){let S=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",nt)};q.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=q}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let q=A.texture.mipmaps;q&&q.length>0?Ct(S.__webglFramebuffer[0],A):Ct(S.__webglFramebuffer,A)}else if(k){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),Ut(S.__webglDepthbuffer[q],A,!1);else{let nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}else{let q=A.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ut(S.__webglDepthbuffer,A,!1);else{let nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(A,S,k){let q=i.get(A);S!==void 0&&wt(q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ae(A)}function D(A){let S=A.texture,k=i.get(A),q=i.get(S);A.addEventListener("dispose",C);let nt=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)k.__webglFramebuffer[ut][Rt]=n.createFramebuffer()}else k.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)k.__webglFramebuffer[ut]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ut=0,Rt=nt.length;ut<Rt;ut++){let It=i.get(nt[ut]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&st(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){let Rt=nt[ut];k.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let It=r.convert(Rt.format,Rt.colorSpace),ot=r.convert(Rt.type),bt=y(Rt.internalFormat,It,ot,Rt.colorSpace,A.isXRRenderTarget===!0),Ht=dt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,bt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),kt(n.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)wt(k.__webglFramebuffer[ut][Rt],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt);else wt(k.__webglFramebuffer[ut],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ut=0,Rt=nt.length;ut<Rt;ut++){let It=nt[ut],ot=i.get(It),bt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(bt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,ot.__webglTexture),kt(bt,It),wt(k.__webglFramebuffer,A,It,n.COLOR_ATTACHMENT0+ut,bt,0),m(It)&&p(bt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,q.__webglTexture),kt(ut,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)wt(k.__webglFramebuffer[Rt],A,S,n.COLOR_ATTACHMENT0,ut,Rt);else wt(k.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,ut,0);m(S)&&p(ut),e.unbindTexture()}A.depthBuffer&&ae(A)}function it(A){let S=A.textures;for(let k=0,q=S.length;k<q;k++){let nt=S[k];if(m(nt)){let Y=v(A),Lt=i.get(nt).__webglTexture;e.bindTexture(Y,Lt),p(Y),e.unbindTexture()}}}let j=[],K=[];function Z(A){if(A.samples>0){if(st(A)===!1){let S=A.textures,k=A.width,q=A.height,nt=n.COLOR_BUFFER_BIT,Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(A),ut=S.length>1;if(ut)for(let It=0;It<S.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Rt=A.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let It=0;It<S.length;It++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let ot=i.get(S[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,nt,n.NEAREST),c===!0&&(j.length=0,K.length=0,j.push(n.COLOR_ATTACHMENT0+It),A.depthBuffer&&A.resolveDepthBuffer===!1&&(j.push(Y),K.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let It=0;It<S.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let ot=i.get(S[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function dt(A){return Math.min(s.maxSamples,A.samples)}function st(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pt(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function $t(A,S){let k=A.colorSpace,q=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Cs&&k!==Fi&&(fe.getTransfer(k)===ye?(q!==In||nt!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function qt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=et,this.setTextureCube=O,this.rebindTextures=Te,this.setupRenderTarget=D,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=st}function ub(n,t){function e(i,s=Fi){let r,o=fe.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return n.BYTE;if(i===Gu)return n.SHORT;if(i===Nr)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Fr)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===In)return n.RGBA;if(i===vr)return n.DEPTH_COMPONENT;if(i===Or)return n.DEPTH_STENCIL;if(i===pc)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===qu)return n.RG;if(i===gc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===_c||i===vc||i===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Sc||i===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===Sc)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Bc||i===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zc||i===kc||i===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zc)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Hc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,db=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Xo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new yn({vertexShader:fb,fragmentShader:db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Ii{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new xf,p={},v=e.getContextAttributes(),y=null,_=null,T=[],E=[],C=new J,R=null,b=new tn;b.viewport=new ve;let M=new tn;M.viewport=new ve;let P=[b,M],N=new tc,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=T[$];return tt===void 0&&(tt=new Tr,T[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=T[$];return tt===void 0&&(tt=new Tr,T[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=T[$];return tt===void 0&&(tt=new Tr,T[$]=tt),tt.getHandSpace()};function X($){let tt=E.indexOf($.inputSource);if(tt===-1)return;let wt=T[tt];wt!==void 0&&(wt.update($.inputSource,$.frame,l||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let $=0;$<T.length;$++){let tt=E[$];tt!==null&&(E[$]=null,T[$].disconnect(tt))}z=null,G=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ut=null,Ct=null;v.depth&&(Ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Or:vr,Ut=v.stencil?Br:cs);let ae={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ae),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new li(d.textureWidth,d.textureHeight,{format:In,type:jn,depthTexture:new Wo(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new li(f.framebufferWidth,f.framebufferHeight,{format:In,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et($){for(let tt=0;tt<$.removed.length;tt++){let wt=$.removed[tt],Ut=E.indexOf(wt);Ut>=0&&(E[Ut]=null,T[Ut].disconnect(wt))}for(let tt=0;tt<$.added.length;tt++){let wt=$.added[tt],Ut=E.indexOf(wt);if(Ut===-1){for(let ae=0;ae<T.length;ae++)if(ae>=E.length){E.push(wt),Ut=ae;break}else if(E[ae]===null){E[ae]=wt,Ut=ae;break}if(Ut===-1)break}let Ct=T[Ut];Ct&&Ct.connect(wt)}}let O=new L,ct=new L;function xt($,tt,wt){O.setFromMatrixPosition(tt.matrixWorld),ct.setFromMatrixPosition(wt.matrixWorld);let Ut=O.distanceTo(ct),Ct=tt.projectionMatrix.elements,ae=wt.projectionMatrix.elements,Te=Ct[14]/(Ct[10]-1),D=Ct[14]/(Ct[10]+1),it=(Ct[9]+1)/Ct[5],j=(Ct[9]-1)/Ct[5],K=(Ct[8]-1)/Ct[0],Z=(ae[8]+1)/ae[0],dt=Te*K,st=Te*Z,pt=Ut/(-K+Z),$t=pt*-K;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX($t),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let qt=Te+pt,A=D+pt,S=dt-$t,k=st+(Ut-$t),q=it*D/A*qt,nt=j*D/A*qt;$.projectionMatrix.makePerspective(S,k,q,nt,qt,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function mt($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=M.near=b.near=tt,N.far=M.far=b.far=wt,(z!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,G=N.far),N.layers.mask=$.layers.mask|6,b.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Ut=$.parent,Ct=N.cameras;mt(N,Ut);for(let ae=0;ae<Ct.length;ae++)mt(Ct[ae],Ut);Ct.length===2?xt(N,b,M):N.projectionMatrix.copy(b.projectionMatrix),kt($,N,Ut)};function kt($,tt,wt){wt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Mr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let Qt=null;function Xt($,tt){if(h=tt.getViewerPose(l||o),x=tt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ut=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,Ut=!0);for(let D=0;D<wt.length;D++){let it=wt[D],j=null;if(f!==null)j=f.getViewport(it);else{let Z=u.getViewSubImage(d,it);j=Z.viewport,D===0&&(t.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(_))}let K=P[D];K===void 0&&(K=new tn,K.layers.enable(D),K.viewport=new ve,P[D]=K),K.matrix.fromArray(it.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(it.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(j.x,j.y,j.width,j.height),D===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ut===!0&&N.cameras.push(K)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let D=u.getDepthInformation(wt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Ct&&Ct.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<wt.length;D++){let it=wt[D].camera;if(it){let j=p[it];j||(j=new Xo,p[it]=j);let K=u.getCameraImage(it);j.sourceTexture=K}}}}for(let wt=0;wt<T.length;wt++){let Ut=E[wt],Ct=T[wt];Ut!==null&&Ct!==void 0&&Ct.update(Ut,tt,l||o)}Qt&&Qt($,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),x=null}let Gt=new K0;Gt.setAnimationLoop(Xt),this.setAnimationLoop=function($){Qt=$},this.dispose=function(){}}},Bs=new $n,pb=new se;function mb(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Qu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Bs.copy(_),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(pb.makeRotationFromEuler(Bs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(x(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let T=y.program;i.updateUBOMapping(v,T);let E=t.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function h(v){let y=u();v.__bindingPointIndex=y;let _=n.createBuffer(),T=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,C=_.length;E<C;E++){let R=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=R.length;b<M;b++){let P=R[b];if(f(P,E,b,T)===!0){let N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],G=0;for(let X=0;X<z.length;X++){let H=z[X],et=g(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,N+G,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,G),G+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,_,T){let E=v.value,C=y+"_"+_;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{let R=T[C];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[C]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function x(v){let y=v.uniforms,_=0,T=16;for(let C=0,R=y.length;C<R;C++){let b=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,P=b.length;M<P;M++){let N=b[M],z=Array.isArray(N.value)?N.value:[N.value];for(let G=0,X=z.length;G<X;G++){let H=z[G],et=g(H),O=_%T,ct=O%et.boundary,xt=O+ct;_+=ct,xt!==0&&T-xt<et.storage&&(_+=T-xt),N.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=et.storage}}}let E=_%T;return E>0&&(_+=T-E),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Zc=class{constructor(t={}){let{canvas:e=y0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=ze;let E=0,C=0,R=null,b=-1,M=null,P=new ve,N=new ve,z=null,G=new ft(0),X=0,H=e.width,et=e.height,O=1,ct=null,xt=null,mt=new ve(0,0,H,et),kt=new ve(0,0,H,et),Qt=!1,Xt=new Rr,Gt=!1,$=!1,tt=new se,wt=new L,Ut=new ve,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Te(){return R===null?O:1}let D=i;function it(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){let F="webgl2";if(D=it(F,w),D===null)throw it(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let j,K,Z,dt,st,pt,$t,qt,A,S,k,q,nt,Y,Lt,ut,Rt,It,ot,bt,Ht,Dt,_t,Kt;function U(){j=new U1(D),j.init(),Dt=new ub(D,j),K=new A1(D,j,t,Dt),Z=new cb(D,j),K.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),dt=new B1(D),st=new JM,pt=new hb(D,j,Z,st,K,Dt,dt),$t=new R1(_),qt=new D1(_),A=new Hy(D),_t=new T1(D,A),S=new N1(D,A,dt,_t),k=new z1(D,S,A,dt),ot=new O1(D,K,pt),ut=new C1(st),q=new ZM(_,$t,qt,j,K,_t,ut),nt=new mb(_,st),Y=new jM,Lt=new sb(j),It=new w1(_,$t,qt,Z,k,f,c),Rt=new ab(_,k,K),Kt=new gb(D,dt,K,Z),bt=new E1(D,j,dt),Ht=new F1(D,j,dt),dt.programs=q.programs,_.capabilities=K,_.extensions=j,_.properties=st,_.renderLists=Y,_.shadowMap=Rt,_.state=Z,_.info=dt}U();let ht=new yf(_,D);this.xr=ht,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=j.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=j.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(H,et,!1))},this.getSize=function(w){return w.set(H,et)},this.setSize=function(w,F,V=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,et=F,e.width=Math.floor(w*O),e.height=Math.floor(F*O),V===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(H*O,et*O).floor()},this.setDrawingBufferSize=function(w,F,V){H=w,et=F,O=V,e.width=Math.floor(w*V),e.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(mt)},this.setViewport=function(w,F,V,W){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,F,V,W),Z.viewport(P.copy(mt).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(kt)},this.setScissor=function(w,F,V,W){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,F,V,W),Z.scissor(N.copy(kt).multiplyScalar(O).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(w){Z.setScissorTest(Qt=w)},this.setOpaqueSort=function(w){ct=w},this.setTransparentSort=function(w){xt=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,V=!0){let W=0;if(w){let B=!1;if(R!==null){let lt=R.texture.format;B=lt===xc||lt===gc||lt===mc}if(B){let lt=R.texture.type,Mt=lt===jn||lt===cs||lt===Nr||lt===Br||lt===fc||lt===dc,At=It.getClearColor(),Tt=It.getClearAlpha(),Vt=At.r,Wt=At.g,Nt=At.b;Mt?(x[0]=Vt,x[1]=Wt,x[2]=Nt,x[3]=Tt,D.clearBufferuiv(D.COLOR,0,x)):(g[0]=Vt,g[1]=Wt,g[2]=Nt,g[3]=Tt,D.clearBufferiv(D.COLOR,0,g))}else W|=D.COLOR_BUFFER_BIT}F&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",at,!1),It.dispose(),Y.dispose(),Lt.dispose(),st.dispose(),$t.dispose(),qt.dispose(),k.dispose(),_t.dispose(),Kt.dispose(),q.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",oi),ht.removeEventListener("sessionend",Id),gs.stop()};function gt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=dt.autoReset,F=Rt.enabled,V=Rt.autoUpdate,W=Rt.needsUpdate,B=Rt.type;U(),dt.autoReset=w,Rt.enabled=F,Rt.autoUpdate=V,Rt.needsUpdate=W,Rt.type=B}function at(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){let F=w.target;F.removeEventListener("dispose",Q),Pt(F)}function Pt(w){Zt(w),st.remove(w)}function Zt(w){let F=st.get(w).programs;F!==void 0&&(F.forEach(function(V){q.releaseProgram(V)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,V,W,B,lt){F===null&&(F=Ct);let Mt=B.isMesh&&B.matrixWorld.determinant()<0,At=ox(w,F,V,W,B);Z.setMaterial(W,Mt);let Tt=V.index,Vt=1;if(W.wireframe===!0){if(Tt=S.getWireframeAttribute(V),Tt===void 0)return;Vt=2}let Wt=V.drawRange,Nt=V.attributes.position,le=Wt.start*Vt,_e=(Wt.start+Wt.count)*Vt;lt!==null&&(le=Math.max(le,lt.start*Vt),_e=Math.min(_e,(lt.start+lt.count)*Vt)),Tt!==null?(le=Math.max(le,0),_e=Math.min(_e,Tt.count)):Nt!=null&&(le=Math.max(le,0),_e=Math.min(_e,Nt.count));let Oe=_e-le;if(Oe<0||Oe===1/0)return;_t.setup(B,W,At,V,Tt);let Re,be=bt;if(Tt!==null&&(Re=A.get(Tt),be=Ht,be.setIndex(Re)),B.isMesh)W.wireframe===!0?(Z.setLineWidth(W.wireframeLinewidth*Te()),be.setMode(D.LINES)):be.setMode(D.TRIANGLES);else if(B.isLine){let Ot=W.linewidth;Ot===void 0&&(Ot=1),Z.setLineWidth(Ot*Te()),B.isLineSegments?be.setMode(D.LINES):B.isLineLoop?be.setMode(D.LINE_LOOP):be.setMode(D.LINE_STRIP)}else B.isPoints?be.setMode(D.POINTS):B.isSprite&&be.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))be.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ot=B._multiDrawStarts,Ue=B._multiDrawCounts,de=B._multiDrawCount,wn=Tt?A.get(Tt).bytesPerElement:1,er=st.get(W).currentProgram.getUniforms();for(let Tn=0;Tn<de;Tn++)er.setValue(D,"_gl_DrawID",Tn),be.render(Ot[Tn]/wn,Ue[Tn])}else if(B.isInstancedMesh)be.renderInstances(le,Oe,B.count);else if(V.isInstancedBufferGeometry){let Ot=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ue=Math.min(V.instanceCount,Ot);be.renderInstances(le,Oe,Ue)}else be.render(le,Oe)};function Ee(w,F,V){w.transparent===!0&&w.side===Pe&&w.forceSinglePass===!1?(w.side=un,w.needsUpdate=!0,Wa(w,F,V),w.side=Ri,w.needsUpdate=!0,Wa(w,F,V),w.side=Pe):Wa(w,F,V)}this.compile=function(w,F,V=null){V===null&&(V=w),p=Lt.get(V),p.init(F),y.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==V&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let lt=B.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){let At=lt[Mt];Ee(At,V,B),W.add(At)}else Ee(lt,V,B),W.add(lt)}),p=y.pop(),W},this.compileAsync=function(w,F,V=null){let W=this.compile(w,F,V);return new Promise(B=>{function lt(){if(W.forEach(function(Mt){st.get(Mt).currentProgram.isReady()&&W.delete(Mt)}),W.size===0){B(w);return}setTimeout(lt,10)}j.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let me=null;function Mi(w){me&&me(w)}function oi(){gs.stop()}function Id(){gs.start()}let gs=new K0;gs.setAnimationLoop(Mi),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(w){me=w,ht.setAnimationLoop(w),w===null?gs.stop():gs.start()},ht.addEventListener("sessionstart",oi),ht.addEventListener("sessionend",Id),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,F,R),p=Lt.get(w,y.length),p.init(F),y.push(p),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Xt.setFromProjectionMatrix(tt,Xn,F.reversedDepth),$=this.localClippingEnabled,Gt=ut.init(this.clippingPlanes,$),m=Y.get(w,v.length),m.init(),v.push(m),ht.enabled===!0&&ht.isPresenting===!0){let lt=_.xr.getDepthSensingMesh();lt!==null&&kh(lt,F,-1/0,_.sortObjects)}kh(w,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,xt),ae=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ae&&It.addToRenderList(m,w),this.info.render.frame++,Gt===!0&&ut.beginShadows();let V=p.state.shadowsArray;Rt.render(V,w,F),Gt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let lt=F.cameras;if(B.length>0)for(let Mt=0,At=lt.length;Mt<At;Mt++){let Tt=lt[Mt];Ld(W,B,w,Tt)}ae&&It.render(w);for(let Mt=0,At=lt.length;Mt<At;Mt++){let Tt=lt[Mt];Pd(m,w,Tt,Tt.viewport)}}else B.length>0&&Ld(W,B,w,F),ae&&It.render(w),Pd(m,w,F);R!==null&&C===0&&(pt.updateMultisampleRenderTarget(R),pt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,F),_t.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Gt===!0&&ut.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function kh(w,F,V,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Xt.intersectsSprite(w)){W&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(tt);let Mt=k.update(w),At=w.material;At.visible&&m.push(w,Mt,At,V,Ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Xt.intersectsObject(w))){let Mt=k.update(w),At=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ut.copy(Mt.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(tt)),Array.isArray(At)){let Tt=Mt.groups;for(let Vt=0,Wt=Tt.length;Vt<Wt;Vt++){let Nt=Tt[Vt],le=At[Nt.materialIndex];le&&le.visible&&m.push(w,Mt,le,V,Ut.z,Nt)}}else At.visible&&m.push(w,Mt,At,V,Ut.z,null)}}let lt=w.children;for(let Mt=0,At=lt.length;Mt<At;Mt++)kh(lt[Mt],F,V,W)}function Pd(w,F,V,W){let B=w.opaque,lt=w.transmissive,Mt=w.transparent;p.setupLightsView(V),Gt===!0&&ut.setGlobalState(_.clippingPlanes,V),W&&Z.viewport(P.copy(W)),B.length>0&&Ha(B,F,V),lt.length>0&&Ha(lt,F,V),Mt.length>0&&Ha(Mt,F,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Ld(w,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new li(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Fr:jn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let lt=p.state.transmissionRenderTarget[W.id],Mt=W.viewport||P;lt.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);let At=_.getRenderTarget(),Tt=_.getActiveCubeFace(),Vt=_.getActiveMipmapLevel();_.setRenderTarget(lt),_.getClearColor(G),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),ae&&It.render(V);let Wt=_.toneMapping;_.toneMapping=Ni;let Nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Gt===!0&&ut.setGlobalState(_.clippingPlanes,W),Ha(w,V,W),pt.updateMultisampleRenderTarget(lt),pt.updateRenderTargetMipmap(lt),j.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let _e=0,Oe=F.length;_e<Oe;_e++){let Re=F[_e],be=Re.object,Ot=Re.geometry,Ue=Re.material,de=Re.group;if(Ue.side===Pe&&be.layers.test(W.layers)){let wn=Ue.side;Ue.side=un,Ue.needsUpdate=!0,Dd(be,V,W,Ot,Ue,de),Ue.side=wn,Ue.needsUpdate=!0,le=!0}}le===!0&&(pt.updateMultisampleRenderTarget(lt),pt.updateRenderTargetMipmap(lt))}_.setRenderTarget(At,Tt,Vt),_.setClearColor(G,X),Nt!==void 0&&(W.viewport=Nt),_.toneMapping=Wt}function Ha(w,F,V){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,lt=w.length;B<lt;B++){let Mt=w[B],At=Mt.object,Tt=Mt.geometry,Vt=Mt.group,Wt=Mt.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),At.layers.test(V.layers)&&Dd(At,F,V,Tt,Wt,Vt)}}function Dd(w,F,V,W,B,lt){w.onBeforeRender(_,F,V,W,B,lt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(_,F,V,W,w,lt),B.transparent===!0&&B.side===Pe&&B.forceSinglePass===!1?(B.side=un,B.needsUpdate=!0,_.renderBufferDirect(V,F,W,B,w,lt),B.side=Ri,B.needsUpdate=!0,_.renderBufferDirect(V,F,W,B,w,lt),B.side=Pe):_.renderBufferDirect(V,F,W,B,w,lt),w.onAfterRender(_,F,V,W,B,lt)}function Wa(w,F,V){F.isScene!==!0&&(F=Ct);let W=st.get(w),B=p.state.lights,lt=p.state.shadowsArray,Mt=B.state.version,At=q.getParameters(w,B.state,lt,F,V),Tt=q.getProgramCacheKey(At),Vt=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?qt:$t).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",Q),Vt=new Map,W.programs=Vt);let Wt=Vt.get(Tt);if(Wt!==void 0){if(W.currentProgram===Wt&&W.lightsStateVersion===Mt)return Nd(w,At),Wt}else At.uniforms=q.getUniforms(w),w.onBeforeCompile(At,_),Wt=q.acquireProgram(At,Tt),Vt.set(Tt,Wt),W.uniforms=At.uniforms;let Nt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=ut.uniform),Nd(w,At),W.needsLights=lx(w),W.lightsStateVersion=Mt,W.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Wt,W.uniformsList=null,Wt}function Ud(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Nd(w,F){let V=st.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function ox(w,F,V,W,B){F.isScene!==!0&&(F=Ct),pt.resetTextureUnits();let lt=F.fog,Mt=W.isMeshStandardMaterial?F.environment:null,At=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Cs,Tt=(W.isMeshStandardMaterial?qt:$t).get(W.envMap||Mt),Vt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!V.morphAttributes.position,le=!!V.morphAttributes.normal,_e=!!V.morphAttributes.color,Oe=Ni;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Oe=_.toneMapping);let Re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,be=Re!==void 0?Re.length:0,Ot=st.get(W),Ue=p.state.lights;if(Gt===!0&&($===!0||w!==M)){let an=w===M&&W.id===b;ut.setState(W,w,an)}let de=!1;W.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ue.state.version||Ot.outputColorSpace!==At||B.isBatchedMesh&&Ot.batching===!1||!B.isBatchedMesh&&Ot.batching===!0||B.isBatchedMesh&&Ot.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ot.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ot.instancing===!1||!B.isInstancedMesh&&Ot.instancing===!0||B.isSkinnedMesh&&Ot.skinning===!1||!B.isSkinnedMesh&&Ot.skinning===!0||B.isInstancedMesh&&Ot.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ot.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ot.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ot.instancingMorph===!1&&B.morphTexture!==null||Ot.envMap!==Tt||W.fog===!0&&Ot.fog!==lt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ut.numPlanes||Ot.numIntersection!==ut.numIntersection)||Ot.vertexAlphas!==Vt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Nt||Ot.morphNormals!==le||Ot.morphColors!==_e||Ot.toneMapping!==Oe||Ot.morphTargetsCount!==be)&&(de=!0):(de=!0,Ot.__version=W.version);let wn=Ot.currentProgram;de===!0&&(wn=Wa(W,F,B));let er=!1,Tn=!1,fo=!1,Ne=wn.getUniforms(),Ln=Ot.uniforms;if(Z.useProgram(wn.program)&&(er=!0,Tn=!0,fo=!0),W.id!==b&&(b=W.id,Tn=!0),er||M!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ne.setValue(D,"projectionMatrix",w.projectionMatrix),Ne.setValue(D,"viewMatrix",w.matrixWorldInverse);let gn=Ne.map.cameraPosition;gn!==void 0&&gn.setValue(D,wt.setFromMatrixPosition(w.matrixWorld)),K.logarithmicDepthBuffer&&Ne.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ne.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Tn=!0,fo=!0)}if(B.isSkinnedMesh){Ne.setOptional(D,B,"bindMatrix"),Ne.setOptional(D,B,"bindMatrixInverse");let an=B.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ne.setValue(D,"boneTexture",an.boneTexture,pt))}B.isBatchedMesh&&(Ne.setOptional(D,B,"batchingTexture"),Ne.setValue(D,"batchingTexture",B._matricesTexture,pt),Ne.setOptional(D,B,"batchingIdTexture"),Ne.setValue(D,"batchingIdTexture",B._indirectTexture,pt),Ne.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Ne.setValue(D,"batchingColorTexture",B._colorsTexture,pt));let Dn=V.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&ot.update(B,V,wn),(Tn||Ot.receiveShadow!==B.receiveShadow)&&(Ot.receiveShadow=B.receiveShadow,Ne.setValue(D,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ln.envMap.value=Tt,Ln.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),Tn&&(Ne.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&ax(Ln,fo),lt&&W.fog===!0&&nt.refreshFogUniforms(Ln,lt),nt.refreshMaterialUniforms(Ln,W,O,et,p.state.transmissionRenderTarget[w.id]),Vr.upload(D,Ud(Ot),Ln,pt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Vr.upload(D,Ud(Ot),Ln,pt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ne.setValue(D,"center",B.center),Ne.setValue(D,"modelViewMatrix",B.modelViewMatrix),Ne.setValue(D,"normalMatrix",B.normalMatrix),Ne.setValue(D,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let an=W.uniformsGroups;for(let gn=0,Gh=an.length;gn<Gh;gn++){let xs=an[gn];Kt.update(xs,wn),Kt.bind(xs,wn)}}return wn}function ax(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function lx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,F,V){let W=st.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),st.get(w.texture).__webglTexture=F,st.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let V=st.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};let cx=D.createFramebuffer();this.setRenderTarget=function(w,F=0,V=0){R=w,E=F,C=V;let W=!0,B=null,lt=!1,Mt=!1;if(w){let Tt=st.get(w);if(Tt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(Tt.__webglFramebuffer===void 0)pt.setupRenderTarget(w);else if(Tt.__hasExternalTextures)pt.rebindTextures(w,st.get(w.texture).__webglTexture,st.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Nt=w.depthTexture;if(Tt.__boundDepthTexture!==Nt){if(Nt!==null&&st.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(w)}}let Vt=w.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);let Wt=st.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?B=Wt[F][V]:B=Wt[F],lt=!0):w.samples>0&&pt.useMultisampledRTT(w)===!1?B=st.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[V]:B=Wt,P.copy(w.viewport),N.copy(w.scissor),z=w.scissorTest}else P.copy(mt).multiplyScalar(O).floor(),N.copy(kt).multiplyScalar(O).floor(),z=Qt;if(V!==0&&(B=cx),Z.bindFramebuffer(D.FRAMEBUFFER,B)&&W&&Z.drawBuffers(w,B),Z.viewport(P),Z.scissor(N),Z.setScissorTest(z),lt){let Tt=st.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,V)}else if(Mt){let Tt=F;for(let Vt=0;Vt<w.textures.length;Vt++){let Wt=st.get(w.textures[Vt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Vt,Wt.__webglTexture,V,Tt)}}else if(w!==null&&V!==0){let Tt=st.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(w,F,V,W,B,lt,Mt,At=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){Z.bindFramebuffer(D.FRAMEBUFFER,Tt);try{let Vt=w.textures[At],Wt=Vt.format,Nt=Vt.type;if(!K.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&V>=0&&V<=w.height-B&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At),D.readPixels(F,V,W,B,Dt.convert(Wt),Dt.convert(Nt),lt))}finally{let Vt=R!==null?st.get(R).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,W,B,lt,Mt,At=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt)if(F>=0&&F<=w.width-W&&V>=0&&V<=w.height-B){Z.bindFramebuffer(D.FRAMEBUFFER,Tt);let Vt=w.textures[At],Wt=Vt.format,Nt=Vt.type;if(!K.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,le),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At),D.readPixels(F,V,W,B,Dt.convert(Wt),Dt.convert(Nt),0);let _e=R!==null?st.get(R).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,_e);let Oe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _0(D,Oe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,le),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(le),D.deleteSync(Oe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,V=0){let W=Math.pow(2,-V),B=Math.floor(w.image.width*W),lt=Math.floor(w.image.height*W),Mt=F!==null?F.x:0,At=F!==null?F.y:0;pt.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Mt,At,B,lt),Z.unbindTexture()};let hx=D.createFramebuffer(),ux=D.createFramebuffer();this.copyTextureToTexture=function(w,F,V=null,W=null,B=0,lt=null){lt===null&&(B!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=B,B=0):lt=0);let Mt,At,Tt,Vt,Wt,Nt,le,_e,Oe,Re=w.isCompressedTexture?w.mipmaps[lt]:w.image;if(V!==null)Mt=V.max.x-V.min.x,At=V.max.y-V.min.y,Tt=V.isBox3?V.max.z-V.min.z:1,Vt=V.min.x,Wt=V.min.y,Nt=V.isBox3?V.min.z:0;else{let Dn=Math.pow(2,-B);Mt=Math.floor(Re.width*Dn),At=Math.floor(Re.height*Dn),w.isDataArrayTexture?Tt=Re.depth:w.isData3DTexture?Tt=Math.floor(Re.depth*Dn):Tt=1,Vt=0,Wt=0,Nt=0}W!==null?(le=W.x,_e=W.y,Oe=W.z):(le=0,_e=0,Oe=0);let be=Dt.convert(F.format),Ot=Dt.convert(F.type),Ue;F.isData3DTexture?(pt.setTexture3D(F,0),Ue=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pt.setTexture2DArray(F,0),Ue=D.TEXTURE_2D_ARRAY):(pt.setTexture2D(F,0),Ue=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let de=D.getParameter(D.UNPACK_ROW_LENGTH),wn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),er=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),fo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Re.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Re.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nt);let Ne=w.isDataArrayTexture||w.isData3DTexture,Ln=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Dn=st.get(w),an=st.get(F),gn=st.get(Dn.__renderTarget),Gh=st.get(an.__renderTarget);Z.bindFramebuffer(D.READ_FRAMEBUFFER,gn.__webglFramebuffer),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gh.__webglFramebuffer);for(let xs=0;xs<Tt;xs++)Ne&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(w).__webglTexture,B,Nt+xs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(F).__webglTexture,lt,Oe+xs)),D.blitFramebuffer(Vt,Wt,Mt,At,le,_e,Mt,At,D.DEPTH_BUFFER_BIT,D.NEAREST);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||st.has(w)){let Dn=st.get(w),an=st.get(F);Z.bindFramebuffer(D.READ_FRAMEBUFFER,hx),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,ux);for(let gn=0;gn<Tt;gn++)Ne?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dn.__webglTexture,B,Nt+gn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dn.__webglTexture,B),Ln?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,lt,Oe+gn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,lt),B!==0?D.blitFramebuffer(Vt,Wt,Mt,At,le,_e,Mt,At,D.COLOR_BUFFER_BIT,D.NEAREST):Ln?D.copyTexSubImage3D(Ue,lt,le,_e,Oe+gn,Vt,Wt,Mt,At):D.copyTexSubImage2D(Ue,lt,le,_e,Vt,Wt,Mt,At);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ln?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ue,lt,le,_e,Oe,Mt,At,Tt,be,Ot,Re.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ue,lt,le,_e,Oe,Mt,At,Tt,be,Re.data):D.texSubImage3D(Ue,lt,le,_e,Oe,Mt,At,Tt,be,Ot,Re):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,lt,le,_e,Mt,At,be,Ot,Re.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,lt,le,_e,Re.width,Re.height,be,Re.data):D.texSubImage2D(D.TEXTURE_2D,lt,le,_e,Mt,At,be,Ot,Re);D.pixelStorei(D.UNPACK_ROW_LENGTH,de),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,er),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,fo),lt===0&&F.generateMipmaps&&D.generateMipmap(Ue),Z.unbindTexture()},this.initRenderTarget=function(w){st.get(w).__webglFramebuffer===void 0&&pt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pt.setTextureCube(w,0):w.isData3DTexture?pt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pt.setTexture2DArray(w,0):pt.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){E=0,C=0,R=null,Z.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var rm=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],xb=18e4,om=6e5,yb=1800,Bi=n=>`last-floe/v22/${n}/`,Xr=[],Se={},qr=new Map,nm,_a=0,vf=0,am=0,Mf=!1,lm=new Set,cm=()=>{},im=()=>lm.forEach(n=>n()),Gs=()=>Xr.filter(n=>n.connected),_b=()=>nm||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=1",e.onload=n,e.onerror=()=>{nm=null,t()},document.head.append(e)});async function hm(){if(!Xr.length){try{await _b()}catch{setTimeout(hm,2e3);return}Xr.length||(Xr=rm.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{Se.code&&um(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{if(r.endsWith("/f")){let u=r.split("/")[3];if(Se.code&&r.startsWith(Bi(Se.code))&&u!==Se.pid&&o.length<3e3)try{cm(u,JSON.parse(o.toString()))}catch{}return}let a=Se.code,c=r.split("/")[3];if(!a||!r.startsWith(Bi(a))||c===Se.pid)return;if(!o.length){qr.delete(c)&&im();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=qr.get(c);h&&l.t<=h.t||(qr.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-om))}),im())}),s}))}}function um(n){n.subscribe(Bi(Se.code)+"+/f",{qos:0}),n.subscribe(Bi(Se.code)+"+",{qos:0},t=>{!t&&!_a&&(_a=Date.now())}),Kc([n])}function Kc(n=Gs()){if(!Se.code||!Se.pid)return;vf=Math.max(vf+1,Date.now()),am=Date.now();let t=JSON.stringify({t:vf,p:Se});for(let e of n)e.publish(Bi(Se.code)+Se.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:yb}}:{}})}function vb(){Mf||(Mf=!0,setTimeout(()=>{Mf=!1,Kc()},4))}setInterval(()=>{Se.code&&Date.now()-am>2500&&Kc()},1e3);var sm=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){sm=Date.now();return}Date.now()-sm>6e3?Xr.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):Kc()});hm();var Qn={fast(n){if(!Se.code||!Se.pid)return;let t=JSON.stringify(n);for(let e of Gs().slice(0,3))e.publish(Bi(Se.code)+Se.pid+"/f",t,{qos:0})},onFast:n=>{cm=n},ready:Promise.resolve(!0),live:()=>!0,up:()=>Gs().length>0,connected:()=>Gs().length>0&&_a>0&&Date.now()-_a>2500,relays:()=>Gs().length,status:()=>rm.map((n,t)=>[new URL(n).hostname,!!Xr[t]?.connected]),onChange:n=>lm.add(n),publish(n){let t=Se.code;if(t&&"code"in n&&n.code!==t)for(let e of Gs())e.publish(Bi(t)+Se.pid,"",{qos:0,retain:!0}),e.unsubscribe([Bi(t)+"+",Bi(t)+"+/f"]);Object.assign(Se,n);for(let e in Se)Se[e]===null&&delete Se[e];Se.code!==t?(qr.clear(),_a=0,Se.code&&Gs().forEach(um)):Se.code&&vb()},age:n=>{let t=qr.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...qr.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?om:xb)).map(t=>t.p)}};var va=[],jc=[],bf={},Sf=40,Mb=["ice_n","ice_c","ice_d","skin_n"],bb=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches,fm=n=>"tex/"+n+(bb&&Mb.includes(n)?"_s":"")+".webp?v="+Sf;function wf(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=fm(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=fm(n)})}function ti(n,t){if(bf[n])return bf[n];let e=bf[n]=new qe;return e.wrapS=e.wrapT=is,e.anisotropy=8,t&&(e.colorSpace=ze),jc.push(e),va.push(wf(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}var hs=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c","#ff78bd","#2fcfe6","#92dc34","#f3f6f8","#2c323c","#8a5a34","#2f3fa8","#8f1f3e","#0c8a84","#ff9384","#b7a6ff","#cbb189"];var Yr=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}];var Tf=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["phones","Headphones",3],["chef","Chef hat",4],["top","Top hat",5],["cowboy","Cowboy hat",7],["viking","Viking",8],["pirate","Pirate",10],["crown","Crown",12],["wizard","Wizard",14],["shark","Shark bite",18],["halo","Halo",22],["duck","Rubber duck",6],["cone","Traffic cone",9],["cake","Birthday cake",13],["cactus","Cactus",16],["ufo","Tiny saucer",30]],Ef=[["solid","Plain",0],["stripe","Stripes",1],["dots","Dots",3],["check","Checks",6],["zig","Zigzag",9],["candy","Candy cane",13],["race","Racing stripe",17]],Af=[["none","Nothing",0],["shades","Sunglasses",2],["pack","Backpack",4],["cape","Cape",7],["shell","Turtle shell",11],["jet","Jetpack",16],["wings","Wings",25],["tube","Pool ring",9],["guitar","Guitar",14],["fish","Giant fish",20]];var lE={map:[0,Yr.length-1],maps:[0,(1<<Yr.length)-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],mtn:[0,4],cup:[1,8],len:[0,2],minis:[1,4095],pn:[3,12],game:[0,4],free:[0,1],lvl:[0,2],bm:[0,3],bmap:[0,3]},Qc={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7};function je(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ue,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=dm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let x=dm(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function dm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new pe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let g=h.getComponent(d,x);a.setComponent(d+u,x,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function pm(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,y=a.length;v<y;v++){let _=a[v],T=n.attributes[_];c[_]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let E=n.morphAttributes[_];E&&(l[_]||(l[_]=[]),E.forEach((C,R)=>{let b=new C.array.constructor(C.count*C.itemSize);l[_][R]=new C.constructor(b,C.itemSize,C.normalized)}))}let f=t*.5,x=Math.log10(1/t),g=Math.pow(10,x),m=f*g;for(let v=0;v<r;v++){let y=i?i.getX(v):v,_="";for(let T=0,E=a.length;T<E;T++){let C=a[T],R=n.getAttribute(C),b=R.itemSize;for(let M=0;M<b;M++)_+=`${~~(R[u[M]](y)*g+m)},`}if(_ in e)h.push(e[_]);else{for(let T=0,E=a.length;T<E;T++){let C=a[T],R=n.getAttribute(C),b=n.morphAttributes[C],M=R.itemSize,P=c[C],N=l[C];for(let z=0;z<M;z++){let G=u[z],X=d[z];if(P[X](o,R[G](y)),b)for(let H=0,et=b.length;H<et;H++)N[H][X](o,b[H][G](y))}}e[_]=o,h.push(o),o++}}let p=n.clone();for(let v in n.attributes){let y=c[v];if(p.setAttribute(v,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),v in l)for(let _=0;_<l[v].length;_++){let T=l[v][_];p.morphAttributes[v][_]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(h),p}var Ma=new L;function zn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ma.copy(t),Ma[i]=0,Ma.normalize();let l=.5*o/(o+a),h=1-Ma.angleTo(n)/c;return Math.sign(Ma[e])===1?h*l:a/(o+a)+l+l*(1-h)}var ei=class n extends en{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,g=new L,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/x)){case 0:g.set(1,0,0),f[v+0]=zn(g,l,"z","y",r,i),f[v+1]=1-zn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[v+0]=1-zn(g,l,"z","y",r,i),f[v+1]=1-zn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[v+0]=1-zn(g,l,"x","z",r,t),f[v+1]=zn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[v+0]=1-zn(g,l,"x","z",r,t),f[v+1]=1-zn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[v+0]=1-zn(g,l,"x","y",r,t),f[v+1]=1-zn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[v+0]=zn(g,l,"x","y",r,t),f[v+1]=1-zn(g,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var SE=1/120;function th(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}if(n==="waist")return 1+.2*(e*e-t*t);if(n==="rink"){let i=t*t/.64,s=e*e/1.44;return 1/Math.sqrt(Math.sqrt(i*i+s*s))}if(n==="claw"){let i=e*e-t*t,s=2*t*e;return 1.02+.06*(i*i-s*s)+.16*i*s+.05*i}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function Sb(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*th(n.shape,e/s,i/s)&&s>n.hole}var mm=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>Sb(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);var Vs={near:!0,mirror:!0},Rf=new Set,eh=new Map,xm=null,ym=n=>{xm=n};function ba(n,t,e={}){let i=new Be;return i.geo=n,i.mat=t,i.o=e,i}var nh=n=>(Rf.add(n),n),If=n=>Rf.delete(n),Cf=new Map,_m=.76;function vm(n){_m=n;for(let t of Cf.values())t.color.copy(t.src.color).multiplyScalar(n)}function wb(n){let t=Cf.get(n);return t||(t=new Ae({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),t.src=n,t.color.copy(n.color).multiplyScalar(_m),Cf.set(n,t)),t}function gm(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=eh.get(s);return r||(r=new os(n,i?wb(t):t,64),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Zu),r.castShadow=!i&&!!e.cast,r.take=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),xm.add(r),eh.set(s,r),r)}function Mm(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?Vs.near?n.geo.hi:n.geo.lo:n.geo,i=gm(e,n.mat,n.o,!1);if(i.count<64&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=gm(e,n.mat,n.o,!0);s.count<64&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)Mm(e,t)}}function Pf(){for(let n of eh.values())n.count=0;for(let n of Rf)n.visible&&(n.updateMatrixWorld(!0),Mm(n,Vs.mirror&&n.mirror!==!1&&!n.off&&n.position.y>-.05));for(let n of eh.values())n.visible=n.count>0,n.receiveShadow=n.take&&Vs.near,n.count&&(n.instanceMatrix.needsUpdate=!0)}var Pm={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},bm=20;var Lm=document.getElementById("view"),Ys=matchMedia("(pointer:coarse)").matches,Tb=new Zc({canvas:Lm,antialias:!0,powerPreference:"high-performance"}),Ge=Tb;Ge.toneMapping=lc;Ge.toneMappingExposure=.95;Ge.shadowMap.enabled=!0;Ge.shadowMap.type=ua;Ge.shadowMap.autoUpdate=!1;var we=new zo,re=new ee;we.add(re);ym(re);var ke=new tn(50,1,.3,900);we.fog=new Oo("#dfeaf1",1e5,2e5);var Qe=new ca;Qe.castShadow=!0;Qe.shadow.mapSize.set(Ys?1024:2048,Ys?1024:2048);Qe.shadow.bias=-4e-4;Qe.shadow.normalBias=.03;Qe.shadow.radius=3;Object.assign(Qe.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});we.add(Qe,Qe.target);var Dm=ti("ice_c",1),Eb=ti("ice_d"),$s=ti("ice_n"),Ab=ti("water_n"),Um=new Yt({map:Dm,roughnessMap:Eb,normalMap:$s,normalScale:new J(.7,.7),roughness:1,transparent:!0}),ah=document.createElement("canvas");ah.width=ah.height=512;var Ea=ah.getContext("2d");Ea.fillStyle="#000";Ea.fillRect(0,0,512,512);Ea.lineCap="round";var ph=new Bn(ah);ph.generateMipmaps=!1;ph.minFilter=cn;var Cb=0,Ff=!1;function Rb(){Ea.fillStyle="#000",Ea.fillRect(0,0,512,512),Ff=!0}Um.onBeforeCompile=n=>{n.uniforms.uTrk={value:ph},n.uniforms.uAmb=He.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var Nm=new Ae({map:Dm}),Ib=new ft("#4c8ea0"),Pb=new Yt({vertexColors:!0,normalMap:$s,normalScale:new J(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:Pe}),lh=new Yt({color:"#a9dbe8",normalMap:$s,normalScale:new J(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),He={amb:{value:new ft},t:{value:0},shelf:{value:new ft},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new ve(0,0,-99,0))}},zf=new Yt({roughness:.07,metalness:0,normalMap:Ab,transparent:!0,normalScale:new J(.55,.55)});zf.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:He.t,uShelf:He.shelf,uR:He.R,uHole:He.hole,uSq:He.sq,uRip:He.rip,uRipOn:He.on,uAmb:He.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var mh=new ne(new Ps(0,200,96,24).rotateX(-Math.PI/2),zf);mh.position.y=-.42;mh.receiveShadow=!1;mh.renderOrder=-1;we.add(mh);var Lb=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},Db=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function Sm(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((e-t)/.6)),l=[],h=[],u=[],d=(R,b,M)=>(R===r?R:R*th(n,Math.cos(b),Math.sin(b)))*(1+(M?Db(b):0));for(let R=0;R<=c;R++)for(let b=0;b<=a;b++){let M=i+(s-i)*b/a,P=d(t+(e-t)*R/c,M,R===c||R===0&&t>0),N=Math.cos(M)*P,z=Math.sin(M)*P;if(l.push(N,R===c||R===0&&t>0?-.03:0,z),h.push(N/bm+.5,-z/bm+.5),R<c&&b<a){let G=R*(a+1)+b,X=G+a+1;u.push(G,G+1,X,X,G+1,X+1)}}let f=new ue;f.setAttribute("position",new zt(l,3)),f.setAttribute("uv",new zt(h,2)),f.setIndex(u),f.computeVertexNormals();let x=[],g=[],m=[],p=[],v=R=>{let b=[0,-.09,-.3,-.55,-1.1],M=x.length/3,P=R.length;b.forEach((N,z)=>R.forEach(([G,X,H,et,O],ct)=>{let xt=z?(Lb(ct*7.3+z*3.1+O)-.45)*.13+(z>2?.22*(z-2):0):0;x.push(G+H*xt,N-.03,X+et*xt),g.push(ct*.05,N*.4);let mt=[.95,.72,.42,.3,.2][z];if(m.push(mt*.62,mt*.93,mt),z&&ct<P-1){let kt=M+(z-1)*P+ct,Qt=kt+P;p.push(kt,kt+1,Qt,Qt,kt+1,Qt+1)}}))},y=(R,b)=>Array.from({length:a*2+1},(M,P)=>{let N=i+(s-i)*P/a/2,z=d(R,N,!0);return[Math.cos(N)*z,Math.sin(N)*z,b*Math.cos(N),b*Math.sin(N),P===a*2&&o?-P*7.3:0]});if(v(y(e,1)),t>0&&v(y(t,-1)),!o)for(let R of[i,s])v(Array.from({length:6},(M,P)=>{let N=d(t+(e-t)*P/5,R,P===0||P===5);return[Math.cos(R)*N,Math.sin(R)*N,0,0,0]}));let _=new ue;_.setAttribute("position",new zt(x,3)),_.setAttribute("uv",new zt(g,2)),_.setAttribute("color",new zt(m,3)),_.setIndex(p),_.computeVertexNormals();let T=new ee,E=new ne(f,Um),C=new ne(_,Pb);if(E.receiveShadow=!0,T.add(E,C),o){let R=new ne(f,Nm);R.position.y=-2.2,R.scale.set(1,1,1),T.add(R)}return T}var Fm=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},ih,Lf=[],Ub,_n=Yr[0],Kr=7,Bf=[],Xs;function Nb(n){let t=new Kn(1,5),e=t.attributes.position,i=new L;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}t.computeVertexNormals();let s=new ne(t,lh);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function Bm(n,t,e,i){let s=Kr,r=_n;if(_n=Yr[n],Kr=e,ih&&Fm(ih),ih=Sm(_n.shape,_n.hole,e,0,Math.PI*2,_n.hole,!0),re.add(ih),i||Rb(),Lf.forEach(o=>{re.remove(o),o.geometry.dispose()}),Lf=mm(_n,t,e).map(Nb),Lf.forEach(o=>re.add(o)),i&&r===_n&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=Sm(_n.shape,e,s,o,c,_n.hole,!1),h=(o+c)/2;we.add(l),Bf.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=c}}He.R.value=e,He.hole.value=_n.hole,He.sq.value={circle:0,square:1,trefoil:2,waist:3,rink:4,claw:5}[_n.shape],Ta||xh(_n.sky)}var Om=new Ae({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});var Fb=new Hr(Ge),wa={},gh=Promise.resolve();function xh(n){if(n===Xs)return;Xs=n;let t=Pm[n];Qe.color.set(t.c),Qe.intensity=t.i,Qe.position.set(...t.sun).normalize().multiplyScalar(36),zf.color.set(t.water),He.shelf.value.set(t.shelf),He.amb.value.set(t.amb).multiplyScalar(t.lit),Nm.color.copy(Ib).multiplyScalar(t.lit),vm(t.lit*.8),we.environmentIntensity=t.env;let e=i=>{Xs===n&&(sh||(we.background=vt.bg||i.t),we.environment=i.e)};return wa[n]?e(wa[n]):(we.background||(we.background=new ft("#8fb4d0")),gh=wf(n).then(i=>{let s=new qe(i);s.needsUpdate=!0,s.mapping=Ur,s.colorSpace=ze,wa[n]={t:s,e:Fb.fromEquirectangular(s).texture},e(wa[n])}))}var ii=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new Kn(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);t.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let e=new Yt({color:"#dff0f6",normalMap:$s,normalScale:new J(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=He.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=Ys?80:130,s=new os(n,e,i),r=new Be;for(let o=0;o<i;o++){let a=ii()*6.283,c=13.5+Math.pow(ii(),1.5)*50,l=.12+Math.pow(ii(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+ii()*.6),l*(.6+ii()*.7)),r.rotation.y=ii()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,we.add(s)}{let n=new Yt({vertexColors:!0,normalMap:$s,normalScale:new J(1.5,1.5),roughness:.5}),t=new ft("#1f8ea0"),e=new ft("#9fd3e6"),i=new ft("#f3f8fb"),s=new ft;for(let r=0;r<6;r++){let o=new Kn(1,Ys?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=pm(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new L,u=new pe(new Float32Array(a.count*2),2);o.setAttribute("uv",u);for(let m=0;m<a.count;m++){h.fromBufferAttribute(a,m);let p=0,v=1,y=1.7;for(let R=0;R<5;R++)p+=v*(1-Math.abs(Math.sin(h.x*y+l+R)*Math.cos(h.z*y*1.1+l*2-R)+.5*Math.sin(h.y*y*1.4+R+l))),v*=.5,y*=2.03;let _=.62+.34*p,T=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),E=h.y>0?h.y*_*T:h.y*.03;a.setXYZ(m,h.x*_,E,h.z*_);let C=Math.round(E*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,zr.smoothstep(E,-.02,.05)).lerp(i,zr.smoothstep(E,.05,.3)-C),c.push(s.r,s.g,s.b),u.setXY(m,h.x*_*1.2+h.z,E*1.2)}o.setAttribute("color",new zt(c,3)),o.computeVertexNormals();let d=r/6*6.283+ii()*.7,f=62+ii()*55,x=5+ii()*7,g=new ne(o,n);g.position.set(Math.cos(d)*f,-.7,Math.sin(d)*f),g.scale.set(x,x*(.7+ii()*.5),x),g.rotation.y=ii()*6,we.add(g)}}var Bb=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Bn(n)})(),zm=new Ae({map:Bb,transparent:!0,depthWrite:!1,toneMapped:!1}),Ob=new hn(1.25,1.25).rotateX(-Math.PI/2);function km(){let n=nh(ba(Ob,zm,{order:1}));return n.position.y=.008,n}var zb=[],kb=[],he=null,ni=0,Gm=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new Bn(n);return e.colorSpace=ze,e})(),ch=document.createElement("canvas");ch.width=ch.height=256;var yh=new Bn(ch);yh.colorSpace=ze;yh.anisotropy=4;function Vm(){let n=ch.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,c=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),yh.needsUpdate=!0}var Gb=new Li({map:Gm,transparent:!0,depthWrite:!1,toneMapped:!1});Vm();document.fonts?.load?.("400 176px Bagel","?").then(Vm,()=>{});var Vb=new Yt({map:yh,roughness:.72}),Hb=new Yt({color:"#f4f9fc",roughness:.85,normalMap:$s,normalScale:new J(.5,.5)}),fi=(n,t,e,i,s,r,o)=>{let a=new St(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*t*h,c.getY(l)*e*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},LE=new ei(.78,.78,.78,3,.045),Oi=.39,DE=je([fi(.12,1.5,.24,.7,-.27,Oi,-.31),fi(.1,1.7,.2,.55,.02,Oi,-.34),fi(.13,1.1,.3,.9,.3,Oi,-.29),fi(.09,.6,.26,1.5,.345,Oi,-.04),fi(.08,.6,.22,1.3,-.35,Oi,-.06),fi(.075,1.4,.24,.7,-.26,Oi,.335),fi(.055,.5,1.5,.4,.385,Oi-.06,-.2),fi(.05,.5,1.4,.4,-.18,Oi-.05,-.385),fi(.045,.9,1.5,.4,-.29,Oi-.05,.385)]),UE=je(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return fi(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));var Hm=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new ft(n)),wm=[];var Wb=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new ft(n));function _h(n,t,e,i,s,r=Hm){for(;i--;)on(n,t,e,di()*s*1.6,1.2+Math.random()*s,di()*s*1.6,.13,.75,r[i%6])}function Wm(n=0,t=0,e=70){for(;e--;)on(n+di()*7,3+Math.random()*2.5,t+di()*7,di()*2,1+Math.random()*2.5,di()*2,.16,2.2,Hm[e%6],2.2)}var Xb=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(c)*l,Math.sin(c)*l),t.stroke()}}return new Bn(n)})(),qb=new Ae({map:Xb,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),NE=new hn(2.7,2.7).rotateX(-Math.PI/2),Tm=[];var FE=new Ps(.8,1,72).rotateX(-Math.PI/2),Df=[];var BE=(()=>{let n=new jt(.95,.74,.42,11,2),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getZ(e),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);t.setX(e,i*o),t.setZ(e,s*o),t.getY(e)>.1&&t.setY(e,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();var Uf={};function Of(n){if(Uf[n])return Uf[n];let t=640,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=f=>{let x=Math.sin(f*127.1+n*311.7)*43758.5453;return x-Math.floor(x)},r=23,o=t/5.2;i.translate(t/2,t/2),i.lineJoin="round";let a=Array.from({length:r},(f,x)=>[(x+(s(x)-.5)*.62)/r*6.2832,1+(x%2?.13:-.07)+(s(x+40)-.5)*.2]),c=(f,x=0)=>{i.beginPath(),a.forEach(([g,m])=>i.lineTo(Math.cos(g)*m*f*o,Math.sin(g)*m*f*o+x)),i.closePath()},l=i.createRadialGradient(0,0,o*.9,0,0,o*2.4);l.addColorStop(0,"rgba(240,250,255,.85)"),l.addColorStop(.35,"rgba(225,243,250,.32)"),l.addColorStop(1,"rgba(225,243,250,0)"),i.fillStyle=l,i.beginPath(),i.arc(0,0,o*2.45,0,7),i.fill();for(let f=0;f<17;f++){let x=(f+s(f+9)*.8)/17*6.2832,g=1,m=5+s(f+3)*5,p=1.45+s(f+70)*1.05;i.strokeStyle="rgba(248,253,255,.95)";let v=Math.cos(x)*o,y=Math.sin(x)*o;for(;g<p;){let _=g+.16+s(f*9+g*31)*.16;x+=(s(f*5+g*77)-.5)*.3;let T=Math.cos(x)*_*o,E=Math.sin(x)*_*o;if(i.lineWidth=Math.max(1,m*(1-(g-1)/(p-.95))),i.beginPath(),i.moveTo(v,y),i.lineTo(T,E),i.stroke(),s(f*3+g*13)<.4){let C=x+(s(f+g*9)-.5)*2.2;i.lineWidth*=.55,i.beginPath(),i.moveTo(T,E),i.lineTo(T+Math.cos(C)*o*.22,E+Math.sin(C)*o*.22),i.stroke()}v=T,y=E,g=_}}c(1.1),i.fillStyle="#f5fbfe",i.fill(),c(1.02),i.fillStyle="#cfeaf4",i.fill(),i.save(),c(.98),i.clip();let h=i.createLinearGradient(0,-o*1.15,0,o*.1);h.addColorStop(0,"#b9ecf5"),h.addColorStop(.45,"#4db9cd"),h.addColorStop(1,"#127a92"),i.fillStyle=h,i.fillRect(-t,-t,t*2,t*2),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let f=0;f<26;f++){let x=Math.PI+(f+s(f))/26*Math.PI,g=o*1.1;i.beginPath(),i.moveTo(Math.cos(x)*g,Math.sin(x)*g),i.lineTo(Math.cos(x)*g*.96,Math.sin(x)*g+o*.34),i.stroke()}c(.95,o*.24);let u=i.createRadialGradient(0,o*.35,0,0,o*.24,o*1.05);u.addColorStop(0,"#01161f"),u.addColorStop(.7,"#042a38"),u.addColorStop(1,"#0b4a5c"),i.fillStyle=u,i.fill(),i.lineWidth=7,i.strokeStyle="rgba(214,243,250,.75)",i.stroke(),i.lineWidth=2;for(let f=0;f<9;f++)i.strokeStyle=`rgba(150,215,230,${.12+.2*s(f+5)})`,i.beginPath(),i.ellipse((s(f)-.5)*o,o*(.05+s(f+20)*.7),o*(.1+s(f+2)*.22),o*.03,0,0,7),i.stroke();i.restore();let d=new Bn(e);return d.colorSpace=ze,d.anisotropy=8,Uf[n]=new Ae({map:d,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3})}var Em=[0,1,2].map(n=>{let t=new Di,e=5;for(let s=0;s<e;s++){let r=s/e*6.2832+n,o=.5*(.7+.5*Math.abs(Math.sin(s*3.7+n*2.1)));t[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o*.75)}return new na(t,{depth:.15,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(-Math.PI/2)});function kf(n,t=1,e=13){let i=new ee,s=new ne(new hn(5.2*n,5.2*n).rotateX(-Math.PI/2),Of(t));s.position.y=.014,s.renderOrder=1,i.add(s),i.slabs=[],i.bits=[];for(let r=0;r<e;r++){let o=(r+Math.random()*.7)/e*6.2832,a=.55+Math.random()*.75,c=new ne(Em[r%3],lh);c.castShadow=!0,Object.assign(c,{a:o,big:a,r:n*(1.1+Math.random()*.2),lean:.25+Math.random()*.55,late:Math.random()*.12}),c.rotation.order="YXZ",c.rotation.y=Math.PI/2-o,i.add(c),i.slabs.push(c)}for(let r=0;r<6;r++){let o=new ne(Em[r%3],lh);Object.assign(o,{a:r*1.9,r:n*(.35+Math.random()*.4),k:(.3+Math.random()*.35)*n}),o.scale.setScalar(o.k),i.add(o),i.bits.push(o)}return i.set=(r,o,a)=>{i.visible=r>.01,s.rotation.y=Math.PI/2-vt.az,s.scale.setScalar(Math.max(.01,r<1?r*(1.4-.4*r):1)),i.slabs.forEach(c=>{let l=Math.min(1,Math.max(0,(o-c.late)/.34)),h=Math.sin(l*Math.PI)*.7*c.big,u=c.big*n*.74*Math.min(1,l*3)*r;c.visible=u>.02,c.scale.set(u,u,u),c.position.set(Math.cos(c.a)*c.r*(.8+.2*l)*(.5+.5*r),.02+h,Math.sin(c.a)*c.r*(.8+.2*l)*(.5+.5*r)),c.rotation.x=-c.lean*(1+(1-l)*2.4)*r}),i.bits.forEach((c,l)=>{let h=c.a+a*.12*(l%2?1:-1),u=Math.max(.01,c.k*Math.min(1,Math.max(0,(o-.9)*2))*r);c.scale.setScalar(u),c.position.set(Math.cos(h)*c.r*r,-.05*n+.03*Math.sin(a*2.1+l*2),Math.sin(h)*c.r*r),c.rotation.set(.12*Math.sin(a*1.7+l),h*2,.12*Math.cos(a*1.4+l))})},i.set(0,0,0),i}function Xm(){let n=new ee,t=new Yt({color:"#8d99a6",roughness:.35,normalMap:$s,normalScale:new J(.25,.25)}),e=new Yt({color:"#0b0a0c",roughness:.12}),i=new Yt({color:"#e9edf0",roughness:.5}),s=new Ae({color:"#fff"}),r=(h,u,d,f,x,g=1,m=1,p=1,v=a)=>{let y=new ne(h,u);return y.position.set(d,f,x),y.scale.set(g,m,p),y.castShadow=!0,v.add(y),y},o=new St(1,28,22),a=new ee;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let h of[-1,1]){r(o,e,h*.2,.72,.36,.085,.1,.06),r(o,s,h*.2-.025,.76,.41,.026,.03,.02);for(let d=0;d<3;d++){let f=r(new jt(.006,.003,.34,5),i,h*.32,.5+d*.035,.43);f.rotation.z=Math.PI/2+h*(.18-d*.16)}let u=r(o,t,h*.55,.02,.12,.1,.3,.18);u.rotation.z=h*.9}let c=kf(.76,2,9),l=new ne(new Ps(Qc.sealR-.07,Qc.sealR,60).rotateX(-Math.PI/2),new Ae({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return l.position.y=.013,l.renderOrder=2,n.add(a,c,l),n.body=a,n.hole=c,n.warn=l,n.visible=!1,re.add(n),n}function qm(n){n&&!he&&(he=Xm()),he&&(ni>0&&!n||(he.visible=!!n,n&&(he.position.set(n[0],0,n[1]),he.at!==n[0]+","+n[1]&&(he.at=n[0]+","+n[1],he.t=0),he.soon=n[2]===0,he.warn.visible=!0,ni=0)))}function Ym(){if(!he)return;he.visible=!0,ni=2.6,he.warn.visible=!1;let{x:n,z:t}=he.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;on(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function Ra(){ni=0,he&&(he.visible=!1)}var $m=0,Zm={value:new L(0,0,0)},Nf=new ft,Sa=0,sh=!1;function Gf(n,t){$m=n,Zm.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),vh.geometry.setDrawRange(0,n===2?Wf:n===1?420:240)}function Ia(n,t){let e=Math.hypot(n,t)||1;return Kr*th(_n.shape,n/e,t/e)}var OE=[new ia([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new J(n,t)),40),new Me(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new jt(.17,.19,.05,28).translate(0,.435,0)],Yb=[new Yt({color:"#d8203c",roughness:.42}),new Yt({color:"#f3f3ef",roughness:.5}),new Yt({color:"#f3f3ef",roughness:.5})];function $b(n,t){for(let e=Df.length;e--;){let i=Df[e];i.t+=t;let s=i.t/.5;if(s>=1){re.remove(i),i.material.dispose(),Df.splice(e,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(Tm=Tm.filter(e=>(e.t+=t,e.t>e.life?(re.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),wm=wm.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return re.remove(e),_h(e.position.x,1.7,e.position.z,34,3.4,Wb),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),zb.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+e.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let u=0;u<14;u++){let d=Math.random()*6.283;on(e.position.x+Math.cos(d)*.45,.08,e.position.z+Math.sin(d)*.45,Math.cos(d)*2.4,.8+Math.random()*1.4,Math.sin(d)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+l*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-vt.az+e.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),he?.visible&&he.hole.set(ni>0?Math.min(1,ni*1.6):Math.min(1,.2+(he.t=(he.t||0)+t)*3),he.t||1,n),he?.visible){if(ni>0){ni-=t;let e=Math.min(1,(2.6-ni)*5)*Math.min(1,Math.max(0,ni)*2.2);he.body.position.y=-1.5+1.75*e,he.body.rotation.y=Math.sin(n*5)*.5,ni<=0&&(he.visible=!1)}else he.body.position.y=he.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),he.warn.material.opacity=he.soon?.55+.4*Math.sin(n*11):.3;he.body.rotation.y||=0}if(Sa+=(($m===2?1:0)-Sa)*Math.min(1,t*1.2),Sa>.02){let e=ke.position.length(),i=Xs==="night";Nf.set(i?"#31506b":Xs==="dusk"?"#cdbcc8":"#dfeaf1"),sh=!0,we.fog.color.copy(Nf),we.fog.near=e-Kr*.15+(1-Sa)*60,we.fog.far=e+Kr*.72+(1-Sa)*160,we.background=Nf}else sh&&(sh=!1,we.fog.near=1e5,we.fog.far=2e5,we.background=wa[Xs]?.t||we.background);kb.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var jr=1200,Zr=new Float32Array(jr*3).fill(-99),hh=new Float32Array(jr*2),Vf=[],Am=0;for(let n=0;n<jr;n++)Vf.push([0,0,0,0,1]);var qs=new ue;qs.setAttribute("position",new pe(Zr,3));qs.setAttribute("k",new pe(hh,2));var Jm=new Float32Array(jr*3).fill(1);qs.setAttribute("c",new pe(Jm,3));var Jr={value:600},Hf=new Pr(qs,new yn({transparent:!0,depthWrite:!1,uniforms:{s:Jr},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));Hf.frustumCulled=!1;Hf.renderOrder=5;we.add(Hf);var Zb=new ft(.93,.97,1);function on(n,t,e,i,s,r,o,a,c=vt.dust||Zb,l=7){let h=Am=(Am+1)%jr;Zr.set([n,t,e],h*3),Vf[h]=[i,s,r,a,a,l],c.toArray(Jm,h*3),hh[h*2]=o,hh[h*2+1]=.8}var di=()=>Math.random()-.5;var Cm=0,Km=-99;function Jb(n,t){Km=He.t.value,He.rip.value[Cm=(Cm+1)%4].set(n,t,He.t.value,0)}function Pa(n,t){Jb(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;on(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var Wf=1100,jm=new Float32Array(Wf*3);for(let n=0;n<Wf;n++)jm.set([di()*34,Math.random()*14,di()*34],n*3);var Xf=new ue;Xf.setAttribute("position",new pe(jm,3));var vh=new Pr(Xf,new yn({transparent:!0,depthWrite:!1,uniforms:{t:He.t,s:Jr,w:Zm},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));vh.frustumCulled=!1;Xf.setDrawRange(0,240);vh.renderOrder=6;we.add(vh);var zi={t:0,b:0,r:0},Rm=new L,Im=new L,vt={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},ce={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},Pn=0,fn=0,Aa=1,uh={fps:60,scale:1},Kb=devicePixelRatio||1,qf=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],Ca=qf.length-1,pi=1,Yf="auto",Hs=.016,Ws=0,fh=0,rh=0,Qm=0,oh=!1,jb=0;function dh(n){pi=Math.max(0,Math.min(Ca,n));let t=qf[pi];Aa=Math.min(Kb,t.pr),Vs.mirror=!!t.mir,Qe.shadow.mapSize.x!==t.sh&&(Qe.shadow.mapSize.set(t.sh,t.sh),Qe.shadow.map?.dispose(),Qe.shadow.map=null),uh.level=pi}function tg(n,t){Yf=n,oh=!1,Qm=rh=Ws=0,Hs=.016,fh=1,dh(n==="sharp"?0:n==="smooth"?Ca-1:t!==void 0?Math.max(Ys?1:0,t-1):Ys?1:0)}async function Qb(){if(Yf!=="auto")return;let n=Ge.getContext(),t=new Uint8Array(4),e=()=>{let i=performance.now();return Mh(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,t),performance.now()-i};for(;;){e();let i=[e(),e(),e(),e()].sort((r,o)=>r-o),s=i[1];if(uh.ms=s,s<10.5||pi===Ca)break;dh(s>60?Ca:pi+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}uh.onLevel?.(pi),Hs=.016,Ws=0,fh=0}function tS(n){if(!(Yf!=="auto"||n>.24||oh||!n)&&(Hs+=(n-Hs)*.08,!((fh+=n)<.8)&&(Ws=Hs>.0188?Ws+n:Math.max(0,Ws-n*2),!(Ws<.6)))){if(Ws=0,fh=-.4,rh&&Hs>rh*.93&&++Qm>1){dh(Ys?1:0),oh=!0;return}rh=Hs,pi<Ca?(dh(pi+1),uh.onLevel?.(pi)):oh=!0}}function eg(){let n=innerWidth,t=innerHeight;n===Pn&&t===fn&&Ge.getPixelRatio()===Aa||(Pn=n,fn=t,Ge.setPixelRatio(Aa),Ge.setSize(n,t,!1),ke.aspect=n/t)}var $r=new tn(60,1,.3,260);function eS(n){let[t,e,i,s]=n.r,r=fn-e-s;$r.position.set(...n.p),$r.lookAt(...n.l),$r.aspect=i/s,$r.updateProjectionMatrix();let o=Jr.value;Jr.value=s*Aa/(2*Math.tan($r.fov*Math.PI/360)),Ge.setScissorTest(!0),Ge.setScissor(t,r,i,s),Ge.setViewport(t,r,i,s),Ge.info.render.frame++,Ge.render(we,$r),Ge.setScissorTest(!1),Ge.setViewport(0,0,Pn,fn),Jr.value=o}function Mh(n,t){eg(),He.t.value=n;let e=Pn/fn,i=vt.mode==="lobby",s=vt.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=vt.mode==="replay"||vt.mode==="dress",c=vt.mode==="replay"?{p:.34,fov:e<1?58:40}:vt.mode==="dress"?{p:.16,fov:e<1?50:36}:vt.mode==="cards"?{p:e<1?.92:.8,fov:e<1?46:38}:s?{p:.315,fov:e<1?56:42}:vt.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};vt.intro=Math.min(1,vt.intro+t/2);let l=1-Math.exp(-t*(vt.mode==="replay"?7:2.6*Math.min(1,.3+vt.intro*1.6)));ce.p+=(c.p-ce.p)*l,ce.fov+=(c.fov-ce.fov)*l;for(let x in zi)zi[x]+=((vt.pad?vt.pad[x]:0)-zi[x])*Math.min(1,t*5);let h=Math.tan(ce.fov*Math.PI/360),u=Math.max(Kr,4.2)*(_n.shape==="square"?1.08:1.06)+.5,d=vt.mode==="cards"?Math.max(4.05/(h*e),4.6/h)*1.02:vt.mode==="replay"?e<1?8.5:7:vt.mode==="dress"?4.6:s?i?Math.max(5.7/(2*h*e)+4.1,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(u*Pn/(Pn-zi.r)/(h*e),u*Math.sin(ce.p)*(vt.pad?1.2*fn/Math.max(120,fn-zi.t-zi.b):1.42)/h)+u*.1;ce.d+=(d-ce.d)*l;let f=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):vt.az;{let x=((f-ce.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;ce.az+=x*l}ce.ty+=((vt.mode==="dress"?e<1?.75-(vt.dressUp||.5)*2.35:.6:a?.4:s?i?e<1?-1.15-(vt.lift||0)*.0062-Math.max(0,780-innerHeight)*.0062:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-ce.ty)*l,ce.tx+=((a&&vt.focus?vt.focus[0]:0)-ce.tx)*l,ce.tz+=((a&&vt.focus?vt.focus[1]:0)-ce.tz)*l,vt.shake*=Math.exp(-t*7),ke.fov=ce.fov,vt.mode==="race"?ke.view?.enabled&&ke.clearViewOffset():s&&r?ke.setViewOffset(Pn,fn,Pn*.2,0,Pn,fn):vt.mode==="cards"?ke.setViewOffset(Pn,fn,0,fn*(e<1?.075:.1),Pn,fn):vt.pad?ke.setViewOffset(Pn,fn,zi.r/2,(zi.b-zi.t)/2,Pn,fn):ke.view?.enabled&&ke.clearViewOffset(),ke.position.set(ce.tx+Math.cos(ce.az)*Math.cos(ce.p)*ce.d+di()*vt.shake,Math.sin(ce.p)*ce.d+di()*vt.shake,ce.tz+Math.sin(ce.az)*Math.cos(ce.p)*ce.d);{let x=vt.track;x?(ke.position.lerp(Rm.set(...x.p),x.w),Im.set(ce.tx,ce.ty,ce.tz).lerp(Rm.set(...x.l),x.w),ke.lookAt(Im),ke.fov=vt.mode==="race"?vt.fovR||60:x.fov?ce.fov+(x.fov-ce.fov)*x.w:ce.fov+9*x.w,x.roll&&ke.rotateZ(x.roll*x.w)):ke.lookAt(ce.tx,ce.ty,ce.tz)}if(ke.updateProjectionMatrix(),Ta&&(re.position.set(0,vt.tilt?.[2]||0,0),re.rotation.set(vt.tilt?.[0]||0,0,vt.tilt?.[1]||0),vt.sunAt)){let[x,g,m]=vt.sunAt;Qe.target.position.set(x,g,m),Qe.position.set(...Pm[Xs].sun).normalize().multiplyScalar(36).add(Qe.target.position)}Jr.value=fn*Aa/(2*(Ta?Math.tan(ke.fov*Math.PI/360):h));for(let x=0;x<jr;x++){let g=Vf[x];if(g[3]<=0)continue;let m=t*(vt.slow??1);g[3]-=m,g[1]-=(g[5]||7)*m;let p=x*3;Zr[p]+=g[0]*m,Zr[p+1]+=g[1]*m,Zr[p+2]+=g[2]*m,hh[x*2+1]=Math.max(0,g[3]/g[4])*.85,g[3]<=0&&(Zr[p+1]=-99)}qs.attributes.position.needsUpdate=qs.attributes.k.needsUpdate=qs.attributes.c.needsUpdate=!0,Bf=Bf.filter(x=>{x.t+=t;let g=Math.max(0,x.t);if(g>3.4)return Fm(x.g),!1;let m=g*x.s;return x.g.position.set(x.dx*m*.9,-.02*g-Math.max(0,g-.5)**2*.22,x.dz*m*.9),x.g.rotation.set(x.rx*.12*g,0,x.rz*.12*g),!0});for(let x=0;x<2;x++)vt.dv+=(-vt.dip*70-vt.dv*7)*t/2,vt.dip+=vt.dv*t/2;Ta||(re.position.y=Math.sin(n*.7)*.022+Math.max(-.16,vt.dip)),Ta||re.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),Ff&&++Cb%3===0&&(ph.needsUpdate=!0,Ff=!1),$b(n,t),Ub&&(Om.opacity=.42+.16*Math.sin(n*3)),He.on.value=n-Km<4?1:0,Vs.near=s||a,Pf(),Ge.shadowMap.needsUpdate=++jb%qf[pi].ev===0,Ge.info.render.frame++,Ge.render(we,ke),vt.pip&&eS(vt.pip),tS(t)}var zE=new ha,kE=new Nn(new L(0,1,0),0),GE=new L;Lm.addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),400)});var Ta=null,VE=new ft;async function ng(n=[],t=()=>{}){let e=()=>new Promise(a=>setTimeout(a,12));await gh;let i=0;for(let a of jc)Ge.initTexture(a),t(++i/jc.length*.5),await e();let s=new ee,r=new en(.01,.01,.01);s.position.y=-30;for(let a of[Vb,Hb,qb,new Ae({transparent:!0,depthWrite:!1,toneMapped:!1,side:Pe}),zm,Om,lh,Of(1),Of(2),...Yb,...n]){let c=new ne(r,a),l=new os(r,a,1);c.castShadow=l.castShadow=!a.transparent,s.add(c,l)}s.add(new rs(Gb),new rs(new Li({map:Gm,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new ne(r,new Ae({side:Pe,transparent:!0,depthWrite:!1,toneMapped:!1})),new ne(r,new Ae({transparent:!0,depthWrite:!1,toneMapped:!1}))),we.add(s),nS(),he.visible=!0;let o=vt.mode;eg();for(let a of["aim",o])vt.mode=a,Vs.near=a!=="aim",Pf();t(.55);try{await Promise.race([Ge.compileAsync(we,ke),new Promise(a=>setTimeout(a,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])vt.mode=a,Mh(performance.now()/1e3,0),t(a==="aim"?.9:1),await e();we.remove(s),he.visible=!1,vt.mode=o,vt.shake=0,await Qb()}function nS(){he||(he=Xm()),he.visible=!1}var La=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,iS=(n,t,e)=>n+(t-n)*e,og=n=>Math.min(1,Math.max(0,n)),vn=(n,t,e)=>(e=og((e-n)/(t-n)),e*e*(3-2*e));function Qr(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=v=>n[Math.min(n.length-1,Math.max(0,v))],[s,r]=i(e),[o,a]=i(e+1),[c,l]=i(e-1),[h,u]=i(e+2),d=o-s,f=og((t-s)/d),x=e?(a-l)/(o-c)*d:a-r,g=e<n.length-2?(u-r)/(h-s)*d:a-r,m=f*f,p=m*f;return r*(2*p-3*m+1)+x*(p-2*m+f)+a*(3*m-2*p)+g*(p-m)}var Kf=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],jf=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],fs=1.42,ki=.735;function bh(n,t,e,i){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let u=iS(n,t,l/e),d=h/i*2*Math.PI-Math.PI,f=Math.cos(d),x=Math.sin(d),g=Math.max(.002,Qr(Kf,u)),m=1+.1*vn(.03,.22,u)*(1-vn(.45,.68,u))*Math.max(0,f),p=1-.07*vn(.1,.4,u)*(1-vn(.6,.75,u))*Math.max(0,-f),v=u>.8?1.07:1,y=1+.025*vn(.35,.55,u)*(1-vn(.6,.7,u))*Math.pow(Math.max(0,f),8);s.push(x*g*(u>.78?.92:1.02),u*fs,Qr(jf,u)+f*g*m*p*v*y*.97),r.push(h/i,u)}for(let l=0;l<e;l++)for(let h=0;h<i;h++){let u=l*(i+1)+h,d=u+i+1;o.push(u,u+1,d,d,u+1,d+1)}let a=new ue;a.setAttribute("position",new zt(s,3)),a.setAttribute("uv",new zt(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=e;l++){let h=l*(i+1),u=h+i,d=c.getX(h)+c.getX(u),f=c.getY(h)+c.getY(u),x=c.getZ(h)+c.getZ(u),g=Math.hypot(d,f,x)||1;c.setXYZ(h,d/g,f/g,x/g),c.setXYZ(u,d/g,f/g,x/g)}return a}function Le(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new ft;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new pe(i,3)),n}var Qf=new ft("#141920"),sS=new ft("#2b353f"),rS=new ft("#e9ebe8");function ig(n,t=18,e=24){let i=new St(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),u=s.getZ(c),d=(1-h)/2,f=.118*(1-.28*d)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*d-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*u)*(1-.45*d)+n*.05*Math.sin(d*2.7),-d*.7+.06,u*f-.13*d*d+.02*Math.sin(d*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return Le(i,(c,l,h,u)=>{let d=o[a++];c.copy(d>-.12?Qf:rS),d<=-.12?c.lerp(Qf,vn(.52,.66,-h)*.8+vn(.055,.1,Math.abs(u+.13*h*h))*.6):c.lerp(sS,vn(.02,.1,u))})}function oS(){let n=new ft("#120d0c"),t=[],e=(i,s,r,o,a,c)=>{let l=new ft(a),h=new St(1,20,16),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=Math.max(0,u.getZ(d)),x=1-.62*f*f;u.setXYZ(d,u.getX(d)*i*x,u.getY(d)*i*c*x-r*f*f*f,u.getZ(d)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),Le(h,(d,f,x,g)=>d.copy(l).lerp(n,vn(.25,.8,(g-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var td=1.232,Gi=.74;function $f(n,t=1){let e=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*Gi),c.translate(i*Math.sin(Gi)*.186,0,.03+Math.cos(Gi)*.186),e.push(c)};if(n==="happy"){let c=new Me(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(Le(c,l=>l.set("#eef2f4")));continue}let r=new Me(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(Le(r,c=>c.set("#f3f5f4")));let o=new St(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(Le(o,(c,l,h)=>{let u=Math.hypot(l,h);c.set("#4b2a18").lerp(new ft("#050405"),1-vn(.0165,.0195,u)).lerp(new ft("#0a0708"),vn(.026,.031,u))}));let a=new St(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(Le(a,c=>c.set("#ffffff")))}return je(e)}var ag=(n,t,e=0,i=0)=>(n.rotateY(t*Gi),n.translate(t*Math.sin(Gi)*(.186+i),e,.03+Math.cos(Gi)*(.186+i)),n),aS=n=>Le(new Jn(.0125,.062,4,10).rotateZ(Math.PI/2),t=>t.set("#f3f5f4"));function lS(){let n=[];for(let t of[-1,1])for(let e of[-1,1])n.push(Le(ag(new Jn(.0105,.062,4,8).rotateZ(e*Math.PI/4),t,0,.012),i=>i.set("#f6f8f8")));return je(n)}function cS(){let n=new St(.05,20,14).scale(.86,1,.5),t=new St(.03,14,10).scale(1,.55,.5).translate(0,-.022,.014);return je([Le(n,e=>e.set("#3a0d10")),Le(t,e=>e.set("#e2606a"))])}var Da="#f3ecd9",Ua=(n,t,e,i,s,r=0,o=0)=>{let a=[new Jn(n,t,4,10)];for(let c of[-1,1])for(let l of[-1,1])a.push(new St(n*1.35,10,8).translate(l*n*.8,c*(t/2+n*.4),0));return Le(je(a.map(c=>c.index?c.toNonIndexed():c)).rotateX(r).rotateZ(o).translate(e,i,s),c=>c.set(Da))};function hS(){let n=[];for(let t=0;t<7;t++)n.push(Le(new St(.05,12,8).scale(1.1,.62,1).translate(0,.28+t*.1,-.1+.06*Math.sin(t*.5)).toNonIndexed(),e=>e.set(Da)));for(let t=0;t<5;t++){let e=[.17,.23,.25,.23,.17][t];n.push(Le(new Me(e,.022,8,26,Math.PI*1.72).rotateZ(Math.PI*1.64).rotateX(Math.PI/2).scale(1,1,.82).translate(0,.42+t*.095,.07).toNonIndexed(),i=>i.set(Da)))}n.push(Le(new Me(.13,.038,10,22).rotateX(1.25).translate(0,.25,-.03).toNonIndexed(),t=>t.set(Da)));for(let t of[-1,1])n.push(Ua(.026,.15,t*.14,.13,.05,.2,t*.12),Ua(.024,.2,t*.15,.025,.12,Math.PI/2));return je(n)}function uS(){let n=new St(.185,28,22),t=n.attributes.position;for(let i=0;i<t.count;i++)t.getY(i)<-.05&&t.setX(i,t.getX(i)*.82);n.computeVertexNormals();let e=[Le(n.translate(0,.16,.02).toNonIndexed(),i=>i.set(Da))];for(let i of[-1,1])e.push(Le(ag(new St(.062,18,14).scale(1,1.06,.4),i,td-ki*fs,-.004).toNonIndexed(),s=>s.set("#1a1412")));for(let[i,s,r]of[[.04,.165,.17],[.032,.125,.13]])e.push(Le(new Ke(i,r,14).rotateX(Math.PI/2).translate(0,s,.25).toNonIndexed(),o=>o.set("#d8c9a4")));return je(e)}function fS(){return je([Ua(.024,.2,0,-.12,0),Ua(.021,.18,0,-.37,-.02,.15),...[-1,0,1].map(n=>Ua(.013,.09,n*.032,-.55,-.05,.25,n*.25))])}function dS(){let n=je(oS());return n.translate(0,-ki*fs,0),n}function pS(n,t){if(!n||n==="none")return null;let e=[],i=(g,m,p=0,v=0,y=.03)=>{g.translate(p,v,y),e.push(Le(g,typeof m=="function"?m:_=>_.set(m)))},s=new ft(hs[t]),r=new ft("#f4f1ea"),o=(g,m)=>s.clone().lerp(new ft(g),m),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",u=(g,m,p)=>{let v=new St(g,32,18,0,Math.PI*2,0,Math.PI/2);return v.scale(1,m,1),v.translate(0,p,0),v},d=(g,m)=>new Me(g,m,12,40).rotateX(Math.PI/2),f=g=>{let m=new St(g,22,16),p=m.attributes.position;for(let v=0;v<p.count;v++){let y=p.getX(v)/g,_=p.getY(v)/g,T=p.getZ(v)/g,E=1+.13*Math.sin(y*11+1)*Math.sin(_*12)*Math.sin(T*10+2)+.07*Math.sin(y*23+T*19);p.setXYZ(v,y*g*E,_*g*E,T*g*E)}return m.computeVertexNormals(),m};if(n==="beanie"&&(i(u(.196,.98,.235),(g,m,p)=>g.copy(Math.sin(p*62)>.55?r:s)),i(d(.19,.031).scale(1,1.45,1),a,0,.24),i(f(.052),r,0,.458)),n==="santa"){let g=new Ke(.185,.36,30,14),m=g.attributes.position;for(let p=0;p<m.count;p++){let v=(m.getY(p)+.18)/.36,y=1+.05*Math.sin(v*16)*(1-v);m.setX(p,m.getX(p)*y+.2*v*v),m.setZ(p,m.getZ(p)*y),m.setY(p,m.getY(p)-.1*v*v*v)}g.computeVertexNormals(),i(g,s,0,.43),i(d(.186,.042),r,0,.255),i(f(.052),r,.205,.515)}if(n==="bow"){for(let g of[-1,1]){let m=new St(.085,20,14),p=m.attributes.position;for(let v=0;v<p.count;v++){let y=Math.abs(p.getX(v))/.085,_=g*p.getX(v)<0?1-.55*y:1;p.setY(v,p.getY(v)*.8*_),p.setZ(v,p.getZ(v)*.42*_)}m.computeVertexNormals(),m.rotateZ(g*.32),i(m,(v,y,_)=>v.copy(s).lerp(a,.5*Math.max(0,Math.sin(_*160))**6),g*.083,.378,.07)}i(new St(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new Ke(.115,.33,30,24),(g,m,p)=>g.copy(Math.sin(p*52)>.1?s:r),0,.485),i(f(.04),r,0,.652)),n==="prop"&&(i(u(.194,.8,.245),(g,m,p,v)=>g.copy(Math.floor((Math.atan2(v-.03,m)/Math.PI+1)*3+.001)%2?s:r)),i(new jt(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new jt(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new Me(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let g of[-1,1]){let m=new jt(.07,.064,.05,26);m.rotateZ(Math.PI/2*-g),i(m,s,g*.205,.19);let p=new Me(.052,.017,10,26).rotateY(Math.PI/2);i(p,"#17191e",g*.185,.19)}}if(n==="top"&&(i(new jt(.225,.225,.016,40),c,0,.3),i(new Me(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new jt(.152,.134,.25,40),c,0,.43),i(new jt(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(u(.198,.85,.24),o("#8f979f",.35)),i(d(.195,.021),h,0,.245);let g=new Me(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(g,h,0,.24);for(let m of[-1,1]){let p=new Ke(.045,.22,16,10),v=p.attributes.position;for(let y=0;y<v.count;y++){let _=(v.getY(y)+.11)/.22;v.setX(y,v.getX(y)+m*-.09*_*_)}p.computeVertexNormals(),p.rotateZ(-m*.85),i(p,"#e6d8b8",m*.24,.345)}}if(n==="crown"){i(new jt(.155,.145,.07,36,1),h,0,.345),i(u(.142,.55,.355),s);for(let g=0;g<6;g++){let m=g/6*6.283;i(new Ke(.042,.11,10),h,Math.cos(m)*.137,.42,.03+Math.sin(m)*.137),i(new St(.019,12,10),l,Math.cos(m)*.137,.482,.03+Math.sin(m)*.137)}}if(n==="chef"){i(new jt(.185,.19,.15,36),(g,m,p)=>g.copy(p<.285?s:r),0,.3);for(let g=0;g<7;g++){let m=g/7*6.283;i(new St(.105,18,14),r,Math.cos(m)*.125,.44+.015*Math.sin(g*2),.03+Math.sin(m)*.125)}i(new St(.15,20,16),r,0,.48)}if(n==="cowboy"){let g=new jt(.33,.33,.016,44,1),m=g.attributes.position;for(let _=0;_<m.count;_++){let T=m.getX(_)/.33;m.setY(_,m.getY(_)+.13*T*T*T*T+.03*Math.abs(T)),m.setX(_,m.getX(_)*.92)}g.computeVertexNormals();let p=o("#6b4323",.62);i(g,p,0,.27);let v=new jt(.13,.175,.2,36,6),y=v.attributes.position;for(let _=0;_<y.count;_++){let T=(y.getY(_)+.1)/.2;y.setY(_,y.getY(_)-.05*T*Math.exp(-((y.getX(_)/.05)**2))),y.setX(_,y.getX(_)*(1-.12*T))}v.computeVertexNormals(),i(v,p,0,.37),i(new jt(.168,.176,.04,36,1,!0),s,0,.3),i(new St(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let g=new jt(.3,.3,.018,48,1),m=g.attributes.position;for(let p=0;p<m.count;p++){let v=Math.atan2(m.getZ(p),m.getX(p)),y=Math.hypot(m.getX(p),m.getZ(p))/.3;m.setY(p,m.getY(p)+y*y*(.075+.085*Math.cos(3*v-Math.PI/2+Math.PI)))}g.computeVertexNormals(),i(g,(p,v,y,_)=>p.copy(Math.hypot(v,_-.03)>.275?s:c),0,.27),i(u(.18,.85,.27),c),i(new St(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let p of[-1,1])i(new St(.0115,8,8),"#0a0a0c",p*.017,.35,.219),i(new jt(.009,.009,.13,6).rotateZ(p*.95),r,0,.305,.205)}if(n==="wizard"){let g=new Ke(.17,.5,34,18),m=g.attributes.position;for(let v=0;v<m.count;v++){let y=(m.getY(v)+.25)/.5;m.setX(v,m.getX(v)*(1+.05*Math.sin(y*24))-.13*y*y*y),m.setZ(v,m.getZ(v)*(1+.05*Math.sin(y*24))-.05*y*y)}g.computeVertexNormals();let p=o("#0b0a26",.5);i(g,p,0,.5),i(new jt(.3,.31,.016,44),p,0,.262),i(new jt(.163,.172,.045,34,1,!0),h,0,.292);for(let v=0;v<9;v++){let y=v*2.4,_=.36+v*.032,T=.172*(1-(_-.25)/.5)+.006;i(new sa(.017),"#ffe27a",Math.cos(y)*T-.13*((_-.25)/.5)**3,_,.03+Math.sin(y)*T)}}if(n==="shark"){let g=o("#5d7384",.55),m=new St(.235,36,24,0,Math.PI*2,0,Math.PI*.56),p=m.attributes.position;for(let y=0;y<p.count;y++){let _=p.getZ(y)/.235;p.setZ(y,p.getZ(y)*(_>0?1.28:1.1)),p.setY(y,p.getY(y)*(.98-.2*Math.max(0,_)))}m.computeVertexNormals(),i(m,g,0,.235);let v=new Ke(.085,.2,4).scale(.25,1,1);v.rotateX(-.45),i(v,g,0,.52,-.05);for(let y of[-1,1])i(new St(.03,14,10),r,y*.165,.345,.15),i(new St(.016,10,8),"#0a0a0c",y*.181,.35,.17);for(let y=0;y<15;y++){let _=-.35+y/14*3.84;i(new Ke(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(_)*.218,.178,.03+Math.sin(_)*(Math.sin(_)>0?.285:.24))}}if(n==="halo"&&(i(new Me(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new Me(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),l,0,.572)),n==="duck"){let g="#ffd02e";i(new St(.125,26,18).scale(1,.78,1.2),g,0,.4,.02);let m=new Ke(.05,.11,14).rotateX(-.9);i(m,g,0,.46,-.13),i(new St(.083,24,18),g,0,.545,.1),i(new St(.034,16,10).scale(1.15,.45,1.3),"#ff7a1c",0,.532,.19);for(let p of[-1,1])i(new St(.0145,10,8),"#0a0a0c",p*.04,.568,.166),i(new St(.055,16,12).scale(.35,.7,1.15),"#f2b90f",p*.118,.415,0);i(d(.128,.02),s,0,.345,.02)}if(n==="cone"&&(i(new ei(.4,.035,.4,3,.015),"#ff6a13",0,.3),i(new jt(.035,.145,.42,34,21),(g,m,p)=>g.copy(p>.4&&p<.47||p>.54&&p<.6?r:new ft("#ff6a13")),0,.52)),n==="cake"){i(new jt(.175,.175,.13,40,6),(g,m,p)=>g.copy(p>.335&&p<.36?r:s),0,.345),i(new jt(.18,.18,.02,40),r,0,.415),i(new jt(.112,.112,.095,34,4),o("#ffffff",.55),0,.47);for(let g=0;g<10;g++)i(new St(.02,12,8),r,Math.cos(g*.628)*.17,.405-g%2*.022,.03+Math.sin(g*.628)*.17);for(let g=0;g<5;g++){let m=Math.cos(g*1.257)*.07,p=.03+Math.sin(g*1.257)*.07;i(new jt(.009,.009,.085,8),g%2?"#58c7ff":"#ff6fa5",m,.56,p),i(new St(.015,10,8).scale(.8,1.5,.8),"#ffc53a",m,.62,p)}}if(n==="cactus"){let g=(p,v)=>{let y=p.attributes.position;for(let _=0;_<y.count;_++){let T=Math.atan2(y.getZ(_),y.getX(_)),E=1+.1*Math.cos(T*9);y.setX(_,y.getX(_)*E),y.setZ(_,y.getZ(_)*E)}return p.computeVertexNormals(),p},m="#2f8f4a";i(new jt(.15,.115,.12,30),s,0,.345),i(d(.15,.018),l,0,.405),i(g(new Jn(.075,.2,8,36)),m,0,.53);for(let p of[-1,1])i(new Jn(.032,.07,6,16).rotateZ(1.571),m,p*.1,.5+p*.035),i(new Jn(.034,.08,6,16),m,p*.145,.555+p*.035);for(let p=0;p<5;p++)i(new St(.024,10,8),"#ff7ab8",Math.cos(p*1.257)*.027,.71,.03+Math.sin(p*1.257)*.027);i(new St(.018,10,8),"#ffd83d",0,.722)}if(n==="ufo"){i(new St(.21,40,16).scale(1,.24,1),"#aab4bd",0,.56),i(new St(.1,28,18).scale(1,.95,1),l,0,.6),i(new jt(.075,.12,.04,30),s,0,.51);for(let g=0;g<8;g++)i(new St(.021,12,8),g%2?"#fff27a":s,Math.cos(g*.785)*.188,.562,.03+Math.sin(g*.785)*.188);i(new jt(.006,.006,.09,6),"#5d666e",0,.72),i(new St(.018,12,8),"#ff4d4d",0,.77)}let x=lg(e);return n!=="phones"&&(x.translate(0,-.24,0),x.rotateX(-.13),x.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),x}var lg=n=>je(n.some(t=>!t.index)?n.map(t=>t.index?t.toNonIndexed():t):n);function mS(n,t){if(!n||n==="none")return null;let e=[],i=(l,h,u=0,d=0,f=0)=>{l.translate(u,d,f),e.push(Le(l,typeof h=="function"?h:x=>x.set(h)))},s=new ft(hs[t]),r=new ft("#f6f4ee"),o=(l,h)=>s.clone().lerp(new ft(l),h),a=o("#05070c",.5),c=(l,h,u,...d)=>new jt(l,h,u,26,...d);if(n==="shades"){for(let h of[-1,1]){let u=new Me(.06,.0125,10,30),d=new St(.06,22,14).scale(1,1,.3);for(let x of[u,d])x.scale(1.12,.95,1),x.rotateY(h*.68),x.translate(h*.127,.19,.188);i(u,s),i(d,"#07080b");let f=new en(.012,.016,.2);f.rotateY(h*.12),i(f,s,h*.2,.2,.06)}let l=new Me(.062,.011,8,16,Math.PI);i(l,s,0,.185,.232)}if(n==="pack"){let l=new ei(.4,.46,.22,4,.08);i(l,s,0,.62,-.43),i(new ei(.3,.2,.1,3,.04),a,0,.52,-.56),i(new ei(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new St(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let u=new Me(.24,.024,8,26,Math.PI*1.1);u.rotateY(Math.PI/2),u.rotateX(-.1),i(u,a,h*.2,.73,-.14)}}if(n==="cape"){let u=new hn(1,1,26,16),d=u.attributes.position;for(let f=0;f<d.count;f++){let x=d.getX(f)*2,g=.5-d.getY(f),m=.97-g*.88,p=x*(1.12+.25*g),v=.235+.3*Math.pow(g,.55)+.035*Math.sin(x*13)*g;d.setXYZ(f,Math.sin(p)*v,m,-Math.cos(p)*v*1.02-.01)}u.computeVertexNormals(),i(u,(f,x,g)=>f.copy(s).lerp(r,g<.14?.8:0)),i(new Me(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let l=new St(.42,84,60),h=l.attributes.position;for(let u=0;u<h.count;u++){let d=h.getZ(u);h.setXYZ(u,h.getX(u)*.93,h.getY(u)*1.02,d>0?d*.1:d*.72)}l.computeVertexNormals(),i(l,(u,d,f,x)=>{let g=Math.atan2(f-.56,d),m=Math.hypot(d,f-.56),p=m<.17?Math.abs(m-.16)<.012:Math.abs(Math.sin(g*3))<.07||Math.abs(m-.33)<.014;u.copy(p?a:s).lerp(r,p?0:.12*(m<.16?1:0))},0,.56,-.24),i(new Me(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let l of[-1,1])i(c(.1,.1,.4),s,l*.125,.62,-.44),i(new St(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,l*.125,.82,-.44),i(c(.06,.1,.09),"#4b5058",l*.125,.375,-.44),i(c(.103,.103,.035),r,l*.125,.52,-.44);i(new ei(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new St(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="tube"&&i(new Me(.47,.105,18,60).rotateX(Math.PI/2),(l,h,u,d)=>l.copy(Math.floor((Math.atan2(d,h)/Math.PI+1)*4%8)%2?r:s),0,.42,0),n==="guitar"){let l=h=>h.rotateZ(-.62).translate(0,.62,-.42);for(let[h,u,d]of[[.165,0,-.17],[.125,0,.03]])i(l(new jt(h,h,.09,36).rotateX(Math.PI/2).translate(u,d,0)),s);i(l(new jt(.05,.05,.1,26).rotateX(Math.PI/2).translate(0,-.03,-.002)),"#0d0f13"),i(l(new en(.12,.025,.115).translate(0,-.21,0)),"#3a2413"),i(l(new en(.046,.46,.05).translate(0,.34,0)),"#4a2d17"),i(l(new ei(.09,.13,.05,2,.015).translate(0,.62,0)),a);for(let h of[-1,1])for(let u=0;u<3;u++)i(l(new St(.014,8,6).translate(h*.056,.58+u*.04,0)),"#d9b24a")}if(n==="fish"){let l=f=>f.rotateZ(.95).translate(0,.62,-.4),h=o("#9fc3d6",.35),u=new St(1,34,22).scale(.15,.4,.1),d=r;i(l(u),(f,x,g,m)=>f.copy(h).lerp(d,Math.sin(x*60)*Math.sin(g*60)>.35?.35:0));for(let f of[-1,1])i(l(new Ke(.085,.2,16).scale(1,1,.3).rotateZ(Math.PI+f*.5).translate(f*.06,-.46,0)),a);i(l(new Ke(.07,.2,14).scale(1,1,.25).rotateZ(-1.2).translate(.16,.02,0)),a);for(let f of[-1,1])i(l(new St(.032,14,10).translate(-.045,.25,f*.075)),r),i(l(new St(.018,10,8).translate(-.045,.25,f*.099)),"#0a0a0c")}if(n==="wings")for(let l of[-1,1])for(let h=0;h<2;h++)for(let u=0;u<7;u++){let d=(h?.34:.56)*(1-u*.075),f=new St(1,12,10).scale(.055,d/2,.016);f.translate(0,-d/2,0),f.rotateZ(l*(2.15-u*.235)),i(f,(x,g,m)=>x.copy(r).lerp(s,h?.55:.12),l*(.09+u*.012),.86-u*.012,-.37-h*.022)}return lg(e)}var gS=n=>{let t=new St(1,14,8);return t.scale(.17,.008,.03),Le(t,e=>e.set(hs[n]).lerp(new ft("#fff"),.25))};function xS(n){let t=new Me(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new ft(n),i=new ft("#fffaf0");return Le(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function yS(){let n=new Di;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new ra(n)}function _S(){let n=[];for(let e of[-1,1]){let i=new St(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(Le(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new Jn(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(Le(o,(c,l,h,u)=>c.set("#c0907f").lerp(new ft("#5a3f39"),vn(.03,0,h)*.6)));let a=new Ke(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(Le(a,c=>c.set("#1b1615")))}}let t=new Ke(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(Le(t,e=>e.copy(Qf))),je(n.map(e=>(e.index,e)))}function cg(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,u=s/128,d=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,u*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(u*2))%2:n==="zig"?(u*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+u*2)%1<.45:n==="race"?Math.abs(u*2%1-.5)<.2:0;e[l]=e[l+1]=e[l+2]=Math.min(255,c),e[l+3]=d?0:255}let i=new Rs(e,128,128);return i.wrapS=i.wrapT=is,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=hi,i.magFilter=cn,i.anisotropy=4,i.needsUpdate=!0,i}function sg(n=1){let t=new Me(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,c)=>{let l=new en(.125,r,.032,4,8,1),h=l.attributes.position;for(let u=0;u<h.count;u++){let d=.5-h.getY(u)/r,f=(1.02-d*r)/fs,x=Qr(Kf,f);h.setZ(u,h.getZ(u)+Qr(jf,f)+x*.97*(1+.1*(1-vn(.45,.68,f)))*Math.cos(Math.min(1,o/x))+.034+.008*Math.sin(d*9+o*20)),h.setX(u,h.getX(u)*(1+.12*d))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),e.push(l),n===1)for(let u=0;u<6;u++){let d=new jt(.007,.009,.07,5),f=(1-r)/fs;d.translate((u-2.5)*.023,-r/2-.03,Qr(jf,f)+Qr(Kf,f)*1.04+.04),d.rotateZ(a),d.translate(o,1.02-r/2,c),e.push(d)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=je(e);return s.computeVertexNormals(),s}var us;function Zf(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function Na(){if(us)return us;let n=ti("skin_c",1),t=ti("skin_n"),e=s=>(s.translate(0,-ki*fs,0),s),i=ti("ice_n");us={body:{hi:bh(0,ki+.035,44,44),lo:bh(0,ki+.035,20,22)},head:{hi:e(bh(ki-.035,1,28,38)),lo:e(bh(ki-.035,1,15,22))},hg:dS(),feet:_S(),fl:[-1,1].map(s=>({hi:ig(s),lo:ig(s,8,10)})),scarf:{hi:sg(),lo:sg(.55)},eye:{hi:$f(),lo:$f("",.5)},happy:$f("happy"),prop:{},star:yS(),rings:{},hats:{},gear:{},pats:{},sheet:new Yt({vertexColors:!0,roughness:.75,side:Pe}),mstar:new Ae({color:"#ffd83d",side:Pe,toneMapped:!1}),ring:new Yt({vertexColors:!0,roughness:.28}),cloth:new Yt({vertexColors:!0,roughness:.55}),wool:Zf(new Yt({vertexColors:!0,roughness:1,bumpMap:cg("solid"),bumpScale:2.6}),".7"),ball:new Kn(.36,4),skin:Zf(new Yt({map:n,normalMap:t,normalScale:new J(.55,.55),roughness:.6}),"1.1"),wing:Zf(new Yt({vertexColors:!0,normalMap:t,normalScale:new J(.45,.45),roughness:.55,side:Pe}),".8"),gloss:new Yt({vertexColors:!0,roughness:.16}),foot:new Yt({vertexColors:!0,roughness:.5}),ghost:new Yt({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),coal:new Yt({color:"#161413",roughness:1,normalMap:i,normalScale:new J(1.4,1.4)}),stone:new Yt({color:"#8d949b",normalMap:i,normalScale:new J(2.2,2.2),roughness:.92}),mw:new Yt({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new J(1.2,1.2)})};{let s=us.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}us.ball.computeVertexNormals()}return us}function hg(n,t){let e=Na(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=cg(t),r=new Yt({color:hs[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}function vS(n){let t=Na(),e=t.coats||={};if(e[n])return e[n];let i=new ft(hs[n]),s=i.r*.3+i.g*.59+i.b*.11,r=(o,a)=>{let c=o.clone();return c.onBeforeCompile=l=>{l.uniforms.uTint={value:i},l.uniforms.uRim={value:a},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint; uniform float uRim;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`).replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>"coat",c};return e[n]={skin:r(t.skin,.8),wing:r(t.wing,.6),foot:r(t.foot,0)}}var MS=.05,bS=1.2;function SS(n,t){let e=Na(),i=t.f===0?vS(n):e,s=new ee,r=new ee,o=new ee,a=new ee;s.add(r),r.add(o,a),o.scale.set(1.02,.9,1.02),a.position.y=.925,a.scale.setScalar(bS);let c=[],l=(b,M,P=o,N={})=>{let z=ba(b,M,{receive:!0,...N});return z.base=M,P.add(z),c.push(z),z},h={cast:!0,mirror:!0};l(e.body,i.skin,o,h),l(e.feet,e.foot).scale.set(1.12,1.3,1.12),l(e.scarf,hg(n,t.p||"solid"),o,{mirror:!0}).scale.set(1.12,1,1.12),l(e.head,i.skin,a,h),l(e.hg,e.gloss,a,{mirror:!0});let u=l(e.eye,e.gloss,a,{mirror:!0}),d=l(e.happy,e.gloss,a);u.position.y=d.position.y=td-ki*fs,d.visible=!1;let f=[l(e.fl[0],i.wing,o,{cast:!0}),l(e.fl[1],i.wing,o,{cast:!0})];f[0].position.set(-.335,.9,0),f[1].position.set(.335,.9,0),f.forEach(b=>b.scale.set(1.1,.92,1.1));let x=t.h&&t.h!=="none"?e.hats[t.h+n]||=pS(t.h,n):null,g=null;x&&l(x,["beanie","santa"].includes(t.h)?e.wool:e.cloth,a,h);let m=t.x&&t.x!=="none"?e.gear[t.x+n]||=mS(t.x,n):null;m&&l(m,t.x==="shades"?e.gloss:t.x==="cape"||t.x==="wings"?e.sheet:e.cloth,t.x==="shades"?a:o,h),t.h==="prop"&&(g=l(e.prop[n]||=gS(n),e.cloth,a),g.position.set(0,.515,0));let p=td-ki*fs,v=[-1,1].map(b=>{let M=new ee,P=l(e.brow||=aS(),e.gloss,M);return M.rotation.y=b*Gi,M.position.set(b*Math.sin(Gi)*.2,p+.068,.03+Math.cos(Gi)*.2),a.add(M),M.visible=!1,M.b=P,M}),y=l(e.ko||=lS(),e.gloss,a),_=l(e.wail||=cS(),e.gloss,a);y.position.y=p,y.visible=!1,_.position.set(0,p-.118,.208),_.visible=!1;let T=[0,1,2,3].map(()=>{let b=l(e.tear||=new St(.02,10,8).scale(1,1.35,1),e.drop||=new Yt({color:"#7fd0ff",roughness:.05,emissive:"#2a86c8",emissiveIntensity:.35}),a);return b.visible=!1,b}),E=[l(e.sb||=hS(),e.boneM||=new Yt({vertexColors:!0,roughness:.55}),o,h),l(e.sh||=uS(),e.boneM,a,h),...f.map(b=>l(e.sa||=fS(),e.boneM,b,{cast:!0}))];E.forEach(b=>{b.visible=!1});let C=l(e.rings[n]||=xS(hs[n]),e.ring,r);C.position.y=.34,C.visible=!1;let R=new ee;for(let b=0;b<4;b++)R.add(ba(e.star,e.mstar));return R.position.y=.62,a.add(R),R.visible=!1,{g:s,tilt:r,head:a,torso:o,fl:f,all:c,eye:u,happy:d,ring:C,prop:g,stars:R,brows:v,ko:y,mouth:_,tears:T,sk:E}}var ge=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},dn=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,wS={angry:{a:.5,y:-.016,lid:.8},sad:{a:-.5,y:.006,lid:.9,m:.62},shock:{a:-.18,y:.034,e:1.12,m:1},smug:{a:.12,y:.004,lid:.55},ko:{a:-.3,y:.02,m:.55}},Jf=3.5;function rg(n,t){let e={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=dn(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*ge(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=ge(1.55,1.8,t)*(1-ge(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else if(n===3){let i=ge(.35,1.05,t),s=ge(1.5,2.25,t),r=dn(.35,1.05,t),o=dn(1.5,2.25,t),a=dn(.1,.38,t)+dn(1.2,1.52,t),c=dn(1.03,1.3,t)+dn(2.23,2.55,t);e.y=1.25*r+1.7*o,e.flip=-6.28318*(i+s),e.yaw=6.28318*s,e.sq=-.32*a-.3*c+.1*(r+o),e.fl=e.fr=.3+2*Math.max(r,o)+2.1*ge(2.4,2.65,t),e.smile=t>2.4,e.eye=1.25,e.hx=-.15*ge(2.4,2.6,t)}else if(n===4){let i=ge(.05,.3,t)*(1-ge(3.05,3.35,t)),s=t*8.6;e.lie=i,e.flip=.42*Math.sin(s)*i,e.y=.16*Math.abs(Math.sin(s))*i,e.z=(.55*Math.sin(t*1.9)-.1)*i,e.sq=.16*Math.sin(s+1.2)*i,e.fl=e.fr=1.5+.5*Math.sin(s+2),e.hx=-.35*Math.sin(s-.8)*i-.15,e.eye=1.15,e.smile=t%1.2>.75,e.yaw=.9*Math.sin(t*1.1)*i}else if(n===5){let i=ge(.1,.35,t)*(1-ge(2.35,2.5,t)),s=ge(2.35,2.85,t),r=Math.sin(t*11);e.yaw=1.5708*i+12.56637*s,e.z=(.85-1.7*ge(.3,2.35,t))*i,e.pitch=(-.13+.05*r)*i,e.roll=.05*r*i,e.hx=(.16*Math.sin(t*5.5)+.06)*i,e.sq=-.05*Math.abs(r)*i,e.fl=.25+.35*i*(r>0?1:0),e.fr=.25+.35*i*(r>0?0:1)+2.45*ge(2.8,2.95,t),e.hz=-.28*ge(2.8,2.95,t),e.smile=t>2.85,e.y=.28*dn(2.35,2.85,t),e.feet=.5*r*i}else if(n===6){let i=ge(.25,.6,t)*(1-ge(2.55,2.95,t)),s=ge(.5,1.3,t)+ge(1,2.6,t)*3;e.flip=Math.PI*i,e.y=.3*dn(.2,.62,t)+.35*dn(2.5,3,t)+.02*i*Math.abs(Math.sin(t*16)),e.yaw=6.28318*s,e.sq=-.2*dn(.05,.3,t)-.25*dn(2.92,3.2,t),e.fl=e.fr=.4+1.1*i+2*ge(2.95,3.1,t),e.feet=.7*Math.sin(t*13)*i,e.eye=1.3,e.smile=t>2.95}else if(n===7){let i=ge(.1,.35,t)*(1-ge(2.5,2.7,t)),s=t*7.5,r=dn(1.35,2.35,t),o=ge(2.65,2.85,t);e.pitch=.42*i,e.yaw=1.1*Math.sin(t*1.6)*i,e.roll=.2*Math.sin(s)*i,e.fl=.4+1.35*i*(1+Math.sin(s))+.1,e.fr=.4+1.35*i*(1-Math.sin(s))+2.1*o+.35*o*Math.sin(t*22),e.sq=-.62*r,e.x=.16*Math.sin(s*.5)*i,e.hy=.55*Math.sin(s*.5)*i,e.hx=-.2*i,e.y=.05*Math.abs(Math.sin(s))*i+.22*dn(2.4,2.75,t),e.eye=r>.5?.5:1.1,e.smile=o>.5}else{let i=1-ge(1.4,1.6,t),s=ge(1.42,1.62,t)*(1-ge(2.6,2.78,t)),r=ge(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*ge(0,.25,t)+Math.PI*3*ge(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*dn(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*ge(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var Sh=class{constructor(t,e={}){hs[e.c]&&(t=e.c),this.p=SS(t,e),this.wear={ci:t,...e},nh(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}effect(t){if(this.fx===t)return;this.fx=t;let e=t&&Na()[t];this.p.all.forEach((i,s)=>{i.mat=e&&!(t==="stone"&&s===2)&&!(t==="coal"&&(s===5||s===6||i.base===us.gloss||i.base===us.drop))?e:i.base}),this.p.g.mirror=t!=="ghost"}feel(t,e=1.6){this.mind=t,this.mindT=e}bare(t){if(!!this.bones==!!t)return;this.bones=t;let e=this.p;e.sk.forEach(i=>{i.visible=t});for(let i of[0,1,3,4])e.all[i].visible=!t;for(let i of e.fl)t?(i.g0=i.geo,i.geo=null):i.g0&&(i.geo=i.g0)}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){this.mood=t,this.moodT=Jf,e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=La(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",c=a?0:1,l=t*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let u=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,d=this.moodT>0||!this.cheer&&this.dk>.004?rg(this.mood,Jf-this.moodT):rg(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&u?u:0)-this.dk)*Math.min(1,e*11);let f=this.dk<.004?0:this.dk>.97?1:this.dk;f<1&&(d.flip=La(d.flip),d.yaw=La(d.yaw));let x=1-f,g=this.floating?0:d.lie*f,m=Math.min(1,this.lie+g),p=1-m;for(let O=0;O<2;O++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let v=Math.sin(l*2.1),y=Math.sin(l*2.1)*.014,_=(Math.sin(l*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*p*x,T=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*p*x,E=this.look?zr.clamp(La(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(E*p-this.hy)*Math.min(1,e*5)*c,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,e*3);let C=Math.sin(l*.53+1)*.06*p*x-m*.9+d.hx*f+this.doze*(.42+.07*Math.sin(t*1.6)),R=Math.sin(l*.31+2)*.16*p*x,b=this.doze>.5||!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(d.eye-1)*f,M=h||this.scared?1.22:1,P=f>.5&&d.smile&&!h,N=this.big,z=this.sq+d.sq*f,G=1+z*.8-y,X=1-z*.55+y,H=this.yaw+(La(this.face-this.yaw)+d.yaw)*f,et=d.x*f;{let O=this.p;O.g.position.set(this.x+Math.cos(H)*et,this.y+T+d.y*f+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(H)*et),O.g.rotation.y=H,O.g.scale.setScalar(N),O.tilt.rotation.set(m*1.42+this.spin+d.pitch*f,0,_+d.roll*f+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),O.tilt.position.set(0,m*(.37+MS+Math.max(0,X-1)*.5),-m*.55),O.tilt.scale.set(X,G,X),O.head.rotation.set(C,this.hy*x+d.hy*f,R-_*.9+d.hz*f),this.mindT=Math.max(0,(this.mindT||0)-e);let ct=this.mindT>0?this.mind:h||this.scared?"shock":f>.5&&this.moodT>0&&this.mood===1?"sad":"",xt=ct==="ko",mt=wS[ct];if(O.ko.visible=xt,O.eye.visible=!P&&!xt,O.happy.visible=P&&!xt,O.eye.scale.set(M*(mt?.e||1),b*M*(mt?.e||1)*(mt?.lid||1),1),O.brows.forEach((Xt,Gt)=>{if(Xt.visible=!!mt&&!P,mt){let $=Gt?1:-1;Xt.b.rotation.z+=($*mt.a-Xt.b.rotation.z)*Math.min(1,e*16),Xt.b.position.y+=(mt.y+(ct==="smug"&&Gt?.022:0)-Xt.b.position.y)*Math.min(1,e*16)}}),O.mouth.visible=!!mt?.m&&!this.bones,mt?.m&&O.mouth.scale.set(mt.m,mt.m*(1+.22*Math.sin(t*27)),1),O.tears.forEach((Xt,Gt)=>{let $=ct==="sad"&&!this.bones,tt=(t*1.5+Gt*.5+(Gt>1?.25:0))%1,wt=Gt%2?1:-1;Xt.visible=$,$&&Xt.position.set(wt*(.128+.07*tt),.19-.02+.05*tt-.3*tt*tt,.17+.09*tt)}),O.all[1].rotation.x=m*1.25,O.all[2].scale.z=1.12-m*.45,d.flip||this.roll){let Xt=d.flip*f+(this.roll||0),Gt=O.tilt.rotation.x;O.tilt.rotation.x+=Xt,O.tilt.position.y+=.62*(Math.cos(Gt)-Math.cos(Gt+Xt)),O.tilt.position.z+=.62*(Math.sin(Gt)-Math.sin(Gt+Xt))}d.z&&(O.g.position.x+=Math.sin(this.face)*d.z*f*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*d.z*f:0),O.g.position.z+=Math.cos(this.face)*d.z*f*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*d.z*f:0)),O.all[1].rotation.y=(d.feet||0)*f;let kt=(.3+.1*Math.max(0,v)*p+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*x,Qt=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(t*11))*x:0;O.fl[0].rotation.z=-kt-d.fl*f,O.fl[1].rotation.z=kt+Qt+d.fr*f,O.fl[0].rotation.x=O.fl[1].rotation.x=this.lie*.35,O.ring.visible=this.ringOn||this.floating,O.prop&&(O.prop.rotation.y=t*(6+r*5)),O.stars.visible=this.dizzy>0,this.dizzy&&O.stars.children.forEach((Xt,Gt)=>{let $=t*5+Gt*1.571;Xt.position.set(Math.cos($)*.24,.03*Math.sin(t*8+Gt),Math.sin($)*.24),Xt.rotation.y=t*4+Gt})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=Jf-this.moodT,e=this.mood;return this.moodT?e<2?e:e===2?t>1.6&&t<2.6?2:-1:e===3?t>2.25?0:-1:e===4?t>.3&&t<3?2:-1:e===7?t>.3&&t<2.4?2:-1:t>2.8?0:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){If(this.p.g)}};var ug=()=>{let n=Na();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,hg(0,"solid")]};var Th=1.15,xg=new Yt({vertexColors:!0,roughness:.62}),sd=ti("fur_n");sd.repeat.set(1,1);var ed=(n,t,e)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${e}) * rm * rm * rm * ${t};`)},n.customProgramCacheKey=()=>"rim"+t+e,n),TS=[ed(new Yt({vertexColors:!0,roughness:.82,normalMap:sd,normalScale:new J(.6,.6),side:Pe}),".30",".85,.93,1."),ed(new oa({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:Pe}),".22",".6,.85,1."),ed(new Yt({vertexColors:!0,roughness:.72,normalMap:sd,normalScale:new J(.45,.45),side:Pe}),".16",".9,.85,.8")],ES=["bear","orca","skua"],AS=[2.3,1,3.4],yg=null;async function CS(n,t,e){let i=await(await fetch(`tex/${n}.bin?v=${Sf}`)).arrayBuffer(),s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=4+s,a=r.v,c=(y,_)=>{let T=new y(i,o,_);return o+=T.byteLength+(4-T.byteLength%4)%4,T},l=c(Int16Array,a*3),h=c(Int16Array,a*2),u=c(Int8Array,a*3),d=c(Uint8Array,a*3),f=c(Uint8Array,a*3),x=c(Uint8Array,a*3),g=c(r.big?Uint32Array:Uint16Array,r.t*3),m=new ue,p=(y,_,T)=>{let E=new Float32Array(y.length);for(let C=0;C<y.length;C++)E[C]=T(y[C]);return new pe(E,_)},v=(y,_)=>{let T=new _(a*4);for(let E=0;E<a;E++)for(let C=0;C<3;C++)T[E*4+C]=y[E*3+C];return T};return m.setAttribute("position",p(l,3,y=>y/32767*r.s)),m.setAttribute("uv",p(h,2,y=>y/32767*r.us*e)),m.setAttribute("normal",p(u,3,y=>y/127)),m.setAttribute("color",p(d,3,y=>(y/255)**2)),m.setAttribute("skinIndex",new pe(v(f,Uint8Array),4)),m.setAttribute("skinWeight",new pe(v(x,Uint8Array),4,!0)),m.setIndex(new pe(g,1)),()=>{let y=r.bones.map(C=>{let R=new Ar;return R.name=C.n,R});r.bones.forEach((C,R)=>{let b=C.p<0?[0,0,0]:r.bones[C.p].at;y[R].position.set(C.at[0]-b[0],C.at[1]-b[1],C.at[2]-b[2]),C.p>=0&&y[C.p].add(y[R])});let _=new Go(m,t),T=new ee,E=new ee;_.add(y[0]),_.updateMatrixWorld(!0),_.bind(new Vo(y)),_.castShadow=!0,_.frustumCulled=!1,E.add(_),T.add(E),T.b=E,T.k=Object.fromEntries(y.map(C=>[C.name,C]));for(let C of y)C.rest=C.position.clone();return T}}var RS=()=>yg||=Promise.all(ES.map((n,t)=>CS(n,TS[t],AS[t]).then(e=>e())));var Ze=()=>Math.random()-.5;var Hi=n=>new ft(n),ld=Hi("#d0121b"),IS=Hi("#8f0710"),fg=Hi("#f7f1df"),PS=[Hi("#1a1e26"),Hi("#ffffff"),Hi("#c9d2da")],QE=Hi("#eef2f5"),cd=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new ft;for(let r=0;r<e.count;r++)typeof t=="function"?t(s,e.getX(r),e.getY(r),e.getZ(r)):s.copy(t),s.toArray(i,r*3);return n.setAttribute("color",new pe(i,3)),n},rd=(n,t,e,i,s,r=s,o=s,a=0,c=0)=>cd(new St(1,22,16).scale(s,r,o).rotateX(a).rotateZ(c).translate(t,e,i),n);var LS=(n,t=xg)=>{let e=new ne(je(n),t);return e.castShadow=!0,e};var DS=()=>je([cd(new jt(.035,.035,.3,8),fg),...[-1,1].flatMap(n=>[-1,1].map(t=>rd(fg,t*.035,n*.16,0,.05)))]),US=()=>LS([-1,1].flatMap(n=>[rd(Hi("#f0a088"),n*.17,.04,.06,.14,.04,.19),cd(new jt(.06,.07,.12,10).translate(n*.17,.1,0),Hi("#f0a088")),rd(ld,n*.17,.165,0,.062,.02,.062)])),hd=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.translate(n/2,n/2),t(i,n/2);let s=new Bn(e);return s.colorSpace=ze,s.anisotropy=4,s},NS=null,_g=()=>NS||=[0,1].map(n=>new Ae({transparent:!0,depthWrite:!1,map:hd(256,t=>{let e=11+n*37,i=()=>(e=e*16807%2147483647)/2147483647,s=(r,o)=>{t.fillStyle=r,t.beginPath();for(let a=0;a<=90;a++){let c=a/90*6.2832,l=58+12*Math.sin(c*3+n)+20*Math.max(0,Math.sin(c*(9+n*2)))**3+11*Math.sin(c*5+2)+o;t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.fill(),e=91+n;for(let a=0;a<22;a++){let c=i()*6.28,l=82+i()*36,h=2+i()*7;t.beginPath(),t.ellipse(Math.cos(c)*l,Math.sin(c)*l,h*1.6+o,h+o,c,0,7),t.fill()}};s("#6f040b",4),s("#c9101a",0),t.fillStyle="rgba(255,255,255,.3)",t.beginPath(),t.ellipse(-20,-26,19,7,-.6,0,7),t.fill()})})),vg=new hn(1,1).rotateX(-Math.PI/2),Fa=[],Ah=[],od=[],dg;function Eh(n,t,e){if(Math.hypot(n,t)+e*.3>Ia(n,t))return;let i=new ne(vg,_g()[Math.random()*2|0]);i.position.set(n,.006+Fa.length%8*6e-4,t),i.rotation.y=Math.random()*6.28,i.t=0,i.s=e,i.scale.setScalar(.01),i.renderOrder=1,re.add(i),Fa.push(i),Fa.length>14&&re.remove(Fa.shift())}var FS={},BS=n=>FS[n]||=new Li({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:hd(512,t=>{let e=(s,r,o)=>{t.fillStyle=o,t.beginPath();for(let a=0;a<28;a++){let c=a/28*6.2832-.1,l=a%2?r:s*(.88+.12*Math.sin(a*5.3));t.lineTo(Math.cos(c)*l,Math.sin(c)*l*.74)}t.closePath(),t.fill()};e(252,176,"#14060a"),e(238,164,"#e0141f"),e(204,142,"#ffd62e"),t.rotate(-.1);let i=128;t.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/t.measureText(n).width),t.font=`400 ${i}px Bagel, Impact, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=24,t.strokeStyle="#14060a",t.strokeText(n,0,6),t.fillStyle="#fff",t.fillText(n,0,6)})});function Vi(n,t,e,i,s=2.9){Ah.splice(0).forEach(o=>re.remove(o));let r=new rs(BS(n));r.position.set(t*.82,e,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),re.add(r),Ah.push(r)}function eo(n,t,e,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;on(n,t,e,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?ld:IS,10)}}var no=(n,t,e,i=14)=>{for(;i--;)on(n+Ze()*.7,t+Ze()*.5,e+Ze()*.7,Ze()*5,1+Math.random()*3,Ze()*5,.15,1.5,PS[i%3],2.3)};function nd(n,t,e,i,s=1){for(dg||=DS();i--;){let r=new ne(dg,xg),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,t,e),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[Ze()*20,Ze()*20],r.t=0,re.add(r),od.push(r)}}var pg,mg=()=>{pg||=new Ae({transparent:!0,depthWrite:!1,opacity:.55,map:hd(64,t=>{let e=t.createRadialGradient(0,0,3,0,0,31);e.addColorStop(0,"rgba(3,10,18,1)"),e.addColorStop(1,"rgba(3,10,18,0)"),t.fillStyle=e,t.fillRect(-32,-32,64,64)})});let n=new ne(vg,pg);return n.renderOrder=2,n.position.y=.02,re.add(n),n},Ch=null,io=[],ud=()=>{_g(),RS().then(n=>{Ch||(Ch=n,n.forEach(t=>{t.position.y=-60,re.add(t)}),setTimeout(()=>n.forEach(t=>{t.position.y===-60&&re.remove(t)}),500))},()=>{yg=null})};var OS=new L,tA=new L,Mn=n=>n*n*(3-2*n),Ve=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Bt=(n,t,e,i,s)=>{n.rotation[t]+=(e-n.rotation[t])*(1-Math.exp(-i*s))},Mg=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,gg=(n,t,e,i,s)=>{n.rotation.y+=Mg(Math.atan2(t-n.position.x,e-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))},zS=n=>{for(let t in n.k)n.k[t].rotation.set(0,0,0);n.b.position.set(0,0,0),n.b.rotation.set(0,0,0),n.rotation.set(0,0,0,"YXZ"),n.scale.setScalar(1)};function fd(n,t,e){if(!Ch){ud();return}io.forEach(ad),io=[];let i=Ch[n],s=Math.atan2(t.z,t.x+.001),r=Ia(t.x||1,t.z)+1.2;zS(i),i.visible=!0,re.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;io.push({kind:n,k:t,o:i,snd:e,t:0,x:t.x,z:t.z,x0:o,z0:a,hit:null,extra:[],ph:0}),n===0&&Pa(o,a),e.beast(n)}function Rh(n){let t=io[0];if(!t)return;t.hit=t.t,t.res=n;let{x:e,z:i,kind:s,k:r,snd:o}=t;if(vt.shake=Math.max(vt.shake,s===1?.34:.2),vt.dv-=.8,n==="eaten"&&(r.p.g.mirror=!1),n!=="eaten"){Vi({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",e,2.9,i,2.3),(n==="stone"?o.clang:o.whiff)();return}Vi(["CHOMP!","GULP!","YOINK!"][s],e,s===1?4.1:3.1,i,2.5),o.chomp(),eo(e,.8,i,s===2?16:34,.8),no(e,1,i,12),s!==1&&Eh(e,i,s===2?1.3:2.1);try{navigator.vibrate?.([60,40,90])}catch{}}var kS=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function ad(n){re.remove(n.o),n.extra.forEach(t=>re.remove(t)),n.sh&&re.remove(n.sh),n.res==="eaten"&&(n.k.show(!1),kS(n.k))}var to=(n,t,e)=>Math.random()<t*e,si=(n,t,e)=>!n[t]&&e&&(n[t]=!0),wh=(n,t,e,i)=>re.worldToLocal(n.localToWorld(OS.set(t,e,i)));function id(n,t,e,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:c,fpR:l,huL:h,huR:u,hlL:d,hlR:f,hpL:x,hpR:g,hips:m,neck:p,head:v}=n.k,y=Math.sin,_=26,T=(C,R,b,M)=>{Bt(C,"x",e*(-.12+.78*y(M)),_,i),Bt(R,"x",e*.95*Math.max(0,y(M+1.9))**1.4,_,i),Bt(b,"x",e*.5*y(M+2.3),_,i)},E=(C,R,b,M)=>{Bt(C,"x",e*(.02+.8*y(M)),_,i),Bt(R,"x",e*.8*Math.max(0,y(M+2)),_,i),Bt(b,"x",e*-.55*Math.max(0,y(M+1.7)),_,i)};T(s,o,c,t),T(r,a,l,t-.65),E(h,d,x,t+2.75),E(u,f,g,t+2.35),Bt(m,"x",e*.2*y(t+2.5),_,i),Bt(p,"x",e*(-.05+.16*y(t+2.2)),_,i),Bt(v,"x",e*-.13*y(t+2.2),_,i),n.b.position.y=e*(.09+.13*y(t-1.1)),n.b.rotation.x=e*.1*y(t+.35)}var GS=[(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k,c=n.res==="eaten",l=r.position.x,h=r.position.z;if(e<0){let f=Ve(t/Th),x=n.x-n.x0,g=n.z-n.z0,m=Math.hypot(x,g)||1,p=Math.max(.1,m-1.72),v=f*f*(1.7-.7*f),y=Ve((f-.74)/.26),_=Ve(f/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(x,g)),r.position.set(n.x0+x/m*p*v,-1.7*(1-Mn(_))+.42*Math.sin(y*Math.PI),n.z0+g/m*p*v),gg(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-l,r.position.z-h)*2.7+s*4;let T=Math.sin(_*Math.PI);if(id(r,n.ph,1-y*.9,s),r.b.rotation.x-=.55*T+.22*Math.sin(y*Math.PI),y>0){for(let E of["fuL","fuR"])Bt(a[E],"x",-1.05,22,s);for(let E of["huL","huR"])Bt(a[E],"x",.7,22,s)}Bt(a.jaw,"x",.12+.62*Mn(y),24,s),Bt(a.head,"x",-.25*y,20,s),to(n,s,26)&&_===1&&on(r.position.x+Ze(),.06,r.position.z+Ze(),Ze()*2,1+Math.random(),Ze()*2,.13,.5);return}let u=c?2.55:.95;if(e<u){if(id(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),c){let f=Mn(Ve(e/.12))*(1-Mn(Ve((e-.85)/.15))),x=Mn(Ve((e-.92)/.2))*(1-Mn(Ve((e-1.34)/.22))),g=Math.sin(e*19)*f,m=e>1.4&&e<2?Math.max(0,Math.sin(e*21))*.26:0,p=Mn(Ve((e-2.02)/.12))*(1-Mn(Ve((e-2.3)/.15)));if(Bt(a.neck,"y",g*.42,40,s),Bt(a.head,"y",g*.5,40,s),Bt(a.head,"z",g*.25,40,s),Bt(a.hips,"y",-g*.14,30,s),Bt(a.neck,"x",.3*(1-x)*Ve(1.5-e)-.62*x-.12*p,16,s),Bt(a.head,"x",.12-.75*x-.3*p,16,s),Bt(a.jaw,"x",e<.92?.34:.3*(1-Ve((e-1.3)/.06))+.35*x*(e<1.3)+m+.55*p,30,s),e<1.36){r.updateMatrixWorld(!0);let v=Mn(Ve((e-1.1)/.24)),y=wh(a.head,0,-.06+.16*x,.47-.3*v);o.big=o.bigTo=1-.72*v,o.x=y.x,o.y=y.y-.62*o.big,o.z=y.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-x)+.4*g,o.scared=1,o.pose(i,s),to(n,s,26*f)&&(eo(y.x,y.y,y.z,3,.8),Math.random()<.3&&Eh(y.x+Ze()*2.4,y.z+Ze()*2.4,.25+Math.random()*.45)),to(n,s,12*f)&&no(y.x,y.y,y.z,2)}if(si(n,"gone",e>=1.36)){let v=wh(a.head,0,-.05,.4);o.show(!1),Vi("CRUNCH!",v.x,3.4,v.z,2.4),n.snd.chomp(),eo(v.x,v.y,v.z,22,.7),no(v.x,v.y,v.z,10),nd(v.x,v.y,v.z,6,.7)}if(si(n,"bp",e>2.05)){let v=wh(a.head,0,0,.5);Vi("BURP!",v.x,3.2,v.z,2.1),n.snd.burp()}}else{let f=Math.sin(e*24)*(1-e/u);Bt(a.head,"y",f*.5,30,s),Bt(a.neck,"x",-.25,10,s),Bt(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let f of["neck","head","hips"])Bt(a[f],"y",0,10,s),Bt(a[f],"z",0,10,s);Bt(a.jaw,"x",.06,10,s),gg(r,n.x0*1.6,n.z0*1.6,5.5,s);let d=Math.max(0,Math.cos(Mg(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*d)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*d)*s,n.ph+=n.v*s*2.7,id(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>Ia(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,si(n,"wet",r.position.y<-.9)&&Pa(r.position.x,r.position.z),r.position.y<-2.6)?!0:e>6},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;if(n.hs||(n.hs=kf(1.3,1),re.add(n.hs),n.extra.push(n.hs),n.sh=mg()),e<0){let d=Ve(t/Th),f=t*4.2,x=2.1*(1-Mn(d));if(n.sh.position.x=n.x+Math.cos(f)*x,n.sh.position.z=n.z+Math.sin(f)*x,n.sh.scale.set(1+1.6*d,1,2.4+.9*d),n.sh.rotation.y=-f,r.position.set(n.x,-14,n.z),d>.55&&(vt.shake=Math.max(vt.shake,.12*(d-.55)),to(n,s,30))){let g=Math.random()*6.28;on(n.x+Math.cos(g)*1.1,.05,n.z+Math.sin(g)*1.1,Math.cos(g),1.6,Math.sin(g),.11,.5)}return}si(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-vt.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let c=1.2-20*(e-.5)**2,l=-40*(e-.5),h=Ve((e-.2)/.09),u=e>.42&&e<.8?Math.max(0,Math.sin(e*26))*.2:0;if(r.position.set(n.x,c,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(e*3),Bt(a.jaw,"x",.78*(1-Mn(h))+u,34,s),Bt(a.head,"x",-.34*(1-Mn(h))-u*.4,34,s),Bt(a.tail,"x",Ve(l*.025,-.4,.4),9,s),Bt(a.fluke,"x",Ve(l*.04,-.6,.6)+.25*Math.sin(e*13),9,s),Bt(a.pecL,"z",.5-l*.02,8,s),Bt(a.pecR,"z",-.5+l*.02,8,s),si(n,"burst",e>.06)){n.hs.position.set(n.x,0,n.z),Pa(n.x,n.z);for(let d=0;d<80;d++){let f=Math.random()*6.28,x=1.2+Math.random()*3;on(n.x+Math.cos(f)*1.15,.1,n.z+Math.sin(f)*1.15,Math.cos(f)*x,3+Math.random()*6,Math.sin(f)*x,.2,1.1)}}if(n.res==="eaten"){if(e<.27){r.updateMatrixWorld(!0);let d=wh(a.head,0,-.1,.75);o.y=Math.max(0,d.y-.25),o.big=o.bigTo=1-.25*Ve(e/.27),o.spin=e*3,o.scared=1,o.pose(i,s)}if(si(n,"gone",e>=.27)){o.show(!1);let d=c+2.2;eo(n.x,d,n.z,30,.8),no(n.x,d,n.z,14)}if(e>.3&&e<.8&&to(n,s,22)&&eo(n.x,c+2.1,n.z,3,.7),si(n,"cr",e>.55)){Vi("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let d=0;d<4;d++){let f=Math.random()*6.28;Eh(n.x+Math.cos(f)*1.9,n.z+Math.sin(f)*1.9,.4+Math.random()*.6)}}si(n,"bp",e>1.9)&&(Vi("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),nd(n.x,.1,n.z,8,.9),no(n.x,.5,n.z,6))}return si(n,"back",e>1)&&Pa(n.x,n.z),c<-7&&(r.visible=!1),n.hs.set(e>.06?Math.min(1,.55+(e-.06)*5)*(1-Mn(Ve((e-2.5)/.9))):0,e-.06,i),e>3.45},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=mg(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let c=-Math.sin(n.az),l=-Math.cos(n.az),h=(g,m,p)=>{Bt(a.wiL,"z",g,p,s),Bt(a.wiR,"z",-g,p,s),Bt(a.woL,"z",m,p,s),Bt(a.woR,"z",-m,p,s)},u=(g,m)=>{Bt(a.wiL,"y",g,m,s),Bt(a.wiR,"y",-g,m,s),Bt(a.woL,"y",g*1.4,m,s),Bt(a.woR,"y",-g*1.4,m,s)},d=2.12;if(e<0){let g=Ve(t/Th),m=1-g,p=2*g*m,v=m*m;r.position.set(n.x-c*(10*v+2.6*p),d*g*g+9.5*v+2.7*p,n.z-l*(10*v+2.6*p)),r.rotation.y=Math.atan2(c,l);let y=Mn(Ve((g-.72)/.28));Bt(r.b,"x",.62*(1-g)-.55*y,14,s),Bt(r.b,"z",.35*Math.sin(g*3)*m,10,s),h(-.12*(1-y)+.75*y,.1+.25*y,13),u(.55*(1-y),10);for(let _ of["legL","legR"])Bt(a[_],"x",y?-.75*y:.9,16,s);Bt(a.head,"x",-.35*m+.3*y,10,s),Bt(a.jaw,"x",.35*y,14,s),Bt(a.tail,"x",-.45*y,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*g,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(e<1.6?19:15);let f=4.5*e+1.5*e*e,x=Math.sin(n.wp);r.position.set(n.x+c*f,d+1.5*e+1.6*e*e-.13*x*Ve(e*4),n.z+l*f),e<.1&&(r.position.y-=.1*Math.sin(e*31)),h(.18+.72*x,.5*Math.sin(n.wp-1.05),34),u(.1-.18*Math.cos(n.wp),20),Bt(r.b,"x",-.38+.06*x,7,s),Bt(r.b,"z",0,6,s),Bt(a.tail,"x",.12+.1*x,10,s),Bt(a.head,"x",.25,8,s),Bt(a.jaw,"x",e<.3||e>1.05&&e<1.4?.4:.05,14,s);for(let g of["legL","legR"])Bt(a[g],"x",n.res==="eaten"&&e<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-e),1,Math.max(.01,1.7-e*.5)),n.res==="eaten"){if(si(n,"ftt",!0)){let g=US();g.position.set(n.x,0,n.z),g.rotation.y=o.yaw,re.add(g),n.extra.push(g),n.y0=o.yaw}e<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(e*9),o.spin=-.28*Ve(e*3)+.2*Math.sin(e*11),o.scared=1,o.pose(i,s),to(n,s,30)&&(on(o.x+Ze()*.2,o.y+.1,o.z+Ze()*.2,Ze()*.5,0,Ze()*.5,.13,.8,ld,11),Math.random()<.16&&Eh(o.x+Ze()*.4,o.z+Ze()*.4,.22+Math.random()*.35))):si(n,"gone",!0)&&(o.show(!1),Vi("RIP!",o.x,o.y+1.6,o.z,2.4),eo(o.x,o.y+.6,o.z,34,.7),no(o.x,o.y+.7,o.z,20),nd(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return e>2.6}];function bg(n,t){io=io.filter(e=>(e.t+=t,e.hit===null&&(e.k.dead||(e.x=e.k.x,e.z=e.k.z),e.t>Th+1.4)||GS[e.kind](e,e.t,e.hit===null?-1:e.t-e.hit,n,t)?(ad(e),!1):!0)),Fa.forEach(e=>{e.t>1||(e.t+=t*6,e.scale.setScalar(e.s*Math.min(1,e.t)*(1+.15*Math.sin(Math.min(1,e.t)*Math.PI))))}),Ah=Ah.filter(e=>{if(e.t+=t,e.t>1.05)return re.remove(e),!1;let i=Math.min(1,e.t*9);return e.scale.setScalar(Math.max(.01,e.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-e.t)*7))),e.position.y+=t*.35,!0}),od=od.filter(e=>{if(e.t+=t,e.t>2.6)return re.remove(e),!1;if(e.v){let[i,,s]=e.v;e.v[1]-=13*t,e.position.x+=i*t,e.position.y+=e.v[1]*t,e.position.z+=s*t,e.rotation.x+=e.r[0]*t,e.rotation.z+=e.r[1]*t,e.position.y<.06&&Math.hypot(e.position.x,e.position.z)<Ia(e.position.x,e.position.z)&&(e.position.y=.06,e.v[1]<-2.5?e.v=[i*.5,-e.v[1]*.35,s*.5]:(e.v=null,e.rotation.x=Math.PI/2))}return e.scale.setScalar(Math.min(1,(2.6-e.t)*4)),!0})}var ri=(n,t={})=>new Yt({color:n,roughness:.68,...t}),Zs=ri("#e2452f"),gi=ri("#eef3f5"),Wi=ri("#2b3a44",{roughness:.5}),Ih=ri("#f2b61f"),Sg=ri("#f4f9fc",{roughness:.92}),Ba=ri("#9aa9b3",{metalness:.55,roughness:.35}),Ph=ri("#a8743f"),Lh=ri("#2f7df0"),wg=ri("#1fb574"),Dh=ri("#f27a2c"),so=n=>new Yt({color:n,emissive:n,emissiveIntensity:1.3,roughness:.4}),dd=new ft("#8e9ba3"),iA=new ft("#ffd36b"),VS=2.85,Tg=4.15,HS=7.7,Js=n=>Math.PI/2-n*Math.PI/3,pd=(n,t=VS)=>{let e=Js(n);return[Math.cos(e)*t,Math.sin(e)*t]};function Ft(n,t,e=0,i=0,s=0,r){let o=new ne(n,t);return o.position.set(e,i,s),o.castShadow=o.receiveShadow=!0,(r||null)?.add(o),o}var Ce=(n,t,e)=>new en(n,t,e),pn=(n,t,e,i=14)=>new jt(n,t,e,i),WS=[function(t){let e=Ft(new St(1.15,28,14,0,Math.PI*2,0,Math.PI/2),Sg,0,0,0,t);for(let a=1;a<4;a++)Ft(new Me(1.15*Math.cos(a*.38),.018,6,40),ri("#d6e6ee"),0,1.15*Math.sin(a*.38),0,t).rotation.x=Math.PI/2;Ft(pn(.46,.46,.9,18),Sg,0,.02,.95,t).rotation.x=Math.PI/2,Ft(new qo(.3,16),Wi,0,.16,1.405,t);let i=Ft(pn(.035,.04,2.6),Ba,-.95,1.3,.2,t),s=new ee;s.position.set(-.95,2.35,.2),t.add(s);let r=Ft(new hn(.75,.48,8,1),new Yt({color:"#f2b61f",side:Pe,roughness:.8}),.38,0,0,s),o=so("#ffd36b");return Ft(new St(.11,12,8),o,0,1.17,0,t),{glow:o,tick(a,c){let l=r.geometry.attributes.position;for(let h=0;h<l.count;h++){let u=l.getX(h);l.setZ(h,Math.sin(a*(4+c*8)+u*6)*.07*(u+.38))}l.needsUpdate=!0,s.rotation.y=Math.sin(a*.7)*.3+c*a*6},top:[0,1.3,0]}},function(t){Ft(Ce(1.7,1.1,1.3),Zs,0,.55,0,t),Ft(Ce(1.86,.12,1.46),gi,0,1.16,0,t),Ft(Ce(.42,.72,.04),Wi,-.3,.36,.66,t);let e=so("#ffd36b");Ft(Ce(.42,.28,.04),e,.42,.72,.66,t),Ft(pn(.12,.15,.75),Wi,-.5,1.55,-.25,t);let i=new ee;i.position.set(1.05,0,-.55),t.add(i),Ft(pn(.045,.06,2.5),Ba,0,1.25,0,i);let s=new ee;s.position.set(0,2.5,.08),i.add(s),Ft(new St(.08,10,8),gi,0,0,0,s);for(let a=0;a<3;a++){let c=Ft(Ce(.09,.8,.03),gi,0,.4,0),l=new ee;l.rotation.z=a*2.094,l.add(c),s.add(l)}let r=0,o=0;return{glow:e,tick(a,c,l){if(o+=l*(2+c*14),s.rotation.z=o,(r-=l)<0){r=c>.1?.05:.35;let h=t.localToWorld(new L(-.5,1.95,-.25));re.worldToLocal(h),on(h.x,h.y,h.z,(Math.random()-.5)*.4,1+c*2,(Math.random()-.5)*.4,.16+c*.1,1.4,c>.1?XS:dd,-.6)}},top:[0,1.25,0]}},function(t){Ft(Ce(1.1,.85,1),gi,0,.42,0,t),Ft(Ce(1.12,.14,1.02),Zs,0,.62,0,t),Ft(Ce(.36,.6,.04),Wi,0,.3,.51,t);let e=new ee;e.position.set(0,.85,-.15),t.add(e);for(let[c,l]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){let h=Ft(pn(.025,.03,3.1,6),Zs,c*.55,1.55,l*.55,e);h.rotation.z=-c*.1,h.rotation.x=l*.1}for(let c=.3;c<3;c+=.42)Ft(Ce(.34-c*.07,.035,.34-c*.07),gi,0,c,0,e);let i=so("#ff4b3a");Ft(new St(.09,10,8),i,0,3.15,0,e);let s=new ee;s.position.set(0,2,.18),e.add(s),Ft(new St(.5,18,8,0,Math.PI*2,0,.9),new Yt({color:"#eef3f5",side:Pe,roughness:.5}),0,-.38,0,s).rotation.x=0,s.rotation.x=1.1,Ft(pn(.02,.02,.5,6),Ba,0,.1,0,s);let r=[],o=new Ae({color:"#7fe0ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let c=0;c<3;c++){let l=new ne(new Me(.3,.03,6,30),o.clone());l.position.set(0,3.15,0),l.rotation.x=Math.PI/2,e.add(l),r.push(l)}let a=1.1;return{glow:i,tick(c,l,h,u){i.emissiveIntensity=(Math.sin(c*4)>0?1.6:.2)+l*3,s.rotation.y+=((u.aim||0)-s.rotation.y)*Math.min(1,h*3),r.forEach((d,f)=>{let x=l*3-f*.25,g=Math.max(0,Math.min(1,1-x));d.scale.setScalar(1+(1-g)*5),d.material.opacity=l>0&&x>0&&x<1?.8*g:0})},top:[0,4,-.15]}},function(t){Ft(Ce(2,1.2,.12),Ph,0,.6,-.6,t),Ft(Ce(.12,1.2,1.2),Ph,-.95,.6,0,t),Ft(Ce(.12,1.2,1.2),Ph,.95,.6,0,t);let e=Ft(Ce(2.2,.1,1.5),Lh,0,1.28,0,t);e.rotation.x=.12;let i=[Zs,Lh,Ih,wg],s=Ce(.36,.36,.36);[[-.55,.18,-.25,0],[-.15,.18,-.25,1],[-.35,.54,-.25,2],[.45,.18,.1,3],[.45,.54,.1,0]].forEach(([l,h,u,d])=>Ft(s,i[d],l,h,u,t).rotation.y=l*7%.4);for(let l of[.1,.3])Ft(pn(.14,.14,.34),Dh,l,.17,.35,t);let r=new ee;r.position.set(1.25,0,.5),t.add(r),Ft(pn(.06,.08,1.9),Ih,0,.95,0,r);let o=new ee;o.position.y=1.85,r.add(o),Ft(Ce(1.2,.09,.09),Ih,-.45,0,0,o),Ft(pn(.008,.008,.5,4),Wi,-.95,-.25,0,o);let a=Ft(s,Zs,-.95,-.62,0,o),c=so("#ffd36b");return Ft(Ce(.5,.08,.08),c,0,1.18,.55,t),{glow:c,tick(l,h,u,d){o.rotation.y+=((d.swing||0)-o.rotation.y)*Math.min(1,u*2.5),a.position.y=-.62+Math.sin(l*1.3)*.03},top:[0,1.4,0]}},function(t){let e=new ee;e.position.y=.55,t.add(e),Ft(Ce(2.1,.85,1),Zs,0,.42,0,e),Ft(Ce(2.12,.1,1.02),gi,0,.62,0,e),Ft(Ce(2.16,.08,1.06),gi,0,.88,0,e);for(let[r,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])Ft(pn(.05,.05,.55,6),Wi,r,-.27,o,e);let i=so("#ffd36b");for(let r of[-.6,0,.6])Ft(Ce(.32,.26,.04),i,r,.36,.51,e);Ft(Ce(.34,.65,.04),Wi,.85,.3,.51,e);for(let r=0;r<3;r++)Ft(Ce(.4,.06,.16),Ba,.85,-.1-r*.15,.62+r*.13,e);Ft(pn(.02,.02,.8,5),Ba,-.8,1.3,-.2,e);let s=0;return{glow:i,tick(r,o,a){if((s-=a)<0){s=.5;let c=t.localToWorld(new L(.5,1.5,-.3));re.worldToLocal(c),on(c.x,c.y,c.z,0,.6,0,.1,1.2,dd,-.4)}},top:[0,1.5,0]}},function(t){let e=new Kn(1.05,1),i=Ft(e,new Yt({color:"#f4f8fa",flatShading:!0,roughness:.5}),0,.05,0,t);i.scale.y=.92,Ft(pn(1,1.02,.22,24),Lh,0,.11,0,t),Ft(Ce(.4,.62,.3),gi,0,.31,.92,t),Ft(Ce(.28,.5,.04),Wi,0,.27,1.08,t);let s=so("#8fe8ff");Ft(new St(.16,10,8),s,0,1.05,0,t);let r=new ee;t.add(r),Ft(new St(.32,16,12),gi,0,0,0,r),Ft(Ce(.12,.1,.12),Dh,0,-.42,0,r);let o=Ft(pn(.006,.006,1,4),Wi,0,0,0,t);return{glow:s,tick(a,c,l,h){h.fly=h.fly?h.fly+l:0;let u=h.fly?h.fly*h.fly*1.4:0;r.position.set(1.15+Math.sin(a*.8)*.06,2.3+Math.sin(a*1.1)*.08+u,-.2),o.visible=!h.fly,o.position.set(1.15,1.15+.58,-.2),o.scale.y=1.15,h.fly>7&&(h.fly=0)},top:[0,1.2,0]}}],XS=new ft("#4d5961"),mi=null,Xi=[];function Eg(){if(mi)return;mi=new ee,re.add(mi);for(let o=0;o<6;o++){let a=new ee,[c,l]=pd(o),h=Js(o);a.position.set(c,0,l),a.rotation.y=Math.atan2(Math.cos(h),Math.sin(h)),mi.add(a);let u=new ee;a.add(u);let d=WS[o](u);Xi.push({g:a,inner:u,...d,pulse:0,shake:0,s:0,on:!1})}let n=new ee;mi.add(n),Ft(pn(.05,.06,1.6,8),Ph,0,.8,0,n);for(let o=0;o<6;o++){let a=Js(o),c=Ft(Ce(.55,.13,.04),[Zs,gi,Ih,Lh,Dh,wg][o],.3,1.45-o*.17,0),l=new ee;l.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))-Math.PI/2,l.add(c),n.add(l)}let t=Xi[2],e=t.g.localToWorld(new L(0,3.9,-.15));mi.worldToLocal(e);let i=new Ir({color:"#2b3a44"}),s=new St(.045,8,6),r=["#ff5a4a","#ffd36b","#7fe0ff","#9dff8a"].map(o=>new Ae({color:o,toneMapped:!1}));for(let o of[0,1,3,4,5]){let a=Xi[o].g.localToWorld(new L(...Xi[o].top));mi.worldToLocal(a);let c=[];for(let l=0;l<=12;l++){let h=l/12,u=e.clone().lerp(a,h);if(u.y-=Math.sin(h*Math.PI)*.55,c.push(u),l&&l<12){let d=new ne(s,r[l%4]);d.position.copy(u),d.position.y-=.05,mi.add(d)}}mi.add(new Ho(new ue().setFromPoints(c),i))}for(let[o,a]of[[1.2,-1.3],[1.45,-1.1],[-1.6,1]])Ft(pn(.17,.17,.42),Dh,o,.21,a,mi)}function Ag(n){Xi.forEach((t,e)=>{t.on=e<n,t.glow.emissiveIntensity=t.on?1.3:.12})}function md(n,t){let e=Xi[n];if(!e)return;let i=e.g.position;if(t)e.pulse=1,e.s=1,_h(i.x,1.6,i.z,10,2.2),n===3&&(e.swing=(e.swing||0)+Math.PI/2),n===2&&(e.aim=(Math.random()-.5)*2);else{e.shake=1;for(let s=0;s<12;s++)on(i.x+(Math.random()-.5),1.2,i.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,.2,.9,dd,1)}}function Cg(){let n=Xi[5];n&&!n.fly&&(n.fly=.001)}function gd(){Xi.forEach((n,t)=>{n.pulse=1,n.s=1.4;let e=n.g.position;_h(e.x,2,e.z,16,3)})}function Rg(n,t){for(let e of Xi){e.pulse=Math.max(0,e.pulse-t*2.2),e.shake=Math.max(0,e.shake-t*2.5),e.s=Math.max(0,e.s-t*.7);let i=Math.sin(e.pulse*Math.PI*2.5)*e.pulse;e.inner.scale.set(1+i*.07,1-i*.09,1+i*.07),e.inner.rotation.z=Math.sin(n*40)*.05*e.shake,e.tick(n,e.s,t,e)}}var Oa=-1,qS=["day","dusk","night"],YS=n=>4.75+Math.max(0,n)*.295;function za(n,t=1){let e=YS(n),i=qS[(t-1)%3];if(Oa<0||Math.abs(e-Oa)>.01){let s=Oa>0&&e<Oa;Bm(0,HS,e,s),s&&(vt.shake=Math.max(vt.shake,.25),vt.dv-=.6),Oa=e}xh(i)}async function Ig(){for(let n of["night","dusk","day"])xh(n),await gh}var Pg=[["Herring","Krill","Squid","Cod"],["Low","Mid","High","Max"],["Slush","Snow","Ice","Berg"],["Beta","Live","Viral","Legend"],["Calm","Breezy","Gusty","Gale"],["Nap","Snack","Work","Party"]],Lg=["N","NE","E","SE","S","SW","W","NW"],Dg=[["red","#e8413c"],["blue","#2f7df0"],["yellow","#f2b61f"],["green","#1fb574"]],xd=["88.5","92.1","97.3","101.9","104.7"],ro={knob:{t:"pick"},compass:{t:"pick"},crates:{t:"pick"},tuner:{t:"pick"},lever:{t:"lev",max:5},scale:{t:"lev",max:6},thermo:{t:"lev",max:6},toggle:{t:"tog"},button:{t:"tap",need:1},morse:{t:"tap",need:3},hold:{t:"tap",need:1},crank:{t:"tap",need:2}},Uh=n=>ro[n.k].t,Ug=n=>ro[n.k].need||0,Ng=n=>n.k==="knob"?4:n.k==="compass"?8:n.k==="crates"?4:n.k==="tuner"?5:ro[n.k].t==="lev"?ro[n.k].max+1:2,$S=["Press","Smash","Bonk","Slap"];function yd(n,t){switch(n.k){case"knob":return`Turn ${n.n} to ${Pg[n.o][t]}`;case"compass":return`Aim ${n.n} ${Lg[t]}`;case"crates":return`Load the ${Dg[t][0]} crate on ${n.n}`;case"tuner":return`Tune ${n.n} to ${xd[t]}`;case"lever":return`Set ${n.n} to ${t}`;case"scale":return`Weigh ${t} fish on ${n.n}`;case"thermo":return`Set ${n.n} to ${t>3?"+":""}${t-3}\xB0`;case"toggle":return`Switch ${n.n} ${t?"ON":"OFF"}`;case"button":return`${$S[t%4]} ${n.n}`;case"morse":return`Tap ${n.n} three times`;case"hold":return`Hold down ${n.n}`;case"crank":return`Crank ${n.n} twice`}}var ZS=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),JS='<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="#2f7df0"/><path d="M17 7l5-4v8z" fill="#2f7df0"/><circle cx="6" cy="6" r="1.2" fill="#fff"/></svg>';function KS(n){let t=n.i,e="";switch(n.k){case"knob":e=`<div class="knob"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="31" fill="#0b2b3c"/><circle cx="50" cy="50" r="31" fill="#3b5b6b"/><circle cx="50" cy="50" r="24" fill="#5a7c8c"/><g class="kp"><rect x="46.5" y="20" width="7" height="24" rx="3.5" fill="#ffc51f"/></g></svg>${Pg[n.o].map((i,s)=>`<button class="kl k${s}" data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div>`;break;case"compass":e=`<div class="comp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#dfe9ee"/><g class="dp"><path d="M50 30 L60 52 L50 47 L40 52Z" fill="#e5341f"/><circle cx="50" cy="56" r="6" fill="#0b2b3c"/></g></svg>${Lg.map((i,s)=>{let r=s*Math.PI/4;return`<button class="cd" style="left:${50+Math.sin(r)*39}%;top:${50-Math.cos(r)*39}%" data-pick="${t}" data-v="${s}">${i}</button>`}).join("")}</div>`;break;case"crates":e=`<div class="crates">${Dg.map(([i,s],r)=>`<button class="crate" style="--c:${s}" data-pick="${t}" data-v="${r}"><i></i><span>${i}</span></button>`).join("")}</div>`;break;case"tuner":e=`<div class="tuner"><div class="scope"><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path class="wave" fill="none" stroke="#7fe0ff" stroke-width="2.5"/></svg><b class="fq">88.5</b></div><div class="presets">${xd.map((i,s)=>`<button data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div></div>`;break;case"lever":e=`<div class="lever" data-lev="${t}" data-max="5"><div class="slot">${[0,1,2,3,4,5].map(i=>`<span style="left:${i*20}%">${i}</span>`).join("")}</div><div class="hdl"></div></div>`;break;case"scale":e=`<div class="scale"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u2212</button><div class="pan"><div class="fishes"></div><i></i></div><button class="st" data-step="${t}" data-d="1" data-max="6">+</button></div>`;break;case"thermo":e=`<div class="thermo"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u25BC</button><div class="tube"><i></i><b>0\xB0</b></div><button class="st" data-step="${t}" data-d="1" data-max="6">\u25B2</button></div>`;break;case"toggle":e=`<button class="tog" data-tog="${t}"><span>OFF</span><i></i></button>`;break;case"button":e=`<button class="push" data-tap="${t}"><span>PUSH</span></button>`;break;case"morse":e=`<div class="morse"><button class="key" data-tap="${t}" data-morse="1"><i></i></button><div class="dots"></div></div>`;break;case"hold":e=`<button class="hold" data-hold="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#dfe9ee" stroke-width="9"/><circle class="ring" cx="50" cy="50" r="42" fill="none" stroke="#1fb574" stroke-width="9" stroke-dasharray="264" stroke-dashoffset="264" transform="rotate(-90 50 50)"/><path d="M42 30h16v26l-5 5v12h-6V61l-5-5z" fill="#0b2b3c"/></svg><span>HOLD</span></button>`;break;case"crank":e=`<div class="crank" data-crank="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#5a7c8c"/><circle cx="50" cy="50" r="30" fill="#3b5b6b"/><g class="arm"><rect x="46" y="14" width="8" height="38" rx="4" fill="#dfe9ee"/><circle cx="50" cy="16" r="10" fill="#e5341f"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg><div class="cdots"><i></i><i></i></div></div>`;break}return`<div class="ctl" data-k="${n.k}" data-c="${t}"><label>${ZS(n.n)}</label>${e}</div>`}function Fg(n){return`<div class="stn">${n.c.map(KS).join("")}</div>`}function _d(n,t,e,i){for(let s of t.c){let r=n.querySelector(`.ctl[data-c="${s.i}"]`);if(!r)continue;let o=+(e.c[s.i]||0);if(r.classList.toggle("stolen",s.i===i),r.querySelector("label").textContent=s.i===i?"??? a skua took the label":s.n,r.querySelectorAll("[data-pick]").forEach(a=>a.classList.toggle("on",+a.dataset.v===o)),s.k==="knob"&&(r.querySelector(".kp").style.transform=`rotate(${[-45,45,135,225][o]}deg)`),s.k==="compass"&&(r.querySelector(".dp").style.transform=`rotate(${o*45}deg)`),s.k==="tuner"){let a=2+o*1.6,c="M0 20";for(let l=0;l<=200;l+=4)c+=` L${l} ${20+Math.sin(l/200*a*6.283)*14}`;r.querySelector(".wave").setAttribute("d",c),r.querySelector(".fq").textContent=xd[o]+" MHz"}if(s.k==="lever"&&(r.querySelector(".hdl").style.left=`${o*20}%`),s.k==="scale"&&(r.querySelector(".fishes").innerHTML=Array.from({length:o},()=>JS).join("")||"<em>empty</em>"),s.k==="thermo"&&(r.querySelector(".tube i").style.height=`${8+o/6*84}%`,r.querySelector(".tube b").textContent=`${o>3?"+":""}${o-3}\xB0`),s.k==="toggle"){let a=r.querySelector(".tog");a.classList.toggle("on",!!o),a.firstChild.textContent=o?"ON":"OFF"}}}function Bg(n,t,e){let i=null,s=null,r=(u,d)=>{t.c[u]=d,e("set",u)},o=(u,d=1)=>{t.t[u]=(t.t[u]||0)+d,e("tap",u)};n.addEventListener("pointerdown",u=>{let d=u.target.closest("[data-pick],[data-step],[data-tog],[data-tap],[data-hold],[data-lev],[data-crank]");if(!d)return;u.preventDefault();let f=d.dataset;if(f.pick)r(f.pick,+f.v);else if(f.step)r(f.step,Math.max(0,Math.min(+f.max,(+t.c[f.step]||0)+ +f.d)));else if(f.tog)r(f.tog,t.c[f.tog]?0:1);else if(f.tap){if(o(f.tap),f.morse){let x=d.parentNode.querySelector(".dots");for(x.insertAdjacentHTML("beforeend","<i></i>");x.children.length>6;)x.firstChild.remove()}d.classList.remove("hit"),d.offsetWidth,d.classList.add("hit")}else if(f.hold){d.classList.add("down");let x=d.querySelector(".ring"),g=performance.now();i={b:d,id:f.hold};let m=()=>{if(!i||i.b!==d)return;let p=Math.min(1,(performance.now()-g)/1100);if(x.style.strokeDashoffset=264*(1-p),p>=1){o(f.hold),a(),d.classList.add("hit");return}requestAnimationFrame(m)};e("hold",f.hold),m()}else if(f.lev)d.setPointerCapture(u.pointerId),s={k:"lev",b:d,id:f.lev,max:+f.max},c(u);else if(f.crank){d.setPointerCapture(u.pointerId);let x=d.getBoundingClientRect();s={k:"crank",b:d,id:f.crank,cx:x.left+x.width/2,cy:x.top+x.height/2,a:null,sum:0},l(u)}});let a=()=>{if(i){i.b.classList.remove("down");let u=i.b.querySelector(".ring");u.style.strokeDashoffset=264,i=null}},c=u=>{let d=s.b.querySelector(".slot").getBoundingClientRect(),f=(u.clientX-d.left)/d.width,x=Math.max(0,Math.min(s.max,Math.round(f*s.max)));x!==+(t.c[s.id]||0)&&r(s.id,x)},l=u=>{let d=Math.atan2(u.clientX-s.cx,-(u.clientY-s.cy));if(s.a!==null){let f=d-s.a;if(f>Math.PI&&(f-=6.283),f<-Math.PI&&(f+=6.283),s.sum+=f,s.b.rot=(s.b.rot||0)+f,s.b.querySelector(".arm").style.transform=`rotate(${s.b.rot}rad)`,Math.floor(Math.abs(s.sum)/6.283)>=1){s.sum=0,o(s.id);let g=s.b.querySelectorAll(".cdots i"),m=s.b.n=((s.b.n||0)+1)%3;g.forEach((p,v)=>p.classList.toggle("on",v<m))}else e("crank",s.id)}s.a=d};n.addEventListener("pointermove",u=>{s&&(s.k==="lev"?c(u):l(u))});let h=()=>{s=null,a()};n.addEventListener("pointerup",h),n.addEventListener("pointercancel",h),n.addEventListener("pointerleave",u=>{i&&u.target===n&&a()})}var rt=n=>document.querySelector(n),jS=n=>[...document.querySelectorAll(n)],QS=n=>Array.from({length:n},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),yi=n=>n[Math.random()*n.length|0],Ga=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n},Ks=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Qs=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},oe=sessionStorage.getItem("cc-pid");oe||(oe=QS(10),sessionStorage.setItem("cc-pid",oe));var uo=()=>(Qs("lf-nick")||"Penguin").slice(0,12),lo=(n,t,e)=>n.some(i=>i[0]===t)?t:e,Va=(()=>{let n={};try{n=JSON.parse(Qs("lf-fit"))||{}}catch{}return{h:lo(Tf,n.h,"none"),p:lo(Ef,n.p,"solid"),x:lo(Af,n.x,"none")}})(),_i=[{n:"Director",b:"Command Igloo",c:"#f2b61f",st:["Throne","Signal Deck","Launch Pad"],k:["knob","compass","hold","button","lever","toggle"],w:["Vision Beam","Board Bell","Pivot Lever","Crown Polish","Mission Gong","Speech Mic","Flag Hoist","Investor Wave","Throne Warmer","Synergy Scepter","Season Drum","Founder Flag","Launch Key","Royal Fan"]},{n:"Engineer",b:"Generator Shed",c:"#e8413c",st:["Boiler","Fuse Box","Pipe Works"],k:["lever","toggle","crank","knob","button","thermo"],w:["Fish Cannon","Snow Compiler","Krill Throttle","Bug Net","Deploy Sled","Frost Firewall","Beak Bot","Debug Flipper","Robo Waddle","Cache Freezer","Boiler Valve","Turbine Brake","Fuse Twelve","Pipe Wrench"]},{n:"Comms",b:"Radio Mast",c:"#2f7df0",st:["Radio Desk","Dish Roof","Telegraph"],k:["tuner","compass","morse","toggle","knob","button"],w:["Radio Dial","Satellite Dish","Hype Horn","Morse Key","Billboard Glow","Viral Waddle","Snowstagram Filter","Slogan Mixer","Ad Blimp","Meme Machine","Jingle Organ","Static Scrubber","Signal Booster","Echo Chamber"]},{n:"Fish Keeper",b:"Fish Depot",c:"#1fb574",st:["Weigh Station","Loading Dock","Vault"],k:["scale","crates","knob","lever","button","toggle"],w:["Fish Vault","Krill Futures","Herring Hedge","Burn Valve","Cod Coupons","Tax Glacier","Runway Ruler","Salmon Shares","Coin Flipper","Audit Lamp","Budget Blender","Profit Pump","Fish Scale","Crate Crane"]},{n:"People & Ops",b:"Bunkhouse",c:"#f27a2c",st:["Bunk Room","Mess Hall","Heater Room"],k:["thermo","toggle","knob","button","crates","lever"],w:["Huddle Heater","Nap Schedule","Snack Chute","Hiring Slide","Morale Mittens","Igloo Wi-Fi","Fish Pizza Oven","Waddle Desk","Culture Kazoo","Molting Leave","Badge Printer","Cocoa Glacier","Bunk Bell","Sock Dryer"]},{n:"Scientist",b:"Lab Dome",c:"#b25be8",st:["Microscope","Core Drill","Sample Lab"],k:["lever","crank","toggle","tuner","hold","knob"],w:["Microscope Focus","Ice Core Drill","Sample Mixer","Krill Counter","Aurora Lamp","Balloon Winch","Petri Fridge","Plankton Zoom","Gizmo Lever","Data Igloo","Spectro Dial","Lab Goggles","Beaker Bubbler","Tide Gauge"]}],tw=["Launch the weather balloon","Send the supply signal","Fire up the aurora lamp","Ship the fish export","Survive the board meeting","Pitch the walrus investors","Restart the big generator","Beam the quarterly report"],wd=n=>"\u{1F41F}"+(n>=1e12?(n/1e12).toFixed(1)+"T":n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?Math.round(n/1e3)+"K":Math.round(n)),oo,Xe=(n,t=.09,e="square",i=.05)=>{try{oo||=new(window.AudioContext||window.webkitAudioContext);let s=oo.createOscillator(),r=oo.createGain();s.type=e,s.frequency.value=n,r.gain.value=i,r.gain.exponentialRampToValueAtTime(1e-4,oo.currentTime+t),s.connect(r).connect(oo.destination),s.start(),s.stop(oo.currentTime+t)}catch{}},ps=n=>{try{navigator.vibrate?.(n)}catch{}},Og=new Proxy({},{get:(n,t)=>t==="beast"?()=>{Xe(90,.5,"sawtooth",.08)}:()=>{}}),qi=null,De=!1,I=null,Yg=0,vd=0,mn={c:{},t:{},h:0,l:0},vi=()=>I&&I.host===oe;function ms(){Qn.publish({pid:oe,nick:uo(),fit:Va,code:De?null:qi,in:mn,g:vi()&&!De?I:null})}var Td=()=>Qn.peers().filter(n=>n.code===qi),ew={c:{},t:{},h:0,l:0};function Yi(n){return n===oe?mn:Qn.peers().find(e=>e.pid===n)?.in||ew}var nw=()=>Date.now()+Yg,Ed=n=>(I.P[n]||[]).flatMap(t=>t.c),iw=(n,t)=>Ed(n).find(e=>e.i===t);function $g(){I={host:oe,ph:"lobby",pl:[],q:0,run:10,prog:0,tgt:0,ok:0,miss:0,val:0,P:{},I:{},M:null,E:null,nev:0,nmis:0,lead:null,fx:{},now:Date.now()}}var Nh=(n,t,e={})=>({id:n,n:String(t||"Penguin").slice(0,12),h:lo(Tf,e.h,"none"),p:lo(Ef,e.p,"solid"),x:lo(Af,e.x,"none")});function sw(n){let t={};return I.pl.forEach((e,i)=>{let s=_i[e.r],r=De?Ga(Object.keys(ro)).slice(0,6):Ga(s.k),o=Ga(De?_i.flatMap(c=>c.w):s.w),a=De?Ga(_i.flatMap(c=>c.st)).slice(0,3):s.st;t[e.id]=a.map((c,l)=>({n:c,c:[0,1].map(h=>{let u=r[l*2+h];return{i:`${n}${i}${l}${h}`,n:o[l*2+h],k:u,...u==="knob"?{o:Math.random()*6|0}:{}}})}))}),t}function Oh(n){let t=I.pl.length,e=Date.now();I.q=n,I.prog=0,I.ph="play",I.I={},I.E=null,I.M=null,I.fx={},I.tgt=De?8+n*3:6+t*5+n*3,I.lead=De?oe:I.pl[(n-1)%t].id,I.P=sw(n),I.nev=e+(n>=2?13e3+Math.random()*8e3:1e13),I.nmis=e+(De||t<2?1e13:9e3),I.pl.forEach((i,s)=>js(i.id,e+3e3+s*700))}var rw=()=>Math.max(5e3,12500-I.q*900),ow=(n,t)=>+(Yi(n).c[t.i]||0);function aw(){let n=new Set(Object.values(I.I).filter(Boolean).map(t=>t.c));return I.M?.reqs.forEach(t=>n.add(t.c)),n}function Zg(n){let t=aw(),e=[];for(let i of I.pl)for(let s of Ed(i.id))!t.has(s.i)&&n(i.id,s)&&e.push([i.id,s]);return e}function Jg(n,t){let e=ow(n,t),i=Uh(t);if(i==="tap")return Math.random()*4|0;if(i==="tog")return e?0:1;let s;do s=Math.random()*Ng(t)|0;while(s===e);return s}function js(n,t=Date.now()){if(I.M&&I.M.lead===n){I.I[n]=null;return}let e=Zg(()=>!0);if(!e.length){I.I[n]=null;return}let i=e.filter(([l])=>l!==n),s=e.filter(([l])=>l===n),[r,o]=i.length&&(Math.random()<.8||!s.length)?yi(i):yi(s),a=Jg(r,o),c=rw();I.I[n]={c:o.i,o:r,v:a,b:+(Yi(r).t[o.i]||0),n:Ug(o),x:yd(o,a),s:t,e:t+c,d:c}}var zg=(n,t,e,i,s)=>{let r=iw(n,t);if(!r)return!1;let o=Yi(n);return Uh(r)==="tap"?+(o.t[t]||0)-i>=s:+(o.c[t]||0)===e};function lw(n){I.pl=I.pl.filter(t=>t.id!==n),delete I.P[n],delete I.I[n];for(let t in I.I)I.I[t]&&I.I[t].o===n&&js(t);I.M&&(I.M.lead===n||I.M.reqs.some(t=>t.o===n))&&(I.M=null),I.lead===n&&I.pl.length&&(I.lead=I.pl[0].id),I.pl.length||(I.ph="over")}function cw(n){let t=I.lead,e=I.pl.length,i=Zg((o,a)=>(o!==t||e<2)&&Uh(a)!=="tap"),s=[];for(let[o,a]of Ga(i)){if(s.length>=(e>3?3:2))break;if(s.some(l=>l.o===o)&&i.some(([l])=>!s.some(h=>h.o===l)))continue;let c=Jg(o,a);s.push({c:a.i,o,v:c,x:yd(a,c),r:I.pl.findIndex(l=>l.id===o),d:0})}if(s.length<2){I.nmis=n+5e3;return}let r=Math.max(16e3,26e3-I.q*900);I.M={lead:t,m:yi(tw),reqs:s,s:n,e:n+r,d:r},I.I[t]=null,I.nmis=n+1e13}function hw(){let n=Date.now(),t=I.pl.map(r=>r.id),e=["seal","blizzard","crack","skua"];I.q>=3&&t.length>1&&e.push("orca","orca");let i=yi(e),s=yi(t);if(i==="orca"||i==="seal"){let r=i==="orca"?6500:7e3;I.E={k:i,e:n+r,t:s,b:Object.fromEntries(t.map(o=>[o,i==="orca"?Yi(o).h:Yi(o).l]))};for(let o in I.I)I.I[o]&&(I.I[o].e+=r);I.M&&(I.M.e+=r)}else if(i==="skua"){let r=yi(Ed(s));I.E={k:i,e:n+12e3,t:s,c:r?.i}}else I.E={k:i,e:n+(i==="blizzard"?14e3:11e3),t:s};I.nev=n+17e3+Math.random()*12e3-Math.min(6e3,I.q*700)}function uw(){if(!vi())return;let n=Date.now(),t=!1;if(I.ph==="lobby"){let e=[Nh(oe,uo(),Va),...Td().filter(i=>!i.g&&Qn.age(i.pid)<15e3).map(i=>Nh(i.pid,i.nick,i.fit))].slice(0,6);JSON.stringify(e)!==JSON.stringify(I.pl)&&(I.pl=e,t=!0)}else if(I.ph==="play"){if(!De)for(let i of[...I.pl])i.id!==oe&&Qn.age(i.id)>2e4&&(lw(i.id),t=!0);let e=i=>25e4*I.q*I.q*(1+I.pl.length/3)*i;for(let i of I.pl){let s=I.I[i.id];if(!s){I.M&&I.M.lead===i.id||(js(i.id),t=!0);continue}n<s.s||(zg(s.o,s.c,s.v,s.b,s.n)?(I.prog++,I.ok++,I.val+=e(1),I.fx[i.id]={k:"ok",t:n,o:s.o},js(i.id),t=!0):n>s.e&&(I.run--,I.miss++,I.fx[i.id]={k:"miss",t:n,o:s.o},js(i.id),t=!0))}if(I.M){let i=I.M,s=!0;for(let r of i.reqs){let o=zg(r.o,r.c,r.v)?1:0;o!==r.d&&(r.d=o,t=!0),o||(s=!1)}s?(I.prog+=3,I.ok++,I.val+=e(4),I.fx._={k:"mission",t:n,m:i.m},I.M=null,js(i.lead,n+800),I.nmis=n+15e3+Math.random()*9e3,t=!0):n>i.e&&(I.run-=2,I.miss++,I.fx._={k:"missionmiss",t:n,m:i.m},I.M=null,js(i.lead,n+800),I.nmis=n+15e3+Math.random()*9e3,t=!0)}else n>I.nmis&&(cw(n),t=!0);if(I.E){let i=I.E;if(i.k==="orca"||i.k==="seal"){let s=i.k==="orca"?1:5;I.pl.every(o=>(i.k==="orca"?Yi(o.id).h:Yi(o.id).l)-(i.b[o.id]??0)>=s)?(I.E=null,I.prog++,I.fx._={k:i.k+"ok",t:n,p:i.t},t=!0):n>i.e&&(I.run-=i.k==="orca"?2:1,I.E=null,I.fx._={k:i.k+"miss",t:n,p:i.t},t=!0)}else n>i.e&&(I.E=null,t=!0)}else n>I.nev&&(hw(),t=!0);I.run<=0?(I.run=0,I.ph="over",t=!0):I.prog>=I.tgt&&(I.ph="q",I.qe=n+5500,I.run=Math.min(10,I.run+2),I.val*=1.25,I.M=null,I.E=null,t=!0)}else I.ph==="q"&&n>I.qe&&(Oh(I.q+1),t=!0);(t||n-I.now>1e3)&&(I.now=n,De||ms(),tr())}setInterval(uw,90);Qn.onChange(()=>{if(!qi||vi()||De)return;let n=Td().find(t=>t.g&&t.g.host===t.pid);n&&n.g.now!==vd&&(vd=n.g.now,Yg=n.g.now-Date.now(),I=n.g,tr())});var bn={fx:{},run:10,q:0,ph:"",E:""},Fh=!1;function tr(){if(!I)return;for(let i of I.pl){let s=I.fx?.[i.id],r=bn.fx[i.id];s&&(!r||r.t!==s.t)&&kg(i.id,s)}let n=I.fx?._,t=bn.fx._;n&&(!t||t.t!==n.t)&&kg(null,n),bn.fx=JSON.parse(JSON.stringify(I.fx||{})),I.ph!==bn.ph&&dw(bn.ph,I.ph),(I.run!==bn.run||I.q!==bn.q)&&(za(I.ph==="lobby"?10:I.run,Math.max(1,I.q)),I.run<bn.run&&I.ph!=="lobby"&&(Xe(110,.4,"sawtooth",.07),ps(150)),bn.run=I.run,bn.q=I.q);let e=I.E?I.E.k+I.E.e:"";e!==bn.E&&(fw(I.E),bn.E=e),zh()}var co=n=>I?I.pl.findIndex(t=>t.id===n):-1;function kg(n,t){let e=co(n),i=co(t.o);if(t.k==="ok")i>=0&&md(i,!0),Sn[e]&&Sn[e].emote(yi([0,3,5])),i>=0&&Sn[i]&&i!==e&&Sn[i].emote(yi([0,2,4])),n===oe&&(Xe(880,.08),setTimeout(()=>Xe(1320,.1),70),Wg("ok"));else if(t.k==="miss")i>=0&&md(i,!1),Sn[e]&&Sn[e].emote(1),n===oe&&(Xe(160,.25,"sawtooth"),ps(120),Wg("miss"));else if(t.k==="mission"){gd(),Cg(),Wm(0,0,90),Sn.forEach(s=>s?.emote(yi([0,3,5]))),xi(`Mission done: ${t.m}!`),Qg(3500);for(let s=0;s<4;s++)setTimeout(()=>Xe(523+s*131,.15,"triangle",.07),s*110)}else t.k==="missionmiss"?(xi(`Mission failed: ${t.m}. The ice cracked`),Sn.forEach(s=>s?.emote(1)),ps(250)):t.k==="orcaok"?(Rh("miss"),xi("Huddle held! The orca missed"),Xe(660,.1),setTimeout(()=>Xe(990,.15),90)):t.k==="orcamiss"?(Rh("miss"),Vi("CRUNCH!",0,3,0,2.6),xi("The orca took a bite of the ice!"),ps(300)):t.k==="sealok"?(Ra(),xi("The seal slid away"),Xe(700,.1)):t.k==="sealmiss"&&(Ra(),xi("The seal broke the ice"),ps(200))}function fw(n){if(Gf(n&&n.k==="blizzard"?2:0),!n){Ra(),Cd(),rt("#panelWrap").classList.remove("flip");return}let t=co(n.t),e=Sn[t];if(n.k==="orca"&&e&&(fd(0,e,Og),Qg(2600,t)),n.k==="skua"&&e&&(fd(2,e,Og),setTimeout(()=>{I?.E?.k==="skua"&&Rh("miss")},2200)),n.k==="seal"&&e){let i=Js(t),s=1.4;qm([Math.cos(i)*s,Math.sin(i)*s,0]),Ym()}n.k==="crack"&&(vt.shake=.35),n.t===oe&&(n.k==="blizzard"&&Mw(),n.k==="crack"&&(rt("#panelWrap").classList.add("flip"),xi("Ice crack! Your console flipped. Turn your phone around")),n.k==="skua"&&xi("A skua stole one of your labels!"))}function dw(n,t){if(bn.ph=t,t==="q"){for(let e=0;e<3;e++)setTimeout(()=>Xe([523,659,784][e],.15),e*120);gd(),I.q>=3&&!Fh&&!De&&(Fh=!0,Qs("lf-wins",String((+Qs("lf-wins")||0)+1)),xi("+1 Pen Island win toward new outfits"))}if(t==="over"){Xe(110,.6,"triangle",.08);let e=Math.max(0,I.q-1);Qs("cc-best",Math.max(e,+Qs("cc-best")||0))}t==="play"&&(kn=0,ho="")}var Sn=[],ka=[];function Kg(){let n=I?I.pl:[{id:oe,n:uo(),...Va}];for(let t=0;t<6;t++){let e=n[t],i=Sn[t];if(e&&(!i||i.who!==e.id+e.h+e.p+e.x)){i?.dispose();let s=new Sh(t,{h:e.h,p:e.p,x:e.x});s.who=e.id+e.h+e.p+e.x;let[r,o]=pd(t,Tg);s.x=r,s.z=o,s.yaw=s.face=Math.atan2(r,o),Sn[t]=s,ka[t]||=km(),ka[t].visible=!0,ka[t].position.set(r,.008,o)}else!e&&i&&(i.dispose(),Sn[t]=null,ka[t]&&(ka[t].visible=!1))}Ag(n.length)}var Bh=new L(0,9,16),Gg=new L(0,.6,0),ao=new L,jg=0,Md=-1;function Qg(n,t=-1){jg=performance.now()+n,Md=t}function pw(n,t){let e=co(oe),i=I&&I.ph==="play"&&e>=0,s=performance.now()<jg,r,o,a=46;if(i&&!s){let u=Js(e),d=[Math.cos(u),Math.sin(u)];r=[d[0]*11.8+d[1]*2,6.6,d[1]*11.8-d[0]*2],o=[d[0]*2.9,.75,d[1]*2.9],a=46}else if(s&&Md>=0){let u=Js(Md),d=[Math.cos(u),Math.sin(u)];r=[d[0]*9+d[1]*3,5.5,d[1]*9-d[0]*3],o=[d[0]*4,.6,d[1]*4]}else{let u=n*.06+1.1;r=[Math.cos(u)*15.5,9.5,Math.sin(u)*15.5],o=[0,.4,0],a=I?.ph==="play"?48:44}let c=1-Math.exp(-t*2.2);Bh.lerp(ao.set(...r),c),Gg.lerp(ao.set(...o),c),vt.track={p:Bh.toArray(),l:Gg.toArray(),w:1,fov:a};let l=rt("#sheet"),h=l&&!l.hidden?l.offsetHeight:0;vt.pad={t:0,b:h*.92,r:0}}function mw(){let n=I?I.pl:[],t="";n.forEach((i,s)=>{let r=Sn[s];if(!r||(ao.set(r.x,1.78+re.position.y,r.z).project(ke),ao.z>1))return;let o=(ao.x*.5+.5)*innerWidth,a=(-ao.y*.5+.5)*innerHeight,c=I&&I.ph!=="lobby"&&I.lead===i.id;t+=`<div class="tag${i.id===oe?" me":""}${c?" lead":""}" style="--c:${_i[s].c};transform:translate(${o.toFixed(0)}px,${a.toFixed(0)}px) translate(-50%,-100%)">${c?"<em>Chief</em>":""}${Ks(i.n)}<small>${_i[s].n}</small></div>`});let e=rt("#tags");e.innerHTML!==t&&(e.innerHTML=t)}function ds(n){Wh(!!I&&I.ph==="play"),jS(".pane").forEach(t=>t.hidden=t.id!==n),rt("#sheet").hidden=!n,rt("#title").hidden=n!=="home",rt("#hud").hidden=!(I&&(I.ph==="play"||I.ph==="q"))}var ho="",kn=0;function zh(){if(!I)return;let n=I.ph;if(n==="lobby")ds("lobby"),bd();else if(n==="play"){if(co(oe)<0){ds("lobby"),bd(),rt("#lobT").textContent="This crew is already playing. Wait for the next round.";return}ds("play"),xw()}else n==="q"?(ds("qscr"),yw()):n==="over"&&(ds("over"),_w());gw(),vw()}function gw(){if(!I||I.ph==="lobby")return;let n=I.pl.find(t=>t.id===I.lead);rt("#sL").textContent=`Season ${I.q}`,rt("#cL").textContent=n?`Chief: ${n.id===oe?"you":n.n}`:"",rt("#vL").textContent=wd(I.val),rt("#iceB i").style.width=I.run*10+"%",rt("#iceB").classList.toggle("low",I.run<=3),rt("#prgB i").style.width=Math.min(100,I.prog/Math.max(1,I.tgt)*100)+"%",rt("#pL").textContent=`${I.prog}/${I.tgt}`}function bd(){rt("#cCode").textContent=qi?qi.slice(3):"",rt("#crewL").innerHTML=I.pl.map((t,e)=>`<div class="mate" style="--c:${_i[e].c}"><b>${Ks(t.n)}${t.id===oe?" (you)":""}</b><small>${_i[e].n} \xB7 ${_i[e].b}</small></div>`).join("");let n=I.pl.length;rt("#bStart").hidden=!vi(),rt("#bStart").disabled=n<2,rt("#lobT").textContent=vi()?n<2?"Need at least 2 penguins. Up to 6 can play.":`${n} penguins ready. Same room, sound on!`:"Waiting for the host to start\u2026",rt("#netL").textContent=Qn.connected()?"Live":"Connecting\u2026"}function xw(){let n=I.P[oe]||[],t=co(oe),e=De?{n:"Solo founder",b:"Every station",c:"#f2b61f"}:_i[t];document.documentElement.style.setProperty("--rc",e.c),rt("#roleL").innerHTML=`${Ks(e.n)} <small>${Ks(e.b)}</small>`;let i=n.map(o=>o.c.map(a=>a.i).join()).join("|")+kn;i!==ho&&(ho=i,rt("#tabs").innerHTML=n.map((o,a)=>`<button class="${a===kn?"on":""}" data-tab="${a}">${Ks(o.n)}</button>`).join(""),rt("#panel").innerHTML=n[kn]?Fg(n[kn]):""),n[kn]&&_d(rt("#panel"),n[kn],mn,I.E&&I.E.k==="skua"&&I.E.t===oe?I.E.c:null);let s=I.M,r=s&&s.lead===oe;rt("#mis").hidden=!r,rt("#ord").hidden=!!r,rt("#heads").hidden=!(s&&!r),r&&(rt("#misT").textContent=s.m,rt("#misL").innerHTML=s.reqs.map(o=>`<li class="${o.d?"done":""}" style="--c:${_i[o.r]?.c||"#fff"}"><b>${Ks(I.pl[o.r]?.n||"")}</b> ${Ks(o.x)}</li>`).join(""))}function yw(){let n=I.pl[I.q%Math.max(1,I.pl.length)];rt("#qT").textContent=`Season ${I.q} done!`,rt("#qP").textContent=`The ice grew back a little. ${De?"":`Next Station Chief: ${n?.id===oe?"you":n?.n||""}.`}`,rt("#qS").innerHTML=`<div><small>Valuation</small><b>${wd(I.val)}</b></div><div><small>Ice sheet</small><b>${I.run}/10</b></div><div><small>Orders done</small><b>${I.ok}</b></div><div><small>Missed</small><b>${I.miss}</b></div>`}var Vg="";function _w(){let n=Math.max(0,I.q-1),t=Math.max(n,+Qs("cc-best")||0);if(rt("#oT").textContent=I.pl.length?"The station sank":"The crew left",rt("#oP").textContent=n?`Your crew ran Floe Station for ${n} season${n>1?"s":""}.`:"The station sank in its first season. Shout louder!",rt("#oS").innerHTML=`<div><small>Valuation</small><b>${wd(I.val)}</b></div><div><small>Seasons</small><b>${n}</b></div><div><small>Orders done</small><b>${I.ok}</b></div><div><small>Best ever</small><b>${t}</b></div>`,Vg!==I.ok+":"+I.val&&I.pl.length){Vg=I.ok+":"+I.val;let e=10+n*8+Math.min(40,I.ok),i=Hd({game:"crew",won:n>0&&n>=t,friends:I.pl.length>1,fish:e});rt("#oF").textContent=[`+${e} fish. You have ${Xa()}.`,...i].join(`
`)}rt("#bAgain").hidden=!vi()}var Hg;function Wg(n){let t=rt("#ord");t.classList.remove("ok","miss"),t.offsetWidth,t.classList.add(n),clearTimeout(Hg),Hg=setTimeout(()=>t.classList.remove(n),400)}var Xg;function xi(n){let t=rt("#toast");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout(Xg),Xg=setTimeout(()=>t.classList.remove("on"),2600)}var tx=(n,t)=>{if(n==="set")Xe(320+Math.random()*300,.04);else if(n==="tap")Xe(440,.06),ps(12);else if(n==="hold")Xe(260,.05,"triangle");else if(n==="crank"){Math.random()<.25&&Xe(180+Math.random()*60,.02);return}De||ms(),I?.P[oe]?.[kn]&&_d(rt("#panel"),I.P[oe][kn],mn,null)};Bg(rt("#panel"),mn,tx);rt("#tabs").addEventListener("pointerdown",n=>{let t=n.target.closest("[data-tab]");t&&(kn=+t.dataset.tab,Xe(600,.03,"triangle"),zh())});{let n=null,t=rt("#panel");t.addEventListener("touchstart",e=>{n=e.target.closest("[data-lev],[data-crank],[data-hold]")?null:e.touches[0].clientX},{passive:!0}),t.addEventListener("touchend",e=>{if(n===null||!I?.P[oe])return;let i=e.changedTouches[0].clientX-n;if(Math.abs(i)>70){let s=I.P[oe].length;kn=(kn+(i<0?1:s-1))%s,Xe(600,.03,"triangle"),zh()}n=null})}var Ad=!1,Sd=0;function vw(){let n=I&&I.ph==="play"?I.E:null;if(rt("#orca").hidden=!(n&&n.k==="orca"),n&&n.k==="orca"){let e=Yi(oe).h-(n.b[oe]??0)>=1,i=I.pl.filter(s=>Yi(s.id).h-(n.b[s.id]??0)<1).length;rt("#hud2").classList.toggle("done",e),rt("#hud2").textContent=e?"HUDDLED":"HUDDLE",rt("#orcaN").textContent=vi()||De?`${i} still to huddle`:"Everyone has to tap!"}let t=!!n&&n.k==="seal";t&&rt("#seal").hidden&&(rt("#seal").hidden=!1,ex()),t||(rt("#seal").hidden=!0),document.body.classList.toggle("quake",t)}function ex(){let n=rt("#sealB");n.style.left=20+Math.random()*(innerWidth-150)+"px",n.style.top=innerHeight*.45+Math.random()*(innerHeight*.4)+"px"}rt("#sealB").addEventListener("pointerdown",n=>{n.preventDefault(),mn.l++,Xe(200+mn.l%5*60,.06),ps(15),ex(),De||ms()});rt("#hud2").addEventListener("pointerdown",n=>{n.preventDefault(),mn.h++,Xe(700,.1),ps(30),De||ms(),zh()});function Mw(){Ad=!0,Sd=0;let n=rt("#frost"),t=Math.min(2,devicePixelRatio||1);n.width=innerWidth*t,n.height=innerHeight*t;let e=n.getContext("2d");e.scale(t,t),e.fillStyle="rgba(240,248,252,.96)",e.fillRect(0,0,innerWidth,innerHeight);for(let i=0;i<260;i++)e.fillStyle=`rgba(255,255,255,${Math.random()*.9})`,e.beginPath(),e.arc(Math.random()*innerWidth,Math.random()*innerHeight,2+Math.random()*9,0,7),e.fill();n.hidden=!1,rt("#frostT").hidden=!1}function Cd(){Ad=!1,rt("#frost").hidden=!0,rt("#frostT").hidden=!0}{let n=rt("#frost"),t,e,i=s=>{if(!Ad)return;let r=n.getContext("2d");r.globalCompositeOperation="destination-out",r.lineWidth=70,r.lineCap="round",r.beginPath(),r.moveTo(t??s.clientX,e??s.clientY),r.lineTo(s.clientX,s.clientY),r.stroke(),r.globalCompositeOperation="source-over",Sd+=Math.hypot(s.clientX-(t??s.clientX),s.clientY-(e??s.clientY)),t=s.clientX,e=s.clientY,Sd>innerWidth*9&&Cd()};n.addEventListener("pointerdown",s=>{t=s.clientX,e=s.clientY,i(s)}),n.addEventListener("pointermove",s=>{(s.buttons||s.pointerType==="touch")&&i(s)}),n.addEventListener("pointerup",()=>{t=e=void 0})}var qg=performance.now()/1e3,nx=/[?&]still\b/.test(location.search);function ix(){requestAnimationFrame(ix);let n=performance.now()/1e3,t=Math.min(.1,n-qg);qg=n,Kg(),Sn.forEach((e,i)=>{e&&(e.look=[Bh.x,Bh.z],e.pose(n,t))}),nx||(Rg(n,t),bg(n,t),pw(n,t),Mh(n,t),mw()),bw()}function bw(){if(!I||I.ph!=="play")return;let n=nw();if(I.M&&I.M.lead===oe){let r=Math.max(0,(I.M.e-n)/I.M.d);rt("#misB i").style.width=r*100+"%";return}let t=I.I[oe],e=rt("#ordT");if(!t){e.textContent=I.M?"Listen to the Chief!":"Stand by\u2026",rt("#tm i").style.width="0",rt("#ordS").textContent="";return}if(n<t.s){e.textContent="Get ready\u2026",rt("#ordS").textContent="Read your orders out loud",rt("#tm i").style.width="100%";return}e.dataset.k!==t.c+t.s&&(e.dataset.k=t.c+t.s,e.textContent=t.x,Xe(520,.04,"triangle"));let i=t.o===oe?"This one is on your console!":De?"":"Shout it! Someone else has this control";rt("#ordS").textContent!==i&&(rt("#ordS").textContent=i);let s=Math.max(0,(t.e-n)/t.d);rt("#tm i").style.width=s*100+"%",rt("#tm i").classList.toggle("low",s<.3)}var Sw="BCDFGHJKLMNPQRSTVWXZ",sx=()=>{for(let n of["c","t"])mn[n]={};mn.h=mn.l=0};function rx(n){qi="cc-"+n,De=!1,I=null,vd=0,ho="",Fh=!1,sx(),ds("lobby"),rt("#cCode").textContent=n,rt("#crewL").innerHTML="",rt("#lobT").textContent="Finding the crew\u2026",rt("#bStart").hidden=!0,ms()}var ww=n=>()=>Wd(()=>{let t=rt("#nick");t&&!t.value&&(t.value=vs("lf-nick")),n()});rt("#bNew").onclick=ww(()=>{let n=Array.from({length:4},()=>yi([...Sw])).join("");rx(n),$g(),I.pl=[Nh(oe,uo(),Va)],ms(),tr()});rt("#bJoin").onclick=()=>{let n=rt("#inCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(n.length!==4){xi("Enter the 4-letter crew code");return}rx(n)};rt("#inCode").addEventListener("keydown",n=>{n.key==="Enter"&&rt("#bJoin").click()});rt("#bSolo").onclick=()=>{De=!0,qi=null,ho="",sx(),$g(),I.pl=[Nh(oe,uo(),Va)],I.pl[0].r=0,I.run=10,Oh(1),tr()};rt("#bStart").onclick=()=>{!vi()||I.pl.length<2||(I.pl.forEach((n,t)=>n.r=t),I.run=10,I.ok=I.miss=I.val=0,Oh(1),I.now=Date.now(),ms(),tr())};rt("#bAgain").onclick=()=>{if(vi()){if(ho="",Fh=!1,I.run=10,I.ok=I.miss=I.val=0,De){Oh(1),tr();return}I.ph="lobby",I.q=0,I.now=Date.now(),ms(),tr()}};var Rd=()=>{qi=null,De=!1,I=null,Cd(),Gf(0),Ra(),bn={fx:{},run:10,q:0,ph:"",E:""},za(10,1),Qn.publish({pid:oe,code:null,g:null,in:null}),ds("home")};rt("#bLeave").onclick=Rd;rt("#bHome").onclick=Rd;rt("#bQuit").onclick=()=>{let n=rt("#bQuit");if(n.dataset.sure){delete n.dataset.sure,n.textContent="Quit",Rd();return}n.dataset.sure=1,n.textContent="Tap again",setTimeout(()=>{delete n.dataset.sure,n.textContent="Quit"},2500)};rt("#bBack").onclick=()=>{location.href="./"};setInterval(()=>{if(rt("#netS").textContent=Qn.connected()?`Playing as ${uo()}`:"Connecting to the colony\u2026",qi&&!De&&I&&!vi()){let n=Td().find(t=>t.g&&t.g.host===t.pid);(!n||Qn.age(n.pid)>15e3)&&(rt("#lobT").textContent="Lost the host. Waiting for them to come back\u2026")}I&&I.ph==="lobby"&&bd()},1e3);window.__cc={get g(){return I},pid:oe,me:mn,act:(n,t,e)=>{e?mn.t[n]=(mn.t[n]||0)+e:mn.c[n]=t,tx("set",n)}};(async()=>{let n=rt("#load i"),t=0;va.forEach(e=>e.then(()=>{n.style.width=10+50*++t/va.length+"%"},()=>{})),tg("auto"),Eg(),za(10,1),Kg(),ud(),await Promise.all(va).catch(()=>{}),await Ig(),za(10,1),nx||await ng([...ug()],e=>{n.style.width=60+40*e+"%"}).catch(()=>{}),requestAnimationFrame(ix),rt("#load").classList.add("out"),setTimeout(()=>rt("#load").hidden=!0,500),ds("home")})();export{_i as ROLES};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

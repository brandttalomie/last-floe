var $p=0,tf=1,Qp=2;var ef=1,_c=2,_i=3,Oi=0,xn=1,nn=2,Wi=0,Ns=1,nf=2,sf=3,rf=4,Jp=5,cs=100,Kp=101,jp=102,tm=103,em=104,nm=200,im=201,sm=202,rm=203,Vl=204,Gl=205,om=206,am=207,lm=208,cm=209,hm=210,um=211,fm=212,dm=213,pm=214,vc=0,yc=1,Mc=2,Fs=3,bc=4,Sc=5,wc=6,Tc=7,of=0,mm=1,gm=2,Xi=0,xm=1,_m=2,vm=3,Ec=4,ym=5,Mm=6,bm=7;var af=300,Vs=301,Gs=302,zr=303,Ac=304,Ma=306,hs=1e3,ls=1001,Hl=1002,Sn=1003,Sm=1004;var ba=1005;var gn=1006,Cc=1007;var vi=1008;var ri=1009,lf=1010,cf=1011,kr=1012,Rc=1013,gs=1014,oi=1015,Vr=1016,Ic=1017,Pc=1018,Gr=1020,hf=35902,uf=35899,ff=1021,df=1022,Xn=1023,wr=1026,Hr=1027,Lc=1028,Dc=1029,pf=1030,Uc=1031;var Nc=1033,Sa=33776,wa=33777,Ta=33778,Ea=33779,Fc=35840,Oc=35841,Bc=35842,zc=35843,kc=36196,Vc=37492,Gc=37496,Hc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,$c=37814,Qc=37815,Jc=37816,Kc=37817,jc=37818,th=37819,eh=37820,nh=37821,ih=36492,sh=36494,rh=36495,oh=36283,ah=36284,lh=36285,ch=36286;var qo=2300,Wl=2301,kl=2302,Vu=2400,Gu=2401,Hu=2402;var wm=3200,Tm=3201;var mf=0,Em=1,qi="",ke="srgb",Os="srgb-linear",Yo="linear",ue="srgb";var Us=7680;var Wu=519,Am=512,Cm=513,Rm=514,gf=515,Im=516,Pm=517,Lm=518,Dm=519,Xl=35044,xf=35048;var _f="300 es",ti=2e3,Zo=2001;var Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xp=1234567,Go=Math.PI/180,Tr=180/Math.PI;function pi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function vf(n,t){return(n%t+t)%t}function wx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Tx(n,t,e){return n!==t?(e-n)/(t-n):0}function Ho(n,t,e){return(1-e)*n+e*t}function Ex(n,t,e,i){return Ho(n,t,1-Math.exp(-e*i))}function Ax(n,t=1){return t-Math.abs(vf(n,t*2)-t)}function Cx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Rx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ix(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Px(n,t){return n+Math.random()*(t-n)}function Lx(n){return n*(.5-Math.random())}function Dx(n){n!==void 0&&(xp=n);let t=xp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ux(n){return n*Go}function Nx(n){return n*Tr}function Fx(n){return(n&n-1)===0&&n!==0}function Ox(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function he(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wr={DEG2RAD:Go,RAD2DEG:Tr,generateUUID:pi,clamp:Qt,euclideanModulo:vf,mapLinear:wx,inverseLerp:Tx,lerp:Ho,damp:Ex,pingpong:Ax,smoothstep:Cx,smootherstep:Rx,randInt:Ix,randFloat:Px,randFloatSpread:Lx,seededRandom:Dx,degToRad:Ux,radToDeg:Nx,isPowerOfTwo:Fx,ceilPowerOfTwo:Ox,floorPowerOfTwo:Bx,setQuaternionFromProperEuler:zx,normalize:he,denormalize:jn},K=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),A=Math.atan2(E,p*_);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let v=a*_;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mu.copy(this).projectOnVector(t),this.sub(mu)}reflect(t){return this.sub(mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new D,_p=new zi,Xt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],M=s[4],v=s[7],E=s[2],A=s[5],I=s[8];return r[0]=o*x+a*_+c*E,r[3]=o*m+a*M+c*A,r[6]=o*p+a*v+c*I,r[1]=l*x+h*_+u*E,r[4]=l*m+h*M+u*A,r[7]=l*p+h*v+u*I,r[2]=f*x+d*_+g*E,r[5]=f*m+d*M+g*A,r[8]=f*p+d*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gu.makeScale(t,e)),this}rotate(t){return this.premultiply(gu.makeRotation(-t)),this}translate(t,e){return this.premultiply(gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gu=new Xt;function yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Um(){let n=$o("canvas");return n.style.display="block",n}var vp={};function Er(n){n in vp||(vp[n]=!0,console.warn(n))}function Nm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var yp=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kx(){let n={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Os]:{primaries:t,whitePoint:i,transfer:Yo,toXYZ:yp,fromXYZ:Mp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:yp,fromXYZ:Mp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),n}var ie=kx();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var or,ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{or===void 0&&(or=$o("canvas")),or.width=t.width,or.height=t.height;let s=or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fi(e[i]/255)*255):e[i]=Fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vx=0,Ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xu(s[o].image)):r.push(xu(s[o]))}else r=xu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gx=0,_u=new D,Ye=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ls,s=ls,r=gn,o=vi,a=Xn,c=ri,l=n.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=pi(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=af;Ye.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(d+1)/2,E=(p+1)/2,A=(h+f)/4,I=(u+x)/4,R=(g+m)/4;return M>v&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=I/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=R/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=I/r,s=R/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Ye(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Yl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qo=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(t.matrixWorld),this.union(dl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),pl.subVectors(this.max,Lo),ar.subVectors(t.a,Lo),lr.subVectors(t.b,Lo),cr.subVectors(t.c,Lo),ns.subVectors(lr,ar),is.subVectors(cr,lr),Is.subVectors(ar,cr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Is.z,Is.y,ns.z,0,-ns.x,is.z,0,-is.x,Is.z,0,-Is.x,-ns.y,ns.x,0,-is.y,is.x,0,-Is.y,Is.x,0];return!vu(e,ar,lr,cr,pl)||(e=[1,0,0,0,1,0,0,0,1],!vu(e,ar,lr,cr,pl))?!1:(ml.crossVectors(ns,is),e=[ml.x,ml.y,ml.z],vu(e,ar,lr,cr,pl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,dl=new Hn,ar=new D,lr=new D,cr=new D,ns=new D,is=new D,Is=new D,Lo=new D,pl=new D,ml=new D,Ps=new D;function vu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ps.fromArray(n,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=t.dot(Ps),l=e.dot(Ps),h=i.dot(Ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Hx=new Hn,Do=new D,yu=new D,ni=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Do,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(yu)),this.expandByPoint(Do.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pi=new D,Mu=new D,gl=new D,ss=new D,bu=new D,xl=new D,Su=new D,Cr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mu.copy(t).add(e).multiplyScalar(.5),gl.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gl),a=ss.dot(this.direction),c=-ss.dot(gl),l=ss.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mu).addScaledVector(gl,f),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){bu.subVectors(e,t),xl.subVectors(i,t),Su.crossVectors(bu,xl);let o=this.direction.dot(Su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,t);let c=a*this.direction.dot(xl.crossVectors(ss,xl));if(c<0)return null;let l=a*this.direction.dot(bu.cross(ss));if(l<0||c+l>o)return null;let h=-a*ss.dot(Su);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wx,t,Xx)}lookAt(t,e,i){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),rs.crossVectors(i,Cn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),rs.crossVectors(i,Cn)),rs.normalize(),_l.crossVectors(Cn,rs),s[0]=rs.x,s[4]=_l.x,s[8]=Cn.x,s[1]=rs.y,s[5]=_l.y,s[9]=Cn.y,s[2]=rs.z,s[6]=_l.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],M=i[7],v=i[11],E=i[15],A=s[0],I=s[4],R=s[8],w=s[12],b=s[1],P=s[5],N=s[9],z=s[13],G=s[2],q=s[6],W=s[10],et=s[14],k=s[3],ht=s[7],mt=s[11],Mt=s[15];return r[0]=o*A+a*b+c*G+l*k,r[4]=o*I+a*P+c*q+l*ht,r[8]=o*R+a*N+c*W+l*mt,r[12]=o*w+a*z+c*et+l*Mt,r[1]=h*A+u*b+f*G+d*k,r[5]=h*I+u*P+f*q+d*ht,r[9]=h*R+u*N+f*W+d*mt,r[13]=h*w+u*z+f*et+d*Mt,r[2]=g*A+x*b+m*G+p*k,r[6]=g*I+x*P+m*q+p*ht,r[10]=g*R+x*N+m*W+p*mt,r[14]=g*w+x*z+m*et+p*Mt,r[3]=_*A+M*b+v*G+E*k,r[7]=_*I+M*P+v*q+E*ht,r[11]=_*R+M*N+v*W+E*mt,r[15]=_*w+M*z+v*et+E*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,E=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,A=e*_+i*M+s*v+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=_*I,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*I,t[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*I,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*I,t[4]=M*I,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*I,t[8]=v*I,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*I,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*I,t[12]=E*I,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*I,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=c*l,M=c*h,v=c*u,E=i.x,A=i.y,I=i.z;return s[0]=(1-(x+p))*E,s[1]=(d+v)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+M)*I,s[9]=(m-_)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),a=hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let l=1/r,h=1/o,u=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ti,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ti)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ti,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ti)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},hr=new D,Jn=new de,Wx=new D(0,0,0),Xx=new D(1,1,1),rs=new D,_l=new D,Cn=new D,bp=new de,Sp=new zi,ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qx=0,wp=new D,ur=new zi,Li=new de,vl=new D,Uo=new D,Yx=new D,Zx=new zi,Tp=new D(1,0,0),Ep=new D(0,1,0),Ap=new D(0,0,1),Cp={type:"added"},$x={type:"removed"},fr={type:"childadded",child:null},wu={type:"childremoved",child:null},Oe=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ii,i=new zi,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Xt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Tp,t)}rotateY(t){return this.rotateOnAxis(Ep,t)}rotateZ(t){return this.rotateOnAxis(Ap,t)}translateOnAxis(t,e){return wp.copy(t).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tp,t)}translateY(t){return this.translateOnAxis(Ep,t)}translateZ(t){return this.translateOnAxis(Ap,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vl.copy(t):vl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Uo,vl,this.up):Li.lookAt(vl,Uo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Li),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cp),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($x),wu.child=t,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cp),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t,Yx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Zx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new D(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new D,Di=new D,Tu=new D,Ui=new D,dr=new D,pr=new D,Rp=new D,Eu=new D,Au=new D,Cu=new D,Ru=new Ee,Iu=new Ee,Pu=new Ee,Ni=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),Di.subVectors(i,e),Tu.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Di),c=Kn.dot(Tu),l=Di.dot(Di),h=Di.dot(Tu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ru.setScalar(0),Iu.setScalar(0),Pu.setScalar(0),Ru.fromBufferAttribute(t,e),Iu.fromBufferAttribute(t,i),Pu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ru,r.x),o.addScaledVector(Iu,r.y),o.addScaledVector(Pu,r.z),o}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),Di.subVectors(t,e),Kn.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Kn.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),pr.subVectors(r,i),Eu.subVectors(t,i);let c=dr.dot(Eu),l=pr.dot(Eu);if(c<=0&&l<=0)return e.copy(i);Au.subVectors(t,s);let h=dr.dot(Au),u=pr.dot(Au);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(dr,o);Cu.subVectors(t,r);let d=dr.dot(Cu),g=pr.dot(Cu);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(pr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Rp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Rp,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},yl={h:0,s:0,l:0};function Lu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=vf(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Lu(o,r,t+1/3),this.g=Lu(o,r,t),this.b=Lu(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Fm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ie.workingToColorSpace(an.copy(this),t),Math.round(Qt(an.r*255,0,255))*65536+Math.round(Qt(an.g*255,0,255))*256+Math.round(Qt(an.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(an.copy(this),e);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=ke){ie.workingToColorSpace(an.copy(this),t);let e=an.r,i=an.g,s=an.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(yl);let i=Ho(os.h,yl.h,e),s=Ho(os.s,yl.s,e),r=Ho(os.l,yl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new bt;bt.NAMES=Fm;var Qx=0,gi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Ns,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Gl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new D,Ml=new K,Jx=0,Te=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ml.fromBufferAttribute(this,e),Ml.applyMatrix3(t),this.setXY(e,Ml.x,Ml.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}};var Jo=class extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ko=class extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ot=class extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kx=0,Vn=new de,Du=new Oe,mr=new D,Rn=new Hn,No=new Hn,je=new D,le=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?Ko:Jo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return Du.lookAt(t),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Rn.min,No.min),Rn.expandByPoint(je),je.addVectors(Rn.max,No.max),Rn.expandByPoint(je)):(Rn.expandByPoint(No.min),Rn.expandByPoint(No.max))}Rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(mr.fromBufferAttribute(t,l),je.add(mr)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;let l=new D,h=new D,u=new D,f=new K,d=new K,g=new K,x=new D,m=new D;function p(R,w,b){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(x),a[w].add(x),a[b].add(x),c[R].add(m),c[w].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,w=_.length;R<w;++R){let b=_[R],P=b.start,N=b.count;for(let z=P,G=P+N;z<G;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new D,v=new D,E=new D,A=new D;function I(R){E.fromBufferAttribute(s,R),A.copy(E);let w=a[R];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(A,w);let P=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,w=_.length;R<w;++R){let b=_[R],P=b.start,N=b.count;for(let z=P,G=P+N;z<G;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ip=new de,Ls=new Cr,bl=new ni,Pp=new D,Sl=new D,wl=new D,Tl=new D,Uu=new D,El=new D,Lp=new D,Al=new D,Zt=class extends Oe{constructor(t=new le,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Uu.fromBufferAttribute(u,t),o?El.addScaledVector(Uu,h):El.addScaledVector(Uu.sub(e),h))}e.add(El)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(bl.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(bl,Pp)===null||Ls.origin.distanceToSquared(Pp)>(t.far-t.near)**2))&&(Ip.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(Ip),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let A=a.getX(v),I=a.getX(v+1),R=a.getX(v+2);s=Cl(this,p,t,i,l,h,u,A,I,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Cl(this,o,t,i,l,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let A=v,I=v+1,R=v+2;s=Cl(this,p,t,i,l,h,u,A,I,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,M=m+1,v=m+2;s=Cl(this,o,t,i,l,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jx(n,t,e,i,s,r,o,a){let c;if(t.side===xn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;Al.copy(a),Al.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Al);return l<e.near||l>e.far?null:{distance:l,point:Al.clone(),object:n}}function Cl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Sl),n.getVertexPosition(c,wl),n.getVertexPosition(l,Tl);let h=jx(n,t,e,i,Sl,wl,Tl,Lp);if(h){let u=new D;Ni.getBarycoord(Lp,Sl,wl,Tl,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,c,l,u,new K)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,c,l,u,new K)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Ni.getNormal(Sl,wl,Tl,f.normal),h.face=f,h.barycoord=u}return h}var Wn=class n extends le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function g(x,m,p,_,M,v,E,A,I,R,w){let b=v/I,P=E/R,N=v/2,z=E/2,G=A/2,q=I+1,W=R+1,et=0,k=0,ht=new D;for(let mt=0;mt<W;mt++){let Mt=mt*P-z;for(let Nt=0;Nt<q;Nt++){let qt=Nt*b-N;ht[x]=qt*_,ht[m]=Mt*M,ht[p]=G,l.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[p]=A>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Nt/I),u.push(1-mt/R),et+=1}}for(let mt=0;mt<R;mt++)for(let Mt=0;Mt<I;Mt++){let Nt=f+Mt+q*mt,qt=f+Mt+q*(mt+1),ce=f+(Mt+1)+q*(mt+1),ne=f+(Mt+1)+q*mt;c.push(Nt,qt,ne),c.push(qt,ce,ne),k+=6}a.addGroup(d,k,w),d+=k,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=Hs(n[e]);for(let s in i)t[s]=i[s]}return t}function t_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Mf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Om={clone:Hs,merge:un},e_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=t_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},jo=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new D,Dp=new K,Up=new K,ln=class extends jo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Dp,Up),e.subVectors(Up,Dp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gr=-90,xr=1,$l=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new ln(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new ln(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new ln(gr,xr,t,e);a.layers=this.layers,this.add(a);let c=new ln(gr,xr,t,e);c.layers=this.layers,this.add(c);let l=new ln(gr,xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ta=class extends Ye{constructor(t=[],e=Vs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ql=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Wi});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=gn),new $l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Fe=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},i_={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ea=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},na=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ia=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new D,Pr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},us=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,Fo=new D,vr=new D,yr=new D,Mr=new K,Oo=new K,Bm=new de,Rl=new D,Bo=new D,Il=new D,Np=new K,Nu=new K,Fp=new K,ki=class extends Oe{constructor(t=new us){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ia(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Pr(i,3,0,!1)),_r.setAttribute("uv",new Pr(i,2,3,!1))}this.geometry=_r,this.material=t,this.center=new K(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),Bm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Pl(Rl.set(-.5,-.5,0),yr,o,vr,s,r),Pl(Bo.set(.5,-.5,0),yr,o,vr,s,r),Pl(Il.set(.5,.5,0),yr,o,vr,s,r),Np.set(0,0),Nu.set(1,0),Fp.set(1,1);let a=t.ray.intersectTriangle(Rl,Bo,Il,!1,Fo);if(a===null&&(Pl(Bo.set(-.5,.5,0),yr,o,vr,s,r),Nu.set(0,1),a=t.ray.intersectTriangle(Rl,Il,Bo,!1,Fo),a===null))return;let c=t.ray.origin.distanceTo(Fo);c<t.near||c>t.far||e.push({distance:c,point:Fo.clone(),uv:Ni.getInterpolation(Fo,Rl,Bo,Il,Np,Nu,Fp,new K),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pl(n,t,e,i,s,r){Mr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Oo.x=r*Mr.x-s*Mr.y,Oo.y=s*Mr.x+r*Mr.y):Oo.copy(Mr),n.copy(t),n.x+=Oo.x,n.y+=Oo.y,n.applyMatrix4(Bm)}var Lr=class extends Ye{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Sn,h=Sn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends Te{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new de,Op=new de,Ll=[],Bp=new Hn,s_=new de,zo=new Zt,ko=new ni,fs=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,s_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),Bp.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(Bp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),ko.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(i),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),Op.multiplyMatrices(i,br),zo.matrixWorld=Op,zo.raycast(t,Ll);for(let o=0,a=Ll.length;o<a;o++){let c=Ll[o];c.instanceId=r,c.object=this,e.push(c)}Ll.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Lc,oi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fu=new D,r_=new D,o_=new Xt,Gn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Fu.subVectors(i,e).cross(r_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Fu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||o_.getNormalMatrix(t),s=this.coplanarPoint(Fu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new ni,a_=new K(.5,.5),Dl=new D,Ur=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,p-g,E-_).normalize(),s[1].setComponents(l+o,d+h,p+g,E+_).normalize(),s[2].setComponents(l+a,d+u,p+x,E+M).normalize(),s[3].setComponents(l-a,d-u,p-x,E-M).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,E-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,E-v).normalize(),e===ti)s[5].setComponents(l+c,d+f,p+m,E+v).normalize();else if(e===Zo)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=a_.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jl=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zp=new de,Xu=new Cr,Ul=new ni,Nl=new D,Nr=class extends Oe{constructor(t=new le,e=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=r,t.ray.intersectsSphere(Ul)===!1)return;zp.copy(s).invert(),Xu.copy(t.ray).applyMatrix4(zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Nl.fromBufferAttribute(u,m),kp(Nl,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Nl.fromBufferAttribute(u,g),kp(Nl,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kp(n,t,e,i,s,r,o){let a=Xu.distanceSqToPoint(n);if(a<e){let c=new D;Xu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var si=class extends Ye{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sa=class extends Ye{constructor(t,e,i=gs,s,r,o,a=Sn,c=Sn,l,h=wr,u=1){if(h!==wr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ra=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oa=class n extends le{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,x=s+1,m=new D,p=new D;for(let _=0;_<=g;_++){let M=0,v=0,E=0,A=0;if(_<=i){let w=_/i,b=w*Math.PI/2;v=-h-t*Math.cos(b),E=t*Math.sin(b),A=-t*Math.cos(b),M=w*u}else if(_<=i+r){let w=(_-i)/r;v=-h+w*e,E=t,A=0,M=u+w*f}else{let w=(_-i-r)/i,b=w*Math.PI/2;v=h+t*Math.sin(b),E=t*Math.cos(b),A=t*Math.sin(b),M=u+f+w*u}let I=Math.max(0,Math.min(1,M/d)),R=0;_===0?R=.5/s:_===g&&(R=-.5/s);for(let w=0;w<=s;w++){let b=w/s,P=b*Math.PI*2,N=Math.sin(P),z=Math.cos(P);p.x=-E*z,p.y=v,p.z=E*N,a.push(p.x,p.y,p.z),m.set(-E*z,A,E*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+R,I)}if(_>0){let w=(_-1)*x;for(let b=0;b<s;b++){let P=w+b,N=w+b+1,z=_*x+b,G=_*x+b+1;o.push(P,N,z),o.push(N,G,z)}}}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},aa=class n extends le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new K;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cn=class n extends le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function _(){let v=new D,E=new D,A=0,I=(e-t)/i;for(let R=0;R<=r;R++){let w=[],b=R/r,P=b*(e-t)+t;for(let N=0;N<=s;N++){let z=N/s,G=z*c+a,q=Math.sin(G),W=Math.cos(G);E.x=P*q,E.y=-b*i+m,E.z=P*W,u.push(E.x,E.y,E.z),v.set(q,I,W).normalize(),f.push(v.x,v.y,v.z),d.push(z,1-b),w.push(g++)}x.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let b=x[w][R],P=x[w+1][R],N=x[w+1][R+1],z=x[w][R+1];(t>0||w!==0)&&(h.push(b,P,z),A+=3),(e>0||w!==r-1)&&(h.push(P,N,z),A+=3)}l.addGroup(p,A,0),p+=A}function M(v){let E=g,A=new K,I=new D,R=0,w=v===!0?t:e,b=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let G=N/s*c+a,q=Math.cos(G),W=Math.sin(G);I.x=w*W,I.y=m*b,I.z=w*q,u.push(I.x,I.y,I.z),f.push(0,b,0),A.x=q*.5+.5,A.y=W*.5*b+.5,d.push(A.x,A.y),g++}for(let N=0;N<s;N++){let z=E+N,G=P+N;v===!0?h.push(G,G+1,z):h.push(G+1,G,z),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xi=class n extends cn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kl=class n extends le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new D,v=new D,E=new D;for(let A=0;A<e.length;A+=3)d(e[A+0],M),d(e[A+1],v),d(e[A+2],E),c(M,v,E,_)}function c(_,M,v,E){let A=E+1,I=[];for(let R=0;R<=A;R++){I[R]=[];let w=_.clone().lerp(v,R/A),b=M.clone().lerp(v,R/A),P=A-R;for(let N=0;N<=P;N++)N===0&&R===A?I[R][N]=w:I[R][N]=w.clone().lerp(b,N/P)}for(let R=0;R<A;R++)for(let w=0;w<2*(A-R)-1;w++){let b=Math.floor(w/2);w%2===0?(f(I[R][b+1]),f(I[R+1][b]),f(I[R][b])):(f(I[R][b+1]),f(I[R+1][b+1]),f(I[R+1][b]))}}function l(_){let M=new D;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new D;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],E=o[_+4],A=Math.max(M,v,E),I=Math.min(M,v,E);A>.9&&I<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let _=new D,M=new D,v=new D,E=new D,A=new K,I=new K,R=new K;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),A.set(o[b+0],o[b+1]),I.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),E.copy(_).add(M).add(v).divideScalar(3);let P=m(E);x(A,b+0,_,P),x(I,b+2,M,P),x(R,b+4,v,P)}}function x(_,M,v,E){E<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new K:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],o=[],a=new D,c=new de;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fr=class extends In{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new K){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends Fr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Fl=new D,Ou=new bf,Bu=new bf,zu=new bf,tc=class extends In{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Fl.subVectors(s[0],s[1]).add(s[0]),l=Fl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ou.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Bu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),zu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ou.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Bu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),zu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Ou.calc(c),Bu.calc(c),zu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function l_(n,t){let e=1-n;return e*e*t}function c_(n,t){return 2*(1-n)*n*t}function h_(n,t){return n*n*t}function Wo(n,t,e,i){return l_(n,t)+c_(n,e)+h_(n,i)}function u_(n,t){let e=1-n;return e*e*e*t}function f_(n,t){let e=1-n;return 3*e*e*n*t}function d_(n,t){return 3*(1-n)*n*n*t}function p_(n,t){return n*n*n*t}function Xo(n,t,e,i,s){return u_(n,t)+f_(n,e)+d_(n,i)+p_(n,s)}var la=class extends In{constructor(t=new K,e=new K,i=new K,s=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends In{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y),Xo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends In{constructor(t=new K,e=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new K){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends In{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends In{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends In{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y),Wo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new K){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Vp(a,c.x,l.x,h.x,u.x),Vp(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this}},qu=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:tc,CubicBezierCurve:la,CubicBezierCurve3:ec,EllipseCurve:Fr,LineCurve:ca,LineCurve3:nc,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ic,SplineCurve:ua}),sc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new qu[s.type]().fromJSON(s))}return this}},Or=class extends sc{constructor(t){super(),this.type="Path",this.currentPoint=new K,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ca(this.currentPoint.clone(),new K(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ha(this.currentPoint.clone(),new K(t,e),new K(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new la(this.currentPoint.clone(),new K(t,e),new K(i,s),new K(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ua(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Fr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bn=class extends Or{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Or().fromJSON(s))}return this}};function m_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=zm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=y_(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return fa(r,o,e,a,c,l,0),o}function zm(n,t,e,i,s){let r;if(s===P_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Gp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Gp(o/i|0,n[o],n[o+1],r);return r&&Br(r,r.next)&&(pa(r),r=r.next),r}function Bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Br(e,e.next)||Ne(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&T_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?x_(n,i,s,r):g_(n)){t.push(c.i,n.i,l.i),pa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=__(Bs(n),t),fa(n,t,e,i,s,r,2)):o===2&&v_(n,t,e,i,s,r):fa(Bs(n),t,e,i,s,r,1);break}}}function g_(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Vo(s,a,r,c,o,l,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function x_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Yu(d,g,t,e,i),_=Yu(x,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Vo(a,h,c,u,l,f,M.x,M.y)&&Ne(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Vo(a,h,c,u,l,f,v.x,v.y)&&Ne(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Vo(a,h,c,u,l,f,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Vo(a,h,c,u,l,f,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function __(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Br(i,s)&&Vm(i,e,e.next,s)&&da(i,s)&&da(s,i)&&(t.push(i.i,e.i,s.i),pa(e),pa(e.next),e=n=s),e=e.next}while(e!==n);return Bs(e)}function v_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C_(o,a)){let c=Gm(o,a);o=Bs(o,o.next),c=Bs(c,c.next),fa(o,t,e,i,s,r,0),fa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function y_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=zm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(A_(l))}s.sort(M_);for(let r=0;r<s.length;r++)e=b_(s[r],e);return e}function M_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function b_(n,t){let e=S_(n,t);if(!e)return t;let i=Gm(e,n);return Bs(i,i.next),Bs(e,e.next)}function S_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Br(n,e))return e;do{if(Br(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&km(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);da(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&w_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function w_(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function T_(n,t,e,i){let s=n;do s.z===0&&(s.z=Yu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,E_(s)}function E_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Yu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function A_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function km(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Vo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&km(n,t,e,i,s,r,o,a)}function C_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!R_(n,t)&&(da(n,t)&&da(t,n)&&I_(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||Br(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Br(n,t){return n.x===t.x&&n.y===t.y}function Vm(n,t,e,i){let s=Bl(Ne(n,t,e)),r=Bl(Ne(n,t,i)),o=Bl(Ne(e,i,n)),a=Bl(Ne(e,i,t));return!!(s!==r&&o!==a||s===0&&Ol(n,e,t)||r===0&&Ol(n,i,t)||o===0&&Ol(e,n,i)||a===0&&Ol(e,t,i))}function Ol(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Bl(n){return n>0?1:n<0?-1:0}function R_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Vm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function da(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function I_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gm(n,t){let e=Zu(n.i,n.x,n.y),i=Zu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Gp(n,t,e,i){let s=Zu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function P_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $u=class{static triangulate(t,e,i=2){return m_(t,e,i)}},ei=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Hp(t),Wp(i,t);let o=t.length;e.forEach(Hp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Wp(i,e[c]);let a=$u.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Hp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Wp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ma=class n extends le{constructor(t=new bn([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:L_,M,v=!1,E,A,I,R;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,E=p.computeFrenetFrames(h,!1),A=new D,I=new D,R=new D),f||(m=0,d=0,g=0,x=0);let w=a.extractPoints(l),b=w.shape,P=w.holes;if(!ei.isClockWise(b)){b=b.reverse();for(let it=0,j=P.length;it<j;it++){let J=P[it];ei.isClockWise(J)&&(P[it]=J.reverse())}}function z(it){let J=10000000000000001e-36,Q=it[0];for(let ft=1;ft<=it.length;ft++){let rt=ft%it.length,dt=it[rt],Ht=dt.x-Q.x,Gt=dt.y-Q.y,C=Ht*Ht+Gt*Gt,S=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(Q.x),Math.abs(Q.y)),B=J*S*S;if(C<=B){it.splice(rt,1),ft--;continue}Q=dt}}z(b),P.forEach(z);let G=P.length,q=b;for(let it=0;it<G;it++){let j=P[it];b=b.concat(j)}function W(it,j,J){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(j,J)}let et=b.length;function k(it,j,J){let Q,ft,rt,dt=it.x-j.x,Ht=it.y-j.y,Gt=J.x-it.x,C=J.y-it.y,S=dt*dt+Ht*Ht,B=dt*C-Ht*Gt;if(Math.abs(B)>Number.EPSILON){let Y=Math.sqrt(S),nt=Math.sqrt(Gt*Gt+C*C),Z=j.x-Ht/Y,Pt=j.y+dt/Y,ut=J.x-C/nt,Ct=J.y+Gt/nt,Rt=((ut-Z)*C-(Ct-Pt)*Gt)/(dt*C-Ht*Gt);Q=Z+dt*Rt-it.x,ft=Pt+Ht*Rt-it.y;let ot=Q*Q+ft*ft;if(ot<=2)return new K(Q,ft);rt=Math.sqrt(ot/2)}else{let Y=!1;dt>Number.EPSILON?Gt>Number.EPSILON&&(Y=!0):dt<-Number.EPSILON?Gt<-Number.EPSILON&&(Y=!0):Math.sign(Ht)===Math.sign(C)&&(Y=!0),Y?(Q=-Ht,ft=dt,rt=Math.sqrt(S)):(Q=dt,ft=Ht,rt=Math.sqrt(S/2))}return new K(Q/rt,ft/rt)}let ht=[];for(let it=0,j=q.length,J=j-1,Q=it+1;it<j;it++,J++,Q++)J===j&&(J=0),Q===j&&(Q=0),ht[it]=k(q[it],q[J],q[Q]);let mt=[],Mt,Nt=ht.concat();for(let it=0,j=G;it<j;it++){let J=P[it];Mt=[];for(let Q=0,ft=J.length,rt=ft-1,dt=Q+1;Q<ft;Q++,rt++,dt++)rt===ft&&(rt=0),dt===ft&&(dt=0),Mt[Q]=k(J[Q],J[rt],J[dt]);mt.push(Mt),Nt=Nt.concat(Mt)}let qt;if(m===0)qt=ei.triangulateShape(q,P);else{let it=[],j=[];for(let J=0;J<m;J++){let Q=J/m,ft=d*Math.cos(Q*Math.PI/2),rt=g*Math.sin(Q*Math.PI/2)+x;for(let dt=0,Ht=q.length;dt<Ht;dt++){let Gt=W(q[dt],ht[dt],rt);Dt(Gt.x,Gt.y,-ft),Q===0&&it.push(Gt)}for(let dt=0,Ht=G;dt<Ht;dt++){let Gt=P[dt];Mt=mt[dt];let C=[];for(let S=0,B=Gt.length;S<B;S++){let Y=W(Gt[S],Mt[S],rt);Dt(Y.x,Y.y,-ft),Q===0&&C.push(Y)}Q===0&&j.push(C)}}qt=ei.triangulateShape(it,j)}let ce=qt.length,ne=g+x;for(let it=0;it<et;it++){let j=f?W(b[it],Nt[it],ne):b[it];v?(I.copy(E.normals[0]).multiplyScalar(j.x),A.copy(E.binormals[0]).multiplyScalar(j.y),R.copy(M[0]).add(I).add(A),Dt(R.x,R.y,R.z)):Dt(j.x,j.y,0)}for(let it=1;it<=h;it++)for(let j=0;j<et;j++){let J=f?W(b[j],Nt[j],ne):b[j];v?(I.copy(E.normals[it]).multiplyScalar(J.x),A.copy(E.binormals[it]).multiplyScalar(J.y),R.copy(M[it]).add(I).add(A),Dt(R.x,R.y,R.z)):Dt(J.x,J.y,u/h*it)}for(let it=m-1;it>=0;it--){let j=it/m,J=d*Math.cos(j*Math.PI/2),Q=g*Math.sin(j*Math.PI/2)+x;for(let ft=0,rt=q.length;ft<rt;ft++){let dt=W(q[ft],ht[ft],Q);Dt(dt.x,dt.y,u+J)}for(let ft=0,rt=P.length;ft<rt;ft++){let dt=P[ft];Mt=mt[ft];for(let Ht=0,Gt=dt.length;Ht<Gt;Ht++){let C=W(dt[Ht],Mt[Ht],Q);v?Dt(C.x,C.y+M[h-1].y,M[h-1].x+J):Dt(C.x,C.y,u+J)}}}$(),st();function $(){let it=s.length/3;if(f){let j=0,J=et*j;for(let Q=0;Q<ce;Q++){let ft=qt[Q];At(ft[2]+J,ft[1]+J,ft[0]+J)}j=h+m*2,J=et*j;for(let Q=0;Q<ce;Q++){let ft=qt[Q];At(ft[0]+J,ft[1]+J,ft[2]+J)}}else{for(let j=0;j<ce;j++){let J=qt[j];At(J[2],J[1],J[0])}for(let j=0;j<ce;j++){let J=qt[j];At(J[0]+et*h,J[1]+et*h,J[2]+et*h)}}i.addGroup(it,s.length/3-it,0)}function st(){let it=s.length/3,j=0;wt(q,j),j+=q.length;for(let J=0,Q=P.length;J<Q;J++){let ft=P[J];wt(ft,j),j+=ft.length}i.addGroup(it,s.length/3-it,1)}function wt(it,j){let J=it.length;for(;--J>=0;){let Q=J,ft=J-1;ft<0&&(ft=it.length-1);for(let rt=0,dt=h+m*2;rt<dt;rt++){let Ht=et*rt,Gt=et*(rt+1),C=j+Q+Ht,S=j+ft+Ht,B=j+ft+Gt,Y=j+Q+Gt;Jt(C,S,B,Y)}}}function Dt(it,j,J){c.push(it),c.push(j),c.push(J)}function At(it,j,J){_e(it),_e(j),_e(J);let Q=s.length/3,ft=_.generateTopUV(i,s,Q-3,Q-2,Q-1);L(ft[0]),L(ft[1]),L(ft[2])}function Jt(it,j,J,Q){_e(it),_e(j),_e(Q),_e(j),_e(J),_e(Q);let ft=s.length/3,rt=_.generateSideWallUV(i,s,ft-6,ft-3,ft-2,ft-1);L(rt[0]),L(rt[1]),L(rt[3]),L(rt[1]),L(rt[2]),L(rt[3])}function _e(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function L(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return D_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qu[s.type]().fromJSON(s)),new n(i,t.options)}},L_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new K(r,o),new K(a,c),new K(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-u),new K(f,1-g),new K(x,1-p)]:[new K(a,1-c),new K(h,1-u),new K(d,1-g),new K(m,1-p)]}};function D_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vi=class n extends Kl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ga=class n extends le{constructor(t=[new K(0,-.5),new K(.5,0),new K(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new K,d=new D,g=new D,x=new D,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let M=i+_*h*s,v=Math.sin(M),E=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*v,u.y=t[A].y,u.z=t[A].x*E,o.push(u.x,u.y,u.z),f.x=_/e,f.y=A/(t.length-1),a.push(f.x,f.y);let I=c[3*A+0]*v,R=c[3*A+1],w=c[3*A+0]*E;l.push(I,R,w)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let v=M+_*t.length,E=v,A=v+t.length,I=v+t.length+1,R=v+1;r.push(E,A,R),r.push(I,R,A)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ds=class n extends le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let M=0;M<l;M++){let v=M*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let M=_+l*p,v=_+l*(p+1),E=_+1+l*(p+1),A=_+1+l*p;d.push(M,v,A),d.push(v,E,A)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Gi=class n extends le{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new D,g=new K;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,M=_,v=_+i+1,E=_+i+2,A=_+1;a.push(M,v,A),a.push(v,E,A)}}this.setIndex(a),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hi=class n extends le{constructor(t=new bn([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;ei.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];ei.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=ei.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],M=_[0]+u,v=_[1]+u,E=_[2]+u;i.push(M,v,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return U_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function U_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var en=class n extends le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],M=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let A=E/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+v,1-M),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let M=h[p][_+1],v=h[p][_],E=h[p+1][_],A=h[p+1][_+1];(p!==0||o>0)&&d.push(M,v,A),(p!==i-1||c<Math.PI)&&d.push(v,E,A)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hn=class n extends le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jt=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mf,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rc=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oc=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function N_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=t,a=2*e-i;break;case Hu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gu:o=t,c=2*i-e;break;case Hu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[l+E]+M*o[c+E]+v*o[u+E];return r}},lc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},cc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zl(e,this.TimeBufferType),this.values=zl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:zl(t.times,Array),values:zl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case kl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&N_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Wl;var ps=class extends Pn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=qo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};uc.prototype.ValueTypeName="number";var fc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)zi.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Pn{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=qo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};dc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hm=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:Hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var gc=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var ku=new de,Xp=new D,qp=new D,Qu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xp),qp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qp),e.updateMatrixWorld(),ku.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ku)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _a=class extends jo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ju=class extends Qu{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends gc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Ju}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xc=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Sf="\\[\\]\\.:\\/",F_=new RegExp("["+Sf+"]","g"),wf="[^"+Sf+"]",O_="[^"+Sf.replace("\\.","")+"]",B_=/((?:WC+[\/:])*)/.source.replace("WC",wf),z_=/(WCOD+)?/.source.replace("WCOD",O_),k_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),V_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),G_=new RegExp("^"+B_+z_+k_+V_+"$"),H_=["material","materials","bones","map"],Ku=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F_,"")}static parseTrackName(t){let e=G_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Ku;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KS=new Float32Array(1);var Yp=new de,ks=class{constructor(t,e,i=0,s=1/0){this.ray=new Cr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yp),this}intersectObject(t,e=!0,i=[]){return ju(t,this,i,e),i.sort(Zp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ju(t[s],this,i,e);return i.sort(Zp),i}};function Zp(n,t){return n.distance-t.distance}function ju(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ju(r[o],t,e,!0)}}var ya=class{constructor(){this.type="ShapePath",this.color=new bt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Or,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,s){return this.currentPath.quadraticCurveTo(t,e,i,s),this}bezierCurveTo(t,e,i,s,r,o){return this.currentPath.bezierCurveTo(t,e,i,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let _=[];for(let M=0,v=p.length;M<v;M++){let E=p[M],A=new bn;A.curves=E.curves,_.push(A)}return _}function i(p,_){let M=_.length,v=!1;for(let E=M-1,A=0;A<M;E=A++){let I=_[E],R=_[A],w=R.x-I.x,b=R.y-I.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(I=_[A],w=-w,R=_[E],b=-b),p.y<I.y||p.y>R.y)continue;if(p.y===I.y){if(p.x===I.x)return!0}else{let P=b*(p.x-I.x)-w*(p.y-I.y);if(P===0)return!0;if(P<0)continue;v=!v}}else{if(p.y!==I.y)continue;if(R.x<=p.x&&p.x<=I.x||I.x<=p.x&&p.x<=R.x)return!0}}return v}let s=ei.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new bn,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=t?!h:h;let u=[],f=[],d=[],g=0,x;f[g]=void 0,d[g]=[];for(let p=0,_=r.length;p<_;p++)a=r[p],x=a.getPoints(),o=s(x),o=t?!o:o,o?(!h&&f[g]&&g++,f[g]={s:new bn,p:x},f[g].s.curves=a.curves,h&&g++,d[g]=[]):d[g].push({h:a,p:x[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,_=0;for(let M=0,v=f.length;M<v;M++)u[M]=[];for(let M=0,v=f.length;M<v;M++){let E=d[M];for(let A=0;A<E.length;A++){let I=E[A],R=!0;for(let w=0;w<f.length;w++)i(I.p,f[w].p)&&(M!==w&&_++,R?(R=!1,u[w].push(I)):p=!0);R&&u[M].push(I)}}_>0&&p===!1&&(d=u)}let m;for(let p=0,_=f.length;p<_;p++){c=f[p].s,l.push(c),m=d[p];for(let M=0,v=m.length;M<v;M++)c.holes.push(m[M].h)}return l}};function Tf(n,t,e,i){let s=W_(i);switch(e){case ff:return n*t;case Lc:return n*t/s.components*s.byteLength;case Dc:return n*t/s.components*s.byteLength;case pf:return n*t*2/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case df:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case Nc:return n*t*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:case zc:return Math.max(n,16)*Math.max(t,8)/4;case Fc:case Bc:return Math.max(n,8)*Math.max(t,8)/2;case kc:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ih:case sh:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case oh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*8;case lh:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W_(n){switch(n){case ri:case lf:return{byteLength:1,components:1};case kr:case cf:case Vr:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case gs:case Rc:case oi:return{byteLength:4,components:1};case hf:case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function d0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $_(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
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
#endif`,K_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vv=`#define PI 3.141592653589793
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
} // validated`,yv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mv=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,Zv=`struct PhysicalMaterial {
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
}`,$v=`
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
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
#endif`,vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`#include <common>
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
}`,nM=`#if DEPTH_PACKING == 3200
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
}`,iM=`#define DISTANCE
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
}`,sM=`#define DISTANCE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`uniform float scale;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,hM=`uniform vec3 diffuse;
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
}`,uM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,dM=`#define MATCAP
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
}`,pM=`#define MATCAP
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
}`,mM=`#define NORMAL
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
}`,gM=`#define NORMAL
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
}`,xM=`#define PHONG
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
}`,_M=`#define PHONG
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
}`,vM=`#define STANDARD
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
}`,yM=`#define STANDARD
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
}`,MM=`#define TOON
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
}`,bM=`#define TOON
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
}`,SM=`uniform float size;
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
}`,wM=`uniform vec3 diffuse;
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
}`,TM=`#include <common>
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
}`,EM=`uniform vec3 color;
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
}`,AM=`uniform float rotation;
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
}`,CM=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Q_,alphahash_pars_fragment:J_,alphamap_fragment:K_,alphamap_pars_fragment:j_,alphatest_fragment:tv,alphatest_pars_fragment:ev,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:lv,iridescence_fragment:cv,bumpmap_pars_fragment:hv,clipping_planes_fragment:uv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:xv,color_vertex:_v,common:vv,cube_uv_reflection_fragment:yv,defaultnormal_vertex:Mv,displacementmap_pars_vertex:bv,displacementmap_vertex:Sv,emissivemap_fragment:wv,emissivemap_pars_fragment:Tv,colorspace_fragment:Ev,colorspace_pars_fragment:Av,envmap_fragment:Cv,envmap_common_pars_fragment:Rv,envmap_pars_fragment:Iv,envmap_pars_vertex:Pv,envmap_physical_pars_fragment:Gv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Uv,fog_fragment:Nv,fog_pars_fragment:Fv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Bv,lights_lambert_fragment:zv,lights_lambert_pars_fragment:kv,lights_pars_begin:Vv,lights_toon_fragment:Hv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:Yv,lights_physical_pars_fragment:Zv,lights_fragment_begin:$v,lights_fragment_maps:Qv,lights_fragment_end:Jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:jv,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ey,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:sy,map_particle_pars_fragment:ry,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ay,morphinstance_vertex:ly,morphcolor_vertex:cy,morphnormal_vertex:hy,morphtarget_pars_vertex:uy,morphtarget_vertex:fy,normal_fragment_begin:dy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:xy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:vy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:My,iridescence_pars_fragment:by,opaque_fragment:Sy,packing:wy,premultiplied_alpha_fragment:Ty,project_vertex:Ey,dithering_fragment:Ay,dithering_pars_fragment:Cy,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Ly,shadowmap_vertex:Dy,shadowmask_pars_fragment:Uy,skinbase_vertex:Ny,skinning_pars_vertex:Fy,skinning_vertex:Oy,skinnormal_vertex:By,specularmap_fragment:zy,specularmap_pars_fragment:ky,tonemapping_fragment:Vy,tonemapping_pars_fragment:Gy,transmission_fragment:Hy,transmission_pars_fragment:Wy,uv_pars_fragment:Xy,uv_pars_vertex:qy,uv_vertex:Yy,worldpos_vertex:Zy,background_vert:$y,background_frag:Qy,backgroundCube_vert:Jy,backgroundCube_frag:Ky,cube_vert:jy,cube_frag:tM,depth_vert:eM,depth_frag:nM,distanceRGBA_vert:iM,distanceRGBA_frag:sM,equirect_vert:rM,equirect_frag:oM,linedashed_vert:aM,linedashed_frag:lM,meshbasic_vert:cM,meshbasic_frag:hM,meshlambert_vert:uM,meshlambert_frag:fM,meshmatcap_vert:dM,meshmatcap_frag:pM,meshnormal_vert:mM,meshnormal_frag:gM,meshphong_vert:xM,meshphong_frag:_M,meshphysical_vert:vM,meshphysical_frag:yM,meshtoon_vert:MM,meshtoon_frag:bM,points_vert:SM,points_frag:wM,shadow_vert:TM,shadow_frag:EM,sprite_vert:AM,sprite_frag:CM},gt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},yi={basic:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new bt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:un([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:un([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new bt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:un([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:un([gt.points,gt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:un([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:un([gt.common,gt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:un([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:un([gt.sprite,gt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:un([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:un([gt.lights,gt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};yi.physical={uniforms:un([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var hh={r:0,b:0,g:0},Ws=new ii,RM=new de;function IM(n,t,e,i,s,r,o){let a=new bt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,E=g(M);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===Ma)?(h===void 0&&(h=new Zt(new Wn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Hs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ws.copy(v.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(RM.makeRotationFromEuler(Ws)),h.material.toneMapped=ie.getTransfer(E.colorSpace)!==ue,(u!==E||f!==E.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Zt(new ds(2,2),new wn({name:"BackgroundMaterial",uniforms:Hs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ie.getTransfer(E.colorSpace)!==ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(hh,Mf(n)),i.buffers.color.setClear(hh.r,hh.g,hh.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:_}}function PM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,P,N,z,G){let q=!1,W=u(z,N,P);r!==W&&(r=W,l(r.object)),q=d(b,z,N,G),q&&g(b,z,N,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(b,P,N,z),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,N){let z=N.wireframe===!0,G=i[b.id];G===void 0&&(G={},i[b.id]=G);let q=G[P.id];q===void 0&&(q={},G[P.id]=q);let W=q[z];return W===void 0&&(W=f(c()),q[z]=W),W}function f(b){let P=[],N=[],z=[];for(let G=0;G<e;G++)P[G]=0,N[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:b,attributes:{},index:null}}function d(b,P,N,z){let G=r.attributes,q=P.attributes,W=0,et=N.getAttributes();for(let k in et)if(et[k].location>=0){let mt=G[k],Mt=q[k];if(Mt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),mt===void 0||mt.attribute!==Mt||Mt&&mt.data!==Mt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(b,P,N,z){let G={},q=P.attributes,W=0,et=N.getAttributes();for(let k in et)if(et[k].location>=0){let mt=q[k];mt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor));let Mt={};Mt.attribute=mt,mt&&mt.data&&(Mt.data=mt.data),G[k]=Mt,W++}r.attributes=G,r.attributesNum=W,r.index=z}function x(){let b=r.newAttributes;for(let P=0,N=b.length;P<N;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let N=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;N[b]=1,z[b]===0&&(n.enableVertexAttribArray(b),z[b]=1),G[b]!==P&&(n.vertexAttribDivisor(b,P),G[b]=P)}function _(){let b=r.newAttributes,P=r.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==b[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function M(b,P,N,z,G,q,W){W===!0?n.vertexAttribIPointer(b,P,N,G,q):n.vertexAttribPointer(b,P,N,z,G,q)}function v(b,P,N,z){x();let G=z.attributes,q=N.getAttributes(),W=P.defaultAttributeValues;for(let et in q){let k=q[et];if(k.location>=0){let ht=G[et];if(ht===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),ht!==void 0){let mt=ht.normalized,Mt=ht.itemSize,Nt=t.get(ht);if(Nt===void 0)continue;let qt=Nt.buffer,ce=Nt.type,ne=Nt.bytesPerElement,$=ce===n.INT||ce===n.UNSIGNED_INT||ht.gpuType===Rc;if(ht.isInterleavedBufferAttribute){let st=ht.data,wt=st.stride,Dt=ht.offset;if(st.isInstancedInterleavedBuffer){for(let At=0;At<k.locationSize;At++)p(k.location+At,st.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let At=0;At<k.locationSize;At++)m(k.location+At);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let At=0;At<k.locationSize;At++)M(k.location+At,Mt/k.locationSize,ce,mt,wt*ne,(Dt+Mt/k.locationSize*At)*ne,$)}else{if(ht.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)p(k.location+st,ht.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let st=0;st<k.locationSize;st++)m(k.location+st);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let st=0;st<k.locationSize;st++)M(k.location+st,Mt/k.locationSize,ce,mt,Mt*ne,Mt/k.locationSize*st*ne,$)}}else if(W!==void 0){let mt=W[et];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(k.location,mt);break;case 3:n.vertexAttrib3fv(k.location,mt);break;case 4:n.vertexAttrib4fv(k.location,mt);break;default:n.vertexAttrib1fv(k.location,mt)}}}}_()}function E(){R();for(let b in i){let P=i[b];for(let N in P){let z=P[N];for(let G in z)h(z[G].object),delete z[G];delete P[N]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let N in P){let z=P[N];for(let G in z)h(z[G].object),delete z[G];delete P[N]}delete i[b.id]}function I(b){for(let P in i){let N=i[P];if(N[b.id]===void 0)continue;let z=N[b.id];for(let G in z)h(z[G].object),delete z[G];delete N[b.id]}}function R(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function LM(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function DM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Xn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let R=I===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ri&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==oi&&!R)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function UM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Gn,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,M=_*4,v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let E=0;E!==M;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function NM(n){let t=new WeakMap;function e(o,a){return a===zr?o.mapping=Vs:a===Ac&&(o.mapping=Gs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zr||a===Ac)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ql(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var qr=4,Wm=[.125,.215,.35,.446,.526,.582],Ys=20,Ef=new _a,Xm=new bt,Af=null,Cf=0,Rf=0,If=!1,qs=(1+Math.sqrt(5))/2,Xr=1/qs,qm=[new D(-qs,Xr,0),new D(qs,Xr,0),new D(-Xr,0,qs),new D(Xr,0,qs),new D(0,qs,-Xr),new D(0,qs,Xr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],FM=new D,Zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=FM}=r;Af=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Af,Cf,Rf),this._renderer.xr.enabled=If,t.scissorTest=!1,uh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Af=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Vr,format:Xn,colorSpace:Os,depthBuffer:!1},s=Ym(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ym(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=OM(r)),this._blurMaterial=BM(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Ef)}_sceneToCubeUV(t,e,i,s,r){let c=new ln(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Xm),u.toneMapping=Xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new tn({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),m=new Zt(new Wn,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Xm),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let E=this._cubeSize;uh(s,v*E,M>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Vs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$m()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;uh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ef)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qm[(s-r-1)%qm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ys-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ys;m>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ys}`);let p=[],_=0;for(let I=0;I<Ys;++I){let R=I/x,w=Math.exp(-R*R/2);p.push(w),I===0?_+=w:I<m&&(_+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let v=this._sizeLods[s],E=3*v*(s>M-qr?s-M+qr:0),A=4*(this._cubeSize-v);uh(e,E,A,3*v,2*v),c.setRenderTarget(e),c.render(u,Ef)}};function OM(n){let t=[],e=[],i=[],s=n,r=n-qr+1+Wm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-qr?c=Wm[o-n+qr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let A=0;A<d;A++){let I=A%3*2/3-1,R=A>2?0:-1,w=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];_.set(w,x*g*A),M.set(f,m*g*A);let b=[A,A,A,A,A,A];v.set(b,p*g*A)}let E=new le;E.setAttribute("position",new Te(_,x)),E.setAttribute("uv",new Te(M,m)),E.setAttribute("faceIndex",new Te(v,p)),t.push(E),s>qr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ym(n,t,e){let i=new mi(n,t,e);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function BM(n,t,e){let i=new Float32Array(Ys),s=new D(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kf(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Zm(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kf(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function $m(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function kf(){return`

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
	`}function zM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===zr||c===Ac,h=c===Vs||c===Gs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Zr(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Zr(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function kM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function VM(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let M=0,v=_.length;M<v;M+=3){let E=_[M+0],A=_[M+1],I=_[M+2];f.push(E,A,A,I,I,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){let E=M+0,A=M+1,I=M+2;f.push(E,A,A,I,I,E)}}else return;let m=new(yf(f)?Ko:Jo)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function GM(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function HM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function WM(n,t,e){let i=new WeakMap,s=new Ee;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*E*4*u),I=new Qo(A,v,E,u);I.type=oi,I.needsUpdate=!0;let R=M*4;for(let b=0;b<u;b++){let P=m[b],N=p[b],z=_[b],G=v*E*4*b;for(let q=0;q<P.count;q++){let W=q*R;d===!0&&(s.fromBufferAttribute(P,q),A[G+W+0]=s.x,A[G+W+1]=s.y,A[G+W+2]=s.z,A[G+W+3]=0),g===!0&&(s.fromBufferAttribute(N,q),A[G+W+4]=s.x,A[G+W+5]=s.y,A[G+W+6]=s.z,A[G+W+7]=0),x===!0&&(s.fromBufferAttribute(z,q),A[G+W+8]=s.x,A[G+W+9]=s.y,A[G+W+10]=s.z,A[G+W+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new K(v,E)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function XM(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var p0=new Ye,Qm=new sa(1,1),m0=new Qo,g0=new Zl,x0=new ta,Jm=[],Km=[],jm=new Float32Array(16),t0=new Float32Array(9),e0=new Float32Array(4);function $r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jm[s];if(r===void 0&&(r=new Float32Array(s),Jm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ph(n,t){let e=Km[t];e===void 0&&(e=new Int32Array(t),Km[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function YM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function ZM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function $M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function QM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;e0.set(i),n.uniformMatrix2fv(this.addr,!1,e0),$e(e,i)}}function JM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;t0.set(i),n.uniformMatrix3fv(this.addr,!1,t0),$e(e,i)}}function KM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;jm.set(i),n.uniformMatrix4fv(this.addr,!1,jm),$e(e,i)}}function jM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function t1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function e1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function n1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function i1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function s1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function r1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function a1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qm.compareFunction=gf,r=Qm):r=p0,e.setTexture2D(t||r,s)}function l1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||g0,s)}function c1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||x0,s)}function h1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||m0,s)}function u1(n){switch(n){case 5126:return qM;case 35664:return YM;case 35665:return ZM;case 35666:return $M;case 35674:return QM;case 35675:return JM;case 35676:return KM;case 5124:case 35670:return jM;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(n,t){n.uniform1fv(this.addr,t)}function d1(n,t){let e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function p1(n,t){let e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function m1(n,t){let e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function g1(n,t){let e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function x1(n,t){let e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _1(n,t){let e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function v1(n,t){n.uniform1iv(this.addr,t)}function y1(n,t){n.uniform2iv(this.addr,t)}function M1(n,t){n.uniform3iv(this.addr,t)}function b1(n,t){n.uniform4iv(this.addr,t)}function S1(n,t){n.uniform1uiv(this.addr,t)}function w1(n,t){n.uniform2uiv(this.addr,t)}function T1(n,t){n.uniform3uiv(this.addr,t)}function E1(n,t){n.uniform4uiv(this.addr,t)}function A1(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||p0,r[o])}function C1(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||g0,r[o])}function R1(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||x0,r[o])}function I1(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||m0,r[o])}function P1(n){switch(n){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return w1;case 36295:return T1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return I1}}var Lf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=u1(e.type)}},Df=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P1(e.type)}},Uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function n0(n,t){n.seq.push(t),n.map[t.id]=t}function L1(n,t,e){let i=n.name,s=i.length;for(Pf.lastIndex=0;;){let r=Pf.exec(i),o=Pf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){n0(e,l===void 0?new Lf(a,n,t):new Df(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Uf(a),n0(e,u)),e=u}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);L1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function i0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var D1=37297,U1=0;function N1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var s0=new Xt;function F1(n){ie._getMatrix(s0,ie.workingColorSpace,n);let t=`mat3( ${s0.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Yo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function r0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N1(n.getShaderSource(t),a)}else return r}function O1(n,t){let e=F1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B1(n,t){let e;switch(t){case xm:e="Linear";break;case _m:e="Reinhard";break;case vm:e="Cineon";break;case Ec:e="ACESFilmic";break;case Mm:e="AgX";break;case bm:e="Neutral";break;case ym:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fh=new D;function z1(){ie.getLuminanceCoefficients(fh);let n=fh.x.toFixed(4),t=fh.y.toFixed(4),e=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function V1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Aa(n){return n!==""}function o0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function a0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nf(n){return n.replace(H1,X1)}var W1=new Map;function X1(n,t){let e=$t[t];if(e===void 0){let i=W1.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Nf(e)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(n){return n.replace(q1,Y1)}function Y1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function c0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Z1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ef?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function $1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Gs:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gs&&(t="ENVMAP_MODE_REFRACTION"),t}function J1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case of:t="ENVMAP_BLENDING_MULTIPLY";break;case mm:t="ENVMAP_BLENDING_MIX";break;case gm:t="ENVMAP_BLENDING_ADD";break}return t}function K1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function j1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Z1(e),l=$1(e),h=Q1(e),u=J1(e),f=K1(e),d=k1(e),g=V1(r),x=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(m=[c0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[c0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?$t.tonemapping_pars_fragment:"",e.toneMapping!==Xi?B1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,O1("linearToOutputTexel",e.outputColorSpace),z1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=Nf(o),o=o0(o,e),o=a0(o,e),a=Nf(a),a=o0(a,e),a=a0(a,e),o=l0(o),a=l0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===_f?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+o,v=_+p+a,E=i0(s,s.VERTEX_SHADER,M),A=i0(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(A)||"",q=N.trim(),W=z.trim(),et=G.trim(),k=!0,ht=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{let mt=r0(s,E,"vertex"),Mt=r0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+mt+`
`+Mt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||et==="")&&(ht=!1);ht&&(P.diagnostics={runnable:k,programLog:q,vertexShader:{log:W,prefix:m},fragmentShader:{log:et,prefix:p}})}s.deleteShader(E),s.deleteShader(A),R=new Yr(s,x),w=G1(s,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,D1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var tb=0,Ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Of(t),e.set(t,i)),i}},Of=class{constructor(t){this.id=tb++,this.code=t,this.usedTimes=0}};function eb(n,t,e,i,s,r,o){let a=new Rr,c=new Ff,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,P,N,z){let G=N.fog,q=z.geometry,W=w.isMeshStandardMaterial?N.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),k=et&&et.mapping===Ma?et.image.height:null,ht=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=mt!==void 0?mt.length:0,Nt=0;q.morphAttributes.position!==void 0&&(Nt=1),q.morphAttributes.normal!==void 0&&(Nt=2),q.morphAttributes.color!==void 0&&(Nt=3);let qt,ce,ne,$;if(ht){let ae=yi[ht];qt=ae.vertexShader,ce=ae.fragmentShader}else qt=w.vertexShader,ce=w.fragmentShader,c.update(w),ne=c.getVertexShaderID(w),$=c.getFragmentShaderID(w);let st=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Dt=z.isInstancedMesh===!0,At=z.isBatchedMesh===!0,Jt=!!w.map,_e=!!w.matcap,L=!!et,it=!!w.aoMap,j=!!w.lightMap,J=!!w.bumpMap,Q=!!w.normalMap,ft=!!w.displacementMap,rt=!!w.emissiveMap,dt=!!w.metalnessMap,Ht=!!w.roughnessMap,Gt=w.anisotropy>0,C=w.clearcoat>0,S=w.dispersion>0,B=w.iridescence>0,Y=w.sheen>0,nt=w.transmission>0,Z=Gt&&!!w.anisotropyMap,Pt=C&&!!w.clearcoatMap,ut=C&&!!w.clearcoatNormalMap,Ct=C&&!!w.clearcoatRoughnessMap,Rt=B&&!!w.iridescenceMap,ot=B&&!!w.iridescenceThicknessMap,vt=Y&&!!w.sheenColorMap,zt=Y&&!!w.sheenRoughnessMap,Lt=!!w.specularMap,xt=!!w.specularColorMap,Yt=!!w.specularIntensityMap,U=nt&&!!w.transmissionMap,ct=nt&&!!w.thicknessMap,pt=!!w.gradientMap,Tt=!!w.alphaMap,at=w.alphaTest>0,tt=!!w.alphaHash,It=!!w.extensions,Wt=Xi;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let ve={shaderID:ht,shaderType:w.type,shaderName:w.name,vertexShader:qt,fragmentShader:ce,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:At,batchingColor:At&&z._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&z.instanceColor!==null,instancingMorph:Dt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Os,alphaToCoverage:!!w.alphaToCoverage,map:Jt,matcap:_e,envMap:L,envMapMode:L&&et.mapping,envMapCubeUVHeight:k,aoMap:it,lightMap:j,bumpMap:J,normalMap:Q,displacementMap:f&&ft,emissiveMap:rt,normalMapObjectSpace:Q&&w.normalMapType===Em,normalMapTangentSpace:Q&&w.normalMapType===mf,metalnessMap:dt,roughnessMap:Ht,anisotropy:Gt,anisotropyMap:Z,clearcoat:C,clearcoatMap:Pt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Ct,dispersion:S,iridescence:B,iridescenceMap:Rt,iridescenceThicknessMap:ot,sheen:Y,sheenColorMap:vt,sheenRoughnessMap:zt,specularMap:Lt,specularColorMap:xt,specularIntensityMap:Yt,transmission:nt,transmissionMap:U,thicknessMap:ct,gradientMap:pt,opaque:w.transparent===!1&&w.blending===Ns&&w.alphaToCoverage===!1,alphaMap:Tt,alphaTest:at,alphaHash:tt,combine:w.combine,mapUv:Jt&&x(w.map.channel),aoMapUv:it&&x(w.aoMap.channel),lightMapUv:j&&x(w.lightMap.channel),bumpMapUv:J&&x(w.bumpMap.channel),normalMapUv:Q&&x(w.normalMap.channel),displacementMapUv:ft&&x(w.displacementMap.channel),emissiveMapUv:rt&&x(w.emissiveMap.channel),metalnessMapUv:dt&&x(w.metalnessMap.channel),roughnessMapUv:Ht&&x(w.roughnessMap.channel),anisotropyMapUv:Z&&x(w.anisotropyMap.channel),clearcoatMapUv:Pt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(w.sheenRoughnessMap.channel),specularMapUv:Lt&&x(w.specularMap.channel),specularColorMapUv:xt&&x(w.specularColorMap.channel),specularIntensityMapUv:Yt&&x(w.specularIntensityMap.channel),transmissionMapUv:U&&x(w.transmissionMap.channel),thicknessMapUv:ct&&x(w.thicknessMap.channel),alphaMapUv:Tt&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Q||Gt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(Jt||Tt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Jt&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:rt&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)b.push(P),b.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(b,w),M(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let b=g[w.type],P;if(b){let N=yi[b];P=Om.clone(N.uniforms)}else P=w.uniforms;return P}function E(w,b){let P;for(let N=0,z=h.length;N<z;N++){let G=h[N];if(G.cacheKey===b){P=G,++P.usedTimes;break}}return P===void 0&&(P=new j1(n,b,w,r),h.push(P)),P}function A(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function I(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:R}}function nb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ib(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function h0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function u0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||ib),i.length>1&&i.sort(f||h0),s.length>1&&s.sort(f||h0)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function sb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new u0,n.set(i,[o])):s>=r.length?(o=new u0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function rb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new bt};break;case"SpotLight":e={position:new D,direction:new D,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function ob(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ab=0;function lb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cb(n){let t=new rb,e=ob(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new de,o=new de;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,M=0,v=0,E=0,A=0,I=0;l.sort(lb);for(let w=0,b=l.length;w<b;w++){let P=l[w],N=P.color,z=P.intensity,G=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*z,u+=N.g*z,f+=N.b*z;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],z);I++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=P.shadow.matrix,_++}i.directional[d]=W,d++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[x]=W;let et=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,et.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=et.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=q,v++}x++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(z),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let et=P.shadow,k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,k.shadowCameraNear=et.camera.near,k.shadowCameraFar=et.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(z),W.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=I,i.version=ab++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let M=l[p];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function f0(n){let t=new cb(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new f0(n),t.set(s,[a])):r>=o.length?(a=new f0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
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
}`;function db(n,t,e){let i=new Ur,s=new K,r=new K,o=new Ee,a=new rc({depthPacking:Tm}),c=new oc,l={},h=e.maxTextureSize,u={[Oi]:xn,[xn]:Oi,[nn]:nn},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:ub,fragmentShader:fb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let p=this.type;this.render=function(A,I,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==_i&&this.type===_i,G=p===_i&&this.type!==_i;for(let q=0,W=A.length;q<W;q++){let et=A[q],k=et.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ht=k.getFrameExtents();if(s.multiply(ht),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,k.mapSize.y=r.y)),k.map===null||z===!0||G===!0){let Mt=this.type!==_i?{minFilter:Sn,magFilter:Sn}:{};k.map!==null&&k.map.dispose(),k.map=new mi(s.x,s.y,Mt),k.map.texture.name=et.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let mt=k.getViewportCount();for(let Mt=0;Mt<mt;Mt++){let Nt=k.getViewport(Mt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),N.viewport(o),k.updateMatrices(et,Mt),i=k.getFrustum(),v(I,R,k.camera,et,this.type)}k.isPointLightShadow!==!0&&this.type===_i&&_(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,P)};function _(A,I){let R=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,R,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,R,d,x,null)}function M(A,I,R,w){let b=null,P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=b.uuid,z=I.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let q=G[z];q===void 0&&(q=b.clone(),G[z]=q,I.addEventListener("dispose",E)),b=q}if(b.visible=I.visible,b.wireframe=I.wireframe,w===_i?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=n.properties.get(b);N.light=R}return b}function v(A,I,R,w,b){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===_i)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let z=t.update(A),G=A.material;if(Array.isArray(G)){let q=z.groups;for(let W=0,et=q.length;W<et;W++){let k=q[W],ht=G[k.materialIndex];if(ht&&ht.visible){let mt=M(A,ht,w,b);A.onBeforeShadow(n,A,I,R,z,mt,k),n.renderBufferDirect(R,null,z,mt,A,k),A.onAfterShadow(n,A,I,R,z,mt,k)}}}else if(G.visible){let q=M(A,G,w,b);A.onBeforeShadow(n,A,I,R,z,q,null),n.renderBufferDirect(R,null,z,q,A,null),A.onAfterShadow(n,A,I,R,z,q,null)}}let N=A.children;for(let z=0,G=N.length;z<G;z++)v(N[z],I,R,w,b)}function E(A){A.target.removeEventListener("dispose",E);for(let R in l){let w=l[R],b=A.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var pb={[vc]:yc,[Mc]:wc,[bc]:Tc,[Fs]:Sc,[yc]:vc,[wc]:Mc,[Tc]:bc,[Sc]:Fs};function mb(n,t){function e(){let U=!1,ct=new Ee,pt=null,Tt=new Ee(0,0,0,0);return{setMask:function(at){pt!==at&&!U&&(n.colorMask(at,at,at,at),pt=at)},setLocked:function(at){U=at},setClear:function(at,tt,It,Wt,ve){ve===!0&&(at*=Wt,tt*=Wt,It*=Wt),ct.set(at,tt,It,Wt),Tt.equals(ct)===!1&&(n.clearColor(at,tt,It,Wt),Tt.copy(ct))},reset:function(){U=!1,pt=null,Tt.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,pt=null,Tt=null,at=null;return{setReversed:function(tt){if(ct!==tt){let It=t.get("EXT_clip_control");tt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ct=tt;let Wt=at;at=null,this.setClear(Wt)}},getReversed:function(){return ct},setTest:function(tt){tt?st(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(tt){pt!==tt&&!U&&(n.depthMask(tt),pt=tt)},setFunc:function(tt){if(ct&&(tt=pb[tt]),Tt!==tt){switch(tt){case vc:n.depthFunc(n.NEVER);break;case yc:n.depthFunc(n.ALWAYS);break;case Mc:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case bc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=tt}},setLocked:function(tt){U=tt},setClear:function(tt){at!==tt&&(ct&&(tt=1-tt),n.clearDepth(tt),at=tt)},reset:function(){U=!1,pt=null,Tt=null,at=null,ct=!1}}}function s(){let U=!1,ct=null,pt=null,Tt=null,at=null,tt=null,It=null,Wt=null,ve=null;return{setTest:function(ae){U||(ae?st(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(ae){ct!==ae&&!U&&(n.stencilMask(ae),ct=ae)},setFunc:function(ae,Ri,di){(pt!==ae||Tt!==Ri||at!==di)&&(n.stencilFunc(ae,Ri,di),pt=ae,Tt=Ri,at=di)},setOp:function(ae,Ri,di){(tt!==ae||It!==Ri||Wt!==di)&&(n.stencilOp(ae,Ri,di),tt=ae,It=Ri,Wt=di)},setLocked:function(ae){U=ae},setClear:function(ae){ve!==ae&&(n.clearStencil(ae),ve=ae)},reset:function(){U=!1,ct=null,pt=null,Tt=null,at=null,tt=null,It=null,Wt=null,ve=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,M=null,v=null,E=null,A=null,I=new bt(0,0,0),R=0,w=!1,b=null,P=null,N=null,z=null,G=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,et=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=et>=1):k.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=et>=2);let ht=null,mt={},Mt=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),qt=new Ee().fromArray(Mt),ce=new Ee().fromArray(Nt);function ne(U,ct,pt,Tt){let at=new Uint8Array(4),tt=n.createTexture();n.bindTexture(U,tt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<pt;It++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(ct+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return tt}let $={};$[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(Fs),J(!1),Q(tf),st(n.CULL_FACE),it(Wi);function st(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Dt(U,ct){return u[U]!==ct?(n.bindFramebuffer(U,ct),u[U]=ct,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function At(U,ct){let pt=d,Tt=!1;if(U){pt=f.get(ct),pt===void 0&&(pt=[],f.set(ct,pt));let at=U.textures;if(pt.length!==at.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,It=at.length;tt<It;tt++)pt[tt]=n.COLOR_ATTACHMENT0+tt;pt.length=at.length,Tt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(pt)}function Jt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let _e={[cs]:n.FUNC_ADD,[Kp]:n.FUNC_SUBTRACT,[jp]:n.FUNC_REVERSE_SUBTRACT};_e[tm]=n.MIN,_e[em]=n.MAX;let L={[nm]:n.ZERO,[im]:n.ONE,[sm]:n.SRC_COLOR,[Vl]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[lm]:n.DST_COLOR,[om]:n.DST_ALPHA,[rm]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[cm]:n.ONE_MINUS_DST_COLOR,[am]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[fm]:n.ONE_MINUS_CONSTANT_COLOR,[dm]:n.CONSTANT_ALPHA,[pm]:n.ONE_MINUS_CONSTANT_ALPHA};function it(U,ct,pt,Tt,at,tt,It,Wt,ve,ae){if(U===Wi){x===!0&&(wt(n.BLEND),x=!1);return}if(x===!1&&(st(n.BLEND),x=!0),U!==Jp){if(U!==m||ae!==w){if((p!==cs||v!==cs)&&(n.blendEquation(n.FUNC_ADD),p=cs,v=cs),ae)switch(U){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nf:n.blendFunc(n.ONE,n.ONE);break;case sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,M=null,E=null,A=null,I.set(0,0,0),R=0,m=U,w=ae}return}at=at||ct,tt=tt||pt,It=It||Tt,(ct!==p||at!==v)&&(n.blendEquationSeparate(_e[ct],_e[at]),p=ct,v=at),(pt!==_||Tt!==M||tt!==E||It!==A)&&(n.blendFuncSeparate(L[pt],L[Tt],L[tt],L[It]),_=pt,M=Tt,E=tt,A=It),(Wt.equals(I)===!1||ve!==R)&&(n.blendColor(Wt.r,Wt.g,Wt.b,ve),I.copy(Wt),R=ve),m=U,w=!1}function j(U,ct){U.side===nn?wt(n.CULL_FACE):st(n.CULL_FACE);let pt=U.side===xn;ct&&(pt=!pt),J(pt),U.blending===Ns&&U.transparent===!1?it(Wi):it(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Tt=U.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function Q(U){U!==$p?(st(n.CULL_FACE),U!==P&&(U===tf?n.cullFace(n.BACK):U===Qp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),P=U}function ft(U){U!==N&&(W&&n.lineWidth(U),N=U)}function rt(U,ct,pt){U?(st(n.POLYGON_OFFSET_FILL),(z!==ct||G!==pt)&&(n.polygonOffset(ct,pt),z=ct,G=pt)):wt(n.POLYGON_OFFSET_FILL)}function dt(U){U?st(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function Ht(U){U===void 0&&(U=n.TEXTURE0+q-1),ht!==U&&(n.activeTexture(U),ht=U)}function Gt(U,ct,pt){pt===void 0&&(ht===null?pt=n.TEXTURE0+q-1:pt=ht);let Tt=mt[pt];Tt===void 0&&(Tt={type:void 0,texture:void 0},mt[pt]=Tt),(Tt.type!==U||Tt.texture!==ct)&&(ht!==pt&&(n.activeTexture(pt),ht=pt),n.bindTexture(U,ct||$[U]),Tt.type=U,Tt.texture=ct)}function C(){let U=mt[ht];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(U){qt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),qt.copy(U))}function zt(U){ce.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ce.copy(U))}function Lt(U,ct){let pt=l.get(ct);pt===void 0&&(pt=new WeakMap,l.set(ct,pt));let Tt=pt.get(U);Tt===void 0&&(Tt=n.getUniformBlockIndex(ct,U.name),pt.set(U,Tt))}function xt(U,ct){let Tt=l.get(ct).get(U);c.get(ct)!==Tt&&(n.uniformBlockBinding(ct,Tt,U.__bindingPointIndex),c.set(ct,Tt))}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,mt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,M=null,v=null,E=null,A=null,I=new bt(0,0,0),R=0,w=!1,b=null,P=null,N=null,z=null,G=null,qt.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:wt,bindFramebuffer:Dt,drawBuffers:At,useProgram:Jt,setBlending:it,setMaterial:j,setFlipSided:J,setCullFace:Q,setLineWidth:ft,setPolygonOffset:rt,setScissorTest:dt,activeTexture:Ht,bindTexture:Gt,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Rt,texImage3D:ot,updateUBOMapping:Lt,uniformBlockBinding:xt,texStorage2D:ut,texStorage3D:Ct,texSubImage2D:Y,texSubImage3D:nt,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pt,scissor:vt,viewport:zt,reset:Yt}}function gb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):$o("canvas")}function x(C,S,B){let Y=1,nt=Gt(C);if((nt.width>B||nt.height>B)&&(Y=B/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(Y*nt.width),Pt=Math.floor(Y*nt.height);u===void 0&&(u=g(Z,Pt));let ut=S?g(Z,Pt):u;return ut.width=Z,ut.height=Pt,ut.getContext("2d").drawImage(C,0,0,Z,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+Pt+")."),ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,S,B,Y,nt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=S;if(S===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),S===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){let Pt=nt?Yo:ie.getTransfer(Y);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=Pt===ue?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(C,S){let B;return C?S===null||S===gs||S===Gr?B=n.DEPTH24_STENCIL8:S===oi?B=n.DEPTH32F_STENCIL8:S===kr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gs||S===Gr?B=n.DEPTH_COMPONENT24:S===oi?B=n.DEPTH_COMPONENT32F:S===kr&&(B=n.DEPTH_COMPONENT16),B}function E(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Sn&&C.minFilter!==gn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){let S=C.target;S.removeEventListener("dispose",A),R(S),S.isVideoTexture&&h.delete(S)}function I(C){let S=C.target;S.removeEventListener("dispose",I),b(S)}function R(C){let S=i.get(C);if(S.__webglInit===void 0)return;let B=C.source,Y=f.get(B);if(Y){let nt=Y[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(C),Object.keys(Y).length===0&&f.delete(B)}i.remove(C)}function w(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let B=C.source,Y=f.get(B);delete Y[S.__cacheKey],o.memory.textures--}function b(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let nt=0;nt<S.__webglFramebuffer[Y].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[Y][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)n.deleteFramebuffer(S.__webglFramebuffer[Y]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=C.textures;for(let Y=0,nt=B.length;Y<nt;Y++){let Z=i.get(B[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(B[Y])}i.remove(C)}let P=0;function N(){P=0}function z(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function G(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function q(C,S){let B=i.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,C,S);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}function W(C,S){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){$(B,C,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)}function et(C,S){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){$(B,C,S);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)}function k(C,S){let B=i.get(C);if(C.version>0&&B.__version!==C.version){st(B,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)}let ht={[hs]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},mt={[Sn]:n.NEAREST,[Sm]:n.NEAREST_MIPMAP_NEAREST,[ba]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Mt={[Am]:n.NEVER,[Dm]:n.ALWAYS,[Cm]:n.LESS,[gf]:n.LEQUAL,[Rm]:n.EQUAL,[Lm]:n.GEQUAL,[Im]:n.GREATER,[Pm]:n.NOTEQUAL};function Nt(C,S){if(S.type===oi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===gn||S.magFilter===Cc||S.magFilter===ba||S.magFilter===vi||S.minFilter===gn||S.minFilter===Cc||S.minFilter===ba||S.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ht[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ht[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ht[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,mt[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Sn||S.minFilter!==ba&&S.minFilter!==vi||S.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function qt(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));let Y=S.source,nt=f.get(Y);nt===void 0&&(nt={},f.set(Y,nt));let Z=G(S);if(Z!==C.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[Z].usedTimes++;let Pt=nt[C.__cacheKey];Pt!==void 0&&(nt[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(S)),C.__cacheKey=Z,C.__webglTexture=nt[Z].texture}return B}function ce(C,S,B){return Math.floor(Math.floor(C/B)/S)}function ne(C,S,B,Y){let Z=C.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,B,Y,S.data);else{Z.sort((ot,vt)=>ot.start-vt.start);let Pt=0;for(let ot=1;ot<Z.length;ot++){let vt=Z[Pt],zt=Z[ot],Lt=vt.start+vt.count,xt=ce(zt.start,S.width,4),Yt=ce(vt.start,S.width,4);zt.start<=Lt+1&&xt===Yt&&ce(zt.start+zt.count-1,S.width,4)===xt?vt.count=Math.max(vt.count,zt.start+zt.count-vt.start):(++Pt,Z[Pt]=zt)}Z.length=Pt+1;let ut=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ot=0,vt=Z.length;ot<vt;ot++){let zt=Z[ot],Lt=Math.floor(zt.start/4),xt=Math.ceil(zt.count/4),Yt=Lt%S.width,U=Math.floor(Lt/S.width),ct=xt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Yt,U,ct,pt,B,Y,S.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function $(C,S,B){let Y=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=n.TEXTURE_3D);let nt=qt(C,S),Z=S.source;e.bindTexture(Y,C.__webglTexture,n.TEXTURE0+B);let Pt=i.get(Z);if(Z.version!==Pt.__version||nt===!0){e.activeTexture(n.TEXTURE0+B);let ut=ie.getPrimaries(ie.workingColorSpace),Ct=S.colorSpace===qi?null:ie.getPrimaries(S.colorSpace),Rt=S.colorSpace===qi||ut===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ot=x(S.image,!1,s.maxTextureSize);ot=Ht(S,ot);let vt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),Lt=M(S.internalFormat,vt,zt,S.colorSpace,S.isVideoTexture);Nt(Y,S);let xt,Yt=S.mipmaps,U=S.isVideoTexture!==!0,ct=Pt.__version===void 0||nt===!0,pt=Z.dataReady,Tt=E(S,ot);if(S.isDepthTexture)Lt=v(S.format===Hr,S.type),ct&&(U?e.texStorage2D(n.TEXTURE_2D,1,Lt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Lt,ot.width,ot.height,0,vt,zt,null));else if(S.isDataTexture)if(Yt.length>0){U&&ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Lt,Yt[0].width,Yt[0].height);for(let at=0,tt=Yt.length;at<tt;at++)xt=Yt[at],U?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,xt.width,xt.height,vt,zt,xt.data):e.texImage2D(n.TEXTURE_2D,at,Lt,xt.width,xt.height,0,vt,zt,xt.data);S.generateMipmaps=!1}else U?(ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Lt,ot.width,ot.height),pt&&ne(S,ot,vt,zt)):e.texImage2D(n.TEXTURE_2D,0,Lt,ot.width,ot.height,0,vt,zt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Lt,Yt[0].width,Yt[0].height,ot.depth);for(let at=0,tt=Yt.length;at<tt;at++)if(xt=Yt[at],S.format!==Xn)if(vt!==null)if(U){if(pt)if(S.layerUpdates.size>0){let It=Tf(xt.width,xt.height,S.format,S.type);for(let Wt of S.layerUpdates){let ve=xt.data.subarray(Wt*It/xt.data.BYTES_PER_ELEMENT,(Wt+1)*It/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Wt,xt.width,xt.height,1,vt,ve)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,xt.width,xt.height,ot.depth,vt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Lt,xt.width,xt.height,ot.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,xt.width,xt.height,ot.depth,vt,zt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Lt,xt.width,xt.height,ot.depth,0,vt,zt,xt.data)}else{U&&ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Lt,Yt[0].width,Yt[0].height);for(let at=0,tt=Yt.length;at<tt;at++)xt=Yt[at],S.format!==Xn?vt!==null?U?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,xt.width,xt.height,vt,zt,xt.data):e.texImage2D(n.TEXTURE_2D,at,Lt,xt.width,xt.height,0,vt,zt,xt.data)}else if(S.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Lt,ot.width,ot.height,ot.depth),pt)if(S.layerUpdates.size>0){let at=Tf(ot.width,ot.height,S.format,S.type);for(let tt of S.layerUpdates){let It=ot.data.subarray(tt*at/ot.data.BYTES_PER_ELEMENT,(tt+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,vt,zt,It)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,zt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,ot.width,ot.height,ot.depth,0,vt,zt,ot.data);else if(S.isData3DTexture)U?(ct&&e.texStorage3D(n.TEXTURE_3D,Tt,Lt,ot.width,ot.height,ot.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,zt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,ot.width,ot.height,ot.depth,0,vt,zt,ot.data);else if(S.isFramebufferTexture){if(ct)if(U)e.texStorage2D(n.TEXTURE_2D,Tt,Lt,ot.width,ot.height);else{let at=ot.width,tt=ot.height;for(let It=0;It<Tt;It++)e.texImage2D(n.TEXTURE_2D,It,Lt,at,tt,0,vt,zt,null),at>>=1,tt>>=1}}else if(Yt.length>0){if(U&&ct){let at=Gt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Lt,at.width,at.height)}for(let at=0,tt=Yt.length;at<tt;at++)xt=Yt[at],U?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,vt,zt,xt):e.texImage2D(n.TEXTURE_2D,at,Lt,vt,zt,xt);S.generateMipmaps=!1}else if(U){if(ct){let at=Gt(ot);e.texStorage2D(n.TEXTURE_2D,Tt,Lt,at.width,at.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,zt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Lt,vt,zt,ot);m(S)&&p(Y),Pt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function st(C,S,B){if(S.image.length!==6)return;let Y=qt(C,S),nt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let Z=i.get(nt);if(nt.version!==Z.__version||Y===!0){e.activeTexture(n.TEXTURE0+B);let Pt=ie.getPrimaries(ie.workingColorSpace),ut=S.colorSpace===qi?null:ie.getPrimaries(S.colorSpace),Ct=S.colorSpace===qi||Pt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,vt=[];for(let tt=0;tt<6;tt++)!Rt&&!ot?vt[tt]=x(S.image[tt],!0,s.maxCubemapSize):vt[tt]=ot?S.image[tt].image:S.image[tt],vt[tt]=Ht(S,vt[tt]);let zt=vt[0],Lt=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),Yt=M(S.internalFormat,Lt,xt,S.colorSpace),U=S.isVideoTexture!==!0,ct=Z.__version===void 0||Y===!0,pt=nt.dataReady,Tt=E(S,zt);Nt(n.TEXTURE_CUBE_MAP,S);let at;if(Rt){U&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Yt,zt.width,zt.height);for(let tt=0;tt<6;tt++){at=vt[tt].mipmaps;for(let It=0;It<at.length;It++){let Wt=at[It];S.format!==Xn?Lt!==null?U?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It,0,0,Wt.width,Wt.height,Lt,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It,Yt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It,0,0,Wt.width,Wt.height,Lt,xt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It,Yt,Wt.width,Wt.height,0,Lt,xt,Wt.data)}}}else{if(at=S.mipmaps,U&&ct){at.length>0&&Tt++;let tt=Gt(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Yt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt[tt].width,vt[tt].height,Lt,xt,vt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,vt[tt].width,vt[tt].height,0,Lt,xt,vt[tt].data);for(let It=0;It<at.length;It++){let ve=at[It].image[tt].image;U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It+1,0,0,ve.width,ve.height,Lt,xt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It+1,Yt,ve.width,ve.height,0,Lt,xt,ve.data)}}else{U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Lt,xt,vt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,Lt,xt,vt[tt]);for(let It=0;It<at.length;It++){let Wt=at[It];U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It+1,0,0,Lt,xt,Wt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It+1,Yt,Lt,xt,Wt.image[tt])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Z.__version=nt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function wt(C,S,B,Y,nt,Z){let Pt=r.convert(B.format,B.colorSpace),ut=r.convert(B.type),Ct=M(B.internalFormat,Pt,ut,B.colorSpace),Rt=i.get(S),ot=i.get(B);if(ot.__renderTarget=S,!Rt.__hasExternalTextures){let vt=Math.max(1,S.width>>Z),zt=Math.max(1,S.height>>Z);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,Ct,vt,zt,S.depth,0,Pt,ut,null):e.texImage2D(nt,Z,Ct,vt,zt,0,Pt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),rt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,nt,ot.__webglTexture,0,ft(S)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,nt,ot.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(C,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let Y=S.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,Z=v(S.stencilBuffer,nt),Pt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=ft(S);rt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,Z,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,C)}else{let Y=S.textures;for(let nt=0;nt<Y.length;nt++){let Z=Y[nt],Pt=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),Ct=M(Z.internalFormat,Pt,ut,Z.colorSpace),Rt=ft(S);B&&rt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Ct,S.width,S.height):rt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Ct,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let nt=Y.__webglTexture,Z=ft(S);if(S.depthTexture.format===wr)rt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Hr)rt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Jt(C){let S=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=Y}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?At(S.__webglFramebuffer[0],C):At(S.__webglFramebuffer,C)}else if(B){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=n.createRenderbuffer(),Dt(S.__webglDepthbuffer[Y],C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Dt(S.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(C,S,B){let Y=i.get(C);S!==void 0&&wt(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Jt(C)}function L(C){let S=C.texture,B=i.get(C),Y=i.get(S);C.addEventListener("dispose",I);let nt=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=S.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[ut]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)B.__webglFramebuffer[ut][Ct]=n.createFramebuffer()}else B.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)B.__webglFramebuffer[ut]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let ut=0,Ct=nt.length;ut<Ct;ut++){let Rt=i.get(nt[ut]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&rt(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){let Ct=nt[ut];B.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ut]);let Rt=r.convert(Ct.format,Ct.colorSpace),ot=r.convert(Ct.type),vt=M(Ct.internalFormat,Rt,ot,Ct.colorSpace,C.isXRRenderTarget===!0),zt=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,vt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,B.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)wt(B.__webglFramebuffer[ut][Ct],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ct);else wt(B.__webglFramebuffer[ut],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ut=0,Ct=nt.length;ut<Ct;ut++){let Rt=nt[ut],ot=i.get(Rt),vt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),Nt(vt,Rt),wt(B.__webglFramebuffer,C,Rt,n.COLOR_ATTACHMENT0+ut,vt,0),m(Rt)&&p(vt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),Nt(ut,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)wt(B.__webglFramebuffer[Ct],C,S,n.COLOR_ATTACHMENT0,ut,Ct);else wt(B.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,ut,0);m(S)&&p(ut),e.unbindTexture()}C.depthBuffer&&Jt(C)}function it(C){let S=C.textures;for(let B=0,Y=S.length;B<Y;B++){let nt=S[B];if(m(nt)){let Z=_(C),Pt=i.get(nt).__webglTexture;e.bindTexture(Z,Pt),p(Z),e.unbindTexture()}}}let j=[],J=[];function Q(C){if(C.samples>0){if(rt(C)===!1){let S=C.textures,B=C.width,Y=C.height,nt=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(C),ut=S.length>1;if(ut)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Ct=C.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let ot=i.get(S[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,B,Y,0,0,B,Y,nt,n.NEAREST),c===!0&&(j.length=0,J.length=0,j.push(n.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(j.push(Z),J.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let ot=i.get(S[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function rt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ht(C,S){let B=C.colorSpace,Y=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Os&&B!==qi&&(ie.getTransfer(B)===ue?(Y!==Xn||nt!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=k,this.rebindTextures=_e,this.setupRenderTarget=L,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=rt}function xb(n,t){function e(i,s=qi){let r,o=ie.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lf)return n.BYTE;if(i===cf)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Rc)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Vr)return n.HALF_FLOAT;if(i===ff)return n.ALPHA;if(i===df)return n.RGB;if(i===Xn)return n.RGBA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===pf)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Ta||i===Ea)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fc||i===Oc||i===Bc||i===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kc||i===Vc||i===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kc||i===Vc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Qc||i===Jc||i===Kc||i===jc||i===th||i===eh||i===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$c)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===th)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===sh||i===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ih)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===ah||i===lh||i===ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var _b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wn({vertexShader:_b,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ds(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends Bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Bf,p={},_=e.getContextAttributes(),M=null,v=null,E=[],A=[],I=new K,R=null,w=new ln;w.viewport=new Ee;let b=new ln;b.viewport=new Ee;let P=[w,b],N=new xc,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=E[$];return st===void 0&&(st=new Ir,E[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=E[$];return st===void 0&&(st=new Ir,E[$]=st),st.getGripSpace()},this.getHand=function($){let st=E[$];return st===void 0&&(st=new Ir,E[$]=st),st.getHandSpace()};function q($){let st=A.indexOf($.inputSource);if(st===-1)return;let wt=E[st];wt!==void 0&&(wt.update($.inputSource,$.frame,l||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",et);for(let $=0;$<E.length;$++){let st=A[$];st!==null&&(A[$]=null,E[$].disconnect(st))}z=null,G=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Dt=null,At=null;_.depth&&(At=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Hr:wr,Dt=_.stencil?Gr:gs);let Jt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new mi(f.textureWidth,f.textureHeight,{format:Xn,type:ri,depthTexture:new sa(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new mi(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et($){for(let st=0;st<$.removed.length;st++){let wt=$.removed[st],Dt=A.indexOf(wt);Dt>=0&&(A[Dt]=null,E[Dt].disconnect(wt))}for(let st=0;st<$.added.length;st++){let wt=$.added[st],Dt=A.indexOf(wt);if(Dt===-1){for(let Jt=0;Jt<E.length;Jt++)if(Jt>=A.length){A.push(wt),Dt=Jt;break}else if(A[Jt]===null){A[Jt]=wt,Dt=Jt;break}if(Dt===-1)break}let At=E[Dt];At&&At.connect(wt)}}let k=new D,ht=new D;function mt($,st,wt){k.setFromMatrixPosition(st.matrixWorld),ht.setFromMatrixPosition(wt.matrixWorld);let Dt=k.distanceTo(ht),At=st.projectionMatrix.elements,Jt=wt.projectionMatrix.elements,_e=At[14]/(At[10]-1),L=At[14]/(At[10]+1),it=(At[9]+1)/At[5],j=(At[9]-1)/At[5],J=(At[8]-1)/At[0],Q=(Jt[8]+1)/Jt[0],ft=_e*J,rt=_e*Q,dt=Dt/(-J+Q),Ht=dt*-J;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ht),$.translateZ(dt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Gt=_e+dt,C=L+dt,S=ft-Ht,B=rt+(Dt-Ht),Y=it*L/C*Gt,nt=j*L/C*Gt;$.projectionMatrix.makePerspective(S,B,Y,nt,Gt,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Mt($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=b.near=w.near=st,N.far=b.far=w.far=wt,(z!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,G=N.far),N.layers.mask=$.layers.mask|6,w.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let Dt=$.parent,At=N.cameras;Mt(N,Dt);for(let Jt=0;Jt<At.length;Jt++)Mt(At[Jt],Dt);At.length===2?mt(N,w,b):N.projectionMatrix.copy(w.projectionMatrix),Nt($,N,Dt)};function Nt($,st,wt){wt===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Tr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let qt=null;function ce($,st){if(h=st.getViewerPose(l||o),g=st,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Dt=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let L=0;L<wt.length;L++){let it=wt[L],j=null;if(d!==null)j=d.getViewport(it);else{let Q=u.getViewSubImage(f,it);j=Q.viewport,L===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let J=P[L];J===void 0&&(J=new ln,J.layers.enable(L),J.viewport=new Ee,P[L]=J),J.matrix.fromArray(it.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(it.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(j.x,j.y,j.width,j.height),L===0&&(N.matrix.copy(J.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(J)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let L=u.getDepthInformation(wt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<wt.length;L++){let it=wt[L].camera;if(it){let j=p[it];j||(j=new ra,p[it]=j);let J=u.getCameraImage(it);j.sourceTexture=J}}}}for(let wt=0;wt<E.length;wt++){let Dt=A[wt],At=E[wt];Dt!==null&&At!==void 0&&At.update(Dt,st,l||o)}qt&&qt($,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}let ne=new d0;ne.setAnimationLoop(ce),this.setAnimationLoop=function($){qt=$},this.dispose=function(){}}},Xs=new ii,yb=new de;function Mb(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Mf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,Xs.copy(v),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(Xs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let v=M.program;i.uniformBlockBinding(_,v)}function l(_,M){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(_,E);let A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let M=u();_.__bindingPointIndex=M;let v=n.createBuffer(),E=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,I=v.length;A<I;A++){let R=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,b=R.length;w<b;w++){let P=R[w];if(d(P,A,w,E)===!0){let N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],G=0;for(let q=0;q<z.length;q++){let W=z[q],et=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,N+G,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,G),G+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,v,E){let A=_.value,I=M+"_"+v;if(E[I]===void 0)return typeof A=="number"||typeof A=="boolean"?E[I]=A:E[I]=A.clone(),!0;{let R=E[I];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return E[I]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(_){let M=_.uniforms,v=0,E=16;for(let I=0,R=M.length;I<R;I++){let w=Array.isArray(M[I])?M[I]:[M[I]];for(let b=0,P=w.length;b<P;b++){let N=w[b],z=Array.isArray(N.value)?N.value:[N.value];for(let G=0,q=z.length;G<q;G++){let W=z[G],et=x(W),k=v%E,ht=k%et.boundary,mt=k+ht;v+=ht,mt!==0&&E-mt<et.storage&&(v+=E-mt),N.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=et.storage}}}let A=v%E;return A>0&&(v+=E-A),_.__size=v,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var dh=class{constructor(t={}){let{canvas:e=Um(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=ke;let A=0,I=0,R=null,w=-1,b=null,P=new Ee,N=new Ee,z=null,G=new bt(0),q=0,W=e.width,et=e.height,k=1,ht=null,mt=null,Mt=new Ee(0,0,W,et),Nt=new Ee(0,0,W,et),qt=!1,ce=new Ur,ne=!1,$=!1,st=new de,wt=new D,Dt=new Ee,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function _e(){return R===null?k:1}let L=i;function it(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",at,!1),L===null){let F="webgl2";if(L=it(F,T),L===null)throw it(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let j,J,Q,ft,rt,dt,Ht,Gt,C,S,B,Y,nt,Z,Pt,ut,Ct,Rt,ot,vt,zt,Lt,xt,Yt;function U(){j=new kM(L),j.init(),Lt=new xb(L,j),J=new DM(L,j,t,Lt),Q=new mb(L,j),J.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),ft=new HM(L),rt=new nb,dt=new gb(L,j,Q,rt,J,Lt,ft),Ht=new NM(v),Gt=new zM(v),C=new $_(L),xt=new PM(L,C),S=new VM(L,C,ft,xt),B=new XM(L,S,C,ft),ot=new WM(L,J,dt),ut=new UM(rt),Y=new eb(v,Ht,Gt,j,J,xt,ut),nt=new Mb(v,rt),Z=new sb,Pt=new hb(j),Rt=new IM(v,Ht,Gt,Q,B,d,c),Ct=new db(v,B,J),Yt=new bb(L,ft,J,Q),vt=new LM(L,j,ft),zt=new GM(L,j,ft),ft.programs=Y.programs,v.capabilities=J,v.extensions=j,v.properties=rt,v.renderLists=Z,v.shadowMap=Ct,v.state=Q,v.info=ft}U();let ct=new zf(v,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(W,et,!1))},this.getSize=function(T){return T.set(W,et)},this.setSize=function(T,F,H=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,et=F,e.width=Math.floor(T*k),e.height=Math.floor(F*k),H===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(W*k,et*k).floor()},this.setDrawingBufferSize=function(T,F,H){W=T,et=F,k=H,e.width=Math.floor(T*H),e.height=Math.floor(F*H),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Mt)},this.setViewport=function(T,F,H,X){T.isVector4?Mt.set(T.x,T.y,T.z,T.w):Mt.set(T,F,H,X),Q.viewport(P.copy(Mt).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(Nt)},this.setScissor=function(T,F,H,X){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,F,H,X),Q.scissor(N.copy(Nt).multiplyScalar(k).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){Q.setScissorTest(qt=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){mt=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,H=!0){let X=0;if(T){let O=!1;if(R!==null){let lt=R.texture.format;O=lt===Nc||lt===Uc||lt===Dc}if(O){let lt=R.texture.type,_t=lt===ri||lt===gs||lt===kr||lt===Gr||lt===Ic||lt===Pc,Et=Rt.getClearColor(),St=Rt.getClearAlpha(),Bt=Et.r,kt=Et.g,Ut=Et.b;_t?(g[0]=Bt,g[1]=kt,g[2]=Ut,g[3]=St,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Bt,x[1]=kt,x[2]=Ut,x[3]=St,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),H&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Rt.dispose(),Z.dispose(),Pt.dispose(),rt.dispose(),Ht.dispose(),Gt.dispose(),B.dispose(),xt.dispose(),Yt.dispose(),Y.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",di),ct.removeEventListener("sessionend",up),Cs.stop()};function pt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=ft.autoReset,F=Ct.enabled,H=Ct.autoUpdate,X=Ct.needsUpdate,O=Ct.type;U(),ft.autoReset=T,Ct.enabled=F,Ct.autoUpdate=H,Ct.needsUpdate=X,Ct.type=O}function at(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){let F=T.target;F.removeEventListener("dispose",tt),It(F)}function It(T){Wt(T),rt.remove(T)}function Wt(T){let F=rt.get(T).programs;F!==void 0&&(F.forEach(function(H){Y.releaseProgram(H)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,H,X,O,lt){F===null&&(F=At);let _t=O.isMesh&&O.matrixWorld.determinant()<0,Et=_x(T,F,H,X,O);Q.setMaterial(X,_t);let St=H.index,Bt=1;if(X.wireframe===!0){if(St=S.getWireframeAttribute(H),St===void 0)return;Bt=2}let kt=H.drawRange,Ut=H.attributes.position,Kt=kt.start*Bt,fe=(kt.start+kt.count)*Bt;lt!==null&&(Kt=Math.max(Kt,lt.start*Bt),fe=Math.min(fe,(lt.start+lt.count)*Bt)),St!==null?(Kt=Math.max(Kt,0),fe=Math.min(fe,St.count)):Ut!=null&&(Kt=Math.max(Kt,0),fe=Math.min(fe,Ut.count));let ze=fe-Kt;if(ze<0||ze===1/0)return;xt.setup(O,X,Et,H,St);let Se,me=vt;if(St!==null&&(Se=C.get(St),me=zt,me.setIndex(Se)),O.isMesh)X.wireframe===!0?(Q.setLineWidth(X.wireframeLinewidth*_e()),me.setMode(L.LINES)):me.setMode(L.TRIANGLES);else if(O.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),Q.setLineWidth(Ft*_e()),O.isLineSegments?me.setMode(L.LINES):O.isLineLoop?me.setMode(L.LINE_LOOP):me.setMode(L.LINE_STRIP)}else O.isPoints?me.setMode(L.POINTS):O.isSprite&&me.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))me.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ft=O._multiDrawStarts,De=O._multiDrawCounts,se=O._multiDrawCount,En=St?C.get(St).bytesPerElement:1,rr=rt.get(X).currentProgram.getUniforms();for(let An=0;An<se;An++)rr.setValue(L,"_gl_DrawID",An),me.render(Ft[An]/En,De[An])}else if(O.isInstancedMesh)me.renderInstances(Kt,ze,O.count);else if(H.isInstancedBufferGeometry){let Ft=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,De=Math.min(H.instanceCount,Ft);me.renderInstances(Kt,ze,De)}else me.render(Kt,ze)};function ve(T,F,H){T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=xn,T.needsUpdate=!0,fl(T,F,H),T.side=Oi,T.needsUpdate=!0,fl(T,F,H),T.side=nn):fl(T,F,H)}this.compile=function(T,F,H=null){H===null&&(H=T),p=Pt.get(H),p.init(F),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==H&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){let Et=lt[_t];ve(Et,H,O),X.add(Et)}else ve(lt,H,O),X.add(lt)}),p=M.pop(),X},this.compileAsync=function(T,F,H=null){let X=this.compile(T,F,H);return new Promise(O=>{function lt(){if(X.forEach(function(_t){rt.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){O(T);return}setTimeout(lt,10)}j.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ae=null;function Ri(T){ae&&ae(T)}function di(){Cs.stop()}function up(){Cs.start()}let Cs=new d0;Cs.setAnimationLoop(Ri),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){ae=T,ct.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},ct.addEventListener("sessionstart",di),ct.addEventListener("sessionend",up),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,F,R),p=Pt.get(T,M.length),p.init(F),M.push(p),st.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ce.setFromProjectionMatrix(st,ti,F.reversedDepth),$=this.localClippingEnabled,ne=ut.init(this.clippingPlanes,$),m=Z.get(T,_.length),m.init(),_.push(m),ct.enabled===!0&&ct.isPresenting===!0){let lt=v.xr.getDepthSensingMesh();lt!==null&&du(lt,F,-1/0,v.sortObjects)}du(T,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,mt),Jt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Jt&&Rt.addToRenderList(m,T),this.info.render.frame++,ne===!0&&ut.beginShadows();let H=p.state.shadowsArray;Ct.render(H,T,F),ne===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let lt=F.cameras;if(O.length>0)for(let _t=0,Et=lt.length;_t<Et;_t++){let St=lt[_t];dp(X,O,T,St)}Jt&&Rt.render(T);for(let _t=0,Et=lt.length;_t<Et;_t++){let St=lt[_t];fp(m,T,St,St.viewport)}}else O.length>0&&dp(X,O,T,F),Jt&&Rt.render(T),fp(m,T,F);R!==null&&I===0&&(dt.updateMultisampleRenderTarget(R),dt.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,F),xt.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],ne===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function du(T,F,H,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ce.intersectsSprite(T)){X&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(st);let _t=B.update(T),Et=T.material;Et.visible&&m.push(T,_t,Et,H,Dt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ce.intersectsObject(T))){let _t=B.update(T),Et=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Dt.copy(_t.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(st)),Array.isArray(Et)){let St=_t.groups;for(let Bt=0,kt=St.length;Bt<kt;Bt++){let Ut=St[Bt],Kt=Et[Ut.materialIndex];Kt&&Kt.visible&&m.push(T,_t,Kt,H,Dt.z,Ut)}}else Et.visible&&m.push(T,_t,Et,H,Dt.z,null)}}let lt=T.children;for(let _t=0,Et=lt.length;_t<Et;_t++)du(lt[_t],F,H,X)}function fp(T,F,H,X){let O=T.opaque,lt=T.transmissive,_t=T.transparent;p.setupLightsView(H),ne===!0&&ut.setGlobalState(v.clippingPlanes,H),X&&Q.viewport(P.copy(X)),O.length>0&&ul(O,F,H),lt.length>0&&ul(lt,F,H),_t.length>0&&ul(_t,F,H),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function dp(T,F,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new mi(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Vr:ri,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let lt=p.state.transmissionRenderTarget[X.id],_t=X.viewport||P;lt.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);let Et=v.getRenderTarget(),St=v.getActiveCubeFace(),Bt=v.getActiveMipmapLevel();v.setRenderTarget(lt),v.getClearColor(G),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Jt&&Rt.render(H);let kt=v.toneMapping;v.toneMapping=Xi;let Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ne===!0&&ut.setGlobalState(v.clippingPlanes,X),ul(T,H,X),dt.updateMultisampleRenderTarget(lt),dt.updateRenderTargetMipmap(lt),j.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let fe=0,ze=F.length;fe<ze;fe++){let Se=F[fe],me=Se.object,Ft=Se.geometry,De=Se.material,se=Se.group;if(De.side===nn&&me.layers.test(X.layers)){let En=De.side;De.side=xn,De.needsUpdate=!0,pp(me,H,X,Ft,De,se),De.side=En,De.needsUpdate=!0,Kt=!0}}Kt===!0&&(dt.updateMultisampleRenderTarget(lt),dt.updateRenderTargetMipmap(lt))}v.setRenderTarget(Et,St,Bt),v.setClearColor(G,q),Ut!==void 0&&(X.viewport=Ut),v.toneMapping=kt}function ul(T,F,H){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=T.length;O<lt;O++){let _t=T[O],Et=_t.object,St=_t.geometry,Bt=_t.group,kt=_t.material;kt.allowOverride===!0&&X!==null&&(kt=X),Et.layers.test(H.layers)&&pp(Et,F,H,St,kt,Bt)}}function pp(T,F,H,X,O,lt){T.onBeforeRender(v,F,H,X,O,lt),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(v,F,H,X,T,lt),O.transparent===!0&&O.side===nn&&O.forceSinglePass===!1?(O.side=xn,O.needsUpdate=!0,v.renderBufferDirect(H,F,X,O,T,lt),O.side=Oi,O.needsUpdate=!0,v.renderBufferDirect(H,F,X,O,T,lt),O.side=nn):v.renderBufferDirect(H,F,X,O,T,lt),T.onAfterRender(v,F,H,X,O,lt)}function fl(T,F,H){F.isScene!==!0&&(F=At);let X=rt.get(T),O=p.state.lights,lt=p.state.shadowsArray,_t=O.state.version,Et=Y.getParameters(T,O.state,lt,F,H),St=Y.getProgramCacheKey(Et),Bt=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?Gt:Ht).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",tt),Bt=new Map,X.programs=Bt);let kt=Bt.get(St);if(kt!==void 0){if(X.currentProgram===kt&&X.lightsStateVersion===_t)return gp(T,Et),kt}else Et.uniforms=Y.getUniforms(T),T.onBeforeCompile(Et,v),kt=Y.acquireProgram(Et,St),Bt.set(St,kt),X.uniforms=Et.uniforms;let Ut=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=ut.uniform),gp(T,Et),X.needsLights=yx(T),X.lightsStateVersion=_t,X.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=kt,X.uniformsList=null,kt}function mp(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Yr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function gp(T,F){let H=rt.get(T);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function _x(T,F,H,X,O){F.isScene!==!0&&(F=At),dt.resetTextureUnits();let lt=F.fog,_t=X.isMeshStandardMaterial?F.environment:null,Et=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Os,St=(X.isMeshStandardMaterial?Gt:Ht).get(X.envMap||_t),Bt=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,fe=!!H.morphAttributes.color,ze=Xi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ze=v.toneMapping);let Se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=Se!==void 0?Se.length:0,Ft=rt.get(X),De=p.state.lights;if(ne===!0&&($===!0||T!==b)){let pn=T===b&&X.id===w;ut.setState(X,T,pn)}let se=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==De.state.version||Ft.outputColorSpace!==Et||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==St||X.fog===!0&&Ft.fog!==lt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ut.numPlanes||Ft.numIntersection!==ut.numIntersection)||Ft.vertexAlphas!==Bt||Ft.vertexTangents!==kt||Ft.morphTargets!==Ut||Ft.morphNormals!==Kt||Ft.morphColors!==fe||Ft.toneMapping!==ze||Ft.morphTargetsCount!==me)&&(se=!0):(se=!0,Ft.__version=X.version);let En=Ft.currentProgram;se===!0&&(En=fl(X,F,O));let rr=!1,An=!1,Po=!1,Ue=En.getUniforms(),zn=Ft.uniforms;if(Q.useProgram(En.program)&&(rr=!0,An=!0,Po=!0),X.id!==w&&(w=X.id,An=!0),rr||b!==T){Q.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ue.setValue(L,"projectionMatrix",T.projectionMatrix),Ue.setValue(L,"viewMatrix",T.matrixWorldInverse);let Mn=Ue.map.cameraPosition;Mn!==void 0&&Mn.setValue(L,wt.setFromMatrixPosition(T.matrixWorld)),J.logarithmicDepthBuffer&&Ue.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ue.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,An=!0,Po=!0)}if(O.isSkinnedMesh){Ue.setOptional(L,O,"bindMatrix"),Ue.setOptional(L,O,"bindMatrixInverse");let pn=O.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ue.setValue(L,"boneTexture",pn.boneTexture,dt))}O.isBatchedMesh&&(Ue.setOptional(L,O,"batchingTexture"),Ue.setValue(L,"batchingTexture",O._matricesTexture,dt),Ue.setOptional(L,O,"batchingIdTexture"),Ue.setValue(L,"batchingIdTexture",O._indirectTexture,dt),Ue.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Ue.setValue(L,"batchingColorTexture",O._colorsTexture,dt));let kn=H.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&ot.update(O,H,En),(An||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,Ue.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(zn.envMap.value=St,zn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(zn.envMapIntensity.value=F.environmentIntensity),An&&(Ue.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&vx(zn,Po),lt&&X.fog===!0&&nt.refreshFogUniforms(zn,lt),nt.refreshMaterialUniforms(zn,X,k,et,p.state.transmissionRenderTarget[T.id]),Yr.upload(L,mp(Ft),zn,dt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Yr.upload(L,mp(Ft),zn,dt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ue.setValue(L,"center",O.center),Ue.setValue(L,"modelViewMatrix",O.modelViewMatrix),Ue.setValue(L,"normalMatrix",O.normalMatrix),Ue.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let pn=X.uniformsGroups;for(let Mn=0,pu=pn.length;Mn<pu;Mn++){let Rs=pn[Mn];Yt.update(Rs,En),Yt.bind(Rs,En)}}return En}function vx(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function yx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,H){let X=rt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),rt.get(T.texture).__webglTexture=F,rt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:H,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let H=rt.get(T);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let Mx=L.createFramebuffer();this.setRenderTarget=function(T,F=0,H=0){R=T,A=F,I=H;let X=!0,O=null,lt=!1,_t=!1;if(T){let St=rt.get(T);if(St.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)dt.setupRenderTarget(T);else if(St.__hasExternalTextures)dt.rebindTextures(T,rt.get(T.texture).__webglTexture,rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(St.__boundDepthTexture!==Ut){if(Ut!==null&&rt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(T)}}let Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(_t=!0);let kt=rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[F])?O=kt[F][H]:O=kt[F],lt=!0):T.samples>0&&dt.useMultisampledRTT(T)===!1?O=rt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?O=kt[H]:O=kt,P.copy(T.viewport),N.copy(T.scissor),z=T.scissorTest}else P.copy(Mt).multiplyScalar(k).floor(),N.copy(Nt).multiplyScalar(k).floor(),z=qt;if(H!==0&&(O=Mx),Q.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&Q.drawBuffers(T,O),Q.viewport(P),Q.scissor(N),Q.setScissorTest(z),lt){let St=rt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,H)}else if(_t){let St=F;for(let Bt=0;Bt<T.textures.length;Bt++){let kt=rt.get(T.textures[Bt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Bt,kt.__webglTexture,H,St)}}else if(T!==null&&H!==0){let St=rt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(T,F,H,X,O,lt,_t,Et=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){Q.bindFramebuffer(L.FRAMEBUFFER,St);try{let Bt=T.textures[Et],kt=Bt.format,Ut=Bt.type;if(!J.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&H>=0&&H<=T.height-O&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et),L.readPixels(F,H,X,O,Lt.convert(kt),Lt.convert(Ut),lt))}finally{let Bt=R!==null?rt.get(R).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,F,H,X,O,lt,_t,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St)if(F>=0&&F<=T.width-X&&H>=0&&H<=T.height-O){Q.bindFramebuffer(L.FRAMEBUFFER,St);let Bt=T.textures[Et],kt=Bt.format,Ut=Bt.type;if(!J.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,lt.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et),L.readPixels(F,H,X,O,Lt.convert(kt),Lt.convert(Ut),0);let fe=R!==null?rt.get(R).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,fe);let ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nm(L,ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,lt),L.deleteBuffer(Kt),L.deleteSync(ze),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,H=0){let X=Math.pow(2,-H),O=Math.floor(T.image.width*X),lt=Math.floor(T.image.height*X),_t=F!==null?F.x:0,Et=F!==null?F.y:0;dt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,_t,Et,O,lt),Q.unbindTexture()};let bx=L.createFramebuffer(),Sx=L.createFramebuffer();this.copyTextureToTexture=function(T,F,H=null,X=null,O=0,lt=null){lt===null&&(O!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let _t,Et,St,Bt,kt,Ut,Kt,fe,ze,Se=T.isCompressedTexture?T.mipmaps[lt]:T.image;if(H!==null)_t=H.max.x-H.min.x,Et=H.max.y-H.min.y,St=H.isBox3?H.max.z-H.min.z:1,Bt=H.min.x,kt=H.min.y,Ut=H.isBox3?H.min.z:0;else{let kn=Math.pow(2,-O);_t=Math.floor(Se.width*kn),Et=Math.floor(Se.height*kn),T.isDataArrayTexture?St=Se.depth:T.isData3DTexture?St=Math.floor(Se.depth*kn):St=1,Bt=0,kt=0,Ut=0}X!==null?(Kt=X.x,fe=X.y,ze=X.z):(Kt=0,fe=0,ze=0);let me=Lt.convert(F.format),Ft=Lt.convert(F.type),De;F.isData3DTexture?(dt.setTexture3D(F,0),De=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(dt.setTexture2DArray(F,0),De=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(F,0),De=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let se=L.getParameter(L.UNPACK_ROW_LENGTH),En=L.getParameter(L.UNPACK_IMAGE_HEIGHT),rr=L.getParameter(L.UNPACK_SKIP_PIXELS),An=L.getParameter(L.UNPACK_SKIP_ROWS),Po=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ut);let Ue=T.isDataArrayTexture||T.isData3DTexture,zn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let kn=rt.get(T),pn=rt.get(F),Mn=rt.get(kn.__renderTarget),pu=rt.get(pn.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,pu.__webglFramebuffer);for(let Rs=0;Rs<St;Rs++)Ue&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.get(T).__webglTexture,O,Ut+Rs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,lt,ze+Rs)),L.blitFramebuffer(Bt,kt,_t,Et,Kt,fe,_t,Et,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||rt.has(T)){let kn=rt.get(T),pn=rt.get(F);Q.bindFramebuffer(L.READ_FRAMEBUFFER,bx),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Sx);for(let Mn=0;Mn<St;Mn++)Ue?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kn.__webglTexture,O,Ut+Mn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kn.__webglTexture,O),zn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pn.__webglTexture,lt,ze+Mn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pn.__webglTexture,lt),O!==0?L.blitFramebuffer(Bt,kt,_t,Et,Kt,fe,_t,Et,L.COLOR_BUFFER_BIT,L.NEAREST):zn?L.copyTexSubImage3D(De,lt,Kt,fe,ze+Mn,Bt,kt,_t,Et):L.copyTexSubImage2D(De,lt,Kt,fe,Bt,kt,_t,Et);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else zn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(De,lt,Kt,fe,ze,_t,Et,St,me,Ft,Se.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(De,lt,Kt,fe,ze,_t,Et,St,me,Se.data):L.texSubImage3D(De,lt,Kt,fe,ze,_t,Et,St,me,Ft,Se):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,lt,Kt,fe,_t,Et,me,Ft,Se.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,lt,Kt,fe,Se.width,Se.height,me,Se.data):L.texSubImage2D(L.TEXTURE_2D,lt,Kt,fe,_t,Et,me,Ft,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,En),L.pixelStorei(L.UNPACK_SKIP_PIXELS,rr),L.pixelStorei(L.UNPACK_SKIP_ROWS,An),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Po),lt===0&&F.generateMipmaps&&L.generateMipmap(De),Q.unbindTexture()},this.initRenderTarget=function(T){rt.get(T).__webglFramebuffer===void 0&&dt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?dt.setTextureCube(T,0):T.isData3DTexture?dt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?dt.setTexture2DArray(T,0):dt.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){A=0,I=0,R=null,Q.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ln=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c"],We=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}],Xe=[{id:"ghost",name:"Ghost",blurb:"Glide straight through other penguins",color:"#9fe8ff",icon:'<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.4-2-2.3 2-2.3-2-2.3 2-2.3-2z"/><circle cx="9.6" cy="11" r="1.4" fill="#06283a"/><circle cx="14.4" cy="11" r="1.4" fill="#06283a"/>'},{id:"speed",name:"Speed boost",blurb:"Launch 50% harder",color:"#ffd23f",icon:'<path d="M13.5 2 5 13.5h5.5L9 22l9.5-12.5H13z"/>'},{id:"stone",name:"Stone",blurb:"Heavy, and nearly impossible to move until your next turn",color:"#c4ccd4",icon:'<path d="M7 5.5 14.5 4l5 5.5L21 17l-4 3.5H6L3 15l1-6z"/><path d="m7 5.5 3.5 5.5L4 9m6.500 2 9-1.500M10.500 11 9 20.500" fill="none" stroke="#06283a" stroke-width="1.300"/>'},{id:"bumper",name:"Rubber bumper",blurb:"Leaves a bouncy bumper where you launched from",color:"#ff6a8a",icon:'<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="5.500" fill="#fff"/><circle cx="12" cy="12" r="2.500"/>'},{id:"swap",name:"Swap",blurb:"Trade places with the rival nearest your arrow\u2019s tip",color:"#b78bff",icon:'<path d="M4 8.500 9 4v3h9v3.200H9V13zM20 15.500 15 11v3H6v3.200h9V20z"/>'},{id:"ring",name:"Life ring",blurb:"Saves this penguin from one fall",color:"#ff9a3d",icon:'<path fill-rule="evenodd" d="M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19zm0 5.500a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/><path d="M9.500 3v5.500M14.500 3v5.500M9.500 15.500V21M14.500 15.500V21M3 9.500h5.500M3 14.500h5.500M15.500 9.500H21M15.500 14.500H21" stroke="#fff" stroke-width="1.600"/>'},{id:"slick",name:"Slick patch",blurb:"Leaves a super-slippery puddle where you launched from",color:"#5cc8ff",icon:'<path d="M12 2.500c4 5 6.500 8.300 6.500 12a6.500 6.500 0 0 1-13 0c0-3.700 2.500-7 6.500-12z"/><path d="M9 15a3 3 0 0 0 2.500 3" fill="none" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/>'},{id:"giant",name:"Giant fish",blurb:"Eat up! Twice the penguin for one launch",color:"#4fdc8b",icon:'<path d="M2.500 12c3-5 9.500-6.500 14-2l4.500-3.500v11L16.500 14c-4.500 4.500-11 3-14-2z"/><circle cx="7.500" cy="11" r="1.200" fill="#06283a"/>'}],[Ca,Vf,Mi,_0,bi,Ra,v0,Zs]=[0,1,2,3,4,5,6,7],Gf=["Clear","Wind","Blizzard","Surprise"],mh=[{n:"Team Frost",c:"#6fd3ff"},{n:"Team Ember",c:"#ff8a4c"}],Hf=["Happy","Sad","Funny"],gh=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["phones","Headphones",3],["top","Top hat",5],["viking","Viking",8],["crown","Crown",12]],xh=[["solid","Plain",0],["stripe","Stripes",1],["dots","Dots",3],["check","Checks",6]],Wf={map:0,size:100,slip:50,bnc:50,melt:14,time:20,win:2,bots:0,turns:0,pow:1,pw:[1,1,1,1,1,1,1,1],give:0,wx:0,seal:1,team:0},Xf={map:[0,We.length-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1]},Vt={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:3,giantR:.92,giantM:3.4,slickR:1.35,slickGrip:.2,slickLasts:3,wind:1.9,sealR:1.9,sealKick:7},Jr=n=>8.6-n.slip*.056,y0=n=>.4+(n.bnc??50)*.006;var Yi=1/120;function Ia(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function Dn(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*Ia(n.shape,e/s,i/s)&&s>n.hole}var qf=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>Dn(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);function Kr(n){let t=We[n.set.map],e=Jr(n.set),i=n.P.map((r,o)=>({i:o,o:r[0],x:r[1],z:r[2],on:!!r[3],r:Vt.penguinR,m:Vt.penguinM,grip:1,vx:n.A[o]?n.A[o][0]:0,vz:n.A[o]?n.A[o][1]:0,hit:-1}));for(let[r,o,a,c,l]of n.S||[])i.push({i:-1,ball:!0,fresh:!0,o:r,x:o,z:a,on:!0,r:Vt.ballR,m:Vt.ballM,grip:.7,vx:c,vz:l,hit:-1});for(let r of n.F||[])i[r]&&(i[r].m=Vt.stoneM,i[r].stone=!0);for(let r of n.L||[])i[r]&&(i[r].ring=!0);for(let[r,o,a]of n.U||[]){let c=i[r];if(c){if(o===Ra&&(c.ring=!0),o===Zs&&(c.giant=!0,c.r=Vt.giantR,c.m=Vt.giantM),o===bi&&i[a]){let l=c.x,h=c.z;c.x=i[a].x,c.z=i[a].z,i[a].x=l,i[a].z=h}o===Ca&&(c.ghost=!0),o===Mi&&(c.m=Vt.stoneM,c.stone=!0)}}let s=qf(t,n.R0,n.R);return{map:t,a:e,e:y0(n.set),B:i,rocks:s,R:n.R,t:0,done:!1,events:[],K:(n.K||[]).map(r=>({x:r[0],z:r[1],r:Vt.bumperR})),I:(n.I||[]).map(r=>[...r]),H:[...n.H||[]],Q:n.Q||[],w:n.w,Z:n.Z&&n.Z[2]===0?n.Z:null}}function jr(n){let{B:t,map:e,a:i}=n,s=!1;if(n.t===0&&n.Z){n.events.push({k:"seal",x:n.Z[0],z:n.Z[1]});for(let r of t){let o=r.x-n.Z[0],a=r.z-n.Z[1],c=Math.sqrt(o*o+a*a);if(!r.on||r.ball||c>Vt.sealR)continue;c<.01?(o=1,a=0):(o/=c,a/=c);let l=Vt.sealKick*(1.15-c/Vt.sealR*.6)/r.m;r.vx+=o*l,r.vz+=a*l}}n.t+=Yi;for(let r of t){if(!r.on)continue;let o=Math.sqrt(r.vx*r.vx+r.vz*r.vz);if(o>0){let a=r.grip;for(let l of n.Q){let h=r.x-l[0],u=r.z-l[1];h*h+u*u<Vt.slickR*Vt.slickR&&(a*=Vt.slickGrip)}let c=Math.max(0,o-i*a*Yi)/o;r.vx*=c,r.vz*=c,n.w&&c>0&&!r.stone&&(r.vx+=n.w[0]*Yi,r.vz+=n.w[1]*Yi),r.x+=r.vx*Yi,r.z+=r.vz*Yi,c>0&&(s=!0)}}for(let r=0;r<t.length;r++){let o=t[r];if(o.on){for(let a=r+1;a<t.length;a++){let c=t[a];if(!c.on||o.ghost||c.ghost)continue;let l=c.x-o.x,h=c.z-o.z,u=o.r+c.r,f=l*l+h*h;if(f>=u*u)continue;let d=Math.sqrt(f);d<1e-5&&(l=1,h=0,d=1),l/=d,h/=d;let g=1/o.m+1/c.m,x=(u-d)/g;o.x-=l*x/o.m,o.z-=h*x/o.m,c.x+=l*x/c.m,c.z+=h*x/c.m;let m=(c.vx-o.vx)*l+(c.vz-o.vz)*h;if(m<0){let p=-(1+n.e)*m/g;o.vx-=p*l/o.m,o.vz-=p*h/o.m,c.vx+=p*l/c.m,c.vz+=p*h/c.m,o.o!==c.o&&(o.hit=c.o,c.hit=o.o),s=!0,n.events.push({k:"hit",a:o.i,b:c.i,x:(o.x+c.x)/2,z:(o.z+c.z)/2,f:-m})}}for(let a of n.rocks){let c=o.x-a.x,l=o.z-a.z,h=o.r+a.r,u=c*c+l*l;if(u>=h*h)continue;let f=Math.sqrt(u)||1;c/=f,l/=f,o.x=a.x+c*h,o.z=a.z+l*h;let d=o.vx*c+o.vz*l;d<0&&(o.vx-=(1+n.e*.75)*d*c,o.vz-=(1+n.e*.75)*d*l,n.events.push({k:"rock",a:o.i,x:a.x+c*a.r,z:a.z+l*a.r,f:-d}))}}}for(let r of t)if(r.on){for(let o of n.K){let a=r.x-o.x,c=r.z-o.z,l=r.r+o.r,h=a*a+c*c;if(h>=l*l)continue;let u=Math.sqrt(h)||1;a/=u,c/=u,r.x=o.x+a*l,r.z=o.z+c*l;let f=r.vx*a+r.vz*c;if(f<-.05){let d=Math.max(-f*1.25,4.5);r.vx+=(d-f)*a,r.vz+=(d-f)*c,s=!0,n.events.push({k:"boing",a:r.i,x:o.x,z:o.z,f:d})}}if(!r.ball&&(r.vx||r.vz))for(let o=0;o<n.I.length;o++){let a=r.x-n.I[o][1],c=r.z-n.I[o][2],l=r.r+Vt.itemR;if(!(a*a+c*c>=l*l)){n.H[r.o]=n.I[o][0],n.events.push({k:"pick",i:r.i,o:r.o,p:n.I[o][0],x:n.I[o][1],z:n.I[o][2]}),n.I.splice(o,1);break}}}for(let r of t){if(!r.on)continue;let o=Dn(e,n.R,r.x,r.z);if(r.fresh){o?r.fresh=!1:n.t>1.5&&(r.on=!1);continue}o?(r.lx=r.x,r.lz=r.z):r.ring&&r.lx!==void 0?(r.ring=!1,r.x=r.lx,r.z=r.lz,r.vx=-r.vx*.15,r.vz=-r.vz*.15,n.events.push({k:"save",b:r})):(r.on=!1,n.events.push({k:"fall",b:r,by:r.hit}))}(!s||n.t>7)&&(n.done=!0)}function Pa(n){let t=Kr(n);for(;!t.done;)jr(t);return t}function Yf(n,t,e=16,i=!1){let s=n.P[t],r=We[n.set.map],o=[0,0],a=-1e9,c=h=>n.set.team?h%2:h,l=n.P.filter(h=>h[3]&&c(h[0])!==c(s[0]));for(let h=0;h<e;h++){let u,f;if(h%3<2&&l.length){let M=l[Math.random()*l.length|0];u=M[1]-s[1],f=M[2]-s[2]}else u=-s[1],f=-s[2];let d=Math.sqrt(u*u+f*f)||1,g=.22,x=Vt.launch*(h?.3+.7*Math.random():0),m=n.P.map(M=>i?0:[-M[1]*.3*Math.random(),-M[2]*.3*Math.random()]);m[t]=[(u/d+(Math.random()-.5)*g)*x,(f/d+(Math.random()-.5)*g)*x];let p=Pa({...n,A:m,S:[],U:[]}),_=Math.random()*.4;p.B.forEach((M,v)=>{if(!n.P[v][3])return;let E=M.on&&Dn(r,n.next,M.x,M.z);v===t?_+=E?1.2-Math.sqrt(M.x*M.x+M.z*M.z)/n.R:-5:c(M.o)===c(s[0])?_+=E?0:-3:_+=E?0:3}),_>a&&(a=_,o=m[t])}return o}var w0=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],Sb=1e4,T0=6e5,wb=1800,Ua=n=>`last-floe/v6/${n}/`,to=[],Qe={},eo=new Map,M0,Da=0,Zf=0,E0=0,$f=!1,A0=new Set,b0=()=>A0.forEach(n=>n()),La=()=>to.filter(n=>n.connected),Qf=()=>M0||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=19",e.onload=n,e.onerror=()=>{M0=null,t()},document.head.append(e)});async function C0(){if(!to.length){try{await Qf()}catch{setTimeout(C0,2e3);return}to.length||(to=w0.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{Qe.code&&R0(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{let a=Qe.code,c=r.split("/")[3];if(!a||!r.startsWith(Ua(a))||c===Qe.pid)return;if(!o.length){eo.delete(c)&&b0();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=eo.get(c);h&&l.t<=h.t||(eo.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-T0))}),b0())}),s}))}}function R0(n){n.subscribe(Ua(Qe.code)+"+",{qos:0},t=>{!t&&!Da&&(Da=Date.now())}),_h([n])}function _h(n=La()){if(!Qe.code||!Qe.pid)return;Zf=Math.max(Zf+1,Date.now()),E0=Date.now();let t=JSON.stringify({t:Zf,p:Qe});for(let e of n)e.publish(Ua(Qe.code)+Qe.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:wb}}:{}})}function Tb(){$f||($f=!0,setTimeout(()=>{$f=!1,_h()},4))}setInterval(()=>{Qe.code&&Date.now()-E0>2500&&_h()},1e3);var S0=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){S0=Date.now();return}Date.now()-S0>6e3?to.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):_h()});C0();var Be={ready:Promise.resolve(!0),live:()=>!0,connected:()=>La().length>0&&Da>0&&Date.now()-Da>2500,relays:()=>La().length,status:()=>w0.map((n,t)=>[new URL(n).hostname,!!to[t]?.connected]),onChange:n=>A0.add(n),publish(n){let t=Qe.code;if(t&&"code"in n&&n.code!==t)for(let e of La())e.publish(Ua(t)+Qe.pid,"",{qos:0,retain:!0}),e.unsubscribe(Ua(t)+"+");Object.assign(Qe,n);for(let e in Qe)Qe[e]===null&&delete Qe[e];Qe.code!==t?(eo.clear(),Da=0,Qe.code&&La().forEach(R0)):Qe.code&&Tb()},age:n=>{let t=eo.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...eo.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?T0:Sb)).map(t=>t.p)}};var Fa=[],vh=[],Jf={},Na=n=>"tex/"+n+".webp?v=19";function Kf(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=Na(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=Na(n)})}function Zi(n,t){if(Jf[n])return Jf[n];let e=Jf[n]=new Ye;return e.wrapS=e.wrapT=hs,e.anisotropy=8,t&&(e.colorSpace=ke),vh.push(e),Fa.push(Kf(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}function $i(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new le,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=I0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=I0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function I0(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Te(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function P0(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,M=a.length;_<M;_++){let v=a[_],E=n.attributes[v];c[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let A=n.morphAttributes[v];A&&(l[v]||(l[v]=[]),A.forEach((I,R)=>{let w=new I.array.constructor(I.count*I.itemSize);l[v][R]=new I.constructor(w,I.itemSize,I.normalized)}))}let d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=d*x;for(let _=0;_<r;_++){let M=i?i.getX(_):_,v="";for(let E=0,A=a.length;E<A;E++){let I=a[E],R=n.getAttribute(I),w=R.itemSize;for(let b=0;b<w;b++)v+=`${~~(R[u[b]](M)*x+m)},`}if(v in e)h.push(e[v]);else{for(let E=0,A=a.length;E<A;E++){let I=a[E],R=n.getAttribute(I),w=n.morphAttributes[I],b=R.itemSize,P=c[I],N=l[I];for(let z=0;z<b;z++){let G=u[z],q=f[z];if(P[q](o,R[G](M)),w)for(let W=0,et=w.length;W<et;W++)N[W][q](o,w[W][G](M))}}e[v]=o,h.push(o),o++}}let p=n.clone();for(let _ in n.attributes){let M=c[_];if(p.setAttribute(_,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),_ in l)for(let v=0;v<l[_].length;v++){let E=l[_][v];p.morphAttributes[_][v]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(h),p}var Oa=new D;function qn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Oa.copy(t),Oa[i]=0,Oa.normalize();let l=.5*o/(o+a),h=1-Oa.angleTo(n)/c;return Math.sign(Oa[e])===1?h*l:a/(o+a)+l+l*(1-h)}var yh=class n extends Wn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new D,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[_+0]=qn(x,l,"z","y",r,i),d[_+1]=1-qn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-qn(x,l,"z","y",r,i),d[_+1]=1-qn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-qn(x,l,"x","z",r,t),d[_+1]=qn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-qn(x,l,"x","z",r,t),d[_+1]=1-qn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-qn(x,l,"x","y",r,t),d[_+1]=1-qn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=qn(x,l,"x","y",r,t),d[_+1]=1-qn(x,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var no={near:!0,mirror:!0},jf=new Set,Mh=new Map,D0=null,U0=n=>{D0=n};function Qi(n,t,e={}){let i=new Oe;return i.geo=n,i.mat=t,i.o=e,i}var xs=n=>(jf.add(n),n),io=n=>jf.delete(n);function L0(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=Mh.get(s);return r||(r=new fs(n,t,32),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(xf),r.castShadow=!i&&!!e.cast,r.receiveShadow=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),D0.add(r),Mh.set(s,r),r)}function N0(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?no.near?n.geo.hi:n.geo.lo:n.geo,i=L0(e,n.mat,n.o,!1);if(i.count<32&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=L0(e,n.mat,n.o,!0);s.count<32&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)N0(e,t)}}function td(){for(let n of Mh.values())n.count=0;for(let n of jf)n.visible&&(n.updateMatrixWorld(!0),N0(n,no.mirror&&n.mirror!==!1&&n.position.y>-.05));for(let n of Mh.values())n.visible=n.count>0,n.count&&(n.instanceMatrix.needsUpdate=!0)}var Eb={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,water:"#0b3348",shelf:"#27b3a8"}},Eh=20,k0=document.getElementById("view"),ho=matchMedia("(pointer:coarse)").matches,Ab=new dh({canvas:k0,antialias:!0,powerPreference:"high-performance"}),Un=Ab;Un.toneMapping=Ec;Un.toneMappingExposure=.95;Un.shadowMap.enabled=!0;Un.shadowMap.type=_c;Un.shadowMap.autoUpdate=!1;var ye=new na,ee=new Fe;ye.add(ee);U0(ee);var Ve=new ln(50,1,.3,900);ye.fog=new ea("#dfeaf1",1e5,2e5);var vn=new va;vn.castShadow=!0;vn.shadow.mapSize.set(ho?1024:2048,ho?1024:2048);vn.shadow.bias=-4e-4;vn.shadow.normalBias=.03;vn.shadow.radius=3;Object.assign(vn.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});ye.add(vn,vn.target);var V0=Zi("ice_c",1),Cb=Zi("ice_d"),vs=Zi("ice_n"),G0=Zi("water_n"),H0=new jt({map:V0,roughnessMap:Cb,normalMap:vs,normalScale:new K(.7,.7),roughness:1,transparent:!0}),Ah=document.createElement("canvas");Ah.width=Ah.height=512;var ai=Ah.getContext("2d");ai.fillStyle="#000";ai.fillRect(0,0,512,512);ai.lineCap="round";var Uh=new si(Ah);Uh.generateMipmaps=!1;Uh.minFilter=gn;var Rb=0,Ch=!1;function W0(n,t,e,i,s=.5,r=.1){let o=a=>(a/Eh+.5)*512;ai.strokeStyle=`rgba(255,255,255,${r})`;for(let[a,c]of[[0,s],[s*.28,.05],[-s*.22,.04]]){let l=Math.hypot(e-n,i-t)||1,h=-(i-t)/l*a,u=(e-n)/l*a;ai.lineWidth=c/Eh*512,ai.beginPath(),ai.moveTo(o(n+h),o(t+u)),ai.lineTo(o(e+h),o(i+u)),ai.stroke()}Ch=!0}function Ib(){ai.fillStyle="#000",ai.fillRect(0,0,512,512),Ch=!0}H0.onBeforeCompile=n=>{n.uniforms.uTrk={value:Uh},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uTrk;`).replace("#include <map_fragment>",`#include <map_fragment>
      float sn = texture2D(roughnessMap, vRoughnessMapUv).b, scuff = texture2D(uTrk, vMapUv).r; vec4 fine = texture2D(map, vMapUv * 7.3);
      diffuseColor.rgb *= .86 + .32 * fine.g; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .83, .89), scuff * .8);
      diffuseColor.a = mix(.72, 1., max(sn, scuff));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .62, scuff);`).replace("#include <opaque_fragment>",`vec2 cell = floor(vMapUv * 2300.); float hh = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453); vec3 vd = normalize(vViewPosition);
      float glint = step(.988, fract(hh * 17. + dot(vd, vec3(5., 9., 3.)))) * smoothstep(.25, .9, sn) * smoothstep(30., 9., vViewPosition.z); outgoingLight += vec3(1.1, 1.15, 1.2) * glint;
      #include <opaque_fragment>`)};var Pb=new jt({map:V0,color:"#4c8ea0",roughness:.8}),Lb=new jt({vertexColors:!0,normalMap:vs,normalScale:new K(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:nn}),X0=new jt({color:"#a9dbe8",normalMap:vs,normalScale:new K(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),Je={t:{value:0},shelf:{value:new bt},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new Ee(0,0,-99,0))}},ud=new jt({roughness:.07,metalness:0,normalMap:G0,transparent:!0,normalScale:new K(.55,.55)});ud.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:Je.t,uShelf:Je.shelf,uR:Je.R,uHole:Je.hole,uSq:Je.sq,uRip:Je.rip,uRipOn:Je.on}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vW = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uT,uR,uHole,uSq; uniform vec3 uShelf; uniform vec4 uRip[4]; uniform float uRipOn;`).replace("#include <map_fragment>",`float r = length(vW); vec2 d = vW / max(r, .001);
      float e = uSq > 1.5 ? .98 + .13 * (4.*d.y*d.y*d.y - 3.*d.y) : uSq > .5 ? min(.88 / max(abs(d.x), abs(d.y)), 1.12) : 1.;
      float q = max(r - uR * e, uHole > .01 ? uHole - r : -1.); if (q < -.22) discard;
      diffuseColor.rgb = mix(diffuseColor.rgb, uShelf, exp(-max(q, 0.) * 2.3) * .46 + exp(-max(q, 0.) * .5) * .05);
      vec2 fo = texture2D(normalMap, vW * .55 + uT * vec2(.02, -.014)).xy + texture2D(normalMap, vW * 1.3 - uT * vec2(.03, .02)).xy; float lap = .5 + .5 * sin(uT * .9 + d.x * 3. + d.y * 5.);
      float foam = smoothstep(.34 + .16 * lap, .0, q) * smoothstep(.93, 1.12, fo.x) * .8 + smoothstep(.05, .0, abs(q - .03)) * .35; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .94, .96), clamp(foam, 0., 1.));
      diffuseColor.a = 1. - smoothstep(34., 120., r);`).replace("#include <normal_fragment_maps>",`vec2 a1 = texture2D(normalMap, vW * .085 + uT * vec2(.012, .017)).xy + texture2D(normalMap, vW * .19 - uT * vec2(.021, .009)).xy + texture2D(normalMap, vW * .021 + uT * vec2(-.004, .006)).xy - 1.5;
      float far = 1. / (1. + r * .045); vec2 wv = a1 * .5 * far; float sw = sin(vW.x * .35 + uT * .7) * .02 + sin(vW.y * .27 - uT * .55 + vW.x * .1) * .02; wv += sw * far;
      if (uRipOn > .5) for (int i = 0; i < 4; i++) { float w = uT - uRip[i].z; if (w < 4.) { vec2 rd = vW - uRip[i].xy; float rl = length(rd), rk = rl - w * 1.9; wv += rd / max(rl, .01) * cos(rk * 8.) * exp(-rk * rk * 2.2 - w * 1.1) * .55; } }
      vec3 wn = normalize(vec3(wv.x, 1., wv.y)); normal = normalize((viewMatrix * vec4(wn, 0.)).xyz);`)};var Nh=new Zt(new Gi(0,200,96,24).rotateX(-Math.PI/2),ud);Nh.position.y=-.42;Nh.receiveShadow=!1;Nh.renderOrder=-1;ye.add(Nh);var Db=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},Ub=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function F0(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((e-t)/.6)),l=[],h=[],u=[],f=(R,w,b)=>(R===r?R:R*Ia(n,Math.cos(w),Math.sin(w)))*(1+(b?Ub(w):0));for(let R=0;R<=c;R++)for(let w=0;w<=a;w++){let b=i+(s-i)*w/a,P=f(t+(e-t)*R/c,b,R===c||R===0&&t>0),N=Math.cos(b)*P,z=Math.sin(b)*P;if(l.push(N,R===c||R===0&&t>0?-.03:0,z),h.push(N/Eh+.5,-z/Eh+.5),R<c&&w<a){let G=R*(a+1)+w,q=G+a+1;u.push(G,G+1,q,q,G+1,q+1)}}let d=new le;d.setAttribute("position",new Ot(l,3)),d.setAttribute("uv",new Ot(h,2)),d.setIndex(u),d.computeVertexNormals();let g=[],x=[],m=[],p=[],_=R=>{let w=[0,-.09,-.3,-.55,-1.1],b=g.length/3,P=R.length;w.forEach((N,z)=>R.forEach(([G,q,W,et,k],ht)=>{let mt=z?(Db(ht*7.3+z*3.1+k)-.45)*.13+(z>2?.22*(z-2):0):0;g.push(G+W*mt,N-.03,q+et*mt),x.push(ht*.05,N*.4);let Mt=[.95,.72,.42,.3,.2][z];if(m.push(Mt*.62,Mt*.93,Mt),z&&ht<P-1){let Nt=b+(z-1)*P+ht,qt=Nt+P;p.push(Nt,Nt+1,qt,qt,Nt+1,qt+1)}}))},M=(R,w)=>Array.from({length:a*2+1},(b,P)=>{let N=i+(s-i)*P/a/2,z=f(R,N,!0);return[Math.cos(N)*z,Math.sin(N)*z,w*Math.cos(N),w*Math.sin(N),P===a*2&&o?-P*7.3:0]});if(_(M(e,1)),t>0&&_(M(t,-1)),!o)for(let R of[i,s])_(Array.from({length:6},(b,P)=>{let N=f(t+(e-t)*P/5,R,P===0||P===5);return[Math.cos(R)*N,Math.sin(R)*N,0,0,0]}));let v=new le;v.setAttribute("position",new Ot(g,3)),v.setAttribute("uv",new Ot(x,2)),v.setAttribute("color",new Ot(m,3)),v.setIndex(p),v.computeVertexNormals();let E=new Fe,A=new Zt(d,H0),I=new Zt(v,Lb);if(A.receiveShadow=!0,E.add(A,I),o){let R=new Zt(d,Pb);R.position.y=-2.2,R.scale.set(1,1,1),E.add(R)}return E}var q0=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},bh,ed=[],_s,_n=We[0],uo=7,sd=[],co;function Nb(n){let t=new Vi(1,5),e=t.attributes.position,i=new D;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}t.computeVertexNormals();let s=new Zt(t,X0);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function Ga(n,t,e,i){let s=uo,r=_n;if(_n=We[n],uo=e,bh&&q0(bh),bh=F0(_n.shape,_n.hole,e,0,Math.PI*2,_n.hole,!0),ee.add(bh),i||Ib(),ed.forEach(o=>{ee.remove(o),o.geometry.dispose()}),ed=qf(_n,t,e).map(Nb),ed.forEach(o=>ee.add(o)),i&&r===_n&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=F0(_n.shape,e,s,o,c,_n.hole,!1),h=(o+c)/2;ye.add(l),sd.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=c}}Je.R.value=e,Je.hole.value=_n.hole,Je.sq.value={circle:0,square:1,trefoil:2}[_n.shape],Ob(_n.sky)}var Rh=new tn({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});function fo(n){if(_s&&(ee.remove(_s),_s.geometry.dispose(),_s=null),!n)return;let t=[],e=[],i=150;for(let r=0;r<i;r++){let o=t.length/3;for(let a of[0,.55])for(let c of[-.03,.03]){let l=(r+a)/i*2*Math.PI,h=n*Ia(_n.shape,Math.cos(l),Math.sin(l))+c*.8;t.push(Math.cos(l)*h,.012,Math.sin(l)*h)}e.push(o,o+2,o+1,o+1,o+2,o+3)}let s=new le;s.setAttribute("position",new Ot(t,3)),s.setIndex(e),_s=new Zt(s,Rh),Rh.side=nn,_s.renderOrder=3,ee.add(_s)}var Fb=new Zr(Un),ka={},Y0=Promise.resolve();function Ob(n){if(n===co)return;co=n;let t=Eb[n];vn.color.set(t.c),vn.intensity=t.i,vn.position.set(...t.sun).normalize().multiplyScalar(36),ud.color.set(t.water),Je.shelf.value.set(t.shelf),ye.environmentIntensity=t.env;let e=i=>{co===n&&(Sh||(ye.background=i.t),ye.environment=i.e)};return ka[n]?e(ka[n]):(ye.background||(ye.background=new bt("#8fb4d0")),Y0=Kf(n).then(i=>{let s=new Ye(i);s.needsUpdate=!0,s.mapping=zr,s.colorSpace=ke,ka[n]={t:s,e:Fb.fromEquirectangular(s).texture},e(ka[n])}))}var li=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new Vi(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);t.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let e=new jt({color:"#dff0f6",normalMap:vs,normalScale:new K(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=Je.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=ho?80:130,s=new fs(n,e,i),r=new Oe;for(let o=0;o<i;o++){let a=li()*6.283,c=13.5+Math.pow(li(),1.5)*50,l=.12+Math.pow(li(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+li()*.6),l*(.6+li()*.7)),r.rotation.y=li()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,ye.add(s)}{let n=new jt({vertexColors:!0,normalMap:vs,normalScale:new K(1.5,1.5),roughness:.5}),t=new bt("#1f8ea0"),e=new bt("#9fd3e6"),i=new bt("#f3f8fb"),s=new bt;for(let r=0;r<6;r++){let o=new Vi(1,ho?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=P0(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new D,u=new Te(new Float32Array(a.count*2),2);o.setAttribute("uv",u);for(let m=0;m<a.count;m++){h.fromBufferAttribute(a,m);let p=0,_=1,M=1.7;for(let R=0;R<5;R++)p+=_*(1-Math.abs(Math.sin(h.x*M+l+R)*Math.cos(h.z*M*1.1+l*2-R)+.5*Math.sin(h.y*M*1.4+R+l))),_*=.5,M*=2.03;let v=.62+.34*p,E=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),A=h.y>0?h.y*v*E:h.y*.03;a.setXYZ(m,h.x*v,A,h.z*v);let I=Math.round(A*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,Wr.smoothstep(A,-.02,.05)).lerp(i,Wr.smoothstep(A,.05,.3)-I),c.push(s.r,s.g,s.b),u.setXY(m,h.x*v*1.2+h.z,A*1.2)}o.setAttribute("color",new Ot(c,3)),o.computeVertexNormals();let f=r/6*6.283+li()*.7,d=62+li()*55,g=5+li()*7,x=new Zt(o,n);x.position.set(Math.cos(f)*d,-.7,Math.sin(f)*d),x.scale.set(g,g*(.7+li()*.5),g),x.rotation.y=li()*6,ye.add(x)}}var Bb=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new si(n)})(),Fh=new tn({map:Bb,transparent:!0,depthWrite:!1,toneMapped:!1}),fd=new ds(1.25,1.25).rotateX(-Math.PI/2);function dd(){let n=xs(Qi(fd,Fh,{order:1}));return n.position.y=.008,n}var pd=io,Ki=[],ro=[],rd=[],Ae=null,ji=0,zb=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new si(n);return e.colorSpace=ke,e})(),Ih=document.createElement("canvas");Ih.width=Ih.height=256;var Oh=new si(Ih);Oh.colorSpace=ke;Oh.anisotropy=4;function Z0(){let n=Ih.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,c=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),Oh.needsUpdate=!0}var kb=new us({map:zb,transparent:!0,depthWrite:!1,toneMapped:!1});Z0();document.fonts?.load?.("400 176px Bagel","?").then(Z0,()=>{});var $0=new jt({map:Oh,roughness:.72}),od=new jt({color:"#f4f9fc",roughness:.85,normalMap:vs,normalScale:new K(.5,.5)}),Si=(n,t,e,i,s,r,o)=>{let a=new en(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*t*h,c.getY(l)*e*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},Vb=new yh(.78,.78,.78,3,.045),Ji=.39,Gb=$i([Si(.12,1.5,.24,.7,-.27,Ji,-.31),Si(.1,1.7,.2,.55,.02,Ji,-.34),Si(.13,1.1,.3,.9,.3,Ji,-.29),Si(.09,.6,.26,1.5,.345,Ji,-.04),Si(.08,.6,.22,1.3,-.35,Ji,-.06),Si(.075,1.4,.24,.7,-.26,Ji,.335),Si(.055,.5,1.5,.4,.385,Ji-.06,-.2),Si(.05,.5,1.4,.4,-.18,Ji-.05,-.385),Si(.045,.9,1.5,.4,-.29,Ji-.05,.385)]),Hb=$i(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return Si(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));function Ha(n){let t=(n||[]).map(e=>e[1]+","+e[2]);Ki=Ki.filter(e=>t.includes(e.key)||(ee.remove(e),!1));for(let[,e,i]of n||[]){if(Ki.some(u=>u.key===e+","+i))continue;let s=new Fe,r=new Fe,o=new Fe,a=new Zt(Vb,$0),c=new Zt(Gb,od),l=new Zt(Hb,od),h=new Zt(fd,Fh);for(let u of[a,c])u.castShadow=u.receiveShadow=!0,r.add(u);l.receiveShadow=!0,h.renderOrder=1,h.position.y=.009,h.scale.setScalar(1.5),o.add(l,h),s.add(r,o),s.box=r,s.base=o,s.position.set(e,0,i),s.key=e+","+i,s.born=Je.t.value+Ki.length*.12,s.tilt=Math.sin(e*7+i*3)*.35,ee.add(s),Ki.push(s)}}var Ph=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new bt(n)),ad=[];function Q0(n,t){let e=Ki.findIndex(s=>s.key===n+","+t);if(e<0)return;let i=Ki[e];Ki.splice(e,1),i.t=0,i.base.visible=!1,i.box.position.y=.39,ad.push(i),K0(n,.4,t,14,2.6,J0)}var J0=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new bt(n));function K0(n,t,e,i,s,r=Ph){for(;i--;)wi(n,t,e,Re()*s*1.6,1.2+Math.random()*s,Re()*s*1.6,.13,.75,r[i%6])}function j0(n,t,e,i){if(n===1)for(let s of[-1,1])wi(t+s*.2,e+1.15,i,s*(1+Math.random()),1.4+Math.random(),Re()*.8,.1,.7,Ph[4],9);else if(n===0)wi(t+Re()*.8,e+1.5,i+Re()*.8,Re()*2,2+Math.random()*1.5,Re()*2,.1,.9,Ph[Math.random()*6|0],5);else{let s=Math.random()*6.283;wi(t+Math.cos(s)*.6,e+.08,i+Math.sin(s)*.6,Math.cos(s)*3,1+Math.random(),Math.sin(s)*3,.14,.5)}}function md(n=0,t=0,e=70){for(;e--;)wi(n+Re()*7,3+Math.random()*2.5,t+Re()*7,Re()*2,1+Math.random()*2.5,Re()*2,.16,2.2,Ph[e%6],2.2)}var Wb=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(c)*l,Math.sin(c)*l),t.stroke()}}return new si(n)})(),tg=new tn({map:Wb,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),Xb=new ds(2.7,2.7).rotateX(-Math.PI/2),ld=[];function eg(n,t,e){let i=new Zt(Xb,tg);i.position.set(n,.022,t),i.renderOrder=3,i.t=0,i.life=e,i.scale.setScalar(.01),ee.add(i),ld.push(i)}function ng(n,t,e,i){wi(n+Re()*.5,t,e+Re()*.5,Re()*1.2,Re(),Re()*1.2,.15,.55,i,1.5)}var ig=new jt({color:"#8fe0ff",transparent:!0,opacity:.55,roughness:.02,depthWrite:!1,normalMap:G0,normalScale:new K(.25,.25)});function Bh(n){rd.forEach(t=>ee.remove(t)),rd=(n||[]).map(([t,e])=>{let i=new bn;for(let r=0;r<=40;r++){let o=r/40*6.283,a=Vt.slickR*(1+.06*Math.sin(o*5+t)+.05*Math.sin(o*3+e));i[r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let s=new Zt(new Hi(i).rotateX(-Math.PI/2),ig);return s.position.set(t,.014,e),s.renderOrder=2,ee.add(s),s})}function sg(){let n=new Fe,t=new jt({color:"#8d99a6",roughness:.35,normalMap:vs,normalScale:new K(.25,.25)}),e=new jt({color:"#0b0a0c",roughness:.12}),i=new jt({color:"#e9edf0",roughness:.5}),s=new tn({color:"#fff"}),r=(u,f,d,g,x,m=1,p=1,_=1,M=a)=>{let v=new Zt(u,f);return v.position.set(d,g,x),v.scale.set(m,p,_),v.castShadow=!0,M.add(v),v},o=new en(1,28,22),a=new Fe;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let u of[-1,1]){r(o,e,u*.2,.72,.36,.085,.1,.06),r(o,s,u*.2-.025,.76,.41,.026,.03,.02);for(let d=0;d<3;d++){let g=r(new cn(.006,.003,.34,5),i,u*.32,.5+d*.035,.43);g.rotation.z=Math.PI/2+u*(.18-d*.16)}let f=r(o,t,u*.55,.02,.12,.1,.3,.18);f.rotation.z=u*.9}let c=new Zt(new aa(.78,30).rotateX(-Math.PI/2),new jt({color:"#04202e",roughness:.06})),l=new Zt(new hn(.8,.09,8,26).rotateX(Math.PI/2),new jt({color:"#e9f6fb",roughness:.5,normalMap:vs}));c.position.y=.012,l.scale.y=.7;let h=new Zt(new Gi(Vt.sealR-.07,Vt.sealR,60).rotateX(-Math.PI/2),new tn({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return h.position.y=.013,h.renderOrder=2,n.add(a,c,l,h),n.body=a,n.warn=h,n.visible=!1,ee.add(n),n}function gd(n){n&&!Ae&&(Ae=sg()),Ae&&(ji>0&&!n||(Ae.visible=!!n,n&&(Ae.position.set(n[0],0,n[1]),Ae.soon=n[2]===0,Ae.warn.visible=!0,ji=0)))}function rg(){if(!Ae)return;Ae.visible=!0,ji=2.6,Ae.warn.visible=!1;let{x:n,z:t}=Ae.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;wi(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function og(){ji=0,Ae&&(Ae.visible=!1)}var ag=0,lg={value:new D(0,0,0)},nd=new bt,Ba=0,Sh=!1;function zh(n,t){ag=n,lg.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),Gh.geometry.setDrawRange(0,n===2?Md:n===1?420:240)}function kh(n,t){let e=Math.hypot(n,t)||1;return uo*Ia(_n.shape,n/e,t/e)}var qb=[new ga([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new K(n,t)),40),new hn(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new cn(.17,.19,.05,28).translate(0,.435,0)],cg=[new jt({color:"#d8203c",roughness:.42}),new jt({color:"#f3f3ef",roughness:.5}),new jt({color:"#f3f3ef",roughness:.5})];function Vh(n){let t=i=>i[0]+","+i[1],e=new Set((n||[]).map(t));ro=ro.filter(i=>e.has(i.key)||(ee.remove(i),!1));for(let i of n||[]){let s=ro.find(o=>o.key===t(i));if(s)continue;s=new Fe,qb.forEach((o,a)=>{let c=new Zt(o,cg[a]);c.castShadow=c.receiveShadow=!0,s.add(c)});let r=new Zt(fd,Fh);r.scale.setScalar(1.15),r.position.y=.009,r.renderOrder=1,s.add(r),s.position.set(i[0],0,i[1]),s.key=t(i),s.pop=1,ee.add(s),ro.push(s)}}function hg(n,t){let e=ro.find(i=>Math.hypot(i.position.x-n,i.position.z-t)<.1);e&&(e.pop=1)}function Yb(n,t){if(ld=ld.filter(e=>(e.t+=t,e.t>e.life?(ee.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),ad=ad.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return ee.remove(e),K0(e.position.x,1.7,e.position.z,34,3.4,J0),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),Ki.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+e.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let u=0;u<14;u++){let f=Math.random()*6.283;wi(e.position.x+Math.cos(f)*.45,.08,e.position.z+Math.sin(f)*.45,Math.cos(f)*2.4,.8+Math.random()*1.4,Math.sin(f)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+l*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-yt.az+e.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),Ae?.visible){if(ji>0){ji-=t;let e=Math.min(1,(2.6-ji)*5)*Math.min(1,Math.max(0,ji)*2.2);Ae.body.position.y=-1.5+1.75*e,Ae.body.rotation.y=Math.sin(n*5)*.5,ji<=0&&(Ae.visible=!1)}else Ae.body.position.y=Ae.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),Ae.warn.material.opacity=Ae.soon?.55+.4*Math.sin(n*11):.3;Ae.body.rotation.y||=0}if(rd.forEach(e=>e.material.normalMap.offset.set(0,0)),Ba+=((ag===2?1:0)-Ba)*Math.min(1,t*1.2),Ba>.02){let e=Ve.position.length(),i=co==="night";nd.set(i?"#31506b":co==="dusk"?"#cdbcc8":"#dfeaf1"),Sh=!0,ye.fog.color.copy(nd),ye.fog.near=e-uo*.15+(1-Ba)*60,ye.fog.far=e+uo*.72+(1-Ba)*160,ye.background=nd}else Sh&&(Sh=!1,ye.fog.near=1e5,ye.fog.far=2e5,ye.background=ka[co]?.t||ye.background);ro.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var po=620,oo=new Float32Array(po*3).fill(-99),Lh=new Float32Array(po*2),xd=[],O0=0;for(let n=0;n<po;n++)xd.push([0,0,0,0,1]);var $s=new le;$s.setAttribute("position",new Te(oo,3));$s.setAttribute("k",new Te(Lh,2));var ug=new Float32Array(po*3).fill(1);$s.setAttribute("c",new Te(ug,3));var _d={value:600},vd=new Nr($s,new wn({transparent:!0,depthWrite:!1,uniforms:{s:_d},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));vd.frustumCulled=!1;vd.renderOrder=5;ye.add(vd);var Zb=new bt(.93,.97,1);function wi(n,t,e,i,s,r,o,a,c=Zb,l=7){let h=O0=(O0+1)%po;oo.set([n,t,e],h*3),xd[h]=[i,s,r,a,a,l],c.toArray(ug,h*3),Lh[h*2]=o,Lh[h*2+1]=.8}var Re=()=>Math.random()-.5;function ci(n,t,e,i,s=1,r=1){for(;s--;)wi(n+Re()*.4,.05,t+Re()*.4,e*.25+Re()*2*r,.4+Math.random()*1.7*r,i*.25+Re()*2*r,.05+Math.random()*.13,.35+Math.random()*.4)}var B0=0,fg=-99;function $b(n,t){fg=Je.t.value,Je.rip.value[B0=(B0+1)%4].set(n,t,Je.t.value,0)}function yd(n,t){$b(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;wi(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var Md=1100,dg=new Float32Array(Md*3);for(let n=0;n<Md;n++)dg.set([Re()*34,Math.random()*14,Re()*34],n*3);var bd=new le;bd.setAttribute("position",new Te(dg,3));var Gh=new Nr(bd,new wn({transparent:!0,depthWrite:!1,uniforms:{t:Je.t,s:_d,w:lg},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));Gh.frustumCulled=!1;bd.setDrawRange(0,240);Gh.renderOrder=6;ye.add(Gh);var yt={intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},re={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},ao=0,lo=0,Dh=1,ys={fps:60,scale:1},Qb=devicePixelRatio||1,pg=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.4,sh:1024,mir:1,ev:2},{pr:1.1,sh:512,mir:0,ev:3}],Va=1,mg="auto",za=.016,so=0,cd=0,wh=0,gg=0,Th=!1,Jb=0;function hd(n){Va=n;let t=pg[n];Dh=Math.min(Qb,t.pr),no.mirror=!!t.mir,vn.shadow.mapSize.x!==t.sh&&(vn.shadow.mapSize.set(t.sh,t.sh),vn.shadow.map?.dispose(),vn.shadow.map=null),ys.level=n}function Sd(n,t){mg=n,Th=!1,gg=wh=so=0,cd=-2,hd(n==="sharp"?0:n==="smooth"?3:t??(ho?1:0))}function Kb(n){if(!(mg!=="auto"||n>.24||Th)&&(za+=(n-za)*.05,!((cd+=n)<3)&&(so=za>.0188?so+n:Math.max(0,so-n*2),!(so<1.2)))){if(so=0,cd=1,wh&&za>wh*.93&&++gg>1){hd(ho?1:0),Th=!0;return}wh=za,Va<3?(hd(Va+1),ys.onLevel?.(Va)):Th=!0}}function xg(){let n=innerWidth,t=innerHeight;n===ao&&t===lo&&Un.getPixelRatio()===Dh||(ao=n,lo=t,Un.setPixelRatio(Dh),Un.setSize(n,t,!1),Ve.aspect=n/t)}function wd(n,t){xg(),Je.t.value=n;let e=ao/lo,i=yt.mode==="lobby",s=yt.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=yt.mode==="replay"||yt.mode==="dress",c=yt.mode==="replay"?{p:.34,fov:e<1?58:40}:yt.mode==="dress"?{p:.16,fov:e<1?50:36}:s?{p:.315,fov:e<1?56:42}:yt.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};yt.intro=Math.min(1,yt.intro+t/2);let l=1-Math.exp(-t*(yt.mode==="replay"?7:2.6*Math.min(1,.3+yt.intro*1.6)));re.p+=(c.p-re.p)*l,re.fov+=(c.fov-re.fov)*l;let h=Math.tan(re.fov*Math.PI/360),u=Math.max(uo,4.2)*(_n.shape==="square"?1.08:1.06)+.5,f=yt.mode==="replay"?e<1?8.5:7:yt.mode==="dress"?4.6:s?i?Math.max(5.7/(2*h*e)+4.1,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(u/(h*e),u*Math.sin(re.p)*1.42/h)+u*.1;re.d+=(f-re.d)*l;let d=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):yt.az;{let g=((d-re.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;re.az+=g*l}re.ty+=((yt.mode==="dress"?e<1?-.15:.6:a?.4:s?i?e<1?-.6:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-re.ty)*l,re.tx+=((a&&yt.focus?yt.focus[0]:0)-re.tx)*l,re.tz+=((a&&yt.focus?yt.focus[1]:0)-re.tz)*l,yt.shake*=Math.exp(-t*7),Ve.fov=re.fov,s&&r?Ve.setViewOffset(ao,lo,ao*.2,0,ao,lo):Ve.view?.enabled&&Ve.clearViewOffset(),Ve.position.set(re.tx+Math.cos(re.az)*Math.cos(re.p)*re.d+Re()*yt.shake,Math.sin(re.p)*re.d+Re()*yt.shake,re.tz+Math.sin(re.az)*Math.cos(re.p)*re.d),Ve.lookAt(re.tx,re.ty,re.tz),Ve.updateProjectionMatrix(),_d.value=lo*Dh/(2*h);for(let g=0;g<po;g++){let x=xd[g];if(x[3]<=0)continue;x[3]-=t,x[1]-=(x[5]||7)*t;let m=g*3;oo[m]+=x[0]*t,oo[m+1]+=x[1]*t,oo[m+2]+=x[2]*t,Lh[g*2+1]=Math.max(0,x[3]/x[4])*.85,x[3]<=0&&(oo[m+1]=-99)}$s.attributes.position.needsUpdate=$s.attributes.k.needsUpdate=$s.attributes.c.needsUpdate=!0,sd=sd.filter(g=>{g.t+=t;let x=Math.max(0,g.t);if(x>3.4)return q0(g.g),!1;let m=x*g.s;return g.g.position.set(g.dx*m*.9,-.02*x-Math.max(0,x-.5)**2*.22,g.dz*m*.9),g.g.rotation.set(g.rx*.12*x,0,g.rz*.12*x),!0});for(let g=0;g<2;g++)yt.dv+=(-yt.dip*70-yt.dv*7)*t/2,yt.dip+=yt.dv*t/2;ee.position.y=Math.sin(n*.7)*.022+Math.max(-.16,yt.dip),ee.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),Ch&&++Rb%3===0&&(Uh.needsUpdate=!0,Ch=!1),Yb(n,t),_s&&(Rh.opacity=.42+.16*Math.sin(n*3)),Je.on.value=n-fg<4?1:0,no.near=s||a,td(),Un.shadowMap.needsUpdate=++Jb%pg[Va].ev===0,Un.render(ye,Ve),Kb(t)}var z0=new ks,jb=new Gn(new D(0,1,0),0),id=new D;function Td(n,t){return z0.setFromCamera({x:n/innerWidth*2-1,y:1-t/innerHeight*2},Ve),z0.ray.intersectPlane(jb,id)?[id.x,id.z]:null}k0.addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),400)});function _g(){Object.assign(re,{p:.8,d:34,az:Math.PI/2+1.15,fov:54,ty:.5}),yt.intro=0}async function vg(n=[],t=()=>{}){let e=()=>new Promise(c=>setTimeout(c,12));await Y0;let i=0;for(let c of vh)Un.initTexture(c),t(++i/vh.length*.5),await e();let s=new Fe,r=new Wn(.01,.01,.01);s.position.y=-30;for(let c of[$0,od,tg,ig,Fh,Rh,X0,...cg,...n]){s.add(new Zt(r,c));let l=new fs(r,c,1);s.add(l)}let o=new ki(kb);s.add(o),ye.add(s),tS();let a=yt.mode;xg();for(let c of["aim",a])yt.mode=c,no.near=c!=="aim",td();t(.55);try{await Promise.race([Un.compileAsync(ye,Ve),new Promise(c=>setTimeout(c,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let c of s.children)c.frustumCulled=!1;for(let c of["aim",a])yt.mode=c,wd(performance.now()/1e3,0),t(c==="aim"?.9:1),await e();ye.remove(s),yt.mode=a,yt.shake=0}function tS(){Ae||(Ae=sg()),Ae.visible=!1}var Wa=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,eS=(n,t,e)=>n+(t-n)*e,wg=n=>Math.min(1,Math.max(0,n)),Tn=(n,t,e)=>(e=wg((e-n)/(t-n)),e*e*(3-2*e));function go(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=_=>n[Math.min(n.length-1,Math.max(0,_))],[s,r]=i(e),[o,a]=i(e+1),[c,l]=i(e-1),[h,u]=i(e+2),f=o-s,d=wg((t-s)/f),g=e?(a-l)/(o-c)*f:a-r,x=e<n.length-2?(u-r)/(h-s)*f:a-r,m=d*d,p=m*d;return r*(2*p-3*m+1)+g*(p-2*m+d)+a*(3*m-2*p)+x*(p-m)}var Id=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],Pd=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],xo=1.42,Qs=.735;function Hh(n,t,e,i){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let u=eS(n,t,l/e),f=h/i*2*Math.PI-Math.PI,d=Math.cos(f),g=Math.sin(f),x=Math.max(.002,go(Id,u)),m=1+.1*Tn(.03,.22,u)*(1-Tn(.45,.68,u))*Math.max(0,d),p=1-.07*Tn(.1,.4,u)*(1-Tn(.6,.75,u))*Math.max(0,-d),_=u>.8?1.07:1,M=1+.025*Tn(.35,.55,u)*(1-Tn(.6,.7,u))*Math.pow(Math.max(0,d),8);s.push(g*x*(u>.78?.92:1.02),u*xo,go(Pd,u)+d*x*m*p*_*M*.97),r.push(h/i,u)}for(let l=0;l<e;l++)for(let h=0;h<i;h++){let u=l*(i+1)+h,f=u+i+1;o.push(u,u+1,f,f,u+1,f+1)}let a=new le;a.setAttribute("position",new Ot(s,3)),a.setAttribute("uv",new Ot(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=e;l++){let h=l*(i+1),u=h+i,f=c.getX(h)+c.getX(u),d=c.getY(h)+c.getY(u),g=c.getZ(h)+c.getZ(u),x=Math.hypot(f,d,g)||1;c.setXYZ(h,f/x,d/x,g/x),c.setXYZ(u,f/x,d/x,g/x)}return a}function Nn(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new bt;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new Te(i,3)),n}var Ld=new bt("#141920"),nS=new bt("#2b353f"),iS=new bt("#e9ebe8");function yg(n,t=18,e=24){let i=new en(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),u=s.getZ(c),f=(1-h)/2,d=.118*(1-.28*f)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*f-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*u)*(1-.45*f)+n*.05*Math.sin(f*2.7),-f*.7+.06,u*d-.13*f*f+.02*Math.sin(f*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return Nn(i,(c,l,h,u)=>{let f=o[a++];c.copy(f>-.12?Ld:iS),f<=-.12?c.lerp(Ld,Tn(.52,.66,-h)*.8+Tn(.055,.1,Math.abs(u+.13*h*h))*.6):c.lerp(nS,Tn(.02,.1,u))})}function sS(){let n=new bt("#120d0c"),t=[],e=(i,s,r,o,a,c)=>{let l=new bt(a),h=new en(1,20,16),u=h.attributes.position;for(let f=0;f<u.count;f++){let d=Math.max(0,u.getZ(f)),g=1-.62*d*d;u.setXYZ(f,u.getX(f)*i*g,u.getY(f)*i*c*g-r*d*d*d,u.getZ(f)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),Nn(h,(f,d,g,x)=>f.copy(l).lerp(n,Tn(.25,.8,(x-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var rS=1.232,Ed=.74;function Ad(n,t=1){let e=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*Ed),c.translate(i*Math.sin(Ed)*.186,0,.03+Math.cos(Ed)*.186),e.push(c)};if(n==="happy"){let c=new hn(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(Nn(c,l=>l.set("#eef2f4")));continue}let r=new hn(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(Nn(r,c=>c.set("#f3f5f4")));let o=new en(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(Nn(o,(c,l,h)=>{let u=Math.hypot(l,h);c.set("#4b2a18").lerp(new bt("#050405"),1-Tn(.0165,.0195,u)).lerp(new bt("#0a0708"),Tn(.026,.031,u))}));let a=new en(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(Nn(a,c=>c.set("#ffffff")))}return $i(e)}function oS(){let n=$i(sS());return n.translate(0,-Qs*xo,0),n}function aS(n,t){if(!n||n==="none")return null;let e=[],i=(x,m,p=0,_=0,M=.03)=>{x.translate(p,_,M),e.push(Nn(x,typeof m=="function"?m:v=>v.set(m)))},s=new bt(Ln[t]),r=new bt("#f4f1ea"),o=(x,m)=>s.clone().lerp(new bt(x),m),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",u=(x,m,p)=>{let _=new en(x,32,18,0,Math.PI*2,0,Math.PI/2);return _.scale(1,m,1),_.translate(0,p,0),_},f=(x,m)=>new hn(x,m,12,40).rotateX(Math.PI/2),d=x=>{let m=new en(x,22,16),p=m.attributes.position;for(let _=0;_<p.count;_++){let M=p.getX(_)/x,v=p.getY(_)/x,E=p.getZ(_)/x,A=1+.13*Math.sin(M*11+1)*Math.sin(v*12)*Math.sin(E*10+2)+.07*Math.sin(M*23+E*19);p.setXYZ(_,M*x*A,v*x*A,E*x*A)}return m.computeVertexNormals(),m};if(n==="beanie"&&(i(u(.196,.98,.235),(x,m,p)=>x.copy(Math.sin(p*62)>.55?r:s)),i(f(.19,.031).scale(1,1.45,1),a,0,.24),i(d(.052),r,0,.458)),n==="santa"){let x=new xi(.185,.36,30,14),m=x.attributes.position;for(let p=0;p<m.count;p++){let _=(m.getY(p)+.18)/.36,M=1+.05*Math.sin(_*16)*(1-_);m.setX(p,m.getX(p)*M+.2*_*_),m.setZ(p,m.getZ(p)*M),m.setY(p,m.getY(p)-.1*_*_*_)}x.computeVertexNormals(),i(x,s,0,.43),i(f(.186,.042),r,0,.255),i(d(.052),r,.205,.515)}if(n==="bow"){for(let x of[-1,1]){let m=new en(.085,20,14),p=m.attributes.position;for(let _=0;_<p.count;_++){let M=Math.abs(p.getX(_))/.085,v=x*p.getX(_)<0?1-.55*M:1;p.setY(_,p.getY(_)*.8*v),p.setZ(_,p.getZ(_)*.42*v)}m.computeVertexNormals(),m.rotateZ(x*.32),i(m,(_,M,v)=>_.copy(s).lerp(a,.5*Math.max(0,Math.sin(v*160))**6),x*.083,.378,.07)}i(new en(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new xi(.115,.33,30,24),(x,m,p)=>x.copy(Math.sin(p*52)>.1?s:r),0,.485),i(d(.04),r,0,.652)),n==="prop"&&(i(u(.194,.8,.245),(x,m,p,_)=>x.copy(Math.floor((Math.atan2(_-.03,m)/Math.PI+1)*3+.001)%2?s:r)),i(new cn(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new cn(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new hn(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let x of[-1,1]){let m=new cn(.07,.064,.05,26);m.rotateZ(Math.PI/2*-x),i(m,s,x*.205,.19);let p=new hn(.052,.017,10,26).rotateY(Math.PI/2);i(p,"#17191e",x*.185,.19)}}if(n==="top"&&(i(new cn(.225,.225,.016,40),c,0,.3),i(new hn(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new cn(.152,.134,.25,40),c,0,.43),i(new cn(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(u(.198,.85,.24),o("#8f979f",.35)),i(f(.195,.021),h,0,.245);let x=new hn(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(x,h,0,.24);for(let m of[-1,1]){let p=new xi(.045,.22,16,10),_=p.attributes.position;for(let M=0;M<_.count;M++){let v=(_.getY(M)+.11)/.22;_.setX(M,_.getX(M)+m*-.09*v*v)}p.computeVertexNormals(),p.rotateZ(-m*.85),i(p,"#e6d8b8",m*.24,.345)}}if(n==="crown"){i(new cn(.155,.145,.07,36,1),h,0,.345),i(u(.142,.55,.355),s);for(let x=0;x<6;x++){let m=x/6*6.283;i(new xi(.042,.11,10),h,Math.cos(m)*.137,.42,.03+Math.sin(m)*.137),i(new en(.019,12,10),l,Math.cos(m)*.137,.482,.03+Math.sin(m)*.137)}}let g=$i(e);return n!=="phones"&&(g.translate(0,-.24,0),g.rotateX(-.13),g.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01}[n]||0),-.008)),g}var lS=n=>{let t=new en(1,14,8);return t.scale(.17,.008,.03),Nn(t,e=>e.set(Ln[n]).lerp(new bt("#fff"),.25))};function cS(n){let t=new hn(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new bt(n),i=new bt("#fffaf0");return Nn(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function hS(){let n=new bn;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new Hi(n)}function uS(){let n=[];for(let e of[-1,1]){let i=new en(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(Nn(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new oa(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(Nn(o,(c,l,h,u)=>c.set("#c0907f").lerp(new bt("#5a3f39"),Tn(.03,0,h)*.6)));let a=new xi(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(Nn(a,c=>c.set("#1b1615")))}}let t=new xi(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(Nn(t,e=>e.copy(Ld))),$i(n.map(e=>(e.index,e)))}function Tg(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,u=s/128,f=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,u*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(u*2))%2:0;e[l]=e[l+1]=e[l+2]=Math.min(255,c),e[l+3]=f?0:255}let i=new Lr(e,128,128);return i.wrapS=i.wrapT=hs,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=vi,i.magFilter=gn,i.anisotropy=4,i.needsUpdate=!0,i}function Mg(n=1){let t=new hn(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,c)=>{let l=new Wn(.125,r,.032,4,8,1),h=l.attributes.position;for(let u=0;u<h.count;u++){let f=.5-h.getY(u)/r,d=(1.02-f*r)/xo,g=go(Id,d);h.setZ(u,h.getZ(u)+go(Pd,d)+g*.97*(1+.1*(1-Tn(.45,.68,d)))*Math.cos(Math.min(1,o/g))+.034+.008*Math.sin(f*9+o*20)),h.setX(u,h.getX(u)*(1+.12*f))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),e.push(l),n===1)for(let u=0;u<6;u++){let f=new cn(.007,.009,.07,5),d=(1-r)/xo;f.translate((u-2.5)*.023,-r/2-.03,go(Pd,d)+go(Id,d)*1.04+.04),f.rotateZ(a),f.translate(o,1.02-r/2,c),e.push(f)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=$i(e);return s.computeVertexNormals(),s}var mo;function Cd(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function _o(){if(mo)return mo;let n=Zi("skin_c",1),t=Zi("skin_n"),e=s=>(s.translate(0,-Qs*xo,0),s),i=Zi("ice_n");mo={body:{hi:Hh(0,Qs+.035,44,44),lo:Hh(0,Qs+.035,20,22)},head:{hi:e(Hh(Qs-.035,1,28,38)),lo:e(Hh(Qs-.035,1,15,22))},hg:oS(),feet:uS(),fl:[-1,1].map(s=>({hi:yg(s),lo:yg(s,8,10)})),scarf:{hi:Mg(),lo:Mg(.55)},eye:{hi:Ad(),lo:Ad("",.5)},happy:Ad("happy"),prop:{},star:hS(),rings:Ln.map(cS),hats:{},pats:{},mstar:new tn({color:"#ffd83d",side:nn,toneMapped:!1}),ring:new jt({vertexColors:!0,roughness:.28}),cloth:new jt({vertexColors:!0,roughness:.55}),wool:Cd(new jt({vertexColors:!0,roughness:1,bumpMap:Tg("solid"),bumpScale:2.6}),".7"),ball:new Vi(.36,4),skin:Cd(new jt({map:n,normalMap:t,normalScale:new K(.55,.55),roughness:.6}),"1.1"),wing:Cd(new jt({vertexColors:!0,normalMap:t,normalScale:new K(.45,.45),roughness:.55,side:nn}),".8"),gloss:new jt({vertexColors:!0,roughness:.16}),foot:new jt({vertexColors:!0,roughness:.5}),ghost:new jt({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),stone:new jt({color:"#8d949b",normalMap:i,normalScale:new K(2.2,2.2),roughness:.92}),mw:new jt({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new K(1.2,1.2)})};{let s=mo.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}mo.ball.computeVertexNormals()}return mo}function Eg(n,t){let e=_o(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=Tg(t),r=new jt({color:Ln[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}var fS=.05,dS=1.2;function pS(n,t){let e=_o(),i=new Fe,s=new Fe,r=new Fe,o=new Fe;i.add(s),s.add(r,o),r.scale.set(1.02,.9,1.02),o.position.y=.925,o.scale.setScalar(dS);let a=[],c=(p,_,M=r,v={})=>{let E=Qi(p,_,{receive:!0,...v});return E.base=_,M.add(E),a.push(E),E},l={cast:!0,mirror:!0};c(e.body,e.skin,r,l),c(e.feet,e.foot).scale.set(1.12,1.3,1.12),c(e.scarf,Eg(n,t.p||"solid"),r,{mirror:!0}).scale.set(1.12,1,1.12),c(e.head,e.skin,o,l),c(e.hg,e.gloss,o,{mirror:!0});let h=c(e.eye,e.gloss,o,{mirror:!0}),u=c(e.happy,e.gloss,o);h.position.y=u.position.y=rS-Qs*xo,u.visible=!1;let f=[c(e.fl[0],e.wing,r,{cast:!0}),c(e.fl[1],e.wing,r,{cast:!0})];f[0].position.set(-.335,.9,0),f[1].position.set(.335,.9,0),f.forEach(p=>p.scale.set(1.1,.92,1.1));let d=t.h&&t.h!=="none"?e.hats[t.h+n]||=aS(t.h,n):null,g=null;d&&c(d,["beanie","santa"].includes(t.h)?e.wool:e.cloth,o,l),t.h==="prop"&&(g=c(e.prop[n]||=lS(n),e.cloth,o),g.position.set(0,.515,0));let x=c(e.rings[n],e.ring,s);x.position.y=.34,x.visible=!1;let m=new Fe;for(let p=0;p<4;p++)m.add(Qi(e.star,e.mstar));return m.position.y=.62,o.add(m),m.visible=!1,{g:i,tilt:s,head:o,fl:f,all:a,eye:h,happy:u,ring:x,prop:g,stars:m}}var Ti=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},bg=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,Rd=3.5;function Sg(n,t){let e={x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=bg(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*Ti(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=Ti(1.55,1.8,t)*(1-Ti(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else{let i=1-Ti(1.4,1.6,t),s=Ti(1.42,1.62,t)*(1-Ti(2.6,2.78,t)),r=Ti(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*Ti(0,.25,t)+Math.PI*3*Ti(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*bg(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*Ti(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var vo=class{constructor(t,e={}){this.p=pS(t,e),xs(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}effect(t){if(this.fx===t)return;this.fx=t;let e=t&&_o()[t];this.p.all.forEach((i,s)=>{i.mat=e&&!(t==="stone"&&s===2)?e:i.base}),this.p.g.mirror=t!=="ghost"}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){this.mood=t,this.moodT=Rd,e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=Wa(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",c=a?0:1,l=t*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let u=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,f=this.moodT>0?Sg(this.mood,Rd-this.moodT):Sg(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&u?u:0)-this.dk)*Math.min(1,e*11);let d=this.dk<.004?0:this.dk,g=1-d,x=this.floating?0:f.lie*d,m=Math.min(1,this.lie+x),p=1-m;for(let k=0;k<2;k++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let _=Math.sin(l*2.1),M=Math.sin(l*2.1)*.014,v=(Math.sin(l*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*p*g,E=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*p*g,A=this.look?Wr.clamp(Wa(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(A*p-this.hy)*Math.min(1,e*5)*c;let I=Math.sin(l*.53+1)*.06*p*g-m*.9+f.hx*d,R=Math.sin(l*.31+2)*.16*p*g,w=!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(f.eye-1)*d,b=h||this.scared?1.22:1,P=d>.5&&f.smile&&!h,N=this.big,z=this.sq+f.sq*d,G=1+z*.8-M,q=1-z*.55+M,W=this.yaw+(Wa(this.face-this.yaw)+f.yaw)*d,et=f.x*d;{let k=this.p;k.g.position.set(this.x+Math.cos(W)*et,this.y+E+f.y*d+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(W)*et),k.g.rotation.y=W,k.g.scale.setScalar(N),k.tilt.rotation.set(m*1.42+this.spin+f.pitch*d,0,v+f.roll*d+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),k.tilt.position.set(0,m*(.37+fS+Math.max(0,q-1)*.5),-m*.55),k.tilt.scale.set(q,G,q),k.head.rotation.set(I,this.hy*g+f.hy*d,R-v*.9+f.hz*d),k.eye.visible=!P,k.happy.visible=P,k.eye.scale.set(b,w*b,1),k.all[1].rotation.x=m*1.25,k.all[2].scale.z=1.12-m*.45;let ht=(.3+.1*Math.max(0,_)*p+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*g,mt=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(t*11))*g:0;k.fl[0].rotation.z=-ht-f.fl*d,k.fl[1].rotation.z=ht+mt+f.fr*d,k.fl[0].rotation.x=k.fl[1].rotation.x=this.lie*.35,k.ring.visible=this.ringOn||this.floating,k.prop&&(k.prop.rotation.y=t*(6+r*5)),k.stars.visible=this.dizzy>0,this.dizzy&&k.stars.children.forEach((Mt,Nt)=>{let qt=t*5+Nt*1.571;Mt.position.set(Math.cos(qt)*.24,.03*Math.sin(t*8+Nt),Math.sin(qt)*.24),Mt.rotation.y=t*4+Nt})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=Rd-this.moodT;return this.moodT?this.mood!==2?this.mood:t>1.6&&t<2.6?2:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){io(this.p.g)}},Dd=()=>{let n=new Zt(_o().ball,_o().mw);return n.castShadow=!0,n},Ud=()=>{let n=_o();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.ring,n.ghost,n.stone,n.mstar,n.mw,Eg(0,"solid")]};var Yh={P:[.629,"M 0.239 0.231 L 0.239 0.106 Q 0.239 0.054 0.211 0.027 Q 0.184 0.0 0.139 0.0 L 0.138 0.0 Q 0.089 0.0 0.06 0.027 Q 0.032 0.054 0.032 0.106 L 0.032 0.247 Q 0.032 0.353 0.064 0.408 Q 0.096 0.463 0.145 0.487 L 0.14 0.506 L 0.123 0.506 Q 0.077 0.506 0.051 0.535 Q 0.024 0.565 0.023 0.616 Q 0.022 0.666 0.05 0.697 Q 0.077 0.728 0.123 0.728 L 0.386 0.728 Q 0.487 0.728 0.55 0.667 Q 0.614 0.607 0.614 0.477 Q 0.614 0.383 0.581 0.329 Q 0.548 0.275 0.494 0.253 Q 0.44 0.231 0.377 0.231 M 0.226 0.424 Q 0.226 0.402 0.234 0.395 Q 0.243 0.388 0.265 0.388 L 0.358 0.388 Q 0.4 0.388 0.419 0.407 Q 0.438 0.427 0.438 0.463 Q 0.438 0.499 0.419 0.518 Q 0.4 0.537 0.358 0.537 L 0.265 0.537 Q 0.243 0.537 0.234 0.531 Q 0.226 0.525 0.226 0.502"],E:[.614,"M 0.276 0.002 Q 0.227 0.002 0.182 0.011 Q 0.138 0.02 0.104 0.045 Q 0.071 0.071 0.051 0.119 Q 0.032 0.168 0.032 0.247 Q 0.032 0.318 0.051 0.369 Q 0.07 0.42 0.097 0.45 Q 0.123 0.48 0.145 0.487 L 0.14 0.506 L 0.123 0.506 Q 0.077 0.506 0.051 0.535 Q 0.024 0.565 0.023 0.616 Q 0.022 0.666 0.05 0.696 Q 0.077 0.726 0.123 0.726 L 0.482 0.726 Q 0.589 0.726 0.589 0.626 Q 0.589 0.581 0.563 0.554 Q 0.537 0.527 0.482 0.527 L 0.275 0.527 Q 0.238 0.527 0.238 0.484 L 0.238 0.409 Q 0.288 0.42 0.343 0.435 Q 0.397 0.45 0.446 0.45 Q 0.493 0.45 0.516 0.429 Q 0.54 0.409 0.54 0.374 Q 0.54 0.338 0.516 0.318 Q 0.493 0.297 0.446 0.296 Q 0.397 0.295 0.342 0.31 Q 0.287 0.325 0.237 0.336 L 0.237 0.205 Q 0.237 0.186 0.247 0.178 Q 0.258 0.171 0.281 0.184 Q 0.331 0.213 0.379 0.231 Q 0.427 0.248 0.473 0.248 Q 0.538 0.248 0.572 0.214 Q 0.605 0.18 0.605 0.125 Q 0.605 0.066 0.57 0.034 Q 0.534 0.002 0.455 0.002"],N:[.686,"M 0.134 0.0 Q 0.084 0.0 0.058 0.031 Q 0.032 0.062 0.032 0.114 L 0.032 0.583 Q 0.032 0.635 0.051 0.667 Q 0.071 0.7 0.102 0.715 Q 0.134 0.73 0.171 0.73 Q 0.226 0.73 0.264 0.701 Q 0.302 0.672 0.323 0.599 L 0.431 0.23 L 0.447 0.23 L 0.447 0.614 Q 0.447 0.667 0.474 0.698 Q 0.501 0.728 0.551 0.728 Q 0.603 0.728 0.628 0.698 Q 0.654 0.667 0.654 0.614 L 0.654 0.162 Q 0.654 0.078 0.617 0.038 Q 0.58 -0.002 0.513 -0.002 Q 0.445 -0.002 0.407 0.034 Q 0.369 0.07 0.349 0.14 L 0.278 0.383 Q 0.276 0.393 0.271 0.402 Q 0.265 0.41 0.256 0.41 Q 0.245 0.41 0.241 0.402 Q 0.237 0.393 0.237 0.383 L 0.237 0.114 Q 0.237 0.062 0.211 0.031 Q 0.185 0.0 0.134 0.0"],I:[.275,"M 0.136 -0.002 Q 0.09 -0.002 0.061 0.026 Q 0.032 0.054 0.032 0.097 L 0.032 0.626 Q 0.032 0.67 0.06 0.7 Q 0.089 0.73 0.136 0.73 Q 0.186 0.73 0.214 0.701 Q 0.243 0.671 0.243 0.628 L 0.243 0.097 Q 0.243 0.054 0.212 0.026 Q 0.182 -0.002 0.136 -0.002"],S:[.644,"M 0.34 -0.003 Q 0.284 -0.003 0.228 0.009 Q 0.171 0.02 0.123 0.043 Q 0.076 0.065 0.047 0.098 Q 0.018 0.13 0.018 0.173 Q 0.018 0.228 0.053 0.261 Q 0.088 0.294 0.135 0.292 Q 0.172 0.291 0.209 0.277 Q 0.246 0.262 0.284 0.248 Q 0.323 0.234 0.362 0.234 Q 0.401 0.234 0.416 0.244 Q 0.431 0.254 0.431 0.271 Q 0.431 0.291 0.41 0.304 Q 0.389 0.317 0.357 0.324 L 0.308 0.336 Q 0.232 0.354 0.172 0.377 Q 0.112 0.399 0.077 0.436 Q 0.043 0.474 0.043 0.537 Q 0.043 0.606 0.081 0.649 Q 0.119 0.693 0.184 0.713 Q 0.249 0.733 0.329 0.733 Q 0.411 0.733 0.473 0.716 Q 0.535 0.699 0.57 0.667 Q 0.604 0.635 0.604 0.589 Q 0.604 0.54 0.578 0.512 Q 0.551 0.485 0.507 0.485 Q 0.478 0.485 0.447 0.495 Q 0.415 0.505 0.381 0.514 Q 0.346 0.524 0.307 0.524 Q 0.272 0.524 0.254 0.513 Q 0.236 0.503 0.236 0.486 Q 0.236 0.465 0.26 0.455 Q 0.284 0.445 0.339 0.431 L 0.395 0.418 Q 0.464 0.401 0.516 0.377 Q 0.568 0.353 0.597 0.314 Q 0.626 0.275 0.626 0.212 Q 0.626 0.136 0.59 0.088 Q 0.554 0.041 0.49 0.019 Q 0.426 -0.003 0.34 -0.003"],L:[.595,"M 0.032 0.631 Q 0.032 0.677 0.06 0.703 Q 0.089 0.728 0.134 0.728 Q 0.181 0.728 0.209 0.703 Q 0.237 0.677 0.237 0.631 L 0.237 0.205 Q 0.237 0.186 0.247 0.178 Q 0.257 0.171 0.28 0.184 Q 0.33 0.213 0.369 0.231 Q 0.408 0.248 0.455 0.248 Q 0.52 0.248 0.553 0.214 Q 0.586 0.18 0.586 0.125 Q 0.586 0.066 0.55 0.034 Q 0.515 0.002 0.437 0.002 L 0.231 0.002 Q 0.165 0.002 0.121 0.018 Q 0.077 0.033 0.054 0.074 Q 0.032 0.115 0.032 0.193"],A:[.709,"M 0.113 0.0 Q 0.046 0.01 0.026 0.061 Q 0.006 0.113 0.034 0.192 L 0.166 0.567 Q 0.184 0.619 0.207 0.656 Q 0.231 0.693 0.267 0.713 Q 0.302 0.733 0.355 0.733 Q 0.435 0.733 0.475 0.689 Q 0.516 0.645 0.543 0.567 L 0.674 0.192 Q 0.702 0.113 0.684 0.061 Q 0.667 0.01 0.599 0.0 Q 0.544 -0.007 0.503 0.013 Q 0.463 0.033 0.455 0.078 Q 0.449 0.108 0.454 0.128 Q 0.458 0.148 0.462 0.16 Q 0.465 0.17 0.463 0.179 Q 0.46 0.189 0.447 0.189 L 0.261 0.189 Q 0.248 0.189 0.245 0.179 Q 0.243 0.17 0.247 0.16 Q 0.251 0.148 0.255 0.128 Q 0.259 0.108 0.254 0.078 Q 0.246 0.033 0.207 0.013 Q 0.168 -0.007 0.113 0.0 M 0.428 0.329 L 0.376 0.492 Q 0.374 0.502 0.369 0.507 Q 0.365 0.513 0.355 0.513 Q 0.345 0.513 0.341 0.507 Q 0.336 0.502 0.333 0.492 L 0.282 0.329"],D:[.661,"M 0.293 0.728 Q 0.412 0.728 0.487 0.683 Q 0.563 0.639 0.6 0.557 Q 0.636 0.476 0.636 0.364 Q 0.636 0.176 0.555 0.088 Q 0.474 0.0 0.307 0.0 L 0.263 0.0 Q 0.214 0.0 0.172 0.01 Q 0.13 0.02 0.098 0.046 Q 0.066 0.073 0.048 0.121 Q 0.03 0.169 0.03 0.245 Q 0.03 0.316 0.05 0.368 Q 0.069 0.42 0.096 0.451 Q 0.123 0.482 0.145 0.489 L 0.14 0.508 L 0.123 0.508 Q 0.077 0.508 0.051 0.537 Q 0.024 0.567 0.023 0.617 Q 0.022 0.667 0.05 0.698 Q 0.077 0.728 0.123 0.728 M 0.221 0.258 Q 0.221 0.237 0.231 0.229 Q 0.24 0.221 0.259 0.221 L 0.313 0.221 Q 0.364 0.221 0.392 0.243 Q 0.42 0.265 0.431 0.299 Q 0.443 0.334 0.443 0.373 Q 0.443 0.412 0.431 0.448 Q 0.42 0.484 0.392 0.507 Q 0.364 0.53 0.313 0.53 L 0.259 0.53 Q 0.24 0.53 0.231 0.521 Q 0.221 0.513 0.221 0.491"]};var Ms=-.5,mS=[["ISLAND",1.66,0],["PEN",2.62,1.3]],Od=new jt({color:"#e5341f",roughness:.42});Od.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO, vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vO = position; vU = normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO, vU;`).replace("#include <map_fragment>",`float wob = sin(vO.x * 31.) * .07 + sin(vO.x * 13. + vO.z * 9.) * .08, snowy = smoothstep(.42, .56, normalize(vU).y + wob);
      diffuseColor.rgb = mix(diffuseColor.rgb * (.86 + .22 * smoothstep(0., .6, vO.y)), vec3(.93, .97, 1.), snowy);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .9, snowy);`)};function gS(n){let t=Yh[n][1].split(" "),e=new ya,i=0,s=()=>+t[i++];for(;i<t.length;){let o=t[i++];o==="M"?e.moveTo(s(),s()):o==="L"?e.lineTo(s(),s()):o==="Q"?e.quadraticCurveTo(s(),s(),s(),s()):e.bezierCurveTo(s(),s(),s(),s(),s(),s())}let r=new ma(e.toShapes(!1),{depth:.2,bevelEnabled:!0,bevelThickness:.035,bevelSize:.022,bevelSegments:3,curveSegments:5});return r.translate(-Yh[n][0]/2,.022,-.1),r}var Fn=null,Js=!1,Wh=0,Xh=0,xS=!1,Ag=!0,Rg=Od;function _S(){let n={};Fn=[],mS.forEach(([t,e,i],s)=>{let o=-([...t].reduce((a,c)=>a+Yh[c][0],0)*e)/2;[...t].forEach((a,c)=>{let l=Yh[a][0]*e,h=xs(new Oe),u=Qi(n[a]||=gS(a),Od,{cast:!0,receive:!0,mirror:!0});u.scale.set(e,e,e*(s?.8:1.1)),h.add(u),h.visible=!1,Fn.push({root:h,row:s,i:c,x:o+l/2,w:l,h:e*.75,y0:i,y:9,vy:0,down:!1,at:0,q:0,qv:0,r:(c%2?1:-1)*.012,rv:0,kick:[]}),o+=l})})}function Zh(n,t){if(!Fn){if(!n)return;_S()}n===Js&&!t||(Js=n,Fn.forEach(e=>{if(t&&!n){e.root.visible=e.wait=!1,e.y=9,e.down=!1;return}e.at=n?(Ag?1.05:.1)+(e.row?.55:0)+e.i*.085:e.i*.025,e.vy=0,n&&(e.y=11,e.down=!1,e.wait=!0,e.root.visible=!1)}),n&&(Ag=!1,Xh=4.5),Wh=0)}function Ig(n,t,e){Fn?.forEach(i=>{i.down&&i.kick.push([Math.abs(i.x-n)*.07+i.row*.05,t*e*Math.exp(-Math.abs(i.x-n)*.22)])})}var vS=[[-1.02,4.4],[1.15,4.9],[1.32,Ms,3.12],[-4.6,.4],[4.7,3.2],[5.6,Ms]],yS={1:[[0,4]],2:[[-1,4],[1,4]],3:[[-1.75,4],[0,4.3],[1.75,4]],4:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-.95,2]],5:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-.95,2],[.95,2]],6:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-1.9,1.9],[0,1.6],[1.9,1.9]]},Xa=(n,t,e)=>e?yS[Math.max(1,Math.min(6,t))][n]||[n%2?9:-9,3]:vS[n],Pg=(n,t)=>n>2&&t>3;function MS(n,t,e,i,s,r){let o=t-n.x,a=e-n.z,c=Math.hypot(o,a),l=0,h=0;if(c>.03){let f=Math.min(c>1.6||n.fast&&c>.5?7.5:1.1,c*4+.15);n.fast=f>2,l=o/c*f,h=a/c*f;let d=Math.min(1,f*s/c);n.x+=o*d,n.z+=a*d,f>3&&Math.random()<s*30&&ci(n.x,n.z,-l,-h)}else n.fast=!1;let u=Math.hypot(n.x-t,n.z-e)<.4?i:0;return n.y+=(u-n.y)*Math.min(1,s*9),[l,h,c]}var bS=(n,t,e)=>{let i=((t-n.yaw+Math.PI)%6.28318+6.28318)%6.28318-Math.PI;n.yaw+=i*Math.min(1,e*6)};function $h(n,t,e,i,s,r){if(xS=s,Wh+=t,Fn)for(let o of Fn){if(o.wait&&Js&&Wh>o.at&&(o.wait=!1,o.root.visible=!0),!o.root.visible)continue;Wh>o.at&&(Js?(!o.down||o.y>o.y0)&&(o.vy-=34*t,o.y+=o.vy*t,o.y<=o.y0&&(o.y=o.y0,o.down||(o.down=!0,o.qv=-5.5,r||(yt.dv-=o.row?.5:.22,yt.shake=Math.max(yt.shake,o.row?.07:.03)),o.rv+=(Math.random()-.5)*1.2,o.row||ci(o.x,Ms+.3,0,3,7,.8),Fn.forEach(c=>{c.row<o.row&&Math.abs(c.x-o.x)<1.2&&(c.qv-=2)})),o.vy=o.vy<-6?-o.vy*.16:0)):(o.vy+=60*t,o.y+=o.vy*t,o.rv+=(o.i%2?9:-9)*t,o.y>11&&(o.root.visible=!1,o.down=!1))),o.kick=o.kick.filter(c=>(c[0]-=t,c[0]>0?!0:(o.rv+=c[1],o.qv-=Math.abs(c[1])*.7,!r&&o.row&&ci(o.x,Ms+.4,0,1,2,.6),!1)));for(let c=0;c<2;c++)o.qv+=(-o.q*260-o.qv*10)*t/2,o.q+=o.qv*t/2,o.rv+=(-(o.r-(o.i%2?.012:-.012))*150-o.rv*5)*t/2,o.r+=o.rv*t/2;o.q=Math.max(-.3,Math.min(.3,o.q)),Js&&(o.r=Math.max(-.24,Math.min(.24,o.r)));let a=o.row&&Fn[o.i*2+1]?Fn[o.i*2+1].q*-.35:0;o.root.position.set(o.x-Math.sin(o.r)*o.h*.5,o.y-a*.3,Ms),o.root.rotation.z=o.r,o.root.scale.set(1-o.q*.5,1+o.q,1)}Xh-=t,e.forEach((o,a)=>{if(o.hidden)return;let c=Xa(a,i,s),[l,h,u=0]=c;if(!s&&a===5){if(Xh<0&&!o.act&&Fn?.every(x=>x.down)&&!r&&(o.act=1),o.act===1&&(l=3.3,h=Ms,o.x<3.62)){o.act=2,o.wait=1.5,o.bonk(9),Ig(3.1,-1,2.1),$h.onBonk?.();let x=e[2];x&&!x.hidden&&(x.emote(2,0),x.sv-=6)}o.act===2&&(l=o.x,h=o.z,(o.wait-=t)<0&&(o.act=0,Xh=7+Math.random()*5))}if(a===2&&!s&&!(Js&&Fn?.every(x=>x.down))){u=0,o.p.g.visible=!1,o.blob.visible=!1,o.drop=1,o.x=l,o.z=h,o.y=5.5;return}o.drop&&(o.drop=0,o.p.g.visible=!0,o.sv=-4);let[f,d,g]=o.act===1?(o.x-=7*t,[-7,0,9]):MS(o,l,h,u,t,n);g<.3&&o.act!==2&&bS(o,Math.atan2(Ve.position.x-o.x,Ve.position.z-o.z)*.8+(s?0:[.25,-.3,-.15,.5,-.4,-1.2][a]),t),o.blob.visible=o.y<.3,o.blob.position.x=o.x,o.blob.position.z=o.z,o.pose(n,t,f,d)})}var Nd=new ks,qh=new D,Cg=new ni,Fd=new Hn;function Lg(n,t,e){Nd.setFromCamera({x:n/innerWidth*2-1,y:1-t/innerHeight*2},Ve);let i=null,s=1e9,r=ee.position.y;return e.forEach((o,a)=>{if(o.hidden)return;Cg.set(qh.set(o.x,o.y+.75+r,o.z),.72);let c=Nd.ray.intersectSphere(Cg,new D);c&&c.distanceTo(Ve.position)<s&&(s=c.distanceTo(Ve.position),i={k:o,i:a})}),Js&&Fn.forEach(o=>{if(!o.down)return;Fd.min.set(o.x-o.w/2,o.y0,Ms-.3),Fd.max.set(o.x+o.w/2,o.y0+o.h,Ms+.3);let a=Nd.ray.intersectBox(Fd,new D);a&&a.distanceTo(Ve.position)<s&&(s=a.distanceTo(Ve.position),i={l:o,x:a.x})}),i?.k&&(i.k.bonk(3),i.m=Math.random()*3|0,i.k.emote(i.m,0)),i?.l&&(i.l.vy=4.2,i.l.y+=.01,Ig(i.l.x,i.x<i.l.x?-1:1,1.3)),i}function Dg(n,t){return qh.set(n.x,n.y+ee.position.y+(t?2.02:-.12),n.z+(t?0:.35)).project(Ve),[(qh.x*.5+.5)*innerWidth,(-qh.y*.5+.5)*innerHeight]}var V=n=>document.getElementById(n),sn=()=>performance.now()/1e3,xe=(n,t,e)=>{try{return e===void 0?n.getItem(t):n.setItem(t,e)}catch{return null}},au=n=>Array.from({length:n},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.random()*24|0]).join(""),Ge=xe(sessionStorage,"lf-pid");Ge||xe(sessionStorage,"lf-pid",Ge=au(10));var kg=Date.now();V("nick").value=xe(localStorage,"lf-nick")||"";var Jd=()=>V("nick").value.trim().slice(0,12)||"Player",y=null,On=null,Pe=!1,Kd=0,Me={},ge=!1,oe=null,tr=0,Jh=0,nl={},Ai=0,Za=0,Ie=0,Hd={},Ka=null,rn=null,Ug=null,ui={h:"beanie",p:"solid"};try{Object.assign(ui,JSON.parse(xe(localStorage,"lf-fit")||"{}"))}catch{}var Vg=()=>+(xe(localStorage,"lf-wins")||0),SS=n=>gh.some(t=>t[0]===n)?n:"none",wS=n=>xh.some(t=>t[0]===n)?n:"solid",dn=n=>y.set.team?n%2:n,Ke=()=>y.set.turns!==0,il=n=>n>=0&&(!Ke()||y.act===n),Io=()=>y&&y.host===Ge,Le=()=>y?y.pl.findIndex(n=>n.id===Ge):-1,be=n=>Math.round(n*1e3)/1e3,Bn=()=>`${y.id}.${y.rd}.${y.T}`,Ci=(n,t=y.P)=>t.filter(e=>e[0]===n&&e[3]).length,fi=()=>Be.peers().filter(n=>n.code===On);function Yn(n){let t=y;y={...y,...n,v:y.v+1},Pe||Be.publish({g:y}),Ao(t)}var TS=()=>!Pe&&y&&xe(sessionStorage,"lf-g",JSON.stringify({g:y,code:On}));function To(){Be.publish({pid:Ge,nick:Jd(),code:Pe?null:On,born:kg,fit:ui,...y&&Io()&&!Pe?{g:y}:{}})}function Gg(n){sr(),Pe=n,On=n?"BOTS":au(4),Me={},Hg(n?3:0)}function Hg(n){let t={};try{t=JSON.parse(xe(localStorage,"lf-set5")||"null")||{...JSON.parse(xe(localStorage,"lf-set4")||"{}"),turns:0,seal:1}}catch{}let e=Wg({...Wf,...t,bots:n});Ai=0,Hd={},y={v:0,id:au(5),host:Ge,ph:"lobby",set:e,pl:[],rd:0,T:0,R:7,R0:7,P:[],A:[],S:[],tw:{}},To(),Yn({pl:cu()})}function Wg(n){let t={...Wf};for(let e in Xf){let[i,s]=Xf[e],r=Math.round(+n?.[e]);Number.isFinite(r)&&(t[e]=Math.min(s,Math.max(i,r)))}return t.pw=Xe.map((e,i)=>Array.isArray(n?.pw)?n.pw[i]?1:0:1),t}function lu(n,t){y&&(Io()?Xg(n,t):Be.publish({rq:{n:Date.now(),v:y.v,k:n,d:t}}))}function Xg(n,t){if(n==="set"&&y.ph==="lobby"){let e=Wg({...y.set,...t});e.bots=Math.min(e.bots,Vt.maxPlayers-y.pl.filter(i=>!i.b).length),Yn({set:e})}n==="start"&&(y.ph==="lobby"||y.ph==="over")&&ES(),n==="room"&&y.ph==="over"&&qg()}function qg(){Yn({ph:"lobby",P:[],A:[],S:[],U:[],I:[],K:[],F:[],H:[],Q:[],L:[],Z:null,w:null,wt:0,rp:0,pl:cu()})}function cl(n){if(sr(),n=n.trim().toUpperCase(),n.length!==4)return tu("Codes are four letters.");Pe=!1,On=n,y=null,Me={},Ai=sn(),To(),tu("Opening room "+n+"\u2026"),Qg(),ir()}var jh=()=>{let n=/^#([A-Za-z]{4})$/.exec(location.hash);return n?n[1].toUpperCase():null},Yg=n=>{if(!0)try{history.replaceState(null,"",n?"#"+n:location.pathname)}catch{}};function Zg(n){On=null,y=null,Pe=!1,oe=null,Ai=0,sp(),n!==!0&&Yg(null),xe(sessionStorage,"lf-g",""),Be.publish({code:null,g:null,aim:null}),iu("home"),ir()}var tu=n=>{V("netmsg").textContent=n};function cu(){let n=[{id:Ge,n:Jd(),t:kg,h:ui.h,p:ui.p},...Pe?[]:fi().filter(s=>Be.age(s.pid)<12e3).map(s=>({id:s.pid,n:String(s.nick).slice(0,12),t:+s.born||0,h:SS(s.fit?.h),p:wS(s.fit?.p)}))],t=y.pl.filter(s=>!s.b).map(s=>n.find(r=>r.id===s.id)).filter(Boolean),e=[...t,...n.filter(s=>!t.includes(s)).sort((s,r)=>s.t-r.t)].slice(0,Vt.maxPlayers),i=["Pebble","Biscuit","Admiral","Squid","Waffles"].slice(0,Math.min(y.set.bots,Vt.maxPlayers-e.length));return[...e.map(s=>({id:s.id,n:s.n,h:s.h,p:s.p,s:0,k:0,w:y.tw?.[s.id]||0})),...i.map((s,r)=>({id:"bot"+r,n:s,h:["santa","prop","top","party","viking"][r],p:["stripe","dots","solid","check","stripe"][r],b:1,s:0,k:0,w:y.tw?.["bot"+r]||0}))]}function hu(n){return n&&typeof n=="object"&&Number.isFinite(n.v)&&Array.isArray(n.pl)&&n.pl.length<=6&&Array.isArray(n.P)&&n.P.length<=24&&n.set&&We[n.set.map]&&Array.isArray(n.set.pw)&&["I","K","H","F","U","Q","L"].every(t=>n[t]===void 0||Array.isArray(n[t])&&n[t].length<=30)&&["lobby","aim","slide","round","over"].includes(n.ph)}var Mo=!1,$n=!1;function $g(){if(!y||Pe||Io()||y.ph!=="aim")return;if(!Ke()){if(!ge&&Le()>=0)return;let r=y.pl.some(l=>l.b)?fi().find(l=>l.pid===y.host)?.bp:{},{acts:o,all:a}=ix();if(!a||!r||y.pl.some(l=>l.b)&&r.k!==Bn())return;let c=y;y={...y,...rx(o,r),v:y.v+1},Mo=!0,Ao(c);return}if(y.pl[y.act].b)return;let n=y.act,t=n===Le(),e=t?{k:Bn(),a:Me,l:ge,u:Ie}:fi().find(r=>r.pid===y.pl[n].id)?.aim;if(!e?.l||e.k!==Bn())return;let i=ox(n,e.a,!!e.u);if(!i)return;let s=y;y={...y,...i,v:y.v+1},Mo=!0,Ao(s)}function Qg(){if(!On||Pe){ir();return}let n=null;for(let t of fi())hu(t.g)&&(!n||t.g.v>n.v||t.g.v===n.v&&t.g.host<n.host)&&(n=t.g);if(Mo&&n?.v===y.v&&n.host===y.host){Mo=!1;let t=i=>JSON.stringify([i.ph,i.A,i.S,i.U]);if(t(n)===t(y)){y=n;return}let e=y;y=n,Ao(e);return}if(n&&(!y||n.v>y.v||n.v===y.v&&n.host<y.host)){let t=y;Mo=!1,y=n,Ai=0,Be.publish({g:null}),Ao(t)}}function ES(){y={...y,pl:cu()},!(y.pl.length<2)&&Yn({id:au(5),rd:0,pl:y.pl.map(n=>({...n,s:0,k:0})),...jg(1)})}var Jg=()=>{let n=Math.random()*6.283;return[be(Math.cos(n)*Vt.wind),be(Math.sin(n)*Vt.wind)]},jd=()=>y.set.pow?Xe.map((n,t)=>t).filter(n=>y.set.pw[n]):[],sl=n=>n[Math.random()*n.length|0];function Kg(n,t,e,i){let s=jd(),r=We[y.set.map];if(!s.length||n.length>=Vt.maxItems)return n;for(let o=0;o<40;o++){let a=Math.random()*6.283,c=Math.sqrt(Math.random())*i*.8,l=be(Math.cos(a)*c),h=be(Math.sin(a)*c);if(Dn({...r,hole:r.hole&&r.hole+.6},i*.86,l,h)&&!(t.some(u=>u[3]&&Math.hypot(u[1]-l,u[2]-h)<1.3)||e.some(u=>Math.hypot(u[0]-l,u[1]-h)<1.3)||n.some(u=>Math.hypot(u[1]-l,u[2]-h)<2)||r.rocks.some(u=>Math.hypot(u[0]*y.R0-l,u[1]*y.R0-h)<u[2]+.8)))return[...n,[sl(s),l,h]]}return n}function jg(n){let t=y.pl.length,e=be(Vt.radius[t]*y.set.size/100),i=Vt.penguins[t],s=[],r=We[y.set.map];for(let h=0;h<t;h++){let u=uu(h,t),f=e*(t>4?.7:.62);for(let d=0;d<i;d++){let g=(d-(i-1)/2)*Math.min(1.6,e*.24),x=Math.cos(u)*f-Math.sin(u)*g,m=Math.sin(u)*f+Math.cos(u)*g;for(let p=0;p<30&&!Dn(r,e*.93,x,m);p++)x*=.96,m*=.96;s.push([h,be(x),be(m),1])}}y={...y,R0:e};let o=jd(),a=Array.from({length:t},()=>o.length&&y.set.give?sl(o):-1),c=y.set.wx===3?sl([0,1,2]):y.set.wx,l=[];for(let h=0;h<2;h++)l=Kg(l,s,[],e*.9);return{I:l,H:a,K:[],F:[],U:[],Q:[],L:[],Z:Math.random()<.4?np(e):null,rp:0,wt:c,w:c===1?Jg():null,ph:"aim",rd:n,T:1,act:(n-1)%t,first:(n-1)%t,R0:e,R:e,next:e,P:s,A:[],S:[],W:-1}}var uu=(n,t)=>Math.PI/2+n/t*2*Math.PI,Eo=n=>be(Math.max(Vt.minRadius+We[y.set.map].hole,n*(1-y.set.melt/100))),rl=n=>{let t=+n?.[0]||0,e=+n?.[1]||0,i=Math.sqrt(t*t+e*e);return Number.isFinite(i)?(i>Vt.launch&&(t*=Vt.launch/i,e*=Vt.launch/i),[be(t),be(e)]):[0,0]};function tp(){if(!y){Ai&&Be.connected()&&sn()-Ai>4?Hg(0):Ai&&sn()-Ai>9&&tu("This phone can\u2019t reach the game service. Check your connection or try cell data.");return}let n=sn()-Kd;if(!Io()){let t=fi(),e=t.map(a=>a.pid),i=t.find(a=>a.pid===y.host),s=!i||!hu(i.g)||Be.age(y.host)>2e4,r=y.ph==="aim"&&n>y.set.time+9||y.ph==="slide"&&n>15||y.ph==="round"&&n>15;if(!s&&!r){Za=0;return}if(Za||=sn(),sn()-Za<(y.ph==="lobby"?2:5)||!Be.connected())return;(y.pl.find(a=>!a.b&&a.id!==y.host&&(a.id===Ge||e.includes(a.id)&&Be.age(a.id)<12e3))||{id:[Ge,...e.filter(a=>a!==y.host&&Be.age(a)<12e3)].sort()[0]}).id===Ge&&(Za=0,Yn({host:Ge}));return}if(!(!Pe&&!Be.connected())){if(!Pe)for(let t of fi()){let e=t.rq;if(e&&e.n!==Hd[t.pid]&&Be.age(t.pid)<12e3&&(Hd[t.pid]=e.n,e.v>=y.v-3)){Xg(e.k,e.d);return}}if(y.ph==="over"&&n>20)return qg();if(y.ph==="lobby"){let t=cu();JSON.stringify(t)!==JSON.stringify(y.pl)&&Yn({pl:t})}else if(y.ph==="aim"){if(Ke())return RS(n);let t=y.P.findIndex((s,r)=>s[3]&&y.pl[s[0]].b&&!nl[r]);t>=0?nl[t]=rl(Yf(y,t)):qa?.k!==Bn()&&(qa=CS(),!Pe&&y.pl.some(s=>s.b)&&Be.publish({bp:qa}));let{acts:e,all:i}=ix(!0);if(qa?.k!==Bn()||!i&&n<y.set.time+(Pe?0:.9))return;Yn(rx(e,qa))}else if(y.ph==="slide"){if(Jh||(Jh=Pa(y).t+1+NS()),n<Jh)return;let t=Pa(y),e=fi().map(f=>f.pid),i=y.pl.map(f=>{let d=f.id===Ge||e.includes(f.id)&&Be.age(f.id)<14e3;return{...f,b:f.b===1?1:d?0:2}});t.events.forEach(f=>{f.k==="fall"&&!f.b.ball&&f.by>=0&&dn(f.by)!==dn(f.b.o)&&i[f.by].k++});let s=y.P.map((f,d)=>[f[0],be(t.B[d].x),be(t.B[d].z),t.B[d].on?1:0]),r=()=>[...new Set(s.filter(f=>f[3]).map(f=>dn(f[0])))],o=y.R,a=r(),c=y.K.map(f=>[...f]),l=Ke()?[...y.F]:[],h=(y.Q||[]).map(f=>[...f]);for(let[f,d]of y.U||[])d===_0&&c.push([y.P[f][1],y.P[f][2],Vt.bumperLasts]),d===Mi&&!l.includes(f)&&l.push(f),d===v0&&h.push([y.P[f][1],y.P[f][2],Vt.slickLasts]);let u={H:t.H,I:t.I,K:c,F:l.filter(f=>s[f][3]),U:[],Q:h,L:t.B.filter(f=>!f.ball&&f.ring&&f.on).map(f=>f.i),Z:y.Z&&y.Z[2]===0?null:y.Z,rp:t.events.some(f=>f.k==="fall"&&!f.b.ball)?1:0};if(Ke())return a.length>1?ax(s,i,u):Wd(s,o,i,a,u);if(a.length>1&&(o=Eo(y.R),[s,u.L]=ex(s,o,u.L),a=r(),a.length<2&&(u.rp=0)),a.length>1){let f=nx(u,s,o);return Yn({ph:"aim",T:y.T+1,P:s,R:o,pl:i,A:[],S:[],next:Eo(o),...u,...f,rp:0})}Wd(s,o,i,a,u)}else y.ph==="round"&&n>(y.rp?8.6:3.8)&&Yn(jg(y.rd+1))}}function tx(n,t,e){let i=n[t];if(e!==bi)return AS(n,t,e),[t,e];let s=ep(t,i);return n[t]=0,[t,e,s]}function ep(n,t){let e=y.P[n][1]+t[0]/Vt.launch*6,i=y.P[n][2]+t[1]/Vt.launch*6,s=-1,r=1e9;return y.P.forEach((o,a)=>{if(!o[3]||dn(o[0])===dn(y.P[n][0]))return;let c=Math.hypot(o[1]-e,o[2]-i);c<r&&(r=c,s=a)}),s}function ex(n,t,e=[]){let i=We[y.set.map];return e=[...e],n=n.map((s,r)=>{if(!s[3]||Dn(i,t,s[1],s[2]))return s;if(!e.includes(r))return[s[0],s[1],s[2],0];e=e.filter(c=>c!==r);let[,o,a]=s;for(let c=0;c<40&&!Dn(i,t*.93,o,a);c++)o*=.96,a*=.96;return[s[0],be(o),be(a),1]}),[n,e]}function AS(n,t,e){let i=e===Vf?Vt.speedBoost:e===Mi?Vt.stoneSpeed:1;n[t]=[be(n[t][0]*i),be(n[t][1]*i)]}function np(n,t=Ke()?1:0){if(!y.set.seal)return null;let e=We[y.set.map];for(let i=0;i<40;i++){let s=Math.random()*6.283,r=Math.sqrt(Math.random())*n*.66,o=be(Math.cos(s)*r),a=be(Math.sin(s)*r);if(Dn({...e,hole:e.hole&&e.hole+.9},n*.85,o,a)&&!e.rocks.some(c=>Math.hypot(c[0]*y.R0-o,c[1]*y.R0-a)<c[2]+1))return[o,a,t]}return null}function nx(n,t,e){let i=We[y.set.map],s=n.K.map(c=>[c[0],c[1],c[2]-1]).filter(c=>c[2]>0&&Dn(i,e*.95,c[0],c[1])),o=n.I.filter(c=>Dn(i,e*.95,c[1],c[2]));for(let c=0;c<2;c++)o=Kg(o,t,s,Eo(e));let a=n.Z&&Dn(i,e*.9,n.Z[0],n.Z[1])?n.Z:null;return!a&&Math.random()<(Ke()?.6:.75)&&(a=np(e)),{K:s,I:o,Z:a,Q:(n.Q||[]).map(c=>[c[0],c[1],c[2]-1]).filter(c=>c[2]>0),w:y.wt===1?Jg():null}}var qa=null;function CS(){let n={},t={};return y.pl.forEach((e,i)=>{if(!e.b)return;let s=y.P.map((h,u)=>u).filter(h=>y.P[h][0]===i&&y.P[h][3]);if(s.length){y.H[i]>=0&&Math.random()<.5&&(n[i]=sl(s)+1);return}let r=y.P.filter(h=>h[3]),o=r[Math.random()*r.length|0];if(!o)return;let[a,c]=es(i),l=Math.hypot(o[1]-a,o[2]-c)||1;t[i]=[be((o[1]-a)/l*9),be((o[2]-c)/l*9)]}),{k:Bn(),a:{...nl},u:n,s:t}}function ix(n){let t=fi(),e={},i=!0;return y.pl.forEach((s,r)=>{if(s.b)return;if(s.id===Ge){e[r]={a:Me,u:Ie},ge||(i=!1);return}let o=t.find(a=>a.pid===s.id);if(!o){n||(i=!1);return}o.aim?.k===Bn()&&(e[r]={a:o.aim.a||{},u:o.aim.u}),(o.aim?.k!==Bn()||!o.aim.l)&&(i=!1)}),{acts:e,all:i}}var sx=[Mi,Ra,Zs];function rx(n,t){let e=[],i=[...y.H],s=[],r=y.P.map((o,a)=>o[3]?rl(y.pl[o[0]].b?t.a?.[a]:n[o[0]]?.a?.[a]):0);return y.pl.forEach((o,a)=>{if(!Ci(a)){let l=o.b?t.s?.[a]:n[a]?.a?.s;if(!l||(l=rl(l),!l[0]&&!l[1]))return;let[h,u]=es(a);e.push([a,be(h),be(u),l[0],l[1]]);return}let c=((o.b?t.u?.[a]:n[a]?.u)|0)-1;i[a]<0||y.P[c]?.[0]!==a||!y.P[c][3]||!r[c][0]&&!r[c][1]&&!sx.includes(i[a])||(s.push(tx(r,c,i[a])),i[a]=-1)}),{ph:"slide",S:e,A:r,H:i,U:s}}function RS(n){let t=y.act,e=y.pl[t],i=!Ci(t),s=null,r=!1,o=!1;if(e.b){if(n<1.1)return;if(r=!0,i){let c=y.P.filter(d=>d[3]),[l,h]=es(t),u=c[Math.random()*c.length|0],f=Math.hypot(u[1]-l,u[2]-h)||1;s={s:[(u[1]-l)/f*9,(u[2]-h)/f*9]}}else{let c=y.P.map((h,u)=>u).filter(h=>y.P[h][0]===t&&y.P[h][3]),l=c[Math.random()*c.length|0];s={[l]:Yf(y,l,22,!0)},o=Math.random()<.7}}else if(e.id===Ge)s=Me,r=ge,o=Ie;else{let c=fi().find(l=>l.pid===e.id);c?.aim?.k===Bn()?(s=c.aim.a,r=!!c.aim.l,o=!!c.aim.u):!c&&n>8&&(r=!0)}if(!r&&n<y.set.time+(Pe?0:2.5))return;let a=ox(t,s,o);if(a)return Yn(a);ax(y.P,y.pl,{H:y.H,I:y.I,K:y.K,F:y.F,Q:y.Q,L:y.L,Z:y.Z,U:[]})}function ox(n,t,e){let i=!Ci(n),s=y.pl[n],r=i?-1:y.P.findIndex((f,d)=>f[0]===n&&f[3]&&t?.[d]),o=rl(i?t?.s:t?.[r]);if(!o[0]&&!o[1])return null;let[a,c]=es(n),l=y.P.map((f,d)=>d===r?o:0),h=[...y.H],u=[];if(e&&!i&&h[n]>=0){let f=[...l],d=tx(f,r,h[n]);(!s.b||Pa({...y,A:f,S:[],U:[d]}).B[r].on)&&(l[r]=f[r],u.push(d),h[n]=-1)}return{ph:"slide",S:i?[[n,be(a),be(c),o[0],o[1]]]:[],A:l,H:h,U:u}}function ax(n,t,e){let i=t.length,s=(y.act+1)%i,r=s===y.first,o=y.R,a={},c=e.F.filter(u=>y.P[u][0]!==s);if(r){o=Eo(y.R),[n,e.L]=ex(n,o,e.L);let u=[...new Set(n.filter(f=>f[3]).map(f=>dn(f[0])))];if(u.length<2)return Wd(n,o,t,u,{...e,rp:0});a=nx(e,n,o)}let l="Z"in a?a.Z:e.Z||(Math.random()<.25?np(o,2):null),h=l&&l[2]>0?[l[0],l[1],l[2]-1]:l;Yn({ph:"aim",T:y.T+1,act:s,P:n,R:o,pl:t,A:[],S:[],next:Eo(o),...e,F:c,...a,Z:h,rp:0})}function Wd(n,t,e,i,s){let r=n.find(c=>c[3])?.[0]??-1;e=e.map((c,l)=>({...c,s:c.s+(r>=0&&dn(l)===dn(r)?1:0)}));let o=r>=0&&e[r].s>=y.set.win,a={...y.tw};o&&e.forEach((c,l)=>{dn(l)===dn(r)&&(c.w=a[c.id]=(a[c.id]||0)+1)}),Yn({ph:o?"over":"round",P:n,R:t,pl:e,W:r,tw:a,A:[],S:[],...s,F:[],U:[]})}var es=n=>{let t=uu(n,y.pl.length),e=y.R+1.15;return[Math.cos(t)*e,Math.sin(t)*e]},te=[],er=[],ol=[],eu=[],nr=[],ip="",al=[];function sp(){oe=null,te.forEach(n=>n.dispose()),er.forEach(n=>ee.remove(n)),ol.forEach(io),eu.forEach(pd),eu=[],Ha([]),Vh([]),Bh([]),og(),rn=null,Co.forEach(n=>n.s.parent?.remove(n.s)),Co=[],nr=[],te=[],er=[],ol=[],ip="",ts.forEach(n=>{n.visible=!1,n.spot&&(n.spot.visible=!1)}),Ei&&(Ei.visible=!1),bs&&(bs.visible=!1),Ss=[],ws=0,hi&&(hi.visible=!1),fo(0)}var IS=new Gi(.56,.66,40).rotateX(-Math.PI/2),PS=Ln.map(n=>new tn({color:n,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1})),LS=mh.map(n=>new tn({color:n.c,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}));function DS(){sp(),ip=y.id+y.rd;let n=y.pl.length;y.P.forEach(e=>{let i=new vo(e[0],{h:y.pl[e[0]].h,p:y.pl[e[0]].p});i.x=e[1],i.z=e[2],eu.push(dd()),i.yaw=Math.atan2(-e[1],-e[2]),i.dead=!e[3],i.dead&&(i.floating=!0,i.y=-.86),te.push(i);let s=xs(Qi(IS,y.set.team?LS[e[0]%2]:PS[e[0]],{order:2}));s.position.y=.02,s.visible=!1,ol.push(s)});let t=Le();yt.az=uu(Math.max(0,t),n)}function US(n,t){let e=Math.hypot(n.x,n.z)||1,i=We[y.set.map].hole,s=i&&e<i+.4,r=s?Math.max(.1,i-.75):kh(n.x,n.z)+.8,o=r-e;if(s?o>=0:o<=0)return;let a=Math.sign(o)*Math.min(Math.abs(o),t*(n.y<.1?9:2.6));n.x+=n.x/e*a,n.z+=n.z/e*a}function rp(n,t,e){let i=te[n];!i||i.dead||(i.dead=!0,i.bigTo=1,i.ringOn=!1,nr.push({k:i,vx:t,vz:e,vy:2.9,t:0,wet:!1}))}function Ao(n){Kd=sn(),Jh=0,Za=0,TS();let t=y.set;if(y.ph==="lobby"){n?.ph!=="lobby"&&(sp(),V("ban").hidden=!0),V("fit").hidden&&(yt.mode="lobby"),Zh(!1),(n?.set?.map!==t.map||n?.ph!=="lobby")&&Ga(t.map,6.6,6.6),Qd(!0),iu("lobby"),$S();return}if(Qd(!1),Zh(!1,!0),iu("hud"),V("ban").hidden=!0,ip!==y.id+y.rd&&(oe=null,Ga(t.map,y.R0,y.R),DS()),y.ph==="aim"){if(oe=null,(n?.host===y.host||!n)&&(nl={}),Me={},ge=!1,Ie=0,$n=!1,yt.mode="aim",er.forEach(e=>ee.remove(e)),er=[],rn=null,Ha(y.I),Vh(y.K),Bh(y.Q),gd(y.Z),zh(y.wt,y.w),Fg(),te.forEach((e,i)=>{e.effect((y.F||[]).includes(i)?"stone":""),e.bigTo=1,e.ringOn=(y.L||[]).includes(i),e.scared=0}),n&&n.R!==y.R&&n.id===y.id&&n.rd===y.rd&&(Ga(t.map,y.R0,y.R,!0),pe.crack(),yt.shake=.25),y.P.forEach((e,i)=>{if(e[3]){let s=te[i];s.dead&&(nr=nr.filter(r=>r.k!==s),Object.assign(s,{dead:!1,floating:!1,spin:0})),s.x=e[1],s.z=e[2],s.y=0}else rp(i,0,0)}),fo(y.next<y.R?y.next:y.T===1?Eo(y.R):0),nl={},Ke()&&y.act===Le()){pe.turn();try{navigator.vibrate?.(40)}catch{}}Pe||Be.publish({aim:{k:Bn(),a:{},l:!1}}),y.T===1&&y.rd===1&&(Qa=999,hp=sn()),y.T===1&&Xd("Round "+y.rd,"First to "+t.win,1.5)}if(y.ph==="slide"){Ka=y,oe=Kr(y),tr=0,yt.mode="slide",fo(0),Ha(y.I),Vh(y.K),Bh(y.Q),zh(y.wt,y.w),Fg(),te.forEach((e,i)=>{e.effect((y.F||[]).includes(i)?"stone":""),e.bigTo=1}),yo.clear(),al=y.P.map(e=>[e[1],e[2]]);for(let[e,i,s]of y.U||[]){i===Zs&&(te[e].bigTo=1.75),i===Ra&&(te[e].ringOn=!0),te[e]?.effect(i===Ca?"ghost":i===Mi?"stone":"");let r=y.pl[y.P[e][0]];ja(i===bi&&y.P[s]?`${r.n} swapped with ${y.pl[y.P[s][0]].n}`:`${r.n} used ${Xe[i].name}`),pe.power()}Ss=oe.B.filter(e=>!e.ball&&e.on&&Math.hypot(e.x-y.P[e.i][1],e.z-y.P[e.i][2])>.01).map((e,i)=>({k:te[e.i],c:new bt(Ln[e.o]),x0:y.P[e.i][1],z0:y.P[e.i][2],x1:e.x,z1:e.z,up:i%2?1.5:2.3})),ws=Ss.length?ll:0,Ss.forEach(e=>eg(e.x0,e.z0,ll+.25)),ws&&pe.swap(),er.forEach(e=>ee.remove(e)),er=oe.B.filter(e=>e.ball).map(e=>{let i=Dd();return i.position.set(e.x,.36,e.z),i.b=e,ee.add(i),i}),pe.go()}if(y.ph==="round"||y.ph==="over"){if(oe=null,Ha([]),gd(null),y.rp&&Ka?.id===y.id&&Ka.rd===y.rd&&OS()){Bg(),Es(),V("turn").textContent="Instant replay",V("turn").style.color="#fff";return}lx()}Bg(),Es(),cx()}var ll=1.15,Ss=[],ws=0,NS=()=>(y.U||[]).some(n=>n[1]===bi&&n[2]>=0)?ll:0;function FS(n,t){ws-=t;let e=ll-ws,i=Math.min(1,Math.max(0,(e-.22)/(ll-.3))),s=i*i*(3-2*i),r=Math.sin(i*Math.PI);te.forEach(o=>{if(o.dead)return;let a=Ss.find(f=>f.k===o);if(!a){o.pose(n,t);return}let c=a.x1-a.x0,l=a.z1-a.z0,h=Math.hypot(c,l)||1,u=r*Math.min(1.1,.35+h*.12);if(o.x=a.x0+c*s-l/h*u,o.z=a.z0+l*s+c/h*u,o.y=r*a.up,a.yaw??=o.yaw,o.yaw=a.yaw+(e<.22?e*e*40:1.94+s*12.566),e<.22&&(o.sv-=t*40),o.pose(n,t),i>0&&i<1)for(let f=0;f<2;f++)Math.random()<t*55&&ng(o.x,o.y+.6,o.z,a.c)}),ws<=0&&(Ss.forEach(o=>{o.k.x=o.x1,o.k.z=o.z1,o.k.y=0,o.k.bonk(6),o.k.dizzy=.9,ci(o.x1,o.z1,0,0,22,1.7)}),pe.thud(7),yt.shake=Math.max(yt.shake,.1),Ss=[],al=oe.B.map(o=>[o.x,o.z]))}function OS(){let n=Kr(Ka),t=null,e=0;for(;!n.done;)for(jr(n);e<n.events.length;e++){let i=n.events[e];i.k==="fall"&&!i.b.ball&&(t={t:n.t,x:i.b.x,z:i.b.z})}if(!t)return!1;for(Ss=[],ws=0,rn={end:t.t+.55,hit:t.t},oe=Kr(Ka);oe.t<t.t-1&&!oe.done;)jr(oe);return oe.events.length=0,tr=0,nr=[],te.forEach((i,s)=>{let r=oe.B[s];r.on&&Object.assign(i,{dead:!1,floating:!1,y:0,spin:0,x:r.x,z:r.z,cheer:0})}),al=oe.B.map(i=>[i.x,i.z]),yt.mode="replay",yt.focus=[t.x*.92,t.z*.92],yt.az=Math.atan2(t.z,t.x)+.75,fo(0),pe.rewind(),!0}function BS(){rn=null,oe=null,yt.mode="slide",yt.az=uu(Math.max(0,Le()),y.pl.length),V("turn").textContent="",lx()}function lx(){{let n=y.set;te.forEach((s,r)=>{s.effect(""),s.bigTo=1,s.scared=0,s.cheer=y.P[r][3]&&y.W>=0&&dn(y.P[r][0])===dn(y.W)?1:0}),y.P.forEach((s,r)=>s[3]||rp(r,0,0)),fo(0);let t=y.pl[y.W],e=t&&(n.team?mh[y.W%2].n:t.n),i=[...y.pl].sort((s,r)=>r.k-s.k)[0];y.ph==="over"?(md(0,0,160),zS(),Xd(e+" wins!",i.k?`Most knockouts: ${i.n}, ${i.k}`:"",0,!0),pe.win()):(t&&md(0,0,50),Xd(t?e+" takes it":"Everybody\u2019s wet",t?`${t.s} of ${n.win}`:"No point this round",3.6))}}function zS(){let n=Le();if(n<0||dn(n)!==dn(y.W))return;let t=Vg()+1;xe(localStorage,"lf-wins",t);let e=[...gh,...xh].filter(i=>i[2]===t);e.length&&setTimeout(()=>ja("Unlocked: "+e.map(i=>i[1]).join(", ")),1500)}var Ng;function Xd(n,t,e,i){V("banH").textContent=n,V("banP").textContent=t,V("banB").hidden=!i,V("ban").hidden=!1,clearTimeout(Ng),e&&(Ng=setTimeout(()=>V("ban").hidden=!0,e*1e3))}function ja(n){let t=document.createElement("div");for(t.textContent=n,V("feed").append(t),setTimeout(()=>t.remove(),3600);V("feed").children.length>3;)V("feed").firstChild.remove()}var bo={};try{bo=JSON.parse(xe(localStorage,"lf-riv")||"{}")}catch{}function kS(n,t){if(Pe||n.b||t.b)return;let e=n.n+">"+t.n;bo[e]=(bo[e]||0)+1,xe(localStorage,"lf-riv",JSON.stringify(bo))}function VS(){let n=y.pl.filter(e=>!e.b).map(e=>e.n),t=[];return n.forEach((e,i)=>n.slice(i+1).forEach(s=>{let r=bo[e+">"+s]||0,o=bo[s+">"+e]||0;r+o&&t.push([r+o,r===o?`${e} and ${s} are tied on dunks, ${r} each`:r>o?`${e} leads ${s} on dunks, ${r} to ${o}`:`${s} leads ${e} on dunks, ${o} to ${r}`])})),t.sort((e,i)=>i[0]-e[0]).slice(0,3).map(e=>e[1])}var Co=[],Bd=[],zd={};function qd(n){if(Bd[n])return Bd[n];let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=new si(t),s=new Image;return i.colorSpace=ke,e.fillStyle="#0b2b3c",e.beginPath(),e.arc(64,64,58,0,7),e.fill(),e.lineWidth=7,e.strokeStyle="#fff",e.stroke(),s.onload=()=>{e.drawImage(s,28,28,72,72),i.needsUpdate=!0},s.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="${Xe[n].color}">${Xe[n].icon}</svg>`),Bd[n]=new us({map:i,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})}function GS(n,t,e){let i=te[n];if(!i)return;let s=new ki(qd(t));s.renderOrder=9,s.visible=!1,ee.add(s),Co.push({s,k:i,t:-e})}function nu(n,t){if(n<0||!Hf[t])return;let e=y?.ph==="lobby",i=e?[qe[n]]:te.filter((o,a)=>y?.P[a]?.[0]===n),s=i.filter(o=>o&&!o.dead),r=e?0:Math.atan2(Math.cos(yt.az),Math.sin(yt.az));i[0]&&((s.length?s:i).forEach(o=>o.emote(t,r)),pe.dance(t))}function HS(){if(!(!y||Pe))for(let n of fi()){let t=n.em;if(!t||zd[n.pid]===t.n)continue;let e=!(n.pid in zd);zd[n.pid]=t.n,!(e&&Math.abs(Date.now()-t.n)>5e3)&&nu(y.pl.findIndex(i=>i.id===n.pid),t.i|0)}}V("tray").append(...Hf.map((n,t)=>{let e=document.createElement("button"),i=document.createElement("img"),s=document.createElement("span");return i.src=`tex/dance${t}.webp?v=19`,i.alt="",s.textContent=n,e.append(i,s),e.onclick=()=>{V("tray").hidden=!0,nu(Le(),t),Ug={n:Date.now(),i:t},Pe||Be.publish({em:Ug})},e}));for(let n of["emo","emoL"]){let t=document.createElement("img");t.src="tex/dance0.webp?v=19",t.alt="",V(n).append(t),V(n).onclick=()=>{sr(),V("tray").hidden=!V("tray").hidden}}addEventListener("pointerdown",n=>{!V("tray").hidden&&!n.target.closest("#tray,#emo,#emoL")&&(V("tray").hidden=!0)});function Fg(){let n=V("wind");if(n.hidden=!y.wt,!!y.wt)if(y.w){let t=yt.az,e=[-Math.cos(t),-Math.sin(t)],i=[-e[1],e[0]],s=Math.atan2(y.w[0]*i[0]+y.w[1]*i[1],y.w[0]*e[0]+y.w[1]*e[1]);n.innerHTML='<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2l6 8h-4v12h-4V10H6z"/></svg><span>Wind</span>',n.firstChild.style.transform=`rotate(${s}rad)`}else n.textContent="Blizzard"}var js=0,Og=-1,Yd=(n,t)=>{let e=V("slot");if(e.innerHTML=`<svg viewBox="0 0 24 24" fill="${Xe[n].color}">${Xe[n].icon}</svg>`,t){let i=document.createElement("b");i.textContent=Xe[n].name,e.append(i)}};function cx(){if(js)return;let n=y&&y.ph!=="lobby"&&y.ph!=="over"?y.H?.[Le()]??-1:-1,t=V("slot");t.className="",t.hidden=n<0,n>=0&&Yd(n)}function WS(n){let t=V("slot"),e=jd(),i=0;clearInterval(js),clearTimeout(js),Og=n,t.hidden=!1,t.className="spin",js=setInterval(()=>{if(++i<10){Yd(e.length?e[i%e.length]:n),pe.tick();return}clearInterval(js),Yd(Og,1),t.className="won",pe.pick();try{navigator.vibrate?.(25)}catch{}js=setTimeout(()=>{js=0,cx()},1900)},80)}function XS(n){if(n.k==="hit"?(te[n.a]?.bonk(n.f),te[n.b]?.bonk(n.f),n.f>3&&Math.random()<.7&&pe.squeak(n.f)):n.a>=0&&te[n.a]?.bonk(n.f),n.k==="seal"&&(rg(),pe.seal(),yt.shake=.3),n.k==="save"){ci(n.b.x,n.b.z,0,0,20,1.6);let t=te[n.b.i];t&&(t.ringOn=!1,t.bonk(5)),pe.boing(),rn||ja("Saved by the life ring!")}if(n.k==="hit"&&n.f>.5&&(ci(n.x,n.z,0,0,Math.min(14,n.f*2|0),Math.min(1.8,n.f/4)),pe.thud(n.f),yt.shake=Math.max(yt.shake,Math.min(.16,n.f*.016))),n.k==="boing"&&(hg(n.x,n.z),ci(n.x,n.z,0,0,6),pe.boing(),yt.shake=Math.max(yt.shake,.06)),n.k==="pick"&&(Q0(n.x,n.z),pe.box(),rn||(n.o===Le()&&WS(n.p),GS(n.i,n.p,n.o===Le()?.8:.45),n.o!==Le()&&ja(`${y.pl[n.o].n} got ${Xe[n.p].name}`))),n.k==="rock"&&(ci(n.x,n.z,0,0,8),pe.thud(n.f*.8)),n.k==="fall"&&!n.b.ball){if(rp(n.b.i,n.b.vx,n.b.vz),pe.fall(),rn)return;let t=y.pl[n.b.o],e=y.pl[n.by],i=e&&dn(n.by)!==dn(n.b.o);i&&(kS(e,t),e.b&&Math.random()<.5&&setTimeout(()=>y&&nu(n.by,sl([0,2])),500)),t.b&&Math.random()<.35&&setTimeout(()=>y&&nu(n.b.o,1),900),ja(i?`${e.n} dunked ${t.n}`:`${t.n} slipped off`)}}var ts=[],hx=(()=>{let n=new bn;return n.moveTo(-.1,.62),n.lineTo(-.15,1),n.lineTo(-.36,1),n.lineTo(0,1.5),n.lineTo(.36,1),n.lineTo(.15,1),n.lineTo(.1,.62),new Hi(n).rotateX(Math.PI/2)})(),hi;function qS(n){for(;ts.length<=n;){let t=new Zt(hx.clone(),new tn({color:"#fff",side:nn,transparent:!0,opacity:.93,depthWrite:!1,toneMapped:!1}));t.renderOrder=4,t.position.y=.03,ee.add(t),ts.push(t)}return ts[n]}var YS=new Gi(Vt.penguinR-.07,Vt.penguinR+.03,40).rotateX(-Math.PI/2),yo=new Map;function op(n,t,e){let i=[Bn(),n,e,t].join();if(yo.has(i))return yo.get(i);yo.size>40&&yo.clear();let s=e===Vf?Vt.speedBoost:e===Mi?Vt.stoneSpeed:1,r=Kr({...y,P:y.P.map((c,l)=>[c[0],c[1],c[2],l===n?1:0]),A:y.P.map((c,l)=>l===n?[t[0]*s,t[1]*s]:0),S:[],K:[],I:[],L:[],Z:null,U:e===Zs||e===Mi?[[n,e]]:[]});for(r.rocks=[];!r.done;)jr(r);let o=r.B[n],a={x:o.x,z:o.z,off:!o.on};return yo.set(i,a),a}function kd(n,t,e,i,s,r=-1,o=-1){let a=qS(n),c=Math.hypot(i[0],i[1]);if(a.visible=c>.6,a.spot||=(()=>{let g=new Zt(YS,new tn({transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}));return g.renderOrder=4,g.position.y=.034,ee.add(g),g})(),a.spot.visible=a.visible&&r>=0,!a.visible)return;let l=o===bi?y.P[ep(r,i)]:null,h=l?{x:l[1],z:l[2],swap:!0}:r>=0?op(r,i,o):{x:t+i[0]*c/(1.4*Jr(y.set)),z:e+i[1]*c/(1.4*Jr(y.set))},u=Math.max(.75,Math.hypot(h.x-t,h.z-e)),f=a.geometry.attributes.position,d=hx.attributes.position;for(let g=0;g<f.count;g++){let x=d.getZ(g);f.setZ(g,u<1.5?x*u/1.5:x>=.99?x-1.5+u:x)}f.needsUpdate=!0,a.geometry.boundingSphere=null,a.frustumCulled=!1,a.position.set(t,.035,e),a.rotation.y=Math.atan2(h.x-t,h.z-e),a.material.color.set(s),a.spot.position.x=h.x,a.spot.position.z=h.z,a.spot.material.color.set(h.swap?"#c9a5ff":h.off&&sn()%.5<.25?"#ffffff":s),a.spot.scale.setScalar(h.swap?1.5+.15*Math.sin(sn()*7):h.off?1.25:1),h.swap&&(a.material.color.set("#c9a5ff"),$a=h),a.off=h.off}var Zd=n=>Ie-1===n?y.H?.[Le()]??-1:-1,Ei=null,bs=null,$a=null,yn=null,Ro=V("view");Ro.addEventListener("click",n=>{if(!qe.length)return;sr();let t=Lg(n.clientX,n.clientY,qe);t?.k?pe.dance(t.m):t&&pe.thud(4)});Ro.addEventListener("pointerdown",n=>{if(sr(),y?.ph!=="aim"||ge||!il(Le()))return;let t=Td(n.clientX,n.clientY);if(!t)return;let e=Le(),i=null,s=2.2;Ci(e)?y.P.forEach((r,o)=>{if(r[0]!==e||!r[3])return;let a=Math.hypot(r[1]-t[0],r[2]-t[1]);a<s&&(s=a,i=o)}):Math.hypot(es(e)[0]-t[0],es(e)[1]-t[1])<3&&(i="s"),i!==null&&(i!=="s"&&($n||Ie)&&ap(i),yn={i,id:n.pointerId,x:n.clientX,y:n.clientY,moved:!1},Ro.setPointerCapture(n.pointerId),n.preventDefault())});Ro.addEventListener("pointermove",n=>{if(!yn||n.pointerId!==yn.id||y?.ph!=="aim")return;if(!yn.moved){if(Math.hypot(n.clientX-yn.x,n.clientY-yn.y)<9)return;yn.moved=!0,Ke()&&(Me={})}let t=Td(n.clientX,n.clientY);if(!t)return;let e=yn.i==="s",[i,s]=e?es(Le()):[y.P[yn.i][1],y.P[yn.i][2]],r=t[0]-i,o=t[1]-s,a=Math.hypot(r,o),c=Math.min(Vt.launch,Math.sqrt(2*Jr(y.set)*(e?.7:1)*a*1.25));Me[yn.i]=a<.6?[0,0]:[be(r/a*c),be(o/a*c)],Es()});var ux=n=>{yn&&n.pointerId===yn.id&&(yn=null,hl(),Es())};Ro.addEventListener("pointerup",ux);Ro.addEventListener("pointercancel",ux);function fx(){let n=y.H?.[Le()];te.forEach((t,e)=>{let i=Ie-1===e;t.effect(i&&n===Ca?"ghost":i&&n===Mi||(y.F||[]).includes(e)?"stone":""),t.bigTo=i&&n===Zs?1.75:1})}function ap(n){Ie!==n+1&&($n=!1,Ie=n+1,fx(),pe.power(),te[n]?.bonk(3),hl(),Es())}function hl(){!Pe&&y?.ph==="aim"&&Be.publish({aim:{k:Bn(),a:Me,l:ge,u:Ie}})}function ZS(){let n=V("bPow"),t=Le(),e=y?.H?.[t]??-1,i=y?.ph==="aim"&&t>=0&&e>=0&&il(t)&&!ge&&Ci(t);if(n.hidden=!i,!i)return;let s=Ci(t)>1;n.innerHTML=`<svg viewBox="0 0 24 24" fill="${Xe[e].color}">${Xe[e].icon}</svg>`;let r=document.createElement("span"),o=document.createElement("small");r.textContent=$n?"Who gets "+Xe[e].name+"?":(Ie?"Using ":"Use ")+Xe[e].name,o.textContent=$n?"Tap one of your penguins":Ie?s?"Tap another penguin to switch, or here to cancel":"Tap to cancel":Xe[e].blurb,r.append(o),n.append(r),n.setAttribute("aria-pressed",!!Ie||$n)}V("bPow").onclick=()=>{if(pe.tick(),Ie||$n)Ie=0,$n=!1;else{let n=Le(),t=y.P.map((e,i)=>i).filter(e=>y.P[e][0]===n&&y.P[e][3]);if(t.length===1)return ap(t[0]);$n=!0}fx(),hl(),Es()};V("bLock").onclick=()=>{y?.ph!=="aim"||Ke()&&ge||(ge=!ge,yn=null,$n=!1,hl(),pe.tick(),Es(),ge&&(Io()?tp():$g()))};function Es(){if(!y)return;ZS();let n=Le(),t=y.ph==="aim",e=V("bLock"),i=Ke(),s=il(n),r=Object.values(Me).some(o=>o[0]||o[1]);e.hidden=!t||!s||i&&ge,e.classList.toggle("quiet",i&&!r),e.textContent=i?r?"Launch":"Skip my turn":ge?"Change my aim":"Lock in",V("turn").textContent=t&&i?s?"Your turn":y.pl[y.act].n+"\u2019s turn":"",V("turn").style.color=t&&i?`color-mix(in srgb, ${Ln[y.act]} 45%, white)`:"",e.style.background=ge?"rgba(6,28,40,.8)":"",e.style.color=ge?"#fff":"",V("hint").textContent=t?s&&!ge&&$n?"":s&&!ge&&Ie&&!sx.includes(y.H?.[n])&&!Object.values(Me[Ie-1]||[0]).some(Boolean)?"Now aim the glowing penguin.":s&&!ge&&Ie&&y.H?.[n]===bi&&Object.values(Me[Ie-1]||[0]).some(Boolean)?`You\u2019ll trade places with ${y.pl[y.P[ep(Ie-1,Me[Ie-1])]?.[0]]?.n||"nobody"}.`:s&&!ge&&r&&Object.keys(Me).some(o=>o!=="s"&&(Me[o][0]||Me[o][1])&&Zd(+o)!==bi&&op(+o,Me[o],Zd(+o)).off)?"Flashing ring: that one slides off the edge!":n<0?"Watching. You\u2019ll be in the next match.":i&&!s?"":i&&ge?"Away you go\u2026":i&&Ci(n)&&!r?"Drag from a penguin to where it should land":ge?"Locked in. Waiting for the others.":Ci(n)?r?y.rd===1&&y.T<=y.pl.length?"The dashed ring breaks next.":"":"Drag from a penguin to where it should land":"You\u2019re out. Drag your snowball to throw it!":""}function Bg(){V("chips").replaceChildren(...y.pl.map((t,e)=>{let i=document.createElement("div");i.className=(t.id===Ge?"me ":"")+(y.ph==="aim"&&Ke()&&y.act===e?"up ":"")+(y.P.length&&!Ci(e)?"out":"");let s=document.createElement("i");s.className="d",s.style.background=Ln[e];let r=document.createElement("b");r.textContent=t.s;let o=document.createElement("span");o.textContent=t.n,i.append(s,o,r);let a=y.H?.[e]??-1;if(a>=0&&y.ph!=="over"&&t.id!==Ge){let c=document.createElement("em");c.innerHTML=`<svg viewBox="0 0 24 24" fill="${Xe[a].color}">${Xe[a].icon}</svg>`,c.title=Xe[a].name,i.append(c)}return i}))}function iu(n){n!=="lobby"&&cp(!1),n==="hud"&&!V("fit").hidden&&lp(!1),V("hud").hidden!==(n!=="hud")&&(V("tray").hidden=!0),n!=="hud"&&(zh(0),V("wind").hidden=!0);for(let t of["home","lobby","hud"])V(t).hidden=t!==n;n!=="hud"&&(V("ban").hidden=!0),n==="home"&&(yt.mode="home",Qd(!0),fu(),Zh(!0))}var dx=[["size","Floe size",80,130,5,"%"],["slip","Slipperiness",0,100,5,""],["bnc","Bounce",0,100,5,""],["melt","Melt speed",0,25,1,"%"],["time","Aim time",5,40,5,"s"],["win","Rounds to win",1,7,1,""]];V("maps").append(...We.map((n,t)=>{let e=document.createElement("button");e.style.backgroundImage=`linear-gradient(transparent,rgba(3,25,38,.75)),url(tex/${n.sky}_t.jpg?v=19)`,e.append(n.name);let i=document.createElement("span");return i.textContent=n.blurb,e.append(i),e.onclick=()=>Zn({map:t}),e}));V("sl").append(...dx.map(([n,t,e,i,s,r])=>{let o=document.createElement("label");o.className="sl",o.append(t);let a=Object.assign(document.createElement("input"),{type:"range",min:e,max:i,step:s,id:"s-"+n}),c=document.createElement("output");return a.oninput=()=>{c.textContent=a.value+r},a.onchange=()=>Zn({[n]:+a.value}),o.append(a,c),o}));function Zn(n){y?.ph==="lobby"&&(xe(localStorage,"lf-set5",JSON.stringify({...y.set,...n})),lu("set",n))}var Ya=(n,t,e)=>{let i=V(n);i.setAttribute("aria-checked",!!t),i.onclick=e};V("pws").append(...Xe.map((n,t)=>{let e=document.createElement("button");e.className="tg",e.id="pw"+t,e.setAttribute("role","switch"),e.innerHTML=`<svg viewBox="0 0 24 24" fill="${n.color}">${n.icon}</svg>`;let i=document.createElement("span"),s=document.createElement("small");return i.textContent=n.name,s.textContent=n.blurb,i.append(s),e.append(i,document.createElement("u")),e}));V("wxs").append(...Gf.map((n,t)=>{let e=document.createElement("button");return e.className="seg",e.textContent=n,e.onclick=()=>Zn({wx:t}),e}));function px(){let n=Vg(),t=(e,i,s)=>V(e).replaceChildren(...i.map(([r,o,a])=>{let c=document.createElement("button"),l=a>n;if(c.className="seg",c.disabled=l,c.textContent=o,c.setAttribute("aria-pressed",ui[s]===r),l){let h=document.createElement("small");h.textContent=`${a} win${a>1?"s":""}`,c.append(h)}return c.onclick=()=>{ui={...ui,[s]:r},xe(localStorage,"lf-fit",JSON.stringify(ui)),To(),y?.ph==="lobby"&&Le()>=0&&(y.pl[Le()]={...y.pl[Le()],h:ui.h,p:ui.p}),fu(),px();let h=qe[su()];h?.bonk(4),h?.emote(1),pe.chirp(1)},c}));t("hats",gh,"h"),t("scarves",xh,"p"),V("fitN").textContent=`Matches won on this phone: ${n}`}var su=()=>y?.ph==="lobby"?Math.max(0,Le()):0;function lp(n){if(V("fit").hidden=!n,V("lobby").style.visibility=V("home").style.visibility=n?"hidden":"",!n){qe.forEach(e=>e.p.g.visible=!e.hidden),yt.mode==="dress"&&(yt.mode=y?.ph==="lobby"?"lobby":"home");return}px(),fu();let t=qe[su()];yt.focus=Xa(su(),y?.pl?.length||1,y?.ph==="lobby").slice(0,2),yt.az=Math.PI/2-.3,yt.mode="dress"}V("bFit").onclick=V("bFitH").onclick=()=>{sr(),lp(!0)};V("bFitX").onclick=()=>lp(!1);function cp(n){V("set").hidden=!n,n&&(V("set").scrollTop=0)}V("bSet").onclick=()=>cp(!0);V("bSetX").onclick=V("bSetY").onclick=()=>cp(!1);var $d=matchMedia("(prefers-reduced-motion:reduce)").matches;function mx(n){[...V("lp").children].forEach((t,e)=>{let i=qe[e];if(!i)return;let s=Pg(e,n),[r,o]=Dg(i,s);t.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,${s?-100:0}%)`})}$h.onBonk=()=>{pe.thud(8),yt.shake=Math.max(yt.shake,.1)};function $S(){V("sign").hidden=V("codeRow").hidden=Pe,V("lcode").textContent=On,V("bLink").hidden=!!0,V("ltip").hidden=!0,Pe||(Yg(On),xe(localStorage,"lf-room",On)),V("t1").setAttribute("aria-pressed",Ke()),V("t0").setAttribute("aria-pressed",!Ke());let n=y.set.pw.filter(Boolean).length;V("sum").textContent=[We[y.set.map].name,y.set.team?"teams":"",Ke()?"take turns":"all at once",y.set.wx?Gf[y.set.wx].toLowerCase():"",y.set.seal?"seal":"",`first to ${y.set.win}`,y.set.pow&&n?`${n} superpower${n>1?"s":""}`:"no superpowers"].filter(Boolean).join(", "),Ya("tPow",y.set.pow,()=>Zn({pow:y.set.pow?0:1})),V("riv").replaceChildren(...VS().map(t=>{let e=document.createElement("div");return e.textContent=t,e})),V("riv").hidden=!V("riv").children.length,Ya("tSeal",y.set.seal,()=>Zn({seal:y.set.seal?0:1})),Ya("tTeam",y.set.team,()=>Zn({team:y.set.team?0:1})),[...V("wxs").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===y.set.wx)),Ya("tGive",y.set.give,()=>Zn({give:y.set.give?0:1})),V("pws").hidden=V("tGive").hidden=!y.set.pow,Xe.forEach((t,e)=>Ya("pw"+e,y.set.pw[e],()=>Zn({pw:y.set.pw.map((i,s)=>s===e?i?0:1:i)}))),fu(),V("lp").replaceChildren(...y.pl.map((t,e)=>{let i=document.createElement("div"),s=document.createElement("span");i.style.setProperty("--c",Ln[e]),t.id===Ge&&(i.className="me"),s.textContent=t.n,i.append(s),y.set.team&&(i.style.setProperty("--t",mh[e%2].c),i.classList.add("tm"));let r=t.id===Ge?"you":t.b?"bot":"",o=t.w?t.w+(t.w>1?" wins":" win"):"";if(r||o){let a=document.createElement("small");a.textContent=[r,o].filter(Boolean).join(", "),i.append(a)}return i})),V("bAdd").hidden=y.pl.length>5,V("bLink").classList.toggle("calm",y.pl.filter(t=>!t.b).length>1),mx(y.pl.length),V("bn").textContent=y.set.bots,[...V("maps").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===y.set.map));for(let[t,,,,,e]of dx){let i=V("s-"+t);document.activeElement!==i&&(i.value=y.set[t]),i.nextSibling.textContent=i.value+e}V("bStart").disabled=y.pl.length<2,V("bStart").textContent=y.pl.length<2?"Waiting for players":"Start"}function ir(){if(V("home").hidden)return;let n=jh();V("bInvite").hidden=!n,V("rowCode").hidden=!!n;let t=xe(localStorage,"lf-room"),e=!n&&/^[A-Z]{4}$/.test(t||"");V("bBack").hidden=!e,V("bBack").textContent="Back to room "+t,V("bCreate").textContent=n||e?"New room":"Start a room",V("bCreate").classList.toggle("gold",!n&&!e),!n&&!V("rowCode").dataset.open&&(V("rowCode").hidden=!0),V("bCode").hidden=!!n||!!V("rowCode").dataset.open,n&&(V("bInvite").textContent=Ai?"Joining\u2026":"Join room "+n);for(let s of["bInvite","bBack","bCreate","bJoin"])V(s).disabled=!!Ai;let i=Be.peers().filter(s=>s.code&&hu(s.g)&&s.g.host===s.pid);V("open").replaceChildren(...i.slice(0,4).map(s=>{let r=document.createElement("button"),o=document.createElement("span");return r.append(`Join ${String(s.nick).slice(0,12)}\u2019s game`),o.textContent=s.g.pl.length+" in",r.append(o),r.onclick=()=>cl(String(s.code)),r}))}V("bBack").onclick=()=>cl(xe(localStorage,"lf-room"));V("bInvite").onclick=()=>{cl(jh()),ir()};addEventListener("hashchange",()=>{y||ir()});V("bLink").onclick=async()=>{let n=location.origin+location.pathname+"#"+On,t=V("bLink");try{if(navigator.share)return await navigator.share({title:"Pen Island",text:"Come play Pen Island",url:n});await navigator.clipboard.writeText(n),t.textContent="Link copied"}catch(e){if(e?.name==="AbortError")return;t.textContent="Copy it from the address bar"}setTimeout(()=>t.textContent="Send link",2500)};V("t1").onclick=()=>Zn({turns:1});V("t0").onclick=()=>Zn({turns:0});V("nick").onchange=()=>{xe(localStorage,"lf-nick",Jd()),To()};V("bCreate").onclick=()=>{Gg(!1)};V("bSolo").onclick=()=>Gg(!0);V("bJoin").onclick=()=>cl(V("code").value);V("code").onkeydown=n=>{n.key==="Enter"&&cl(V("code").value)};V("bCode").onclick=()=>{V("rowCode").dataset.open=1,V("rowCode").hidden=!1,V("bCode").hidden=!0,V("code").focus()};V("bAdd").onclick=()=>V("bp").click();V("bLeave").onclick=Zg;V("bQuit").onclick=()=>{As(!1),Zg()};V("bStart").onclick=()=>lu("start");V("bAgain").onclick=()=>lu("start");V("bRoom").onclick=()=>lu("room");V("bm").onclick=()=>Zn({bots:Math.max(0,y.set.bots-1)});V("bp").onclick=()=>Zn({bots:Math.min(5,y.pl.filter(n=>!n.b).length+y.set.bots<6?y.set.bots+1:y.set.bots)});var qe=[];function fu(){let n=y?.ph==="lobby";qe.forEach((t,e)=>{let i=n?y.pl[e]:e?{h:["","santa","party","bow","prop","crown"][e],p:["","stripe","dots","solid","check","stripe"][e]}:ui,s=i?i.h+i.p:"x";if(t.look0!==s&&i){let o=new vo(t.ci,{h:i.h,p:i.p});Object.assign(o,{x:t.x,y:t.y,z:t.z,fast:t.fast,act:t.act,wait:t.wait,drop:t.drop,yaw:t.yaw,blob:t.blob,ci:t.ci,seed:t.seed,look0:s}),t.dispose(),qe[e]=o}let r=qe[e];if(i&&r.hidden){let o=Xa(e,n?y.pl.length:6,n);r.x=o[0]+(o[0]<0?-6:6),r.z=o[1],r.y=0,r.act=0}r.show(!!i),r.blob.visible=!!i})}function Qd(n){n&&!qe.length&&(qe=[0,1,2,3,4,5].map(t=>{let e=new vo(t),i=y?.ph==="lobby",[s,r]=Xa(t,i?y.pl.length:6,i);return e.ci=t,e.blob=dd(),e.x=i||t<2?s+(s<0?-5-t:5+t):s,e.z=r,e.blob.position.set(e.x,.008,r),e.yaw=0,e})),n||(qe.forEach(t=>{t.dispose(),pd(t.blob)}),qe=[])}var fn,So=xe(localStorage,"lf-mute")==="1",tl,gx=[["auto","Auto"],["sharp","Sharp"],["smooth","Smooth"]],ru=xe(localStorage,"lf-gfx")||"auto",wo=xe(localStorage,"lf-fps")==="1",Qa=999;function As(n){V("menu").hidden=!n,V("bQuit").hidden=V("hud").hidden,V("tSnd").setAttribute("aria-checked",!So),V("tFps").setAttribute("aria-checked",wo),V("fps").hidden=!wo,[...V("gfx").children].forEach((t,e)=>t.setAttribute("aria-pressed",gx[e][0]===ru)),V("gfxN").textContent={auto:"Looks as good as this phone can run smoothly.",sharp:"Best picture. Older phones may stutter.",smooth:"Fastest. Fewer reflections and softer edges."}[ru]}V("gfx").append(...gx.map(([n,t])=>{let e=document.createElement("button");return e.className="x seg",e.textContent=t,e.onclick=()=>{ru=n,xe(localStorage,"lf-gfx",n),Sd(n),As(!0)},e}));V("tSnd").onclick=()=>{So=!So,xe(localStorage,"lf-mute",So?"1":"0"),As(!0)};V("tFps").onclick=()=>{wo=!wo,xe(localStorage,"lf-fps",wo?"1":"0"),As(!0)};for(let n of["bMenu","bMenuH","bMenuL"])V(n).innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',V(n).onclick=()=>{sr(),As(!0)};V("bMenuX").onclick=()=>As(!1);V("menu").onclick=n=>{n.target===V("menu")&&As(!1)};ys.onLevel=n=>xe(localStorage,"lf-lvl",n);function sr(){try{if(fn||=new(window.AudioContext||window.webkitAudioContext),fn.resume(),!tl){tl=fn.createBuffer(1,fn.sampleRate,fn.sampleRate);let n=tl.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}}catch{}}function Ks(n,t,e,i,s="bandpass",r){if(So||!fn||!tl)return;let o=fn.createBufferSource(),a=fn.createBiquadFilter(),c=fn.createGain(),l=fn.currentTime;o.buffer=tl,a.type=s,a.frequency.setValueAtTime(n,l),r&&a.frequency.exponentialRampToValueAtTime(r,l+e),a.Q.value=t,c.gain.setValueAtTime(i,l),c.gain.exponentialRampToValueAtTime(5e-4,l+e),o.connect(a).connect(c).connect(fn.destination),o.start(l,Math.random()*.4,e)}function Ce(n,t,e,i,s=0,r="sine"){if(So||!fn)return;let o=fn.createOscillator(),a=fn.createGain(),c=fn.currentTime+s;o.type=r,o.frequency.setValueAtTime(n,c),o.frequency.exponentialRampToValueAtTime(t,c+e),a.gain.setValueAtTime(i,c),a.gain.exponentialRampToValueAtTime(5e-4,c+e),o.connect(a).connect(fn.destination),o.start(c),o.stop(c+e)}var pe={dance:n=>{if(n===0)[523,659,784,659,880,784,988,1047,784,1047,1319,1568].forEach((t,e)=>{Ce(t,t,.2,.11,e*.227,"triangle"),e%2===0&&Ce(t/4,t/4.4,.16,.2,e*.227)});else if(n===1){[[392,370],[370,349],[349,330],[330,196]].forEach(([t,e],i)=>Ce(t,e,i===3?.7:.32,.1,i*.36,"sawtooth"));for(let t=0;t<7;t++)Ce(620+t%2*90,420,.15,.08,1.7+t*.17,"triangle")}else{for(let t=0;t<12;t++)Ce(t%2?330:220,t%2?495:262,.09,.09,.1+t*.11,"square");Ce(300,1900,1,.1,1.5),[784,988,1175].forEach(t=>Ce(t,t,.5,.09,2.75,"triangle"))}},squeak:n=>Ce(620+Math.random()*500,1300+n*60,.1,.12,0,"triangle"),fall:()=>Ce(1500,300,.55,.13,0,"triangle"),seal:()=>{Ce(330,210,.22,.3,.05,"sawtooth"),Ce(360,220,.25,.3,.32,"sawtooth"),Ks(900,.5,.8,.5,"lowpass",250)},box:()=>{Ks(4200,2,.18,.25),[1047,1319,1568,2093].forEach((n,t)=>Ce(n,n,.1,.08,t*.04))},rewind:()=>Ce(200,1400,.35,.1,0,"sawtooth"),power:()=>{Ce(300,1200,.28,.13,0,"sawtooth")},swap:()=>{Ce(260,1250,.5,.12,.05,"triangle"),Ce(1250,300,.5,.12,.5,"triangle"),Ks(500,1.2,1,.22,"bandpass",2600)},pick:()=>[880,1175,1568].forEach((n,t)=>Ce(n,n,.14,.1,t*.06)),boing:()=>Ce(180,520,.22,.3,0,"triangle"),thud:n=>{let t=Math.min(.5,n*.05);Ce(170,60,.14,t),Ks(900,1,.07,t*.7)},splash:()=>{Ks(1400,.6,.7,.4,"lowpass",300),Ce(300,90,.2,.12)},crack:()=>{for(let n=0;n<5;n++)setTimeout(()=>Ks(2200+Math.random()*2500,3,.09,.35),n*45+Math.random()*60);Ce(90,40,.5,.3)},go:()=>Ks(700,.7,.5,.22,"bandpass",2600),turn:()=>{Ce(660,660,.12,.12),Ce(990,990,.2,.12,.11)},tick:()=>Ce(880,700,.06,.12),win:()=>[523,659,784,1047].forEach((n,t)=>Ce(n,n,.35,.13,t*.12,"triangle"))},hp=sn();document.addEventListener("visibilitychange",()=>{hp=sn()});var el=sn(),Qh=-1,Vd=sn(),Gd=0;function xx(){requestAnimationFrame(xx);let n=sn(),t=Math.min(.25,n-el);el=n,ou(n,t)}function ou(n,t){let e=Math.min(t,.1);if(oe&&ws>0)FS(n,e);else if(oe){for(tr+=t*(rn?oe.t>rn.hit-.35?.22:.5:1);tr>=Yi&&!oe.done&&!(rn&&oe.t>=rn.end);)jr(oe),tr-=Yi;oe.events.splice(0).forEach(XS),oe.B.forEach(l=>{if(l.ball)return;let h=te[l.i];if(h.dead)return;h.x=l.x+l.vx*tr,h.z=l.z+l.vz*tr;let u=Math.hypot(l.vx,l.vz);h.scared=u>.8&&Math.hypot(l.x,l.z)>kh(l.x,l.z)*.84?1:0,h.pose(n,e*(rn?.4:1),l.vx,l.vz);let f=al[l.i];(f&&Math.hypot(l.x-f[0],l.z-f[1]))>.12&&(h.fx!=="ghost"&&W0(f[0],f[1],l.x,l.z,.5,h.fx==="stone"?.22:.11),al[l.i]=[l.x,l.z]),Math.hypot(l.vx,l.vz)>2.5&&Math.random()<t*40&&ci(l.x,l.z,-l.vx,-l.vz)}),er.forEach(l=>{l.position.set(l.b.x,l.b.on?.36:l.position.y-t*4,l.b.z),l.rotation.x+=l.b.vz*t*2.7,l.rotation.z-=l.b.vx*t*2.7,l.position.y<-1&&(l.visible=!1)}),rn&&(oe.t>=rn.end||oe.done)&&(rn.hold=(rn.hold||0)+t)>1.4&&BS()}else te.forEach((l,h)=>{if(!l.dead){if(y?.ph==="aim"&&(l.scared=y.next<y.R&&!Dn(We[y.set.map],y.next,l.x,l.z)?.3:0),y?.ph==="aim"&&Me[h]&&Math.hypot(...Me[h])>.6){let u=((Math.atan2(...Me[h])-l.yaw+Math.PI)%6.28318+6.28318)%6.28318-Math.PI;l.yaw+=u*Math.min(1,t*9)}l.pose(n,e)}});let i=rn?t*.35:t;nr=nr.filter(l=>{l.t+=i;let h=l.k;return l.vy-=11*i,h.x+=l.vx*i,h.z+=l.vz*i,h.y+=l.vy*i,US(h,i),h.spin+=i*2.2,h.y<-.5&&!l.wet&&(l.wet=!0,l.vx*=.3,l.vz*=.3,l.vy*=.35,yd(h.x,h.z),pe.splash()),h.y<-1.7?(h.floating=!0,h.spin=0,h.lie=0,h.y=-1.5,h.sv=6,yd(h.x,h.z),!1):(h.pose(n,e),!0)}),te.forEach((l,h)=>{if(!l.floating)return;let u=Math.atan2(l.z,l.x),f=Math.hypot(l.x,l.z)<1.8&&We[y.set.map].hole,d=f?.6:kh(l.x,l.z)+1.15+h%3*.28,g=Math.min(1,t*1.4),x=u+Math.sin(n*.3+h*2)*.02;l.x+=(Math.cos(x)*d-l.x)*g,l.z+=(Math.sin(x)*d-l.z)*g,l.y+=(-.87+.07*Math.sin(n*1.7+h)-l.y)*Math.min(1,t*4),l.yaw+=Wa(Math.atan2(-l.x,-l.z)+Math.sin(n*.4+h)*.5-l.yaw)*Math.min(1,t*2),l.pose(n,e)}),Co=Co.filter(l=>{if(l.t+=t,l.t<0)return!0;if(l.s.visible=!0,l.t>1.7)return ee.remove(l.s),!1;let h=Math.min(1,l.t*7)*(1+1.2*Math.max(0,.25-l.t))*Math.min(1,(1.7-l.t)*5)*(yt.mode==="aim"?1.25:.95);return l.s.scale.setScalar(Math.max(.01,h)),l.s.position.set(l.k.x,Math.max(0,l.k.y)+1.9+Math.min(1,l.t*3)*.3,l.k.z),!0});for(let l of qe.length?qe:te){let h=l.bits();h>=0&&Math.random()<t*[9,12,45][h]&&j0(h,l.x,l.y,l.z)}if(qe.length){let l=y?.ph==="lobby",h=l?y.pl.length:6;$h(n,e,qe,h,l,$d),l&&mx(h),yt.mode==="dress"&&qe.forEach((u,f)=>{f!==su()&&(u.p.g.visible=u.blob.visible=!1)})}let s=oe&&oe.B.reduce((l,h)=>h.on&&Math.hypot(h.vx,h.vz)>(l?Math.hypot(l.vx,l.vz):1)?h:l,null),r=y?.ph==="aim"&&Ke()&&y.P.findIndex((l,h)=>l[0]===y.act&&l[3]);te.forEach((l,h)=>{l.look=s&&s.i!==h?[s.x,s.z]:r>=0&&r!==!1&&y.P[h]?.[0]!==y.act&&te[r]?[te[r].x,te[r].z]:null;let u=eu[h];u.visible=!l.dead&&l.fx!=="ghost",u.position.x=l.x,u.position.z=l.z});let o=Le(),a=y?.ph==="aim",c=0;if($a=null,ol.forEach((l,h)=>{if(l.visible=!!y&&(a||!!oe)&&!te[h].dead,l.visible){l.position.x=te[h].x,l.position.z=te[h].z;let u=a&&y.P[h][0]===(Ke()?y.act:o)&&!ge,f=(u?$n?1.3+.16*Math.sin(n*9):1.06+.07*Math.sin(n*4):1)*te[h].big;l.scale.set(f,1,f)}}),a&&o>=0){let l=ge?"#ffffff":Ln[o];if(y.P.forEach((h,u)=>{h[0]===o&&h[3]&&Me[u]&&kd(c++,h[1],h[2],Me[u],l,u,Zd(u))}),!Ci(o)&&il(o)&&!(Ke()&&ge)){hi||=(ee.add(hi=Dd()),hi),hi.visible=!0;let[h,u]=es(o);hi.position.set(h,.3+.05*Math.sin(n*2),u),Me.s&&kd(c++,h,u,Me.s,l)}else hi&&(hi.visible=!1)}else hi&&(hi.visible=!1);if(a&&Ke()&&y.act!==o){let l=fi().find(h=>h.pid===y.pl[y.act].id)?.aim;if(l?.k===Bn())for(let h in l.a||{}){let u=rl(l.a[h]),f=h==="s"?es(y.act):y.P[h]?.[3]&&y.P[h][0]===y.act?[y.P[h][1],y.P[h][2]]:null;f&&kd(c++,f[0],f[1],u,Ln[y.act],h==="s"?-1:+h)}}for(;c<ts.length;c++)ts[c].visible=!1,ts[c].spot&&(ts[c].spot.visible=!1);{let l=y?.H?.[o]??-1,h=a&&Ie&&l>=0&&!ge&&te[Ie-1];Ei&&(Ei.visible=!1),h&&(Ei||=(()=>{let u=new ki;return u.renderOrder=9,ee.add(u),u})(),Ei.material=qd(l),Ei.visible=!0,Ei.scale.setScalar(1.15+.1*Math.sin(n*5)),Ei.position.set(h.x,1.75*h.big+.5+.06*Math.sin(n*3),h.z)),bs&&(bs.visible=!1),h&&$a&&(bs||=(()=>{let u=new ki(qd(bi));return u.renderOrder=9,ee.add(u),u})(),bs.visible=!0,bs.scale.copy(Ei.scale),bs.position.set($a.x,2.25,$a.z))}if(a){let l=Math.max(0,Math.ceil(y.set.time-(n-Kd)));if(l!==Qh){Qh=l;let h=V("clock");h.hidden=!1,h.textContent=l,h.className=l<=5?"low":"",h.style.setProperty("--p",l/y.set.time),l<=3&&l&&!ge&&il(o)&&pe.tick()}}else Qh!==-1&&(Qh=-1,V("clock").hidden=!0);V("set").hidden&&wd(n,t),Gd++,n-Vd>1&&(ys.fps=Gd/(n-Vd),Vd=n,Gd=0,y&&y.ph!=="lobby"&&!document.hidden&&n-hp>4&&(Qa=Math.min(Qa,ys.fps)),wo&&(V("fps").textContent=Math.round(ys.fps)+" fps"+(Qa<999?", lowest "+Math.round(Qa):"")))}Be.onChange(()=>{Qg(),$g(),y&&Io()&&(y.ph==="aim"||y.ph==="lobby")&&tp(),ir(),HS()});var Ja=window.__load;async function QS(n){Ud();let t=0;if(Fa.forEach(e=>e.then(()=>Ja.p(.3+.35*++t/Fa.length),()=>{})),Ja.p(.3),await Promise.all(Fa),Sd(ru,+(xe(localStorage,"lf-lvl")||NaN)||void 0),Ga(0,6.6,6.6),iu("home"),As(!1),!n?.g)try{let e=JSON.parse(xe(sessionStorage,"lf-g")||"null");e?.code&&e.code===jh()&&(n={...e,pid:Ge})}catch{}n?.g&&hu(n.g)&&n.code?(Ge=n.pid,Pe=!!n.solo,On=n.code,y=n.g,To(),Ao(null)):To(),ou(sn(),0),await Promise.race([Qf(),new Promise(e=>setTimeout(e,1200))]).catch(()=>{}),await vg([...Ud(),Rg],e=>Ja.p(.65+.35*e)),!y&&!$d&&_g(),el=sn(),ou(el,0),await Ja.done(),el=sn(),requestAnimationFrame(xx),setInterval(tp,100),setTimeout(()=>document.body.classList.add("on"),y||$d?0:800),Be.ready.then(e=>{tu(e?jh()?"Type your name, then join.":"2 to 6 players, each on their own phone.":"Practice works here. To link phones, open this page signed in to Claude."),ir()}),setTimeout(JS,6e3)}async function JS(){try{"serviceWorker"in navigator&&(await navigator.serviceWorker.register("sw.js"),await navigator.serviceWorker.ready,navigator.serviceWorker.controller||await new Promise(t=>{navigator.serviceWorker.addEventListener("controllerchange",t,{once:!0}),setTimeout(t,3e3)}))}catch{}let n=new Set([Na("dusk"),Na("night"),...performance.getEntriesByType("resource").map(t=>t.name).filter(t=>t.startsWith(location.origin)&&/\?v=\d+$/.test(t))]);for(let t of n){for(;y&&y.ph!=="lobby";)await new Promise(e=>setTimeout(e,4e3));try{await fetch(t)}catch{}}}var Kh=window.claude?.hot;Kh?.snapshot?.(()=>({g:y,code:On,solo:Pe,pid:Ge}));var zg=n=>QS(n).catch(t=>{console.error(t),Ja.fail()});Kh?.ready?Kh.ready(zg):zg(Kh?.data);window.__lf={get g(){return y},draw:ou,stats:ys,view:yt,set aims(n){Me=n,hl(),Es()},get sim(){return oe},get demos(){return qe},get pens(){return te},get guess(){return Mo},give:ap,get aims(){return Me},landing:op,get power(){return Ie},get arrows(){return ts.filter(n=>n.visible).map(n=>[n.spot.position.x,n.spot.position.z])},get rings(){return ol.map(n=>[n.visible,n.position.x,n.position.z])},get bub(){return Co.length}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

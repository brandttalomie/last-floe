var bp=0,Nu=1,Sp=2;var ma=1,wp=2,pi=3,Fi=0,mn=1,Ie=2,zi=0,Is=1,Fu=2,Bu=3,Ou=4,Tp=5,os=100,Ep=101,Ap=102,Cp=103,Rp=104,Ip=200,Pp=201,Lp=202,Dp=203,El=204,Al=205,Up=206,Np=207,Fp=208,Bp=209,Op=210,zp=211,kp=212,Gp=213,Vp=214,ic=0,sc=1,rc=2,Ps=3,oc=4,ac=5,lc=6,cc=7,zu=0,Hp=1,Wp=2,ki=0,Xp=1,qp=2,Yp=3,hc=4,Zp=5,$p=6,Jp=7,bu="attached",Kp="detached",ku=300,zs=301,ks=302,zr=303,uc=304,ga=306,as=1e3,rs=1001,Cl=1002,Mn=1003,jp=1004;var xa=1005;var pn=1006,fc=1007;var mi=1008;var si=1009,Gu=1010,Vu=1011,kr=1012,dc=1013,ms=1014,Vn=1015,Gr=1016,pc=1017,mc=1018,Vr=1020,Hu=35902,Wu=35899,Xu=1021,qu=1022,Dn=1023,Tr=1026,Hr=1027,gc=1028,xc=1029,Yu=1030,yc=1031;var _c=1033,ya=33776,_a=33777,Ma=33778,va=33779,Mc=35840,vc=35841,bc=35842,Sc=35843,wc=36196,Tc=37492,Ec=37496,Ac=37808,Cc=37809,Rc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Uc=37815,Nc=37816,Fc=37817,Bc=37818,Oc=37819,zc=37820,kc=37821,Gc=36492,Vc=36494,Hc=36495,Wc=36283,Xc=36284,qc=36285,Yc=36286;var Uo=2300,Rl=2301,Tl=2302,Su=2400,wu=2401,Tu=2402;var Qp=3200,t0=3201;var Zu=0,e0=1,Gi="",He="srgb",Ls="srgb-linear",No="linear",Me="srgb";var Rs=7680;var Eu=519,n0=512,i0=513,s0=514,$u=515,r0=516,o0=517,a0=518,l0=519,Il=35044,Ju=35048;var Ku="300 es",Jn=2e3,Fo=2001;var Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=1234567,Io=Math.PI/180,Er=180/Math.PI;function Kn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function ju(n,t){return(n%t+t)%t}function Mx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vx(n,t,e){return n!==t?(e-n)/(t-n):0}function Po(n,t,e){return(1-e)*n+e*t}function bx(n,t,e,i){return Po(n,t,1-Math.exp(-e*i))}function Sx(n,t=1){return t-Math.abs(ju(n,t*2)-t)}function wx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Tx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ex(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ax(n,t){return n+Math.random()*(t-n)}function Cx(n){return n*(.5-Math.random())}function Rx(n){n!==void 0&&(Fd=n);let t=Fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ix(n){return n*Io}function Px(n){return n*Er}function Lx(n){return(n&n-1)===0&&n!==0}function Dx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ux(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),p=o((t-i)/2),d=r((i-t)/2),y=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*y,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*y,a*l);break;case"ZYZ":n.set(c*y,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wr={DEG2RAD:Io,RAD2DEG:Er,generateUUID:Kn,clamp:ie,euclideanModulo:ju,mapLinear:Mx,inverseLerp:vx,lerp:Po,damp:bx,pingpong:Sx,smoothstep:wx,smootherstep:Tx,randInt:Ex,randFloat:Ax,randFloatSpread:Cx,seededRandom:Rx,degToRad:Ix,radToDeg:Px,isPowerOfTwo:Lx,ceilPowerOfTwo:Dx,floorPowerOfTwo:Ux,setQuaternionFromProperEuler:Nx,normalize:_e,denormalize:$n},$=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],d=r[o+1],y=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=y,t[e+3]=g;return}if(u!==g||c!==p||l!==d||h!==y){let m=1-a,f=c*p+l*d+h*y+u*g,_=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let S=Math.sqrt(x),w=Math.atan2(S,f*_);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}let M=a*_;if(c=c*m+p*M,l=l*m+d*M,h=h*m+y*M,u=u*m+g*M,m===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],p=r[o+1],d=r[o+2],y=r[o+3];return t[e]=a*y+h*u+c*d-l*p,t[e+1]=c*y+h*p+l*u-a*d,t[e+2]=l*y+h*d+a*p-c*u,t[e+3]=h*y-a*u-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),p=c(i/2),d=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=p*h*u+l*d*y,this._y=l*d*u-p*h*y,this._z=l*h*y+p*d*u,this._w=l*h*u-p*d*y;break;case"YXZ":this._x=p*h*u+l*d*y,this._y=l*d*u-p*h*y,this._z=l*h*y-p*d*u,this._w=l*h*u+p*d*y;break;case"ZXY":this._x=p*h*u-l*d*y,this._y=l*d*u+p*h*y,this._z=l*h*y+p*d*u,this._w=l*h*u-p*d*y;break;case"ZYX":this._x=p*h*u-l*d*y,this._y=l*d*u+p*h*y,this._z=l*h*y-p*d*u,this._w=l*h*u+p*d*y;break;case"YZX":this._x=p*h*u+l*d*y,this._y=l*d*u+p*h*y,this._z=l*h*y-p*d*u,this._w=l*h*u-p*d*y;break;case"XZY":this._x=p*h*u-l*d*y,this._y=l*d*u-p*h*y,this._z=l*h*y+p*d*u,this._w=l*h*u+p*d*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yh.copy(this).projectOnVector(t),this.sub(Yh)}reflect(t){return this.sub(Yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yh=new P,Bd=new jn,te=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],d=i[5],y=i[8],g=s[0],m=s[3],f=s[6],_=s[1],x=s[4],M=s[7],S=s[2],w=s[5],T=s[8];return r[0]=o*g+a*_+c*S,r[3]=o*m+a*x+c*w,r[6]=o*f+a*M+c*T,r[1]=l*g+h*_+u*S,r[4]=l*m+h*x+u*w,r[7]=l*f+h*M+u*T,r[2]=p*g+d*_+y*S,r[5]=p*m+d*x+y*w,r[8]=p*f+d*M+y*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,p=a*c-h*r,d=l*r-o*c,y=e*u+i*p+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=p*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zh.makeScale(t,e)),this}rotate(t){return this.premultiply(Zh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zh=new te;function Qu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function c0(){let n=Bo("canvas");return n.style.display="block",n}var Od={};function Ar(n){n in Od||(Od[n]=!0,console.warn(n))}function h0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fx(){let n={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ls]:{primaries:t,whitePoint:i,transfer:No,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var me=Fx();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,Pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ar===void 0&&(ar=Bo("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ni(e[i]/255)*255):e[i]=Ni(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bx=0,Cr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($h(s[o].image)):r.push($h(s[o]))}else r=$h(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ox=0,Jh=new P,je=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=rs,s=rs,r=pn,o=mi,a=Dn,c=si,l=n.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Kn(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jh).x}get height(){return this.source.getSize(Jh).y}get depth(){return this.source.getSize(Jh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=ku;je.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],y=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(y+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,M=(d+1)/2,S=(f+1)/2,w=(h+p)/4,T=(u+g)/4,A=(y+m)/4;return x>M&&x>S?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=T/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-y)*(m-y)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-y)/_,this.y=(u-g)/_,this.z=(p-h)/_,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oo=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_o),Ja.subVectors(this.max,_o),lr.subVectors(t.a,_o),cr.subVectors(t.b,_o),hr.subVectors(t.c,_o),Qi.subVectors(cr,lr),ts.subVectors(hr,cr),Ts.subVectors(lr,hr);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!Kh(e,lr,cr,hr,Ja)||(e=[1,0,0,0,1,0,0,0,1],!Kh(e,lr,cr,hr,Ja))?!1:(Ka.crossVectors(Qi,ts),e=[Ka.x,Ka.y,Ka.z],Kh(e,lr,cr,hr,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new P,new P,new P,new P,new P,new P,new P,new P],qn=new P,$a=new Qn,lr=new P,cr=new P,hr=new P,Qi=new P,ts=new P,Ts=new P,_o=new P,Ja=new P,Ka=new P,Es=new P;function Kh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Es.fromArray(n,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var zx=new Qn,Mo=new P,jh=new P,zn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Mo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(jh)),this.expandByPoint(Mo.copy(t.center).sub(jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ii=new P,Qh=new P,ja=new P,es=new P,tu=new P,Qa=new P,eu=new P,ls=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qh.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),es.copy(this.origin).sub(Qh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=es.dot(this.direction),c=-es.dot(ja),l=es.lengthSq(),h=Math.abs(1-o*o),u,p,d,y;if(h>0)if(u=o*c-a,p=o*a-c,y=r*h,u>=0)if(p>=-y)if(p<=y){let g=1/h;u*=g,p*=g,d=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p<=-y?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=y?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qh).addScaledVector(ja,p),d}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,s,r){tu.subVectors(e,t),Qa.subVectors(i,t),eu.crossVectors(tu,Qa);let o=this.direction.dot(eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);let c=a*this.direction.dot(Qa.crossVectors(es,Qa));if(c<0)return null;let l=a*this.direction.dot(tu.cross(es));if(l<0||c+l>o)return null;let h=-a*es.dot(eu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,p,d,y,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,p,d,y,g,m)}set(t,e,i,s,r,o,a,c,l,h,u,p,d,y,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=y,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*u,y=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+y*l,e[5]=p-g*l,e[9]=-a*c,e[2]=g-p*l,e[6]=y+d*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,d=c*u,y=l*h,g=l*u;e[0]=p+g*a,e[4]=y*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-y,e[6]=g+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,d=c*u,y=l*h,g=l*u;e[0]=p-g*a,e[4]=-o*u,e[8]=y+d*a,e[1]=d+y*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,d=o*u,y=a*h,g=a*u;e[0]=c*h,e[4]=y*l-d,e[8]=p*l+g,e[1]=c*u,e[5]=g*l+p,e[9]=d*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,d=o*l,y=a*c,g=a*l;e[0]=c*h,e[4]=g-p*u,e[8]=y*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+y,e[10]=p-g*u}else if(t.order==="XZY"){let p=o*c,d=o*l,y=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+g,e[5]=o*h,e[9]=d*u-y,e[2]=y*u-d,e[6]=a*h,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kx,t,Gx)}lookAt(t,e,i){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ns.crossVectors(i,Rn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ns.crossVectors(i,Rn)),ns.normalize(),tl.crossVectors(Rn,ns),s[0]=ns.x,s[4]=tl.x,s[8]=Rn.x,s[1]=ns.y,s[5]=tl.y,s[9]=Rn.y,s[2]=ns.z,s[6]=tl.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],d=i[13],y=i[2],g=i[6],m=i[10],f=i[14],_=i[3],x=i[7],M=i[11],S=i[15],w=s[0],T=s[4],A=s[8],v=s[12],b=s[1],R=s[5],U=s[9],F=s[13],V=s[2],k=s[6],H=s[10],j=s[14],B=s[3],st=s[7],dt=s[11],ft=s[15];return r[0]=o*w+a*b+c*V+l*B,r[4]=o*T+a*R+c*k+l*st,r[8]=o*A+a*U+c*H+l*dt,r[12]=o*v+a*F+c*j+l*ft,r[1]=h*w+u*b+p*V+d*B,r[5]=h*T+u*R+p*k+d*st,r[9]=h*A+u*U+p*H+d*dt,r[13]=h*v+u*F+p*j+d*ft,r[2]=y*w+g*b+m*V+f*B,r[6]=y*T+g*R+m*k+f*st,r[10]=y*A+g*U+m*H+f*dt,r[14]=y*v+g*F+m*j+f*ft,r[3]=_*w+x*b+M*V+S*B,r[7]=_*T+x*R+M*k+S*st,r[11]=_*A+x*U+M*H+S*dt,r[15]=_*v+x*F+M*j+S*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],d=t[14],y=t[3],g=t[7],m=t[11],f=t[15];return y*(+r*c*u-s*l*u-r*a*p+i*l*p+s*a*d-i*c*d)+g*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+f*(-s*a*h-e*c*u+e*a*p+s*o*u-i*o*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],d=t[11],y=t[12],g=t[13],m=t[14],f=t[15],_=u*m*l-g*p*l+g*c*d-a*m*d-u*c*f+a*p*f,x=y*p*l-h*m*l-y*c*d+o*m*d+h*c*f-o*p*f,M=h*g*l-y*u*l+y*a*d-o*g*d-h*a*f+o*u*f,S=y*u*c-h*g*c-y*a*p+o*g*p+h*a*m-o*u*m,w=e*_+i*x+s*M+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=_*T,t[1]=(g*p*r-u*m*r-g*s*d+i*m*d+u*s*f-i*p*f)*T,t[2]=(a*m*r-g*c*r+g*s*l-i*m*l-a*s*f+i*c*f)*T,t[3]=(u*c*r-a*p*r-u*s*l+i*p*l+a*s*d-i*c*d)*T,t[4]=x*T,t[5]=(h*m*r-y*p*r+y*s*d-e*m*d-h*s*f+e*p*f)*T,t[6]=(y*c*r-o*m*r-y*s*l+e*m*l+o*s*f-e*c*f)*T,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*T,t[8]=M*T,t[9]=(y*u*r-h*g*r-y*i*d+e*g*d+h*i*f-e*u*f)*T,t[10]=(o*g*r-y*a*r+y*i*l-e*g*l-o*i*f+e*a*f)*T,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*T,t[12]=S*T,t[13]=(h*g*s-y*u*s+y*i*p-e*g*p-h*i*m+e*u*m)*T,t[14]=(y*a*s-o*g*s-y*i*c+e*g*c+o*i*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*p+e*a*p)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,p=r*l,d=r*h,y=r*u,g=o*h,m=o*u,f=a*u,_=c*l,x=c*h,M=c*u,S=i.x,w=i.y,T=i.z;return s[0]=(1-(g+f))*S,s[1]=(d+M)*S,s[2]=(y-x)*S,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(p+f))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(y+x)*T,s[9]=(m-_)*T,s[10]=(1-(p+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),a=ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let l=1/r,h=1/o,u=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Jn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),y,g;if(c)y=r/(o-r),g=o*r/(o-r);else if(a===Jn)y=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fo)y=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Jn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),d=-(i+s)/(i-s),y,g;if(c)y=1/(o-r),g=o/(o-r);else if(a===Jn)y=-2/(o-r),g=-(o+r)/(o-r);else if(a===Fo)y=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=y,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ur=new P,Yn=new ae,kx=new P(0,0,0),Gx=new P(1,1,1),ns=new P,tl=new P,Rn=new P,Gd=new ae,Vd=new jn,ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vd.setFromEuler(this),this.setFromQuaternion(Vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vx=0,Hd=new P,fr=new jn,Pi=new ae,el=new P,vo=new P,Hx=new P,Wx=new jn,Wd=new P(1,0,0),Xd=new P(0,1,0),qd=new P(0,0,1),Yd={type:"added"},Xx={type:"removed"},dr={type:"childadded",child:null},nu={type:"childremoved",child:null},ze=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new ti,i=new jn,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new te}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(Wd,t)}rotateY(t){return this.rotateOnAxis(Xd,t)}rotateZ(t){return this.rotateOnAxis(qd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wd,t)}translateY(t){return this.translateOnAxis(Xd,t)}translateZ(t){return this.translateOnAxis(qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?el.copy(t):el.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(vo,el,this.up):Pi.lookAt(el,vo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Pi),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yd),dr.child=t,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xx),nu.child=t,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yd),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,Hx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Wx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),y=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ze.DEFAULT_UP=new P(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new P,Li=new P,iu=new P,Di=new P,pr=new P,mr=new P,Zd=new P,su=new P,ru=new P,ou=new P,au=new Se,lu=new Se,cu=new Se,Ui=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),Li.subVectors(i,e),iu.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(Li),c=Zn.dot(iu),l=Li.dot(Li),h=Li.dot(iu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(l*c-a*h)*p,y=(o*h-a*c)*p;return r.set(1-d-y,y,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return au.setScalar(0),lu.setScalar(0),cu.setScalar(0),au.fromBufferAttribute(t,e),lu.fromBufferAttribute(t,i),cu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(au,r.x),o.addScaledVector(lu,r.y),o.addScaledVector(cu,r.z),o}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),Li.subVectors(t,e),Zn.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Zn.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;pr.subVectors(s,i),mr.subVectors(r,i),su.subVectors(t,i);let c=pr.dot(su),l=mr.dot(su);if(c<=0&&l<=0)return e.copy(i);ru.subVectors(t,s);let h=pr.dot(ru),u=mr.dot(ru);if(h>=0&&u<=h)return e.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(pr,o);ou.subVectors(t,r);let d=pr.dot(ou),y=mr.dot(ou);if(y>=0&&d<=y)return e.copy(r);let g=d*l-c*y;if(g<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(i).addScaledVector(mr,a);let m=h*y-d*u;if(m<=0&&u-h>=0&&d-y>=0)return Zd.subVectors(r,s),a=(u-h)/(u-h+(d-y)),e.copy(s).addScaledVector(Zd,a);let f=1/(m+g+p);return o=g*f,a=p*f,e.copy(i).addScaledVector(pr,o).addScaledVector(mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},nl={h:0,s:0,l:0};function hu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=ju(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hu(o,r,t+1/3),this.g=hu(o,r,t),this.b=hu(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=u0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return me.workingToColorSpace(ln.copy(this),t),Math.round(ie(ln.r*255,0,255))*65536+Math.round(ie(ln.g*255,0,255))*256+Math.round(ie(ln.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=He){me.workingToColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(nl);let i=Po(is.h,nl.h,e),s=Po(is.s,nl.s,e),r=Po(is.l,nl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new rt;rt.NAMES=u0;var qx=0,ei=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Is,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Re=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new P,il=new $,Yx=0,ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Il,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Il&&(t.usage=this.usage),t}};var zo=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ko=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ft=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zx=0,Bn=new ae,uu=new ze,gr=new P,In=new Qn,bo=new Qn,nn=new P,de=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qu(t)?ko:zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return uu.lookAt(t),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(In.min,bo.min),In.expandByPoint(nn),nn.addVectors(In.max,bo.max),In.expandByPoint(nn)):(In.expandByPoint(bo.min),In.expandByPoint(bo.max))}In.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&(gr.fromBufferAttribute(t,l),nn.add(gr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new P,c[A]=new P;let l=new P,h=new P,u=new P,p=new $,d=new $,y=new $,g=new P,m=new P;function f(A,v,b){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,b),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,v),y.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(p),y.sub(p);let R=1/(d.x*y.y-y.x*d.y);isFinite(R)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-y.x).multiplyScalar(R),a[A].add(g),a[v].add(g),a[b].add(g),c[A].add(m),c[v].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,v=_.length;A<v;++A){let b=_[A],R=b.start,U=b.count;for(let F=R,V=R+U;F<V;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new P,M=new P,S=new P,w=new P;function T(A){S.fromBufferAttribute(s,A),w.copy(S);let v=a[A];x.copy(v),x.sub(S.multiplyScalar(S.dot(v))).normalize(),M.crossVectors(w,v);let R=M.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,v=_.length;A<v;++A){let b=_[A],R=b.start,U=b.count;for(let F=R,V=R+U;F<V;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let p=0,d=t.count;p<d;p+=3){let y=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),d=0,y=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let f=0;f<h;f++)p[y++]=l[d++]}return new ge(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],d=t(p,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$d=new ae,As=new ls,sl=new zn,Jd=new P,rl=new P,ol=new P,al=new P,fu=new P,ll=new P,Kd=new P,cl=new P,re=class extends ze{constructor(t=new de,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ll.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(fu.fromBufferAttribute(u,t),o?ll.addScaledVector(fu,h):ll.addScaledVector(fu.sub(e),h))}e.add(ll)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(sl.containsPoint(As.origin)===!1&&(As.intersectSphere(sl,Jd)===null||As.origin.distanceToSquared(Jd)>(t.far-t.near)**2))&&($d.copy(r).invert(),As.copy(t.ray).applyMatrix4($d),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,g=p.length;y<g;y++){let m=p[y],f=o[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,S=x;M<S;M+=3){let w=a.getX(M),T=a.getX(M+1),A=a.getX(M+2);s=hl(this,f,t,i,l,h,u,w,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=y,f=g;m<f;m+=3){let _=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);s=hl(this,o,t,i,l,h,u,_,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,g=p.length;y<g;y++){let m=p[y],f=o[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,S=x;M<S;M+=3){let w=M,T=M+1,A=M+2;s=hl(this,f,t,i,l,h,u,w,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=y,f=g;m<f;m+=3){let _=m,x=m+1,M=m+2;s=hl(this,o,t,i,l,h,u,_,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $x(n,t,e,i,s,r,o,a){let c;if(t.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Fi,a),c===null)return null;cl.copy(a),cl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(cl);return l<e.near||l>e.far?null:{distance:l,point:cl.clone(),object:n}}function hl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,rl),n.getVertexPosition(c,ol),n.getVertexPosition(l,al);let h=$x(n,t,e,i,rl,ol,al,Kd);if(h){let u=new P;Ui.getBarycoord(Kd,rl,ol,al,u),s&&(h.uv=Ui.getInterpolatedAttribute(s,a,c,l,u,new $)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,a,c,l,u,new $)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new P,materialIndex:0};Ui.getNormal(rl,ol,al,p.normal),h.face=p,h.barycoord=u}return h}var We=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,d=0;y("z","y","x",-1,-1,i,e,t,o,r,0),y("z","y","x",1,-1,i,e,-t,o,r,1),y("x","z","y",1,1,t,i,e,s,o,2),y("x","z","y",1,-1,t,i,-e,s,o,3),y("x","y","z",1,-1,t,e,i,s,r,4),y("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function y(g,m,f,_,x,M,S,w,T,A,v){let b=M/T,R=S/A,U=M/2,F=S/2,V=w/2,k=T+1,H=A+1,j=0,B=0,st=new P;for(let dt=0;dt<H;dt++){let ft=dt*R-F;for(let Bt=0;Bt<k;Bt++){let ne=Bt*b-U;st[g]=ne*_,st[m]=ft*x,st[f]=V,l.push(st.x,st.y,st.z),st[g]=0,st[m]=0,st[f]=w>0?1:-1,h.push(st.x,st.y,st.z),u.push(Bt/T),u.push(1-dt/A),j+=1}}for(let dt=0;dt<A;dt++)for(let ft=0;ft<T;ft++){let Bt=p+ft+k*dt,ne=p+ft+k*(dt+1),Jt=p+(ft+1)+k*(dt+1),Ht=p+(ft+1)+k*dt;c.push(Bt,ne,Ht),c.push(ne,Jt,Ht),B+=6}a.addGroup(d,B,v),d+=B,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function cn(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let s in i)t[s]=i[s]}return t}function Jx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var f0={clone:Gs,merge:cn},Kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Go=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new P,jd=new $,Qd=new $,on=class extends Go{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,jd,Qd),e.subVectors(Qd,jd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xr=-90,yr=1,Ul=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(xr,yr,t,e);s.layers=this.layers,this.add(s);let r=new on(xr,yr,t,e);r.layers=this.layers,this.add(r);let o=new on(xr,yr,t,e);o.layers=this.layers,this.add(o);let a=new on(xr,yr,t,e);a.layers=this.layers,this.add(a);let c=new on(xr,yr,t,e);c.layers=this.layers,this.add(c);let l=new on(xr,yr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Vo=class extends je{constructor(t=[],e=zs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nl=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:zi});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=pn),new Ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},se=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,y=.005;l.inputState.pinching&&p>d+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ho=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new rt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wo=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Il,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new P,Pr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oi=class extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,So=new P,Mr=new P,vr=new P,br=new $,wo=new $,d0=new ae,ul=new P,To=new P,fl=new P,tp=new $,du=new $,ep=new $,cs=class extends ze{constructor(t=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xo(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Pr(i,3,0,!1)),_r.setAttribute("uv",new Pr(i,2,3,!1))}this.geometry=_r,this.material=t,this.center=new $(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),d0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;dl(ul.set(-.5,-.5,0),vr,o,Mr,s,r),dl(To.set(.5,-.5,0),vr,o,Mr,s,r),dl(fl.set(.5,.5,0),vr,o,Mr,s,r),tp.set(0,0),du.set(1,0),ep.set(1,1);let a=t.ray.intersectTriangle(ul,To,fl,!1,So);if(a===null&&(dl(To.set(-.5,.5,0),vr,o,Mr,s,r),du.set(0,1),a=t.ray.intersectTriangle(ul,fl,To,!1,So),a===null))return;let c=t.ray.origin.distanceTo(So);c<t.near||c>t.far||e.push({distance:c,point:So.clone(),uv:Ui.getInterpolation(So,ul,To,fl,tp,du,ep,new $),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function dl(n,t,e,i,s,r){br.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(wo.x=r*br.x-s*br.y,wo.y=s*br.x+r*br.y):wo.copy(br),n.copy(t),n.x+=wo.x,n.y+=wo.y,n.applyMatrix4(d0)}var np=new P,ip=new Se,sp=new Se,t1=new P,rp=new ae,pl=new P,pu=new zn,op=new ae,mu=new ls,qo=class extends re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,pl),this.boundingBox.expandByPoint(pl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,pl),this.boundingSphere.expandByPoint(pl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(s),t.ray.intersectsSphere(pu)!==!1&&(op.copy(s).invert(),mu.copy(t.ray).applyMatrix4(op),!(this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;ip.fromBufferAttribute(s.attributes.skinIndex,t),sp.fromBufferAttribute(s.attributes.skinWeight,t),np.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=sp.getComponent(r);if(o!==0){let a=ip.getComponent(r);rp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(t1.copy(np).applyMatrix4(rp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ds=class extends je{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Mn,h=Mn,u,p){super(null,o,a,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ap=new ae,e1=new ae,Yo=class n{constructor(t=[],e=[]){this.uuid=Kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ae;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:e1;ap.multiplyMatrices(a,e[r]),ap.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ds(e,t,t,Dn,Vn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Lr),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Dr=class extends ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new ae,lp=new ae,ml=[],cp=new Qn,n1=new ae,Eo=new re,Ao=new zn,hs=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),cp.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),Ao.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),lp.multiplyMatrices(i,Sr),Eo.matrixWorld=lp,Eo.raycast(t,ml);for(let o=0,a=ml.length;o<a;o++){let c=ml[o];c.instanceId=r,c.object=this,e.push(c)}ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,gc,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gu=new P,i1=new P,s1=new te,On=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gu.subVectors(i,e).cross(i1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(gu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||s1.getNormalMatrix(t),s=this.coplanarPoint(gu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new zn,r1=new $(.5,.5),gl=new P,Ur=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],d=r[7],y=r[8],g=r[9],m=r[10],f=r[11],_=r[12],x=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,f-y,S-_).normalize(),s[1].setComponents(l+o,d+h,f+y,S+_).normalize(),s[2].setComponents(l+a,d+u,f+g,S+x).normalize(),s[3].setComponents(l-a,d-u,f-g,S-x).normalize(),i)s[4].setComponents(c,p,m,M).normalize(),s[5].setComponents(l-c,d-p,f-m,S-M).normalize();else if(s[4].setComponents(l-c,d-p,f-m,S-M).normalize(),e===Jn)s[5].setComponents(l+c,d+p,f+m,S+M).normalize();else if(e===Fo)s[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=r1.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(gl.x=s.normal.x>0?t.max.x:t.min.x,gl.y=s.normal.y>0?t.max.y:t.min.y,gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fl=new P,Bl=new P,hp=new ae,Co=new ls,xl=new zn,xu=new P,up=new P,Zo=class extends ze{constructor(t=new de,e=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Fl.fromBufferAttribute(e,s-1),Bl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fl.distanceTo(Bl);t.setAttribute("lineDistance",new Ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;hp.copy(s).invert(),Co.copy(t.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let g=d,m=y-1;g<m;g+=l){let f=h.getX(g),_=h.getX(g+1),x=yl(this,t,Co,c,f,_,g);x&&e.push(x)}if(this.isLineLoop){let g=h.getX(y-1),m=h.getX(d),f=yl(this,t,Co,c,g,m,y-1);f&&e.push(f)}}else{let d=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let g=d,m=y-1;g<m;g+=l){let f=yl(this,t,Co,c,g,g+1,g);f&&e.push(f)}if(this.isLineLoop){let g=yl(this,t,Co,c,y-1,d,y-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Fl.fromBufferAttribute(a,s),Bl.fromBufferAttribute(a,r),e.distanceSqToSegment(Fl,Bl,xu,up)>i)return;xu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(xu);if(!(l<t.near||l>t.far))return{distance:l,point:up.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ol=class extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fp=new ae,Au=new ls,_l=new zn,Ml=new P,Fr=class extends ze{constructor(t=new de,e=new Ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,t.ray.intersectsSphere(_l)===!1)return;fp.copy(s).invert(),Au.copy(t.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let y=p,g=d;y<g;y++){let m=l.getX(y);Ml.fromBufferAttribute(u,m),dp(Ml,m,c,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let y=p,g=d;y<g;y++)Ml.fromBufferAttribute(u,y),dp(Ml,y,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dp(n,t,e,i,s,r,o){let a=Au.distanceSqToPoint(n);if(a<e){let c=new P;Au.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var kn=class extends je{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$o=class extends je{constructor(t,e,i=ms,s,r,o,a=Mn,c=Mn,l,h=Tr,u=1){if(h!==Tr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jo=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gn=class n extends de{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,p=e,d=2*u+p,y=i*2+r,g=s+1,m=new P,f=new P;for(let _=0;_<=y;_++){let x=0,M=0,S=0,w=0;if(_<=i){let v=_/i,b=v*Math.PI/2;M=-h-t*Math.cos(b),S=t*Math.sin(b),w=-t*Math.cos(b),x=v*u}else if(_<=i+r){let v=(_-i)/r;M=-h+v*e,S=t,w=0,x=u+v*p}else{let v=(_-i-r)/i,b=v*Math.PI/2;M=h+t*Math.sin(b),S=t*Math.cos(b),w=t*Math.sin(b),x=u+p+v*u}let T=Math.max(0,Math.min(1,x/d)),A=0;_===0?A=.5/s:_===y&&(A=-.5/s);for(let v=0;v<=s;v++){let b=v/s,R=b*Math.PI*2,U=Math.sin(R),F=Math.cos(R);f.x=-S*F,f.y=M,f.z=S*U,a.push(f.x,f.y,f.z),m.set(-S*F,w,S*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+A,T)}if(_>0){let v=(_-1)*g;for(let b=0;b<s;b++){let R=v+b,U=v+b+1,F=_*g+b,V=_*g+b+1;o.push(R,U,F),o.push(U,V,F)}}}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Us=class n extends de{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new $;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vt=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],y=0,g=[],m=i/2,f=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(d,2));function _(){let M=new P,S=new P,w=0,T=(e-t)/i;for(let A=0;A<=r;A++){let v=[],b=A/r,R=b*(e-t)+t;for(let U=0;U<=s;U++){let F=U/s,V=F*c+a,k=Math.sin(V),H=Math.cos(V);S.x=R*k,S.y=-b*i+m,S.z=R*H,u.push(S.x,S.y,S.z),M.set(k,T,H).normalize(),p.push(M.x,M.y,M.z),d.push(F,1-b),v.push(y++)}g.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let b=g[v][A],R=g[v+1][A],U=g[v+1][A+1],F=g[v][A+1];(t>0||v!==0)&&(h.push(b,R,F),w+=3),(e>0||v!==r-1)&&(h.push(R,U,F),w+=3)}l.addGroup(f,w,0),f+=w}function x(M){let S=y,w=new $,T=new P,A=0,v=M===!0?t:e,b=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),p.push(0,b,0),d.push(.5,.5),y++;let R=y;for(let U=0;U<=s;U++){let V=U/s*c+a,k=Math.cos(V),H=Math.sin(V);T.x=v*H,T.y=m*b,T.z=v*k,u.push(T.x,T.y,T.z),p.push(0,b,0),w.x=k*.5+.5,w.y=H*.5*b+.5,d.push(w.x,w.y),y++}for(let U=0;U<s;U++){let F=S+U,V=R+U;M===!0?h.push(V,V+1,F):h.push(V+1,V,F),A+=3}l.addGroup(f,A,M===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ke=class n extends Vt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ko=class n extends de{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new P,M=new P,S=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],M),d(e[w+2],S),c(x,M,S,_)}function c(_,x,M,S){let w=S+1,T=[];for(let A=0;A<=w;A++){T[A]=[];let v=_.clone().lerp(M,A/w),b=x.clone().lerp(M,A/w),R=w-A;for(let U=0;U<=R;U++)U===0&&A===w?T[A][U]=v:T[A][U]=v.clone().lerp(b,U/R)}for(let A=0;A<w;A++)for(let v=0;v<2*(w-A)-1;v++){let b=Math.floor(v/2);v%2===0?(p(T[A][b+1]),p(T[A+1][b]),p(T[A][b])):(p(T[A][b+1]),p(T[A+1][b+1]),p(T[A+1][b]))}}function l(_){let x=new P;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let _=new P;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let M=m(_)/2/Math.PI+.5,S=f(_)/Math.PI+.5;o.push(M,1-S)}y(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],M=o[_+2],S=o[_+4],w=Math.max(x,M,S),T=Math.min(x,M,S);w>.9&&T<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,x){let M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function y(){let _=new P,x=new P,M=new P,S=new P,w=new $,T=new $,A=new $;for(let v=0,b=0;v<r.length;v+=9,b+=6){_.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),S.copy(_).add(x).add(M).divideScalar(3);let R=m(S);g(w,b+0,_,R),g(T,b+2,x,R),g(A,b+4,M,R)}}function g(_,x,M,S){S<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new $:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,s=[],r=[],o=[],a=new P,c=new ae;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,y))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],d*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Br=class extends Pn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new $){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends Br{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var vl=new P,yu=new ef,_u=new ef,Mu=new ef,us=class extends Pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(vl.subVectors(s[0],s[1]).add(s[0]),l=vl);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);g<1e-4&&(g=1),y<1e-4&&(y=g),m<1e-4&&(m=g),yu.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,y,g,m),_u.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,y,g,m),Mu.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,y,g,m)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),_u.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Mu.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set(yu.calc(c),_u.calc(c),Mu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function o1(n,t){let e=1-n;return e*e*t}function a1(n,t){return 2*(1-n)*n*t}function l1(n,t){return n*n*t}function Lo(n,t,e,i){return o1(n,t)+a1(n,e)+l1(n,i)}function c1(n,t){let e=1-n;return e*e*e*t}function h1(n,t){let e=1-n;return 3*e*e*n*t}function u1(n,t){return 3*(1-n)*n*n*t}function f1(n,t){return n*n*n*t}function Do(n,t,e,i,s){return c1(n,t)+h1(n,e)+u1(n,i)+f1(n,s)}var jo=class extends Pn{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends Pn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y),Do(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends Pn{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends Pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Pn{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Lo(t,s.x,r.x,o.x),Lo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Pn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Lo(t,s.x,r.x,o.x),Lo(t,s.y,r.y,o.y),Lo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(pp(a,c.x,l.x,h.x,u.x),pp(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this}},Vl=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:us,CubicBezierCurve:jo,CubicBezierCurve3:kl,EllipseCurve:Br,LineCurve:Qo,LineCurve3:Gl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:ea,SplineCurve:na}),Hl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Vl[s.type]().fromJSON(s))}return this}},ia=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Qo(this.currentPoint.clone(),new $(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ta(this.currentPoint.clone(),new $(t,e),new $(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new jo(this.currentPoint.clone(),new $(t,e),new $(i,s),new $(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new na(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Br(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ni=class extends ia{constructor(t){super(t),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ia().fromJSON(s))}return this}};function d1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=p0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=y1(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let p=e;p<s;p+=e){let d=n[p],y=n[p+1];d<a&&(a=d),y<c&&(c=y),d>h&&(h=d),y>u&&(u=y)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return sa(r,o,e,a,c,l,0),o}function p0(n,t,e,i,s){let r;if(s===R1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=mp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=mp(o/i|0,n[o],n[o+1],r);return r&&Or(r,r.next)&&(oa(r),r=r.next),r}function Ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Or(e,e.next)||Oe(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function sa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&S1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?m1(n,i,s,r):p1(n)){t.push(c.i,n.i,l.i),oa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=g1(Ns(n),t),sa(n,t,e,i,s,r,2)):o===2&&x1(n,t,e,i,s,r):sa(Ns(n),t,e,i,s,r,1);break}}}function p1(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),p=Math.max(s,r,o),d=Math.max(a,c,l),y=i.next;for(;y!==t;){if(y.x>=h&&y.x<=p&&y.y>=u&&y.y<=d&&Ro(s,a,r,c,o,l,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function m1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,p=o.y,d=Math.min(a,c,l),y=Math.min(h,u,p),g=Math.max(a,c,l),m=Math.max(h,u,p),f=Cu(d,y,t,e,i),_=Cu(g,m,t,e,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=f&&M&&M.z<=_;){if(x.x>=d&&x.x<=g&&x.y>=y&&x.y<=m&&x!==s&&x!==o&&Ro(a,h,c,u,l,p,x.x,x.y)&&Oe(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=g&&M.y>=y&&M.y<=m&&M!==s&&M!==o&&Ro(a,h,c,u,l,p,M.x,M.y)&&Oe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=f;){if(x.x>=d&&x.x<=g&&x.y>=y&&x.y<=m&&x!==s&&x!==o&&Ro(a,h,c,u,l,p,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=g&&M.y>=y&&M.y<=m&&M!==s&&M!==o&&Ro(a,h,c,u,l,p,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function g1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Or(i,s)&&g0(i,e,e.next,s)&&ra(i,s)&&ra(s,i)&&(t.push(i.i,e.i,s.i),oa(e),oa(e.next),e=n=s),e=e.next}while(e!==n);return Ns(e)}function x1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E1(o,a)){let c=x0(o,a);o=Ns(o,o.next),c=Ns(c,c.next),sa(o,t,e,i,s,r,0),sa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function y1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=p0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(T1(l))}s.sort(_1);for(let r=0;r<s.length;r++)e=M1(s[r],e);return e}function _1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function M1(n,t){let e=v1(n,t);if(!e)return t;let i=x0(e,n);return Ns(i,i.next),Ns(e,e.next)}function v1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Or(n,e))return e;do{if(Or(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&m0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ra(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&b1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function b1(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function S1(n,t,e,i){let s=n;do s.z===0&&(s.z=Cu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,w1(s)}function w1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Cu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function T1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function m0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ro(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&m0(n,t,e,i,s,r,o,a)}function E1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!A1(n,t)&&(ra(n,t)&&ra(t,n)&&C1(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Or(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Or(n,t){return n.x===t.x&&n.y===t.y}function g0(n,t,e,i){let s=Sl(Oe(n,t,e)),r=Sl(Oe(n,t,i)),o=Sl(Oe(e,i,n)),a=Sl(Oe(e,i,t));return!!(s!==r&&o!==a||s===0&&bl(n,e,t)||r===0&&bl(n,i,t)||o===0&&bl(e,n,i)||a===0&&bl(e,t,i))}function bl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Sl(n){return n>0?1:n<0?-1:0}function A1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&g0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ra(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function C1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function x0(n,t){let e=Ru(n.i,n.x,n.y),i=Ru(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function mp(n,t,e,i){let s=Ru(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ru(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Iu=class{static triangulate(t,e,i=2){return d1(t,e,i)}},fi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];gp(t),xp(i,t);let o=t.length;e.forEach(gp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,xp(i,e[c]);let a=Iu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function gp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fs=class n extends de{constructor(t=new ni([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:I1,x,M=!1,S,w,T,A;f&&(x=f.getSpacedPoints(h),M=!0,p=!1,S=f.computeFrenetFrames(h,!1),w=new P,T=new P,A=new P),p||(m=0,d=0,y=0,g=0);let v=a.extractPoints(l),b=v.shape,R=v.holes;if(!fi.isClockWise(b)){b=b.reverse();for(let it=0,Q=R.length;it<Q;it++){let K=R[it];fi.isClockWise(K)&&(R[it]=K.reverse())}}function F(it){let K=10000000000000001e-36,J=it[0];for(let mt=1;mt<=it.length;mt++){let ot=mt%it.length,gt=it[ot],jt=gt.x-J.x,Kt=gt.y-J.y,I=jt*jt+Kt*Kt,E=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(J.x),Math.abs(J.y)),G=K*E*E;if(I<=G){it.splice(ot,1),mt--;continue}J=gt}}F(b),R.forEach(F);let V=R.length,k=b;for(let it=0;it<V;it++){let Q=R[it];b=b.concat(Q)}function H(it,Q,K){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,K)}let j=b.length;function B(it,Q,K){let J,mt,ot,gt=it.x-Q.x,jt=it.y-Q.y,Kt=K.x-it.x,I=K.y-it.y,E=gt*gt+jt*jt,G=gt*I-jt*Kt;if(Math.abs(G)>Number.EPSILON){let q=Math.sqrt(E),nt=Math.sqrt(Kt*Kt+I*I),Y=Q.x-jt/q,Dt=Q.y+gt/q,pt=K.x-I/nt,It=K.y+Kt/nt,Pt=((pt-Y)*I-(It-Dt)*Kt)/(gt*I-jt*Kt);J=Y+gt*Pt-it.x,mt=Dt+jt*Pt-it.y;let at=J*J+mt*mt;if(at<=2)return new $(J,mt);ot=Math.sqrt(at/2)}else{let q=!1;gt>Number.EPSILON?Kt>Number.EPSILON&&(q=!0):gt<-Number.EPSILON?Kt<-Number.EPSILON&&(q=!0):Math.sign(jt)===Math.sign(I)&&(q=!0),q?(J=-jt,mt=gt,ot=Math.sqrt(E)):(J=gt,mt=jt,ot=Math.sqrt(E/2))}return new $(J/ot,mt/ot)}let st=[];for(let it=0,Q=k.length,K=Q-1,J=it+1;it<Q;it++,K++,J++)K===Q&&(K=0),J===Q&&(J=0),st[it]=B(k[it],k[K],k[J]);let dt=[],ft,Bt=st.concat();for(let it=0,Q=V;it<Q;it++){let K=R[it];ft=[];for(let J=0,mt=K.length,ot=mt-1,gt=J+1;J<mt;J++,ot++,gt++)ot===mt&&(ot=0),gt===mt&&(gt=0),ft[J]=B(K[J],K[ot],K[gt]);dt.push(ft),Bt=Bt.concat(ft)}let ne;if(m===0)ne=fi.triangulateShape(k,R);else{let it=[],Q=[];for(let K=0;K<m;K++){let J=K/m,mt=d*Math.cos(J*Math.PI/2),ot=y*Math.sin(J*Math.PI/2)+g;for(let gt=0,jt=k.length;gt<jt;gt++){let Kt=H(k[gt],st[gt],ot);Nt(Kt.x,Kt.y,-mt),J===0&&it.push(Kt)}for(let gt=0,jt=V;gt<jt;gt++){let Kt=R[gt];ft=dt[gt];let I=[];for(let E=0,G=Kt.length;E<G;E++){let q=H(Kt[E],ft[E],ot);Nt(q.x,q.y,-mt),J===0&&I.push(q)}J===0&&Q.push(I)}}ne=fi.triangulateShape(it,Q)}let Jt=ne.length,Ht=y+g;for(let it=0;it<j;it++){let Q=p?H(b[it],Bt[it],Ht):b[it];M?(T.copy(S.normals[0]).multiplyScalar(Q.x),w.copy(S.binormals[0]).multiplyScalar(Q.y),A.copy(x[0]).add(T).add(w),Nt(A.x,A.y,A.z)):Nt(Q.x,Q.y,0)}for(let it=1;it<=h;it++)for(let Q=0;Q<j;Q++){let K=p?H(b[Q],Bt[Q],Ht):b[Q];M?(T.copy(S.normals[it]).multiplyScalar(K.x),w.copy(S.binormals[it]).multiplyScalar(K.y),A.copy(x[it]).add(T).add(w),Nt(A.x,A.y,A.z)):Nt(K.x,K.y,u/h*it)}for(let it=m-1;it>=0;it--){let Q=it/m,K=d*Math.cos(Q*Math.PI/2),J=y*Math.sin(Q*Math.PI/2)+g;for(let mt=0,ot=k.length;mt<ot;mt++){let gt=H(k[mt],st[mt],J);Nt(gt.x,gt.y,u+K)}for(let mt=0,ot=R.length;mt<ot;mt++){let gt=R[mt];ft=dt[mt];for(let jt=0,Kt=gt.length;jt<Kt;jt++){let I=H(gt[jt],ft[jt],J);M?Nt(I.x,I.y+x[h-1].y,x[h-1].x+K):Nt(I.x,I.y,u+K)}}}Z(),et();function Z(){let it=s.length/3;if(p){let Q=0,K=j*Q;for(let J=0;J<Jt;J++){let mt=ne[J];Rt(mt[2]+K,mt[1]+K,mt[0]+K)}Q=h+m*2,K=j*Q;for(let J=0;J<Jt;J++){let mt=ne[J];Rt(mt[0]+K,mt[1]+K,mt[2]+K)}}else{for(let Q=0;Q<Jt;Q++){let K=ne[Q];Rt(K[2],K[1],K[0])}for(let Q=0;Q<Jt;Q++){let K=ne[Q];Rt(K[0]+j*h,K[1]+j*h,K[2]+j*h)}}i.addGroup(it,s.length/3-it,0)}function et(){let it=s.length/3,Q=0;wt(k,Q),Q+=k.length;for(let K=0,J=R.length;K<J;K++){let mt=R[K];wt(mt,Q),Q+=mt.length}i.addGroup(it,s.length/3-it,1)}function wt(it,Q){let K=it.length;for(;--K>=0;){let J=K,mt=K-1;mt<0&&(mt=it.length-1);for(let ot=0,gt=h+m*2;ot<gt;ot++){let jt=j*ot,Kt=j*(ot+1),I=Q+J+jt,E=Q+mt+jt,G=Q+mt+Kt,q=Q+J+Kt;he(I,E,G,q)}}}function Nt(it,Q,K){c.push(it),c.push(Q),c.push(K)}function Rt(it,Q,K){Ae(it),Ae(Q),Ae(K);let J=s.length/3,mt=_.generateTopUV(i,s,J-3,J-2,J-1);D(mt[0]),D(mt[1]),D(mt[2])}function he(it,Q,K,J){Ae(it),Ae(Q),Ae(J),Ae(Q),Ae(K),Ae(J);let mt=s.length/3,ot=_.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);D(ot[0]),D(ot[1]),D(ot[3]),D(ot[1]),D(ot[2]),D(ot[3])}function Ae(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function D(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return P1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vl[s.type]().fromJSON(s)),new n(i,t.options)}},I1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new $(r,o),new $(a,c),new $(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],d=t[s*3+1],y=t[s*3+2],g=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new $(o,1-c),new $(l,1-u),new $(p,1-y),new $(g,1-f)]:[new $(a,1-c),new $(h,1-u),new $(d,1-y),new $(m,1-f)]}};function P1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ii=class n extends Ko{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},fs=class n extends de{constructor(t=[new $(0,-.5),new $(.5,0),new $(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,p=new $,d=new P,y=new P,g=new P,m=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,d.x=f*1,d.y=-m,d.z=f*0,y.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(y)}for(let _=0;_<=e;_++){let x=i+_*h*s,M=Math.sin(x),S=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*S,o.push(u.x,u.y,u.z),p.x=_/e,p.y=w/(t.length-1),a.push(p.x,p.y);let T=c[3*w+0]*M,A=c[3*w+1],v=c[3*w+0]*S;l.push(T,A,v)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let M=x+_*t.length,S=M,w=M+t.length,T=M+t.length+1,A=M+1;r.push(S,w,A),r.push(T,A,w)}this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("uv",new Ft(a,2)),this.setAttribute("normal",new Ft(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},aa=class n extends Ko{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},sn=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,p=e/c,d=[],y=[],g=[],m=[];for(let f=0;f<h;f++){let _=f*p-o;for(let x=0;x<l;x++){let M=x*u-r;y.push(M,-_,0),g.push(0,0,1),m.push(x/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let x=_+l*f,M=_+l*(f+1),S=_+1+l*(f+1),w=_+1+l*f;d.push(x,M,w),d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new Ft(y,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bs=class n extends de{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,p=(e-t)/s,d=new P,y=new $;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let f=r+m/i*o;d.x=u*Math.cos(f),d.y=u*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),y.x=(d.x/e+1)/2,y.y=(d.y/e+1)/2,h.push(y.x,y.y)}u+=p}for(let g=0;g<s;g++){let m=g*(i+1);for(let f=0;f<i;f++){let _=f+m,x=_,M=_+i+1,S=_+i+2,w=_+1;a.push(x,M,w),a.push(M,S,w)}}this.setIndex(a),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},la=class n extends de{constructor(t=new ni([new $(0,.5),new $(-.5,-.5),new $(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(o,2));function l(h){let u=s.length/3,p=h.extractPoints(e),d=p.shape,y=p.holes;fi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,f=y.length;m<f;m++){let _=y[m];fi.isClockWise(_)===!0&&(y[m]=_.reverse())}let g=fi.triangulateShape(d,y);for(let m=0,f=y.length;m<f;m++){let _=y[m];d=d.concat(_)}for(let m=0,f=d.length;m<f;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,f=g.length;m<f;m++){let _=g[m],x=_[0]+u,M=_[1]+u,S=_[2]+u;i.push(x,M,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return L1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function L1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ct=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,p=new P,d=[],y=[],g=[],m=[];for(let f=0;f<=i;f++){let _=[],x=f/i,M=0;f===0&&o===0?M=.5/e:f===i&&c===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let w=S/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),y.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),m.push(w+M,1-x),_.push(l++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<e;_++){let x=h[f][_+1],M=h[f][_],S=h[f+1][_],w=h[f+1][_+1];(f!==0||o>0)&&d.push(x,M,w),(f!==i-1||c<Math.PI)&&d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new Ft(y,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $t=class n extends de{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,p=new P;for(let d=0;d<=i;d++)for(let y=0;y<=s;y++){let g=y/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(y/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let y=1;y<=s;y++){let g=(s+1)*d+y-1,m=(s+1)*(d-1)+y-1,f=(s+1)*(d-1)+y,_=(s+1)*d+y;o.push(g,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ca=class n extends de{constructor(t=new ea(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new $,h=new P,u=[],p=[],d=[],y=[];g(),this.setIndex(y),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(d,2));function g(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),_(),f()}function m(x){h=t.getPointAt(x/e,h);let M=o.normals[x],S=o.binormals[x];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,A=Math.sin(T),v=-Math.cos(T);c.x=v*M.x+A*S.x,c.y=v*M.y+A*S.y,c.z=v*M.z+A*S.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){let S=(s+1)*(x-1)+(M-1),w=(s+1)*x+(M-1),T=(s+1)*x+M,A=(s+1)*(x-1)+M;y.push(S,w,A),y.push(w,T,A)}}function _(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)l.x=x/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Vl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zt=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends Zt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Wl=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function D1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Os=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ql=class extends Os{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wu:r=t,a=2*e-i;break;case Tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wu:o=t,c=2*i-e;break;case Tu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,y=(i-e)/(s-e),g=y*y,m=g*y,f=-p*m+2*p*g-p*y,_=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*y+1,x=(-1-d)*m+(1.5+d)*g+.5*y,M=d*m-d*g;for(let S=0;S!==a;++S)r[S]=f*o[h+S]+_*o[l+S]+x*o[c+S]+M*o[u+S];return r}},Yl=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*u+o[c+p]*h;return r}},Zl=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wl(e,this.TimeBufferType),this.values=wl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wl(t.times,Array),values:wl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case Rl:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&D1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,p=u-i,d=u+i;for(let y=0;y!==i;++y){let g=e[u+y];if(g!==e[p+y]||g!==e[d+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Rl;var ds=class extends Ln{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Uo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="color";var Jl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Jl.prototype.ValueTypeName="number";var Kl=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ua=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Ln{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Uo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],y=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},y0=new Ql,tc=class{constructor(t){this.manager=t!==void 0?t:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ec=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var vu=new ae,yp=new P,_p=new P,Pu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(yp),_p.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_p),e.updateMatrixWorld(),vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fa=class extends Go{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lu=class extends Pu{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends ec{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nc=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var nf="\\[\\]\\.:\\/",U1=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",N1="[^"+nf.replace("\\.","")+"]",F1=/((?:WC+[\/:])*)/.source.replace("WC",sf),B1=/(WCOD+)?/.source.replace("WCOD",N1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),k1=new RegExp("^"+F1+B1+O1+z1+"$"),G1=["material","materials","bones","map"],Du=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U1,"")}static parseTrackName(t){let e=k1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Du;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T2=new Float32Array(1);var Mp=new ae,pa=class{constructor(t,e,i=0,s=1/0){this.ray=new ls(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mp),this}intersectObject(t,e=!0,i=[]){return Uu(t,this,i,e),i.sort(vp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Uu(t[s],this,i,e);return i.sort(vp),i}};function vp(n,t){return n.distance-t.distance}function Uu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Uu(r[o],t,e,!0)}}function rf(n,t,e,i){let s=V1(i);switch(e){case Xu:return n*t;case gc:return n*t/s.components*s.byteLength;case xc:return n*t/s.components*s.byteLength;case Yu:return n*t*2/s.components*s.byteLength;case yc:return n*t*2/s.components*s.byteLength;case qu:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case _c:return n*t*4/s.components*s.byteLength;case ya:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ma:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case Mc:case bc:return Math.max(n,8)*Math.max(t,8)/2;case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V1(n){switch(n){case si:case Gu:return{byteLength:1,components:1};case kr:case Vu:case Gr:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case ms:case dc:case Vn:return{byteLength:4,components:1};case Hu:case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function V0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Y1(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,y)=>d.start-y.start);let p=0;for(let d=1;d<u.length;d++){let y=u[p],g=u[d];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,u[p]=g)}u.length=p+1;for(let d=0,y=u.length;d<y;d++){let g=u[d];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,J1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ty=`#ifdef USE_AOMAP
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
#endif`,ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ny=`#ifdef USE_BATCHING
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
#endif`,iy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ry=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ay=`#ifdef USE_IRIDESCENCE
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
#endif`,ly=`#ifdef USE_BUMPMAP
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xy=`#define PI 3.141592653589793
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
} // validated`,yy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_y=`vec3 transformedNormal = objectNormal;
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
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,by=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,By=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zy=`uniform bool receiveShadow;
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
#endif`,ky=`#ifdef USE_ENVMAP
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
#endif`,Gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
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
#endif`,qy=`struct PhysicalMaterial {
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
}`,Yy=`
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,$y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,__=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L_=`float getShadowMask() {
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
}`,D_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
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
}`,tM=`#if DEPTH_PACKING == 3200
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
}`,eM=`#define DISTANCE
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
}`,nM=`#define DISTANCE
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`uniform float scale;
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
}`,oM=`uniform vec3 diffuse;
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
}`,aM=`#include <common>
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#define LAMBERT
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
}`,hM=`#define LAMBERT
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
}`,uM=`#define MATCAP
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
}`,fM=`#define MATCAP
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
}`,dM=`#define NORMAL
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
}`,pM=`#define NORMAL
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
}`,mM=`#define PHONG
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
}`,gM=`#define PHONG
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
}`,xM=`#define STANDARD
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
}`,_M=`#define TOON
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
}`,MM=`#define TOON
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
}`,vM=`uniform float size;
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
}`,bM=`uniform vec3 diffuse;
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
}`,SM=`#include <common>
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
}`,wM=`uniform vec3 color;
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
}`,TM=`uniform float rotation;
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
}`,EM=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Z1,alphahash_pars_fragment:$1,alphamap_fragment:J1,alphamap_pars_fragment:K1,alphatest_fragment:j1,alphatest_pars_fragment:Q1,aomap_fragment:ty,aomap_pars_fragment:ey,batching_pars_vertex:ny,batching_vertex:iy,begin_vertex:sy,beginnormal_vertex:ry,bsdfs:oy,iridescence_fragment:ay,bumpmap_pars_fragment:ly,clipping_planes_fragment:cy,clipping_planes_pars_fragment:hy,clipping_planes_pars_vertex:uy,clipping_planes_vertex:fy,color_fragment:dy,color_pars_fragment:py,color_pars_vertex:my,color_vertex:gy,common:xy,cube_uv_reflection_fragment:yy,defaultnormal_vertex:_y,displacementmap_pars_vertex:My,displacementmap_vertex:vy,emissivemap_fragment:by,emissivemap_pars_fragment:Sy,colorspace_fragment:wy,colorspace_pars_fragment:Ty,envmap_fragment:Ey,envmap_common_pars_fragment:Ay,envmap_pars_fragment:Cy,envmap_pars_vertex:Ry,envmap_physical_pars_fragment:ky,envmap_vertex:Iy,fog_vertex:Py,fog_pars_vertex:Ly,fog_fragment:Dy,fog_pars_fragment:Uy,gradientmap_pars_fragment:Ny,lightmap_pars_fragment:Fy,lights_lambert_fragment:By,lights_lambert_pars_fragment:Oy,lights_pars_begin:zy,lights_toon_fragment:Gy,lights_toon_pars_fragment:Vy,lights_phong_fragment:Hy,lights_phong_pars_fragment:Wy,lights_physical_fragment:Xy,lights_physical_pars_fragment:qy,lights_fragment_begin:Yy,lights_fragment_maps:Zy,lights_fragment_end:$y,logdepthbuf_fragment:Jy,logdepthbuf_pars_fragment:Ky,logdepthbuf_pars_vertex:jy,logdepthbuf_vertex:Qy,map_fragment:t_,map_pars_fragment:e_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:o_,morphcolor_vertex:a_,morphnormal_vertex:l_,morphtarget_pars_vertex:c_,morphtarget_vertex:h_,normal_fragment_begin:u_,normal_fragment_maps:f_,normal_pars_fragment:d_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:__,iridescence_pars_fragment:M_,opaque_fragment:v_,packing:b_,premultiplied_alpha_fragment:S_,project_vertex:w_,dithering_fragment:T_,dithering_pars_fragment:E_,roughnessmap_fragment:A_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:I_,shadowmap_vertex:P_,shadowmask_pars_fragment:L_,skinbase_vertex:D_,skinning_pars_vertex:U_,skinning_vertex:N_,skinnormal_vertex:F_,specularmap_fragment:B_,specularmap_pars_fragment:O_,tonemapping_fragment:z_,tonemapping_pars_fragment:k_,transmission_fragment:G_,transmission_pars_fragment:V_,uv_pars_fragment:H_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:q_,background_vert:Y_,background_frag:Z_,backgroundCube_vert:$_,backgroundCube_frag:J_,cube_vert:K_,cube_frag:j_,depth_vert:Q_,depth_frag:tM,distanceRGBA_vert:eM,distanceRGBA_frag:nM,equirect_vert:iM,equirect_frag:sM,linedashed_vert:rM,linedashed_frag:oM,meshbasic_vert:aM,meshbasic_frag:lM,meshlambert_vert:cM,meshlambert_frag:hM,meshmatcap_vert:uM,meshmatcap_frag:fM,meshnormal_vert:dM,meshnormal_frag:pM,meshphong_vert:mM,meshphong_frag:gM,meshphysical_vert:xM,meshphysical_frag:yM,meshtoon_vert:_M,meshtoon_frag:MM,points_vert:vM,points_frag:bM,shadow_vert:SM,shadow_frag:wM,sprite_vert:TM,sprite_frag:EM},yt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},gi={basic:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new rt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:cn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:cn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new rt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:cn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:cn([yt.points,yt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:cn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:cn([yt.common,yt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:cn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:cn([yt.sprite,yt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:cn([yt.common,yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:cn([yt.lights,yt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};gi.physical={uniforms:cn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Zc={r:0,b:0,g:0},Vs=new ti,AM=new ae;function CM(n,t,e,i,s,r,o){let a=new rt(0),c=r===!0?0:1,l,h,u=null,p=0,d=null;function y(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function g(x){let M=!1,S=y(x);S===null?f(a,c):S&&S.isColor&&(f(S,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,M){let S=y(M);S&&(S.isCubeTexture||S.mapping===ga)?(h===void 0&&(h=new re(new We(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Gs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vs.copy(M.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(AM.makeRotationFromEuler(Vs)),h.material.toneMapped=me.getTransfer(S.colorSpace)!==Me,(u!==S||p!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,p=S.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new re(new sn(2,2),new vn({name:"BackgroundMaterial",uniforms:Gs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=me.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,p=S.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,M){x.getRGB(Zc,tf(n)),i.buffers.color.setClear(Zc.r,Zc.g,Zc.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:g,addToRenderList:m,dispose:_}}function RM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(b,R,U,F,V){let k=!1,H=u(F,U,R);r!==H&&(r=H,l(r.object)),k=d(b,F,U,V),k&&y(b,F,U,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(b,R,U,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,R,U){let F=U.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let k=V[R.id];k===void 0&&(k={},V[R.id]=k);let H=k[F];return H===void 0&&(H=p(c()),k[F]=H),H}function p(b){let R=[],U=[],F=[];for(let V=0;V<e;V++)R[V]=0,U[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,R,U,F){let V=r.attributes,k=R.attributes,H=0,j=U.getAttributes();for(let B in j)if(j[B].location>=0){let dt=V[B],ft=k[B];if(ft===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),dt===void 0||dt.attribute!==ft||ft&&dt.data!==ft.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function y(b,R,U,F){let V={},k=R.attributes,H=0,j=U.getAttributes();for(let B in j)if(j[B].location>=0){let dt=k[B];dt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor));let ft={};ft.attribute=dt,dt&&dt.data&&(ft.data=dt.data),V[B]=ft,H++}r.attributes=V,r.attributesNum=H,r.index=F}function g(){let b=r.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function m(b){f(b,0)}function f(b,R){let U=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;U[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),V[b]!==R&&(n.vertexAttribDivisor(b,R),V[b]=R)}function _(){let b=r.newAttributes,R=r.enabledAttributes;for(let U=0,F=R.length;U<F;U++)R[U]!==b[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function x(b,R,U,F,V,k,H){H===!0?n.vertexAttribIPointer(b,R,U,V,k):n.vertexAttribPointer(b,R,U,F,V,k)}function M(b,R,U,F){g();let V=F.attributes,k=U.getAttributes(),H=R.defaultAttributeValues;for(let j in k){let B=k[j];if(B.location>=0){let st=V[j];if(st===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){let dt=st.normalized,ft=st.itemSize,Bt=t.get(st);if(Bt===void 0)continue;let ne=Bt.buffer,Jt=Bt.type,Ht=Bt.bytesPerElement,Z=Jt===n.INT||Jt===n.UNSIGNED_INT||st.gpuType===dc;if(st.isInterleavedBufferAttribute){let et=st.data,wt=et.stride,Nt=st.offset;if(et.isInstancedInterleavedBuffer){for(let Rt=0;Rt<B.locationSize;Rt++)f(B.location+Rt,et.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Rt=0;Rt<B.locationSize;Rt++)m(B.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Rt=0;Rt<B.locationSize;Rt++)x(B.location+Rt,ft/B.locationSize,Jt,dt,wt*Ht,(Nt+ft/B.locationSize*Rt)*Ht,Z)}else{if(st.isInstancedBufferAttribute){for(let et=0;et<B.locationSize;et++)f(B.location+et,st.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let et=0;et<B.locationSize;et++)m(B.location+et);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let et=0;et<B.locationSize;et++)x(B.location+et,ft/B.locationSize,Jt,dt,ft*Ht,ft/B.locationSize*et*Ht,Z)}}else if(H!==void 0){let dt=H[j];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(B.location,dt);break;case 3:n.vertexAttrib3fv(B.location,dt);break;case 4:n.vertexAttrib4fv(B.location,dt);break;default:n.vertexAttrib1fv(B.location,dt)}}}}_()}function S(){A();for(let b in i){let R=i[b];for(let U in R){let F=R[U];for(let V in F)h(F[V].object),delete F[V];delete R[U]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let U in R){let F=R[U];for(let V in F)h(F[V].object),delete F[V];delete R[U]}delete i[b.id]}function T(b){for(let R in i){let U=i[R];if(U[b.id]===void 0)continue;let F=U[b.id];for(let V in F)h(F[V].object),delete F[V];delete U[b.id]}}function A(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function IM(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let y=0;y<u;y++)d+=h[y];e.update(d,i,1)}function c(l,h,u,p){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let y=0;y<l.length;y++)o(l[y],h[y],p[y]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,u);let y=0;for(let g=0;g<u;g++)y+=h[g]*p[g];e.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function PM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Dn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==si&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vn&&!A)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=y>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:S,maxSamples:w}}function LM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new On,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let y=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||y===null||y.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,x=_*4,M=f.clippingState||null;c.value=M,M=h(y,p,x,d);for(let S=0;S!==x;++S)M[S]=e[S];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,d,y){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,y!==!0||m===null){let f=d+g*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,M=d;x!==g;++x,M+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function DM(n){let t=new WeakMap;function e(o,a){return a===zr?o.mapping=zs:a===uc&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zr||a===uc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Nl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var qr=4,_0=[.125,.215,.35,.446,.526,.582],Xs=20,of=new fa,M0=new rt,af=null,lf=0,cf=0,hf=!1,Ws=(1+Math.sqrt(5))/2,Xr=1/Ws,v0=[new P(-Ws,Xr,0),new P(Ws,Xr,0),new P(-Xr,0,Ws),new P(Xr,0,Ws),new P(0,Ws,-Xr),new P(0,Ws,Xr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],UM=new P,Zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=UM}=r;af=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(af,lf,cf),this._renderer.xr.enabled=hf,t.scissorTest=!1,$c(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),af=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Gr,format:Dn,colorSpace:Ls,depthBuffer:!1},s=b0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=b0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=NM(r)),this._blurMaterial=FM(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,of)}_sceneToCubeUV(t,e,i,s,r){let c=new on(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(M0),u.toneMapping=ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Re({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new re(new We,g),f=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,f=!0):(g.color.copy(M0),f=!0);for(let x=0;x<6;x++){let M=x%3;M===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):M===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let S=this._cubeSize;$c(s,M*S,x>2?S:0,S,S),u.setRenderTarget(s),f&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===zs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;$c(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,of)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=v0[(s-r-1)%v0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xs-1),g=r/y,m=isFinite(r)?1+Math.floor(h*g):Xs;m>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xs}`);let f=[],_=0;for(let T=0;T<Xs;++T){let A=T/g,v=Math.exp(-A*A/2);f.push(v),T===0?_+=v:T<m&&(_+=2*v)}for(let T=0;T<f.length;T++)f[T]=f[T]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=y,p.mipInt.value=x-i;let M=this._sizeLods[s],S=3*M*(s>x-qr?s-x+qr:0),w=4*(this._cubeSize-M);$c(e,S,w,3*M,2*M),c.setRenderTarget(e),c.render(u,of)}};function NM(n){let t=[],e=[],i=[],s=n,r=n-qr+1+_0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-qr?c=_0[o-n+qr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,y=6,g=3,m=2,f=1,_=new Float32Array(g*y*d),x=new Float32Array(m*y*d),M=new Float32Array(f*y*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,A=w>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(v,g*y*w),x.set(p,m*y*w);let b=[w,w,w,w,w,w];M.set(b,f*y*w)}let S=new de;S.setAttribute("position",new ge(_,g)),S.setAttribute("uv",new ge(x,m)),S.setAttribute("faceIndex",new ge(M,f)),t.push(S),s>qr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function b0(n,t,e){let i=new di(n,t,e);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $c(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function FM(n,t,e){let i=new Float32Array(Xs),s=new P(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mf(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function S0(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mf(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function w0(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Mf(){return`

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
	`}function BM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===zr||c===uc,h=c===zs||c===ks;if(l||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Zr(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Zr(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function OM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function zM(n,t,e,i){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(u){let p=u.attributes;for(let d in p)t.update(p[d],n.ARRAY_BUFFER)}function l(u){let p=[],d=u.index,y=u.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let x=0,M=_.length;x<M;x+=3){let S=_[x+0],w=_[x+1],T=_[x+2];p.push(S,w,w,T,T,S)}}else if(y!==void 0){let _=y.array;g=y.version;for(let x=0,M=_.length/3-1;x<M;x+=3){let S=x+0,w=x+1,T=x+2;p.push(S,w,w,T,T,S)}}else return;let m=new(Qu(p)?ko:zo)(p,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function kM(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function l(p,d,y){y!==0&&(n.drawElementsInstanced(i,d,r,p*o,y),e.update(d,i,y))}function h(p,d,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,y);let m=0;for(let f=0;f<y;f++)m+=d[f];e.update(m,i,1)}function u(p,d,y,g){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,d[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,g,0,y);let f=0;for(let _=0;_<y;_++)f+=d[_]*g[_];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function GM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function VM(n,t,e){let i=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let v=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;d===!0&&(x=1),y===!0&&(x=2),g===!0&&(x=3);let M=a.attributes.position.count*x,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*S*4*u),T=new Oo(w,M,S,u);T.type=Vn,T.needsUpdate=!0;let A=x*4;for(let b=0;b<u;b++){let R=m[b],U=f[b],F=_[b],V=M*S*4*b;for(let k=0;k<R.count;k++){let H=k*A;d===!0&&(s.fromBufferAttribute(R,k),w[V+H+0]=s.x,w[V+H+1]=s.y,w[V+H+2]=s.z,w[V+H+3]=0),y===!0&&(s.fromBufferAttribute(U,k),w[V+H+4]=s.x,w[V+H+5]=s.y,w[V+H+6]=s.z,w[V+H+7]=0),g===!0&&(s.fromBufferAttribute(F,k),w[V+H+8]=s.x,w[V+H+9]=s.y,w[V+H+10]=s.z,w[V+H+11]=F.itemSize===4?s.w:1)}}p={count:u,texture:T,size:new $(M,S)},i.set(a,p),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let y=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function HM(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var H0=new je,T0=new $o(1,1),W0=new Oo,X0=new Dl,q0=new Vo,E0=[],A0=[],C0=new Float32Array(16),R0=new Float32Array(9),I0=new Float32Array(4);function $r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=E0[s];if(r===void 0&&(r=new Float32Array(s),E0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jc(n,t){let e=A0[t];e===void 0&&(e=new Int32Array(t),A0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function WM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function XM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function qM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function YM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function ZM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;I0.set(i),n.uniformMatrix2fv(this.addr,!1,I0),tn(e,i)}}function $M(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;R0.set(i),n.uniformMatrix3fv(this.addr,!1,R0),tn(e,i)}}function JM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;C0.set(i),n.uniformMatrix4fv(this.addr,!1,C0),tn(e,i)}}function KM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function jM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function QM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(T0.compareFunction=$u,r=T0):r=H0,e.setTexture2D(t||r,s)}function ov(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||X0,s)}function av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||q0,s)}function lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||W0,s)}function cv(n){switch(n){case 5126:return WM;case 35664:return XM;case 35665:return qM;case 35666:return YM;case 35674:return ZM;case 35675:return $M;case 35676:return JM;case 5124:case 35670:return KM;case 35667:case 35671:return jM;case 35668:case 35672:return QM;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(n,t){n.uniform1fv(this.addr,t)}function uv(n,t){let e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function fv(n,t){let e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function dv(n,t){let e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function pv(n,t){let e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function mv(n,t){let e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function gv(n,t){let e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function xv(n,t){n.uniform1iv(this.addr,t)}function yv(n,t){n.uniform2iv(this.addr,t)}function _v(n,t){n.uniform3iv(this.addr,t)}function Mv(n,t){n.uniform4iv(this.addr,t)}function vv(n,t){n.uniform1uiv(this.addr,t)}function bv(n,t){n.uniform2uiv(this.addr,t)}function Sv(n,t){n.uniform3uiv(this.addr,t)}function wv(n,t){n.uniform4uiv(this.addr,t)}function Tv(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||H0,r[o])}function Ev(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||X0,r[o])}function Av(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||q0,r[o])}function Cv(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||W0,r[o])}function Rv(n){switch(n){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return _v;case 35669:case 35673:return Mv;case 5125:return vv;case 36294:return bv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}var ff=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cv(e.type)}},df=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},uf=/(\w+)(\])?(\[|\.)?/g;function P0(n,t){n.seq.push(t),n.map[t.id]=t}function Iv(n,t,e){let i=n.name,s=i.length;for(uf.lastIndex=0;;){let r=uf.exec(i),o=uf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){P0(e,l===void 0?new ff(a,n,t):new df(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new pf(a),P0(e,u)),e=u}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Iv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function L0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Pv=37297,Lv=0;function Dv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var D0=new te;function Uv(n){me._getMatrix(D0,me.workingColorSpace,n);let t=`mat3( ${D0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case No:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function U0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Dv(n.getShaderSource(t),a)}else return r}function Nv(n,t){let e=Uv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fv(n,t){let e;switch(t){case Xp:e="Linear";break;case qp:e="Reinhard";break;case Yp:e="Cineon";break;case hc:e="ACESFilmic";break;case $p:e="AgX";break;case Jp:e="Neutral";break;case Zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new P;function Bv(){me.getLuminanceCoefficients(Jc);let n=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function zv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ba(n){return n!==""}function N0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function F0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(n){return n.replace(Gv,Hv)}var Vv=new Map;function Hv(n,t){let e=oe[t];if(e===void 0){let i=Vv.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return mf(e)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function B0(n){return n.replace(Wv,Xv)}function Xv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function O0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function qv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ma?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===wp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Yv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zs:case ks:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function $v(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zu:t="ENVMAP_BLENDING_MULTIPLY";break;case Hp:t="ENVMAP_BLENDING_MIX";break;case Wp:t="ENVMAP_BLENDING_ADD";break}return t}function Jv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Kv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=qv(e),l=Yv(e),h=Zv(e),u=$v(e),p=Jv(e),d=Ov(e),y=zv(r),g=s.createProgram(),m,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ba).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ba).join(`
`),f.length>0&&(f+=`
`)):(m=[O0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),f=[O0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?oe.tonemapping_pars_fragment:"",e.toneMapping!==ki?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Nv("linearToOutputTexel",e.outputColorSpace),Bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),o=mf(o),o=N0(o,e),o=F0(o,e),a=mf(a),a=N0(a,e),a=F0(a,e),o=B0(o),a=B0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=_+m+o,M=_+f+a,S=L0(s,s.VERTEX_SHADER,x),w=L0(s,s.FRAGMENT_SHADER,M);s.attachShader(g,S),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(w)||"",k=U.trim(),H=F.trim(),j=V.trim(),B=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,w);else{let dt=U0(s,S,"vertex"),ft=U0(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+dt+`
`+ft)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||j==="")&&(st=!1);st&&(R.diagnostics={runnable:B,programLog:k,vertexShader:{log:H,prefix:m},fragmentShader:{log:j,prefix:f}})}s.deleteShader(S),s.deleteShader(w),A=new Yr(s,g),v=kv(s,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,Pv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var jv=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xf(t),e.set(t,i)),i}},xf=class{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}};function Qv(n,t,e,i,s,r,o){let a=new Rr,c=new gf,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,R,U,F){let V=U.fog,k=F.geometry,H=v.isMeshStandardMaterial?U.environment:null,j=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),B=j&&j.mapping===ga?j.image.height:null,st=y[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let dt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ft=dt!==void 0?dt.length:0,Bt=0;k.morphAttributes.position!==void 0&&(Bt=1),k.morphAttributes.normal!==void 0&&(Bt=2),k.morphAttributes.color!==void 0&&(Bt=3);let ne,Jt,Ht,Z;if(st){let ye=gi[st];ne=ye.vertexShader,Jt=ye.fragmentShader}else ne=v.vertexShader,Jt=v.fragmentShader,c.update(v),Ht=c.getVertexShaderID(v),Z=c.getFragmentShaderID(v);let et=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Nt=F.isInstancedMesh===!0,Rt=F.isBatchedMesh===!0,he=!!v.map,Ae=!!v.matcap,D=!!j,it=!!v.aoMap,Q=!!v.lightMap,K=!!v.bumpMap,J=!!v.normalMap,mt=!!v.displacementMap,ot=!!v.emissiveMap,gt=!!v.metalnessMap,jt=!!v.roughnessMap,Kt=v.anisotropy>0,I=v.clearcoat>0,E=v.dispersion>0,G=v.iridescence>0,q=v.sheen>0,nt=v.transmission>0,Y=Kt&&!!v.anisotropyMap,Dt=I&&!!v.clearcoatMap,pt=I&&!!v.clearcoatNormalMap,It=I&&!!v.clearcoatRoughnessMap,Pt=G&&!!v.iridescenceMap,at=G&&!!v.iridescenceThicknessMap,bt=q&&!!v.sheenColorMap,Xt=q&&!!v.sheenRoughnessMap,Ut=!!v.specularMap,_t=!!v.specularColorMap,ee=!!v.specularIntensityMap,N=nt&&!!v.transmissionMap,ut=nt&&!!v.thicknessMap,xt=!!v.gradientMap,Et=!!v.alphaMap,lt=v.alphaTest>0,tt=!!v.alphaHash,Lt=!!v.extensions,Qt=ki;v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Qt=n.toneMapping);let Ce={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:ne,fragmentShader:Jt,defines:v.defines,customVertexShaderID:Ht,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&F._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&F.instanceColor!==null,instancingMorph:Nt&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ls,alphaToCoverage:!!v.alphaToCoverage,map:he,matcap:Ae,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:B,aoMap:it,lightMap:Q,bumpMap:K,normalMap:J,displacementMap:p&&mt,emissiveMap:ot,normalMapObjectSpace:J&&v.normalMapType===e0,normalMapTangentSpace:J&&v.normalMapType===Zu,metalnessMap:gt,roughnessMap:jt,anisotropy:Kt,anisotropyMap:Y,clearcoat:I,clearcoatMap:Dt,clearcoatNormalMap:pt,clearcoatRoughnessMap:It,dispersion:E,iridescence:G,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:q,sheenColorMap:bt,sheenRoughnessMap:Xt,specularMap:Ut,specularColorMap:_t,specularIntensityMap:ee,transmission:nt,transmissionMap:N,thicknessMap:ut,gradientMap:xt,opaque:v.transparent===!1&&v.blending===Is&&v.alphaToCoverage===!1,alphaMap:Et,alphaTest:lt,alphaHash:tt,combine:v.combine,mapUv:he&&g(v.map.channel),aoMapUv:it&&g(v.aoMap.channel),lightMapUv:Q&&g(v.lightMap.channel),bumpMapUv:K&&g(v.bumpMap.channel),normalMapUv:J&&g(v.normalMap.channel),displacementMapUv:mt&&g(v.displacementMap.channel),emissiveMapUv:ot&&g(v.emissiveMap.channel),metalnessMapUv:gt&&g(v.metalnessMap.channel),roughnessMapUv:jt&&g(v.roughnessMap.channel),anisotropyMapUv:Y&&g(v.anisotropyMap.channel),clearcoatMapUv:Dt&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:pt&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&g(v.sheenRoughnessMap.channel),specularMapUv:Ut&&g(v.specularMap.channel),specularColorMapUv:_t&&g(v.specularColorMap.channel),specularIntensityMapUv:ee&&g(v.specularIntensityMap.channel),transmissionMapUv:N&&g(v.transmissionMap.channel),thicknessMapUv:ut&&g(v.thicknessMap.channel),alphaMapUv:Et&&g(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(J||Kt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(he||Et),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:he&&v.map.isVideoTexture===!0&&me.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:ot&&v.emissiveMap.isVideoTexture===!0&&me.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ie,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function f(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(_(b,v),x(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let b=y[v.type],R;if(b){let U=gi[b];R=f0.clone(U.uniforms)}else R=v.uniforms;return R}function S(v,b){let R;for(let U=0,F=h.length;U<F;U++){let V=h[U];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new Kv(n,b,v,r),h.push(R)),R}function w(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function T(v){c.remove(v)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:A}}function tb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function eb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function z0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function k0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,d,y,g,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=y,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function a(u,p,d,y,g,m){let f=o(u,p,d,y,g,m);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(u,p,d,y,g,m){let f=o(u,p,d,y,g,m);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,p){e.length>1&&e.sort(u||eb),i.length>1&&i.sort(p||z0),s.length>1&&s.sort(p||z0)}function h(){for(let u=t,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function nb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new k0,n.set(i,[o])):s>=r.length?(o=new k0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ib(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new rt};break;case"SpotLight":e={position:new P,direction:new P,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function sb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rb=0;function ob(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ab(n){let t=new ib,e=sb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new ae,o=new ae;function a(l){let h=0,u=0,p=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,y=0,g=0,m=0,f=0,_=0,x=0,M=0,S=0,w=0,T=0;l.sort(ob);for(let v=0,b=l.length;v<b;v++){let R=l[v],U=R.color,F=R.intensity,V=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*F,u+=U.g*F,p+=U.b*F;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],F);T++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,B=e.get(R);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=H,d++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(U).multiplyScalar(F),H.distance=V,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[g]=H;let j=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[g]=j.matrix,R.castShadow){let B=e.get(R);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=k,M++}g++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(U).multiplyScalar(F),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=H,m++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let j=R.shadow,B=e.get(R);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,i.pointShadow[y]=B,i.pointShadowMap[y]=k,i.pointShadowMatrix[y]=R.shadow.matrix,x++}i.point[y]=H,y++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(F),H.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[f]=H,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==d||A.pointLength!==y||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==M||A.numSpotMaps!==S||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=y,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,A.directionalLength=d,A.pointLength=y,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=M,A.numSpotMaps=S,A.numLightProbes=T,i.version=rb++)}function c(l,h){let u=0,p=0,d=0,y=0,g=0,m=h.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let x=l[f];if(x.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(x.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function G0(n){let t=new ab(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new G0(n),t.set(s,[a])):r>=o.length?(a=new G0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`;function ub(n,t,e){let i=new Ur,s=new $,r=new $,o=new Se,a=new Wl({depthPacking:t0}),c=new Xl,l={},h=e.maxTextureSize,u={[Fi]:mn,[mn]:Fi,[Ie]:Ie},p=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:cb,fragmentShader:hb}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let y=new de;y.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new re(y,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let f=this.type;this.render=function(w,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(zi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=f!==pi&&this.type===pi,V=f===pi&&this.type!==pi;for(let k=0,H=w.length;k<H;k++){let j=w[k],B=j.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let st=B.getFrameExtents();if(s.multiply(st),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,B.mapSize.y=r.y)),B.map===null||F===!0||V===!0){let ft=this.type!==pi?{minFilter:Mn,magFilter:Mn}:{};B.map!==null&&B.map.dispose(),B.map=new di(s.x,s.y,ft),B.map.texture.name=j.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let dt=B.getViewportCount();for(let ft=0;ft<dt;ft++){let Bt=B.getViewport(ft);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),U.viewport(o),B.updateMatrices(j,ft),i=B.getFrustum(),M(T,A,B.camera,j,this.type)}B.isPointLightShadow!==!0&&this.type===pi&&_(B,A),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,b,R)};function _(w,T){let A=t.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new di(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,A,p,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,A,d,g,null)}function x(w,T,A,v){let b=null,R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=b.uuid,F=T.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let k=V[F];k===void 0&&(k=b.clone(),V[F]=k,T.addEventListener("dispose",S)),b=k}if(b.visible=T.visible,b.wireframe=T.wireframe,v===pi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=n.properties.get(b);U.light=A}return b}function M(w,T,A,v,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===pi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let F=t.update(w),V=w.material;if(Array.isArray(V)){let k=F.groups;for(let H=0,j=k.length;H<j;H++){let B=k[H],st=V[B.materialIndex];if(st&&st.visible){let dt=x(w,st,v,b);w.onBeforeShadow(n,w,T,A,F,dt,B),n.renderBufferDirect(A,null,F,dt,w,B),w.onAfterShadow(n,w,T,A,F,dt,B)}}}else if(V.visible){let k=x(w,V,v,b);w.onBeforeShadow(n,w,T,A,F,k,null),n.renderBufferDirect(A,null,F,k,w,null),w.onAfterShadow(n,w,T,A,F,k,null)}}let U=w.children;for(let F=0,V=U.length;F<V;F++)M(U[F],T,A,v,b)}function S(w){w.target.removeEventListener("dispose",S);for(let A in l){let v=l[A],b=w.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var fb={[ic]:sc,[rc]:lc,[oc]:cc,[Ps]:ac,[sc]:ic,[lc]:rc,[cc]:oc,[ac]:Ps};function db(n,t){function e(){let N=!1,ut=new Se,xt=null,Et=new Se(0,0,0,0);return{setMask:function(lt){xt!==lt&&!N&&(n.colorMask(lt,lt,lt,lt),xt=lt)},setLocked:function(lt){N=lt},setClear:function(lt,tt,Lt,Qt,Ce){Ce===!0&&(lt*=Qt,tt*=Qt,Lt*=Qt),ut.set(lt,tt,Lt,Qt),Et.equals(ut)===!1&&(n.clearColor(lt,tt,Lt,Qt),Et.copy(ut))},reset:function(){N=!1,xt=null,Et.set(-1,0,0,0)}}}function i(){let N=!1,ut=!1,xt=null,Et=null,lt=null;return{setReversed:function(tt){if(ut!==tt){let Lt=t.get("EXT_clip_control");tt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ut=tt;let Qt=lt;lt=null,this.setClear(Qt)}},getReversed:function(){return ut},setTest:function(tt){tt?et(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(tt){xt!==tt&&!N&&(n.depthMask(tt),xt=tt)},setFunc:function(tt){if(ut&&(tt=fb[tt]),Et!==tt){switch(tt){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case ac:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=tt}},setLocked:function(tt){N=tt},setClear:function(tt){lt!==tt&&(ut&&(tt=1-tt),n.clearDepth(tt),lt=tt)},reset:function(){N=!1,xt=null,Et=null,lt=null,ut=!1}}}function s(){let N=!1,ut=null,xt=null,Et=null,lt=null,tt=null,Lt=null,Qt=null,Ce=null;return{setTest:function(ye){N||(ye?et(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(ye){ut!==ye&&!N&&(n.stencilMask(ye),ut=ye)},setFunc:function(ye,Ci,ui){(xt!==ye||Et!==Ci||lt!==ui)&&(n.stencilFunc(ye,Ci,ui),xt=ye,Et=Ci,lt=ui)},setOp:function(ye,Ci,ui){(tt!==ye||Lt!==Ci||Qt!==ui)&&(n.stencilOp(ye,Ci,ui),tt=ye,Lt=Ci,Qt=ui)},setLocked:function(ye){N=ye},setClear:function(ye){Ce!==ye&&(n.clearStencil(ye),Ce=ye)},reset:function(){N=!1,ut=null,xt=null,Et=null,lt=null,tt=null,Lt=null,Qt=null,Ce=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],y=null,g=!1,m=null,f=null,_=null,x=null,M=null,S=null,w=null,T=new rt(0,0,0),A=0,v=!1,b=null,R=null,U=null,F=null,V=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=j>=2);let st=null,dt={},ft=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),ne=new Se().fromArray(ft),Jt=new Se().fromArray(Bt);function Ht(N,ut,xt,Et){let lt=new Uint8Array(4),tt=n.createTexture();n.bindTexture(N,tt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<xt;Lt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(ut+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return tt}let Z={};Z[n.TEXTURE_2D]=Ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(n.DEPTH_TEST),o.setFunc(Ps),K(!1),J(Nu),et(n.CULL_FACE),it(zi);function et(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function wt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Nt(N,ut){return u[N]!==ut?(n.bindFramebuffer(N,ut),u[N]=ut,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ut),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function Rt(N,ut){let xt=d,Et=!1;if(N){xt=p.get(ut),xt===void 0&&(xt=[],p.set(ut,xt));let lt=N.textures;if(xt.length!==lt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,Lt=lt.length;tt<Lt;tt++)xt[tt]=n.COLOR_ATTACHMENT0+tt;xt.length=lt.length,Et=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(xt)}function he(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let Ae={[os]:n.FUNC_ADD,[Ep]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};Ae[Cp]=n.MIN,Ae[Rp]=n.MAX;let D={[Ip]:n.ZERO,[Pp]:n.ONE,[Lp]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[Op]:n.SRC_ALPHA_SATURATE,[Fp]:n.DST_COLOR,[Up]:n.DST_ALPHA,[Dp]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[Bp]:n.ONE_MINUS_DST_COLOR,[Np]:n.ONE_MINUS_DST_ALPHA,[zp]:n.CONSTANT_COLOR,[kp]:n.ONE_MINUS_CONSTANT_COLOR,[Gp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function it(N,ut,xt,Et,lt,tt,Lt,Qt,Ce,ye){if(N===zi){g===!0&&(wt(n.BLEND),g=!1);return}if(g===!1&&(et(n.BLEND),g=!0),N!==Tp){if(N!==m||ye!==v){if((f!==os||M!==os)&&(n.blendEquation(n.FUNC_ADD),f=os,M=os),ye)switch(N){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fu:n.blendFunc(n.ONE,n.ONE);break;case Bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,x=null,S=null,w=null,T.set(0,0,0),A=0,m=N,v=ye}return}lt=lt||ut,tt=tt||xt,Lt=Lt||Et,(ut!==f||lt!==M)&&(n.blendEquationSeparate(Ae[ut],Ae[lt]),f=ut,M=lt),(xt!==_||Et!==x||tt!==S||Lt!==w)&&(n.blendFuncSeparate(D[xt],D[Et],D[tt],D[Lt]),_=xt,x=Et,S=tt,w=Lt),(Qt.equals(T)===!1||Ce!==A)&&(n.blendColor(Qt.r,Qt.g,Qt.b,Ce),T.copy(Qt),A=Ce),m=N,v=!1}function Q(N,ut){N.side===Ie?wt(n.CULL_FACE):et(n.CULL_FACE);let xt=N.side===mn;ut&&(xt=!xt),K(xt),N.blending===Is&&N.transparent===!1?it(zi):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Et=N.stencilWrite;a.setTest(Et),Et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(N){b!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),b=N)}function J(N){N!==bp?(et(n.CULL_FACE),N!==R&&(N===Nu?n.cullFace(n.BACK):N===Sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),R=N}function mt(N){N!==U&&(H&&n.lineWidth(N),U=N)}function ot(N,ut,xt){N?(et(n.POLYGON_OFFSET_FILL),(F!==ut||V!==xt)&&(n.polygonOffset(ut,xt),F=ut,V=xt)):wt(n.POLYGON_OFFSET_FILL)}function gt(N){N?et(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function jt(N){N===void 0&&(N=n.TEXTURE0+k-1),st!==N&&(n.activeTexture(N),st=N)}function Kt(N,ut,xt){xt===void 0&&(st===null?xt=n.TEXTURE0+k-1:xt=st);let Et=dt[xt];Et===void 0&&(Et={type:void 0,texture:void 0},dt[xt]=Et),(Et.type!==N||Et.texture!==ut)&&(st!==xt&&(n.activeTexture(xt),st=xt),n.bindTexture(N,ut||Z[N]),Et.type=N,Et.texture=ut)}function I(){let N=dt[st];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function Xt(N){Jt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Jt.copy(N))}function Ut(N,ut){let xt=l.get(ut);xt===void 0&&(xt=new WeakMap,l.set(ut,xt));let Et=xt.get(N);Et===void 0&&(Et=n.getUniformBlockIndex(ut,N.name),xt.set(N,Et))}function _t(N,ut){let Et=l.get(ut).get(N);c.get(ut)!==Et&&(n.uniformBlockBinding(ut,Et,N.__bindingPointIndex),c.set(ut,Et))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,dt={},u={},p=new WeakMap,d=[],y=null,g=!1,m=null,f=null,_=null,x=null,M=null,S=null,w=null,T=new rt(0,0,0),A=0,v=!1,b=null,R=null,U=null,F=null,V=null,ne.set(0,0,n.canvas.width,n.canvas.height),Jt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:wt,bindFramebuffer:Nt,drawBuffers:Rt,useProgram:he,setBlending:it,setMaterial:Q,setFlipSided:K,setCullFace:J,setLineWidth:mt,setPolygonOffset:ot,setScissorTest:gt,activeTexture:jt,bindTexture:Kt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Pt,texImage3D:at,updateUBOMapping:Ut,uniformBlockBinding:_t,texStorage2D:pt,texStorage3D:It,texSubImage2D:q,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Dt,scissor:bt,viewport:Xt,reset:ee}}function pb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,E){return d?new OffscreenCanvas(I,E):Bo("canvas")}function g(I,E,G){let q=1,nt=Kt(I);if((nt.width>G||nt.height>G)&&(q=G/Math.max(nt.width,nt.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor(q*nt.width),Dt=Math.floor(q*nt.height);u===void 0&&(u=y(Y,Dt));let pt=E?y(Y,Dt):u;return pt.width=Y,pt.height=Dt,pt.getContext("2d").drawImage(I,0,0,Y,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+Dt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(I,E,G,q,nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=E;if(E===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let Dt=nt?No:me.getTransfer(q);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=Dt===Me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(I,E){let G;return I?E===null||E===ms||E===Vr?G=n.DEPTH24_STENCIL8:E===Vn?G=n.DEPTH32F_STENCIL8:E===kr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ms||E===Vr?G=n.DEPTH_COMPONENT24:E===Vn?G=n.DEPTH_COMPONENT32F:E===kr&&(G=n.DEPTH_COMPONENT16),G}function S(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==pn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){let E=I.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),b(E)}function A(I){let E=i.get(I);if(E.__webglInit===void 0)return;let G=I.source,q=p.get(G);if(q){let nt=q[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&v(I),Object.keys(q).length===0&&p.delete(G)}i.remove(I)}function v(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let G=I.source,q=p.get(G);delete q[E.__cacheKey],o.memory.textures--}function b(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let nt=0;nt<E.__webglFramebuffer[q].length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[q][nt]);else n.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)n.deleteFramebuffer(E.__webglFramebuffer[q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=I.textures;for(let q=0,nt=G.length;q<nt;q++){let Y=i.get(G[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(G[q])}i.remove(I)}let R=0;function U(){R=0}function F(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function V(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function k(I,E){let G=i.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function H(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Z(G,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function j(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Z(G,I,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function B(I,E){let G=i.get(I);if(I.version>0&&G.__version!==I.version){et(G,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let st={[as]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},dt={[Mn]:n.NEAREST,[jp]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[fc]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},ft={[n0]:n.NEVER,[l0]:n.ALWAYS,[i0]:n.LESS,[$u]:n.LEQUAL,[s0]:n.EQUAL,[a0]:n.GEQUAL,[r0]:n.GREATER,[o0]:n.NOTEQUAL};function Bt(I,E){if(E.type===Vn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===pn||E.magFilter===fc||E.magFilter===xa||E.magFilter===mi||E.minFilter===pn||E.minFilter===fc||E.minFilter===xa||E.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,st[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,st[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,st[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,dt[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==xa&&E.minFilter!==mi||E.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ne(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));let q=E.source,nt=p.get(q);nt===void 0&&(nt={},p.set(q,nt));let Y=V(E);if(Y!==I.__cacheKey){nt[Y]===void 0&&(nt[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[Y].usedTimes++;let Dt=nt[I.__cacheKey];Dt!==void 0&&(nt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&v(E)),I.__cacheKey=Y,I.__webglTexture=nt[Y].texture}return G}function Jt(I,E,G){return Math.floor(Math.floor(I/G)/E)}function Ht(I,E,G,q){let Y=I.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,q,E.data);else{Y.sort((at,bt)=>at.start-bt.start);let Dt=0;for(let at=1;at<Y.length;at++){let bt=Y[Dt],Xt=Y[at],Ut=bt.start+bt.count,_t=Jt(Xt.start,E.width,4),ee=Jt(bt.start,E.width,4);Xt.start<=Ut+1&&_t===ee&&Jt(Xt.start+Xt.count-1,E.width,4)===_t?bt.count=Math.max(bt.count,Xt.start+Xt.count-bt.start):(++Dt,Y[Dt]=Xt)}Y.length=Dt+1;let pt=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let at=0,bt=Y.length;at<bt;at++){let Xt=Y[at],Ut=Math.floor(Xt.start/4),_t=Math.ceil(Xt.count/4),ee=Ut%E.width,N=Math.floor(Ut/E.width),ut=_t,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,ee,N,ut,xt,G,q,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Z(I,E,G){let q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=n.TEXTURE_3D);let nt=ne(I,E),Y=E.source;e.bindTexture(q,I.__webglTexture,n.TEXTURE0+G);let Dt=i.get(Y);if(Y.version!==Dt.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let pt=me.getPrimaries(me.workingColorSpace),It=E.colorSpace===Gi?null:me.getPrimaries(E.colorSpace),Pt=E.colorSpace===Gi||pt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let at=g(E.image,!1,s.maxTextureSize);at=jt(E,at);let bt=r.convert(E.format,E.colorSpace),Xt=r.convert(E.type),Ut=x(E.internalFormat,bt,Xt,E.colorSpace,E.isVideoTexture);Bt(q,E);let _t,ee=E.mipmaps,N=E.isVideoTexture!==!0,ut=Dt.__version===void 0||nt===!0,xt=Y.dataReady,Et=S(E,at);if(E.isDepthTexture)Ut=M(E.format===Hr,E.type),ut&&(N?e.texStorage2D(n.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,bt,Xt,null));else if(E.isDataTexture)if(ee.length>0){N&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,Ut,ee[0].width,ee[0].height);for(let lt=0,tt=ee.length;lt<tt;lt++)_t=ee[lt],N?xt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,_t.width,_t.height,bt,Xt,_t.data):e.texImage2D(n.TEXTURE_2D,lt,Ut,_t.width,_t.height,0,bt,Xt,_t.data);E.generateMipmaps=!1}else N?(ut&&e.texStorage2D(n.TEXTURE_2D,Et,Ut,at.width,at.height),xt&&Ht(E,at,bt,Xt)):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,bt,Xt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Ut,ee[0].width,ee[0].height,at.depth);for(let lt=0,tt=ee.length;lt<tt;lt++)if(_t=ee[lt],E.format!==Dn)if(bt!==null)if(N){if(xt)if(E.layerUpdates.size>0){let Lt=rf(_t.width,_t.height,E.format,E.type);for(let Qt of E.layerUpdates){let Ce=_t.data.subarray(Qt*Lt/_t.data.BYTES_PER_ELEMENT,(Qt+1)*Lt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Qt,_t.width,_t.height,1,bt,Ce)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,_t.width,_t.height,at.depth,bt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Ut,_t.width,_t.height,at.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,_t.width,_t.height,at.depth,bt,Xt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Ut,_t.width,_t.height,at.depth,0,bt,Xt,_t.data)}else{N&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,Ut,ee[0].width,ee[0].height);for(let lt=0,tt=ee.length;lt<tt;lt++)_t=ee[lt],E.format!==Dn?bt!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,_t.width,_t.height,bt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Ut,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,_t.width,_t.height,bt,Xt,_t.data):e.texImage2D(n.TEXTURE_2D,lt,Ut,_t.width,_t.height,0,bt,Xt,_t.data)}else if(E.isDataArrayTexture)if(N){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Ut,at.width,at.height,at.depth),xt)if(E.layerUpdates.size>0){let lt=rf(at.width,at.height,E.format,E.type);for(let tt of E.layerUpdates){let Lt=at.data.subarray(tt*lt/at.data.BYTES_PER_ELEMENT,(tt+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,bt,Xt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Xt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,bt,Xt,at.data);else if(E.isData3DTexture)N?(ut&&e.texStorage3D(n.TEXTURE_3D,Et,Ut,at.width,at.height,at.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Xt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,bt,Xt,at.data);else if(E.isFramebufferTexture){if(ut)if(N)e.texStorage2D(n.TEXTURE_2D,Et,Ut,at.width,at.height);else{let lt=at.width,tt=at.height;for(let Lt=0;Lt<Et;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Ut,lt,tt,0,bt,Xt,null),lt>>=1,tt>>=1}}else if(ee.length>0){if(N&&ut){let lt=Kt(ee[0]);e.texStorage2D(n.TEXTURE_2D,Et,Ut,lt.width,lt.height)}for(let lt=0,tt=ee.length;lt<tt;lt++)_t=ee[lt],N?xt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,bt,Xt,_t):e.texImage2D(n.TEXTURE_2D,lt,Ut,bt,Xt,_t);E.generateMipmaps=!1}else if(N){if(ut){let lt=Kt(at);e.texStorage2D(n.TEXTURE_2D,Et,Ut,lt.width,lt.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Xt,at)}else e.texImage2D(n.TEXTURE_2D,0,Ut,bt,Xt,at);m(E)&&f(q),Dt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function et(I,E,G){if(E.image.length!==6)return;let q=ne(I,E),nt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let Y=i.get(nt);if(nt.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+G);let Dt=me.getPrimaries(me.workingColorSpace),pt=E.colorSpace===Gi?null:me.getPrimaries(E.colorSpace),It=E.colorSpace===Gi||Dt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,bt=[];for(let tt=0;tt<6;tt++)!Pt&&!at?bt[tt]=g(E.image[tt],!0,s.maxCubemapSize):bt[tt]=at?E.image[tt].image:E.image[tt],bt[tt]=jt(E,bt[tt]);let Xt=bt[0],Ut=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),ee=x(E.internalFormat,Ut,_t,E.colorSpace),N=E.isVideoTexture!==!0,ut=Y.__version===void 0||q===!0,xt=nt.dataReady,Et=S(E,Xt);Bt(n.TEXTURE_CUBE_MAP,E);let lt;if(Pt){N&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ee,Xt.width,Xt.height);for(let tt=0;tt<6;tt++){lt=bt[tt].mipmaps;for(let Lt=0;Lt<lt.length;Lt++){let Qt=lt[Lt];E.format!==Dn?Ut!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,0,0,Qt.width,Qt.height,Ut,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,ee,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,0,0,Qt.width,Qt.height,Ut,_t,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,ee,Qt.width,Qt.height,0,Ut,_t,Qt.data)}}}else{if(lt=E.mipmaps,N&&ut){lt.length>0&&Et++;let tt=Kt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ee,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,bt[tt].width,bt[tt].height,Ut,_t,bt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,bt[tt].width,bt[tt].height,0,Ut,_t,bt[tt].data);for(let Lt=0;Lt<lt.length;Lt++){let Ce=lt[Lt].image[tt].image;N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,0,0,Ce.width,Ce.height,Ut,_t,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,ee,Ce.width,Ce.height,0,Ut,_t,Ce.data)}}else{N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ut,_t,bt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,Ut,_t,bt[tt]);for(let Lt=0;Lt<lt.length;Lt++){let Qt=lt[Lt];N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,0,0,Ut,_t,Qt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,ee,Ut,_t,Qt.image[tt])}}}m(E)&&f(n.TEXTURE_CUBE_MAP),Y.__version=nt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function wt(I,E,G,q,nt,Y){let Dt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),It=x(G.internalFormat,Dt,pt,G.colorSpace),Pt=i.get(E),at=i.get(G);if(at.__renderTarget=E,!Pt.__hasExternalTextures){let bt=Math.max(1,E.width>>Y),Xt=Math.max(1,E.height>>Y);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Y,It,bt,Xt,E.depth,0,Dt,pt,null):e.texImage2D(nt,Y,It,bt,Xt,0,Dt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,nt,at.__webglTexture,0,mt(E)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,nt,at.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(I,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let q=E.depthTexture,nt=q&&q.isDepthTexture?q.type:null,Y=M(E.stencilBuffer,nt),Dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=mt(E);ot(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Y,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,I)}else{let q=E.textures;for(let nt=0;nt<q.length;nt++){let Y=q[nt],Dt=r.convert(Y.format,Y.colorSpace),pt=r.convert(Y.type),It=x(Y.internalFormat,Dt,pt,Y.colorSpace),Pt=mt(E);G&&ot(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,It,E.width,E.height):ot(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,It,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,It,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let nt=q.__webglTexture,Y=mt(E);if(E.depthTexture.format===Tr)ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Hr)ot(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function he(I){let E=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",nt)};q.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=q}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?Rt(E.__webglFramebuffer[0],I):Rt(E.__webglFramebuffer,I)}else if(G){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=n.createRenderbuffer(),Nt(E.__webglDepthbuffer[q],I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Nt(E.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(I,E,G){let q=i.get(I);E!==void 0&&wt(q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&he(I)}function D(I){let E=I.texture,G=i.get(I),q=i.get(E);I.addEventListener("dispose",T);let nt=I.textures,Y=I.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=E.version,o.memory.textures++),Y){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let It=0;It<E.mipmaps.length;It++)G.__webglFramebuffer[pt][It]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let pt=0,It=nt.length;pt<It;pt++){let Pt=i.get(nt[pt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ot(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){let It=nt[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let Pt=r.convert(It.format,It.colorSpace),at=r.convert(It.type),bt=x(It.internalFormat,Pt,at,It.colorSpace,I.isXRRenderTarget===!0),Xt=mt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,bt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)wt(G.__webglFramebuffer[pt][It],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It);else wt(G.__webglFramebuffer[pt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(E)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let pt=0,It=nt.length;pt<It;pt++){let Pt=nt[pt],at=i.get(Pt),bt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(bt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,at.__webglTexture),Bt(bt,Pt),wt(G.__webglFramebuffer,I,Pt,n.COLOR_ATTACHMENT0+pt,bt,0),m(Pt)&&f(bt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),Bt(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)wt(G.__webglFramebuffer[It],I,E,n.COLOR_ATTACHMENT0,pt,It);else wt(G.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,pt,0);m(E)&&f(pt),e.unbindTexture()}I.depthBuffer&&he(I)}function it(I){let E=I.textures;for(let G=0,q=E.length;G<q;G++){let nt=E[G];if(m(nt)){let Y=_(I),Dt=i.get(nt).__webglTexture;e.bindTexture(Y,Dt),f(Y),e.unbindTexture()}}}let Q=[],K=[];function J(I){if(I.samples>0){if(ot(I)===!1){let E=I.textures,G=I.width,q=I.height,nt=n.COLOR_BUFFER_BIT,Y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(I),pt=E.length>1;if(pt)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let It=I.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let at=i.get(E[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,nt,n.NEAREST),c===!0&&(Q.length=0,K.length=0,Q.push(n.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Q.push(Y),K.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let at=i.get(E[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function mt(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function gt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function jt(I,E){let G=I.colorSpace,q=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Ls&&G!==Gi&&(me.getTransfer(G)===Me?(q!==Dn||nt!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=B,this.rebindTextures=Ae,this.setupRenderTarget=D,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ot}function mb(n,t){function e(i,s=Gi){let r,o=me.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===ms)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Gr)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Dn)return n.RGBA;if(i===Tr)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===gc)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===Yu)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===ya||i===_a||i===Ma||i===va)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===vc||i===bc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wc||i===Tc||i===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wc||i===Tc)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Bc||i===Oc||i===zc||i===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===Xc||i===qc||i===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xb=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vn({vertexShader:gb,fragmentShader:xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,y=null,g=typeof XRWebGLBinding<"u",m=new yf,f={},_=e.getContextAttributes(),x=null,M=null,S=[],w=[],T=new $,A=null,v=new on;v.viewport=new Se;let b=new on;b.viewport=new Se;let R=[v,b],U=new nc,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=S[Z];return et===void 0&&(et=new Ir,S[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=S[Z];return et===void 0&&(et=new Ir,S[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=S[Z];return et===void 0&&(et=new Ir,S[Z]=et),et.getHandSpace()};function k(Z){let et=w.indexOf(Z.inputSource);if(et===-1)return;let wt=S[et];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,l||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<S.length;Z++){let et=w[Z];et!==null&&(w[Z]=null,S[Z].disconnect(et))}F=null,V=null,m.reset();for(let Z in f)delete f[Z];t.setRenderTarget(x),d=null,p=null,u=null,s=null,M=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,Rt=null;_.depth&&(Rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Hr:Tr,Nt=_.stencil?Vr:ms);let he={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(he),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new di(p.textureWidth,p.textureHeight,{format:Dn,type:si,depthTexture:new $o(p.textureWidth,p.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new di(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let et=0;et<Z.removed.length;et++){let wt=Z.removed[et],Nt=w.indexOf(wt);Nt>=0&&(w[Nt]=null,S[Nt].disconnect(wt))}for(let et=0;et<Z.added.length;et++){let wt=Z.added[et],Nt=w.indexOf(wt);if(Nt===-1){for(let he=0;he<S.length;he++)if(he>=w.length){w.push(wt),Nt=he;break}else if(w[he]===null){w[he]=wt,Nt=he;break}if(Nt===-1)break}let Rt=S[Nt];Rt&&Rt.connect(wt)}}let B=new P,st=new P;function dt(Z,et,wt){B.setFromMatrixPosition(et.matrixWorld),st.setFromMatrixPosition(wt.matrixWorld);let Nt=B.distanceTo(st),Rt=et.projectionMatrix.elements,he=wt.projectionMatrix.elements,Ae=Rt[14]/(Rt[10]-1),D=Rt[14]/(Rt[10]+1),it=(Rt[9]+1)/Rt[5],Q=(Rt[9]-1)/Rt[5],K=(Rt[8]-1)/Rt[0],J=(he[8]+1)/he[0],mt=Ae*K,ot=Ae*J,gt=Nt/(-K+J),jt=gt*-K;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(jt),Z.translateZ(gt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Rt[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Kt=Ae+gt,I=D+gt,E=mt-jt,G=ot+(Nt-jt),q=it*D/I*Kt,nt=Q*D/I*Kt;Z.projectionMatrix.makePerspective(E,G,q,nt,Kt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ft(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let et=Z.near,wt=Z.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),U.near=b.near=v.near=et,U.far=b.far=v.far=wt,(F!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,V=U.far),U.layers.mask=Z.layers.mask|6,v.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Nt=Z.parent,Rt=U.cameras;ft(U,Nt);for(let he=0;he<Rt.length;he++)ft(Rt[he],Nt);Rt.length===2?dt(U,v,b):U.projectionMatrix.copy(v.projectionMatrix),Bt(Z,U,Nt)};function Bt(Z,et,wt){wt===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Er*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(Z){c=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return f[Z]};let ne=null;function Jt(Z,et){if(h=et.getViewerPose(l||o),y=et,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Nt=!1;wt.length!==U.cameras.length&&(U.cameras.length=0,Nt=!0);for(let D=0;D<wt.length;D++){let it=wt[D],Q=null;if(d!==null)Q=d.getViewport(it);else{let J=u.getViewSubImage(p,it);Q=J.viewport,D===0&&(t.setRenderTargetTextures(M,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(M))}let K=R[D];K===void 0&&(K=new on,K.layers.enable(D),K.viewport=new Se,R[D]=K),K.matrix.fromArray(it.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(it.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(U.matrix.copy(K.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Nt===!0&&U.cameras.push(K)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let D=u.getDepthInformation(wt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Rt&&Rt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<wt.length;D++){let it=wt[D].camera;if(it){let Q=f[it];Q||(Q=new Jo,f[it]=Q);let K=u.getCameraImage(it);Q.sourceTexture=K}}}}for(let wt=0;wt<S.length;wt++){let Nt=w[wt],Rt=S[wt];Nt!==null&&Rt!==void 0&&Rt.update(Nt,et,l||o)}ne&&ne(Z,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),y=null}let Ht=new V0;Ht.setAnimationLoop(Jt),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},Hs=new ti,yb=new ae;function _b(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,tf(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,x,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),y(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,_,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===mn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===mn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=t.get(f),x=_.envMap,M=_.envMapRotation;x&&(m.envMap.value=x,Hs.copy(M),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),m.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(Hs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===mn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let _=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let M=x.program;i.uniformBlockBinding(_,M)}function l(_,x){let M=s[_.id];M===void 0&&(y(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",m));let S=x.program;i.updateUBOMapping(_,S);let w=t.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function h(_){let x=u();_.__bindingPointIndex=x;let M=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let x=s[_.id],M=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,T=M.length;w<T;w++){let A=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,b=A.length;v<b;v++){let R=A[v];if(d(R,w,v,S)===!0){let U=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],V=0;for(let k=0;k<F.length;k++){let H=F[k],j=g(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,U+V,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,M,S){let w=_.value,T=x+"_"+M;if(S[T]===void 0)return typeof w=="number"||typeof w=="boolean"?S[T]=w:S[T]=w.clone(),!0;{let A=S[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return S[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function y(_){let x=_.uniforms,M=0,S=16;for(let T=0,A=x.length;T<A;T++){let v=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,R=v.length;b<R;b++){let U=v[b],F=Array.isArray(U.value)?U.value:[U.value];for(let V=0,k=F.length;V<k;V++){let H=F[V],j=g(H),B=M%S,st=B%j.boundary,dt=B+st;M+=st,dt!==0&&S-dt<j.storage&&(M+=S-dt),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=j.storage}}}let w=M%S;return w>0&&(M+=S-w),_.__size=M,_.__cache={},this}function g(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Kc=class{constructor(t={}){let{canvas:e=c0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let y=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,_=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,S=!1;this._outputColorSpace=He;let w=0,T=0,A=null,v=-1,b=null,R=new Se,U=new Se,F=null,V=new rt(0),k=0,H=e.width,j=e.height,B=1,st=null,dt=null,ft=new Se(0,0,H,j),Bt=new Se(0,0,H,j),ne=!1,Jt=new Ur,Ht=!1,Z=!1,et=new ae,wt=new P,Nt=new Se,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Ae(){return A===null?B:1}let D=i;function it(C,O){return e.getContext(C,O)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",lt,!1),D===null){let O="webgl2";if(D=it(O,C),D===null)throw it(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,K,J,mt,ot,gt,jt,Kt,I,E,G,q,nt,Y,Dt,pt,It,Pt,at,bt,Xt,Ut,_t,ee;function N(){Q=new OM(D),Q.init(),Ut=new mb(D,Q),K=new PM(D,Q,t,Ut),J=new db(D,Q),K.reversedDepthBuffer&&p&&J.buffers.depth.setReversed(!0),mt=new GM(D),ot=new tb,gt=new pb(D,Q,J,ot,K,Ut,mt),jt=new DM(M),Kt=new BM(M),I=new Y1(D),_t=new RM(D,I),E=new zM(D,I,mt,_t),G=new HM(D,E,I,mt),at=new VM(D,K,gt),pt=new LM(ot),q=new Qv(M,jt,Kt,Q,K,_t,pt),nt=new _b(M,ot),Y=new nb,Dt=new lb(Q),Pt=new CM(M,jt,Kt,J,G,d,c),It=new ub(M,G,K),ee=new Mb(D,mt,K,J),bt=new IM(D,Q,mt),Xt=new kM(D,Q,mt),mt.programs=q.programs,M.capabilities=K,M.extensions=Q,M.properties=ot,M.renderLists=Y,M.shadowMap=It,M.state=J,M.info=mt}N();let ut=new _f(M,D);this.xr=ut,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(H,j,!1))},this.getSize=function(C){return C.set(H,j)},this.setSize=function(C,O,W=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,j=O,e.width=Math.floor(C*B),e.height=Math.floor(O*B),W===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(H*B,j*B).floor()},this.setDrawingBufferSize=function(C,O,W){H=C,j=O,B=W,e.width=Math.floor(C*W),e.height=Math.floor(O*W),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ft)},this.setViewport=function(C,O,W,X){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,O,W,X),J.viewport(R.copy(ft).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(Bt)},this.setScissor=function(C,O,W,X){C.isVector4?Bt.set(C.x,C.y,C.z,C.w):Bt.set(C,O,W,X),J.scissor(U.copy(Bt).multiplyScalar(B).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(C){J.setScissorTest(ne=C)},this.setOpaqueSort=function(C){st=C},this.setTransparentSort=function(C){dt=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,W=!0){let X=0;if(C){let z=!1;if(A!==null){let ct=A.texture.format;z=ct===_c||ct===yc||ct===xc}if(z){let ct=A.texture.type,Mt=ct===si||ct===ms||ct===kr||ct===Vr||ct===pc||ct===mc,At=Pt.getClearColor(),Tt=Pt.getClearAlpha(),Wt=At.r,Yt=At.g,Ot=At.b;Mt?(y[0]=Wt,y[1]=Yt,y[2]=Ot,y[3]=Tt,D.clearBufferuiv(D.COLOR,0,y)):(g[0]=Wt,g[1]=Yt,g[2]=Ot,g[3]=Tt,D.clearBufferiv(D.COLOR,0,g))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Pt.dispose(),Y.dispose(),Dt.dispose(),ot.dispose(),jt.dispose(),Kt.dispose(),G.dispose(),_t.dispose(),ee.dispose(),q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",ui),ut.removeEventListener("sessionend",Id),Ss.stop()};function xt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=mt.autoReset,O=It.enabled,W=It.autoUpdate,X=It.needsUpdate,z=It.type;N(),mt.autoReset=C,It.enabled=O,It.autoUpdate=W,It.needsUpdate=X,It.type=z}function lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let O=C.target;O.removeEventListener("dispose",tt),Lt(O)}function Lt(C){Qt(C),ot.remove(C)}function Qt(C){let O=ot.get(C).programs;O!==void 0&&(O.forEach(function(W){q.releaseProgram(W)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,W,X,z,ct){O===null&&(O=Rt);let Mt=z.isMesh&&z.matrixWorld.determinant()<0,At=px(C,O,W,X,z);J.setMaterial(X,Mt);let Tt=W.index,Wt=1;if(X.wireframe===!0){if(Tt=E.getWireframeAttribute(W),Tt===void 0)return;Wt=2}let Yt=W.drawRange,Ot=W.attributes.position,ue=Yt.start*Wt,be=(Yt.start+Yt.count)*Wt;ct!==null&&(ue=Math.max(ue,ct.start*Wt),be=Math.min(be,(ct.start+ct.count)*Wt)),Tt!==null?(ue=Math.max(ue,0),be=Math.min(be,Tt.count)):Ot!=null&&(ue=Math.max(ue,0),be=Math.min(be,Ot.count));let Ve=be-ue;if(Ve<0||Ve===1/0)return;_t.setup(z,X,At,W,Tt);let Le,we=bt;if(Tt!==null&&(Le=I.get(Tt),we=Xt,we.setIndex(Le)),z.isMesh)X.wireframe===!0?(J.setLineWidth(X.wireframeLinewidth*Ae()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(z.isLine){let Gt=X.linewidth;Gt===void 0&&(Gt=1),J.setLineWidth(Gt*Ae()),z.isLineSegments?we.setMode(D.LINES):z.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else z.isPoints?we.setMode(D.POINTS):z.isSprite&&we.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))we.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Gt=z._multiDrawStarts,Fe=z._multiDrawCounts,xe=z._multiDrawCount,An=Tt?I.get(Tt).bytesPerElement:1,or=ot.get(X).currentProgram.getUniforms();for(let Cn=0;Cn<xe;Cn++)or.setValue(D,"_gl_DrawID",Cn),we.render(Gt[Cn]/An,Fe[Cn])}else if(z.isInstancedMesh)we.renderInstances(ue,Ve,z.count);else if(W.isInstancedBufferGeometry){let Gt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Fe=Math.min(W.instanceCount,Gt);we.renderInstances(ue,Ve,Fe)}else we.render(ue,Ve)};function Ce(C,O,W){C.transparent===!0&&C.side===Ie&&C.forceSinglePass===!1?(C.side=mn,C.needsUpdate=!0,Za(C,O,W),C.side=Fi,C.needsUpdate=!0,Za(C,O,W),C.side=Ie):Za(C,O,W)}this.compile=function(C,O,W=null){W===null&&(W=C),f=Dt.get(W),f.init(O),x.push(f),W.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),C!==W&&C.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let X=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){let At=ct[Mt];Ce(At,W,z),X.add(At)}else Ce(ct,W,z),X.add(ct)}),f=x.pop(),X},this.compileAsync=function(C,O,W=null){let X=this.compile(C,O,W);return new Promise(z=>{function ct(){if(X.forEach(function(Mt){ot.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){z(C);return}setTimeout(ct,10)}Q.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ye=null;function Ci(C){ye&&ye(C)}function ui(){Ss.stop()}function Id(){Ss.start()}let Ss=new V0;Ss.setAnimationLoop(Ci),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(C){ye=C,ut.setAnimationLoop(C),C===null?Ss.stop():Ss.start()},ut.addEventListener("sessionstart",ui),ut.addEventListener("sessionend",Id),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(O),O=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,O,A),f=Dt.get(C,x.length),f.init(O),x.push(f),et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Jt.setFromProjectionMatrix(et,Jn,O.reversedDepth),Z=this.localClippingEnabled,Ht=pt.init(this.clippingPlanes,Z),m=Y.get(C,_.length),m.init(),_.push(m),ut.enabled===!0&&ut.isPresenting===!0){let ct=M.xr.getDepthSensingMesh();ct!==null&&Xh(ct,O,-1/0,M.sortObjects)}Xh(C,O,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(st,dt),he=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,he&&Pt.addToRenderList(m,C),this.info.render.frame++,Ht===!0&&pt.beginShadows();let W=f.state.shadowsArray;It.render(W,C,O),Ht===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,z=m.transmissive;if(f.setupLights(),O.isArrayCamera){let ct=O.cameras;if(z.length>0)for(let Mt=0,At=ct.length;Mt<At;Mt++){let Tt=ct[Mt];Ld(X,z,C,Tt)}he&&Pt.render(C);for(let Mt=0,At=ct.length;Mt<At;Mt++){let Tt=ct[Mt];Pd(m,C,Tt,Tt.viewport)}}else z.length>0&&Ld(X,z,C,O),he&&Pt.render(C),Pd(m,C,O);A!==null&&T===0&&(gt.updateMultisampleRenderTarget(A),gt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(M,C,O),_t.resetDefaultState(),v=-1,b=null,x.pop(),x.length>0?(f=x[x.length-1],Ht===!0&&pt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Xh(C,O,W,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Jt.intersectsSprite(C)){X&&Nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(et);let Mt=G.update(C),At=C.material;At.visible&&m.push(C,Mt,At,W,Nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Jt.intersectsObject(C))){let Mt=G.update(C),At=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Nt.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Nt.copy(Mt.boundingSphere.center)),Nt.applyMatrix4(C.matrixWorld).applyMatrix4(et)),Array.isArray(At)){let Tt=Mt.groups;for(let Wt=0,Yt=Tt.length;Wt<Yt;Wt++){let Ot=Tt[Wt],ue=At[Ot.materialIndex];ue&&ue.visible&&m.push(C,Mt,ue,W,Nt.z,Ot)}}else At.visible&&m.push(C,Mt,At,W,Nt.z,null)}}let ct=C.children;for(let Mt=0,At=ct.length;Mt<At;Mt++)Xh(ct[Mt],O,W,X)}function Pd(C,O,W,X){let z=C.opaque,ct=C.transmissive,Mt=C.transparent;f.setupLightsView(W),Ht===!0&&pt.setGlobalState(M.clippingPlanes,W),X&&J.viewport(R.copy(X)),z.length>0&&Ya(z,O,W),ct.length>0&&Ya(ct,O,W),Mt.length>0&&Ya(Mt,O,W),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ld(C,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new di(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Gr:si,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let ct=f.state.transmissionRenderTarget[X.id],Mt=X.viewport||R;ct.setSize(Mt.z*M.transmissionResolutionScale,Mt.w*M.transmissionResolutionScale);let At=M.getRenderTarget(),Tt=M.getActiveCubeFace(),Wt=M.getActiveMipmapLevel();M.setRenderTarget(ct),M.getClearColor(V),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),he&&Pt.render(W);let Yt=M.toneMapping;M.toneMapping=ki;let Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Ht===!0&&pt.setGlobalState(M.clippingPlanes,X),Ya(C,W,X),gt.updateMultisampleRenderTarget(ct),gt.updateRenderTargetMipmap(ct),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let be=0,Ve=O.length;be<Ve;be++){let Le=O[be],we=Le.object,Gt=Le.geometry,Fe=Le.material,xe=Le.group;if(Fe.side===Ie&&we.layers.test(X.layers)){let An=Fe.side;Fe.side=mn,Fe.needsUpdate=!0,Dd(we,W,X,Gt,Fe,xe),Fe.side=An,Fe.needsUpdate=!0,ue=!0}}ue===!0&&(gt.updateMultisampleRenderTarget(ct),gt.updateRenderTargetMipmap(ct))}M.setRenderTarget(At,Tt,Wt),M.setClearColor(V,k),Ot!==void 0&&(X.viewport=Ot),M.toneMapping=Yt}function Ya(C,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ct=C.length;z<ct;z++){let Mt=C[z],At=Mt.object,Tt=Mt.geometry,Wt=Mt.group,Yt=Mt.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),At.layers.test(W.layers)&&Dd(At,O,W,Tt,Yt,Wt)}}function Dd(C,O,W,X,z,ct){C.onBeforeRender(M,O,W,X,z,ct),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(M,O,W,X,C,ct),z.transparent===!0&&z.side===Ie&&z.forceSinglePass===!1?(z.side=mn,z.needsUpdate=!0,M.renderBufferDirect(W,O,X,z,C,ct),z.side=Fi,z.needsUpdate=!0,M.renderBufferDirect(W,O,X,z,C,ct),z.side=Ie):M.renderBufferDirect(W,O,X,z,C,ct),C.onAfterRender(M,O,W,X,z,ct)}function Za(C,O,W){O.isScene!==!0&&(O=Rt);let X=ot.get(C),z=f.state.lights,ct=f.state.shadowsArray,Mt=z.state.version,At=q.getParameters(C,z.state,ct,O,W),Tt=q.getProgramCacheKey(At),Wt=X.programs;X.environment=C.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(C.isMeshStandardMaterial?Kt:jt).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",tt),Wt=new Map,X.programs=Wt);let Yt=Wt.get(Tt);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===Mt)return Nd(C,At),Yt}else At.uniforms=q.getUniforms(C),C.onBeforeCompile(At,M),Yt=q.acquireProgram(At,Tt),Wt.set(Tt,Yt),X.uniforms=At.uniforms;let Ot=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ot.clippingPlanes=pt.uniform),Nd(C,At),X.needsLights=gx(C),X.lightsStateVersion=Mt,X.needsLights&&(Ot.ambientLightColor.value=z.state.ambient,Ot.lightProbe.value=z.state.probe,Ot.directionalLights.value=z.state.directional,Ot.directionalLightShadows.value=z.state.directionalShadow,Ot.spotLights.value=z.state.spot,Ot.spotLightShadows.value=z.state.spotShadow,Ot.rectAreaLights.value=z.state.rectArea,Ot.ltc_1.value=z.state.rectAreaLTC1,Ot.ltc_2.value=z.state.rectAreaLTC2,Ot.pointLights.value=z.state.point,Ot.pointLightShadows.value=z.state.pointShadow,Ot.hemisphereLights.value=z.state.hemi,Ot.directionalShadowMap.value=z.state.directionalShadowMap,Ot.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ot.spotShadowMap.value=z.state.spotShadowMap,Ot.spotLightMatrix.value=z.state.spotLightMatrix,Ot.spotLightMap.value=z.state.spotLightMap,Ot.pointShadowMap.value=z.state.pointShadowMap,Ot.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function Ud(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Yr.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Nd(C,O){let W=ot.get(C);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function px(C,O,W,X,z){O.isScene!==!0&&(O=Rt),gt.resetTextureUnits();let ct=O.fog,Mt=X.isMeshStandardMaterial?O.environment:null,At=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ls,Tt=(X.isMeshStandardMaterial?Kt:jt).get(X.envMap||Mt),Wt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!W.morphAttributes.position,ue=!!W.morphAttributes.normal,be=!!W.morphAttributes.color,Ve=ki;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ve=M.toneMapping);let Le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,we=Le!==void 0?Le.length:0,Gt=ot.get(X),Fe=f.state.lights;if(Ht===!0&&(Z===!0||C!==b)){let fn=C===b&&X.id===v;pt.setState(X,C,fn)}let xe=!1;X.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Fe.state.version||Gt.outputColorSpace!==At||z.isBatchedMesh&&Gt.batching===!1||!z.isBatchedMesh&&Gt.batching===!0||z.isBatchedMesh&&Gt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Gt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Gt.instancing===!1||!z.isInstancedMesh&&Gt.instancing===!0||z.isSkinnedMesh&&Gt.skinning===!1||!z.isSkinnedMesh&&Gt.skinning===!0||z.isInstancedMesh&&Gt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Gt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Gt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Gt.instancingMorph===!1&&z.morphTexture!==null||Gt.envMap!==Tt||X.fog===!0&&Gt.fog!==ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==pt.numPlanes||Gt.numIntersection!==pt.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Yt||Gt.morphTargets!==Ot||Gt.morphNormals!==ue||Gt.morphColors!==be||Gt.toneMapping!==Ve||Gt.morphTargetsCount!==we)&&(xe=!0):(xe=!0,Gt.__version=X.version);let An=Gt.currentProgram;xe===!0&&(An=Za(X,O,z));let or=!1,Cn=!1,yo=!1,Be=An.getUniforms(),Nn=Gt.uniforms;if(J.useProgram(An.program)&&(or=!0,Cn=!0,yo=!0),X.id!==v&&(v=X.id,Cn=!0),or||b!==C){J.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Be.setValue(D,"projectionMatrix",C.projectionMatrix),Be.setValue(D,"viewMatrix",C.matrixWorldInverse);let _n=Be.map.cameraPosition;_n!==void 0&&_n.setValue(D,wt.setFromMatrixPosition(C.matrixWorld)),K.logarithmicDepthBuffer&&Be.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Be.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Cn=!0,yo=!0)}if(z.isSkinnedMesh){Be.setOptional(D,z,"bindMatrix"),Be.setOptional(D,z,"bindMatrixInverse");let fn=z.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Be.setValue(D,"boneTexture",fn.boneTexture,gt))}z.isBatchedMesh&&(Be.setOptional(D,z,"batchingTexture"),Be.setValue(D,"batchingTexture",z._matricesTexture,gt),Be.setOptional(D,z,"batchingIdTexture"),Be.setValue(D,"batchingIdTexture",z._indirectTexture,gt),Be.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Be.setValue(D,"batchingColorTexture",z._colorsTexture,gt));let Fn=W.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&at.update(z,W,An),(Cn||Gt.receiveShadow!==z.receiveShadow)&&(Gt.receiveShadow=z.receiveShadow,Be.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Nn.envMap.value=Tt,Nn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Nn.envMapIntensity.value=O.environmentIntensity),Cn&&(Be.setValue(D,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&mx(Nn,yo),ct&&X.fog===!0&&nt.refreshFogUniforms(Nn,ct),nt.refreshMaterialUniforms(Nn,X,B,j,f.state.transmissionRenderTarget[C.id]),Yr.upload(D,Ud(Gt),Nn,gt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Yr.upload(D,Ud(Gt),Nn,gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Be.setValue(D,"center",z.center),Be.setValue(D,"modelViewMatrix",z.modelViewMatrix),Be.setValue(D,"normalMatrix",z.normalMatrix),Be.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let fn=X.uniformsGroups;for(let _n=0,qh=fn.length;_n<qh;_n++){let ws=fn[_n];ee.update(ws,An),ee.bind(ws,An)}}return An}function mx(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function gx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,O,W){let X=ot.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ot.get(C.texture).__webglTexture=O,ot.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let W=ot.get(C);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let xx=D.createFramebuffer();this.setRenderTarget=function(C,O=0,W=0){A=C,w=O,T=W;let X=!0,z=null,ct=!1,Mt=!1;if(C){let Tt=ot.get(C);if(Tt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Tt.__webglFramebuffer===void 0)gt.setupRenderTarget(C);else if(Tt.__hasExternalTextures)gt.rebindTextures(C,ot.get(C.texture).__webglTexture,ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ot=C.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&ot.has(Ot)&&(C.width!==Ot.image.width||C.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(C)}}let Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Mt=!0);let Yt=ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?z=Yt[O][W]:z=Yt[O],ct=!0):C.samples>0&&gt.useMultisampledRTT(C)===!1?z=ot.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[W]:z=Yt,R.copy(C.viewport),U.copy(C.scissor),F=C.scissorTest}else R.copy(ft).multiplyScalar(B).floor(),U.copy(Bt).multiplyScalar(B).floor(),F=ne;if(W!==0&&(z=xx),J.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&J.drawBuffers(C,z),J.viewport(R),J.scissor(U),J.setScissorTest(F),ct){let Tt=ot.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,W)}else if(Mt){let Tt=O;for(let Wt=0;Wt<C.textures.length;Wt++){let Yt=ot.get(C.textures[Wt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,W,Tt)}}else if(C!==null&&W!==0){let Tt=ot.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(C,O,W,X,z,ct,Mt,At=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){J.bindFramebuffer(D.FRAMEBUFFER,Tt);try{let Wt=C.textures[At],Yt=Wt.format,Ot=Wt.type;if(!K.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&W>=0&&W<=C.height-z&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At),D.readPixels(O,W,X,z,Ut.convert(Yt),Ut.convert(Ot),ct))}finally{let Wt=A!==null?ot.get(A).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,O,W,X,z,ct,Mt,At=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt)if(O>=0&&O<=C.width-X&&W>=0&&W<=C.height-z){J.bindFramebuffer(D.FRAMEBUFFER,Tt);let Wt=C.textures[At],Yt=Wt.format,Ot=Wt.type;if(!K.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At),D.readPixels(O,W,X,z,Ut.convert(Yt),Ut.convert(Ot),0);let be=A!==null?ot.get(A).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,be);let Ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await h0(D,Ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(ue),D.deleteSync(Ve),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,W=0){let X=Math.pow(2,-W),z=Math.floor(C.image.width*X),ct=Math.floor(C.image.height*X),Mt=O!==null?O.x:0,At=O!==null?O.y:0;gt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,Mt,At,z,ct),J.unbindTexture()};let yx=D.createFramebuffer(),_x=D.createFramebuffer();this.copyTextureToTexture=function(C,O,W=null,X=null,z=0,ct=null){ct===null&&(z!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=z,z=0):ct=0);let Mt,At,Tt,Wt,Yt,Ot,ue,be,Ve,Le=C.isCompressedTexture?C.mipmaps[ct]:C.image;if(W!==null)Mt=W.max.x-W.min.x,At=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Wt=W.min.x,Yt=W.min.y,Ot=W.isBox3?W.min.z:0;else{let Fn=Math.pow(2,-z);Mt=Math.floor(Le.width*Fn),At=Math.floor(Le.height*Fn),C.isDataArrayTexture?Tt=Le.depth:C.isData3DTexture?Tt=Math.floor(Le.depth*Fn):Tt=1,Wt=0,Yt=0,Ot=0}X!==null?(ue=X.x,be=X.y,Ve=X.z):(ue=0,be=0,Ve=0);let we=Ut.convert(O.format),Gt=Ut.convert(O.type),Fe;O.isData3DTexture?(gt.setTexture3D(O,0),Fe=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(gt.setTexture2DArray(O,0),Fe=D.TEXTURE_2D_ARRAY):(gt.setTexture2D(O,0),Fe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let xe=D.getParameter(D.UNPACK_ROW_LENGTH),An=D.getParameter(D.UNPACK_IMAGE_HEIGHT),or=D.getParameter(D.UNPACK_SKIP_PIXELS),Cn=D.getParameter(D.UNPACK_SKIP_ROWS),yo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Le.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Le.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);let Be=C.isDataArrayTexture||C.isData3DTexture,Nn=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let Fn=ot.get(C),fn=ot.get(O),_n=ot.get(Fn.__renderTarget),qh=ot.get(fn.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,_n.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,qh.__webglFramebuffer);for(let ws=0;ws<Tt;ws++)Be&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(C).__webglTexture,z,Ot+ws),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(O).__webglTexture,ct,Ve+ws)),D.blitFramebuffer(Wt,Yt,Mt,At,ue,be,Mt,At,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||C.isRenderTargetTexture||ot.has(C)){let Fn=ot.get(C),fn=ot.get(O);J.bindFramebuffer(D.READ_FRAMEBUFFER,yx),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,_x);for(let _n=0;_n<Tt;_n++)Be?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fn.__webglTexture,z,Ot+_n):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fn.__webglTexture,z),Nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,ct,Ve+_n):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,ct),z!==0?D.blitFramebuffer(Wt,Yt,Mt,At,ue,be,Mt,At,D.COLOR_BUFFER_BIT,D.NEAREST):Nn?D.copyTexSubImage3D(Fe,ct,ue,be,Ve+_n,Wt,Yt,Mt,At):D.copyTexSubImage2D(Fe,ct,ue,be,Wt,Yt,Mt,At);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Nn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Fe,ct,ue,be,Ve,Mt,At,Tt,we,Gt,Le.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Fe,ct,ue,be,Ve,Mt,At,Tt,we,Le.data):D.texSubImage3D(Fe,ct,ue,be,Ve,Mt,At,Tt,we,Gt,Le):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,ue,be,Mt,At,we,Gt,Le.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,ue,be,Le.width,Le.height,we,Le.data):D.texSubImage2D(D.TEXTURE_2D,ct,ue,be,Mt,At,we,Gt,Le);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,An),D.pixelStorei(D.UNPACK_SKIP_PIXELS,or),D.pixelStorei(D.UNPACK_SKIP_ROWS,Cn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,yo),ct===0&&O.generateMipmaps&&D.generateMipmap(Fe),J.unbindTexture()},this.initRenderTarget=function(C){ot.get(C).__webglFramebuffer===void 0&&gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?gt.setTextureCube(C,0):C.isData3DTexture?gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?gt.setTexture2DArray(C,0):gt.setTexture2D(C,0),J.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,J.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var J0=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],vb=18e4,K0=6e5,bb=1800,Vi=n=>`last-floe/v21/${n}/`,Jr=[],Te={},Kr=new Map,Y0,Sa=0,vf=0,j0=0,bf=!1,Q0=new Set,tm=()=>{},Z0=()=>Q0.forEach(n=>n()),qs=()=>Jr.filter(n=>n.connected),Sb=()=>Y0||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=38",e.onload=n,e.onerror=()=>{Y0=null,t()},document.head.append(e)});async function em(){if(!Jr.length){try{await Sb()}catch{setTimeout(em,2e3);return}Jr.length||(Jr=J0.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{Te.code&&nm(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{if(r.endsWith("/f")){let u=r.split("/")[3];if(Te.code&&r.startsWith(Vi(Te.code))&&u!==Te.pid&&o.length<3e3)try{tm(u,JSON.parse(o.toString()))}catch{}return}let a=Te.code,c=r.split("/")[3];if(!a||!r.startsWith(Vi(a))||c===Te.pid)return;if(!o.length){Kr.delete(c)&&Z0();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=Kr.get(c);h&&l.t<=h.t||(Kr.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-K0))}),Z0())}),s}))}}function nm(n){n.subscribe(Vi(Te.code)+"+/f",{qos:0}),n.subscribe(Vi(Te.code)+"+",{qos:0},t=>{!t&&!Sa&&(Sa=Date.now())}),Qc([n])}function Qc(n=qs()){if(!Te.code||!Te.pid)return;vf=Math.max(vf+1,Date.now()),j0=Date.now();let t=JSON.stringify({t:vf,p:Te});for(let e of n)e.publish(Vi(Te.code)+Te.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:bb}}:{}})}function wb(){bf||(bf=!0,setTimeout(()=>{bf=!1,Qc()},4))}setInterval(()=>{Te.code&&Date.now()-j0>2500&&Qc()},1e3);var $0=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){$0=Date.now();return}Date.now()-$0>6e3?Jr.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):Qc()});em();var ri={fast(n){if(!Te.code||!Te.pid)return;let t=JSON.stringify(n);for(let e of qs().slice(0,3))e.publish(Vi(Te.code)+Te.pid+"/f",t,{qos:0})},onFast:n=>{tm=n},ready:Promise.resolve(!0),live:()=>!0,up:()=>qs().length>0,connected:()=>qs().length>0&&Sa>0&&Date.now()-Sa>2500,relays:()=>qs().length,status:()=>J0.map((n,t)=>[new URL(n).hostname,!!Jr[t]?.connected]),onChange:n=>Q0.add(n),publish(n){let t=Te.code;if(t&&"code"in n&&n.code!==t)for(let e of qs())e.publish(Vi(t)+Te.pid,"",{qos:0,retain:!0}),e.unsubscribe([Vi(t)+"+",Vi(t)+"+/f"]);Object.assign(Te,n);for(let e in Te)Te[e]===null&&delete Te[e];Te.code!==t?(Kr.clear(),Sa=0,Te.code&&qs().forEach(nm)):Te.code&&wb()},age:n=>{let t=Kr.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...Kr.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?K0:vb)).map(t=>t.p)}};var wa=[],th=[],Sf={},im=n=>"tex/"+n+".webp?v=38";function wf(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=im(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=im(n)})}function oi(n,t){if(Sf[n])return Sf[n];let e=Sf[n]=new je;return e.wrapS=e.wrapT=as,e.anisotropy=8,t&&(e.colorSpace=He),th.push(e),wa.push(wf(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}var xi=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c","#ff78bd","#2fcfe6","#92dc34","#f3f6f8","#2c323c","#8a5a34","#2f3fa8","#8f1f3e","#0c8a84","#ff9384","#b7a6ff","#cbb189"];var jr=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}];var Tf=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["trapper","Trapper hat",2],["phones","Headphones",3],["cone","Road cone",3],["chef","Chef hat",4],["top","Top hat",5],["frog","Frog beanie",5],["pan","Sunny side up",6],["cowboy","Cowboy hat",7],["viking","Viking",8],["freeze","Brain freeze",8],["antlers","Party antlers",9],["pirate","Pirate",10],["igloo","Igloo",11],["crown","Crown",12],["wizard","Wizard",14],["octo","Octopus",15],["shark","Shark bite",18],["knight","Knight",19],["halo","Halo",22],["space","Space helmet",26]],Ef=[["solid","Classic scarf",0],["stripe","Team scarf",1],["bowtie","Bow tie",2],["dots","Bandana",3],["fair","Nordic cowl",5],["check","Plaid snood",6],["lei","Flower lei",8],["zig","Poncho",9],["leo","Leopard stole",11],["candy","Candy canes",13],["race","Racing scarf",17],["medal","Golden herring",20]],Af=[["none","Nothing",0],["shades","Sunglasses",2],["carrot","Carrot nose",3],["tache","Moustache",5],["goggles","Ski goggles",8],["monocle","Monocle",14]],Cf=[["none","Nothing",0],["pack","Backpack",4],["surf","Surfboard",6],["cape","Cape",7],["balloons","Balloons",9],["shell","Turtle shell",11],["guitar","Electric guitar",12],["key","Wind-up key",14],["jet","Jetpack",16],["sushi","Salmon nigiri",18],["wings","Wings",25],["chick","Baby on board",28]];var oE={map:[0,jr.length-1],maps:[0,(1<<jr.length)-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],mtn:[0,4],cup:[1,8],len:[0,2],minis:[1,4095],pn:[3,12],game:[0,4],free:[0,1]},eh={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7};var Rf=n=>n&&n.x==="shades"?{...n,x:"none",e:n.e&&n.e!=="none"?n.e:"shades"}:n;function Je(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new de,l=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let y=0;y<d.count;++y)u.push(d.getX(y)+h);h+=n[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=sm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][p]);let y=sm(d);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(y)}}return c}function sm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ge(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let p=0,d=h.count;p<d;p++)for(let y=0;y<e;y++){let g=h.getComponent(p,y);a.setComponent(p+u,y,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function rm(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let _=0,x=a.length;_<x;_++){let M=a[_],S=n.attributes[M];c[M]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);let w=n.morphAttributes[M];w&&(l[M]||(l[M]=[]),w.forEach((T,A)=>{let v=new T.array.constructor(T.count*T.itemSize);l[M][A]=new T.constructor(v,T.itemSize,T.normalized)}))}let d=t*.5,y=Math.log10(1/t),g=Math.pow(10,y),m=d*g;for(let _=0;_<r;_++){let x=i?i.getX(_):_,M="";for(let S=0,w=a.length;S<w;S++){let T=a[S],A=n.getAttribute(T),v=A.itemSize;for(let b=0;b<v;b++)M+=`${~~(A[u[b]](x)*g+m)},`}if(M in e)h.push(e[M]);else{for(let S=0,w=a.length;S<w;S++){let T=a[S],A=n.getAttribute(T),v=n.morphAttributes[T],b=A.itemSize,R=c[T],U=l[T];for(let F=0;F<b;F++){let V=u[F],k=p[F];if(R[k](o,A[V](x)),v)for(let H=0,j=v.length;H<j;H++)U[H][k](o,v[H][V](x))}}e[M]=o,h.push(o),o++}}let f=n.clone();for(let _ in n.attributes){let x=c[_];if(f.setAttribute(_,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),_ in l)for(let M=0;M<l[_].length;M++){let S=l[_][M];f.morphAttributes[_][M]=new S.constructor(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)}}return f.setIndex(h),f}var Ta=new P;function Hn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ta.copy(t),Ta[i]=0,Ta.normalize();let l=.5*o/(o+a),h=1-Ta.angleTo(n)/c;return Math.sign(Ta[e])===1?h*l:a/(o+a)+l+l*(1-h)}var hn=class n extends We{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,y=u.length/6,g=new P,m=.5/o;for(let f=0,_=0;f<u.length;f+=3,_+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/y)){case 0:g.set(1,0,0),d[_+0]=Hn(g,l,"z","y",r,i),d[_+1]=1-Hn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[_+0]=1-Hn(g,l,"z","y",r,i),d[_+1]=1-Hn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[_+0]=1-Hn(g,l,"x","z",r,t),d[_+1]=Hn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[_+0]=1-Hn(g,l,"x","z",r,t),d[_+1]=1-Hn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[_+0]=1-Hn(g,l,"x","y",r,t),d[_+1]=1-Hn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[_+0]=Hn(g,l,"x","y",r,t),d[_+1]=1-Hn(g,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var vE=1/120;function nh(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function Tb(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*nh(n.shape,e/s,i/s)&&s>n.hole}var om=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>Tb(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);var Ys={near:!0,mirror:!0},Pf=new Set,ih=new Map,lm=null,cm=n=>{lm=n};function Ea(n,t,e={}){let i=new ze;return i.geo=n,i.mat=t,i.o=e,i}var sh=n=>(Pf.add(n),n),Lf=n=>Pf.delete(n),If=new Map,hm=.76;function um(n){hm=n;for(let t of If.values())t.color.copy(t.src.color).multiplyScalar(n)}function Eb(n){let t=If.get(n);return t||(t=new Re({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),t.src=n,t.color.copy(n.color).multiplyScalar(hm),If.set(n,t)),t}function am(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=ih.get(s);return r||(r=new hs(n,i?Eb(t):t,64),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Ju),r.castShadow=!i&&!!e.cast,r.take=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),lm.add(r),ih.set(s,r),r)}function fm(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?Ys.near?n.geo.hi:n.geo.lo:n.geo,i=am(e,n.mat,n.o,!1);if(i.count<64&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=am(e,n.mat,n.o,!0);s.count<64&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)fm(e,t)}}function Df(){for(let n of ih.values())n.count=0;for(let n of Pf)n.visible&&(n.updateMatrixWorld(!0),fm(n,Ys.mirror&&n.mirror!==!1&&!n.off&&n.position.y>-.05));for(let n of ih.values())n.visible=n.count>0,n.receiveShadow=n.take&&Ys.near,n.count&&(n.instanceMatrix.needsUpdate=!0)}var bm={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},dm=20;var Sm=document.getElementById("view"),js=matchMedia("(pointer:coarse)").matches,Ab=new Kc({canvas:Sm,antialias:!0,powerPreference:"high-performance"}),qe=Ab;qe.toneMapping=hc;qe.toneMappingExposure=.95;qe.shadowMap.enabled=!0;qe.shadowMap.type=ma;qe.shadowMap.autoUpdate=!1;var Ee=new Wo,le=new se;Ee.add(le);cm(le);var Xe=new on(50,1,.3,900);Ee.fog=new Ho("#dfeaf1",1e5,2e5);var rn=new da;rn.castShadow=!0;rn.shadow.mapSize.set(js?1024:2048,js?1024:2048);rn.shadow.bias=-4e-4;rn.shadow.normalBias=.03;rn.shadow.radius=3;Object.assign(rn.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Ee.add(rn,rn.target);var wm=oi("ice_c",1),Cb=oi("ice_d"),Qs=oi("ice_n"),Rb=oi("water_n"),Tm=new Zt({map:wm,roughnessMap:Cb,normalMap:Qs,normalScale:new $(.7,.7),roughness:1,transparent:!0}),ch=document.createElement("canvas");ch.width=ch.height=512;var Ia=ch.getContext("2d");Ia.fillStyle="#000";Ia.fillRect(0,0,512,512);Ia.lineCap="round";var gh=new kn(ch);gh.generateMipmaps=!1;gh.minFilter=pn;var Ib=0,Of=!1;function Pb(){Ia.fillStyle="#000",Ia.fillRect(0,0,512,512),Of=!0}Tm.onBeforeCompile=n=>{n.uniforms.uTrk={value:gh},n.uniforms.uAmb=Ze.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var Em=new Re({map:wm}),Lb=new rt("#4c8ea0"),Db=new Zt({vertexColors:!0,normalMap:Qs,normalScale:new $(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:Ie}),hh=new Zt({color:"#a9dbe8",normalMap:Qs,normalScale:new $(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),Ze={amb:{value:new rt},t:{value:0},shelf:{value:new rt},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new Se(0,0,-99,0))}},Gf=new Zt({roughness:.07,metalness:0,normalMap:Rb,transparent:!0,normalScale:new $(.55,.55)});Gf.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:Ze.t,uShelf:Ze.shelf,uR:Ze.R,uHole:Ze.hole,uSq:Ze.sq,uRip:Ze.rip,uRipOn:Ze.on,uAmb:Ze.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vW = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uT,uR,uHole,uSq; uniform vec3 uShelf; uniform vec4 uRip[4]; uniform float uRipOn; uniform vec3 uAmb;`).replace("#include <map_fragment>",`float r = length(vW); vec2 d = vW / max(r, .001);
      float e = uSq > 1.5 ? .98 + .13 * (4.*d.y*d.y*d.y - 3.*d.y) : uSq > .5 ? min(.88 / max(abs(d.x), abs(d.y)), 1.12) : 1.;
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var xh=new re(new Bs(0,200,96,24).rotateX(-Math.PI/2),Gf);xh.position.y=-.42;xh.receiveShadow=!1;xh.renderOrder=-1;Ee.add(xh);var Ub=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},Nb=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function pm(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((e-t)/.6)),l=[],h=[],u=[],p=(A,v,b)=>(A===r?A:A*nh(n,Math.cos(v),Math.sin(v)))*(1+(b?Nb(v):0));for(let A=0;A<=c;A++)for(let v=0;v<=a;v++){let b=i+(s-i)*v/a,R=p(t+(e-t)*A/c,b,A===c||A===0&&t>0),U=Math.cos(b)*R,F=Math.sin(b)*R;if(l.push(U,A===c||A===0&&t>0?-.03:0,F),h.push(U/dm+.5,-F/dm+.5),A<c&&v<a){let V=A*(a+1)+v,k=V+a+1;u.push(V,V+1,k,k,V+1,k+1)}}let d=new de;d.setAttribute("position",new Ft(l,3)),d.setAttribute("uv",new Ft(h,2)),d.setIndex(u),d.computeVertexNormals();let y=[],g=[],m=[],f=[],_=A=>{let v=[0,-.09,-.3,-.55,-1.1],b=y.length/3,R=A.length;v.forEach((U,F)=>A.forEach(([V,k,H,j,B],st)=>{let dt=F?(Ub(st*7.3+F*3.1+B)-.45)*.13+(F>2?.22*(F-2):0):0;y.push(V+H*dt,U-.03,k+j*dt),g.push(st*.05,U*.4);let ft=[.95,.72,.42,.3,.2][F];if(m.push(ft*.62,ft*.93,ft),F&&st<R-1){let Bt=b+(F-1)*R+st,ne=Bt+R;f.push(Bt,Bt+1,ne,ne,Bt+1,ne+1)}}))},x=(A,v)=>Array.from({length:a*2+1},(b,R)=>{let U=i+(s-i)*R/a/2,F=p(A,U,!0);return[Math.cos(U)*F,Math.sin(U)*F,v*Math.cos(U),v*Math.sin(U),R===a*2&&o?-R*7.3:0]});if(_(x(e,1)),t>0&&_(x(t,-1)),!o)for(let A of[i,s])_(Array.from({length:6},(b,R)=>{let U=p(t+(e-t)*R/5,A,R===0||R===5);return[Math.cos(A)*U,Math.sin(A)*U,0,0,0]}));let M=new de;M.setAttribute("position",new Ft(y,3)),M.setAttribute("uv",new Ft(g,2)),M.setAttribute("color",new Ft(m,3)),M.setIndex(f),M.computeVertexNormals();let S=new se,w=new re(d,Tm),T=new re(M,Db);if(w.receiveShadow=!0,S.add(w,T),o){let A=new re(d,Em);A.position.y=-2.2,A.scale.set(1,1,1),S.add(A)}return S}var Am=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},rh,Uf=[],Fb,bn=jr[0],no=7,zf=[],Js;function Bb(n){let t=new ii(1,5),e=t.attributes.position,i=new P;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}t.computeVertexNormals();let s=new re(t,hh);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function Cm(n,t,e,i){let s=no,r=bn;if(bn=jr[n],no=e,rh&&Am(rh),rh=pm(bn.shape,bn.hole,e,0,Math.PI*2,bn.hole,!0),le.add(rh),i||Pb(),Uf.forEach(o=>{le.remove(o),o.geometry.dispose()}),Uf=om(bn,t,e).map(Bb),Uf.forEach(o=>le.add(o)),i&&r===bn&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=pm(bn.shape,e,s,o,c,bn.hole,!1),h=(o+c)/2;Ee.add(l),zf.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=c}}Ze.R.value=e,Ze.hole.value=bn.hole,Ze.sq.value={circle:0,square:1,trefoil:2}[bn.shape],Ra||_h(bn.sky)}var Rm=new Re({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});var Ob=new Zr(qe),Ca={},yh=Promise.resolve();function _h(n){if(n===Js)return;Js=n;let t=bm[n];rn.color.set(t.c),rn.intensity=t.i,rn.position.set(...t.sun).normalize().multiplyScalar(36),Gf.color.set(t.water),Ze.shelf.value.set(t.shelf),Ze.amb.value.set(t.amb).multiplyScalar(t.lit),Em.color.copy(Lb).multiplyScalar(t.lit),um(t.lit*.8),Ee.environmentIntensity=t.env;let e=i=>{Js===n&&(oh||(Ee.background=vt.bg||i.t),Ee.environment=i.e)};return Ca[n]?e(Ca[n]):(Ee.background||(Ee.background=new rt("#8fb4d0")),yh=wf(n).then(i=>{let s=new je(i);s.needsUpdate=!0,s.mapping=zr,s.colorSpace=He,Ca[n]={t:s,e:Ob.fromEquirectangular(s).texture},e(Ca[n])}))}var li=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new ii(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);t.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let e=new Zt({color:"#dff0f6",normalMap:Qs,normalScale:new $(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=Ze.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=js?80:130,s=new hs(n,e,i),r=new ze;for(let o=0;o<i;o++){let a=li()*6.283,c=13.5+Math.pow(li(),1.5)*50,l=.12+Math.pow(li(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+li()*.6),l*(.6+li()*.7)),r.rotation.y=li()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Ee.add(s)}{let n=new Zt({vertexColors:!0,normalMap:Qs,normalScale:new $(1.5,1.5),roughness:.5}),t=new rt("#1f8ea0"),e=new rt("#9fd3e6"),i=new rt("#f3f8fb"),s=new rt;for(let r=0;r<6;r++){let o=new ii(1,js?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=rm(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new P,u=new ge(new Float32Array(a.count*2),2);o.setAttribute("uv",u);for(let m=0;m<a.count;m++){h.fromBufferAttribute(a,m);let f=0,_=1,x=1.7;for(let A=0;A<5;A++)f+=_*(1-Math.abs(Math.sin(h.x*x+l+A)*Math.cos(h.z*x*1.1+l*2-A)+.5*Math.sin(h.y*x*1.4+A+l))),_*=.5,x*=2.03;let M=.62+.34*f,S=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),w=h.y>0?h.y*M*S:h.y*.03;a.setXYZ(m,h.x*M,w,h.z*M);let T=Math.round(w*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,Wr.smoothstep(w,-.02,.05)).lerp(i,Wr.smoothstep(w,.05,.3)-T),c.push(s.r,s.g,s.b),u.setXY(m,h.x*M*1.2+h.z,w*1.2)}o.setAttribute("color",new Ft(c,3)),o.computeVertexNormals();let p=r/6*6.283+li()*.7,d=62+li()*55,y=5+li()*7,g=new re(o,n);g.position.set(Math.cos(p)*d,-.7,Math.sin(p)*d),g.scale.set(y,y*(.7+li()*.5),y),g.rotation.y=li()*6,Ee.add(g)}}var zb=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new kn(n)})(),Im=new Re({map:zb,transparent:!0,depthWrite:!1,toneMapped:!1}),kb=new sn(1.25,1.25).rotateX(-Math.PI/2);function Pm(){let n=sh(Ea(kb,Im,{order:1}));return n.position.y=.008,n}var Gb=[],Vb=[],pe=null,ai=0,Lm=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new kn(n);return e.colorSpace=He,e})(),uh=document.createElement("canvas");uh.width=uh.height=256;var Mh=new kn(uh);Mh.colorSpace=He;Mh.anisotropy=4;function Dm(){let n=uh.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,c=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),Mh.needsUpdate=!0}var Hb=new Oi({map:Lm,transparent:!0,depthWrite:!1,toneMapped:!1});Dm();document.fonts?.load?.("400 176px Bagel","?").then(Dm,()=>{});var Wb=new Zt({map:Mh,roughness:.72}),Xb=new Zt({color:"#f4f9fc",roughness:.85,normalMap:Qs,normalScale:new $(.5,.5)}),yi=(n,t,e,i,s,r,o)=>{let a=new Ct(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*t*h,c.getY(l)*e*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},IE=new hn(.78,.78,.78,3,.045),Hi=.39,PE=Je([yi(.12,1.5,.24,.7,-.27,Hi,-.31),yi(.1,1.7,.2,.55,.02,Hi,-.34),yi(.13,1.1,.3,.9,.3,Hi,-.29),yi(.09,.6,.26,1.5,.345,Hi,-.04),yi(.08,.6,.22,1.3,-.35,Hi,-.06),yi(.075,1.4,.24,.7,-.26,Hi,.335),yi(.055,.5,1.5,.4,.385,Hi-.06,-.2),yi(.05,.5,1.4,.4,-.18,Hi-.05,-.385),yi(.045,.9,1.5,.4,-.29,Hi-.05,.385)]),LE=Je(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return yi(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));var Um=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new rt(n)),mm=[];var qb=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new rt(n));function vh(n,t,e,i,s,r=Um){for(;i--;)un(n,t,e,_i()*s*1.6,1.2+Math.random()*s,_i()*s*1.6,.13,.75,r[i%6])}function Nm(n=0,t=0,e=70){for(;e--;)un(n+_i()*7,3+Math.random()*2.5,t+_i()*7,_i()*2,1+Math.random()*2.5,_i()*2,.16,2.2,Um[e%6],2.2)}var Yb=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(c)*l,Math.sin(c)*l),t.stroke()}}return new kn(n)})(),Zb=new Re({map:Yb,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),DE=new sn(2.7,2.7).rotateX(-Math.PI/2),gm=[];var UE=new Bs(.8,1,72).rotateX(-Math.PI/2),Nf=[];var NE=(()=>{let n=new Vt(.95,.74,.42,11,2),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getZ(e),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);t.setX(e,i*o),t.setZ(e,s*o),t.getY(e)>.1&&t.setY(e,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();var Ff={};function kf(n){if(Ff[n])return Ff[n];let t=640,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=d=>{let y=Math.sin(d*127.1+n*311.7)*43758.5453;return y-Math.floor(y)},r=23,o=t/5.2;i.translate(t/2,t/2),i.lineJoin="round";let a=Array.from({length:r},(d,y)=>[(y+(s(y)-.5)*.62)/r*6.2832,1+(y%2?.13:-.07)+(s(y+40)-.5)*.2]),c=(d,y=0)=>{i.beginPath(),a.forEach(([g,m])=>i.lineTo(Math.cos(g)*m*d*o,Math.sin(g)*m*d*o+y)),i.closePath()},l=i.createRadialGradient(0,0,o*.9,0,0,o*2.4);l.addColorStop(0,"rgba(240,250,255,.85)"),l.addColorStop(.35,"rgba(225,243,250,.32)"),l.addColorStop(1,"rgba(225,243,250,0)"),i.fillStyle=l,i.beginPath(),i.arc(0,0,o*2.45,0,7),i.fill();for(let d=0;d<17;d++){let y=(d+s(d+9)*.8)/17*6.2832,g=1,m=5+s(d+3)*5,f=1.45+s(d+70)*1.05;i.strokeStyle="rgba(248,253,255,.95)";let _=Math.cos(y)*o,x=Math.sin(y)*o;for(;g<f;){let M=g+.16+s(d*9+g*31)*.16;y+=(s(d*5+g*77)-.5)*.3;let S=Math.cos(y)*M*o,w=Math.sin(y)*M*o;if(i.lineWidth=Math.max(1,m*(1-(g-1)/(f-.95))),i.beginPath(),i.moveTo(_,x),i.lineTo(S,w),i.stroke(),s(d*3+g*13)<.4){let T=y+(s(d+g*9)-.5)*2.2;i.lineWidth*=.55,i.beginPath(),i.moveTo(S,w),i.lineTo(S+Math.cos(T)*o*.22,w+Math.sin(T)*o*.22),i.stroke()}_=S,x=w,g=M}}c(1.1),i.fillStyle="#f5fbfe",i.fill(),c(1.02),i.fillStyle="#cfeaf4",i.fill(),i.save(),c(.98),i.clip();let h=i.createLinearGradient(0,-o*1.15,0,o*.1);h.addColorStop(0,"#b9ecf5"),h.addColorStop(.45,"#4db9cd"),h.addColorStop(1,"#127a92"),i.fillStyle=h,i.fillRect(-t,-t,t*2,t*2),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let d=0;d<26;d++){let y=Math.PI+(d+s(d))/26*Math.PI,g=o*1.1;i.beginPath(),i.moveTo(Math.cos(y)*g,Math.sin(y)*g),i.lineTo(Math.cos(y)*g*.96,Math.sin(y)*g+o*.34),i.stroke()}c(.95,o*.24);let u=i.createRadialGradient(0,o*.35,0,0,o*.24,o*1.05);u.addColorStop(0,"#01161f"),u.addColorStop(.7,"#042a38"),u.addColorStop(1,"#0b4a5c"),i.fillStyle=u,i.fill(),i.lineWidth=7,i.strokeStyle="rgba(214,243,250,.75)",i.stroke(),i.lineWidth=2;for(let d=0;d<9;d++)i.strokeStyle=`rgba(150,215,230,${.12+.2*s(d+5)})`,i.beginPath(),i.ellipse((s(d)-.5)*o,o*(.05+s(d+20)*.7),o*(.1+s(d+2)*.22),o*.03,0,0,7),i.stroke();i.restore();let p=new kn(e);return p.colorSpace=He,p.anisotropy=8,Ff[n]=new Re({map:p,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3})}var xm=[0,1,2].map(n=>{let t=new ni,e=5;for(let s=0;s<e;s++){let r=s/e*6.2832+n,o=.5*(.7+.5*Math.abs(Math.sin(s*3.7+n*2.1)));t[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o*.75)}return new Fs(t,{depth:.15,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(-Math.PI/2)});function Vf(n,t=1,e=13){let i=new se,s=new re(new sn(5.2*n,5.2*n).rotateX(-Math.PI/2),kf(t));s.position.y=.014,s.renderOrder=1,i.add(s),i.slabs=[],i.bits=[];for(let r=0;r<e;r++){let o=(r+Math.random()*.7)/e*6.2832,a=.55+Math.random()*.75,c=new re(xm[r%3],hh);c.castShadow=!0,Object.assign(c,{a:o,big:a,r:n*(1.1+Math.random()*.2),lean:.25+Math.random()*.55,late:Math.random()*.12}),c.rotation.order="YXZ",c.rotation.y=Math.PI/2-o,i.add(c),i.slabs.push(c)}for(let r=0;r<6;r++){let o=new re(xm[r%3],hh);Object.assign(o,{a:r*1.9,r:n*(.35+Math.random()*.4),k:(.3+Math.random()*.35)*n}),o.scale.setScalar(o.k),i.add(o),i.bits.push(o)}return i.set=(r,o,a)=>{i.visible=r>.01,s.rotation.y=Math.PI/2-vt.az,s.scale.setScalar(Math.max(.01,r<1?r*(1.4-.4*r):1)),i.slabs.forEach(c=>{let l=Math.min(1,Math.max(0,(o-c.late)/.34)),h=Math.sin(l*Math.PI)*.7*c.big,u=c.big*n*.74*Math.min(1,l*3)*r;c.visible=u>.02,c.scale.set(u,u,u),c.position.set(Math.cos(c.a)*c.r*(.8+.2*l)*(.5+.5*r),.02+h,Math.sin(c.a)*c.r*(.8+.2*l)*(.5+.5*r)),c.rotation.x=-c.lean*(1+(1-l)*2.4)*r}),i.bits.forEach((c,l)=>{let h=c.a+a*.12*(l%2?1:-1),u=Math.max(.01,c.k*Math.min(1,Math.max(0,(o-.9)*2))*r);c.scale.setScalar(u),c.position.set(Math.cos(h)*c.r*r,-.05*n+.03*Math.sin(a*2.1+l*2),Math.sin(h)*c.r*r),c.rotation.set(.12*Math.sin(a*1.7+l),h*2,.12*Math.cos(a*1.4+l))})},i.set(0,0,0),i}function Fm(){let n=new se,t=new Zt({color:"#8d99a6",roughness:.35,normalMap:Qs,normalScale:new $(.25,.25)}),e=new Zt({color:"#0b0a0c",roughness:.12}),i=new Zt({color:"#e9edf0",roughness:.5}),s=new Re({color:"#fff"}),r=(h,u,p,d,y,g=1,m=1,f=1,_=a)=>{let x=new re(h,u);return x.position.set(p,d,y),x.scale.set(g,m,f),x.castShadow=!0,_.add(x),x},o=new Ct(1,28,22),a=new se;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let h of[-1,1]){r(o,e,h*.2,.72,.36,.085,.1,.06),r(o,s,h*.2-.025,.76,.41,.026,.03,.02);for(let p=0;p<3;p++){let d=r(new Vt(.006,.003,.34,5),i,h*.32,.5+p*.035,.43);d.rotation.z=Math.PI/2+h*(.18-p*.16)}let u=r(o,t,h*.55,.02,.12,.1,.3,.18);u.rotation.z=h*.9}let c=Vf(.76,2,9),l=new re(new Bs(eh.sealR-.07,eh.sealR,60).rotateX(-Math.PI/2),new Re({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return l.position.y=.013,l.renderOrder=2,n.add(a,c,l),n.body=a,n.hole=c,n.warn=l,n.visible=!1,le.add(n),n}function Bm(n){n&&!pe&&(pe=Fm()),pe&&(ai>0&&!n||(pe.visible=!!n,n&&(pe.position.set(n[0],0,n[1]),pe.at!==n[0]+","+n[1]&&(pe.at=n[0]+","+n[1],pe.t=0),pe.soon=n[2]===0,pe.warn.visible=!0,ai=0)))}function Om(){if(!pe)return;pe.visible=!0,ai=2.6,pe.warn.visible=!1;let{x:n,z:t}=pe.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;un(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function Da(){ai=0,pe&&(pe.visible=!1)}var zm=0,km={value:new P(0,0,0)},Bf=new rt,Aa=0,oh=!1;function Hf(n,t){zm=n,km.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),bh.geometry.setDrawRange(0,n===2?qf:n===1?420:240)}function Ua(n,t){let e=Math.hypot(n,t)||1;return no*nh(bn.shape,n/e,t/e)}var FE=[new fs([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new $(n,t)),40),new $t(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new Vt(.17,.19,.05,28).translate(0,.435,0)],$b=[new Zt({color:"#d8203c",roughness:.42}),new Zt({color:"#f3f3ef",roughness:.5}),new Zt({color:"#f3f3ef",roughness:.5})];function Jb(n,t){for(let e=Nf.length;e--;){let i=Nf[e];i.t+=t;let s=i.t/.5;if(s>=1){le.remove(i),i.material.dispose(),Nf.splice(e,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(gm=gm.filter(e=>(e.t+=t,e.t>e.life?(le.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),mm=mm.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return le.remove(e),vh(e.position.x,1.7,e.position.z,34,3.4,qb),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),Gb.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+e.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let u=0;u<14;u++){let p=Math.random()*6.283;un(e.position.x+Math.cos(p)*.45,.08,e.position.z+Math.sin(p)*.45,Math.cos(p)*2.4,.8+Math.random()*1.4,Math.sin(p)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+l*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-vt.az+e.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),pe?.visible&&pe.hole.set(ai>0?Math.min(1,ai*1.6):Math.min(1,.2+(pe.t=(pe.t||0)+t)*3),pe.t||1,n),pe?.visible){if(ai>0){ai-=t;let e=Math.min(1,(2.6-ai)*5)*Math.min(1,Math.max(0,ai)*2.2);pe.body.position.y=-1.5+1.75*e,pe.body.rotation.y=Math.sin(n*5)*.5,ai<=0&&(pe.visible=!1)}else pe.body.position.y=pe.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),pe.warn.material.opacity=pe.soon?.55+.4*Math.sin(n*11):.3;pe.body.rotation.y||=0}if(Aa+=((zm===2?1:0)-Aa)*Math.min(1,t*1.2),Aa>.02){let e=Xe.position.length(),i=Js==="night";Bf.set(i?"#31506b":Js==="dusk"?"#cdbcc8":"#dfeaf1"),oh=!0,Ee.fog.color.copy(Bf),Ee.fog.near=e-no*.15+(1-Aa)*60,Ee.fog.far=e+no*.72+(1-Aa)*160,Ee.background=Bf}else oh&&(oh=!1,Ee.fog.near=1e5,Ee.fog.far=2e5,Ee.background=Ca[Js]?.t||Ee.background);Vb.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var io=1200,to=new Float32Array(io*3).fill(-99),fh=new Float32Array(io*2),Wf=[],ym=0;for(let n=0;n<io;n++)Wf.push([0,0,0,0,1]);var Ks=new de;Ks.setAttribute("position",new ge(to,3));Ks.setAttribute("k",new ge(fh,2));var Gm=new Float32Array(io*3).fill(1);Ks.setAttribute("c",new ge(Gm,3));var eo={value:600},Xf=new Fr(Ks,new vn({transparent:!0,depthWrite:!1,uniforms:{s:eo},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));Xf.frustumCulled=!1;Xf.renderOrder=5;Ee.add(Xf);var Kb=new rt(.93,.97,1);function un(n,t,e,i,s,r,o,a,c=vt.dust||Kb,l=7){let h=ym=(ym+1)%io;to.set([n,t,e],h*3),Wf[h]=[i,s,r,a,a,l],c.toArray(Gm,h*3),fh[h*2]=o,fh[h*2+1]=.8}var _i=()=>Math.random()-.5;var _m=0,Vm=-99;function jb(n,t){Vm=Ze.t.value,Ze.rip.value[_m=(_m+1)%4].set(n,t,Ze.t.value,0)}function Na(n,t){jb(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;un(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var qf=1100,Hm=new Float32Array(qf*3);for(let n=0;n<qf;n++)Hm.set([_i()*34,Math.random()*14,_i()*34],n*3);var Yf=new de;Yf.setAttribute("position",new ge(Hm,3));var bh=new Fr(Yf,new vn({transparent:!0,depthWrite:!1,uniforms:{t:Ze.t,s:eo,w:km},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));bh.frustumCulled=!1;Yf.setDrawRange(0,240);bh.renderOrder=6;Ee.add(bh);var Wi={t:0,b:0,r:0},Mm=new P,vm=new P,vt={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},fe={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},Un=0,gn=0,Pa=1,dh={fps:60,scale:1},Qb=devicePixelRatio||1,Zf=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],La=Zf.length-1,Mi=1,$f="auto",Zs=.016,$s=0,ph=0,ah=0,Wm=0,lh=!1,tS=0;function mh(n){Mi=Math.max(0,Math.min(La,n));let t=Zf[Mi];Pa=Math.min(Qb,t.pr),Ys.mirror=!!t.mir,rn.shadow.mapSize.x!==t.sh&&(rn.shadow.mapSize.set(t.sh,t.sh),rn.shadow.map?.dispose(),rn.shadow.map=null),dh.level=Mi}function Xm(n,t){$f=n,lh=!1,Wm=ah=$s=0,Zs=.016,ph=1,mh(n==="sharp"?0:n==="smooth"?La-1:t!==void 0?Math.max(js?1:0,t-1):js?1:0)}async function eS(){if($f!=="auto")return;let n=qe.getContext(),t=new Uint8Array(4),e=()=>{let i=performance.now();return Sh(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,t),performance.now()-i};for(;;){e();let i=[e(),e(),e(),e()].sort((r,o)=>r-o),s=i[1];if(dh.ms=s,s<10.5||Mi===La)break;mh(s>60?La:Mi+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}dh.onLevel?.(Mi),Zs=.016,$s=0,ph=0}function nS(n){if(!($f!=="auto"||n>.24||lh||!n)&&(Zs+=(n-Zs)*.08,!((ph+=n)<.8)&&($s=Zs>.0188?$s+n:Math.max(0,$s-n*2),!($s<.6)))){if($s=0,ph=-.4,ah&&Zs>ah*.93&&++Wm>1){mh(js?1:0),lh=!0;return}ah=Zs,Mi<La?(mh(Mi+1),dh.onLevel?.(Mi)):lh=!0}}function qm(){let n=innerWidth,t=innerHeight;n===Un&&t===gn&&qe.getPixelRatio()===Pa||(Un=n,gn=t,qe.setPixelRatio(Pa),qe.setSize(n,t,!1),Xe.aspect=n/t)}var Qr=new on(60,1,.3,260);function iS(n){let[t,e,i,s]=n.r,r=gn-e-s;Qr.position.set(...n.p),Qr.lookAt(...n.l),Qr.aspect=i/s,Qr.updateProjectionMatrix();let o=eo.value;eo.value=s*Pa/(2*Math.tan(Qr.fov*Math.PI/360)),qe.setScissorTest(!0),qe.setScissor(t,r,i,s),qe.setViewport(t,r,i,s),qe.info.render.frame++,qe.render(Ee,Qr),qe.setScissorTest(!1),qe.setViewport(0,0,Un,gn),eo.value=o}function Sh(n,t){qm(),Ze.t.value=n;let e=Un/gn,i=vt.mode==="lobby",s=vt.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=vt.mode==="replay"||vt.mode==="dress",c=vt.mode==="replay"?{p:.34,fov:e<1?58:40}:vt.mode==="dress"?{p:.16,fov:e<1?50:36}:vt.mode==="cards"?{p:e<1?.92:.8,fov:e<1?46:38}:s?{p:.315,fov:e<1?56:42}:vt.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};vt.intro=Math.min(1,vt.intro+t/2);let l=1-Math.exp(-t*(vt.mode==="replay"?7:2.6*Math.min(1,.3+vt.intro*1.6)));fe.p+=(c.p-fe.p)*l,fe.fov+=(c.fov-fe.fov)*l;for(let y in Wi)Wi[y]+=((vt.pad?vt.pad[y]:0)-Wi[y])*Math.min(1,t*5);let h=Math.tan(fe.fov*Math.PI/360),u=Math.max(no,4.2)*(bn.shape==="square"?1.08:1.06)+.5,p=vt.mode==="cards"?Math.max(4.05/(h*e),4.6/h)*1.02:vt.mode==="replay"?e<1?8.5:7:vt.mode==="dress"?4.6:s?i?Math.max(5.7/(2*h*e)+4.1,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(u*Un/(Un-Wi.r)/(h*e),u*Math.sin(fe.p)*(vt.pad?1.2*gn/Math.max(120,gn-Wi.t-Wi.b):1.42)/h)+u*.1;fe.d+=(p-fe.d)*l;let d=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):vt.az;{let y=((d-fe.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;fe.az+=y*l}fe.ty+=((vt.mode==="dress"?e<1?-.15:.6:a?.4:s?i?e<1?-1.15-(vt.lift||0)*.0062-Math.max(0,780-innerHeight)*.0062:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-fe.ty)*l,fe.tx+=((a&&vt.focus?vt.focus[0]:0)-fe.tx)*l,fe.tz+=((a&&vt.focus?vt.focus[1]:0)-fe.tz)*l,vt.shake*=Math.exp(-t*7),Xe.fov=fe.fov,vt.mode==="race"?Xe.view?.enabled&&Xe.clearViewOffset():s&&r?Xe.setViewOffset(Un,gn,Un*.2,0,Un,gn):vt.mode==="cards"?Xe.setViewOffset(Un,gn,0,gn*(e<1?.075:.1),Un,gn):vt.pad?Xe.setViewOffset(Un,gn,Wi.r/2,(Wi.b-Wi.t)/2,Un,gn):Xe.view?.enabled&&Xe.clearViewOffset(),Xe.position.set(fe.tx+Math.cos(fe.az)*Math.cos(fe.p)*fe.d+_i()*vt.shake,Math.sin(fe.p)*fe.d+_i()*vt.shake,fe.tz+Math.sin(fe.az)*Math.cos(fe.p)*fe.d);{let y=vt.track;y?(Xe.position.lerp(Mm.set(...y.p),y.w),vm.set(fe.tx,fe.ty,fe.tz).lerp(Mm.set(...y.l),y.w),Xe.lookAt(vm),Xe.fov=vt.mode==="race"?vt.fovR||60:y.fov?fe.fov+(y.fov-fe.fov)*y.w:fe.fov+9*y.w,y.roll&&Xe.rotateZ(y.roll*y.w)):Xe.lookAt(fe.tx,fe.ty,fe.tz)}if(Xe.updateProjectionMatrix(),Ra&&(le.position.set(0,vt.tilt?.[2]||0,0),le.rotation.set(vt.tilt?.[0]||0,0,vt.tilt?.[1]||0),vt.sunAt)){let[y,g,m]=vt.sunAt;rn.target.position.set(y,g,m),rn.position.set(...bm[Js].sun).normalize().multiplyScalar(36).add(rn.target.position)}eo.value=gn*Pa/(2*(Ra?Math.tan(Xe.fov*Math.PI/360):h));for(let y=0;y<io;y++){let g=Wf[y];if(g[3]<=0)continue;let m=t*(vt.slow??1);g[3]-=m,g[1]-=(g[5]||7)*m;let f=y*3;to[f]+=g[0]*m,to[f+1]+=g[1]*m,to[f+2]+=g[2]*m,fh[y*2+1]=Math.max(0,g[3]/g[4])*.85,g[3]<=0&&(to[f+1]=-99)}Ks.attributes.position.needsUpdate=Ks.attributes.k.needsUpdate=Ks.attributes.c.needsUpdate=!0,zf=zf.filter(y=>{y.t+=t;let g=Math.max(0,y.t);if(g>3.4)return Am(y.g),!1;let m=g*y.s;return y.g.position.set(y.dx*m*.9,-.02*g-Math.max(0,g-.5)**2*.22,y.dz*m*.9),y.g.rotation.set(y.rx*.12*g,0,y.rz*.12*g),!0});for(let y=0;y<2;y++)vt.dv+=(-vt.dip*70-vt.dv*7)*t/2,vt.dip+=vt.dv*t/2;Ra||(le.position.y=Math.sin(n*.7)*.022+Math.max(-.16,vt.dip)),Ra||le.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),Of&&++Ib%3===0&&(gh.needsUpdate=!0,Of=!1),Jb(n,t),Fb&&(Rm.opacity=.42+.16*Math.sin(n*3)),Ze.on.value=n-Vm<4?1:0,Ys.near=s||a,Df(),qe.shadowMap.needsUpdate=++tS%Zf[Mi].ev===0,qe.info.render.frame++,qe.render(Ee,Xe),vt.pip&&iS(vt.pip),nS(t)}var BE=new pa,OE=new On(new P(0,1,0),0),zE=new P;Sm.addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),400)});var Ra=null,kE=new rt;async function Ym(n=[],t=()=>{}){let e=()=>new Promise(a=>setTimeout(a,12));await yh;let i=0;for(let a of th)qe.initTexture(a),t(++i/th.length*.5),await e();let s=new se,r=new We(.01,.01,.01);s.position.y=-30;for(let a of[Wb,Xb,Zb,new Re({transparent:!0,depthWrite:!1,toneMapped:!1,side:Ie}),Im,Rm,hh,kf(1),kf(2),...$b,...n]){let c=new re(r,a),l=new hs(r,a,1);c.castShadow=l.castShadow=!a.transparent,s.add(c,l)}s.add(new cs(Hb),new cs(new Oi({map:Lm,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new re(r,new Re({side:Ie,transparent:!0,depthWrite:!1,toneMapped:!1})),new re(r,new Re({transparent:!0,depthWrite:!1,toneMapped:!1}))),Ee.add(s),sS(),pe.visible=!0;let o=vt.mode;qm();for(let a of["aim",o])vt.mode=a,Ys.near=a!=="aim",Df();t(.55);try{await Promise.race([qe.compileAsync(Ee,Xe),new Promise(a=>setTimeout(a,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])vt.mode=a,Sh(performance.now()/1e3,0),t(a==="aim"?.9:1),await e();Ee.remove(s),pe.visible=!1,vt.mode=o,vt.shake=0,await eS()}function sS(){pe||(pe=Fm()),pe.visible=!1}var St=Math.PI,so=(n,t,e)=>new P(n,t,e),Wn=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e));function ve(n,t){let e=n.attributes.position,i=so(0,0,0);for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),t(i),e.setXYZ(s,i.x,i.y,i.z);return n.computeVertexNormals(),n}function ro(n){let t=[],e=new rt,i=(a,c,l=0,h=0,u=0)=>{a.index||a.setIndex([...Array(a.attributes.position.count).keys()]),a.translate(l,h,u);let p=a.attributes.position,d=new Float32Array(p.count*3);for(let y=0;y<p.count;y++)typeof c=="function"?c(e,p.getX(y),p.getY(y),p.getZ(y)):e.set(c),e.toArray(d,y*3);a.setAttribute("color",new ge(d,3));for(let y in a.attributes)["position","normal","uv","color"].includes(y)||a.deleteAttribute(y);t.push(a)},s=new rt(xi[n]),r=new rt("#f4f1ea"),o=(a,c)=>s.clone().lerp(new rt(a),c);return{parts:t,add:i,M:s,W:r,mix:o,deep:o("#05070c",.45),light:o("#ffffff",.4),gold:"#d9a336",ball:(a,c=20,l=14)=>new Ct(a,c,l),dome:(a,c,l=32,h=18)=>new Ct(a,l,h,0,2*St,0,St/2).scale(1,c,1),tor:(a,c,l=40)=>new $t(a,c,12,l).rotateX(St/2),tube:(a,c,l=c,h=24,u=9)=>{let p=new us(a.map(g=>so(...g))),d=new ca(p,h,1,u),y=d.attributes.position;for(let g=0;g<=h;g++){let m=p.getPointAt(g/h),f=c+(l-c)*(g/h);for(let _=0;_<=u;_++){let x=g*(u+1)+_;y.setXYZ(x,m.x+(y.getX(x)-m.x)*f,m.y+(y.getY(x)-m.y)*f,m.z+(y.getZ(x)-m.z)*f)}}return d},fuzz:(a,c=1,l=1,h=1)=>ve(new Ct(a,26,20),u=>{let p=u.x/a,d=u.y/a,y=u.z/a,g=1+.07*Math.sin(p*13+1)*Math.sin(d*14)*Math.sin(y*12+2)+.05*Math.sin(p*25+y*21+d*17);u.set(u.x*g*c,u.y*g*l,u.z*g*h)}),done:()=>Je(t)}}var Zm=["cone","trapper","frog","freeze","pan","igloo","antlers","octo","knight","space"],$m=["trapper","frog"];function Jm(n,t){let{add:e,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,dome:h,tor:u,tube:p,fuzz:d,done:y}=ro(t),g=.03;if(n==="cone"&&(e(new hn(.42,.034,.42,3,.015),r("#14161a",.75),0,.29,g),e(new Vt(.028,.165,.44,34,40),(f,_,x)=>f.copy(x>.42&&x<.5||x>.58&&x<.63?s:i),0,.52,g),e(u(.026,.008,24),o,0,.74,g)),n==="trapper"){let f=r("#5a3a22",.35);e(h(.205,.92),f,0,.245,g),e(ve(d(.1,1.9,.62,.42),_=>{let x=_.x/.205,M=.2+_.z;_.x=Math.sin(x)*M,_.z=Math.cos(x)*M}),s,0,.292,g);for(let _ of[-1,1])e(d(.1,.42,1.55,.95),s,_*.206,.14,g-.035),e(l(.09).scale(.4,1.5,.85),f,_*.226,.16,g-.035),e(p([[_*.225,.02,g-.03],[_*.235,-.06,g],[_*.21,-.13,g+.02]],.008),f);e(d(.1,1.7,1,.5),s,0,.2,g-.175)}if(n==="frog"){e(h(.212,.98),i,0,.235,g),e(u(.203,.024),o,0,.24,g);for(let _ of[-1,1])e(l(.07),i,_*.105,.43,g+.055),e(l(.053),s,_*.112,.442,g+.09),e(l(.03),"#101317",_*.115,.446,g+.121),e(l(.011),"#ffffff",_*.108,.46,g+.146),e(l(.026).scale(1,.65,.5),"#ff8fa3",_*.135,.312,g+.152);let f=[];for(let _=0;_<=8;_++){let x=-.55+_/8*1.1,M=.335+.03*(x/.55)**2,S=.212*Math.sqrt(1-((M-.235)/.208)**2)+.004;f.push([Math.sin(x)*S,M,g+Math.cos(x)*S])}e(p(f,.009),"#12241a")}if(n==="freeze"){e(ve(new Ct(.215,48,26,0,2*St,0,St*.55),_=>{let x=Math.atan2(_.z,_.x),M=Math.max(0,.1-_.y)/.1;_.y-=M*(.03*Math.sin(x*5)+.018*Math.sin(x*9+1));let S=1+.02*Math.sin(_.y*40+x*3);_.x*=S,_.z*=S}),(_,x,M)=>_.copy(i).lerp(s,.25),0,.265,g),e(u(.142,.017),"#b8792f",0,.475,g),e(ve(new ke(.15,.4,72,46),_=>{}),(_,x,M,S)=>{let w=Math.atan2(S-g,x)/(2*St),T=Math.abs(((w*12+M*11)%1+1)%1-.5),A=Math.abs(((w*12-M*11)%1+1)%1-.5);_.set("#e0a65a").lerp(new rt("#9c5f22"),Math.max(Wn(.38,.47,T),Wn(.38,.47,A)))},0,.675,g);let f=["#ffd23f","#ff5fa2","#4fd1ff","#ffffff","#7be05a"];for(let _=0;_<26;_++){let x=_*2.4,M=.05+_*7%26/26*.1,S=Math.sqrt(.215**2-M*M)+.003;Math.sin(x)>.2&&M<.07||e(new Gn(.0065,.022,3,6).rotateZ(_),f[_%5],Math.cos(x)*S,.265+M,g+Math.sin(x)*S)}}if(n==="pan"){let f=r("#1b1e23",.55);e(new Vt(.25,.215,.022,44),f,0,.335,g),e(new Vt(.275,.245,.06,44,1,!0),i,0,.362,g),e(u(.275,.011,48),i,0,.392,g),e(new Vt(.268,.238,.056,44,1,!0).scale(-1,1,1),f,0,.363,g),e(new hn(.055,.028,.34,3,.013).rotateX(.16),f,0,.405,g-.405),e(ve(new Ct(.2,60,16),_=>{let x=Math.atan2(_.z,_.x),M=1+.1*Math.sin(x*3+.6)+.06*Math.sin(x*5+2);_.set(_.x*M,_.y*.13,_.z*M)}),"#fffdf6",0,.368,g),e(l(.082,28,18).scale(1,.72,1),"#ffb515",.015,.393,g+.015),e(l(.017).scale(1.4,.5,1),"#fff3c4",-.012,.442,g+.045);for(let _=0;_<9;_++)e(l(.0055,6,5),"#2a2420",Math.cos(_*2.4)*(.1+.008*_),.392,g+Math.sin(_*2.4)*(.1+.006*_))}if(n==="igloo"){let f=new rt("#86b4cf"),_=new rt("#f2f9fd");e(h(.225,1.02,150,60),(x,M,S,w)=>{let T=(S-.265)/.23,A=T*4.6,v=Math.atan2(w-g,M)/(2*St)+.5,b=[15,14,12,9,5][Math.min(4,Math.floor(A))],R=v*b+Math.floor(A)%2*.5,U=Math.min(Math.abs(A-Math.round(A))*1,Math.abs(R-Math.round(R))*1);x.copy(_).lerp(f,1-Wn(.03,.1,U))},0,.265,g),e(new Vt(.088,.088,.12,28,1,!1,-St/2,St).rotateX(-St/2).scale(1,1.15,1),_,0,.27,g+.22),e(new $t(.082,.017,10,26,St).scale(1,1.15,1),f,0,.27,g+.28),e(new Us(.068,24,0,St).scale(1,1.15,1),"#0d2334",0,.272,g+.2825),e(new Vt(.007,.007,.2,8),"#7b5a3a",0,.58,g),e(ve(new We(.16,.095,.007,12,4,1),x=>{x.z+=.014*Math.sin((x.x+.08)*40),x.y*=1-.25*(x.x+.08)/.16}),i,.085,.63,g)}if(n==="antlers"){e(new $t(.2,.02,10,40,St).scale(1,1,1.6),i,0,.2,g);let f=["#ff4b4b","#ffd23f","#4fd1ff","#6fe07a"],_=0;for(let x of[-1,1]){let M=[[x*.1,.345,g],[x*.2,.52,g-.02],[x*.33,.62,g],[x*.38,.78,g+.03]];e(p(M,.026,.012,26),"#8a5b34"),e(p([[x*.185,.5,g-.015],[x*.16,.6,g+.01],[x*.17,.68,g+.03]],.019,.009,14),"#8a5b34"),e(p([[x*.32,.615,g],[x*.41,.63,g+.02],[x*.47,.69,g+.03]],.017,.009,14),"#8a5b34"),e(p([[x*.355,.69,g+.01],[x*.3,.75,g+.02],[x*.285,.81,g+.03]],.014,.008,12),"#8a5b34"),e(l(.035).scale(1,.6,1),i,x*.103,.375,g);let S=new us(M.map(T=>so(...T))),w=[];for(let T=0;T<=40;T++){let A=S.getPointAt(T/40),v=T*.75,b=.028-T*3e-4;w.push([A.x+Math.cos(v)*b,A.y+Math.sin(v)*b*.5,A.z+Math.sin(v)*b]),T%7===3&&e(l(.0205,12,10).scale(1,1.3,1),f[_++%4],A.x+Math.cos(v)*.03,A.y-.012,A.z+.036)}e(p(w,.0045,.0045,110,5),"#1d5a35")}}if(n==="octo"){e(ve(l(.165,34,26),f=>{f.y*=f.y>0?1.18:.8;let _=1-.12*Wn(.02,-.12,f.y);f.x*=_,f.z*=_}),(f,_,x,M)=>f.copy(i).lerp(a,.5*Wn(.5,.62,x)),0,.46,g);for(let f=0;f<8;f++){let _=(f+.5)/8*2*St,x=Math.cos(_),M=Math.sin(_),S=M>.3?.07:0,w=f%2?.25:-.25,T=(A,v,b=0)=>[Math.cos(_+b)*A,v,g+Math.sin(_+b)*A];e(p([T(.07,.38),T(.17,.365),T(.225,.29+S*.7),T(.262,.215+S,w*.5),T(.315,.2+S,w),T(.335,.25+S,w*1.3),T(.3,.268+S,w*1.4)],.042,.013,30,10),i);for(let A=0;A<4;A++)e(l(.013-A*.0015,8,6),a,...T(.235+A*.026,.245+S-A*.012+(A>2?.012:0),w*A*.25))}for(let f of[-1,1])e(l(.044),s,f*.064,.46,g+.128),e(l(.023),"#101317",f*.066,.457,g+.156),e(l(.008,8,6),"#ffffff",f*.06,.468,g+.176);e(new $t(.017,.007,8,18),o,0,.405,g+.143)}if(n==="knight"){let f=r("#a9b2bb",.82),_=r("#3c444c",.8);e(h(.222,1.02,40,22),f,0,.235,g),e(u(.219,.017),c,0,.24,g),e(ve(new Ct(.226,26,14,St*.72,St*1.56-St*0,St*.5,St*.26),M=>{}).rotateY(St*0),f,0,.245,g);let x=new Ct(.238,40,14,St*.12,St*.76,St*.36,St*.2);x.rotateX(-.72),e(x,_,0,.255,g);for(let M=-3;M<=3;M++){let S=M*.2;e(new Gn(.006,.035,3,6).rotateX(-.95),"#0d1013",Math.sin(S)*.232,.41-Math.abs(M)*.006,g+Math.cos(S)*.182)}for(let M of[-1,1])e(new Vt(.027,.027,.025,18).rotateZ(St/2),c,M*.226,.27,g+.01);for(let M=0;M<11;M++){let S=M/10,w=1.35+S*2.1,T=.17+.05*Math.sin(S*St);e(d(.066*(1-.45*S),.62,1,1),M%2?i:r("#fff",.14),0,.42+Math.sin(w)*T-.02*S,g-.1+Math.cos(w)*T*1.35)}e(new Vt(.018,.026,.06,12),c,0,.475,g-.04)}if(n==="space"){e(u(.232,.036,48).scale(1,.9,1),i,0,0,.03),e(u(.24,.016,48),"#dfe5ea",0,.035,.03);for(let f=0;f<8;f++)e(l(.013,8,6),"#8b949c",Math.cos(f*.785+.4)*.268,0,.03+Math.sin(f*.785+.4)*.268);for(let f of[-1,1])e(new Vt(.055,.062,.05,24).rotateZ(St/2),i,f*.34,.2,.05),e(new Vt(.034,.034,.02,20).rotateZ(St/2),"#dfe5ea",f*.37,.2,.05);e(p([[.37,.22,.05],[.395,.36,.04],[.4,.5,.03]],.007),"#8b949c"),e(l(.026),"#ff4b3a",.4,.515,.03)}let m=y();return n==="pan"&&m.translate(0,-.34,-0).rotateX(.5).translate(0,.405,0),n!=="space"&&m.translate(0,-.24,0).rotateX(-.13).translate(0,.24+({cone:.045,trapper:.045,frog:.045,freeze:.02,pan:.03,igloo:.02,antlers:0,octo:0,knight:.035}[n]||0),-.008),m}var Km=()=>new Ct(.335,40,28).scale(1,.98,1.02).translate(0,.21,.055),jm=["tache","carrot","goggles","monocle"];function Qm(n,t){let{add:e,M:i,W:s,mix:r,deep:o,light:a,gold:c,ball:l,tor:h,tube:u,done:p}=ro(t);if(n==="tache"){let d=r("#1d120b",.72);for(let y of[-1,1])for(let g=0;g<5;g++){let m=(g-2)*.011;e(u([[y*.008,.098+m*.7,.236],[y*.07,.088+m,.25],[y*.135,.066+m*.7,.222],[y*.19,.085+m*.3,.18],[y*.2,.128,.17],[y*.172,.14,.186]],.0185,.0055,26,8),d)}}if(n==="carrot"&&e(ve(new ke(.056,.4,26,40).rotateX(St/2),d=>{let y=(d.z+.2)/.4,g=1+.05*Math.sin(y*60)*(1-y);d.x*=g,d.y=d.y*g+.035*y*y,d.x+=.012*Math.sin(y*4)}),(d,y,g,m)=>d.set("#ff7f1e").lerp(new rt("#c94f08"),Math.max(0,Math.sin((m-.17)*150))**8*.7),0,.142,.385),n==="goggles"){e(((g,m)=>ve(g,f=>{let _=1+m*(1-(f.y/.065)**2);f.x*=_,f.z*=_}))(((g,m,f)=>new Vt(g,g,m,40,6,!0,-f,2*f))(.232,.118,1.2),.05),(g,m,f,_)=>g.set("#ff6a2b").lerp(new rt("#7a3bff"),Wn(.15,.26,f)).lerp(new rt("#ffd36b"),.65*Wn(.03,0,Math.abs(m+.09-(f-.2)*.8))),0,.205,.03);for(let g of[-.062,.062])e(new $t(.236,.016,10,44,2.44).rotateX(St/2).rotateY(-(St/2-1.22)-0),i,0,.205+g,.03);for(let g of[-1,1])e(new Gn(.018,.11,4,10),i,g*.222,.205,.03+.085);e(new Vt(.221,.221,.06,40,1,!0,1.15,2*St-2.3),o,0,.205,.03),e(new Vt(.2225,.2225,.016,40,1,!0,1.15,2*St-2.3),s,0,.205,.03)}if(n==="monocle"){let y=f=>f.rotateY(.68).translate(.13,.19,.192);e(y(new $t(.068,.012,12,40)),c),e(y(new $t(.058,.004,8,40).translate(0,0,.004)),i),e(l(.014),c,.185,.137,.15);let g=[];for(let f=0;f<=12;f++){let _=f/12;g.push([.185+.035*Math.sin(_*St),.137-.2*_-.07*Math.sin(_*St),.155+.02*_])}let m=new us(g.map(f=>so(...f)));for(let f=0;f<30;f++){let _=m.getPointAt(f/29);e(new $t(.0095,.0035,6,10).rotateY(f%2?1.57:0),c,_.x,_.y,_.z)}}return p()}var tg=["bowtie","medal","lei"];function eg(n,t,e){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,tor:u,tube:p,done:d}=ro(t);if(n==="bowtie"){i(u(.222,.04,44).scale(1,1.25,1),r,0,1.03,0);let y=e(.99)+.045;for(let g of[-1,1])i(ve(h(.1,26,18),m=>{let f=g*m.x/.1,_=.42+.58*Wn(-1,.75,f);m.x*=1.05,m.y*=.95*_,m.z*=.4*_,m.z+=.008*Math.sin(m.y*95)*Wn(.6,-.6,f)}),(m,f,_)=>m.copy(Math.hypot((f*24%1+1)%1-.5,(_*24%1+1)%1-.5)<.24?r:s),g*.105,1,y);i(h(.038).scale(.9,1.1,.8),a,0,1,y+.018)}if(n==="medal"){i(u(.222,.034,44).scale(1,1.35,1),s,0,1.035,0);for(let _ of[-1,1]){let x=new We(.058,1,.012,2,14,1);i(ve(x,M=>{let S=.5-M.y,w=1.04-S*(1.04-.7),T=M.x;M.set(_*.17*(1-S)+T,w,e(w)*Math.cos(Math.min(1,.2*(1-S)/.3))+.02+M.z-.03*(1-S))}),(M,S,w)=>{let T=Math.abs(S-_*.17*(1-(1.04-w)/.3400000000000001));M.copy(T<.013?r:s)})}let g=e(.62)+.035,m=-.05;((_,x,M,S)=>i(new Vt(_,_,x,44).rotateX(St/2+m),M,0,.62,g+S))(.115,.03,l,0),i(new $t(.108,.014,10,44).rotateX(m),"#f0c35a",0,.62,g+.014),i(h(.055,22,14).scale(1.05,.62,.32),"#fff0b8",-.015,.62,g+.02),i(new ke(.036,.05,4).rotateZ(St/2).scale(1,1,.35),"#fff0b8",.052,.62,g+.02),i(h(.007,8,6),"#6b4708",-.045,.628,g+.036),i(u(.02,.007,18).rotateX(St/2),l,0,.742,g-.005)}if(n==="lei"){let y=[s,r,c,o("#ffd23f",.75)],g=15;for(let m=0;m<2;m++)for(let f=0;f<g;f++){let _=(f+m*.5)/g*2*St,x=.235+m*.035,M=.055*Math.max(0,Math.sin(_))+m*.055,S=y[(f+m*2)%4],w=[],T=Math.cos(_)*x,A=Math.sin(_)*x,v=new jn().setFromUnitVectors(so(0,0,1),so(Math.cos(_),.3-m*.45,Math.sin(_)).normalize());for(let b=0;b<5;b++){let R=b/5*2*St+f,U=h(.031,10,8).scale(1,.72,.4).translate(.03,0,0).rotateZ(R).applyQuaternion(v);i(U,S,T,1.065-M,A)}i(h(.014,8,6).translate(0,0,.012).applyQuaternion(v),"#ffc531",T,1.065-M,A)}}return d()}var ng=["stripe","dots","check","zig","candy","race","fair","leo"],ig=["stripe","check","zig","fair","leo"];function sg(n,t,e,i){let{add:s,M:r,W:o,mix:a,deep:c,light:l,ball:h,tor:u,tube:p,fuzz:d,done:y}=ro(t),g=(f,_,x,M,S,w,T={})=>{let A=ve(new We(1,1,1,8,40,1),v=>{let b=.5-v.y,R=x+(M-x)*b,U=v.x*S*(1+(T.flare||0)*b),F=f+(_-f)*b+U,V=i(R);v.set(F,R,e(R)-V+Math.sqrt(Math.max(.001,V*V-F*F))+.03+v.z*(T.thick||.034)+(T.off||0)+.006*Math.sin(b*11+F*9))});s(A,w)},m=(f,_,x,M,S,w=.085)=>{for(let T=0;T<M;T++){let A=f+((T+.5)/M-.5)*x,v=i(_);s(new Vt(.0085,.011,w,6),S,A,_-w/2+.008,e(_)-v+Math.sqrt(Math.max(.001,v*v-A*A))+.03)}};if(n==="stripe"){let f=(_,x)=>Math.floor((_-.02)/.105)%2?o:r;s(ve(new $t(.215,.05,14,72).rotateX(St/2),_=>{_.y=_.y*1.7-.03*Math.max(0,_.z/.2)}),(_,x,M,S)=>_.copy(Math.sin(Math.atan2(S,x)*7)>0?r:o),0,1.045,0);for(let _ of[-1,1]){let x=_>0?.42:.36;g(_*.125,_*.15,1.05,x,.165,(M,S,w)=>M.copy(f(w)),{thick:.036}),m(_*.15,x,.16,8,o)}}if(n==="dots"){let f=(x,M,S)=>{let w=S/.066,T=M/.076+(Math.floor(w)&1)*.5;x.copy(Math.hypot(T-Math.floor(T)-.5,(w-Math.floor(w)-.5)*.87)<.27?o:r)};s(ve(new $t(.222,.036,14,60).rotateX(St/2),x=>{let M=Math.atan2(x.z,x.x);x.y=x.y*1.5+.007*Math.sin(M*9)}),r,0,1.035,0);let _=ve(new sn(2,1,60,56),x=>{let M=.5-x.y,S=1.045-.4*M-.035*(1-M)*(1-x.x*x.x),w=x.x*1.25*Math.pow(1-M,.8),T=Math.max(.24,i(S));x.set(Math.sin(w)*T,S,e(S)-i(S)+Math.cos(w)*T+.034+.011*Math.sin(w*9)*(1-M)+.02*M)});s(_,f),s(ve(_.clone(),x=>{x.z-=.012}).scale(1,1,1),c),s(h(.045).scale(1.1,.9,.8),r,0,1.03,-.25);for(let x of[-1,1])s(ve(new ke(.06,.2,14,6),M=>{M.z*=.3}).rotateZ(x*.75),r,x*.075,.95,-.29)}if(n==="check"){let f=a("#0a0c12",.62),_=a("#f7f0df",.72),x=S=>(w,T,A,v)=>{let b=(Math.atan2(v,T)/(2*St)*13+20)%1,R=(A*9.5+20)%1,U=b<.42?1:0,F=R<.42?1:0;w.copy(U&&F?f:U||F?a("#0a0c12",.3):r),(Math.abs(b-.71)<.045||Math.abs(R-.71)<.05)&&w.copy(_)},M=(S,w,T,A,v)=>s(ve(new $t(S,w,26,150).rotateX(St/2),b=>{let R=Math.atan2(b.z,b.x),U=1+.035*Math.sin(R*5+A*40)+.02*Math.sin(R*11);b.x*=U,b.z*=U,b.y=b.y*1.12+A*b.x-v*Math.max(0,Math.sin(R))}),x(S),0,T,.012);M(.222,.068,1.095,.1,0),M(.272,.076,1,-.09,.05)}if(n==="zig"){let f=A=>.83-.25*Math.pow(Math.abs(Math.sin(A)),2.2),_=(A,v)=>{let R=1.075+(f(A)-1.075)*v,U=Math.max(.205+.03*v,i(R)*1.02+.05+.012*Math.sin(A*11)*v);return[Math.cos(A)*U,R,Math.sin(A)*U+(Math.sin(A)>0?e(R)-i(R):0)*Math.abs(Math.sin(A))]},S=new sn(1,1,132,40),w=[];ve(S,A=>{let v=-(A.x+.5)*2*St,b=.5-A.y,R=_(v,b);w.push([v,b]),A.set(...R)});let T=0;s(S,A=>{let[v,b]=w[T++],R=b*5.2+.42*Math.abs((v/(2*St)*18%1+1)%1-.5)*2;A.copy([r,o,r,c,r,o,l][Math.floor(R+.2)%7])}),s(u(.21,.034).scale(1,1.3,1),c,0,1.075,0);for(let A=0;A<76;A++){let v=A/76*2*St,b=_(v,1);s(new Vt(.007,.0095,.062,5),A%2?o:r,b[0],b[1]-.026,b[2])}}if(n==="candy"){let _=x=>{let M=[];for(let S=0;S<=160;S++){let w=S/160*2*St,T=w*7+x*St,A=.232+.031*Math.cos(T);M.push([Math.cos(w)*A,1.04+.036*Math.sin(T)-.045*Math.max(0,Math.sin(w)),Math.sin(w)*A])}return M};s(p(_(0),.039,.039,220,10),r),s(p(_(1),.039,.039,220,10),"#fbf8f1");for(let x of[-1,1]){let S=e(.74)+.045,w=[],T=x*.085;w.push([T+x*.012,.56,S+.012],[T,.7,S],[T,.82,S-.02]);for(let R=1;R<=7;R++){let U=R/7*St;w.push([T+x*.062*(1-Math.cos(U)),.83+.07*Math.sin(U)-(R===7?.02:0),S-.028])}let A=p(w,.029,.029,90,12),v=[];for(let R=0;R<=90;R++)for(let U=0;U<=12;U++)v.push((R/90*8+U/12)%1<.5?1:0);let b=0;s(A,R=>R.set(v[b++]?r:"#fbf8f1"));for(let[R,U]of[[w[0],0],[w[w.length-1],1]])s(h(.029,12,10),U?r:"#fbf8f1",...R);s(p([[T+x*.03,1,e(.98)+.03],[T+x*.05,.95,S-.02],[T+x*.06,.905,S-.03]],.008),c)}}if(n==="race"){s(ve(new $t(.218,.05,16,72).rotateX(St/2),f=>{let _=Math.atan2(f.z,f.x);f.y=f.y*1.25+.008*Math.sin(_*8)}),(f,_,x,M)=>f.copy(Math.abs(x-1.04)<.017?o:r),0,1.04,0),s(h(.066).scale(.85,1,1),c,.2,1.03,-.13);for(let[f,_,x,M]of[[.62,.1,.5,0],[.48,-.1,.66,2]]){let S=[],w=ve(new We(1,1,1,60,24,1),A=>{let v=A.x+.5,b=A.y,R=.125+.085*v,U=.075*v*Math.sin(v*9+M);S.push([v,b]),A.set(.22+x*v*.75+U*.9+A.z*.022,1.03+_*v+b*R+U*.55,-.14-f*v*.9+A.z*.012)}),T=0;s(w,A=>{let[v,b]=S[T++];A.copy(v>.86?(Math.floor((v-.86)/.047)+Math.floor((b+.5)*4))%2?o:new rt("#15181d"):Math.abs(b)<.13?o:r)})}}if(n==="fair"){let f=(x,M)=>{let S=Math.abs(x-.5),w=Math.abs(M-.5),T=Math.max(S,w),A=Math.min(S,w);return T<.42&&(A<.055||Math.abs(S-w)<.06)||Math.abs(T+A-.36)<.05&&A>.07},_=[];for(let x=0;x<=34;x++){let M=x/34;_.push(new $(.252+.062*Math.sin(M*St)+.062*(1-M)**2,.885+.285*M))}s(new fs(_,200),(x,M,S,w)=>{let T=(S-.885)/.285,A=(Math.atan2(w,M)/(2*St)*9+9.75)%1,v=T<.1||T>.9;x.copy(v||T>.14&&T<.18||T>.82&&T<.86||T>.2&&T<.8&&f(A,(T-.2)/.6)?o:r)},0,0,.012),s(u(.256,.026,60),o,0,1.165,.012),s(u(.314,.026,60),o,0,.89,.012);for(let[x,M]of[[-1,.66],[1,.59]]){let S=e(M)+.06;s(p([[x*.03,.93,.33],[x*.05,.82,e(.82)+.04],[x*.075,M+.05,S]],.011),o),s(d(.072),x>0?o:r,x*.078,M,S+.012)}}if(n==="leo"){let f=a("#e8c48a",.45),_=new rt("#1d130d"),x=[];for(let v=0;v<72;v++)x.push([v*.7549%1*2*St,(v*.5698+.13)%1*2*St,v]);let M=(v,b)=>1+.045*Math.sin(v.x*95+b)*Math.sin(v.y*88)*Math.sin(v.z*97+1)+.04*Math.sin(v.x*51+v.y*63+v.z*47),S=(v,b,R)=>v.copy(b<.022?a("#5a3413",.6):b<.042&&Math.sin(R*2)>-.7?_:f),w=.275,T=.093,A=new $t(w,T,40,190).rotateX(St/2);s(ve(A,v=>{let b=M(v,0),R=Math.atan2(v.z,v.x),U=Math.cos(R)*w,F=Math.sin(R)*w;v.set(U+(v.x-U)*b,v.y*b*1.08-.06*Math.max(0,Math.sin(R)),F+(v.z-F)*b)}),(v,b,R,U)=>{let F=Math.atan2(U,b),V=Math.atan2(R-1.03+.06*Math.max(0,Math.sin(F)),Math.hypot(b,U)-w),k=9,H=0;for(let[j,B,st]of x){let dt=F-j,ft=V-B;dt-=2*St*Math.round(dt/(2*St)),ft-=2*St*Math.round(ft/(2*St));let Bt=Math.hypot(dt*w,ft*T);Bt<k&&(k=Bt,H=Math.atan2(ft,dt)+st)}S(v,k,H)},0,1.03,0);for(let v of[-1,1]){let b=v>0?.43:.5,R=.96,U=ve(new Ct(1,48,60),F=>{let V=R-b/2+F.y*b/2,k=M(F,v);F.set(v*.115+F.x*.093*k,V,e(Math.max(.3,V))+.012+F.z*.062*k)});s(U,(F,V,k)=>{let H=9,j=0;for(let B=0;B<22;B++){let st=V-v*.115-((B*.7549+.2)%1-.5)*.19,dt=k-(R-b*((B*.5698+.1)%1)),ft=Math.hypot(st,dt);ft<H&&(H=ft,j=Math.atan2(dt,st)+B)}S(F,H,j),k<R-b+.075&&F.copy(_)})}s(new $t(.036,.012,10,26),"#e0ac3c",0,.96,.372)}return y()}var rg=["surf","balloons","guitar","key","sushi","chick"],og=[0,.64,-.36];function ag(n,t,e){let{add:i,M:s,W:r,mix:o,deep:a,light:c,gold:l,ball:h,dome:u,tor:p,tube:d,fuzz:y,done:g}=ro(t),m=f=>{let _=new $t(.24,.02,8,26,St*1.1).rotateY(St/2).rotateX(-.1);i(_,a,f*.2,.73,-.14)};if(n==="surf"){let f=ve(h(1,40,60),_=>{let x=_.y,M=.205*Math.pow(Math.max(0,1-x*x),.08)*(1-.12*x);_.set(_.x*M,x*.72,_.z*.032+.05*x*x)});i(f.rotateZ(.22),(_,x,M,S)=>{let w=x*Math.cos(.22)+(M-.72)*Math.sin(.22),T=(M-.72)*Math.cos(.22)-x*Math.sin(.22);_.copy(Math.abs(w)<.012?a:T>.36&&T<.42||T>.46&&T<.49||T<-.3?r:s)},0,.72,-.475),i(new ke(.07,.17,4).scale(.16,1,1).rotateX(-1.9).rotateZ(.22),a,.12,.2,-.53),i(d([[-.3,.92,-.1],[-.18,.95,-.36],[0,.9,-.53],[.2,.8,-.38],[.33,.72,-.12]],.017),a);for(let _ of[-1,1])m(_)}if(n==="balloons"){let f=[[-.27,1.82,-.5,s,.215],[.25,1.98,-.56,c,.225],[.02,2.24,-.42,o("#05070c",.22),.21]];for(let[_,x,M,S,w]of f)i(ve(h(w,30,24),T=>{let A=Math.max(0,-T.y/w);T.x*=1-.32*A*A,T.z*=1-.32*A*A,T.y*=1.16}),S,_,x,M),i(new ke(.026,.035,12),S,_,x-w*1.2,M),i(h(w*.17).scale(.7,1.3,.3),"#ffffff",_-w*.42,x+w*.5,M+w*.78),i(d([[_,x-w*1.2,M],[_*.75,x-w-.3,M+.03],[_*.2,1.15,-.46],[0,.82,-.4]],.005,.005,26,5),"#e9eef1");i(h(.045),l,0,.8,-.4);for(let _ of[-1,1])m(_),i(d([[_*.2,.86,-.32],[_*.1,.82,-.39],[0,.8,-.4]],.02),a)}if(n==="guitar"){let f=new ni;f.moveTo(0,-.24),f.bezierCurveTo(.2,-.26,.25,-.05,.13,.02),f.bezierCurveTo(.09,.06,.16,.12,.17,.24),f.bezierCurveTo(.12,.2,.06,.17,0,.17),f.bezierCurveTo(-.06,.17,-.12,.2,-.17,.24),f.bezierCurveTo(-.16,.12,-.09,.06,-.13,.02),f.bezierCurveTo(-.25,-.05,-.2,-.26,0,-.24);let _=[],x=(M,S,w=0,T=0,A=0)=>{M.translate(w,T,A),_.push([M,S])};x(new Fs(f,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:14}),s),x(new hn(.056,.62,.032,2,.01),"#3b2416",0,.42,.08),x(new hn(.1,.15,.03,2,.012),a,0,.79,.075);for(let M of[-.08,0,.07])x(new hn(.1,.026,.016,2,.006),"#14161a",0,M,.07);x(new hn(.12,.024,.026,2,.008),"#dfe5ea",0,-.145,.074);for(let M=0;M<7;M++)x(new We(.056,.006,.004),"#d9c48a",0,.26+M*.062,.098);for(let M=0;M<4;M++)x(new Vt(.0022,.0022,.88,4),"#ffffff",(M-1.5)*.012,.29,.1);for(let M of[-1,1])for(let S=0;S<3;S++)x(h(.014,8,6),"#dfe5ea",M*.063,.745+S*.045,.075);for(let[M,S]of _)M.rotateY(St).rotateZ(-.7).translate(-.07,.56,-.41),i(M,S);i(d([[-.22,.44,-.42],[-.4,.62,-.12],[-.3,.82,.24],[.02,.98,.29],[.24,1,.06],[.24,.94,-.3],[.2,.86,-.42]],.018,.018,50),r)}if(n==="key"&&(i(new Vt(.075,.095,.045,26).rotateX(St/2),s,0,.64,-.4),i(new $t(.075,.012,10,28),l,0,.64,-.425)),n==="sushi"){{let x=new We(1,1,1,44,60,4),M=ve(x,S=>{let w=S.x*2,T=S.y*2,A=S.z+.5,v=Math.pow(Math.max(0,1-Math.abs(w)**6),.35)*Math.pow(Math.max(0,1-Math.abs(T)**7),.35),b=.62+T*.52,R=w*1.08,U=e(b)*.98+.03+(1-A)*.13*(.25+.75*v);S.set(Math.sin(R)*U,b,-Math.cos(R)*U-0)});i(M,(S,w,T,A)=>{let v=Math.sin((T+.55*Math.abs(w))*46);S.set("#ff7f4a").lerp(new rt("#ffd9c2"),Wn(.72,.92,v))})}let f=[];for(let x=0;x<=12;x++){let M=.5+x/12*.2;f.push(new $(e(M),M))}let _=new fs(f,72);i(ve(_,x=>{let M=Math.atan2(x.x,-x.z),S=Wn(1.35,.95,Math.abs(M)),w=1+(.025+S*.155)/Math.hypot(x.x,x.z);x.x*=w,x.z=x.z*w+.05*(1-S)}),(x,M,S,w)=>x.set("#17301f").lerp(new rt("#2c5236"),.5+.5*Math.sin(M*70+S*120)*Math.sin(w*90)))}if(n==="chick"){let f=new rt("#aab4bd"),_=new rt("#c9d1d8");i(y(.2,.95,1.15,.85),(x,M,S)=>x.copy(f).lerp(_,Wn(.6,.85,S)),0,.74,-.47),i(h(.135,30,22),(x,M,S,w)=>{let T=Math.abs(M),A=-(w+.49),v=A>.03&&S<1.075&&T<.12&&Math.hypot(T-.05,S-1.02)<.075;x.set(v?"#f3f4f2":"#22272d")},0,1.02,-.49);for(let x of[-1,1])i(h(.02,12,10),"#0c0e11",x*.052,1.035,-.612),i(h(.0065,6,5),"#ffffff",x*.048,1.043,-.63),i(y(.07,.4,1.2,.8).rotateZ(x*.55),f,x*.2,.86,-.47);i(new ke(.022,.055,12).rotateX(-St/2),"#2a2622",0,1.005,-.64),i(ve(new Ct(.265,36,20,0,2*St,St*.45,St*.55),x=>{x.y*=1.2,x.z*=.88}),s,0,.75,-.45),i(p(.262,.022,44).scale(1,1,.88),c,0,.765,-.45);for(let x of[-1,1])m(x)}return g()}function lg(){let{add:n,gold:t,ball:e,done:i}=ro(0),s="#f0c35a";n(new Vt(.024,.024,.24,16).rotateX(St/2),t,0,0,-.14);for(let r of[-1,1])n(new $t(.088,.03,12,34).scale(1,.9,.8),s,r*.115,0,-.29);return n(e(.045),t,0,0,-.28),i()}var Fa=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,rS=(n,t,e)=>n+(t-n)*e,pg=n=>Math.min(1,Math.max(0,n)),Sn=(n,t,e)=>(e=pg((e-n)/(t-n)),e*e*(3-2*e));function ys(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=_=>n[Math.min(n.length-1,Math.max(0,_))],[s,r]=i(e),[o,a]=i(e+1),[c,l]=i(e-1),[h,u]=i(e+2),p=o-s,d=pg((t-s)/p),y=e?(a-l)/(o-c)*p:a-r,g=e<n.length-2?(u-r)/(h-s)*p:a-r,m=d*d,f=m*d;return r*(2*f-3*m+1)+y*(f-2*m+d)+a*(3*m-2*f)+g*(f-m)}var Eh=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],Ah=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],vi=1.42,Xi=.735;function wh(n,t,e,i){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let u=rS(n,t,l/e),p=h/i*2*Math.PI-Math.PI,d=Math.cos(p),y=Math.sin(p),g=Math.max(.002,ys(Eh,u)),m=1+.1*Sn(.03,.22,u)*(1-Sn(.45,.68,u))*Math.max(0,d),f=1-.07*Sn(.1,.4,u)*(1-Sn(.6,.75,u))*Math.max(0,-d),_=u>.8?1.07:1,x=1+.025*Sn(.35,.55,u)*(1-Sn(.6,.7,u))*Math.pow(Math.max(0,d),8);s.push(y*g*(u>.78?.92:1.02),u*vi,ys(Ah,u)+d*g*m*f*_*x*.97),r.push(h/i,u)}for(let l=0;l<e;l++)for(let h=0;h<i;h++){let u=l*(i+1)+h,p=u+i+1;o.push(u,u+1,p,p,u+1,p+1)}let a=new de;a.setAttribute("position",new Ft(s,3)),a.setAttribute("uv",new Ft(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=e;l++){let h=l*(i+1),u=h+i,p=c.getX(h)+c.getX(u),d=c.getY(h)+c.getY(u),y=c.getZ(h)+c.getZ(u),g=Math.hypot(p,d,y)||1;c.setXYZ(h,p/g,d/g,y/g),c.setXYZ(u,p/g,d/g,y/g)}return a}function Ue(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new rt;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new ge(i,3)),n}var jf=new rt("#141920"),oS=new rt("#2b353f"),aS=new rt("#e9ebe8");function cg(n,t=18,e=24){let i=new Ct(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),u=s.getZ(c),p=(1-h)/2,d=.118*(1-.28*p)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*p-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*u)*(1-.45*p)+n*.05*Math.sin(p*2.7),-p*.7+.06,u*d-.13*p*p+.02*Math.sin(p*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return Ue(i,(c,l,h,u)=>{let p=o[a++];c.copy(p>-.12?jf:aS),p<=-.12?c.lerp(jf,Sn(.52,.66,-h)*.8+Sn(.055,.1,Math.abs(u+.13*h*h))*.6):c.lerp(oS,Sn(.02,.1,u))})}function lS(){let n=new rt("#120d0c"),t=[],e=(i,s,r,o,a,c)=>{let l=new rt(a),h=new Ct(1,20,16),u=h.attributes.position;for(let p=0;p<u.count;p++){let d=Math.max(0,u.getZ(p)),y=1-.62*d*d;u.setXYZ(p,u.getX(p)*i*y,u.getY(p)*i*c*y-r*d*d*d,u.getZ(p)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),Ue(h,(p,d,y,g)=>p.copy(l).lerp(n,Sn(.25,.8,(g-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var Qf=1.232,qi=.74;function Jf(n,t=1){let e=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*qi),c.translate(i*Math.sin(qi)*.186,0,.03+Math.cos(qi)*.186),e.push(c)};if(n==="happy"){let c=new $t(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(Ue(c,l=>l.set("#eef2f4")));continue}let r=new $t(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(Ue(r,c=>c.set("#f3f5f4")));let o=new Ct(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(Ue(o,(c,l,h)=>{let u=Math.hypot(l,h);c.set("#4b2a18").lerp(new rt("#050405"),1-Sn(.0165,.0195,u)).lerp(new rt("#0a0708"),Sn(.026,.031,u))}));let a=new Ct(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(Ue(a,c=>c.set("#ffffff")))}return Je(e)}var mg=(n,t,e=0,i=0)=>(n.rotateY(t*qi),n.translate(t*Math.sin(qi)*(.186+i),e,.03+Math.cos(qi)*(.186+i)),n),cS=n=>Ue(new Gn(.0125,.062,4,10).rotateZ(Math.PI/2),t=>t.set("#f3f5f4"));function hS(){let n=[];for(let t of[-1,1])for(let e of[-1,1])n.push(Ue(mg(new Gn(.0105,.062,4,8).rotateZ(e*Math.PI/4),t,0,.012),i=>i.set("#f6f8f8")));return Je(n)}function uS(){let n=new Ct(.05,20,14).scale(.86,1,.5),t=new Ct(.03,14,10).scale(1,.55,.5).translate(0,-.022,.014);return Je([Ue(n,e=>e.set("#3a0d10")),Ue(t,e=>e.set("#e2606a"))])}var Ba="#f3ecd9",Oa=(n,t,e,i,s,r=0,o=0)=>{let a=[new Gn(n,t,4,10)];for(let c of[-1,1])for(let l of[-1,1])a.push(new Ct(n*1.35,10,8).translate(l*n*.8,c*(t/2+n*.4),0));return Ue(Je(a.map(c=>c.index?c.toNonIndexed():c)).rotateX(r).rotateZ(o).translate(e,i,s),c=>c.set(Ba))};function fS(){let n=[];for(let t=0;t<7;t++)n.push(Ue(new Ct(.05,12,8).scale(1.1,.62,1).translate(0,.28+t*.1,-.1+.06*Math.sin(t*.5)).toNonIndexed(),e=>e.set(Ba)));for(let t=0;t<5;t++){let e=[.17,.23,.25,.23,.17][t];n.push(Ue(new $t(e,.022,8,26,Math.PI*1.72).rotateZ(Math.PI*1.64).rotateX(Math.PI/2).scale(1,1,.82).translate(0,.42+t*.095,.07).toNonIndexed(),i=>i.set(Ba)))}n.push(Ue(new $t(.13,.038,10,22).rotateX(1.25).translate(0,.25,-.03).toNonIndexed(),t=>t.set(Ba)));for(let t of[-1,1])n.push(Oa(.026,.15,t*.14,.13,.05,.2,t*.12),Oa(.024,.2,t*.15,.025,.12,Math.PI/2));return Je(n)}function dS(){let n=new Ct(.185,28,22),t=n.attributes.position;for(let i=0;i<t.count;i++)t.getY(i)<-.05&&t.setX(i,t.getX(i)*.82);n.computeVertexNormals();let e=[Ue(n.translate(0,.16,.02).toNonIndexed(),i=>i.set(Ba))];for(let i of[-1,1])e.push(Ue(mg(new Ct(.062,18,14).scale(1,1.06,.4),i,Qf-Xi*vi,-.004).toNonIndexed(),s=>s.set("#1a1412")));for(let[i,s,r]of[[.04,.165,.17],[.032,.125,.13]])e.push(Ue(new ke(i,r,14).rotateX(Math.PI/2).translate(0,s,.25).toNonIndexed(),o=>o.set("#d8c9a4")));return Je(e)}function pS(){return Je([Oa(.024,.2,0,-.12,0),Oa(.021,.18,0,-.37,-.02,.15),...[-1,0,1].map(n=>Oa(.013,.09,n*.032,-.55,-.05,.25,n*.25))])}function mS(){let n=Je(lS());return n.translate(0,-Xi*vi,0),n}function gS(n,t){if(!n||n==="none")return null;if(Zm.includes(n))return Jm(n,t);let e=[],i=(g,m,f=0,_=0,x=.03)=>{g.translate(f,_,x),e.push(Ue(g,typeof m=="function"?m:M=>M.set(m)))},s=new rt(xi[t]),r=new rt("#f4f1ea"),o=(g,m)=>s.clone().lerp(new rt(g),m),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",u=(g,m,f)=>{let _=new Ct(g,32,18,0,Math.PI*2,0,Math.PI/2);return _.scale(1,m,1),_.translate(0,f,0),_},p=(g,m)=>new $t(g,m,12,40).rotateX(Math.PI/2),d=g=>{let m=new Ct(g,22,16),f=m.attributes.position;for(let _=0;_<f.count;_++){let x=f.getX(_)/g,M=f.getY(_)/g,S=f.getZ(_)/g,w=1+.13*Math.sin(x*11+1)*Math.sin(M*12)*Math.sin(S*10+2)+.07*Math.sin(x*23+S*19);f.setXYZ(_,x*g*w,M*g*w,S*g*w)}return m.computeVertexNormals(),m};if(n==="beanie"&&(i(u(.196,.98,.235),(g,m,f)=>g.copy(Math.sin(f*62)>.55?r:s)),i(p(.19,.031).scale(1,1.45,1),a,0,.24),i(d(.052),r,0,.458)),n==="santa"){let g=new ke(.185,.36,30,14),m=g.attributes.position;for(let f=0;f<m.count;f++){let _=(m.getY(f)+.18)/.36,x=1+.05*Math.sin(_*16)*(1-_);m.setX(f,m.getX(f)*x+.2*_*_),m.setZ(f,m.getZ(f)*x),m.setY(f,m.getY(f)-.1*_*_*_)}g.computeVertexNormals(),i(g,s,0,.43),i(p(.186,.042),r,0,.255),i(d(.052),r,.205,.515)}if(n==="bow"){for(let g of[-1,1]){let m=new Ct(.085,20,14),f=m.attributes.position;for(let _=0;_<f.count;_++){let x=Math.abs(f.getX(_))/.085,M=g*f.getX(_)<0?1-.55*x:1;f.setY(_,f.getY(_)*.8*M),f.setZ(_,f.getZ(_)*.42*M)}m.computeVertexNormals(),m.rotateZ(g*.32),i(m,(_,x,M)=>_.copy(s).lerp(a,.5*Math.max(0,Math.sin(M*160))**6),g*.083,.378,.07)}i(new Ct(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new ke(.115,.33,30,24),(g,m,f)=>g.copy(Math.sin(f*52)>.1?s:r),0,.485),i(d(.04),r,0,.652)),n==="prop"&&(i(u(.194,.8,.245),(g,m,f,_)=>g.copy(Math.floor((Math.atan2(_-.03,m)/Math.PI+1)*3+.001)%2?s:r)),i(new Vt(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new Vt(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new $t(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let g of[-1,1]){let m=new Vt(.07,.064,.05,26);m.rotateZ(Math.PI/2*-g),i(m,s,g*.205,.19);let f=new $t(.052,.017,10,26).rotateY(Math.PI/2);i(f,"#17191e",g*.185,.19)}}if(n==="top"&&(i(new Vt(.225,.225,.016,40),c,0,.3),i(new $t(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new Vt(.152,.134,.25,40),c,0,.43),i(new Vt(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(u(.198,.85,.24),o("#8f979f",.35)),i(p(.195,.021),h,0,.245);let g=new $t(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(g,h,0,.24);for(let m of[-1,1]){let f=new ke(.045,.22,16,10),_=f.attributes.position;for(let x=0;x<_.count;x++){let M=(_.getY(x)+.11)/.22;_.setX(x,_.getX(x)+m*-.09*M*M)}f.computeVertexNormals(),f.rotateZ(-m*.85),i(f,"#e6d8b8",m*.24,.345)}}if(n==="crown"){i(new Vt(.155,.145,.07,36,1),h,0,.345),i(u(.142,.55,.355),s);for(let g=0;g<6;g++){let m=g/6*6.283;i(new ke(.042,.11,10),h,Math.cos(m)*.137,.42,.03+Math.sin(m)*.137),i(new Ct(.019,12,10),l,Math.cos(m)*.137,.482,.03+Math.sin(m)*.137)}}if(n==="chef"){i(new Vt(.185,.19,.15,36),(g,m,f)=>g.copy(f<.285?s:r),0,.3);for(let g=0;g<7;g++){let m=g/7*6.283;i(new Ct(.105,18,14),r,Math.cos(m)*.125,.44+.015*Math.sin(g*2),.03+Math.sin(m)*.125)}i(new Ct(.15,20,16),r,0,.48)}if(n==="cowboy"){let g=new Vt(.33,.33,.016,44,1),m=g.attributes.position;for(let M=0;M<m.count;M++){let S=m.getX(M)/.33;m.setY(M,m.getY(M)+.13*S*S*S*S+.03*Math.abs(S)),m.setX(M,m.getX(M)*.92)}g.computeVertexNormals();let f=o("#6b4323",.62);i(g,f,0,.27);let _=new Vt(.13,.175,.2,36,6),x=_.attributes.position;for(let M=0;M<x.count;M++){let S=(x.getY(M)+.1)/.2;x.setY(M,x.getY(M)-.05*S*Math.exp(-((x.getX(M)/.05)**2))),x.setX(M,x.getX(M)*(1-.12*S))}_.computeVertexNormals(),i(_,f,0,.37),i(new Vt(.168,.176,.04,36,1,!0),s,0,.3),i(new Ct(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let g=new Vt(.3,.3,.018,48,1),m=g.attributes.position;for(let f=0;f<m.count;f++){let _=Math.atan2(m.getZ(f),m.getX(f)),x=Math.hypot(m.getX(f),m.getZ(f))/.3;m.setY(f,m.getY(f)+x*x*(.075+.085*Math.cos(3*_-Math.PI/2+Math.PI)))}g.computeVertexNormals(),i(g,(f,_,x,M)=>f.copy(Math.hypot(_,M-.03)>.275?s:c),0,.27),i(u(.18,.85,.27),c),i(new Ct(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let f of[-1,1])i(new Ct(.0115,8,8),"#0a0a0c",f*.017,.35,.219),i(new Vt(.009,.009,.13,6).rotateZ(f*.95),r,0,.305,.205)}if(n==="wizard"){let g=new ke(.17,.5,34,18),m=g.attributes.position;for(let _=0;_<m.count;_++){let x=(m.getY(_)+.25)/.5;m.setX(_,m.getX(_)*(1+.05*Math.sin(x*24))-.13*x*x*x),m.setZ(_,m.getZ(_)*(1+.05*Math.sin(x*24))-.05*x*x)}g.computeVertexNormals();let f=o("#0b0a26",.5);i(g,f,0,.5),i(new Vt(.3,.31,.016,44),f,0,.262),i(new Vt(.163,.172,.045,34,1,!0),h,0,.292);for(let _=0;_<9;_++){let x=_*2.4,M=.36+_*.032,S=.172*(1-(M-.25)/.5)+.006;i(new aa(.017),"#ffe27a",Math.cos(x)*S-.13*((M-.25)/.5)**3,M,.03+Math.sin(x)*S)}}if(n==="shark"){let g=o("#5d7384",.55),m=new Ct(.235,36,24,0,Math.PI*2,0,Math.PI*.56),f=m.attributes.position;for(let x=0;x<f.count;x++){let M=f.getZ(x)/.235;f.setZ(x,f.getZ(x)*(M>0?1.28:1.1)),f.setY(x,f.getY(x)*(.98-.2*Math.max(0,M)))}m.computeVertexNormals(),i(m,g,0,.235);let _=new ke(.085,.2,4).scale(.25,1,1);_.rotateX(-.45),i(_,g,0,.52,-.05);for(let x of[-1,1])i(new Ct(.03,14,10),r,x*.165,.345,.15),i(new Ct(.016,10,8),"#0a0a0c",x*.181,.35,.17);for(let x=0;x<15;x++){let M=-.35+x/14*3.84;i(new ke(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(M)*.218,.178,.03+Math.sin(M)*(Math.sin(M)>0?.285:.24))}}if(n==="halo"&&(i(new $t(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new $t(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),l,0,.572)),!e.length)return null;let y=gg(e);return n!=="phones"&&(y.translate(0,-.24,0),y.rotateX(-.13),y.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),y}var gg=n=>Je(n.some(t=>!t.index)?n.map(t=>t.index?t.toNonIndexed():t):n),td=n=>ys(Eh,n/vi),hg=n=>ys(Ah,n/vi)+td(n);function ug(n,t){if(!n||n==="none")return null;if(rg.includes(n))return ag(n,t,td);let e=[],i=(l,h,u=0,p=0,d=0)=>{l.translate(u,p,d),e.push(Ue(l,typeof h=="function"?h:y=>y.set(h)))},s=new rt(xi[t]),r=new rt("#f6f4ee"),o=(l,h)=>s.clone().lerp(new rt(l),h),a=o("#05070c",.5),c=(l,h,u,...p)=>new Vt(l,h,u,26,...p);if(n==="shades"){for(let h of[-1,1]){let u=new $t(.06,.0125,10,30),p=new Ct(.06,22,14).scale(1,1,.3);for(let y of[u,p])y.scale(1.12,.95,1),y.rotateY(h*.68),y.translate(h*.127,.19,.188);i(u,s),i(p,"#07080b");let d=new We(.012,.016,.2);d.rotateY(h*.12),i(d,s,h*.2,.2,.06)}let l=new $t(.062,.011,8,16,Math.PI);i(l,s,0,.185,.232)}if(n==="pack"){let l=new hn(.4,.46,.22,4,.08);i(l,s,0,.62,-.43),i(new hn(.3,.2,.1,3,.04),a,0,.52,-.56),i(new hn(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new Ct(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let u=new $t(.24,.024,8,26,Math.PI*1.1);u.rotateY(Math.PI/2),u.rotateX(-.1),i(u,a,h*.2,.73,-.14)}}if(n==="cape"){let u=new sn(1,1,26,16),p=u.attributes.position;for(let d=0;d<p.count;d++){let y=p.getX(d)*2,g=.5-p.getY(d),m=.97-g*.88,f=y*(1.12+.25*g),_=.235+.3*Math.pow(g,.55)+.035*Math.sin(y*13)*g;p.setXYZ(d,Math.sin(f)*_,m,-Math.cos(f)*_*1.02-.01)}u.computeVertexNormals(),i(u,(d,y,g)=>d.copy(s).lerp(r,g<.14?.8:0)),i(new $t(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let l=new Ct(.42,84,60),h=l.attributes.position;for(let u=0;u<h.count;u++){let p=h.getZ(u);h.setXYZ(u,h.getX(u)*.93,h.getY(u)*1.02,p>0?p*.1:p*.72)}l.computeVertexNormals(),i(l,(u,p,d,y)=>{let g=Math.atan2(d-.56,p),m=Math.hypot(p,d-.56),f=m<.17?Math.abs(m-.16)<.012:Math.abs(Math.sin(g*3))<.07||Math.abs(m-.33)<.014;u.copy(f?a:s).lerp(r,f?0:.12*(m<.16?1:0))},0,.56,-.24),i(new $t(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let l of[-1,1])i(c(.1,.1,.4),s,l*.125,.62,-.44),i(new Ct(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,l*.125,.82,-.44),i(c(.06,.1,.09),"#4b5058",l*.125,.375,-.44),i(c(.103,.103,.035),r,l*.125,.52,-.44);i(new hn(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new Ct(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="wings")for(let l of[-1,1])for(let h=0;h<2;h++)for(let u=0;u<7;u++){let p=(h?.34:.56)*(1-u*.075),d=new Ct(1,12,10).scale(.055,p/2,.016);d.translate(0,-p/2,0),d.rotateZ(l*(2.15-u*.235)),i(d,(y,g,m)=>y.copy(r).lerp(s,h?.55:.12),l*(.09+u*.012),.86-u*.012,-.37-h*.022)}return e.length?gg(e):null}var xS=n=>{let t=new Ct(1,14,8);return t.scale(.17,.008,.03),Ue(t,e=>e.set(xi[n]).lerp(new rt("#fff"),.25))};function yS(n){let t=new $t(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new rt(n),i=new rt("#fffaf0");return Ue(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function _S(){let n=new ni;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new la(n)}function MS(){let n=[];for(let e of[-1,1]){let i=new Ct(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(Ue(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new Gn(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(Ue(o,(c,l,h,u)=>c.set("#c0907f").lerp(new rt("#5a3f39"),Sn(.03,0,h)*.6)));let a=new ke(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(Ue(a,c=>c.set("#1b1615")))}}let t=new ke(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(Ue(t,e=>e.copy(jf))),Je(n.map(e=>(e.index,e)))}function xg(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,u=s/128,p=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,u*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(u*2))%2:n==="zig"?(u*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+u*2)%1<.45:n==="race"?Math.abs(u*2%1-.5)<.2:0;e[l]=e[l+1]=e[l+2]=Math.min(255,c),e[l+3]=p?0:255}let i=new Ds(e,128,128);return i.wrapS=i.wrapT=as,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=mi,i.magFilter=pn,i.anisotropy=4,i.needsUpdate=!0,i}function fg(n=1){let t=new $t(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,c)=>{let l=new We(.125,r,.032,4,8,1),h=l.attributes.position;for(let u=0;u<h.count;u++){let p=.5-h.getY(u)/r,d=(1.02-p*r)/vi,y=ys(Eh,d);h.setZ(u,h.getZ(u)+ys(Ah,d)+y*.97*(1+.1*(1-Sn(.45,.68,d)))*Math.cos(Math.min(1,o/y))+.034+.008*Math.sin(p*9+o*20)),h.setX(u,h.getX(u)*(1+.12*p))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),e.push(l),n===1)for(let u=0;u<6;u++){let p=new Vt(.007,.009,.07,5),d=(1-r)/vi;p.translate((u-2.5)*.023,-r/2-.03,ys(Ah,d)+ys(Eh,d)*1.04+.04),p.rotateZ(a),p.translate(o,1.02-r/2,c),e.push(p)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=Je(e);return s.computeVertexNormals(),s}var xs;function yg(){let n=new Zt({color:"#d8f1ff",transparent:!0,opacity:1,roughness:.04,envMapIntensity:1.6,depthWrite:!1});return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float gv = 1. - saturate(dot(normal, normalize(vViewPosition))); diffuseColor.a = .07 + .8 * pow(gv, 2.6) + .9 * smoothstep(.93, .97, dot(normal, normalize(vec3(-.45, .55, .7))));
 outgoingLight += .35 * pow(gv, 3.);
#include <opaque_fragment>`)},n}function Th(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function za(){if(xs)return xs;let n=oi("skin_c",1),t=oi("skin_n"),e=s=>(s.translate(0,-Xi*vi,0),s),i=oi("ice_n");xs={body:{hi:wh(0,Xi+.035,44,44),lo:wh(0,Xi+.035,20,22)},head:{hi:e(wh(Xi-.035,1,28,38)),lo:e(wh(Xi-.035,1,15,22))},hg:mS(),feet:MS(),fl:[-1,1].map(s=>({hi:cg(s),lo:cg(s,8,10)})),scarf:{hi:fg(),lo:fg(.55)},eye:{hi:Jf(),lo:Jf("",.5)},happy:Jf("happy"),prop:{},star:_S(),rings:{},hats:{},gear:{},pats:{},sheet:new Zt({vertexColors:!0,roughness:.75,side:Ie}),mstar:new Re({color:"#ffd83d",side:Ie,toneMapped:!1}),ring:new Zt({vertexColors:!0,roughness:.28}),cloth:new Zt({vertexColors:!0,roughness:.55}),wool:Th(new Zt({vertexColors:!0,roughness:1,bumpMap:xg("solid"),bumpScale:2.6}),".7"),yarn:Th(new Zt({vertexColors:!0,roughness:1,side:Ie}),".6"),ball:new ii(.36,4),skin:Th(new Zt({map:n,normalMap:t,normalScale:new $(.55,.55),roughness:.6}),"1.1"),wing:Th(new Zt({vertexColors:!0,normalMap:t,normalScale:new $(.45,.45),roughness:.55,side:Ie}),".8"),gloss:new Zt({vertexColors:!0,roughness:.16}),foot:new Zt({vertexColors:!0,roughness:.5}),ghost:new Zt({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),coal:new Zt({color:"#161413",roughness:1,normalMap:i,normalScale:new $(1.4,1.4)}),stone:new Zt({color:"#8d949b",normalMap:i,normalScale:new $(2.2,2.2),roughness:.92}),mw:new Zt({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new $(1.2,1.2)})};{let s=xs.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}xs.ball.computeVertexNormals()}return xs}function _g(n,t){let e=za(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=xg(t),r=new Zt({color:xi[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}function vS(n){let t=za(),e=t.coats||={};if(e[n])return e[n];let i=new rt(xi[n]),s=i.r*.3+i.g*.59+i.b*.11,r=(o,a)=>{let c=o.clone();return c.onBeforeCompile=l=>{l.uniforms.uTint={value:i},l.uniforms.uRim={value:a},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint; uniform float uRim;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`).replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>"coat",c};return e[n]={skin:r(t.skin,.8),wing:r(t.wing,.6),foot:r(t.foot,0)}}var bS=.05,SS=1.2;function wS(n,t){let e=za(),i=t.f===0?vS(n):e,s=new se,r=new se,o=new se,a=new se;s.add(r),r.add(o,a),o.scale.set(1.02,.9,1.02),a.position.y=.925,a.scale.setScalar(SS);let c=[],l=(k,H,j=o,B={})=>{let st=Ea(k,H,{receive:!0,...B});return st.base=H,j.add(st),c.push(st),st},h={cast:!0,mirror:!0};l(e.body,i.skin,o,h),l(e.feet,e.foot).scale.set(1.12,1.3,1.12);let u=tg.includes(t.p),p=ng.includes(t.p),d=u?l(e.gear[t.p+n]||=eg(t.p,n,hg),t.p==="medal"?e.ring:e.cloth,o,h):p?l(e.gear[t.p+n]||=sg(t.p,n,hg,td),ig.includes(t.p)?e.yarn:t.p==="candy"?e.ring:e.sheet,o,h):l(e.scarf,_g(n,"solid"),o,{mirror:!0});d.scale.set(p?1.03:1.12,p?1.06:1,p?1.03:1.12),p&&(d.position.y=-.05),d.tuck=u||p?.08:.45,l(e.head,i.skin,a,h),l(e.hg,e.gloss,a,{mirror:!0});let y=l(e.eye,e.gloss,a,{mirror:!0}),g=l(e.happy,e.gloss,a);y.position.y=g.position.y=Qf-Xi*vi,g.visible=!1;let m=[l(e.fl[0],i.wing,o,{cast:!0}),l(e.fl[1],i.wing,o,{cast:!0})];m[0].position.set(-.335,.9,0),m[1].position.set(.335,.9,0),m.forEach(k=>k.scale.set(1.1,.92,1.1));let f=t.h&&t.h!=="none"?e.hats[t.h+n]||=gS(t.h,n):null,_=null;f&&l(f,["beanie","santa",...$m].includes(t.h)?e.wool:e.cloth,a,h);let x=t.x&&t.x!=="none"&&t.x!=="shades"?e.gear[t.x+n]||=ug(t.x,n):null;x&&l(x,t.x==="cape"||t.x==="wings"?e.sheet:e.cloth,o,h);let M=t.e&&t.e!=="none"?t.e:t.x==="shades"?"shades":null;if(M){let k=M==="shades"?e.gear[M+n]||=ug(M,n):jm.includes(M)?e.gear[M+n]||=Qm(M,n):null;k&&l(k,["shades","goggles","monocle"].includes(M)?e.gloss:e.cloth,a,h)}let S=t.h==="space"?l(e.bubble||=Km(),e.glass||=yg(),a,{order:4}):null,w=null;t.x==="key"&&(w=l(e.keyG||=lg(),e.gloss,o,h),w.position.set(...og)),t.h==="prop"&&(_=l(e.prop[n]||=xS(n),e.cloth,a),_.position.set(0,.515,0));let T=Qf-Xi*vi,A=[-1,1].map(k=>{let H=new se,j=l(e.brow||=cS(),e.gloss,H);return H.rotation.y=k*qi,H.position.set(k*Math.sin(qi)*.2,T+.068,.03+Math.cos(qi)*.2),a.add(H),H.visible=!1,H.b=j,H}),v=l(e.ko||=hS(),e.gloss,a),b=l(e.wail||=uS(),e.gloss,a);v.position.y=T,v.visible=!1,b.position.set(0,T-.118,.208),b.visible=!1;let R=[0,1,2,3].map(()=>{let k=l(e.tear||=new Ct(.02,10,8).scale(1,1.35,1),e.drop||=new Zt({color:"#7fd0ff",roughness:.05,emissive:"#2a86c8",emissiveIntensity:.35}),a);return k.visible=!1,k}),U=[l(e.sb||=fS(),e.boneM||=new Zt({vertexColors:!0,roughness:.55}),o,h),l(e.sh||=dS(),e.boneM,a,h),...m.map(k=>l(e.sa||=pS(),e.boneM,k,{cast:!0}))];U.forEach(k=>{k.visible=!1});let F=l(e.rings[n]||=yS(xi[n]),e.ring,r);F.position.y=.34,F.visible=!1;let V=new se;for(let k=0;k<4;k++)V.add(Ea(e.star,e.mstar));return V.position.y=.62,a.add(V),V.visible=!1,{g:s,tilt:r,head:a,torso:o,fl:m,all:c,eye:y,happy:g,ring:F,prop:_,key:w,bowl:S,stars:V,brows:A,ko:v,mouth:b,tears:R,sk:U}}var qt=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Ge=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,TS={angry:{a:.5,y:-.016,lid:.8},sad:{a:-.5,y:.006,lid:.9,m:.62},shock:{a:-.18,y:.034,e:1.12,m:1},smug:{a:.12,y:.004,lid:.55},ko:{a:-.3,y:.02,m:.55}},Kf=3.5;function dg(n,t){let e={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Ge(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*qt(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=qt(1.55,1.8,t)*(1-qt(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else if(n===3){let i=qt(.35,1.05,t),s=qt(1.5,2.25,t),r=Ge(.35,1.05,t),o=Ge(1.5,2.25,t),a=Ge(.1,.38,t)+Ge(1.2,1.52,t),c=Ge(1.03,1.3,t)+Ge(2.23,2.55,t);e.y=1.25*r+1.7*o,e.flip=-6.28318*(i+s),e.yaw=6.28318*s,e.sq=-.32*a-.3*c+.1*(r+o),e.fl=e.fr=.3+2*Math.max(r,o)+2.1*qt(2.4,2.65,t),e.smile=t>2.4,e.eye=1.25,e.hx=-.15*qt(2.4,2.6,t)}else if(n===4){let i=qt(.05,.3,t)*(1-qt(3.05,3.35,t)),s=t*8.6;e.lie=i,e.flip=.42*Math.sin(s)*i,e.y=.16*Math.abs(Math.sin(s))*i,e.z=(.55*Math.sin(t*1.9)-.1)*i,e.sq=.16*Math.sin(s+1.2)*i,e.fl=e.fr=1.5+.5*Math.sin(s+2),e.hx=-.35*Math.sin(s-.8)*i-.15,e.eye=1.15,e.smile=t%1.2>.75,e.yaw=.9*Math.sin(t*1.1)*i}else if(n===5){let i=qt(.1,.35,t)*(1-qt(2.35,2.5,t)),s=qt(2.35,2.85,t),r=Math.sin(t*11);e.yaw=1.5708*i+12.56637*s,e.z=(.85-1.7*qt(.3,2.35,t))*i,e.pitch=(-.13+.05*r)*i,e.roll=.05*r*i,e.hx=(.16*Math.sin(t*5.5)+.06)*i,e.sq=-.05*Math.abs(r)*i,e.fl=.25+.35*i*(r>0?1:0),e.fr=.25+.35*i*(r>0?0:1)+2.45*qt(2.8,2.95,t),e.hz=-.28*qt(2.8,2.95,t),e.smile=t>2.85,e.y=.28*Ge(2.35,2.85,t),e.feet=.5*r*i}else if(n===6){let i=qt(1.25,1.55,t)*(1-qt(2.95,3.25,t)),s=Math.sin(t*27),r=qt(.05,.2,t)*(1-qt(1.1,1.3,t));e.yaw=1.05*i,e.flip=-1.42*i,e.y=-.2*i+.05*Math.abs(s)*(1-i)+.03*Math.abs(s)*i,e.pitch=-.2*r+.07*s*r,e.sq=.09*s,e.fr=.25+1.45*r+i*.35,e.fl=.15+i*(.3+.25*Math.abs(s)),e.swing=-1.25*r,e.hx=-.3*r-.1*s,e.hz=.12*Math.sin(t*9),e.roll=.2*Math.sin(t*7)*i,e.feet=.5*Math.sin(t*19)*i,e.smile=!0}else if(n===7){let i=qt(.3,.62,t)*(1-qt(2.7,2.95,t)),s=Math.sin((t-.7)*6.2);e.yaw=1.2*i,e.flip=-1.5*i,e.y=-.23*i+.45*Ge(2.66,3.05,t)+.1*Ge(.3,.6,t),e.sq=-.2*Ge(.58,.85,t),e.fl=e.fr=.3+(.95+.85*s)*i+2.2*qt(2.8,3,t),e.feet=.3*s*i,e.hz=.1*s*i,e.smile=t>.7,e.hx=-.15*qt(2.8,3,t)}else if(n===8){let s=[[0,1.57,.2,0,0],[.6,1.57,1.57,.7,0],[.6,.2,1.57,-.7,0],[-.6,.2,2.6,-.7,.22],[-.6,1.57,2.6,.5,-.22],[0,2.6,1.57,0,0],[0,1.57,1.57,.8,.2],[0,1.57,1.57,-.8,-.2]],r=Math.min(7,Math.floor(t/.32)),o=s[Math.max(0,r-1)],a=s[r],c=qt(0,.09,t-r*.32),l=qt(2.62,3.05,t),h=u=>o[u]+(a[u]-o[u])*c;e.yaw=h(0),e.fl=h(1)*(1-l)+.05*l,e.fr=h(2)*(1-l)+.05*l,e.hy=h(3)*(1-l),e.hz=h(4)*(1-l),e.sq=.06*Ge(0,.12,t-r*.32)-.12*l,e.hx=.62*l,e.pitch=.24*l,e.eye=l>.5?.12:1.1}else if(n===9){let i=qt(1.15,1.5,t)*(1-qt(3.05,3.3,t)),s=qt(0,.15,t)*(1-qt(1.05,1.2,t)),r=t>2.55&&t<3.05;e.yaw=6.28318*qt(.25,1.15,t),e.roll=.24*Math.sin(t*9)*s+1.5*i,e.x=.1*Math.sin(t*9)*s,e.y=.4*i+.13*Ge(1.48,1.68,t)+.35*Ge(3,3.3,t),e.fr=.1+2.3*s+.6*i+.7*Ge(1.95,2.2,t),e.fl=.1+.2*i,e.hx=-.4*s-.15*i,e.feet=.5*Ge(1.95,2.2,t),e.sq=-.16*Ge(1.48,1.72,t),e.face=t<1.2?"shock":t>1.4&&!r&&t<3.05?"ko":"",e.hy=r?.5*Math.sin((t-2.55)*12):0,e.smile=t>3.1}else if(n===10){let i=qt(.2,.6,t)*(1-qt(2.75,3.05,t));e.flip=3.14159*(qt(.2,.6,t)+qt(2.75,3.05,t)),e.y=.3*i+.3*Ge(2.75,3.1,t),e.yaw=6.28318*5*qt(.5,2.9,t),e.roll=.07*Math.sin(t*12)*i,e.fl=e.fr=.3+1.35*i+1.9*qt(3,3.15,t),e.sq=-.2*Ge(.05,.3,t)-.2*Ge(3.02,3.25,t),e.feet=.25*Math.sin(t*10)*i,e.eye=1.3,e.smile=t>3.05}else if(n===11){let i=qt(0,.5,t)*(1-qt(.75,.82,t)),s=t>.75&&t<1.75,r=t>=1.75&&t<2.8,o=qt(2.8,3.12,t);e.sq=-.34*i+(t>.8&&t<1.2?.25:0)-.16*Ge(1.75,1.95,t),e.x=.03*Math.sin(t*70)*i,e.y=s?5.2*Math.sin(Math.PI*(t-.75)/1):0,e.flip=3.14159*(qt(1.15,1.45,t)+o),t>1.45&&t<2.8&&(e.y+=-.12),e.y+=.75*Ge(2.78,3.15,t)-(t>=2.8?.12*(1-o):0),e.fl=e.fr=r?1.2+.7*Math.sin(t*24):s?t<1.2?.05:2.4:.3+.5*i+2.2*qt(3.05,3.2,t),r&&(e.fr=1.2-.7*Math.sin(t*24),e.roll=.13*Math.sin(t*17),e.feet=.6*Math.sin(t*24)),e.eye=1.3,e.face=s?"shock":"",e.smile=t>3.1}else{let i=1-qt(1.4,1.6,t),s=qt(1.42,1.62,t)*(1-qt(2.6,2.78,t)),r=qt(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*qt(0,.25,t)+Math.PI*3*qt(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*Ge(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*qt(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var Ch=class{constructor(t,e={}){xi[e.c]&&(t=e.c),this.p=wS(t,e),this.wear={ci:t,...e},sh(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}effect(t){if(this.fx===t)return;this.fx=t;let e=t&&za()[t];this.p.all.forEach((i,s)=>{i!==this.p.bowl&&(i.mat=e&&!(t==="stone"&&s===2)&&!(t==="coal"&&(s===5||s===6||i.base===xs.gloss||i.base===xs.drop))?e:i.base)}),this.p.g.mirror=t!=="ghost"}feel(t,e=1.6){this.mind=t,this.mindT=e}bare(t){if(!!this.bones==!!t)return;this.bones=t;let e=this.p;e.sk.forEach(i=>{i.visible=t});for(let i of[0,1,3,4])e.all[i].visible=!t;for(let i of e.fl)t?(i.g0=i.geo,i.geo=null):i.g0&&(i.geo=i.g0)}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){this.mood=t,this.moodT=Kf,e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=Fa(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",c=a?0:1,l=t*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let u=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,p=this.moodT>0||!this.cheer&&this.dk>.004?dg(this.mood,Kf-this.moodT):dg(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&u?u:0)-this.dk)*Math.min(1,e*11);let d=this.dk<.004?0:this.dk>.97?1:this.dk;d<1&&(p.flip=Fa(p.flip),p.yaw=Fa(p.yaw));let y=1-d,g=this.floating?0:p.lie*d,m=Math.min(1,this.lie+g),f=1-m;for(let B=0;B<2;B++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let _=Math.sin(l*2.1),x=Math.sin(l*2.1)*.014,M=(Math.sin(l*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*f*y,S=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*f*y,w=this.look?Wr.clamp(Fa(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(w*f-this.hy)*Math.min(1,e*5)*c,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,e*3);let T=Math.sin(l*.53+1)*.06*f*y-m*.9+p.hx*d+this.doze*(.42+.07*Math.sin(t*1.6)),A=Math.sin(l*.31+2)*.16*f*y,v=this.doze>.5||!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(p.eye-1)*d,b=h||this.scared?1.22:1,R=d>.5&&p.smile&&!h,U=this.big,F=this.sq+p.sq*d,V=1+F*.8-x,k=1-F*.55+x,H=this.yaw+(Fa(this.face-this.yaw)+p.yaw)*d,j=p.x*d;{let B=this.p;B.g.position.set(this.x+Math.cos(H)*j,this.y+S+p.y*d+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(H)*j),B.g.rotation.y=H,B.g.scale.setScalar(U),B.tilt.rotation.set(m*1.42+this.spin+p.pitch*d,0,M+p.roll*d+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),B.tilt.position.set(0,m*(.37+bS+Math.max(0,k-1)*.5),-m*.55),B.tilt.scale.set(k,V,k),B.head.rotation.set(T,this.hy*y+p.hy*d,A-M*.9+p.hz*d),this.mindT=Math.max(0,(this.mindT||0)-e);let st=this.mindT>0?this.mind:p.face&&d>.5?p.face:h||this.scared?"shock":d>.5&&this.moodT>0&&this.mood===1?"sad":"",dt=st==="ko",ft=TS[st];if(B.ko.visible=dt,B.eye.visible=!R&&!dt,B.happy.visible=R&&!dt,B.eye.scale.set(b*(ft?.e||1),v*b*(ft?.e||1)*(ft?.lid||1),1),B.brows.forEach((Jt,Ht)=>{if(Jt.visible=!!ft&&!R,ft){let Z=Ht?1:-1;Jt.b.rotation.z+=(Z*ft.a-Jt.b.rotation.z)*Math.min(1,e*16),Jt.b.position.y+=(ft.y+(st==="smug"&&Ht?.022:0)-Jt.b.position.y)*Math.min(1,e*16)}}),B.mouth.visible=!!ft?.m&&!this.bones,ft?.m&&B.mouth.scale.set(ft.m,ft.m*(1+.22*Math.sin(t*27)),1),B.tears.forEach((Jt,Ht)=>{let Z=st==="sad"&&!this.bones,et=(t*1.5+Ht*.5+(Ht>1?.25:0))%1,wt=Ht%2?1:-1;Jt.visible=Z,Z&&Jt.position.set(wt*(.128+.07*et),.19-.02+.05*et-.3*et*et,.17+.09*et)}),B.all[1].rotation.x=m*1.25,B.all[2].scale.z=B.all[2].scale.x-m*B.all[2].tuck,p.flip||this.roll){let Jt=p.flip*d+(this.roll||0),Ht=B.tilt.rotation.x;B.tilt.rotation.x+=Jt,B.tilt.position.y+=.62*(Math.cos(Ht)-Math.cos(Ht+Jt)),B.tilt.position.z+=.62*(Math.sin(Ht)-Math.sin(Ht+Jt))}p.z&&(B.g.position.x+=Math.sin(this.face)*p.z*d*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*p.z*d:0),B.g.position.z+=Math.cos(this.face)*p.z*d*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*p.z*d:0)),B.all[1].rotation.y=(p.feet||0)*d;let Bt=(.3+.1*Math.max(0,_)*f+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*y,ne=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(t*11))*y:0;B.fl[0].rotation.z=-Bt-p.fl*d,B.fl[1].rotation.z=Bt+ne+p.fr*d,B.fl[0].rotation.x=B.fl[1].rotation.x=this.lie*.35,B.fl[1].rotation.x+=(p.swing||0)*d,B.ring.visible=this.ringOn||this.floating,B.prop&&(B.prop.rotation.y=t*(6+r*5)),B.key&&(B.key.rotation.z=-t*(1.6+r*2)-.5*Math.sin(t*6)),B.stars.visible=this.dizzy>0,this.dizzy&&B.stars.children.forEach((Jt,Ht)=>{let Z=t*5+Ht*1.571;Jt.position.set(Math.cos(Z)*.24,.03*Math.sin(t*8+Ht),Math.sin(Z)*.24),Jt.rotation.y=t*4+Ht})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=Kf-this.moodT,e=this.mood;return this.moodT?e<2?e:e===2?t>1.6&&t<2.6?2:-1:e===3?t>2.25?0:-1:e===4?t>.3&&t<3?2:-1:e===9?-1:e===6?t>.3&&t<2.9?2:-1:t>2.9?0:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){Lf(this.p.g)}};var Mg=()=>{let n=za();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.yarn,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,n.glass||=yg(),_g(0,"solid")]};var Ih=1.15,Eg=new Zt({vertexColors:!0,roughness:.62}),sd=oi("fur_n");sd.repeat.set(1,1);var ed=(n,t,e)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${e}) * rm * rm * rm * ${t};`)},n.customProgramCacheKey=()=>"rim"+t+e,n),ES=[ed(new Zt({vertexColors:!0,roughness:.82,normalMap:sd,normalScale:new $(.6,.6),side:Ie}),".30",".85,.93,1."),ed(new ha({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:Ie}),".22",".6,.85,1."),ed(new Zt({vertexColors:!0,roughness:.72,normalMap:sd,normalScale:new $(.45,.45),side:Ie}),".16",".9,.85,.8")],AS=["bear","orca","skua"],CS=[2.3,1,3.4],Ag=null;async function RS(n,t,e){let i=await(await fetch(`tex/${n}.bin?v=38`)).arrayBuffer(),s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=4+s,a=r.v,c=(x,M)=>{let S=new x(i,o,M);return o+=S.byteLength+(4-S.byteLength%4)%4,S},l=c(Int16Array,a*3),h=c(Int16Array,a*2),u=c(Int8Array,a*3),p=c(Uint8Array,a*3),d=c(Uint8Array,a*3),y=c(Uint8Array,a*3),g=c(r.big?Uint32Array:Uint16Array,r.t*3),m=new de,f=(x,M,S)=>{let w=new Float32Array(x.length);for(let T=0;T<x.length;T++)w[T]=S(x[T]);return new ge(w,M)},_=(x,M)=>{let S=new M(a*4);for(let w=0;w<a;w++)for(let T=0;T<3;T++)S[w*4+T]=x[w*3+T];return S};return m.setAttribute("position",f(l,3,x=>x/32767*r.s)),m.setAttribute("uv",f(h,2,x=>x/32767*r.us*e)),m.setAttribute("normal",f(u,3,x=>x/127)),m.setAttribute("color",f(p,3,x=>(x/255)**2)),m.setAttribute("skinIndex",new ge(_(d,Uint8Array),4)),m.setAttribute("skinWeight",new ge(_(y,Uint8Array),4,!0)),m.setIndex(new ge(g,1)),()=>{let x=r.bones.map(T=>{let A=new Lr;return A.name=T.n,A});r.bones.forEach((T,A)=>{let v=T.p<0?[0,0,0]:r.bones[T.p].at;x[A].position.set(T.at[0]-v[0],T.at[1]-v[1],T.at[2]-v[2]),T.p>=0&&x[T.p].add(x[A])});let M=new qo(m,t),S=new se,w=new se;M.add(x[0]),M.updateMatrixWorld(!0),M.bind(new Yo(x)),M.castShadow=!0,M.frustumCulled=!1,w.add(M),S.add(w),S.b=w,S.k=Object.fromEntries(x.map(T=>[T.name,T]));for(let T of x)T.rest=T.position.clone();return S}}var IS=()=>Ag||=Promise.all(AS.map((n,t)=>RS(n,ES[t],CS[t]).then(e=>e())));var en=()=>Math.random()-.5;var Zi=n=>new rt(n),ld=Zi("#d0121b"),PS=Zi("#8f0710"),vg=Zi("#f7f1df"),LS=[Zi("#1a1e26"),Zi("#ffffff"),Zi("#c9d2da")],nA=Zi("#eef2f5"),cd=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new rt;for(let r=0;r<e.count;r++)typeof t=="function"?t(s,e.getX(r),e.getY(r),e.getZ(r)):s.copy(t),s.toArray(i,r*3);return n.setAttribute("color",new ge(i,3)),n},rd=(n,t,e,i,s,r=s,o=s,a=0,c=0)=>cd(new Ct(1,22,16).scale(s,r,o).rotateX(a).rotateZ(c).translate(t,e,i),n);var DS=(n,t=Eg)=>{let e=new re(Je(n),t);return e.castShadow=!0,e};var US=()=>Je([cd(new Vt(.035,.035,.3,8),vg),...[-1,1].flatMap(n=>[-1,1].map(t=>rd(vg,t*.035,n*.16,0,.05)))]),NS=()=>DS([-1,1].flatMap(n=>[rd(Zi("#f0a088"),n*.17,.04,.06,.14,.04,.19),cd(new Vt(.06,.07,.12,10).translate(n*.17,.1,0),Zi("#f0a088")),rd(ld,n*.17,.165,0,.062,.02,.062)])),hd=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.translate(n/2,n/2),t(i,n/2);let s=new kn(e);return s.colorSpace=He,s.anisotropy=4,s},FS=null,Cg=()=>FS||=[0,1].map(n=>new Re({transparent:!0,depthWrite:!1,map:hd(256,t=>{let e=11+n*37,i=()=>(e=e*16807%2147483647)/2147483647,s=(r,o)=>{t.fillStyle=r,t.beginPath();for(let a=0;a<=90;a++){let c=a/90*6.2832,l=58+12*Math.sin(c*3+n)+20*Math.max(0,Math.sin(c*(9+n*2)))**3+11*Math.sin(c*5+2)+o;t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.fill(),e=91+n;for(let a=0;a<22;a++){let c=i()*6.28,l=82+i()*36,h=2+i()*7;t.beginPath(),t.ellipse(Math.cos(c)*l,Math.sin(c)*l,h*1.6+o,h+o,c,0,7),t.fill()}};s("#6f040b",4),s("#c9101a",0),t.fillStyle="rgba(255,255,255,.3)",t.beginPath(),t.ellipse(-20,-26,19,7,-.6,0,7),t.fill()})})),Rg=new sn(1,1).rotateX(-Math.PI/2),ka=[],Lh=[],od=[],bg;function Ph(n,t,e){if(Math.hypot(n,t)+e*.3>Ua(n,t))return;let i=new re(Rg,Cg()[Math.random()*2|0]);i.position.set(n,.006+ka.length%8*6e-4,t),i.rotation.y=Math.random()*6.28,i.t=0,i.s=e,i.scale.setScalar(.01),i.renderOrder=1,le.add(i),ka.push(i),ka.length>14&&le.remove(ka.shift())}var BS={},OS=n=>BS[n]||=new Oi({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:hd(512,t=>{let e=(s,r,o)=>{t.fillStyle=o,t.beginPath();for(let a=0;a<28;a++){let c=a/28*6.2832-.1,l=a%2?r:s*(.88+.12*Math.sin(a*5.3));t.lineTo(Math.cos(c)*l,Math.sin(c)*l*.74)}t.closePath(),t.fill()};e(252,176,"#14060a"),e(238,164,"#e0141f"),e(204,142,"#ffd62e"),t.rotate(-.1);let i=128;t.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/t.measureText(n).width),t.font=`400 ${i}px Bagel, Impact, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=24,t.strokeStyle="#14060a",t.strokeText(n,0,6),t.fillStyle="#fff",t.fillText(n,0,6)})});function Yi(n,t,e,i,s=2.9){Lh.splice(0).forEach(o=>le.remove(o));let r=new cs(OS(n));r.position.set(t*.82,e,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),le.add(r),Lh.push(r)}function ao(n,t,e,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;un(n,t,e,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?ld:PS,10)}}var lo=(n,t,e,i=14)=>{for(;i--;)un(n+en()*.7,t+en()*.5,e+en()*.7,en()*5,1+Math.random()*3,en()*5,.15,1.5,LS[i%3],2.3)};function nd(n,t,e,i,s=1){for(bg||=US();i--;){let r=new re(bg,Eg),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,t,e),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[en()*20,en()*20],r.t=0,le.add(r),od.push(r)}}var Sg,wg=()=>{Sg||=new Re({transparent:!0,depthWrite:!1,opacity:.55,map:hd(64,t=>{let e=t.createRadialGradient(0,0,3,0,0,31);e.addColorStop(0,"rgba(3,10,18,1)"),e.addColorStop(1,"rgba(3,10,18,0)"),t.fillStyle=e,t.fillRect(-32,-32,64,64)})});let n=new re(Rg,Sg);return n.renderOrder=2,n.position.y=.02,le.add(n),n},Dh=null,co=[],ud=()=>{Cg(),IS().then(n=>{Dh||(Dh=n,n.forEach(t=>{t.position.y=-60,le.add(t)}),setTimeout(()=>n.forEach(t=>{t.position.y===-60&&le.remove(t)}),500))},()=>{Ag=null})};var zS=new P,iA=new P,wn=n=>n*n*(3-2*n),Ye=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),kt=(n,t,e,i,s)=>{n.rotation[t]+=(e-n.rotation[t])*(1-Math.exp(-i*s))},Ig=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,Tg=(n,t,e,i,s)=>{n.rotation.y+=Ig(Math.atan2(t-n.position.x,e-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))},kS=n=>{for(let t in n.k)n.k[t].rotation.set(0,0,0);n.b.position.set(0,0,0),n.b.rotation.set(0,0,0),n.rotation.set(0,0,0,"YXZ"),n.scale.setScalar(1)};function fd(n,t,e){if(!Dh){ud();return}co.forEach(ad),co=[];let i=Dh[n],s=Math.atan2(t.z,t.x+.001),r=Ua(t.x||1,t.z)+1.2;kS(i),i.visible=!0,le.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;co.push({kind:n,k:t,o:i,snd:e,t:0,x:t.x,z:t.z,x0:o,z0:a,hit:null,extra:[],ph:0}),n===0&&Na(o,a),e.beast(n)}function Uh(n){let t=co[0];if(!t)return;t.hit=t.t,t.res=n;let{x:e,z:i,kind:s,k:r,snd:o}=t;if(vt.shake=Math.max(vt.shake,s===1?.34:.2),vt.dv-=.8,n==="eaten"&&(r.p.g.mirror=!1),n!=="eaten"){Yi({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",e,2.9,i,2.3),(n==="stone"?o.clang:o.whiff)();return}Yi(["CHOMP!","GULP!","YOINK!"][s],e,s===1?4.1:3.1,i,2.5),o.chomp(),ao(e,.8,i,s===2?16:34,.8),lo(e,1,i,12),s!==1&&Ph(e,i,s===2?1.3:2.1);try{navigator.vibrate?.([60,40,90])}catch{}}var GS=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function ad(n){le.remove(n.o),n.extra.forEach(t=>le.remove(t)),n.sh&&le.remove(n.sh),n.res==="eaten"&&(n.k.show(!1),GS(n.k))}var oo=(n,t,e)=>Math.random()<t*e,ci=(n,t,e)=>!n[t]&&e&&(n[t]=!0),Rh=(n,t,e,i)=>le.worldToLocal(n.localToWorld(zS.set(t,e,i)));function id(n,t,e,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:c,fpR:l,huL:h,huR:u,hlL:p,hlR:d,hpL:y,hpR:g,hips:m,neck:f,head:_}=n.k,x=Math.sin,M=26,S=(T,A,v,b)=>{kt(T,"x",e*(-.12+.78*x(b)),M,i),kt(A,"x",e*.95*Math.max(0,x(b+1.9))**1.4,M,i),kt(v,"x",e*.5*x(b+2.3),M,i)},w=(T,A,v,b)=>{kt(T,"x",e*(.02+.8*x(b)),M,i),kt(A,"x",e*.8*Math.max(0,x(b+2)),M,i),kt(v,"x",e*-.55*Math.max(0,x(b+1.7)),M,i)};S(s,o,c,t),S(r,a,l,t-.65),w(h,p,y,t+2.75),w(u,d,g,t+2.35),kt(m,"x",e*.2*x(t+2.5),M,i),kt(f,"x",e*(-.05+.16*x(t+2.2)),M,i),kt(_,"x",e*-.13*x(t+2.2),M,i),n.b.position.y=e*(.09+.13*x(t-1.1)),n.b.rotation.x=e*.1*x(t+.35)}var VS=[(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k,c=n.res==="eaten",l=r.position.x,h=r.position.z;if(e<0){let d=Ye(t/Ih),y=n.x-n.x0,g=n.z-n.z0,m=Math.hypot(y,g)||1,f=Math.max(.1,m-1.72),_=d*d*(1.7-.7*d),x=Ye((d-.74)/.26),M=Ye(d/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(y,g)),r.position.set(n.x0+y/m*f*_,-1.7*(1-wn(M))+.42*Math.sin(x*Math.PI),n.z0+g/m*f*_),Tg(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-l,r.position.z-h)*2.7+s*4;let S=Math.sin(M*Math.PI);if(id(r,n.ph,1-x*.9,s),r.b.rotation.x-=.55*S+.22*Math.sin(x*Math.PI),x>0){for(let w of["fuL","fuR"])kt(a[w],"x",-1.05,22,s);for(let w of["huL","huR"])kt(a[w],"x",.7,22,s)}kt(a.jaw,"x",.12+.62*wn(x),24,s),kt(a.head,"x",-.25*x,20,s),oo(n,s,26)&&M===1&&un(r.position.x+en(),.06,r.position.z+en(),en()*2,1+Math.random(),en()*2,.13,.5);return}let u=c?2.55:.95;if(e<u){if(id(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),c){let d=wn(Ye(e/.12))*(1-wn(Ye((e-.85)/.15))),y=wn(Ye((e-.92)/.2))*(1-wn(Ye((e-1.34)/.22))),g=Math.sin(e*19)*d,m=e>1.4&&e<2?Math.max(0,Math.sin(e*21))*.26:0,f=wn(Ye((e-2.02)/.12))*(1-wn(Ye((e-2.3)/.15)));if(kt(a.neck,"y",g*.42,40,s),kt(a.head,"y",g*.5,40,s),kt(a.head,"z",g*.25,40,s),kt(a.hips,"y",-g*.14,30,s),kt(a.neck,"x",.3*(1-y)*Ye(1.5-e)-.62*y-.12*f,16,s),kt(a.head,"x",.12-.75*y-.3*f,16,s),kt(a.jaw,"x",e<.92?.34:.3*(1-Ye((e-1.3)/.06))+.35*y*(e<1.3)+m+.55*f,30,s),e<1.36){r.updateMatrixWorld(!0);let _=wn(Ye((e-1.1)/.24)),x=Rh(a.head,0,-.06+.16*y,.47-.3*_);o.big=o.bigTo=1-.72*_,o.x=x.x,o.y=x.y-.62*o.big,o.z=x.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-y)+.4*g,o.scared=1,o.pose(i,s),oo(n,s,26*d)&&(ao(x.x,x.y,x.z,3,.8),Math.random()<.3&&Ph(x.x+en()*2.4,x.z+en()*2.4,.25+Math.random()*.45)),oo(n,s,12*d)&&lo(x.x,x.y,x.z,2)}if(ci(n,"gone",e>=1.36)){let _=Rh(a.head,0,-.05,.4);o.show(!1),Yi("CRUNCH!",_.x,3.4,_.z,2.4),n.snd.chomp(),ao(_.x,_.y,_.z,22,.7),lo(_.x,_.y,_.z,10),nd(_.x,_.y,_.z,6,.7)}if(ci(n,"bp",e>2.05)){let _=Rh(a.head,0,0,.5);Yi("BURP!",_.x,3.2,_.z,2.1),n.snd.burp()}}else{let d=Math.sin(e*24)*(1-e/u);kt(a.head,"y",d*.5,30,s),kt(a.neck,"x",-.25,10,s),kt(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let d of["neck","head","hips"])kt(a[d],"y",0,10,s),kt(a[d],"z",0,10,s);kt(a.jaw,"x",.06,10,s),Tg(r,n.x0*1.6,n.z0*1.6,5.5,s);let p=Math.max(0,Math.cos(Ig(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*p)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*p)*s,n.ph+=n.v*s*2.7,id(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>Ua(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,ci(n,"wet",r.position.y<-.9)&&Na(r.position.x,r.position.z),r.position.y<-2.6)?!0:e>6},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;if(n.hs||(n.hs=Vf(1.3,1),le.add(n.hs),n.extra.push(n.hs),n.sh=wg()),e<0){let p=Ye(t/Ih),d=t*4.2,y=2.1*(1-wn(p));if(n.sh.position.x=n.x+Math.cos(d)*y,n.sh.position.z=n.z+Math.sin(d)*y,n.sh.scale.set(1+1.6*p,1,2.4+.9*p),n.sh.rotation.y=-d,r.position.set(n.x,-14,n.z),p>.55&&(vt.shake=Math.max(vt.shake,.12*(p-.55)),oo(n,s,30))){let g=Math.random()*6.28;un(n.x+Math.cos(g)*1.1,.05,n.z+Math.sin(g)*1.1,Math.cos(g),1.6,Math.sin(g),.11,.5)}return}ci(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-vt.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let c=1.2-20*(e-.5)**2,l=-40*(e-.5),h=Ye((e-.2)/.09),u=e>.42&&e<.8?Math.max(0,Math.sin(e*26))*.2:0;if(r.position.set(n.x,c,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(e*3),kt(a.jaw,"x",.78*(1-wn(h))+u,34,s),kt(a.head,"x",-.34*(1-wn(h))-u*.4,34,s),kt(a.tail,"x",Ye(l*.025,-.4,.4),9,s),kt(a.fluke,"x",Ye(l*.04,-.6,.6)+.25*Math.sin(e*13),9,s),kt(a.pecL,"z",.5-l*.02,8,s),kt(a.pecR,"z",-.5+l*.02,8,s),ci(n,"burst",e>.06)){n.hs.position.set(n.x,0,n.z),Na(n.x,n.z);for(let p=0;p<80;p++){let d=Math.random()*6.28,y=1.2+Math.random()*3;un(n.x+Math.cos(d)*1.15,.1,n.z+Math.sin(d)*1.15,Math.cos(d)*y,3+Math.random()*6,Math.sin(d)*y,.2,1.1)}}if(n.res==="eaten"){if(e<.27){r.updateMatrixWorld(!0);let p=Rh(a.head,0,-.1,.75);o.y=Math.max(0,p.y-.25),o.big=o.bigTo=1-.25*Ye(e/.27),o.spin=e*3,o.scared=1,o.pose(i,s)}if(ci(n,"gone",e>=.27)){o.show(!1);let p=c+2.2;ao(n.x,p,n.z,30,.8),lo(n.x,p,n.z,14)}if(e>.3&&e<.8&&oo(n,s,22)&&ao(n.x,c+2.1,n.z,3,.7),ci(n,"cr",e>.55)){Yi("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let p=0;p<4;p++){let d=Math.random()*6.28;Ph(n.x+Math.cos(d)*1.9,n.z+Math.sin(d)*1.9,.4+Math.random()*.6)}}ci(n,"bp",e>1.9)&&(Yi("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),nd(n.x,.1,n.z,8,.9),lo(n.x,.5,n.z,6))}return ci(n,"back",e>1)&&Na(n.x,n.z),c<-7&&(r.visible=!1),n.hs.set(e>.06?Math.min(1,.55+(e-.06)*5)*(1-wn(Ye((e-2.5)/.9))):0,e-.06,i),e>3.45},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=wg(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let c=-Math.sin(n.az),l=-Math.cos(n.az),h=(g,m,f)=>{kt(a.wiL,"z",g,f,s),kt(a.wiR,"z",-g,f,s),kt(a.woL,"z",m,f,s),kt(a.woR,"z",-m,f,s)},u=(g,m)=>{kt(a.wiL,"y",g,m,s),kt(a.wiR,"y",-g,m,s),kt(a.woL,"y",g*1.4,m,s),kt(a.woR,"y",-g*1.4,m,s)},p=2.12;if(e<0){let g=Ye(t/Ih),m=1-g,f=2*g*m,_=m*m;r.position.set(n.x-c*(10*_+2.6*f),p*g*g+9.5*_+2.7*f,n.z-l*(10*_+2.6*f)),r.rotation.y=Math.atan2(c,l);let x=wn(Ye((g-.72)/.28));kt(r.b,"x",.62*(1-g)-.55*x,14,s),kt(r.b,"z",.35*Math.sin(g*3)*m,10,s),h(-.12*(1-x)+.75*x,.1+.25*x,13),u(.55*(1-x),10);for(let M of["legL","legR"])kt(a[M],"x",x?-.75*x:.9,16,s);kt(a.head,"x",-.35*m+.3*x,10,s),kt(a.jaw,"x",.35*x,14,s),kt(a.tail,"x",-.45*x,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*g,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(e<1.6?19:15);let d=4.5*e+1.5*e*e,y=Math.sin(n.wp);r.position.set(n.x+c*d,p+1.5*e+1.6*e*e-.13*y*Ye(e*4),n.z+l*d),e<.1&&(r.position.y-=.1*Math.sin(e*31)),h(.18+.72*y,.5*Math.sin(n.wp-1.05),34),u(.1-.18*Math.cos(n.wp),20),kt(r.b,"x",-.38+.06*y,7,s),kt(r.b,"z",0,6,s),kt(a.tail,"x",.12+.1*y,10,s),kt(a.head,"x",.25,8,s),kt(a.jaw,"x",e<.3||e>1.05&&e<1.4?.4:.05,14,s);for(let g of["legL","legR"])kt(a[g],"x",n.res==="eaten"&&e<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-e),1,Math.max(.01,1.7-e*.5)),n.res==="eaten"){if(ci(n,"ftt",!0)){let g=NS();g.position.set(n.x,0,n.z),g.rotation.y=o.yaw,le.add(g),n.extra.push(g),n.y0=o.yaw}e<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(e*9),o.spin=-.28*Ye(e*3)+.2*Math.sin(e*11),o.scared=1,o.pose(i,s),oo(n,s,30)&&(un(o.x+en()*.2,o.y+.1,o.z+en()*.2,en()*.5,0,en()*.5,.13,.8,ld,11),Math.random()<.16&&Ph(o.x+en()*.4,o.z+en()*.4,.22+Math.random()*.35))):ci(n,"gone",!0)&&(o.show(!1),Yi("RIP!",o.x,o.y+1.6,o.z,2.4),ao(o.x,o.y+.6,o.z,34,.7),lo(o.x,o.y+.7,o.z,20),nd(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return e>2.6}];function Pg(n,t){co=co.filter(e=>(e.t+=t,e.hit===null&&(e.k.dead||(e.x=e.k.x,e.z=e.k.z),e.t>Ih+1.4)||VS[e.kind](e,e.t,e.hit===null?-1:e.t-e.hit,n,t)?(ad(e),!1):!0)),ka.forEach(e=>{e.t>1||(e.t+=t*6,e.scale.setScalar(e.s*Math.min(1,e.t)*(1+.15*Math.sin(Math.min(1,e.t)*Math.PI))))}),Lh=Lh.filter(e=>{if(e.t+=t,e.t>1.05)return le.remove(e),!1;let i=Math.min(1,e.t*9);return e.scale.setScalar(Math.max(.01,e.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-e.t)*7))),e.position.y+=t*.35,!0}),od=od.filter(e=>{if(e.t+=t,e.t>2.6)return le.remove(e),!1;if(e.v){let[i,,s]=e.v;e.v[1]-=13*t,e.position.x+=i*t,e.position.y+=e.v[1]*t,e.position.z+=s*t,e.rotation.x+=e.r[0]*t,e.rotation.z+=e.r[1]*t,e.position.y<.06&&Math.hypot(e.position.x,e.position.z)<Ua(e.position.x,e.position.z)&&(e.position.y=.06,e.v[1]<-2.5?e.v=[i*.5,-e.v[1]*.35,s*.5]:(e.v=null,e.rotation.x=Math.PI/2))}return e.scale.setScalar(Math.min(1,(2.6-e.t)*4)),!0})}var hi=(n,t={})=>new Zt({color:n,roughness:.68,...t}),tr=hi("#e2452f"),Si=hi("#eef3f5"),$i=hi("#2b3a44",{roughness:.5}),Nh=hi("#f2b61f"),Lg=hi("#f4f9fc",{roughness:.92}),Ga=hi("#9aa9b3",{metalness:.55,roughness:.35}),Fh=hi("#a8743f"),Bh=hi("#2f7df0"),Dg=hi("#1fb574"),Oh=hi("#f27a2c"),ho=n=>new Zt({color:n,emissive:n,emissiveIntensity:1.3,roughness:.4}),dd=new rt("#8e9ba3"),oA=new rt("#ffd36b"),HS=2.85,Ug=4.15,WS=7.7,er=n=>Math.PI/2-n*Math.PI/3,pd=(n,t=HS)=>{let e=er(n);return[Math.cos(e)*t,Math.sin(e)*t]};function zt(n,t,e=0,i=0,s=0,r){let o=new re(n,t);return o.position.set(e,i,s),o.castShadow=o.receiveShadow=!0,(r||null)?.add(o),o}var Pe=(n,t,e)=>new We(n,t,e),xn=(n,t,e,i=14)=>new Vt(n,t,e,i),XS=[function(t){let e=zt(new Ct(1.15,28,14,0,Math.PI*2,0,Math.PI/2),Lg,0,0,0,t);for(let a=1;a<4;a++)zt(new $t(1.15*Math.cos(a*.38),.018,6,40),hi("#d6e6ee"),0,1.15*Math.sin(a*.38),0,t).rotation.x=Math.PI/2;zt(xn(.46,.46,.9,18),Lg,0,.02,.95,t).rotation.x=Math.PI/2,zt(new Us(.3,16),$i,0,.16,1.405,t);let i=zt(xn(.035,.04,2.6),Ga,-.95,1.3,.2,t),s=new se;s.position.set(-.95,2.35,.2),t.add(s);let r=zt(new sn(.75,.48,8,1),new Zt({color:"#f2b61f",side:Ie,roughness:.8}),.38,0,0,s),o=ho("#ffd36b");return zt(new Ct(.11,12,8),o,0,1.17,0,t),{glow:o,tick(a,c){let l=r.geometry.attributes.position;for(let h=0;h<l.count;h++){let u=l.getX(h);l.setZ(h,Math.sin(a*(4+c*8)+u*6)*.07*(u+.38))}l.needsUpdate=!0,s.rotation.y=Math.sin(a*.7)*.3+c*a*6},top:[0,1.3,0]}},function(t){zt(Pe(1.7,1.1,1.3),tr,0,.55,0,t),zt(Pe(1.86,.12,1.46),Si,0,1.16,0,t),zt(Pe(.42,.72,.04),$i,-.3,.36,.66,t);let e=ho("#ffd36b");zt(Pe(.42,.28,.04),e,.42,.72,.66,t),zt(xn(.12,.15,.75),$i,-.5,1.55,-.25,t);let i=new se;i.position.set(1.05,0,-.55),t.add(i),zt(xn(.045,.06,2.5),Ga,0,1.25,0,i);let s=new se;s.position.set(0,2.5,.08),i.add(s),zt(new Ct(.08,10,8),Si,0,0,0,s);for(let a=0;a<3;a++){let c=zt(Pe(.09,.8,.03),Si,0,.4,0),l=new se;l.rotation.z=a*2.094,l.add(c),s.add(l)}let r=0,o=0;return{glow:e,tick(a,c,l){if(o+=l*(2+c*14),s.rotation.z=o,(r-=l)<0){r=c>.1?.05:.35;let h=t.localToWorld(new P(-.5,1.95,-.25));le.worldToLocal(h),un(h.x,h.y,h.z,(Math.random()-.5)*.4,1+c*2,(Math.random()-.5)*.4,.16+c*.1,1.4,c>.1?qS:dd,-.6)}},top:[0,1.25,0]}},function(t){zt(Pe(1.1,.85,1),Si,0,.42,0,t),zt(Pe(1.12,.14,1.02),tr,0,.62,0,t),zt(Pe(.36,.6,.04),$i,0,.3,.51,t);let e=new se;e.position.set(0,.85,-.15),t.add(e);for(let[c,l]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){let h=zt(xn(.025,.03,3.1,6),tr,c*.55,1.55,l*.55,e);h.rotation.z=-c*.1,h.rotation.x=l*.1}for(let c=.3;c<3;c+=.42)zt(Pe(.34-c*.07,.035,.34-c*.07),Si,0,c,0,e);let i=ho("#ff4b3a");zt(new Ct(.09,10,8),i,0,3.15,0,e);let s=new se;s.position.set(0,2,.18),e.add(s),zt(new Ct(.5,18,8,0,Math.PI*2,0,.9),new Zt({color:"#eef3f5",side:Ie,roughness:.5}),0,-.38,0,s).rotation.x=0,s.rotation.x=1.1,zt(xn(.02,.02,.5,6),Ga,0,.1,0,s);let r=[],o=new Re({color:"#7fe0ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let c=0;c<3;c++){let l=new re(new $t(.3,.03,6,30),o.clone());l.position.set(0,3.15,0),l.rotation.x=Math.PI/2,e.add(l),r.push(l)}let a=1.1;return{glow:i,tick(c,l,h,u){i.emissiveIntensity=(Math.sin(c*4)>0?1.6:.2)+l*3,s.rotation.y+=((u.aim||0)-s.rotation.y)*Math.min(1,h*3),r.forEach((p,d)=>{let y=l*3-d*.25,g=Math.max(0,Math.min(1,1-y));p.scale.setScalar(1+(1-g)*5),p.material.opacity=l>0&&y>0&&y<1?.8*g:0})},top:[0,4,-.15]}},function(t){zt(Pe(2,1.2,.12),Fh,0,.6,-.6,t),zt(Pe(.12,1.2,1.2),Fh,-.95,.6,0,t),zt(Pe(.12,1.2,1.2),Fh,.95,.6,0,t);let e=zt(Pe(2.2,.1,1.5),Bh,0,1.28,0,t);e.rotation.x=.12;let i=[tr,Bh,Nh,Dg],s=Pe(.36,.36,.36);[[-.55,.18,-.25,0],[-.15,.18,-.25,1],[-.35,.54,-.25,2],[.45,.18,.1,3],[.45,.54,.1,0]].forEach(([l,h,u,p])=>zt(s,i[p],l,h,u,t).rotation.y=l*7%.4);for(let l of[.1,.3])zt(xn(.14,.14,.34),Oh,l,.17,.35,t);let r=new se;r.position.set(1.25,0,.5),t.add(r),zt(xn(.06,.08,1.9),Nh,0,.95,0,r);let o=new se;o.position.y=1.85,r.add(o),zt(Pe(1.2,.09,.09),Nh,-.45,0,0,o),zt(xn(.008,.008,.5,4),$i,-.95,-.25,0,o);let a=zt(s,tr,-.95,-.62,0,o),c=ho("#ffd36b");return zt(Pe(.5,.08,.08),c,0,1.18,.55,t),{glow:c,tick(l,h,u,p){o.rotation.y+=((p.swing||0)-o.rotation.y)*Math.min(1,u*2.5),a.position.y=-.62+Math.sin(l*1.3)*.03},top:[0,1.4,0]}},function(t){let e=new se;e.position.y=.55,t.add(e),zt(Pe(2.1,.85,1),tr,0,.42,0,e),zt(Pe(2.12,.1,1.02),Si,0,.62,0,e),zt(Pe(2.16,.08,1.06),Si,0,.88,0,e);for(let[r,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])zt(xn(.05,.05,.55,6),$i,r,-.27,o,e);let i=ho("#ffd36b");for(let r of[-.6,0,.6])zt(Pe(.32,.26,.04),i,r,.36,.51,e);zt(Pe(.34,.65,.04),$i,.85,.3,.51,e);for(let r=0;r<3;r++)zt(Pe(.4,.06,.16),Ga,.85,-.1-r*.15,.62+r*.13,e);zt(xn(.02,.02,.8,5),Ga,-.8,1.3,-.2,e);let s=0;return{glow:i,tick(r,o,a){if((s-=a)<0){s=.5;let c=t.localToWorld(new P(.5,1.5,-.3));le.worldToLocal(c),un(c.x,c.y,c.z,0,.6,0,.1,1.2,dd,-.4)}},top:[0,1.5,0]}},function(t){let e=new ii(1.05,1),i=zt(e,new Zt({color:"#f4f8fa",flatShading:!0,roughness:.5}),0,.05,0,t);i.scale.y=.92,zt(xn(1,1.02,.22,24),Bh,0,.11,0,t),zt(Pe(.4,.62,.3),Si,0,.31,.92,t),zt(Pe(.28,.5,.04),$i,0,.27,1.08,t);let s=ho("#8fe8ff");zt(new Ct(.16,10,8),s,0,1.05,0,t);let r=new se;t.add(r),zt(new Ct(.32,16,12),Si,0,0,0,r),zt(Pe(.12,.1,.12),Oh,0,-.42,0,r);let o=zt(xn(.006,.006,1,4),$i,0,0,0,t);return{glow:s,tick(a,c,l,h){h.fly=h.fly?h.fly+l:0;let u=h.fly?h.fly*h.fly*1.4:0;r.position.set(1.15+Math.sin(a*.8)*.06,2.3+Math.sin(a*1.1)*.08+u,-.2),o.visible=!h.fly,o.position.set(1.15,1.15+.58,-.2),o.scale.y=1.15,h.fly>7&&(h.fly=0)},top:[0,1.2,0]}}],qS=new rt("#4d5961"),bi=null,Ji=[];function Ng(){if(bi)return;bi=new se,le.add(bi);for(let o=0;o<6;o++){let a=new se,[c,l]=pd(o),h=er(o);a.position.set(c,0,l),a.rotation.y=Math.atan2(Math.cos(h),Math.sin(h)),bi.add(a);let u=new se;a.add(u);let p=XS[o](u);Ji.push({g:a,inner:u,...p,pulse:0,shake:0,s:0,on:!1})}let n=new se;bi.add(n),zt(xn(.05,.06,1.6,8),Fh,0,.8,0,n);for(let o=0;o<6;o++){let a=er(o),c=zt(Pe(.55,.13,.04),[tr,Si,Nh,Bh,Oh,Dg][o],.3,1.45-o*.17,0),l=new se;l.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))-Math.PI/2,l.add(c),n.add(l)}let t=Ji[2],e=t.g.localToWorld(new P(0,3.9,-.15));bi.worldToLocal(e);let i=new Nr({color:"#2b3a44"}),s=new Ct(.045,8,6),r=["#ff5a4a","#ffd36b","#7fe0ff","#9dff8a"].map(o=>new Re({color:o,toneMapped:!1}));for(let o of[0,1,3,4,5]){let a=Ji[o].g.localToWorld(new P(...Ji[o].top));bi.worldToLocal(a);let c=[];for(let l=0;l<=12;l++){let h=l/12,u=e.clone().lerp(a,h);if(u.y-=Math.sin(h*Math.PI)*.55,c.push(u),l&&l<12){let p=new re(s,r[l%4]);p.position.copy(u),p.position.y-=.05,bi.add(p)}}bi.add(new Zo(new de().setFromPoints(c),i))}for(let[o,a]of[[1.2,-1.3],[1.45,-1.1],[-1.6,1]])zt(xn(.17,.17,.42),Oh,o,.21,a,bi)}function Fg(n){Ji.forEach((t,e)=>{t.on=e<n,t.glow.emissiveIntensity=t.on?1.3:.12})}function md(n,t){let e=Ji[n];if(!e)return;let i=e.g.position;if(t)e.pulse=1,e.s=1,vh(i.x,1.6,i.z,10,2.2),n===3&&(e.swing=(e.swing||0)+Math.PI/2),n===2&&(e.aim=(Math.random()-.5)*2);else{e.shake=1;for(let s=0;s<12;s++)un(i.x+(Math.random()-.5),1.2,i.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,.2,.9,dd,1)}}function Bg(){let n=Ji[5];n&&!n.fly&&(n.fly=.001)}function gd(){Ji.forEach((n,t)=>{n.pulse=1,n.s=1.4;let e=n.g.position;vh(e.x,2,e.z,16,3)})}function Og(n,t){for(let e of Ji){e.pulse=Math.max(0,e.pulse-t*2.2),e.shake=Math.max(0,e.shake-t*2.5),e.s=Math.max(0,e.s-t*.7);let i=Math.sin(e.pulse*Math.PI*2.5)*e.pulse;e.inner.scale.set(1+i*.07,1-i*.09,1+i*.07),e.inner.rotation.z=Math.sin(n*40)*.05*e.shake,e.tick(n,e.s,t,e)}}var Va=-1,YS=["day","dusk","night"],ZS=n=>4.75+Math.max(0,n)*.295;function Ha(n,t=1){let e=ZS(n),i=YS[(t-1)%3];if(Va<0||Math.abs(e-Va)>.01){let s=Va>0&&e<Va;Cm(0,WS,e,s),s&&(vt.shake=Math.max(vt.shake,.25),vt.dv-=.6),Va=e}_h(i)}async function zg(){for(let n of["night","dusk","day"])_h(n),await yh}var kg=[["Herring","Krill","Squid","Cod"],["Low","Mid","High","Max"],["Slush","Snow","Ice","Berg"],["Beta","Live","Viral","Legend"],["Calm","Breezy","Gusty","Gale"],["Nap","Snack","Work","Party"]],Gg=["N","NE","E","SE","S","SW","W","NW"],Vg=[["red","#e8413c"],["blue","#2f7df0"],["yellow","#f2b61f"],["green","#1fb574"]],xd=["88.5","92.1","97.3","101.9","104.7"],uo={knob:{t:"pick"},compass:{t:"pick"},crates:{t:"pick"},tuner:{t:"pick"},lever:{t:"lev",max:5},scale:{t:"lev",max:6},thermo:{t:"lev",max:6},toggle:{t:"tog"},button:{t:"tap",need:1},morse:{t:"tap",need:3},hold:{t:"tap",need:1},crank:{t:"tap",need:2}},zh=n=>uo[n.k].t,Hg=n=>uo[n.k].need||0,Wg=n=>n.k==="knob"?4:n.k==="compass"?8:n.k==="crates"?4:n.k==="tuner"?5:uo[n.k].t==="lev"?uo[n.k].max+1:2,$S=["Press","Smash","Bonk","Slap"];function yd(n,t){switch(n.k){case"knob":return`Turn ${n.n} to ${kg[n.o][t]}`;case"compass":return`Aim ${n.n} ${Gg[t]}`;case"crates":return`Load the ${Vg[t][0]} crate on ${n.n}`;case"tuner":return`Tune ${n.n} to ${xd[t]}`;case"lever":return`Set ${n.n} to ${t}`;case"scale":return`Weigh ${t} fish on ${n.n}`;case"thermo":return`Set ${n.n} to ${t>3?"+":""}${t-3}\xB0`;case"toggle":return`Switch ${n.n} ${t?"ON":"OFF"}`;case"button":return`${$S[t%4]} ${n.n}`;case"morse":return`Tap ${n.n} three times`;case"hold":return`Hold down ${n.n}`;case"crank":return`Crank ${n.n} twice`}}var JS=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),KS='<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="#2f7df0"/><path d="M17 7l5-4v8z" fill="#2f7df0"/><circle cx="6" cy="6" r="1.2" fill="#fff"/></svg>';function jS(n){let t=n.i,e="";switch(n.k){case"knob":e=`<div class="knob"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="31" fill="#0b2b3c"/><circle cx="50" cy="50" r="31" fill="#3b5b6b"/><circle cx="50" cy="50" r="24" fill="#5a7c8c"/><g class="kp"><rect x="46.5" y="20" width="7" height="24" rx="3.5" fill="#ffc51f"/></g></svg>${kg[n.o].map((i,s)=>`<button class="kl k${s}" data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div>`;break;case"compass":e=`<div class="comp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#dfe9ee"/><g class="dp"><path d="M50 30 L60 52 L50 47 L40 52Z" fill="#e5341f"/><circle cx="50" cy="56" r="6" fill="#0b2b3c"/></g></svg>${Gg.map((i,s)=>{let r=s*Math.PI/4;return`<button class="cd" style="left:${50+Math.sin(r)*39}%;top:${50-Math.cos(r)*39}%" data-pick="${t}" data-v="${s}">${i}</button>`}).join("")}</div>`;break;case"crates":e=`<div class="crates">${Vg.map(([i,s],r)=>`<button class="crate" style="--c:${s}" data-pick="${t}" data-v="${r}"><i></i><span>${i}</span></button>`).join("")}</div>`;break;case"tuner":e=`<div class="tuner"><div class="scope"><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path class="wave" fill="none" stroke="#7fe0ff" stroke-width="2.5"/></svg><b class="fq">88.5</b></div><div class="presets">${xd.map((i,s)=>`<button data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div></div>`;break;case"lever":e=`<div class="lever" data-lev="${t}" data-max="5"><div class="slot">${[0,1,2,3,4,5].map(i=>`<span style="left:${i*20}%">${i}</span>`).join("")}</div><div class="hdl"></div></div>`;break;case"scale":e=`<div class="scale"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u2212</button><div class="pan"><div class="fishes"></div><i></i></div><button class="st" data-step="${t}" data-d="1" data-max="6">+</button></div>`;break;case"thermo":e=`<div class="thermo"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u25BC</button><div class="tube"><i></i><b>0\xB0</b></div><button class="st" data-step="${t}" data-d="1" data-max="6">\u25B2</button></div>`;break;case"toggle":e=`<button class="tog" data-tog="${t}"><span>OFF</span><i></i></button>`;break;case"button":e=`<button class="push" data-tap="${t}"><span>PUSH</span></button>`;break;case"morse":e=`<div class="morse"><button class="key" data-tap="${t}" data-morse="1"><i></i></button><div class="dots"></div></div>`;break;case"hold":e=`<button class="hold" data-hold="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#dfe9ee" stroke-width="9"/><circle class="ring" cx="50" cy="50" r="42" fill="none" stroke="#1fb574" stroke-width="9" stroke-dasharray="264" stroke-dashoffset="264" transform="rotate(-90 50 50)"/><path d="M42 30h16v26l-5 5v12h-6V61l-5-5z" fill="#0b2b3c"/></svg><span>HOLD</span></button>`;break;case"crank":e=`<div class="crank" data-crank="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#5a7c8c"/><circle cx="50" cy="50" r="30" fill="#3b5b6b"/><g class="arm"><rect x="46" y="14" width="8" height="38" rx="4" fill="#dfe9ee"/><circle cx="50" cy="16" r="10" fill="#e5341f"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg><div class="cdots"><i></i><i></i></div></div>`;break}return`<div class="ctl" data-k="${n.k}" data-c="${t}"><label>${JS(n.n)}</label>${e}</div>`}function Xg(n){return`<div class="stn">${n.c.map(jS).join("")}</div>`}function _d(n,t,e,i){for(let s of t.c){let r=n.querySelector(`.ctl[data-c="${s.i}"]`);if(!r)continue;let o=+(e.c[s.i]||0);if(r.classList.toggle("stolen",s.i===i),r.querySelector("label").textContent=s.i===i?"??? a skua took the label":s.n,r.querySelectorAll("[data-pick]").forEach(a=>a.classList.toggle("on",+a.dataset.v===o)),s.k==="knob"&&(r.querySelector(".kp").style.transform=`rotate(${[-45,45,135,225][o]}deg)`),s.k==="compass"&&(r.querySelector(".dp").style.transform=`rotate(${o*45}deg)`),s.k==="tuner"){let a=2+o*1.6,c="M0 20";for(let l=0;l<=200;l+=4)c+=` L${l} ${20+Math.sin(l/200*a*6.283)*14}`;r.querySelector(".wave").setAttribute("d",c),r.querySelector(".fq").textContent=xd[o]+" MHz"}if(s.k==="lever"&&(r.querySelector(".hdl").style.left=`${o*20}%`),s.k==="scale"&&(r.querySelector(".fishes").innerHTML=Array.from({length:o},()=>KS).join("")||"<em>empty</em>"),s.k==="thermo"&&(r.querySelector(".tube i").style.height=`${8+o/6*84}%`,r.querySelector(".tube b").textContent=`${o>3?"+":""}${o-3}\xB0`),s.k==="toggle"){let a=r.querySelector(".tog");a.classList.toggle("on",!!o),a.firstChild.textContent=o?"ON":"OFF"}}}function qg(n,t,e){let i=null,s=null,r=(u,p)=>{t.c[u]=p,e("set",u)},o=(u,p=1)=>{t.t[u]=(t.t[u]||0)+p,e("tap",u)};n.addEventListener("pointerdown",u=>{let p=u.target.closest("[data-pick],[data-step],[data-tog],[data-tap],[data-hold],[data-lev],[data-crank]");if(!p)return;u.preventDefault();let d=p.dataset;if(d.pick)r(d.pick,+d.v);else if(d.step)r(d.step,Math.max(0,Math.min(+d.max,(+t.c[d.step]||0)+ +d.d)));else if(d.tog)r(d.tog,t.c[d.tog]?0:1);else if(d.tap){if(o(d.tap),d.morse){let y=p.parentNode.querySelector(".dots");for(y.insertAdjacentHTML("beforeend","<i></i>");y.children.length>6;)y.firstChild.remove()}p.classList.remove("hit"),p.offsetWidth,p.classList.add("hit")}else if(d.hold){p.classList.add("down");let y=p.querySelector(".ring"),g=performance.now();i={b:p,id:d.hold};let m=()=>{if(!i||i.b!==p)return;let f=Math.min(1,(performance.now()-g)/1100);if(y.style.strokeDashoffset=264*(1-f),f>=1){o(d.hold),a(),p.classList.add("hit");return}requestAnimationFrame(m)};e("hold",d.hold),m()}else if(d.lev)p.setPointerCapture(u.pointerId),s={k:"lev",b:p,id:d.lev,max:+d.max},c(u);else if(d.crank){p.setPointerCapture(u.pointerId);let y=p.getBoundingClientRect();s={k:"crank",b:p,id:d.crank,cx:y.left+y.width/2,cy:y.top+y.height/2,a:null,sum:0},l(u)}});let a=()=>{if(i){i.b.classList.remove("down");let u=i.b.querySelector(".ring");u.style.strokeDashoffset=264,i=null}},c=u=>{let p=s.b.querySelector(".slot").getBoundingClientRect(),d=(u.clientX-p.left)/p.width,y=Math.max(0,Math.min(s.max,Math.round(d*s.max)));y!==+(t.c[s.id]||0)&&r(s.id,y)},l=u=>{let p=Math.atan2(u.clientX-s.cx,-(u.clientY-s.cy));if(s.a!==null){let d=p-s.a;if(d>Math.PI&&(d-=6.283),d<-Math.PI&&(d+=6.283),s.sum+=d,s.b.rot=(s.b.rot||0)+d,s.b.querySelector(".arm").style.transform=`rotate(${s.b.rot}rad)`,Math.floor(Math.abs(s.sum)/6.283)>=1){s.sum=0,o(s.id);let g=s.b.querySelectorAll(".cdots i"),m=s.b.n=((s.b.n||0)+1)%3;g.forEach((f,_)=>f.classList.toggle("on",_<m))}else e("crank",s.id)}s.a=p};n.addEventListener("pointermove",u=>{s&&(s.k==="lev"?c(u):l(u))});let h=()=>{s=null,a()};n.addEventListener("pointerup",h),n.addEventListener("pointercancel",h),n.addEventListener("pointerleave",u=>{i&&u.target===n&&a()})}var ht=n=>document.querySelector(n),QS=n=>[...document.querySelectorAll(n)],t2=n=>Array.from({length:n},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),Ti=n=>n[Math.random()*n.length|0],Xa=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n},nr=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),sr=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},ce=sessionStorage.getItem("cc-pid");ce||(ce=t2(10),sessionStorage.setItem("cc-pid",ce));var xo=()=>(sr("lf-nick")||"Penguin").slice(0,12),Ms=(n,t,e)=>n.some(i=>i[0]===t)?t:e,qa=(()=>{let n={};try{n=Rf(JSON.parse(sr("lf-fit")))||{}}catch{}return{h:Ms(Tf,n.h,"none"),p:Ms(Ef,n.p,"solid"),x:Ms(Cf,n.x,"none"),e:Ms(Af,n.e,"none")}})(),Ei=[{n:"Director",b:"Command Igloo",c:"#f2b61f",st:["Throne","Signal Deck","Launch Pad"],k:["knob","compass","hold","button","lever","toggle"],w:["Vision Beam","Board Bell","Pivot Lever","Crown Polish","Mission Gong","Speech Mic","Flag Hoist","Investor Wave","Throne Warmer","Synergy Scepter","Season Drum","Founder Flag","Launch Key","Royal Fan"]},{n:"Engineer",b:"Generator Shed",c:"#e8413c",st:["Boiler","Fuse Box","Pipe Works"],k:["lever","toggle","crank","knob","button","thermo"],w:["Fish Cannon","Snow Compiler","Krill Throttle","Bug Net","Deploy Sled","Frost Firewall","Beak Bot","Debug Flipper","Robo Waddle","Cache Freezer","Boiler Valve","Turbine Brake","Fuse Twelve","Pipe Wrench"]},{n:"Comms",b:"Radio Mast",c:"#2f7df0",st:["Radio Desk","Dish Roof","Telegraph"],k:["tuner","compass","morse","toggle","knob","button"],w:["Radio Dial","Satellite Dish","Hype Horn","Morse Key","Billboard Glow","Viral Waddle","Snowstagram Filter","Slogan Mixer","Ad Blimp","Meme Machine","Jingle Organ","Static Scrubber","Signal Booster","Echo Chamber"]},{n:"Fish Keeper",b:"Fish Depot",c:"#1fb574",st:["Weigh Station","Loading Dock","Vault"],k:["scale","crates","knob","lever","button","toggle"],w:["Fish Vault","Krill Futures","Herring Hedge","Burn Valve","Cod Coupons","Tax Glacier","Runway Ruler","Salmon Shares","Coin Flipper","Audit Lamp","Budget Blender","Profit Pump","Fish Scale","Crate Crane"]},{n:"People & Ops",b:"Bunkhouse",c:"#f27a2c",st:["Bunk Room","Mess Hall","Heater Room"],k:["thermo","toggle","knob","button","crates","lever"],w:["Huddle Heater","Nap Schedule","Snack Chute","Hiring Slide","Morale Mittens","Igloo Wi-Fi","Fish Pizza Oven","Waddle Desk","Culture Kazoo","Molting Leave","Badge Printer","Cocoa Glacier","Bunk Bell","Sock Dryer"]},{n:"Scientist",b:"Lab Dome",c:"#b25be8",st:["Microscope","Core Drill","Sample Lab"],k:["lever","crank","toggle","tuner","hold","knob"],w:["Microscope Focus","Ice Core Drill","Sample Mixer","Krill Counter","Aurora Lamp","Balloon Winch","Petri Fridge","Plankton Zoom","Gizmo Lever","Data Igloo","Spectro Dial","Lab Goggles","Beaker Bubbler","Tide Gauge"]}],e2=["Launch the weather balloon","Send the supply signal","Fire up the aurora lamp","Ship the fish export","Survive the board meeting","Pitch the walrus investors","Restart the big generator","Beam the quarterly report"],wd=n=>"\u{1F41F}"+(n>=1e12?(n/1e12).toFixed(1)+"T":n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?Math.round(n/1e3)+"K":Math.round(n)),fo,Ke=(n,t=.09,e="square",i=.05)=>{try{fo||=new(window.AudioContext||window.webkitAudioContext);let s=fo.createOscillator(),r=fo.createGain();s.type=e,s.frequency.value=n,r.gain.value=i,r.gain.exponentialRampToValueAtTime(1e-4,fo.currentTime+t),s.connect(r).connect(fo.destination),s.start(),s.stop(fo.currentTime+t)}catch{}},vs=n=>{try{navigator.vibrate?.(n)}catch{}},Yg=new Proxy({},{get:(n,t)=>t==="beast"?()=>{Ke(90,.5,"sawtooth",.08)}:()=>{}}),Ki=null,Ne=!1,L=null,ex=0,Md=0,yn={c:{},t:{},h:0,l:0},Ai=()=>L&&L.host===ce;function bs(){ri.publish({pid:ce,nick:xo(),fit:qa,code:Ne?null:Ki,in:yn,g:Ai()&&!Ne?L:null})}var Td=()=>ri.peers().filter(n=>n.code===Ki),n2={c:{},t:{},h:0,l:0};function ji(n){return n===ce?yn:ri.peers().find(e=>e.pid===n)?.in||n2}var i2=()=>Date.now()+ex,Ed=n=>(L.P[n]||[]).flatMap(t=>t.c),s2=(n,t)=>Ed(n).find(e=>e.i===t);function nx(){L={host:ce,ph:"lobby",pl:[],q:0,run:10,prog:0,tgt:0,ok:0,miss:0,val:0,P:{},I:{},M:null,E:null,nev:0,nmis:0,lead:null,fx:{},now:Date.now()}}var kh=(n,t,e={})=>({id:n,n:String(t||"Penguin").slice(0,12),h:Ms(Tf,e.h,"none"),p:Ms(Ef,e.p,"solid"),x:Ms(Cf,e.x,"none"),e:Ms(Af,Rf(e).e,"none")});function r2(n){let t={};return L.pl.forEach((e,i)=>{let s=Ei[e.r],r=Ne?Xa(Object.keys(uo)).slice(0,6):Xa(s.k),o=Xa(Ne?Ei.flatMap(c=>c.w):s.w),a=Ne?Xa(Ei.flatMap(c=>c.st)).slice(0,3):s.st;t[e.id]=a.map((c,l)=>({n:c,c:[0,1].map(h=>{let u=r[l*2+h];return{i:`${n}${i}${l}${h}`,n:o[l*2+h],k:u,...u==="knob"?{o:Math.random()*6|0}:{}}})}))}),t}function Hh(n){let t=L.pl.length,e=Date.now();L.q=n,L.prog=0,L.ph="play",L.I={},L.E=null,L.M=null,L.fx={},L.tgt=Ne?8+n*3:6+t*5+n*3,L.lead=Ne?ce:L.pl[(n-1)%t].id,L.P=r2(n),L.nev=e+(n>=2?13e3+Math.random()*8e3:1e13),L.nmis=e+(Ne||t<2?1e13:9e3),L.pl.forEach((i,s)=>ir(i.id,e+3e3+s*700))}var o2=()=>Math.max(5e3,12500-L.q*900),a2=(n,t)=>+(ji(n).c[t.i]||0);function l2(){let n=new Set(Object.values(L.I).filter(Boolean).map(t=>t.c));return L.M?.reqs.forEach(t=>n.add(t.c)),n}function ix(n){let t=l2(),e=[];for(let i of L.pl)for(let s of Ed(i.id))!t.has(s.i)&&n(i.id,s)&&e.push([i.id,s]);return e}function sx(n,t){let e=a2(n,t),i=zh(t);if(i==="tap")return Math.random()*4|0;if(i==="tog")return e?0:1;let s;do s=Math.random()*Wg(t)|0;while(s===e);return s}function ir(n,t=Date.now()){if(L.M&&L.M.lead===n){L.I[n]=null;return}let e=ix(()=>!0);if(!e.length){L.I[n]=null;return}let i=e.filter(([l])=>l!==n),s=e.filter(([l])=>l===n),[r,o]=i.length&&(Math.random()<.8||!s.length)?Ti(i):Ti(s),a=sx(r,o),c=o2();L.I[n]={c:o.i,o:r,v:a,b:+(ji(r).t[o.i]||0),n:Hg(o),x:yd(o,a),s:t,e:t+c,d:c}}var Zg=(n,t,e,i,s)=>{let r=s2(n,t);if(!r)return!1;let o=ji(n);return zh(r)==="tap"?+(o.t[t]||0)-i>=s:+(o.c[t]||0)===e};function c2(n){L.pl=L.pl.filter(t=>t.id!==n),delete L.P[n],delete L.I[n];for(let t in L.I)L.I[t]&&L.I[t].o===n&&ir(t);L.M&&(L.M.lead===n||L.M.reqs.some(t=>t.o===n))&&(L.M=null),L.lead===n&&L.pl.length&&(L.lead=L.pl[0].id),L.pl.length||(L.ph="over")}function h2(n){let t=L.lead,e=L.pl.length,i=ix((o,a)=>(o!==t||e<2)&&zh(a)!=="tap"),s=[];for(let[o,a]of Xa(i)){if(s.length>=(e>3?3:2))break;if(s.some(l=>l.o===o)&&i.some(([l])=>!s.some(h=>h.o===l)))continue;let c=sx(o,a);s.push({c:a.i,o,v:c,x:yd(a,c),r:L.pl.findIndex(l=>l.id===o),d:0})}if(s.length<2){L.nmis=n+5e3;return}let r=Math.max(16e3,26e3-L.q*900);L.M={lead:t,m:Ti(e2),reqs:s,s:n,e:n+r,d:r},L.I[t]=null,L.nmis=n+1e13}function u2(){let n=Date.now(),t=L.pl.map(r=>r.id),e=["seal","blizzard","crack","skua"];L.q>=3&&t.length>1&&e.push("orca","orca");let i=Ti(e),s=Ti(t);if(i==="orca"||i==="seal"){let r=i==="orca"?6500:7e3;L.E={k:i,e:n+r,t:s,b:Object.fromEntries(t.map(o=>[o,i==="orca"?ji(o).h:ji(o).l]))};for(let o in L.I)L.I[o]&&(L.I[o].e+=r);L.M&&(L.M.e+=r)}else if(i==="skua"){let r=Ti(Ed(s));L.E={k:i,e:n+12e3,t:s,c:r?.i}}else L.E={k:i,e:n+(i==="blizzard"?14e3:11e3),t:s};L.nev=n+17e3+Math.random()*12e3-Math.min(6e3,L.q*700)}function f2(){if(!Ai())return;let n=Date.now(),t=!1;if(L.ph==="lobby"){let e=[kh(ce,xo(),qa),...Td().filter(i=>!i.g&&ri.age(i.pid)<15e3).map(i=>kh(i.pid,i.nick,i.fit))].slice(0,6);JSON.stringify(e)!==JSON.stringify(L.pl)&&(L.pl=e,t=!0)}else if(L.ph==="play"){if(!Ne)for(let i of[...L.pl])i.id!==ce&&ri.age(i.id)>2e4&&(c2(i.id),t=!0);let e=i=>25e4*L.q*L.q*(1+L.pl.length/3)*i;for(let i of L.pl){let s=L.I[i.id];if(!s){L.M&&L.M.lead===i.id||(ir(i.id),t=!0);continue}n<s.s||(Zg(s.o,s.c,s.v,s.b,s.n)?(L.prog++,L.ok++,L.val+=e(1),L.fx[i.id]={k:"ok",t:n,o:s.o},ir(i.id),t=!0):n>s.e&&(L.run--,L.miss++,L.fx[i.id]={k:"miss",t:n,o:s.o},ir(i.id),t=!0))}if(L.M){let i=L.M,s=!0;for(let r of i.reqs){let o=Zg(r.o,r.c,r.v)?1:0;o!==r.d&&(r.d=o,t=!0),o||(s=!1)}s?(L.prog+=3,L.ok++,L.val+=e(4),L.fx._={k:"mission",t:n,m:i.m},L.M=null,ir(i.lead,n+800),L.nmis=n+15e3+Math.random()*9e3,t=!0):n>i.e&&(L.run-=2,L.miss++,L.fx._={k:"missionmiss",t:n,m:i.m},L.M=null,ir(i.lead,n+800),L.nmis=n+15e3+Math.random()*9e3,t=!0)}else n>L.nmis&&(h2(n),t=!0);if(L.E){let i=L.E;if(i.k==="orca"||i.k==="seal"){let s=i.k==="orca"?1:5;L.pl.every(o=>(i.k==="orca"?ji(o.id).h:ji(o.id).l)-(i.b[o.id]??0)>=s)?(L.E=null,L.prog++,L.fx._={k:i.k+"ok",t:n,p:i.t},t=!0):n>i.e&&(L.run-=i.k==="orca"?2:1,L.E=null,L.fx._={k:i.k+"miss",t:n,p:i.t},t=!0)}else n>i.e&&(L.E=null,t=!0)}else n>L.nev&&(u2(),t=!0);L.run<=0?(L.run=0,L.ph="over",t=!0):L.prog>=L.tgt&&(L.ph="q",L.qe=n+5500,L.run=Math.min(10,L.run+2),L.val*=1.25,L.M=null,L.E=null,t=!0)}else L.ph==="q"&&n>L.qe&&(Hh(L.q+1),t=!0);(t||n-L.now>1e3)&&(L.now=n,Ne||bs(),rr())}setInterval(f2,90);ri.onChange(()=>{if(!Ki||Ai()||Ne)return;let n=Td().find(t=>t.g&&t.g.host===t.pid);n&&n.g.now!==Md&&(Md=n.g.now,ex=n.g.now-Date.now(),L=n.g,rr())});var Tn={fx:{},run:10,q:0,ph:"",E:""},Gh=!1;function rr(){if(!L)return;for(let i of L.pl){let s=L.fx?.[i.id],r=Tn.fx[i.id];s&&(!r||r.t!==s.t)&&$g(i.id,s)}let n=L.fx?._,t=Tn.fx._;n&&(!t||t.t!==n.t)&&$g(null,n),Tn.fx=JSON.parse(JSON.stringify(L.fx||{})),L.ph!==Tn.ph&&p2(Tn.ph,L.ph),(L.run!==Tn.run||L.q!==Tn.q)&&(Ha(L.ph==="lobby"?10:L.run,Math.max(1,L.q)),L.run<Tn.run&&L.ph!=="lobby"&&(Ke(110,.4,"sawtooth",.07),vs(150)),Tn.run=L.run,Tn.q=L.q);let e=L.E?L.E.k+L.E.e:"";e!==Tn.E&&(d2(L.E),Tn.E=e),Wh()}var mo=n=>L?L.pl.findIndex(t=>t.id===n):-1;function $g(n,t){let e=mo(n),i=mo(t.o);if(t.k==="ok")i>=0&&md(i,!0),En[e]&&En[e].emote(Ti([0,3,5])),i>=0&&En[i]&&i!==e&&En[i].emote(Ti([0,2,4])),n===ce&&(Ke(880,.08),setTimeout(()=>Ke(1320,.1),70),jg("ok"));else if(t.k==="miss")i>=0&&md(i,!1),En[e]&&En[e].emote(1),n===ce&&(Ke(160,.25,"sawtooth"),vs(120),jg("miss"));else if(t.k==="mission"){gd(),Bg(),Nm(0,0,90),En.forEach(s=>s?.emote(Ti([0,3,5]))),wi(`Mission done: ${t.m}!`),ax(3500);for(let s=0;s<4;s++)setTimeout(()=>Ke(523+s*131,.15,"triangle",.07),s*110)}else t.k==="missionmiss"?(wi(`Mission failed: ${t.m}. The ice cracked`),En.forEach(s=>s?.emote(1)),vs(250)):t.k==="orcaok"?(Uh("miss"),wi("Huddle held! The orca missed"),Ke(660,.1),setTimeout(()=>Ke(990,.15),90)):t.k==="orcamiss"?(Uh("miss"),Yi("CRUNCH!",0,3,0,2.6),wi("The orca took a bite of the ice!"),vs(300)):t.k==="sealok"?(Da(),wi("The seal slid away"),Ke(700,.1)):t.k==="sealmiss"&&(Da(),wi("The seal broke the ice"),vs(200))}function d2(n){if(Hf(n&&n.k==="blizzard"?2:0),!n){Da(),Cd(),ht("#panelWrap").classList.remove("flip");return}let t=mo(n.t),e=En[t];if(n.k==="orca"&&e&&(fd(0,e,Yg),ax(2600,t)),n.k==="skua"&&e&&(fd(2,e,Yg),setTimeout(()=>{L?.E?.k==="skua"&&Uh("miss")},2200)),n.k==="seal"&&e){let i=er(t),s=1.4;Bm([Math.cos(i)*s,Math.sin(i)*s,0]),Om()}n.k==="crack"&&(vt.shake=.35),n.t===ce&&(n.k==="blizzard"&&b2(),n.k==="crack"&&(ht("#panelWrap").classList.add("flip"),wi("Ice crack! Your console flipped. Turn your phone around")),n.k==="skua"&&wi("A skua stole one of your labels!"))}function p2(n,t){if(Tn.ph=t,t==="q"){for(let e=0;e<3;e++)setTimeout(()=>Ke([523,659,784][e],.15),e*120);gd(),L.q>=3&&!Gh&&!Ne&&(Gh=!0,sr("lf-wins",String((+sr("lf-wins")||0)+1)),wi("+1 Pen Island win toward new outfits"))}if(t==="over"){Ke(110,.6,"triangle",.08);let e=Math.max(0,L.q-1);sr("cc-best",Math.max(e,+sr("cc-best")||0))}t==="play"&&(Xn=0,go="")}var En=[],Wa=[];function rx(){let n=L?L.pl:[{id:ce,n:xo(),...qa}];for(let t=0;t<6;t++){let e=n[t],i=En[t];if(e&&(!i||i.who!==e.id+e.h+e.p+e.x+e.e)){i?.dispose();let s=new Ch(t,{h:e.h,p:e.p,x:e.x,e:e.e});s.who=e.id+e.h+e.p+e.x+e.e;let[r,o]=pd(t,Ug);s.x=r,s.z=o,s.yaw=s.face=Math.atan2(r,o),En[t]=s,Wa[t]||=Pm(),Wa[t].visible=!0,Wa[t].position.set(r,.008,o)}else!e&&i&&(i.dispose(),En[t]=null,Wa[t]&&(Wa[t].visible=!1))}Fg(n.length)}var Vh=new P(0,9,16),Jg=new P(0,.6,0),po=new P,ox=0,vd=-1;function ax(n,t=-1){ox=performance.now()+n,vd=t}function m2(n,t){let e=mo(ce),i=L&&L.ph==="play"&&e>=0,s=performance.now()<ox,r,o,a=46;if(i&&!s){let u=er(e),p=[Math.cos(u),Math.sin(u)];r=[p[0]*11.8+p[1]*2,6.6,p[1]*11.8-p[0]*2],o=[p[0]*2.9,.75,p[1]*2.9],a=46}else if(s&&vd>=0){let u=er(vd),p=[Math.cos(u),Math.sin(u)];r=[p[0]*9+p[1]*3,5.5,p[1]*9-p[0]*3],o=[p[0]*4,.6,p[1]*4]}else{let u=n*.06+1.1;r=[Math.cos(u)*15.5,9.5,Math.sin(u)*15.5],o=[0,.4,0],a=L?.ph==="play"?48:44}let c=1-Math.exp(-t*2.2);Vh.lerp(po.set(...r),c),Jg.lerp(po.set(...o),c),vt.track={p:Vh.toArray(),l:Jg.toArray(),w:1,fov:a};let l=ht("#sheet"),h=l&&!l.hidden?l.offsetHeight:0;vt.pad={t:0,b:h*.92,r:0}}function g2(){let n=L?L.pl:[],t="";n.forEach((i,s)=>{let r=En[s];if(!r||(po.set(r.x,1.78+le.position.y,r.z).project(Xe),po.z>1))return;let o=(po.x*.5+.5)*innerWidth,a=(-po.y*.5+.5)*innerHeight,c=L&&L.ph!=="lobby"&&L.lead===i.id;t+=`<div class="tag${i.id===ce?" me":""}${c?" lead":""}" style="--c:${Ei[s].c};transform:translate(${o.toFixed(0)}px,${a.toFixed(0)}px) translate(-50%,-100%)">${c?"<em>Chief</em>":""}${nr(i.n)}<small>${Ei[s].n}</small></div>`});let e=ht("#tags");e.innerHTML!==t&&(e.innerHTML=t)}function _s(n){QS(".pane").forEach(t=>t.hidden=t.id!==n),ht("#sheet").hidden=!n,ht("#title").hidden=n!=="home",ht("#hud").hidden=!(L&&(L.ph==="play"||L.ph==="q"))}var go="",Xn=0;function Wh(){if(!L)return;let n=L.ph;if(n==="lobby")_s("lobby"),bd();else if(n==="play"){if(mo(ce)<0){_s("lobby"),bd(),ht("#lobT").textContent="This crew is already playing. Wait for the next round.";return}_s("play"),y2()}else n==="q"?(_s("qscr"),_2()):n==="over"&&(_s("over"),M2());x2(),v2()}function x2(){if(!L||L.ph==="lobby")return;let n=L.pl.find(t=>t.id===L.lead);ht("#sL").textContent=`Season ${L.q}`,ht("#cL").textContent=n?`Chief: ${n.id===ce?"you":n.n}`:"",ht("#vL").textContent=wd(L.val),ht("#iceB i").style.width=L.run*10+"%",ht("#iceB").classList.toggle("low",L.run<=3),ht("#prgB i").style.width=Math.min(100,L.prog/Math.max(1,L.tgt)*100)+"%",ht("#pL").textContent=`${L.prog}/${L.tgt}`}function bd(){ht("#cCode").textContent=Ki?Ki.slice(3):"",ht("#crewL").innerHTML=L.pl.map((t,e)=>`<div class="mate" style="--c:${Ei[e].c}"><b>${nr(t.n)}${t.id===ce?" (you)":""}</b><small>${Ei[e].n} \xB7 ${Ei[e].b}</small></div>`).join("");let n=L.pl.length;ht("#bStart").hidden=!Ai(),ht("#bStart").disabled=n<2,ht("#lobT").textContent=Ai()?n<2?"Need at least 2 penguins. Up to 6 can play.":`${n} penguins ready. Same room, sound on!`:"Waiting for the host to start\u2026",ht("#netL").textContent=ri.connected()?"Live":"Connecting\u2026"}function y2(){let n=L.P[ce]||[],t=mo(ce),e=Ne?{n:"Solo founder",b:"Every station",c:"#f2b61f"}:Ei[t];document.documentElement.style.setProperty("--rc",e.c),ht("#roleL").innerHTML=`${nr(e.n)} <small>${nr(e.b)}</small>`;let i=n.map(o=>o.c.map(a=>a.i).join()).join("|")+Xn;i!==go&&(go=i,ht("#tabs").innerHTML=n.map((o,a)=>`<button class="${a===Xn?"on":""}" data-tab="${a}">${nr(o.n)}</button>`).join(""),ht("#panel").innerHTML=n[Xn]?Xg(n[Xn]):""),n[Xn]&&_d(ht("#panel"),n[Xn],yn,L.E&&L.E.k==="skua"&&L.E.t===ce?L.E.c:null);let s=L.M,r=s&&s.lead===ce;ht("#mis").hidden=!r,ht("#ord").hidden=!!r,ht("#heads").hidden=!(s&&!r),r&&(ht("#misT").textContent=s.m,ht("#misL").innerHTML=s.reqs.map(o=>`<li class="${o.d?"done":""}" style="--c:${Ei[o.r]?.c||"#fff"}"><b>${nr(L.pl[o.r]?.n||"")}</b> ${nr(o.x)}</li>`).join(""))}function _2(){let n=L.pl[L.q%Math.max(1,L.pl.length)];ht("#qT").textContent=`Season ${L.q} done!`,ht("#qP").textContent=`The ice grew back a little. ${Ne?"":`Next Station Chief: ${n?.id===ce?"you":n?.n||""}.`}`,ht("#qS").innerHTML=`<div><small>Valuation</small><b>${wd(L.val)}</b></div><div><small>Ice sheet</small><b>${L.run}/10</b></div><div><small>Orders done</small><b>${L.ok}</b></div><div><small>Missed</small><b>${L.miss}</b></div>`}function M2(){let n=Math.max(0,L.q-1),t=Math.max(n,+sr("cc-best")||0);ht("#oT").textContent=L.pl.length?"The station sank":"The crew left",ht("#oP").textContent=n?`Your crew ran Floe Station for ${n} season${n>1?"s":""}.`:"The station sank in its first season. Shout louder!",ht("#oS").innerHTML=`<div><small>Valuation</small><b>${wd(L.val)}</b></div><div><small>Seasons</small><b>${n}</b></div><div><small>Orders done</small><b>${L.ok}</b></div><div><small>Best ever</small><b>${t}</b></div>`,ht("#bAgain").hidden=!Ai()}var Kg;function jg(n){let t=ht("#ord");t.classList.remove("ok","miss"),t.offsetWidth,t.classList.add(n),clearTimeout(Kg),Kg=setTimeout(()=>t.classList.remove(n),400)}var Qg;function wi(n){let t=ht("#toast");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout(Qg),Qg=setTimeout(()=>t.classList.remove("on"),2600)}var lx=(n,t)=>{if(n==="set")Ke(320+Math.random()*300,.04);else if(n==="tap")Ke(440,.06),vs(12);else if(n==="hold")Ke(260,.05,"triangle");else if(n==="crank"){Math.random()<.25&&Ke(180+Math.random()*60,.02);return}Ne||bs(),L?.P[ce]?.[Xn]&&_d(ht("#panel"),L.P[ce][Xn],yn,null)};qg(ht("#panel"),yn,lx);ht("#tabs").addEventListener("pointerdown",n=>{let t=n.target.closest("[data-tab]");t&&(Xn=+t.dataset.tab,Ke(600,.03,"triangle"),Wh())});{let n=null,t=ht("#panel");t.addEventListener("touchstart",e=>{n=e.target.closest("[data-lev],[data-crank],[data-hold]")?null:e.touches[0].clientX},{passive:!0}),t.addEventListener("touchend",e=>{if(n===null||!L?.P[ce])return;let i=e.changedTouches[0].clientX-n;if(Math.abs(i)>70){let s=L.P[ce].length;Xn=(Xn+(i<0?1:s-1))%s,Ke(600,.03,"triangle"),Wh()}n=null})}var Ad=!1,Sd=0;function v2(){let n=L&&L.ph==="play"?L.E:null;if(ht("#orca").hidden=!(n&&n.k==="orca"),n&&n.k==="orca"){let e=ji(ce).h-(n.b[ce]??0)>=1,i=L.pl.filter(s=>ji(s.id).h-(n.b[s.id]??0)<1).length;ht("#hud2").classList.toggle("done",e),ht("#hud2").textContent=e?"HUDDLED":"HUDDLE",ht("#orcaN").textContent=Ai()||Ne?`${i} still to huddle`:"Everyone has to tap!"}let t=!!n&&n.k==="seal";t&&ht("#seal").hidden&&(ht("#seal").hidden=!1,cx()),t||(ht("#seal").hidden=!0),document.body.classList.toggle("quake",t)}function cx(){let n=ht("#sealB");n.style.left=20+Math.random()*(innerWidth-150)+"px",n.style.top=innerHeight*.45+Math.random()*(innerHeight*.4)+"px"}ht("#sealB").addEventListener("pointerdown",n=>{n.preventDefault(),yn.l++,Ke(200+yn.l%5*60,.06),vs(15),cx(),Ne||bs()});ht("#hud2").addEventListener("pointerdown",n=>{n.preventDefault(),yn.h++,Ke(700,.1),vs(30),Ne||bs(),Wh()});function b2(){Ad=!0,Sd=0;let n=ht("#frost"),t=Math.min(2,devicePixelRatio||1);n.width=innerWidth*t,n.height=innerHeight*t;let e=n.getContext("2d");e.scale(t,t),e.fillStyle="rgba(240,248,252,.96)",e.fillRect(0,0,innerWidth,innerHeight);for(let i=0;i<260;i++)e.fillStyle=`rgba(255,255,255,${Math.random()*.9})`,e.beginPath(),e.arc(Math.random()*innerWidth,Math.random()*innerHeight,2+Math.random()*9,0,7),e.fill();n.hidden=!1,ht("#frostT").hidden=!1}function Cd(){Ad=!1,ht("#frost").hidden=!0,ht("#frostT").hidden=!0}{let n=ht("#frost"),t,e,i=s=>{if(!Ad)return;let r=n.getContext("2d");r.globalCompositeOperation="destination-out",r.lineWidth=70,r.lineCap="round",r.beginPath(),r.moveTo(t??s.clientX,e??s.clientY),r.lineTo(s.clientX,s.clientY),r.stroke(),r.globalCompositeOperation="source-over",Sd+=Math.hypot(s.clientX-(t??s.clientX),s.clientY-(e??s.clientY)),t=s.clientX,e=s.clientY,Sd>innerWidth*9&&Cd()};n.addEventListener("pointerdown",s=>{t=s.clientX,e=s.clientY,i(s)}),n.addEventListener("pointermove",s=>{(s.buttons||s.pointerType==="touch")&&i(s)}),n.addEventListener("pointerup",()=>{t=e=void 0})}var tx=performance.now()/1e3,hx=/[?&]still\b/.test(location.search);function ux(){requestAnimationFrame(ux);let n=performance.now()/1e3,t=Math.min(.1,n-tx);tx=n,rx(),En.forEach((e,i)=>{e&&(e.look=[Vh.x,Vh.z],e.pose(n,t))}),hx||(Og(n,t),Pg(n,t),m2(n,t),Sh(n,t),g2()),S2()}function S2(){if(!L||L.ph!=="play")return;let n=i2();if(L.M&&L.M.lead===ce){let r=Math.max(0,(L.M.e-n)/L.M.d);ht("#misB i").style.width=r*100+"%";return}let t=L.I[ce],e=ht("#ordT");if(!t){e.textContent=L.M?"Listen to the Chief!":"Stand by\u2026",ht("#tm i").style.width="0",ht("#ordS").textContent="";return}if(n<t.s){e.textContent="Get ready\u2026",ht("#ordS").textContent="Read your orders out loud",ht("#tm i").style.width="100%";return}e.dataset.k!==t.c+t.s&&(e.dataset.k=t.c+t.s,e.textContent=t.x,Ke(520,.04,"triangle"));let i=t.o===ce?"This one is on your console!":Ne?"":"Shout it! Someone else has this control";ht("#ordS").textContent!==i&&(ht("#ordS").textContent=i);let s=Math.max(0,(t.e-n)/t.d);ht("#tm i").style.width=s*100+"%",ht("#tm i").classList.toggle("low",s<.3)}var w2="BCDFGHJKLMNPQRSTVWXZ",fx=()=>{for(let n of["c","t"])yn[n]={};yn.h=yn.l=0};function dx(n){Ki="cc-"+n,Ne=!1,L=null,Md=0,go="",Gh=!1,fx(),_s("lobby"),ht("#cCode").textContent=n,ht("#crewL").innerHTML="",ht("#lobT").textContent="Finding the crew\u2026",ht("#bStart").hidden=!0,bs()}ht("#bNew").onclick=()=>{let n=Array.from({length:4},()=>Ti([...w2])).join("");dx(n),nx(),L.pl=[kh(ce,xo(),qa)],bs(),rr()};ht("#bJoin").onclick=()=>{let n=ht("#inCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(n.length!==4){wi("Enter the 4-letter crew code");return}dx(n)};ht("#inCode").addEventListener("keydown",n=>{n.key==="Enter"&&ht("#bJoin").click()});ht("#bSolo").onclick=()=>{Ne=!0,Ki=null,go="",fx(),nx(),L.pl=[kh(ce,xo(),qa)],L.pl[0].r=0,L.run=10,Hh(1),rr()};ht("#bStart").onclick=()=>{!Ai()||L.pl.length<2||(L.pl.forEach((n,t)=>n.r=t),L.run=10,L.ok=L.miss=L.val=0,Hh(1),L.now=Date.now(),bs(),rr())};ht("#bAgain").onclick=()=>{if(Ai()){if(go="",Gh=!1,L.run=10,L.ok=L.miss=L.val=0,Ne){Hh(1),rr();return}L.ph="lobby",L.q=0,L.now=Date.now(),bs(),rr()}};var Rd=()=>{Ki=null,Ne=!1,L=null,Cd(),Hf(0),Da(),Tn={fx:{},run:10,q:0,ph:"",E:""},Ha(10,1),ri.publish({pid:ce,code:null,g:null,in:null}),_s("home")};ht("#bLeave").onclick=Rd;ht("#bHome").onclick=Rd;ht("#bQuit").onclick=()=>{let n=ht("#bQuit");if(n.dataset.sure){delete n.dataset.sure,n.textContent="Quit",Rd();return}n.dataset.sure=1,n.textContent="Tap again",setTimeout(()=>{delete n.dataset.sure,n.textContent="Quit"},2500)};ht("#bBack").onclick=()=>{location.href="./"};setInterval(()=>{if(ht("#netS").textContent=ri.connected()?`Playing as ${xo()}`:"Connecting to the colony\u2026",Ki&&!Ne&&L&&!Ai()){let n=Td().find(t=>t.g&&t.g.host===t.pid);(!n||ri.age(n.pid)>15e3)&&(ht("#lobT").textContent="Lost the host. Waiting for them to come back\u2026")}L&&L.ph==="lobby"&&bd()},1e3);window.__cc={get g(){return L},pid:ce,me:yn,act:(n,t,e)=>{e?yn.t[n]=(yn.t[n]||0)+e:yn.c[n]=t,lx("set",n)}};(async()=>{let n=ht("#load i"),t=0;wa.forEach(e=>e.then(()=>{n.style.width=10+50*++t/wa.length+"%"},()=>{})),Xm("auto"),Ng(),Ha(10,1),rx(),ud(),await Promise.all(wa).catch(()=>{}),await zg(),Ha(10,1),hx||await Ym([...Mg()],e=>{n.style.width=60+40*e+"%"}).catch(()=>{}),requestAnimationFrame(ux),ht("#load").classList.add("out"),setTimeout(()=>ht("#load").hidden=!0,500),_s("home")})();export{Ei as ROLES};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

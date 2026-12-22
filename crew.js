var Tp=0,Uu=1,Ep=2;var da=1,Ap=2,ci=3,Ri=0,un=1,Ae=2,Ui=0,_s=1,Nu=2,Fu=3,Bu=4,Cp=5,ts=100,Rp=101,Ip=102,Pp=103,Lp=104,Dp=200,Up=201,Np=202,Fp=203,Sl=204,wl=205,Bp=206,Op=207,zp=208,kp=209,Vp=210,Gp=211,Hp=212,Wp=213,Xp=214,ec=0,nc=1,ic=2,ys=3,sc=4,rc=5,oc=6,ac=7,Ou=0,qp=1,Yp=2,Ni=0,$p=1,Zp=2,Jp=3,lc=4,Kp=5,jp=6,Qp=7,vu="attached",tm="detached",zu=300,Ts=301,Es=302,Rr=303,cc=304,pa=306,es=1e3,Qi=1001,Tl=1002,xn=1003,em=1004;var ma=1005;var ln=1006,hc=1007;var hi=1008;var Qn=1009,ku=1010,Vu=1011,Ir=1012,uc=1013,as=1014,Fn=1015,Pr=1016,fc=1017,dc=1018,Lr=1020,Gu=35902,Hu=35899,Wu=1021,Xu=1022,Cn=1023,mr=1026,Dr=1027,pc=1028,mc=1029,qu=1030,gc=1031;var xc=1033,ga=33776,xa=33777,_a=33778,ya=33779,_c=35840,yc=35841,vc=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Ic=37813,Pc=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Bc=37820,Oc=37821,zc=36492,kc=36494,Vc=36495,Gc=36283,Hc=36284,Wc=36285,Xc=36286;var Io=2300,El=2301,bl=2302,Mu=2400,bu=2401,Su=2402;var nm=3200,im=3201;var Yu=0,sm=1,Fi="",Oe="srgb",vs="srgb-linear",Po="linear",xe="srgb";var xs=7680;var wu=519,rm=512,om=513,am=514,$u=515,lm=516,cm=517,hm=518,um=519,Al=35044,Zu=35048;var Ju="300 es",Yn=2e3,Lo=2001;var Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,Eo=Math.PI/180,gr=180/Math.PI;function $n(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function Ku(n,t){return(n%t+t)%t}function ux(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function fx(n,t,e){return n!==t?(e-n)/(t-n):0}function Ao(n,t,e){return(1-e)*n+e*t}function dx(n,t,e,i){return Ao(n,t,1-Math.exp(-e*i))}function px(n,t=1){return t-Math.abs(Ku(n,t*2)-t)}function mx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function gx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function xx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function _x(n,t){return n+Math.random()*(t-n)}function yx(n){return n*(.5-Math.random())}function vx(n){n!==void 0&&(zd=n);let t=zd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mx(n){return n*Eo}function bx(n){return n*gr}function Sx(n){return(n&n-1)===0&&n!==0}function wx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ex(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ur={DEG2RAD:Eo,RAD2DEG:gr,generateUUID:$n,clamp:Qt,euclideanModulo:Ku,mapLinear:ux,inverseLerp:fx,lerp:Ao,damp:dx,pingpong:px,smoothstep:mx,smootherstep:gx,randInt:xx,randFloat:_x,randFloatSpread:yx,seededRandom:vx,degToRad:Mx,radToDeg:bx,isPowerOfTwo:Sx,ceilPowerOfTwo:wx,floorPowerOfTwo:Tx,setQuaternionFromProperEuler:Ex,normalize:ge,denormalize:qn},K=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,p*_);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let y=a*_;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new L,kd=new Pi,Yt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],v=s[4],y=s[7],E=s[2],w=s[5],I=s[8];return r[0]=o*x+a*_+l*E,r[3]=o*m+a*v+l*w,r[6]=o*p+a*y+l*I,r[1]=c*x+h*_+u*E,r[4]=c*m+h*v+u*w,r[7]=c*p+h*y+u*I,r[2]=d*x+f*_+g*E,r[5]=d*m+f*v+g*w,r[8]=d*p+f*y+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qh.makeScale(t,e)),this}rotate(t){return this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qh=new Yt;function ju(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fm(){let n=Do("canvas");return n.style.display="block",n}var Vd={};function xr(n){n in Vd||(Vd[n]=!0,console.warn(n))}function dm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Gd=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ax(){let n={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vs]:{primaries:t,whitePoint:i,transfer:Po,toXYZ:Gd,fromXYZ:Hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:Gd,fromXYZ:Hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),n}var he=Ax();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,Cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ks===void 0&&(Ks=Do("canvas")),Ks.width=t.width,Ks.height=t.height;let s=Ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cx=0,_r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yh(s[o].image)):r.push(Yh(s[o]))}else r=Yh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Yh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rx=0,$h=new L,Xe=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=ln,o=hi,a=Cn,l=Qn,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=$n(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=zu;Xe.DEFAULT_ANISOTROPY=1;var ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,E=(p+1)/2,w=(h+d)/4,I=(u+x)/4,R=(g+m)/4;return v>y&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=I/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=R/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=I/r,s=R/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Ii{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Xe(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Uo=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Ya.subVectors(this.max,mo),js.subVectors(t.a,mo),Qs.subVectors(t.b,mo),tr.subVectors(t.c,mo),Yi.subVectors(Qs,js),$i.subVectors(tr,Qs),ds.subVectors(js,tr);let e=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-ds.z,ds.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,ds.z,0,-ds.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-ds.y,ds.x,0];return!Zh(e,js,Qs,tr,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Zh(e,js,Qs,tr,Ya))?!1:($a.crossVectors(Yi,$i),e=[$a.x,$a.y,$a.z],Zh(e,js,Qs,tr,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new L,new L,new L,new L,new L,new L,new L,new L],Hn=new L,qa=new Zn,js=new L,Qs=new L,tr=new L,Yi=new L,$i=new L,ds=new L,mo=new L,Ya=new L,$a=new L,ps=new L;function Zh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ix=new Zn,go=new L,Jh=new L,Un=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ix.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(Jh)),this.expandByPoint(go.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Si=new L,Kh=new L,Za=new L,Zi=new L,jh=new L,Ja=new L,Qh=new L,ns=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Kh.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=Zi.dot(this.direction),l=-Zi.dot(Za),c=Zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kh).addScaledVector(Za,d),f}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){jh.subVectors(e,t),Ja.subVectors(i,t),Qh.crossVectors(jh,Ja);let o=this.direction.dot(Qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);let l=a*this.direction.dot(Ja.crossVectors(Zi,Ja));if(l<0)return null;let c=a*this.direction.dot(jh.cross(Zi));if(c<0||l+c>o)return null;let h=-a*Zi.dot(Qh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Px,t,Lx)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ji.crossVectors(i,wn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ji.crossVectors(i,wn)),Ji.normalize(),Ka.crossVectors(wn,Ji),s[0]=Ji.x,s[4]=Ka.x,s[8]=wn.x,s[1]=Ji.y,s[5]=Ka.y,s[9]=wn.y,s[2]=Ji.z,s[6]=Ka.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],y=i[11],E=i[15],w=s[0],I=s[4],R=s[8],S=s[12],M=s[1],P=s[5],N=s[9],k=s[13],V=s[2],X=s[6],H=s[10],tt=s[14],O=s[3],ht=s[7],gt=s[11],_t=s[15];return r[0]=o*w+a*M+l*V+c*O,r[4]=o*I+a*P+l*X+c*ht,r[8]=o*R+a*N+l*H+c*gt,r[12]=o*S+a*k+l*tt+c*_t,r[1]=h*w+u*M+d*V+f*O,r[5]=h*I+u*P+d*X+f*ht,r[9]=h*R+u*N+d*H+f*gt,r[13]=h*S+u*k+d*tt+f*_t,r[2]=g*w+x*M+m*V+p*O,r[6]=g*I+x*P+m*X+p*ht,r[10]=g*R+x*N+m*H+p*gt,r[14]=g*S+x*k+m*tt+p*_t,r[3]=_*w+v*M+y*V+E*O,r[7]=_*I+v*P+y*X+E*ht,r[11]=_*R+v*N+y*H+E*gt,r[15]=_*S+v*k+y*tt+E*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,E=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,w=e*_+i*v+s*y+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return t[0]=_*I,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*I,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*I,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*I,t[4]=v*I,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*I,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*I,t[8]=y*I,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*I,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*I,t[12]=E*I,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*I,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=l*c,v=l*h,y=l*u,E=i.x,w=i.y,I=i.z;return s[0]=(1-(x+p))*E,s[1]=(f+y)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+v)*I,s[9]=(m-_)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let c=1/r,h=1/o,u=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Yn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},er=new L,Wn=new ie,Px=new L(0,0,0),Lx=new L(1,1,1),Ji=new L,Ka=new L,wn=new L,Wd=new ie,Xd=new Pi,Jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dx=0,qd=new L,nr=new Pi,wi=new ie,ja=new L,xo=new L,Ux=new L,Nx=new Pi,Yd=new L(1,0,0),$d=new L(0,1,0),Zd=new L(0,0,1),Jd={type:"added"},Fx={type:"removed"},ir={type:"childadded",child:null},tu={type:"childremoved",child:null},Fe=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Jn,i=new Pi,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Yt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Yd,t)}rotateY(t){return this.rotateOnAxis($d,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return qd.copy(t).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yd,t)}translateY(t){return this.translateOnAxis($d,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ja.copy(t):ja.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(xo,ja,this.up):wi.lookAt(ja,xo,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(wi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jd),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fx),tu.child=t,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jd),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,Ux),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Nx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new L(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new L,Ti=new L,eu=new L,Ei=new L,sr=new L,rr=new L,Kd=new L,nu=new L,iu=new L,su=new L,ru=new ye,ou=new ye,au=new ye,Ai=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),Ti.subVectors(i,e),eu.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(Ti),l=Xn.dot(eu),c=Ti.dot(Ti),h=Ti.dot(eu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(t,e),ou.fromBufferAttribute(t,i),au.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),Ti.subVectors(t,e),Xn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Xn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,i),rr.subVectors(r,i),nu.subVectors(t,i);let l=sr.dot(nu),c=rr.dot(nu);if(l<=0&&c<=0)return e.copy(i);iu.subVectors(t,s);let h=sr.dot(iu),u=rr.dot(iu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(sr,o);su.subVectors(t,r);let f=sr.dot(su),g=rr.dot(su);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(rr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Kd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Kd,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function lu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Ku(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lu(o,r,t+1/3),this.g=lu(o,r,t),this.b=lu(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=pm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return he.workingToColorSpace(nn.copy(this),t),Math.round(Qt(nn.r*255,0,255))*65536+Math.round(Qt(nn.g*255,0,255))*256+Math.round(Qt(nn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Oe){he.workingToColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Qa);let i=Ao(Ki.h,Qa.h,e),s=Ao(Ki.s,Qa.s,e),r=Ao(Ki.l,Qa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ft;ft.NAMES=pm;var Bx=0,Kn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=_s,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==wl&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ee=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new L,tl=new K,Ox=0,fe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ox++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Al,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}};var No=class extends fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fo=class extends fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},zx=0,Ln=new ie,cu=new Fe,or=new L,Tn=new Zn,_o=new Zn,Je=new L,ae=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?Fo:No)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Tn.min,_o.min),Tn.expandByPoint(Je),Je.addVectors(Tn.max,_o.max),Tn.expandByPoint(Je)):(Tn.expandByPoint(_o.min),Tn.expandByPoint(_o.max))}Tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),Je.add(or)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new L,l[R]=new L;let c=new L,h=new L,u=new L,d=new K,f=new K,g=new K,x=new L,m=new L;function p(R,S,M){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(x),a[S].add(x),a[M].add(x),l[R].add(m),l[S].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,S=_.length;R<S;++R){let M=_[R],P=M.start,N=M.count;for(let k=P,V=P+N;k<V;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new L,y=new L,E=new L,w=new L;function I(R){E.fromBufferAttribute(s,R),w.copy(E);let S=a[R];v.copy(S),v.sub(E.multiplyScalar(E.dot(S))).normalize(),y.crossVectors(w,S);let P=y.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,S=_.length;R<S;++R){let M=_[R],P=M.start,N=M.count;for(let k=P,V=P+N;k<V;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jd=new ie,ms=new ns,el=new Un,Qd=new L,nl=new L,il=new L,sl=new L,hu=new L,rl=new L,tp=new L,ol=new L,Kt=class extends Fe{constructor(t=new ae,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hu.fromBufferAttribute(u,t),o?rl.addScaledVector(hu,h):rl.addScaledVector(hu.sub(e),h))}e.add(rl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(el.containsPoint(ms.origin)===!1&&(ms.intersectSphere(el,Qd)===null||ms.origin.distanceToSquared(Qd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),ms.copy(t.ray).applyMatrix4(jd),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,E=v;y<E;y+=3){let w=a.getX(y),I=a.getX(y+1),R=a.getX(y+2);s=al(this,p,t,i,c,h,u,w,I,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=al(this,o,t,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,E=v;y<E;y+=3){let w=y,I=y+1,R=y+2;s=al(this,p,t,i,c,h,u,w,I,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;s=al(this,o,t,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function kx(n,t,e,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;ol.copy(a),ol.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ol);return c<e.near||c>e.far?null:{distance:c,point:ol.clone(),object:n}}function al(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,nl),n.getVertexPosition(l,il),n.getVertexPosition(c,sl);let h=kx(n,t,e,i,nl,il,sl,tp);if(h){let u=new L;Ai.getBarycoord(tp,nl,il,sl,u),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,l,c,u,new K)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,u,new K)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Ai.getNormal(nl,il,sl,d.normal),h.face=d,h.barycoord=u}return h}var cn=class n extends ae{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(x,m,p,_,v,y,E,w,I,R,S){let M=y/I,P=E/R,N=y/2,k=E/2,V=w/2,X=I+1,H=R+1,tt=0,O=0,ht=new L;for(let gt=0;gt<H;gt++){let _t=gt*P-k;for(let Dt=0;Dt<X;Dt++){let Zt=Dt*M-N;ht[x]=Zt*_,ht[m]=_t*v,ht[p]=V,c.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[p]=w>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Dt/I),u.push(1-gt/R),tt+=1}}for(let gt=0;gt<R;gt++)for(let _t=0;_t<I;_t++){let Dt=d+_t+X*gt,Zt=d+_t+X*(gt+1),me=d+(_t+1)+X*(gt+1),ce=d+(_t+1)+X*gt;l.push(Dt,Zt,ce),l.push(Zt,me,ce),O+=6}a.addGroup(f,O,S),f+=O,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function Vx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var mm={clone:As,merge:sn},Gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gx,this.fragmentShader=Hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Vx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Bo=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new L,ep=new K,np=new K,je=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,ep,np),e.subVectors(np,ep)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ar=-90,lr=1,Pl=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(ar,lr,t,e);s.layers=this.layers,this.add(s);let r=new je(ar,lr,t,e);r.layers=this.layers,this.add(r);let o=new je(ar,lr,t,e);o.layers=this.layers,this.add(o);let a=new je(ar,lr,t,e);a.layers=this.layers,this.add(a);let l=new je(ar,lr,t,e);l.layers=this.layers,this.add(l);let c=new je(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oo=class extends Xe{constructor(t=[],e=Ts,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ll=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ui});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=ln),new Pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},te=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var zo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ko=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new L,Mr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Li=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cr,yo=new L,hr=new L,ur=new L,fr=new K,vo=new K,gm=new ie,ll=new L,Mo=new L,cl=new L,ip=new K,uu=new K,sp=new K,is=class extends Fe{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vo(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new Mr(i,3,0,!1)),cr.setAttribute("uv",new Mr(i,2,3,!1))}this.geometry=cr,this.material=t,this.center=new K(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),gm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;hl(ll.set(-.5,-.5,0),ur,o,hr,s,r),hl(Mo.set(.5,-.5,0),ur,o,hr,s,r),hl(cl.set(.5,.5,0),ur,o,hr,s,r),ip.set(0,0),uu.set(1,0),sp.set(1,1);let a=t.ray.intersectTriangle(ll,Mo,cl,!1,yo);if(a===null&&(hl(Mo.set(-.5,.5,0),ur,o,hr,s,r),uu.set(0,1),a=t.ray.intersectTriangle(ll,cl,Mo,!1,yo),a===null))return;let l=t.ray.origin.distanceTo(yo);l<t.near||l>t.far||e.push({distance:l,point:yo.clone(),uv:Ai.getInterpolation(yo,ll,Mo,cl,ip,uu,sp,new K),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function hl(n,t,e,i,s,r){fr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(vo.x=r*fr.x-s*fr.y,vo.y=s*fr.x+r*fr.y):vo.copy(fr),n.copy(t),n.x+=vo.x,n.y+=vo.y,n.applyMatrix4(gm)}var rp=new L,op=new ye,ap=new ye,Xx=new L,lp=new ie,ul=new L,fu=new Un,cp=new ie,du=new ns,Go=class extends Kt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ul),this.boundingBox.expandByPoint(ul)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ul),this.boundingSphere.expandByPoint(ul)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(s),t.ray.intersectsSphere(fu)!==!1&&(cp.copy(s).invert(),du.copy(t.ray).applyMatrix4(cp),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,du)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;op.fromBufferAttribute(s.attributes.skinIndex,t),ap.fromBufferAttribute(s.attributes.skinWeight,t),rp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=ap.getComponent(r);if(o!==0){let a=op.getComponent(r);lp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Xx.copy(rp).applyMatrix4(lp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},br=class extends Fe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ms=class extends Xe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=xn,h=xn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hp=new ie,qx=new ie,Ho=class n{constructor(t=[],e=[]){this.uuid=$n(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ie;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:qx;hp.multiplyMatrices(a,e[r]),hp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ms(e,t,t,Cn,Fn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new br),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Sr=class extends fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new ie,up=new ie,fl=[],fp=new Zn,Yx=new ie,bo=new Kt,So=new Un,ss=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),fp.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(fp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),So.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),up.multiplyMatrices(i,dr),bo.matrixWorld=up,bo.raycast(t,fl);for(let o=0,a=fl.length;o<a;o++){let l=fl[o];l.instanceId=r,l.object=this,e.push(l)}fl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,pc,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pu=new L,$x=new L,Zx=new Yt,Dn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pu.subVectors(i,e).cross($x.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zx.getNormalMatrix(t),s=this.coplanarPoint(pu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Un,Jx=new K(.5,.5),dl=new L,wr=class{constructor(t=new Dn,e=new Dn,i=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],v=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,p-g,E-_).normalize(),s[1].setComponents(c+o,f+h,p+g,E+_).normalize(),s[2].setComponents(c+a,f+u,p+x,E+v).normalize(),s[3].setComponents(c-a,f-u,p-x,E-v).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,E-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,E-y).normalize(),e===Yn)s[5].setComponents(c+l,f+d,p+m,E+y).normalize();else if(e===Lo)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Jx.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(dl.x=s.normal.x>0?t.max.x:t.min.x,dl.y=s.normal.y>0?t.max.y:t.min.y,dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tr=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new L,Ul=new L,dp=new ie,wo=new ns,pl=new Un,mu=new L,pp=new L,Wo=class extends Fe{constructor(t=new ae,e=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Ul.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Dl.distanceTo(Ul);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;dp.copy(s).invert(),wo.copy(t.ray).applyMatrix4(dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),_=h.getX(x+1),v=ml(this,t,wo,l,p,_,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=ml(this,t,wo,l,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=ml(this,t,wo,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=ml(this,t,wo,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ml(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Ul.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Ul,mu,pp)>i)return;mu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mu);if(!(c<t.near||c>t.far))return{distance:c,point:pp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Nl=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mp=new ie,Tu=new ns,gl=new Un,xl=new L,Er=class extends Fe{constructor(t=new ae,e=new Nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,t.ray.intersectsSphere(gl)===!1)return;mp.copy(s).invert(),Tu.copy(t.ray).applyMatrix4(mp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);xl.fromBufferAttribute(u,m),gp(xl,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)xl.fromBufferAttribute(u,g),gp(xl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gp(n,t,e,i,s,r,o){let a=Tu.distanceSqToPoint(n);if(a<e){let l=new L;Tu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Nn=class extends Xe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xo=class extends Xe{constructor(t,e,i=as,s,r,o,a=xn,l=xn,c,h=mr,u=1){if(h!==mr&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qo=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yo=class n extends ae{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=i*2+r,x=s+1,m=new L,p=new L;for(let _=0;_<=g;_++){let v=0,y=0,E=0,w=0;if(_<=i){let S=_/i,M=S*Math.PI/2;y=-h-t*Math.cos(M),E=t*Math.sin(M),w=-t*Math.cos(M),v=S*u}else if(_<=i+r){let S=(_-i)/r;y=-h+S*e,E=t,w=0,v=u+S*d}else{let S=(_-i-r)/i,M=S*Math.PI/2;y=h+t*Math.sin(M),E=t*Math.cos(M),w=t*Math.sin(M),v=u+d+S*u}let I=Math.max(0,Math.min(1,v/f)),R=0;_===0?R=.5/s:_===g&&(R=-.5/s);for(let S=0;S<=s;S++){let M=S/s,P=M*Math.PI*2,N=Math.sin(P),k=Math.cos(P);p.x=-E*k,p.y=y,p.z=E*N,a.push(p.x,p.y,p.z),m.set(-E*k,w,E*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+R,I)}if(_>0){let S=(_-1)*x;for(let M=0;M<s;M++){let P=S+M,N=S+M+1,k=_*x+M,V=_*x+M+1;o.push(P,N,k),o.push(N,V,k)}}}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$o=class n extends ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new K;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},de=class n extends ae{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function _(){let y=new L,E=new L,w=0,I=(e-t)/i;for(let R=0;R<=r;R++){let S=[],M=R/r,P=M*(e-t)+t;for(let N=0;N<=s;N++){let k=N/s,V=k*l+a,X=Math.sin(V),H=Math.cos(V);E.x=P*X,E.y=-M*i+m,E.z=P*H,u.push(E.x,E.y,E.z),y.set(X,I,H).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-M),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let M=x[S][R],P=x[S+1][R],N=x[S+1][R+1],k=x[S][R+1];(t>0||S!==0)&&(h.push(M,P,k),w+=3),(e>0||S!==r-1)&&(h.push(P,N,k),w+=3)}c.addGroup(p,w,0),p+=w}function v(y){let E=g,w=new K,I=new L,R=0,S=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let V=N/s*l+a,X=Math.cos(V),H=Math.sin(V);I.x=S*H,I.y=m*M,I.z=S*X,u.push(I.x,I.y,I.z),d.push(0,M,0),w.x=X*.5+.5,w.y=H*.5*M+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){let k=E+N,V=P+N;y===!0?h.push(V,V+1,k):h.push(V+1,V,k),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qe=class n extends de{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class n extends ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new L,y=new L,E=new L;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],y),f(e[w+2],E),l(v,y,E,_)}function l(_,v,y,E){let w=E+1,I=[];for(let R=0;R<=w;R++){I[R]=[];let S=_.clone().lerp(y,R/w),M=v.clone().lerp(y,R/w),P=w-R;for(let N=0;N<=P;N++)N===0&&R===w?I[R][N]=S:I[R][N]=S.clone().lerp(M,N/P)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){let M=Math.floor(S/2);S%2===0?(d(I[R][M+1]),d(I[R+1][M]),d(I[R][M])):(d(I[R][M+1]),d(I[R+1][M+1]),d(I[R+1][M]))}}function c(_){let v=new L;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new L;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],E=o[_+4],w=Math.max(v,y,E),I=Math.min(v,y,E);w>.9&&I<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let _=new L,v=new L,y=new L,E=new L,w=new K,I=new K,R=new K;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),I.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),E.copy(_).add(v).add(y).divideScalar(3);let P=m(E);x(w,M+0,_,P),x(I,M+2,v,P),x(R,M+4,y,P)}}function x(_,v,y,E){E<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new K:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,l=new ie;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ar=class extends En{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new K){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Ar{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var _l=new L,gu=new tf,xu=new tf,_u=new tf,Bl=class extends En{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(_l.subVectors(s[0],s[1]).add(s[0]),c=_l);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_l.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_l),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),gu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),xu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),_u.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_u.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(gu.calc(l),xu.calc(l),_u.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Kx(n,t){let e=1-n;return e*e*t}function jx(n,t){return 2*(1-n)*n*t}function Qx(n,t){return n*n*t}function Co(n,t,e,i){return Kx(n,t)+jx(n,e)+Qx(n,i)}function t_(n,t){let e=1-n;return e*e*e*t}function e_(n,t){let e=1-n;return 3*e*e*n*t}function n_(n,t){return 3*(1-n)*n*n*t}function i_(n,t){return n*n*n*t}function Ro(n,t,e,i,s){return t_(n,t)+e_(n,e)+n_(n,i)+i_(n,s)}var Jo=class extends En{constructor(t=new K,e=new K,i=new K,s=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ro(t,s.x,r.x,o.x,a.x),Ro(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends En{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ro(t,s.x,r.x,o.x,a.x),Ro(t,s.y,r.y,o.y,a.y),Ro(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends En{constructor(t=new K,e=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new K){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends En{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends En{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Co(t,s.x,r.x,o.x),Co(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends En{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Co(t,s.x,r.x,o.x),Co(t,s.y,r.y,o.y),Co(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new K){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(xp(a,l.x,c.x,h.x,u.x),xp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Bl,CubicBezierCurve:Jo,CubicBezierCurve3:Ol,EllipseCurve:Ar,LineCurve:Ko,LineCurve3:zl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:kl,SplineCurve:Qo}),Vl=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Eu[s.type]().fromJSON(s))}return this}},ta=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new K,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ko(this.currentPoint.clone(),new K(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new jo(this.currentPoint.clone(),new K(t,e),new K(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Jo(this.currentPoint.clone(),new K(t,e),new K(i,s),new K(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ar(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class extends ta{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};function s_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=c_(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=n[d],g=n[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ea(r,o,e,a,l,c,0),o}function xm(n,t,e,i,s){let r;if(s===v_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=_p(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=_p(o/i|0,n[o],n[o+1],r);return r&&Cr(r,r.next)&&(ia(r),r=r.next),r}function bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Cr(e,e.next)||Ne(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ea(n,t,e,i,s,r,o){if(!n)return;!o&&r&&p_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?o_(n,i,s,r):r_(n)){t.push(l.i,n.i,c.i),ia(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=a_(bs(n),t),ea(n,t,e,i,s,r,2)):o===2&&l_(n,t,e,i,s,r):ea(bs(n),t,e,i,s,r,1);break}}}function r_(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&To(s,a,r,l,o,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function o_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),p=Au(f,g,t,e,i),_=Au(x,m,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&To(a,h,l,u,c,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&To(a,h,l,u,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&To(a,h,l,u,c,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&To(a,h,l,u,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function a_(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Cr(i,s)&&ym(i,e,e.next,s)&&na(i,s)&&na(s,i)&&(t.push(i.i,e.i,s.i),ia(e),ia(e.next),e=n=s),e=e.next}while(e!==n);return bs(e)}function l_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x_(o,a)){let l=vm(o,a);o=bs(o,o.next),l=bs(l,l.next),ea(o,t,e,i,s,r,0),ea(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function c_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=xm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(g_(c))}s.sort(h_);for(let r=0;r<s.length;r++)e=u_(s[r],e);return e}function h_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function u_(n,t){let e=f_(n,t);if(!e)return t;let i=vm(e,n);return bs(i,i.next),bs(e,e.next)}function f_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Cr(n,e))return e;do{if(Cr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&_m(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);na(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&d_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function d_(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function p_(n,t,e,i){let s=n;do s.z===0&&(s.z=Au(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,m_(s)}function m_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Au(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function g_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function _m(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function To(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&_m(n,t,e,i,s,r,o,a)}function x_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!__(n,t)&&(na(n,t)&&na(t,n)&&y_(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||Cr(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Cr(n,t){return n.x===t.x&&n.y===t.y}function ym(n,t,e,i){let s=vl(Ne(n,t,e)),r=vl(Ne(n,t,i)),o=vl(Ne(e,i,n)),a=vl(Ne(e,i,t));return!!(s!==r&&o!==a||s===0&&yl(n,e,t)||r===0&&yl(n,i,t)||o===0&&yl(e,n,i)||a===0&&yl(e,t,i))}function yl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vl(n){return n>0?1:n<0?-1:0}function __(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ym(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function na(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function y_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vm(n,t){let e=Cu(n.i,n.x,n.y),i=Cu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _p(n,t,e,i){let s=Cu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ia(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ru=class{static triangulate(t,e,i=2){return s_(t,e,i)}},ai=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];yp(t),vp(i,t);let o=t.length;e.forEach(yp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vp(i,e[l]);let a=Ru.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function vp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var sa=class n extends ae{constructor(t=new Di([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:M_,v,y=!1,E,w,I,R;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,E=p.computeFrenetFrames(h,!1),w=new L,I=new L,R=new L),d||(m=0,f=0,g=0,x=0);let S=a.extractPoints(c),M=S.shape,P=S.holes;if(!ai.isClockWise(M)){M=M.reverse();for(let nt=0,j=P.length;nt<j;nt++){let J=P[nt];ai.isClockWise(J)&&(P[nt]=J.reverse())}}function k(nt){let J=10000000000000001e-36,Z=nt[0];for(let dt=1;dt<=nt.length;dt++){let rt=dt%nt.length,pt=nt[rt],Wt=pt.x-Z.x,Ht=pt.y-Z.y,A=Wt*Wt+Ht*Ht,b=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(Z.x),Math.abs(Z.y)),z=J*b*b;if(A<=z){nt.splice(rt,1),dt--;continue}Z=pt}}k(M),P.forEach(k);let V=P.length,X=M;for(let nt=0;nt<V;nt++){let j=P[nt];M=M.concat(j)}function H(nt,j,J){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(j,J)}let tt=M.length;function O(nt,j,J){let Z,dt,rt,pt=nt.x-j.x,Wt=nt.y-j.y,Ht=J.x-nt.x,A=J.y-nt.y,b=pt*pt+Wt*Wt,z=pt*A-Wt*Ht;if(Math.abs(z)>Number.EPSILON){let q=Math.sqrt(b),et=Math.sqrt(Ht*Ht+A*A),Y=j.x-Wt/q,Pt=j.y+pt/q,ut=J.x-A/et,Ct=J.y+Ht/et,Rt=((ut-Y)*A-(Ct-Pt)*Ht)/(pt*A-Wt*Ht);Z=Y+pt*Rt-nt.x,dt=Pt+Wt*Rt-nt.y;let ot=Z*Z+dt*dt;if(ot<=2)return new K(Z,dt);rt=Math.sqrt(ot/2)}else{let q=!1;pt>Number.EPSILON?Ht>Number.EPSILON&&(q=!0):pt<-Number.EPSILON?Ht<-Number.EPSILON&&(q=!0):Math.sign(Wt)===Math.sign(A)&&(q=!0),q?(Z=-Wt,dt=pt,rt=Math.sqrt(b)):(Z=pt,dt=Wt,rt=Math.sqrt(b/2))}return new K(Z/rt,dt/rt)}let ht=[];for(let nt=0,j=X.length,J=j-1,Z=nt+1;nt<j;nt++,J++,Z++)J===j&&(J=0),Z===j&&(Z=0),ht[nt]=O(X[nt],X[J],X[Z]);let gt=[],_t,Dt=ht.concat();for(let nt=0,j=V;nt<j;nt++){let J=P[nt];_t=[];for(let Z=0,dt=J.length,rt=dt-1,pt=Z+1;Z<dt;Z++,rt++,pt++)rt===dt&&(rt=0),pt===dt&&(pt=0),_t[Z]=O(J[Z],J[rt],J[pt]);gt.push(_t),Dt=Dt.concat(_t)}let Zt;if(m===0)Zt=ai.triangulateShape(X,P);else{let nt=[],j=[];for(let J=0;J<m;J++){let Z=J/m,dt=f*Math.cos(Z*Math.PI/2),rt=g*Math.sin(Z*Math.PI/2)+x;for(let pt=0,Wt=X.length;pt<Wt;pt++){let Ht=H(X[pt],ht[pt],rt);Ut(Ht.x,Ht.y,-dt),Z===0&&nt.push(Ht)}for(let pt=0,Wt=V;pt<Wt;pt++){let Ht=P[pt];_t=gt[pt];let A=[];for(let b=0,z=Ht.length;b<z;b++){let q=H(Ht[b],_t[b],rt);Ut(q.x,q.y,-dt),Z===0&&A.push(q)}Z===0&&j.push(A)}}Zt=ai.triangulateShape(nt,j)}let me=Zt.length,ce=g+x;for(let nt=0;nt<tt;nt++){let j=d?H(M[nt],Dt[nt],ce):M[nt];y?(I.copy(E.normals[0]).multiplyScalar(j.x),w.copy(E.binormals[0]).multiplyScalar(j.y),R.copy(v[0]).add(I).add(w),Ut(R.x,R.y,R.z)):Ut(j.x,j.y,0)}for(let nt=1;nt<=h;nt++)for(let j=0;j<tt;j++){let J=d?H(M[j],Dt[j],ce):M[j];y?(I.copy(E.normals[nt]).multiplyScalar(J.x),w.copy(E.binormals[nt]).multiplyScalar(J.y),R.copy(v[nt]).add(I).add(w),Ut(R.x,R.y,R.z)):Ut(J.x,J.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let j=nt/m,J=f*Math.cos(j*Math.PI/2),Z=g*Math.sin(j*Math.PI/2)+x;for(let dt=0,rt=X.length;dt<rt;dt++){let pt=H(X[dt],ht[dt],Z);Ut(pt.x,pt.y,u+J)}for(let dt=0,rt=P.length;dt<rt;dt++){let pt=P[dt];_t=gt[dt];for(let Wt=0,Ht=pt.length;Wt<Ht;Wt++){let A=H(pt[Wt],_t[Wt],Z);y?Ut(A.x,A.y+v[h-1].y,v[h-1].x+J):Ut(A.x,A.y,u+J)}}}$(),it();function $(){let nt=s.length/3;if(d){let j=0,J=tt*j;for(let Z=0;Z<me;Z++){let dt=Zt[Z];At(dt[2]+J,dt[1]+J,dt[0]+J)}j=h+m*2,J=tt*j;for(let Z=0;Z<me;Z++){let dt=Zt[Z];At(dt[0]+J,dt[1]+J,dt[2]+J)}}else{for(let j=0;j<me;j++){let J=Zt[j];At(J[2],J[1],J[0])}for(let j=0;j<me;j++){let J=Zt[j];At(J[0]+tt*h,J[1]+tt*h,J[2]+tt*h)}}i.addGroup(nt,s.length/3-nt,0)}function it(){let nt=s.length/3,j=0;wt(X,j),j+=X.length;for(let J=0,Z=P.length;J<Z;J++){let dt=P[J];wt(dt,j),j+=dt.length}i.addGroup(nt,s.length/3-nt,1)}function wt(nt,j){let J=nt.length;for(;--J>=0;){let Z=J,dt=J-1;dt<0&&(dt=nt.length-1);for(let rt=0,pt=h+m*2;rt<pt;rt++){let Wt=tt*rt,Ht=tt*(rt+1),A=j+Z+Wt,b=j+dt+Wt,z=j+dt+Ht,q=j+Z+Ht;se(A,b,z,q)}}}function Ut(nt,j,J){l.push(nt),l.push(j),l.push(J)}function At(nt,j,J){we(nt),we(j),we(J);let Z=s.length/3,dt=_.generateTopUV(i,s,Z-3,Z-2,Z-1);D(dt[0]),D(dt[1]),D(dt[2])}function se(nt,j,J,Z){we(nt),we(j),we(Z),we(j),we(J),we(Z);let dt=s.length/3,rt=_.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);D(rt[0]),D(rt[1]),D(rt[3]),D(rt[1]),D(rt[2]),D(rt[3])}function we(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function D(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return b_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eu[s.type]().fromJSON(s)),new n(i,t.options)}},M_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new K(r,o),new K(a,l),new K(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new K(o,1-l),new K(c,1-u),new K(d,1-g),new K(x,1-p)]:[new K(a,1-l),new K(h,1-u),new K(f,1-g),new K(m,1-p)]}};function b_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jn=class n extends Zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ra=class n extends ae{constructor(t=[new K(0,-.5),new K(.5,0),new K(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new K,f=new L,g=new L,x=new L,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let v=i+_*h*s,y=Math.sin(v),E=Math.cos(v);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),d.x=_/e,d.y=w/(t.length-1),a.push(d.x,d.y);let I=l[3*w+0]*y,R=l[3*w+1],S=l[3*w+0]*E;c.push(I,R,S)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,E=y,w=y+t.length,I=y+t.length+1,R=y+1;r.push(E,w,R),r.push(I,R,w)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},oa=class n extends Zo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},hn=class n extends ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<c;v++){let y=v*u-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+c*p,y=_+c*(p+1),E=_+1+c*(p+1),w=_+1+c*p;f.push(v,y,w),f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ss=class n extends ae{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new L,g=new K;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,v=_,y=_+i+1,E=_+i+2,w=_+1;a.push(v,y,w),a.push(y,E,w)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},aa=class n extends ae{constructor(t=new Di([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;ai.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];ai.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=ai.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];f=f.concat(_)}for(let m=0,p=f.length;m<p;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],v=_[0]+u,y=_[1]+u,E=_[2]+u;i.push(v,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return S_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function S_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var qt=class n extends ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+y,1-v),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],E=h[p+1][_],w=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,w),(p!==i-1||l<Math.PI)&&f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pe=class n extends ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $t=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},la=class extends $t{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Gl=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ml(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function w_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=t,a=2*e-i;break;case Su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:o=t,l=2*i-e;break;case Su:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[c+E]+v*o[l+E]+y*o[u+E];return r}},Xl=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ql=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ml(e,this.TimeBufferType),this.values=Ml(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ml(t.times,Array),values:Ml(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&w_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=El;var rs=class extends An{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Io;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Yl.prototype.ValueTypeName="color";var $l=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="number";var Zl=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ca=class extends An{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends An{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Io;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Jl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mm=new Kl,jl=class{constructor(t){this.manager=t!==void 0?t:Mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ql=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var yu=new ie,Mp=new L,bp=new L,Iu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ha=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pu=class extends Iu{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends Ql{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tc=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ef="\\[\\]\\.:\\/",T_=new RegExp("["+ef+"]","g"),nf="[^"+ef+"]",E_="[^"+ef.replace("\\.","")+"]",A_=/((?:WC+[\/:])*)/.source.replace("WC",nf),C_=/(WCOD+)?/.source.replace("WCOD",E_),R_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),I_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),P_=new RegExp("^"+A_+C_+R_+I_+"$"),L_=["material","materials","bones","map"],Lu=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(t){let e=P_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Lu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hw=new Float32Array(1);var Sp=new ie,fa=class{constructor(t,e,i=0,s=1/0){this.ray=new ns(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sp),this}intersectObject(t,e=!0,i=[]){return Du(t,this,i,e),i.sort(wp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Du(t[s],this,i,e);return i.sort(wp),i}};function wp(n,t){return n.distance-t.distance}function Du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Du(r[o],t,e,!0)}}function sf(n,t,e,i){let s=D_(i);switch(e){case Wu:return n*t;case pc:return n*t/s.components*s.byteLength;case mc:return n*t/s.components*s.byteLength;case qu:return n*t*2/s.components*s.byteLength;case gc:return n*t*2/s.components*s.byteLength;case Xu:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _a:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:case Mc:return Math.max(n,16)*Math.max(t,8)/4;case _c:case vc:return Math.max(n,8)*Math.max(t,8)/2;case bc:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zc:case kc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D_(n){switch(n){case Qn:case ku:return{byteLength:1,components:1};case Ir:case Vu:case Pr:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case as:case uc:case Fn:return{byteLength:4,components:1};case Gu:case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function O_(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,V_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X_=`#ifdef USE_AOMAP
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
#endif`,q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y_=`#ifdef USE_BATCHING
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
#endif`,$_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j_=`#ifdef USE_IRIDESCENCE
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
#endif`,Q_=`#ifdef USE_BUMPMAP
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
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ry=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ly=`#define PI 3.141592653589793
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
} // validated`,cy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hy=`vec3 transformedNormal = objectNormal;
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
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,my="gl_FragColor = linearToOutputTexel( gl_FragColor );",gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,Ay=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iy=`uniform bool receiveShadow;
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
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fy=`PhysicalMaterial material;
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
#endif`,By=`struct PhysicalMaterial {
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
}`,Oy=`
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
#endif`,zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$y=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Yv=`#define DISTANCE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,tM=`#define LAMBERT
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
}`,eM=`#define LAMBERT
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
}`,nM=`#define MATCAP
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
}`,iM=`#define MATCAP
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
}`,sM=`#define NORMAL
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
}`,rM=`#define NORMAL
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
}`,oM=`#define PHONG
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
}`,aM=`#define PHONG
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
}`,lM=`#define STANDARD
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
}`,cM=`#define STANDARD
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
}`,hM=`#define TOON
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
}`,uM=`#define TOON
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
}`,fM=`uniform float size;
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
}`,dM=`uniform vec3 diffuse;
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
}`,pM=`#include <common>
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
}`,mM=`uniform vec3 color;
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
}`,gM=`uniform float rotation;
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
}`,xM=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:z_,alphahash_pars_fragment:k_,alphamap_fragment:V_,alphamap_pars_fragment:G_,alphatest_fragment:H_,alphatest_pars_fragment:W_,aomap_fragment:X_,aomap_pars_fragment:q_,batching_pars_vertex:Y_,batching_vertex:$_,begin_vertex:Z_,beginnormal_vertex:J_,bsdfs:K_,iridescence_fragment:j_,bumpmap_pars_fragment:Q_,clipping_planes_fragment:ty,clipping_planes_pars_fragment:ey,clipping_planes_pars_vertex:ny,clipping_planes_vertex:iy,color_fragment:sy,color_pars_fragment:ry,color_pars_vertex:oy,color_vertex:ay,common:ly,cube_uv_reflection_fragment:cy,defaultnormal_vertex:hy,displacementmap_pars_vertex:uy,displacementmap_vertex:fy,emissivemap_fragment:dy,emissivemap_pars_fragment:py,colorspace_fragment:my,colorspace_pars_fragment:gy,envmap_fragment:xy,envmap_common_pars_fragment:_y,envmap_pars_fragment:yy,envmap_pars_vertex:vy,envmap_physical_pars_fragment:Py,envmap_vertex:My,fog_vertex:by,fog_pars_vertex:Sy,fog_fragment:wy,fog_pars_fragment:Ty,gradientmap_pars_fragment:Ey,lightmap_pars_fragment:Ay,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:Ry,lights_pars_begin:Iy,lights_toon_fragment:Ly,lights_toon_pars_fragment:Dy,lights_phong_fragment:Uy,lights_phong_pars_fragment:Ny,lights_physical_fragment:Fy,lights_physical_pars_fragment:By,lights_fragment_begin:Oy,lights_fragment_maps:zy,lights_fragment_end:ky,logdepthbuf_fragment:Vy,logdepthbuf_pars_fragment:Gy,logdepthbuf_pars_vertex:Hy,logdepthbuf_vertex:Wy,map_fragment:Xy,map_pars_fragment:qy,map_particle_fragment:Yy,map_particle_pars_fragment:$y,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:Jy,morphinstance_vertex:Ky,morphcolor_vertex:jy,morphnormal_vertex:Qy,morphtarget_pars_vertex:tv,morphtarget_vertex:ev,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:ov,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:uv,opaque_fragment:fv,packing:dv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:xv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:vv,shadowmap_pars_vertex:Mv,shadowmap_vertex:bv,shadowmask_pars_fragment:Sv,skinbase_vertex:wv,skinning_pars_vertex:Tv,skinning_vertex:Ev,skinnormal_vertex:Av,specularmap_fragment:Cv,specularmap_pars_fragment:Rv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Pv,transmission_fragment:Lv,transmission_pars_fragment:Dv,uv_pars_fragment:Uv,uv_pars_vertex:Nv,uv_vertex:Fv,worldpos_vertex:Bv,background_vert:Ov,background_frag:zv,backgroundCube_vert:kv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Hv,depth_vert:Wv,depth_frag:Xv,distanceRGBA_vert:qv,distanceRGBA_frag:Yv,equirect_vert:$v,equirect_frag:Zv,linedashed_vert:Jv,linedashed_frag:Kv,meshbasic_vert:jv,meshbasic_frag:Qv,meshlambert_vert:tM,meshlambert_frag:eM,meshmatcap_vert:nM,meshmatcap_frag:iM,meshnormal_vert:sM,meshnormal_frag:rM,meshphong_vert:oM,meshphong_frag:aM,meshphysical_vert:lM,meshphysical_frag:cM,meshtoon_vert:hM,meshtoon_frag:uM,points_vert:fM,points_frag:dM,shadow_vert:pM,shadow_frag:mM,sprite_vert:gM,sprite_frag:xM},xt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ui={basic:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ft(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:sn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:sn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new ft(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:sn([xt.points,xt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:sn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:sn([xt.common,xt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:sn([xt.sprite,xt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:sn([xt.common,xt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:sn([xt.lights,xt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ui.physical={uniforms:sn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var qc={r:0,b:0,g:0},Cs=new Jn,_M=new ie;function yM(n,t,e,i,s,r,o){let a=new ft(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,E=g(v);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===pa)?(h===void 0&&(h=new Kt(new cn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:As(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(y.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(Cs)),h.material.toneMapped=he.getTransfer(E.colorSpace)!==xe,(u!==E||d!==E.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Kt(new hn(2,2),new _n({name:"BackgroundMaterial",uniforms:As(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(E.colorSpace)!==xe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(qc,Qu(n)),i.buffers.color.setClear(qc.r,qc.g,qc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:_}}function vM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,P,N,k,V){let X=!1,H=u(k,N,P);r!==H&&(r=H,c(r.object)),X=f(M,k,N,V),X&&g(M,k,N,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,P,N,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,N){let k=N.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let X=V[P.id];X===void 0&&(X={},V[P.id]=X);let H=X[k];return H===void 0&&(H=d(l()),X[k]=H),H}function d(M){let P=[],N=[],k=[];for(let V=0;V<e;V++)P[V]=0,N[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,P,N,k){let V=r.attributes,X=P.attributes,H=0,tt=N.getAttributes();for(let O in tt)if(tt[O].location>=0){let gt=V[O],_t=X[O];if(_t===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function g(M,P,N,k){let V={},X=P.attributes,H=0,tt=N.getAttributes();for(let O in tt)if(tt[O].location>=0){let gt=X[O];gt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),V[O]=_t,H++}r.attributes=V,r.attributesNum=H,r.index=k}function x(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let N=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;N[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),V[M]!==P&&(n.vertexAttribDivisor(M,P),V[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,k=P.length;N<k;N++)P[N]!==M[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function v(M,P,N,k,V,X,H){H===!0?n.vertexAttribIPointer(M,P,N,V,X):n.vertexAttribPointer(M,P,N,k,V,X)}function y(M,P,N,k){x();let V=k.attributes,X=N.getAttributes(),H=P.defaultAttributeValues;for(let tt in X){let O=X[tt];if(O.location>=0){let ht=V[tt];if(ht===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){let gt=ht.normalized,_t=ht.itemSize,Dt=t.get(ht);if(Dt===void 0)continue;let Zt=Dt.buffer,me=Dt.type,ce=Dt.bytesPerElement,$=me===n.INT||me===n.UNSIGNED_INT||ht.gpuType===uc;if(ht.isInterleavedBufferAttribute){let it=ht.data,wt=it.stride,Ut=ht.offset;if(it.isInstancedInterleavedBuffer){for(let At=0;At<O.locationSize;At++)p(O.location+At,it.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let At=0;At<O.locationSize;At++)m(O.location+At);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let At=0;At<O.locationSize;At++)v(O.location+At,_t/O.locationSize,me,gt,wt*ce,(Ut+_t/O.locationSize*At)*ce,$)}else{if(ht.isInstancedBufferAttribute){for(let it=0;it<O.locationSize;it++)p(O.location+it,ht.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let it=0;it<O.locationSize;it++)m(O.location+it);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let it=0;it<O.locationSize;it++)v(O.location+it,_t/O.locationSize,me,gt,_t*ce,_t/O.locationSize*it*ce,$)}}else if(H!==void 0){let gt=H[tt];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(O.location,gt);break;case 3:n.vertexAttrib3fv(O.location,gt);break;case 4:n.vertexAttrib4fv(O.location,gt);break;default:n.vertexAttrib1fv(O.location,gt)}}}}_()}function E(){R();for(let M in i){let P=i[M];for(let N in P){let k=P[N];for(let V in k)h(k[V].object),delete k[V];delete P[N]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let N in P){let k=P[N];for(let V in k)h(k[V].object),delete k[V];delete P[N]}delete i[M.id]}function I(M){for(let P in i){let N=i[P];if(N[M.id]===void 0)continue;let k=N[M.id];for(let V in k)h(k[V].object),delete k[V];delete N[M.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function MM(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Cn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let R=I===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Qn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Fn&&!R)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:w}}function SM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Dn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,v=_*4,y=p.clippingState||null;l.value=y,y=h(g,d,v,f);for(let E=0;E!==v;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function wM(n){let t=new WeakMap;function e(o,a){return a===Rr?o.mapping=Ts:a===cc&&(o.mapping=Es),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rr||a===cc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Fr=4,bm=[.125,.215,.35,.446,.526,.582],Ps=20,rf=new ha,Sm=new ft,of=null,af=0,lf=0,cf=!1,Is=(1+Math.sqrt(5))/2,Nr=1/Is,wm=[new L(-Is,Nr,0),new L(Is,Nr,0),new L(-Nr,0,Is),new L(Nr,0,Is),new L(0,Is,-Nr),new L(0,Is,Nr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],TM=new L,Or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=TM}=r;of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(of,af,lf),this._renderer.xr.enabled=cf,t.scissorTest=!1,Yc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Pr,format:Cn,colorSpace:vs,depthBuffer:!1},s=Tm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=EM(r)),this._blurMaterial=AM(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,rf)}_sceneToCubeUV(t,e,i,s,r){let l=new je(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Sm),u.toneMapping=Ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ee({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Kt(new cn,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Sm),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;Yc(s,y*E,v>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ts||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Am()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Yc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,rf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wm[(s-r-1)%wm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);let p=[],_=0;for(let I=0;I<Ps;++I){let R=I/x,S=Math.exp(-R*R/2);p.push(S),I===0?_+=S:I<m&&(_+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let y=this._sizeLods[s],E=3*y*(s>v-Fr?s-v+Fr:0),w=4*(this._cubeSize-y);Yc(e,E,w,3*y,2*y),l.setRenderTarget(e),l.render(u,rf)}};function EM(n){let t=[],e=[],i=[],s=n,r=n-Fr+1+bm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Fr?l=bm[o-n+Fr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let I=w%3*2/3-1,R=w>2?0:-1,S=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];_.set(S,x*g*w),v.set(d,m*g*w);let M=[w,w,w,w,w,w];y.set(M,p*g*w)}let E=new ae;E.setAttribute("position",new fe(_,x)),E.setAttribute("uv",new fe(v,m)),E.setAttribute("faceIndex",new fe(y,p)),t.push(E),s>Fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Tm(n,t,e){let i=new li(n,t,e);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function AM(n,t,e){let i=new Float32Array(Ps),s=new L(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yf(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Em(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yf(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Am(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function yf(){return`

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
	`}function CM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Rr||l===cc,h=l===Ts||l===Es;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Or(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Or(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function RM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function IM(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let E=_[v+0],w=_[v+1],I=_[v+2];d.push(E,w,w,I,I,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let E=v+0,w=v+1,I=v+2;d.push(E,w,w,I,I,E)}}else return;let m=new(ju(d)?Fo:No)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function PM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function LM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function DM(n,t,e){let i=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*u),I=new Uo(w,y,E,u);I.type=Fn,I.needsUpdate=!0;let R=v*4;for(let M=0;M<u;M++){let P=m[M],N=p[M],k=_[M],V=y*E*4*M;for(let X=0;X<P.count;X++){let H=X*R;f===!0&&(s.fromBufferAttribute(P,X),w[V+H+0]=s.x,w[V+H+1]=s.y,w[V+H+2]=s.z,w[V+H+3]=0),g===!0&&(s.fromBufferAttribute(N,X),w[V+H+4]=s.x,w[V+H+5]=s.y,w[V+H+6]=s.z,w[V+H+7]=0),x===!0&&(s.fromBufferAttribute(k,X),w[V+H+8]=s.x,w[V+H+9]=s.y,w[V+H+10]=s.z,w[V+H+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new K(y,E)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function UM(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var qm=new Xe,Cm=new Xo(1,1),Ym=new Uo,$m=new Il,Zm=new Oo,Rm=[],Im=[],Pm=new Float32Array(16),Lm=new Float32Array(9),Dm=new Float32Array(4);function zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jc(n,t){let e=Im[t];e===void 0&&(e=new Int32Array(t),Im[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function NM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function BM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function OM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function zM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Dm.set(i),n.uniformMatrix2fv(this.addr,!1,Dm),Ye(e,i)}}function kM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Lm.set(i),n.uniformMatrix3fv(this.addr,!1,Lm),Ye(e,i)}}function VM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Pm.set(i),n.uniformMatrix4fv(this.addr,!1,Pm),Ye(e,i)}}function GM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function HM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function WM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function XM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function qM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function YM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function $M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function ZM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function JM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cm.compareFunction=$u,r=Cm):r=qm,e.setTexture2D(t||r,s)}function KM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||$m,s)}function jM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zm,s)}function QM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ym,s)}function t1(n){switch(n){case 5126:return NM;case 35664:return FM;case 35665:return BM;case 35666:return OM;case 35674:return zM;case 35675:return kM;case 35676:return VM;case 5124:case 35670:return GM;case 35667:case 35671:return HM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return $M;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return QM}}function e1(n,t){n.uniform1fv(this.addr,t)}function n1(n,t){let e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function i1(n,t){let e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function s1(n,t){let e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function r1(n,t){let e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function o1(n,t){let e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function a1(n,t){let e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function l1(n,t){n.uniform1iv(this.addr,t)}function c1(n,t){n.uniform2iv(this.addr,t)}function h1(n,t){n.uniform3iv(this.addr,t)}function u1(n,t){n.uniform4iv(this.addr,t)}function f1(n,t){n.uniform1uiv(this.addr,t)}function d1(n,t){n.uniform2uiv(this.addr,t)}function p1(n,t){n.uniform3uiv(this.addr,t)}function m1(n,t){n.uniform4uiv(this.addr,t)}function g1(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qm,r[o])}function x1(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$m,r[o])}function _1(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zm,r[o])}function y1(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ym,r[o])}function v1(n){switch(n){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return y1}}var uf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t1(e.type)}},ff=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v1(e.type)}},df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},hf=/(\w+)(\])?(\[|\.)?/g;function Um(n,t){n.seq.push(t),n.map[t.id]=t}function M1(n,t,e){let i=n.name,s=i.length;for(hf.lastIndex=0;;){let r=hf.exec(i),o=hf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Um(e,c===void 0?new uf(a,n,t):new ff(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new df(a),Um(e,u)),e=u}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);M1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Nm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var b1=37297,S1=0;function w1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Fm=new Yt;function T1(n){he._getMatrix(Fm,he.workingColorSpace,n);let t=`mat3( ${Fm.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Po:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w1(n.getShaderSource(t),a)}else return r}function E1(n,t){let e=T1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A1(n,t){let e;switch(t){case $p:e="Linear";break;case Zp:e="Reinhard";break;case Jp:e="Cineon";break;case lc:e="ACESFilmic";break;case jp:e="AgX";break;case Qp:e="Neutral";break;case Kp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new L;function C1(){he.getLuminanceCoefficients($c);let n=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function I1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function P1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function va(n){return n!==""}function Om(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(n){return n.replace(L1,U1)}var D1=new Map;function U1(n,t){let e=ee[t];if(e===void 0){let i=D1.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pf(e)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(n){return n.replace(N1,F1)}function F1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function B1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===da?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ap?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function O1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case Es:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Es&&(t="ENVMAP_MODE_REFRACTION"),t}function k1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ou:t="ENVMAP_BLENDING_MULTIPLY";break;case qp:t="ENVMAP_BLENDING_MIX";break;case Yp:t="ENVMAP_BLENDING_ADD";break}return t}function V1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function G1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B1(e),c=O1(e),h=z1(e),u=k1(e),d=V1(e),f=R1(e),g=I1(r),x=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(va).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(va).join(`
`),p.length>0&&(p+=`
`)):(m=[Vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[Vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ni?A1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,E1("linearToOutputTexel",e.outputColorSpace),C1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),o=pf(o),o=Om(o,e),o=zm(o,e),a=pf(a),a=Om(a,e),a=zm(a,e),o=km(o),a=km(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,E=Nm(s,s.VERTEX_SHADER,v),w=Nm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(w)||"",X=N.trim(),H=k.trim(),tt=V.trim(),O=!0,ht=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,w);else{let gt=Bm(s,E,"vertex"),_t=Bm(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+gt+`
`+_t)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||tt==="")&&(ht=!1);ht&&(P.diagnostics={runnable:O,programLog:X,vertexShader:{log:H,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(E),s.deleteShader(w),R=new Br(s,x),S=P1(s,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,b1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var H1=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gf(t),e.set(t,i)),i}},gf=class{constructor(t){this.id=H1++,this.code=t,this.usedTimes=0}};function W1(n,t,e,i,s,r,o){let a=new yr,l=new mf,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,N,k){let V=N.fog,X=k.geometry,H=S.isMeshStandardMaterial?N.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),O=tt&&tt.mapping===pa?tt.image.height:null,ht=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_t=gt!==void 0?gt.length:0,Dt=0;X.morphAttributes.position!==void 0&&(Dt=1),X.morphAttributes.normal!==void 0&&(Dt=2),X.morphAttributes.color!==void 0&&(Dt=3);let Zt,me,ce,$;if(ht){let pe=ui[ht];Zt=pe.vertexShader,me=pe.fragmentShader}else Zt=S.vertexShader,me=S.fragmentShader,l.update(S),ce=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);let it=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Ut=k.isInstancedMesh===!0,At=k.isBatchedMesh===!0,se=!!S.map,we=!!S.matcap,D=!!tt,nt=!!S.aoMap,j=!!S.lightMap,J=!!S.bumpMap,Z=!!S.normalMap,dt=!!S.displacementMap,rt=!!S.emissiveMap,pt=!!S.metalnessMap,Wt=!!S.roughnessMap,Ht=S.anisotropy>0,A=S.clearcoat>0,b=S.dispersion>0,z=S.iridescence>0,q=S.sheen>0,et=S.transmission>0,Y=Ht&&!!S.anisotropyMap,Pt=A&&!!S.clearcoatMap,ut=A&&!!S.clearcoatNormalMap,Ct=A&&!!S.clearcoatRoughnessMap,Rt=z&&!!S.iridescenceMap,ot=z&&!!S.iridescenceThicknessMap,Mt=q&&!!S.sheenColorMap,Vt=q&&!!S.sheenRoughnessMap,Lt=!!S.specularMap,yt=!!S.specularColorMap,Jt=!!S.specularIntensityMap,U=et&&!!S.transmissionMap,ct=et&&!!S.thicknessMap,mt=!!S.gradientMap,Tt=!!S.alphaMap,at=S.alphaTest>0,Q=!!S.alphaHash,It=!!S.extensions,Xt=Ni;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let Te={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:Zt,fragmentShader:me,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:At,batchingColor:At&&k._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&k.instanceColor!==null,instancingMorph:Ut&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:vs,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:we,envMap:D,envMapMode:D&&tt.mapping,envMapCubeUVHeight:O,aoMap:nt,lightMap:j,bumpMap:J,normalMap:Z,displacementMap:d&&dt,emissiveMap:rt,normalMapObjectSpace:Z&&S.normalMapType===sm,normalMapTangentSpace:Z&&S.normalMapType===Yu,metalnessMap:pt,roughnessMap:Wt,anisotropy:Ht,anisotropyMap:Y,clearcoat:A,clearcoatMap:Pt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Ct,dispersion:b,iridescence:z,iridescenceMap:Rt,iridescenceThicknessMap:ot,sheen:q,sheenColorMap:Mt,sheenRoughnessMap:Vt,specularMap:Lt,specularColorMap:yt,specularIntensityMap:Jt,transmission:et,transmissionMap:U,thicknessMap:ct,gradientMap:mt,opaque:S.transparent===!1&&S.blending===_s&&S.alphaToCoverage===!1,alphaMap:Tt,alphaTest:at,alphaHash:Q,combine:S.combine,mapUv:se&&x(S.map.channel),aoMapUv:nt&&x(S.aoMap.channel),lightMapUv:j&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:dt&&x(S.displacementMap.channel),emissiveMapUv:rt&&x(S.emissiveMap.channel),metalnessMapUv:pt&&x(S.metalnessMap.channel),roughnessMapUv:Wt&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(S.sheenRoughnessMap.channel),specularMapUv:Lt&&x(S.specularMap.channel),specularColorMapUv:yt&&x(S.specularColorMap.channel),specularIntensityMapUv:Jt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:Tt&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Z||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(se||Tt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===xe,decodeVideoTextureEmissive:rt&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ae,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(_(M,S),v(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=g[S.type],P;if(M){let N=ui[M];P=mm.clone(N.uniforms)}else P=S.uniforms;return P}function E(S,M){let P;for(let N=0,k=h.length;N<k;N++){let V=h[N];if(V.cacheKey===M){P=V,++P.usedTimes;break}}return P===void 0&&(P=new G1(n,M,S,r),h.push(P)),P}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:R}}function X1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function q1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||q1),i.length>1&&i.sort(d||Gm),s.length>1&&s.sort(d||Gm)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Y1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hm,n.set(i,[o])):s>=r.length?(o=new Hm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ft};break;case"SpotLight":e={position:new L,direction:new L,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Z1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var J1=0;function K1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function j1(n){let t=new $1,e=Z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new ie,o=new ie;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,E=0,w=0,I=0;c.sort(K1);for(let S=0,M=c.length;S<M;S++){let P=c[S],N=P.color,k=P.intensity,V=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*k,u+=N.g*k,d+=N.b*k;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],k);I++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,O=e.get(P);O.shadowIntensity=tt.intensity,O.shadowBias=tt.bias,O.shadowNormalBias=tt.normalBias,O.shadowRadius=tt.radius,O.shadowMapSize=tt.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=P.shadow.matrix,_++}i.directional[f]=H,f++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(N).multiplyScalar(k),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[x]=H;let tt=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,tt.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[x]=tt.matrix,P.castShadow){let O=e.get(P);O.shadowIntensity=tt.intensity,O.shadowBias=tt.bias,O.shadowNormalBias=tt.normalBias,O.shadowRadius=tt.radius,O.shadowMapSize=tt.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=X,y++}x++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(N).multiplyScalar(k),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=H,m++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let tt=P.shadow,O=e.get(P);O.shadowIntensity=tt.intensity,O.shadowBias=tt.bias,O.shadowNormalBias=tt.normalBias,O.shadowRadius=tt.radius,O.shadowMapSize=tt.mapSize,O.shadowCameraNear=tt.camera.near,O.shadowCameraFar=tt.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=H,g++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(k),H.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==E||R.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=I,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=E,R.numLightProbes=I,i.version=J1++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Wm(n){let t=new j1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wm(n),t.set(s,[a])):r>=o.length?(a=new Wm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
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
}`;function nb(n,t,e){let i=new wr,s=new K,r=new K,o=new ye,a=new Gl({depthPacking:im}),l=new Hl,c={},h=e.maxTextureSize,u={[Ri]:un,[un]:Ri,[Ae]:Ae},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:tb,fragmentShader:eb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ae;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let p=this.type;this.render=function(w,I,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ui),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=p!==ci&&this.type===ci,V=p===ci&&this.type!==ci;for(let X=0,H=w.length;X<H;X++){let tt=w[X],O=tt.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ht=O.getFrameExtents();if(s.multiply(ht),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,O.mapSize.y=r.y)),O.map===null||k===!0||V===!0){let _t=this.type!==ci?{minFilter:xn,magFilter:xn}:{};O.map!==null&&O.map.dispose(),O.map=new li(s.x,s.y,_t),O.map.texture.name=tt.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let gt=O.getViewportCount();for(let _t=0;_t<gt;_t++){let Dt=O.getViewport(_t);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),N.viewport(o),O.updateMatrices(tt,_t),i=O.getFrustum(),y(I,R,O.camera,tt,this.type)}O.isPointLightShadow!==!0&&this.type===ci&&_(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,P)};function _(w,I){let R=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new li(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(I,null,R,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(I,null,R,f,x,null)}function v(w,I,R,S){let M=null,P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=M.uuid,k=I.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let X=V[k];X===void 0&&(X=M.clone(),V[k]=X,I.addEventListener("dispose",E)),M=X}if(M.visible=I.visible,M.wireframe=I.wireframe,S===ci?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=R}return M}function y(w,I,R,S,M){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ci)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let k=t.update(w),V=w.material;if(Array.isArray(V)){let X=k.groups;for(let H=0,tt=X.length;H<tt;H++){let O=X[H],ht=V[O.materialIndex];if(ht&&ht.visible){let gt=v(w,ht,S,M);w.onBeforeShadow(n,w,I,R,k,gt,O),n.renderBufferDirect(R,null,k,gt,w,O),w.onAfterShadow(n,w,I,R,k,gt,O)}}}else if(V.visible){let X=v(w,V,S,M);w.onBeforeShadow(n,w,I,R,k,X,null),n.renderBufferDirect(R,null,k,X,w,null),w.onAfterShadow(n,w,I,R,k,X,null)}}let N=w.children;for(let k=0,V=N.length;k<V;k++)y(N[k],I,R,S,M)}function E(w){w.target.removeEventListener("dispose",E);for(let R in c){let S=c[R],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var ib={[ec]:nc,[ic]:oc,[sc]:ac,[ys]:rc,[nc]:ec,[oc]:ic,[ac]:sc,[rc]:ys};function sb(n,t){function e(){let U=!1,ct=new ye,mt=null,Tt=new ye(0,0,0,0);return{setMask:function(at){mt!==at&&!U&&(n.colorMask(at,at,at,at),mt=at)},setLocked:function(at){U=at},setClear:function(at,Q,It,Xt,Te){Te===!0&&(at*=Xt,Q*=Xt,It*=Xt),ct.set(at,Q,It,Xt),Tt.equals(ct)===!1&&(n.clearColor(at,Q,It,Xt),Tt.copy(ct))},reset:function(){U=!1,mt=null,Tt.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,mt=null,Tt=null,at=null;return{setReversed:function(Q){if(ct!==Q){let It=t.get("EXT_clip_control");Q?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ct=Q;let Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return ct},setTest:function(Q){Q?it(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(Q){mt!==Q&&!U&&(n.depthMask(Q),mt=Q)},setFunc:function(Q){if(ct&&(Q=ib[Q]),Tt!==Q){switch(Q){case ec:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case oc:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=Q}},setLocked:function(Q){U=Q},setClear:function(Q){at!==Q&&(ct&&(Q=1-Q),n.clearDepth(Q),at=Q)},reset:function(){U=!1,mt=null,Tt=null,at=null,ct=!1}}}function s(){let U=!1,ct=null,mt=null,Tt=null,at=null,Q=null,It=null,Xt=null,Te=null;return{setTest:function(pe){U||(pe?it(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(pe){ct!==pe&&!U&&(n.stencilMask(pe),ct=pe)},setFunc:function(pe,Mi,oi){(mt!==pe||Tt!==Mi||at!==oi)&&(n.stencilFunc(pe,Mi,oi),mt=pe,Tt=Mi,at=oi)},setOp:function(pe,Mi,oi){(Q!==pe||It!==Mi||Xt!==oi)&&(n.stencilOp(pe,Mi,oi),Q=pe,It=Mi,Xt=oi)},setLocked:function(pe){U=pe},setClear:function(pe){Te!==pe&&(n.clearStencil(pe),Te=pe)},reset:function(){U=!1,ct=null,mt=null,Tt=null,at=null,Q=null,It=null,Xt=null,Te=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,E=null,w=null,I=new ft(0,0,0),R=0,S=!1,M=null,P=null,N=null,k=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=tt>=1):O.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=tt>=2);let ht=null,gt={},_t=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),Zt=new ye().fromArray(_t),me=new ye().fromArray(Dt);function ce(U,ct,mt,Tt){let at=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<mt;It++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(ct+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return Q}let $={};$[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(n.DEPTH_TEST),o.setFunc(ys),J(!1),Z(Uu),it(n.CULL_FACE),nt(Ui);function it(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ut(U,ct){return u[U]!==ct?(n.bindFramebuffer(U,ct),u[U]=ct,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function At(U,ct){let mt=f,Tt=!1;if(U){mt=d.get(ct),mt===void 0&&(mt=[],d.set(ct,mt));let at=U.textures;if(mt.length!==at.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,It=at.length;Q<It;Q++)mt[Q]=n.COLOR_ATTACHMENT0+Q;mt.length=at.length,Tt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(mt)}function se(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let we={[ts]:n.FUNC_ADD,[Rp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};we[Pp]=n.MIN,we[Lp]=n.MAX;let D={[Dp]:n.ZERO,[Up]:n.ONE,[Np]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[zp]:n.DST_COLOR,[Bp]:n.DST_ALPHA,[Fp]:n.ONE_MINUS_SRC_COLOR,[wl]:n.ONE_MINUS_SRC_ALPHA,[kp]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Gp]:n.CONSTANT_COLOR,[Hp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[Xp]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(U,ct,mt,Tt,at,Q,It,Xt,Te,pe){if(U===Ui){x===!0&&(wt(n.BLEND),x=!1);return}if(x===!1&&(it(n.BLEND),x=!0),U!==Cp){if(U!==m||pe!==S){if((p!==ts||y!==ts)&&(n.blendEquation(n.FUNC_ADD),p=ts,y=ts),pe)switch(U){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,v=null,E=null,w=null,I.set(0,0,0),R=0,m=U,S=pe}return}at=at||ct,Q=Q||mt,It=It||Tt,(ct!==p||at!==y)&&(n.blendEquationSeparate(we[ct],we[at]),p=ct,y=at),(mt!==_||Tt!==v||Q!==E||It!==w)&&(n.blendFuncSeparate(D[mt],D[Tt],D[Q],D[It]),_=mt,v=Tt,E=Q,w=It),(Xt.equals(I)===!1||Te!==R)&&(n.blendColor(Xt.r,Xt.g,Xt.b,Te),I.copy(Xt),R=Te),m=U,S=!1}function j(U,ct){U.side===Ae?wt(n.CULL_FACE):it(n.CULL_FACE);let mt=U.side===un;ct&&(mt=!mt),J(mt),U.blending===_s&&U.transparent===!1?nt(Ui):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Tt=U.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Z(U){U!==Tp?(it(n.CULL_FACE),U!==P&&(U===Uu?n.cullFace(n.BACK):U===Ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),P=U}function dt(U){U!==N&&(H&&n.lineWidth(U),N=U)}function rt(U,ct,mt){U?(it(n.POLYGON_OFFSET_FILL),(k!==ct||V!==mt)&&(n.polygonOffset(ct,mt),k=ct,V=mt)):wt(n.POLYGON_OFFSET_FILL)}function pt(U){U?it(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function Wt(U){U===void 0&&(U=n.TEXTURE0+X-1),ht!==U&&(n.activeTexture(U),ht=U)}function Ht(U,ct,mt){mt===void 0&&(ht===null?mt=n.TEXTURE0+X-1:mt=ht);let Tt=gt[mt];Tt===void 0&&(Tt={type:void 0,texture:void 0},gt[mt]=Tt),(Tt.type!==U||Tt.texture!==ct)&&(ht!==mt&&(n.activeTexture(mt),ht=mt),n.bindTexture(U,ct||$[U]),Tt.type=U,Tt.texture=ct)}function A(){let U=gt[ht];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(U){Zt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Zt.copy(U))}function Vt(U){me.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),me.copy(U))}function Lt(U,ct){let mt=c.get(ct);mt===void 0&&(mt=new WeakMap,c.set(ct,mt));let Tt=mt.get(U);Tt===void 0&&(Tt=n.getUniformBlockIndex(ct,U.name),mt.set(U,Tt))}function yt(U,ct){let Tt=c.get(ct).get(U);l.get(ct)!==Tt&&(n.uniformBlockBinding(ct,Tt,U.__bindingPointIndex),l.set(ct,Tt))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,gt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,E=null,w=null,I=new ft(0,0,0),R=0,S=!1,M=null,P=null,N=null,k=null,V=null,Zt.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:wt,bindFramebuffer:Ut,drawBuffers:At,useProgram:se,setBlending:nt,setMaterial:j,setFlipSided:J,setCullFace:Z,setLineWidth:dt,setPolygonOffset:rt,setScissorTest:pt,activeTexture:Wt,bindTexture:Ht,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:Rt,texImage3D:ot,updateUBOMapping:Lt,uniformBlockBinding:yt,texStorage2D:ut,texStorage3D:Ct,texSubImage2D:q,texSubImage3D:et,compressedTexSubImage2D:Y,compressedTexSubImage3D:Pt,scissor:Mt,viewport:Vt,reset:Jt}}function rb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new K,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):Do("canvas")}function x(A,b,z){let q=1,et=Ht(A);if((et.width>z||et.height>z)&&(q=z/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(q*et.width),Pt=Math.floor(q*et.height);u===void 0&&(u=g(Y,Pt));let ut=b?g(Y,Pt):u;return ut.width=Y,ut.height=Pt,ut.getContext("2d").drawImage(A,0,0,Y,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+Pt+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,b,z,q,et=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=b;if(b===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),b===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),b===n.RGBA){let Pt=et?Po:he.getTransfer(q);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=Pt===xe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(A,b){let z;return A?b===null||b===as||b===Lr?z=n.DEPTH24_STENCIL8:b===Fn?z=n.DEPTH32F_STENCIL8:b===Ir&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===as||b===Lr?z=n.DEPTH_COMPONENT24:b===Fn?z=n.DEPTH_COMPONENT32F:b===Ir&&(z=n.DEPTH_COMPONENT16),z}function E(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==xn&&A.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){let b=A.target;b.removeEventListener("dispose",w),R(b),b.isVideoTexture&&h.delete(b)}function I(A){let b=A.target;b.removeEventListener("dispose",I),M(b)}function R(A){let b=i.get(A);if(b.__webglInit===void 0)return;let z=A.source,q=d.get(z);if(q){let et=q[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(A),Object.keys(q).length===0&&d.delete(z)}i.remove(A)}function S(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let z=A.source,q=d.get(z);delete q[b.__cacheKey],o.memory.textures--}function M(A){let b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let et=0;et<b.__webglFramebuffer[q].length;et++)n.deleteFramebuffer(b.__webglFramebuffer[q][et]);else n.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)n.deleteFramebuffer(b.__webglFramebuffer[q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=A.textures;for(let q=0,et=z.length;q<et;q++){let Y=i.get(z[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(z[q])}i.remove(A)}let P=0;function N(){P=0}function k(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function V(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function X(A,b){let z=i.get(A);if(A.isVideoTexture&&pt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,A,b);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function H(A,b){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){$(z,A,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function tt(A,b){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){$(z,A,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function O(A,b){let z=i.get(A);if(A.version>0&&z.__version!==A.version){it(z,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let ht={[es]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},gt={[xn]:n.NEAREST,[em]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},_t={[rm]:n.NEVER,[um]:n.ALWAYS,[om]:n.LESS,[$u]:n.LEQUAL,[am]:n.EQUAL,[hm]:n.GEQUAL,[lm]:n.GREATER,[cm]:n.NOTEQUAL};function Dt(A,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===hc||b.magFilter===ma||b.magFilter===hi||b.minFilter===ln||b.minFilter===hc||b.minFilter===ma||b.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ht[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ht[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ht[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,gt[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,gt[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==ma&&b.minFilter!==hi||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Zt(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));let q=b.source,et=d.get(q);et===void 0&&(et={},d.set(q,et));let Y=V(b);if(Y!==A.__cacheKey){et[Y]===void 0&&(et[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[Y].usedTimes++;let Pt=et[A.__cacheKey];Pt!==void 0&&(et[A.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(b)),A.__cacheKey=Y,A.__webglTexture=et[Y].texture}return z}function me(A,b,z){return Math.floor(Math.floor(A/z)/b)}function ce(A,b,z,q){let Y=A.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,q,b.data);else{Y.sort((ot,Mt)=>ot.start-Mt.start);let Pt=0;for(let ot=1;ot<Y.length;ot++){let Mt=Y[Pt],Vt=Y[ot],Lt=Mt.start+Mt.count,yt=me(Vt.start,b.width,4),Jt=me(Mt.start,b.width,4);Vt.start<=Lt+1&&yt===Jt&&me(Vt.start+Vt.count-1,b.width,4)===yt?Mt.count=Math.max(Mt.count,Vt.start+Vt.count-Mt.start):(++Pt,Y[Pt]=Vt)}Y.length=Pt+1;let ut=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ot=0,Mt=Y.length;ot<Mt;ot++){let Vt=Y[ot],Lt=Math.floor(Vt.start/4),yt=Math.ceil(Vt.count/4),Jt=Lt%b.width,U=Math.floor(Lt/b.width),ct=yt,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Jt,U,ct,mt,z,q,b.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function $(A,b,z){let q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=n.TEXTURE_3D);let et=Zt(A,b),Y=b.source;e.bindTexture(q,A.__webglTexture,n.TEXTURE0+z);let Pt=i.get(Y);if(Y.version!==Pt.__version||et===!0){e.activeTexture(n.TEXTURE0+z);let ut=he.getPrimaries(he.workingColorSpace),Ct=b.colorSpace===Fi?null:he.getPrimaries(b.colorSpace),Rt=b.colorSpace===Fi||ut===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ot=x(b.image,!1,s.maxTextureSize);ot=Wt(b,ot);let Mt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),Lt=v(b.internalFormat,Mt,Vt,b.colorSpace,b.isVideoTexture);Dt(q,b);let yt,Jt=b.mipmaps,U=b.isVideoTexture!==!0,ct=Pt.__version===void 0||et===!0,mt=Y.dataReady,Tt=E(b,ot);if(b.isDepthTexture)Lt=y(b.format===Dr,b.type),ct&&(U?e.texStorage2D(n.TEXTURE_2D,1,Lt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Lt,ot.width,ot.height,0,Mt,Vt,null));else if(b.isDataTexture)if(Jt.length>0){U&&ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Lt,Jt[0].width,Jt[0].height);for(let at=0,Q=Jt.length;at<Q;at++)yt=Jt[at],U?mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,yt.width,yt.height,Mt,Vt,yt.data):e.texImage2D(n.TEXTURE_2D,at,Lt,yt.width,yt.height,0,Mt,Vt,yt.data);b.generateMipmaps=!1}else U?(ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Lt,ot.width,ot.height),mt&&ce(b,ot,Mt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Lt,ot.width,ot.height,0,Mt,Vt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Lt,Jt[0].width,Jt[0].height,ot.depth);for(let at=0,Q=Jt.length;at<Q;at++)if(yt=Jt[at],b.format!==Cn)if(Mt!==null)if(U){if(mt)if(b.layerUpdates.size>0){let It=sf(yt.width,yt.height,b.format,b.type);for(let Xt of b.layerUpdates){let Te=yt.data.subarray(Xt*It/yt.data.BYTES_PER_ELEMENT,(Xt+1)*It/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Xt,yt.width,yt.height,1,Mt,Te)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,yt.width,yt.height,ot.depth,Mt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Lt,yt.width,yt.height,ot.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,yt.width,yt.height,ot.depth,Mt,Vt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Lt,yt.width,yt.height,ot.depth,0,Mt,Vt,yt.data)}else{U&&ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Lt,Jt[0].width,Jt[0].height);for(let at=0,Q=Jt.length;at<Q;at++)yt=Jt[at],b.format!==Cn?Mt!==null?U?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Lt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,yt.width,yt.height,Mt,Vt,yt.data):e.texImage2D(n.TEXTURE_2D,at,Lt,yt.width,yt.height,0,Mt,Vt,yt.data)}else if(b.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Lt,ot.width,ot.height,ot.depth),mt)if(b.layerUpdates.size>0){let at=sf(ot.width,ot.height,b.format,b.type);for(let Q of b.layerUpdates){let It=ot.data.subarray(Q*at/ot.data.BYTES_PER_ELEMENT,(Q+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,Mt,Vt,It)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Vt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,ot.width,ot.height,ot.depth,0,Mt,Vt,ot.data);else if(b.isData3DTexture)U?(ct&&e.texStorage3D(n.TEXTURE_3D,Tt,Lt,ot.width,ot.height,ot.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Vt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,ot.width,ot.height,ot.depth,0,Mt,Vt,ot.data);else if(b.isFramebufferTexture){if(ct)if(U)e.texStorage2D(n.TEXTURE_2D,Tt,Lt,ot.width,ot.height);else{let at=ot.width,Q=ot.height;for(let It=0;It<Tt;It++)e.texImage2D(n.TEXTURE_2D,It,Lt,at,Q,0,Mt,Vt,null),at>>=1,Q>>=1}}else if(Jt.length>0){if(U&&ct){let at=Ht(Jt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Lt,at.width,at.height)}for(let at=0,Q=Jt.length;at<Q;at++)yt=Jt[at],U?mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Mt,Vt,yt):e.texImage2D(n.TEXTURE_2D,at,Lt,Mt,Vt,yt);b.generateMipmaps=!1}else if(U){if(ct){let at=Ht(ot);e.texStorage2D(n.TEXTURE_2D,Tt,Lt,at.width,at.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Vt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Lt,Mt,Vt,ot);m(b)&&p(q),Pt.__version=Y.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function it(A,b,z){if(b.image.length!==6)return;let q=Zt(A,b),et=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let Y=i.get(et);if(et.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+z);let Pt=he.getPrimaries(he.workingColorSpace),ut=b.colorSpace===Fi?null:he.getPrimaries(b.colorSpace),Ct=b.colorSpace===Fi||Pt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Rt&&!ot?Mt[Q]=x(b.image[Q],!0,s.maxCubemapSize):Mt[Q]=ot?b.image[Q].image:b.image[Q],Mt[Q]=Wt(b,Mt[Q]);let Vt=Mt[0],Lt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),Jt=v(b.internalFormat,Lt,yt,b.colorSpace),U=b.isVideoTexture!==!0,ct=Y.__version===void 0||q===!0,mt=et.dataReady,Tt=E(b,Vt);Dt(n.TEXTURE_CUBE_MAP,b);let at;if(Rt){U&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Jt,Vt.width,Vt.height);for(let Q=0;Q<6;Q++){at=Mt[Q].mipmaps;for(let It=0;It<at.length;It++){let Xt=at[It];b.format!==Cn?Lt!==null?U?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,Xt.width,Xt.height,Lt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,Jt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,Xt.width,Xt.height,Lt,yt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,Jt,Xt.width,Xt.height,0,Lt,yt,Xt.data)}}}else{if(at=b.mipmaps,U&&ct){at.length>0&&Tt++;let Q=Ht(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Lt,yt,Mt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,Mt[Q].width,Mt[Q].height,0,Lt,yt,Mt[Q].data);for(let It=0;It<at.length;It++){let Te=at[It].image[Q].image;U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,Te.width,Te.height,Lt,yt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,Jt,Te.width,Te.height,0,Lt,yt,Te.data)}}else{U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Lt,yt,Mt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,Lt,yt,Mt[Q]);for(let It=0;It<at.length;It++){let Xt=at[It];U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,Lt,yt,Xt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,Jt,Lt,yt,Xt.image[Q])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),Y.__version=et.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function wt(A,b,z,q,et,Y){let Pt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),Ct=v(z.internalFormat,Pt,ut,z.colorSpace),Rt=i.get(b),ot=i.get(z);if(ot.__renderTarget=b,!Rt.__hasExternalTextures){let Mt=Math.max(1,b.width>>Y),Vt=Math.max(1,b.height>>Y);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,Ct,Mt,Vt,b.depth,0,Pt,ut,null):e.texImage2D(et,Y,Ct,Mt,Vt,0,Pt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),rt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,et,ot.__webglTexture,0,dt(b)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,et,ot.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(A,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let q=b.depthTexture,et=q&&q.isDepthTexture?q.type:null,Y=y(b.stencilBuffer,et),Pt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=dt(b);rt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,Y,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,A)}else{let q=b.textures;for(let et=0;et<q.length;et++){let Y=q[et],Pt=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),Ct=v(Y.internalFormat,Pt,ut,Y.colorSpace),Rt=dt(b);z&&rt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Ct,b.width,b.height):rt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Ct,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let et=q.__webglTexture,Y=dt(b);if(b.depthTexture.format===mr)rt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(b.depthTexture.format===Dr)rt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function se(A){let b=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=q}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let q=A.texture.mipmaps;q&&q.length>0?At(b.__webglFramebuffer[0],A):At(b.__webglFramebuffer,A)}else if(z){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=n.createRenderbuffer(),Ut(b.__webglDepthbuffer[q],A,!1);else{let et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Y)}}else{let q=A.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ut(b.__webglDepthbuffer,A,!1);else{let et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(A,b,z){let q=i.get(A);b!==void 0&&wt(q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&se(A)}function D(A){let b=A.texture,z=i.get(A),q=i.get(b);A.addEventListener("dispose",I);let et=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Pt=et.length>1;if(Pt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=b.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)z.__webglFramebuffer[ut][Ct]=n.createFramebuffer()}else z.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)z.__webglFramebuffer[ut]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let ut=0,Ct=et.length;ut<Ct;ut++){let Rt=i.get(et[ut]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&rt(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let Ct=et[ut];z.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);let Rt=r.convert(Ct.format,Ct.colorSpace),ot=r.convert(Ct.type),Mt=v(Ct.internalFormat,Rt,ot,Ct.colorSpace,A.isXRRenderTarget===!0),Vt=dt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)wt(z.__webglFramebuffer[ut][Ct],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ct);else wt(z.__webglFramebuffer[ut],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ut=0,Ct=et.length;ut<Ct;ut++){let Rt=et[ut],ot=i.get(Rt),Mt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Mt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ot.__webglTexture),Dt(Mt,Rt),wt(z.__webglFramebuffer,A,Rt,n.COLOR_ATTACHMENT0+ut,Mt,0),m(Rt)&&p(Mt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,q.__webglTexture),Dt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)wt(z.__webglFramebuffer[Ct],A,b,n.COLOR_ATTACHMENT0,ut,Ct);else wt(z.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ut,0);m(b)&&p(ut),e.unbindTexture()}A.depthBuffer&&se(A)}function nt(A){let b=A.textures;for(let z=0,q=b.length;z<q;z++){let et=b[z];if(m(et)){let Y=_(A),Pt=i.get(et).__webglTexture;e.bindTexture(Y,Pt),p(Y),e.unbindTexture()}}}let j=[],J=[];function Z(A){if(A.samples>0){if(rt(A)===!1){let b=A.textures,z=A.width,q=A.height,et=n.COLOR_BUFFER_BIT,Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(A),ut=b.length>1;if(ut)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Ct=A.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let ot=i.get(b[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,z,q,0,0,z,q,et,n.NEAREST),l===!0&&(j.length=0,J.length=0,j.push(n.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(j.push(Y),J.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let ot=i.get(b[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function dt(A){return Math.min(s.maxSamples,A.samples)}function rt(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pt(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Wt(A,b){let z=A.colorSpace,q=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==vs&&z!==Fi&&(he.getTransfer(z)===xe?(q!==Cn||et!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=tt,this.setTextureCube=O,this.rebindTextures=we,this.setupRenderTarget=D,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=rt}function ob(n,t){function e(i,s=Fi){let r,o=he.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return n.BYTE;if(i===Vu)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===as)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===Pr)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===Cn)return n.RGBA;if(i===mr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===pc)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===qu)return n.RG;if(i===gc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===ga||i===xa||i===_a||i===ya)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===yc||i===vc||i===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Sc||i===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===Sc)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Bc||i===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zc||i===kc||i===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zc)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gc||i===Hc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _n({vertexShader:ab,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Ii{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new xf,p={},_=e.getContextAttributes(),v=null,y=null,E=[],w=[],I=new K,R=null,S=new je;S.viewport=new ye;let M=new je;M.viewport=new ye;let P=[S,M],N=new tc,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=E[$];return it===void 0&&(it=new vr,E[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=E[$];return it===void 0&&(it=new vr,E[$]=it),it.getGripSpace()},this.getHand=function($){let it=E[$];return it===void 0&&(it=new vr,E[$]=it),it.getHandSpace()};function X($){let it=w.indexOf($.inputSource);if(it===-1)return;let wt=E[it];wt!==void 0&&(wt.update($.inputSource,$.frame,c||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let $=0;$<E.length;$++){let it=w[$];it!==null&&(w[$]=null,E[$].disconnect(it))}k=null,V=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ut=null,At=null;_.depth&&(At=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Dr:mr,Ut=_.stencil?Lr:as);let se={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(se),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new li(d.textureWidth,d.textureHeight,{format:Cn,type:Qn,depthTexture:new Xo(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new li(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt($){for(let it=0;it<$.removed.length;it++){let wt=$.removed[it],Ut=w.indexOf(wt);Ut>=0&&(w[Ut]=null,E[Ut].disconnect(wt))}for(let it=0;it<$.added.length;it++){let wt=$.added[it],Ut=w.indexOf(wt);if(Ut===-1){for(let se=0;se<E.length;se++)if(se>=w.length){w.push(wt),Ut=se;break}else if(w[se]===null){w[se]=wt,Ut=se;break}if(Ut===-1)break}let At=E[Ut];At&&At.connect(wt)}}let O=new L,ht=new L;function gt($,it,wt){O.setFromMatrixPosition(it.matrixWorld),ht.setFromMatrixPosition(wt.matrixWorld);let Ut=O.distanceTo(ht),At=it.projectionMatrix.elements,se=wt.projectionMatrix.elements,we=At[14]/(At[10]-1),D=At[14]/(At[10]+1),nt=(At[9]+1)/At[5],j=(At[9]-1)/At[5],J=(At[8]-1)/At[0],Z=(se[8]+1)/se[0],dt=we*J,rt=we*Z,pt=Ut/(-J+Z),Wt=pt*-J;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Wt),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Ht=we+pt,A=D+pt,b=dt-Wt,z=rt+(Ut-Wt),q=nt*D/A*Ht,et=j*D/A*Ht;$.projectionMatrix.makePerspective(b,z,q,et,Ht,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function _t($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=M.near=S.near=it,N.far=M.far=S.far=wt,(k!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=$.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Ut=$.parent,At=N.cameras;_t(N,Ut);for(let se=0;se<At.length;se++)_t(At[se],Ut);At.length===2?gt(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),Dt($,N,Ut)};function Dt($,it,wt){wt===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=gr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let Zt=null;function me($,it){if(h=it.getViewerPose(c||o),g=it,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ut=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,Ut=!0);for(let D=0;D<wt.length;D++){let nt=wt[D],j=null;if(f!==null)j=f.getViewport(nt);else{let Z=u.getViewSubImage(d,nt);j=Z.viewport,D===0&&(t.setRenderTargetTextures(y,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(y))}let J=P[D];J===void 0&&(J=new je,J.layers.enable(D),J.viewport=new ye,P[D]=J),J.matrix.fromArray(nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(j.x,j.y,j.width,j.height),D===0&&(N.matrix.copy(J.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ut===!0&&N.cameras.push(J)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(wt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<wt.length;D++){let nt=wt[D].camera;if(nt){let j=p[nt];j||(j=new qo,p[nt]=j);let J=u.getCameraImage(nt);j.sourceTexture=J}}}}for(let wt=0;wt<E.length;wt++){let Ut=w[wt],At=E[wt];Ut!==null&&At!==void 0&&At.update(Ut,it,c||o)}Zt&&Zt($,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let ce=new Xm;ce.setAnimationLoop(me),this.setAnimationLoop=function($){Zt=$},this.dispose=function(){}}},Rs=new Jn,cb=new ie;function hb(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Qu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,Rs.copy(y),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(Rs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ub(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let E=v.program;i.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){let v=u();_.__bindingPointIndex=v;let y=n.createBuffer(),E=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,I=y.length;w<I;w++){let R=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,M=R.length;S<M;S++){let P=R[S];if(f(P,w,S,E)===!0){let N=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],V=0;for(let X=0;X<k.length;X++){let H=k[X],tt=x(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,N+V,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,V),V+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,y,E){let w=_.value,I=v+"_"+y;if(E[I]===void 0)return typeof w=="number"||typeof w=="boolean"?E[I]=w:E[I]=w.clone(),!0;{let R=E[I];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return E[I]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(_){let v=_.uniforms,y=0,E=16;for(let I=0,R=v.length;I<R;I++){let S=Array.isArray(v[I])?v[I]:[v[I]];for(let M=0,P=S.length;M<P;M++){let N=S[M],k=Array.isArray(N.value)?N.value:[N.value];for(let V=0,X=k.length;V<X;V++){let H=k[V],tt=x(H),O=y%E,ht=O%tt.boundary,gt=O+ht;y+=ht,gt!==0&&E-gt<tt.storage&&(y+=E-gt),N.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=tt.storage}}}let w=y%E;return w>0&&(y+=E-w),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Zc=class{constructor(t={}){let{canvas:e=fm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Oe;let w=0,I=0,R=null,S=-1,M=null,P=new ye,N=new ye,k=null,V=new ft(0),X=0,H=e.width,tt=e.height,O=1,ht=null,gt=null,_t=new ye(0,0,H,tt),Dt=new ye(0,0,H,tt),Zt=!1,me=new wr,ce=!1,$=!1,it=new ie,wt=new L,Ut=new ye,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function we(){return R===null?O:1}let D=i;function nt(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){let F="webgl2";if(D=nt(F,T),D===null)throw nt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let j,J,Z,dt,rt,pt,Wt,Ht,A,b,z,q,et,Y,Pt,ut,Ct,Rt,ot,Mt,Vt,Lt,yt,Jt;function U(){j=new RM(D),j.init(),Lt=new ob(D,j),J=new bM(D,j,t,Lt),Z=new sb(D,j),J.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),dt=new LM(D),rt=new X1,pt=new rb(D,j,Z,rt,J,Lt,dt),Wt=new wM(y),Ht=new CM(y),A=new O_(D),yt=new vM(D,A),b=new IM(D,A,dt,yt),z=new UM(D,b,A,dt),ot=new DM(D,J,pt),ut=new SM(rt),q=new W1(y,Wt,Ht,j,J,yt,ut),et=new hb(y,rt),Y=new Y1,Pt=new Q1(j),Rt=new yM(y,Wt,Ht,Z,z,f,l),Ct=new nb(y,z,J),Jt=new ub(D,dt,J,Z),Mt=new MM(D,j,dt),Vt=new PM(D,j,dt),dt.programs=q.programs,y.capabilities=J,y.extensions=j,y.properties=rt,y.renderLists=Y,y.shadowMap=Ct,y.state=Z,y.info=dt}U();let ct=new _f(y,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(H,tt,!1))},this.getSize=function(T){return T.set(H,tt)},this.setSize=function(T,F,G=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,tt=F,e.width=Math.floor(T*O),e.height=Math.floor(F*O),G===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(H*O,tt*O).floor()},this.setDrawingBufferSize=function(T,F,G){H=T,tt=F,O=G,e.width=Math.floor(T*G),e.height=Math.floor(F*G),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,F,G,W){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,F,G,W),Z.viewport(P.copy(_t).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(Dt)},this.setScissor=function(T,F,G,W){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,F,G,W),Z.scissor(N.copy(Dt).multiplyScalar(O).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(T){Z.setScissorTest(Zt=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){gt=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,G=!0){let W=0;if(T){let B=!1;if(R!==null){let lt=R.texture.format;B=lt===xc||lt===gc||lt===mc}if(B){let lt=R.texture.type,vt=lt===Qn||lt===as||lt===Ir||lt===Lr||lt===fc||lt===dc,Et=Rt.getClearColor(),St=Rt.getClearAlpha(),kt=Et.r,Gt=Et.g,Ft=Et.b;vt?(g[0]=kt,g[1]=Gt,g[2]=Ft,g[3]=St,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=kt,x[1]=Gt,x[2]=Ft,x[3]=St,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}F&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Rt.dispose(),Y.dispose(),Pt.dispose(),rt.dispose(),Wt.dispose(),Ht.dispose(),z.dispose(),yt.dispose(),Jt.dispose(),q.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",oi),ct.removeEventListener("sessionend",Dd),us.stop()};function mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=dt.autoReset,F=Ct.enabled,G=Ct.autoUpdate,W=Ct.needsUpdate,B=Ct.type;U(),dt.autoReset=T,Ct.enabled=F,Ct.autoUpdate=G,Ct.needsUpdate=W,Ct.type=B}function at(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){let F=T.target;F.removeEventListener("dispose",Q),It(F)}function It(T){Xt(T),rt.remove(T)}function Xt(T){let F=rt.get(T).programs;F!==void 0&&(F.forEach(function(G){q.releaseProgram(G)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,G,W,B,lt){F===null&&(F=At);let vt=B.isMesh&&B.matrixWorld.determinant()<0,Et=rx(T,F,G,W,B);Z.setMaterial(W,vt);let St=G.index,kt=1;if(W.wireframe===!0){if(St=b.getWireframeAttribute(G),St===void 0)return;kt=2}let Gt=G.drawRange,Ft=G.attributes.position,re=Gt.start*kt,_e=(Gt.start+Gt.count)*kt;lt!==null&&(re=Math.max(re,lt.start*kt),_e=Math.min(_e,(lt.start+lt.count)*kt)),St!==null?(re=Math.max(re,0),_e=Math.min(_e,St.count)):Ft!=null&&(re=Math.max(re,0),_e=Math.min(_e,Ft.count));let Be=_e-re;if(Be<0||Be===1/0)return;yt.setup(B,W,Et,G,St);let Re,Me=Mt;if(St!==null&&(Re=A.get(St),Me=Vt,Me.setIndex(Re)),B.isMesh)W.wireframe===!0?(Z.setLineWidth(W.wireframeLinewidth*we()),Me.setMode(D.LINES)):Me.setMode(D.TRIANGLES);else if(B.isLine){let zt=W.linewidth;zt===void 0&&(zt=1),Z.setLineWidth(zt*we()),B.isLineSegments?Me.setMode(D.LINES):B.isLineLoop?Me.setMode(D.LINE_LOOP):Me.setMode(D.LINE_STRIP)}else B.isPoints?Me.setMode(D.POINTS):B.isSprite&&Me.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Me.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let zt=B._multiDrawStarts,De=B._multiDrawCounts,ue=B._multiDrawCount,bn=St?A.get(St).bytesPerElement:1,Js=rt.get(W).currentProgram.getUniforms();for(let Sn=0;Sn<ue;Sn++)Js.setValue(D,"_gl_DrawID",Sn),Me.render(zt[Sn]/bn,De[Sn])}else if(B.isInstancedMesh)Me.renderInstances(re,Be,B.count);else if(G.isInstancedBufferGeometry){let zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,De=Math.min(G.instanceCount,zt);Me.renderInstances(re,Be,De)}else Me.render(re,Be)};function Te(T,F,G){T.transparent===!0&&T.side===Ae&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,Xa(T,F,G),T.side=Ri,T.needsUpdate=!0,Xa(T,F,G),T.side=Ae):Xa(T,F,G)}this.compile=function(T,F,G=null){G===null&&(G=T),p=Pt.get(G),p.init(F),v.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let lt=B.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){let Et=lt[vt];Te(Et,G,B),W.add(Et)}else Te(lt,G,B),W.add(lt)}),p=v.pop(),W},this.compileAsync=function(T,F,G=null){let W=this.compile(T,F,G);return new Promise(B=>{function lt(){if(W.forEach(function(vt){rt.get(vt).currentProgram.isReady()&&W.delete(vt)}),W.size===0){B(T);return}setTimeout(lt,10)}j.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let pe=null;function Mi(T){pe&&pe(T)}function oi(){us.stop()}function Dd(){us.start()}let us=new Xm;us.setAnimationLoop(Mi),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(T){pe=T,ct.setAnimationLoop(T),T===null?us.stop():us.start()},ct.addEventListener("sessionstart",oi),ct.addEventListener("sessionend",Dd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,F,R),p=Pt.get(T,v.length),p.init(F),v.push(p),it.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),me.setFromProjectionMatrix(it,Yn,F.reversedDepth),$=this.localClippingEnabled,ce=ut.init(this.clippingPlanes,$),m=Y.get(T,_.length),m.init(),_.push(m),ct.enabled===!0&&ct.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&Hh(lt,F,-1/0,y.sortObjects)}Hh(T,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ht,gt),se=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,se&&Rt.addToRenderList(m,T),this.info.render.frame++,ce===!0&&ut.beginShadows();let G=p.state.shadowsArray;Ct.render(G,T,F),ce===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let lt=F.cameras;if(B.length>0)for(let vt=0,Et=lt.length;vt<Et;vt++){let St=lt[vt];Nd(W,B,T,St)}se&&Rt.render(T);for(let vt=0,Et=lt.length;vt<Et;vt++){let St=lt[vt];Ud(m,T,St,St.viewport)}}else B.length>0&&Nd(W,B,T,F),se&&Rt.render(T),Ud(m,T,F);R!==null&&I===0&&(pt.updateMultisampleRenderTarget(R),pt.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,F),yt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ce===!0&&ut.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Hh(T,F,G,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||me.intersectsSprite(T)){W&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(it);let vt=z.update(T),Et=T.material;Et.visible&&m.push(T,vt,Et,G,Ut.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||me.intersectsObject(T))){let vt=z.update(T),Et=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ut.copy(vt.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(it)),Array.isArray(Et)){let St=vt.groups;for(let kt=0,Gt=St.length;kt<Gt;kt++){let Ft=St[kt],re=Et[Ft.materialIndex];re&&re.visible&&m.push(T,vt,re,G,Ut.z,Ft)}}else Et.visible&&m.push(T,vt,Et,G,Ut.z,null)}}let lt=T.children;for(let vt=0,Et=lt.length;vt<Et;vt++)Hh(lt[vt],F,G,W)}function Ud(T,F,G,W){let B=T.opaque,lt=T.transmissive,vt=T.transparent;p.setupLightsView(G),ce===!0&&ut.setGlobalState(y.clippingPlanes,G),W&&Z.viewport(P.copy(W)),B.length>0&&Wa(B,F,G),lt.length>0&&Wa(lt,F,G),vt.length>0&&Wa(vt,F,G),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Nd(T,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new li(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Pr:Qn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let lt=p.state.transmissionRenderTarget[W.id],vt=W.viewport||P;lt.setSize(vt.z*y.transmissionResolutionScale,vt.w*y.transmissionResolutionScale);let Et=y.getRenderTarget(),St=y.getActiveCubeFace(),kt=y.getActiveMipmapLevel();y.setRenderTarget(lt),y.getClearColor(V),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),se&&Rt.render(G);let Gt=y.toneMapping;y.toneMapping=Ni;let Ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ce===!0&&ut.setGlobalState(y.clippingPlanes,W),Wa(T,G,W),pt.updateMultisampleRenderTarget(lt),pt.updateRenderTargetMipmap(lt),j.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let _e=0,Be=F.length;_e<Be;_e++){let Re=F[_e],Me=Re.object,zt=Re.geometry,De=Re.material,ue=Re.group;if(De.side===Ae&&Me.layers.test(W.layers)){let bn=De.side;De.side=un,De.needsUpdate=!0,Fd(Me,G,W,zt,De,ue),De.side=bn,De.needsUpdate=!0,re=!0}}re===!0&&(pt.updateMultisampleRenderTarget(lt),pt.updateRenderTargetMipmap(lt))}y.setRenderTarget(Et,St,kt),y.setClearColor(V,X),Ft!==void 0&&(W.viewport=Ft),y.toneMapping=Gt}function Wa(T,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,lt=T.length;B<lt;B++){let vt=T[B],Et=vt.object,St=vt.geometry,kt=vt.group,Gt=vt.material;Gt.allowOverride===!0&&W!==null&&(Gt=W),Et.layers.test(G.layers)&&Fd(Et,F,G,St,Gt,kt)}}function Fd(T,F,G,W,B,lt){T.onBeforeRender(y,F,G,W,B,lt),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,F,G,W,T,lt),B.transparent===!0&&B.side===Ae&&B.forceSinglePass===!1?(B.side=un,B.needsUpdate=!0,y.renderBufferDirect(G,F,W,B,T,lt),B.side=Ri,B.needsUpdate=!0,y.renderBufferDirect(G,F,W,B,T,lt),B.side=Ae):y.renderBufferDirect(G,F,W,B,T,lt),T.onAfterRender(y,F,G,W,B,lt)}function Xa(T,F,G){F.isScene!==!0&&(F=At);let W=rt.get(T),B=p.state.lights,lt=p.state.shadowsArray,vt=B.state.version,Et=q.getParameters(T,B.state,lt,F,G),St=q.getProgramCacheKey(Et),kt=W.programs;W.environment=T.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(T.isMeshStandardMaterial?Ht:Wt).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",Q),kt=new Map,W.programs=kt);let Gt=kt.get(St);if(Gt!==void 0){if(W.currentProgram===Gt&&W.lightsStateVersion===vt)return Od(T,Et),Gt}else Et.uniforms=q.getUniforms(T),T.onBeforeCompile(Et,y),Gt=q.acquireProgram(Et,St),kt.set(St,Gt),W.uniforms=Et.uniforms;let Ft=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=ut.uniform),Od(T,Et),W.needsLights=ax(T),W.lightsStateVersion=vt,W.needsLights&&(Ft.ambientLightColor.value=B.state.ambient,Ft.lightProbe.value=B.state.probe,Ft.directionalLights.value=B.state.directional,Ft.directionalLightShadows.value=B.state.directionalShadow,Ft.spotLights.value=B.state.spot,Ft.spotLightShadows.value=B.state.spotShadow,Ft.rectAreaLights.value=B.state.rectArea,Ft.ltc_1.value=B.state.rectAreaLTC1,Ft.ltc_2.value=B.state.rectAreaLTC2,Ft.pointLights.value=B.state.point,Ft.pointLightShadows.value=B.state.pointShadow,Ft.hemisphereLights.value=B.state.hemi,Ft.directionalShadowMap.value=B.state.directionalShadowMap,Ft.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ft.spotShadowMap.value=B.state.spotShadowMap,Ft.spotLightMatrix.value=B.state.spotLightMatrix,Ft.spotLightMap.value=B.state.spotLightMap,Ft.pointShadowMap.value=B.state.pointShadowMap,Ft.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Gt,W.uniformsList=null,Gt}function Bd(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Od(T,F){let G=rt.get(T);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function rx(T,F,G,W,B){F.isScene!==!0&&(F=At),pt.resetTextureUnits();let lt=F.fog,vt=W.isMeshStandardMaterial?F.environment:null,Et=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:vs,St=(W.isMeshStandardMaterial?Ht:Wt).get(W.envMap||vt),kt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Gt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!G.morphAttributes.position,re=!!G.morphAttributes.normal,_e=!!G.morphAttributes.color,Be=Ni;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Be=y.toneMapping);let Re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Me=Re!==void 0?Re.length:0,zt=rt.get(W),De=p.state.lights;if(ce===!0&&($===!0||T!==M)){let on=T===M&&W.id===S;ut.setState(W,T,on)}let ue=!1;W.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==De.state.version||zt.outputColorSpace!==Et||B.isBatchedMesh&&zt.batching===!1||!B.isBatchedMesh&&zt.batching===!0||B.isBatchedMesh&&zt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&zt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&zt.instancing===!1||!B.isInstancedMesh&&zt.instancing===!0||B.isSkinnedMesh&&zt.skinning===!1||!B.isSkinnedMesh&&zt.skinning===!0||B.isInstancedMesh&&zt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&zt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&zt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&zt.instancingMorph===!1&&B.morphTexture!==null||zt.envMap!==St||W.fog===!0&&zt.fog!==lt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ut.numPlanes||zt.numIntersection!==ut.numIntersection)||zt.vertexAlphas!==kt||zt.vertexTangents!==Gt||zt.morphTargets!==Ft||zt.morphNormals!==re||zt.morphColors!==_e||zt.toneMapping!==Be||zt.morphTargetsCount!==Me)&&(ue=!0):(ue=!0,zt.__version=W.version);let bn=zt.currentProgram;ue===!0&&(bn=Xa(W,F,B));let Js=!1,Sn=!1,po=!1,Ue=bn.getUniforms(),In=zt.uniforms;if(Z.useProgram(bn.program)&&(Js=!0,Sn=!0,po=!0),W.id!==S&&(S=W.id,Sn=!0),Js||M!==T){Z.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ue.setValue(D,"projectionMatrix",T.projectionMatrix),Ue.setValue(D,"viewMatrix",T.matrixWorldInverse);let gn=Ue.map.cameraPosition;gn!==void 0&&gn.setValue(D,wt.setFromMatrixPosition(T.matrixWorld)),J.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Sn=!0,po=!0)}if(B.isSkinnedMesh){Ue.setOptional(D,B,"bindMatrix"),Ue.setOptional(D,B,"bindMatrixInverse");let on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ue.setValue(D,"boneTexture",on.boneTexture,pt))}B.isBatchedMesh&&(Ue.setOptional(D,B,"batchingTexture"),Ue.setValue(D,"batchingTexture",B._matricesTexture,pt),Ue.setOptional(D,B,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",B._indirectTexture,pt),Ue.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",B._colorsTexture,pt));let Pn=G.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&ot.update(B,G,bn),(Sn||zt.receiveShadow!==B.receiveShadow)&&(zt.receiveShadow=B.receiveShadow,Ue.setValue(D,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(In.envMap.value=St,In.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(In.envMapIntensity.value=F.environmentIntensity),Sn&&(Ue.setValue(D,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&ox(In,po),lt&&W.fog===!0&&et.refreshFogUniforms(In,lt),et.refreshMaterialUniforms(In,W,O,tt,p.state.transmissionRenderTarget[T.id]),Br.upload(D,Bd(zt),In,pt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Br.upload(D,Bd(zt),In,pt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ue.setValue(D,"center",B.center),Ue.setValue(D,"modelViewMatrix",B.modelViewMatrix),Ue.setValue(D,"normalMatrix",B.normalMatrix),Ue.setValue(D,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let on=W.uniformsGroups;for(let gn=0,Wh=on.length;gn<Wh;gn++){let fs=on[gn];Jt.update(fs,bn),Jt.bind(fs,bn)}}return bn}function ox(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function ax(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,G){let W=rt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),rt.get(T.texture).__webglTexture=F,rt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let G=rt.get(T);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let lx=D.createFramebuffer();this.setRenderTarget=function(T,F=0,G=0){R=T,w=F,I=G;let W=!0,B=null,lt=!1,vt=!1;if(T){let St=rt.get(T);if(St.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(St.__webglFramebuffer===void 0)pt.setupRenderTarget(T);else if(St.__hasExternalTextures)pt.rebindTextures(T,rt.get(T.texture).__webglTexture,rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ft=T.depthTexture;if(St.__boundDepthTexture!==Ft){if(Ft!==null&&rt.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(T)}}let kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(vt=!0);let Gt=rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?B=Gt[F][G]:B=Gt[F],lt=!0):T.samples>0&&pt.useMultisampledRTT(T)===!1?B=rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?B=Gt[G]:B=Gt,P.copy(T.viewport),N.copy(T.scissor),k=T.scissorTest}else P.copy(_t).multiplyScalar(O).floor(),N.copy(Dt).multiplyScalar(O).floor(),k=Zt;if(G!==0&&(B=lx),Z.bindFramebuffer(D.FRAMEBUFFER,B)&&W&&Z.drawBuffers(T,B),Z.viewport(P),Z.scissor(N),Z.setScissorTest(k),lt){let St=rt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,G)}else if(vt){let St=F;for(let kt=0;kt<T.textures.length;kt++){let Gt=rt.get(T.textures[kt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+kt,Gt.__webglTexture,G,St)}}else if(T!==null&&G!==0){let St=rt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,St.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(T,F,G,W,B,lt,vt,Et=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){Z.bindFramebuffer(D.FRAMEBUFFER,St);try{let kt=T.textures[Et],Gt=kt.format,Ft=kt.type;if(!J.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&G>=0&&G<=T.height-B&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(F,G,W,B,Lt.convert(Gt),Lt.convert(Ft),lt))}finally{let kt=R!==null?rt.get(R).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,F,G,W,B,lt,vt,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(F>=0&&F<=T.width-W&&G>=0&&G<=T.height-B){Z.bindFramebuffer(D.FRAMEBUFFER,St);let kt=T.textures[Et],Gt=kt.format,Ft=kt.type;if(!J.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,re),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(F,G,W,B,Lt.convert(Gt),Lt.convert(Ft),0);let _e=R!==null?rt.get(R).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,_e);let Be=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dm(D,Be,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,re),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(re),D.deleteSync(Be),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,G=0){let W=Math.pow(2,-G),B=Math.floor(T.image.width*W),lt=Math.floor(T.image.height*W),vt=F!==null?F.x:0,Et=F!==null?F.y:0;pt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,vt,Et,B,lt),Z.unbindTexture()};let cx=D.createFramebuffer(),hx=D.createFramebuffer();this.copyTextureToTexture=function(T,F,G=null,W=null,B=0,lt=null){lt===null&&(B!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=B,B=0):lt=0);let vt,Et,St,kt,Gt,Ft,re,_e,Be,Re=T.isCompressedTexture?T.mipmaps[lt]:T.image;if(G!==null)vt=G.max.x-G.min.x,Et=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,kt=G.min.x,Gt=G.min.y,Ft=G.isBox3?G.min.z:0;else{let Pn=Math.pow(2,-B);vt=Math.floor(Re.width*Pn),Et=Math.floor(Re.height*Pn),T.isDataArrayTexture?St=Re.depth:T.isData3DTexture?St=Math.floor(Re.depth*Pn):St=1,kt=0,Gt=0,Ft=0}W!==null?(re=W.x,_e=W.y,Be=W.z):(re=0,_e=0,Be=0);let Me=Lt.convert(F.format),zt=Lt.convert(F.type),De;F.isData3DTexture?(pt.setTexture3D(F,0),De=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pt.setTexture2DArray(F,0),De=D.TEXTURE_2D_ARRAY):(pt.setTexture2D(F,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let ue=D.getParameter(D.UNPACK_ROW_LENGTH),bn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Js=D.getParameter(D.UNPACK_SKIP_PIXELS),Sn=D.getParameter(D.UNPACK_SKIP_ROWS),po=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Re.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Re.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);let Ue=T.isDataArrayTexture||T.isData3DTexture,In=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Pn=rt.get(T),on=rt.get(F),gn=rt.get(Pn.__renderTarget),Wh=rt.get(on.__renderTarget);Z.bindFramebuffer(D.READ_FRAMEBUFFER,gn.__webglFramebuffer),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wh.__webglFramebuffer);for(let fs=0;fs<St;fs++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rt.get(T).__webglTexture,B,Ft+fs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,lt,Be+fs)),D.blitFramebuffer(kt,Gt,vt,Et,re,_e,vt,Et,D.DEPTH_BUFFER_BIT,D.NEAREST);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||rt.has(T)){let Pn=rt.get(T),on=rt.get(F);Z.bindFramebuffer(D.READ_FRAMEBUFFER,cx),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,hx);for(let gn=0;gn<St;gn++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pn.__webglTexture,B,Ft+gn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pn.__webglTexture,B),In?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,lt,Be+gn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,lt),B!==0?D.blitFramebuffer(kt,Gt,vt,Et,re,_e,vt,Et,D.COLOR_BUFFER_BIT,D.NEAREST):In?D.copyTexSubImage3D(De,lt,re,_e,Be+gn,kt,Gt,vt,Et):D.copyTexSubImage2D(De,lt,re,_e,kt,Gt,vt,Et);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else In?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(De,lt,re,_e,Be,vt,Et,St,Me,zt,Re.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(De,lt,re,_e,Be,vt,Et,St,Me,Re.data):D.texSubImage3D(De,lt,re,_e,Be,vt,Et,St,Me,zt,Re):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,lt,re,_e,vt,Et,Me,zt,Re.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,lt,re,_e,Re.width,Re.height,Me,Re.data):D.texSubImage2D(D.TEXTURE_2D,lt,re,_e,vt,Et,Me,zt,Re);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Js),D.pixelStorei(D.UNPACK_SKIP_ROWS,Sn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,po),lt===0&&F.generateMipmaps&&D.generateMipmap(De),Z.unbindTexture()},this.initRenderTarget=function(T){rt.get(T).__webglFramebuffer===void 0&&pt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?pt.setTextureCube(T,0):T.isData3DTexture?pt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?pt.setTexture2DArray(T,0):pt.setTexture2D(T,0),Z.unbindTexture()},this.resetState=function(){w=0,I=0,R=null,Z.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Qm=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],fb=18e4,t0=6e5,db=1800,Bi=n=>`last-floe/v16/${n}/`,kr=[],be={},Vr=new Map,Jm,Ma=0,vf=0,e0=0,Mf=!1,n0=new Set,i0=()=>{},Km=()=>n0.forEach(n=>n()),Ds=()=>kr.filter(n=>n.connected),pb=()=>Jm||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=30",e.onload=n,e.onerror=()=>{Jm=null,t()},document.head.append(e)});async function s0(){if(!kr.length){try{await pb()}catch{setTimeout(s0,2e3);return}kr.length||(kr=Qm.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{be.code&&r0(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{if(r.endsWith("/f")){let u=r.split("/")[3];if(be.code&&r.startsWith(Bi(be.code))&&u!==be.pid&&o.length<3e3)try{i0(u,JSON.parse(o.toString()))}catch{}return}let a=be.code,l=r.split("/")[3];if(!a||!r.startsWith(Bi(a))||l===be.pid)return;if(!o.length){Vr.delete(l)&&Km();return}if(o.length>9e3)return;let c;try{c=JSON.parse(o.toString())}catch{return}if(!c||typeof c.p!="object"||!c.p||c.p.pid!==l||!Number.isFinite(c.t))return;let h=Vr.get(l);h&&c.t<=h.t||(Vr.set(l,{p:c.p,t:c.t,at:h?Date.now():Math.min(Date.now(),Math.max(c.t,Date.now()-t0))}),Km())}),s}))}}function r0(n){n.subscribe(Bi(be.code)+"+/f",{qos:0}),n.subscribe(Bi(be.code)+"+",{qos:0},t=>{!t&&!Ma&&(Ma=Date.now())}),Kc([n])}function Kc(n=Ds()){if(!be.code||!be.pid)return;vf=Math.max(vf+1,Date.now()),e0=Date.now();let t=JSON.stringify({t:vf,p:be});for(let e of n)e.publish(Bi(be.code)+be.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:db}}:{}})}function mb(){Mf||(Mf=!0,setTimeout(()=>{Mf=!1,Kc()},4))}setInterval(()=>{be.code&&Date.now()-e0>2500&&Kc()},1e3);var jm=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){jm=Date.now();return}Date.now()-jm>6e3?kr.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):Kc()});s0();var ti={fast(n){if(!be.code||!be.pid)return;let t=JSON.stringify(n);for(let e of Ds().slice(0,3))e.publish(Bi(be.code)+be.pid+"/f",t,{qos:0})},onFast:n=>{i0=n},ready:Promise.resolve(!0),live:()=>!0,up:()=>Ds().length>0,connected:()=>Ds().length>0&&Ma>0&&Date.now()-Ma>2500,relays:()=>Ds().length,status:()=>Qm.map((n,t)=>[new URL(n).hostname,!!kr[t]?.connected]),onChange:n=>n0.add(n),publish(n){let t=be.code;if(t&&"code"in n&&n.code!==t)for(let e of Ds())e.publish(Bi(t)+be.pid,"",{qos:0,retain:!0}),e.unsubscribe([Bi(t)+"+",Bi(t)+"+/f"]);Object.assign(be,n);for(let e in be)be[e]===null&&delete be[e];be.code!==t?(Vr.clear(),Ma=0,be.code&&Ds().forEach(r0)):be.code&&mb()},age:n=>{let t=Vr.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...Vr.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?t0:fb)).map(t=>t.p)}};var ba=[],jc=[],bf={},o0=n=>"tex/"+n+".webp?v=30";function Sf(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=o0(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=o0(n)})}function ei(n,t){if(bf[n])return bf[n];let e=bf[n]=new Xe;return e.wrapS=e.wrapT=es,e.anisotropy=8,t&&(e.colorSpace=Oe),jc.push(e),ba.push(Sf(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}var Hr=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c"],Gr=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}];var wf=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["phones","Headphones",3],["chef","Chef hat",4],["top","Top hat",5],["cowboy","Cowboy hat",7],["viking","Viking",8],["pirate","Pirate",10],["crown","Crown",12],["wizard","Wizard",14],["shark","Shark bite",18],["halo","Halo",22]],Tf=[["solid","Plain",0],["stripe","Stripes",1],["dots","Dots",3],["check","Checks",6],["zig","Zigzag",9],["candy","Candy cane",13],["race","Racing stripe",17]],Ef=[["none","Nothing",0],["shades","Sunglasses",2],["pack","Backpack",4],["cape","Cape",7],["shell","Turtle shell",11],["jet","Jetpack",16],["wings","Wings",25]];var q2={map:[0,Gr.length-1],maps:[0,(1<<Gr.length)-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],mtn:[0,4],cup:[1,8],len:[0,2],game:[0,2]},Qc={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7};function Bn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ae,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=a0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=a0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function a0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function l0(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let _=0,v=a.length;_<v;_++){let y=a[_],E=n.attributes[y];l[y]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let w=n.morphAttributes[y];w&&(c[y]||(c[y]=[]),w.forEach((I,R)=>{let S=new I.array.constructor(I.count*I.itemSize);c[y][R]=new I.constructor(S,I.itemSize,I.normalized)}))}let f=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=f*x;for(let _=0;_<r;_++){let v=i?i.getX(_):_,y="";for(let E=0,w=a.length;E<w;E++){let I=a[E],R=n.getAttribute(I),S=R.itemSize;for(let M=0;M<S;M++)y+=`${~~(R[u[M]](v)*x+m)},`}if(y in e)h.push(e[y]);else{for(let E=0,w=a.length;E<w;E++){let I=a[E],R=n.getAttribute(I),S=n.morphAttributes[I],M=R.itemSize,P=l[I],N=c[I];for(let k=0;k<M;k++){let V=u[k],X=d[k];if(P[X](o,R[V](v)),S)for(let H=0,tt=S.length;H<tt;H++)N[H][X](o,S[H][V](v))}}e[y]=o,h.push(o),o++}}let p=n.clone();for(let _ in n.attributes){let v=l[_];if(p.setAttribute(_,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),_ in c)for(let y=0;y<c[_].length;y++){let E=c[_][y];p.morphAttributes[_][y]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(h),p}var Sa=new L;function On(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Sa.copy(t),Sa[i]=0,Sa.normalize();let c=.5*o/(o+a),h=1-Sa.angleTo(n)/l;return Math.sign(Sa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Oi=class n extends cn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[_+0]=On(x,c,"z","y",r,i),f[_+1]=1-On(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-On(x,c,"z","y",r,i),f[_+1]=1-On(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-On(x,c,"x","z",r,t),f[_+1]=On(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[_+0]=1-On(x,c,"x","z",r,t),f[_+1]=1-On(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[_+0]=1-On(x,c,"x","y",r,t),f[_+1]=1-On(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=On(x,c,"x","y",r,t),f[_+1]=1-On(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var aE=1/120;function wa(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function gb(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*wa(n.shape,e/s,i/s)&&s>n.hole}var c0=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>gb(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);var Us={near:!0,mirror:!0},Cf=new Set,th=new Map,u0=null,f0=n=>{u0=n};function Ta(n,t,e={}){let i=new Fe;return i.geo=n,i.mat=t,i.o=e,i}var eh=n=>(Cf.add(n),n),Rf=n=>Cf.delete(n),Af=new Map,d0=.76;function p0(n){d0=n;for(let t of Af.values())t.color.copy(t.src.color).multiplyScalar(n)}function xb(n){let t=Af.get(n);return t||(t=new Ee({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),t.src=n,t.color.copy(n.color).multiplyScalar(d0),Af.set(n,t)),t}function h0(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=th.get(s);return r||(r=new ss(n,i?xb(t):t,32),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Zu),r.castShadow=!i&&!!e.cast,r.take=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),u0.add(r),th.set(s,r),r)}function m0(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?Us.near?n.geo.hi:n.geo.lo:n.geo,i=h0(e,n.mat,n.o,!1);if(i.count<32&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=h0(e,n.mat,n.o,!0);s.count<32&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)m0(e,t)}}function If(){for(let n of th.values())n.count=0;for(let n of Cf)n.visible&&(n.updateMatrixWorld(!0),m0(n,Us.mirror&&n.mirror!==!1&&!n.off&&n.position.y>-.05));for(let n of th.values())n.visible=n.count>0,n.receiveShadow=n.take&&Us.near,n.count&&(n.instanceMatrix.needsUpdate=!0)}var T0={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},g0=20,E0=document.getElementById("view"),zs=matchMedia("(pointer:coarse)").matches,_b=new Zc({canvas:E0,antialias:!0,powerPreference:"high-performance"}),ke=_b;ke.toneMapping=lc;ke.toneMappingExposure=.95;ke.shadowMap.enabled=!0;ke.shadowMap.type=da;ke.shadowMap.autoUpdate=!1;var Se=new ko,jt=new te;Se.add(jt);f0(jt);var ze=new je(50,1,.3,900);Se.fog=new zo("#dfeaf1",1e5,2e5);var Ke=new ua;Ke.castShadow=!0;Ke.shadow.mapSize.set(zs?1024:2048,zs?1024:2048);Ke.shadow.bias=-4e-4;Ke.shadow.normalBias=.03;Ke.shadow.radius=3;Object.assign(Ke.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Se.add(Ke,Ke.target);var A0=ei("ice_c",1),yb=ei("ice_d"),ks=ei("ice_n"),vb=ei("water_n"),C0=new $t({map:A0,roughnessMap:yb,normalMap:ks,normalScale:new K(.7,.7),roughness:1,transparent:!0}),ah=document.createElement("canvas");ah.width=ah.height=512;var Ca=ah.getContext("2d");Ca.fillStyle="#000";Ca.fillRect(0,0,512,512);Ca.lineCap="round";var mh=new Nn(ah);mh.generateMipmaps=!1;mh.minFilter=ln;var Mb=0,Nf=!1;function bb(){Ca.fillStyle="#000",Ca.fillRect(0,0,512,512),Nf=!0}C0.onBeforeCompile=n=>{n.uniforms.uTrk={value:mh},n.uniforms.uAmb=He.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var R0=new Ee({map:A0}),Sb=new ft("#4c8ea0"),wb=new $t({vertexColors:!0,normalMap:ks,normalScale:new K(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:Ae}),lh=new $t({color:"#a9dbe8",normalMap:ks,normalScale:new K(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),He={amb:{value:new ft},t:{value:0},shelf:{value:new ft},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new ye(0,0,-99,0))}},Of=new $t({roughness:.07,metalness:0,normalMap:vb,transparent:!0,normalScale:new K(.55,.55)});Of.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:He.t,uShelf:He.shelf,uR:He.R,uHole:He.hole,uSq:He.sq,uRip:He.rip,uRipOn:He.on,uAmb:He.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var gh=new Kt(new Ss(0,200,96,24).rotateX(-Math.PI/2),Of);gh.position.y=-.42;gh.receiveShadow=!1;gh.renderOrder=-1;Se.add(gh);var Tb=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},Eb=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function x0(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),l=Math.max(1,Math.ceil((e-t)/.6)),c=[],h=[],u=[],d=(R,S,M)=>(R===r?R:R*wa(n,Math.cos(S),Math.sin(S)))*(1+(M?Eb(S):0));for(let R=0;R<=l;R++)for(let S=0;S<=a;S++){let M=i+(s-i)*S/a,P=d(t+(e-t)*R/l,M,R===l||R===0&&t>0),N=Math.cos(M)*P,k=Math.sin(M)*P;if(c.push(N,R===l||R===0&&t>0?-.03:0,k),h.push(N/g0+.5,-k/g0+.5),R<l&&S<a){let V=R*(a+1)+S,X=V+a+1;u.push(V,V+1,X,X,V+1,X+1)}}let f=new ae;f.setAttribute("position",new Bt(c,3)),f.setAttribute("uv",new Bt(h,2)),f.setIndex(u),f.computeVertexNormals();let g=[],x=[],m=[],p=[],_=R=>{let S=[0,-.09,-.3,-.55,-1.1],M=g.length/3,P=R.length;S.forEach((N,k)=>R.forEach(([V,X,H,tt,O],ht)=>{let gt=k?(Tb(ht*7.3+k*3.1+O)-.45)*.13+(k>2?.22*(k-2):0):0;g.push(V+H*gt,N-.03,X+tt*gt),x.push(ht*.05,N*.4);let _t=[.95,.72,.42,.3,.2][k];if(m.push(_t*.62,_t*.93,_t),k&&ht<P-1){let Dt=M+(k-1)*P+ht,Zt=Dt+P;p.push(Dt,Dt+1,Zt,Zt,Dt+1,Zt+1)}}))},v=(R,S)=>Array.from({length:a*2+1},(M,P)=>{let N=i+(s-i)*P/a/2,k=d(R,N,!0);return[Math.cos(N)*k,Math.sin(N)*k,S*Math.cos(N),S*Math.sin(N),P===a*2&&o?-P*7.3:0]});if(_(v(e,1)),t>0&&_(v(t,-1)),!o)for(let R of[i,s])_(Array.from({length:6},(M,P)=>{let N=d(t+(e-t)*P/5,R,P===0||P===5);return[Math.cos(R)*N,Math.sin(R)*N,0,0,0]}));let y=new ae;y.setAttribute("position",new Bt(g,3)),y.setAttribute("uv",new Bt(x,2)),y.setAttribute("color",new Bt(m,3)),y.setIndex(p),y.computeVertexNormals();let E=new te,w=new Kt(f,C0),I=new Kt(y,wb);if(w.receiveShadow=!0,E.add(w,I),o){let R=new Kt(f,R0);R.position.y=-2.2,R.scale.set(1,1,1),E.add(R)}return E}var I0=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},nh,Pf=[],ls,fn=Gr[0],Yr=7,Ff=[],Bs;function Ab(n){let t=new jn(1,5),e=t.attributes.position,i=new L;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,l=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*l*n.r,Math.max(-.1,i.y*l*n.r*1.25+.1),i.z*l*n.r)}t.computeVertexNormals();let s=new Kt(t,lh);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function zf(n,t,e,i){let s=Yr,r=fn;if(fn=Gr[n],Yr=e,nh&&I0(nh),nh=x0(fn.shape,fn.hole,e,0,Math.PI*2,fn.hole,!0),jt.add(nh),i||bb(),Pf.forEach(o=>{jt.remove(o),o.geometry.dispose()}),Pf=c0(fn,t,e).map(Ab),Pf.forEach(o=>jt.add(o)),i&&r===fn&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let l=Math.min(a,o+.32+Math.random()*.4);a-l<.2&&(l=a);let c=x0(fn.shape,e,s,o,l,fn.hole,!1),h=(o+l)/2;Se.add(c),Ff.push({g:c,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=l}}He.R.value=e,He.hole.value=fn.hole,He.sq.value={circle:0,square:1,trefoil:2}[fn.shape],_h(fn.sky)}var ch=new Ee({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});function P0(n){if(ls&&(jt.remove(ls),ls.geometry.dispose(),ls=null),!n)return;let t=[],e=[],i=150;for(let r=0;r<i;r++){let o=t.length/3;for(let a of[0,.55])for(let l of[-.03,.03]){let c=(r+a)/i*2*Math.PI,h=n*wa(fn.shape,Math.cos(c),Math.sin(c))+l*.8;t.push(Math.cos(c)*h,.012,Math.sin(c)*h)}e.push(o,o+2,o+1,o+1,o+2,o+3)}let s=new ae;s.setAttribute("position",new Bt(t,3)),s.setIndex(e),ls=new Kt(s,ch),ch.side=Ae,ls.renderOrder=3,jt.add(ls)}var Cb=new Or(ke),Aa={},xh=Promise.resolve();function _h(n){if(n===Bs)return;Bs=n;let t=T0[n];Ke.color.set(t.c),Ke.intensity=t.i,Ke.position.set(...t.sun).normalize().multiplyScalar(36),Of.color.set(t.water),He.shelf.value.set(t.shelf),He.amb.value.set(t.amb).multiplyScalar(t.lit),R0.color.copy(Sb).multiplyScalar(t.lit),p0(t.lit*.8),Se.environmentIntensity=t.env;let e=i=>{Bs===n&&(sh||(Se.background=bt.bg||i.t),Se.environment=i.e)};return Aa[n]?e(Aa[n]):(Se.background||(Se.background=new ft("#8fb4d0")),xh=Sf(n).then(i=>{let s=new Xe(i);s.needsUpdate=!0,s.mapping=Rr,s.colorSpace=Oe,Aa[n]={t:s,e:Cb.fromEquirectangular(s).texture},e(Aa[n])}))}var ii=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new jn(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),l=t.getY(o),c=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(c*4)+.12*Math.sin(l*9+a*6);t.setXYZ(o,a*h,Math.min(l*.5,.34)*h,c*h)}n.computeVertexNormals();let e=new $t({color:"#dff0f6",normalMap:ks,normalScale:new K(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=He.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=zs?80:130,s=new ss(n,e,i),r=new Fe;for(let o=0;o<i;o++){let a=ii()*6.283,l=13.5+Math.pow(ii(),1.5)*50,c=.12+Math.pow(ii(),3)*1.1;r.position.set(Math.cos(a)*l,-.44,Math.sin(a)*l),r.scale.set(c,c*(.6+ii()*.6),c*(.6+ii()*.7)),r.rotation.y=ii()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Se.add(s)}{let n=new $t({vertexColors:!0,normalMap:ks,normalScale:new K(1.5,1.5),roughness:.5}),t=new ft("#1f8ea0"),e=new ft("#9fd3e6"),i=new ft("#f3f8fb"),s=new ft;for(let r=0;r<6;r++){let o=new jn(1,zs?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=l0(o,1e-4);let a=o.attributes.position,l=[],c=r*3.7,h=new L,u=new fe(new Float32Array(a.count*2),2);o.setAttribute("uv",u);for(let m=0;m<a.count;m++){h.fromBufferAttribute(a,m);let p=0,_=1,v=1.7;for(let R=0;R<5;R++)p+=_*(1-Math.abs(Math.sin(h.x*v+c+R)*Math.cos(h.z*v*1.1+c*2-R)+.5*Math.sin(h.y*v*1.4+R+c))),_*=.5,v*=2.03;let y=.62+.34*p,E=.75+.75*Math.max(0,Math.sin(h.x*1.9+c)*.6+.5),w=h.y>0?h.y*y*E:h.y*.03;a.setXYZ(m,h.x*y,w,h.z*y);let I=Math.round(w*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,Ur.smoothstep(w,-.02,.05)).lerp(i,Ur.smoothstep(w,.05,.3)-I),l.push(s.r,s.g,s.b),u.setXY(m,h.x*y*1.2+h.z,w*1.2)}o.setAttribute("color",new Bt(l,3)),o.computeVertexNormals();let d=r/6*6.283+ii()*.7,f=62+ii()*55,g=5+ii()*7,x=new Kt(o,n);x.position.set(Math.cos(d)*f,-.7,Math.sin(d)*f),x.scale.set(g,g*(.7+ii()*.5),g),x.rotation.y=ii()*6,Se.add(x)}}var Rb=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Nn(n)})(),L0=new Ee({map:Rb,transparent:!0,depthWrite:!1,toneMapped:!1}),Ib=new hn(1.25,1.25).rotateX(-Math.PI/2);function D0(){let n=eh(Ta(Ib,L0,{order:1}));return n.position.y=.008,n}var Pb=[],Lb=[],le=null,ni=0,U0=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new Nn(n);return e.colorSpace=Oe,e})(),hh=document.createElement("canvas");hh.width=hh.height=256;var yh=new Nn(hh);yh.colorSpace=Oe;yh.anisotropy=4;function N0(){let n=hh.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,l=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?l:1.6,r<2?1.6:l)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),yh.needsUpdate=!0}var Db=new Li({map:U0,transparent:!0,depthWrite:!1,toneMapped:!1});N0();document.fonts?.load?.("400 176px Bagel","?").then(N0,()=>{});var Ub=new $t({map:yh,roughness:.72}),Nb=new $t({color:"#f4f9fc",roughness:.85,normalMap:ks,normalScale:new K(.5,.5)}),fi=(n,t,e,i,s,r,o)=>{let a=new qt(n,14,10),l=a.attributes.position;for(let c=0;c<l.count;c++){let h=1+.1*Math.sin(l.getX(c)/n*5+s*9)*Math.sin(l.getZ(c)/n*4+o*7);l.setXYZ(c,l.getX(c)*t*h,l.getY(c)*e*h,l.getZ(c)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},gE=new Oi(.78,.78,.78,3,.045),zi=.39,xE=Bn([fi(.12,1.5,.24,.7,-.27,zi,-.31),fi(.1,1.7,.2,.55,.02,zi,-.34),fi(.13,1.1,.3,.9,.3,zi,-.29),fi(.09,.6,.26,1.5,.345,zi,-.04),fi(.08,.6,.22,1.3,-.35,zi,-.06),fi(.075,1.4,.24,.7,-.26,zi,.335),fi(.055,.5,1.5,.4,.385,zi-.06,-.2),fi(.05,.5,1.4,.4,-.18,zi-.05,-.385),fi(.045,.9,1.5,.4,-.29,zi-.05,.385)]),_E=Bn(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return fi(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));var F0=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new ft(n)),_0=[];var Fb=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new ft(n));function Pa(n,t,e,i,s,r=F0){for(;i--;)tn(n,t,e,di()*s*1.6,1.2+Math.random()*s,di()*s*1.6,.13,.75,r[i%6])}function kf(n=0,t=0,e=70){for(;e--;)tn(n+di()*7,3+Math.random()*2.5,t+di()*7,di()*2,1+Math.random()*2.5,di()*2,.16,2.2,F0[e%6],2.2)}var Bb=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,l=(s+1.2)/40*3.6,c=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(l)*c,Math.sin(l)*c),t.stroke()}}return new Nn(n)})(),Ob=new Ee({map:Bb,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),yE=new hn(2.7,2.7).rotateX(-Math.PI/2),y0=[];var vE=new Ss(.8,1,72).rotateX(-Math.PI/2),Lf=[];var ME=(()=>{let n=new de(.95,.74,.42,11,2),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getZ(e),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);t.setX(e,i*o),t.setZ(e,s*o),t.getY(e)>.1&&t.setY(e,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();var Df={};function Bf(n){if(Df[n])return Df[n];let t=640,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=f=>{let g=Math.sin(f*127.1+n*311.7)*43758.5453;return g-Math.floor(g)},r=23,o=t/5.2;i.translate(t/2,t/2),i.lineJoin="round";let a=Array.from({length:r},(f,g)=>[(g+(s(g)-.5)*.62)/r*6.2832,1+(g%2?.13:-.07)+(s(g+40)-.5)*.2]),l=(f,g=0)=>{i.beginPath(),a.forEach(([x,m])=>i.lineTo(Math.cos(x)*m*f*o,Math.sin(x)*m*f*o+g)),i.closePath()},c=i.createRadialGradient(0,0,o*.9,0,0,o*2.4);c.addColorStop(0,"rgba(240,250,255,.85)"),c.addColorStop(.35,"rgba(225,243,250,.32)"),c.addColorStop(1,"rgba(225,243,250,0)"),i.fillStyle=c,i.beginPath(),i.arc(0,0,o*2.45,0,7),i.fill();for(let f=0;f<17;f++){let g=(f+s(f+9)*.8)/17*6.2832,x=1,m=5+s(f+3)*5,p=1.45+s(f+70)*1.05;i.strokeStyle="rgba(248,253,255,.95)";let _=Math.cos(g)*o,v=Math.sin(g)*o;for(;x<p;){let y=x+.16+s(f*9+x*31)*.16;g+=(s(f*5+x*77)-.5)*.3;let E=Math.cos(g)*y*o,w=Math.sin(g)*y*o;if(i.lineWidth=Math.max(1,m*(1-(x-1)/(p-.95))),i.beginPath(),i.moveTo(_,v),i.lineTo(E,w),i.stroke(),s(f*3+x*13)<.4){let I=g+(s(f+x*9)-.5)*2.2;i.lineWidth*=.55,i.beginPath(),i.moveTo(E,w),i.lineTo(E+Math.cos(I)*o*.22,w+Math.sin(I)*o*.22),i.stroke()}_=E,v=w,x=y}}l(1.1),i.fillStyle="#f5fbfe",i.fill(),l(1.02),i.fillStyle="#cfeaf4",i.fill(),i.save(),l(.98),i.clip();let h=i.createLinearGradient(0,-o*1.15,0,o*.1);h.addColorStop(0,"#b9ecf5"),h.addColorStop(.45,"#4db9cd"),h.addColorStop(1,"#127a92"),i.fillStyle=h,i.fillRect(-t,-t,t*2,t*2),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let f=0;f<26;f++){let g=Math.PI+(f+s(f))/26*Math.PI,x=o*1.1;i.beginPath(),i.moveTo(Math.cos(g)*x,Math.sin(g)*x),i.lineTo(Math.cos(g)*x*.96,Math.sin(g)*x+o*.34),i.stroke()}l(.95,o*.24);let u=i.createRadialGradient(0,o*.35,0,0,o*.24,o*1.05);u.addColorStop(0,"#01161f"),u.addColorStop(.7,"#042a38"),u.addColorStop(1,"#0b4a5c"),i.fillStyle=u,i.fill(),i.lineWidth=7,i.strokeStyle="rgba(214,243,250,.75)",i.stroke(),i.lineWidth=2;for(let f=0;f<9;f++)i.strokeStyle=`rgba(150,215,230,${.12+.2*s(f+5)})`,i.beginPath(),i.ellipse((s(f)-.5)*o,o*(.05+s(f+20)*.7),o*(.1+s(f+2)*.22),o*.03,0,0,7),i.stroke();i.restore();let d=new Nn(e);return d.colorSpace=Oe,d.anisotropy=8,Df[n]=new Ee({map:d,transparent:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3})}var v0=[0,1,2].map(n=>{let t=new Di,e=5;for(let s=0;s<e;s++){let r=s/e*6.2832+n,o=.5*(.7+.5*Math.abs(Math.sin(s*3.7+n*2.1)));t[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o*.75)}return new sa(t,{depth:.15,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(-Math.PI/2)});function Vf(n,t=1,e=13){let i=new te,s=new Kt(new hn(5.2*n,5.2*n).rotateX(-Math.PI/2),Bf(t));s.position.y=.014,s.renderOrder=1,i.add(s),i.slabs=[],i.bits=[];for(let r=0;r<e;r++){let o=(r+Math.random()*.7)/e*6.2832,a=.55+Math.random()*.75,l=new Kt(v0[r%3],lh);l.castShadow=!0,Object.assign(l,{a:o,big:a,r:n*(1.1+Math.random()*.2),lean:.25+Math.random()*.55,late:Math.random()*.12}),l.rotation.order="YXZ",l.rotation.y=Math.PI/2-o,i.add(l),i.slabs.push(l)}for(let r=0;r<6;r++){let o=new Kt(v0[r%3],lh);Object.assign(o,{a:r*1.9,r:n*(.35+Math.random()*.4),k:(.3+Math.random()*.35)*n}),o.scale.setScalar(o.k),i.add(o),i.bits.push(o)}return i.set=(r,o,a)=>{i.visible=r>.01,s.rotation.y=Math.PI/2-bt.az,s.scale.setScalar(Math.max(.01,r<1?r*(1.4-.4*r):1)),i.slabs.forEach(l=>{let c=Math.min(1,Math.max(0,(o-l.late)/.34)),h=Math.sin(c*Math.PI)*.7*l.big,u=l.big*n*.74*Math.min(1,c*3)*r;l.visible=u>.02,l.scale.set(u,u,u),l.position.set(Math.cos(l.a)*l.r*(.8+.2*c)*(.5+.5*r),.02+h,Math.sin(l.a)*l.r*(.8+.2*c)*(.5+.5*r)),l.rotation.x=-l.lean*(1+(1-c)*2.4)*r}),i.bits.forEach((l,c)=>{let h=l.a+a*.12*(c%2?1:-1),u=Math.max(.01,l.k*Math.min(1,Math.max(0,(o-.9)*2))*r);l.scale.setScalar(u),l.position.set(Math.cos(h)*l.r*r,-.05*n+.03*Math.sin(a*2.1+c*2),Math.sin(h)*l.r*r),l.rotation.set(.12*Math.sin(a*1.7+c),h*2,.12*Math.cos(a*1.4+c))})},i.set(0,0,0),i}function B0(){let n=new te,t=new $t({color:"#8d99a6",roughness:.35,normalMap:ks,normalScale:new K(.25,.25)}),e=new $t({color:"#0b0a0c",roughness:.12}),i=new $t({color:"#e9edf0",roughness:.5}),s=new Ee({color:"#fff"}),r=(h,u,d,f,g,x=1,m=1,p=1,_=a)=>{let v=new Kt(h,u);return v.position.set(d,f,g),v.scale.set(x,m,p),v.castShadow=!0,_.add(v),v},o=new qt(1,28,22),a=new te;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let h of[-1,1]){r(o,e,h*.2,.72,.36,.085,.1,.06),r(o,s,h*.2-.025,.76,.41,.026,.03,.02);for(let d=0;d<3;d++){let f=r(new de(.006,.003,.34,5),i,h*.32,.5+d*.035,.43);f.rotation.z=Math.PI/2+h*(.18-d*.16)}let u=r(o,t,h*.55,.02,.12,.1,.3,.18);u.rotation.z=h*.9}let l=Vf(.76,2,9),c=new Kt(new Ss(Qc.sealR-.07,Qc.sealR,60).rotateX(-Math.PI/2),new Ee({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return c.position.y=.013,c.renderOrder=2,n.add(a,l,c),n.body=a,n.hole=l,n.warn=c,n.visible=!1,jt.add(n),n}function O0(n){n&&!le&&(le=B0()),le&&(ni>0&&!n||(le.visible=!!n,n&&(le.position.set(n[0],0,n[1]),le.at!==n[0]+","+n[1]&&(le.at=n[0]+","+n[1],le.t=0),le.soon=n[2]===0,le.warn.visible=!0,ni=0)))}function z0(){if(!le)return;le.visible=!0,ni=2.6,le.warn.visible=!1;let{x:n,z:t}=le.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;tn(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function La(){ni=0,le&&(le.visible=!1)}var k0=0,V0={value:new L(0,0,0)},Uf=new ft,Ea=0,sh=!1;function Gf(n,t){k0=n,V0.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),vh.geometry.setDrawRange(0,n===2?Xf:n===1?420:240)}function Da(n,t){let e=Math.hypot(n,t)||1;return Yr*wa(fn.shape,n/e,t/e)}var bE=[new ra([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new K(n,t)),40),new Pe(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new de(.17,.19,.05,28).translate(0,.435,0)],zb=[new $t({color:"#d8203c",roughness:.42}),new $t({color:"#f3f3ef",roughness:.5}),new $t({color:"#f3f3ef",roughness:.5})];function kb(n,t){for(let e=Lf.length;e--;){let i=Lf[e];i.t+=t;let s=i.t/.5;if(s>=1){jt.remove(i),i.material.dispose(),Lf.splice(e,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(y0=y0.filter(e=>(e.t+=t,e.t>e.life?(jt.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),_0=_0.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return jt.remove(e),Pa(e.position.x,1.7,e.position.z,34,3.4,Fb),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),Pb.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),l=(n*.55+i*.37+e.tilt)%1,c=a>1&&l<.16?Math.sin(l/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):l>.16&&l<.3?-.07*Math.sin((l-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let u=0;u<14;u++){let d=Math.random()*6.283;tn(e.position.x+Math.cos(d)*.45,.08,e.position.z+Math.sin(d)*.45,Math.cos(d)*2.4,.8+Math.random()*1.4,Math.sin(d)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+c*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-bt.az+e.tilt+c*.12*Math.sin(n*40),c*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),le?.visible&&le.hole.set(ni>0?Math.min(1,ni*1.6):Math.min(1,.2+(le.t=(le.t||0)+t)*3),le.t||1,n),le?.visible){if(ni>0){ni-=t;let e=Math.min(1,(2.6-ni)*5)*Math.min(1,Math.max(0,ni)*2.2);le.body.position.y=-1.5+1.75*e,le.body.rotation.y=Math.sin(n*5)*.5,ni<=0&&(le.visible=!1)}else le.body.position.y=le.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),le.warn.material.opacity=le.soon?.55+.4*Math.sin(n*11):.3;le.body.rotation.y||=0}if(Ea+=((k0===2?1:0)-Ea)*Math.min(1,t*1.2),Ea>.02){let e=ze.position.length(),i=Bs==="night";Uf.set(i?"#31506b":Bs==="dusk"?"#cdbcc8":"#dfeaf1"),sh=!0,Se.fog.color.copy(Uf),Se.fog.near=e-Yr*.15+(1-Ea)*60,Se.fog.far=e+Yr*.72+(1-Ea)*160,Se.background=Uf}else sh&&(sh=!1,Se.fog.near=1e5,Se.fog.far=2e5,Se.background=Aa[Bs]?.t||Se.background);Lb.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var $r=620,Xr=new Float32Array($r*3).fill(-99),uh=new Float32Array($r*2),Hf=[],M0=0;for(let n=0;n<$r;n++)Hf.push([0,0,0,0,1]);var Os=new ae;Os.setAttribute("position",new fe(Xr,3));Os.setAttribute("k",new fe(uh,2));var G0=new Float32Array($r*3).fill(1);Os.setAttribute("c",new fe(G0,3));var qr={value:600},Wf=new Er(Os,new _n({transparent:!0,depthWrite:!1,uniforms:{s:qr},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));Wf.frustumCulled=!1;Wf.renderOrder=5;Se.add(Wf);var Vb=new ft(.93,.97,1);function tn(n,t,e,i,s,r,o,a,l=bt.dust||Vb,c=7){let h=M0=(M0+1)%$r;Xr.set([n,t,e],h*3),Hf[h]=[i,s,r,a,a,c],l.toArray(G0,h*3),uh[h*2]=o,uh[h*2+1]=.8}var di=()=>Math.random()-.5;var b0=0,H0=-99;function Gb(n,t){H0=He.t.value,He.rip.value[b0=(b0+1)%4].set(n,t,He.t.value,0)}function Vs(n,t){Gb(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;tn(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var Xf=1100,W0=new Float32Array(Xf*3);for(let n=0;n<Xf;n++)W0.set([di()*34,Math.random()*14,di()*34],n*3);var qf=new ae;qf.setAttribute("position",new fe(W0,3));var vh=new Er(qf,new _n({transparent:!0,depthWrite:!1,uniforms:{t:He.t,s:qr,w:V0},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));vh.frustumCulled=!1;qf.setDrawRange(0,240);vh.renderOrder=6;Se.add(vh);var ki={t:0,b:0,r:0},S0=new L,w0=new L,bt={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},oe={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},Rn=0,dn=0,Ra=1,fh={fps:60,scale:1},Hb=devicePixelRatio||1,Yf=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],Ia=Yf.length-1,pi=1,$f="auto",Ns=.016,Fs=0,dh=0,rh=0,X0=0,oh=!1,Wb=0;function ph(n){pi=Math.max(0,Math.min(Ia,n));let t=Yf[pi];Ra=Math.min(Hb,t.pr),Us.mirror=!!t.mir,Ke.shadow.mapSize.x!==t.sh&&(Ke.shadow.mapSize.set(t.sh,t.sh),Ke.shadow.map?.dispose(),Ke.shadow.map=null),fh.level=pi}function q0(n,t){$f=n,oh=!1,X0=rh=Fs=0,Ns=.016,dh=1,ph(n==="sharp"?0:n==="smooth"?Ia-1:t!==void 0?Math.max(zs?1:0,t-1):zs?1:0)}async function Xb(){if($f!=="auto")return;let n=ke.getContext(),t=new Uint8Array(4),e=()=>{let i=performance.now();return Mh(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,t),performance.now()-i};for(;;){e();let i=[e(),e(),e(),e()].sort((r,o)=>r-o),s=i[1];if(fh.ms=s,s<10.5||pi===Ia)break;ph(s>60?Ia:pi+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}fh.onLevel?.(pi),Ns=.016,Fs=0,dh=0}function qb(n){if(!($f!=="auto"||n>.24||oh||!n)&&(Ns+=(n-Ns)*.08,!((dh+=n)<.8)&&(Fs=Ns>.0188?Fs+n:Math.max(0,Fs-n*2),!(Fs<.6)))){if(Fs=0,dh=-.4,rh&&Ns>rh*.93&&++X0>1){ph(zs?1:0),oh=!0;return}rh=Ns,pi<Ia?(ph(pi+1),fh.onLevel?.(pi)):oh=!0}}function Y0(){let n=innerWidth,t=innerHeight;n===Rn&&t===dn&&ke.getPixelRatio()===Ra||(Rn=n,dn=t,ke.setPixelRatio(Ra),ke.setSize(n,t,!1),ze.aspect=n/t)}var Wr=new je(60,1,.3,260);function Yb(n){let[t,e,i,s]=n.r,r=dn-e-s;Wr.position.set(...n.p),Wr.lookAt(...n.l),Wr.aspect=i/s,Wr.updateProjectionMatrix();let o=qr.value;qr.value=s*Ra/(2*Math.tan(Wr.fov*Math.PI/360)),ke.setScissorTest(!0),ke.setScissor(t,r,i,s),ke.setViewport(t,r,i,s),ke.info.render.frame++,ke.render(Se,Wr),ke.setScissorTest(!1),ke.setViewport(0,0,Rn,dn),qr.value=o}function Mh(n,t){Y0(),He.t.value=n;let e=Rn/dn,i=bt.mode==="lobby",s=bt.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=bt.mode==="replay"||bt.mode==="dress",l=bt.mode==="replay"?{p:.34,fov:e<1?58:40}:bt.mode==="dress"?{p:.16,fov:e<1?50:36}:bt.mode==="cards"?{p:e<1?.92:.8,fov:e<1?46:38}:s?{p:.315,fov:e<1?56:42}:bt.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};bt.intro=Math.min(1,bt.intro+t/2);let c=1-Math.exp(-t*(bt.mode==="replay"?7:2.6*Math.min(1,.3+bt.intro*1.6)));oe.p+=(l.p-oe.p)*c,oe.fov+=(l.fov-oe.fov)*c;for(let g in ki)ki[g]+=((bt.pad?bt.pad[g]:0)-ki[g])*Math.min(1,t*5);let h=Math.tan(oe.fov*Math.PI/360),u=Math.max(Yr,4.2)*(fn.shape==="square"?1.08:1.06)+.5,d=bt.mode==="cards"?Math.max(4.05/(h*e),4.6/h)*1.02:bt.mode==="replay"?e<1?8.5:7:bt.mode==="dress"?4.6:s?i?Math.max(5.7/(2*h*e)+4.1,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(u*Rn/(Rn-ki.r)/(h*e),u*Math.sin(oe.p)*(bt.pad?1.2*dn/Math.max(120,dn-ki.t-ki.b):1.42)/h)+u*.1;oe.d+=(d-oe.d)*c;let f=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):bt.az;{let g=((f-oe.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;oe.az+=g*c}oe.ty+=((bt.mode==="dress"?e<1?-.15:.6:a?.4:s?i?e<1?-1.15-(bt.lift||0)*.0062-Math.max(0,780-innerHeight)*.0062:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-oe.ty)*c,oe.tx+=((a&&bt.focus?bt.focus[0]:0)-oe.tx)*c,oe.tz+=((a&&bt.focus?bt.focus[1]:0)-oe.tz)*c,bt.shake*=Math.exp(-t*7),ze.fov=oe.fov,bt.mode==="race"?ze.view?.enabled&&ze.clearViewOffset():s&&r?ze.setViewOffset(Rn,dn,Rn*.2,0,Rn,dn):bt.mode==="cards"?ze.setViewOffset(Rn,dn,0,dn*(e<1?.075:.1),Rn,dn):bt.pad?ze.setViewOffset(Rn,dn,ki.r/2,(ki.b-ki.t)/2,Rn,dn):ze.view?.enabled&&ze.clearViewOffset(),ze.position.set(oe.tx+Math.cos(oe.az)*Math.cos(oe.p)*oe.d+di()*bt.shake,Math.sin(oe.p)*oe.d+di()*bt.shake,oe.tz+Math.sin(oe.az)*Math.cos(oe.p)*oe.d);{let g=bt.track;g?(ze.position.lerp(S0.set(...g.p),g.w),w0.set(oe.tx,oe.ty,oe.tz).lerp(S0.set(...g.l),g.w),ze.lookAt(w0),ze.fov=bt.mode==="race"?bt.fovR||60:g.fov?oe.fov+(g.fov-oe.fov)*g.w:oe.fov+9*g.w,g.roll&&ze.rotateZ(g.roll*g.w)):ze.lookAt(oe.tx,oe.ty,oe.tz)}if(ze.updateProjectionMatrix(),ih&&(jt.position.set(0,0,0),jt.rotation.set(0,0,0),bt.sunAt)){let[g,x,m]=bt.sunAt;Ke.target.position.set(g,x,m),Ke.position.set(...T0[Bs].sun).normalize().multiplyScalar(36).add(Ke.target.position)}qr.value=dn*Ra/(2*(ih?Math.tan(ze.fov*Math.PI/360):h));for(let g=0;g<$r;g++){let x=Hf[g];if(x[3]<=0)continue;let m=t*(bt.slow??1);x[3]-=m,x[1]-=(x[5]||7)*m;let p=g*3;Xr[p]+=x[0]*m,Xr[p+1]+=x[1]*m,Xr[p+2]+=x[2]*m,uh[g*2+1]=Math.max(0,x[3]/x[4])*.85,x[3]<=0&&(Xr[p+1]=-99)}Os.attributes.position.needsUpdate=Os.attributes.k.needsUpdate=Os.attributes.c.needsUpdate=!0,Ff=Ff.filter(g=>{g.t+=t;let x=Math.max(0,g.t);if(x>3.4)return I0(g.g),!1;let m=x*g.s;return g.g.position.set(g.dx*m*.9,-.02*x-Math.max(0,x-.5)**2*.22,g.dz*m*.9),g.g.rotation.set(g.rx*.12*x,0,g.rz*.12*x),!0});for(let g=0;g<2;g++)bt.dv+=(-bt.dip*70-bt.dv*7)*t/2,bt.dip+=bt.dv*t/2;ih||(jt.position.y=Math.sin(n*.7)*.022+Math.max(-.16,bt.dip)),ih||jt.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),Nf&&++Mb%3===0&&(mh.needsUpdate=!0,Nf=!1),kb(n,t),ls&&(ch.opacity=.42+.16*Math.sin(n*3)),He.on.value=n-H0<4?1:0,Us.near=s||a,If(),ke.shadowMap.needsUpdate=++Wb%Yf[pi].ev===0,ke.info.render.frame++,ke.render(Se,ze),bt.pip&&Yb(bt.pip),qb(t)}var SE=new fa,wE=new Dn(new L(0,1,0),0),TE=new L;E0.addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),400)});var ih=null,EE=new ft;async function $0(n=[],t=()=>{}){let e=()=>new Promise(a=>setTimeout(a,12));await xh;let i=0;for(let a of jc)ke.initTexture(a),t(++i/jc.length*.5),await e();let s=new te,r=new cn(.01,.01,.01);s.position.y=-30;for(let a of[Ub,Nb,Ob,new Ee({transparent:!0,depthWrite:!1,toneMapped:!1,side:Ae}),L0,ch,lh,Bf(1),Bf(2),...zb,...n]){let l=new Kt(r,a),c=new ss(r,a,1);l.castShadow=c.castShadow=!a.transparent,s.add(l,c)}s.add(new is(Db),new is(new Li({map:U0,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new Kt(r,new Ee({side:Ae,transparent:!0,depthWrite:!1,toneMapped:!1})),new Kt(r,new Ee({transparent:!0,depthWrite:!1,toneMapped:!1}))),Se.add(s),$b(),le.visible=!0;let o=bt.mode;Y0();for(let a of["aim",o])bt.mode=a,Us.near=a!=="aim",If();t(.55);try{await Promise.race([ke.compileAsync(Se,ze),new Promise(a=>setTimeout(a,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])bt.mode=a,Mh(performance.now()/1e3,0),t(a==="aim"?.9:1),await e();Se.remove(s),le.visible=!1,bt.mode=o,bt.shake=0,await Xb()}function $b(){le||(le=B0()),le.visible=!1}var Ua=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,Zb=(n,t,e)=>n+(t-n)*e,j0=n=>Math.min(1,Math.max(0,n)),yn=(n,t,e)=>(e=j0((e-n)/(t-n)),e*e*(3-2*e));function Jr(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=_=>n[Math.min(n.length-1,Math.max(0,_))],[s,r]=i(e),[o,a]=i(e+1),[l,c]=i(e-1),[h,u]=i(e+2),d=o-s,f=j0((t-s)/d),g=e?(a-c)/(o-l)*d:a-r,x=e<n.length-2?(u-r)/(h-s)*d:a-r,m=f*f,p=m*f;return r*(2*p-3*m+1)+g*(p-2*m+f)+a*(3*m-2*p)+x*(p-m)}var Qf=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],td=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],Kr=1.42,Gs=.735;function bh(n,t,e,i){let s=[],r=[],o=[];for(let c=0;c<=e;c++)for(let h=0;h<=i;h++){let u=Zb(n,t,c/e),d=h/i*2*Math.PI-Math.PI,f=Math.cos(d),g=Math.sin(d),x=Math.max(.002,Jr(Qf,u)),m=1+.1*yn(.03,.22,u)*(1-yn(.45,.68,u))*Math.max(0,f),p=1-.07*yn(.1,.4,u)*(1-yn(.6,.75,u))*Math.max(0,-f),_=u>.8?1.07:1,v=1+.025*yn(.35,.55,u)*(1-yn(.6,.7,u))*Math.pow(Math.max(0,f),8);s.push(g*x*(u>.78?.92:1.02),u*Kr,Jr(td,u)+f*x*m*p*_*v*.97),r.push(h/i,u)}for(let c=0;c<e;c++)for(let h=0;h<i;h++){let u=c*(i+1)+h,d=u+i+1;o.push(u,u+1,d,d,u+1,d+1)}let a=new ae;a.setAttribute("position",new Bt(s,3)),a.setAttribute("uv",new Bt(r,2)),a.setIndex(o),a.computeVertexNormals();let l=a.attributes.normal;for(let c=0;c<=e;c++){let h=c*(i+1),u=h+i,d=l.getX(h)+l.getX(u),f=l.getY(h)+l.getY(u),g=l.getZ(h)+l.getZ(u),x=Math.hypot(d,f,g)||1;l.setXYZ(h,d/x,f/x,g/x),l.setXYZ(u,d/x,f/x,g/x)}return a}function vn(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new ft;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new fe(i,3)),n}var ed=new ft("#141920"),Jb=new ft("#2b353f"),Kb=new ft("#e9ebe8");function Z0(n,t=18,e=24){let i=new qt(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let l=0;l<s.count;l++){let c=s.getX(l),h=s.getY(l),u=s.getZ(l),d=(1-h)/2,f=.118*(1-.28*d)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*d-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*c),s.setXYZ(l,c*.03*(1+.5*u)*(1-.45*d)+n*.05*Math.sin(d*2.7),-d*.7+.06,u*f-.13*d*d+.02*Math.sin(d*5)),r.setXY(l,r.getX(l)*.3,r.getY(l)*.5)}i.computeVertexNormals();let a=0;return vn(i,(l,c,h,u)=>{let d=o[a++];l.copy(d>-.12?ed:Kb),d<=-.12?l.lerp(ed,yn(.52,.66,-h)*.8+yn(.055,.1,Math.abs(u+.13*h*h))*.6):l.lerp(Jb,yn(.02,.1,u))})}function jb(){let n=new ft("#120d0c"),t=[],e=(i,s,r,o,a,l)=>{let c=new ft(a),h=new qt(1,20,16),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=Math.max(0,u.getZ(d)),g=1-.62*f*f;u.setXYZ(d,u.getX(d)*i*g,u.getY(d)*i*l*g-r*f*f*f,u.getZ(d)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),vn(h,(d,f,g,x)=>d.copy(c).lerp(n,yn(.25,.8,(x-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var Qb=1.232,Zf=.74;function Jf(n,t=1){let e=[];for(let i of[-1,1]){let s=l=>{l.rotateY(i*Zf),l.translate(i*Math.sin(Zf)*.186,0,.03+Math.cos(Zf)*.186),e.push(l)};if(n==="happy"){let l=new Pe(.038,.0085,8,20,Math.PI);l.scale(1,.8,1),l.translate(0,-.012,.006),s(vn(l,c=>c.set("#eef2f4")));continue}let r=new Pe(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(vn(r,l=>l.set("#f3f5f4")));let o=new qt(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(vn(o,(l,c,h)=>{let u=Math.hypot(c,h);l.set("#4b2a18").lerp(new ft("#050405"),1-yn(.0165,.0195,u)).lerp(new ft("#0a0708"),yn(.026,.031,u))}));let a=new qt(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(vn(a,l=>l.set("#ffffff")))}return Bn(e)}function tS(){let n=Bn(jb());return n.translate(0,-Gs*Kr,0),n}function eS(n,t){if(!n||n==="none")return null;let e=[],i=(x,m,p=0,_=0,v=.03)=>{x.translate(p,_,v),e.push(vn(x,typeof m=="function"?m:y=>y.set(m)))},s=new ft(Hr[t]),r=new ft("#f4f1ea"),o=(x,m)=>s.clone().lerp(new ft(x),m),a=o("#05070c",.45),l=o("#07080c",.82),c=o("#ffffff",.35),h="#c9952e",u=(x,m,p)=>{let _=new qt(x,32,18,0,Math.PI*2,0,Math.PI/2);return _.scale(1,m,1),_.translate(0,p,0),_},d=(x,m)=>new Pe(x,m,12,40).rotateX(Math.PI/2),f=x=>{let m=new qt(x,22,16),p=m.attributes.position;for(let _=0;_<p.count;_++){let v=p.getX(_)/x,y=p.getY(_)/x,E=p.getZ(_)/x,w=1+.13*Math.sin(v*11+1)*Math.sin(y*12)*Math.sin(E*10+2)+.07*Math.sin(v*23+E*19);p.setXYZ(_,v*x*w,y*x*w,E*x*w)}return m.computeVertexNormals(),m};if(n==="beanie"&&(i(u(.196,.98,.235),(x,m,p)=>x.copy(Math.sin(p*62)>.55?r:s)),i(d(.19,.031).scale(1,1.45,1),a,0,.24),i(f(.052),r,0,.458)),n==="santa"){let x=new Qe(.185,.36,30,14),m=x.attributes.position;for(let p=0;p<m.count;p++){let _=(m.getY(p)+.18)/.36,v=1+.05*Math.sin(_*16)*(1-_);m.setX(p,m.getX(p)*v+.2*_*_),m.setZ(p,m.getZ(p)*v),m.setY(p,m.getY(p)-.1*_*_*_)}x.computeVertexNormals(),i(x,s,0,.43),i(d(.186,.042),r,0,.255),i(f(.052),r,.205,.515)}if(n==="bow"){for(let x of[-1,1]){let m=new qt(.085,20,14),p=m.attributes.position;for(let _=0;_<p.count;_++){let v=Math.abs(p.getX(_))/.085,y=x*p.getX(_)<0?1-.55*v:1;p.setY(_,p.getY(_)*.8*y),p.setZ(_,p.getZ(_)*.42*y)}m.computeVertexNormals(),m.rotateZ(x*.32),i(m,(_,v,y)=>_.copy(s).lerp(a,.5*Math.max(0,Math.sin(y*160))**6),x*.083,.378,.07)}i(new qt(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new Qe(.115,.33,30,24),(x,m,p)=>x.copy(Math.sin(p*52)>.1?s:r),0,.485),i(f(.04),r,0,.652)),n==="prop"&&(i(u(.194,.8,.245),(x,m,p,_)=>x.copy(Math.floor((Math.atan2(_-.03,m)/Math.PI+1)*3+.001)%2?s:r)),i(new de(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new de(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new Pe(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let x of[-1,1]){let m=new de(.07,.064,.05,26);m.rotateZ(Math.PI/2*-x),i(m,s,x*.205,.19);let p=new Pe(.052,.017,10,26).rotateY(Math.PI/2);i(p,"#17191e",x*.185,.19)}}if(n==="top"&&(i(new de(.225,.225,.016,40),l,0,.3),i(new Pe(.225,.009,8,44).rotateX(Math.PI/2),l,0,.3),i(new de(.152,.134,.25,40),l,0,.43),i(new de(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(u(.198,.85,.24),o("#8f979f",.35)),i(d(.195,.021),h,0,.245);let x=new Pe(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(x,h,0,.24);for(let m of[-1,1]){let p=new Qe(.045,.22,16,10),_=p.attributes.position;for(let v=0;v<_.count;v++){let y=(_.getY(v)+.11)/.22;_.setX(v,_.getX(v)+m*-.09*y*y)}p.computeVertexNormals(),p.rotateZ(-m*.85),i(p,"#e6d8b8",m*.24,.345)}}if(n==="crown"){i(new de(.155,.145,.07,36,1),h,0,.345),i(u(.142,.55,.355),s);for(let x=0;x<6;x++){let m=x/6*6.283;i(new Qe(.042,.11,10),h,Math.cos(m)*.137,.42,.03+Math.sin(m)*.137),i(new qt(.019,12,10),c,Math.cos(m)*.137,.482,.03+Math.sin(m)*.137)}}if(n==="chef"){i(new de(.185,.19,.15,36),(x,m,p)=>x.copy(p<.285?s:r),0,.3);for(let x=0;x<7;x++){let m=x/7*6.283;i(new qt(.105,18,14),r,Math.cos(m)*.125,.44+.015*Math.sin(x*2),.03+Math.sin(m)*.125)}i(new qt(.15,20,16),r,0,.48)}if(n==="cowboy"){let x=new de(.33,.33,.016,44,1),m=x.attributes.position;for(let y=0;y<m.count;y++){let E=m.getX(y)/.33;m.setY(y,m.getY(y)+.13*E*E*E*E+.03*Math.abs(E)),m.setX(y,m.getX(y)*.92)}x.computeVertexNormals();let p=o("#6b4323",.62);i(x,p,0,.27);let _=new de(.13,.175,.2,36,6),v=_.attributes.position;for(let y=0;y<v.count;y++){let E=(v.getY(y)+.1)/.2;v.setY(y,v.getY(y)-.05*E*Math.exp(-((v.getX(y)/.05)**2))),v.setX(y,v.getX(y)*(1-.12*E))}_.computeVertexNormals(),i(_,p,0,.37),i(new de(.168,.176,.04,36,1,!0),s,0,.3),i(new qt(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let x=new de(.3,.3,.018,48,1),m=x.attributes.position;for(let p=0;p<m.count;p++){let _=Math.atan2(m.getZ(p),m.getX(p)),v=Math.hypot(m.getX(p),m.getZ(p))/.3;m.setY(p,m.getY(p)+v*v*(.075+.085*Math.cos(3*_-Math.PI/2+Math.PI)))}x.computeVertexNormals(),i(x,(p,_,v,y)=>p.copy(Math.hypot(_,y-.03)>.275?s:l),0,.27),i(u(.18,.85,.27),l),i(new qt(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let p of[-1,1])i(new qt(.0115,8,8),"#0a0a0c",p*.017,.35,.219),i(new de(.009,.009,.13,6).rotateZ(p*.95),r,0,.305,.205)}if(n==="wizard"){let x=new Qe(.17,.5,34,18),m=x.attributes.position;for(let _=0;_<m.count;_++){let v=(m.getY(_)+.25)/.5;m.setX(_,m.getX(_)*(1+.05*Math.sin(v*24))-.13*v*v*v),m.setZ(_,m.getZ(_)*(1+.05*Math.sin(v*24))-.05*v*v)}x.computeVertexNormals();let p=o("#0b0a26",.5);i(x,p,0,.5),i(new de(.3,.31,.016,44),p,0,.262),i(new de(.163,.172,.045,34,1,!0),h,0,.292);for(let _=0;_<9;_++){let v=_*2.4,y=.36+_*.032,E=.172*(1-(y-.25)/.5)+.006;i(new oa(.017),"#ffe27a",Math.cos(v)*E-.13*((y-.25)/.5)**3,y,.03+Math.sin(v)*E)}}if(n==="shark"){let x=o("#5d7384",.55),m=new qt(.235,36,24,0,Math.PI*2,0,Math.PI*.56),p=m.attributes.position;for(let v=0;v<p.count;v++){let y=p.getZ(v)/.235;p.setZ(v,p.getZ(v)*(y>0?1.28:1.1)),p.setY(v,p.getY(v)*(.98-.2*Math.max(0,y)))}m.computeVertexNormals(),i(m,x,0,.235);let _=new Qe(.085,.2,4).scale(.25,1,1);_.rotateX(-.45),i(_,x,0,.52,-.05);for(let v of[-1,1])i(new qt(.03,14,10),r,v*.165,.345,.15),i(new qt(.016,10,8),"#0a0a0c",v*.181,.35,.17);for(let v=0;v<15;v++){let y=-.35+v/14*3.84;i(new Qe(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(y)*.218,.178,.03+Math.sin(y)*(Math.sin(y)>0?.285:.24))}}n==="halo"&&(i(new Pe(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new Pe(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),c,0,.572));let g=Q0(e);return n!=="phones"&&(g.translate(0,-.24,0),g.rotateX(-.13),g.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),g}var Q0=n=>Bn(n.some(t=>!t.index)?n.map(t=>t.index?t.toNonIndexed():t):n);function nS(n,t){if(!n||n==="none")return null;let e=[],i=(c,h,u=0,d=0,f=0)=>{c.translate(u,d,f),e.push(vn(c,typeof h=="function"?h:g=>g.set(h)))},s=new ft(Hr[t]),r=new ft("#f6f4ee"),o=(c,h)=>s.clone().lerp(new ft(c),h),a=o("#05070c",.5),l=(c,h,u,...d)=>new de(c,h,u,26,...d);if(n==="shades"){for(let h of[-1,1]){let u=new Pe(.06,.0125,10,30),d=new qt(.06,22,14).scale(1,1,.3);for(let g of[u,d])g.scale(1.12,.95,1),g.rotateY(h*.68),g.translate(h*.127,.19,.188);i(u,s),i(d,"#07080b");let f=new cn(.012,.016,.2);f.rotateY(h*.12),i(f,s,h*.2,.2,.06)}let c=new Pe(.062,.011,8,16,Math.PI);i(c,s,0,.185,.232)}if(n==="pack"){let c=new Oi(.4,.46,.22,4,.08);i(c,s,0,.62,-.43),i(new Oi(.3,.2,.1,3,.04),a,0,.52,-.56),i(new Oi(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new qt(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let u=new Pe(.24,.024,8,26,Math.PI*1.1);u.rotateY(Math.PI/2),u.rotateX(-.1),i(u,a,h*.2,.73,-.14)}}if(n==="cape"){let u=new hn(1,1,26,16),d=u.attributes.position;for(let f=0;f<d.count;f++){let g=d.getX(f)*2,x=.5-d.getY(f),m=.97-x*.88,p=g*(1.12+.25*x),_=.235+.3*Math.pow(x,.55)+.035*Math.sin(g*13)*x;d.setXYZ(f,Math.sin(p)*_,m,-Math.cos(p)*_*1.02-.01)}u.computeVertexNormals(),i(u,(f,g,x)=>f.copy(s).lerp(r,x<.14?.8:0)),i(new Pe(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let c=new qt(.42,84,60),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=h.getZ(u);h.setXYZ(u,h.getX(u)*.93,h.getY(u)*1.02,d>0?d*.1:d*.72)}c.computeVertexNormals(),i(c,(u,d,f,g)=>{let x=Math.atan2(f-.56,d),m=Math.hypot(d,f-.56),p=m<.17?Math.abs(m-.16)<.012:Math.abs(Math.sin(x*3))<.07||Math.abs(m-.33)<.014;u.copy(p?a:s).lerp(r,p?0:.12*(m<.16?1:0))},0,.56,-.24),i(new Pe(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let c of[-1,1])i(l(.1,.1,.4),s,c*.125,.62,-.44),i(new qt(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,c*.125,.82,-.44),i(l(.06,.1,.09),"#4b5058",c*.125,.375,-.44),i(l(.103,.103,.035),r,c*.125,.52,-.44);i(new Oi(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new qt(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="wings")for(let c of[-1,1])for(let h=0;h<2;h++)for(let u=0;u<7;u++){let d=(h?.34:.56)*(1-u*.075),f=new qt(1,12,10).scale(.055,d/2,.016);f.translate(0,-d/2,0),f.rotateZ(c*(2.15-u*.235)),i(f,(g,x,m)=>g.copy(r).lerp(s,h?.55:.12),c*(.09+u*.012),.86-u*.012,-.37-h*.022)}return Q0(e)}var iS=n=>{let t=new qt(1,14,8);return t.scale(.17,.008,.03),vn(t,e=>e.set(Hr[n]).lerp(new ft("#fff"),.25))};function sS(n){let t=new Pe(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new ft(n),i=new ft("#fffaf0");return vn(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function rS(){let n=new Di;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new aa(n)}function oS(){let n=[];for(let e of[-1,1]){let i=new qt(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(vn(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new Yo(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(vn(o,(l,c,h,u)=>l.set("#c0907f").lerp(new ft("#5a3f39"),yn(.03,0,h)*.6)));let a=new Qe(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(vn(a,l=>l.set("#1b1615")))}}let t=new Qe(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(vn(t,e=>e.copy(ed))),Bn(n.map(e=>(e.index,e)))}function tg(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,l=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,c=(s*128+r)*4,h=r/128,u=s/128,d=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,u*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(u*2))%2:n==="zig"?(u*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+u*2)%1<.45:n==="race"?Math.abs(u*2%1-.5)<.2:0;e[c]=e[c+1]=e[c+2]=Math.min(255,l),e[c+3]=d?0:255}let i=new Ms(e,128,128);return i.wrapS=i.wrapT=es,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=hi,i.magFilter=ln,i.anisotropy=4,i.needsUpdate=!0,i}function J0(n=1){let t=new Pe(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getY(o),c=Math.atan2(l,a),h=1+.05*Math.sin(c*5+r.getZ(o)*30);r.setXYZ(o,a*h,l*h,r.getZ(o)*1.45+.012*Math.sin(c*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,l)=>{let c=new cn(.125,r,.032,4,8,1),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=.5-h.getY(u)/r,f=(1.02-d*r)/Kr,g=Jr(Qf,f);h.setZ(u,h.getZ(u)+Jr(td,f)+g*.97*(1+.1*(1-yn(.45,.68,f)))*Math.cos(Math.min(1,o/g))+.034+.008*Math.sin(d*9+o*20)),h.setX(u,h.getX(u)*(1+.12*d))}if(c.rotateZ(a),c.translate(o,1.02-r/2,l),e.push(c),n===1)for(let u=0;u<6;u++){let d=new de(.007,.009,.07,5),f=(1-r)/Kr;d.translate((u-2.5)*.023,-r/2-.03,Jr(td,f)+Jr(Qf,f)*1.04+.04),d.rotateZ(a),d.translate(o,1.02-r/2,l),e.push(d)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=Bn(e);return s.computeVertexNormals(),s}var Zr;function Kf(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function wh(){if(Zr)return Zr;let n=ei("skin_c",1),t=ei("skin_n"),e=s=>(s.translate(0,-Gs*Kr,0),s),i=ei("ice_n");Zr={body:{hi:bh(0,Gs+.035,44,44),lo:bh(0,Gs+.035,20,22)},head:{hi:e(bh(Gs-.035,1,28,38)),lo:e(bh(Gs-.035,1,15,22))},hg:tS(),feet:oS(),fl:[-1,1].map(s=>({hi:Z0(s),lo:Z0(s,8,10)})),scarf:{hi:J0(),lo:J0(.55)},eye:{hi:Jf(),lo:Jf("",.5)},happy:Jf("happy"),prop:{},star:rS(),rings:Hr.map(sS),hats:{},gear:{},pats:{},sheet:new $t({vertexColors:!0,roughness:.75,side:Ae}),mstar:new Ee({color:"#ffd83d",side:Ae,toneMapped:!1}),ring:new $t({vertexColors:!0,roughness:.28}),cloth:new $t({vertexColors:!0,roughness:.55}),wool:Kf(new $t({vertexColors:!0,roughness:1,bumpMap:tg("solid"),bumpScale:2.6}),".7"),ball:new jn(.36,4),skin:Kf(new $t({map:n,normalMap:t,normalScale:new K(.55,.55),roughness:.6}),"1.1"),wing:Kf(new $t({vertexColors:!0,normalMap:t,normalScale:new K(.45,.45),roughness:.55,side:Ae}),".8"),gloss:new $t({vertexColors:!0,roughness:.16}),foot:new $t({vertexColors:!0,roughness:.5}),ghost:new $t({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),stone:new $t({color:"#8d949b",normalMap:i,normalScale:new K(2.2,2.2),roughness:.92}),mw:new $t({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new K(1.2,1.2)})};{let s=Zr.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),c=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(l*23+2);s.setXYZ(r,o*c,a*c,l*c)}Zr.ball.computeVertexNormals()}return Zr}function eg(n,t){let e=wh(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=tg(t),r=new $t({color:Hr[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}var aS=.05,lS=1.2;function cS(n,t){let e=wh(),i=new te,s=new te,r=new te,o=new te;i.add(s),s.add(r,o),r.scale.set(1.02,.9,1.02),o.position.y=.925,o.scale.setScalar(lS);let a=[],l=(_,v,y=r,E={})=>{let w=Ta(_,v,{receive:!0,...E});return w.base=v,y.add(w),a.push(w),w},c={cast:!0,mirror:!0};l(e.body,e.skin,r,c),l(e.feet,e.foot).scale.set(1.12,1.3,1.12),l(e.scarf,eg(n,t.p||"solid"),r,{mirror:!0}).scale.set(1.12,1,1.12),l(e.head,e.skin,o,c),l(e.hg,e.gloss,o,{mirror:!0});let h=l(e.eye,e.gloss,o,{mirror:!0}),u=l(e.happy,e.gloss,o);h.position.y=u.position.y=Qb-Gs*Kr,u.visible=!1;let d=[l(e.fl[0],e.wing,r,{cast:!0}),l(e.fl[1],e.wing,r,{cast:!0})];d[0].position.set(-.335,.9,0),d[1].position.set(.335,.9,0),d.forEach(_=>_.scale.set(1.1,.92,1.1));let f=t.h&&t.h!=="none"?e.hats[t.h+n]||=eS(t.h,n):null,g=null;f&&l(f,["beanie","santa"].includes(t.h)?e.wool:e.cloth,o,c);let x=t.x&&t.x!=="none"?e.gear[t.x+n]||=nS(t.x,n):null;x&&l(x,t.x==="shades"?e.gloss:t.x==="cape"||t.x==="wings"?e.sheet:e.cloth,t.x==="shades"?o:r,c),t.h==="prop"&&(g=l(e.prop[n]||=iS(n),e.cloth,o),g.position.set(0,.515,0));let m=l(e.rings[n],e.ring,s);m.position.y=.34,m.visible=!1;let p=new te;for(let _=0;_<4;_++)p.add(Ta(e.star,e.mstar));return p.position.y=.62,o.add(p),p.visible=!1,{g:i,tilt:s,head:o,fl:d,all:a,eye:h,happy:u,ring:m,prop:g,stars:p}}var Ve=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Vi=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,jf=3.5;function K0(n,t){let e={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Vi(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*Ve(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=Ve(1.55,1.8,t)*(1-Ve(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else if(n===3){let i=Ve(.35,1.05,t),s=Ve(1.5,2.25,t),r=Vi(.35,1.05,t),o=Vi(1.5,2.25,t),a=Vi(.1,.38,t)+Vi(1.2,1.52,t),l=Vi(1.03,1.3,t)+Vi(2.23,2.55,t);e.y=1.25*r+1.7*o,e.flip=-6.28318*(i+s),e.yaw=6.28318*s,e.sq=-.32*a-.3*l+.1*(r+o),e.fl=e.fr=.3+2*Math.max(r,o)+2.1*Ve(2.4,2.65,t),e.smile=t>2.4,e.eye=1.25,e.hx=-.15*Ve(2.4,2.6,t)}else if(n===4){let i=Ve(.05,.3,t)*(1-Ve(3.05,3.35,t)),s=t*8.6;e.lie=i,e.flip=.42*Math.sin(s)*i,e.y=.16*Math.abs(Math.sin(s))*i,e.z=(.55*Math.sin(t*1.9)-.1)*i,e.sq=.16*Math.sin(s+1.2)*i,e.fl=e.fr=1.5+.5*Math.sin(s+2),e.hx=-.35*Math.sin(s-.8)*i-.15,e.eye=1.15,e.smile=t%1.2>.75,e.yaw=.9*Math.sin(t*1.1)*i}else if(n===5){let i=Ve(.1,.35,t)*(1-Ve(2.35,2.5,t)),s=Ve(2.35,2.85,t),r=Math.sin(t*11);e.yaw=1.5708*i+12.56637*s,e.z=(.85-1.7*Ve(.3,2.35,t))*i,e.pitch=(-.13+.05*r)*i,e.roll=.05*r*i,e.hx=(.16*Math.sin(t*5.5)+.06)*i,e.sq=-.05*Math.abs(r)*i,e.fl=.25+.35*i*(r>0?1:0),e.fr=.25+.35*i*(r>0?0:1)+2.45*Ve(2.8,2.95,t),e.hz=-.28*Ve(2.8,2.95,t),e.smile=t>2.85,e.y=.28*Vi(2.35,2.85,t),e.feet=.5*r*i}else{let i=1-Ve(1.4,1.6,t),s=Ve(1.42,1.62,t)*(1-Ve(2.6,2.78,t)),r=Ve(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*Ve(0,.25,t)+Math.PI*3*Ve(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*Vi(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*Ve(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var Sh=class{constructor(t,e={}){this.p=cS(t,e),this.wear={ci:t,...e},eh(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}effect(t){if(this.fx===t)return;this.fx=t;let e=t&&wh()[t];this.p.all.forEach((i,s)=>{i.mat=e&&!(t==="stone"&&s===2)?e:i.base}),this.p.g.mirror=t!=="ghost"}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){this.mood=t,this.moodT=jf,e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=Ua(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",l=a?0:1,c=t*l+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let u=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,d=this.moodT>0||!this.cheer&&this.dk>.004?K0(this.mood,jf-this.moodT):K0(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&u?u:0)-this.dk)*Math.min(1,e*11);let f=this.dk<.004?0:this.dk>.97?1:this.dk;f<1&&(d.flip=Ua(d.flip),d.yaw=Ua(d.yaw));let g=1-f,x=this.floating?0:d.lie*f,m=Math.min(1,this.lie+x),p=1-m;for(let O=0;O<2;O++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let _=Math.sin(c*2.1),v=Math.sin(c*2.1)*.014,y=(Math.sin(c*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*p*g,E=Math.pow(Math.max(0,Math.sin(c*.41)),60)*Math.abs(Math.sin(c*9))*.12*l*p*g,w=this.look?Ur.clamp(Ua(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(c*.37)*Math.sin(c*.23+2)*.9;this.hy+=(w*p-this.hy)*Math.min(1,e*5)*l,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,e*3);let I=Math.sin(c*.53+1)*.06*p*g-m*.9+d.hx*f+this.doze*(.42+.07*Math.sin(t*1.6)),R=Math.sin(c*.31+2)*.16*p*g,S=this.doze>.5||!l||c*.37%1<.045||(c*.23+.4)%1<.03?.08:1+(d.eye-1)*f,M=h||this.scared?1.22:1,P=f>.5&&d.smile&&!h,N=this.big,k=this.sq+d.sq*f,V=1+k*.8-v,X=1-k*.55+v,H=this.yaw+(Ua(this.face-this.yaw)+d.yaw)*f,tt=d.x*f;{let O=this.p;if(O.g.position.set(this.x+Math.cos(H)*tt,this.y+E+d.y*f+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(H)*tt),O.g.rotation.y=H,O.g.scale.setScalar(N),O.tilt.rotation.set(m*1.42+this.spin+d.pitch*f,0,y+d.roll*f+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),O.tilt.position.set(0,m*(.37+aS+Math.max(0,X-1)*.5),-m*.55),O.tilt.scale.set(X,V,X),O.head.rotation.set(I,this.hy*g+d.hy*f,R-y*.9+d.hz*f),O.eye.visible=!P,O.happy.visible=P,O.eye.scale.set(M,S*M,1),O.all[1].rotation.x=m*1.25,O.all[2].scale.z=1.12-m*.45,d.flip||this.roll){let _t=d.flip*f+(this.roll||0),Dt=O.tilt.rotation.x;O.tilt.rotation.x+=_t,O.tilt.position.y+=.62*(Math.cos(Dt)-Math.cos(Dt+_t)),O.tilt.position.z+=.62*(Math.sin(Dt)-Math.sin(Dt+_t))}d.z&&(O.g.position.x+=Math.sin(this.face)*d.z*f*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*d.z*f:0),O.g.position.z+=Math.cos(this.face)*d.z*f*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*d.z*f:0)),O.all[1].rotation.y=(d.feet||0)*f;let ht=(.3+.1*Math.max(0,_)*p+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*g,gt=this.floating&&Math.sin(c*.5)>.3?(1.4+.4*Math.sin(t*11))*g:0;O.fl[0].rotation.z=-ht-d.fl*f,O.fl[1].rotation.z=ht+gt+d.fr*f,O.fl[0].rotation.x=O.fl[1].rotation.x=this.lie*.35,O.ring.visible=this.ringOn||this.floating,O.prop&&(O.prop.rotation.y=t*(6+r*5)),O.stars.visible=this.dizzy>0,this.dizzy&&O.stars.children.forEach((_t,Dt)=>{let Zt=t*5+Dt*1.571;_t.position.set(Math.cos(Zt)*.24,.03*Math.sin(t*8+Dt),Math.sin(Zt)*.24),_t.rotation.y=t*4+Dt})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=jf-this.moodT,e=this.mood;return this.moodT?e<2?e:e===2?t>1.6&&t<2.6?2:-1:e===3?t>2.25?0:-1:e===4?t>.3&&t<3?2:-1:t>2.8?0:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){Rf(this.p.g)}};var ng=()=>{let n=wh();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,eg(0,"solid")]};var Eh=1.15,lg=new $t({vertexColors:!0,roughness:.62}),rd=ei("fur_n");rd.repeat.set(1,1);var nd=(n,t,e)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${e}) * rm * rm * rm * ${t};`)},n.customProgramCacheKey=()=>"rim"+t+e,n),hS=[nd(new $t({vertexColors:!0,roughness:.82,normalMap:rd,normalScale:new K(.6,.6),side:Ae}),".30",".85,.93,1."),nd(new la({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:Ae}),".22",".6,.85,1."),nd(new $t({vertexColors:!0,roughness:.72,normalMap:rd,normalScale:new K(.45,.45),side:Ae}),".16",".9,.85,.8")],uS=["bear","orca","skua"],fS=[2.3,1,3.4],cg=null,dS=()=>cg||=Promise.all(uS.map(async(n,t)=>{let e=await(await fetch(`tex/${n}.bin?v=30`)).arrayBuffer(),i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i,o=s.v,a=(w,I)=>{let R=new w(e,r,I);return r+=R.byteLength+(4-R.byteLength%4)%4,R},l=a(Int16Array,o*3),c=a(Int16Array,o*2),h=a(Int8Array,o*3),u=a(Uint8Array,o*3),d=a(Uint8Array,o*3),f=a(Uint8Array,o*3),g=a(s.big?Uint32Array:Uint16Array,s.t*3),x=new ae,m=(w,I,R)=>{let S=new Float32Array(w.length);for(let M=0;M<w.length;M++)S[M]=R(w[M]);return new fe(S,I)},p=(w,I)=>{let R=new I(o*4);for(let S=0;S<o;S++)for(let M=0;M<3;M++)R[S*4+M]=w[S*3+M];return R};x.setAttribute("position",m(l,3,w=>w/32767*s.s)),x.setAttribute("uv",m(c,2,w=>w/32767*s.us*fS[t])),x.setAttribute("normal",m(h,3,w=>w/127)),x.setAttribute("color",m(u,3,w=>(w/255)**2)),x.setAttribute("skinIndex",new fe(p(d,Uint8Array),4)),x.setAttribute("skinWeight",new fe(p(f,Uint8Array),4,!0)),x.setIndex(new fe(g,1));let _=s.bones.map(w=>{let I=new br;return I.name=w.n,I});s.bones.forEach((w,I)=>{let R=w.p<0?[0,0,0]:s.bones[w.p].at;_[I].position.set(w.at[0]-R[0],w.at[1]-R[1],w.at[2]-R[2]),w.p>=0&&_[w.p].add(_[I])});let v=new Go(x,hS[t]),y=new te,E=new te;v.add(_[0]),v.updateMatrixWorld(!0),v.bind(new Ho(_)),v.castShadow=!0,v.frustumCulled=!1,E.add(v),y.add(E),y.b=E,y.k=Object.fromEntries(_.map(w=>[w.name,w]));for(let w of _)w.rest=w.position.clone();return y})),$e=()=>Math.random()-.5;var Gi=n=>new ft(n),cd=Gi("#d0121b"),pS=Gi("#8f0710"),ig=Gi("#f7f1df"),mS=[Gi("#1a1e26"),Gi("#ffffff"),Gi("#c9d2da")],BE=Gi("#eef2f5"),hd=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new ft;for(let r=0;r<e.count;r++)typeof t=="function"?t(s,e.getX(r),e.getY(r),e.getZ(r)):s.copy(t),s.toArray(i,r*3);return n.setAttribute("color",new fe(i,3)),n},od=(n,t,e,i,s,r=s,o=s,a=0,l=0)=>hd(new qt(1,22,16).scale(s,r,o).rotateX(a).rotateZ(l).translate(t,e,i),n);var gS=(n,t=lg)=>{let e=new Kt(Bn(n),t);return e.castShadow=!0,e};var xS=()=>Bn([hd(new de(.035,.035,.3,8),ig),...[-1,1].flatMap(n=>[-1,1].map(t=>od(ig,t*.035,n*.16,0,.05)))]),_S=()=>gS([-1,1].flatMap(n=>[od(Gi("#f0a088"),n*.17,.04,.06,.14,.04,.19),hd(new de(.06,.07,.12,10).translate(n*.17,.1,0),Gi("#f0a088")),od(cd,n*.17,.165,0,.062,.02,.062)])),ud=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.translate(n/2,n/2),t(i,n/2);let s=new Nn(e);return s.colorSpace=Oe,s.anisotropy=4,s},yS=null,hg=()=>yS||=[0,1].map(n=>new Ee({transparent:!0,depthWrite:!1,map:ud(256,t=>{let e=11+n*37,i=()=>(e=e*16807%2147483647)/2147483647,s=(r,o)=>{t.fillStyle=r,t.beginPath();for(let a=0;a<=90;a++){let l=a/90*6.2832,c=58+12*Math.sin(l*3+n)+20*Math.max(0,Math.sin(l*(9+n*2)))**3+11*Math.sin(l*5+2)+o;t.lineTo(Math.cos(l)*c,Math.sin(l)*c)}t.fill(),e=91+n;for(let a=0;a<22;a++){let l=i()*6.28,c=82+i()*36,h=2+i()*7;t.beginPath(),t.ellipse(Math.cos(l)*c,Math.sin(l)*c,h*1.6+o,h+o,l,0,7),t.fill()}};s("#6f040b",4),s("#c9101a",0),t.fillStyle="rgba(255,255,255,.3)",t.beginPath(),t.ellipse(-20,-26,19,7,-.6,0,7),t.fill()})})),ug=new hn(1,1).rotateX(-Math.PI/2),Na=[],Ch=[],ad=[],sg;function Ah(n,t,e){if(Math.hypot(n,t)+e*.3>Da(n,t))return;let i=new Kt(ug,hg()[Math.random()*2|0]);i.position.set(n,.006+Na.length%8*6e-4,t),i.rotation.y=Math.random()*6.28,i.t=0,i.s=e,i.scale.setScalar(.01),i.renderOrder=1,jt.add(i),Na.push(i),Na.length>14&&jt.remove(Na.shift())}var vS={},MS=n=>vS[n]||=new Li({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:ud(512,t=>{let e=(s,r,o)=>{t.fillStyle=o,t.beginPath();for(let a=0;a<28;a++){let l=a/28*6.2832-.1,c=a%2?r:s*(.88+.12*Math.sin(a*5.3));t.lineTo(Math.cos(l)*c,Math.sin(l)*c*.74)}t.closePath(),t.fill()};e(252,176,"#14060a"),e(238,164,"#e0141f"),e(204,142,"#ffd62e"),t.rotate(-.1);let i=128;t.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/t.measureText(n).width),t.font=`400 ${i}px Bagel, Impact, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=24,t.strokeStyle="#14060a",t.strokeText(n,0,6),t.fillStyle="#fff",t.fillText(n,0,6)})});function mi(n,t,e,i,s=2.9){Ch.splice(0).forEach(o=>jt.remove(o));let r=new is(MS(n));r.position.set(t*.82,e,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),jt.add(r),Ch.push(r)}function Qr(n,t,e,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;tn(n,t,e,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?cd:pS,10)}}var to=(n,t,e,i=14)=>{for(;i--;)tn(n+$e()*.7,t+$e()*.5,e+$e()*.7,$e()*5,1+Math.random()*3,$e()*5,.15,1.5,mS[i%3],2.3)};function id(n,t,e,i,s=1){for(sg||=xS();i--;){let r=new Kt(sg,lg),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,t,e),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[$e()*20,$e()*20],r.t=0,jt.add(r),ad.push(r)}}var rg,og=()=>{rg||=new Ee({transparent:!0,depthWrite:!1,opacity:.55,map:ud(64,t=>{let e=t.createRadialGradient(0,0,3,0,0,31);e.addColorStop(0,"rgba(3,10,18,1)"),e.addColorStop(1,"rgba(3,10,18,0)"),t.fillStyle=e,t.fillRect(-32,-32,64,64)})});let n=new Kt(ug,rg);return n.renderOrder=2,n.position.y=.02,jt.add(n),n},Rh=null,eo=[],fd=()=>{hg(),dS().then(n=>{Rh||(Rh=n,n.forEach(t=>{t.position.y=-60,jt.add(t)}),setTimeout(()=>n.forEach(t=>{t.position.y===-60&&jt.remove(t)}),500))},()=>{cg=null})};var bS=new L,OE=new L,Mn=n=>n*n*(3-2*n),Ge=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ot=(n,t,e,i,s)=>{n.rotation[t]+=(e-n.rotation[t])*(1-Math.exp(-i*s))},fg=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,ag=(n,t,e,i,s)=>{n.rotation.y+=fg(Math.atan2(t-n.position.x,e-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))},SS=n=>{for(let t in n.k)n.k[t].rotation.set(0,0,0);n.b.position.set(0,0,0),n.b.rotation.set(0,0,0),n.rotation.set(0,0,0,"YXZ"),n.scale.setScalar(1)};function dd(n,t,e){if(!Rh){fd();return}eo.forEach(ld),eo=[];let i=Rh[n],s=Math.atan2(t.z,t.x+.001),r=Da(t.x||1,t.z)+1.2;SS(i),i.visible=!0,jt.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;eo.push({kind:n,k:t,o:i,snd:e,t:0,x:t.x,z:t.z,x0:o,z0:a,hit:null,extra:[],ph:0}),n===0&&Vs(o,a),e.beast(n)}function Ih(n){let t=eo[0];if(!t)return;t.hit=t.t,t.res=n;let{x:e,z:i,kind:s,k:r,snd:o}=t;if(bt.shake=Math.max(bt.shake,s===1?.34:.2),bt.dv-=.8,n==="eaten"&&(r.p.g.mirror=!1),n!=="eaten"){mi({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",e,2.9,i,2.3),(n==="stone"?o.clang:o.whiff)();return}mi(["CHOMP!","GULP!","YOINK!"][s],e,s===1?4.1:3.1,i,2.5),o.chomp(),Qr(e,.8,i,s===2?16:34,.8),to(e,1,i,12),s!==1&&Ah(e,i,s===2?1.3:2.1);try{navigator.vibrate?.([60,40,90])}catch{}}var wS=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function ld(n){jt.remove(n.o),n.extra.forEach(t=>jt.remove(t)),n.sh&&jt.remove(n.sh),n.res==="eaten"&&(n.k.show(!1),wS(n.k))}var jr=(n,t,e)=>Math.random()<t*e,si=(n,t,e)=>!n[t]&&e&&(n[t]=!0),Th=(n,t,e,i)=>jt.worldToLocal(n.localToWorld(bS.set(t,e,i)));function sd(n,t,e,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:l,fpR:c,huL:h,huR:u,hlL:d,hlR:f,hpL:g,hpR:x,hips:m,neck:p,head:_}=n.k,v=Math.sin,y=26,E=(I,R,S,M)=>{Ot(I,"x",e*(-.12+.78*v(M)),y,i),Ot(R,"x",e*.95*Math.max(0,v(M+1.9))**1.4,y,i),Ot(S,"x",e*.5*v(M+2.3),y,i)},w=(I,R,S,M)=>{Ot(I,"x",e*(.02+.8*v(M)),y,i),Ot(R,"x",e*.8*Math.max(0,v(M+2)),y,i),Ot(S,"x",e*-.55*Math.max(0,v(M+1.7)),y,i)};E(s,o,l,t),E(r,a,c,t-.65),w(h,d,g,t+2.75),w(u,f,x,t+2.35),Ot(m,"x",e*.2*v(t+2.5),y,i),Ot(p,"x",e*(-.05+.16*v(t+2.2)),y,i),Ot(_,"x",e*-.13*v(t+2.2),y,i),n.b.position.y=e*(.09+.13*v(t-1.1)),n.b.rotation.x=e*.1*v(t+.35)}var TS=[(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k,l=n.res==="eaten",c=r.position.x,h=r.position.z;if(e<0){let f=Ge(t/Eh),g=n.x-n.x0,x=n.z-n.z0,m=Math.hypot(g,x)||1,p=Math.max(.1,m-1.72),_=f*f*(1.7-.7*f),v=Ge((f-.74)/.26),y=Ge(f/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(g,x)),r.position.set(n.x0+g/m*p*_,-1.7*(1-Mn(y))+.42*Math.sin(v*Math.PI),n.z0+x/m*p*_),ag(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-c,r.position.z-h)*2.7+s*4;let E=Math.sin(y*Math.PI);if(sd(r,n.ph,1-v*.9,s),r.b.rotation.x-=.55*E+.22*Math.sin(v*Math.PI),v>0){for(let w of["fuL","fuR"])Ot(a[w],"x",-1.05,22,s);for(let w of["huL","huR"])Ot(a[w],"x",.7,22,s)}Ot(a.jaw,"x",.12+.62*Mn(v),24,s),Ot(a.head,"x",-.25*v,20,s),jr(n,s,26)&&y===1&&tn(r.position.x+$e(),.06,r.position.z+$e(),$e()*2,1+Math.random(),$e()*2,.13,.5);return}let u=l?2.55:.95;if(e<u){if(sd(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),l){let f=Mn(Ge(e/.12))*(1-Mn(Ge((e-.85)/.15))),g=Mn(Ge((e-.92)/.2))*(1-Mn(Ge((e-1.34)/.22))),x=Math.sin(e*19)*f,m=e>1.4&&e<2?Math.max(0,Math.sin(e*21))*.26:0,p=Mn(Ge((e-2.02)/.12))*(1-Mn(Ge((e-2.3)/.15)));if(Ot(a.neck,"y",x*.42,40,s),Ot(a.head,"y",x*.5,40,s),Ot(a.head,"z",x*.25,40,s),Ot(a.hips,"y",-x*.14,30,s),Ot(a.neck,"x",.3*(1-g)*Ge(1.5-e)-.62*g-.12*p,16,s),Ot(a.head,"x",.12-.75*g-.3*p,16,s),Ot(a.jaw,"x",e<.92?.34:.3*(1-Ge((e-1.3)/.06))+.35*g*(e<1.3)+m+.55*p,30,s),e<1.36){r.updateMatrixWorld(!0);let _=Mn(Ge((e-1.1)/.24)),v=Th(a.head,0,-.06+.16*g,.47-.3*_);o.big=o.bigTo=1-.72*_,o.x=v.x,o.y=v.y-.62*o.big,o.z=v.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-g)+.4*x,o.scared=1,o.pose(i,s),jr(n,s,26*f)&&(Qr(v.x,v.y,v.z,3,.8),Math.random()<.3&&Ah(v.x+$e()*2.4,v.z+$e()*2.4,.25+Math.random()*.45)),jr(n,s,12*f)&&to(v.x,v.y,v.z,2)}if(si(n,"gone",e>=1.36)){let _=Th(a.head,0,-.05,.4);o.show(!1),mi("CRUNCH!",_.x,3.4,_.z,2.4),n.snd.chomp(),Qr(_.x,_.y,_.z,22,.7),to(_.x,_.y,_.z,10),id(_.x,_.y,_.z,6,.7)}if(si(n,"bp",e>2.05)){let _=Th(a.head,0,0,.5);mi("BURP!",_.x,3.2,_.z,2.1),n.snd.burp()}}else{let f=Math.sin(e*24)*(1-e/u);Ot(a.head,"y",f*.5,30,s),Ot(a.neck,"x",-.25,10,s),Ot(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let f of["neck","head","hips"])Ot(a[f],"y",0,10,s),Ot(a[f],"z",0,10,s);Ot(a.jaw,"x",.06,10,s),ag(r,n.x0*1.6,n.z0*1.6,5.5,s);let d=Math.max(0,Math.cos(fg(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*d)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*d)*s,n.ph+=n.v*s*2.7,sd(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>Da(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,si(n,"wet",r.position.y<-.9)&&Vs(r.position.x,r.position.z),r.position.y<-2.6)?!0:e>6},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;if(n.hs||(n.hs=Vf(1.3,1),jt.add(n.hs),n.extra.push(n.hs),n.sh=og()),e<0){let d=Ge(t/Eh),f=t*4.2,g=2.1*(1-Mn(d));if(n.sh.position.x=n.x+Math.cos(f)*g,n.sh.position.z=n.z+Math.sin(f)*g,n.sh.scale.set(1+1.6*d,1,2.4+.9*d),n.sh.rotation.y=-f,r.position.set(n.x,-14,n.z),d>.55&&(bt.shake=Math.max(bt.shake,.12*(d-.55)),jr(n,s,30))){let x=Math.random()*6.28;tn(n.x+Math.cos(x)*1.1,.05,n.z+Math.sin(x)*1.1,Math.cos(x),1.6,Math.sin(x),.11,.5)}return}si(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-bt.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let l=1.2-20*(e-.5)**2,c=-40*(e-.5),h=Ge((e-.2)/.09),u=e>.42&&e<.8?Math.max(0,Math.sin(e*26))*.2:0;if(r.position.set(n.x,l,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(e*3),Ot(a.jaw,"x",.78*(1-Mn(h))+u,34,s),Ot(a.head,"x",-.34*(1-Mn(h))-u*.4,34,s),Ot(a.tail,"x",Ge(c*.025,-.4,.4),9,s),Ot(a.fluke,"x",Ge(c*.04,-.6,.6)+.25*Math.sin(e*13),9,s),Ot(a.pecL,"z",.5-c*.02,8,s),Ot(a.pecR,"z",-.5+c*.02,8,s),si(n,"burst",e>.06)){n.hs.position.set(n.x,0,n.z),Vs(n.x,n.z);for(let d=0;d<80;d++){let f=Math.random()*6.28,g=1.2+Math.random()*3;tn(n.x+Math.cos(f)*1.15,.1,n.z+Math.sin(f)*1.15,Math.cos(f)*g,3+Math.random()*6,Math.sin(f)*g,.2,1.1)}}if(n.res==="eaten"){if(e<.27){r.updateMatrixWorld(!0);let d=Th(a.head,0,-.1,.75);o.y=Math.max(0,d.y-.25),o.big=o.bigTo=1-.25*Ge(e/.27),o.spin=e*3,o.scared=1,o.pose(i,s)}if(si(n,"gone",e>=.27)){o.show(!1);let d=l+2.2;Qr(n.x,d,n.z,30,.8),to(n.x,d,n.z,14)}if(e>.3&&e<.8&&jr(n,s,22)&&Qr(n.x,l+2.1,n.z,3,.7),si(n,"cr",e>.55)){mi("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let d=0;d<4;d++){let f=Math.random()*6.28;Ah(n.x+Math.cos(f)*1.9,n.z+Math.sin(f)*1.9,.4+Math.random()*.6)}}si(n,"bp",e>1.9)&&(mi("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),id(n.x,.1,n.z,8,.9),to(n.x,.5,n.z,6))}return si(n,"back",e>1)&&Vs(n.x,n.z),l<-7&&(r.visible=!1),n.hs.set(e>.06?Math.min(1,.55+(e-.06)*5)*(1-Mn(Ge((e-2.5)/.9))):0,e-.06,i),e>3.45},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=og(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let l=-Math.sin(n.az),c=-Math.cos(n.az),h=(x,m,p)=>{Ot(a.wiL,"z",x,p,s),Ot(a.wiR,"z",-x,p,s),Ot(a.woL,"z",m,p,s),Ot(a.woR,"z",-m,p,s)},u=(x,m)=>{Ot(a.wiL,"y",x,m,s),Ot(a.wiR,"y",-x,m,s),Ot(a.woL,"y",x*1.4,m,s),Ot(a.woR,"y",-x*1.4,m,s)},d=2.12;if(e<0){let x=Ge(t/Eh),m=1-x,p=2*x*m,_=m*m;r.position.set(n.x-l*(10*_+2.6*p),d*x*x+9.5*_+2.7*p,n.z-c*(10*_+2.6*p)),r.rotation.y=Math.atan2(l,c);let v=Mn(Ge((x-.72)/.28));Ot(r.b,"x",.62*(1-x)-.55*v,14,s),Ot(r.b,"z",.35*Math.sin(x*3)*m,10,s),h(-.12*(1-v)+.75*v,.1+.25*v,13),u(.55*(1-v),10);for(let y of["legL","legR"])Ot(a[y],"x",v?-.75*v:.9,16,s);Ot(a.head,"x",-.35*m+.3*v,10,s),Ot(a.jaw,"x",.35*v,14,s),Ot(a.tail,"x",-.45*v,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*x,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(e<1.6?19:15);let f=4.5*e+1.5*e*e,g=Math.sin(n.wp);r.position.set(n.x+l*f,d+1.5*e+1.6*e*e-.13*g*Ge(e*4),n.z+c*f),e<.1&&(r.position.y-=.1*Math.sin(e*31)),h(.18+.72*g,.5*Math.sin(n.wp-1.05),34),u(.1-.18*Math.cos(n.wp),20),Ot(r.b,"x",-.38+.06*g,7,s),Ot(r.b,"z",0,6,s),Ot(a.tail,"x",.12+.1*g,10,s),Ot(a.head,"x",.25,8,s),Ot(a.jaw,"x",e<.3||e>1.05&&e<1.4?.4:.05,14,s);for(let x of["legL","legR"])Ot(a[x],"x",n.res==="eaten"&&e<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-e),1,Math.max(.01,1.7-e*.5)),n.res==="eaten"){if(si(n,"ftt",!0)){let x=_S();x.position.set(n.x,0,n.z),x.rotation.y=o.yaw,jt.add(x),n.extra.push(x),n.y0=o.yaw}e<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(e*9),o.spin=-.28*Ge(e*3)+.2*Math.sin(e*11),o.scared=1,o.pose(i,s),jr(n,s,30)&&(tn(o.x+$e()*.2,o.y+.1,o.z+$e()*.2,$e()*.5,0,$e()*.5,.13,.8,cd,11),Math.random()<.16&&Ah(o.x+$e()*.4,o.z+$e()*.4,.22+Math.random()*.35))):si(n,"gone",!0)&&(o.show(!1),mi("RIP!",o.x,o.y+1.6,o.z,2.4),Qr(o.x,o.y+.6,o.z,34,.7),to(o.x,o.y+.7,o.z,20),id(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return e>2.6}];function dg(n,t){eo=eo.filter(e=>(e.t+=t,e.hit===null&&(e.k.dead||(e.x=e.k.x,e.z=e.k.z),e.t>Eh+1.4)||TS[e.kind](e,e.t,e.hit===null?-1:e.t-e.hit,n,t)?(ld(e),!1):!0)),Na.forEach(e=>{e.t>1||(e.t+=t*6,e.scale.setScalar(e.s*Math.min(1,e.t)*(1+.15*Math.sin(Math.min(1,e.t)*Math.PI))))}),Ch=Ch.filter(e=>{if(e.t+=t,e.t>1.05)return jt.remove(e),!1;let i=Math.min(1,e.t*9);return e.scale.setScalar(Math.max(.01,e.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-e.t)*7))),e.position.y+=t*.35,!0}),ad=ad.filter(e=>{if(e.t+=t,e.t>2.6)return jt.remove(e),!1;if(e.v){let[i,,s]=e.v;e.v[1]-=13*t,e.position.x+=i*t,e.position.y+=e.v[1]*t,e.position.z+=s*t,e.rotation.x+=e.r[0]*t,e.rotation.z+=e.r[1]*t,e.position.y<.06&&Math.hypot(e.position.x,e.position.z)<Da(e.position.x,e.position.z)&&(e.position.y=.06,e.v[1]<-2.5?e.v=[i*.5,-e.v[1]*.35,s*.5]:(e.v=null,e.rotation.x=Math.PI/2))}return e.scale.setScalar(Math.min(1,(2.6-e.t)*4)),!0})}var zn=(n,t={})=>new $t({color:n,roughness:.68,...t}),Hs=zn("#e2452f"),xi=zn("#eef3f5"),Hi=zn("#2b3a44",{roughness:.5}),Ph=zn("#f2b61f"),pg=zn("#f4f9fc",{roughness:.92}),Fa=zn("#9aa9b3",{metalness:.55,roughness:.35}),Lh=zn("#a8743f"),Dh=zn("#2f7df0"),mg=zn("#1fb574"),Nh=zn("#f27a2c"),no=n=>new $t({color:n,emissive:n,emissiveIntensity:1.3,roughness:.4}),pd=new ft("#8e9ba3"),ES=new ft("#ffd36b"),AS=2.85,md=4.15,gg=7.7,Ws=n=>Math.PI/2-n*Math.PI/3,za=(n,t=AS)=>{let e=Ws(n);return[Math.cos(e)*t,Math.sin(e)*t]};function Nt(n,t,e=0,i=0,s=0,r){let o=new Kt(n,t);return o.position.set(e,i,s),o.castShadow=o.receiveShadow=!0,(r||null)?.add(o),o}var Ce=(n,t,e)=>new cn(n,t,e),pn=(n,t,e,i=14)=>new de(n,t,e,i),CS=[function(t){let e=Nt(new qt(1.15,28,14,0,Math.PI*2,0,Math.PI/2),pg,0,0,0,t);for(let a=1;a<4;a++)Nt(new Pe(1.15*Math.cos(a*.38),.018,6,40),zn("#d6e6ee"),0,1.15*Math.sin(a*.38),0,t).rotation.x=Math.PI/2;Nt(pn(.46,.46,.9,18),pg,0,.02,.95,t).rotation.x=Math.PI/2,Nt(new $o(.3,16),Hi,0,.16,1.405,t);let i=Nt(pn(.035,.04,2.6),Fa,-.95,1.3,.2,t),s=new te;s.position.set(-.95,2.35,.2),t.add(s);let r=Nt(new hn(.75,.48,8,1),new $t({color:"#f2b61f",side:Ae,roughness:.8}),.38,0,0,s),o=no("#ffd36b");return Nt(new qt(.11,12,8),o,0,1.17,0,t),{glow:o,tick(a,l){let c=r.geometry.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h);c.setZ(h,Math.sin(a*(4+l*8)+u*6)*.07*(u+.38))}c.needsUpdate=!0,s.rotation.y=Math.sin(a*.7)*.3+l*a*6},top:[0,1.3,0]}},function(t){Nt(Ce(1.7,1.1,1.3),Hs,0,.55,0,t),Nt(Ce(1.86,.12,1.46),xi,0,1.16,0,t),Nt(Ce(.42,.72,.04),Hi,-.3,.36,.66,t);let e=no("#ffd36b");Nt(Ce(.42,.28,.04),e,.42,.72,.66,t),Nt(pn(.12,.15,.75),Hi,-.5,1.55,-.25,t);let i=new te;i.position.set(1.05,0,-.55),t.add(i),Nt(pn(.045,.06,2.5),Fa,0,1.25,0,i);let s=new te;s.position.set(0,2.5,.08),i.add(s),Nt(new qt(.08,10,8),xi,0,0,0,s);for(let a=0;a<3;a++){let l=Nt(Ce(.09,.8,.03),xi,0,.4,0),c=new te;c.rotation.z=a*2.094,c.add(l),s.add(c)}let r=0,o=0;return{glow:e,tick(a,l,c){if(o+=c*(2+l*14),s.rotation.z=o,(r-=c)<0){r=l>.1?.05:.35;let h=t.localToWorld(new L(-.5,1.95,-.25));jt.worldToLocal(h),tn(h.x,h.y,h.z,(Math.random()-.5)*.4,1+l*2,(Math.random()-.5)*.4,.16+l*.1,1.4,l>.1?RS:pd,-.6)}},top:[0,1.25,0]}},function(t){Nt(Ce(1.1,.85,1),xi,0,.42,0,t),Nt(Ce(1.12,.14,1.02),Hs,0,.62,0,t),Nt(Ce(.36,.6,.04),Hi,0,.3,.51,t);let e=new te;e.position.set(0,.85,-.15),t.add(e);for(let[l,c]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){let h=Nt(pn(.025,.03,3.1,6),Hs,l*.55,1.55,c*.55,e);h.rotation.z=-l*.1,h.rotation.x=c*.1}for(let l=.3;l<3;l+=.42)Nt(Ce(.34-l*.07,.035,.34-l*.07),xi,0,l,0,e);let i=no("#ff4b3a");Nt(new qt(.09,10,8),i,0,3.15,0,e);let s=new te;s.position.set(0,2,.18),e.add(s),Nt(new qt(.5,18,8,0,Math.PI*2,0,.9),new $t({color:"#eef3f5",side:Ae,roughness:.5}),0,-.38,0,s).rotation.x=0,s.rotation.x=1.1,Nt(pn(.02,.02,.5,6),Fa,0,.1,0,s);let r=[],o=new Ee({color:"#7fe0ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let l=0;l<3;l++){let c=new Kt(new Pe(.3,.03,6,30),o.clone());c.position.set(0,3.15,0),c.rotation.x=Math.PI/2,e.add(c),r.push(c)}let a=1.1;return{glow:i,tick(l,c,h,u){i.emissiveIntensity=(Math.sin(l*4)>0?1.6:.2)+c*3,s.rotation.y+=((u.aim||0)-s.rotation.y)*Math.min(1,h*3),r.forEach((d,f)=>{let g=c*3-f*.25,x=Math.max(0,Math.min(1,1-g));d.scale.setScalar(1+(1-x)*5),d.material.opacity=c>0&&g>0&&g<1?.8*x:0})},top:[0,4,-.15]}},function(t){Nt(Ce(2,1.2,.12),Lh,0,.6,-.6,t),Nt(Ce(.12,1.2,1.2),Lh,-.95,.6,0,t),Nt(Ce(.12,1.2,1.2),Lh,.95,.6,0,t);let e=Nt(Ce(2.2,.1,1.5),Dh,0,1.28,0,t);e.rotation.x=.12;let i=[Hs,Dh,Ph,mg],s=Ce(.36,.36,.36);[[-.55,.18,-.25,0],[-.15,.18,-.25,1],[-.35,.54,-.25,2],[.45,.18,.1,3],[.45,.54,.1,0]].forEach(([c,h,u,d])=>Nt(s,i[d],c,h,u,t).rotation.y=c*7%.4);for(let c of[.1,.3])Nt(pn(.14,.14,.34),Nh,c,.17,.35,t);let r=new te;r.position.set(1.25,0,.5),t.add(r),Nt(pn(.06,.08,1.9),Ph,0,.95,0,r);let o=new te;o.position.y=1.85,r.add(o),Nt(Ce(1.2,.09,.09),Ph,-.45,0,0,o),Nt(pn(.008,.008,.5,4),Hi,-.95,-.25,0,o);let a=Nt(s,Hs,-.95,-.62,0,o),l=no("#ffd36b");return Nt(Ce(.5,.08,.08),l,0,1.18,.55,t),{glow:l,tick(c,h,u,d){o.rotation.y+=((d.swing||0)-o.rotation.y)*Math.min(1,u*2.5),a.position.y=-.62+Math.sin(c*1.3)*.03},top:[0,1.4,0]}},function(t){let e=new te;e.position.y=.55,t.add(e),Nt(Ce(2.1,.85,1),Hs,0,.42,0,e),Nt(Ce(2.12,.1,1.02),xi,0,.62,0,e),Nt(Ce(2.16,.08,1.06),xi,0,.88,0,e);for(let[r,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])Nt(pn(.05,.05,.55,6),Hi,r,-.27,o,e);let i=no("#ffd36b");for(let r of[-.6,0,.6])Nt(Ce(.32,.26,.04),i,r,.36,.51,e);Nt(Ce(.34,.65,.04),Hi,.85,.3,.51,e);for(let r=0;r<3;r++)Nt(Ce(.4,.06,.16),Fa,.85,-.1-r*.15,.62+r*.13,e);Nt(pn(.02,.02,.8,5),Fa,-.8,1.3,-.2,e);let s=0;return{glow:i,tick(r,o,a){if((s-=a)<0){s=.5;let l=t.localToWorld(new L(.5,1.5,-.3));jt.worldToLocal(l),tn(l.x,l.y,l.z,0,.6,0,.1,1.2,pd,-.4)}},top:[0,1.5,0]}},function(t){let e=new jn(1.05,1),i=Nt(e,new $t({color:"#f4f8fa",flatShading:!0,roughness:.5}),0,.05,0,t);i.scale.y=.92,Nt(pn(1,1.02,.22,24),Dh,0,.11,0,t),Nt(Ce(.4,.62,.3),xi,0,.31,.92,t),Nt(Ce(.28,.5,.04),Hi,0,.27,1.08,t);let s=no("#8fe8ff");Nt(new qt(.16,10,8),s,0,1.05,0,t);let r=new te;t.add(r),Nt(new qt(.32,16,12),xi,0,0,0,r),Nt(Ce(.12,.1,.12),Nh,0,-.42,0,r);let o=Nt(pn(.006,.006,1,4),Hi,0,0,0,t);return{glow:s,tick(a,l,c,h){h.fly=h.fly?h.fly+c:0;let u=h.fly?h.fly*h.fly*1.4:0;r.position.set(1.15+Math.sin(a*.8)*.06,2.3+Math.sin(a*1.1)*.08+u,-.2),o.visible=!h.fly,o.position.set(1.15,1.15+.58,-.2),o.scale.y=1.15,h.fly>7&&(h.fly=0)},top:[0,1.2,0]}}],RS=new ft("#4d5961"),gi=null,ri=[];function xg(){if(gi)return;gi=new te,jt.add(gi);for(let o=0;o<6;o++){let a=new te,[l,c]=za(o),h=Ws(o);a.position.set(l,0,c),a.rotation.y=Math.atan2(Math.cos(h),Math.sin(h)),gi.add(a);let u=new te;a.add(u);let d=CS[o](u);ri.push({g:a,inner:u,...d,pulse:0,shake:0,s:0,on:!1})}let n=new te;gi.add(n),Nt(pn(.05,.06,1.6,8),Lh,0,.8,0,n);for(let o=0;o<6;o++){let a=Ws(o),l=Nt(Ce(.55,.13,.04),[Hs,xi,Ph,Dh,Nh,mg][o],.3,1.45-o*.17,0),c=new te;c.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))-Math.PI/2,c.add(l),n.add(c)}let t=ri[2],e=t.g.localToWorld(new L(0,3.9,-.15));gi.worldToLocal(e);let i=new Tr({color:"#2b3a44"}),s=new qt(.045,8,6),r=["#ff5a4a","#ffd36b","#7fe0ff","#9dff8a"].map(o=>new Ee({color:o,toneMapped:!1}));for(let o of[0,1,3,4,5]){let a=ri[o].g.localToWorld(new L(...ri[o].top));gi.worldToLocal(a);let l=[];for(let c=0;c<=12;c++){let h=c/12,u=e.clone().lerp(a,h);if(u.y-=Math.sin(h*Math.PI)*.55,l.push(u),c&&c<12){let d=new Kt(s,r[c%4]);d.position.copy(u),d.position.y-=.05,gi.add(d)}}gi.add(new Wo(new ae().setFromPoints(l),i))}for(let[o,a]of[[1.2,-1.3],[1.45,-1.1],[-1.6,1]])Nt(pn(.17,.17,.42),Nh,o,.21,a,gi)}function _g(n){ri.forEach((t,e)=>{t.on=e<n,t.glow.emissiveIntensity=t.on?1.3:.12})}function gd(n,t){let e=ri[n];if(!e)return;let i=e.g.position;if(t)e.pulse=1,e.s=1,Pa(i.x,1.6,i.z,10,2.2),n===3&&(e.swing=(e.swing||0)+Math.PI/2),n===2&&(e.aim=(Math.random()-.5)*2);else{e.shake=1;for(let s=0;s<12;s++)tn(i.x+(Math.random()-.5),1.2,i.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,.2,.9,pd,1)}}function yg(){let n=ri[5];n&&!n.fly&&(n.fly=.001)}function xd(){ri.forEach((n,t)=>{n.pulse=1,n.s=1.4;let e=n.g.position;Pa(e.x,2,e.z,16,3)})}var IS=(()=>{let n=new Qe(.09,.32,10);n.rotateZ(-Math.PI/2);let t=new Qe(.08,.14,3);return t.rotateZ(Math.PI/2),t.translate(-.2,0,0),[n,t]})(),PS=zn("#3d8ee8",{roughness:.35,metalness:.2}),Uh=[];function vg(n,t,e){let i=new te;IS.forEach(r=>Nt(r,PS,0,0,0,i)),i.position.set(n[0],1.1,n[1]),jt.add(i);let s=Math.hypot(t[0]-n[0],t[1]-n[1]);Uh.push({g:i,a:n,b:t,t:0,T:.55+s*.06,h:1.4+s*.22,done:e})}var Ba=0,Oa=0;function Mg(n){if(Oa=n?1:0,n){for(let t of ri){let e=t.g.position;Vs(e.x,e.z)}zf(0,gg,2.4,!0),io=2.4,bt.shake=.5}}function bg(n,t){for(let e=Uh.length-1;e>=0;e--){let i=Uh[e];i.t+=t;let s=Math.min(1,i.t/i.T),r=i.a[0]+(i.b[0]-i.a[0])*s,o=i.a[1]+(i.b[1]-i.a[1])*s,a=1.1+Math.sin(s*Math.PI)*i.h;i.g.lookAt(r+(i.b[0]-i.a[0])*.01,a+Math.cos(s*Math.PI)*i.h*.03,o+(i.b[1]-i.a[1])*.01),i.g.position.set(r,a,o),i.g.rotateX(n*20),Math.random()<.5&&tn(r,a,o,0,.2,0,.06,.35,ES,0),s>=1&&(jt.remove(i.g),Uh.splice(e,1),Pa(r,a,o,8,1.6),i.done?.())}Ba+=(Oa-Ba)*Math.min(1,t*(Oa?.7:3)),ri.forEach((e,i)=>{e.g.position.y=-Ba*(1.2+i%3*.3),e.g.rotation.z=Ba*(i%2?.25:-.2),e.g.rotation.x=Ba*.15*(i%3-1)});for(let e of ri){e.pulse=Math.max(0,e.pulse-t*2.2),e.shake=Math.max(0,e.shake-t*2.5),e.s=Math.max(0,e.s-t*.7);let i=Math.sin(e.pulse*Math.PI*2.5)*e.pulse;e.inner.scale.set(1+i*.07,1-i*.09,1+i*.07),e.inner.rotation.z=Math.sin(n*40)*.05*e.shake,e.tick(n,e.s,t,e)}}var io=-1,LS=["day","dusk","night"],DS=n=>4.75+Math.max(0,n)*.295;function ka(n,t=1){let e=DS(n),i=LS[(t-1)%3];if(P0(n>0&&n<=3?e:0),Oa&&n>=10&&(Oa=0),io<0||Math.abs(e-io)>.01){let s=io>0&&e<io;zf(0,gg,e,s),s&&(bt.shake=Math.max(bt.shake,.25),bt.dv-=.6),io=e}_h(i)}async function Sg(){for(let n of["night","dusk","day"])_h(n),await xh}var wg=[["Herring","Krill","Squid","Cod"],["Low","Mid","High","Max"],["Slush","Snow","Ice","Berg"],["Beta","Live","Viral","Legend"],["Calm","Breezy","Gusty","Gale"],["Nap","Snack","Work","Party"]],Tg=["N","NE","E","SE","S","SW","W","NW"],Eg=[["red","#e8413c"],["blue","#2f7df0"],["yellow","#f2b61f"],["green","#1fb574"]],_d=["88.5","92.1","97.3","101.9","104.7"],so={knob:{t:"pick"},compass:{t:"pick"},crates:{t:"pick"},tuner:{t:"pick"},lever:{t:"lev",max:5},scale:{t:"lev",max:6},thermo:{t:"lev",max:6},toggle:{t:"tog"},button:{t:"tap",need:1},morse:{t:"tap",need:3},hold:{t:"tap",need:1},crank:{t:"tap",need:2}},Fh=n=>so[n.k].t,Ag=n=>so[n.k].need||0,Cg=n=>n.k==="knob"?4:n.k==="compass"?8:n.k==="crates"?4:n.k==="tuner"?5:so[n.k].t==="lev"?so[n.k].max+1:2,US=["Press","Smash","Bonk","Slap"];function yd(n,t){switch(n.k){case"knob":return`Turn ${n.n} to ${wg[n.o][t]}`;case"compass":return`Aim ${n.n} ${Tg[t]}`;case"crates":return`Load the ${Eg[t][0]} crate on ${n.n}`;case"tuner":return`Tune ${n.n} to ${_d[t]}`;case"lever":return`Set ${n.n} to ${t}`;case"scale":return`Weigh ${t} fish on ${n.n}`;case"thermo":return`Set ${n.n} to ${t>3?"+":""}${t-3}\xB0`;case"toggle":return`Switch ${n.n} ${t?"ON":"OFF"}`;case"button":return`${US[t%4]} ${n.n}`;case"morse":return`Tap ${n.n} three times`;case"hold":return`Hold down ${n.n}`;case"crank":return`Crank ${n.n} twice`}}var NS=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),FS='<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="#2f7df0"/><path d="M17 7l5-4v8z" fill="#2f7df0"/><circle cx="6" cy="6" r="1.2" fill="#fff"/></svg>';function BS(n){let t=n.i,e="";switch(n.k){case"knob":e=`<div class="knob"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="31" fill="#0b2b3c"/><circle cx="50" cy="50" r="31" fill="#3b5b6b"/><circle cx="50" cy="50" r="24" fill="#5a7c8c"/><g class="kp"><rect x="46.5" y="20" width="7" height="24" rx="3.5" fill="#ffc51f"/></g></svg>${wg[n.o].map((i,s)=>`<button class="kl k${s}" data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div>`;break;case"compass":e=`<div class="comp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#dfe9ee"/><g class="dp"><path d="M50 30 L60 52 L50 47 L40 52Z" fill="#e5341f"/><circle cx="50" cy="56" r="6" fill="#0b2b3c"/></g></svg>${Tg.map((i,s)=>{let r=s*Math.PI/4;return`<button class="cd" style="left:${50+Math.sin(r)*39}%;top:${50-Math.cos(r)*39}%" data-pick="${t}" data-v="${s}">${i}</button>`}).join("")}</div>`;break;case"crates":e=`<div class="crates">${Eg.map(([i,s],r)=>`<button class="crate" style="--c:${s}" data-pick="${t}" data-v="${r}"><i></i><span>${i}</span></button>`).join("")}</div>`;break;case"tuner":e=`<div class="tuner"><div class="scope"><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path class="wave" fill="none" stroke="#7fe0ff" stroke-width="2.5"/></svg><b class="fq">88.5</b></div><div class="presets">${_d.map((i,s)=>`<button data-pick="${t}" data-v="${s}">${i}</button>`).join("")}</div></div>`;break;case"lever":e=`<div class="lever" data-lev="${t}" data-max="5"><div class="slot">${[0,1,2,3,4,5].map(i=>`<span style="left:${i*20}%">${i}</span>`).join("")}</div><div class="hdl"></div></div>`;break;case"scale":e=`<div class="scale"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u2212</button><div class="pan"><div class="fishes"></div><i></i></div><button class="st" data-step="${t}" data-d="1" data-max="6">+</button></div>`;break;case"thermo":e=`<div class="thermo"><button class="st" data-step="${t}" data-d="-1" data-max="6">\u25BC</button><div class="tube"><i></i><b>0\xB0</b></div><button class="st" data-step="${t}" data-d="1" data-max="6">\u25B2</button></div>`;break;case"toggle":e=`<button class="tog" data-tog="${t}"><span>OFF</span><i></i></button>`;break;case"button":e=`<button class="push" data-tap="${t}"><span>PUSH</span></button>`;break;case"morse":e=`<div class="morse"><button class="key" data-tap="${t}" data-morse="1"><i></i></button><div class="dots"></div></div>`;break;case"hold":e=`<button class="hold" data-hold="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#dfe9ee" stroke-width="9"/><circle class="ring" cx="50" cy="50" r="42" fill="none" stroke="#1fb574" stroke-width="9" stroke-dasharray="264" stroke-dashoffset="264" transform="rotate(-90 50 50)"/><path d="M42 30h16v26l-5 5v12h-6V61l-5-5z" fill="#0b2b3c"/></svg><span>HOLD</span></button>`;break;case"crank":e=`<div class="crank" data-crank="${t}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#5a7c8c"/><circle cx="50" cy="50" r="30" fill="#3b5b6b"/><g class="arm"><rect x="46" y="14" width="8" height="38" rx="4" fill="#dfe9ee"/><circle cx="50" cy="16" r="10" fill="#e5341f"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg><div class="cdots"><i></i><i></i></div></div>`;break}return`<div class="ctl" data-k="${n.k}" data-c="${t}"><label>${NS(n.n)}</label>${e}</div>`}function Rg(n){return`<div class="stn">${n.c.map(BS).join("")}</div>`}function vd(n,t,e,i){for(let s of t.c){let r=n.querySelector(`.ctl[data-c="${s.i}"]`);if(!r)continue;let o=+(e.c[s.i]||0);if(r.classList.toggle("stolen",s.i===i),r.querySelector("label").textContent=s.i===i?"??? a skua took the label":s.n,r.querySelectorAll("[data-pick]").forEach(a=>a.classList.toggle("on",+a.dataset.v===o)),s.k==="knob"&&(r.querySelector(".kp").style.transform=`rotate(${[-45,45,135,225][o]}deg)`),s.k==="compass"&&(r.querySelector(".dp").style.transform=`rotate(${o*45}deg)`),s.k==="tuner"){let a=2+o*1.6,l="M0 20";for(let c=0;c<=200;c+=4)l+=` L${c} ${20+Math.sin(c/200*a*6.283)*14}`;r.querySelector(".wave").setAttribute("d",l),r.querySelector(".fq").textContent=_d[o]+" MHz"}if(s.k==="lever"&&(r.querySelector(".hdl").style.left=`${o*20}%`),s.k==="scale"&&(r.querySelector(".fishes").innerHTML=Array.from({length:o},()=>FS).join("")||"<em>empty</em>"),s.k==="thermo"&&(r.querySelector(".tube i").style.height=`${8+o/6*84}%`,r.querySelector(".tube b").textContent=`${o>3?"+":""}${o-3}\xB0`),s.k==="toggle"){let a=r.querySelector(".tog");a.classList.toggle("on",!!o),a.firstChild.textContent=o?"ON":"OFF"}}}function Ig(n,t,e){let i=null,s=null,r=(u,d)=>{t.c[u]=d,e("set",u)},o=(u,d=1)=>{t.t[u]=(t.t[u]||0)+d,e("tap",u)};n.addEventListener("pointerdown",u=>{let d=u.target.closest("[data-pick],[data-step],[data-tog],[data-tap],[data-hold],[data-lev],[data-crank]");if(!d)return;u.preventDefault();let f=d.dataset;if(f.pick)r(f.pick,+f.v);else if(f.step)r(f.step,Math.max(0,Math.min(+f.max,(+t.c[f.step]||0)+ +f.d)));else if(f.tog)r(f.tog,t.c[f.tog]?0:1);else if(f.tap){if(o(f.tap),f.morse){let g=d.parentNode.querySelector(".dots");for(g.insertAdjacentHTML("beforeend","<i></i>");g.children.length>6;)g.firstChild.remove()}d.classList.remove("hit"),d.offsetWidth,d.classList.add("hit")}else if(f.hold){d.classList.add("down");let g=d.querySelector(".ring"),x=performance.now();i={b:d,id:f.hold};let m=()=>{if(!i||i.b!==d)return;let p=Math.min(1,(performance.now()-x)/1100);if(g.style.strokeDashoffset=264*(1-p),p>=1){o(f.hold),a(),d.classList.add("hit");return}requestAnimationFrame(m)};e("hold",f.hold),m()}else if(f.lev)d.setPointerCapture(u.pointerId),s={k:"lev",b:d,id:f.lev,max:+f.max},l(u);else if(f.crank){d.setPointerCapture(u.pointerId);let g=d.getBoundingClientRect();s={k:"crank",b:d,id:f.crank,cx:g.left+g.width/2,cy:g.top+g.height/2,a:null,sum:0},c(u)}});let a=()=>{if(i){i.b.classList.remove("down");let u=i.b.querySelector(".ring");u.style.strokeDashoffset=264,i=null}},l=u=>{let d=s.b.querySelector(".slot").getBoundingClientRect(),f=(u.clientX-d.left)/d.width,g=Math.max(0,Math.min(s.max,Math.round(f*s.max)));g!==+(t.c[s.id]||0)&&r(s.id,g)},c=u=>{let d=Math.atan2(u.clientX-s.cx,-(u.clientY-s.cy));if(s.a!==null){let f=d-s.a;if(f>Math.PI&&(f-=6.283),f<-Math.PI&&(f+=6.283),s.sum+=f,s.b.rot=(s.b.rot||0)+f,s.b.querySelector(".arm").style.transform=`rotate(${s.b.rot}rad)`,Math.floor(Math.abs(s.sum)/6.283)>=1){s.sum=0,o(s.id);let x=s.b.querySelectorAll(".cdots i"),m=s.b.n=((s.b.n||0)+1)%3;x.forEach((p,_)=>p.classList.toggle("on",_<m))}else e("crank",s.id)}s.a=d};n.addEventListener("pointermove",u=>{s&&(s.k==="lev"?l(u):c(u))});let h=()=>{s=null,a()};n.addEventListener("pointerup",h),n.addEventListener("pointercancel",h),n.addEventListener("pointerleave",u=>{i&&u.target===n&&a()})}var st=n=>document.querySelector(n),Gg=n=>[...document.querySelectorAll(n)],OS=n=>Array.from({length:n},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),Gn=n=>n[Math.random()*n.length|0],Va=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n},Xs=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Wi=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},ne=sessionStorage.getItem("cc-pid");ne||(ne=OS(10),sessionStorage.setItem("cc-pid",ne));var fo=()=>(Wi("lf-nick")||"Penguin").slice(0,12),co=(n,t,e)=>n.some(i=>i[0]===t)?t:e,Ha=(()=>{let n={};try{n=JSON.parse(Wi("lf-fit"))||{}}catch{}return{h:co(wf,n.h,"none"),p:co(Tf,n.p,"solid"),x:co(Ef,n.x,"none")}})(),yi=[{n:"Director",b:"Command Igloo",c:"#f2b61f",st:["Throne","Signal Deck","Launch Pad"],k:["knob","compass","hold","button","lever","toggle"],w:["Vision Beam","Board Bell","Pivot Lever","Crown Polish","Mission Gong","Speech Mic","Flag Hoist","Investor Wave","Throne Warmer","Synergy Scepter","Season Drum","Founder Flag","Launch Key","Royal Fan"]},{n:"Engineer",b:"Generator Shed",c:"#e8413c",st:["Boiler","Fuse Box","Pipe Works"],k:["lever","toggle","crank","knob","button","thermo"],w:["Fish Cannon","Snow Compiler","Krill Throttle","Bug Net","Deploy Sled","Frost Firewall","Beak Bot","Debug Flipper","Robo Waddle","Cache Freezer","Boiler Valve","Turbine Brake","Fuse Twelve","Pipe Wrench"]},{n:"Comms",b:"Radio Mast",c:"#2f7df0",st:["Radio Desk","Dish Roof","Telegraph"],k:["tuner","compass","morse","toggle","knob","button"],w:["Radio Dial","Satellite Dish","Hype Horn","Morse Key","Billboard Glow","Viral Waddle","Snowstagram Filter","Slogan Mixer","Ad Blimp","Meme Machine","Jingle Organ","Static Scrubber","Signal Booster","Echo Chamber"]},{n:"Fish Keeper",b:"Fish Depot",c:"#1fb574",st:["Weigh Station","Loading Dock","Vault"],k:["scale","crates","knob","lever","button","toggle"],w:["Fish Vault","Krill Futures","Herring Hedge","Burn Valve","Cod Coupons","Tax Glacier","Runway Ruler","Salmon Shares","Coin Flipper","Audit Lamp","Budget Blender","Profit Pump","Fish Scale","Crate Crane"]},{n:"People & Ops",b:"Bunkhouse",c:"#f27a2c",st:["Bunk Room","Mess Hall","Heater Room"],k:["thermo","toggle","knob","button","crates","lever"],w:["Huddle Heater","Nap Schedule","Snack Chute","Hiring Slide","Morale Mittens","Igloo Wi-Fi","Fish Pizza Oven","Waddle Desk","Culture Kazoo","Molting Leave","Badge Printer","Cocoa Glacier","Bunk Bell","Sock Dryer"]},{n:"Scientist",b:"Lab Dome",c:"#b25be8",st:["Microscope","Core Drill","Sample Lab"],k:["lever","crank","toggle","tuner","hold","knob"],w:["Microscope Focus","Ice Core Drill","Sample Mixer","Krill Counter","Aurora Lamp","Balloon Winch","Petri Fridge","Plankton Zoom","Gizmo Lever","Data Igloo","Spectro Dial","Lab Goggles","Beaker Bubbler","Tide Gauge"]}],zS=["Launch the weather balloon","Send the supply signal","Fire up the aurora lamp","Ship the fish export","Survive the board meeting","Pitch the walrus investors","Restart the big generator","Beam the quarterly report"],Ed=n=>"\u{1F41F}"+(n>=1e12?(n/1e12).toFixed(1)+"T":n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?Math.round(n/1e3)+"K":Math.round(n)),ro,ve=(n,t=.09,e="square",i=.05)=>{try{ro||=new(window.AudioContext||window.webkitAudioContext);let s=ro.createOscillator(),r=ro.createGain();s.type=e,s.frequency.value=n,r.gain.value=i,r.gain.exponentialRampToValueAtTime(1e-4,ro.currentTime+t),s.connect(r).connect(ro.destination),s.start(),s.stop(ro.currentTime+t)}catch{}},_i=n=>{try{navigator.vibrate?.(n)}catch{}},Pg=new Proxy({},{get:(n,t)=>t==="beast"?()=>{ve(90,.5,"sawtooth",.08)}:()=>{}}),Xi=null,Le=!1,C=null,Hg=0,Md=0,mn={c:{},t:{},h:0,l:0},vi=()=>C&&C.host===ne;function hs(){ti.publish({pid:ne,nick:fo(),fit:Ha,code:Le?null:Xi,in:mn,g:vi()&&!Le?C:null})}var Ad=()=>ti.peers().filter(n=>n.code===Xi),kS={c:{},t:{},h:0,l:0};function qi(n){return n===ne?mn:ti.peers().find(e=>e.pid===n)?.in||kS}var Wg=()=>Date.now()+Hg,Bh=n=>(C.P[n]||[]).flatMap(t=>t.c),VS=(n,t)=>Bh(n).find(e=>e.i===t);function Xg(){C={host:ne,ph:"lobby",pl:[],q:0,run:10,prog:0,tgt:0,ok:0,miss:0,val:0,st:0,best:0,P:{},I:{},M:null,E:null,nev:0,nmis:0,lead:null,fx:{},now:Date.now()}}var Oh=(n,t,e={})=>({id:n,n:String(t||"Penguin").slice(0,12),h:co(wf,e.h,"none"),p:co(Tf,e.p,"solid"),x:co(Ef,e.x,"none")});function GS(n){let t={};return C.pl.forEach((e,i)=>{let s=yi[e.r],r=Le?Va(Object.keys(so)).slice(0,6):Va(s.k),o=Va(Le?yi.flatMap(l=>l.w):s.w),a=Le?Va(yi.flatMap(l=>l.st)).slice(0,3):s.st;t[e.id]=a.map((l,c)=>({n:l,c:[0,1].map(h=>{let u=r[c*2+h];return{i:`${n}${i}${c}${h}`,n:o[c*2+h],k:u,...u==="knob"?{o:Math.random()*6|0}:{}}})}))}),t}function Vh(n){let t=C.pl.length,e=Date.now();C.q=n,C.prog=0,C.ph="play",C.I={},C.E=null,C.M=null,C.fx={},C.tgt=Le?8+n*3:6+t*5+n*3,C.lead=Le?ne:C.pl[(n-1)%t].id,C.P=GS(n),C.nev=e+(n>=2?13e3+Math.random()*8e3:1e13),C.nmis=e+(Le||t<2?1e13:9e3),C.pl.forEach((i,s)=>qs(i.id,e+3e3+s*700))}var HS=()=>Math.max(5e3,12500-C.q*900)+(C.q===1&&C.ok<6?3e3:0),WS=(n,t)=>+(qi(n).c[t.i]||0);function XS(){let n=new Set(Object.values(C.I).filter(Boolean).map(t=>t.c));return C.M?.reqs.forEach(t=>n.add(t.c)),n}function qg(n){let t=XS(),e=[];for(let i of C.pl)for(let s of Bh(i.id))!t.has(s.i)&&n(i.id,s)&&e.push([i.id,s]);return e}function Yg(n,t){let e=WS(n,t),i=Fh(t);if(i==="tap")return Math.random()*4|0;if(i==="tog")return e?0:1;let s;do s=Math.random()*Cg(t)|0;while(s===e);return s}function qs(n,t=Date.now()){if(C.M&&C.M.lead===n){C.I[n]=null;return}let e=qg(()=>!0);if(!e.length){C.I[n]=null;return}let i=e.filter(([c])=>c!==n),s=e.filter(([c])=>c===n),[r,o]=i.length&&(Math.random()<.8||!s.length)?Gn(i):Gn(s),a=Yg(r,o),l=HS();C.I[n]={c:o.i,o:r,v:a,b:+(qi(r).t[o.i]||0),n:Ag(o),x:yd(o,a),s:t,e:t+l,d:l}}var Lg=(n,t,e,i,s)=>{let r=VS(n,t);if(!r)return!1;let o=qi(n);return Fh(r)==="tap"?+(o.t[t]||0)-i>=s:+(o.c[t]||0)===e};function qS(n){C.pl=C.pl.filter(t=>t.id!==n),delete C.P[n],delete C.I[n];for(let t in C.I)C.I[t]&&C.I[t].o===n&&qs(t);C.M&&(C.M.lead===n||C.M.reqs.some(t=>t.o===n))&&(C.M=null),C.lead===n&&C.pl.length&&(C.lead=C.pl[0].id),C.pl.length||(C.ph="over")}function YS(n){let t=C.lead,e=C.pl.length,i=qg((o,a)=>(o!==t||e<2)&&Fh(a)!=="tap"),s=[];for(let[o,a]of Va(i)){if(s.length>=(e>3?3:2))break;if(s.some(c=>c.o===o)&&i.some(([c])=>!s.some(h=>h.o===c)))continue;let l=Yg(o,a);s.push({c:a.i,o,v:l,x:yd(a,l),r:C.pl.findIndex(c=>c.id===o),d:0})}if(s.length<2){C.nmis=n+5e3;return}let r=Math.max(16e3,26e3-C.q*900);C.M={lead:t,m:Gn(zS),reqs:s,s:n,e:n+r,d:r},C.I[t]=null,C.nmis=n+1e13}function $S(){let n=Date.now(),t=C.pl.map(r=>r.id),e=["seal","blizzard","crack","skua"];C.q>=3&&t.length>1&&e.push("orca","orca"),e.push("freeze");let i=Gn(e),s=Gn(t);if(i==="orca"||i==="seal"){let r=i==="orca"?6500:7e3;C.E={k:i,e:n+r,t:s,b:Object.fromEntries(t.map(o=>[o,i==="orca"?qi(o).h:qi(o).l]))};for(let o in C.I)C.I[o]&&(C.I[o].e+=r);C.M&&(C.M.e+=r)}else if(i==="skua"){let r=Gn(Bh(s));C.E={k:i,e:n+12e3,t:s,c:r?.i}}else if(i==="freeze"){let r=Gn(Bh(s));C.E={k:i,e:n+15e3,t:s,c:r?.i}}else C.E={k:i,e:n+(i==="blizzard"?14e3:11e3),t:s};C.nev=n+17e3+Math.random()*12e3-Math.min(6e3,C.q*700)}function ZS(){if(!vi())return;let n=Date.now(),t=!1;if(C.ph==="lobby"){let e=[Oh(ne,fo(),Ha),...Ad().filter(i=>!i.g&&ti.age(i.pid)<15e3).map(i=>Oh(i.pid,i.nick,i.fit))].slice(0,6);JSON.stringify(e)!==JSON.stringify(C.pl)&&(C.pl=e,t=!0)}else if(C.ph==="play"){if(!Le)for(let i of[...C.pl])i.id!==ne&&ti.age(i.id)>2e4&&(qS(i.id),t=!0);let e=i=>25e4*C.q*C.q*(1+C.pl.length/3)*i*(1+Math.min(C.st,10)*.1);for(let i of C.pl){let s=C.I[i.id];if(!s){C.M&&C.M.lead===i.id||(qs(i.id),t=!0);continue}n<s.s||(Lg(s.o,s.c,s.v,s.b,s.n)?(C.prog++,C.ok++,C.st++,C.best=Math.max(C.best||0,C.st),C.val+=e(1),C.fx[i.id]={k:"ok",t:n,o:s.o},qs(i.id),t=!0):n>s.e&&(C.run--,C.miss++,C.st=0,C.fx[i.id]={k:"miss",t:n,o:s.o},qs(i.id),t=!0))}if(C.M){let i=C.M,s=!0;for(let r of i.reqs){let o=Lg(r.o,r.c,r.v)?1:0;o!==r.d&&(r.d=o,t=!0),o||(s=!1)}s?(C.prog+=3,C.ok++,C.val+=e(4),C.fx._={k:"mission",t:n,m:i.m},C.M=null,qs(i.lead,n+800),C.nmis=n+15e3+Math.random()*9e3,t=!0):n>i.e&&(C.run-=2,C.miss++,C.fx._={k:"missionmiss",t:n,m:i.m},C.M=null,qs(i.lead,n+800),C.nmis=n+15e3+Math.random()*9e3,t=!0)}else n>C.nmis&&(YS(n),t=!0);if(C.E){let i=C.E;if(i.k==="orca"||i.k==="seal"){let s=i.k==="orca"?1:5;C.pl.every(o=>(i.k==="orca"?qi(o.id).h:qi(o.id).l)-(i.b[o.id]??0)>=s)?(C.E=null,C.prog++,C.fx._={k:i.k+"ok",t:n,p:i.t},t=!0):n>i.e&&(C.run-=i.k==="orca"?2:1,C.E=null,C.fx._={k:i.k+"miss",t:n,p:i.t},t=!0)}else n>i.e&&(C.E=null,t=!0)}else n>C.nev&&($S(),t=!0);C.run<=0?(C.run=0,C.ph="over",t=!0):C.prog>=C.tgt&&(C.ph="q",C.qe=n+5500,C.run=Math.min(10,C.run+2),C.val*=1.25,C.M=null,C.E=null,t=!0)}else C.ph==="q"&&n>C.qe&&(Vh(C.q+1),t=!0);(t||n-C.now>1e3)&&(C.now=n,Le||hs(),$s())}setInterval(ZS,90);ti.onChange(()=>{if(!Xi||vi()||Le)return;let n=Ad().find(t=>t.g&&t.g.host===t.pid);n&&n.g.now!==Md&&(Md=n.g.now,Hg=n.g.now-Date.now(),C=n.g,$s())});var rn={fx:{},run:10,q:0,ph:"",E:"",M:0},zh=!1,ho=0;function $s(){if(!C)return;for(let s of C.pl){let r=C.fx?.[s.id],o=rn.fx[s.id];r&&(!o||o.t!==r.t)&&Dg(s.id,r)}let n=C.fx?._,t=rn.fx._;n&&(!t||t.t!==n.t)&&Dg(null,n),rn.fx=JSON.parse(JSON.stringify(C.fx||{})),C.ph!==rn.ph&&KS(rn.ph,C.ph),(C.run!==rn.run||C.q!==rn.q)&&(ka(C.ph==="lobby"?10:C.run,Math.max(1,C.q)),C.run<rn.run&&C.ph!=="lobby"&&(ve(110,.4,"sawtooth",.07),_i(150)),rn.run=C.run,rn.q=C.q);let e=C.E?C.E.k+C.E.e:"";e!==rn.E&&(JS(C.E),rn.E=e);let i=C.M?C.M.s:0;if(i!==rn.M){let s=Zs(C.M?.lead??C.lead),r=Ze[s];if(Ze.forEach(o=>{o&&(o.bigTo=1)}),C.M&&r)if(r.bigTo=1.3,r.emote(0),mi("MISSION!",r.x,3.2,r.z,2.2),Cd(2200,s),C.M.lead===ne){_i([60,40,60]);for(let o=0;o<3;o++)setTimeout(()=>ve(700+o*150,.1,"triangle",.07),o*90)}else ve(500,.2,"triangle");rn.M=i}Gh()}var Zs=n=>C?C.pl.findIndex(t=>t.id===n):-1;function Dg(n,t){let e=Zs(n),i=Zs(t.o);if(t.k==="ok"){i>=0&&gd(i,!0);let s=Ze[i],r=Ze[e];s&&r&&i!==e?(s.face=Math.atan2(r.x-s.x,r.z-s.z),s.emote(2),vg([s.x,s.z],[r.x,r.z],()=>{r.emote(Gn([0,3,5])),r.sv=4})):r&&r.emote(Gn([0,3,5])),n===ne&&(ve(880,.08),setTimeout(()=>ve(1320,.1),70),Og("ok"),rw(C.st>2?`+1 \xB7 streak ${C.st}`:"+1"))}else if(t.k==="miss")i>=0&&gd(i,!1),Ze[e]&&(Ze[e].bonk(7),Ze[e].emote(1)),n===ne&&(ve(160,.25,"sawtooth"),_i(120),Og("miss"));else if(t.k==="mission"){xd(),yg(),kf(0,0,90),Ze.forEach(s=>s?.emote(Gn([0,3,5]))),Vn(`Mission done: ${t.m}!`),Cd(3500);for(let s=0;s<4;s++)setTimeout(()=>ve(523+s*131,.15,"triangle",.07),s*110)}else t.k==="missionmiss"?(Vn(`Mission failed: ${t.m}. The ice cracked`),Ze.forEach(s=>s?.emote(1)),_i(250)):t.k==="orcaok"?(Ih("miss"),Vn("Huddle held! The orca missed"),ve(660,.1),setTimeout(()=>ve(990,.15),90)):t.k==="orcamiss"?(Ih("miss"),mi("CRUNCH!",0,3,0,2.6),Vn("The orca took a bite of the ice!"),_i(300)):t.k==="sealok"?(La(),Vn("The seal slid away"),ve(700,.1)):t.k==="sealmiss"&&(La(),Vn("The seal broke the ice"),_i(200))}function JS(n){if(Gf(n&&n.k==="blizzard"?2:0),!n){La(),Id(),st("#panelWrap").classList.remove("flip");return}let t=Zs(n.t),e=Ze[t];if(n.k==="orca"&&e&&(dd(0,e,Pg),Cd(2600,t)),n.k==="skua"&&e&&(dd(2,e,Pg),setTimeout(()=>{C?.E?.k==="skua"&&Ih("miss")},2200)),n.k==="seal"&&e){let i=Ws(t),s=1.4;O0([Math.cos(i)*s,Math.sin(i)*s,0]),z0()}n.k==="crack"&&(bt.shake=.35),n.k==="freeze"&&e&&(e.scared=1,setTimeout(()=>{e&&(e.scared=0)},1500)),n.t===ne&&(n.k==="freeze"&&(ho=0,Vn("A control froze solid! Tap the ice to break it")),n.k==="blizzard"&&aw(),n.k==="crack"&&(st("#panelWrap").classList.add("flip"),Vn("Ice crack! Your console flipped. Turn your phone around")),n.k==="skua"&&Vn("A skua stole one of your labels!"))}function KS(n,t){if(rn.ph=t,t==="q"){for(let e=0;e<3;e++)setTimeout(()=>ve([523,659,784][e],.15),e*120);xd(),C.q>=3&&!zh&&!Le&&(zh=!0,Wi("lf-wins",String((+Wi("lf-wins")||0)+1)),Vn("+1 Pen Island win toward new outfits"))}if(t==="over"){ve(110,.6,"triangle",.08);let e=Math.max(0,C.q-1);Wi("cc-best",Math.max(e,+Wi("cc-best")||0))}t==="play"&&(kn=0,uo="",Ug(!1)),t==="q"&&Ug(!0),t==="over"&&(Mg(!0),Ze.forEach((e,i)=>{e&&(e.floating=!0,e.y=-.32,e.emote(1))})),(t==="lobby"||n==="over"&&t!=="over")&&Ze.forEach(e=>{e&&(e.floating=!1,e.y=0)})}var Ze=[],Ys=[];function $g(){let n=C?C.pl:[{id:ne,n:fo(),...Ha}];for(let t=0;t<6;t++){let e=n[t],i=Ze[t];if(e&&(!i||i.who!==e.id+e.h+e.p+e.x)){i?.dispose();let s=new Sh(t,{h:e.h,p:e.p,x:e.x});s.who=e.id+e.h+e.p+e.x;let[r,o]=za(t,md);s.x=r,s.z=o,s.yaw=s.face=Math.atan2(r,o),Ze[t]=s,Ys[t]||=D0(),Ys[t].visible=!0,Ys[t].position.set(r,.008,o)}else!e&&i&&(i.dispose(),Ze[t]=null,Ys[t]&&(Ys[t].visible=!1))}_g(n.length)}function Ug(n){Ze.forEach((t,e)=>{if(!t)return;let[i,s]=n?za(e,1.15+e%2*.5):za(e,md);t.tx=i,t.tz=s})}function jS(n,t,e){if(n.tx===void 0){n.pose(performance.now()/1e3,e);return}let i=n.tx-n.x,s=n.tz-n.z,r=Math.hypot(i,s),o=Math.min(r/e,5.5),a=0,l=0;r>.05?(a=i/r*o,l=s/r*o,n.x+=a*e,n.z+=l*e):n.moving&&(n.moving=!1,n.yaw=n.face=Math.atan2(n.x,n.z)+(C?.ph==="q"?Math.PI:0),C?.ph==="q"&&n.emote(Gn([0,3,4,5]))),r>.05&&(n.moving=!0),Ys[t]&&Ys[t].position.set(n.x,.008,n.z),n.pose(performance.now()/1e3,e,a,l)}var kh=new L(0,9,16),Ng=new L(0,.6,0),ao=new L,Zg=0,bd=-1;function Cd(n,t=-1){Zg=performance.now()+n,bd=t}function QS(n,t){let e=Zs(ne),i=C&&C.ph==="play"&&e>=0,s=performance.now()<Zg,r,o,a=46;if(i&&!s){let u=Ws(e),d=[Math.cos(u),Math.sin(u)];r=[d[0]*11.8+d[1]*2,6.6,d[1]*11.8-d[0]*2],o=[d[0]*2.9,.75,d[1]*2.9],a=46}else if(s&&bd>=0){let u=Ws(bd),d=[Math.cos(u),Math.sin(u)];r=[d[0]*9+d[1]*3,5.5,d[1]*9-d[0]*3],o=[d[0]*4,.6,d[1]*4]}else{let u=n*.06+1.1;r=[Math.cos(u)*15.5,9.5,Math.sin(u)*15.5],o=[0,.4,0],a=C?.ph==="play"?48:44}let l=1-Math.exp(-t*2.2);kh.lerp(ao.set(...r),l),Ng.lerp(ao.set(...o),l),bt.track={p:kh.toArray(),l:Ng.toArray(),w:1,fov:a};let c=st("#sheet"),h=c&&!c.hidden?c.offsetHeight:0;bt.pad={t:0,b:h*.92,r:0}}function tw(){let n=C?C.pl:[],t="";n.forEach((i,s)=>{let r=Ze[s];if(!r||(ao.set(r.x,1.78+jt.position.y,r.z).project(ze),ao.z>1))return;let o=(ao.x*.5+.5)*innerWidth,a=(-ao.y*.5+.5)*innerHeight,l=C&&C.ph!=="lobby"&&C.lead===i.id;t+=`<div class="tag${i.id===ne?" me":""}${l?" lead":""}" style="--c:${yi[s].c};transform:translate(${o.toFixed(0)}px,${a.toFixed(0)}px) translate(-50%,-100%)">${l?"<em>Chief</em>":""}${Xs(i.n)}<small>${yi[s].n}</small></div>`});let e=st("#tags");e.innerHTML!==t&&(e.innerHTML=t)}function cs(n){Gg(".pane").forEach(t=>t.hidden=t.id!==n),st("#sheet").hidden=!n,st("#title").hidden=n!=="home",st("#hud").hidden=!(C&&(C.ph==="play"||C.ph==="q"))}var uo="",kn=0;function Gh(){if(!C)return;let n=C.ph;if(n==="lobby")cs("lobby"),Sd();else if(n==="play"){if(Zs(ne)<0){cs("lobby"),Sd(),st("#lobT").textContent="This crew is already playing. Wait for the next round.";return}cs("play"),nw()}else n==="q"?(cs("qscr"),iw()):n==="over"&&(cs("over"),sw());ew(),ow()}function ew(){if(!C||C.ph==="lobby")return;let n=C.pl.find(t=>t.id===C.lead);st("#sL").textContent=`Season ${C.q}`,st("#cL").textContent=n?`Chief: ${n.id===ne?"you":n.n}`:"",st("#vL").textContent=Ed(C.val),st("#stL").hidden=!(C.st>2),st("#stL").textContent=`Streak ${C.st} \xB7 x${(1+Math.min(C.st,10)*.1).toFixed(1)}`,st("#iceB i").style.width=C.run*10+"%",st("#iceB").classList.toggle("low",C.run<=3),st("#prgB i").style.width=Math.min(100,C.prog/Math.max(1,C.tgt)*100)+"%",st("#pL").textContent=`${C.prog}/${C.tgt}`}function Sd(){st("#cCode").textContent=Xi?Xi.slice(3):"",st("#crewL").innerHTML=C.pl.map((t,e)=>`<div class="mate" style="--c:${yi[e].c}"><b>${Xs(t.n)}${t.id===ne?" (you)":""}</b><small>${yi[e].n} \xB7 ${yi[e].b}</small></div>`).join("");let n=C.pl.length;st("#bStart").hidden=!vi(),st("#bStart").disabled=n<2,st("#lobT").textContent=vi()?n<2?"Need at least 2 penguins. Up to 6 can play.":`${n} penguins ready. Same room, sound on!`:"Waiting for the host to start\u2026",st("#netL").textContent=ti.connected()?"Live":"Connecting\u2026"}function nw(){let n=C.P[ne]||[],t=Zs(ne),e=Le?{n:"Solo founder",b:"Every station",c:"#f2b61f"}:yi[t];document.documentElement.style.setProperty("--rc",e.c),st("#roleL").innerHTML=`${Xs(e.n)} <small>${Xs(e.b)}</small>`;let i=n.map(o=>o.c.map(a=>a.i).join()).join("|")+kn;i!==uo&&(uo=i,st("#tabs").innerHTML=n.map((o,a)=>`<button class="${a===kn?"on":""}" data-tab="${a}">${Xs(o.n)}</button>`).join(""),st("#panel").innerHTML=n[kn]?Rg(n[kn]):""),n[kn]&&vd(st("#panel"),n[kn],mn,C.E&&C.E.k==="skua"&&C.E.t===ne?C.E.c:null),Jg();let s=C.M,r=s&&s.lead===ne;st("#mis").hidden=!r,st("#ord").hidden=!!r,st("#heads").hidden=!(s&&!r),r&&(st("#misT").textContent=s.m,st("#misL").innerHTML=s.reqs.map(o=>`<li class="${o.d?"done":""}" style="--c:${yi[o.r]?.c||"#fff"}"><b>${Xs(C.pl[o.r]?.n||"")}</b> ${Xs(o.x)}</li>`).join(""))}function iw(){let n=C.pl[C.q%Math.max(1,C.pl.length)];st("#qT").textContent=`Season ${C.q} done!`,st("#qP").textContent=`The ice grew back a little. ${Le?"":`Next Station Chief: ${n?.id===ne?"you":n?.n||""}.`}`,st("#qS").innerHTML=`<div><small>Valuation</small><b>${Ed(C.val)}</b></div><div><small>Ice sheet</small><b>${C.run}/10</b></div><div><small>Orders done</small><b>${C.ok}</b></div><div><small>Missed</small><b>${C.miss}</b></div>`}function sw(){let n=Math.max(0,C.q-1),t=Math.max(n,+Wi("cc-best")||0);st("#oT").textContent=C.pl.length?"The station sank":"The crew left",st("#oP").textContent=n?`Your crew ran Floe Station for ${n} season${n>1?"s":""}.`:"The station sank in its first season. Shout louder!",st("#oS").innerHTML=`<div><small>Valuation</small><b>${Ed(C.val)}</b></div><div><small>Seasons</small><b>${n}</b></div><div><small>Orders done</small><b>${C.ok}</b></div><div><small>Best ever</small><b>${t}</b></div>`,st("#bAgain").hidden=!vi()}function rw(n){let t=document.createElement("div");t.className="pop",t.textContent=n,st("#ord").append(t),setTimeout(()=>t.remove(),900)}function Jg(){let n=C?.E,t=n&&n.k==="freeze"&&n.t===ne&&ho<6?n.c:null;Gg("#panel .ctl").forEach(e=>{let i=e.dataset.c===t;e.classList.toggle("frozen",i);let s=e.querySelector(".ice");i&&!s?e.insertAdjacentHTML("beforeend",'<button class="ice"><b>FROZEN</b><small>tap to crack</small></button>'):!i&&s&&s.remove(),i&&e.querySelector(".ice").style.setProperty("--crack",ho/6)})}st("#panel").addEventListener("pointerdown",n=>{let t=n.target.closest(".ice");if(!t){n.target.closest(".frozen")&&(n.stopImmediatePropagation(),n.preventDefault());return}n.stopImmediatePropagation(),n.preventDefault(),ho++,ve(1400-ho*120,.05,"triangle"),_i(15),t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),ho>=6&&(ve(300,.2,"sawtooth"),Vn("Cracked it!")),Jg()},!0);var lo=Wi("cc-mute")==="1",Fg=0,oo=0;function Kg(){clearTimeout(Fg);let n=C&&C.ph==="play"&&!lo,t=C?.I?.[ne],e=Wg(),i=t?(t.e-e)/t.d:1,s=C?(C.run<=3?.25:0)+(i<.3?.2:0)+Math.min(.3,C.q*.04):0,r=300*(1-s);if(n){let o=[55,55,65.4,49][oo>>2&3];oo%2===0&&ve(o*(oo%4?1.5:1),.12,"triangle",.07),oo%2&&ve(5200,.02,"square",.012),oo%8===4&&ve(180,.05,"sawtooth",.03),oo++}Fg=setTimeout(Kg,n?r:500)}Kg();st("#bMute").onclick=()=>{lo=!lo,Wi("cc-mute",lo?"1":"0"),st("#bMute").textContent=lo?"Music off":"Music"};st("#bMute").textContent=lo?"Music off":"Music";var Bg;function Og(n){let t=st("#ord");t.classList.remove("ok","miss"),t.offsetWidth,t.classList.add(n),clearTimeout(Bg),Bg=setTimeout(()=>t.classList.remove(n),400)}var zg;function Vn(n){let t=st("#toast");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout(zg),zg=setTimeout(()=>t.classList.remove("on"),2600)}var jg=(n,t)=>{if(n==="set")ve(320+Math.random()*300,.04);else if(n==="tap")ve(440,.06),_i(12);else if(n==="hold")ve(260,.05,"triangle");else if(n==="crank"){Math.random()<.25&&ve(180+Math.random()*60,.02);return}Le||hs(),C?.P[ne]?.[kn]&&vd(st("#panel"),C.P[ne][kn],mn,null)};Ig(st("#panel"),mn,jg);st("#tabs").addEventListener("pointerdown",n=>{let t=n.target.closest("[data-tab]");t&&(kn=+t.dataset.tab,ve(600,.03,"triangle"),Gh())});{let n=null,t=st("#panel");t.addEventListener("touchstart",e=>{n=e.target.closest("[data-lev],[data-crank],[data-hold]")?null:e.touches[0].clientX},{passive:!0}),t.addEventListener("touchend",e=>{if(n===null||!C?.P[ne])return;let i=e.changedTouches[0].clientX-n;if(Math.abs(i)>70){let s=C.P[ne].length;kn=(kn+(i<0?1:s-1))%s,ve(600,.03,"triangle"),Gh()}n=null})}var Rd=!1,wd=0;function ow(){let n=C&&C.ph==="play"?C.E:null;if(st("#orca").hidden=!(n&&n.k==="orca"),n&&n.k==="orca"){let e=qi(ne).h-(n.b[ne]??0)>=1,i=C.pl.filter(s=>qi(s.id).h-(n.b[s.id]??0)<1).length;st("#hud2").classList.toggle("done",e),st("#hud2").textContent=e?"HUDDLED":"HUDDLE",st("#orcaN").textContent=vi()||Le?`${i} still to huddle`:"Everyone has to tap!"}let t=!!n&&n.k==="seal";t&&st("#seal").hidden&&(st("#seal").hidden=!1,Qg()),t||(st("#seal").hidden=!0),document.body.classList.toggle("quake",t)}function Qg(){let n=st("#sealB");n.style.left=20+Math.random()*(innerWidth-150)+"px",n.style.top=innerHeight*.45+Math.random()*(innerHeight*.4)+"px"}st("#sealB").addEventListener("pointerdown",n=>{n.preventDefault(),mn.l++,ve(200+mn.l%5*60,.06),_i(15),Qg(),Le||hs()});st("#hud2").addEventListener("pointerdown",n=>{n.preventDefault(),mn.h++,ve(700,.1),_i(30),Le||hs(),Gh()});function aw(){Rd=!0,wd=0;let n=st("#frost"),t=Math.min(2,devicePixelRatio||1);n.width=innerWidth*t,n.height=innerHeight*t;let e=n.getContext("2d");e.scale(t,t),e.fillStyle="rgba(240,248,252,.96)",e.fillRect(0,0,innerWidth,innerHeight);for(let i=0;i<260;i++)e.fillStyle=`rgba(255,255,255,${Math.random()*.9})`,e.beginPath(),e.arc(Math.random()*innerWidth,Math.random()*innerHeight,2+Math.random()*9,0,7),e.fill();n.hidden=!1,st("#frostT").hidden=!1}function Id(){Rd=!1,st("#frost").hidden=!0,st("#frostT").hidden=!0}{let n=st("#frost"),t,e,i=s=>{if(!Rd)return;let r=n.getContext("2d");r.globalCompositeOperation="destination-out",r.lineWidth=70,r.lineCap="round",r.beginPath(),r.moveTo(t??s.clientX,e??s.clientY),r.lineTo(s.clientX,s.clientY),r.stroke(),r.globalCompositeOperation="source-over",wd+=Math.hypot(s.clientX-(t??s.clientX),s.clientY-(e??s.clientY)),t=s.clientX,e=s.clientY,wd>innerWidth*9&&Id()};n.addEventListener("pointerdown",s=>{t=s.clientX,e=s.clientY,i(s)}),n.addEventListener("pointermove",s=>{(s.buttons||s.pointerType==="touch")&&i(s)}),n.addEventListener("pointerup",()=>{t=e=void 0})}var kg=performance.now()/1e3,tx=/[?&]still\b/.test(location.search);function ex(){requestAnimationFrame(ex);let n=performance.now()/1e3,t=Math.min(.1,n-kg);kg=n,$g(),Ze.forEach((e,i)=>{e&&(e.look=[kh.x,kh.z],jS(e,i,t))}),C?.ph==="q"&&Math.random()<t*.8&&kf(0,0,30),tx||(bg(n,t),dg(n,t),QS(n,t),Mh(n,t),tw()),lw()}var Vg=0;function lw(){if(!C||C.ph!=="play")return;let n=Wg();if(C.M&&C.M.lead===ne){let o=Math.max(0,(C.M.e-n)/C.M.d);st("#misB i").style.width=o*100+"%";return}let t=C.I[ne],e=st("#ordT");if(!t){e.textContent=C.M?"Listen to the Chief!":"Stand by\u2026",st("#tm i").style.width="0",st("#ordS").textContent="";return}if(n<t.s){e.textContent="Get ready\u2026",st("#ordS").textContent="Read your orders out loud",st("#tm i").style.width="100%";return}e.dataset.k!==t.c+t.s&&(e.dataset.k=t.c+t.s,e.textContent=t.x,ve(520,.04,"triangle"),e.classList.remove("slam"),e.offsetWidth,e.classList.add("slam"));let i=Le?t.o===ne?"On your console":"":"Check your console, then shout it!";st("#ordS").textContent!==i&&(st("#ordS").textContent=i);let s=Math.max(0,(t.e-n)/t.d);st("#tm i").style.width=s*100+"%",st("#tm i").classList.toggle("low",s<.3),st("#ord").classList.toggle("hurry",s<.3);let r=Math.ceil((t.e-n)/1e3);s<.3&&r!==Vg&&(Vg=r,ve(1e3,.03,"square",.03))}var cw="BCDFGHJKLMNPQRSTVWXZ",Td=new URLSearchParams(location.search),Ga=/^[A-Z]{4}$/i.test(Td.get("room")||"")?Td.get("room").toUpperCase():null,nx=()=>{location.href="./"+(Ga?"#"+Ga:"")};function ix(n){Pd(n),Xg(),C.pl=[Oh(ne,fo(),Ha)],hs(),$s()}var sx=()=>{for(let n of["c","t"])mn[n]={};mn.h=mn.l=0};function Pd(n){Xi="cc-"+n,Le=!1,C=null,Md=0,uo="",zh=!1,sx(),cs("lobby"),st("#cCode").textContent=n,st("#crewL").innerHTML="",st("#lobT").textContent="Finding the crew\u2026",st("#bStart").hidden=!0,hs()}st("#bNew").onclick=()=>ix(Array.from({length:4},()=>Gn([...cw])).join(""));st("#bJoin").onclick=()=>{let n=st("#inCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(n.length!==4){Vn("Enter the 4-letter crew code");return}Pd(n)};st("#inCode").addEventListener("keydown",n=>{n.key==="Enter"&&st("#bJoin").click()});st("#bSolo").onclick=()=>{Le=!0,Xi=null,uo="",sx(),Xg(),C.pl=[Oh(ne,fo(),Ha)],C.pl[0].r=0,C.run=10,Vh(1),$s()};st("#bStart").onclick=()=>{!vi()||C.pl.length<2||(C.pl.forEach((n,t)=>n.r=t),C.run=10,C.ok=C.miss=C.val=0,Vh(1),C.now=Date.now(),hs(),$s())};st("#bAgain").onclick=()=>{if(vi()){if(uo="",zh=!1,C.run=10,C.ok=C.miss=C.val=0,Le){Vh(1),$s();return}C.ph="lobby",C.q=0,C.now=Date.now(),hs(),$s()}};var Ld=()=>{Xi=null,Le=!1,C=null,Id(),Gf(0),La(),rn={fx:{},run:10,q:0,ph:"",E:"",M:0},Ze.forEach(n=>{n&&(n.floating=!1,n.y=0)}),ka(10,1),ti.publish({pid:ne,code:null,g:null,in:null}),cs("home")};st("#bLeave").onclick=Ld;st("#bHome").onclick=Ld;st("#bQuit").onclick=()=>{let n=st("#bQuit");if(n.dataset.sure){delete n.dataset.sure,n.textContent="Quit",Ld();return}n.dataset.sure=1,n.textContent="Tap again",setTimeout(()=>{delete n.dataset.sure,n.textContent="Quit"},2500)};st("#bBack").onclick=nx;st("#bPI").onclick=nx;setInterval(()=>{if(st("#netS").textContent=ti.connected()?`Playing as ${fo()}`:"Connecting to the colony\u2026",Xi&&!Le&&C&&!vi()){let n=Ad().find(t=>t.g&&t.g.host===t.pid);(!n||ti.age(n.pid)>15e3)&&(st("#lobT").textContent="Lost the host. Waiting for them to come back\u2026")}C&&C.ph==="lobby"&&Sd()},1e3);window.__cc={get g(){return C},pid:ne,me:mn,act:(n,t,e)=>{e?mn.t[n]=(mn.t[n]||0)+e:mn.c[n]=t,jg("set",n)}};(async()=>{let n=st("#load i"),t=0;ba.forEach(e=>e.then(()=>{n.style.width=10+50*++t/ba.length+"%"},()=>{})),q0("auto"),xg(),ka(10,1),$g(),fd(),await Promise.all(ba).catch(()=>{}),await Sg(),ka(10,1),tx||await $0([...ng()],e=>{n.style.width=60+40*e+"%"}).catch(()=>{}),requestAnimationFrame(ex),st("#load").classList.add("out"),setTimeout(()=>st("#load").hidden=!0,500),cs("home"),Ga&&(Td.get("host")==="1"?ix(Ga):Pd(Ga))})();export{yi as ROLES};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
